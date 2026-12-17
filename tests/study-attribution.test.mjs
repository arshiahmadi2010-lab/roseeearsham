import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const source=await readFile(new URL('../app-core.js',import.meta.url),'utf8');
const start=source.indexOf('function partLessons('),end=source.indexOf('\nconst timerSeconds',start);
assert.ok(start>=0&&end>start,'attribution functions must exist');
const code=source.slice(start,end);
const make=(assignment)=>{const S={timeEntries:[{id:'te1',date:'2026-12-17',part:'p1',seconds:3900,method:'timer',createdAt:100,logId:'l1'}],logs:[{id:'l1',date:'2026-12-17',c:'biology',tp:'old-topic',min:65,src:'timer',part:'p1'},{id:'part1',date:'2026-12-17',c:'biology',tp:'old-topic',min:55,src:'part',part:'p1',mode:'full'}]};const dayParts=()=>[{id:'p1',s:480,e:600}];const asg=()=>assignment;let n=0;const uid=()=> 'new'+(++n);const api=new Function('S','uid','dayParts','asg',code+';return{reattributePartStudy,reconcileStudyAttribution,recordPartTime};')(S,uid,dayParts,asg);return{S,api}};
let x=make({c:'physics',tp:'electricity'});x.api.reattributePartStudy('2026-12-17','p1');assert.equal(x.S.logs.find(l=>l.id==='l1').c,'physics');assert.equal(x.S.logs.find(l=>l.id==='l1').min,65);assert.equal(x.S.logs.find(l=>l.id==='part1').c,'physics');assert.equal(x.S.logs.find(l=>l.id==='part1').min,0);
x=make({c:'physics',tp:'electricity',half:{c:'chemistry',tp:'stoichiometry'}});x.api.reattributePartStudy('2026-12-17','p1');assert.equal(x.S.timeEntries.length,2);assert.equal(x.S.timeEntries.reduce((n,e)=>n+e.seconds,0),3900);assert.deepEqual(x.S.logs.filter(l=>l.src==='timer').map(l=>l.c).sort(),['chemistry','physics']);assert.equal(x.S.logs.filter(l=>l.src==='timer').reduce((n,l)=>n+l.min,0),65);
x.api.reattributePartStudy('2026-12-17','p1');assert.equal(x.S.timeEntries.length,2,'reconciliation must be idempotent');assert.equal(x.S.timeEntries.reduce((n,e)=>n+e.seconds,0),3900);
x=make({c:'physics',tp:'electricity'});x.api.recordPartTime('2026-12-17','p1',3900,'timer',9);assert.equal(x.S.timeEntries.reduce((n,e)=>n+e.seconds,0),7800);assert.equal(x.S.logs.filter(l=>l.src==='timer').filter(l=>l.c==='physics').reduce((n,l)=>n+l.min,0),130);
console.log('Study attribution tests passed');
// New half-part registrations are course-scoped and completion ticks never add study minutes.
assert.match(source,/courseId:cid/);
assert.match(source,/l\.min=0/);
assert.match(source,/mode:'check-only'/);

// Subject-specific records stay independent; ticking a part contributes no time.
{
 const S={timeEntries:[{id:'bio',date:'2026-12-17',part:'p1',seconds:1200,method:'manual',createdAt:1,logId:'lb',courseId:'biology',topicId:'cells'},{id:'phy',date:'2026-12-17',part:'p1',seconds:6000,method:'manual',createdAt:2,logId:'lp',courseId:'physics',topicId:'motion'}],logs:[{id:'done',date:'2026-12-17',src:'part',part:'p1',min:120,mode:'full'}]};
 const api=new Function('S','uid','dayParts','asg',code+';return{reattributePartStudy,syncPartLog};')(S,()=> 'x',()=>[{id:'p1',s:480,e:600}],()=>({c:'physics',tp:'motion',half:{c:'biology',tp:'cells'}}));
 api.reattributePartStudy('2026-12-17','p1');
 assert.equal(S.logs.find(l=>l.id==='lb').min,20);assert.equal(S.logs.find(l=>l.id==='lb').c,'biology');
 assert.equal(S.logs.find(l=>l.id==='lp').min,100);assert.equal(S.logs.find(l=>l.id==='lp').c,'physics');
 api.syncPartLog('2026-12-17','p1');assert.equal(S.logs.find(l=>l.id==='done').min,0);
 assert.equal(S.timeEntries.reduce((n,e)=>n+e.seconds,0),7200);
}
