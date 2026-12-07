import {useAssistantContext} from './assistant/context'
import { useState, useEffect, useCallback } from 'react';
import { ArrowUpLeft, Timer, Zap, BrainCircuit, Goal, Play, Pause, SkipForward, Accessibility, ShieldCheck, ArrowRight } from 'lucide-react';
import { RouteHeading, DemoLabel } from './Layout';
import { BallArt } from './Artwork';
import { Generation, GameExperience, Completion } from './Experience';
import type { Blueprint } from '../../mocks/blueprints';
import { activities } from '../../mocks/blueprints';
import { activitySeconds } from '../../mocks/session';
import { useRewards,newSession } from './Rewards';
import { FootballStrategyPitch } from './football/FootballStrategyPitch';
import { Link } from 'react-router-dom';
import { ActivityMotionStage } from './move/ActivityMotionStage';

export function MoveScreen(){
 const [mode,setMode]=useState<'entry'|'physical'|'config'|'loading'|'game'|'error'>('entry');
 const [interest,setInterest]=useState('logic');
 const [duration,setDuration]=useState(5);
 const [difficulty,setDifficulty]=useState('متوسط');
 const [blueprint,setBlueprint]=useState<Blueprint|null>(null);
 const [generationError,setGenerationError]=useState('');
 const ready=useCallback(()=>setMode('game'),[]);
 useAssistantContext('move',{mode,interest,duration,difficulty});

 async function generateExperience(){
  setMode('loading');
  setGenerationError('');
  setBlueprint(null);
  try{
   const response=await fetch('/api/experiences/generate',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
     category:'move',
     interest,
     topic:`تجربة مدتها ${duration} دقائق`,
     difficulty:difficulty==='سهل'?'easy':difficulty==='صعب'?'hard':'medium'
    })
   });
   const data=await response.json().catch(()=>({}));
   if(!response.ok||!data.success||!data.blueprint){
    throw new Error(data.message||'تعذّر إنشاء التجربة. حاول مرة أخرى.');
   }
   setBlueprint(data.blueprint as Blueprint);
   setMode('game');
  }catch(error){
   setGenerationError(error instanceof Error?error.message:'حدث خطأ غير متوقع أثناء إنشاء التجربة.');
   setMode('error');
  }
 }

 return <main className="path-page page-width tone-move"><RouteHeading eyebrow="LA’IB MOVE" title="استراحة صغيرة. طاقة كبيرة." description="ابتعد عن الروتين لدقائق. حرّك جسمك، أو أيقظ فضولك بتحدٍّ يشبهك."/>{mode==='entry'?<div className="move-choices"><button className="choice-card" onClick={()=>setMode('physical')}><div className="physical-art"><Accessibility size={115} strokeWidth={1}/><span className="motion-ring"/></div><span className="eyebrow"><Timer size={15}/> 2 – 10 دقائق</span><h2>استراحة حركية</h2><p>حركات بسيطة ومريحة، تناسب المكتب وتجدّد نشاطك.</p><span className="choice-action">خذ استراحة <ArrowUpLeft/></span></button><button className="choice-card" onClick={()=>setMode('config')}><BallArt/><span className="eyebrow"><BrainCircuit size={15}/> حسب اهتماماتك</span><h2>تحديات حسب اهتماماتك</h2><p>حلّ الشفرات أو اصنع هجمة ذكية. اختر عالم التحدّي.</p><span className="choice-action">صمّم تجربتك <ArrowUpLeft/></span></button></div>:mode==='physical'?<ActivityFlow duration={duration} setDuration={setDuration} onExit={()=>setMode('entry')}/>:mode==='config'?<div className="configuration"><div className="config-main"><button className="text-button" onClick={()=>setMode('entry')}><ArrowRight size={17}/> جميع الاستراحات</button><h2>ما الذي يثير فضولك؟</h2><p>اختر اهتمامك، وسنجهّز لك تجربة تستحق وقتك.</p><label>نوع التحدّي</label><div className="interest-options"><button aria-pressed={interest==='logic'} className={interest==='logic'?'selected':''} onClick={()=>setInterest('logic')}><BrainCircuit/><strong>الألغاز والتفكير</strong><span>فك الشفرة. اكتشف النمط.</span></button><button aria-pressed={interest==='football'} className={interest==='football'?'selected':''} onClick={()=>setInterest('football')}><Goal/><strong>الرياضة والاستراتيجية</strong><span>اقرأ الملعب. اصنع القرار.</span></button></div><label>الوقت المتاح</label><DurationPicker value={duration} onChange={setDuration}/><label htmlFor="difficulty">مستوى الصعوبة</label><select id="difficulty" value={difficulty} onChange={e=>setDifficulty(e.target.value)}><option>سهل</option><option>متوسط</option><option>صعب</option></select><p className="small-note">سيستخدم المحرك اهتمامك ووقتك ومستوى الصعوبة لإنشاء تحدٍّ مخصص.</p><button className="button button-primary" onClick={generateExperience}>صمّم تجربتي <Zap size={18}/></button></div><aside className="config-aside"><BallArt/><span className="eyebrow" dir="ltr">A BREAK, REIMAGINED.</span><h3>تحدٍّ صغير.<br/>فرق كبير.</h3><p>بلا حساب، بلا انتظار.<br/>فقط أنت ولحظة تستحق التجربة.</p><DemoLabel/></aside></div>:mode==='loading'?<Generation/>:mode==='error'?<Generation error={generationError} onRetry={generateExperience}/>:mode==='game'&&blueprint?<GameExperience key={blueprint.id} blueprint={blueprint} onExit={()=>setMode('config')}/>:null}</main>;
}
export function DurationPicker({value,onChange}:{value:number;onChange:(n:number)=>void}){return <div className="duration-picker">{[2,5,10].map(n=><button type="button" key={n} aria-pressed={value===n} className={value===n?'selected':''} onClick={()=>onChange(n)}>{n} دقائق</button>)}</div>}
function ActivityFlow({duration,setDuration,onExit}:{duration:number;setDuration:(n:number)=>void;onExit:()=>void}){const [started,setStarted]=useState(false);const [paused,setPaused]=useState(true);const [index,setIndex]=useState(0);const [remaining,setRemaining]=useState(activitySeconds(duration,activities.length));const [finished,setFinished]=useState(false);const [completedCount,setCompletedCount]=useState(0);const activity=activities[index];const {earn}=useRewards();const [run,setRun]=useState(newSession);const target=duration===2?10:duration===5?20:30;const earned=Math.floor(target*completedCount/activities.length);useAssistantContext('activity',{status:finished?'finished':!started?'ready':paused?'paused':'running',stage:index+1,total:activities.length,remainingSeconds:remaining,duration,completedCount,activity:activity?.title||''});
 const advance=useCallback((completed=false)=>{if(completed)setCompletedCount(n=>n+1);if(index>=activities.length-1){setFinished(true);setPaused(true)}else{setIndex(i=>i+1);setRemaining(activitySeconds(duration,activities.length))}},[index,duration]);
 useEffect(()=>{if(!started||paused||finished)return;const t=setInterval(()=>setRemaining(s=>Math.max(0,s-1)),1000);return ()=>clearInterval(t)},[started,paused,finished]);
 useEffect(()=>{if(started&&remaining===0&&!finished)advance(true)},[remaining,started,finished,advance]);
 useEffect(()=>{if(finished)earn(run,earned)},[finished,earn,run,earned]);
 if(finished)return <Completion title="استراحة حركية" score={earned} total={target} onRestart={()=>{setRun(newSession());setStarted(false);setCompletedCount(0);setIndex(0);setRemaining(activitySeconds(duration,activities.length));setFinished(false);setPaused(true)}}/>;
 if(!activity)return null;
 return <div className="activity-shell"><button className="text-button" onClick={onExit}><ArrowRight size={17}/> جميع الاستراحات</button>{!started?<><h2>امنح جسمك لحظة من الراحة</h2><p>أربع حركات خفيفة، يمكنك تنفيذها في مساحة مكتبك.</p><DurationPicker value={duration} onChange={n=>{setDuration(n);setRemaining(activitySeconds(n,activities.length))}}/><div className="activity-list">{activities.map((a,i)=><div key={a.title}><Accessibility/><span>{i+1}</span><strong>{a.title}</strong></div>)}</div><div className="safety-note"><ShieldCheck/><p>استخدم كرسياً ثابتاً ودعماً عند الحاجة. تحرّك ضمن راحتك، وتوقف عند الألم أو الدوار. يمكنك تخطي أي حركة لا تناسبك.</p></div><button className="button button-primary" onClick={()=>{setStarted(true);setPaused(false)}}>ابدأ الاستراحة <Play size={17}/></button></>:<><div className="game-meta"><span>حركة {index+1} من 4</span><span>{duration} دقائق</span></div><div className="progress-track"><i style={{width:`${index/4*100}%`}}/></div><div className="laib-motion-frame"><ActivityMotionStage key={activity.icon} activity={({feet:"heel-raises",shoulders:"shoulder-relax",stand:"sit-to-stand",stretch:"arm-stretch"} as const)[activity.icon as "feet"|"shoulders"|"stand"|"stretch"]} paused={paused}/></div><h2>{activity.title}</h2><p>{activity.instruction}</p><div className="countdown" dir="ltr" role="timer">{String(Math.floor(remaining/60)).padStart(2,'0')}:{String(remaining%60).padStart(2,'0')}</div><span className="small-note">{paused?'متوقف مؤقتاً':'تنفّس بهدوء. تحرّك على مهل.'}</span><div className="game-actions"><button className="button button-primary" onClick={()=>setPaused(!paused)}>{paused?<Play size={17}/>:<Pause size={17}/>} {paused?'متابعة':'إيقاف مؤقت'}</button><button className="button button-secondary" onClick={()=>advance(false)}>تخطي الحركة <SkipForward size={17}/></button></div><p className="small-note">توقف فوراً إذا شعرت بألم أو دوار.</p></>}</div>;
}

function FootballFlow({onExit}:{onExit:()=>void}){const {earn}=useRewards();const [run,setRun]=useState(newSession);return <section><div className="game-toolbar"><button className="text-button" onClick={onExit}><ArrowRight size={17}/> العودة للتحديات</button><DemoLabel/><Link className="text-button" to="/rewards">المكافآت</Link></div><FootballStrategyPitch onComplete={(score)=>earn(run,score*10)} onRestart={()=>setRun(newSession())}/></section>}
