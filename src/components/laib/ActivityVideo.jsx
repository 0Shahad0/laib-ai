import {useEffect,useRef,useState} from 'react';
const clips={
 feet:{file:'feet.mp4',source:'https://www.youtube.com/watch?v=4yQwjBifT6Q'},
 shoulders:{file:'shoulders.mp4',source:'https://14weeks.nchpad.org/videos.php?id=59&type=strength'},
 stand:{file:'stand.mp4',source:'https://www.youtube.com/watch?v=Dg20pIkkzh8'},
 stretch:{file:'stretch.mp4',source:'https://www.trainaiapp.com/exercises/seated-arm-reach/'}
};
export default function ActivityVideo({kind,paused,onPauseChange,title}){
 const ref=useRef(null);
 const [missing,setMissing]=useState(false);
 const [blocked,setBlocked]=useState(false);
 const clip=clips[kind];
 useEffect(()=>{const v=ref.current;if(!v||missing)return;if(paused){v.pause()}else{v.play().then(()=>setBlocked(false)).catch(()=>setBlocked(true))}},[paused,missing]);
 return <figure className="activity-video" style={{margin:'24px auto',maxWidth:580}}>
 <figcaption style={{marginBottom:10,color:'var(--primary)'}}>فيديو إرشادي · {title}</figcaption>
 {!missing?<><video ref={ref} src={import.meta.env.BASE_URL+'videos/activities/'+clip.file} muted loop playsInline preload="auto" aria-label={'فيديو '+title} onError={()=>setMissing(true)} style={{display:'block',width:'100%',aspectRatio:'16/9',objectFit:'contain',borderRadius:18,background:'#080c13',border:'1px solid var(--border)'}}/>{blocked&&!paused&&<button type="button" className="button button-secondary" onClick={()=>ref.current?.play().then(()=>setBlocked(false)).catch(()=>setBlocked(true))}>تشغيل الفيديو</button>}</>:<div style={{padding:'28px 18px',border:'1px solid var(--border)',borderRadius:18,background:'var(--card)'}} role="status"><p>الفيديو المحلي غير متوفر بعد.</p><a className="button button-secondary" href={clip.source} target="_blank" rel="noreferrer" onClick={()=>onPauseChange(true)}>مشاهدة المرجع الإرشادي ↗</a><p className="small-note">يفتح المرجع في نافذة أخرى ويوقف المؤقت.</p></div>}
 </figure>
}
