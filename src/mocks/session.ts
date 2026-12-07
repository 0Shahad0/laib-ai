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
