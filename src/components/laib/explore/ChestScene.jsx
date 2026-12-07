import {useAssistantContext} from '../assistant/context'
import {useEffect,useRef,useState} from 'react'
import {Camera,CameraOff,Sparkles} from 'lucide-react'
import {ARChest} from './ARChest'
import {TreasureChest3D} from './TreasureChest3D'
export function ChestScene({onReveal}){
 const [opening,setOpening]=useState(false)
 const [camera,setCamera]=useState(false)
 const [pending,setPending]=useState(false)
 const [message,setMessage]=useState('');useAssistantContext('chest',{opening,camera,pending,hasCameraError:Boolean(message)})
 const video=useRef(null),stream=useRef(null),alive=useRef(true),requestId=useRef(0)
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;requestId.current++;stream.current?.getTracks().forEach(t=>t.stop())}},[])
 useEffect(()=>{if(camera&&video.current)video.current.srcObject=stream.current},[camera])
 function stop(){requestId.current++;stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;setCamera(false);setPending(false)}
 async function start(){const id=++requestId.current;setPending(true);setMessage('');try{if(!navigator.mediaDevices?.getUserMedia)throw Error('unsupported');const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});if(!alive.current||id!==requestId.current){s.getTracks().forEach(t=>t.stop());return}stream.current=s;setCamera(true)}catch{if(alive.current&&id===requestId.current)setMessage('تعذّر الوصول للكاميرا. يمكنك متابعة المغامرة بالعرض ثلاثي الأبعاد.')}finally{if(alive.current&&id===requestId.current)setPending(false)}}
 useEffect(()=>{if(!opening)return;const timer=setTimeout(onReveal,1600);return()=>clearTimeout(timer)},[opening,onReveal])
 return <div className="laib-chest-scene"><div className="laib-chest-viewport">{camera&&<video ref={video} autoPlay playsInline muted className="laib-camera-feed"/>}<TreasureChest3D isOpen={opening} transparentBg={camera} className="laib-chest-model"/></div><div className="game-actions"><button className="button button-primary" disabled={opening} onClick={()=>setOpening(true)}><Sparkles size={18}/>{opening?'جاري فتح الصندوق…':'افتح الصندوق'}</button><button className="button button-secondary" disabled={opening} onClick={camera||pending?stop:start}>{camera?<CameraOff size={18}/>:<Camera size={18}/>} {camera?'إغلاق الكاميرا':pending?'إلغاء الطلب':'تشغيل الكاميرا'}</button></div>{!camera&&!pending&&!opening&&<ARChest onReveal={onReveal}/>}{camera&&<p className="small-note">معاينة كاميرا مع مجسم · ليست واقعًا معززًا مثبتًا في المكان.</p>}{message&&<p role="status" className="small-note">{message}</p>}</div>
}
