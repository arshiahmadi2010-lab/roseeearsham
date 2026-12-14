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