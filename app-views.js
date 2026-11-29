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
function goalStreakCard(){
 const input={today:today(),plansByDate:S.analytics?.plans||{},timeEntries:S.timeEntries||[],activeTimer:S.activeTimer};
 const result=GoalStreak.summary(input,14),days=result.days,current=result.currentDay;
 const pct=current.percent==null?0:Math.max(0,Math.min(100,current.percent));
 const todayProgress=current.targetMinutes?'<div class="goal-today"><div class="goal-today-meta"><span>تکمیل هدف امروز</span><b>'+fa(Math.floor(current.percent))+'٪</b></div><div class="goal-progress"><i style="width:'+pct+'%"></i></div><div class="goal-today-time">'+fmin(current.actualMinutes)+' از '+fmin(current.targetMinutes)+'</div></div>':'<div class="goal-today-empty">امروز هدف برنامه‌ریزی‌شده‌ای نداری.</div>';
 const cells=days.map(d=>{
  const level=d.percent==null?0:Math.max(0,Math.min(100,d.percent));
  const cls=d.status==='success'?'goal-success':d.status==='missed'?'goal-missed':d.status==='pending'?'goal-pending':'goal-neutral';
  const label=d.status==='success'?'هدف تکمیل شده':d.status==='missed'?'هدف تکمیل نشده':d.status==='pending'?'در حال انجام':d.status==='neutral'?'بدون برنامه':'داده نامشخص';
  return '<span class="goal-day '+cls+'" title="'+d.date+' · '+label+(d.percent==null?'':' · '+fa(Math.floor(d.percent))+'٪')+'" style="--goal-fill:'+level/100+'"><i></i></span>';
 }).join('');
 return '<section class="goal-streak-card" aria-label="استمرار تکمیل هدف روزانه"><div class="goal-streak-head"><div><span class="goal-eyebrow">استمرار هدف روزانه</span><div class="goal-streak-number">'+fa(result.current)+' <small>روز متوالی</small></div></div><div class="goal-record"><span>رکورد</span><b>'+fa(result.longest)+' روز</b></div></div><div class="goal-days" aria-label="وضعیت تکمیل هدف در ۱۴ روز اخیر">'+cells+'</div>'+todayProgress+'<div class="goal-streak-foot">هر روز با تکمیل حداقل ۹۰٪ هدف برنامه، یک روز به زنجیره اضافه می‌شود.</div></section>';
}
function homeV(){const t=today(),dw=wd(t),m=minOn(t),score=analyticsDay(t),sp=score.status==='scored'?score.score:null,[jy,jm,jd]=J(t),w=weakest();
let h=`<div class=hero><div class=grow><div class=hs>${DAYS[dw]}</div><div class=hd>${fa(jd)} ${MONTHS[jm-1]}</div><div class=hs>${fa(jy)}</div></div><div class=hrg>${ring(sp==null?0:sp/100,sp==null?'—':fa(Math.round(sp))+'٪')}<div class=hs>بازدهی روزانه</div><div class=hs>${fh(m)} مطالعهٔ ثبت‌شده</div></div></div>${tehranPoster()}`;
const yd=addD(t,-1),ovr=dayParts(yd).filter(p=>asg(yd,p)&&!doneLog(yd,p.id)),fr=dayParts(t).filter(p=>!asg(t,p)).length;
if(ovr.length&&fr)h+=`<div class="card row"><div class=grow><b>${fa(ovr.length)} پارت دیروز انجام نشده</b><div class="muted sm">به پارت‌های خالی امروز منتقل شوند؟</div></div><button class="btn p" data-a=moveOver>انتقال به امروز</button></div>`;
h+=startCard();h+=dayRing(t);h+=goalStreakCard();h+='<div class="home-actions"><button class="btn p" data-a=quickStart>▶ شروع مطالعه</button><button class=btn data-a=emergencyOpen>شرایط اضطراری</button><button class=btn data-a=freeStudyOpen>مطالعهٔ آزاد</button><button class=btn data-a=go data-v=plan>برنامه‌ریزی</button><button class=btn data-a=deskOpen>حالت رومیزی</button></div>';
if(!S.courses.length)h+=`<div class=card><h2>درس‌هایت را اضافه کن</h2><p class=muted>در بخش «درس‌ها» درس و مبحث‌هایت را بساز، بعد در «برنامه» داخل پارت‌ها بچین.</p><div class=row><button class="btn p" data-a=preset data-k="پایه یازدهم تجربی">افزودن درس‌های یازدهم تجربی</button><button class=btn data-a=go data-v=courses>افزودن دستی</button><button class=btn data-a=demo>بارگذاری داده‌ی نمونه</button></div></div>`;
h+=`<div class=card><div class=row><h2 class=grow>برنامه‌ی امروز</h2><button class=btn data-a=go data-v=plan>برنامه‌ی هفته</button></div><div style="margin-top:14px">${dayList(t)}</div></div>`;
h+=`<div class="card row"><button class="btn grow" data-a=deskOpen>🖥️ حالت میز</button></div>`;
h+=`<div class=grid2><div class=card><div class="muted sm">استمرار مطالعه</div><div class=big>${fa(streak())}</div></div><div class=card><div class="muted sm">بازدهی امروز</div><div class=big>${sp==null?'—':fa(Math.round(sp))+'٪'}</div></div></div>`;
if(w)h+=`<div class=card><div class="muted sm">پیشنهاد امروز</div><p>در ۷ روز اخیر کمتر از همه به <b>${esc(w.c.name)}</b> رسیده‌ای (${fmin(w.m)}). امروز برایش وقت بگذار.</p></div>`;
return h}
function yearV(){const t=today(),cy=J(t)[0];if(PYr==null)PYr=cy;const y=PYr,mt=[];let rows='',tot=0,act=0,run=0,ls=0;
for(let m=1;m<=12;m++){const n=jml(y,m);let c='',sm=0;for(let d=1;d<=31;d++){if(d>n){c+='<i class="hx no"></i>';continue}const dt=isoJ(y,m,d),v=minOn(dt);sm+=v;if(v)act++;if(v>0){run++;ls=Math.max(ls,run)}else run=0;const lv=v==0?0:Math.min(4,Math.ceil(v/240));c+=`<i class="hx l${lv}${dt==t?' td':''}" title="${fj(dt)}"></i>`}mt.push(sm);tot+=sm;rows+=`<div class=hr><span class=hl2>${MONTHS[m-1]}</span>${c}</div>`}
const maxDay=Math.max(1,...Array.from({length:12},(_,mi)=>Array.from({length:jml(y,mi+1)},(_,di)=>minOn(isoJ(y,mi+1,di+1))).reduce((a,b)=>Math.max(a,b),0)));
const mx=Math.max(60,...mt),bi=mt.indexOf(Math.max(...mt)),bars=mt.map((v,i)=>{const h=v/mx*90,x=326-i*28;return`<rect class=ba x=${x} y=${110-h} width=22 height=${h} rx=3 /><text class=tx x=${x+11} y=${106-h} text-anchor=middle>${v?fh(v):''}</text><text class=tx x=${x+11} y=124 text-anchor=middle>${fa(i+1)}</text>`}).join('');
let proj='';
return`<div class=row style="margin:12px 0"><button class=btn data-a=ynav data-k=-1>سال قبل</button><b class=grow style="text-align:center">سال ${fa(y)}</b><button class=btn data-a=ynav data-k=1>سال بعد</button></div><div class=card><button class="btn p" style="width:100%" data-a=imgYear data-y=${y}>🖼️ ساخت پوستر این سال</button></div><div class=card><b>مجموع مطالعهٔ سال: ${fh(tot)} ساعت</b>${proj}<div class=grid2 style="margin:10px 0 0"><div><div class="muted sm">روزهای فعال</div><b>${fa(act)}</b></div><div><div class="muted sm">بلندترین روزهای پیاپی</div><b>${fa(ls)}</b></div><div><div class="muted sm">بهترین ماه</div><b>${tot?MONTHS[bi]:'—'}</b></div></div></div><div class=card><h2>نقشه‌ی روزهای مطالعه</h2>${rows}<p class="muted sm">هر خانه یک روز است و هرچه پررنگ‌تر باشد زمان مطالعه بیشتر بوده است. خانه‌ی کادردار امروز است.</p></div><div class=card><h2>ساعت مطالعه‌ی هر ماه</h2><svg viewBox="0 0 350 130" class=ch role=img aria-label="ساعت مطالعه‌ی هر ماه">${bars}</svg></div>`}
function statsVBase(){
const t=today(),[jy,jm]=J(t),ds=[];
for(let i=6;i>=0;i--){const d=addD(t,-i);ds.push({w:wd(d),a:minOn(d),p:planOn(d),date:d})}
const inN=(l,n)=>diff(t,l.date)>=0&&diff(t,l.date)<n;
const sum=n=>S.logs.filter(l=>inN(l,n)).reduce((a,l)=>a+l.min,0);
const totalAll=S.logs.reduce((a,l)=>a+(+l.min||0),0),activeDates=[...new Set(S.logs.filter(l=>l.min>0).map(l=>l.date))],activeDays=activeDates.length;
const avgDay=activeDays?totalAll/activeDays:0;
const dailyTotals={};S.logs.forEach(l=>dailyTotals[l.date]=(dailyTotals[l.date]||0)+l.min);
const best=Object.entries(dailyTotals).sort((a,b)=>b[1]-a[1])[0];
const timerMin=S.timeEntries.filter(x=>x.method==='timer').reduce((a,x)=>a+(+x.seconds||0)/60,0);
const manualMin=S.timeEntries.filter(x=>x.method!=='timer').reduce((a,x)=>a+(+x.seconds||0)/60,0);
const sessions=S.timeEntries.length,avgSession=sessions?(timerMin+manualMin)/sessions:0;
const per={},weekday=Array(7).fill(0),hours={},months=[];
S.logs.forEach(l=>{if(diff(t,l.date)>=0&&diff(t,l.date)<30){per[l.c]=(per[l.c]||0)+l.min;weekday[wd(l.date)]+=l.min;if(l.h!=null)hours[l.h]=(hours[l.h]||0)+l.min;}});
const total30=Object.values(per).reduce((a,b)=>a+b,0),keys=Object.keys(per).sort((a,b)=>per[b]-per[a]);
for(let i=5;i>=0;i--){let y=jy,m=jm-i;while(m<1){m+=12;y--}months.push({y,m,v:monthMin(y,m)})}
const mx=Math.max(1,...months.map(x=>x.v));
const recent14=Array.from({length:14},(_,i)=>{const d=addD(t,-13+i);return{d,v:minOn(d)}});
const wkPlan=ds.reduce((a,x)=>a+x.p,0),wkDone=ds.reduce((a,x)=>a+x.a,0),ad=wkPlan?Math.round(wkDone/wkPlan*100):null;
const bh=Object.keys(hours).sort((a,b)=>hours[b]-hours[a])[0];
return`<h1>آمار و تحلیل عملکرد</h1>
<div class=card><h2>پوسترهای آماری</h2><p class="muted sm">گزارش تصویری از زمان مطالعه و عملکرد؛ مستقل از پوستر برنامه‌ریزی.</p><div class=row style="flex-wrap:wrap"><button class="btn grow" data-a=imgToday>گزارش روزانه</button><button class="btn grow" data-a=imgWeek>گزارش هفتگی</button><button class="btn grow" data-a=imgMonth data-y=${jy} data-m=${jm}>گزارش ماهانه</button><button class="btn grow" data-a=imgYear data-y=${jy}>گزارش سالانه</button></div></div>
<div class="stats-hero"><div class="muted sm">مجموع کل زمان ثبت‌شده</div><div class="stats-total">${fmin(totalAll)}</div><div class="stats-hero-foot"><span>میانگین روزهای مطالعه: <b>${fh(avgDay)} ساعت</b></span><span>روزهای فعال: <b>${fa(activeDays)}</b></span></div></div>
<div class=grid2><div class="card stat-tile"><div class="muted sm">امروز</div><b>${fmin(sum(1))}</b><small>مطالعهٔ امروز</small></div><div class="card stat-tile"><div class="muted sm">۷ روز اخیر</div><b>${fmin(sum(7))}</b><small>میانگین ${fh(sum(7)/7)} ساعت در روز</small></div><div class="card stat-tile"><div class="muted sm">۳۰ روز اخیر</div><b>${fmin(sum(30))}</b><small>${fa(sessions)} جلسه ثبت زمان</small></div><div class="card stat-tile"><div class="muted sm">تداوم مطالعه</div><b>${fa(streak())} روز</b><small>بیشترین رکورد: ${fa(lstreak())} روز</small></div></div>
<div class=card><h2>روند ۷ روز اخیر</h2>${barChart(ds)}<div class=legend><span><i class=leg-plan></i> برنامه</span><span><i class=leg-done></i> مطالعه ثبت‌شده</span></div>${ad==null?'<p class="muted sm">برای محاسبه پایبندی، ابتدا پارت‌ها را برنامه‌ریزی کن.</p>':`<div class=row style="margin-top:10px"><b class=big>${fa(ad)}٪</b><span class="muted sm">پایبندی به برنامه · ${fmin(wkDone)} از ${fmin(wkPlan)}</span></div>`}</div>
<div class=card><h2>نقشه فعالیت ۱۴ روز اخیر</h2><div class=activity-grid>${recent14.map(x=>`<div class=activity-cell title="${fj(x.d,1)} · ${fmin(x.v)}" style="--level:${x.v?Math.min(4,Math.ceil(x.v/60)):0}"><b>${fa(parse(x.d).getDate())}</b><small>${DS[wd(x.d)]}</small></div>`).join('')}</div><p class="muted sm">خانه‌های پررنگ‌تر نشان‌دهنده زمان مطالعه بیشتر هستند.</p></div>
<div class=card><h2>ترکیب روش‌های ثبت زمان</h2><div class=row><div class=grow><b>تایمر زنده</b><div class="muted sm">${fa(S.timeEntries.filter(x=>x.method==='timer').length)} جلسه</div></div><b>${fmin(timerMin)}</b></div><div class=bar><i style="width:${timerMin+manualMin?timerMin/(timerMin+manualMin)*100:0}%"></i></div><div class=row><div class=grow><b>ثبت دستی</b><div class="muted sm">${fa(S.timeEntries.filter(x=>x.method!=='timer').length)} ثبت</div></div><b>${fmin(manualMin)}</b></div><div class=bar><i style="width:${timerMin+manualMin?manualMin/(timerMin+manualMin)*100:0}%;background:var(--good)"></i></div><div class="muted sm">میانگین مدت هر ثبت: ${fmin(avgSession)}</div></div>
<div class=card><h2>روند شش ماه اخیر</h2><div class=month-bars>${months.map(x=>`<div class=month-col><div class=month-value>${x.v?fh(x.v):'۰'}</div><div class=month-track><i style="height:${x.v/mx*100}%"></i></div><small>${MONTHS[x.m-1]}</small></div>`).join('')}</div></div>
<div class=card><h2>سهم درس‌ها در ۳۰ روز اخیر</h2>${keys.map(k=>`<div class=row><span class=grow>${esc(cname(k))}</span><span class="muted sm">${fmin(per[k])} · ${fa(total30?Math.round(per[k]/total30*100):0)}٪</span></div><div class=bar><i style="width:${total30?per[k]/total30*100:0}%;background:${ccol(k)}"></i></div>`).join('')||'<p class=muted>هنوز مطالعه‌ای ثبت نشده.</p>'}</div>
<div class=card><h2>الگوی روزهای هفته</h2>${DAYS.map((n,i)=>`<div class=row><span style="width:64px">${n}</span><div class="bar grow"><i style="width:${weekday[i]/Math.max(1,...weekday)*100}%"></i></div><span class="muted sm" style="width:58px;text-align:end">${weekday[i]?fh(weekday[i]):'—'}</span></div>`).join('')}</div>
<div class=grid2><div class=card><div class="muted sm">بهترین روز ثبت‌شده</div><b>${best?fj(best[0],1):'—'}</b><div class="muted sm">${best?fmin(best[1]):'هنوز داده‌ای نیست'}</div></div><div class=card><div class="muted sm">پربازده‌ترین ساعت شروع</div><b>${bh!=null?fa(bh)+':۰۰':'—'}</b><div class="muted sm">بر اساس ساعت شروع پارت یا تایمر</div></div></div>`}
function analyticsV(){
 const from=ST_FROM||addD(today(),-6),to=ST_TO||today(),valid=StudyAnalytics.isISODate(from)&&StudyAnalytics.isISODate(to)&&from<=to;
 if(!valid)return '<div class=card><h2>بازه نامعتبر</h2><p>تاریخ شروع و پایان را بررسی کن.</p></div>';
 const count=diff(to,from)+1;if(count>3660)return '<div class=card><h2>بازه بیش از حد بزرگ است</h2><p>حداکثر بازهٔ قابل تحلیل ده سال است.</p></div>';
 const days=Array.from({length:count},(_,i)=>{const date=addD(from,i),r=analyticsDay(date),sessions=S.timeEntries.filter(x=>x.date===date).reduce((n,x)=>n+(+x.seconds||0)/60,0),manual=S.logs.filter(x=>x.date===date&&x.src==='manual').reduce((n,x)=>n+(+x.min||0),0),snap=Array.isArray(S.analytics?.plans?.[date])?S.analytics.plans[date]:null,planned=snap?snap.filter(p=>p.included!==false&&!p.deleted).reduce((n,p)=>n+(+p.plannedMinutes||0),0):null;
 return{date,...r,actual:sessions+manual,planned};});
 const scored=days.filter(x=>x.status==='scored'),avg=scored.length?scored.reduce((a,x)=>a+x.score,0)/scored.length:null;
 const actualTotal=days.reduce((n,x)=>n+x.actual,0),active=days.filter(x=>x.actual>0),avgAll=actualTotal/count,avgActive=active.length?actualTotal/active.length:0;
 const bestDay=active.reduce((a,b)=>!a||b.actual>a.actual?b:a,null),worstDay=active.reduce((a,b)=>!a||b.actual<a.actual?b:a,null);
 const planDays=days.filter(x=>x.planned!=null),planTotal=planDays.reduce((n,x)=>n+x.planned,0),planAdherence=planTotal?Math.min(100,actualTotal/planTotal*100):null;
 const trackedDates=new Set([...S.logs.filter(x=>x.min>0).map(x=>x.date),...S.timeEntries.filter(x=>x.seconds>0).map(x=>x.date)]);
 const missing=days.filter(x=>x.date<=today()&&trackedDates.has(x.date)&&!Array.isArray(S.analytics?.plans?.[x.date])).length;
 const unverified=days.filter(x=>x.status==='unverified').length;
 const components=k=>{const a=scored.filter(x=>x.components&&x.components[k]!=null);return a.length?a.reduce((n,x)=>n+x.components[k],0)/a.length:null};
 const pct=x=>x==null?'—':fa(Math.round(x))+'٪';
 const fmtMin=x=>fmin(Math.round(x));
 const courseTotals={};S.logs.filter(x=>x.date>=from&&x.date<=to&&x.c&&x.min>0).forEach(x=>courseTotals[x.c]=(courseTotals[x.c]||0)+x.min);
 const courseKeys=Object.keys(courseTotals).sort((a,b)=>courseTotals[b]-courseTotals[a]);
 const maxCourse=Math.max(1,...courseKeys.map(k=>courseTotals[k]));
 const methodTimer=days.reduce((n,d)=>n+S.timeEntries.filter(x=>x.date===d.date&&x.method==='timer').reduce((a,x)=>a+(+x.seconds||0)/60,0),0);
 const methodManual=days.reduce((n,d)=>n+S.timeEntries.filter(x=>x.date===d.date&&x.method!=='timer').reduce((a,x)=>a+(+x.seconds||0)/60,0),0)+days.reduce((n,d)=>n+S.logs.filter(x=>x.date===d.date&&x.src==='manual').reduce((a,x)=>a+(+x.min||0),0),0);
 const bucketSize=Math.max(1,Math.ceil(days.length/42)),buckets=[];
 for(let i=0;i<days.length;i+=bucketSize){const group=days.slice(i,i+bucketSize),known=group.filter(x=>x.planned!=null),validScores=group.filter(x=>x.status==='scored');buckets.push({from:group[0].date,to:group[group.length-1].date,actual:group.reduce((n,x)=>n+x.actual,0),planned:known.length?known.reduce((n,x)=>n+x.planned,0):null,score:validScores.length?validScores.reduce((n,x)=>n+x.score,0)/validScores.length:null,days:group.length});}
 const maxTime=Math.max(60,...buckets.map(x=>Math.max(x.actual,x.planned||0))),bw=680/buckets.length;
 const timeBars=buckets.map((x,i)=>{const x0=12+i*bw,g=Math.max(1,Math.min(5,bw*.12)),w=Math.max(1,(bw-g*2)/2),ha=x.actual/maxTime*118,hp=x.planned==null?0:x.planned/maxTime*118;return '<rect x="'+x0+'" y="'+(146-ha)+'" width="'+w+'" height="'+ha+'" rx="2" fill="var(--accent)"><title>'+fj(x.from,1)+' تا '+fj(x.to,1)+' · مطالعه '+fmtMin(x.actual)+'</title></rect>'+(x.planned==null?'':'<rect x="'+(x0+w+g)+'" y="'+(146-hp)+'" width="'+w+'" height="'+hp+'" rx="2" fill="var(--good)"><title>برنامه '+fmtMin(x.planned)+'</title></rect>')}).join('');
 const scorePoints=buckets.map((x,i)=>x.score==null?null:{x:12+i*bw+bw/2,y:146-x.score*1.18,v:x.score,from:x.from,to:x.to}).filter(Boolean);
 const scorePath=scorePoints.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join(' ');
 const scoreLine=scorePoints.map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="3.5" fill="var(--warn)"><title>'+fj(p.from,1)+' تا '+fj(p.to,1)+' · میانگین شاخص '+fa(Math.round(p.v))+'٪</title></circle>').join('');
 const labels=buckets.length<=14?buckets.map((x,i)=>'<text x="'+(12+i*bw+bw/2)+'" y="166" text-anchor="middle" fill="currentColor" font-size="10">'+fa(parse(x.from).getDate())+'</text>').join(''):'<text x="12" y="166" fill="currentColor" font-size="10">'+fj(from,1)+'</text><text x="680" y="166" text-anchor="end" fill="currentColor" font-size="10">'+fj(to,1)+'</text>';
 const heat=days.slice(-84).map(x=>'<div class="an-heat '+(x.actual>0?'':'empty')+'" style="--v:'+Math.min(1,x.actual/240)+'" title="'+fj(x.date,1)+' · مطالعه '+fmtMin(x.actual)+'"><b>'+fa(parse(x.date).getDate())+'</b></div>').join('');
 const dailyRows=days.slice(-90).reverse().map(x=>'<div class="an-day-row"><b>'+fj(x.date,1)+'</b><strong>'+fmtMin(x.actual)+'</strong><span>شاخص '+(x.status==='scored'?pct(x.score):'—')+'</span><span>برنامه '+(x.planned==null?'—':fmtMin(x.planned))+'</span><span>'+(x.status==='unverified'?'تأییدنشده':x.status==='no-data'?'بدون سابقه':x.status==='pending'?'آینده':'')+'</span></div>').join('');
 const notice=(missing?'<div class="an-glass an-notice"><b>سوابق برنامهٔ '+fa(missing)+' روز در دسترس نیست</b><p class=an-muted>زمان مطالعه حفظ شده، اما چون تصویر برنامهٔ همان روز ثبت نشده، شاخص آن روز حدس زده نمی‌شود.</p></div>':'')+(unverified?'<div class="an-glass an-notice"><b>'+fa(unverified)+' روز دارای سابقهٔ غیرقابل‌تأیید</b><p class=an-muted>این روزها در میانگین شاخص وارد نشده‌اند؛ زمان مطالعه‌شان همچنان در نمودار زمان دیده می‌شود.</p></div>':'');
 const diag=AN_DIAG?'<div class="an-glass an-diagnostic"><div class=row><b class=grow>گزارش آخرین تست سلامت</b><span class=tag>'+fa(AN_DIAG.passed)+' از '+fa(AN_DIAG.total)+'</span></div>'+AN_DIAG.tests.map(t=>'<div class=an-test><span>'+(t.ok?'✓':'!')+'</span><div><b>'+esc(t.name)+'</b><small>'+esc(t.detail||(t.ok?'موفق':'ناموفق'))+'</small></div></div>').join('')+'</div>':'';
 const j=J(today());
 return '<div class="an-wrap"><div class="an-head"><div><div class=an-kicker>STUDY ANALYTICS</div><h1>تحلیل عملکرد مطالعه</h1><p>همهٔ گزارش‌ها بر اساس بازهٔ انتخاب‌شده محاسبه می‌شوند.</p></div><button class="an-glass an-test-btn" data-a=analyticsTest>تست سلامت</button></div>'+
 '<div class="an-glass an-range"><div class=row><b class=grow>بازهٔ گزارش</b><span class=an-range-label>'+fj(from,1)+' تا '+fj(to,1)+'</span></div><div class=an-presets><button class=chip data-a=analyticsPreset data-k=week>این هفته</button><button class=chip data-a=analyticsPreset data-k=month>این ماه</button><button class=chip data-a=analyticsPreset data-k=year>امسال</button><button class=chip data-a=analyticsPreset data-k=7>۷ روز</button><button class=chip data-a=analyticsPreset data-k=30>۳۰ روز</button><button class=chip data-a=analyticsPreset data-k=90>۹۰ روز</button><button class=chip data-a=analyticsPreset data-k=365>یک سال</button><button class=chip data-a=analyticsPreset data-k=all>همهٔ سوابق</button></div><div class=an-dates><label>از تاریخ<input type=date data-analytics-date=start value="'+from+'"></label><label>تا تاریخ<input type=date data-analytics-date=end value="'+to+'"></label></div><div class=an-range-hint>انتخاب بازه، شاخص‌ها، نمودارها، تقویم و جدول روزانه را هم‌زمان به‌روزرسانی می‌کند.</div></div>'+
 '<div class="an-glass an-hero"><div class=an-hero-label>میانگین شاخص بازدهی در بازه</div><div class=an-score>'+(avg==null?'—':fa(Math.round(avg)))+'<small>'+(avg==null?'':'٪')+'</small></div><div class=an-hero-foot><span>'+fa(scored.length)+' روز با شاخص معتبر از '+fa(days.filter(x=>x.date<=today()).length)+' روز گذشته</span><span>'+fh(actualTotal)+' ساعت مطالعه</span></div><div class=an-formula>۴۰٪ زمان · ۴۰٪ اجرای پارت · ۲۰٪ نظم زمانی</div></div>'+
 notice+
 '<div class=an-kpis><div class=an-glass><small>میانگین مطالعه در هر روز تقویمی</small><b>'+fh(avgAll)+' ساعت</b><span>'+fmtMin(avgAll)+' در روز</span></div><div class=an-glass><small>میانگین روزهای فعال</small><b>'+fh(avgActive)+' ساعت</b><span>'+fa(active.length)+' روز مطالعه</span></div><div class=an-glass><small>نسبت زمان مطالعه به برنامه</small><b>'+pct(planAdherence)+'</b><span>'+(planTotal?fmtMin(actualTotal)+' از '+fmtMin(planTotal):'برنامهٔ تاریخی کافی نیست')+'</span></div><div class=an-glass><small>تداوم در بازه</small><b>'+fa(active.length)+' / '+fa(count)+'</b><span>'+pct(active.length/count*100)+' روز فعال</span></div></div>'+
 '<div class=an-glass><div class=row><b class=grow>زمان مطالعه و زمان برنامه‌ریزی‌شده</b><span class=an-muted>'+(bucketSize===1?'روزانه':'گروه‌بندی '+fa(bucketSize)+' روزه')+'</span></div><svg class=an-chart viewBox="0 0 700 180" role=img aria-label="مقایسه زمان مطالعه و برنامه در بازه انتخابی"><path d="M12 146H688" stroke="currentColor" opacity=".2"/><path d="M12 28H688M12 87H688" stroke="currentColor" opacity=".08"/>'+timeBars+labels+'</svg><div class=an-chart-legend><span><i style="background:var(--accent)"></i> مطالعهٔ ثبت‌شده</span><span><i style="background:var(--good)"></i> برنامهٔ ثبت‌شده</span></div></div>'+
 '<div class=an-glass><div class=row><b class=grow>روند شاخص بازدهی</b><span class=an-muted>میانگین روزهای دارای شاخص معتبر</span></div><svg class=an-chart viewBox="0 0 700 180" role=img aria-label="روند شاخص بازدهی در بازه"><path d="M12 146H688M12 28H688M12 87H688" stroke="currentColor" opacity=".12"/><text x="4" y="25" fill="currentColor" font-size="10">۱۰۰٪</text><text x="4" y="145" fill="currentColor" font-size="10">۰٪</text><path d="'+scorePath+'" fill="none" stroke="var(--warn)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+scoreLine+labels+'</svg><p class=an-muted>روزهایی که دادهٔ معتبر ندارند، به‌صورت نقطهٔ ساختگی نمایش داده نمی‌شوند.</p></div>'+
 '<div class=an-glass><b>جزئیات مؤلفه‌های شاخص</b><div class=an-components>'+[['time','تحقق زمان'],['adherence','اجرای پارت‌ها'],['discipline','نظم شروع']].map(([k,n])=>'<div><span>'+n+'</span><b>'+pct(components(k))+'</b><i><em style="width:'+(components(k)||0)+'%"></em></i></div>').join('')+'</div><p class=an-muted>میانگین هر مؤلفه فقط از روزهایی محاسبه می‌شود که همان مؤلفه قابل‌اندازه‌گیری بوده است.</p></div>'+
 '<div class=an-glass><div class=row><b class=grow>تقویم فعالیت در بازه</b><span class=an-muted>پررنگ‌تر یعنی زمان بیشتر</span></div><div class=an-heatmap>'+heat+'</div></div>'+
 '<div class=an-glass><b>توزیع زمان بین درس‌ها</b>'+(courseKeys.length?courseKeys.map(k=>'<div class=row><span class=grow>'+esc(cname(k))+'</span><b>'+fmtMin(courseTotals[k])+'</b><span class=an-muted>'+fa(Math.round(courseTotals[k]/Math.max(1,courseKeys.reduce((n,z)=>n+courseTotals[z],0))*100))+'٪</span></div><div class=bar><i style="width:'+(courseTotals[k]/maxCourse*100)+'%;background:'+ccol(k)+'"></i></div>').join(''):'<p class=an-muted>در این بازه زمان درسی ثبت نشده است.</p>')+'</div>'+
 '<div class=an-glass><b>روش ثبت زمان</b><div class=row><span class=grow>تایمر</span><b>'+fmtMin(methodTimer)+'</b></div><div class=bar><i style="width:'+(methodTimer+methodManual?methodTimer/(methodTimer+methodManual)*100:0)+'%"></i></div><div class=row><span class=grow>ثبت دستی</span><b>'+fmtMin(methodManual)+'</b></div><div class=bar><i style="width:'+(methodTimer+methodManual?methodManual/(methodTimer+methodManual)*100:0)+'%;background:var(--good)"></i></div></div>'+
 '<div class=an-glass><div class=row><b class=grow>گزارش روزبه‌روز</b><span class=an-muted>حداکثر ۹۰ روز آخر بازه</span></div><div class=an-day-list>'+dailyRows+'</div></div>'+
 '<div class=an-glass><b>پوسترهای آماری</b><p class=an-muted>گزارش تصویری جدا از پوستر برنامه‌ریزی</p><div class=row style="flex-wrap:wrap"><button class="btn grow" data-a=imgToday>روزانه</button><button class="btn grow" data-a=imgWeek>هفتگی</button><button class="btn grow" data-a=imgMonth data-y='+j[0]+' data-m='+j[1]+'>ماهانه · '+MONTHS[j[1]-1]+'</button><button class="btn grow" data-a=imgYear data-y='+j[0]+'>سالانه</button></div></div>'+
 '<div class=an-glass><div class=row><b class=grow>مرکز سلامت موتور</b><span class=tag>فرمول نسخهٔ ۱</span></div><p class=an-muted>تست‌ها با دادهٔ آزمایشی مستقل اجرا می‌شوند و اطلاعات واقعی را تغییر نمی‌دهند.</p><button class="btn p" data-a=analyticsTest>اجرای تست سلامت</button>'+diag+'</div>'+
 '<div class=an-glass><b>اعتبار داده‌ها</b><p class=an-muted>زمان مطالعه از ثبت‌های تایمر و دستی محاسبه می‌شود. شاخص فقط برای روزهایی نمایش داده می‌شود که تصویر معتبر برنامهٔ همان روز موجود باشد؛ سابقهٔ گمشده حدس زده نمی‌شود.</p><div class=an-meta>موتور '+StudyAnalytics.VERSION+' · '+fa(days.filter(x=>x.status==='no-data').length)+' روز بدون شاخص معتبر در این بازه</div></div></div>';
}
function partRow(p,i){return`<div class=prow data-pid=${p.id}><div class=prow-top><span class=prow-ix>${fa(i+1)}</span><input class=prow-name data-pf=name data-pid=${p.id} value="${esc(p.name)}" aria-label="نام پارت"><button class="btn" style="padding:5px 9px;min-height:36px" data-a=dupPart data-pid=${p.id} aria-label="کپی پارت">کپی</button><button class=prow-del data-a=delpart data-pid=${p.id} aria-label="حذف پارت">${ico('trash',16)}</button></div><div class=prow-time><label class=ptf><span>شروع</span><input type=time data-pf=s data-pid=${p.id} value="${tm(p.s)}"></label><span class=prow-sep>تا</span><label class=ptf><span>پایان</span><input type=time data-pf=e data-pid=${p.id} value="${tm(p.e)}"></label></div><div class=prow-dur>${ico('clock',12)}${fmin(p.e-p.s)}</div></div>`}
function partsCard(){const d=SPD,ps=[...S.parts[d]].sort((a,b)=>a.s-b.s),tot=ps.reduce((s,p)=>s+(p.e-p.s),0);
return`<div class=card><h2>پارت‌بندی</h2><p class="muted sm">زمان‌هایی که می‌خواهی در آن درس بخوانی را برای هر روز هفته مشخص کن. برنامه‌ات فقط داخل همین پارت‌ها چیده می‌شود.</p><div class=days>${DAYS.map((n,i)=>`<button class="chip${i==d?' on':''}" data-a=spd data-i=${i} aria-label="${n}">${DS[i]}<small>${fa(S.parts[i].length)}</small></button>`).join('')}</div><div class=row style="justify-content:space-between;margin:6px 0 12px"><h2 style="margin:0">${DAYS[d]}</h2>${tot?`<span class=psum>${ico('clock',12)}${fmin(tot)}</span>`:''}</div>${ps.length?ps.map((p,i)=>partRow(p,i)).join(''):'<div class=empty><b>برای این روز پارتی تعریف نشده</b><p class="muted sm">با دکمه‌ی پایین اولین پارت این روز را اضافه کن.</p></div>'}<div id=perr class=err>${PERR}</div><div class=row><button class="btn p" data-a=addpart data-min=120>${ico('plus',16)}پارت ۲ ساعته</button><button class=btn data-a=addpart data-min=90>۹۰ دقیقه</button><button class=btn data-a=addpart data-min=60>۶۰ دقیقه</button><button class=btn data-a=copyparts>کپی روز به روزهای دیگر</button></div></div>`}
function optVBase(){const th=[['spider','🕷️','اسپایدر','سرمه‌ای، قرمز و آبی'],['batman','🦇','بتمن','گرافیتی و طلایی'],['aurora','🌌','شفق قطبی','سبزآبی و یاسی'],['galaxy','✨','کهکشان','بنفش و صورتی عمیق'],['ocean','🌊','اعماق اقیانوس','آبی و فیروزه‌ای'],['emerald','🌿','زمردی','سبز جنگلی و نعنایی']];return`<h1>تنظیمات</h1>
${partsCard()}
<div class=card><div class=row><h2 class=grow>گالری تم‌های دارک</h2><span class=tag>۱۵ استایل</span></div><p class="muted sm">همهٔ تم‌ها با پس‌زمینهٔ تیره طراحی شده‌اند؛ فقط رنگ تأکیدی، گرادیانت و حال‌وهوای بصری تغییر می‌کند. انتخابت در تمام بخش‌های پلنر ذخیره می‌شود.</p><div class=theme-grid>${th.map(([k,ico,n,desc])=>`<button class="theme-option${S.theme==k?' on':''}" data-a=theme data-k=${k}><i class="theme-swatch ${k}"></i><b>${ico} ${n}</b><small>${desc}${S.theme==k?' · انتخاب‌شده':''}</small></button>`).join('')}</div></div>
<div class=card><div class=row><h2 class=grow>پس‌زمینه اختصاصی تایمر</h2><span class=tag>یک تصویر برای همه تایمرها</span></div><p class="muted sm">تصویر فقط یک‌بار آپلود و بهینه می‌شود؛ بعد از آن در تمام جلسه‌های تایمر استفاده خواهد شد.</p><div class="timer-bg-preview" id=timerBgPreview style="background-image:${TIMER_BG_URL?`linear-gradient(rgba(8,13,25,${S.timerDim/100}),rgba(8,13,25,${S.timerDim/100})),url('${TIMER_BG_URL}')`:'linear-gradient(135deg,#26344f,#56658c 55%,#25344d)'}"><div class=preview-glass><span>پیش‌نمایش تایمر</span><b>00:25:00</b><small>نام درس · نام پارت</small></div></div><div class=row style="margin-top:12px"><button class="btn p grow" data-a=timerBgSettingsPick>${TIMER_BG_URL?'تغییر تصویر پس‌زمینه':'آپلود تصویر پس‌زمینه'}</button><input id=timerBgSettingsInput type=file accept="image/png,image/jpeg,image/webp" hidden>${TIMER_BG_URL?'<button class="btn d" data-a=timerBgClear>حذف تصویر</button>':''}</div><div id=bgUploadStatus class="muted sm" aria-live=polite>${TIMER_BG_URL?'تصویر ذخیره شده و برای تمام تایمرها فعال است.':'هنوز تصویری انتخاب نشده است.'}</div><label>میزان تیرگی تصویر <b id=timerDimLabel>${fa(S.timerDim)}٪</b></label><input type=range min=15 max=85 value=${S.timerDim} data-a=timerDim class=range-full><div class=row style="justify-content:space-between"><small class=muted>روشن‌تر</small><small class=muted>تیره‌تر</small></div><p class="muted sm">تیرگی برای خوانایی متن و زمان‌سنج روی همه تایمرها اعمال می‌شود.</p></div>
<div class=card><h2>پس‌زمینهٔ زنده و میان‌بر</h2><label class=chk><input type=checkbox data-set=fx ${S.fx!==false?'checked':''}> پس‌زمینهٔ متحرک متناسب با تم (باران، ستاره، شفق…)</label><p class="muted sm">در حالت «کاهش حرکت» گوشی یا هنگام تایمر تمام‌صفحه، خودکار خاموش می‌شود.</p><div class=row style="margin-top:10px"><button class="btn grow" data-a=deskOpen>🖥️ باز کردن حالت میز</button></div><h2 style="margin-top:16px">میان‌بر صفحهٔ اصلی گوشی</h2><p class="muted sm">لینک را کپی کن، در مرورگر گوشی باز کن و از منوی مرورگر «Add to Home Screen» (افزودن به صفحهٔ اصلی) را بزن. از آن به بعد آیکن مستقیم تایمر یا حالت میز را باز می‌کند.</p><div class=row><button class="btn grow" data-a=cpLink data-k=timer>کپی لینک میان‌بر تایمر</button><button class="btn grow" data-a=cpLink data-k=desk>کپی لینک حالت میز</button></div></div>
<!-- daily goal retired; legacy values retained for backup compatibility -->
<div class=card><h2>بکاپ ابری و بازیابی آمار</h2><p class="muted sm">با کد بازیابی، آمار و سوابق مطالعه به‌صورت رمزگذاری‌شده در فضای ابری ذخیره می‌شوند؛ بدون حساب کاربری. کد را در جای امنی نگه دار.</p><div class=row><button class="btn p grow" data-a=createcloudbk>ساخت کد بازیابی و فعال‌سازی بکاپ</button></div><label>کد بازیابی</label><input id=cloudcode autocomplete=off autocapitalize=characters placeholder="کد بازیابی را اینجا وارد کن" value="${esc(localStorage.getItem('planner-backup-code-v1')||'')}"><div class=row style="margin-top:8px"><button class=btn data-a=copycloudcode>کپی کد</button><button class="btn p grow" data-a=restorecloudbk>بازیابی بکاپ ابری</button></div><div class=err id=cloudmsg></div><p class="muted sm">وضعیت: <b id=cloudstatus>بررسی اتصال…</b></p></div><div class=card><h2>پشتیبان‌گیری و بازیابی</h2><p class="muted sm">برای انتقال اطلاعات بین دستگاه‌ها، از اطلاعات پلنر نسخه پشتیبان بگیر.</p><label>متن پشتیبان</label><textarea id=bk rows=4 readonly>${esc(JSON.stringify(S))}</textarea><div class=row><button class="btn p grow" data-a=copybk>کپی پشتیبان</button><button class=btn data-a=downloadbk>دانلود فایل پشتیبان</button></div><label>بازگردانی از پشتیبان</label><textarea id=imp rows=4 placeholder="محتوای فایل پشتیبان را اینجا قرار بده..."></textarea><div class=row><button class=btn data-a=importfile>انتخاب فایل</button><input id=backupFile type=file accept="application/json,.json" hidden><button class="btn p grow" data-a=imp>بازگردانی اطلاعات</button></div><div class=row style="margin-top:8px"><button class=btn data-a=autobk>بارگذاری پشتیبان خودکار (هر ۳ روز)</button></div><div class=err id=imsg></div></div>
<div class=card><h2>مدیریت اطلاعات</h2><div class=row><div class=grow><b>حجم پس‌زمینه تایمر</b><div class="muted sm">تصویر در فضای جداگانه ذخیره می‌شود و حجم پشتیبان متنی را زیاد نمی‌کند.</div></div><span class=tag>${TIMER_BG_URL?'تصویر فعال':'بدون تصویر'}</span></div><div class=row style="margin-top:12px"><div class=grow><b>پاک‌سازی اطلاعات پلنر</b><div class="muted sm">حذف درس‌ها، پارت‌ها، ثبت‌ها و آمار</div></div><button class="btn d" data-a=wipe>پاک‌سازی</button></div></div>`}

function statsV(){
 const tabs='<div class="stats-period" style="margin:12px 0 16px"><button class="chip '+(STTAB==='normal'?'on':'')+'" data-a=statsTab data-k=normal>آمار معمولی</button><button class="chip '+(STTAB==='index'?'on':'')+'" data-a=statsTab data-k=index>شاخص بازدهی</button></div>';
 return tabs+(STTAB==='index'?analyticsV():statsVBase());
}

function optV(){
 let h=optVBase();
 const section=(start,end,title,desc)=>{
  const a=h.indexOf(start),b=h.indexOf(end,a+start.length);
  if(a<0||b<a)return;
  h=h.slice(0,a)+'<details class="settings-group"'+(title==='پارت‌بندی و زمان‌ها'||title==='ظاهر و تم برنامه'?' open':'')+'><summary><b>'+title+'</b><small>'+desc+'</small></summary>'+h.slice(a,b)+'</details>'+h.slice(b);
 };
 section('<div class=card><h2>پارت‌بندی</h2>','<div class=card><div class=row><h2 class=grow>گالری تم‌های دارک</h2>','پارت‌بندی و زمان‌ها','ساخت، ویرایش و کپی پارت‌ها');
 section('<div class=card><div class=row><h2 class=grow>گالری تم‌های دارک</h2>','<div class=card><div class=row><h2 class=grow>پس‌زمینه اختصاصی تایمر</h2>','ظاهر و تم برنامه','انتخاب یکی از شش تم دارک');
 section('<div class=card><div class=row><h2 class=grow>پس‌زمینه اختصاصی تایمر</h2>','<div class=card><h2>هدف مطالعه</h2>','تایمر و حالت میز','پس‌زمینه و میان‌برهای تایمر');
 section('<div class=card><h2>هدف مطالعه</h2>','<div class=card><h2>بکاپ ابری و بازیابی آمار</h2>','هدف مطالعه','هدف روزانه و هدف‌های خودکار');
 section('<div class=card><h2>بکاپ ابری و بازیابی آمار</h2>','<div class=card><h2>مدیریت اطلاعات</h2>','بکاپ و بازیابی','پشتیبان‌گیری ابری و دستی');
 section('<div class=card><h2>مدیریت اطلاعات</h2>','</div></div>','مدیریت اطلاعات','فضای ذخیره‌سازی و پاک‌سازی');
 return h;
}
function copyForm(){M={t:'کپی پارت‌های '+DAYS[SPD]+' به روزهای دیگر',b:`<p class="muted sm">پارت‌های آن روزها با این پارت‌ها جایگزین می‌شود و درس‌های چیده‌شده‌ی قبلی‌شان پاک می‌شود.</p><div class=days>${DAYS.map((n,i)=>i==SPD?'<span></span>':`<label class=dc><input type=checkbox id=cd${i}>${DS[i]}</label>`).join('')}</div>`,s(){DAYS.forEach((_,i)=>{if(i==SPD||!$('#cd'+i)?.checked)return;purgeParts(i);S.parts[i]=S.parts[SPD].map(p=>({...p,id:uid()}))});return true}};render()}
/* ===== ابزارهای کمکی ===== */
const nd=s=>String(s==null?'':s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫،,]/g,'.');
function toast(m){const e=document.createElement('div');e.className='toast';e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),2400)}
const rcol=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const THC=()=>{const ac=rcol('--accent')||'#6cc4ae';return{bg:rcol('--bg')||'#111',sf:rcol('--surface')||'#1b1b1b',fg:rcol('--fg')||'#fff',mu:rcol('--muted')||'#999',ac,a2:rcol('--accent2')||ac}};
const hexA=(h,a)=>{h=String(h).trim();if(h[0]!='#')return h;if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1,7),16)||0;return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
const lum=h=>{h=String(h);if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1,7),16)||0;return(.299*(n>>16&255)+.587*(n>>8&255)+.114*(n&255))/255};
const onCol=h=>lum(h)>.62?'#101522':'#ffffff';

/* ===== حلقهٔ ۲۴ ساعتهٔ روز ===== */
function dayRing(date){const ps=dayParts(date);if(!ps.length)return'';
const isT=date==today(),nm=nowMin(),cx=110,cy=110,R=86,W=17;
const pt=(m,r)=>{const a=m/1440*2*Math.PI-Math.PI/2;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]};
const arc=(s,e,r)=>{const[x1,y1]=pt(s,r),[x2,y2]=pt(e,r);return`M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 ${e-s>720?1:0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`};
let a='';const used=[];
ps.forEach(p=>{const as=asg(date,p),dn=doneLog(date,p.id),at=`data-a=editp data-date=${date} data-pid=${p.id} style="cursor:pointer"`;
if(as){if(!used.includes(as.c))used.push(as.c);a+=`<path d="${arc(p.s,p.e-1,R)}" fill=none stroke="${ccol(as.c)}" stroke-width=${W} opacity=${dn?1:.55} ${at} />`}
else a+=`<path d="${arc(p.s,p.e-1,R)}" fill=none stroke="var(--muted)" stroke-width=${W-9} stroke-dasharray="2 4" opacity=.6 ${at} />`});
const lbl=[0,6,12,18].map(h=>{const[x,y]=pt(h*60,R+W/2+9);return`<text x=${x.toFixed(1)} y=${(y+3).toFixed(1)} text-anchor=middle font-size=9 fill="var(--muted)">${fa(h)}</text>`}).join('');
let hand='';if(isT){const[x1,y1]=pt(nm,R-W/2-4),[x2,y2]=pt(nm,R+W/2+4);hand=`<line x1=${x1.toFixed(1)} y1=${y1.toFixed(1)} x2=${x2.toFixed(1)} y2=${y2.toFixed(1)} stroke="var(--fg)" stroke-width=3 stroke-linecap=round /><circle cx=${x2.toFixed(1)} cy=${y2.toFixed(1)} r=3.5 fill="var(--fg)" />`}
const cur=ps.find(p=>asg(date,p)&&nm>=p.s&&nm<p.e),nx=ps.find(p=>asg(date,p)&&p.s>nm);let l1,l2;
if(isT){l1=ftime(nm);const q=cur||nx;l2=q?(cur?'اکنون: ':'بعدی: ')+cname(asg(date,q).c).slice(0,13):'پارتی نمانده'}else{const j=J(date);l1=fa(j[2])+' '+MONTHS[j[1]-1];l2=fa(ps.filter(p=>asg(date,p)).length)+' پارت چیده‌شده'}
return`<div class=card><div class=row><h2 class=grow style=margin:0>شکل روز</h2><span class="muted sm">نمای ۲۴ ساعته · پررنگ = انجام‌شده</span></div><svg viewBox="0 0 220 220" style="display:block;width:100%;max-width:290px;margin:6px auto 0" role=img aria-label="نمای ۲۴ ساعتهٔ پارت‌ها"><circle cx=${cx} cy=${cy} r=${R} fill=none stroke="var(--surface2)" stroke-width=${W} />${a}${lbl}${hand}<text x=${cx} y=${cy+2} text-anchor=middle font-size=26 font-weight=700 fill="var(--fg)">${l1}</text><text x=${cx} y=${cy+20} text-anchor=middle font-size=10 fill="var(--muted)">${esc(l2)}</text></svg><div class=chips style="justify-content:center">${used.slice(0,5).map(c=>`<span class=cp style="--c:${ccol(c)}"><i class=dot style="--c:${ccol(c)}"></i>${esc(cname(c))}</span>`).join('')}</div></div>`}

/* ===== پس‌زمینهٔ زندهٔ تم‌ها ===== */
const FXM={spider:'web',batman:'fog',super:'bokeh',cyber:'rain',aurora:'aurora',galaxy:'stars',synth:'grid',ocean:'waves',emerald:'fireflies',crimson:'embers',violet:'bokeh',gold:'dust',arctic:'snow',matrix:'matrix',graphite:'fog'};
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
function paintBg(x,w,h,T){x.fillStyle=T.bg;x.fillRect(0,0,w,h);let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,hexA(T.ac,.25));g.addColorStop(.52,hexA(T.bg,0));g.addColorStop(1,hexA(T.a2,.24));x.fillStyle=g;x.fillRect(0,0,w,h);g=x.createRadialGradient(w*.1,h*.05,0,w*.1,h*.05,w*.9);g.addColorStop(0,hexA(T.ac,.24));g.addColorStop(1,hexA(T.ac,0));x.fillStyle=g;x.fillRect(0,0,w,h);x.save();x.globalAlpha=.12;x.strokeStyle=T.fg;x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.arc(w-20,120,100+i*38,0,Math.PI*2);x.stroke()}x.restore()}
function pCard(x,a,b,w,h,T,alpha=.075){rr(x,a,b,w,h,30);x.fillStyle=hexA(T.fg,alpha);x.fill();x.lineWidth=2;x.strokeStyle=hexA(T.fg,.11);x.stroke()}
function pBar(x,a,b,w,h,p,col,T){rr(x,a,b,w,h,h/2);x.fillStyle=hexA(T.fg,.12);x.fill();const v=Math.max(0,Math.min(1,+p||0));if(v){rr(x,a,b,Math.max(h,w*v),h,h/2);x.fillStyle=col||T.ac;x.fill()}}
function pMetric(x,a,b,w,value,label,T){pCard(x,a,b,w,154,T);tx(x,value,a+w/2,b+66,{s:56,w:800,c:T.fg,a:'center',m:w-28});tx(x,label,a+w/2,b+112,{s:25,w:500,c:T.mu,a:'center',m:w-24})}
function pHeader(x,title,sub,W,T){tx(x,'STUDY JOURNAL',W-72,86,{s:24,w:700,c:T.ac});tx(x,title,W-72,180,{s:76,w:800,c:T.fg,m:W-144});tx(x,sub,W-72,238,{s:30,w:500,c:T.mu,m:W-144});x.fillStyle=hexA(T.fg,.16);x.fillRect(72,276,W-144,2)}
function pFooter(x,W,H,T){x.fillStyle=hexA(T.fg,.14);x.fillRect(72,H-105,W-144,2);tx(x,'هر روز، یک قدم جلوتر',W/2,H-52,{s:25,w:500,c:T.mu,a:'center'})}
function pCourseRows(x,items,y,W,T,max=5){const rows=items.slice(0,max),mx=Math.max(1,...rows.map(q=>q.v));if(!rows.length){tx(x,'هنوز زمان مطالعه‌ای ثبت نشده است',W/2,y+55,{s:29,c:T.mu,a:'center'});return y+100}rows.forEach((q,i)=>{const yy=y+i*112,col=ccol(q.k);pCard(x,72,yy,W-144,88,T,.045);tx(x,cic(q.k)+' '+cname(q.k),W-104,yy+39,{s:29,w:700,c:T.fg,m:W-330});tx(x,fmin(q.v),104,yy+39,{s:26,w:600,c:T.mu,a:'left'});pBar(x,104,yy+57,W-208,10,q.v/mx,col,T)});return y+rows.length*112}
function pCourses(a,b){const o={};S.logs.filter(l=>l.date>=a&&l.date<=b&&l.min>0).forEach(l=>o[l.c]=(o[l.c]||0)+l.min);return Object.keys(o).map(k=>({k,v:o[k]})).sort((u,v)=>v.v-u.v)}
function pTry(fn){Promise.resolve().then(fn).catch(e=>{console.error('Poster generation:',e);toast(e&&e.message?e.message:'ساخت پوستر انجام نشد؛ دوباره تلاش کن.')})}
let IMG=null;
function showImage(c,name){try{c.toBlob(b=>{if(!b){toast('ساخت فایل تصویر ناموفق بود؛ دوباره تلاش کن.');return}if(IMG)try{URL.revokeObjectURL(IMG.url)}catch(e){}IMG={blob:b,name,url:URL.createObjectURL(b)};M={kind:'img',t:'پیش‌نمایش پوستر',b:`<img id=imgprev src="${IMG.url}" alt="پیش‌نمایش پوستر" style="width:100%;border-radius:18px;display:block;max-height:68vh;object-fit:contain;background:#101827"><div class=row style="margin-top:12px"><button class="btn p grow" data-a=imgshare>اشتراک‌گذاری</button><button class="btn grow" data-a=imgdl>ذخیره تصویر</button></div>`};render()},'image/png')}catch(e){toast('مرورگر نتوانست تصویر را آماده کند.')}} 

function posterRow(x,y,left,right,W,T,sub){pCard(x,72,y,W-144,76,T,.05);tx(x,left,W-105,y+32,{s:26,w:700,c:T.fg,m:W-330});tx(x,right,105,y+32,{s:24,w:600,c:T.mu,a:'left',m:210});if(sub)tx(x,sub,W-105,y+61,{s:18,w:400,c:T.mu,m:W-190})}
function posterEmpty(x,y,W,T,msg){tx(x,msg,W/2,y+34,{s:25,w:500,c:T.mu,a:'center',m:W-160});return y+70}
async function makeTodayPlan(){await fontsReady();const W=1080,d=today(),ps=dayParts(d).slice().sort((a,b)=>a.s-b.s).map((p,i)=>({p,q:asg(d,p),i:i+1})).filter(z=>z.q),H=Math.max(1120,470+ps.length*158),[c,x]=cvs(W,H),T=THC();paintBg(x,W,H,T);pHeader(x,'برنامهٔ امروز',DAYS[wd(d)]+' · '+fj(d,1),W,T);let y=340;if(!ps.length){posterEmpty(x,y,W,T,'برای امروز برنامه‌ای ثبت نشده است.')}else{ps.forEach(z=>{const tp=T_(z.q.c,z.q.tp),lesson=tp&&tp.name?tp.name:'';pCard(x,64,y,W-128,132,T,.085);pCard(x,W-190,y+22,86,86,T,.16);tx(x,fa(z.i),W-147,y+79,{s:43,w:800,c:T.ac,a:'center'});tx(x,cname(z.q.c),W-225,y+54,{s:37,w:800,c:T.fg,m:W-350});if(lesson)tx(x,lesson,W-225,y+101,{s:25,w:600,c:T.mu,m:W-360});tx(x,ftime(z.p.s)+' تا '+ftime(z.p.e),120,y+79,{s:31,w:700,c:T.ac,a:'left',m:220});y+=158})}pFooter(x,W,H,T);showImage(c,'today-plan-'+d+'.png')}
async function makeWeekPlan(){
 await fontsReady();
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
 showImage(c,'week-plan-'+ws+'.png');
}
async function makeToday(){await fontsReady();const W=1080,d=today(),m=minOn(d),ar=analyticsDay(d),pr=ar.status==='scored'?ar.score/100:0,ps=dayParts(d).slice().sort((a,b)=>a.s-b.s),courses=pCourses(d,d),H=Math.max(1720,1450+ps.length*100+courses.length*112),[c,x]=cvs(W,H),T=THC();paintBg(x,W,H,T);pHeader(x,'گزارش امروز',DAYS[wd(d)]+' · '+fj(d,1),W,T);pCard(x,72,330,W-144,270,T,.09);tx(x,fh(m),W-112,450,{s:104,w:800,c:T.fg});tx(x,'زمان مطالعه',W-112,510,{s:28,c:T.mu});tx(x,'بازدهی روزانه',W-112,558,{s:24,c:T.mu});pBar(x,112,570,W-224,13,pr,T.ac,T);pMetric(x,72,650,292,ar.status==='scored'?fa(Math.round(ar.score))+'٪':'—','بازدهی روزانه',T);pMetric(x,394,650,292,fa(courses.length),'درس مطالعه‌شده',T);pMetric(x,716,650,292,fa(streak())+' روز','تداوم مطالعه',T);let y=850;tx(x,'سهم درس‌های امروز',W-72,y,{s:38,w:800,c:T.fg});y=pCourseRows(x,courses,y+35,W,T,Math.max(1,courses.length))+20;tx(x,'برنامه‌ی کامل امروز',W-72,y,{s:38,w:800,c:T.fg});y+=55;if(!ps.length)y=posterEmpty(x,y,W,T,'برای امروز پارت برنامه‌ریزی نشده است.');ps.forEach((p,i)=>{const q=asg(d,p),dn=doneLog(d,p.id),tp=q?T_(q.c,q.tp):null;posterRow(x,y,fa(i+1)+'. '+p.name,ftime(p.s)+' تا '+ftime(p.e),W,T,(q?cname(q.c)+(tp?' · '+tp.name:''):'پارت خالی')+(dn?' · تکمیل‌شده':''));y+=88});pFooter(x,W,H,T);showImage(c,'study-daily-'+d+'.png')}
async function makeWeek(){await fontsReady();const W=1080,ws=addD(CD,-wd(CD)),we=addD(ws,6),tot=rangeMin(ws,we),days=Array.from({length:7},(_,i)=>{const d=addD(ws,i);return{d,v:minOn(d),parts:dayParts(d).slice().sort((a,b)=>a.s-b.s)}}),rows=days.reduce((n,q)=>n+Math.max(1,q.parts.length),0),courses=pCourses(ws,we),H=Math.max(1900,1650+rows*96+courses.length*112),[c,x]=cvs(W,H),T=THC();paintBg(x,W,H,T);pHeader(x,'گزارش هفتگی',fj(ws,1)+' تا '+fj(we,1),W,T);pCard(x,72,330,W-144,250,T,.09);tx(x,fh(tot),W-112,460,{s:104,w:800,c:T.fg});tx(x,'مجموع ساعت مطالعه در این هفته',W-112,515,{s:28,c:T.mu});pBar(x,112,550,W-224,13,Math.min(1,tot/(Math.max(1,...days.map(q=>q.v))*7)),T.ac,T);const active=days.filter(q=>q.v>0).length,avg=active?tot/active:0,idx=analyticsAverage(ws,we);pMetric(x,72,620,292,fa(active)+' روز','روزهای فعال',T);pMetric(x,394,620,292,fh(avg)+' ساعت','میانگین روز فعال',T);pMetric(x,716,620,292,idx==null?'—':fa(Math.round(idx))+'٪','میانگین بازدهی',T);let y=830;tx(x,'برنامه‌ی کامل هفته',W-72,y,{s:40,w:800,c:T.fg});y+=42;days.forEach(q=>{pCard(x,72,y,W-144,62,T,.09);tx(x,DAYS[wd(q.d)]+' · '+fj(q.d,1),W-105,y+39,{s:27,w:800,c:T.fg});tx(x,fh(q.v)+' ساعت مطالعه',105,y+39,{s:22,w:600,c:T.mu,a:'left'});y+=72;if(!q.parts.length){y=posterEmpty(x,y,W,T,'پارتی برای این روز تعریف نشده است.');return}q.parts.forEach((p,i)=>{const q0=asg(q.d,p),dn=doneLog(q.d,p.id),tp=q0?T_(q0.c,q0.tp):null;posterRow(x,y,fa(i+1)+'. '+p.name,ftime(p.s)+' تا '+ftime(p.e),W,T,(q0?cname(q0.c)+(tp?' · '+tp.name:''):'پارت خالی')+(dn?' · تکمیل‌شده':''));y+=88});y+=8});tx(x,'سهم درس‌ها در هفته',W-72,y+8,{s:36,w:800,c:T.fg});y=pCourseRows(x,courses,y+48,W,T,Math.max(1,courses.length));pFooter(x,W,H,T);showImage(c,'study-week-'+ws+'.png')}
async function makeMonth(y,m){await fontsReady();const W=1080,n=jml(y,m),a=isoJ(y,m,1),b=isoJ(y,m,n),tot=monthMin(y,m),days=Array.from({length:n},(_,i)=>minOn(isoJ(y,m,i+1))),gm=Math.max(1,...days),idx=analyticsAverage(a,b),act=days.filter(v=>v>0).length,courses=pCourses(a,b),off=wd(a),weeks=Math.ceil((off+n)/7),H=1500+weeks*116+courses.length*65,[c,x]=cvs(W,H),T=THC();paintBg(x,W,H,T);pHeader(x,'کارنامه‌ی ماهانه',MONTHS[m-1]+' '+fa(y),W,T);pCard(x,72,330,W-144,250,T,.09);tx(x,fh(tot),W-112,460,{s:104,w:800,c:T.fg});tx(x,'ساعت مطالعه در این ماه',W-112,515,{s:28,c:T.mu});pBar(x,112,550,W-224,13,idx==null?0:idx/100,T.ac,T);pMetric(x,72,620,292,fa(act)+' روز','روزهای دارای مطالعه',T);pMetric(x,394,620,292,idx==null?'—':fa(Math.round(idx))+'٪','میانگین بازدهی',T);pMetric(x,716,620,292,fa(Math.round(days.reduce((a,v)=>a+v,0)/Math.max(1,n)))+' دقیقه','میانگین مطالعهٔ روزانه',T);tx(x,'تقویم فعالیت ماه',W-72,860,{s:40,w:800,c:T.fg});const cell=120,gap=8,left=72,top=920,ch=94;DS.forEach((s,i)=>tx(x,s,left+i*(cell+gap)+cell/2,top-20,{s:22,w:600,c:T.mu,a:'center'}));for(let d=1;d<=n;d++){const dt=isoJ(y,m,d),v=minOn(dt),lv=gm?Math.min(1,v/gm):v?1:0,k=off+d-1,col=k%7,row=~~(k/7),px=left+col*(cell+gap),py=top+row*(ch+gap);rr(x,px,py,cell,ch,18);x.fillStyle=v?hexA(T.ac,.14+.72*lv):hexA(T.fg,.055);x.fill();if(dt===today()){x.lineWidth=3;x.strokeStyle=T.fg;x.stroke()}tx(x,fa(d),px+cell/2,py+39,{s:31,w:700,c:T.fg,a:'center'});tx(x,v?fh(v):'—',px+cell/2,py+70,{s:20,c:T.mu,a:'center'});const pp=planOn(dt);if(pp)tx(x,'برنامه '+fh(pp)+'س',px+cell/2,py+88,{s:13,c:T.mu,a:'center'})}const py=top+weeks*(ch+gap)+32;tx(x,'درس‌های این ماه',W-72,py,{s:38,w:800,c:T.fg});pCourseRows(x,courses,py+48,W,T,Math.max(1,courses.length));pFooter(x,W,H,T);showImage(c,'study-month-'+y+'-'+p2(m)+'.png')}
async function makeYear(y){await fontsReady();const W=1080,a=isoJ(y,1,1),b=isoJ(y,12,jml(y,12)),tot=yearMin(y),idx=analyticsAverage(a,b),maxDaily=Math.max(1,...Array.from({length:12},(_,mi)=>Array.from({length:jml(y,mi+1)},(_,di)=>minOn(isoJ(y,mi+1,di+1))).reduce((p,v)=>Math.max(p,v),0))),months=Array.from({length:12},(_,i)=>({m:i+1,v:monthMin(y,i+1)})),mx=Math.max(1,...months.map(q=>q.v)),activeDates=new Set(S.logs.filter(l=>l.date>=a&&l.date<=b&&l.min>0).map(l=>l.date)),active=activeDates.size,best=months.reduce((p,q)=>q.v>p.v?q:p,{m:0,v:0}),courses=pCourses(a,b),H=2200+courses.length*120,[c,x]=cvs(W,H),T=THC();paintBg(x,W,H,T);pHeader(x,'گزارش سالانه','سال '+fa(y)+' · مرور مسیر مطالعه',W,T);pCard(x,72,330,W-144,250,T,.09);tx(x,fh(tot),W-112,460,{s:104,w:800,c:T.fg});tx(x,'مجموع ساعت مطالعه در سال',W-112,515,{s:28,c:T.mu});pBar(x,112,550,W-224,13,idx==null?0:idx/100,T.ac,T);pMetric(x,72,620,292,fa(active)+' روز','روزهای فعال',T);pMetric(x,394,620,292,idx==null?'—':fa(Math.round(idx))+'٪','میانگین بازدهی',T);pMetric(x,716,620,292,best.v?MONTHS[best.m-1]:'—','پربازده‌ترین ماه',T);tx(x,'روند ماهانه',W-72,870,{s:40,w:800,c:T.fg});months.forEach((q,i)=>{const yy=920+i*43;tx(x,MONTHS[i],W-105,yy+24,{s:22,w:600,c:T.mu});rr(x,250,yy,570,17,9);x.fillStyle=hexA(T.fg,.1);x.fill();if(q.v){rr(x,250,yy,Math.max(17,570*q.v/mx),17,9);x.fillStyle=T.ac;x.fill()}tx(x,q.v?fh(q.v):'—',210,yy+23,{s:20,c:T.fg,a:'left'})});tx(x,'نقشه‌ی فعالیت روزانه',W-72,1510,{s:38,w:800,c:T.fg});const sx=178,sy=1550,cw=23,ch=13,gx=4,gy=5;for(let m=1;m<=12;m++){const yy=sy+(m-1)*(ch+gy);tx(x,MONTHS[m-1],155,yy+11,{s:16,c:T.mu,a:'right'});for(let d=1;d<=31;d++){const xx=sx+(d-1)*(cw+gx),v=d<=jml(y,m)?minOn(isoJ(y,m,d)):0;rr(x,xx,yy,cw,ch,4);x.fillStyle=d>jml(y,m)?'rgba(0,0,0,0)':v?hexA(T.ac,.2+.75*Math.min(1,v/maxDaily)):hexA(T.fg,.07);x.fill()}}const py=sy+12*(ch+gy)+34;tx(x,'سهم درس‌ها در سال',W-72,py,{s:36,w:800,c:T.fg});pCourseRows(x,courses,py+45,W,T,Math.max(1,courses.length));pFooter(x,W,H,T);showImage(c,'study-year-'+y+'.png')}

function studyV(){
 const data=LearningEngine.normalize(S.learning),sum=LearningEngine.summary(data,today()),advice=LearningEngine.recommendations(data,S.courses);
 const recent=[...data.attempts].sort((a,b)=>b.date.localeCompare(a.date)||b.createdAt-a.createdAt).slice(0,12);
 const attempts=recent.map(a=>{const r=LearningEngine.score(a),kind=(a.kind==='instructional'?'آموزشی':'نمره‌دار')+(a.groupId?' · بخشی از آزمون ترکیبی':''),detail=a.kind==='instructional'?'حجم تمرین: '+(a.totalQuestions==null?'ثبت نشده':fa(a.totalQuestions)+' سؤال'):r.available?'درصد: '+fa(Math.round(r.percent))+'٪': 'نتیجه ناقص؛ درصد محاسبه نشده';return '<article class="learn-row"><div class="learn-row-main"><b>'+esc(cname(a.courseId))+'</b><small>'+kind+' · '+fj(a.date,1)+' · '+esc(a.source||'بدون منبع')+'</small><span>'+detail+'</span></div><span class="learn-pill">'+(a.difficulty==='hard'?'سخت':a.difficulty==='medium'?'متوسط':a.difficulty==='easy'?'آسان':'—')+'</span></article>'}).join('');
 const due=sum.due.slice(0,8).map(r=>'<article class="learn-row"><div class="learn-row-main"><b>'+esc(r.title||cname(r.courseId))+'</b><small>'+esc(cname(r.courseId))+(r.topicId?' · '+esc(T_(r.courseId,r.topicId)?.name||'مبحث حذف‌شده'):'')+' · '+fj(r.dueDate,1)+'</small></div><button class="btn p" data-a=reviewDone data-id="'+r.id+'">انجام شد</button></article>').join('');
 const mistakes=data.mistakes.filter(m=>!m.resolved).slice(-8).reverse().map(m=>'<article class="learn-row"><div class="learn-row-main"><b>'+esc(cname(m.courseId))+' · '+esc(T_(m.courseId,m.topicId)?.name||'بدون مبحث')+'</b><small>'+fj(m.date,1)+' · '+({knowledge:'کمبود دانش',concept:'اشکال مفهومی',calculation:'محاسباتی',carelessness:'بی‌دقتی',time:'کمبود زمان',method:'روش حل',uncertain:'تردید بین گزینه‌ها',other:'سایر'}[m.reason]||'سایر')+'</small><span>'+esc(m.note||'بدون توضیح')+'</span></div><button class="btn" data-a=resolveMistake data-id="'+m.id+'">رفع شد</button></article>').join('');
 const adviceRows=advice.map(x=>'<article class="learn-row"><div class="learn-row-main"><b>'+esc(x.courseName)+' · '+esc(x.topicName)+'</b><small>'+esc(x.reason)+' · '+esc(x.confidence)+'</small></div><button class="btn p" data-a=reviewTopic data-c="'+x.courseId+'" data-p="'+x.topicId+'">مرور</button></article>').join('');
 const exams=[...data.exams].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6).map(e=>'<article class="learn-row"><div class="learn-row-main"><b>'+esc(e.title||'آزمون جامع')+'</b><small>'+fj(e.date,1)+' · '+esc(e.source||'بدون منبع')+' · '+fa(e.courseResults.length)+' درس</small><span>'+(e.obtainedScore==null||e.totalScore==null?'نمرهٔ کل ثبت نشده':fa(e.obtainedScore)+' از '+fa(e.totalScore))+(e.negativeMarking?' · نمره منفی':'')+'</span></div></article>').join('');
 return '<div class="learn-head"><div><div class="learn-kicker">STUDY WORKSPACE</div><h1>مرکز مطالعه</h1><p>ثبت آزمون، پیگیری اشتباه‌ها و مرورهای برنامه‌ریزی‌شده.</p></div><button class="btn p" data-a=quickStart>شروع مطالعه</button></div>'+
 '<div class="learn-kpis"><div><small>آزمون‌ها</small><b>'+fa(sum.attemptCount)+'</b><span>'+fa(sum.instructionalCount)+' آموزشی · '+fa(sum.scoredCount)+' نمره‌دار</span></div><div><small>میانگین آزمون‌های کامل</small><b>'+(sum.scoredAverage==null?'—':fa(Math.round(sum.scoredAverage))+'٪')+'</b><span>'+fa(sum.scoredSamples)+' نمونهٔ قابل‌محاسبه</span></div><div><small>مرورهای سررسیدشده</small><b>'+fa(sum.dueReviews)+'</b><span>مرورهای عقب‌افتاده و امروز</span></div><div><small>اشتباه‌های باز</small><b>'+fa(sum.openMistakes)+'</b><span>مواردی که هنوز رفع نشده‌اند</span></div></div>'+
 '<div class="learn-actions"><button class="btn p" data-a=newInstructional>+ آزمون آموزشی</button><button class="btn p" data-a=newScored>+ آزمون نمره‌دار</button><button class="btn" data-a=newCombined>آزمون ترکیبی</button><button class="btn" data-a=newMistake>ثبت اشتباه</button><button class="btn" data-a=newReview>برنامه‌ریزی مرور</button><button class="btn" data-a=newExam>ثبت آزمون جامع</button></div>'+
 '<section class="card learn-section"><div class="row"><h2 class="grow">پیشنهادهای مبتنی بر داده</h2><span class="learn-count">'+fa(advice.length)+'</span></div>'+(adviceRows||'<p class="muted sm">هنوز شواهد کافی برای پیشنهاد ضعف یک مبحث وجود ندارد. یک آزمون یا اشتباه را به مبحث مربوط وصل کن.</p>')+'</section>'+
 '<section class="card learn-section"><div class="row"><h2 class="grow">مرورهای سررسیدشده</h2><span class="learn-count">'+fa(sum.dueReviews)+'</span></div>'+(due||'<p class="muted sm">مرور عقب‌افتاده‌ای نداری. مرورهای جدید را می‌توانی از همین‌جا ثبت کنی.</p>')+'</section>'+
 '<section class="card learn-section"><div class="row"><h2 class="grow">آخرین آزمون‌ها</h2><span class="learn-count">'+fa(data.attempts.length)+'</span></div>'+(attempts||'<p class="muted sm">هنوز آزمونی ثبت نشده است.</p>')+'</section>'+
 '<section class="card learn-section"><div class="row"><h2 class="grow">آزمون‌های جامع</h2><span class="learn-count">'+fa(data.exams.length)+'</span></div>'+(exams||'<p class="muted sm">هنوز آزمون جامعی ثبت نشده است.</p>')+'</section>'+
 '<section class="card learn-section"><div class="row"><h2 class="grow">اشتباه‌های نیازمند پیگیری</h2><span class="learn-count">'+fa(sum.openMistakes)+'</span></div>'+(mistakes||'<p class="muted sm">اشتباه بازی برای پیگیری ثبت نشده است.</p>')+'</section>'+
 '<p class="learn-footnote">آزمون آموزشی در میانگین درصد وارد نمی‌شود. درصد آزمون نمره‌دار فقط وقتی محاسبه می‌شود که تعداد کل، درست، غلط و نزده کامل و سازگار باشند؛ دادهٔ ناقص به صفر تبدیل نمی‌شود.</p>';
}

const VIEWS={home:homeV,plan:planV,study:studyV,courses:coursesV,stats:statsV,options:optV};
const hv=location.hash.slice(1);if(VIEWS[hv])V=hv;

function timeMenu(date,pid){const p=findPart(pid);if(!p)return;if(date>today())return toast('برای روزهای آینده نمی‌شود زمان ثبت کرد.');const entries=partTimeEntries(date,pid),sum=partTimeSeconds(date,pid),past=date!==today();M={kind:'time',date,pid,t:'ثبت زمان · '+esc(p.name),b:`<div class="muted sm">${DAYS[wd(date)]} · ${fj(date,1)} ${past?'· ثبت دستی برای این تاریخ':''}</div><div class=time-choice>${!past?`<button data-a=chooseTimer><span class=tc-icon>◷</span><b>تایمر زنده</b><small>صفحه‌ی تمام‌صفحه با شمارنده‌ی زنده و پس‌زمینه‌ی اختصاصی</small></button>`:''}<button data-a=chooseManual><span class=tc-icon>⌁</span><b>ثبت دستی</b><small>مدت مطالعه را خودت وارد کن؛ مناسب امروز و تاریخ‌های گذشته</small></button></div><div class="time-record"><div class=grow><div class="muted sm">مجموع زمان این پارت در این روز</div><b>${fsec(sum)}</b></div></div>${entries.length?`<h3 style="margin:18px 0 6px">ثبت‌های قبلی</h3>${entries.map(x=>`<div class=time-record><div class=grow><b>${clockText(x.seconds)}</b><div class="muted sm">${x.method=='timer'?'تایمر زنده':'ثبت دستی'}</div></div><button data-a=editTime data-id=${x.id} aria-label="ویرایش">✎</button><button data-a=deleteTime data-id=${x.id} aria-label="حذف">×</button></div>`).join('')}`:''}`};render()}
function manualTimeForm(date,pid,id){const old=id?S.timeEntries.find(x=>x.id==id):null,p=findPart(pid);if(!p)return;const sec=old?old.seconds:0;M={kind:'time',date,pid,t:old?'ویرایش ثبت زمان':'ثبت دستی زمان',b:`<div class="muted sm">${esc(p.name)} · ${fj(date,1)}</div><div class=row style="margin-top:16px"><div class=grow><label>ساعت</label><input id=timeHours type=text data-num=1 inputmode=numeric value=${~~(sec/3600)}></div><div class=grow><label>دقیقه</label><input id=timeMinutes type=text data-num=1 inputmode=numeric value=${~~(sec%3600/60)}></div></div><div class=row style="margin-top:10px">${[15,30,45,60].map(m=>`<button type=button class=chip data-a=qadd data-m=${m}>+${fa(m)} دقیقه</button>`).join('')}</div><p class="muted sm">با دکمه‌ها زمان را سریع اضافه کن؛ مقدار نهایی به مجموع ثبت‌های همین پارت افزوده می‌شود.</p>`,s(){const h=+nd($('#timeHours').value)||0,m=+nd($('#timeMinutes').value)||0;if(h<0||m<0||m>59||h>99||h*3600+m*60<=0)return err('مدت زمان را درست وارد کن.');const seconds=h*3600+m*60;if(old){old.seconds=seconds;const l=S.logs.find(x=>x.id==old.logId);if(l)l.min=seconds/60}else{const a=asg(date,p),eid=uid(),logId=uid();S.timeEntries.push({id:eid,date,part:pid,seconds,method:'manual',createdAt:Date.now(),logId});S.logs.push({id:logId,date,c:a?.c||'',tp:a?.tp||'',min:seconds/60,src:'manual-time',part:pid,h:~~(p.s/60)})}syncPartLog(date,pid);return true}};render()}
function timerScreenV(){const t=S.activeTimer||TIMER_DRAFT,p=findPart(t.part),a=p&&asg(t.date,p),total=partTimeSeconds(t.date,t.part),running=S.activeTimer&&S.activeTimer.running,planned=p?Math.max(1,(p.e-p.s)*60):0,elapsed=timerSeconds(),progress=Math.min(100,Math.round(elapsed/planned*100)),dim=Math.max(0,Math.min(85,S.timerDim))/100,bg=TIMER_BG_URL?`background-image:linear-gradient(rgba(7,12,24,${dim}),rgba(7,12,24,${dim})),url('${TIMER_BG_URL}');background-position:center;background-size:cover;background-repeat:no-repeat;`:'';return`<section class="time-screen${TIMER_BG_URL?' has-bg':''}" style="${bg}"><div class=timer-top><button class=timer-ghost data-a=timerBack>← بازگشت به پلنر</button></div><div class=timer-center><div class=timer-kicker>FOCUS SESSION</div><div class=timer-subject>${esc(a?cname(a.c):'مطالعه آزاد')}</div><div class=timer-part>${esc(p?.name||'پارت مطالعه')} · ${fj(t.date,1)}</div><div class=timer-digits id=timerDigits>${clockText(timerSeconds())}</div><div class=timer-state><i class=timer-dot style="${running?'':'background:#f3c76b;box-shadow:0 0 14px #f3c76b'}"></i>${running?'در حال ثبت زمان':'تایمر متوقف است'}</div><div class=timer-progress><div class=bar><i id=timerProgress style="width:${progress}%"></i></div><small id=timerProgressText>${p?'حدود '+fa(progress)+'٪ از زمان برنامه‌ریزی‌شده‌ی پارت':'مطالعه‌ی آزاد'}</small></div><div class=timer-glass><div class="muted sm" style="color:rgba(255,255,255,.68)">مجموع ثبت‌شده‌ی قبلی این پارت در این روز</div><b style="font-size:23px;font-variant-numeric:tabular-nums">${fsec(total)}</b></div><div class=timer-controls><button class=timer-main data-a=timerToggle>${running?'توقف موقت':t&&t.elapsedSec?'ادامه‌ی تایمر':'شروع مطالعه'}</button><button class=timer-finish data-a=timerFinish>پایان و ثبت زمان</button></div></div><div class=timer-bottom><span class=timer-ghost>تمرکز روی همین پارت</span><span class=timer-ghost>پس‌زمینه از تنظیمات پلنر</span></div></section>`}
function timerUpdate(){const sec=timerSeconds(),s=clockText(sec),e=$('#timerDigits');if(e)e.textContent=s;const b=$('#miniClock');if(b)b.textContent=s;const t=S.activeTimer||TIMER_DRAFT,p=t&&findPart(t.part),planned=p?Math.max(1,(p.e-p.s)*60):0,pct=planned?Math.min(100,Math.round(sec/planned*100)):0,bar=$('#timerProgress'),label=$('#timerProgressText');if(bar)bar.style.width=pct+'%';if(label)label.textContent=p?'حدود '+fa(pct)+'٪ از زمان برنامه‌ریزی‌شده‌ی پارت':'مطالعه‌ی آزاد'}
async function openTimer(d,pid){const t=S.activeTimer;if(t&&(t.date!=d||t.part!=pid)){TSCREEN=true;render();return}await loadTimerBg();TIMER_DRAFT=S.activeTimer?null:{date:d,part:pid,elapsedSec:0,startedAt:null,running:false};M=null;TSCREEN=true;render();try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch(e){}}
function confetti(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('div');c.className='cf';const cols=['#ffd166','#ef476f','#06d6a0','#118ab2','#c77dff','#fff'];c.innerHTML=Array.from({length:46},()=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*.6}s;animation-duration:${1.6+Math.random()*1.4}s;font-size:${12+Math.random()*12}px;color:${cols[~~(Math.random()*cols.length)]}">${['■','●','▲','★'][~~(Math.random()*4)]}</i>`).join('');document.body.appendChild(c);try{navigator.vibrate&&navigator.vibrate([60,40,90])}catch(e){}setTimeout(()=>c.remove(),3400)}
const goalHit=b=>{};
function quote(p,m){const h=new Date().getHours();if(p>=1)return'🎉 هدف امروز کامل شد؛ فوق‌العاده‌ای!';if(p>=.6)return'🔥 نزدیکی؛ یک پارت دیگر و تمام.';if(m>0)return'✨ شروع کرده‌ای؛ ادامه بده، سخت‌ترین بخشش گذشته.';return h<12?'☀️ صبح بخیر! اولین پارت را همین الان شروع کن.':h<18?'📚 هنوز وقت داری؛ یک پارت کوتاه هم می‌ارزد.':'🌙 حتی ۲۰ دقیقه امشب فرق می‌کند.'}
function miniBar(){const t=S.activeTimer;if(!t||TSCREEN)return'';const p=findPart(t.part),a=p&&asg(t.date,p);return`<div class=mini style="--c:${a?ccol(a.c):'var(--accent)'}"><div class=mb data-a=timerOpen><b>${a?cic(a.c)+' ':''}${esc(timerCourse())}</b><span class=mc2 id=miniClock>${clockText(timerSeconds())}</span></div><button class=mt data-a=timerToggle aria-label="شروع یا توقف">${t.running?'❚❚':'▶'}</button><button class=mx data-a=timerCancel aria-label="لغو">✕</button></div>`}

function render(){if(V==='home'&&TEHRAN_LAST_VIEW!=='home')selectTehranQuote();TEHRAN_LAST_VIEW=V;const r=document.documentElement;S.theme=='auto'?r.removeAttribute('data-ptheme'):r.setAttribute('data-ptheme',S.theme);
if(TSCREEN&&!(S.activeTimer||TIMER_DRAFT))TSCREEN=false;
if(DESK&&!TSCREEN){$('#app').innerHTML=deskV();fxSync();deskTick();wake();return}
if(TSCREEN){$('#app').innerHTML=timerScreenV();timerUpdate();wake();fxSync();return}
relWake();
$('#app').innerHTML=`<div class="wrap${V=='plan'?' wide':''}"><div class="top row"><b class=grow>برنامه‌ی مطالعه</b><span class="muted sm" id=sync>${SYT[SY]}</span></div><main class="${ANIM?'anim':''}">${VIEWS[V]()}</main></div>${miniBar()}<nav>${navH(V)}</nav>${modalH()}`;if(STORAGE_ERR){const se=$('#sync');if(se)se.textContent='ذخیره روی دستگاه ناموفق است'}PERR='';ANIM=false;fxSync();document.body.style.paddingBottom=(S.activeTimer?210:150)+'px';
if(FOCUS_PID){const pid=FOCUS_PID;FOCUS_PID=null;const el=document.querySelector(`.prow[data-pid="${pid}"] .prow-name`);if(el){el.focus();el.select()}}}
function demo(){const mk=(n,col,ts)=>({id:uid(),name:n,color:col,w:3,topics:ts.map((t,i)=>({id:uid(),name:t,w:2,st:i==0?2:i==1?1:0}))}),m=mk('ریاضی',PAL[0],['تابع','مثلثات','حد و پیوستگی']),f=mk('فیزیک',PAL[1],['حرکت‌شناسی','دینامیک','الکتریسیته']),s=mk('شیمی',PAL[2],['ساختار اتم','استوکیومتری','اسید و باز']);S.courses.push(m,f,s);fillParts();const cs=[m,f,s];
S.parts.forEach((a,d)=>[...a].sort((x,y)=>x.s-y.s).forEach((p,i)=>{if(d==6&&i==2)return;const c=cs[(d+i)%3];S.tpl[p.id]={c:c.id,tp:c.topics[(i+d)%3].id,n:''}}))}
const leaveFS=()=>{if(DESK)return;try{if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{})}catch(e){}};
function freeStudyPrompt(){
 const t=today();
 if(S.activeTimer){TSCREEN=true;return render()}
 if(!S.courses.length){V='courses';render();return toast('برای ثبت مطالعهٔ آزاد، ابتدا یک درس اضافه کن.')}
 M={date:t,t:'شروع مطالعه خارج از برنامه',b:'<p class="muted sm">این جلسه به‌صورت پارت مستقل ثبت می‌شود. مشخص کن وارد شاخص بازدهی شود یا فقط در مجموع ساعات مطالعه باقی بماند.</p><label>درس</label><select id="freeCourse" data-a="cchg" data-t="freeTopic">'+S.courses.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join('')+'</select><label>مبحث (اختیاری)</label><select id="freeTopic">'+topicOpts(S.courses[0]?.id||'','')+'</select><label style="margin-top:10px">مدت هدف (دقیقه)</label><input id="freeTarget" type=number min=5 max=600 value=60><label class=chk style="margin-top:12px"><input id="freeInclude" type=checkbox checked> در محاسبهٔ بازدهی روزانه اثر مثبت داشته باشد</label>',s(){
 const include=$('#freeInclude')?.checked,course=$('#freeCourse')?.value||'',target=Math.max(5,Math.min(600,+$('#freeTarget')?.value||60)),id=uid();
 if(include&&!course)return err('برای ورود به شاخص، درس را انتخاب کن.');
 if(include){S.analytics=S.analytics||{schemaVersion:1,formulaVersion:1,plans:{},audit:[],emergencies:[]};S.analytics.plans[t]=Array.isArray(S.analytics.plans[t])?S.analytics.plans[t]:[];S.analytics.plans[t].push({id,name:'مطالعه خارج از برنامه',subjectId:course,plannedMinutes:target,plannedStart:null,actualStart:null,included:true,kind:'unscheduled',status:''})}
 TIMER_DRAFT={date:t,part:id,elapsedSec:0,startedAt:null,running:false,courseId:course,topicId:$('#freeTopic')?.value||'',kind:'free'};TSCREEN=true;return true
 }};render()
}
