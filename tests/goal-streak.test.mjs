import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile(new URL('../goal-streak.js',import.meta.url),'utf8');
const ctx={};vm.runInNewContext(source,ctx);
const G=ctx.GoalStreak;
const today='2026-11-29';
const plansByDate={
 '2026-11-25':[{id:'a',subjectId:'bio',plannedMinutes:100}],
 '2026-11-26':[{id:'b',subjectId:'bio',plannedMinutes:100}],
 '2026-11-27':[{id:'c',subjectId:'bio',plannedMinutes:100}],
 '2026-11-28':[{id:'d',subjectId:'bio',plannedMinutes:100}],
 '2026-11-29':[{id:'e',subjectId:'bio',plannedMinutes:100}],
 '2026-11-24':[]
};
const timeEntries=[
 {id:'1',date:'2026-11-25',part:'a',seconds:5400},
 {id:'2',date:'2026-11-26',part:'b',seconds:6000},
 {id:'3',date:'2026-11-27',part:'c',seconds:7200},
 {id:'4',date:'2026-11-28',part:'d',seconds:5399},
 {id:'5',date:'2026-11-29',part:'e',seconds:0}
];
assert.equal(G.day({date:'2026-11-25',today,plansByDate,timeEntries}).status,'success');
assert.equal(G.day({date:'2026-11-28',today,plansByDate,timeEntries}).status,'missed');
assert.equal(G.day({date:'2026-11-29',today,plansByDate,timeEntries}).status,'pending');
assert.equal(G.day({date:'2026-11-24',today,plansByDate,timeEntries}).status,'neutral');
assert.equal(G.day({date:'2026-11-23',today,plansByDate,timeEntries}).status,'unknown');
assert.equal(G.day({date:'2026-11-26',today,plansByDate,timeEntries:[...timeEntries,{...timeEntries[1]}]}).actualMinutes,100,'Duplicate session IDs are counted once');
assert.equal(G.day({date:'2026-11-27',today,plansByDate,timeEntries,activeTimer:{date:'2026-11-27',part:'c',elapsedSec:0,running:false}}).status,'success');
const s=G.streak({today,plansByDate,timeEntries});
assert.equal(s.current,0,'A failed completed day breaks the current goal streak');
assert.equal(s.longest,3);
assert.equal(G.calendar({today,plansByDate,timeEntries},7).length,7);
assert.equal(G.THRESHOLD,90);
const longPlans={},longEntries=[];
for(let i=0;i<450;i++){
 const date=new Date('2025-09-06T00:00:00Z');date.setUTCDate(date.getUTCDate()+i);
 const iso=date.toISOString().slice(0,10),id='long-'+i;
 if(iso<=today){longPlans[iso]=[{id,subjectId:'bio',plannedMinutes:1}];longEntries.push({id:'entry-'+i,date:iso,part:id,seconds:60})}
}
const longSummary=G.summary({today,plansByDate:longPlans,timeEntries:longEntries},14);
assert.equal(longSummary.longest,450,'Longest streak includes history older than 400 days');
assert.equal(longSummary.current,450,'Current streak uses the full saved history');
assert.equal(longSummary.days.length,14,'Summary only renders the requested recent calendar window');
assert.equal(longSummary.currentDay.date,today,'Summary includes the live current day');
const neutralGap={...plansByDate,'2026-11-28':[]};
assert.equal(G.streak({today,plansByDate:neutralGap,timeEntries}).current,3,'A day without a scheduled goal is neutral and does not break the chain');
const exact90=[{id:'90',date:'2026-11-25',part:'a',seconds:5400}];
assert.equal(G.day({date:'2026-11-25',today,plansByDate,timeEntries:exact90}).percent,90);
assert.equal(G.day({date:'2026-11-25',today,plansByDate,timeEntries:exact90}).status,'success','Exactly 90 percent earns the daily point');
const timerOnly=G.day({date:'2026-11-29',today,plansByDate,timeEntries:[],activeTimer:{date:'2026-11-29',part:'e',elapsedSec:5400,running:false}});
assert.equal(timerOnly.status,'success','An active timer session contributes to today\'s live goal');
const excluded=G.day({date:'2026-11-25',today,plansByDate:{...plansByDate,'2026-11-25':[{id:'a',subjectId:'bio',plannedMinutes:100,included:false}]},timeEntries});
assert.equal(excluded.status,'neutral','Excluded plan parts do not enter the goal denominator');
const unscheduled=G.day({date:'2026-11-25',today,plansByDate:{'2026-11-25':[{id:'free',subjectId:'bio',plannedMinutes:500,kind:'unscheduled'}]},timeEntries:[{id:'free-time',date:'2026-11-25',part:'free',seconds:30000}]});
assert.equal(unscheduled.status,'neutral','Free study does not inflate the scheduled daily goal');
const deleted=G.day({date:'2026-11-25',today,plansByDate:{'2026-11-25':[{id:'old',subjectId:'bio',plannedMinutes:100,deleted:true}]},timeEntries:[]});
assert.equal(deleted.status,'neutral','Deleted plan items do not remain in the goal denominator');
console.log('goal-streak tests passed');
