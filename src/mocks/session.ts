import type { Stage } from './blueprints';
export interface Session {index:number;score:number;completed:boolean;solved:boolean;feedback:'correct'|'incorrect'|null;failedAttempt:boolean;}
export function initialSession():Session{return {index:0,score:0,completed:false,solved:false,feedback:null,failedAttempt:false};}
export function submitAnswer(session:Session,stage:Stage,answer:string):Session{
 if(session.solved||session.completed)return session;
 const correct=stage.answer===answer;
 return {...session,solved:correct,failedAttempt:session.failedAttempt||!correct,feedback:correct?'correct':'incorrect',score:session.score+(correct&&!session.failedAttempt?stage.points:0)};
}
export function nextStage(session:Session,total:number):Session{
 if(!session.solved)return session;
 return {...session,index:session.index+1,completed:session.index+1>=total,solved:false,feedback:null,failedAttempt:false};
}
export function isUnlocked(index:number,current:number):boolean{return index<=current;}
export function activitySeconds(minutes:number,count:number):number{return minutes*60/count;}

export interface ScoreFeedback { headline: string; message: string; }
export function getScoreFeedback(score: number, total: number): ScoreFeedback {
 const percentage = total > 0 ? Math.max(0, Math.min(100, (score / total) * 100)) : 0;
 if (percentage >= 100) return { headline: 'أبدعت! أداء مثالي.', message: 'حققت الدرجة الكاملة. استمر بهذا التألق!' };
 if (percentage >= 80) return { headline: 'أداء رائع!', message: 'نتيجتك ممتازة، وبقيت لك خطوات بسيطة نحو الدرجة الكاملة.' };
 if (percentage >= 50) return { headline: 'أحسنت! تقدّم واضح.', message: 'أنجزت جزءاً جيداً من التحدّي. واصل التعلّم وحاول تحسين نتيجتك.' };
 if (percentage > 0) return { headline: 'بداية جيدة، واصل المحاولة.', message: 'كل إجابة تعلّمك شيئاً جديداً. جرّب مرة أخرى لتحقق نقاطاً أكثر.' };
 return { headline: 'كل بداية فرصة للتعلّم.', message: 'لم تحصل على نقاط في هذه الجولة. لا بأس، راجع التحدّي وحاول من جديد!' };
}
