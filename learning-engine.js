(function(root){
'use strict';
const VERSION='1.0.0', SCHEMA_VERSION=1;
const REASONS=['knowledge','concept','calculation','carelessness','time','method','uncertain','other'];
const arr=v=>Array.isArray(v)?v:[];
const text=(v,n)=>String(v??'').trim().slice(0,n);
const id=v=>typeof v==='string'&&/^[\w-]{1,40}$/.test(v)&&!['__proto__','prototype','constructor'].includes(v)?v:'';
const date=v=>{if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return '';const d=new Date(v+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v?v:''};
const integer=(v,min=0,max=100000)=>v===''||v==null?null:(Number.isInteger(+v)&&+v>=min&&+v<=max?+v:null);
function normalize(raw){
 const x=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
 const attempts=arr(x.attempts).slice(-2000).filter(a=>a&&id(a.id)&&date(a.date)&&['instructional','scored'].includes(a.kind)).map(a=>{
  const kind=a.kind,total=integer(a.totalQuestions,0,100000),correct=integer(a.correct,0,100000),wrong=integer(a.wrong,0,100000),unanswered=integer(a.unanswered,0,100000);
  return {id:id(a.id),date:date(a.date),kind,courseId:id(a.courseId),topicId:id(a.topicId),groupId:id(a.groupId),source:text(a.source,100),difficulty:['easy','medium','hard'].includes(a.difficulty)?a.difficulty:'',totalQuestions:total,correct:kind==='scored'?correct:null,wrong:kind==='scored'?wrong:null,unanswered:kind==='scored'?unanswered:null,durationSeconds:integer(a.durationSeconds,0,604800),notes:text(a.notes,1000),createdAt:integer(a.createdAt,0,Number.MAX_SAFE_INTEGER)||0};
 });
 const mistakes=arr(x.mistakes).slice(-5000).filter(m=>m&&id(m.id)&&date(m.date)).map(m=>({id:id(m.id),date:date(m.date),attemptId:id(m.attemptId),courseId:id(m.courseId),topicId:id(m.topicId),reason:REASONS.includes(m.reason)?m.reason:'other',note:text(m.note,1000),resolved:!!m.resolved,createdAt:integer(m.createdAt,0,Number.MAX_SAFE_INTEGER)||0}));
 const reviews=arr(x.reviews).slice(-5000).filter(r=>r&&id(r.id)&&date(r.dueDate)).map(r=>({id:id(r.id),courseId:id(r.courseId),topicId:id(r.topicId),title:text(r.title,160),dueDate:date(r.dueDate),status:['done','skipped'].includes(r.status)?r.status:'pending',createdAt:integer(r.createdAt,0,Number.MAX_SAFE_INTEGER)||0,completedAt:integer(r.completedAt,0,Number.MAX_SAFE_INTEGER)||0,source:text(r.source,40)}));
 const exams=arr(x.exams).slice(-500).filter(e=>e&&id(e.id)&&date(e.date)).map(e=>({id:id(e.id),date:date(e.date),title:text(e.title,160),source:text(e.source,100),totalScore:typeof e.totalScore==='number'&&Number.isFinite(e.totalScore)?e.totalScore:null,obtainedScore:typeof e.obtainedScore==='number'&&Number.isFinite(e.obtainedScore)?e.obtainedScore:null,rank:integer(e.rank,1,10000000),rankTotal:integer(e.rankTotal,1,10000000),negativeMarking:!!e.negativeMarking,courseResults:arr(e.courseResults).slice(0,100).map(c=>({courseId:id(c.courseId),totalQuestions:integer(c.totalQuestions,0,100000),correct:integer(c.correct,0,100000),wrong:integer(c.wrong,0,100000),unanswered:integer(c.unanswered,0,100000),score:typeof c.score==='number'&&Number.isFinite(c.score)?c.score:null}))}));
 return {schemaVersion:SCHEMA_VERSION,attempts,mistakes,reviews,exams};
}
function score(a){
 if(!a||a.kind!=='scored')return {available:false,percent:null,answered:null,complete:false};
 const {totalQuestions:t,correct:c,wrong:w,unanswered:u}=a;
 if(t==null||c==null||w==null||u==null||t<=0||c+w+u!==t)return {available:false,percent:null,answered:c==null||w==null?null:c+w,complete:false};
 return {available:true,percent:c/t*100,answered:c+w,complete:true};
}
function summary(data,today){
 const s=normalize(data),valid=s.attempts.filter(a=>a.kind==='scored').map(a=>({a,r:score(a)})).filter(x=>x.r.available);
 const due=s.reviews.filter(r=>r.status==='pending'&&r.dueDate<=today).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
 const openMistakes=s.mistakes.filter(m=>!m.resolved);
 return {attemptCount:s.attempts.length,scoredCount:s.attempts.filter(a=>a.kind==='scored').length,instructionalCount:s.attempts.filter(a=>a.kind==='instructional').length,scoredAverage:valid.length?valid.reduce((n,x)=>n+x.r.percent,0)/valid.length:null,scoredSamples:valid.length,dueReviews:due.length,openMistakes:openMistakes.length,due};
}
function recommendations(data,courses){
 const d=normalize(data),out=[];
 for(const c of arr(courses))for(const t of arr(c.topics)){
  const rawAttempts=d.attempts.filter(a=>a.courseId===c.id&&a.topicId===t.id&&a.kind==='scored').sort((a,b)=>a.date.localeCompare(b.date)||a.createdAt-b.createdAt);
  const groups=new Map();rawAttempts.forEach(a=>{const r=score(a);if(!r.available)return;const key=a.difficulty||'unspecified';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r)});
  const comparable=[...groups.entries()].sort((a,b)=>b[1].length-a[1].length)[0]||['',[]],attempts=comparable[1];
  const mistakes=d.mistakes.filter(m=>m.courseId===c.id&&m.topicId===t.id&&!m.resolved).length;
  const avg=attempts.length>=2?attempts.reduce((n,x)=>n+x.percent,0)/attempts.length:null;
  if(!mistakes&&!(avg!==null&&avg<65))continue;
  const priority=mistakes*20+(avg===null?0:Math.max(0,65-avg));
  out.push({courseId:c.id,topicId:t.id,courseName:text(c.name,100),topicName:text(t.name,200),openMistakes:mistakes,average:avg,sampleCount:attempts.length,priority,reason:mistakes?mistakes+' اشتباه ثبت‌شدهٔ رفع‌نشده':('میانگین '+Math.round(avg)+'٪ در '+attempts.length+' آزمون کامل'),confidence:avg===null?'مبتنی بر اشتباه‌های ثبت‌شده':'مبتنی بر حداقل دو آزمون کامل'});
 }
 return out.sort((a,b)=>b.priority-a.priority).slice(0,5);
}
function diagnostics(){
 const checks=[];
 const check=(name,fn)=>{let ok=false;try{ok=!!fn()}catch{}checks.push({name,ok})};
 check('آزمون آموزشی امتیاز ساختگی ندارد',()=>score({kind:'instructional'}).percent===null);
 check('درصد فقط با داده کامل محاسبه می‌شود',()=>score({kind:'scored',totalQuestions:20,correct:12,wrong:null,unanswered:2}).available===false);
 check('درصد آزمون نمره‌دار درست محاسبه می‌شود',()=>score({kind:'scored',totalQuestions:20,correct:12,wrong:6,unanswered:2}).percent===60);
 check('داده ناقص نرمال‌سازی را متوقف نمی‌کند',()=>normalize({attempts:[{id:'x',date:'2026-02-30',kind:'scored'}]}).attempts.length===0);
 check('شناسه‌های خطرناک رد می‌شوند',()=>normalize({mistakes:[{id:'__proto__',date:'2026-11-29'}]}).mistakes.length===0);
 check('وضعیت مرور حفظ می‌شود',()=>normalize({reviews:[{id:'r1',dueDate:'2026-11-29',status:'done'}]}).reviews[0].status==='done');
 check('دلیل اشتباه به فهرست مجاز محدود است',()=>normalize({mistakes:[{id:'m1',date:'2026-11-29',reason:'<script>'}]}).mistakes[0].reason==='other');
 check('حذف دادهٔ ناشناخته موجب حدس نمره نمی‌شود',()=>score({kind:'scored',totalQuestions:10,correct:8,wrong:null,unanswered:null}).available===false);
 check('یک آزمون به‌تنهایی پیشنهاد ضعف نمی‌سازد',()=>recommendations({attempts:[{id:'a1',date:'2026-11-29',kind:'scored',courseId:'c1',topicId:'t1',totalQuestions:10,correct:2,wrong:8,unanswered:0}]},[{id:'c1',name:'زیست',topics:[{id:'t1',name:'فصل اول'}]}]).length===0);
 check('دو آزمون کامل ضعیف پیشنهاد مرور می‌سازند',()=>recommendations({attempts:[{id:'a1',date:'2026-11-28',kind:'scored',courseId:'c1',topicId:'t1',totalQuestions:10,correct:4,wrong:6,unanswered:0},{id:'a2',date:'2026-11-29',kind:'scored',courseId:'c1',topicId:'t1',totalQuestions:10,correct:5,wrong:5,unanswered:0}]},[{id:'c1',name:'زیست',topics:[{id:'t1',name:'فصل اول'}]}])[0].sampleCount===2);
 check('آزمون‌های با دشواری متفاوت با هم مقایسه نمی‌شوند',()=>recommendations({attempts:[{id:'a1',date:'2026-11-28',kind:'scored',courseId:'c1',topicId:'t1',difficulty:'easy',totalQuestions:10,correct:2,wrong:8,unanswered:0},{id:'a2',date:'2026-11-29',kind:'scored',courseId:'c1',topicId:'t1',difficulty:'hard',totalQuestions:10,correct:2,wrong:8,unanswered:0}]},[{id:'c1',name:'زیست',topics:[{id:'t1',name:'فصل اول'}]}]).length===0);
 return {version:VERSION,total:checks.length,passed:checks.filter(x=>x.ok).length,failed:checks.filter(x=>!x.ok),checks};
}
root.LearningEngine={VERSION,SCHEMA_VERSION,REASONS,normalize,score,summary,recommendations,diagnostics};
})(typeof globalThis!=='undefined'?globalThis:this);
