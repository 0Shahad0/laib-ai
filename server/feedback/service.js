import {clientKey} from '../ai/request-limit.js'
import {readBody} from '../assistant/service.js'
const categories=new Set(["LA'IB Move","LA'IB Classroom","LA'IB Explore","رفيق لَعِب الذكي","المنصة بشكل عام"])
const limits=new Map()
export async function handleFeedback(req,res,env){
 res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store')
 function reply(status,body){res.statusCode=status;res.end(JSON.stringify(body))}
 if(req.method!=='POST')return reply(405,{error:'طلب غير مدعوم'})
 if(!env.FEEDBACK_WEBHOOK_URL||!env.FEEDBACK_WEBHOOK_SECRET)return reply(503,{error:'خدمة التقييم لم تُفعّل بعد.'})
 try{const url=new URL(env.FEEDBACK_WEBHOOK_URL);if(url.protocol!=='https:'||url.hostname!=='script.google.com'||!url.pathname.endsWith('/exec'))throw Error('bad config');const b=await readBody(req);if(!categories.has(b.category)||!Number.isInteger(b.rating)||b.rating<1||b.rating>5||!['نعم','إلى حد ما','لا'].includes(b.ease)||!['نعم','ربما','لا'].includes(b.recommend)||typeof b.note!=='string'||b.note.length>1000)return reply(400,{error:'تحقق من التقييم'})
 const now=Date.now(),ip=clientKey(req,env);for(const [k,v] of limits)if(v.until<now)limits.delete(k);const rate=limits.get(ip)||{count:0,until:now+60000};if(rate.count>=6||limits.size>5000)return reply(429,{error:'حاول لاحقًا'});rate.count++;limits.set(ip,rate)
 const result=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret:env.FEEDBACK_WEBHOOK_SECRET,category:b.category,rating:b.rating,ease:b.ease,recommend:b.recommend,note:b.note}),signal:AbortSignal.timeout(20000)});const data=await result.json();if(!result.ok||data.ok!==true)throw Error('save failed');return reply(200,{ok:true})
 }catch{return reply(502,{error:'تعذّر حفظ التقييم. حاول مرة أخرى.'})}
}
