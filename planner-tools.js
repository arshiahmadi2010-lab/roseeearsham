function buildPlanScenarios(){
 const start=addD(today(),-wd(today())),end=addD(start,6),dates=Array.from({length:7},(_,i)=>addD(start,i));
 const courses=S.courses.filter(c=>c.topics.length>0);
 if(!courses.length)return [];
 const records=S.studyRecords.filter(r=>r.date>=start&&r.date<=today());
 const targets=S.targets||[];
 const actual=Object.fromEntries(courses.map(c=>[c.id,records.filter(r=>r.courseId===c.id).reduce((n,r)=>n+r.minutes,0)]));
 const topicQuality=(c,t)=>{const rr=records.filter(r=>r.courseId===c.id&&r.topicId===t.id&&r.tests>0),n=rr.reduce((a,r)=>a+r.tests,0),ok=rr.reduce((a,r)=>a+r.correct,0);return n?ok/n:(t.st===2?.85:t.st===1?.55:.35)};
 const slots=[];
 for(const date of dates){if(date<today())continue;for(const p of dayParts(date)){if(date===today()&&p.e<=nowMin())continue;if(doneLog(date,p.id))continue;slots.push({date,partId:p.id,minutes:p.e-p.s,name:p.name})}}
 const variants=[{id:'balanced',title:'متعادل',desc:'توزیع متوازن بر اساس هدف‌ها و وزن درس‌ها',weak:0,test:0},{id:'weakness',title:'تقویت نقاط ضعف',desc:'سهم بیشتر برای درس‌ها و مباحث با عملکرد ضعیف‌تر',weak:1,test:0},{id:'testing',title:'تمرکز بر تست',desc:'سهم بیشتر برای مباحثی که به تمرین تست بیشتری نیاز دارند',weak:0,test:1}];
 return variants.map(v=>{
  const remaining=Object.fromEntries(courses.map(c=>{const target=targets.filter(t=>t.courseId===c.id&&!t.topicId).reduce((n,t)=>n+t.weeklyMinutes,0);return[c.id,Math.max(0,(target||c.w*240)-actual[c.id])]}));
  const assignments=[],usedTopics={};
  for(const slot of slots){
   const ranked=courses.map(c=>{
    const courseTargets=targets.filter(t=>t.courseId===c.id),target=courseTargets.filter(t=>!t.topicId).reduce((n,t)=>n+t.weeklyMinutes,0),base=remaining[c.id]>0?remaining[c.id]:Math.max(15,(target||c.w*240)*.12);
    const weakScore=c.topics.length?1-Math.min(...c.topics.map(t=>topicQuality(c,t))):.5;
    const testCount=records.filter(r=>r.courseId===c.id).reduce((n,r)=>n+r.tests,0);
    return {c,score:base*(1+v.weak*weakScore*.8+v.test/(1+testCount/100))};
   }).sort((a,b)=>b.score-a.score);
   const chosen=ranked[0].c;
   const fixed=targets.find(t=>t.courseId===chosen.id&&t.topicId&&chosen.topics.some(z=>z.id===t.topicId));
   const topic=fixed?chosen.topics.find(t=>t.id===fixed.topicId):chosen.topics.slice().sort((a,b)=>topicQuality(chosen,a)-topicQuality(chosen,b))[0];
   if(!topic)continue;
   assignments.push({...slot,courseId:chosen.id,topicId:topic.id});
   remaining[chosen.id]=Math.max(0,remaining[chosen.id]-slot.minutes);
  }
  const totals=courses.map(c=>({courseId:c.id,name:c.name,minutes:assignments.filter(a=>a.courseId===c.id).reduce((n,a)=>n+a.minutes,0)})).filter(x=>x.minutes);
  return {...v,assignments,totals,weekStart:start,weekEnd:end};
 });
}
function scenarioV(){
 return `<h1>طراحی سناریوی برنامه</h1><p class="muted">سه چیدمان پیشنهادی از روی پارت‌های موجود، هدف‌های هفتگی و داده‌های واقعی ساخته می‌شود. هیچ تغییری تا زمان تأیید تو در برنامه اعمال نمی‌شود.</p><div class="card"><div class="row"><div class="grow"><b>هفتهٔ ${fj(PLAN_SCENARIOS[0]?.weekStart||addD(today(),-wd(today())),1)} تا ${fj(PLAN_SCENARIOS[0]?.weekEnd||addD(addD(today(),-wd(today())),6),1)}</b><small>فقط پارت‌های امروز و روزهای آینده بررسی می‌شوند.</small></div><button class="btn p" data-a="generateScenarios">ساخت سناریوها</button></div></div>${PLAN_SCENARIOS.map(s=>`<div class="card"><div class="row"><h2 class="grow">${s.title}</h2><span class="tag">${fa(s.assignments.length)} پارت</span></div><p class="muted">${s.desc}</p>${s.totals.map(t=>`<div class="row"><span class="grow">${esc(t.name)}</span><b>${fh(t.minutes)}</b></div>`).join('')||'<p class="muted">پارت آزادی برای برنامه‌ریزی پیدا نشد.</p>'}<button class="btn p block" data-a="applyScenario" data-id="${s.id}" ${s.assignments.length?'':'disabled'}>اعمال این سناریو در برنامه</button></div>`).join('')||'<div class="card"><p class="muted">برای ساخت سه پیشنهاد، دکمهٔ «ساخت سناریوها» را بزن.</p></div>'}`;
}
let PLAN_SCENARIOS=[];
function backlogV(){
 const plans=S.analytics?.plans||{},items=[];
 Object.keys(plans).filter(d=>d<today()).sort().forEach(date=>(plans[date]||[]).forEach(p=>{
  if(!p.included||p.deleted||p.status==='completed'||S.backlog.some(x=>x.date===date&&x.partId===p.id))return;
  const entries=S.timeEntries.filter(x=>x.date===date&&x.part===p.id),seconds=entries.length?entries.reduce((n,x)=>n+x.seconds,0):S.logs.filter(x=>x.date===date&&x.part===p.id).reduce((n,x)=>n+(+x.min||0)*60,0),actual=seconds/60,remaining=Math.max(0,(+p.plannedMinutes||0)-actual);
  if(remaining>0)items.push({date,partId:p.id,name:p.name,courseId:p.subjectId,planned:p.plannedMinutes,actual,remaining});
 }));
 return `<h1>صف جبران عقب‌ماندگی</h1><p class="muted">فقط برنامه‌های تاریخی‌ای نمایش داده می‌شوند که snapshot واقعی دارند. زمان انجام‌شده از ثبت‌های واقعی محاسبه می‌شود؛ برنامه‌های قدیمیِ بدون snapshot حدس زده نمی‌شوند.</p><div class="metric-grid"><div class="metric"><small>موارد نیازمند جبران</small><b>${fa(items.length)}</b></div><div class="metric"><small>کارهای جبرانی باز</small><b>${fa(S.tasks.filter(t=>!t.done&&t.priority==='high').length)}</b></div></div><div class="card"><h2>جلسه‌های انجام‌نشده یا ناقص</h2>${items.map(x=>`<div class="record-row"><div class="grow"><b>${esc(x.name||'پارت برنامه‌ریزی‌شده')}</b><small>${fj(x.date,1)} · ${esc(courseName(x.courseId))}</small><small>برنامه: ${fh(x.planned)} · ثبت واقعی: ${fh(x.actual)} · باقی‌مانده: ${fh(x.remaining)}</small></div><button class="btn p" data-a="recoverSession" data-date="${x.date}" data-pid="${x.partId}">تبدیل به کار جبرانی</button><button class="btn d" data-a="dismissBacklog" data-date="${x.date}" data-pid="${x.partId}">نادیده‌گرفتن</button></div>`).join('')||'<p class="muted">مورد ثبت‌شده‌ای برای جبران وجود ندارد.</p>'}</div><div class="card"><h2>کارهای جبرانی ثبت‌شده</h2>${S.tasks.filter(t=>t.priority==='high').map(t=>`<div class="record-row"><div class="grow"><b class="${t.done?'task-done':''}">${esc(t.title)}</b><small>${fj(t.due||today(),1)} · ${t.done?'انجام‌شده':'باز'}</small></div></div>`).join('')||'<p class="muted">هنوز کار جبرانی ساخته نشده.</p>'}</div>`;
}
function recommendationsV(){
 const rec=S.studyRecords,weak=[];
 for(const c of S.courses)for(const t of c.topics){const rr=rec.filter(x=>x.courseId===c.id&&x.topicId===t.id&&x.tests>0),tests=rr.reduce((n,x)=>n+x.tests,0),correct=rr.reduce((n,x)=>n+x.correct,0);if(tests>=5&&correct/tests<.6)weak.push({course:c.name,topic:t.name,tests,rate:Math.round(correct/tests*100)})}
 const overdue=S.reviews.filter(x=>!x.done&&x.due<today()),due=S.reviews.filter(x=>!x.done&&x.due===today()),pending=S.tasks.filter(x=>!x.done&&x.due&&x.due<today());
 const targetGaps=(S.targets||[]).map(t=>{const start=addD(today(),-wd(today())),r=rec.filter(x=>x.courseId===t.courseId&&(!t.topicId||x.topicId===t.topicId)&&x.date>=start&&x.date<=today()),minutes=r.reduce((n,x)=>n+x.minutes,0),tests=r.reduce((n,x)=>n+x.tests,0);return{t,minutes,tests}}).filter(x=>x.minutes<x.t.weeklyMinutes||x.tests<x.t.weeklyTests);
 return `<h1>پیشنهادهای داده‌محور</h1><p class="muted">این بخش از داده‌های ثبت‌شدهٔ خود برنامه استفاده می‌کند و فقط پیشنهاد می‌دهد؛ هیچ تغییری در برنامه بدون تأیید تو انجام نمی‌شود.</p><div class="card"><h2>مباحث نیازمند تقویت</h2>${weak.map(x=>`<div class="record-row"><div class="grow"><b>${esc(x.course)} · ${esc(x.topic)}</b><small>${fa(x.tests)} تست ثبت‌شده · ${fa(x.rate)}٪ پاسخ درست</small></div><button class="btn" data-a="go" data-v="reviews">برنامه‌ریزی مرور</button></div>`).join('')||'<p class="muted">برای مباحثی که حداقل ۵ تست ثبت‌شده و درصد کمتر از ۶۰٪ داشته باشند، فعلاً موردی پیدا نشد.</p>'}</div><div class="card"><h2>مرورهای سررسیدشده</h2><p>${fa(overdue.length)} مرور عقب‌افتاده و ${fa(due.length)} مرور مربوط به امروز داری.</p><button class="btn p" data-a="go" data-v="reviews">باز کردن صف مرور</button></div><div class="card"><h2>فاصله تا هدف هفتگی</h2>${targetGaps.map(x=>`<div class="record-row"><div class="grow"><b>${esc(S.courses.find(c=>c.id===x.t.courseId)?.name||'درس')} · ${esc(topicName(x.t.topicId)||'کل درس')}</b><small>زمان: ${fh(x.minutes)} از ${fh(x.t.weeklyMinutes)} · تست: ${fa(x.tests)} از ${fa(x.t.weeklyTests)}</small></div><button class="btn" data-a="go" data-v="academic">دیدن تحلیل</button></div>`).join('')||'<p class="muted">برای هدف‌های تعریف‌شده فاصلهٔ ثبت‌شده‌ای وجود ندارد یا هنوز هدفی ثبت نشده است.</p>'}</div><div class="card"><h2>کارهای عقب‌افتاده</h2><p>${fa(pending.length)} کار با موعد گذشته هنوز باز است.</p><button class="btn" data-a="go" data-v="strategy">مدیریت کارها</button></div>`;
}