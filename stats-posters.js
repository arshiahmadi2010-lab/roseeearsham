/* Statistics posters v2 — distinct layouts, shared audited data model. */
function statsPosterData(from,to){
 if(!isISODate(from)||!isISODate(to)||from>to)throw new Error('بازهٔ تاریخ معتبر نیست.');
 const count=diff(to,from)+1;if(count>366)throw new Error('بازهٔ گزارش حداکثر ۳۶۶ روز است.');
 const cutoff=statsStartDate(),logs=statsLogs().filter(l=>l.date>=from&&l.date<=to&&(+l.min||0)>0);
 const records=statsRecords().filter(r=>r.date>=from&&r.date<=to);
 const entries=S.timeEntries.filter(e=>statsIncludesDate(e.date)&&e.date>=from&&e.date<=to);
 const actualBy={},plannedBy={},days=[];let total=0,planned=0,tests=0,correct=0,wrong=0,blank=0;
 const add=(o,k,v)=>{if(!k||!Number.isFinite(v)||v<=0)return;o[k]=(o[k]||0)+v};
 logs.forEach(l=>add(actualBy,l.c,+l.min||0));
 records.forEach(r=>{tests+=Math.max(0,+r.tests||0);correct+=Math.max(0,+r.correct||0);wrong+=Math.max(0,+r.wrong||0);blank+=Math.max(0,+r.blank||0)});
 for(let d=from;d<=to;d=addD(d,1)){
  const dayLogs=logs.filter(l=>l.date===d),logged=dayLogs.reduce((n,l)=>n+Math.max(0,+l.min||0),0);
  const live=statsIncludesDate(d)&&S.activeTimer&&S.activeTimer.date===d?Math.max(0,timerSeconds()/60):0;
  let liveCourse=null;
  if(live){const p=dayParts(d).find(z=>z.id===S.activeTimer.part),a=p&&asg(d,p);if(a)liveCourse=a}
  const actual=logged+live;
  if(liveCourse){const split=liveCourse.half?.c?2:1;add(actualBy,liveCourse.c,live/split);if(liveCourse.half?.c)add(actualBy,liveCourse.half.c,live/2)}
  const snap=S.analytics?.plans?.[d];let dayPlanned=0,plannedParts=0,completedParts=0;
  if(statsIncludesDate(d)&&Array.isArray(snap)){
   snap.filter(p=>p&&p.subjectId&&p.kind!=='unscheduled'&&!p.deleted&&p.included!==false).forEach(p=>{
    const m=Math.max(0,+p.plannedMinutes||0);dayPlanned+=m;plannedParts++;add(plannedBy,p.subjectId,m);
    if(p.status==='completed')completedParts++;
   });
  }else if(statsIncludesDate(d)){
   const parts=dayParts(d).filter(p=>asg(d,p));
   parts.forEach(p=>{const a=asg(d,p),m=Math.max(0,+p.e-(+p.s||0)),split=a?.half?.c?2:1;dayPlanned+=m;plannedParts++;add(plannedBy,a?.c,m/split);if(a?.half?.c)add(plannedBy,a.half.c,m/2);if(doneLog(d,p.id))completedParts++});
  }
  const dayRecords=records.filter(r=>r.date===d),dayTests=dayRecords.reduce((n,r)=>n+Math.max(0,+r.tests||0),0);
  const dayCorrect=dayRecords.reduce((n,r)=>n+Math.max(0,+r.correct||0),0),dayWrong=dayRecords.reduce((n,r)=>n+Math.max(0,+r.wrong||0),0),dayBlank=dayRecords.reduce((n,r)=>n+Math.max(0,+r.blank||0),0);
  total+=actual;planned+=dayPlanned;
  days.push({date:d,actual,planned:dayPlanned,active:actual>0,plannedParts,completedParts,records:dayRecords.length,tests:dayTests,correct:dayCorrect,wrong:dayWrong,blank:dayBlank});
 }
 const courseIds=new Set([...Object.keys(actualBy),...Object.keys(plannedBy)]);
 const courses=[...courseIds].map(id=>({id,actual:actualBy[id]||0,planned:plannedBy[id]||0})).sort((a,b)=>b.actual-a.actual||b.planned-a.planned);
 const activeDays=days.filter(d=>d.active),eligibleDays=days.filter(d=>!cutoff||d.date>=cutoff).length,bestDay=days.reduce((a,b)=>b.actual>a.actual?b:a,{date:'',actual:0});
 const maxDay=Math.max(1,...days.map(d=>d.actual));
 const weekday=Array.from({length:7},(_,i)=>{const a=days.filter(d=>wd(d.date)===i),sum=a.reduce((n,d)=>n+d.actual,0);return{index:i,days:a.length,actual:sum,avg:a.length?sum/a.length:0,active:a.filter(d=>d.active).length}});
 const sessions=entries.length+records.filter(r=>r.minutes>0).length;
 return{from,to,count,cutoff,total,planned,days,courses,activeDays:activeDays.length,eligibleDays,avgCalendar:eligibleDays?total/eligibleDays:null,avgActive:activeDays.length?total/activeDays.length:null,bestDay,maxDay,tests,correct,wrong,blank,testRate:tests?correct/tests*100:null,records:records.length,sessions,weekday};
}
function statsPosterTheme(){return THC()}
function statsPosterLine(x,y,W,T){x.fillStyle=POSTER_PRINT_MODE?'#d4d4d4':hexA(T.fg,.13);x.fillRect(64,y,W-128,2)}
function statsPosterScopeNote(data){
 if(!data?.cutoff)return '';
 if(data.to<data.cutoff)return ' · پیش از شروع محاسبهٔ آمار';
 if(data.from<data.cutoff)return ' · محاسبه از '+fj(data.cutoff,1);
 return '';
}
function statsPosterTitle(x,W,title,eyebrow,sub,T,data){
 tx(x,eyebrow,W-72,66,{s:18,w:850,c:T.ac,m:W-144});
 tx(x,title,W-72,139,{s:53,w:900,c:T.fg,m:W-144});
 tx(x,sub+statsPosterScopeNote(data),W-72,184,{s:22,w:600,c:T.mu,m:W-144});
}
function statsPosterKpi(x,xx,yy,ww,hh,value,label,T,accent){
 pCard(x,xx,yy,ww,hh,T,.065);tx(x,value,xx+ww/2,yy+hh*.53,{s:32,w:850,c:accent||T.fg,a:'center',m:ww-16});tx(x,label,xx+ww/2,yy+hh*.82,{s:16,w:650,c:T.mu,a:'center',m:ww-14});
}
function statsPosterRing(x,cx,cy,r,items,total,T){
 x.lineWidth=24;x.lineCap='butt';x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.strokeStyle=POSTER_PRINT_MODE?'#e4e4e4':hexA(T.fg,.12);x.stroke();
 if(total<=0)return;
 let a=-Math.PI/2;items.forEach(q=>{if(q.v<=0)return;const next=a+Math.PI*2*q.v/total;x.beginPath();x.arc(cx,cy,r,a,next);x.strokeStyle=POSTER_PRINT_MODE?'#333':q.c;x.stroke();a=next});
}
function statsPosterChartGrid(x,left,top,width,height,max,T,steps=4){
 for(let i=0;i<=steps;i++){const y=top+height-height*i/steps;x.strokeStyle=POSTER_PRINT_MODE?'#ddd':hexA(T.fg,.11);x.lineWidth=1;x.beginPath();x.moveTo(left,y);x.lineTo(left+width,y);x.stroke();tx(x,fmin(max*i/steps),left-10,y+5,{s:13,w:550,c:T.mu,a:'right',m:70})}
}
function statsPosterNoData(x,y,W,T,msg){pCard(x,66,y,W-132,104,T,.035);tx(x,msg,W/2,y+61,{s:22,w:650,c:T.mu,a:'center',m:W-190})}
function statsPosterDay(d,printOnly=false){
 if(!isISODate(d))return toast('تاریخ گزارش معتبر نیست.');
 return statsPosterRenderDaily(d,printOnly);
}
async function statsPosterRenderDaily(d,printOnly=false){
 await fontsReady();POSTER_PRINT_MODE=!!printOnly;
 try{
  const data=statsPosterData(d,d),W=1080,H=1680,[c,x]=cvs(W,H),T=statsPosterTheme(),ink=T.fg,muted=T.mu;
  paintBg(x,W,H,T);statsPosterTitle(x,W,'گزارش روزانه','DAILY SNAPSHOT',fj(d,1)+' · '+DAYS[wd(d)],T,data);
  statsPosterLine(x,218,W,T);
  pCard(x,60,250,W-120,270,T,.105);
  tx(x,'زمان مطالعهٔ واقعی',W-96,307,{s:20,w:700,c:T.mu});
  tx(x,fmin(data.total),W-96,420,{s:88,w:900,c:ink,m:W-230});
  tx(x,'برنامهٔ ثبت‌شده: '+fmin(data.planned),W-96,474,{s:22,w:650,c:T.mu});
  const pct=data.planned?Math.round(data.total/data.planned*100):null;
  const cx=175,cy=390,r=70;x.lineWidth=13;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.strokeStyle=POSTER_PRINT_MODE?'#ddd':hexA(ink,.12);x.stroke();
  if(pct!==null&&data.planned>0){x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,data.total/data.planned));x.strokeStyle=POSTER_PRINT_MODE?'#222':T.ac;x.lineWidth=13;x.lineCap='round';x.stroke()}
  tx(x,pct===null?'—':fa(pct)+'٪',cx,cy+9,{s:30,w:900,c:ink,a:'center'});tx(x,'تحقق هدف',cx,cy+105,{s:17,w:650,c:muted,a:'center'});
  statsPosterKpi(x,60,545,300,112,data.eligibleDays?fa(data.activeDays)+' روز':'—','روز فعال',T);
  statsPosterKpi(x,390,545,300,112,fa(data.records),'جلسهٔ آموزشی',T);
  statsPosterKpi(x,720,545,300,112,fa(data.tests),'تست ثبت‌شده',T);
  tx(x,'ترکیب زمان مطالعه',W-72,735,{s:29,w:850,c:ink});
  const known=data.courses.filter(q=>q.actual>0),rows=known.slice(0,5).map(q=>({...q,label:cname(q.id),color:ccol(q.id)})),rest=known.slice(6).reduce((n,q)=>n+q.actual,0),unassigned=Math.max(0,data.total-known.reduce((n,q)=>n+q.actual,0));
  if(rest>0)rows.push({id:'__other',actual:rest,label:'سایر درس‌ها',color:T.a2});
  if(unassigned>0)rows.push({id:'__unassigned',actual:unassigned,label:'بدون انتساب به درس',color:T.mu});
  const sum=data.total;
  if(!sum)statsPosterNoData(x,770,W,T,'برای این روز زمان مطالعهٔ ثبت‌شده‌ای وجود ندارد.');
  else{
   statsPosterRing(x,260,1010,118,rows.map(q=>({v:q.actual,c:q.color})),sum,T);
   tx(x,fmin(sum),260,1000,{s:27,w:850,c:ink,a:'center'});tx(x,'کل زمان روز',260,1040,{s:15,w:600,c:muted,a:'center'});
   rows.forEach((q,i)=>{const yy=805+i*53,col=POSTER_PRINT_MODE?'#333':q.color;x.beginPath();x.arc(505,yy-6,7,0,Math.PI*2);x.fillStyle=col;x.fill();tx(x,q.label,W-90,yy,{s:19,w:750,c:ink,m:330});tx(x,fmin(q.actual),155,yy,{s:18,w:700,c:muted,a:'left'});tx(x,sum?fa(Math.round(q.actual/sum*100))+'٪':'—',270,yy,{s:16,w:700,c:col,a:'left'})});
  }
  statsPosterLine(x,1190,W,T);
  tx(x,'ثبت‌های تمرین و تست',W-72,1250,{s:27,w:850,c:ink});
  statsPosterKpi(x,60,1280,300,118,fa(data.correct),'پاسخ درست',T);
  statsPosterKpi(x,390,1280,300,118,fa(data.wrong),'پاسخ غلط',T);
  statsPosterKpi(x,720,1280,300,118,fa(data.blank),'بدون پاسخ',T);
  tx(x,data.tests?'درصد پاسخ درست: '+fa(Math.round(data.correct/data.tests*100))+'٪':'در این روز تستی ثبت نشده است',W/2,1480,{s:20,w:700,c:muted,a:'center'});
  pFooter(x,W,H,T);showImage(c,'stats-daily-'+d+'.png',false,printOnly,()=>statsPosterRenderDaily(d,true));
 }finally{POSTER_PRINT_MODE=false}
}
async function statsPosterWeek(printOnly=false){
 const end=today(),start=addD(end,-wd(end)),to=addD(start,6);return statsPosterRenderWeek(start,to,printOnly);
}
async function statsPosterRenderWeek(from,to,printOnly=false){
 await fontsReady();POSTER_PRINT_MODE=!!printOnly;
 try{
  const data=statsPosterData(from,to),W=1080,H=1820,[c,x]=cvs(W,H),T=statsPosterTheme();
  paintBg(x,W,H,T);statsPosterTitle(x,W,'گزارش هفتگی','WEEKLY RHYTHM',fj(from,1)+' تا '+fj(to,1),T,data);statsPosterLine(x,218,W,T);
  const observedDays=data.days.filter(d=>d.date<=today()&&(!data.cutoff||d.date>=data.cutoff)).length,activePct=observedDays?Math.round(data.activeDays/observedDays*100):null,avgObserved=observedDays?data.total/observedDays:null;
  statsPosterKpi(x,60,252,300,125,(observedDays?fa(data.activeDays)+' از '+fa(observedDays):'—'),'روزهای فعال',T,T.ac);
  statsPosterKpi(x,390,252,300,125,(avgObserved===null?'—':fmin(avgObserved)),'میانگین روزهای سپری‌شده',T);
  statsPosterKpi(x,720,252,300,125,(activePct===null?'—':fa(activePct)+'٪'),'ثبات تا امروز',T);
  tx(x,'نمودار روزبه‌روز · برنامه در برابر مطالعه',W-72,455,{s:28,w:850,c:T.fg});
  const top=510,left=110,chartW=850,chartH=360,max=Math.max(60,...data.days.map(d=>Math.max(d.actual,d.planned)));
  statsPosterChartGrid(x,left,top,chartW,chartH,max,T,4);
  const slot=chartW/7,bw=26;
  data.days.forEach((d,i)=>{const mid=left+slot*(i+.5),ph=d.planned/max*chartH,ah=d.actual/max*chartH;
   if(d.planned>0){rr(x,mid-bw-4,top+chartH-ph,bw,Math.max(2,ph),7);x.fillStyle=POSTER_PRINT_MODE?'#aaa':hexA(T.ac,.42);x.fill()}
   if(d.actual>0){rr(x,mid+4,top+chartH-ah,bw,Math.max(2,ah),7);x.fillStyle=POSTER_PRINT_MODE?'#222':T.ac;x.fill()}
   tx(x,DAYS[wd(d.date)],mid,top+chartH+34,{s:15,w:650,c:T.mu,a:'center',m:slot-3});
   tx(x,d.actual?fmin(d.actual):'۰',mid,top+chartH+61,{s:14,w:700,c:T.fg,a:'center',m:slot-3});
  });
  tx(x,'برنامه',W-110,top+12,{s:15,w:650,c:T.mu});tx(x,'واقعی',W-110,top+39,{s:15,w:650,c:T.ac});
  statsPosterLine(x,1000,W,T);
  tx(x,'رتبه‌بندی درس‌ها',W-72,1060,{s:28,w:850,c:T.fg});
  const rows=data.courses.filter(q=>q.actual>0).slice(0,6),mx=Math.max(1,...rows.map(q=>q.actual));
  if(!rows.length)statsPosterNoData(x,1090,W,T,'در این هفته زمان مطالعه‌ای ثبت نشده است.');
  else rows.forEach((q,i)=>{const yy=1110+i*72;pCard(x,65,yy,W-130,58,T,.04);tx(x,cname(q.id),W-95,yy+25,{s:19,w:750,c:T.fg,m:350});tx(x,fmin(q.actual),105,yy+25,{s:17,w:700,c:T.mu,a:'left'});pBar(x,105,yy+39,430,7,q.actual/mx,ccol(q.id),T)});
  const best=data.bestDay.actual?DAYS[wd(data.bestDay.date)]+' · '+fj(data.bestDay.date,1)+' · '+fmin(data.bestDay.actual):'هنوز روز برتر ثبت نشده';
  pCard(x,65,1580,W-130,74,T,.07);tx(x,'بیشترین زمان مطالعه: '+best,W/2,1627,{s:19,w:750,c:T.fg,a:'center',m:W-180});
  pFooter(x,W,H,T);showImage(c,'stats-week-'+from+'.png',false,printOnly,()=>statsPosterRenderWeek(from,to,true));
 }finally{POSTER_PRINT_MODE=false}
}
async function statsPosterMonth(printOnly=false){
 const [y,m]=J(today());return statsPosterRenderMonth(+D.y||y,+D.m||m,printOnly);
}
async function statsPosterRenderMonth(y,m,printOnly=false){
 const from=isoJ(y,m,1),to=isoJ(y,m,jml(y,m));await fontsReady();POSTER_PRINT_MODE=!!printOnly;
 try{
  const data=statsPosterData(from,to),W=1080,H=1900,[c,x]=cvs(W,H),T=statsPosterTheme(),daysInMonth=jml(y,m),offset=wd(from),max=Math.max(1,...data.days.map(d=>d.actual));
  paintBg(x,W,H,T);statsPosterTitle(x,W,'نقشهٔ مطالعهٔ ماه','MONTHLY ACTIVITY MAP',MONTHS[m-1]+' '+fa(y)+' · '+fj(from,1)+' تا '+fj(to,1),T,data);statsPosterLine(x,218,W,T);
  statsPosterKpi(x,60,252,300,122,fmin(data.total),'مجموع مطالعه',T,T.ac);
  statsPosterKpi(x,390,252,300,122,(data.eligibleDays?fa(data.activeDays):'—'),'روز فعال',T);
  statsPosterKpi(x,720,252,300,122,(data.avgActive===null?'—':fmin(data.avgActive)),'میانگین روز فعال',T);
  tx(x,'تقویم شدت مطالعه',W-72,460,{s:29,w:850,c:T.fg});
  const gx=76,gy=510,gap=8,cellW=128,cellH=88;
  DAYS.forEach((name,i)=>tx(x,name,gx+i*(cellW+gap)+cellW/2,gy,{s:15,w:650,c:T.mu,a:'center',m:cellW}));
  const rows=Math.ceil((offset+daysInMonth)/7);
  for(let day=1;day<=daysInMonth;day++){
   const ix=offset+day-1,col=ix%7,row=Math.floor(ix/7),d=data.days[day-1],ratio=d.actual/max,xx=gx+col*(cellW+gap),yy=gy+24+row*(cellH+gap);
   pCard(x,xx,yy,cellW,cellH,T,.025);
   rr(x,xx+5,yy+5,cellW-10,cellH-10,13);x.fillStyle=POSTER_PRINT_MODE?'#eee':hexA(T.ac,.08+.65*ratio);x.fill();
   tx(x,fa(day),xx+cellW-13,yy+31,{s:20,w:850,c:T.fg});
   tx(x,d.actual?fmin(d.actual):'—',xx+cellW/2,yy+65,{s:15,w:650,c:T.mu,a:'center',m:cellW-12});
  }
  const calBottom=gy+24+rows*(cellH+gap)+12;
  statsPosterLine(x,calBottom,W,T);
  tx(x,'مقایسهٔ هفته‌های ماه',W-72,calBottom+58,{s:27,w:850,c:T.fg});
  const weekTotals=Array.from({length:rows},(_,i)=>{const part=data.days.filter((d,j)=>Math.floor((offset+j)/7)===i);return{label:'هفتهٔ '+fa(i+1),actual:part.reduce((n,d)=>n+d.actual,0),planned:part.reduce((n,d)=>n+d.planned,0)}});
  const maxWeek=Math.max(1,...weekTotals.map(q=>Math.max(q.actual,q.planned)));
  weekTotals.forEach((q,i)=>{const yy=calBottom+100+i*70;pCard(x,65,yy,W-130,56,T,.035);tx(x,q.label,W-92,yy+24,{s:17,w:700,c:T.fg});tx(x,fmin(q.actual),105,yy+24,{s:16,w:650,c:T.mu,a:'left'});pBar(x,105,yy+40,470,7,q.actual/maxWeek,T.ac,T);pBar(x,600,yy+40,320,7,q.planned/maxWeek,T.mu,T)});
  const footerY=Math.max(1600,calBottom+100+weekTotals.length*70+20);
  tx(x,'روز با بیشترین مطالعه',W-72,footerY+30,{s:19,w:700,c:T.mu});
  tx(x,data.bestDay.actual?DAYS[wd(data.bestDay.date)]+' · '+fj(data.bestDay.date,1)+' · '+fmin(data.bestDay.actual):'هنوز روز برتری ثبت نشده',W-72,footerY+75,{s:28,w:850,c:T.fg});
  pFooter(x,W,H,T);showImage(c,'stats-month-'+y+'-'+p2(m)+'.png',false,printOnly,()=>statsPosterRenderMonth(y,m,true));
 }finally{POSTER_PRINT_MODE=false}
}
async function statsPosterYear(printOnly=false){
 const [y]=J(today());return statsPosterRenderYear(+D.y||PYr||y,printOnly);
}
async function statsPosterRenderYear(y,printOnly=false){
 const from=isoJ(y,1,1),to=isoJ(y,12,jml(y,12));await fontsReady();POSTER_PRINT_MODE=!!printOnly;
 try{
  const data=statsPosterData(from,to),W=1080,H=2050,[c,x]=cvs(W,H),T=statsPosterTheme();
  const months=Array.from({length:12},(_,i)=>{const a=isoJ(y,i+1,1),b=isoJ(y,i+1,jml(y,i+1)),part=data.days.filter(d=>d.date>=a&&d.date<=b);return{m:i+1,actual:part.reduce((n,d)=>n+d.actual,0),planned:part.reduce((n,d)=>n+d.planned,0),active:part.filter(d=>d.active).length}});
  paintBg(x,W,H,T);statsPosterTitle(x,W,'مرور سالانه','YEAR IN REVIEW','سال '+fa(y)+' · روند دوازده‌ماههٔ مطالعه',T,data);statsPosterLine(x,218,W,T);
  statsPosterKpi(x,60,252,300,122,fmin(data.total),'مجموع مطالعهٔ سال',T,T.ac);
  statsPosterKpi(x,390,252,300,122,(data.eligibleDays?fa(data.activeDays):'—'),'روز فعال',T);
  statsPosterKpi(x,720,252,300,122,(data.eligibleDays?fa(months.filter(q=>q.actual>0).length)+' از ۱۲':'—'),'ماه‌های فعال',T);
  tx(x,'روند ماهانهٔ مطالعه',W-72,465,{s:29,w:850,c:T.fg});
  const left=120,top=530,chartW=830,chartH=410,max=Math.max(60,...months.map(q=>Math.max(q.actual,q.planned)));
  statsPosterChartGrid(x,left,top,chartW,chartH,max,T,4);
  const points=[];months.forEach((q,i)=>{const px=left+(chartW/11)*i,py=top+chartH-q.actual/max*chartH;points.push([px,py]);const ph=q.planned/max*chartH;if(q.planned>0){rr(x,px-13,top+chartH-ph,26,Math.max(2,ph),7);x.fillStyle=POSTER_PRINT_MODE?'#bbb':hexA(T.mu,.42);x.fill()}tx(x,MONTHS[i].slice(0,3),px,top+chartH+30,{s:13,w:600,c:T.mu,a:'center',m:chartW/11+8})});
  if(points.length){x.beginPath();points.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.strokeStyle=POSTER_PRINT_MODE?'#222':T.ac;x.lineWidth=5;x.lineJoin='round';x.stroke();points.forEach(p=>{x.beginPath();x.arc(p[0],p[1],7,0,Math.PI*2);x.fillStyle=POSTER_PRINT_MODE?'#222':T.ac;x.fill()})}
  statsPosterLine(x,1010,W,T);
  tx(x,'جزئیات دوازده ماه',W-72,1070,{s:28,w:850,c:T.fg});
  const mx=Math.max(1,...months.map(q=>q.actual));
  months.forEach((q,i)=>{const col=i%2,row=Math.floor(i/2),xx=65+col*490,yy=1110+row*104;pCard(x,xx,yy,460,86,T,.045);tx(x,MONTHS[i],xx+430,yy+31,{s:19,w:800,c:T.fg});tx(x,fmin(q.actual),xx+25,yy+31,{s:17,w:700,c:T.mu,a:'left'});pBar(x,xx+25,yy+55,410,8,q.actual/mx,T.ac,T);tx(x,fa(q.active)+' روز فعال',xx+25,yy+78,{s:13,w:600,c:T.mu,a:'left'})});
  const topCourses=data.courses.filter(q=>q.actual>0).slice(0,4),cy=1770;
  if(topCourses.length){tx(x,'درس‌های با بیشترین زمان مطالعه',W-72,cy,{s:20,w:750,c:T.mu});tx(x,topCourses.map(q=>cname(q.id)).join('  ·  '),W-72,cy+38,{s:17,w:700,c:T.fg,m:W-144})}
  pFooter(x,W,H,T);showImage(c,'stats-year-'+y+'.png',false,printOnly,()=>statsPosterRenderYear(y,true));
 }finally{POSTER_PRINT_MODE=false}
}
async function statsPosterRange(from,to,printOnly=false){
 if(!isISODate(from)||!isISODate(to)||from>to)return toast('بازهٔ تاریخ معتبر نیست.');
 return statsPosterRenderRange(from,to,printOnly);
}
async function statsPosterRenderRange(from,to,printOnly=false){
 const data=statsPosterData(from,to),length=data.count,prevFrom=addD(from,-length),prevTo=addD(from,-1),previous=statsPosterData(prevFrom,prevTo);
 await fontsReady();POSTER_PRINT_MODE=!!printOnly;
 try{
  const W=1080,H=1820,[c,x]=cvs(W,H),T=statsPosterTheme(),delta=previous.total>0?(data.total-previous.total)/previous.total*100:null;
  paintBg(x,W,H,T);statsPosterTitle(x,W,'تحلیل بازهٔ انتخابی','CUSTOM PERIOD ANALYSIS',fj(from,1)+' تا '+fj(to,1)+' · '+fa(length)+' روز',T,data);statsPosterLine(x,218,W,T);
  statsPosterKpi(x,60,252,300,122,fmin(data.total),'مطالعهٔ این بازه',T,T.ac);
  statsPosterKpi(x,390,252,300,122,fmin(previous.total),'بازهٔ قبلی هم‌اندازه',T);
  statsPosterKpi(x,720,252,300,122,delta===null?'—':(delta>0?'+':'')+fa(Math.round(delta))+'٪','تغییر نسبت به قبل',T,delta===null?T.fg:delta>=0?'#35b887':'#e17b73');
  tx(x,'مقایسهٔ روند روزانه',W-72,465,{s:28,w:850,c:T.fg});
  const buckets=[],step=Math.max(1,Math.ceil(length/12));
  for(let i=0;i<length;i+=step){const part=data.days.slice(i,i+step);buckets.push({start:part[0].date,end:part[part.length-1].date,actual:part.reduce((n,d)=>n+d.actual,0),planned:part.reduce((n,d)=>n+d.planned,0)})}
  const left=130,top=530,chartW=800,chartH=370,max=Math.max(60,...buckets.map(q=>Math.max(q.actual,q.planned)));
  statsPosterChartGrid(x,left,top,chartW,chartH,max,T,4);
  buckets.forEach((q,i)=>{const slot=chartW/buckets.length,px=left+slot*(i+.5),h=q.actual/max*chartH;if(q.actual>0){rr(x,px-14,top+chartH-h,28,Math.max(2,h),7);x.fillStyle=POSTER_PRINT_MODE?'#222':T.ac;x.fill()}tx(x,q.start===q.end?fj(q.start,1):fj(q.start,1)+'–'+fj(q.end,1),px,top+chartH+28,{s:12,w:600,c:T.mu,a:'center',m:slot-2})});
  statsPosterLine(x,970,W,T);
  tx(x,'توزیع زمان بر اساس درس',W-72,1030,{s:28,w:850,c:T.fg});
  const rows=data.courses.filter(q=>q.actual>0).slice(0,7),mx=Math.max(1,...rows.map(q=>q.actual));
  if(!rows.length)statsPosterNoData(x,1060,W,T,'در بازهٔ انتخاب‌شده مطالعه‌ای ثبت نشده است.');
  else rows.forEach((q,i)=>{const yy=1080+i*66;pCard(x,65,yy,W-130,52,T,.04);tx(x,cname(q.id),W-95,yy+24,{s:18,w:750,c:T.fg,m:340});tx(x,fmin(q.actual),105,yy+24,{s:16,w:650,c:T.mu,a:'left'});pBar(x,105,yy+38,470,7,q.actual/mx,ccol(q.id),T)});
  const tail=1080+Math.max(1,rows.length)*66+28;
  pCard(x,65,tail,W-130,110,T,.065);
  const rate=data.planned?Math.round(data.total/data.planned*100):null;
  tx(x,'میانگین هر روز تقویمی',W-100,tail+39,{s:17,w:650,c:T.mu});
  tx(x,data.avgCalendar===null?'—':fmin(data.avgCalendar),W-100,tail+78,{s:26,w:850,c:T.fg});
  tx(x,'تحقق برنامه',430,tail+39,{s:17,w:650,c:T.mu});
  tx(x,rate===null?'بدون هدف':fa(rate)+'٪',430,tail+78,{s:26,w:850,c:T.fg});
  tx(x,'روزهای فعال',130,tail+39,{s:17,w:650,c:T.mu});
  tx(x,data.eligibleDays?fa(data.activeDays)+' / '+fa(data.eligibleDays):'—',130,tail+78,{s:26,w:850,c:T.fg});
  pFooter(x,W,H,T);showImage(c,'stats-range-'+from+'-'+to+'.png',false,printOnly,()=>statsPosterRenderRange(from,to,true));
 }finally{POSTER_PRINT_MODE=false}
}
