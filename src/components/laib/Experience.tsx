import {ExperienceFeedback} from './Feedback';
import {useAssistantContext} from './assistant/context'
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUp, ArrowDown, Check, RotateCcw, Trophy, Maximize, Minimize, Sparkles, X, LockKeyhole, MapPin } from 'lucide-react';
import type { Blueprint, Stage } from '../../mocks/blueprints';
import { initialSession, submitAnswer, nextStage } from '../../mocks/session';
import { useRewards,newSession } from './Rewards';
import { DemoLabel } from './Layout';
export function Generation({error,onRetry}:{error?:string;onRetry?:()=>void}){return <div className="generation" role={error?'alert':'status'}><div className="generation-symbol"><Sparkles size={46}/></div><span className="eyebrow" dir="ltr">LA’IB EXPERIENCE ENGINE</span>{error?<><h2>ما قدرنا ننشئ التجربة</h2><p>{error}</p><button className="button button-primary" onClick={onRetry}>إعادة المحاولة</button></>:<><h2>نجهّز لك عالماً جديداً…</h2><p>يعمل الذكاء الاصطناعي على تصميم تحديات تناسب اختياراتك.</p><div className="loading-bar"/></>}<DemoLabel/></div>}
export function Completion({title,score,total,story,onRestart}:{title:string;score:number;total:number;story?:string;onRestart:()=>void}){return <div className="completion"><div className="trophy-orbit"><Trophy size={58}/><span>✦</span></div><span className="eyebrow">تجربة اكتملت. واكتشاف جديد بدأ.</span><h2>أبدعت! هذه لحظتك.</h2><p>أكملت «{title}»</p>{story&&<section className="explore-closing-story"><span className="section-kicker"><Sparkles size={16}/> حكاية المكان</span><p>{story}</p></section>}<div className="score-result"><strong>{score}</strong><span>من {total} نقطة</span></div><div className="badge"><Check size={18}/> {title==='سر بيت الثقافة'?'وسام مكتشف الحكايات · 3 كنوز مكتشفة': 'وسام مكتشف المكان'}</div><div className="completion-actions"><button className="button button-primary" onClick={onRestart}><RotateCcw size={17}/> جرّب من جديد</button><Link className="button button-secondary" to="/rewards">المكافآت <Trophy size={17}/></Link><Link className="button button-secondary" to="/">العودة للرئيسية <ArrowLeft size={17}/></Link></div><ExperienceFeedback/><DemoLabel/></div>}
export function GameExperience({blueprint,onExit,placeImage}:{blueprint:Blueprint;onExit:()=>void;placeImage?:{src:string;alt:string;credit:string;sourceUrl:string;licenseLabel:string;licenseUrl:string}}){
 const [session,setSession]=useState(initialSession);const {earn}=useRewards();const [run,setRun]=useState(newSession);const [fullscreen,setFullscreen]=useState(false);const [fullscreenError,setFullscreenError]=useState('');const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const update=()=>setFullscreen(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',update);return ()=>document.removeEventListener('fullscreenchange',update)},[]);
 const stage=blueprint.stages[session.index];const isExplore=blueprint.category==='explore';useAssistantContext('game',{category:blueprint.category,title:blueprint.title,stage:session.index+1,total:blueprint.stages.length,stageType:stage?.type||'',status:session.completed?'finished':session.solved?'solved':'playing',score:session.score,fullscreen});
 useEffect(()=>{if(session.completed){earn(run,isExplore?session.score:blueprint.category==='classroom'?30:session.score)}},[session.completed,session.score,earn,run,isExplore,blueprint.category]);
 async function present(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(ref.current?.requestFullscreen)await ref.current.requestFullscreen();else setFullscreenError('العرض الكامل غير مدعوم هنا. يمكنك تكبير نافذة المتصفح.')}catch{setFullscreenError('تعذّر فتح العرض الكامل في هذه النافذة. افتح التجربة في نافذة مستقلة.')}}
 if(session.completed)return <Completion title={blueprint.title} score={session.score} total={blueprint.category==='classroom'?30:blueprint.stages.reduce((n,s)=>n+s.points,0)} story={isExplore?blueprint.story:undefined} onRestart={()=>{setRun(newSession());setSession(initialSession())}}/>;
 if(!stage)return null;
 return <div className={`game-shell tone-${blueprint.category==='classroom'?'classroom':blueprint.category}`} ref={ref}><div className="game-toolbar"><button className="text-button" onClick={onExit}><X size={18}/> إنهاء التجربة</button><DemoLabel/>{blueprint.category==='classroom'&&<button className="text-button" onClick={present}>{fullscreen?<Minimize size={18}/>:<Maximize size={18}/>} {fullscreen?'إنهاء العرض الكامل':'عرض على الشاشة'}</button>}</div>{fullscreenError&&<p role="alert">{fullscreenError}</p>}<div className="game-meta"><span dir="ltr">{blueprint.title}</span><span>{session.index+1} / {blueprint.stages.length} مراحل <b>{session.score} نقطة</b></span></div><div className="progress-track"><i style={{width:`${session.index/blueprint.stages.length*100}%`}}/></div>{isExplore&&<><div className="adventure-map" aria-label="مراحل استكشاف المكان">{blueprint.stages.map((s,i)=><div key={s.id} className={`map-stop ${i===session.index?'current':''}`} aria-current={i===session.index?'step':undefined}>{i<session.index?<Check/>:i===session.index?<MapPin/>:<LockKeyhole/>}<span>{s.title}</span></div>)}</div><p className="small-note">ثلاث محطات تفاعلية لاكتشاف المكان.</p></>}<div className="stage-heading"><span className="section-kicker">{isExplore?'اكتشاف المكان':'التحدّي أمامك'}</span><h2>{stage.title}</h2><p>{stage.content}</p></div><StageRenderer key={stage.id} stage={stage} disabled={session.solved} placeImage={placeImage} submit={answer=>setSession(s=>submitAnswer(s,stage,answer))}/>{session.feedback&&<div role="status" className={`feedback ${session.feedback}`}><span>{session.feedback==='correct'?<Check size={23}/>:<RotateCcw size={23}/>}</span><div><h3>{session.feedback==='correct'?(session.failedAttempt?'إجابة صحيحة، لكن المحاولة الأولى كانت خاطئة؛ لا تُحتسب نقاط هذا التحدّي.':'رائع! اكتشفت الحل وحصلت على نقاطك.'):'ليست هذه الإجابة. جرّب مرة أخرى، لكن تذكّر أن نقاط التحدّي تُحتسب عند الإجابة الصحيحة من أول محاولة.'}</h3><p>{stage.explanation}</p></div>{session.solved&&<button className="button button-primary" onClick={()=>setSession(s=>nextStage(s,blueprint.stages.length))}>{session.index===blueprint.stages.length-1?'شاهد حكاية المكان':'التحدّي التالي'} <ArrowLeft size={17}/></button>}</div>}</div>;
}
function StageRenderer({stage,disabled,submit,placeImage}:{stage:Stage;disabled:boolean;submit:(answer:string)=>void;placeImage?:{src:string;alt:string;credit:string;sourceUrl:string}}){
 const [atoms,setAtoms]=useState<string[]>([]);
 const [order,setOrder]=useState(stage.options);
 const [selected,setSelected]=useState('');
 const [dragged,setDragged]=useState('');
 const [draggedAtom,setDraggedAtom]=useState('');
 const addAtom=(atom:string)=>{if(!disabled&&atoms.length<3)setAtoms(prev=>[...prev,atom])};
 const moveItem=(from:string,to:string)=>{if(!from||from===to)return;const copy=[...order];const a=copy.indexOf(from),b=copy.indexOf(to);if(a<0||b<0)return;copy.splice(a,1);copy.splice(b,0,from);setOrder(copy)};
 if(stage.type==='hotspot')return <div className="hotspot-game">
  <div className="hotspot-illustration">
   {placeImage ? <><img className="hotspot-place-photo" src={placeImage.src} alt={placeImage.alt}/><span className="hotspot-illustration-label">صورة حقيقية للموقع</span><a className="hotspot-photo-credit" href={placeImage.sourceUrl} target="_blank" rel="noreferrer">الصورة: {placeImage.credit} · <span dir="ltr">{placeImage.licenseLabel}</span></a></> : <>
    <span className="hotspot-illustration-label">رسم توضيحي رمزي · ليس صورة للموقع</span>
    <svg viewBox="0 0 640 280" aria-hidden="true">
     <path d="M24 238 Q130 196 232 222 Q354 178 616 232 L616 270 L24 270Z" className="hotspot-hill"/>
     <path d="M150 224 L150 142 L206 142 L206 112 L250 112 L250 142 L296 142 L296 224Z" className="hotspot-fort"/>
     <path d="M164 142 L164 113 L192 113 L192 142 M218 112 L218 86 L240 86 L240 112 M264 142 L264 120 L284 120 L284 142" className="hotspot-tower"/>
     <path d="M150 142 L296 142 M176 169 L190 169 M218 169 L232 169 M260 169 L274 169" className="hotspot-detail"/>
     <path d="M222 224 L222 190 Q222 176 236 176 Q250 176 250 190 L250 224" className="hotspot-gate"/>
     <circle cx="480" cy="65" r="25" className="hotspot-sun"/>
    </svg>
   </>}
  </div>
  <div className="hotspot-options" aria-label="اختر الإجابة الصحيحة">
   {stage.options.map((option,i)=><button key={option} type="button" disabled={disabled} className={`hotspot-option ${selected===option?'selected':''}`} onClick={()=>{setSelected(option);submit(option)}}><span>{i+1}</span>{option}</button>)}
  </div>
 </div>;
 if(stage.type==='molecule')return <div className="molecule-game interactive-lab">
  <div className="lab-bottle"><div className="bottle-cap"/><div className="bottle-glass"><div className="bottle-water"><span>ماء</span></div></div><span className="lab-bottle-label">قارورة ماء</span></div>
  <div className="experiment-zone" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const atom=e.dataTransfer.getData('text/laib-atom')||draggedAtom;if(atom)addAtom(atom);setDraggedAtom('')}} onTouchEnd={()=>{if(draggedAtom){addAtom(draggedAtom);setDraggedAtom('')}}}>
   <span className="experiment-label">اسحب الذرات إلى مساحة تركيب الجزيء</span>
   <div className="molecule-slots">{[0,1,2].map(n=><button key={n} draggable={!disabled&&Boolean(atoms[n])} onDragStart={e=>e.dataTransfer.setData('text/laib-atom',atoms[n]||'')} disabled={disabled||!atoms[n]} className={`atom-slot ${atoms[n]==='O'?'oxygen':'hydrogen'}`} aria-label={`إزالة الذرة ${n+1}`} onClick={()=>setAtoms(prev=>prev.filter((_,i)=>i!==n))}>{atoms[n]||'+'}</button>)}</div>
   <span dir="ltr" className="formula">{atoms.length?atoms.join(' · '):'ابدأ ببناء الجزيء'}</span>
  </div>
  <div className="atom-controls"><button draggable={!disabled} onDragStart={e=>e.dataTransfer.setData('text/laib-atom','H')} onTouchStart={()=>setDraggedAtom('H')} disabled={disabled||atoms.length>=3} className="atom-picker hydrogen" onClick={()=>addAtom('H')}>H <span>اسحب الهيدروجين</span></button><button draggable={!disabled} onDragStart={e=>e.dataTransfer.setData('text/laib-atom','O')} onTouchStart={()=>setDraggedAtom('O')} disabled={disabled||atoms.length>=3} className="atom-picker oxygen" onClick={()=>addAtom('O')}>O <span>اسحب الأكسجين</span></button></div>
  <div className="game-actions"><button className="button button-primary" disabled={disabled||atoms.length!==3} onClick={()=>submit([...atoms].sort().join(','))}>اختبر الجزيء</button><button className="text-button" disabled={disabled} onClick={()=>setAtoms([])}><RotateCcw size={16}/> إفراغ المساحة</button></div>
  <p className="small-note">يمكنك سحب الذرات أو الضغط عليها لإضافتها، واضغط الذرة المركّبة لإزالتها.</p>
 </div>;
 if(stage.type==='sequence')return <div className="timeline-game drag-timeline"><p className="small-note">اسحب الأحداث ورتّبها من البداية إلى النهاية.</p>{order.map((item,i)=><div className="timeline-row draggable-row" key={item} draggable={!disabled} onDragStart={()=>setDragged(item)} onDragOver={e=>e.preventDefault()} onDrop={()=>{moveItem(dragged,item);setDragged('')}}><span className="drag-grip">⠿</span><span className="timeline-index">{i+1}</span><strong>{item}</strong><div><button aria-label={`تحريك ${item} للأعلى`} disabled={disabled||i===0} onClick={()=>{const copy=[...order];[copy[i-1],copy[i]]=[copy[i],copy[i-1]];setOrder(copy)}}><ArrowUp/></button><button aria-label={`تحريك ${item} للأسفل`} disabled={disabled||i===order.length-1} onClick={()=>{const copy=[...order];[copy[i+1],copy[i]]=[copy[i],copy[i+1]];setOrder(copy)}}><ArrowDown/></button></div></div>)}<button className="button button-primary" disabled={disabled} onClick={()=>submit(order.join('|'))}>تحقق من الترتيب</button></div>;
 if(stage.type==='football')return <div className="football-coach-game">
  <div className="coach-instruction"><span>⚽</span><div><strong>أنت المدرب</strong><p>اسحب اللاعب المناسب إلى منطقة التمرير لتنفيذ خطتك.</p></div></div>
  <div className="coach-pitch" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const player=e.dataTransfer.getData('text/laib-player');if(player){setSelected(player);submit(player)}}}>
   <div className="pitch-half"/><div className="pitch-circle"/><div className="pitch-goal left"/><div className="pitch-goal right"/><div className="pitch-drop-target"><MapPin size={24}/><span>منطقة القرار</span><small>أفلت اللاعب هنا</small></div>
   <span className="pitch-player p-one">10</span><span className="pitch-player p-two">4</span><span className="pitch-player p-three">5</span><span className="pitch-player p-four">GK</span>
  </div>
  <div className="player-bench"><span className="section-kicker">دكة اللاعبين · اسحب اختيارك</span>{stage.options.map((option,i)=><button key={option} draggable={!disabled} onDragStart={e=>e.dataTransfer.setData('text/laib-player',option)} disabled={disabled} className={`player-card ${selected===option?'selected':''}`} onClick={()=>{setSelected(option);submit(option)}}><span className="player-shirt">{[7,9,11][i%3]}</span><strong>{option}</strong><small>اسحب إلى الملعب</small></button>)}</div>
  <p className="small-note">تقدر تسحب اللاعب أو تضغط عليه للاختيار.</p>
 </div>;
 return <div>{stage.type==='logic'&&<div className="logic-sequence" dir="ltr">{stage.sequence?.map((n,i)=><span key={i} className={n==='?'?'unknown':''}>{n}</span>)}</div>}<div className={`answer-grid ${stage.type==='logic'?'numeric-answers':''}`}>{stage.options.map((option,i)=><button key={option} disabled={disabled} className={`answer-option ${selected===option?'selected':''}`} onClick={()=>{setSelected(option);submit(option)}}><span className="option-letter">{stage.type==='logic'?'↗':String.fromCharCode(65+i)}</span>{option}</button>)}</div></div>;
}
