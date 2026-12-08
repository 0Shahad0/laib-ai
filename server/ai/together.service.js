import {z} from 'zod';
import {generateAIResponse} from './openai.js';
import {readBody} from '../assistant/service.js';
const interests=['الثقافة العامة','الألغاز والذكاء','الرياضة','الثقافة السعودية','الترفيه والتخمين','تحديات متنوعة'];
const ageAliases={'لجميع الأعمار':'all','الأطفال 7–12':'kids','الشباب 13–17':'teens','البالغون':'adults'};
const prefs=z.object({interests:z.array(z.enum(interests)).length(1),age:z.preprocess(v=>ageAliases[v]??v,z.enum(['all','kids','teens','adults'])),difficulty:z.enum(['سهل','متوسط','صعب']),duration:z.union([z.literal(5),z.literal(10),z.literal(15),z.literal(20)]),teams:z.number().int().min(2).max(6),participants:z.number().int().min(2).max(180)}).strict();
const ageGuide={kids:'Children ages 7–12: simple familiar vocabulary, basic arithmetic and everyday facts; even hard questions must remain age appropriate.',teens:'Teenagers ages 13–17: school-level science, culture, reasoning and age-appropriate entertainment; no adult topics.',adults:'Adults 18+: richer general knowledge, complex reasoning and nuanced cultural questions according to difficulty; family-safe.',all:'Mixed family ages: accessible vocabulary, a range of easy and moderate topics, no adult-only topics, children and adults can participate.'};
const interestMap={'الثقافة العامة':'general','الألغاز والذكاء':'puzzles','الرياضة':'sports','الثقافة السعودية':'saudi','الترفيه والتخمين':'fun','تحديات متنوعة':'mixed'};
const difficultyMap={'سهل':'easy','متوسط':'medium','صعب':'hard'};
const str=z.string().trim().min(1).max(250);
const options=z.array(str).min(2).max(5);
const base=z.object({prompt:str,explanation:str});
const schema=z.discriminatedUnion('kind',[base.extend({kind:z.literal('multiple-choice'),options,correctIndex:z.number().int().min(0)}),base.extend({kind:z.literal('pattern'),sequence:z.array(str).min(2).max(8),options,correctIndex:z.number().int().min(0)}),base.extend({kind:z.literal('riddle'),acceptedAnswers:z.array(str).min(1).max(6),hint:str.optional()}),base.extend({kind:z.literal('ordering'),correctOrder:z.array(str).min(3).max(5)}),base.extend({kind:z.literal('true-false'),statement:str,answer:z.boolean()}),base.extend({kind:z.literal('host-judged'),instructions:str})]);
const limits=new Map();
const failureText={OPENAI_API_KEY_MISSING:'مفتاح OpenAI غير مضاف إلى الخادم.',AI_CONFIGURATION_ERROR:'تحقق من إعدادات OpenAI في الخادم.',AI_RATE_LIMITED:'وصلنا إلى حد طلبات الذكاء الاصطناعي. حاول بعد قليل.',AI_SERVICE_UNAVAILABLE:'تعذّر الاتصال بمحرك OpenAI. حاول مرة أخرى.',AI_INCOMPLETE_RESPONSE:'لم يكتمل توليد التحديات. حاول مرة أخرى.',AI_EMPTY_RESPONSE:'لم يرجع المحرك تحديات. حاول مرة أخرى.'};
async function generateBatch(p,count,batch){
 const chosen=p.interests.map(i=>interestMap[i]);const tag=chosen[batch%chosen.length];const allowed=chosen.includes('mixed')?Object.values(interestMap):chosen;
 const prompt='Create '+count+' distinct Arabic family competition challenges as JSON {"challenges":[...]}. Age rules: '+ageGuide[p.age]+' Difficulty: '+difficultyMap[p.difficulty]+'. Selected topic: '+p.interests[0]+'; '+(tag==='mixed'?'mix general knowledge, puzzles, sports, Saudi culture and entertainment.':'stay within '+tag+'.')+' Batch '+(batch+1)+'. Each item MUST have kind, prompt, explanation, and only the fields of its kind: multiple-choice {options,correctIndex}; pattern {sequence,options,correctIndex}; riddle {acceptedAnswers,hint optional}; ordering {correctOrder}; true-false {statement,answer boolean}; host-judged {instructions}. correctIndex is zero based. Use different kinds where appropriate. For riddles, acceptedAnswers must contain the short literal answer (not a sentence), plus genuine common Arabic synonyms and spelling variants where applicable, e.g. ["كتاب","الكتاب"]. Do not include incorrect alternatives. Short Arabic wording, one clear correct answer, unique options, no unsafe activities. Do not include id, ages, difficulty or metadata. JSON only.';
 let last;
 for(let attempt=0;attempt<2;attempt++){try{
 const result=await generateAIResponse(prompt+(attempt?' Keep every item concise and use complete valid JSON; fix missing required fields.':''),p.env,{maxOutputTokens:attempt?9000:7000});
 const raw=JSON.parse(result.text);const parsed=z.object({challenges:z.array(schema).length(count)}).safeParse(raw);
 if(!parsed.success){console.warn('[laib-together] validation:',parsed.error.issues.map(x=>x.path.join('.')+':'+x.code).join(', '));throw Error('INVALID_CHALLENGES')}
 const cs=parsed.data.challenges;if(cs.some(c=>('options'in c&&(c.correctIndex>=c.options.length||new Set(c.options).size!==c.options.length))||('correctOrder'in c&&new Set(c.correctOrder).size!==c.correctOrder.length)))throw Error('INVALID_CHALLENGES');
 return cs.map((c,i)=>({...c,id:'together-'+batch+'-'+i,interest:allowed.includes(tag)?tag:'mixed',difficulty:difficultyMap[p.difficulty],ages:[p.age==='teens'?'teens':p.age]}));
 }catch(e){last=e;console.warn('[laib-together] batch',batch+1,'attempt',attempt+1,e instanceof SyntaxError?'INVALID_JSON':e.message==='INVALID_CHALLENGES'?'INVALID_CHALLENGES':Object.hasOwn(failureText,e.message)?e.message:'GENERATION_ERROR');if(['OPENAI_API_KEY_MISSING','AI_CONFIGURATION_ERROR','AI_RATE_LIMITED'].includes(e.message))break}}
 throw last;
}
export async function handleTogether(req,res,env){
 res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');const reply=(status,b)=>{res.statusCode=status;res.end(JSON.stringify(b))};
 if(req.method!=='POST')return reply(405,{error:'طلب غير مدعوم'});let v;try{v=prefs.safeParse(await readBody(req))}catch{return reply(400,{error:'إعدادات غير صالحة'})}if(!v.success){console.warn('[laib-together] invalid preferences',v.error.issues.map(x=>x.path.join('.')));return reply(400,{error:'تحقق من إعدادات المنافسة'})}
 if(!env.OPENAI_API_KEY)return reply(503,{error:failureText.OPENAI_API_KEY_MISSING});
 const now=Date.now(),ip=req.socket?.remoteAddress||'unknown';for(const [k,x] of limits)if(x.until<now)limits.delete(k);const rate=limits.get(ip)||{n:0,until:now+60000};if(rate.n>=4||limits.size>5000)return reply(429,{error:'حاول بعد دقيقة'});rate.n++;limits.set(ip,rate);
 const count=({5:5,10:6,15:8,20:10})[v.data.duration];
 try{const challenges=await generateBatch({...v.data,env},count,0);return reply(200,{challenges,secondsPerChallenge:Math.floor(v.data.duration*60/challenges.length)})}catch(e){return reply(e.message==='AI_RATE_LIMITED'?429:502,{error:failureText[e.message]||'لم يرجع المحرك تحديات بالشكل المطلوب. حاول مرة أخرى.'})}
}
