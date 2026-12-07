import {useAssistantContext} from '../assistant/context'
import {useEffect,useRef,useState} from 'react'
import {Camera,CameraOff,Sparkles,Search,Check,LockKeyhole} from 'lucide-react'
import {TreasureChest3D} from './TreasureChest3D'

export function ChestScene({stage,stageIndex,feedback,solved,onAnswer,onNext,isLast}){
 const [opening,setOpening]=useState(false)
 const [camera,setCamera]=useState(false)
 const [pending,setPending]=useState(false)
 const [searching,setSearching]=useState(false)
 const [message,setMessage]=useState('')
 const video=useRef(null),stream=useRef(null),alive=useRef(true),requestId=useRef(0)
 useAssistantContext('chest',{opening,camera,pending,searching,hasCameraError:Boolean(message),stage:stage.id,solved})
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;requestId.current++;stream.current?.getTracks().forEach(t=>t.stop())}},[])
 useEffect(()=>{if(camera&&video.current){video.current.srcObject=stream.current;video.current.play?.().catch(()=>{})}},[camera])
 useEffect(()=>{setOpening(false);setSearching(stageIndex>0)},[stage.id,stageIndex])
 function stop(){requestId.current++;stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;setCamera(false);setPending(false)}
 async function start(){const id=++requestId.current;setPending(true);setMessage('');try{if(!navigator.mediaDevices?.getUserMedia)throw Error('unsupported');const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});if(!alive.current||id!==requestId.current){s.getTracks().forEach(t=>t.stop());return}stream.current=s;setCamera(true)}catch{if(alive.current&&id===requestId.current)setMessage('تعذّر الوصول للكاميرا. يمكنك متابعة المغامرة بالصندوق ثلاثي الأبعاد.')}finally{if(alive.current&&id===requestId.current)setPending(false)}}
 function beginSearch(){setOpening(false);setSearching(true)}
 function revealChest(){setSearching(false);setOpening(true)}
 return <div className="laib-chest-scene">
  <div className="laib-chest-viewport" style={{position:'relative',overflow:'hidden'}}>
   {camera&&<video ref={video} autoPlay playsInline muted className="laib-camera-feed"/>}
   <TreasureChest3D isOpen={opening} transparentBg={camera} className="laib-chest-model"/>
   {!opening&&!searching&&<div style={{position:'absolute',inset:'auto 12px 12px',display:'flex',justifyContent:'center',pointerEvents:'none'}}><span className="small-note" style={{background:'#101722dd',padding:'8px 12px',borderRadius:12}}>الصندوق {stage.id.replace('e','')} · {camera?'وجّه الكاميرا نحو الصندوق':'فعّل الكاميرا لبدء البحث'}</span></div>}
   {searching&&<div style={{position:'absolute',inset:0,display:'grid',placeItems:'center',background:'#080d18aa',padding:20}}><div className="text-center"><Search size={34}/><h3>ابحث عن الصندوق التالي</h3><p>حرّك الكاميرا حولك، ثم اضغط عند العثور على الصندوق.</p><button className="button button-primary" disabled={pending} onClick={camera?revealChest:start}>{camera?'وجدت الصندوق · افتحه':pending?'جارٍ تشغيل الكاميرا…':'شغّل الكاميرا للبحث'}</button></div></div>}
   {opening&&<div style={{position:'absolute',inset:'auto 12px 12px',padding:16,borderRadius:16,background:'#101722f2',border:'1px solid #d9a441',color:'white',maxHeight:'58%',overflowY:'auto'}}>
    <span className="eyebrow">كنز مكتشف · {stage.title}</span><h3 style={{margin:'8px 0'}}>{stage.content}</h3>
    <div className="answer-grid">{stage.options.map((option,i)=><button key={option} className="answer-option" disabled={solved} onClick={()=>onAnswer(option)}><span className="option-letter">{String.fromCharCode(65+i)}</span>{option}</button>)}</div>
    {feedback&&<div role="status" className={`feedback ${feedback}`} style={{marginTop:12}}><div><h3>{feedback==='correct'?'إجابة صحيحة!':'حاول مرة أخرى'}</h3><p>{stage.explanation}</p></div></div>}
    {solved&&<button className="button button-primary" style={{marginTop:12,width:'100%'}} onClick={isLast?onNext:onNext}>{isLast?'اكشف الكنز الأخير والنتيجة':'ابحث عن الصندوق التالي'} <Search size={17}/></button>}
   </div>}
  </div>
  <div className="game-actions">
   {!opening&&!searching&&<button className="button button-primary" onClick={camera?()=>setOpening(true):start} disabled={pending||solved}><Sparkles size={18}/>{pending?'جارٍ تشغيل الكاميرا…':camera?'افتح الصندوق واكشف الكنز':'شغّل الكاميرا وابدأ البحث'}</button>}
   {opening&&!solved&&<button className="button button-secondary" onClick={beginSearch}><LockKeyhole size={17}/> إغلاق الصندوق</button>}
   {searching&&<button className="button button-secondary" onClick={()=>setSearching(false)}>إلغاء البحث</button>}
   <button className="button button-secondary" disabled={pending} onClick={camera?stop:start}>{camera?<CameraOff size={18}/>:<Camera size={18}/>} {camera?'إغلاق الكاميرا':'تشغيل الكاميرا'}</button>
  </div>
  {camera&&<p className="small-note">تظل الكاميرا مفتوحة أثناء حل اللغز. الصندوق المعروض حاليًا مجسم فوق معاينة الكاميرا، وليس تتبعًا مكانيًا تلقائيًا.</p>}
  {message&&<p role="status" className="small-note">{message}</p>}
 </div>
}
