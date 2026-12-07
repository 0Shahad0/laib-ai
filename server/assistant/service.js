import {SYSTEM_PROMPT} from './knowledge.js'
const limits=new Map()
const paths=new Set(['/','/move','/classroom','/explore','/about','/future','/rewards','/team'])
export async function assistantReply(body,env,client='unknown'){
 const key=env.GEMINI_API_KEY,model=env.GEMINI_MODEL
 if(!key||!model)return {status:503,body:{error:'المساعد غير مهيأ بعد. أضف إعدادات Gemini على الخادم.'}}
 const now=Date.now();for(const [k,v] of limits){if(v.until<now)limits.delete(k)}
 const rate=limits.get(client)||{count:0,until:now+60000};if(rate.count>=12||limits.size>5000)return {status:429,body:{error:'طلبات كثيرة، حاول بعد دقيقة.'}};rate.count++;limits.set(client,rate)
 const messages=body?.messages
 if(!Array.isArray(messages)||messages.length<1||messages.length>16||messages.at(-1)?.role!=='user'||messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.text!=='string'||!m.text.trim()||m.text.length>1500))return {status:400,body:{error:'الرسالة غير صالحة.'}}
 const route=paths.has(body.route)?body.route:'/'
 const contents=messages.map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:m.text}]}))
 try{
 const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:SYSTEM_PROMPT+'\nالصفحة الحالية: '+route}]},contents,generationConfig:{temperature:.35,maxOutputTokens:900}}),signal:AbortSignal.timeout(25000)})
 if(!response.ok)return {status:response.status===429?429:502,body:{error:'تعذّر الاتصال بالمساعد الآن. حاول مرة أخرى.'}}
 const data=await response.json();const text=data.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('').trim()
 if(!text)return {status:502,body:{error:'لم تصل إجابة من المساعد. جرّب صياغة أخرى.'}}
 return {status:200,body:{text}}
 }catch{return {status:502,body:{error:'تعذّر الاتصال بالمساعد الآن. حاول مرة أخرى.'}}}
}
export async function readBody(req){if(req.body&&typeof req.body==='object')return req.body;if(typeof req.body==='string')return JSON.parse(req.body);let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>40000)throw Error('too large')}return JSON.parse(raw)}
export async function handleAssistant(req,res,env){res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');if(req.method!=='POST'){res.statusCode=405;res.end(JSON.stringify({error:'Method not allowed'}));return}try{const body=await readBody(req);const result=await assistantReply(body,env,req.socket?.remoteAddress||'unknown');res.statusCode=result.status;res.end(JSON.stringify(result.body))}catch{res.statusCode=400;res.end(JSON.stringify({error:'طلب غير صالح'}))}}
