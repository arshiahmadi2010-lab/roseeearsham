/* Daily goal streak — intentionally separate from study-continuity analytics. */
(function(root){
'use strict';
const VERSION='1.0.0',THRESHOLD=90;
const validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const addDays=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
function day(input){
 const date=input?.date,plansByDate=input?.plansByDate||{},plans=Array.isArray(plansByDate[date])?plansByDate[date]:null;
 if(!validDate(date)||!plans)return{date,status:'unknown',targetMinutes:0,actualMinutes:0,percent:null,eligibleParts:0};
 const eligible=plans.filter(p=>p&&typeof p.id==='string'&&p.id&&p.included!==false&&!p.deleted&&!p.emergencyId&&p.kind!=='unscheduled'&&p.subjectId&&Number.isFinite(+p.plannedMinutes)&&+p.plannedMinutes>0);
 const target=eligible.reduce((n,p)=>n+Number(p.plannedMinutes),0);
 if(!target)return{date,status:'neutral',targetMinutes:0,actualMinutes:0,percent:null,eligibleParts:0};
 const ids=new Set(eligible.map(p=>p.id)),seen=new Set();let seconds=0;
 for(const x of Array.isArray(input.timeEntries)?input.timeEntries:[]){
  if(!x||x.date!==date||!ids.has(x.part)||!x.id||seen.has(x.id)||!Number.isFinite(+x.seconds)||+x.seconds<=0)continue;
  seen.add(x.id);seconds+=+x.seconds;
 }
 const live=input.activeTimer;
 if(live&&live.date===date&&ids.has(live.part)){
  const extra=Math.max(0,Math.floor((+live.elapsedSec||0)+(live.running&&+live.startedAt>0?(+input.now||Date.now())-Number(live.startedAt):0)/1000));
  if(extra>0)seconds+=extra;
 }
 const actual=seconds/60,percent=actual/target*100;
 const isToday=date===input.today;
 return{date,status:percent>=THRESHOLD?'success':isToday?'pending':'missed',targetMinutes:target,actualMinutes:actual,percent,eligibleParts:eligible.length,threshold:THRESHOLD};
}
function groupEntries(input,from,to){
 const grouped=Object.create(null);
 for(const x of Array.isArray(input?.timeEntries)?input.timeEntries:[]){
  if(!x||!validDate(x.date)||(from&&x.date<from)||(to&&x.date>to))continue;
  (grouped[x.date]||(grouped[x.date]=[])).push(x);
 }
 return grouped;
}
function dayFrom(input,date,grouped){return day({...input,date,timeEntries:grouped[date]||[]})}
function streakFrom(input,grouped){
 const today=input?.today,plansByDate=input?.plansByDate||{};
 if(!validDate(today))return{current:0,longest:0,days:[]};
 const dates=Object.keys(plansByDate).filter(d=>validDate(d)&&d<=today);
 if(!dates.includes(today))dates.push(today);
 dates.sort();
 const days=dates.map(date=>dayFrom(input,date,grouped));
 let current=0;
 for(let i=days.length-1;i>=0;i--){
  const d=days[i];
  if(d.status==='neutral'||d.status==='unknown'||d.status==='pending')continue;
  if(d.status==='success'){current++;continue}
  if(d.status==='missed')break;
 }
 let longest=0,run=0;
 for(const d of days){
  if(d.status==='neutral'||d.status==='unknown'||d.status==='pending')continue;
  if(d.status==='success'){run++;longest=Math.max(longest,run)}else run=0;
 }
 return{current,longest,days:days.slice().reverse()};
}
function calendarFrom(input,count,grouped){
 const n=Math.max(1,Math.min(84,Math.floor(+count||28))),today=input?.today;
 if(!validDate(today))return[];
 return Array.from({length:n},(_,i)=>dayFrom(input,addDays(today,i-(n-1)),grouped));
}
function streak(input){return streakFrom(input,groupEntries(input,null,input?.today))}
function calendar(input,count=28){const today=input?.today;if(!validDate(today))return[];const n=Math.max(1,Math.min(84,Math.floor(+count||28)));return calendarFrom(input,n,groupEntries(input,addDays(today,1-n),today))}
function summary(input,count=14){
 const today=input?.today;if(!validDate(today))return{current:0,longest:0,history:[],days:[],currentDay:{status:'unknown',targetMinutes:0,actualMinutes:0,percent:null}};
 const grouped=groupEntries(input,null,today),s=streakFrom(input,grouped),days=calendarFrom(input,count,grouped);
 return{current:s.current,longest:s.longest,history:s.days,days,currentDay:days[days.length-1]||dayFrom(input,today,grouped)};
}
root.GoalStreak={VERSION,THRESHOLD,day,streak,calendar,summary};
})(typeof globalThis!=='undefined'?globalThis:this);
