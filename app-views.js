const TEHRAN_QUOTES=[
'تهران هدفمه؛ باید برای رسیدن بهش تلاش کنم.',
'دو سال دیگه می‌خوام زندگی تازه‌ای رو تو تهران شروع کنم.',
'فعلاً سهم من از تهران، همین ساعت‌های درس خوندنه.',
'یه روزی قراره این مسیر طولانی تموم بشه.',
'دلم می‌خواد دو سال دیگه از تصمیم‌های امروز خودم راضی باشم.',
'دانشگاه خوب تهران اتفاقی به دست نمیاد؛ باید براش وقت بذارم.',
'هنوز خیلی مونده، ولی بالاخره باید از یه جایی شروع کرد.',
'من تهران رو می‌خوام؛ نه فقط توی خیال، واقعاً.',
'هر پارت یه قدم کوچیکه به سمت همون چیزی که می‌خوام.',
'کاش یه روز برگردم این روزها رو ببینم و بگم ارزشش رو داشت.',
'فعلاً باید حواسم به هدفم باشه، حواس‌پرتی‌ها بعداً.',
'یه روزی از همین خیابون‌های تهران رد می‌شم و می‌دونم برای رسیدن بهش چقدر زحمت کشیدم.',
'قرار نیست همیشه راحت باشه؛ مهم اینه که ادامه بدم.',
'دلم می‌خواد آینده‌م رو همون‌جوری بسازم که تو ذهنمه.',
'تهران هنوز دوره، ولی منم قرار نیست دست روی دست بذارم.',
'امروز رو جدی بگیر؛ دو سال دیگه بهش احتیاج داری.',
'این همه آرزو دارم که حیفه براشون تلاش نکنم.',
'یه دانشگاه خوب تو تهران؛ هدفی که ارزش این همه تلاش رو داره.',
'فعلاً باید به قولی که به خودم دادم پایبند بمونم.',
'شاید روزهای الان معمولی باشن، ولی قراره منو به روزهای خاصی برسونن.',
'دلم یه شروع تازه تو تهران می‌خواد.',
'یه روزی این مسیر از خاطرات خوبم می‌شه.',
'لازم نیست هر روز فوق‌العاده باشم؛ فقط باید کارم رو انجام بدم.',
'تهران منتظر من نیست؛ این منم که باید خودم رو بهش برسونم.',
'دو سال دیگه می‌خوام نتیجهٔ این روزها رو ببینم.',
'هر بار که حوصله ندارم ولی شروع می‌کنم، یه قدم جلوترم.',
'هدفم رو یادم نره؛ بقیه چیزها رو می‌شه مدیریت کرد.',
'یه روزی روپوش سفیدم رو توی دانشگاهی تو تهران می‌پوشم.',
'فعلاً وقت ساختن آینده‌ست، نه فقط فکر کردن بهش.',
'می‌دونم چی می‌خوام؛ حالا باید براش تلاش کنم.',
'کاش زودتر برسه اون روزی که با خیال راحت به این روزها فکر کنم.',
'هنوز فرصت دارم؛ باید ازش درست استفاده کنم.',
'یه زندگی تو تهران هست که دلم می‌خواد تجربه‌ش کنم.',
'امروز شاید فقط چند ساعت درس باشه، ولی برای من معنی بیشتری داره.',
'قرار نیست مسیرم رو با سرعت بقیه مقایسه کنم.',
'من برای یه هدف مشخص دارم این روزها رو می‌گذرونم.',
'دلم می‌خواد وقتی به تهران رسیدم، بدونم کم نذاشتم.',
'یه روزی این همه تست و کتاب و برنامه‌ریزی تموم می‌شه.',
'هدفم هنوز همونه؛ دندان‌پزشکی تهران.',
'حتی اگه امروز خوب پیش نرفت، فردا دوباره شروع می‌کنم.',
'بعضی چیزها ارزش دو سال صبر و تلاش رو دارن.',
'می‌خوام به جایی برسم که الان فقط تصورش می‌کنم.',
'فعلاً باید روی چیزی تمرکز کنم که دست خودمه.',
'یه روزی این مسیر سخت، بخشی از داستان رسیدنم می‌شه.',
'تهران رو برای خودم می‌خوام؛ برای آینده‌ای که انتخابش کردم.',
'هر روز لازم نیست انگیزه داشته باشم؛ گاهی فقط باید شروع کنم.',
'هنوز به اون روز نرسیدم، ولی دارم بهش نزدیک می‌شم.',
'می‌خوام دو سال دیگه بگم: خوب شد که تسلیم نشدم.',
'یه قرار قشنگ برای بعد کنکور دارم؛ فعلاً باید به هدفم برسم.',
'این فقط کنکور نیست؛ شروع زندگی‌ایه که می‌خوام برای خودم بسازم.'
];
let TEHRAN_ACTIVE_QUOTE=TEHRAN_QUOTES[0],TEHRAN_LAST_VIEW=null;
function selectTehranQuote(){
 const key='planner.tehran-quotes.v1';let state={remaining:[],last:-1};
 try{const raw=localStorage.getItem(key);if(raw){const parsed=JSON.parse(raw);if(parsed&&Array.isArray(parsed.remaining))state=parsed}}catch(e){}
 let remaining=state.remaining.filter(i=>Number.isInteger(i)&&i>=0&&i<TEHRAN_QUOTES.length);
 if(!remaining.length)remaining=Array.from({length:TEHRAN_QUOTES.length},(_,i)=>i);
 let pos=Math.floor(Math.random()*remaining.length);
 if(remaining.length===TEHRAN_QUOTES.length&&Number.isInteger(state.last)&&remaining[pos]===state.last)pos=(pos+1)%remaining.length;
 const selected=remaining.splice(pos,1)[0];
 TEHRAN_ACTIVE_QUOTE=TEHRAN_QUOTES[selected];
 try{localStorage.setItem(key,JSON.stringify({remaining,last:selected}))}catch(e){}
}
function tehranPoster(){return `<section class="tehran-poster" aria-label="تهران؛ هدف من"><img class="tehran-poster-bg" src="/tehran-animated.svg" alt="نمای متحرک تهران و برج میلاد در غروب و شب" loading="eager" decoding="async"><div class="tehran-poster-haze"></div><div class="tehran-poster-light"></div><div class="tehran-poster-copy"><div class="tehran-poster-kicker" dir="ltr">TEHRAN IS THE GOAL</div><div class="tehran-poster-quote">${esc(TEHRAN_ACTIVE_QUOTE)}</div><div class="tehran-poster-footer">دندان‌پزشکی • تهران</div></div></section>`;}
function homeDayClock(parts,assigned,now,completed){
 const date=today();
 const valid=[];
 const laneEnds=[];
 const sorted=parts.map(p=>{
  const start=Math.max(0,Math.min(1440,Number(p.s)));
  const end=Math.max(0,Math.min(1440,Number(p.e)));
  return {p,start,end,a:asg(date,p)};
 }).filter(x=>Number.isFinite(x.start)&&Number.isFinite(x.end)&&x.end>x.start)
   .sort((a,b)=>a.start-b.start||a.end-b.end);
 for(const item of sorted){
  let lane=laneEnds.findIndex(end=>end<=item.start);
  if(lane<0)lane=laneEnds.length;
  laneEnds[lane]=item.end;
  item.lane=lane;
  const courseId=item.a?.c||'',course=courseId?cname(courseId):'بدون درس';
  const rawColor=courseId?C(courseId)?.color:null;
  item.color=typeof rawColor==='string'&&/^#[0-9a-f]{3,8}$/i.test(rawColor)?rawColor:'#8993a5';
  item.course=course;
  item.done=!!doneLog(date,item.p.id);
  item.current=now>=item.start&&now<item.end;
  valid.push(item);
 }
 const laneStep=laneEnds.length>6?Math.max(9,78/(laneEnds.length-1)):15;
 const radii=Array.from({length:Math.max(1,laneEnds.length)},(_,i)=>146-i*laneStep);
 const point=(angle,r)=>{
  const rad=angle*Math.PI/180;
  return {x:200+Math.cos(rad)*r,y:200+Math.sin(rad)*r};
 };
 const arcPath=(start,end,r)=>{
  const a0=start/1440*360-90,a1=end/1440*360-90,span=end-start,p0=point(a0,r);
  if(span>=1439.999){
   const pm=point(a0+180,r),p1=point(a0+360,r);
   return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${r} ${r} 0 0 1 ${pm.x.toFixed(2)} ${pm.y.toFixed(2)} A ${r} ${r} 0 0 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }
  const p1=point(a1,r),large=span>720?1:0;
  return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
 };
 const tracks=radii.map(r=>`<circle class="home-clock-track-ring" cx="200" cy="200" r="${r}"></circle>`).join('');
 const ticks=Array.from({length:24},(_,hour)=>{
  const angle=hour*15-90,outer=point(angle,159),inner=point(angle,hour%6===0?145:hour%3===0?150:153);
  return `<line class="home-clock-hour-tick${hour%6===0?' is-major':''}${hour%3===0?' is-medium':''}" x1="${inner.x.toFixed(2)}" y1="${inner.y.toFixed(2)}" x2="${outer.x.toFixed(2)}" y2="${outer.y.toFixed(2)}" data-hour="${hour}"></line>`;
 }).join('');
 const labels=[0,3,6,9,12,15,18,21].map(hour=>{
  const p=point(hour*15-90,178);
  return `<text class="home-clock-hour-label${hour%6===0?' is-major':''}" x="${p.x.toFixed(2)}" y="${p.y.toFixed(2)}" data-hour="${hour}" text-anchor="middle" dominant-baseline="central">${fa(String(hour).padStart(2,'0'))}</text>`;
 }).join('');
 const arcs=valid.map(item=>{
  const {p,start,end,lane,color,course,done,current}=item,r=radii[lane]||80;
  const title=`${course} · ${p.name||'پارت مطالعه'} · ${ftime(start)} تا ${ftime(end)}`;
  const d=arcPath(start,end,r);
  return `<g class="home-clock-part${done?' is-done':''}${current?' is-current':''}${item.a?'':' is-unassigned'}" data-a="editp" data-date="${esc(date)}" data-pid="${esc(p.id)}" data-lane="${lane}" role="button" tabindex="0" aria-label="ویرایش ${esc(title)}" aria-pressed="false"><title>${esc(title)}</title><path class="home-clock-part-arc" d="${d}" style="--clock-part-color:${color}"></path><path class="home-clock-part-hit" d="${d}"></path></g>`;
 }).join('');
 return `<section class="home-day-clock home-day-dial-card" aria-label="ساعت ۲۴ ساعتهٔ برنامهٔ امروز"><header class="home-clock-header"><h2>${ico('clock',20)} ساعت ۲۴ساعتهٔ امروز</h2></header><div class="home-clock-dial-wrap"><svg class="home-clock-dial" viewBox="0 0 400 400" role="img" aria-label="صفحهٔ ساعت شبانه‌روزی از ساعت صفر تا بیست‌وچهار"><circle class="home-clock-face" cx="200" cy="200" r="184"></circle><circle class="home-clock-outer-ring" cx="200" cy="200" r="166"></circle>${tracks}${ticks}${arcs}<g id="homeClockNowHand" class="home-clock-now-hand" transform="rotate(${(-90+now/4).toFixed(2)} 200 200)"><line x1="200" y1="200" x2="200" y2="104"></line><circle class="home-clock-now-dot" cx="200" cy="53" r="5"></circle></g>${labels}<circle class="home-clock-center" cx="200" cy="200" r="55"></circle><text class="home-clock-center-caption" x="200" y="185" text-anchor="middle">زمان فعلی</text><text class="home-clock-center-time" id="homeClockTime" x="200" y="216" text-anchor="middle" direction="ltr">${ftime(now)}</text></svg></div></section>`;
}

const KONKUR_1407_TARGET=new Date(2028,5,30,8,0,0,0);
function konkourRemaining(){return Math.max(0,KONKUR_1407_TARGET.getTime()-Date.now())}
function konkourDays(){return Math.floor(konkourRemaining()/86400000)}
function updateKonkourDayLabel(){const el=document.getElementById('konkurCountdownDays');if(el)el.textContent=fa(konkourDays())}
if(!window.__konkurCountdownTicker){window.__konkurCountdownTicker=setInterval(updateKonkourDayLabel,30000)}

function homeV(){
 const t=today(),now=nowMin(),dw=wd(t),[jy,jm,jd]=J(t);
 const actual=minOn(t)+(S.activeTimer&&S.activeTimer.date===t?timerSeconds()/60:0);
 const target=planOn(t),pct=target?Math.round(actual/target*100):0,ringPct=Math.min(100,pct),ringDash=(ringPct/100*270.18).toFixed(1);
 const parts=dayParts(t).slice().sort((a,b)=>a.s-b.s);
 const assigned=parts.map(p=>({p,a:asg(t,p)})).filter(x=>x.a);
 const completed=assigned.filter(x=>doneLog(t,x.p.id)).length;
 const active=S.activeTimer&&S.activeTimer.date===t?parts.find(p=>p.id===S.activeTimer.part):null;
 const current=assigned.find(x=>now>=x.p.s&&now<x.p.e&&!doneLog(t,x.p.id));
 const next=assigned.find(x=>x.p.s>now&&!doneLog(t,x.p.id));
 const firstPending=assigned.find(x=>!doneLog(t,x.p.id));
 const focus=active||current?.p||next?.p||firstPending?.p||null;
 const assignment=focus?asg(t,focus):null;
 const live=!!(S.activeTimer&&S.activeTimer.date===t);
 const greeting=new Date().getHours()<12?'صبح بخیر':new Date().getHours()<17?'روز بخیر':'عصر بخیر';
 const remaining=Math.max(0,assigned.length-completed);
 const progressText=target?fa(pct)+'٪ از هدف زمانی امروز':'هدف زمانی تنظیم نشده';
 const focusLabel=live?'جلسهٔ در حال اجرا':current?.p?.id===focus?.id?'زمان مطالعه رسیده':'قدم بعدی';
 let focusHtml='';
 if(focus&&assignment){
  const status=live?'جلسه‌ات در حال اجراست؛ با تمرکز ادامه بده.':current?.p?.id===focus.id?'این پارت در بازهٔ فعلی قرار دارد.':'برای شروع پارت بعدی آماده شو.';
  focusHtml=`<section class="home-focus-card home-focus-premium" data-dashboard-widget="focus">
   <div class="home-focus-top"><span class="home-focus-status"><i></i>${focusLabel}</span><span class="home-focus-time">${ftime(focus.s)} – ${ftime(focus.e)}</span></div>
   <div class="home-focus-overline">درس پیشنهادی</div>
   <div class="home-focus-name">${esc(cname(assignment.c))}</div>
   <div class="home-focus-detail">${esc(focus.name||'پارت مطالعه')}${assignment.tp&&T_(assignment.c,assignment.tp)?' · '+esc(T_(assignment.c,assignment.tp).name):''}</div>
   <div class="home-focus-divider"></div>
   <div class="home-focus-foot"><span>${status}</span><b>${fmin(focus.e-focus.s)}</b></div>
   <button class="btn p home-focus-button" data-a="quickStart">${live?'ادامهٔ مطالعه':'شروع این پارت'} <span aria-hidden="true">←</span></button>
  </section>`;
 }else{
  focusHtml=`<section class="home-focus-card home-focus-premium home-focus-empty" data-dashboard-widget="focus">
   <div class="home-focus-status"><i></i>قدم بعدی</div>
   <div class="home-focus-overline">برای ادامهٔ مسیر</div>
   <h2>${assigned.length?'امروزت را عالی پیش بردی':'یک برنامهٔ خوب، شروع یک روز خوب است'}</h2>
   <p>${assigned.length?'پارت‌های برنامه‌ریزی‌شدهٔ امروز را به پایان رسانده‌ای. اگر خواستی می‌توانی مطالعهٔ آزاد داشته باشی.':'برای امروز پارت درسی ثبت نشده؛ از برنامهٔ هفتگی شروع کن و روزت را بچین.'}</p>
   <button class="btn p home-focus-button" data-a="${assigned.length?'freeStudyOpen':'go'}" ${assigned.length?'':'data-v="plan"'}>${assigned.length?'شروع مطالعهٔ آزاد':'ساخت برنامهٔ امروز'} <span aria-hidden="true">←</span></button>
  </section>`;
 }
 const agenda=parts.length?parts.slice(0,4).map(p=>{
  const a=asg(t,p),done=doneLog(t,p.id),isNow=now>=p.s&&now<p.e,course=a?cname(a.c):'پارت خالی';
  return `<button class="home-agenda-item ${done?'is-done':''} ${isNow?'is-current':''}" data-a="editp" data-date="${t}" data-pid="${p.id}">
   <span class="home-agenda-time">${ftime(p.s)}</span><span class="home-agenda-marker"></span>
   <span class="home-agenda-copy"><b>${esc(course)}</b><small>${esc(p.name)} · ${fmin(p.e-p.s)}</small></span>
   <span class="home-agenda-state">${done?'✓':isNow?'اکنون':a?'':'خالی'}</span>
  </button>`;
 }).join(''):'<div class="home-agenda-empty">هنوز پارت زمانی برای امروز تعریف نشده است.</div>';
 let h=`<div class="home-page home-dashboard home-dashboard-v4">
  <header class="home-welcome home-welcome-v4">
   <div class="home-welcome-copy"><span class="home-welcome-kicker">${greeting}، خوش اومدی</span><h1>امروز، فرصت تازه‌ایه.</h1><p>${DAYS[dw]}، ${fa(jd)} ${MONTHS[jm-1]} ${fa(jy)} <span class="home-live-clock">· ${new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}</span></p></div>
   <div class="home-date-mark home-date-mark-v4"><span>${fa(jd)}</span><small>${MONTHS[jm-1]}</small><i></i></div>
  </header>

  <button class="konkur-countdown-card" type="button" data-a="examCountdown" aria-label="نمایش جزئیات شمارش معکوس کنکور ۱۴۰۷">
   <span class="konkur-countdown-orbit" aria-hidden="true">✦</span>
   <span class="konkur-countdown-icon" aria-hidden="true">${ico('graduation-cap',26)}</span>
   <span class="konkur-countdown-copy"><small>تا روزی که براش تلاش می‌کنی</small><strong><b id="konkurCountdownDays">${fa(konkourDays())}</b><i>روز</i></strong><em>تا کنکور ۱۴۰۷</em></span>
   <span class="konkur-countdown-open"><span>جزئیات شمارش معکوس</span><b aria-hidden="true">←</b></span>
  </button>

  <section class="home-today-overview" aria-label="خلاصهٔ امروز">
   <div class="home-today-overview-head"><div><span class="home-v4-kicker">نمای کلی روز</span><b>قدم‌به‌قدم جلو برو</b></div><span class="home-plan-count">${fa(completed)} از ${fa(assigned.length)} پارت</span></div>
   <div class="home-today-overview-grid home-today-overview-grid-v2">
    <div class="home-today-clock-wrap">${homeDayClock(parts,assigned,now,completed)}</div>
    <div class="home-today-focus-wrap">${focusHtml}</div>
   </div>
   <div class="home-progress-v4 home-progress-chart" data-dashboard-widget="progress">
    <div class="home-progress-v4-head"><div><b>پیشرفت مطالعه</b><span>نسبت زمان مطالعهٔ واقعی به مجموع زمان پارت‌های برنامه‌ریزی‌شده</span></div></div>
    <div class="home-progress-chart-body">
     <div class="home-progress-ring" role="img" aria-label="${target?fa(pct)+' درصد پیشرفت زمانی':'برای امروز پارت برنامه‌ریزی‌شده‌ای ثبت نشده است'}">
      <svg viewBox="0 0 100 100" aria-hidden="true"><circle class="home-progress-ring-track" cx="50" cy="50" r="43"></circle><circle class="home-progress-ring-value" cx="50" cy="50" r="43" stroke-dasharray="${ringDash} 270.18"></circle></svg>
      <div class="home-progress-ring-label"><strong>${target?fa(pct)+'٪':'—'}</strong><span>پیشرفت زمانی</span></div>
     </div>
     <div class="home-progress-chart-details">
      <div><span class="home-progress-dot actual"></span><span>زمان مطالعهٔ واقعی</span><b>${fmin(actual)}</b></div>
      <div><span class="home-progress-dot target"></span><span>زمان کل پارت‌ها</span><b>${target?fmin(target):'—'}</b></div>
      <div><span class="home-progress-dot remain"></span><span>${pct>100?'بیشتر از برنامه': 'زمان باقی‌مانده'}</span><b>${target?(pct>100?fmin(actual-target):fmin(Math.max(0,target-actual))):'—'}</b></div>
     </div>
    </div>
   </div>
  </section>
  <section class="home-v4-stats" data-dashboard-widget="summary">
   <article class="home-v4-stat"><span class="home-v4-stat-icon">${ico('clock',23)}</span><div><b>${fmin(actual)}</b><small>زمان مطالعهٔ امروز</small></div></article>
   <article class="home-v4-stat"><span class="home-v4-stat-icon">${ico('check-circle',23)}</span><div><b>${fa(completed)} / ${fa(assigned.length)}</b><small>پارت تکمیل‌شده</small></div></article>
   <article class="home-v4-stat"><span class="home-v4-stat-icon">${ico('flame',23)}</span><div><b>${fa(streak())} روز</b><small>استمرار مطالعه</small></div></article>
  </section>
  <div class="home-v4-content-grid">
   <section class="home-v4-panel home-agenda-panel">
    <div class="home-v4-panel-head"><div><span class="home-v4-kicker">برنامهٔ امروز</span><h2>مسیر امروزت</h2><p>${remaining?fa(remaining)+' پارت باقی‌مانده':'برنامهٔ امروزت'}</p></div><button class="home-v4-text-link" data-a="go" data-v="plan">مشاهدهٔ برنامه <span>←</span></button></div>
    <div class="home-agenda-list">${agenda}</div>
    ${parts.length>4?'<button class="home-agenda-more" data-a="go" data-v="plan">مشاهدهٔ همهٔ پارت‌ها</button>':''}
   </section>
   <section class="home-v4-panel home-actions-panel" data-dashboard-widget="shortcuts">
    <div class="home-v4-panel-head"><div><span class="home-v4-kicker">میان‌برها</span><h2>دسترسی سریع</h2><p>کارهای پرکاربردت، یک‌جا</p></div></div>
    <div class="home-v4-actions">
     <button class="home-v4-action home-v4-action-primary" data-a="quickStart"><span class="home-action-icon">${ico('play',21)}</span><b>${live?'ادامهٔ تایمر':'شروع مطالعه'}</b><small>رفتن به جلسهٔ مطالعه</small></button>
     <button class="home-v4-action" data-a="freeStudyOpen"><span class="home-action-icon">${ico('plus',21)}</span><b>مطالعهٔ آزاد</b><small>شروع خارج از برنامه</small></button>
     <button class="home-v4-action" data-a="go" data-v="record"><span class="home-action-icon">${ico('pen-line',21)}</span><b>ثبت مطالعه و تست</b><small>ثبت فعالیت روزانه</small></button>
     <button class="home-v4-action" data-a="go" data-v="goals"><span class="home-action-icon">${ico('target',21)}</span><b>هدف‌های تحصیلی</b><small>پیگیری هدف‌های واقعی</small></button>
     <button class="home-v4-action" data-a="go" data-v="exams"><span class="home-action-icon">${ico('clipboard-list',21)}</span><b>آزمون‌ها</b><small>ثبت و تحلیل آزمون</small></button>
     <button class="home-v4-action" data-a="deskOpen"><span class="home-action-icon">${ico('layout-dashboard',21)}</span><b>حالت رومیزی</b><small>نمای متمرکز مطالعه</small></button>
    </div>
   </section>
  </div>
  ${!S.courses.length?`<section class="home-v4-tools home-v4-onboarding"><div class="home-v4-tools-copy"><span class="home-v4-kicker">شروع کار</span><b>اولین درس‌هایت را اضافه کن</b><p>درس‌ها و مبحث‌ها را تعریف کن تا برنامه‌ریزی و ثبت مطالعه را شروع کنی.</p></div><button class="btn p" data-a="go" data-v="courses">افزودن درس‌ها</button></section>`:''}
 </div>`;
 return h;
}
function yearV(){
 const t=today(),cy=J(t)[0];if(PYr==null)PYr=cy;const y=PYr,months=[];let total=0,active=0,parts=0,rows='';
 for(let m=1;m<=12;m++){const days=jml(y,m);let monthTotal=0,cells='';for(let day=1;day<=days;day++){const dt=isoJ(y,m,day),mins=planOn(dt),count=dayParts(dt).filter(p=>asg(dt,p)).length;monthTotal+=mins;if(mins>0)active++;parts+=count;cells+='<button class="planner-year-day'+(dt===t?' is-today':'')+'" data-a="sday" data-d="'+dt+'" title="'+fj(dt)+' · '+fmin(mins)+'"><b>'+fa(day)+'</b></button>'}total+=monthTotal;months.push({m:m,v:monthTotal});rows+='<div class="planner-year-month"><div class="planner-year-month-head"><b>'+MONTHS[m-1]+'</b><span>'+(monthTotal?fmin(monthTotal):'بدون برنامه')+'</span></div><div class="planner-year-days">'+cells+'</div></div>'}
 const best=months.reduce((a,b)=>b.v>a.v?b:a,{m:0,v:0}),max=Math.max(1,...months.map(x=>x.v));
 const bars=months.map(x=>'<div class="planner-year-bar"><span>'+MONTHS[x.m-1]+'</span><i><b style="width:'+(x.v/max*100)+'%"></b></i><small>'+(x.v?fmin(x.v):'—')+'</small></div>').join('');
 return '<div class="planner-period-head"><button class="btn" data-a="ynav" data-k="-1">سال قبل</button><div><span>چشم‌انداز برنامه‌ریزی</span><b>سال '+fa(y)+'</b></div><button class="btn" data-a="ynav" data-k="1">سال بعد</button></div>'+
 '<section class="planner-period-summary"><div><small>زمان برنامه‌ریزی‌شدهٔ سال</small><b>'+fmin(total)+'</b></div><div><small>روزهای دارای برنامه</small><b>'+fa(active)+' روز</b></div><div><small>مجموع پارت‌ها</small><b>'+fa(parts)+'</b></div><div><small>پرمحتواترین ماه</small><b>'+(best.v?MONTHS[best.m-1]:'—')+'</b></div></section>'+
 '<section class="card planner-year-trend"><div class="planner-period-section-head"><div><span class="planner-eyebrow">مقایسهٔ ماه‌ها</span><h2>توزیع برنامه در سال</h2></div><p class="muted sm">بر اساس زمان پارت‌های برنامه‌ریزی‌شده</p></div>'+bars+'</section>'+
 '<section class="card planner-year-calendar"><div class="planner-period-section-head"><div><span class="planner-eyebrow">تقویم سالانه</span><h2>نمای فشردهٔ روزها</h2></div><p class="muted sm">برای رفتن به برنامهٔ هر روز، روی شمارهٔ آن بزن.</p></div>'+rows+'</section>';
}
function statsVBase(){
 const t=today(),[jy,jm]=J(t),selected=ST_DATE||t,cutoff=statsStartDate();
 const live=d=>statsIncludesDate(d)&&S.activeTimer&&S.activeTimer.date===d?timerSeconds()/60:0;
 const actual=d=>statsMinOn(d)+live(d);
 const statsLogList=statsLogs();
 const statsTimeEntries=S.timeEntries.filter(x=>statsIncludesDate(x.date));
 const statsPlannedOn=d=>statsIncludesDate(d)?plannedOn(d):0;
 const pct=(a,b)=>b?Math.round(a/b*100):null;
 const sum=(a,b)=>{let n=0;for(let d=a;d<=b;d=addD(d,1))n+=actual(d);return n};
 const planSum=(a,b)=>{let n=0;for(let d=a;d<=b;d=addD(d,1))n+=statsPlannedOn(d);return n};
 const dayTotal=actual(selected),dayPlan=statsPlannedOn(selected),daySnap=statsIncludesDate(selected)&&Array.isArray(S.analytics?.plans?.[selected])?S.analytics.plans[selected].filter(p=>p&&p.subjectId&&p.kind!=='unscheduled'&&!p.deleted&&p.included!==false):null,assigned=daySnap||(statsIncludesDate(selected)?dayParts(selected).filter(p=>asg(selected,p)):[]),completed=daySnap?daySnap.filter(p=>p.status==='completed'):assigned.filter(p=>doneLog(selected,p.id)),assignedCount=assigned.length,completedCount=completed.length;
 const dayLogs=statsLogList.filter(l=>l.date===selected&&(+l.min||0)>0),byCourse={};
 dayLogs.filter(l=>l.c).forEach(l=>byCourse[l.c]=(byCourse[l.c]||0)+(+l.min||0));if(S.activeTimer&&S.activeTimer.date===selected){const p=dayParts(selected).find(p=>p.id===S.activeTimer.part),a=p&&asg(selected,p),m=timerSeconds()/60;if(a){const lesson=[a,...(a.half?.c?[a.half]:[])].find(x=>String(x.c)===String(S.activeTimer.courseId||''))||a;byCourse[lesson.c]=(byCourse[lesson.c]||0)+m}}
 const dayCourses=Object.keys(byCourse).sort((a,b)=>byCourse[b]-byCourse[a]);
 const entries=statsTimeEntries.filter(x=>x.date===selected),manualEntries=dayLogs.filter(x=>x.src==='manual').length,sessionCount=entries.length+manualEntries;
 const avgSession=sessionCount?dayTotal/sessionCount:0;
 const weekStart=addD(t,-wd(t)),weekEnd=addD(weekStart,6),weekDays=Array.from({length:7},(_,i)=>{const d=addD(weekStart,i);return{d,a:actual(d),p:statsPlannedOn(d)}});
 const weekActual=sum(weekStart,weekEnd),weekPlan=planSum(weekStart,weekEnd),weekDayCount=Math.max(0,Math.min(7,diff(weekEnd,cutoff&&cutoff>weekStart?cutoff:weekStart)+1));
 const monthStart=isoJ(jy,jm,1),monthEnd=isoJ(jy,jm,jml(jy,jm)),monthActual=sum(monthStart,monthEnd),monthPlan=planSum(monthStart,monthEnd);
 const yearStart=isoJ(jy,1,1),yearEnd=isoJ(jy,12,jml(jy,12)),yearActual=sum(yearStart,yearEnd);
 const allTotal=statsLogList.reduce((n,l)=>n+(+l.min||0),0)+live(t),activeDates=[...new Set(statsLogList.filter(l=>l.min>0).map(l=>l.date).concat(statsTimeEntries.filter(x=>x.seconds>0).map(x=>x.date)))],activeDays=activeDates.length;
 const allAvg=activeDays?allTotal/activeDays:0,timerMinutes=statsTimeEntries.filter(x=>x.method==='timer').reduce((n,x)=>n+(+x.seconds||0)/60,0),manualMinutes=statsTimeEntries.filter(x=>x.method!=='timer').reduce((n,x)=>n+(+x.seconds||0)/60,0)+statsLogList.filter(x=>x.src==='manual').reduce((n,x)=>n+(+x.min||0),0),sessionCountAll=statsTimeEntries.length+statsLogList.filter(x=>x.src==='manual').length,avgSessionAll=sessionCountAll?allTotal/sessionCountAll:0,peakHour=Object.entries(statsLogList.filter(x=>x.h!=null).reduce((o,x)=>(o[x.h]=(o[x.h]||0)+(+x.min||0),o),{})).sort((a,b)=>b[1]-a[1])[0];
 const dailyTotals={};statsLogList.forEach(l=>dailyTotals[l.date]=(dailyTotals[l.date]||0)+(+l.min||0));
 const best=Object.entries(dailyTotals).sort((a,b)=>b[1]-a[1])[0];
 const maxWeek=Math.max(60,...weekDays.map(x=>Math.max(x.a,x.p)));
 const weekBars=weekDays.map(x=>`<div class=stats-bar-col><div class=stats-bar-pair><i class=stats-plan style="height:${x.p/maxWeek*100}%"></i><i class=stats-actual style="height:${x.a/maxWeek*100}%"></i></div><b>${x.a?fmin(x.a):'۰'}</b><small>${DAYS[wd(x.d)]}</small></div>`).join('');
 const last30=Array.from({length:30},(_,i)=>{const d=addD(t,-29+i);return{d,v:actual(d)}}),max30=Math.max(1,...last30.map(x=>x.v));
 const heat=last30.map(x=>`<button class="stats-heat${x.v?' active':''}" data-a=statsDay data-d=${x.d} style="--heat:${x.v/max30}" title="${fj(x.d,1)} · ${fmin(x.v)}"><b>${fa(parse(x.d).getDate())}</b></button>`).join('');
 const yearMonths=Array.from({length:12},(_,i)=>({m:i+1,v:sum(isoJ(jy,i+1,1),isoJ(jy,i+1,jml(jy,i+1)))})),maxYear=Math.max(1,...yearMonths.map(x=>x.v));
 const yearBars=yearMonths.map(x=>`<div class=stats-month-col><i style="height:${x.v/maxYear*100}%"></i><small>${MONTHS[x.m-1].slice(0,3)}</small><b>${x.v?fmin(x.v):'۰'}</b></div>`).join('');
 const from=ST_RANGE_FROM||addD(t,-29),to=ST_RANGE_TO||t,rangeValid=isISODate(from)&&isISODate(to)&&from<=to;
 const rangeDays=rangeValid?diff(to,from)+1:0,rangeActual=rangeValid?sum(from,to):0,rangePlan=rangeValid?planSum(from,to):0,prevFrom=rangeValid?addD(from,-rangeDays):'',prevTo=rangeValid?addD(from,-1):'',prevActual=rangeValid?sum(prevFrom,prevTo):0,rangeDelta=prevActual?Math.round((rangeActual-prevActual)/prevActual*100):null;
 const course30={};statsLogList.filter(l=>l.date>=addD(t,-29)&&l.date<=t&&l.c&&l.min>0).forEach(l=>course30[l.c]=(course30[l.c]||0)+l.min);if(S.activeTimer&&S.activeTimer.date>=addD(t,-29)&&S.activeTimer.date<=t){const p=dayParts(t).find(p=>p.id===S.activeTimer.part),a=p&&asg(t,p),m=timerSeconds()/60;if(a){course30[a.c]=(course30[a.c]||0)+m/(a.half?.c?2:1);if(a.half?.c)course30[a.half.c]=(course30[a.half.c]||0)+m/2}}
 const courseKeys=Object.keys(course30).sort((a,b)=>course30[b]-course30[a]),courseMax=Math.max(1,...courseKeys.map(k=>course30[k])),courseTotal=courseKeys.reduce((n,k)=>n+course30[k],0);
 const dayTitle=selected===t?'امروز':fj(selected,1);
 const pctText=(a,b)=>{const p=pct(a,b);return p==null?'—':fa(p)+'٪'};
 const taskPct=assignedCount?Math.round(completedCount/assignedCount*100):null;
 return `<div class=stats-page>
 <header class=stats-heading><div class=home-eyebrow>STUDY STATISTICS</div><h1>آمار مطالعه</h1><p class=muted>تصویر روشن و دقیق از زمان، استمرار و روند مطالعه‌ات.${cutoff?' محاسبه از '+fj(cutoff,1)+' آغاز شده است.':''}</p><button class="btn p" data-a=exportReport>خروجی CSV گزارش‌ها</button><button class="btn d" data-a="resetStatsStart">ریست کامل آمار</button></header>
 <section class=stats-overview><div class=stats-overview-main><small>مجموع کل مطالعه</small><strong>${fmin(allTotal)}</strong><span>میانگین روزهای فعال: ${fmin(allAvg)} ساعت</span></div><div class=stats-overview-grid><div><b>${fa(activeDays)}</b><small>روز فعال</small></div><div><b>${fa(sessionCountAll)}</b><small>جلسه ثبت زمان</small></div><div><b>${fa(statsStreak())}</b><small>روز استمرار فعلی</small></div><div><b>${best?fmin(best[1]):'—'}</b><small>بیشترین مطالعه روزانه</small></div></div></section>
 <section class=card stats-section><div class=row><div class=grow><h2>گزارش یک روز مشخص</h2><p class=muted>هر تاریخی را انتخاب کن؛ حتی روزهای خیلی قبل‌تر.</p></div><button class=btn data-a=statsToday>امروز</button></div>
 <div class=stats-date-nav><button class=btn data-a=statsPrev aria-label="روز قبل">‹</button><label><span>${dayTitle}</span><input type=date data-stats-date value="${selected}"></label><button class=btn data-a=statsNext aria-label="روز بعد">›</button></div>
 <div class=stats-day-hero><div><small>زمان مطالعه</small><strong>${fmin(dayTotal)}</strong><span>از ${dayPlan?fmin(dayPlan):'بدون هدف ثبت‌شده'}</span></div><div class=stats-day-ring>${ring(dayPlan?Math.min(1,dayTotal/dayPlan):0,pctText(dayTotal,dayPlan))}<small>تحقق زمان برنامه</small></div></div>
 <div class=grid2><div class=stats-mini><b>${fa(assignedCount)}</b><small>پارت برنامه‌ریزی‌شده</small></div><div class=stats-mini><b>${fa(completedCount)}</b><small>پارت تکمیل‌شده</small></div><div class=stats-mini><b>${fa(sessionCount)}</b><small>جلسه / ثبت زمان</small></div><div class=stats-mini><b>${sessionCount?fmin(avgSession):'—'}</b><small>میانگین هر جلسه</small></div></div>
 <p class=muted>اگر برای یک روز قدیمی تصویر برنامه ذخیره نشده باشد، زمان هدف از چیدمان فعلی همان روز هفته محاسبه می‌شود.</p><div class=stats-progress><div class=row><b>انجام برنامه روز</b><strong>${taskPct==null?'—':fa(taskPct)+'٪'}</strong></div><div class=bar><i style="width:${taskPct||0}%"></i></div></div>
 <h3>زمان مطالعه به تفکیک درس</h3>${dayCourses.length?dayCourses.map(k=>`<div class=row><span class=grow>${esc(cname(k))}</span><b>${fmin(byCourse[k])}</b></div><div class=bar><i style="width:${byCourse[k]/Math.max(1,...dayCourses.map(x=>byCourse[x]))*100}%;background:${ccol(k)}"></i></div>`).join(''):'<p class=muted>برای این روز زمان مطالعه‌ای ثبت نشده است.</p>'}
 <h3>ثبت‌های این روز</h3>${dayLogs.length?dayLogs.map(l=>`<div class=stats-log-row><span class=stats-dot style="--c:${ccol(l.c)}"></span><span class=grow>${l.c?esc(cname(l.c)):'مطالعه بدون درس'}${l.tp&&l.c?' · '+esc(T_(l.c,l.tp)?.name||''):''}</span><b>${fmin(l.min)}</b></div>`).join(''):'<p class=muted>ثبت مطالعه‌ای برای این روز وجود ندارد.</p>'}
 </section>
 <section class=card stats-section><div class=row><div class=grow><h2>آمار هفتگی</h2><p class=muted>${fj(weekStart,1)} تا ${fj(weekEnd,1)}</p></div><strong class=stats-highlight>${pctText(weekActual,weekPlan)}</strong></div><div class=stats-kpis><div><b>${fmin(weekActual)}</b><small>مطالعه</small></div><div><b>${fmin(weekPlan)}</b><small>زمان برنامه</small></div><div><b>${fa(weekDays.filter(x=>x.a>0).length)}</b><small>روز فعال</small></div><div><b>${fmin(weekDayCount?weekActual/weekDayCount:0)}</b><small>میانگین روزانه</small></div></div><div class=stats-bars>${weekBars}</div><div class=stats-legend><span><i class=stats-plan></i> برنامه</span><span><i class=stats-actual></i> مطالعه</span></div></section>
 <section class=card stats-section><h2>آمار ماهانه</h2><p class=muted>${MONTHS[jm-1]} ${fa(jy)}</p><div class=stats-kpis><div><b>${fmin(monthActual)}</b><small>مطالعه ماه</small></div><div><b>${fmin(monthPlan)}</b><small>زمان برنامه</small></div><div><b>${pctText(monthActual,monthPlan)}</b><small>تحقق برنامه</small></div><div><b>${fa(last30.filter(x=>x.v>0).length)}</b><small>روز فعال در ۳۰ روز</small></div></div><div class=stats-heatmap>${heat}</div><p class=muted>روی هر خانه بزن تا گزارش همان روز باز شود.</p></section>
 <section class=card stats-section><h2>آمار سالانه</h2><p class=muted>سال ${fa(jy)}</p><div class=stats-kpis><div><b>${fmin(yearActual)}</b><small>مطالعه سال</small></div><div><b>${fa(activeDates.filter(d=>d>=yearStart&&d<=yearEnd).length)}</b><small>روز فعال</small></div><div><b>${best?fmin(best[1]):'—'}</b><small>رکورد روزانه</small></div></div><div class=stats-year-bars>${yearBars}</div></section>
 <section class=card stats-section><h2>روش ثبت زمان</h2><div class=stats-kpis><div><b>${fmin(timerMinutes)}</b><small>ثبت با تایمر</small></div><div><b>${fmin(manualMinutes)}</b><small>ثبت دستی</small></div><div><b>${fa(sessionCountAll)}</b><small>مجموع جلسات</small></div><div><b>${fmin(avgSessionAll)}</b><small>میانگین هر جلسه</small></div></div><div class=row><span class=grow>تایمر</span><b>${timerMinutes+manualMinutes?fa(Math.round(timerMinutes/(timerMinutes+manualMinutes)*100))+'٪':'—'}</b></div><div class=bar><i style="width:${timerMinutes+manualMinutes?timerMinutes/(timerMinutes+manualMinutes)*100:0}%"></i></div><div class=row><span class=grow>ثبت دستی</span><b>${timerMinutes+manualMinutes?fa(Math.round(manualMinutes/(timerMinutes+manualMinutes)*100))+'٪':'—'}</b></div><div class=bar><i style="width:${timerMinutes+manualMinutes?manualMinutes/(timerMinutes+manualMinutes)*100:0}%;background:var(--good)"></i></div><p class=muted>پرتکرارترین ساعت شروع: ${peakHour?fa(peakHour[0])+':۰۰':'—'}</p></section>
 <section class=card stats-section><h2>آمار درس‌ها</h2><p class=muted>سهم هر درس از زمان مطالعه در ۳۰ روز اخیر.</p>${courseKeys.length?courseKeys.map(k=>`<div class=row><span class=grow>${esc(cname(k))}</span><span class=muted>${fa(Math.round(course30[k]/courseTotal*100))}٪</span><b>${fmin(course30[k])}</b></div><div class=bar><i style="width:${course30[k]/courseMax*100}%;background:${ccol(k)}"></i></div>`).join(''):'<p class=muted>هنوز زمان مطالعه‌ای برای درس‌ها ثبت نشده است.</p>'}</section>
 <section class=card stats-section><h2>مقایسه بازه دلخواه</h2><p class=muted>هر بازه‌ای را انتخاب کن و با بازه قبلی هم‌اندازه مقایسه کن.</p><div class=stats-range-inputs><label>از تاریخ<input type=date data-stats-range=start value="${from}"></label><label>تا تاریخ<input type=date data-stats-range=end value="${to}"></label></div>${rangeValid?`<div class=stats-kpis><div><b>${fmin(rangeActual)}</b><small>زمان مطالعه</small></div><div><b>${fmin(rangePlan)}</b><small>زمان برنامه</small></div><div><b>${pctText(rangeActual,rangePlan)}</b><small>تحقق برنامه</small></div><div><b>${rangeDelta==null?'—':(rangeDelta>0?'+':'')+fa(rangeDelta)+'٪'}</b><small>تغییر نسبت به بازه قبل</small></div></div>`:'<p class=muted>تاریخ شروع و پایان را بررسی کن.</p>'}</section>
 </div>`;
}
function partRow(p,i){return`<div class=prow data-pid=${p.id} data-date=${SPD}><div class=prow-top><span class=prow-ix>${fa(i+1)}</span><input class=prow-name data-pf=name data-pid=${p.id} value="${esc(p.name)}" aria-label="نام پارت"><button class="btn" style="padding:5px 9px;min-height:36px" data-a=dupPart data-pid=${p.id} aria-label="کپی پارت">کپی</button><button class=prow-del data-a=delpart data-pid=${p.id} aria-label="حذف پارت">${ico('trash',16)}</button></div><div class=prow-time><label class=ptf><span>شروع</span><input type=time data-pf=s data-pid=${p.id} value="${tm(p.s)}"></label><span class=prow-sep>تا</span><label class=ptf><span>پایان</span><input type=time data-pf=e data-pid=${p.id} value="${tm(p.e)}"></label></div><div class=prow-dur>${ico('clock',12)}${fmin(p.e-p.s)}</div></div>`}
function partsCard(){const d=SPD,ps=[...dayParts(d)].sort((a,b)=>a.s-b.s),tot=ps.reduce((s,p)=>s+(p.e-p.s),0),weekStart=addD(d,-wd(d));
return`<div class=card><div class=row><div class=grow><h2>برنامهٔ روزانه</h2><p class="muted sm">هر تاریخ برنامهٔ مستقل خودش را دارد؛ تغییر این روز روی هیچ روز دیگری اثر نمی‌گذارد.</p></div><span class=psum>${DAYS[wd(d)]} · ${fj(d,1)}</span></div><div class=row style="margin:8px 0 12px"><button class=btn data-a=spd data-d=${addD(d,-1)}>روز قبل</button><input id=partDate type=date value=${d} aria-label="تاریخ برنامه" style="flex:1;min-width:145px"><button class=btn data-a=spd data-d=${addD(d,1)}>روز بعد</button></div><div class=days>${Array.from({length:7},(_,i)=>{const x=addD(weekStart,i),a=dayParts(x);return`<button class="chip${x===d?' on':''}" data-a=spd data-d=${x} aria-label="${DAYS[wd(x)]}">${DS[wd(x)]}<small>${fa(J(x)[2])} · ${fa(a.length)}</small></button>`}).join('')}</div><div class=row style="justify-content:space-between;margin:6px 0 12px"><h2 style="margin:0">${DAYS[wd(d)]} · ${fj(d,1)}</h2>${tot?`<span class=psum>${ico('clock',12)}${fmin(tot)}</span>`:''}</div>${ps.length?ps.map((p,i)=>partRow(p,i)).join(''):'<div class=empty><b>برای این تاریخ هنوز پارتی تعریف نشده</b><p class="muted sm">پارت‌ها را برای همین تاریخ بساز؛ روزهای دیگر دست‌نخورده می‌مانند.</p></div>'}<div id=perr class=err>${PERR}</div><div class=row><button class="btn p" data-a=addpart>${ico('plus',16)}پارت جدید (${fa(S.prefs?.defaultPart||90)} دقیقه)</button><button class=btn data-a=addpart data-min=120>۲ ساعت</button><button class=btn data-a=addpart data-min=90>۹۰ دقیقه</button><button class=btn data-a=addpart data-min=60>۶۰ دقیقه</button><button class=btn data-a=copyparts>کپی به تاریخ‌های دیگر</button></div></div>`}
function naturalPartBuilder(){
 const p=S.prefs||{},q=PART_PREVIEW;let h='';
 if(q){if(q.error)h='<p class="err">'+esc(q.error)+'</p>';else{
  h='<div class="natural-part-preview"><div class="row"><b>پیش‌نمایش · '+DAYS[wd(q.day)]+' · '+fj(q.day,1)+'</b><span class="tag">'+fa(q.data.total)+' پارت</span></div>';
  q.data.groups.forEach((g,i)=>{h+='<div class="natural-range"><b>بازهٔ '+fa(i+1)+' · '+ftime(g.start)+' تا '+ftime(g.end)+'</b>'+(g.subjectText?'<div class="muted sm">درس: '+esc(g.subjectText)+'</div>':'');g.parts.forEach((x,j)=>{h+='<div class="natural-slot"><span>'+x.name+'</span><b>'+ftime(x.s)+' تا '+ftime(x.e)+'</b></div>';if(j<g.parts.length-1)h+='<div class="natural-break">استراحت '+fa(g.rest)+' دقیقه · بدون ساخت پارت جدا</div>'});h+='</div>'});
  h+='<div class="muted sm">روش اعمال را انتخاب کن:</div><div class="row natural-part-actions"><button class="btn p" data-a="applyNaturalParts" data-mode="replace">جایگزینی پارت‌های قبلی</button><button class="btn" data-a="applyNaturalParts" data-mode="append">اضافه‌کردن پارت‌های جدید</button></div></div>';
 }}
 return '<div class="card natural-part-card"><div class="row"><h2 class="grow">ساخت پارت با متن فارسی</h2><span class="tag">هوشمند</span></div><p class="muted sm">هر بازه را در یک خط بنویس؛ تعداد پارت و ساعت‌ها از متن خوانده می‌شود. بعد از پیش‌نمایش، مشخص کن پارت‌های فعلی جایگزین شوند یا پارت‌های جدید به آن‌ها اضافه شوند.</p><label for="naturalPartText">قالب زمان‌بندی</label><textarea id="naturalPartText" rows="4" placeholder="۲ پارت از ساعت ۱۱ تا ۱۴ با ۱۵ دقیقه استراحت بین آن&#10;۳ پارت از ۱۶ تا ۲۱ با ۳۰ دقیقه استراحت بین آن">'+esc(p.partTemplateText||'')+'</textarea><div class="natural-part-defaults"><span>مدت پیش‌فرض هر پارت: <b>'+fa(p.defaultPart||90)+' دقیقه</b></span><span>استراحت پیش‌فرض: <b>'+fa(p.defaultBreak??15)+' دقیقه</b></span></div><div class="row"><button class="btn p" data-a="previewNaturalParts">ساخت پیش‌نمایش</button></div>'+h+'</div>';
}

function jalaliDateField(id,label,value){
 const d=value||today();
 return '<div class="jalali-date-field"><label>'+esc(label)+'</label><input type="hidden" id="'+id+'" value="'+d+'"><button type="button" class="jalali-date-trigger" data-a="jalaliOpen" data-target="'+id+'" aria-expanded="false"><span>'+fj(d,1)+'</span><b aria-hidden="true">▦</b></button><div class="jalali-date-calendar" data-calendar-for="'+id+'" hidden></div></div>';
}
function jalaliCalendarHTML(id,y,m,selected){
 const offset=wd(isoJ(y,m,1)),days=jml(y,m),names=['ش','ی','د','س','چ','پ','ج'];
 let cells=names.map(n=>'<span class="jalali-cal-week">'+n+'</span>').join('');
 for(let i=0;i<offset;i++)cells+='<span class="jalali-cal-empty"></span>';
 for(let d=1;d<=days;d++){const isoDate=isoJ(y,m,d),active=isoDate===selected;cells+='<button type="button" class="jalali-cal-day '+(active?'selected':'')+'" data-a="jalaliSelect" data-target="'+id+'" data-date="'+isoDate+'">'+fa(d)+'</button>'}
 return '<div class="jalali-cal-head"><button type="button" data-a="jalaliMonth" data-target="'+id+'" data-y="'+y+'" data-m="'+m+'" data-delta="-1" aria-label="ماه قبل">‹</button><strong>'+MONTHS[m-1]+' '+fa(y)+'</strong><button type="button" data-a="jalaliMonth" data-target="'+id+'" data-y="'+y+'" data-m="'+m+'" data-delta="1" aria-label="ماه بعد">›</button></div><div class="jalali-cal-grid">'+cells+'</div>';
}
function openJalaliPicker(el){
 const id=el.dataset.target,wrap=el.closest('.jalali-date-field'),panel=wrap?.querySelector('[data-calendar-for="'+id+'"]');
 if(!panel)return;
 const wasOpen=!panel.hidden;
 document.querySelectorAll('.jalali-date-calendar').forEach(p=>{p.hidden=true;p.innerHTML='';p.closest('.jalali-date-field')?.querySelector('.jalali-date-trigger')?.setAttribute('aria-expanded','false')});
 if(wasOpen)return;
 const iso=document.getElementById(id)?.value||today(),[y,m]=J(iso);
 panel.innerHTML=jalaliCalendarHTML(id,y,m,iso);panel.hidden=false;el.setAttribute('aria-expanded','true');
}
function moveJalaliPickerMonth(el){
 const id=el.dataset.target;let y=+el.dataset.y,m=+el.dataset.m+(+el.dataset.delta||0);
 if(m<1){m=12;y--}if(m>12){m=1;y++}
 const wrap=el.closest('.jalali-date-field'),panel=wrap?.querySelector('[data-calendar-for="'+id+'"]'),iso=document.getElementById(id)?.value||today();
 if(panel)panel.innerHTML=jalaliCalendarHTML(id,y,m,iso);
}
function selectJalaliPickerDate(el){
 const id=el.dataset.target,iso=el.dataset.date,input=document.getElementById(id),wrap=el.closest('.jalali-date-field');
 if(!input||!isISODate(iso))return toast('تاریخ انتخاب‌شده معتبر نیست.');
 input.value=iso;
 const trigger=wrap?.querySelector('.jalali-date-trigger span');if(trigger)trigger.textContent=fj(iso,1);
 const panel=wrap?.querySelector('[data-calendar-for="'+id+'"]');if(panel){panel.hidden=true;panel.innerHTML=''}
 wrap?.querySelector('.jalali-date-trigger')?.setAttribute('aria-expanded','false');
}

function statsStartCalendar(){
 const selected=S.prefs.statsStartDate||today(),sj=J(selected),view=Array.isArray(STATS_CAL_VIEW)?STATS_CAL_VIEW:sj;
 const y=view[0],m=view[1],offset=wd(isoJ(y,m,1)),days=jml(y,m),names=['ش','ی','د','س','چ','پ','ج'];
 let cells=names.map(n=>'<span class="stats-cal-week">'+n+'</span>').join('');
 for(let i=0;i<offset;i++)cells+='<span class="stats-cal-empty"></span>';
 for(let d=1;d<=days;d++){const isoDate=isoJ(y,m,d),active=isoDate===S.prefs.statsStartDate;cells+=`<button type="button" class="stats-cal-day ${active?'selected':''}" data-a="setStatsStartDate" data-date="${isoDate}" aria-label="${fa(d)} ${MONTHS[m-1]} ${fa(y)}" ${active?'aria-pressed="true"':''}>${fa(d)}</button>`}
 return `<div class="stats-cal" dir="rtl"><div class="stats-cal-head"><button type="button" class="btn" data-a="statsDateMonth" data-delta="-1" data-y="${y}" data-m="${m}" aria-label="ماه قبل">‹</button><strong>${MONTHS[m-1]} ${fa(y)}</strong><button type="button" class="btn" data-a="statsDateMonth" data-delta="1" data-y="${y}" data-m="${m}" aria-label="ماه بعد">›</button></div><div class="stats-cal-grid">${cells}</div><div class="stats-cal-foot">${S.prefs.statsStartDate?'تاریخ انتخاب‌شده: '+fj(S.prefs.statsStartDate,1):'هنوز تاریخی انتخاب نشده است.'}</div></div>`
}
function optVBase(){const th=[['batman','🦇','شبِ گاتهام','سرمه‌ای عمیق با طلایی لوکس'],['aurora','🌌','شفق قطبی','سبز زمردی، فیروزه‌ای و یاسی'],['galaxy','✨','کهکشان','بنفش کیهانی و صورتی درخشان'],['ocean','🌊','اقیانوس عمیق','آبی اقیانوسی و فیروزه‌ای'],['emerald','🌿','جنگل زمردی','سبز تیره و نعنایی'],['crimson','🌹','مخمل سرخ','زرشکی عمیق و قرمز رز'],['violet','🔮','آمتیست','بنفش سلطنتی و یاسی'],['gold','👑','طلایی سلطنتی','طلایی شامپاینی و مشکی گرم'],['arctic','❄️','یخِ قطبی','سرمه‌ای یخی و آبی روشن'],['synth','🌆','نئونِ غروب','ارغوانی و مرجانی نئونی'],['midnight','🌙','نیمه‌شب','سرمه‌ای مخملی و آبی الکتریکی'],['sakura','🌸','ساکورا','ذغالی، آلویی و صورتی شکوفه'],['ember','🔥','اخگر','مشکی دودی و نارنجی کهربایی'],['lavender','🪻','لاوندر','بنفش شب و یاسی لطیف'],['obsidian','💎','ابسیدین','مشکی سنگی و آبی یخی'],['liquid','🫧','لیکویید گلس','شیشهٔ مایع؛ بلورین، شفاف و آیفونی']];return`<h1>تنظیمات</h1>
${partsCard()}${naturalPartBuilder()}${planReaderSettingsView()}
<div class=card><div class=row><h2 class=grow>تم برنامه</h2><span class=tag>۱۶ تم + شیشه‌ای</span></div><p class="muted sm">۱۶ تم با پالت‌های اختصاصی؛ «لیکویید گلس» رابطی شیشه‌ای با عمق، شفافیت و بازتاب نور به کل برنامه می‌دهد.</p><div class=theme-grid>${th.map(([k,ico,n,desc])=>`<button class="theme-option${S.theme==k?' on':''}" data-a=theme data-k=${k}><i class="theme-swatch ${k}"></i><b>${ico} ${n}</b><small>${desc}${S.theme==k?' · انتخاب‌شده':''}</small></button>`).join('')}</div></div>
<div class="card settings-preferences"><div class="row"><h2 class="grow">شخصی‌سازی تجربهٔ کاربری</h2><span class="tag">تنظیمات کاربردی</span></div><p class="muted sm">ظاهر و چیدمان را مطابق دستگاه و شیوهٔ کار خودت تنظیم کن. این گزینه‌ها با اطلاعات درسی جدا هستند.</p><div class="settings-pref-grid"><div><label for="prefDensity">تراکم رابط کاربری</label><select id="prefDensity" data-pref="density"><option value="compact" ${S.prefs.density==='compact'?'selected':''}>فشرده · اطلاعات بیشتر در صفحه</option><option value="comfortable" ${S.prefs.density==='comfortable'?'selected':''}>متعادل · پیشنهادشده</option><option value="spacious" ${S.prefs.density==='spacious'?'selected':''}>باز و خلوت · فاصلهٔ بیشتر</option></select></div><div><label for="prefFont">اندازهٔ نوشته‌ها <b id="prefFontLabel">${fa(S.prefs.fontScale)}٪</b></label><input id="prefFont" type="range" min="90" max="115" step="5" value="${S.prefs.fontScale}" data-pref="fontScale"></div></div><div class="settings-pref-note"><b>دسترسی‌پذیری</b><span>اندازهٔ نوشته‌ها روی کل برنامه اعمال می‌شود؛ تراکم فشرده برای نمایشگر کوچک و تراکم باز برای مطالعهٔ طولانی مناسب‌تر است.</span></div></div>
<div class="card settings-preferences"><div class="row"><h2 class="grow">پیش‌فرض‌های برنامه‌ریزی</h2><span class="tag">قابل تغییر</span></div><p class="muted sm">برای ساخت سریع‌تر برنامه، مدت اولیهٔ پارت‌های جدید را تعیین کن. هر پارت را بعداً می‌توانی جداگانه ویرایش کنی.</p><label for="prefPart">مدت پیش‌فرض پارت جدید</label><select id="prefPart" data-pref="defaultPart"><option value="45" ${S.prefs.defaultPart===45?'selected':''}>۴۵ دقیقه</option><option value="60" ${S.prefs.defaultPart===60?'selected':''}>۱ ساعت</option><option value="75" ${S.prefs.defaultPart===75?'selected':''}>۷۵ دقیقه</option><option value="90" ${S.prefs.defaultPart===90?'selected':''}>۹۰ دقیقه</option><option value="120" ${S.prefs.defaultPart===120?'selected':''}>۲ ساعت</option><option value="150" ${S.prefs.defaultPart===150?'selected':''}>۲ ساعت و ۳۰ دقیقه</option><option value="180" ${S.prefs.defaultPart===180?'selected':''}>۳ ساعت</option></select><p class="muted sm">این مقدار فقط پیش‌فرض ساخت پارت است و زمان پارت‌های قبلی را تغییر نمی‌دهد.</p><label for="prefBreak">استراحت پیش‌فرض بین پارت‌ها</label><select id="prefBreak" data-pref="defaultBreak"><option value="0" ${S.prefs.defaultBreak===0?'selected':''}>بدون استراحت</option><option value="5" ${S.prefs.defaultBreak===5?'selected':''}>۵ دقیقه</option><option value="10" ${S.prefs.defaultBreak===10?'selected':''}>۱۰ دقیقه</option><option value="15" ${(S.prefs.defaultBreak??15)===15?'selected':''}>۱۵ دقیقه</option><option value="20" ${S.prefs.defaultBreak===20?'selected':''}>۲۰ دقیقه</option><option value="30" ${S.prefs.defaultBreak===30?'selected':''}>۳۰ دقیقه</option><option value="45" ${S.prefs.defaultBreak===45?'selected':''}>۴۵ دقیقه</option></select><p class="muted sm">این استراحت در قالب متنی فقط به‌صورت فاصلهٔ خالی بین دو پارت اعمال می‌شود و خودش پارت جداگانه نیست.</p></div>
<div class=card><div class=row><h2 class=grow>پس‌زمینه اختصاصی تایمر</h2><span class=tag>یک تصویر برای همه تایمرها</span></div><p class="muted sm">تصویر فقط یک‌بار آپلود و بهینه می‌شود؛ بعد از آن در تمام جلسه‌های تایمر استفاده خواهد شد.</p><div class="timer-bg-preview" id=timerBgPreview style="background-image:${TIMER_BG_URL?`linear-gradient(rgba(8,13,25,${S.timerDim/100}),rgba(8,13,25,${S.timerDim/100})),url('${TIMER_BG_URL}')`:'linear-gradient(135deg,#26344f,#56658c 55%,#25344d)'}"><div class=preview-glass><span>پیش‌نمایش تایمر</span><b>00:25:00</b><small>نام درس · نام پارت</small></div></div><div class=row style="margin-top:12px"><button class="btn p grow" data-a=timerBgSettingsPick>${TIMER_BG_URL?'تغییر تصویر پس‌زمینه':'آپلود تصویر پس‌زمینه'}</button><input id=timerBgSettingsInput type=file accept="image/png,image/jpeg,image/webp" hidden>${TIMER_BG_URL?'<button class="btn d" data-a=timerBgClear>حذف تصویر</button>':''}</div><div id=bgUploadStatus class="muted sm" aria-live=polite>${TIMER_BG_URL?'تصویر ذخیره شده و برای تمام تایمرها فعال است.':'هنوز تصویری انتخاب نشده است.'}</div><label>میزان تیرگی تصویر <b id=timerDimLabel>${fa(S.timerDim)}٪</b></label><input type=range min=15 max=85 value=${S.timerDim} data-a=timerDim class=range-full><div class=row style="justify-content:space-between"><small class=muted>روشن‌تر</small><small class=muted>تیره‌تر</small></div><p class="muted sm">تیرگی برای خوانایی متن و زمان‌سنج روی همه تایمرها اعمال می‌شود.</p></div>
<div class=card><h2>پس‌زمینهٔ زنده و میان‌بر</h2><label class=chk><input type=checkbox data-set=fx ${S.fx!==false?'checked':''}> پس‌زمینهٔ متحرک متناسب با تم (باران، ستاره، شفق…)</label><p class="muted sm">در حالت «کاهش حرکت» گوشی یا هنگام تایمر تمام‌صفحه، خودکار خاموش می‌شود.</p><div class=row style="margin-top:10px"><button class="btn grow" data-a=deskOpen>🖥️ باز کردن حالت میز</button></div><h2 style="margin-top:16px">میان‌بر صفحهٔ اصلی گوشی</h2><p class="muted sm">لینک را کپی کن، در مرورگر گوشی باز کن و از منوی مرورگر «Add to Home Screen» (افزودن به صفحهٔ اصلی) را بزن. از آن به بعد آیکن مستقیم تایمر یا حالت میز را باز می‌کند.</p><div class=row><button class="btn grow" data-a=cpLink data-k=timer>کپی لینک میان‌بر تایمر</button><button class="btn grow" data-a=cpLink data-k=desk>کپی لینک حالت میز</button></div></div>
<!-- daily goal retired; legacy values retained for backup compatibility -->
<div class=card><h2>شروع محاسبهٔ آمار</h2><p class="muted sm">آمار مطالعه، از جمله مجموع زمان، روزهای فعال، گزارش‌ها و خروجی CSV، فقط از این تاریخ به بعد محاسبه می‌شود. سوابق قبل از این تاریخ حذف نمی‌شوند.</p><label>تاریخ شروع (شمسی)</label>${statsStartCalendar()}<div class=row style="margin-top:10px"><button class="btn" type="button" data-a="clearStatsStartDate" ${S.prefs.statsStartDate?'':'disabled'}>بدون محدودیت</button></div><p class="muted sm">${S.prefs.statsStartDate?'شروع محاسبه از '+fj(S.prefs.statsStartDate,1):'در حال حاضر همهٔ سوابق در آمار محاسبه می‌شوند.'}</p></div><div class=card><h2>پشتیبان‌گیری ابری و تاریخچه نسخه‌ها</h2><p class="muted sm">نسخه‌های ابری به‌صورت رمزگذاری‌شده و جدا از اطلاعات دستگاه نگهداری می‌شوند. هر نسخه مستقل است و نسخه‌های قبلی با ثبت نسخهٔ جدید جایگزین نمی‌شوند.</p><div class=row><button class="btn p grow" data-a=createcloudbk>ساخت کد بازیابی و فعال‌سازی بکاپ</button></div><label>کد بازیابی محرمانه</label><input id=cloudcode type=password autocomplete=off autocapitalize=characters spellcheck=false placeholder="کد بازیابی را اینجا وارد کن" value="${esc(localStorage.getItem('planner-backup-code-v1')||'')}"><div class=row style="margin-top:8px"><button class=btn data-a=togglecloudcode>نمایش کد</button><button class=btn data-a=copycloudcode>کپی کد</button><button class="btn p grow" data-a=restorecloudbk>بررسی و بازیابی آخرین نسخه</button></div><div class=err id=cloudmsg></div><p class="muted sm">وضعیت: <b id=cloudstatus>بررسی اتصال…</b></p><div class=row style="margin-top:10px"><button class=btn data-a=refreshcloudhistory>نمایش تاریخچهٔ بکاپ‌ها</button></div><div id=cloudHistory class="backup-history-list muted sm" aria-live=polite>برای مشاهدهٔ نسخه‌های موجود، تاریخچه را بررسی کن.</div></div><div class="card planner-device-sync-card" id="plannerDeviceSyncCard"><h2>همگام‌سازی زنده بین دستگاه‌ها</h2><p class="muted sm">اطلاعات برنامه بین گوشی و کامپیوتر با رمزگذاری سرتاسری همگام می‌شود؛ سرور فقط نسخهٔ رمزگذاری‌شده را نگه می‌دارد. تغییرات هم‌زمان بدون جایگزینی خاموش ادغام می‌شوند و نسخه‌های قبلی تا ۳۰ روز برای بازیابی نگهداری می‌شوند.</p><div class="row"><b>وضعیت همگام‌سازی</b><span class="tag" id="plannerSyncStatus">در حال بررسی…</span></div><div class="row" style="margin-top:10px"><button class="btn p grow" id="plannerSyncSetup" data-sync-action="setup">راه‌اندازی روی دستگاه اصلی</button><button class="btn p grow" id="plannerSyncMakePair" data-sync-action="make-pair" hidden>ساخت کد اتصال دستگاه دوم</button></div><div id="plannerSyncAccountInfo" class="muted sm" style="margin-top:8px">هنوز دستگاهی متصل نشده است.</div><label>کد اتصال موقت دستگاه دوم</label><textarea id="syncPairOutput" rows="3" readonly placeholder="پس از ساخت کد اتصال، اینجا نمایش داده می‌شود."></textarea><div class="row"><button class="btn" data-sync-action="copy-pair">کپی کد اتصال</button></div><label>اتصال این دستگاه به حساب موجود</label><textarea id="syncPairInput" rows="3" placeholder="کد اتصال را از دستگاه اصلی اینجا جای‌گذاری کن."></textarea><p class="muted sm">کد اتصال شامل کلید رمزگذاری داده‌هاست؛ فقط آن را از مسیر خصوصی بین دستگاه‌های خودت منتقل کن. کد پس از ۱۰ دقیقه یا اولین استفاده منقضی می‌شود.</p><div class="row"><button class="btn p grow" data-sync-action="claim-pair">اتصال این دستگاه</button><button class="btn" id="plannerSyncDevicesButton" data-sync-action="list-devices" hidden>مدیریت دستگاه‌ها</button><button class="btn" id="plannerSyncDisconnect" data-sync-action="disconnect" hidden>قطع اتصال این دستگاه</button></div><div id="plannerSyncDeviceList" class="backup-history-list muted sm"></div><div class="row" style="margin-top:10px"><button class="btn p" data-sync-action="repair-primary">بازسازی نسخهٔ ابری از این دستگاه اصلی</button><button class="btn" data-sync-action="load-history">نمایش تاریخچهٔ همگام‌سازی و بازیابی نسخه‌ها</button></div><p class="muted sm">اگر پارت‌های اضافی یا قدیمی وارد برنامه شده‌اند، این بازسازی را فقط روی لپ‌تاپ اصلی اجرا کن؛ نسخهٔ فعلی لپ‌تاپ مبنای دقیق هر دو دستگاه می‌شود.</p><div id="plannerSyncHistoryList" class="backup-history-list muted sm"></div><div class="row"><button class="btn" id="plannerSyncShowConflicts" data-sync-action="show-conflicts" hidden>بازبینی تعارض‌ها</button></div><div id="plannerSyncConflictPanel" class="backup-history-list muted sm" hidden></div><p class="muted sm">تاریخچهٔ همگام‌سازی جدا از تاریخچهٔ بکاپ ۲۴ساعته است. در حالت آفلاین، اطلاعات روی دستگاه ذخیره می‌شوند و پس از اتصال دوباره ارسال خواهند شد.</p><p class="muted sm">نکته: محتوای فایل‌های پوشهٔ مطالعه که فقط روی کامپیوتر هستند هنوز منتقل نمی‌شود؛ برای همگام‌سازی فایل‌ها باید فضای ذخیره‌سازی فایل ابری (R2) در حساب Cloudflare فعال شود.</p></div><div class=card><h2>فایل پشتیبان و بازیابی امن</h2><p class="muted sm">فایل خروجی با کد بازیابی رمزگذاری می‌شود و بدون آن قابل رمزگشایی نیست. کد را محرمانه و جدا از فایل نگه دار. پیش از هر بازیابی نیز نسخهٔ فعلی به‌صورت اضطراری حفظ می‌شود.</p><label>متن پشتیبان رمزگذاری‌شده</label><textarea id=bk rows=4 readonly placeholder="برای ساخت نسخهٔ رمزگذاری‌شده، دکمهٔ کپی را بزن.">اطلاعات خام در این بخش نمایش داده نمی‌شود.</textarea><div class=row><button class="btn p grow" data-a=copybk>کپی نسخهٔ رمزگذاری‌شده</button><button class=btn data-a=downloadbk>دانلود فایل پشتیبان</button></div><label>بازگردانی از فایل پشتیبان</label><textarea id=imp rows=4 placeholder="محتوای فایل پشتیبان را اینجا قرار بده..."></textarea><div class=row><button class=btn data-a=importfile>انتخاب فایل</button><input id=backupFile type=file accept="application/json,.json" hidden><button class="btn p grow" data-a=imp>بازگردانی اطلاعات</button></div><div class=row style="margin-top:8px"><button class=btn data-a=autobk>بارگذاری آخرین نسخهٔ پشتیبان محلی</button></div><div class=err id=imsg></div></div>
<div class=card><h2>مدیریت اطلاعات</h2><div class=row><div class=grow><b>حجم پس‌زمینه تایمر</b><div class="muted sm">تصویر در فضای جداگانه ذخیره می‌شود و حجم پشتیبان متنی را زیاد نمی‌کند.</div></div><span class=tag>${TIMER_BG_URL?'تصویر فعال':'بدون تصویر'}</span></div><div class=row style="margin-top:12px"><div class=grow><b>پاک‌سازی اطلاعات پلنر</b><div class="muted sm">حذف درس‌ها، پارت‌ها، ثبت‌ها و آمار</div></div><button class="btn d" data-a=wipe>پاک‌سازی</button></div></div>`}

function statsV(){
 const rec=statsRecords(),tests=rec.reduce((n,x)=>n+x.tests,0),correct=rec.reduce((n,x)=>n+x.correct,0),wrong=rec.reduce((n,x)=>n+x.wrong,0),blank=rec.reduce((n,x)=>n+x.blank,0),rate=tests?Math.round(correct/tests*100):null;
 const methods=[['آموزش','learn'],['کتاب درسی','textbook'],['تست‌زنی','test'],['مرور','review'],['جمع‌بندی','summary'],['تمرین','homework']].map(([n,k])=>({n,m:rec.filter(x=>x.method===k).reduce((a,x)=>a+x.minutes,0)}));
 return '<div class="stats-page">'+statsVBase()+`
 <section class="card stats-section stats-poster-hub stats-poster-hub-v2">
  <div class="stats-poster-heading"><div><span class="home-eyebrow">STUDY ANALYTICS · POSTER STUDIO</span><h2>استودیوی پوسترهای آماری</h2><p class="muted sm">هر گزارش با چیدمان، نمودار و شاخص‌های اختصاصی خودش ساخته می‌شود؛ همهٔ عددها از سوابق ثبت‌شده می‌آیند.</p></div></div>
  <div class="stats-poster-grid stats-poster-grid-v2">
   <button class="stats-poster-option stats-poster-daily" data-a="imgToday"><span>◷</span><b>گزارش روزانه</b><small>جزئیات یک روز، ترکیب درس‌ها و نتیجهٔ تست‌ها</small><em>DAILY SNAPSHOT</em></button>
   <button class="stats-poster-option stats-poster-weekly" data-a="imgWeek"><span>▥</span><b>ریتم هفتگی</b><small>مقایسهٔ ۷ روز، هدف در برابر عملکرد و ثبات</small><em>WEEKLY RHYTHM</em></button>
   <button class="stats-poster-option stats-poster-monthly" data-a="imgMonth"><span>▦</span><b>نقشهٔ ماهانه</b><small>تقویم شدت مطالعه و مقایسهٔ هفته‌های ماه</small><em>MONTHLY ACTIVITY MAP</em></button>
   <button class="stats-poster-option stats-poster-yearly" data-a="imgYear"><span>⌁</span><b>مرور سالانه</b><small>روند ۱۲ ماه، ماه‌های فعال و درس‌های پرتکرار</small><em>YEAR IN REVIEW</em></button>
  </div>
  <div class="stats-poster-range stats-poster-range-v2"><div><b>تحلیل بازهٔ دلخواه</b><p class="muted sm">با بازهٔ قبلیِ هم‌اندازه مقایسه می‌شود؛ حداکثر ۳۶۶ روز.</p></div>${jalaliDateField('posterRangeFrom','از',addD(today(),-29))}${jalaliDateField('posterRangeTo','تا',today())}<button class="btn p" data-a="imgRange">ساخت تحلیل بازه</button></div>
  <p class="stats-poster-footnote">محدودهٔ شروع آمار که در تنظیمات تعیین کرده‌ای، در تمام پوسترها رعایت می‌شود. دادهٔ ثبت‌نشده به‌صورت صفر یا مقدار ساختگی نمایش داده نمی‌شود.</p>
 </section>
 <section class="card stats-section"><h2>تحلیل تست و روش مطالعه</h2><div class="metric-grid"><div class="metric"><small>کل تست‌های ثبت‌شده در جلسات</small><b>${fa(tests)}</b></div><div class="metric"><small>درصد پاسخ درست</small><b>${rate==null?'—':fa(rate)+'٪'}</b></div><div class="metric"><small>غلط / نزده</small><b>${fa(wrong)} / ${fa(blank)}</b></div></div><p class=muted sm>این آمار بر اساس جلسات ثبت عملکرد است؛ نتایج آزمون‌های جامع در بخش آزمون‌ها جداگانه نگهداری می‌شوند.</p>${methods.map(x=>`<div class=row style="margin:8px 0"><span class=grow>${x.n}</span><b>${fh(x.m)} ساعت</b></div>`).join('')}</section></div>`;
}

let SETTINGS_TAB='appearance',SETTINGS_OPEN_STATE={};
function optV(){
 const base=optVBase();
 const marks={plan:'<h1>تنظیمات</h1>',look:'<div class=card><div class=row><h2 class=grow>تم برنامه</h2>',timer:'<div class=card><div class=row><h2 class=grow>پس‌زمینه اختصاصی تایمر</h2>',data:'<div class=card><h2>شروع محاسبهٔ آمار</h2>'};
 const at=Object.fromEntries(Object.entries(marks).map(([k,v])=>[k,base.indexOf(v)]));
 if(Object.values(at).some(v=>v<0)||!(at.plan<at.look&&at.look<at.timer&&at.timer<at.data))return base;
 const plan=base.slice(at.plan,at.look).replace('<h1>تنظیمات</h1>','');
 let look=base.slice(at.look,at.timer),timer=base.slice(at.timer,at.data),data=base.slice(at.data);
 const fold=(key,title,desc,content,open=false)=>`<details class="settings-subgroup" data-settings-subgroup="${key}" ${open?'open':''}><summary><span><b>${title}</b><small>${desc}</small></span><i aria-hidden="true"></i></summary><div class="settings-subgroup-body">${content}</div></details>`;
 const naturalMark='<div class="card natural-part-card">',readerMark='<div class="plan-reader-page">';
 const naturalAt=plan.indexOf(naturalMark),readerAt=plan.indexOf(readerMark);
 let planningContent;
 if(naturalAt>=0&&readerAt>naturalAt){
  const first=plan.slice(0,naturalAt),natural=plan.slice(naturalAt,readerAt),reader=plan.slice(readerAt);
  planningContent=`<div class="settings-pane-stack">${first}${fold('natural-parts','ساخت پارت از متن فارسی','تبدیل ساعت‌ها و تعداد پارت‌ها از یک متن',natural)}${fold('plan-reader','استخراج برنامه از تصویر','خواندن جدول برنامه و انتقال پارت‌ها به پلنر',reader)}</div>`;
 }else planningContent=plan;
 const defaultMark='<div class="card settings-preferences"><div class="row"><h2 class="grow">پیش‌فرض‌های برنامه‌ریزی</h2>';
 const defaultAt=look.indexOf(defaultMark);
 let defaults='';
 if(defaultAt>=0){defaults=look.slice(defaultAt);look=look.slice(0,defaultAt)}
 planningContent+=defaults;
 const appearancePrefMark='<div class="card settings-preferences"><div class="row"><h2 class="grow">شخصی‌سازی تجربهٔ کاربری</h2>';
 const appearancePrefAt=look.indexOf(appearancePrefMark);
 let appearanceContent=look;
 if(appearancePrefAt>=0){
  const themes=look.slice(0,appearancePrefAt),prefs=look.slice(appearancePrefAt);
  appearanceContent=`<div class="settings-pane-stack">${fold('theme-picker','انتخاب تم و رنگ برنامه','۱۶ تم با رنگ‌بندی و حال‌وهوای متفاوت',themes,false)}${fold('display-preferences','اندازه و تراکم رابط کاربری','تنظیم نوشته‌ها و فضای نمایش',prefs)}</div>`;
 }
 const widgets=S.prefs.homeWidgets||['focus','progress','summary','shortcuts'];
 const allowedOrder=['overview','summary','content'],savedOrder=Array.isArray(S.prefs.homeOrder)?S.prefs.homeOrder:[];
 const order=[...new Set(savedOrder.filter(k=>allowedOrder.includes(k)))];
 allowedOrder.forEach(k=>{if(!order.includes(k))order.push(k)});
 const orderNames={overview:'نمای کلی روز',summary:'خلاصهٔ عملکرد',content:'برنامه و میان‌برها'};
 const orderBox=`<div class="settings-order-list"><b>ترتیب کارت‌های اصلی</b><p class="muted sm">با فلش‌ها جای کارت‌ها را تغییر بده.</p>${order.map((k,i)=>`<div class="settings-order-row"><span>${i+1}. ${orderNames[k]}</span><span><button class="btn" data-a="homeOrderMove" data-k="${k}" data-dir="-1" ${i===0?'disabled':''} aria-label="انتقال به بالا">↑</button><button class="btn" data-a="homeOrderMove" data-k="${k}" data-dir="1" ${i===order.length-1?'disabled':''} aria-label="انتقال به پایین">↓</button></span></div>`).join('')}</div>`;
 const dashboard=`<div class="card settings-dashboard"><h2>داشبورد خانه</h2><p class="muted sm">بخش‌های دلخواه را نگه دار و ترتیب کارت‌های اصلی را تنظیم کن.</p>${orderBox}<div class="dashboard-widget-list"><label class="dashboard-widget"><input type="checkbox" data-home-widget="focus" ${widgets.includes('focus')?'checked':''}> قدم بعدی و شروع مطالعه</label><label class="dashboard-widget"><input type="checkbox" data-home-widget="progress" ${widgets.includes('progress')?'checked':''}> پیشرفت امروز</label><label class="dashboard-widget"><input type="checkbox" data-home-widget="summary" ${widgets.includes('summary')?'checked':''}> خلاصهٔ مطالعه و پارت‌ها</label><label class="dashboard-widget"><input type="checkbox" data-home-widget="shortcuts" ${widgets.includes('shortcuts')?'checked':''}> میان‌برها</label></div><div class="settings-focus-row"><div><b>حالت Focus UI</b><small>حذف نوارها و عناصر غیرضروری برای تمرکز بیشتر</small></div><button class="btn ${S.prefs.focusUI?'p':''}" data-a="toggleFocusUI">${S.prefs.focusUI?'فعال است · خاموش کردن':'فعال‌کردن حالت تمرکز'}</button></div></div>`;
 appearanceContent+=dashboard;
 const timerToggleMark='<div class=card><h2>پس‌زمینهٔ زنده و میان‌بر</h2>';
 let timerContent=timer;
 const timerToggleAt=timer.indexOf(timerToggleMark);
 if(timerToggleAt>=0)timerContent=`<div class="settings-pane-stack">${fold('timer-background','پس‌زمینهٔ اختصاصی تایمر','انتخاب و تنظیم تصویر پس‌زمینه',timer.slice(0,timerToggleAt),false)}${fold('timer-shortcuts','حالت میز و میان‌برها','تنظیم پس‌زمینهٔ زنده و لینک‌های سریع',timer.slice(timerToggleAt))}</div>`;
 const dataMarks={
  cloud:'<div class=card><h2>پشتیبان‌گیری ابری و تاریخچه نسخه‌ها</h2>',
  file:'<div class=card><h2>فایل پشتیبان و بازیابی امن</h2>',
  manage:'<div class=card><h2>مدیریت اطلاعات</h2>'
 };
 const dataAt=Object.fromEntries(Object.entries(dataMarks).map(([k,v])=>[k,data.indexOf(v)]));
 let dataContent=data;
 if(Object.values(dataAt).every(x=>x>=0)&&dataAt.cloud<dataAt.file&&dataAt.file<dataAt.manage){
  const stats=data.slice(0,dataAt.cloud),cloud=data.slice(dataAt.cloud,dataAt.file),file=data.slice(dataAt.file,dataAt.manage),manage=data.slice(dataAt.manage)+`<div class="card agent-export-card"><div class="row"><div class="grow"><h2>خروجی مخصوص دستیار هوشمند</h2><p class="muted sm">یک فایل JSON از برنامه، درس‌ها، سوابق واقعی مطالعه، نتایج آزمون، هدف‌ها و کارهای باز می‌سازد تا آن را در گفت‌وگو برای تحلیل و برنامه‌ریزی بفرستی.</p></div><span class="tag">JSON · v1</span></div><div class="row"><button class="btn p grow" data-a="exportAgentContext">ساخت و دانلود خروجی دستیار</button></div><p class="muted sm">این خروجی شامل کلیدها و رمزهای همگام‌سازی، کد بازیابی، شناسهٔ دستگاه یا تاریخچهٔ گفت‌وگوی دستیار نیست. فایل را فقط در گفت‌وگوی مورداعتماد خودت به اشتراک بگذار.</p></div>`;
  dataContent=`<div class="settings-pane-stack">${fold('stats-start','شروع محاسبهٔ آمار','انتخاب تاریخ شروع محاسبه و گزارش‌ها',stats)}${fold('cloud-backup','پشتیبان‌گیری ابری','کد بازیابی و تاریخچهٔ نسخه‌های رمزگذاری‌شده',cloud)}${fold('file-backup','فایل پشتیبان و بازیابی','ساخت، دانلود و بازگردانی نسخهٔ محلی',file)}${fold('data-management','مدیریت و پاک‌سازی داده‌ها','بررسی و حذف امن اطلاعات پلنر',manage)}</div>`;
 }
 const updates=`<div class="card planner-update-card"><div class="planner-update-card-head"><div><b>نسخهٔ فعلی برنامه</b><small>شماره نسخه و بررسی انتشار جدید</small></div><span class="planner-version-label">v1.0.64</span></div><div class="planner-update-controls"><button class="btn p planner-update-check" type="button">بررسی و دریافت آپدیت</button><span class="planner-update-status" aria-live="polite">برای بررسی نسخهٔ تازه، دکمه را بزن.</span></div><p class="muted sm">نسخه‌های تازه پس از آماده‌شدن، به‌صورت خودکار بارگذاری می‌شوند.</p></div>`;
 const tabs=[
  ['appearance','ظاهر و چیدمان','palette','تم، نوشته و داشبورد',appearanceContent],
  ['planning','برنامه‌ریزی','calendar-days','پارت‌ها و پیش‌فرض‌ها',planningContent],
  ['timer','تایمر و میز','timer','پس‌زمینه و میان‌برها',timerContent],
  ['data','اطلاعات و بکاپ','database','آمار و نسخه‌های پشتیبان',dataContent],
  ['updates','به‌روزرسانی','refresh-cw','نسخهٔ برنامه',updates]
 ];
 const active=tabs.find(x=>x[0]===SETTINGS_TAB)?SETTINGS_TAB:'appearance';
 SETTINGS_TAB=active;
 const current=tabs.find(x=>x[0]===active);
 const nav=tabs.map(([key,title,icon])=>`<button type="button" class="settings-tab${active===key?' is-active':''}" data-a="settingsTab" data-k="${key}" role="tab" id="settingsTab-${key}" aria-controls="settingsTabPanel" aria-selected="${active===key?'true':'false'}"><span>${ico(icon,17)}</span><b>${title}</b></button>`).join('');
 return `<div class="settings-page settings-page-v2"><header class="settings-page-heading"><div><span class="settings-kicker">PREFERENCES</span><h1>تنظیمات</h1><p>تنظیمات را دسته‌بندی‌شده مدیریت کن؛ فقط بخش موردنیازت باز است.</p></div><span class="settings-current-label">${current[1]}</span></header><nav class="settings-tabs" role="tablist" aria-label="دسته‌بندی تنظیمات">${nav}</nav><section class="settings-panel" id="settingsTabPanel" role="tabpanel" aria-labelledby="settingsTab-${active}"><header class="settings-panel-heading"><div><h2>${current[1]}</h2><p>${current[3]}</p></div></header>${current[4]}</section></div>`;
}
function copyForm(){const dates=Array.from({length:7},(_,i)=>addD(SPD,i+1));M={t:'کپی برنامهٔ '+fj(SPD,1),b:`<p class="muted sm">برنامهٔ این تاریخ به تاریخ‌های انتخاب‌شده کپی می‌شود. فقط همان روزها تغییر می‌کنند.</p><div class=days>${dates.map((d,i)=>`<label class=dc><input type=checkbox id=copyd${i}>${DAYS[wd(d)]} ${fj(d,1)}</label>`).join('')}</div>`,s(){const source=ensureDayPlan(SPD);dates.forEach((d,i)=>{if(!$('#copyd'+i)?.checked)return;const made=source.map(p=>({...p,id:uid()}));S.dayPlans[d]=made;made.forEach((p,j)=>{const a=asg(SPD,source[j]);S.ov[d+'|'+p.id]=a?{...a}:0})});return true}};render()}
/* ===== ابزارهای کمکی ===== */
const nd=s=>String(s==null?'':s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫،,]/g,'.');
function toast(m){const e=document.createElement('div');e.className='toast';e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),2400)}
const rcol=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
let POSTER_PRINT_MODE=false;
const THC=()=>{if(POSTER_PRINT_MODE)return{bg:'#fff',sf:'#fff',fg:'#111',mu:'#444',ac:'#111',a2:'#fff'};const ac=rcol('--accent')||'#6cc4ae';return{bg:rcol('--bg')||'#111',sf:rcol('--surface')||'#1b1b1b',fg:rcol('--fg')||'#fff',mu:rcol('--muted')||'#999',ac,a2:rcol('--accent2')||ac}};
const hexA=(h,a)=>{h=String(h).trim();if(h[0]!='#')return h;if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1,7),16)||0;return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
const lum=h=>{h=String(h);if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1,7),16)||0;return(.299*(n>>16&255)+.587*(n>>8&255)+.114*(n&255))/255};
const onCol=h=>lum(h)>.62?'#101522':'#ffffff';

/* ===== پس‌زمینهٔ زندهٔ تم‌ها ===== */
const FXM={spider:'web',batman:'fog',super:'bokeh',cyber:'rain',aurora:'aurora',galaxy:'stars',synth:'grid',ocean:'waves',emerald:'fireflies',crimson:'embers',violet:'bokeh',gold:'dust',arctic:'snow',matrix:'matrix',graphite:'fog',midnight:'stars',sakura:'bokeh',ember:'embers',lavender:'bokeh',obsidian:'fog'};
const FX={on:false,k:'',ps:[],raf:0,last:0,sh:null,c:{ac:'#6cc4ae',a2:'#6cc4ae',fg:'#fff'}};
function fxInit(){const cv=$('#bgfx');if(!cv)return;FX.cv=cv;FX.cx=cv.getContext('2d');const s=.7;FX.w=innerWidth;FX.h=innerHeight;cv.width=Math.round(FX.w*s);cv.height=Math.round(FX.h*s);FX.cx.setTransform(s,0,0,s,0,0);
const T=THC();FX.c={ac:T.ac,a2:T.a2,fg:T.fg};FX.k=FXM[S.theme]||'fog';
const w=FX.w,h=FX.h,ar=w*h/1e4,R=Math.random,P=(n,f)=>Array.from({length:Math.max(3,Math.round(n))},f),k=FX.k;
FX.ps=k=='stars'?P(ar*3,()=>({x:R()*w,y:R()*h,r:R()*1.4+.3,p:R()*6,s:R()*1.5+.5})):
k=='snow'?P(ar*2,()=>({x:R()*w,y:R()*h,r:R()*2.2+.8,v:R()*.4+.2,p:R()*6})):
k=='rain'?P(ar*2.2,()=>({x:R()*w,y:R()*h,l:R()*30+15,v:R()*9+8,b:R()<.3})):
k=='matrix'?P(w/24,(_,i)=>({x:i*24+8,y:R()*h,v:R()*2+1.2,s:Array.from({length:14},()=>'01ABCDEF3579<>/*+'[~~(R()*17)])})):
k=='fog'?P(6,()=>({x:R()*w,y:R()*h,r:Math.max(w,h)*(.25+R()*.3),vx:(R()-.5)*.25,vy:(R()-.5)*.15,b:R()<.4})):
k=='bokeh'?P(ar*.7,()=>({x:R()*w,y:R()*h,r:R()*34+8,v:R()*.25+.08,b:R()<.5,p:R()*6})):
k=='waves'?P(ar*.8,()=>({x:R()*w,y:R()*h,r:R()*4+1.5,v:R()*.5+.2,p:R()*6})):
k=='fireflies'?P(ar,()=>({x:R()*w,y:R()*h,vx:(R()-.5)*.4,vy:(R()-.5)*.4,p:R()*6,b:R()<.5})):
k=='embers'?P(ar*1.8,()=>({x:R()*w,y:R()*h,r:R()*2.2+.6,v:R()*.8+.3,p:R()*6,b:R()<.4})):
k=='dust'?P(ar*2.5,()=>({x:R()*w,y:R()*h,r:R()*1.8+.4,v:R()*.15+.04,p:R()*6,s:R()+.5})):
k=='web'?P(ar,()=>({x:R()*w,y:R()*h,vx:(R()-.5)*.35,vy:(R()-.5)*.35})):[]}
function fxFrame(ts){FX.raf=requestAnimationFrame(fxFrame);if(ts-FX.last<33)return;const dt=Math.min(3,(ts-FX.last)/16.7);FX.last=ts;
const t=ts/1000,x=FX.cx,w=FX.w,h=FX.h,k=FX.k,c=FX.c,ps=FX.ps,R=Math.random,dot=(p,r)=>{x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill()};x.clearRect(0,0,w,h);
if(k=='stars'){ps.forEach(p=>{x.fillStyle=hexA(c.fg,.25+.75*(Math.sin(t*p.s+p.p)+1)/2);dot(p,p.r)});
if(!FX.sh&&R()<.004)FX.sh={x:R()*w*.8,y:R()*h*.4,l:0};
if(FX.sh){const s=FX.sh;s.l+=dt*9;s.x+=dt*9;s.y+=dt*4;const g=x.createLinearGradient(s.x,s.y,s.x-90,s.y-40);g.addColorStop(0,hexA(c.fg,.9));g.addColorStop(1,hexA(c.fg,0));x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-90,s.y-40);x.stroke();if(s.l>150)FX.sh=null}}
else if(k=='snow'){ps.forEach(p=>{p.y+=p.v*dt*1.2;p.x+=Math.sin(t+p.p)*.3*dt;if(p.y>h+5){p.y=-5;p.x=R()*w}x.fillStyle=hexA(c.fg,.55);dot(p,p.r)})}
else if(k=='rain'){x.lineWidth=1.2;ps.forEach(p=>{p.y+=p.v*dt;if(p.y>h+40){p.y=-40;p.x=R()*w}x.strokeStyle=hexA(p.b?c.a2:c.ac,.35);x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.l*.12,p.y+p.l);x.stroke()})}
else if(k=='matrix'){x.font='16px monospace';x.textAlign='center';ps.forEach(p=>{p.y+=p.v*dt;if(p.y-280>h)p.y=0;if(R()<.05)p.s[~~(R()*14)]='01ABCDEF3579<>/*+'[~~(R()*17)];for(let i=0;i<14;i++){x.fillStyle=hexA(i?c.ac:c.fg,i?(1-i/14)*.45:.8);x.fillText(p.s[i],p.x,p.y-i*20)}})}
else if(k=='fog'){ps.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<-p.r)p.x=w+p.r;if(p.x>w+p.r)p.x=-p.r;if(p.y<-p.r)p.y=h+p.r;if(p.y>h+p.r)p.y=-p.r;const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,hexA(p.b?c.ac:c.fg,.07));g.addColorStop(1,hexA(c.fg,0));x.fillStyle=g;x.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2)})}
else if(k=='bokeh'){x.lineWidth=1.2;ps.forEach(p=>{p.y-=p.v*dt;if(p.y<-p.r){p.y=h+p.r;p.x=R()*w}const a=.05+.05*Math.sin(t+p.p),col=p.b?c.ac:c.a2;x.fillStyle=hexA(col,a+.04);x.strokeStyle=hexA(col,a+.1);dot(p,p.r);x.stroke()})}
else if(k=='aurora'){for(let b=0;b<3;b++){const col=b==1?c.a2:c.ac,base=h*(.16+b*.1),amp=h*.05;x.beginPath();x.moveTo(0,base+Math.sin(t*.3+b)*amp);for(let X=0;X<=w;X+=14)x.lineTo(X,base+Math.sin(X*.006+t*.35+b*1.7)*amp+Math.sin(X*.013-t*.22)*amp*.5);x.lineTo(w,base+h*.28);x.lineTo(0,base+h*.28);x.closePath();const g=x.createLinearGradient(0,base-amp,0,base+h*.28);g.addColorStop(0,hexA(col,.22));g.addColorStop(1,hexA(col,0));x.fillStyle=g;x.fill()}}
else if(k=='waves'){for(let b=0;b<3;b++){const y0=h*(.82+b*.05);x.beginPath();x.moveTo(0,h);for(let X=0;X<=w;X+=12)x.lineTo(X,y0+Math.sin(X*.012+t*(.8+b*.3)+b*2)*(7+b*3));x.lineTo(w,h);x.closePath();x.fillStyle=hexA(b==1?c.a2:c.ac,.1+b*.03);x.fill()}
x.strokeStyle=hexA(c.ac,.3);x.lineWidth=1;ps.forEach(p=>{p.y-=p.v*dt;p.x+=Math.sin(t+p.p)*.3;if(p.y<h*.2){p.y=h+5;p.x=R()*w}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.stroke()})}
else if(k=='fireflies'){ps.forEach(p=>{p.x+=p.vx*dt+Math.sin(t+p.p)*.2;p.y+=p.vy*dt+Math.cos(t*.8+p.p)*.2;if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;const a=.35+.65*(Math.sin(t*1.5+p.p)+1)/2,col=p.b?c.a2:c.ac,g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,16);g.addColorStop(0,hexA(col,a*.6));g.addColorStop(1,hexA(col,0));x.fillStyle=g;x.fillRect(p.x-16,p.y-16,32,32)})}
else if(k=='embers'){ps.forEach(p=>{p.y-=p.v*dt;p.x+=Math.sin(t*.8+p.p)*.4*dt;if(p.y<-10){p.y=h+10;p.x=R()*w}const a=Math.min(1,p.y/h+.2)*.8,col=p.b?c.a2:c.ac;x.fillStyle=hexA(col,a);dot(p,p.r);x.fillStyle=hexA(col,a*.2);dot(p,p.r*3)})}
else if(k=='dust'){ps.forEach(p=>{p.y+=p.v*dt;p.x+=Math.sin(t*.3+p.p)*.15;if(p.y>h+5){p.y=-5;p.x=R()*w}x.fillStyle=hexA(c.ac,.2+.5*(Math.sin(t*p.s*2+p.p)+1)/2);dot(p,p.r)})}
else if(k=='web'){ps.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1});x.lineWidth=1;
for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const dx=ps[i].x-ps[j].x,dy=ps[i].y-ps[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<150){x.strokeStyle=hexA((i+j)%2?c.ac:c.a2,(1-d/150)*.3);x.beginPath();x.moveTo(ps[i].x,ps[i].y);x.lineTo(ps[j].x,ps[j].y);x.stroke()}}
x.fillStyle=hexA(c.ac,.5);ps.forEach(p=>dot(p,2))}
else if(k=='grid'){const hy=h*.68,cx=w/2,rr=Math.min(w,h)*.26,g=x.createLinearGradient(0,hy-rr,0,hy);g.addColorStop(0,hexA(c.a2,.5));g.addColorStop(1,hexA(c.ac,.55));x.fillStyle=g;x.beginPath();x.arc(cx,hy,rr,Math.PI,0);x.closePath();x.fill();
x.lineWidth=1;x.strokeStyle=hexA(c.a2,.3);x.beginPath();x.moveTo(0,hy);x.lineTo(w,hy);x.stroke();
for(let i=0;i<12;i++){const f=(i+(t*.25)%1)/12,y=hy+(h-hy)*f*f;x.strokeStyle=hexA(c.a2,.18+.25*f);x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
for(let i=-12;i<=12;i++){x.strokeStyle=hexA(c.a2,.2);x.beginPath();x.moveTo(cx+i*8,hy);x.lineTo(cx+i*(w/9),h);x.stroke()}}}
const fxOk=()=>S.fx!==false&&!TSCREEN&&!DESK&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function fxSync(){const cv=$('#bgfx');if(!cv)return;const want=fxOk();document.documentElement.classList.toggle('fx',want);
if(!want){cancelAnimationFrame(FX.raf);FX.raf=0;FX.on=false;cv.style.display='none';return}
cv.style.display='block';if(!FX.on||FX.k!==(FXM[S.theme]||'fog')||FX.w!==innerWidth)fxInit();else{const T=THC();FX.c={ac:T.ac,a2:T.a2,fg:T.fg}}
if(!FX.raf)FX.raf=requestAnimationFrame(fxFrame);FX.on=true}

/* ===== حالت میز ===== */
const deskNight=()=>DESKN==1||(DESKN==0&&(new Date().getHours()>=22||new Date().getHours()<6));
function deskPart(){const t=today(),nm=nowMin(),ps=dayParts(t).filter(p=>asg(t,p)),und=ps.filter(p=>!doneLog(t,p.id)),cur=ps.find(p=>nm>=p.s&&nm<p.e),nx=und.find(p=>p.s>nm);return{cur,nx,p:cur||nx||und[0]||null}}
function deskV(){const f=S.deskFace||0,night=deskNight(),dp=deskPart(),p=dp.p,a=p&&asg(today(),p),t=S.activeTimer,running=t&&t.running,CI=879.65,col=a?ccol(a.c):'var(--accent)';
let ticks='';for(let i=0;i<12;i++)ticks+=`<line x1=150 y1=26 x2=150 y2=${i%3?36:44} transform="rotate(${i*30} 150 150)" stroke="rgba(255,255,255,.55)" stroke-width=${i%3?3:5} stroke-linecap=round />`;
const ring=`<circle cx=150 cy=150 r=140 fill=none stroke="rgba(255,255,255,.1)" stroke-width=${f==2?16:8} /><circle id=dkPr data-c=${CI} cx=150 cy=150 r=140 fill=none stroke="${col}" stroke-width=${f==2?16:8} stroke-linecap=round stroke-dasharray=${CI} stroke-dashoffset=${CI} transform="rotate(-90 150 150)" />`;
const face=f==0?`<div class=dk-flip><div class=dkc id=dkH></div><b>:</b><div class=dkc id=dkM></div><small id=dkS></small></div>`:f==1?`<svg viewBox="0 0 300 300" class=dk-an>${ring}${ticks}<line id=dkHh x1=150 y1=150 x2=150 y2=98 stroke=#fff stroke-width=8 stroke-linecap=round /><line id=dkHm x1=150 y1=150 x2=150 y2=62 stroke=#fff stroke-width=5 stroke-linecap=round /><line id=dkHs x1=150 y1=165 x2=150 y2=48 stroke="var(--accent)" stroke-width=2.5 stroke-linecap=round /><circle cx=150 cy=150 r=7 fill="var(--accent)" /></svg>`:`<svg viewBox="0 0 300 300" class=dk-an>${ring}<text id=dkT x=150 y=172 text-anchor=middle font-size=64 font-weight=700 fill=currentColor></text></svg>`;
return`<section class="desk${night?' night':''}" data-pid="${p?p.id:''}" data-night="${night?1:0}"><div class=dk-top><button class=dk-ghost data-a=deskExit>✕ خروج</button><span class=dk-dots>${[0,1,2].map(i=>`<button data-a=deskFace data-i=${i} class="${i==f?'on':''}" aria-label="طرح ${fa(i+1)}"></button>`).join('')}</span><button class=dk-ghost data-a=deskRotate>↻ افقی</button><button class=dk-ghost data-a=deskNight>${night?'☀︎ روز':'☾ شب'}</button></div><div class=dk-mid>${face}<div class=dk-info><div class=dk-part>${a?cic(a.c)+' '+esc(cname(a.c)):'پارت فعالی نیست'}</div><div class=dk-sub id=dkSub></div><div class=dk-bar><i id=dkBar></i></div></div></div><div class=dk-bot><button class=dk-btn data-a=deskToggle>${running?'❚❚ توقف':t?'▶ ادامه':'▶ شروع مطالعه'}</button>${t?'<button class=dk-ghost data-a=deskFinish>✓ پایان و ثبت</button>':''}</div></section>`}
function deskTick(){if(!DESK)return;const root=$('.desk');if(!root)return;const d=new Date(),dp=deskPart(),pid=dp.p?dp.p.id:'';
if(root.dataset.pid!==pid||root.dataset.night!==(deskNight()?'1':'0'))return render();
const nm=d.getHours()*60+d.getMinutes(),set=(id,v,fl)=>{const e=$('#'+id);if(!e||e.dataset.v===v)return;const had=e.dataset.v!=null;e.dataset.v=v;e.textContent=v;if(fl&&had){e.classList.remove('fl');void e.offsetWidth;e.classList.add('fl')}};
const H=fa(p2(d.getHours())),Mi=fa(p2(d.getMinutes()));set('dkH',H,1);set('dkM',Mi,1);set('dkS',fa(p2(d.getSeconds())));set('dkT',H+':'+Mi);
const rot=(id,deg)=>{const e=$('#'+id);if(e)e.setAttribute('transform','rotate('+deg+' 150 150)')};rot('dkHh',(d.getHours()%12+d.getMinutes()/60)*30);rot('dkHm',d.getMinutes()*6+d.getSeconds()/10);rot('dkHs',d.getSeconds()*6);
const t0=S.activeTimer;let txt,pct=0;
if(t0&&t0.date==today())txt='⏱ '+clockText(timerSeconds());else if(dp.cur)txt=fmin(dp.cur.e-nm)+' تا پایان پارت';else if(dp.nx)txt='شروع '+ftime(dp.nx.s)+' — '+fmin(dp.nx.s-nm)+' دیگر';else txt='پارتی باقی نمانده 🎉';
if(dp.cur)pct=Math.max(0,Math.min(1,(nm-dp.cur.s)/(dp.cur.e-dp.cur.s)));
const sub=$('#dkSub'),bar=$('#dkBar'),pr=$('#dkPr');if(sub)sub.textContent=txt;if(bar)bar.style.width=pct*100+'%';if(pr){const CI=+pr.getAttribute('data-c');pr.setAttribute('stroke-dashoffset',CI*(1-pct))}}

/* ===== پوسترهای حرفه‌ای اشتراک‌گذاری ===== */
const fontsReady=async()=>{try{await Promise.all(['400','500','600','700','800'].map(w=>document.fonts.load(w+' 40px Vazirmatn')))}catch(e){}};
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(!x)throw new Error('امکان ساخت تصویر در این دستگاه فراهم نیست.');x.direction='rtl';x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';return[c,x]}
function rr(x,a,b,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function tx(x,s,a,b,o){o=o||{};let z=o.s||30;const f=()=>{x.font=(o.w||500)+' '+z+'px Vazirmatn,Tahoma,sans-serif'};f();if(o.m)while(z>12&&x.measureText(String(s)).width>o.m){z-=2;f()}x.fillStyle=o.c||'#fff';x.textAlign=o.a||'right';x.textBaseline='alphabetic';x.fillText(String(s),a,b)}
function paintBg(x,w,h,T){x.fillStyle=POSTER_PRINT_MODE?'#fff':T.bg;x.fillRect(0,0,w,h);if(POSTER_PRINT_MODE)return;let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,hexA(T.ac,.25));g.addColorStop(.52,hexA(T.bg,0));g.addColorStop(1,hexA(T.a2,.24));x.fillStyle=g;x.fillRect(0,0,w,h);g=x.createRadialGradient(w*.1,h*.05,0,w*.1,h*.05,w*.9);g.addColorStop(0,hexA(T.ac,.24));g.addColorStop(1,hexA(T.ac,0));x.fillStyle=g;x.fillRect(0,0,w,h);x.save();x.globalAlpha=.12;x.strokeStyle=T.fg;x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.arc(w-20,120,100+i*38,0,Math.PI*2);x.stroke()}x.restore()}
function pCard(x,a,b,w,h,T,alpha=.075){
 rr(x,a,b,w,h,POSTER_PRINT_MODE?20:30);
 x.fillStyle=POSTER_PRINT_MODE?'#fff':hexA(T.fg,alpha);x.fill();
 x.lineWidth=POSTER_PRINT_MODE?3:2;
 x.strokeStyle=POSTER_PRINT_MODE?'#222':hexA(T.fg,.11);x.stroke();
}
function pBar(x,a,b,w,h,p,col,T){
 if(POSTER_PRINT_MODE)col='#333';
 rr(x,a,b,w,h,h/2);x.fillStyle=POSTER_PRINT_MODE?'#e2e2e2':hexA(T.fg,.12);x.fill();
 const v=Math.max(0,Math.min(1,+p||0));if(v){rr(x,a,b,Math.max(h,w*v),h,h/2);x.fillStyle=col||T.ac;x.fill()}
}
function pMetric(x,a,b,w,value,label,T){pCard(x,a,b,w,154,T);tx(x,value,a+w/2,b+66,{s:56,w:800,c:T.fg,a:'center',m:w-28});tx(x,label,a+w/2,b+112,{s:25,w:500,c:T.mu,a:'center',m:w-24})}
function pHeader(x,title,sub,W,T){
 tx(x,'STUDY JOURNAL',W-72,86,{s:POSTER_PRINT_MODE?28:24,w:800,c:T.ac});
 tx(x,title,W-72,180,{s:POSTER_PRINT_MODE?84:76,w:850,c:T.fg,m:W-144});
 tx(x,sub,W-72,238,{s:POSTER_PRINT_MODE?34:30,w:650,c:T.mu,m:W-144});
 x.fillStyle=POSTER_PRINT_MODE?'#222':hexA(T.fg,.16);x.fillRect(72,276,W-144,POSTER_PRINT_MODE?4:2);
}
function pFooter(x,W,H,T){x.fillStyle=POSTER_PRINT_MODE?'#333':hexA(T.fg,.14);x.fillRect(72,H-105,W-144,POSTER_PRINT_MODE?3:2);tx(x,'هر روز، یک قدم جلوتر',W/2,H-52,{s:POSTER_PRINT_MODE?29:25,w:650,c:T.mu,a:'center'})}
function pCourseRows(x,items,y,W,T,max=5){const rows=items.slice(0,max),mx=Math.max(1,...rows.map(q=>q.v));if(!rows.length){tx(x,'هنوز زمان مطالعه‌ای ثبت نشده است',W/2,y+55,{s:29,c:T.mu,a:'center'});return y+100}rows.forEach((q,i)=>{const yy=y+i*112,col=ccol(q.k);pCard(x,72,yy,W-144,88,T,.045);tx(x,cic(q.k)+' '+cname(q.k),W-104,yy+39,{s:29,w:700,c:T.fg,m:W-330});tx(x,fmin(q.v),104,yy+39,{s:26,w:600,c:T.mu,a:'left'});pBar(x,104,yy+57,W-208,10,q.v/mx,col,T)});return y+rows.length*112}
function pCourses(a,b){const o={};S.logs.filter(l=>l.date>=a&&l.date<=b&&l.min>0).forEach(l=>o[l.c]=(o[l.c]||0)+l.min);return Object.keys(o).map(k=>({k,v:o[k]})).sort((u,v)=>v.v-u.v)}
function pTry(fn){Promise.resolve().then(fn).catch(e=>{console.error('Poster generation:',e);toast(e&&e.message?e.message:'ساخت پوستر انجام نشد؛ دوباره تلاش کن.')})}
let IMG=null;
function showImage(c,name,square=false,printOnly=false,printRenderer=null){try{
  if(printOnly){const W=3508,H=2480,page=document.createElement('canvas');page.width=W;page.height=H;const px=page.getContext('2d');if(!px)throw new Error('ساخت فایل چاپ ممکن نیست.');px.fillStyle='#fff';px.fillRect(0,0,W,H);px.imageSmoothingEnabled=true;px.imageSmoothingQuality='high';const scale=Math.min(W/c.width,H/c.height),dw=c.width*scale,dh=c.height*scale;px.drawImage(c,(W-dw)/2,(H-dh)/2,dw,dh);page.toBlob(blob=>{if(!blob)return toast('ساخت نسخهٔ چاپ ناموفق بود.');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name.replace(/\.png$/i,'')+'-A4-افقی-سیاه-سفید.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)},'image/png');return}
 const outW=1800,outH=square?2250:Math.max(2250,Math.min(3200,Math.round(1800*c.height/c.width))),page=document.createElement('canvas');
 page.width=outW;page.height=outH;
 const px=page.getContext('2d');if(!px)throw new Error('امکان ساخت تصویر فراهم نیست.');
 const T=THC();paintBg(px,outW,outH,T);px.imageSmoothingEnabled=true;px.imageSmoothingQuality='high';
 const scale=Math.min(outW/c.width,outH/c.height),dw=c.width*scale,dh=c.height*scale;
 px.drawImage(c,(outW-dw)/2,(outH-dh)/2,dw,dh);
 page.toBlob(b=>{if(!b){toast('ساخت فایل تصویر ناموفق بود؛ دوباره تلاش کن.');return}
 if(IMG)try{URL.revokeObjectURL(IMG.url)}catch(e){}
 IMG={blob:b,name,url:URL.createObjectURL(b),square,canvas:page,printRenderer};
 const meta=square?'پوستر عملکرد · نسبت ۴:۵ · ۱۸۰۰ × ۲۲۵۰':'پوستر برنامه · عمودی متناسب · ۱۸۰۰ پیکسل عرض';
 M={kind:'img',t:square?'پیش‌نمایش پوستر عملکرد':'پیش‌نمایش پوستر برنامه',b:'<div class="poster-preview-meta">'+meta+'</div><img id="imgprev" class="poster-preview-standard" src="'+IMG.url+'" alt="پیش‌نمایش پوستر"><div class="row poster-preview-actions"><button class="btn p grow" data-a="imgdl">ذخیره رنگی</button><button class="btn grow" data-a="imgdlPrint">ذخیره سیاه‌وسفید A4</button><button class="btn grow" data-a="imgshare">اشتراک‌گذاری رنگی</button></div>'};
 render()},'image/png')
 }catch(e){console.error('Poster:',e);toast('مرورگر نتوانست پوستر را آماده کند.')}}


function downloadPosterBW(){if(!IMG||typeof IMG.printRenderer!=='function')return toast('نسخهٔ چاپ این پوستر در دسترس نیست.');Promise.resolve(IMG.printRenderer()).catch(e=>{console.error('A4 poster:',e);toast('ساخت نسخهٔ چاپ A4 ناموفق بود.')})}

function posterRow(x,y,left,right,W,T,sub){pCard(x,72,y,W-144,POSTER_PRINT_MODE?88:76,T,.05);tx(x,left,W-105,y+(POSTER_PRINT_MODE?37:32),{s:POSTER_PRINT_MODE?30:26,w:800,c:T.fg,m:W-330});tx(x,right,105,y+(POSTER_PRINT_MODE?37:32),{s:POSTER_PRINT_MODE?28:24,w:700,c:T.mu,a:'left',m:210});if(sub)tx(x,sub,W-105,y+(POSTER_PRINT_MODE?70:61),{s:POSTER_PRINT_MODE?21:18,w:500,c:T.mu,m:W-190})}
function posterEmpty(x,y,W,T,msg){tx(x,msg,W/2,y+34,{s:25,w:500,c:T.mu,a:'center',m:W-160});return y+70}
async function makeTodayPlan(printOnly=false){await fontsReady();POSTER_PRINT_MODE=!!printOnly;const W=1080,d=today(),ps=dayParts(d).slice().sort((a,b)=>a.s-b.s).map((p,i)=>({p,q:asg(d,p),i:i+1})).filter(z=>z.q),H=Math.max(1120,470+ps.length*158),[c,x]=cvs(W,H),T=THC();paintBg(x,W,H,T);pHeader(x,'برنامهٔ امروز',DAYS[wd(d)]+' · '+fj(d,1),W,T);let y=340;if(!ps.length){posterEmpty(x,y,W,T,'برای امروز برنامه‌ای ثبت نشده است.')}else{ps.forEach(z=>{const tp=T_(z.q.c,z.q.tp),lesson=tp&&tp.name?tp.name:'';pCard(x,64,y,W-128,132,T,.085);pCard(x,W-190,y+22,86,86,T,.16);tx(x,fa(z.i),W-147,y+79,{s:43,w:800,c:T.ac,a:'center'});tx(x,cname(z.q.c),W-225,y+54,{s:37,w:800,c:T.fg,m:W-350});if(lesson)tx(x,lesson,W-225,y+101,{s:25,w:600,c:T.mu,m:W-360});tx(x,ftime(z.p.s)+' تا '+ftime(z.p.e),120,y+79,{s:31,w:700,c:T.ac,a:'left',m:220});y+=158})}pFooter(x,W,H,T);showImage(c,'today-plan-'+d+'.png',false,printOnly,()=>makeTodayPlan(true));POSTER_PRINT_MODE=false}
async function makeWeekPlan(printOnly=false){
 await fontsReady();POSTER_PRINT_MODE=!!printOnly;
 const W=1080,ws=addD(CD,-wd(CD)),we=addD(ws,6);
 const days=Array.from({length:7},(_,i)=>{
  const d=addD(ws,i);
  return {d,parts:dayParts(d).slice().sort((a,b)=>a.s-b.s).map((p,j)=>({p,q:asg(d,p),i:j+1})).filter(z=>z.q)};
 });
 const right=days.slice(0,4),left=days.slice(4);
 const cardH=day=>70+Math.max(1,day.parts.length)*43;
 const colH=arr=>arr.reduce((n,d)=>n+cardH(d)+14,0);
 const H=Math.max(1080,340+Math.max(colH(left),colH(right))+120);
 const [c,x]=cvs(W,H),T=THC();
 paintBg(x,W,H,T);
 pHeader(x,'برنامهٔ هفتگی',fj(ws,1)+' تا '+fj(we,1),W,T);
 const drawCol=(arr,x0)=>{
  let y=320;
  arr.forEach(day=>{
   const h=cardH(day);
   pCard(x,x0,y,458,h,T,.085);
   tx(x,DAYS[wd(day.d)],x0+434,y+34,{s:28,w:800,c:T.fg});
   tx(x,fj(day.d,1),x0+24,y+34,{s:20,w:600,c:T.mu,a:'left',m:150});
   if(!day.parts.length){
    tx(x,'بدون پارت برنامه‌ریزی‌شده',x0+229,y+83,{s:22,c:T.mu,a:'center',m:390});
   }else{
    day.parts.forEach((z,j)=>{
     const yy=y+69+j*43,tp=T_(z.q.c,z.q.tp),lesson=tp&&tp.name?tp.name:'';
     rr(x,x0+14,yy-28,430,36,10);
     x.fillStyle=hexA(T.fg,.055);x.fill();
     tx(x,fa(z.i),x0+424,yy-3,{s:21,w:800,c:T.ac});
     tx(x,cname(z.q.c)+(lesson?' · '+lesson:''),x0+388,yy-3,{s:19,w:650,c:T.fg,m:245});
     tx(x,ftime(z.p.s)+' تا '+ftime(z.p.e),x0+28,yy-3,{s:17,w:700,c:T.mu,a:'left',m:112});
    });
   }
   y+=h+14;
  });
 };
 drawCol(right,550);
 drawCol(left,72);
 pFooter(x,W,H,T);
 showImage(c,'week-plan-'+ws+'.png',false,printOnly,()=>makeWeekPlan(true));POSTER_PRINT_MODE=false;
}

async function makeRangePlan(from,to,printOnly=false){
 if(!isISODate(from)||!isISODate(to)||from>to)return toast('بازهٔ تاریخ معتبر نیست.');
 const count=diff(to,from)+1;if(count>31)return toast('برای خوانایی پوستر، بازه را حداکثر تا ۳۱ روز انتخاب کن.');
 await fontsReady();POSTER_PRINT_MODE=!!printOnly;
 const W=1080,days=Array.from({length:count},(_,i)=>{const d=addD(from,i),parts=dayParts(d).slice().sort((a,b)=>a.s-b.s).map((p,j)=>({p,q:asg(d,p),i:j+1})).filter(z=>z.q);return{d,parts,total:parts.reduce((n,z)=>n+z.p.e-z.p.s,0)}});
 const cardH=d=>112+Math.max(1,d.parts.length)*92;
 const H=Math.max(1120,360+days.reduce((n,d)=>n+cardH(d)+18,0)+120);
 const [c,x]=cvs(W,H),T=THC();paintBg(x,W,H,T);
 pHeader(x,'برنامهٔ بازهٔ دلخواه',fj(from,1)+' تا '+fj(to,1),W,T);
 let y=320,rangeTotal=0,partCount=0;
 days.forEach(day=>{
  const h=cardH(day);pCard(x,64,y,W-128,h,T,.085);
  tx(x,DAYS[wd(day.d)],W-108,y+43,{s:29,w:800,c:T.fg});
  tx(x,fj(day.d,1),120,y+43,{s:21,w:600,c:T.mu,a:'left',m:260});
  tx(x,day.parts.length?fa(day.parts.length)+' پارت':'بدون پارت',W-108,y+78,{s:18,w:500,c:T.mu});
  tx(x,'مجموع '+fmin(day.total),120,y+78,{s:18,w:600,c:T.mu,a:'left',m:260});
  if(!day.parts.length){tx(x,'برای این روز برنامه‌ای ثبت نشده است.',W/2,y+139,{s:21,w:500,c:T.mu,a:'center'});}
  else day.parts.forEach((z,j)=>{
   const yy=y+112+j*92,tp=T_(z.q.c,z.q.tp),lesson=tp&&tp.name?tp.name:'';
   rr(x,86,yy-28,W-172,76,13);x.fillStyle=hexA(T.fg,.045);x.fill();
   tx(x,fa(z.i),W-112,yy+1,{s:23,w:800,c:T.ac});
   tx(x,cname(z.q.c)+(lesson?' · '+lesson:''),W-165,yy+1,{s:23,w:700,c:T.fg,m:W-370});
   tx(x,ftime(z.p.s)+' تا '+ftime(z.p.e),135,yy+1,{s:20,w:650,c:T.mu,a:'left',m:210});
   tx(x,fmin(z.p.e-z.p.s),135,yy+30,{s:16,w:500,c:T.mu,a:'left'});
  });
  rangeTotal+=day.total;partCount+=day.parts.length;y+=h+18;
 });
 pFooter(x,W,H,T);
 const renderPrint=()=>makeRangePlan(from,to,true);
 showImage(c,'plan-range-'+from+'-'+to+'.png',false,printOnly,renderPrint);
 POSTER_PRINT_MODE=false;
}
function pSquareMetrics(x,items,y,T){
 const gap=14,w=(1080-144-gap*2)/3;
 items.forEach((q,i)=>{const a=72+i*(w+gap);pCard(x,a,y,w,126,T,.075);tx(x,q.v,a+w/2,y+52,{s:43,w:800,c:T.fg,a:'center',m:w-20});tx(x,q.l,a+w/2,y+91,{s:20,w:600,c:T.mu,a:'center',m:w-18})});
}
function pCompactCourseRows(x,items,y,W,T,max=4){
 const rows=items.slice(0,max),mx=Math.max(1,...rows.map(q=>q.v));
 if(!rows.length){tx(x,'هنوز زمان مطالعه‌ای ثبت نشده است',W/2,y+42,{s:24,c:T.mu,a:'center'});return y+58}
 rows.forEach((q,i)=>{const yy=y+i*52;pCard(x,72,yy,W-144,44,T,.05);tx(x,cic(q.k)+' '+cname(q.k),W-104,yy+21,{s:20,w:700,c:T.fg,m:W-340});tx(x,fmin(q.v),104,yy+21,{s:18,w:600,c:T.mu,a:'left'});pBar(x,104,yy+29,W-208,6,q.v/mx,ccol(q.k),T)});
 return y+rows.length*52;
}
function pMiniDayRows(x,items,y,W,T){
 const mx=Math.max(1,...items.map(q=>q.v));
 items.forEach((q,i)=>{const yy=y+i*31;tx(x,q.label,W-86,yy+18,{s:17,w:650,c:T.fg,m:150});pBar(x,260,yy+4,570,10,q.v/mx,T.ac,T);tx(x,q.v?fmin(q.v):'—',220,yy+18,{s:16,w:600,c:T.mu,a:'left'})});
}
function performanceReportData(from,to){const days=[],actualBy={},plannedBy={},allLogs=S.logs.filter(l=>l.date>=from&&l.date<=to&&(+l.min||0)>0);allLogs.forEach(l=>{if(l.c)actualBy[l.c]=(actualBy[l.c]||0)+(+l.min||0)});let total=allLogs.reduce((n,l)=>n+(+l.min||0),0),planned=0,scheduledParts=0;for(let d=from;d<=to;d=addD(d,1)){let a=allLogs.filter(l=>l.date===d).reduce((n,l)=>n+(+l.min||0),0);if(S.activeTimer&&S.activeTimer.date===d){const sec=timerSeconds(),p=dayParts(d).find(p=>p.id===S.activeTimer.part),v=p&&asg(d,p);a+=sec/60;total+=sec/60;if(v){const split=v.half?.c?2:1;actualBy[v.c]=(actualBy[v.c]||0)+sec/60/split;if(v.half?.c)actualBy[v.half.c]=(actualBy[v.half.c]||0)+sec/120}}const snap=S.analytics?.plans?.[d];if(Array.isArray(snap)){snap.filter(p=>p&&p.subjectId&&p.kind!=='unscheduled'&&!p.deleted&&p.included!==false).forEach(p=>{const m=Math.max(0,+p.plannedMinutes||0);plannedBy[p.subjectId]=(plannedBy[p.subjectId]||0)+m;planned+=m;scheduledParts++})}else{dayParts(d).forEach(p=>{const v=asg(d,p);if(!v)return;const m=p.e-p.s,split=v.half?.c?2:1;plannedBy[v.c]=(plannedBy[v.c]||0)+m/split;if(v.half?.c)plannedBy[v.half.c]=(plannedBy[v.half.c]||0)+m/2;planned+=m;scheduledParts++})}days.push({date:d,actual:a,planned:plannedOn(d)})}const keys=new Set([...Object.keys(actualBy),...Object.keys(plannedBy)]),courses=[...keys].map(k=>({id:k,actual:actualBy[k]||0,planned:plannedBy[k]||0})).sort((a,b)=>b.actual-a.actual);return{days,total,planned,scheduledParts,courses,activeDays:days.filter(x=>x.actual>0).length,best:days.reduce((a,b)=>b.actual>a.actual?b:a,{date:'',actual:0}),avg:total/Math.max(1,days.length),avgActive:total/Math.max(1,days.filter(x=>x.actual>0).length)}}
async function makePerformancePoster(from,to,title,filename,printOnly=false){if(!isISODate(from)||!isISODate(to)||from>to)return toast('بازهٔ تاریخ معتبر نیست.');await fontsReady();POSTER_PRINT_MODE=!!printOnly;const data=performanceReportData(from,to),W=1080,H=1900,[c,x]=cvs(W,H),T=THC(),pct=data.planned?data.total/data.planned:null,courseRows=data.courses.slice(0,6),other=data.courses.slice(6),otherActual=other.reduce((n,z)=>n+z.actual,0),otherPlan=other.reduce((n,z)=>n+z.planned,0);paintBg(x,W,H,T);pHeader(x,title,fj(from,1)+' تا '+fj(to,1),W,T);pCard(x,64,290,W-128,205,T,.10);tx(x,fmin(data.total),W-105,400,{s:83,w:900,c:T.fg});tx(x,'مجموع زمان مطالعهٔ واقعی',W-105,455,{s:25,w:600,c:T.mu});tx(x,'برنامهٔ اصلی: '+fmin(data.planned),105,455,{s:22,w:700,c:T.mu,a:'left'});tx(x,pct==null?'برنامهٔ زمانی ثبت نشده':'تحقق برنامه '+fa(Math.round(pct*100))+'٪',105,405,{s:24,w:800,c:T.ac,a:'left'});pBar(x,105,470,W-210,11,pct||0,T.ac,T);pSquareMetrics(x,[{v:fa(data.activeDays)+' روز',l:'روزهای دارای مطالعه'},{v:fmin(data.avgActive),l:'میانگین هر روز فعال'},{v:fa(data.scheduledParts),l:'پارت‌های برنامهٔ اصلی'}],530,T);tx(x,'توزیع زمان مطالعه به تفکیک درس',W-70,735,{s:29,w:850,c:T.fg});tx(x,'زمان واقعی در کنار سهم برنامه و درصد تحقق هر درس',W-70,773,{s:18,w:500,c:T.mu});const rows=courseRows.concat(other.length?[{id:'__other',actual:otherActual,planned:otherPlan}]:[]),mx=Math.max(1,...rows.map(z=>Math.max(z.actual,z.planned)));let y=810;rows.forEach(z=>{pCard(x,64,y,W-128,72,T,.055);const name=z.id==='__other'?'سایر درس‌ها':cname(z.id),att=z.planned?Math.round(z.actual/z.planned*100):null;tx(x,name,W-100,y+26,{s:21,w:800,c:T.fg,m:W-390});tx(x,fmin(z.actual),115,y+25,{s:19,w:700,c:T.ac,a:'left'});tx(x,'برنامه '+fmin(z.planned)+' · '+(att==null?'بدون هدف':fa(att)+'٪'),115,y+51,{s:15,w:600,c:T.mu,a:'left'});pBar(x,470,y+53,430,7,z.actual/mx,ccol(z.id==='__other'?rows[0]?.id:z.id),T);y+=80});if(!rows.length)y=posterEmpty(x,y,W,T,'هنوز زمان مطالعه‌ای برای این بازه ثبت نشده است.');y+=26;tx(x,'روند مطالعه در طول بازه',W-70,y+20,{s:27,w:850,c:T.fg});y+=55;const step=Math.max(1,Math.ceil(data.days.length/7)),buckets=[];for(let n=0;n<data.days.length;n+=step){const part=data.days.slice(n,n+step),a=part.reduce((n,z)=>n+z.actual,0),p=part.reduce((n,z)=>n+z.planned,0);buckets.push({label:part.length===1?fj(part[0].date,1):fj(part[0].date,1)+' تا '+fj(part[part.length-1].date,1),actual:a,planned:p})}const maxDay=Math.max(1,...buckets.map(z=>Math.max(z.actual,z.planned)));buckets.slice(0,7).forEach(z=>{tx(x,z.label,W-95,y+18,{s:16,w:650,c:T.fg,m:170});pBar(x,300,y+4,480,7,z.planned/maxDay,T.mu,T);pBar(x,300,y+17,480,7,z.actual/maxDay,T.ac,T);tx(x,fmin(z.actual),260,y+18,{s:15,w:600,c:T.mu,a:'left'});y+=38});y+=15;pCard(x,64,y,W-128,78,T,.07);tx(x,data.best.actual?'بهترین روز: '+DAYS[wd(data.best.date)]+' · '+fj(data.best.date,1)+' · '+fmin(data.best.actual):'هنوز روزی با زمان مطالعه ثبت نشده',W/2,y+46,{s:21,w:700,c:T.fg,a:'center'});pFooter(x,W,H,T);showImage(c,filename,false,printOnly,()=>makePerformancePoster(from,to,title,filename,true));POSTER_PRINT_MODE=false}
async function makeToday(printOnly=false){return makePerformancePoster(today(),today(),'گزارش عملکرد روزانه','study-daily-'+today()+'.png',printOnly)}
async function makeWeek(printOnly=false){const ws=addD(CD,-wd(CD)),we=addD(ws,6);return makePerformancePoster(ws,we,'گزارش عملکرد هفتگی','study-week-'+ws+'.png',printOnly)}
async function makeMonth(y,m,printOnly=false){return makePerformancePoster(isoJ(y,m,1),isoJ(y,m,jml(y,m)),'گزارش عملکرد ماهانه','study-month-'+y+'-'+p2(m)+'.png',printOnly)}
async function makeYear(y,printOnly=false){return makePerformancePoster(isoJ(y,1,1),isoJ(y,12,jml(y,12)),'گزارش عملکرد سالانه','study-year-'+y+'.png',printOnly)}
async function makeRangeReport(from,to,printOnly=false){if(diff(to,from)+1>366)return toast('برای پوستر عملکرد، بازه حداکثر ۳۶۶ روز باشد.');return makePerformancePoster(from,to,'گزارش عملکرد بازه','study-range-'+from+'-'+to+'.png',printOnly)}
function performanceReportData(from,to){
 const days=[],actualBy={},plannedBy={},logs=S.logs.filter(l=>l.date>=from&&l.date<=to&&(+l.min||0)>0);
 logs.forEach(l=>{if(l.c)actualBy[l.c]=(actualBy[l.c]||0)+(+l.min||0)});
 let total=0,planned=0,scheduledParts=0,completedParts=0;
 for(let d=from;d<=to;d=addD(d,1)){
  let actual=Math.max(0,+minOn(d)||0),target=Math.max(0,+plannedOn(d)||0);
  if(S.activeTimer&&S.activeTimer.date===d){
   const seconds=timerSeconds(),minutes=seconds/60,p=dayParts(d).find(z=>z.id===S.activeTimer.part),a=p&&asg(d,p);
   actual+=minutes;
   if(a){const split=a.half?.c?2:1;actualBy[a.c]=(actualBy[a.c]||0)+minutes/split;if(a.half?.c)actualBy[a.half.c]=(actualBy[a.half.c]||0)+minutes/2}
  }
  const snap=S.analytics?.plans?.[d];
  if(Array.isArray(snap)){
   snap.filter(p=>p&&p.subjectId&&p.kind!=='unscheduled'&&!p.deleted&&p.included!==false).forEach(p=>{const m=Math.max(0,+p.plannedMinutes||0);plannedBy[p.subjectId]=(plannedBy[p.subjectId]||0)+m});
  }else{
   dayParts(d).forEach(p=>{const a=asg(d,p);if(!a)return;const m=Math.max(0,p.e-p.s),split=a.half?.c?2:1;plannedBy[a.c]=(plannedBy[a.c]||0)+m/split;if(a.half?.c)plannedBy[a.half.c]=(plannedBy[a.half.c]||0)+m/2});
  }
  const assigned=dayParts(d).filter(p=>asg(d,p));
  scheduledParts+=assigned.length;
  completedParts+=assigned.filter(p=>!!doneLog(d,p.id)).length;
  total+=actual;planned+=target;days.push({date:d,actual,planned:target,parts:assigned.length,completed:assigned.filter(p=>!!doneLog(d,p.id)).length});
 }
 const ids=new Set([...Object.keys(actualBy),...Object.keys(plannedBy)]);
 const courses=[...ids].map(id=>({id,actual:actualBy[id]||0,planned:plannedBy[id]||0})).sort((a,b)=>b.actual-a.actual||b.planned-a.planned);
 const active=days.filter(d=>d.actual>0),best=days.reduce((a,b)=>b.actual>a.actual?b:a,{date:'',actual:0});
 return{days,total,planned,scheduledParts,completedParts,courses,activeDays:active.length,avg:total/Math.max(1,days.length),avgActive:total/Math.max(1,active.length),best,planRate:planned?total/planned:null,partRate:scheduledParts?completedParts/scheduledParts:null};
}
function reportBuckets(data,from,to){
 const count=data.days.length,step=count<=7?1:count<=31?Math.max(1,Math.ceil(count/7)):count<=120?7:Math.ceil(count/12),out=[];
 for(let i=0;i<count;i+=step){const part=data.days.slice(i,Math.min(count,i+step));out.push({start:part[0].date,end:part[part.length-1].date,actual:part.reduce((n,d)=>n+d.actual,0),planned:part.reduce((n,d)=>n+d.planned,0)})}
 return out.slice(0,13);
}
function reportPct(actual,planned){return planned>0?Math.round(actual/planned*100):null}
async function makePerformancePoster(from,to,title,filename,printOnly=false){
 if(!isISODate(from)||!isISODate(to)||from>to)return toast('بازهٔ تاریخ معتبر نیست.');
 if(diff(to,from)+1>366)return toast('بازهٔ گزارش حداکثر ۳۶۶ روز باشد.');
 await fontsReady();
 POSTER_PRINT_MODE=!!printOnly;
 try{
  const data=performanceReportData(from,to),W=1080,H=2580,[c,x]=cvs(W,H),T=THC(),pct=reportPct(data.total,data.planned),rows=data.courses.slice(0,6),buckets=reportBuckets(data,from,to);
  const ink=T.fg,muted=T.mu,accent=T.ac;
  const line=(y)=>{x.fillStyle=POSTER_PRINT_MODE?'#d1d5db':hexA(ink,.13);x.fillRect(72,y,W-144,2)};
  const section=(label,sub,y)=>{tx(x,label,W-82,y,{s:31,w:850,c:ink,m:W-164});if(sub)tx(x,sub,W-82,y+35,{s:17,w:500,c:muted,m:W-164})};
  const pill=(label,cx,cy,w)=>{rr(x,cx-w/2,cy-19,w,38,19);x.fillStyle=POSTER_PRINT_MODE?'#eee':hexA(accent,.15);x.fill();tx(x,label,cx,cy+7,{s:17,w:700,c:POSTER_PRINT_MODE?'#222':accent,a:'center',m:w-14})};
  paintBg(x,W,H,T);
  // Header / editorial identity
  tx(x,'STUDY JOURNAL  /  PERFORMANCE',W-76,72,{s:19,w:850,c:accent});
  tx(x,title,W-76,158,{s:67,w:900,c:ink,m:W-152});
  tx(x,fj(from,1)+'  —  '+fj(to,1),W-76,210,{s:25,w:600,c:muted});
  pill(data.days.length===1?'گزارش روزانه':data.days.length<=7?'گزارش هفتگی':data.days.length<=31?'گزارش ماهانه':data.days.length<=120?'گزارش بازه‌ای':'گزارش بلندمدت',160,74,190);
  line(252);
  // Main hero: total study time is the dominant visual
  pCard(x,58,286,W-116,370,T,.10);
  if(!POSTER_PRINT_MODE){
   let g=x.createLinearGradient(65,286,W-65,656);g.addColorStop(0,hexA(accent,.20));g.addColorStop(1,hexA(T.a2,.035));rr(x,58,286,W-116,370,34);x.fillStyle=g;x.fill();
  }
  tx(x,'TOTAL STUDY TIME',W-102,344,{s:17,w:800,c:accent});
  tx(x,fmin(data.total),W-102,468,{s:86,w:900,c:ink,m:W-205});
  tx(x,'زمان مطالعهٔ ثبت‌شده در این بازه',W-102,514,{s:24,w:600,c:muted});
  line(550);
  tx(x,'برنامهٔ اصلی',W-102,600,{s:18,w:650,c:muted});
  tx(x,fmin(data.planned),W-102,635,{s:28,w:800,c:ink});
  // Progress ring
  const cx=170,cy=468,r=75;
  x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.strokeStyle=POSTER_PRINT_MODE?'#ddd':hexA(ink,.14);x.lineWidth=13;x.stroke();
  if(pct!==null){x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,pct/100));x.strokeStyle=POSTER_PRINT_MODE?'#333':accent;x.lineWidth=13;x.lineCap='round';x.stroke()}
  tx(x,pct===null?'—':fa(pct)+'٪',cx,cy+10,{s:34,w:900,c:ink,a:'center'});
  tx(x,'تحقق برنامه',cx,cy+111,{s:19,w:700,c:muted,a:'center'});
  // KPI strip
  const kpis=[
   {v:fa(data.activeDays)+' روز',l:'روزهای فعال'},
   {v:fmin(data.avgActive),l:'میانگین روز فعال'},
   {v:fa(data.scheduledParts),l:'پارت‌های برنامه'},
   {v:data.partRate===null?'—':fa(Math.round(data.partRate*100))+'٪',l:'تکمیل پارت‌ها'}
  ];
  const gap=12,kw=(W-116-gap*3)/4;
  kpis.forEach((q,i)=>{const xx=58+i*(kw+gap);pCard(x,xx,684,kw,136,T,.065);tx(x,q.v,xx+kw/2,742,{s:30,w:850,c:ink,a:'center',m:kw-14});tx(x,q.l,xx+kw/2,786,{s:17,w:600,c:muted,a:'center',m:kw-12})});
  // Course distribution
  section('ترکیب مطالعه بر اساس درس','مقایسهٔ زمان واقعی با سهم هر درس از برنامهٔ اصلی',886);
  const maxCourse=Math.max(1,...rows.map(q=>Math.max(q.actual,q.planned)));
  if(!rows.length){posterEmpty(x,960,W,T,'در این بازه هنوز زمان مطالعه‌ای ثبت نشده است.')}
  else rows.forEach((q,i)=>{
   const yy=954+i*116,col=ccol(q.id),rate=reportPct(q.actual,q.planned);
   pCard(x,58,yy,W-116,100,T,.055);
   tx(x,cic(q.id)+' '+cname(q.id),W-88,yy+35,{s:25,w:800,c:ink,m:W-380});
   tx(x,fmin(q.actual),116,yy+35,{s:20,w:800,c:accent,a:'left',m:180});
   tx(x,'واقعی',116,yy+61,{s:14,w:550,c:muted,a:'left'});
   tx(x,'برنامه '+fmin(q.planned),W-88,yy+68,{s:16,w:600,c:muted,m:W-180});
   tx(x,rate===null?'بدون هدف':fa(rate)+'٪ تحقق',116,yy+87,{s:14,w:700,c:muted,a:'left'});
   const bx=300,bw=W-430;
   rr(x,bx,yy+48,bw,9,5);x.fillStyle=POSTER_PRINT_MODE?'#e7e7e7':hexA(ink,.10);x.fill();
   if(q.planned>0){rr(x,bx,yy+48,bw*Math.min(1,q.planned/maxCourse),9,5);x.fillStyle=POSTER_PRINT_MODE?'#999':hexA(col,.48);x.fill()}
   rr(x,bx,yy+66,bw,11,6);x.fillStyle=POSTER_PRINT_MODE?'#e7e7e7':hexA(ink,.10);x.fill();
   if(q.actual>0){rr(x,bx,yy+66,bw*Math.min(1,q.actual/maxCourse),11,6);x.fillStyle=POSTER_PRINT_MODE?'#222':col;x.fill()}
  });
  const courseEnd=rows.length?954+rows.length*116:1035;
  // Time trend / rhythm
  const trendY=Math.max(1680,courseEnd+65);
  line(trendY-36);
  section(data.days.length===1?'برنامهٔ امروز':'روند مطالعه در طول بازه',data.days.length===1?'نمای کلی از اجرای برنامهٔ همان روز':'ستون روشن‌تر: برنامهٔ اصلی  ·  ستون پررنگ‌تر: مطالعهٔ واقعی',trendY);
  if(data.days.length===1){
   const d=data.days[0],parts=dayParts(d.date).filter(p=>asg(d.date,p));
   if(!parts.length){posterEmpty(x,trendY+76,W,T,'برای این روز پارت برنامه‌ریزی‌شده‌ای ثبت نشده است.')}
   else{
    const list=parts.slice(0,8),rowY=trendY+82;
    list.forEach((p,i)=>{const yy=rowY+i*55,a=asg(d.date,p),done=!!doneLog(d.date,p.id),label=cname(a.c)+(a.half?.c?' + '+cname(a.half.c):'');pCard(x,78,yy,W-156,45,T,.045);tx(x,label,W-100,yy+29,{s:18,w:700,c:ink,m:W-360});tx(x,ftime(p.s)+' – '+ftime(p.e),260,yy+29,{s:16,w:600,c:muted,a:'left',m:160});pill(done?'انجام‌شده':'برنامه‌ریزی‌شده',125,yy+22,done?118:148) });
   }
  }else{
   const chartTop=trendY+80,chartH=300,base=chartTop+chartH,maxVal=Math.max(1,...buckets.map(q=>Math.max(q.actual,q.planned)));
   [0,.25,.5,.75,1].forEach(k=>{const yy=base-chartH*k;x.strokeStyle=POSTER_PRINT_MODE?'#ddd':hexA(ink,.10);x.lineWidth=1;x.beginPath();x.moveTo(100,yy);x.lineTo(W-88,yy);x.stroke()});
   const slot=(W-200)/buckets.length,bw=Math.min(34,slot*.30);
   buckets.forEach((q,i)=>{const mid=112+i*slot+slot/2,ph=chartH*q.planned/maxVal,ah=chartH*q.actual/maxVal;rr(x,mid-bw-3,base-ph,bw,Math.max(3,ph),7);x.fillStyle=POSTER_PRINT_MODE?'#bbb':hexA(accent,.42);x.fill();rr(x,mid+3,base-ah,bw,Math.max(3,ah),7);x.fillStyle=POSTER_PRINT_MODE?'#333':accent;x.fill();const label=q.start===q.end?fj(q.start,1):fj(q.start,1)+'–'+fj(q.end,1);tx(x,label,mid,base+34,{s:14,w:600,c:muted,a:'center',m:slot-3});});
   tx(x,'برنامه',W-110,chartTop+15,{s:15,w:650,c:muted,a:'left'});tx(x,'واقعی',W-110,chartTop+43,{s:15,w:650,c:accent,a:'left'});
  }
  // Insights / conclusion
  const insightY=data.days.length===1?trendY+560:trendY+455;
  line(insightY-34);
  section('جمع‌بندی عملکرد','چند شاخص کوتاه برای خواندن سریع گزارش',insightY);
  const best=data.best.actual>0?DAYS[wd(data.best.date)]+' · '+fj(data.best.date,1)+' · '+fmin(data.best.actual):'هنوز روز شاخصی ثبت نشده';
  const insightCards=[
   {head:'بهترین روز',body:best},
   {head:'میانگین روز تقویمی',body:fmin(data.avg)},
   {head:'اختلاف با برنامه',body:data.planned?((data.total>=data.planned?'بالاتر از برنامه · ':'کمتر از برنامه · ')+fmin(Math.abs(data.total-data.planned))):'برنامه‌ای برای مقایسه ثبت نشده'}
  ];
  insightCards.forEach((q,i)=>{const xx=58+i*(kw+gap);pCard(x,xx,insightY+66,kw,126,T,.06);tx(x,q.head,xx+kw/2,insightY+104,{s:17,w:700,c:muted,a:'center'});tx(x,q.body,xx+kw/2,insightY+150,{s:19,w:800,c:ink,a:'center',m:kw-18})});
  pFooter(x,W,H,T);
  const print=()=>makePerformancePoster(from,to,title,filename,true);
  showImage(c,filename,true,printOnly,print);
 }finally{POSTER_PRINT_MODE=false}
}
async function makeDailyPerformancePoster(d,printOnly=false){
 if(!isISODate(d))return toast('تاریخ گزارش معتبر نیست.');
 await fontsReady();
 POSTER_PRINT_MODE=!!printOnly;
 try{
  const data=performanceReportData(d,d),W=1080,H=1350,[c,x]=cvs(W,H),T=THC(),ink=T.fg,muted=T.mu,accent=T.ac;
  const actual=Math.max(0,data.total),planned=Math.max(0,data.planned),pct=reportPct(actual,planned);
  const rows=data.courses.filter(q=>q.actual>0||q.planned>0).sort((a,b)=>b.actual-a.actual||b.planned-a.planned);
  const line=y=>{x.fillStyle=POSTER_PRINT_MODE?'#d1d5db':hexA(ink,.13);x.fillRect(68,y,W-136,2)};
  const card=(xx,yy,ww,hh,alpha=.07)=>pCard(x,xx,yy,ww,hh,T,alpha);
  paintBg(x,W,H,T);
  // Daily report has its own compact 4:5 editorial composition.
  tx(x,'DAILY STUDY REPORT',W-70,66,{s:19,w:850,c:accent});
  tx(x,'گزارش عملکرد روزانه',W-70,139,{s:51,w:900,c:ink,m:W-140});
  tx(x,fj(d,1)+'  ·  '+DAYS[wd(d)],W-70,184,{s:24,w:650,c:muted});
  line(218);
  // Main metric and completion ring
  card(54,246,W-108,285,.11);
  if(!POSTER_PRINT_MODE){const g=x.createLinearGradient(54,246,W-54,531);g.addColorStop(0,hexA(accent,.19));g.addColorStop(1,hexA(T.a2,.035));rr(x,54,246,W-108,285,30);x.fillStyle=g;x.fill()}
  tx(x,'TOTAL STUDY TIME',W-92,294,{s:17,w:850,c:accent});
  tx(x,fmin(actual),W-92,398,{s:76,w:900,c:ink,m:W-220});
  tx(x,'زمان مطالعهٔ ثبت‌شده',W-92,441,{s:22,w:600,c:muted});
  tx(x,'برنامهٔ روز',W-92,492,{s:18,w:650,c:muted});
  tx(x,fmin(planned),W-92,520,{s:25,w:850,c:ink});
  const cx=174,cy=385,r=68;
  x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.strokeStyle=POSTER_PRINT_MODE?'#ddd':hexA(ink,.14);x.lineWidth=13;x.stroke();
  if(pct!==null){x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,pct/100));x.strokeStyle=POSTER_PRINT_MODE?'#333':accent;x.lineWidth=13;x.lineCap='round';x.stroke()}
  tx(x,pct===null?'—':fa(pct)+'٪',cx,cy+10,{s:31,w:900,c:ink,a:'center'});
  tx(x,'تحقق',cx,cy+99,{s:18,w:700,c:muted,a:'center'});
  // Compact secondary indicators (no active-day or conclusion section)
  const gap=12,kw=(W-108-gap*2)/3,kpis=[
   {v:fmin(planned),l:'زمان برنامه'},
   {v:pct===null?'—':fa(pct)+'٪',l:'درصد تحقق'},
   {v:fa(rows.length),l:'تعداد درس‌ها'}
  ];
  kpis.forEach((q,i)=>{const xx=54+i*(kw+gap);card(xx,552,kw,105,.055);tx(x,q.v,xx+kw/2,599,{s:27,w:850,c:ink,a:'center',m:kw-12});tx(x,q.l,xx+kw/2,632,{s:16,w:600,c:muted,a:'center',m:kw-12})});
  // Course mix: one circular share indicator per subject.
  tx(x,'ترکیب مطالعهٔ درس‌ها',W-68,715,{s:29,w:850,c:ink});
  tx(x,'سهم هر درس از کل زمان مطالعهٔ امروز',W-68,748,{s:17,w:550,c:muted});
  const gridTop=790,cols=rows.length<=6?3:rows.length<=12?4:5,cw=(W-108-(cols-1)*10)/cols,rowCount=Math.max(1,Math.ceil(rows.length/cols)),ch=Math.min(218,Math.floor(430/rowCount));
  if(!rows.length){
   posterEmpty(x,gridTop,W,T,'هنوز زمان مطالعه‌ای برای امروز ثبت نشده است.');
  }else{
   rows.forEach((q,i)=>{
    const col=i%cols,row=Math.floor(i/cols),xx=54+col*(cw+10),yy=gridTop+row*ch;
    card(xx,yy,cw,ch-8,.045);
    const compact=ch<175,color=POSTER_PRINT_MODE?'#333':ccol(q.id),cx2=xx+cw/2,cy2=yy+(compact?ch*.34:76),rad=compact?Math.max(18,Math.min(29,ch*.21)):43,thick=compact?7:10;
    x.beginPath();x.arc(cx2,cy2,rad,0,Math.PI*2);x.strokeStyle=POSTER_PRINT_MODE?'#e1e1e1':hexA(ink,.13);x.lineWidth=thick;x.stroke();
    const share=actual>0?Math.max(0,Math.min(1,q.actual/actual)):0;
    if(share>0){x.beginPath();x.arc(cx2,cy2,rad,-Math.PI/2,-Math.PI/2+Math.PI*2*share);x.strokeStyle=color;x.lineWidth=thick;x.lineCap='round';x.stroke()}
    tx(x,fa(Math.round(share*100))+'٪',cx2,cy2+7,{s:compact?15:22,w:850,c:ink,a:'center'});
    const nameY=compact?yy+ch*.70:yy+151;
    tx(x,cname(q.id),cx2,nameY,{s:compact?15:19,w:800,c:ink,a:'center',m:cw-12});
    tx(x,fmin(q.actual),cx2,nameY+(compact?22:30),{s:compact?14:18,w:750,c:color,a:'center',m:cw-12});
    if(q.planned>0&&!compact)tx(x,'برنامه '+fmin(q.planned),cx2,yy+204,{s:14,w:550,c:muted,a:'center',m:cw-18});
   });
  }
  // Small precise legend and footer; deliberately no schedule or performance summary.
  const bottom=gridTop+rowCount*ch+6;
  line(Math.min(H-90,bottom));
  tx(x,'سهم دایره‌ای هر درس از کل زمان مطالعهٔ ثبت‌شده',W/2,H-48,{s:16,w:550,c:muted,a:'center',m:W-140});
  const print=()=>makeDailyPerformancePoster(d,true);
  showImage(c,'study-daily-'+d+'.png',true,printOnly,print);
 }finally{POSTER_PRINT_MODE=false}
}
async function makeToday(printOnly=false){const d=today();return makeDailyPerformancePoster(d,printOnly)}

async function makeWeek(printOnly=false){const ws=addD(CD,-wd(CD)),we=addD(ws,6);return makePerformancePoster(ws,we,'گزارش عملکرد هفتگی','study-week-'+ws+'.png',printOnly)}
async function makeMonth(y,m,printOnly=false){return makePerformancePoster(isoJ(y,m,1),isoJ(y,m,jml(y,m)),'گزارش عملکرد ماهانه','study-month-'+y+'-'+p2(m)+'.png',printOnly)}
async function makeYear(y,printOnly=false){return makePerformancePoster(isoJ(y,1,1),isoJ(y,12,jml(y,12)),'گزارش عملکرد سالانه','study-year-'+y+'.png',printOnly)}
async function makeRangeReport(from,to,printOnly=false){return makePerformancePoster(from,to,'گزارش عملکرد بازه','study-range-'+from+'-'+to+'.png',printOnly)}

function recordV(){
 const total=S.studyRecords.reduce((n,x)=>n+x.minutes,0),tests=S.studyRecords.reduce((n,x)=>n+x.tests,0),records=S.studyRecords.slice().reverse().slice(0,40);
 return `<div class="workspace-page record-page"><header class="workspace-page-heading"><div class="workspace-page-heading-copy"><span class="workspace-page-kicker">STUDY JOURNAL · ثبت و پیگیری</span><h1>ثبت عملکرد</h1><p>هر جلسه را دقیق ثبت کن تا گزارش‌ها، تحلیل درس‌ها و پیشنهادهای پلنر بر اساس داده‌های واقعی ساخته شوند.</p><div class="workspace-page-actions"><button class="btn" data-a="go" data-v="courses">مدیریت درس‌ها و مباحث</button><button class="btn" data-a="go" data-v="exams">ثبت آزمون</button></div></div><div class="workspace-page-statlist"><div><small>جلسات ثبت‌شده</small><b>${fa(S.studyRecords.length)}</b></div><div><small>زمان مطالعه</small><b>${fh(total)} <i>ساعت</i></b></div><div><small>تست‌های ثبت‌شده</small><b>${fa(tests)}</b></div></div></header>
 <div class="record-page-grid"><section class="card record-entry-panel"><div class="page-panel-heading"><span class="workspace-page-kicker">NEW SESSION</span><h2>ثبت جلسهٔ جدید</h2><p>اطلاعات جلسه را وارد کن؛ نتیجه بلافاصله در آمار پلنر لحاظ می‌شود.</p></div><div class="record-form record-form-layout">
 <div class="record-field"><label for="recDate">تاریخ</label><input id="recDate" type="date" value="${today()}"></div><div class="record-field"><label for="recCourse">درس</label><select id="recCourse"><option value="">بدون درس</option>${S.courses.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
 <div class="record-field"><label for="recTopic">مبحث</label><select id="recTopic"><option value="">انتخاب مبحث</option>${S.courses.flatMap(c=>c.topics.map(t=>`<option value="${t.id}" data-course="${c.id}">${esc(c.name)} · ${esc(t.name)}</option>`)).join('')}</select></div><div class="record-field"><label for="recMethod">نوع مطالعه</label><select id="recMethod"><option value=textbook>کتاب درسی</option><option value=learn>آموزش</option><option value=test>تست‌زنی</option><option value=review>مرور</option><option value=summary>جمع‌بندی</option><option value=homework>تمرین و تکلیف</option></select></div>
 <div class="record-field"><label for="recMinutes">مدت مطالعه (دقیقه)</label><input id="recMinutes" type="number" min="0" max="1440" placeholder="مثلاً ۹۰"></div><div class="record-four record-four-session"><div><label for="recTests">کل تست</label><input id="recTests" type="number" min="0" value="0"></div><div><label for="recCorrect">درست</label><input id="recCorrect" type="number" min="0" value="0"></div><div><label for="recWrong">غلط</label><input id="recWrong" type="number" min="0" value="0"></div><div><label for="recBlank">نزده</label><input id="recBlank" type="number" min="0" value="0"></div></div>
 <div class="record-field record-field-wide"><label for="recNote">یادداشت و اشکال‌ها</label><textarea id="recNote" rows="3" placeholder="چه چیزی یاد گرفتی؟ کجا مشکل داشتی؟"></textarea></div><label class="record-review-option"><input id="recordAddReview" type="checkbox" checked> افزودن خودکار این مبحث به صف مرور</label><button class="btn p block record-submit" data-a="saveRecord">ثبت جلسه و افزودن به آمار</button></div></section>
 <section class="card record-history-panel"><div class="page-panel-heading page-panel-heading-row"><div><span class="workspace-page-kicker">RECENT ACTIVITY</span><h2>سوابق ثبت‌شده</h2><p>آخرین ۴۰ جلسهٔ ثبت‌شده</p></div><span class="tag">${fa(S.studyRecords.length)} جلسه</span></div><div class="record-history-list">${records.map(x=>{const c=S.courses.find(z=>z.id===x.courseId),tp=c?.topics.find(z=>z.id===x.topicId);return `<article class="record-row record-history-item"><div class="record-history-date"><b>${fa(new Date(x.date+'T12:00:00').getDate())}</b><small>${fj(x.date,1)}</small></div><div class="grow"><b>${esc(c?.name||'بدون درس')} · ${esc(tp?.name||'بدون مبحث')}</b><small>${fa(x.minutes)} دقیقه · ${fa(x.tests)} تست</small><small>درست ${fa(x.correct)} / غلط ${fa(x.wrong)} / نزده ${fa(x.blank)}</small>${x.note?`<small class="record-history-note">${esc(x.note)}</small>`:''}</div><button class="btn d" data-a="deleteRecord" data-id="${x.id}">حذف</button></article>`}).join('')||'<div class="page-empty-state"><b>هنوز جلسه‌ای ثبت نشده است</b><small>اولین جلسهٔ مطالعاتی را از فرم کناری ثبت کن.</small></div>'}</div></section></div></div>`;
}

function strategyV(){
 const s=S.strategy||{},co=S.courses.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join(''),courseStrategies=S.courseStrategies||[],tools=[['reviews','مرور زمان‌بندی‌شده','تکرار و تثبیت مباحث'],['resources','کتابخانهٔ منابع','جزوه‌ها و فایل‌های درسی'],['academic','تحلیل مبحثی','بررسی نقاط قوت و ضعف'],['roadmap','نقشهٔ راه','هدف‌ها و نقاط عطف'],['scenarios','سناریوی برنامه','مقایسهٔ چیدمان‌ها'],['backlog','صف جبران','جلسه‌های عقب‌مانده'],['recommendations','پیشنهادهای داده‌محور','پیشنهاد براساس عملکرد'],['assistant','دستیار هوشمند','تحلیل و گفت‌وگوی تحصیلی']];
 return `<div class="workspace-page strategy-page"><header class="workspace-page-heading"><div class="workspace-page-heading-copy"><span class="workspace-page-kicker">STUDY STRATEGY · تصمیم‌سازی</span><h1>استراتژی و نقشهٔ راه</h1><p>روش مطالعه، اولویت‌ها و تصمیم‌های بلندمدتت را در یک فضای منظم نگه دار.</p></div><div class="workspace-heading-mark">✦<small>STUDY OS</small></div></header>
 <section class="card strategy-tools-panel"><div class="page-panel-heading"><span class="workspace-page-kicker">TOOLS & WORKFLOWS</span><h2>ابزارهای تکمیلی</h2><p>برای هر مرحله از مسیر مطالعه، ابزار تخصصی خودش را باز کن.</p></div><div class="strategy-tool-grid">${tools.map(([v,n,d],i)=>`<button class="strategy-tool" data-a="go" data-v="${v}"><span class="strategy-tool-index">${fa(i+1)}</span><b>${n}</b><small>${d}</small><i>←</i></button>`).join('')}</div></section>
 <div class="strategy-core-grid"><section class="card strategy-core-card"><div class="page-panel-heading"><span class="workspace-page-kicker">01 · DIRECTION</span><h2>هدف اصلی و مقصد</h2><p>مقصدی که می‌خواهی برایش برنامه‌ریزی کنی.</p></div><textarea id="strGoal" rows="4" placeholder="هدف آزمون، رشته، دانشگاه، بازهٔ زمانی...">${esc(s.goal)}</textarea></section><section class="card strategy-core-card"><div class="page-panel-heading"><span class="workspace-page-kicker">02 · STUDY METHOD</span><h2>استراتژی کلی مطالعه</h2><p>ترتیب آموزش، کتاب، تست و تحلیل.</p></div><textarea id="strMethod" rows="5" placeholder="ترتیب آموزش، کتاب درسی، تست آموزشی، زمان‌دار و تحلیل...">${esc(s.method)}</textarea></section><section class="card strategy-core-card"><div class="page-panel-heading"><span class="workspace-page-kicker">03 · REVIEW SYSTEM</span><h2>استراتژی مرور کلی</h2><p>چرخهٔ مرور و تثبیت آموخته‌ها.</p></div><textarea id="strReview" rows="4" placeholder="فاصلهٔ مرورها، روش مرور، دفتر اشکال...">${esc(s.review)}</textarea></section><section class="card strategy-core-card"><div class="page-panel-heading"><span class="workspace-page-kicker">04 · EXAM STRATEGY</span><h2>استراتژی آزمون</h2><p>برنامهٔ آزمون و تصمیم‌های اصلاحی.</p></div><textarea id="strExam" rows="4" placeholder="آزمون‌ها، بودجه‌بندی، مدیریت زمان و تحلیل...">${esc(s.examPlan)}</textarea></section></div>
 <section class="card strategy-course-panel"><div class="page-panel-heading"><span class="workspace-page-kicker">SUBJECT PLAYBOOK</span><h2>روش مطالعهٔ اختصاصی هر درس</h2><p>برای هر درس، روش اجرا، منبع اصلی، مرور و اولویت‌های اصلاحی را جداگانه ثبت کن.</p></div><div class="strategy-course-form record-form"><div><label for="courseStrategyCourse">درس</label><select id="courseStrategyCourse">${co}</select></div><div><label for="courseStrategyMethod">روش مطالعه</label><textarea id="courseStrategyMethod" rows="3" placeholder="مثلاً مطالعهٔ متن، بازیابی فعال، تست آموزشی و تحلیل..."></textarea></div><div><label for="courseStrategySource">منبع اصلی</label><input id="courseStrategySource" placeholder="کتاب، جزوه یا منبع اصلی"></div><div><label for="courseStrategyReview">روش مرور</label><textarea id="courseStrategyReview" rows="2" placeholder="مرور کوتاه، آزمونک، دفتر اشکال..."></textarea></div><div><label for="courseStrategyFocus">اولویت‌ها و نقاط قابل‌تقویت</label><textarea id="courseStrategyFocus" rows="2"></textarea></div><button class="btn p" data-a="saveCourseStrategy">ذخیرهٔ روش این درس</button></div><div class="strategy-saved-list">${courseStrategies.map(x=>`<article class="record-row"><div class="grow"><b>${esc(S.courses.find(c=>c.id===x.courseId)?.name||'درس')}</b><small>منبع: ${esc(x.source||'ثبت نشده')}</small><small>${esc(x.method||'روش مطالعه ثبت نشده')}</small>${x.review?`<small>مرور: ${esc(x.review)}</small>`:''}${x.focus?`<small>اولویت: ${esc(x.focus)}</small>`:''}</div><button class="btn d" data-a="deleteCourseStrategy" data-id="${x.courseId}">حذف</button></article>`).join('')||'<p class="muted">هنوز روش اختصاصی برای درسی ثبت نشده است.</p>'}</div></section>
 <div class="strategy-bottom-grid"><section class="card"><div class="page-panel-heading"><span class="workspace-page-kicker">DECISION NOTES</span><h2>دفتر فکر و تصمیم‌ها</h2><p>ایده‌ها و تغییرات مهم مسیرت را نگه دار.</p></div><textarea id="strNotes" rows="5" placeholder="ایده‌ها، تغییرات برنامه و تصمیم‌های مهم...">${esc(s.notes)}</textarea><button class="btn p block" data-a="saveStrategy">ذخیرهٔ استراتژی کلی</button></section><section class="card"><div class="page-panel-heading"><span class="workspace-page-kicker">TASK TRACKER</span><h2>کارها و پیگیری‌ها</h2><p>کارهای کوچک و اجرایی مسیر مطالعه را ثبت کن.</p></div><div class="record-form"><label for="taskTitle">عنوان کار</label><input id="taskTitle" placeholder="مثلاً تحلیل آزمون زیست"><label for="taskCourse">درس مرتبط</label><select id="taskCourse"><option value="">عمومی</option>${co}</select>${jalaliDateField('taskDue','موعد',today())}<label for="taskPriority">اولویت</label><select id="taskPriority"><option value="normal">معمولی</option><option value="high">مهم</option><option value="low">کم‌اولویت</option></select><button class="btn p block" data-a="addTask">افزودن کار</button></div><div class="strategy-task-list">${S.tasks.slice().sort((a,b)=>(a.done?1:0)-(b.done?1:0)).map(t=>`<div class="task-row"><label><input type="checkbox" data-taskcheck="${t.id}" ${t.done?'checked':''}> <span class="${t.done?'task-done':''}">${esc(t.title)}</span></label><small>${t.due?fj(t.due,1):'بدون موعد'} · ${t.priority==='high'?'مهم':t.priority==='low'?'کم‌اولویت':'معمولی'}</small><button class="btn d" data-a="deleteTask" data-id="${t.id}">حذف</button></div>`).join('')||'<p class="muted">هنوز کاری تعریف نشده.</p>'}</div></section></div><section class="card strategy-exams-panel"><div class="page-panel-heading"><span class="workspace-page-kicker">EXAM HISTORY</span><h2>آزمون‌ها و تحلیل</h2><p>ثبت نتیجه و بررسی تفکیک مباحث در یک صفحهٔ تخصصی‌تر.</p></div><button class="btn p" data-a="go" data-v="exams">رفتن به صفحهٔ آزمون‌ها</button></section></div>`;
}

function examsV(){
 const a=S.exams.filter(x=>x.score!=null),avg=a.length?a.reduce((n,x)=>n+x.score,0)/a.length:null,co=S.courses.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join(''),ex=S.exams.map(x=>`<option value="${x.id}">${esc(x.name)} · ${fj(x.date,1)}</option>`).join(''),topics=S.courses.flatMap(c=>c.topics.map(t=>`<option value="${t.id}" data-course="${c.id}">${esc(c.name)} · ${esc(t.name)}</option>`)).join(''),total=S.exams.reduce((n,x)=>n+x.totalTests,0);
 return `<div class="workspace-page exam-page"><header class="workspace-page-heading"><div class="workspace-page-heading-copy"><span class="workspace-page-kicker">EXAM ANALYTICS · آزمون و ارزیابی</span><h1>آزمون‌ها و تحلیل</h1><p>نتایج آزمون‌ها را ثبت کن و عملکرد را در سطح کل آزمون، درس و مبحث بررسی کن.</p></div><div class="workspace-page-statlist"><div><small>آزمون‌های ثبت‌شده</small><b>${fa(S.exams.length)}</b></div><div><small>میانگین درصد</small><b>${avg==null?'—':fa(avg.toFixed(1))+'٪'}</b></div><div><small>مجموع تست‌ها</small><b>${fa(total)}</b></div></div></header>
 <div class="exam-entry-grid"><section class="card exam-create-panel"><div class="page-panel-heading"><span class="workspace-page-kicker">NEW EXAM</span><h2>ثبت آزمون</h2><p>نتیجهٔ کلی و یادداشت تحلیل آزمون را وارد کن.</p></div><div class="record-form exam-form"><div class="record-field"><label for="examName">نام آزمون</label><input id="examName" placeholder="مثلاً آزمون جامع"></div><div class="record-field"><label for="examSource">مؤسسه / منبع</label><input id="examSource"></div><div class="record-field exam-date-field">${jalaliDateField('examDate','تاریخ',today())}</div><div class="record-field"><label for="examScore">درصد کل (اختیاری)</label><input id="examScore" type="number" min="-100" max="100" step=".01"></div><div class="record-field"><label for="examRank">رتبه یا تراز</label><input id="examRank"></div><div class="record-four"><div><label for="examTests">کل تست</label><input id="examTests" type="number" min="0" value="0"></div><div><label for="examCorrect">درست</label><input id="examCorrect" type="number" min="0" value="0"></div><div><label for="examWrong">غلط</label><input id="examWrong" type="number" min="0" value="0"></div><div><label for="examBlank">نزده</label><input id="examBlank" type="number" min="0" value="0"></div></div><div class="record-field record-field-wide"><label for="examNote">تحلیل و تصمیم اصلاحی</label><textarea id="examNote" rows="4" placeholder="نقاط ضعف، علت خطاها و اقدام اصلاحی بعدی..."></textarea></div><button class="btn p block" data-a="saveExam">ثبت نتیجهٔ آزمون</button></div></section>
 <section class="card exam-breakdown-panel"><div class="page-panel-heading"><span class="workspace-page-kicker">TOPIC BREAKDOWN</span><h2>تحلیل تفکیکی مبحث</h2><p>تعداد درست، غلط و نزده را برای هر مبحث جداگانه ثبت کن.</p></div><div class="record-form exam-form"><div class="record-field"><label for="breakExam">آزمون</label><select id="breakExam">${ex}</select></div><div class="record-field"><label for="breakCourse">درس</label><select id="breakCourse">${co}</select></div><div class="record-field record-field-wide"><label for="breakTopic">مبحث</label><select id="breakTopic"><option value="">بدون مبحث</option>${topics}</select></div><div class="record-four"><div><label for="breakTests">کل تست</label><input id="breakTests" type="number" min="0" value="0"></div><div><label for="breakCorrect">درست</label><input id="breakCorrect" type="number" min="0" value="0"></div><div><label for="breakWrong">غلط</label><input id="breakWrong" type="number" min="0" value="0"></div><div><label for="breakBlank">نزده</label><input id="breakBlank" type="number" min="0" value="0"></div></div><button class="btn p block" data-a="addExamBreakdown" ${S.exams.length?'':'disabled'}>ثبت تفکیک مبحثی</button></div></section></div>
 <section class="card exam-history-panel"><div class="page-panel-heading page-panel-heading-row"><div><span class="workspace-page-kicker">EXAM ARCHIVE</span><h2>تاریخچهٔ آزمون‌ها</h2><p>سوابق و تحلیل‌های ثبت‌شدهٔ آزمون‌ها</p></div><span class="tag">${fa(S.exams.length)} آزمون</span></div><div class="exam-history-list">${S.exams.slice().reverse().map(x=>`<article class="record-row exam-history-item"><div class="exam-history-score">${x.score==null?'—':fa(x.score)+'٪'}</div><div class="grow"><b>${esc(x.name)}</b><small>${fj(x.date,1)} · ${esc(x.source||'بدون منبع')}</small><small>تراز/رتبه: ${esc(x.rank||'—')} · تست: ${fa(x.totalTests)} (درست ${fa(x.correct)}، غلط ${fa(x.wrong)}، نزده ${fa(x.blank)})</small>${x.note?`<small>${esc(x.note)}</small>`:''}${(x.breakdowns||[]).map(b=>`<small>تفکیک: ${esc(S.courses.find(c=>c.id===b.courseId)?.name||'درس')} · ${esc(topicName(b.topicId)||'کل درس')} — ${fa(b.tests)} تست، درست ${fa(b.correct)}، غلط ${fa(b.wrong)}، نزده ${fa(b.blank)}</small>`).join('')}</div><button class="btn d" data-a="deleteExam" data-id="${x.id}">حذف</button></article>`).join('')||'<div class="page-empty-state"><b>هنوز آزمونی ثبت نشده</b><small>با ثبت اولین آزمون، تاریخچهٔ عملکرد اینجا شکل می‌گیرد.</small></div>'}</div></section></div>`;
}

function parseClassLinkTemplate(raw){
 const groups=[];let current=null;
 for(const sourceLine of String(raw||'').replace(/\r/g,'').split('\n')){
  const line=sourceLine.trim();if(!line)continue;
  if(/^https?:\/\/\S+$/i.test(line)){if(current)current.links.push(line);continue}
  current={title:line,links:[]};groups.push(current);
 }
 return groups.filter(group=>group.links.length>0);
}
function classLinksView(subject){
 const isMath=subject==='math',raw=isMath?(S.classLinksMathText||''):(S.classLinksChemText||''),groups=parseClassLinkTemplate(raw),count=groups.reduce((n,g)=>n+g.links.length,0),label=isMath?'ریاضی':'شیمی',field=isMath?'classLinksMathText':'classLinksChemText';
 const allLinks=groups.flatMap(g=>g.links);
 return `<div class="classlinks-page"><div class="row"><button class="btn" data-a="go" data-v="courses">← بازگشت به درس‌ها</button><span class="grow"></span><span class="tag">کلاس ${label}</span></div>
 <header class="classlinks-heading"><span class="settings-kicker">CLASS LIBRARY</span><h1>لینک کلاس‌های ${label}</h1><p class="muted">قالب اختصاصی این درس را وارد کن؛ هر عنوان فارسی، یک جلسه یا ویدیو است و لینک‌های بعد از آن به همان عنوان متصل می‌شوند.</p></header>
 <section class="card classlinks-editor"><h2>ورود یا به‌روزرسانی قالب ${label}</h2><p class="muted sm">هر عنوان را در یک خط و لینک‌های آن را در خط‌های بعدی قرار بده. با ذخیرهٔ قالب جدید، فقط فهرست همین درس به‌روزرسانی می‌شود.</p>
 <textarea id="classLinksInput" rows="11" maxlength="40000" placeholder="ویدیو آفلاین جلسه اول\nhttps://example.com/video\n\nجلسه دوم\nhttps://example.com/part-1\nhttps://example.com/part-2">${esc(raw)}</textarea>
 <div class="row classlinks-editor-actions"><button class="btn p grow" data-a="saveClassLinks" data-subject="${subject}">${raw?'ذخیره و به‌روزرسانی لینک‌ها':'پردازش و ذخیره لینک‌ها'}</button><span class="muted sm">حداکثر ۴۰ هزار نویسه</span></div></section>
 <section class="classlinks-results"><div class="row"><div class="grow"><h2>جلسه‌های ${label}</h2><p class="muted sm">${fa(groups.length)} عنوان · ${fa(count)} لینک</p></div>${count?`<button class="btn" data-a="copyClassLinks" data-subject="${subject}" data-mode="all">کپی همهٔ لینک‌ها</button>`:''}</div>
 ${groups.length?groups.map((g,i)=>`<article class="card classlink-group"><div class="classlink-title"><span class="classlink-number">${fa(i+1)}</span><h3>${esc(g.title)}</h3><span class="tag">${fa(g.links.length)} لینک</span><button class="btn sm" data-a="copyClassLinks" data-subject="${subject}" data-index="${i}">کپی لینک‌ها</button></div><div class="classlink-urls">${g.links.map((url,j)=>`<div class="classlink-url"><span>لینک ${fa(j+1)}</span><div class="row"><button class="btn sm" data-a="copyClassLinks" data-subject="${subject}" data-url="${esc(url)}">کپی</button><a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><b>بازکردن ↗</b></a></div></div>`).join('')}</div></article>`).join(''):'<div class="card muted classlinks-empty">هنوز لینکی برای این درس ثبت نشده است. قالب کلاس را وارد و ذخیره کن.</div>'}
 </section></div>`;
}
function classLinksMathV(){return classLinksView('math')}
function classLinksChemV(){return classLinksView('chem')}

const VIEWS={home:homeV,plan:planV,record:recordV,strategy:strategyV,exams:examsV,courses:coursesV,classlinksmath:classLinksMathV,classlinkschem:classLinksChemV,stats:statsV,options:optV,reviews:reviewV,resources:resourcesV,academic:academicV,roadmap:roadmapV,scenarios:scenarioV,backlog:backlogV,recommendations:recommendationsV,assistant:assistantV,goals:goalsV};
const hv=location.hash.slice(1);if(VIEWS[hv])V=hv;

function timeMenu(date,pid,courseId){
 const p=findPart(pid,date);if(!p)return;if(date>today())return toast('برای روزهای آینده نمی‌شود زمان ثبت کرد.');
 const lessons=partLessons(date,pid).filter(x=>x.c),past=date!==today();
 if(!courseId&&lessons.length>1){
  M={kind:'time',date,pid,t:'ثبت زمان هر درس · '+esc(p.name),b:`<div class="muted sm">${DAYS[wd(date)]} · ${fj(date,1)}</div><p class="muted sm">زمان هر درس کاملاً جدا ثبت می‌شود و جمع آن‌ها محدود به مدت پارت نیست.</p>${lessons.map(x=>{const sum=S.timeEntries.filter(e=>e.date===date&&e.part===pid&&String(e.courseId)===String(x.c)).reduce((n,e)=>n+(+e.seconds||0),0);return `<div class="time-record"><div class=grow><b>${esc(cname(x.c))}</b><div class="muted sm">${fsec(sum)} ثبت‌شده</div></div><button class="btn p" data-a=timeLesson data-course="${esc(x.c)}">ثبت زمان این درس</button></div>`}).join('')}`};render();return;
 }
 const lesson=lessons.find(x=>String(x.c)===String(courseId))||lessons[0]||null,cid=courseId||lesson?.c||'',entries=partTimeEntries(date,pid).filter(x=>!cid||String(x.courseId||'')===String(cid)),sum=entries.reduce((n,x)=>n+(+x.seconds||0),0);
 M={kind:'time',date,pid,courseId:cid,t:'ثبت زمان · '+esc(lesson?cname(lesson.c):p.name),b:`<div class="muted sm">${DAYS[wd(date)]} · ${fj(date,1)} ${past?'· ثبت دستی برای این تاریخ':''}</div><div class="time-choice">${!past?`<button data-a=chooseTimer><span class=tc-icon>◷</span><b>تایمر زنده</b><small>ثبت زمان برای ${esc(lesson?cname(lesson.c):'این درس')}</small></button>`:''}<button data-a=chooseManual><span class=tc-icon>⌁</span><b>ثبت دستی</b><small>مدت مطالعه را وارد کن</small></button></div><div class="time-record"><div class=grow><div class="muted sm">مجموع زمان این درس در این پارت</div><b>${fsec(sum)}</b></div></div>${entries.length?`<h3 style="margin:18px 0 6px">ثبت‌های قبلی</h3>${entries.map(x=>`<div class=time-record><div class=grow><b>${clockText(x.seconds)}</b><div class="muted sm">${x.method==='timer'?'تایمر زنده':'ثبت دستی'}</div></div><button data-a=editTime data-id=${x.id} aria-label="ویرایش">✎</button><button data-a=deleteTime data-id=${x.id} aria-label="حذف">×</button></div>`).join('')}`:''}`};render();
}
function manualTimeForm(date,pid,id,courseId){
 const old=id?S.timeEntries.find(x=>x.id==id):null,p=findPart(pid,date);if(!p)return;
 const cid=old?.courseId||courseId||partLessons(date,pid)[0]?.c||'',lesson=partLessons(date,pid).find(x=>String(x.c)===String(cid)),sec=old?old.seconds:0;
 M={kind:'time',date,pid,courseId:cid,t:old?'ویرایش ثبت زمان':'ثبت دستی زمان',b:`<div class="muted sm">${esc(lesson?cname(lesson.c):p.name)} · ${fj(date,1)}</div><div class=row style="margin-top:16px"><div class=grow><label>ساعت</label><input id=timeHours type=text data-num=1 inputmode=numeric value=${~~(sec/3600)}></div><div class=grow><label>دقیقه</label><input id=timeMinutes type=text data-num=1 inputmode=numeric value=${~~(sec%3600/60)}></div></div><div class=row style="margin-top:10px">${[15,30,45,60].map(m=>`<button type=button class=chip data-a=qadd data-m=${m}>+${fa(m)} دقیقه</button>`).join('')}</div><p class="muted sm">این زمان فقط به آمار همین درس اضافه می‌شود.</p>`,s(){const h=+nd($('#timeHours').value)||0,m=+nd($('#timeMinutes').value)||0;if(h<0||m<0||m>59||h>99||h*3600+m*60<=0)return err('مدت زمان را درست وارد کن.');const seconds=h*3600+m*60;if(old){old.seconds=seconds;const l=S.logs.find(x=>x.id==old.logId);if(l){l.min=seconds/60;l.c=old.courseId||cid;l.tp=old.topicId||lesson?.tp||''}}else recordPartTime(date,pid,seconds,'manual',~~(p.s/60),cid,lesson?.tp||'');return true}};render();
}
function timerScheduleState(t,p){
 if(!p)return{progress:0,elapsed:0,remaining:0,overrun:0};
 const now=t.date===today()?nowMin():(t.date<today()?1440:0);
 const duration=Math.max(1,p.e-p.s),elapsed=Math.max(0,Math.min(duration,now-p.s));
 return{progress:Math.min(100,Math.round(elapsed/duration*100)),elapsed,remaining:Math.max(0,p.e-now),overrun:Math.max(0,now-p.e)};
}
function timerScreenV(){
 const t=S.activeTimer||TIMER_DRAFT;
 if(!t)return '<section class="time-screen timer-redesign timer-v2"><div class="timer-v2-empty"><b>جلسه‌ای برای نمایش وجود ندارد</b><button class="timer-v2-button" data-a="timerBack">بازگشت</button></div></section>';
 const p=dayParts(t.date).find(x=>x.id===t.part)||null,a=p&&asg(t.date,p),total=partTimeSeconds(t.date,t.part);
 const running=!!(S.activeTimer&&S.activeTimer.running),planned=p?Math.max(1,(p.e-p.s)*60):0;
 const elapsed=timerSeconds(),progress=planned?Math.min(100,Math.round(elapsed/planned*100)):0;
 const scheduleState=timerScheduleState(t,p),summaryProgress=scheduleState.progress;
 const ringLength=967.61,ringOffset=(ringLength*(1-progress/100)).toFixed(2);
 const dim=Math.max(0,Math.min(85,S.timerDim))/100;
 const bg=TIMER_BG_URL?'background-image:linear-gradient(rgba(7,12,24,'+dim+'),rgba(7,12,24,'+dim+')),url("'+TIMER_BG_URL+'");background-position:center;background-size:cover;background-repeat:no-repeat;':'';
 const timerLesson=a&&[a,...(a.half?.c?[a.half]:[])].find(x=>String(x.c)===String(t.courseId||'')),subject=timerLesson?cname(timerLesson.c):a?cname(a.c):'مطالعهٔ آزاد',part=p?.name||'جلسهٔ بدون برنامه';
 const duration=p?fmin(p.e-p.s):'بدون محدودیت',schedule=p?ftime(p.s)+' تا '+ftime(p.e):'جلسهٔ آزاد';
 return '<section class="time-screen timer-redesign timer-v2'+(TIMER_BG_URL?' has-bg':'')+(TIMER_FOCUS?' focus-mode':'')+'" style="'+bg+'">'+
  '<div class="timer-v2-shell">'+
   '<header class="timer-v2-header">'+
    '<button class="timer-v2-back" data-a="timerBack" aria-label="بازگشت"><span aria-hidden="true">→</span><span>بازگشت به برنامه</span></button>'+
    '<div class="timer-v2-brand"><span class="timer-v2-brand-mark" aria-hidden="true">◷</span><div><b>جلسهٔ مطالعه</b><small>FOCUS SESSION</small></div></div>'+
    '<div class="timer-v2-header-actions"><div class="timer-v2-live"><i class="timer-live-dot '+(running?'is-running':'')+'" id="timerToolbarDot"></i><span id="timerToolbarStatus">'+(running?'در حال اجرا':'متوقف شده')+'</span></div>'+
     '<button class="timer-v2-button timer-v2-focus" data-a="timerFocusToggle">'+(TIMER_FOCUS?'نمایش جزئیات':'حالت تمرکز')+'</button>'+
     '<button class="timer-v2-button timer-v2-fullscreen" data-a="timerFullscreen" aria-label="تمام‌صفحه"><span aria-hidden="true">⛶</span><span>تمام‌صفحه</span></button></div>'+
   '</header>'+
   '<main class="timer-v2-layout">'+
    '<section class="timer-v2-main">'+
     '<div class="timer-v2-context"><span class="timer-v2-eyebrow">اکنون روی این درس تمرکز داری</span><h1 class="timer-subject">'+esc(subject)+'</h1><div class="timer-part timer-v2-part">'+esc(part)+' <span>•</span> '+fj(t.date,1)+'</div></div>'+
     '<div class="timer-v2-dial-area">'+
      '<div class="timer-v2-dial-glow"></div>'+
      '<div class="timer-clock-wrap timer-v2-clock-wrap">'+
       '<svg class="timer-progress-ring timer-v2-ring" viewBox="0 0 360 360" aria-hidden="true" focusable="false"><defs><linearGradient id="timerRingGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="var(--accent)"/><stop offset="100%" stop-color="var(--accent2,var(--accent))"/></linearGradient></defs><circle class="timer-ring-track timer-v2-ring-track" cx="180" cy="180" r="154"></circle><circle class="timer-ring-progress timer-v2-ring-progress" id="timerRingProgress" cx="180" cy="180" r="154" stroke-dasharray="967.61" stroke-dashoffset="'+ringOffset+'"></circle></svg>'+
       '<div class="timer-v2-clock-center"><div class="timer-digits timer-v2-digits" id="timerDigits" role="timer" aria-live="off" aria-label="مدت سپری‌شده">'+clockText(elapsed)+'</div><div class="timer-state timer-v2-state"><span class="timer-state-pip '+(running?'is-running':'')+'" id="timerStatePip"></span><span id="timerStateText">'+(running?'جلسه در حال اجراست':elapsed?'جلسه متوقف شده':'برای شروع آماده‌ای؟')+'</span></div></div>'+
      '</div>'+
      '<div class="timer-v2-clock-note">'+(p?'زمان سپری‌شده از این پارت':'زمان جلسهٔ آزاد')+'</div>'+
     '</div>'+
     '<div class="timer-v2-controls">'+
      '<button class="timer-main timer-v2-start '+(running?'is-paused':'')+'" data-a="timerToggle"><span class="timer-v2-start-icon">'+(running?'Ⅱ':'▶')+'</span><span>'+(running?'توقف موقت':t&&t.elapsedSec?'ادامهٔ مطالعه':'شروع مطالعه')+'</span></button>'+
      '<button class="timer-finish timer-v2-finish" data-a="timerFinish"><span class="timer-v2-finish-icon">✓</span><span>پایان و ثبت جلسه</span></button>'+
     '</div>'+
     '<div class="timer-v2-footnote"><span class="timer-v2-footnote-icon">✦</span><span>آرام و پیوسته پیش برو؛ تمرکزت از سرعت مهم‌تر است.</span></div>'+
    '</section>'+
    '<aside class="timer-v2-aside">'+
     '<div class="timer-v2-aside-heading"><div><span class="timer-v2-eyebrow">SESSION OVERVIEW</span><h2>خلاصهٔ جلسه</h2></div><span class="timer-v2-aside-mark">◷</span></div>'+
     '<section class="timer-v2-progress-card"><div class="timer-v2-card-top"><div><span class="timer-v2-card-label" id="timerProgressLabel">'+(p?'پیشرفت پارت برنامه‌ریزی‌شده':'زمان جلسهٔ آزاد')+'</span><b class="timer-v2-progress-value" id="timerProgressValue">'+(p?fa(summaryProgress)+'٪':'آزاد')+'</b></div><span class="timer-v2-progress-symbol">↗</span></div><div class="timer-progress timer-v2-progress"><div class="bar"><i id="timerProgress" style="width:'+summaryProgress+'%"></i></div><small id="timerProgressText">'+(p?(scheduleState.overrun>0?'از پایان پارت '+fmin(scheduleState.overrun)+' گذشته':'تا پایان پارت '+fmin(scheduleState.remaining)+' باقی مانده'):'جلسهٔ آزاد · بدون محدودیت زمانی')+'</small></div></section>'+
     '<div class="timer-v2-metrics"><div class="timer-v2-metric"><span class="timer-v2-metric-icon">◷</span><small>زمان سپری‌شده از پارت</small><b id="timerElapsedMeta">'+fmin(scheduleState.elapsed)+'</b><em>بر اساس ساعت برنامه</em></div><div class="timer-v2-metric"><span class="timer-v2-metric-icon">✓</span><small>ثبت‌شدهٔ قبلی</small><b>'+fsec(total)+'</b><em>جلسه‌های قبلی این پارت</em></div></div>'+
     '<section class="timer-v2-plan-card"><div class="timer-v2-plan-heading"><span>برنامهٔ این پارت</span><span class="timer-v2-plan-dot"></span></div><div class="timer-v2-plan-row"><small>بازهٔ زمانی</small><b>'+schedule+'</b></div><div class="timer-v2-plan-row"><small>مدت برنامه</small><b>'+duration+'</b></div><div class="timer-v2-plan-row"><small>تاریخ</small><b>'+fj(t.date,1)+'</b></div></section>'+
     '<div class="timer-v2-quote"><span>✦</span><p>هر جلسهٔ متمرکز، یک قدم واقعی به جلوست.</p></div>'+
    '</aside>'+
   '</main>'+
  '</div>'+
 '</section>';
}
function timerUpdate(){
 const sec=timerSeconds(),clock=clockText(sec),digits=$('#timerDigits');if(digits)digits.textContent=clock;
 ['#miniClock','#barClock'].forEach(sel=>{const el=$(sel);if(el)el.textContent=clock});
 const t=S.activeTimer||TIMER_DRAFT,p=timerPart(),planned=p?Math.max(1,(p.e-p.s)*60):0;
 const stopwatchProgress=planned?Math.min(100,Math.round(sec/planned*100)):0;
 const scheduleState=timerScheduleState(t,p),summaryProgress=scheduleState.progress;
 const bar=$('#timerProgress'),label=$('#timerProgressText'),ring=$('#timerRingProgress'),value=$('#timerProgressValue'),heading=$('#timerProgressLabel'),meta=$('#timerElapsedMeta');
 if(bar)bar.style.width=summaryProgress+'%';
 if(ring)ring.style.strokeDashoffset=(967.61*(1-stopwatchProgress/100)).toFixed(2);
 if(value)value.textContent=planned?fa(summaryProgress)+'٪':'آزاد';
 if(heading)heading.textContent=planned?'پیشرفت پارت برنامه‌ریزی‌شده':'زمان جلسهٔ آزاد';
 if(meta)meta.textContent=planned?fmin(scheduleState.elapsed):fsec(sec);
 if(label)label.textContent=planned?(scheduleState.overrun>0?'از پایان پارت '+fmin(scheduleState.overrun)+' گذشته':'تا پایان پارت '+fmin(scheduleState.remaining)+' باقی مانده'):'جلسهٔ آزاد · بدون محدودیت زمانی';
 const running=!!(S.activeTimer&&S.activeTimer.running),status=$('#timerStateText'),toolbar=$('#timerToolbarStatus');
 if(status)status.textContent=running?'با تمرکز ادامه بده':sec?'جلسه متوقف شده':'برای شروع آماده‌ای؟';
 if(toolbar)toolbar.textContent=running?'جلسه در حال اجرا':'جلسه متوقف است';
 ['#timerStatePip','#timerToolbarDot'].forEach(sel=>{const el=$(sel);if(el)el.classList.toggle('is-running',running)});
}
async function openTimer(d,pid,courseId){const t=S.activeTimer;if(t&&(t.date!=d||t.part!=pid||String(t.courseId||'')!==String(courseId||''))){TSCREEN=true;render();if(t.running)wake();return}await loadTimerBg();TIMER_DRAFT=S.activeTimer?null:{date:d,part:pid,courseId:courseId||'',elapsedSec:0,startedAt:null,running:false};M=null;TSCREEN=true;render();if(S.activeTimer?.running)wake()}
function confetti(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('div');c.className='cf';const cols=['#ffd166','#ef476f','#06d6a0','#118ab2','#c77dff','#fff'];c.innerHTML=Array.from({length:46},()=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*.6}s;animation-duration:${1.6+Math.random()*1.4}s;font-size:${12+Math.random()*12}px;color:${cols[~~(Math.random()*cols.length)]}">${['■','●','▲','★'][~~(Math.random()*4)]}</i>`).join('');document.body.appendChild(c);try{navigator.vibrate&&navigator.vibrate([60,40,90])}catch(e){}setTimeout(()=>c.remove(),3400)}
const goalHit=b=>{};
function quote(p,m){const h=new Date().getHours();if(p>=1)return'🎉 هدف امروز کامل شد؛ فوق‌العاده‌ای!';if(p>=.6)return'🔥 نزدیکی؛ یک پارت دیگر و تمام.';if(m>0)return'✨ شروع کرده‌ای؛ ادامه بده، سخت‌ترین بخشش گذشته.';return h<12?'☀️ صبح بخیر! اولین پارت را همین الان شروع کن.':h<18?'📚 هنوز وقت داری؛ یک پارت کوتاه هم می‌ارزد.':'🌙 حتی ۲۰ دقیقه امشب فرق می‌کند.'}
function miniBar(){const t=S.activeTimer;if(!t||TSCREEN)return'';const p=findPart(t.part),a=p&&asg(t.date,p);return`<div class=mini style="--c:${a?ccol(a.c):'var(--accent)'}"><div class=mb data-a=timerOpen><b>${a?cic(a.c)+' ':''}${esc(timerCourse())}</b><span class=mc2 id=miniClock>${clockText(timerSeconds())}</span></div><button class=mt data-a=timerToggle aria-label="شروع یا توقف">${t.running?'❚❚':'▶'}</button><button class=mx data-a=timerCancel aria-label="لغو">✕</button></div>`}

function render(){if(V==='options')document.querySelectorAll('details.settings-subgroup').forEach(d=>{SETTINGS_OPEN_STATE[d.dataset.settingsSubgroup]=d.open});if(V==='home'&&TEHRAN_LAST_VIEW!=='home')selectTehranQuote();TEHRAN_LAST_VIEW=V;const r=document.documentElement,metaTheme=document.querySelector('meta[name="theme-color"]');r.setAttribute('data-ptheme',S.theme);if(metaTheme)metaTheme.content=getComputedStyle(r).getPropertyValue('--bg').trim()||'#0b1020';r.dataset.density=S.prefs?.density||'comfortable';r.dataset.focusUi=S.prefs?.focusUI?'true':'false';r.style.setProperty('--ui-font-scale',(S.prefs?.fontScale||100)/100);
if(TSCREEN&&!(S.activeTimer||TIMER_DRAFT))TSCREEN=false;
if(DESK&&!TSCREEN){$('#app').innerHTML=deskV();fxSync();deskTick();wake();return}
if(TSCREEN){$('#app').innerHTML=timerScreenV();timerUpdate();wake();fxSync();return}
relWake();
$('#app').innerHTML=`${S.prefs?.focusUI?'<button class="focus-ui-exit" data-a="toggleFocusUI" aria-label="خروج از حالت تمرکز">خروج از تمرکز ×</button>':''}<div class="wrap${V=='plan'?' wide':''}"><div class="top row"><div class="brand-lockup"><img class="brand-mark" src="/icon.svg" alt=""><div><b>برنامهٔ مطالعه</b><small>فضای شخصی و هوشمند تحصیلی</small></div></div><span class="muted sm" id=sync>${SYT[SY]}</span></div><main class="${ANIM?'anim':''}">${VIEWS[V]()}</main></div>${miniBar()}<nav>${navH(V)}</nav>${modalH()}`;if(V==='options')document.querySelectorAll('details.settings-subgroup').forEach(d=>{const k=d.dataset.settingsSubgroup;if(Object.prototype.hasOwnProperty.call(SETTINGS_OPEN_STATE,k))d.open=SETTINGS_OPEN_STATE[k]});if(V==='home'){const widgets=S.prefs.homeWidgets||['focus','progress','summary','shortcuts'];document.querySelectorAll('[data-dashboard-widget]').forEach(el=>{el.hidden=!widgets.includes(el.dataset.dashboardWidget)});const hp=document.querySelector('.home-page'),order=S.prefs.homeOrder||['overview','summary','content'],nodes={'overview':hp?.querySelector('.home-today-overview'),'summary':hp?.querySelector('.home-v4-stats'),'content':hp?.querySelector('.home-v4-content-grid')};if(hp)order.forEach(k=>{if(nodes[k])hp.appendChild(nodes[k])})}if(STORAGE_ERR){const se=$('#sync');if(se)se.textContent='ذخیره روی دستگاه ناموفق است'}PERR='';ANIM=false;fxSync();document.body.style.paddingBottom=(S.activeTimer?210:150)+'px';
if(FOCUS_PID){const pid=FOCUS_PID;FOCUS_PID=null;const el=document.querySelector(`.prow[data-pid="${pid}"] .prow-name`);if(el){el.focus();el.select()}}}
function demo(){const mk=(n,col,ts)=>({id:uid(),name:n,color:col,w:3,topics:ts.map((t,i)=>({id:uid(),name:t,w:2,st:i==0?2:i==1?1:0}))}),m=mk('ریاضی',PAL[0],['تابع','مثلثات','حد و پیوستگی']),f=mk('فیزیک',PAL[1],['حرکت‌شناسی','دینامیک','الکتریسیته']),s=mk('شیمی',PAL[2],['ساختار اتم','استوکیومتری','اسید و باز']);S.courses.push(m,f,s);fillParts();const cs=[m,f,s],base=S.dayPlans[SPD]||[];
for(let d=0;d<7;d++){const date=addD(SPD,d),parts=d?base.map(p=>({...p,id:uid()})):base;S.dayPlans[date]=parts;parts.forEach((p,i)=>{if(d==6&&i==2)return;const c=cs[(wd(date)+i)%3];S.ov[date+'|'+p.id]={c:c.id,tp:c.topics[(i+wd(date))%3].id,n:''}})}}
const leaveFS=()=>{if(DESK)return;try{if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{})}catch(e){}};
function freeStudyPrompt(){
 const t=today();
 if(S.activeTimer){TSCREEN=true;return render()}
 if(!S.courses.length){V='courses';render();return toast('برای ثبت مطالعهٔ آزاد، ابتدا یک درس اضافه کن.')}
 M={date:t,t:'شروع مطالعه خارج از برنامه',b:'<p class="muted sm">این جلسه به برنامهٔ پارت‌ها وابسته نیست؛ در پایان، زمان آن به مجموع مطالعه اضافه می‌شود.</p><label>درس (اختیاری)</label><select id="freeCourse"><option value="">بدون درس</option>'+S.courses.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join('')+'</select>',s(){
  const course=$('#freeCourse')?.value||'';
  TIMER_DRAFT={date:t,part:uid(),courseId:course,elapsedSec:0,startedAt:null,running:false};
  TSCREEN=true;return true
 }};render()
}
