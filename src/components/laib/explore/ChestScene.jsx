import {useAssistantContext} from '../assistant/context'
import {useEffect,useRef,useState} from 'react'
import {Sparkles,Search,LockKeyhole} from 'lucide-react'
import {TreasureChest3D} from './TreasureChest3D'

export function ChestScene({stage,stageIndex,feedback,solved,onAnswer,onNext,isLast}){
 const [opening,setOpening]=useState(false)
 const [camera,setCamera]=useState(false)
 const [pending,setPending]=useState(false)
 const [searching,setSearching]=useState(false)
 const [message,setMessage]=useState('')
 const video=useRef(null),stream=useRef(null),alive=useRef(true),requestId=useRef(0)
 useAssistantContext('chest',{opening,camera,pending,searching,hasCameraError:Boolean(message),stage:stage.id,solved})
 useEffect(()=>{alive.current=true;start();return()=>{alive.current=false;requestId.current++;stream.current?.getTracks().forEach(t=>t.stop())}},[])
 useEffect(()=>{if(camera&&video.current){video.current.srcObject=stream.current;video.current.play?.().catch(()=>{})}},[camera])
 useEffect(()=>{setOpening(false);setSearching(stageIndex>0)},[stage.id,stageIndex])
 function stop(){requestId.current++;stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;setCamera(false);setPending(false)}
 async function start(){const id=++requestId.current;setPending(true);setMessage('');try{if(!navigator.mediaDevices?.getUserMedia)throw Error('unsupported');const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});if(!alive.current||id!==requestId.current){s.getTracks().forEach(t=>t.stop());return}stream.current=s;setCamera(true)}catch{if(alive.current&&id===requestId.current)setMessage('تعذّر الوصول للكاميرا. يمكنك متابعة المغامرة بالصندوق ثلاثي الأبعاد.')}finally{if(alive.current&&id===requestId.current)setPending(false)}}
 function beginSearch(){setOpening(false);setSearching(true)}
 function revealChest(){setSearching(false);setOpening(true)}
 return <div className="laib-chest-scene">
  <div className="laib-chest-viewport">
   {camera&&<video ref={video} autoPlay playsInline muted className="laib-camera-feed"/>}
   <TreasureChest3D isOpen={opening} transparentBg={camera} className="laib-chest-model"/>
   {!opening&&!searching&&<div className="chest-camera-hint">الصندوق {stageIndex+1} · حرّك الكاميرا حولك ثم افتح الصندوق</div>}
   {searching&&<div className="chest-search-overlay"><div className="text-center"><Search size={34}/><h3>ابحث عن الصندوق التالي</h3><p>وجّه الكاميرا إلى مكان مختلف، ولفّ حولك للعثور على الصندوق التالي، ثم افتحه.</p><button type="button" className="button button-primary" onClick={revealChest}><Sparkles size={17}/> وجدت الصندوق · افتحه</button></div></div>}
  </div>
  {opening&&<section className="chest-question-panel" aria-live="polite">
   <div className="chest-question-heading"><span className="eyebrow">كنز مكتشف · الصندوق {stageIndex+1}</span><h3>{stage.title}</h3></div>
   <p className="chest-question">{stage.content}</p>
   <div className="answer-grid">{stage.options.map((option,i)=><button type="button" key={option} className="answer-option" disabled={solved} onClick={()=>onAnswer(option)}><span className="option-letter">{String.fromCharCode(65+i)}</span>{option}</button>)}</div>
   {feedback&&<div role="status" className={`feedback ${feedback}`}><div><h3>{feedback==='correct'?'إجابة صحيحة!':'حاول مرة أخرى'}</h3><p>{stage.explanation}</p></div></div>}
   {solved&&<button type="button" className="button button-primary chest-next-button" onClick={onNext}>{isLast?'إنهاء المغامرة وعرض النتيجة':'انتقل للبحث عن الصندوق التالي'} <Search size={17}/></button>}
  </section>}
  <div className="chest-controls">
   {!opening&&!searching&&<button type="button" className="button button-primary" onClick={revealChest}><Sparkles size={18}/> افتح الصندوق واكشف اللغز</button>}
   {opening&&!solved&&<button type="button" className="button button-secondary" onClick={beginSearch}><LockKeyhole size={17}/> أغلق الصندوق</button>}
   {searching&&<span className="small-note">حرّك الكاميرا للبحث عن الصندوق التالي</span>}
  </div>
  {pending&&<p className="small-note">جارٍ تشغيل الكاميرا…</p>}
  {message&&<p role="status" className="small-note">{message}</p>}
  <p className="small-note chest-camera-note">الكاميرا تعمل تلقائيًا. الصندوق مجسم تفاعلي فوق معاينة الكاميرا، وليس مثبتًا مكانيًا بتقنية تتبع الواقع المعزز.</p>
 </div>
}
