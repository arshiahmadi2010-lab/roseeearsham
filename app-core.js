

document.documentElement.lang='fa';document.documentElement.dir='rtl';
//<dates
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const fn=n=>fa(n).replace('.','٫');
const DAYS=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'],DS=['ش','ی','د','س','چ','پ','ج'];
const MONTHS=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
function g2j(gy,gm,gd){const m=[0,31,59,90,120,151,181,212,243,273,304,334],y2=gm>2?gy+1:gy;let days=355666+365*gy+~~((y2+3)/4)-~~((y2+99)/100)+~~((y2+399)/400)+gd+m[gm-1];let jy=-1595+33*~~(days/12053);days%=12053;jy+=4*~~(days/1461);days%=1461;if(days>365){jy+=~~((days-1)/365);days=(days-1)%365}const jm=days<186?1+~~(days/31):7+~~((days-186)/30),jd=1+(days<186?days%31:(days-186)%30);return[jy,jm,jd]}
function j2g(jy,jm,jd){jy+=1595;let days=-355668+365*jy+~~(jy/33)*8+~~(((jy%33)+3)/4)+jd+(jm<7?(jm-1)*31:(jm-7)*30+186);let gy=400*~~(days/146097);days%=146097;if(days>36524){gy+=100*~~(--days/36524);days%=36524;if(days>=365)days++}gy+=4*~~(days/1461);days%=1461;if(days>365){gy+=~~((days-1)/365);days=(days-1)%365}let gd=days+1;const a=[0,31,(gy%4==0&&gy%100!=0)||gy%400==0?29:28,31,30,31,30,31,31,30,31,30,31];let gm;for(gm=0;gm<13;gm++){if(gd<=a[gm])break;gd-=a[gm]}return[gy,gm,gd]}
const p2=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>iso(new Date());
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((parse(a)-parse(b))/864e5);
const wd=s=>(parse(s).getDay()+1)%7;
const J=s=>{const d=parse(s);return g2j(d.getFullYear(),d.getMonth()+1,d.getDate())};
const fj=(s,y)=>{const[a,b,c]=J(s);return fa(c)+' '+MONTHS[b-1]+(y?' '+fa(a):'')};
//>
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const fmin=m=>{m=Math.round(m);const h=~~(m/60),r=m%60;return h?fa(h)+' ساعت'+(r?' و '+fa(r)+' دقیقه':''):fa(r)+' دقیقه'};
const fsec=s=>s>0&&s<60?fa(Math.round(s))+' ثانیه':fmin(Math.round(s/60));
const fh=m=>fa((m/60).toFixed(1).replace(/\.0$/,'')).replace('.','٫');
const ftime=m=>fa(p2(~~(m/60))+':'+p2(m%60)),tm=m=>p2(~~(m/60))+':'+p2(m%60);
const PAL=['#2f9e8f','#e07a5f','#5b7fd1','#c2569b','#d4a017','#6c9a3c','#8e6bd1','#d9534f','#3aa0c8','#7a8591'];
const KEY='planner-v1';
const DEFAULT_CLASS_LINKS="ویدیو آفلاین جلسه دهم مختص رشته ریاضی\nhttps://stream.alphaschool.ir/k3gcsz8zyw2p/iframe\n\nجلسه 14\nhttps://stream.alphaschool.ir/i723ttbhrfwl/iframe\nhttps://stream.alphaschool.ir/j5uidks9dpm/iframe\n\nجلسه 15\nhttps://stream.alphaschool.ir/d8asvdbbjkjf/iframe\n\nجلسه 16\nhttps://stream.alphaschool.ir/82bkpwlk0eaw/iframe\nhttps://stream.alphaschool.ir/cnwoecsvnjbf/iframe\n\nجلسه 17\nhttps://stream.alphaschool.ir/uhlijh3u7zce/iframe\nhttps://stream.alphaschool.ir/yahpy3y0ws7c/iframe\n\nجلسه 18\nhttps://stream.alphaschool.ir/8lbk2xm0zxzb/iframe\nhttps://stream.alphaschool.ir/dnughg3zkfi5/iframe\n\nجلسه 19\nhttps://stream.alphaschool.ir/eu7nfqh5cnoa/iframe\nhttps://stream.alphaschool.ir/msyih5ti7ze1/iframe\n\nویدیو آفلاین جلسه یازدهم مختص رشته ریاضی\nhttps://stream.alphaschool.ir/p5aavdh7ocug/iframe\n\nجلسه 20\nhttps://stream.alphaschool.ir/8chpv0xliqlp/iframe\nhttps://stream.alphaschool.ir/kn9shm6ymhat/iframe\n\nویدیو آفلاین جلسه دوازدهم مختص رشته ریاضی\nhttps://stream.alphaschool.ir/cmtavwlffomh/iframe\n\nجلسه 21\nhttps://stream.alphaschool.ir/aqxitcm5p4z4/iframe\nhttps://stream.alphaschool.ir/rpsmwt2chfuv/iframe\n\nجلسه 22\nhttps://stream.alphaschool.ir/l1xrl1ibt2or/iframe\nhttps://stream.alphaschool.ir/vd0skfem5qxq/iframe\n\nجلسه 23\nhttps://stream.alphaschool.ir/5xp55qiu7go1/iframe\nhttps://stream.alphaschool.ir/qwy8wrfrkoc8/iframe\n\nجلسه 24\nhttps://stream.alphaschool.ir/f5ys5shst2vs/iframe\nhttps://stream.alphaschool.ir/jugetxgwrc3a/iframe";
function blank(){return{ts:0,theme:'batman',goal:4,mg:0,yg:0,courses:[],parts:[[],[],[],[],[],[],[]],legacyParts:[[],[],[],[],[],[],[]],dayPlans:{},planMode:2,planCutover:'',tpl:{},ov:{},logs:[],timeEntries:[],activeTimer:null,analytics:{schemaVersion:1,formulaVersion:1,plans:{},audit:[],emergencies:[]},timerBg:'',timerDim:48,deskFace:0,fx:true,prefs:{density:'comfortable',fontScale:100,defaultPart:90,statsStartDate:'',homeWidgets:['focus','progress','summary','shortcuts'],homeOrder:['overview','summary','content'],focusUI:false},studyRecords:[],exams:[],tasks:[],resources:[],reviews:[],milestones:[],targets:[],goals:[],backlog:[],assistantMessages:[],quizSessions:[],quizActiveId:'',classLinksMathText:DEFAULT_CLASS_LINKS,classLinksChemText:'',courseStrategies:[],monthlyGoals:[],strategy:{goal:'',method:'',review:'',examPlan:'',notes:''}}}
/* اعتبارسنجی داده‌ها (برای جلوگیری از تزریق HTML از بکاپ دستکاری‌شده و خراب‌شدن ساختار) */
const OKID=x=>typeof x==='string'&&/^[\w-]{1,40}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const isISODate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x+'T00:00:00Z'));
const OKDATE=isISODate;
const OKCOL=x=>typeof x==='string'&&/^#[0-9a-f]{3,8}$/i.test(x);
const cut=(x,n)=>String(x==null?'':x).slice(0,n);
function clean(s){
const arr=a=>Array.isArray(a)?a:[],fin=x=>x!=null&&x!==''&&Number.isFinite(+x);
s.goal=Math.max(.5,Math.min(24,+s.goal||4));s.deskFace=[0,1,2].includes(+s.deskFace)?+s.deskFace:0;s.fx=s.fx!==false;s.prefs=s.prefs&&typeof s.prefs==='object'?s.prefs:{};s.prefs={density:['compact','comfortable','spacious'].includes(s.prefs.density)?s.prefs.density:'comfortable',fontScale:Math.max(90,Math.min(115,+s.prefs.fontScale||100)),defaultPart:[45,60,75,90,120,150,180].includes(+s.prefs.defaultPart)?+s.prefs.defaultPart:90,defaultBreak:[0,5,10,15,20,30,45].includes(+s.prefs.defaultBreak)?+s.prefs.defaultBreak:15,partTemplateText:cut(s.prefs.partTemplateText,6000),statsStartDate:OKDATE(s.prefs.statsStartDate)?s.prefs.statsStartDate:'',homeWidgets:Array.isArray(s.prefs.homeWidgets)?[...new Set(s.prefs.homeWidgets.filter(x=>['focus','progress','summary','shortcuts'].includes(x)))]:['focus','progress','summary','shortcuts'],homeOrder:Array.isArray(s.prefs.homeOrder)?[...new Set(s.prefs.homeOrder.filter(x=>['overview','summary','content'].includes(x)))]:['overview','summary','content'],focusUI:!!s.prefs.focusUI};s.prefs.homeOrder=['overview','summary','content'].filter(x=>s.prefs.homeOrder.includes(x));['overview','summary','content'].forEach(x=>{if(!s.prefs.homeOrder.includes(x))s.prefs.homeOrder.push(x)});s.timerDim=Math.max(15,Math.min(85,fin(s.timerDim)?+s.timerDim:48));
s.courses=arr(s.courses).filter(c=>c&&OKID(c.id)).map(c=>({id:c.id,name:cut(c.name,100),color:OKCOL(c.color)?c.color:'#7a8591',w:+c.w||3,ic:cut(c.ic,8).replace(/[<>&"'`]/g,''),topics:arr(c.topics).filter(t=>t&&OKID(t.id)).map(t=>({id:t.id,name:cut(t.name,200),w:[1,2,3].includes(+t.w)?+t.w:2,st:[0,1,2].includes(+t.st)?+t.st:0}))}));
s.parts=s.parts.map(a=>arr(a).filter(p=>p&&OKID(p.id)&&fin(p.s)&&fin(p.e)&&+p.s>=0&&+p.e<=1440&&+p.e>+p.s).map(p=>({id:p.id,name:cut(p.name,60),s:+p.s,e:+p.e})));s.legacyParts=(Array.isArray(s.legacyParts)?s.legacyParts:s.parts).map(a=>arr(a).filter(p=>p&&OKID(p.id)&&fin(p.s)&&fin(p.e)&&+p.s>=0&&+p.e<=1440&&+p.e>+p.s).map(p=>({id:p.id,name:cut(p.name,60),s:+p.s,e:+p.e})));s.dayPlans=s.dayPlans&&typeof s.dayPlans==='object'&&!Array.isArray(s.dayPlans)?s.dayPlans:{};Object.keys(s.dayPlans).forEach(d=>{if(!OKDATE(d)||!Array.isArray(s.dayPlans[d])){delete s.dayPlans[d];return}s.dayPlans[d]=s.dayPlans[d].filter(p=>p&&OKID(p.id)&&fin(p.s)&&fin(p.e)&&+p.s>=0&&+p.e<=1440&&+p.e>+p.s).map(p=>({id:p.id,name:cut(p.name,60),s:+p.s,e:+p.e}))});s.planMode=+s.planMode===2?2:0;s.planCutover=OKDATE(s.planCutover)?s.planCutover:'';
const pids=new Set([...s.parts.flat(),...s.legacyParts.flat(),...Object.values(s.dayPlans).flat()].map(p=>p.id)),cids=new Set(s.courses.map(c=>c.id)),as=v=>{const out={c:v.c,tp:OKID(v.tp)?v.tp:'',n:cut(v.n,300)};if(v.half&&typeof v.half==='object'&&cids.has(v.half.c)&&v.half.c!==v.c)out.half={c:v.half.c,tp:OKID(v.half.tp)?v.half.tp:'',n:cut(v.half.n,300)};return out};
const tpl={};Object.keys(s.tpl||{}).forEach(k=>{const v=s.tpl[k];if(pids.has(k)&&v&&cids.has(v.c))tpl[k]=as(v)});s.tpl=tpl;
const ov={};Object.keys(s.ov||{}).forEach(k=>{const[d,p]=k.split('|');if(!OKDATE(d)||!pids.has(p))return;const v=s.ov[k];ov[k]=v&&cids.has(v.c)?as(v):0});s.ov=ov;
s.logs=arr(s.logs).filter(l=>l&&OKID(l.id)&&OKDATE(l.date)&&fin(l.min)&&+l.min>=0).map(l=>{const o={id:l.id,date:l.date,c:OKID(l.c)?l.c:'',tp:OKID(l.tp)?l.tp:'',min:+l.min,src:cut(l.src,20)};if(OKID(l.part))o.part=l.part;if(fin(l.h))o.h=+l.h;if(l.mode==='actual'||l.mode==='full')o.mode=l.mode;return o});
s.timeEntries=arr(s.timeEntries).filter(x=>x&&OKID(x.id)&&OKDATE(x.date)&&OKID(x.part)&&fin(x.seconds)&&+x.seconds>0).map(x=>({id:x.id,date:x.date,part:x.part,seconds:+x.seconds,method:x.method=='timer'?'timer':'manual',createdAt:+x.createdAt||0,logId:OKID(x.logId)?x.logId:''}));
const t=s.activeTimer;
if(t&&OKID(t.part)&&OKDATE(t.date)){const sa=fin(t.startedAt)&&+t.startedAt>0?+t.startedAt:null;s.activeTimer={date:t.date,part:t.part,elapsedSec:Math.max(0,+t.elapsedSec||0),startedAt:t.running&&sa?sa:null,running:!!t.running&&!!sa,h:fin(t.h)?+t.h:null}}else s.activeTimer=null;
s.analytics=s.analytics&&typeof s.analytics==='object'?s.analytics:{schemaVersion:1,formulaVersion:1,plans:{},audit:[]};s.analytics.schemaVersion=1;s.analytics.formulaVersion=1;s.analytics.plans=s.analytics.plans&&typeof s.analytics.plans==='object'?s.analytics.plans:{};s.analytics.audit=Array.isArray(s.analytics.audit)?s.analytics.audit.slice(-500):[];s.analytics.emergencies=Array.isArray(s.analytics.emergencies)?s.analytics.emergencies.slice(-100).map(e=>({id:OKID(e.id)?e.id:'',from:OKDATE(e.from)?e.from:'',to:OKDATE(e.to)?e.to:'',reason:cut(e.reason,200),createdAt:+e.createdAt||0,canceledAt:+e.canceledAt||0,parts:Array.isArray(e.parts)?e.parts.filter(p=>p&&OKDATE(p.date)&&OKID(p.partId)).map(p=>({date:p.date,partId:p.partId,...(typeof p.wasIncluded==='boolean'?{wasIncluded:p.wasIncluded}:{})})):[]})).filter(e=>e.id&&e.from&&e.to):[];Object.keys(s.analytics.plans).forEach(d=>{if(!isISODate(d)||!Array.isArray(s.analytics.plans[d])){delete s.analytics.plans[d];return}s.analytics.plans[d]=s.analytics.plans[d].filter(p=>p&&OKID(p.id)).map(p=>({id:p.id,name:cut(p.name,60),subjectId:OKID(p.subjectId)?p.subjectId:'',plannedMinutes:Math.max(0,Math.min(1440,+p.plannedMinutes||0)),plannedStart:fin(p.plannedStart)?+p.plannedStart:null,actualStart:fin(p.actualStart)?+p.actualStart:null,included:p.included!==false,emergencyId:OKID(p.emergencyId)?p.emergencyId:'',kind:p.kind==='unscheduled'?'unscheduled':'scheduled',deleted:!!p.deleted,reconstructed:!!p.reconstructed||s.analytics.audit.some(e=>e&&e.type==='historical-snapshot-backfilled'&&e.date===d),lastProposed:p.lastProposed&&typeof p.lastProposed==='object'?{name:cut(p.lastProposed.name,60),plannedMinutes:+p.lastProposed.plannedMinutes||0,plannedStart:fin(p.lastProposed.plannedStart)?+p.lastProposed.plannedStart:null}:null,status:['completed','partial'].includes(p.status)?p.status:''}))});s.timerBg=typeof s.timerBg==='string'&&/^data:image\/(?:png|jpeg|webp);base64,/i.test(s.timerBg)?s.timerBg:'';
s.studyRecords=arr(s.studyRecords).filter(x=>x&&OKID(x.id)&&OKDATE(x.date)).map(x=>({id:x.id,date:x.date,courseId:OKID(x.courseId)?x.courseId:'',topicId:OKID(x.topicId)?x.topicId:'',method:['learn','textbook','test','review','summary','homework'].includes(x.method)?x.method:'textbook',minutes:Math.max(0,Math.min(1440,+x.minutes||0)),tests:Math.max(0,Math.min(10000,+x.tests||0)),correct:Math.max(0,Math.min(10000,+x.correct||0)),wrong:Math.max(0,Math.min(10000,+x.wrong||0)),blank:Math.max(0,Math.min(10000,+x.blank||0)),note:cut(x.note,1000),logId:OKID(x.logId)?x.logId:''}));s.exams=arr(s.exams).filter(x=>x&&OKID(x.id)&&OKDATE(x.date)).map(x=>({id:x.id,date:x.date,name:cut(x.name,120),source:cut(x.source,100),score:x.score==null?null:Math.max(-100,Math.min(100,+x.score||0)),rank:cut(x.rank,40),totalTests:Math.max(0,+x.totalTests||0),correct:Math.max(0,+x.correct||0),wrong:Math.max(0,+x.wrong||0),blank:Math.max(0,+x.blank||0),note:cut(x.note,1200),breakdowns:arr(x.breakdowns).filter(b=>b&&OKID(b.courseId)).map(b=>({courseId:b.courseId,topicId:OKID(b.topicId)?b.topicId:'',tests:Math.max(0,Math.min(10000,+b.tests||0)),correct:Math.max(0,Math.min(10000,+b.correct||0)),wrong:Math.max(0,Math.min(10000,+b.wrong||0)),blank:Math.max(0,Math.min(10000,+b.blank||0))})).filter(b=>b.correct+b.wrong+b.blank<=b.tests)}));s.tasks=arr(s.tasks).filter(x=>x&&OKID(x.id)).map(x=>({id:x.id,title:cut(x.title,180),courseId:OKID(x.courseId)?x.courseId:'',due:OKDATE(x.due)?x.due:'',priority:['low','normal','high'].includes(x.priority)?x.priority:'normal',done:!!x.done}));s.resources=arr(s.resources).filter(x=>x&&OKID(x.id)&&cut(x.title,180).trim()).map(x=>({id:x.id,courseId:OKID(x.courseId)?x.courseId:'',topicId:OKID(x.topicId)?x.topicId:'',title:cut(x.title,180),type:['book','video','course','website','file','other'].includes(x.type)?x.type:'other',author:cut(x.author,120),url:/^https?:\/\//i.test(x.url||'')?cut(x.url,1000):'',note:cut(x.note,1000),status:['active','done','paused'].includes(x.status)?x.status:'active'}));s.reviews=arr(s.reviews).filter(x=>x&&OKID(x.id)&&OKDATE(x.due)).map(x=>({id:x.id,courseId:OKID(x.courseId)?x.courseId:'',topicId:OKID(x.topicId)?x.topicId:'',title:cut(x.title,180),due:x.due,stage:Math.max(0,Math.min(6,+x.stage||0)),interval:Math.max(1,Math.min(120,+x.interval||1)),history:arr(x.history).filter(h=>h&&OKDATE(h.date)).slice(-30).map(h=>({date:h.date,result:['easy','ok','hard'].includes(h.result)?h.result:'ok'})),done:!!x.done}));s.goals=arr(s.goals).filter(x=>x&&OKID(x.id)&&cut(x.title,180).trim()).map(x=>({id:x.id,title:cut(x.title,180),kind:['minutes','tests','sessions','manual'].includes(x.kind)?x.kind:'manual',courseId:OKID(x.courseId)?x.courseId:'',topicId:OKID(x.topicId)?x.topicId:'',target:Math.max(1,Math.min(1000000,+x.target||1)),due:OKDATE(x.due)?x.due:'',priority:['low','normal','high'].includes(x.priority)?x.priority:'normal',done:!!x.done,createdAt:+x.createdAt||Date.now(),createdDate:OKDATE(x.createdDate)?x.createdDate:''}));s.milestones=arr(s.milestones).filter(x=>x&&OKID(x.id)&&OKDATE(x.date)&&cut(x.title,180).trim()).map(x=>({id:x.id,title:cut(x.title,180),date:x.date,kind:['exam','chapter','goal','other'].includes(x.kind)?x.kind:'goal',done:!!x.done,note:cut(x.note,500)}));s.targets=arr(s.targets).filter(x=>x&&OKID(x.id)&&OKID(x.courseId)).map(x=>({id:x.id,courseId:x.courseId,topicId:OKID(x.topicId)?x.topicId:'',weeklyMinutes:Math.max(0,Math.min(10080,+x.weeklyMinutes||0)),weeklyTests:Math.max(0,Math.min(10000,+x.weeklyTests||0)),priority:['low','normal','high'].includes(x.priority)?x.priority:'normal'}));s.backlog=arr(s.backlog).filter(x=>x&&OKID(x.id)&&OKDATE(x.date)&&OKID(x.partId)).map(x=>({id:x.id,date:x.date,partId:x.partId,status:['task','dismissed'].includes(x.status)?x.status:'open',taskId:OKID(x.taskId)?x.taskId:''}));s.assistantMessages=arr(s.assistantMessages).filter(x=>x&&['user','assistant'].includes(x.role)).slice(-30).map(x=>({role:x.role,content:cut(x.content,2500),date:OKDATE(x.date)?x.date:''}));s.courseStrategies=arr(s.courseStrategies).filter(x=>x&&cids.has(x.courseId)).map(x=>({courseId:x.courseId,method:cut(x.method,2000),source:cut(x.source,300),review:cut(x.review,1200),focus:cut(x.focus,1200)}));s.monthlyGoals=arr(s.monthlyGoals).filter(x=>x&&cids.has(x.courseId)&&/^\d{4}-\d{2}$/.test(x.month)).map(x=>({id:OKID(x.id)?x.id:uid(),courseId:x.courseId,topicId:OKID(x.topicId)?x.topicId:'',month:x.month,minutes:Math.max(0,Math.min(500000,+x.minutes||0)),tests:Math.max(0,Math.min(100000,+x.tests||0)),priority:['low','normal','high'].includes(x.priority)?x.priority:'normal'}));s.quizSessions=arr(s.quizSessions).filter(q=>q&&OKID(q.id)&&['draft','active','done'].includes(q.status)&&Array.isArray(q.questions)).slice(-30).map(q=>({id:q.id,title:cut(q.title,120)||'آزمون بدون عنوان',createdAt:+q.createdAt||0,status:q.status,currentIndex:Math.max(0,Math.min(q.questions.length-1,+q.currentIndex||0)),keyText:cut(q.keyText,4000),questions:q.questions.slice(0,200).map((x,i)=>({id:OKID(x.id)?x.id:uid(),number:cut(x.number,20)||String(i+1),text:cut(x.text,5000),options:Array.isArray(x.options)?x.options.slice(0,4).map(v=>cut(v,1000)):['','','',''],correct:[1,2,3,4].includes(+x.correct)?+x.correct:0,userAnswer:[1,2,3,4].includes(+x.userAnswer)?+x.userAnswer:0,marked:!!x.marked}))}));s.quizActiveId=OKID(s.quizActiveId)?s.quizActiveId:'';s.strategy=s.strategy&&typeof s.strategy==='object'?{goal:cut(s.strategy.goal,1000),method:cut(s.strategy.method,2000),review:cut(s.strategy.review,2000),examPlan:cut(s.strategy.examPlan,2000),notes:cut(s.strategy.notes,3000)}:{goal:'',method:'',review:'',examPlan:'',notes:''};s.classLinksMathText=typeof s.classLinksMathText==='string'?cut(s.classLinksMathText,40000):(typeof s.classLinksText==='string'&&s.classLinksText.trim()?cut(s.classLinksText,40000):DEFAULT_CLASS_LINKS);s.classLinksChemText=typeof s.classLinksChemText==='string'?cut(s.classLinksChemText,40000):'';delete s.classLinksText;return s}
function norm(o){const s=blank();if(o&&typeof o==='object'&&!Array.isArray(o))Object.keys(o).forEach(k=>{if(!['__proto__','prototype','constructor'].includes(k))s[k]=o[k]});const wasDaily=!!o&&Object.prototype.hasOwnProperty.call(o,'planMode')&&+o.planMode===2;const legacySource=Array.isArray(o?.legacyParts)?o.legacyParts:(Array.isArray(o?.parts)?o.parts:null);const themeIds=['spider','batman','super','cyber','aurora','galaxy','synth','ocean','emerald','crimson','violet','gold','arctic','matrix','graphite','midnight','sakura','ember','lavender','obsidian','liquid'];if(!themeIds.includes(s.theme))s.theme=s.theme==='night'?'ocean':s.theme==='dark'?'graphite':'batman';if(!Array.isArray(s.parts)||s.parts.length!==7)s.parts=[[],[],[],[],[],[],[]];else s.parts=s.parts.map(a=>Array.isArray(a)?a:[]);if(!Array.isArray(s.timeEntries))s.timeEntries=[];if(!s.tpl||typeof s.tpl!=='object'||Array.isArray(s.tpl))s.tpl={};if(!s.ov||typeof s.ov!=='object'||Array.isArray(s.ov))s.ov={};if(s.activeTimer&&!s.activeTimer.running&&!(+s.activeTimer.elapsedSec>0))s.activeTimer=null;if(Array.isArray(s.blocks)){s.blocks.forEach(b=>{const day=Number(b?.day),start=Number(b?.s),end=Number(b?.e);if(!b||!Number.isInteger(day)||day<0||day>6||!Number.isFinite(start)||!Number.isFinite(end)||start<0||end>1440||end<=start||s.parts[day].some(q=>q&&Number.isFinite(+q.s)&&Number.isFinite(+q.e)&&start<+q.e&&+q.s<end))return;const p={id:uid(),name:'پارت '+fa(s.parts[day].length+1),s:start,e:end};s.parts[day].push(p);if(OKID(b.c)&&Array.isArray(s.courses)&&s.courses.some(c=>c&&c.id===b.c))s.tpl[p.id]={c:b.c,tp:OKID(b.tp)?b.tp:'',n:cut(b.n,300)}})}if(s.blocks!==undefined)delete s.blocks;const out=clean(s);if(!wasDaily){const legacy=out.parts.map(a=>a.map(p=>({...p})));out.legacyParts=legacy;out.parts=[[],[],[],[],[],[],[]];out.dayPlans={};out.planMode=2;out.planCutover=today();const dates=new Set();for(let i=0;i<30;i++)dates.add(addD(today(),i));[...Object.keys(out.analytics?.plans||{}),...out.logs.map(x=>x.date),...out.timeEntries.map(x=>x.date),...out.backlog.map(x=>x.date),...(out.activeTimer?[out.activeTimer.date]:[])].filter(d=>OKDATE(d)&&d>=out.planCutover).forEach(d=>dates.add(d));for(const d of dates){const old=legacy[wd(d)]||[];if(!old.length)continue;const idMap={};out.dayPlans[d]=old.map(p=>{const id=uid();idMap[p.id]=id;return{...p,id}});old.forEach(p=>{const id=idMap[p.id],k=d+'|'+p.id,a=k in out.ov?(out.ov[k]||null):(out.tpl[p.id]||null);out.ov[d+'|'+id]=a?{...a}:0});out.logs.forEach(x=>{if(x.date===d&&idMap[x.part])x.part=idMap[x.part]});out.timeEntries.forEach(x=>{if(x.date===d&&idMap[x.part])x.part=idMap[x.part]});out.backlog.forEach(x=>{if(x.date===d&&idMap[x.partId])x.partId=idMap[x.partId]});if(out.activeTimer?.date===d&&idMap[out.activeTimer.part])out.activeTimer.part=idMap[out.activeTimer.part];if(Array.isArray(out.analytics?.plans?.[d]))out.analytics.plans[d].forEach(x=>{if(idMap[x.id])x.id=idMap[x.id]})}}else{out.legacyParts=legacySource||out.parts;out.parts=out.parts.map(a=>a||[]);out.planMode=2;out.planCutover=out.planCutover||today()}return out}
let STORAGE_ERR=false,SAVE_BLOCKED=false,RECOVERY_NOTICE='';
function loadInitialState(){
 let raw=null;
 try{raw=localStorage.getItem(KEY)}catch(e){STORAGE_ERR=true;SAVE_BLOCKED=true;console.warn('Planner storage unavailable:',e);return norm()}
 if(raw){
  try{return norm(JSON.parse(raw))}
  catch(e){
   // Preserve the unreadable value and never overwrite it with an empty state.
   try{localStorage.setItem('planner-v1-corrupt-'+Date.now(),raw)}catch(saveError){console.warn('Could not snapshot unreadable planner data:',saveError)}
   STORAGE_ERR=true;SAVE_BLOCKED=true;
   console.error('Planner data could not be parsed; writes are paused to protect it.',e);
   return norm();
  }
 }
 // Recover the last automatic local snapshot if the primary key is unexpectedly absent.
 try{
  const backup=JSON.parse(localStorage.getItem('planner-v1-autobk')||'null');
  if(backup&&typeof backup.json==='string'){
   const parsed=JSON.parse(backup.json);
   if(parsed&&Array.isArray(parsed.courses)){
    RECOVERY_NOTICE='local-auto-backup';
    console.warn('Planner restored from its automatic local snapshot.');
    return norm(parsed);
   }
  }
 }catch(e){console.warn('Automatic local snapshot unavailable:',e)}
 return norm();
}
let S=loadInitialState();
// Preserve a running timer across reloads and PWA updates. Its startedAt value is an
// absolute timestamp, so timerSeconds() naturally includes time spent during a reload.
let pt,SY='local',ref=null,pushing=false,pend=false;
const SYT={local:'ذخیره روی همین دستگاه',ok:'ذخیره‌شده روی حساب',err:'همگام‌سازی با حساب ممکن نشد'};
function syncState(s){SY=s;const e=$('#sync');if(e)e.textContent=SYT[s]}
function save(initial=false){
 if(SAVE_BLOCKED){console.warn('Planner save paused to protect unreadable stored data.');return}
 if(typeof analyticsEnsureDay==='function')analyticsEnsureDay(today());
 if(typeof reconcileStudyAttribution==='function'&&S.attributionVersion!==2){reconcileStudyAttribution();S.attributionVersion=2;}
 if(!initial)S.ts=Date.now();
 let serialized='',localSaved=false;
 try{
  serialized=JSON.stringify(S);
  localStorage.setItem(KEY,serialized);
  STORAGE_ERR=false;localSaved=true;
 }catch(e){STORAGE_ERR=true;console.warn('Local planner save failed:',e)}
 if(localSaved){
  const hasData=!!(S.courses?.length||S.logs?.length||S.studyRecords?.length||S.exams?.length||Object.keys(S.dayPlans||{}).length);
  if(hasData)saveLocalSnapshot(serialized,'auto').catch(e=>console.warn('IndexedDB safety snapshot failed:',e));
 }
 try{
  // Keep the emergency local snapshot in step with every successful primary save.
  // The previous three-day throttle could silently restore data from minutes/hours ago
  // if the primary localStorage key became unavailable during a PWA update.
  if(S.courses.length||S.logs.length||S.studyRecords.length||S.exams.length||Object.keys(S.dayPlans||{}).length){
   localStorage.setItem('planner-v1-autobk',JSON.stringify({ts:Date.now(),json:JSON.stringify(S)}));
  }
 }catch(e){console.warn('Emergency local snapshot update failed:',e)}
 if(!initial){clearTimeout(pt);pt=setTimeout(()=>{push()},1500);if(localSaved&&window.PlannerSync)window.PlannerSync.schedule(S)}
}
let TIMER_BG_URL='',TIMER_BG_DB=null,TIMER_DRAFT=null;
function bgDB(){return new Promise((resolve,reject)=>{if(TIMER_BG_DB)return resolve(TIMER_BG_DB);if(!('indexedDB'in window))return reject(Error('IndexedDB در این مرورگر در دسترس نیست.'));const q=indexedDB.open('study-planner-assets',4);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains('images'))q.result.createObjectStore('images');if(!q.result.objectStoreNames.contains('handles'))q.result.createObjectStore('handles');if(!q.result.objectStoreNames.contains('snapshots'))q.result.createObjectStore('snapshots',{keyPath:'id'});if(!q.result.objectStoreNames.contains('syncState'))q.result.createObjectStore('syncState')};q.onsuccess=()=>{TIMER_BG_DB=q.result;TIMER_BG_DB.onversionchange=()=>{TIMER_BG_DB.close();TIMER_BG_DB=null};resolve(TIMER_BG_DB)};q.onerror=()=>reject(q.error||Error('خطا در باز کردن فضای محلی پلنر'));q.onblocked=()=>reject(Error('فضای محلی پلنر در برگهٔ دیگری باز است؛ آن برگه را ببند و دوباره تلاش کن.'))})}
async function saveLocalSnapshot(json,reason='auto'){
 if(typeof json!=='string'||!json)throw Error('محتوای نسخهٔ پشتیبان معتبر نیست.');
 const db=await bgDB(),bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(json));
 const checksum=[...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('');
 const record={id:String(Date.now()).padStart(13,'0')+'-'+uid(),ts:Date.now(),reason:String(reason||'auto').slice(0,40),json,checksum};
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('snapshots','readwrite'),store=tx.objectStore('snapshots');
  store.put(record);
  const keys=store.getAllKeys();
  keys.onsuccess=()=>{const ordered=keys.result.map(String).sort();const excess=Math.max(0,ordered.length-25);ordered.slice(0,excess).forEach(key=>store.delete(key))};
  tx.oncomplete=()=>resolve(record);
  tx.onerror=()=>reject(tx.error||Error('ذخیرهٔ نسخهٔ اضطراری ناموفق بود.'));
  tx.onabort=()=>reject(tx.error||Error('تراکنش نسخهٔ اضطراری لغو شد.'));
 });
}
async function listLocalSnapshots(){
 const db=await bgDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('snapshots','readonly'),req=tx.objectStore('snapshots').getAll();
  req.onsuccess=()=>resolve((req.result||[]).sort((a,b)=>b.ts-a.ts).map(x=>({id:x.id,ts:x.ts,reason:x.reason,bytes:x.json?.length||0})));
  req.onerror=()=>reject(req.error||Error('خواندن تاریخچهٔ محلی ناموفق بود.'));
 });
}
async function readLocalSnapshot(id){
 const db=await bgDB();
 const record=await new Promise((resolve,reject)=>{
  const tx=db.transaction('snapshots','readonly'),req=tx.objectStore('snapshots').get(id);
  req.onsuccess=()=>resolve(req.result||null);
  req.onerror=()=>reject(req.error||Error('خواندن نسخهٔ محلی ناموفق بود.'));
 });
 if(!record||typeof record.json!=='string')throw Error('نسخهٔ محلی پیدا نشد.');
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(record.json));
 const actual=[...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(actual!==record.checksum)throw Error('صحت نسخهٔ محلی تأیید نشد؛ از آن استفاده نکن.');
 return record.json;
}
/* Local study library: directory handles stay in IndexedDB; file bytes stay on the user's computer. */
let LOCAL_LIBRARY_HANDLE=null,LOCAL_LIBRARY_FILES=[],LOCAL_LIBRARY_URLS=[];
function libraryHandleRequest(mode,handle){return bgDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction('handles',mode),store=tx.objectStore('handles');const req=mode==='readwrite'?store.put(handle,'root'):store.get('root');req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error||Error('خواندن پوشه ذخیره‌شده ناموفق بود.'));tx.onerror=()=>reject(tx.error||Error('ذخیره پوشه ناموفق بود.'))}))}
async function localLibraryPermission(handle,ask=false){if(!handle)return false;let p=await handle.queryPermission({mode:'read'});if(p!=='granted'&&ask)p=await handle.requestPermission({mode:'read'});return p==='granted'}
async function scanLocalLibrary(){if(!LOCAL_LIBRARY_HANDLE)throw Error('ابتدا پوشه جزوه‌ها را انتخاب کن.');if(!await localLibraryPermission(LOCAL_LIBRARY_HANDLE,true))throw Error('مجوز خواندن پوشه داده نشد. دوباره پوشه را انتخاب کن.');const found=[],allowed=/\.(pdf|png|jpe?g|webp)$/i;async function walk(dir,prefix='',depth=0){if(depth>7||found.length>=3000)return;for await(const [name,entry] of dir.entries()){if(found.length>=3000)break;if(entry.kind==='directory'){if(!name.startsWith('.'))await walk(entry,prefix?prefix+'/'+name:name,depth+1)}else if(entry.kind==='file'&&allowed.test(name)){const file=await entry.getFile();found.push({name,path:prefix?prefix+'/'+name:name,size:file.size,lastModified:file.lastModified,type:file.type||'',handle:entry})}}}await walk(LOCAL_LIBRARY_HANDLE);LOCAL_LIBRARY_FILES=found.sort((a,b)=>a.path.localeCompare(b.path,'fa'));return LOCAL_LIBRARY_FILES}
async function chooseLocalLibrary(){if(!window.isSecureContext||!window.showDirectoryPicker)throw Error('انتخاب پوشه در این مرورگر پشتیبانی نمی‌شود؛ پلنر را با Chrome یا Edge به‌روز و از آدرس HTTPS باز کن.');const handle=await window.showDirectoryPicker({id:'planner-study-library',mode:'read'});if(!await localLibraryPermission(handle,true))throw Error('مجوز خواندن پوشه داده نشد.');LOCAL_LIBRARY_HANDLE=handle;await libraryHandleRequest('readwrite',handle);await scanLocalLibrary();if(V==='resources')render();toast('پوشهٔ '+handle.name+' متصل شد؛ '+fa(LOCAL_LIBRARY_FILES.length)+' فایل شناسایی شد.')}
async function refreshLocalLibrary(){if(!LOCAL_LIBRARY_HANDLE)LOCAL_LIBRARY_HANDLE=await libraryHandleRequest('readonly');if(!LOCAL_LIBRARY_HANDLE)return toast('هنوز پوشه‌ای انتخاب نشده است.');await scanLocalLibrary();if(V==='resources')render();toast(fa(LOCAL_LIBRARY_FILES.length)+' فایل در کتابخانه پیدا شد.')}
async function initLocalLibrary(){try{LOCAL_LIBRARY_HANDLE=await libraryHandleRequest('readonly');if(LOCAL_LIBRARY_HANDLE&&await localLibraryPermission(LOCAL_LIBRARY_HANDLE,false)){await scanLocalLibrary();if(V==='resources')render()}}catch(e){console.warn('Local library initialization:',e)}}
async function openLocalLibraryFile(index){const item=LOCAL_LIBRARY_FILES[+index];if(!item)return toast('فایل پیدا نشد؛ کتابخانه را به‌روزرسانی کن.');const tab=window.open('about:blank','_blank');if(!tab)return toast('اجازه بازکردن زبانه جدید داده نشد.');try{if(!await localLibraryPermission(LOCAL_LIBRARY_HANDLE,true))throw Error('مجوز پوشه در دسترس نیست.');const file=await item.handle.getFile(),url=URL.createObjectURL(file);LOCAL_LIBRARY_URLS.push(url);tab.location.href=url}catch(e){tab.close();throw e}}
async function forgetLocalLibrary(){const db=await bgDB();await new Promise((resolve,reject)=>{const tx=db.transaction('handles','readwrite');tx.objectStore('handles').delete('root');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});LOCAL_LIBRARY_HANDLE=null;LOCAL_LIBRARY_FILES=[];if(V==='resources')render();toast('اتصال پوشه از پلنر برداشته شد؛ فایل‌های کامپیوتر حذف نشدند.')}

function blobDataURL(blob){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(r.error);r.readAsDataURL(blob)})}
async function putTimerBg(blob){try{const db=await bgDB();await new Promise((resolve,reject)=>{const tx=db.transaction('images','readwrite');tx.objectStore('images').put(blob,'timer-background');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||Error('ذخیره تصویر انجام نشد'))})}catch(e){const data=await blobDataURL(blob);localStorage.setItem('planner-timer-background',data)}}
async function getTimerBg(){try{const db=await bgDB();const b=await new Promise((resolve,reject)=>{const q=db.transaction('images','readonly').objectStore('images').get('timer-background');q.onsuccess=()=>resolve(q.result||null);q.onerror=()=>reject(q.error)});if(b)return b}catch(e){}const data=localStorage.getItem('planner-timer-background');if(data&&/^data:image\/(?:png|jpeg|webp);base64,/i.test(data)){const r=await fetch(data);return await r.blob()}return null}
async function removeTimerBg(){try{const db=await bgDB();await new Promise((resolve,reject)=>{const tx=db.transaction('images','readwrite');tx.objectStore('images').delete('timer-background');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}catch(e){}try{localStorage.removeItem('planner-timer-background')}catch(e){}TIMER_BG_URL=''}
async function loadTimerBg(){try{const blob=await getTimerBg();if(blob){TIMER_BG_URL=await blobDataURL(blob)}else if(S.timerBg&&/^data:image\/(?:png|jpeg|webp);base64,/i.test(S.timerBg)){const old=S.timerBg;const r=await fetch(old);const blob=await r.blob();await putTimerBg(blob);TIMER_BG_URL=await blobDataURL(blob);S.timerBg='';save()} }catch(e){console.warn('Timer background unavailable',e)}if(S.timerBg){S.timerBg='';save()}if(V==='options'&&!TSCREEN)render()}
function compressTimerImage(file){return new Promise((resolve,reject)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{try{const max=1600,scale=Math.min(1,max/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*scale)),h=Math.max(1,Math.round(img.height*scale)),c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{alpha:false});ctx.drawImage(img,0,0,w,h);c.toBlob(b=>{URL.revokeObjectURL(url);b?resolve(b):reject(Error('فشرده‌سازی تصویر ناموفق بود.'))},'image/webp',.78)}catch(e){URL.revokeObjectURL(url);reject(e)}};img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('تصویر قابل خواندن نیست.'))};img.src=url})}
async function uploadTimerBg(file){if(!file||!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error('فقط تصویر PNG، JPG یا WebP پشتیبانی می‌شود.');if(file.size>20*1024*1024)throw Error('حجم تصویر باید کمتر از ۲۰ مگابایت باشد.');const blob=await compressTimerImage(file);await putTimerBg(blob);TIMER_BG_URL=await blobDataURL(blob);S.timerBg='';save();render()}


async function push(){
 const code=localStorage.getItem('planner-backup-code-v1');if(!code)return;
 if(pushing){pend=true;return}
 pushing=true;
 try{
  const json=JSON.stringify(S),fingerprintSource=JSON.stringify({...S,ts:0});
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(fingerprintSource));
  const fingerprint=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(localStorage.getItem('planner-backup-last-fingerprint-v1')===fingerprint){
   const st=$('#cloudstatus');if(st)st.textContent='اطلاعات ابری به‌روز است ✓';return;
  }
  const payload=await encryptBackup(code,json);
  const r=await fetch('/api/backup',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
  if(!r.ok)throw Error('backup '+r.status);
  const result=await r.json();
  if(!result.ok||!result.version)throw Error('پاسخ ذخیرهٔ نسخه معتبر نیست.');
  try{localStorage.setItem('planner-backup-last-fingerprint-v1',fingerprint)}catch(e){console.warn('Could not cache backup fingerprint:',e)}
  const st=$('#cloudstatus');if(st)st.textContent='نسخهٔ پشتیبان جدید ثبت شد ✓';
 }catch(e){
  const st=$('#cloudstatus');if(st)st.textContent='بکاپ ابری انجام نشد؛ نسخهٔ محلی حفظ شده است';
  console.warn('Cloud backup:',e);
 }finally{pushing=false;if(pend){pend=false;push()}}
}
const BACKUP_SALT=new TextEncoder().encode('planner-arshia-cloud-backup-v1');
function normCode(v){return String(v||'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toUpperCase().replace(/[^A-F0-9]/g,'')}
async function backupKey(code){const raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(normCode(code)),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:BACKUP_SALT,iterations:180000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function codeId(code){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normCode(code)));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function bytesToBase64(bytes){let binary='';for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(binary)}
async function encryptBackup(code,json){const key=await backupKey(code),iv=crypto.getRandomValues(new Uint8Array(12)),data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(json));return{id:await codeId(code),iv:bytesToBase64(iv),data:bytesToBase64(new Uint8Array(data)),ts:S.ts||Date.now()}}
async function decryptBackup(code,p){const key=await backupKey(code),iv=Uint8Array.from(atob(p.iv),x=>x.charCodeAt(0)),data=Uint8Array.from(atob(p.data),x=>x.charCodeAt(0)),plain=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,data);return new TextDecoder().decode(plain)}
async function restoreCloudBackup(code,version=null){
 const normalized=normCode(code);
 const legacy=String(code||'').toUpperCase().replace(/[^A-F0-9]/g,'');
 const candidates=[{code:normalized,id:await codeId(normalized),legacy:false}];
 if(legacy&&legacy!==normalized){
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(legacy));
  const legacyId=[...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join('');
  candidates.push({code:legacy,id:legacyId,legacy:true});
 }
 for(const candidate of candidates){
  const params=new URLSearchParams({id:candidate.id});
  if(version)params.set('version',version);
  const r=await fetch('/api/backup?'+params.toString());
  if(r.status===404)continue;
  if(!r.ok)throw Error('دریافت بکاپ ناموفق بود (کد '+r.status+').');
  const p=await r.json();
  let json;
  if(candidate.legacy){
   const raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(candidate.code),'PBKDF2',false,['deriveKey']);
   const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:BACKUP_SALT,iterations:180000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['decrypt']);
   const iv=Uint8Array.from(atob(p.iv),x=>x.charCodeAt(0));
   const data=Uint8Array.from(atob(p.data),x=>x.charCodeAt(0));
   json=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},key,data));
  }else json=await decryptBackup(normalized,p);
  const o=JSON.parse(json);
  if(!o||!Array.isArray(o.courses))throw Error('اطلاعات بکاپ معتبر نیست.');
  const restored=norm(o),restoredJson=JSON.stringify(restored),currentRaw=localStorage.getItem(KEY)||JSON.stringify(S);
  await saveLocalSnapshot(currentRaw,'before-cloud-restore');
  localStorage.setItem('planner-backup-code-v1',normalized);
  localStorage.setItem(KEY,restoredJson);
  const check=JSON.parse(localStorage.getItem(KEY)||'null');
  if(!check||!Array.isArray(check.courses))throw Error('تأیید ذخیرهٔ نسخهٔ بازیابی‌شده ناموفق بود.');
  S=restored;SAVE_BLOCKED=false;STORAGE_ERR=false;
  save();
  render();
  return true;
 }
 throw Error('برای این کد بکاپی پیدا نشد. نسخهٔ قدیمی کد هم بررسی شد.');
}
async function initRemote(){
 try{localStorage.removeItem('planner-sync-enabled-v1');localStorage.removeItem('planner-sync-version-v1');localStorage.removeItem('planner-sync-fingerprint-v1')}catch(e){}
 const code=localStorage.getItem('planner-backup-code-v1'),st=$('#cloudstatus');
 if(!code){if(st)st.textContent='برای فعال‌سازی بکاپ ابری، کد بازیابی بساز';return}
 try{
  const id=await codeId(code),r=await fetch('/api/backup?id='+id+'&list=1');
  if(!r.ok)throw Error('backup list '+r.status);
  const data=await r.json(),items=Array.isArray(data.items)?data.items:[];
  if(!items.length){
   if(S.ts||S.courses.length||S.logs.length||S.timeEntries.length||S.studyRecords.length)push();
   if(st)st.textContent='هنوز نسخهٔ ابری وجود ندارد؛ اولین نسخه در حال ایجاد است';
   return;
  }
  const newest=items[0],localHasData=!!(S.courses.length||S.logs.length||S.timeEntries.length||S.studyRecords.length||Object.keys(S.dayPlans||{}).length);
  if(st)st.textContent=localHasData&&Number(newest.ts||0)>Number(S.ts||0)
   ?'نسخهٔ ابری جدیدتری وجود دارد؛ برای جلوگیری از جایگزینی خودکار، از تاریخچه آن را بررسی کن.'
   :'نسخه‌های پشتیبان ابری در دسترس‌اند ✓';
 }catch(e){
  if(st)st.textContent='بررسی بکاپ ابری ناموفق بود؛ اطلاعات محلی دست‌نخورده است';
  console.warn('Cloud backup history:',e);
 }
}
async function initLegacyRemote(){try{const c=window.claude;if(!c||!c.use)return;const[d,u]=await Promise.all([c.use('db'),c.use('user')]);if(!d||!u)return;const id=await u.id();if(!id)return;ref=d.doc('data/users/'+id+'/state');const snap=await ref.get();if(snap.exists){const r=snap.data();if(r.ts>S.ts){const at=S.activeTimer;S=norm(JSON.parse(r.json));if(at&&!S.activeTimer)S.activeTimer=at;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}const ae=document.activeElement,typing=ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName);if(!M&&!typing&&!TSCREEN)render()}else if(r.ts<S.ts)push()}else if(S.ts)push();syncState('ok')}catch(e){syncState('err')}}
const C=id=>S.courses.find(c=>c.id==id),cname=id=>id?(C(id)?.name||'درس حذف‌شده'):'بدون درس',ccol=id=>C(id)?.color||'#7a8591',T_=(c,t)=>C(c)?.topics.find(x=>x.id==t);
const ICG=[['ریاضی','📐'],['هندسه','📐'],['فیزیک','⚡'],['شیمی','🧪'],['زیست','🧬'],['ادب','📖'],['عربی','🕌'],['دین','🌙'],['زبان','🌍'],['انگلیسی','🌍'],['زمین','🌋'],['تاریخ','🏛️'],['جغرافیا','🗺️'],['آمار','📊'],['فلسفه','💭'],['منطق','🧩']];
const cic=id=>{const c=C(id);if(!c)return'📚';if(c.ic)return c.ic;const g=ICG.find(x=>c.name.includes(x[0]));return g?g[1]:'📚'};
const courseOpts=sel=>S.courses.map(c=>`<option value="${c.id}"${c.id==sel?' selected':''}>${esc(c.name)}</option>`).join('');
const topicOpts=(c,sel)=>'<option value="">بدون مبحث</option>'+(C(c)?.topics||[]).map(t=>`<option value="${t.id}"${t.id==sel?' selected':''}>${esc(t.name)}</option>`).join('');
const minOn=d=>S.logs.filter(l=>l.date==d).reduce((a,l)=>a+l.min,0);
const statsStartDate=()=>OKDATE(S.prefs?.statsStartDate)?S.prefs.statsStartDate:'';
const statsIncludesDate=d=>!statsStartDate()||d>=statsStartDate();
const statsMinOn=d=>statsIncludesDate(d)?minOn(d):0;
const statsLogs=()=>S.logs.filter(l=>statsIncludesDate(l.date));
const statsRecords=()=>S.studyRecords.filter(r=>statsIncludesDate(r.date));
function streak(){let d=today(),n=0;if(minOn(d)<=0)d=addD(d,-1);while(n<400&&minOn(d)>0){n++;d=addD(d,-1)}return n}
function statsStreak(){let d=today(),n=0;if(!statsIncludesDate(d))return 0;if(statsMinOn(d)<=0)d=addD(d,-1);while(n<400&&statsIncludesDate(d)&&statsMinOn(d)>0){n++;d=addD(d,-1)}return n}
const prog=c=>{let a=0,b=0;c.topics.forEach(p=>{b+=p.w;a+=p.w*(p.st==2?1:p.st==1?.5:0)});return b?Math.round(a/b*100):0};
const dayParts=d=>{const key=String(d||today());const list=Object.prototype.hasOwnProperty.call(S.dayPlans||{},key)?S.dayPlans[key]:(S.planMode===2&&S.planCutover&&key>=S.planCutover?[]:(S.legacyParts?.[wd(key)]||S.parts[wd(key)]||[]));return [...list].sort((a,b)=>a.s-b.s)};const ensureDayPlan=d=>{const key=String(d||today());if(!Object.prototype.hasOwnProperty.call(S.dayPlans,key)){const legacy=key<S.planCutover?(S.legacyParts?.[wd(key)]||[]):[];S.dayPlans[key]=legacy.map(p=>({...p}));legacy.forEach((p,i)=>{const np=S.dayPlans[key][i],k=key+'|'+p.id,a=k in S.ov?(S.ov[k]||null):(S.tpl[p.id]||null);S.ov[key+'|'+np.id]=a?{...a}:0})}return S.dayPlans[key]};
const asg=(d,p)=>{const k=d+'|'+p.id;if(Object.prototype.hasOwnProperty.call(S.dayPlans||{},d))return k in S.ov?(S.ov[k]||null):null;return k in S.ov?(S.ov[k]||null):(S.tpl[p.id]||null)};
const planOn=d=>dayParts(d).reduce((a,p)=>a+(asg(d,p)?p.e-p.s:0),0);
function analyticsEnsureDay(date){
 const A0=S.analytics||(S.analytics={schemaVersion:1,formulaVersion:1,plans:{},audit:[]}),old=Array.isArray(A0.plans[date])?A0.plans[date]:[];
 const next=dayParts(date).map(p=>{
  const a=asg(date,p),prior=old.find(x=>x.id===p.id),has=S.timeEntries.some(x=>x.date===date&&x.part===p.id)||S.logs.some(x=>x.date===date&&x.part===p.id);
  const proposed={id:p.id,name:p.name,subjectId:a?.c||'',plannedMinutes:p.e-p.s,plannedStart:p.s,actualStart:prior?.actualStart??null,included:prior?.emergencyId?false:!!a,emergencyId:prior?.emergencyId||'',kind:'scheduled',status:doneLog(date,p.id)?'completed':'',createdAt:prior?.createdAt||Date.now()};
  if(prior&&!prior.subjectId&&a?.c&&!has){
   const baseline=date===today()?Math.max(p.s,nowMin()):p.s;
   proposed.plannedStart=baseline;proposed.plannedMinutes=Math.max(0,p.e-baseline);proposed.included=proposed.plannedMinutes>0;
   A0.audit.push({type:'subject-assigned-midday',date,partId:p.id,at:Date.now(),plannedMinutes:proposed.plannedMinutes,baseline});
  }
  if(prior&&has&&!( !prior.subjectId&&a?.c)){
   const changed=prior.plannedMinutes!==proposed.plannedMinutes||prior.plannedStart!==proposed.plannedStart||prior.name!==proposed.name;
   const sameLast=prior.lastProposed&&prior.lastProposed.plannedMinutes===proposed.plannedMinutes&&prior.lastProposed.plannedStart===proposed.plannedStart&&prior.lastProposed.name===proposed.name;
   if(changed&&!sameLast)A0.audit.push({type:'plan-change-after-study',date,partId:p.id,at:Date.now(),before:{name:prior.name,plannedMinutes:prior.plannedMinutes,plannedStart:prior.plannedStart},proposed:{name:proposed.name,plannedMinutes:proposed.plannedMinutes,plannedStart:proposed.plannedStart}});
   if(changed)proposed.lastProposed={name:proposed.name,plannedMinutes:proposed.plannedMinutes,plannedStart:proposed.plannedStart};
   proposed.name=prior.name;proposed.plannedMinutes=prior.plannedMinutes;proposed.plannedStart=prior.plannedStart;
   proposed.actualStart=prior.actualStart;proposed.createdAt=prior.createdAt;
  }
  return proposed;
 });
 old.forEach(p=>{
  if(next.some(x=>x.id===p.id))return;
  const has=S.timeEntries.some(x=>x.date===date&&x.part===p.id)||S.logs.some(x=>x.date===date&&x.part===p.id);
  if(p.kind==='unscheduled'||p.deleted){next.push(p);return}
  if(has){A0.audit.push({type:'part-deleted-after-study',date,partId:p.id,at:Date.now(),previous:{name:p.name,plannedMinutes:p.plannedMinutes}});next.push({...p,included:false,deleted:true})}
 });
 A0.audit=A0.audit.slice(-500);
 A0.plans[date]=next;
 return next;
}
const plannedOn=d=>{const snap=S.analytics?.plans?.[d];return Array.isArray(snap)?snap.filter(p=>p&&p.subjectId&&p.kind!=='unscheduled'&&!p.deleted&&p.included!==false).reduce((n,p)=>n+(+p.plannedMinutes||0),0):planOn(d)};
const findPart=(id,date)=>{if(date){const p=dayParts(date).find(x=>x.id==id);if(p)return p}for(const a of Object.values(S.dayPlans||{})){const p=a.find(x=>x.id==id);if(p)return p}for(const a of (S.legacyParts||S.parts)){const p=a.find(x=>x.id==id);if(p)return p}return null};
/* فقط لاگِ «انجام شد» (ptick)؛ لاگ‌های تایمر/دستی نشانهٔ انجام‌شدن نیستند */
const doneLog=(d,pid)=>S.logs.find(l=>l.src=='part'&&l.part==pid&&l.date==d);
const partTimeEntries=(d,pid)=>S.timeEntries.filter(x=>x.date==d&&x.part==pid);
const partTimeSeconds=(d,pid)=>partTimeEntries(d,pid).reduce((n,x)=>n+(+x.seconds||0),0);
/* جلوگیری از شمارش دوباره: دقایق لاگ «انجام شد» = طول پارت منهای زمان‌های ثبت‌شده */
function syncPartLog(d,pid){S.logs.filter(x=>x.src==='part'&&x.part===pid&&x.date===d).forEach(l=>{l.min=0})}
function partLessons(date,pid){const p=dayParts(date).find(x=>x.id===pid),a=p&&asg(date,p);return a?[a,...(a.half?.c?[a.half]:[])]:[{c:'',tp:''}]}
function reattributePartStudy(date,pid){
 const entries=S.timeEntries.filter(x=>x.date===date&&x.part===pid),lessons=partLessons(date,pid);
 const tagged=entries.filter(x=>x.courseId),legacy=entries.filter(x=>!x.courseId);
 for(const e of tagged){
  const lesson=lessons.find(x=>String(x.c)===String(e.courseId))||{c:e.courseId,tp:e.topicId||''};
  let log=S.logs.find(l=>l.id===e.logId);
  if(!log){log={id:e.logId||uid(),date,src:e.method==='timer'?'timer':'manual-time',part:pid,h:null};e.logId=log.id;S.logs.push(log)}
  Object.assign(log,{date,c:lesson.c||e.courseId||'',tp:e.topicId||lesson.tp||'',min:(+e.seconds||0)/60,src:e.method==='timer'?'timer':'manual-time',part:pid});
 }
 const groups=new Map();legacy.forEach(x=>{const k=String(x.createdAt||x.id)+'|'+x.method;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)});
 for(const group of groups.values()){
  /* Keep insertion order so legacy records retain their original lesson attribution. */
  const total=group.reduce((n,x)=>n+(+x.seconds||0),0),base=Math.floor(total/lessons.length),remainder=total-base*lessons.length;
  for(let n=0;n<Math.max(group.length,lessons.length);n++){
   const lesson=lessons[n],entry=group[n];
   if(!lesson){if(entry){S.logs=S.logs.filter(l=>l.id!==entry.logId);S.timeEntries=S.timeEntries.filter(x=>x.id!==entry.id)}continue}
   const seconds=base+(n===0?remainder:0);let e=entry;
   if(!e){const logId=uid();e={id:uid(),date,part:pid,seconds,method:group[0]?.method||'timer',createdAt:group[0]?.createdAt||Date.now(),logId};S.timeEntries.push(e)}else e.seconds=seconds;
   let log=S.logs.find(l=>l.id===e.logId);if(!log){log={id:e.logId||uid(),date,src:e.method==='timer'?'timer':'manual-time',part:pid,h:null};e.logId=log.id;S.logs.push(log)}
   Object.assign(log,{date,c:lesson.c||'',tp:lesson.tp||'',min:seconds/60,src:e.method==='timer'?'timer':'manual-time',part:pid});
  }
 }
 S.logs.filter(l=>l.date===date&&l.part===pid&&l.src==='part').forEach((l,i)=>{l.min=0;if(lessons[i]){l.c=lessons[i].c||'';l.tp=lessons[i].tp||''}});
}
function recordPartTime(date,pid,seconds,method,hour,courseId,topicId){
 const p=dayParts(date).find(x=>x.id===pid);if(!p)return;
 const a=asg(date,p),lesson=[a,...(a?.half?.c?[a.half]:[])].filter(Boolean).find(x=>String(x.c)===String(courseId));
 const cid=courseId||a?.c||'',tp=topicId||lesson?.tp||'';
 const logId=uid(),entry={id:uid(),date,part:pid,seconds:Math.floor(seconds),method,createdAt:Date.now(),logId,courseId:cid,topicId:tp};
 S.timeEntries.push(entry);S.logs.push({id:logId,date,c:cid,tp,min:seconds/60,src:method==='timer'?'timer':'manual-time',part:pid,h:hour});reattributePartStudy(date,pid);
}function reconcileStudyAttribution(){const keys=new Set(S.timeEntries.map(x=>x.date+'|'+x.part));keys.forEach(k=>{const z=k.split('|');reattributePartStudy(z[0],z[1])})}
const timerSeconds=()=>{const t=S.activeTimer;if(!t)return 0;return Math.max(0,Math.floor((+t.elapsedSec||0)+(t.running&&t.startedAt?(Date.now()-t.startedAt)/1000:0)))};
const clockText=n=>{n=Math.max(0,Math.floor(n));return [~~(n/3600),~~(n%3600/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')};
const timerPart=()=>{const t=S.activeTimer||TIMER_DRAFT;return t?dayParts(t.date).find(p=>p.id===t.part)||null:null};
const timerCourse=()=>{const t=S.activeTimer||TIMER_DRAFT,p=t&&dayParts(t.date).find(x=>x.id===t.part),a=t&&p&&asg(t.date,p),lesson=a&&[a,...(a.half?.c?[a.half]:[])].find(x=>String(x.c)===String(t.courseId));return lesson?cname(lesson.c):a?cname(a.c)+(a.half?.c?' + '+cname(a.half.c):''):'مطالعه آزاد'};
const noParts=()=>!Object.values(S.dayPlans||{}).some(a=>Array.isArray(a)&&a.length);
const purgeCourse=id=>{Object.keys(S.tpl).forEach(k=>{if(S.tpl[k].c==id)delete S.tpl[k]});Object.keys(S.ov).forEach(k=>{if(S.ov[k]&&S.ov[k].c==id)S.ov[k]=0})};
const purgeParts=date=>{
 const removed=new Set((S.dayPlans?.[date]||[]).map(p=>p.id));
 if(!removed.size)return;
 Object.keys(S.ov||{}).forEach(k=>{if(k.startsWith(date+'|')&&removed.has(k.slice(date.length+1)))delete S.ov[k]});
 const removedLogs=S.logs.filter(l=>l.date===date&&l.part&&removed.has(l.part));
 const logIds=new Set(removedLogs.map(l=>l.id));
 S.logs=S.logs.filter(l=>!(l.date===date&&l.part&&removed.has(l.part)));
 S.timeEntries=S.timeEntries.filter(x=>!(x.date===date&&removed.has(x.part)));
 S.studyRecords=S.studyRecords.filter(x=>!x.logId||!logIds.has(x.logId));
 S.backlog=(S.backlog||[]).filter(x=>!(x.date===date&&removed.has(x.partId)));
 if(S.analytics){
  if(Array.isArray(S.analytics.plans?.[date]))S.analytics.plans[date]=S.analytics.plans[date].filter(p=>!removed.has(p.id));
  if(Array.isArray(S.analytics.audit))S.analytics.audit=S.analytics.audit.filter(e=>!(e.date===date&&removed.has(e.partId)));
  if(Array.isArray(S.analytics.emergencies))S.analytics.emergencies=S.analytics.emergencies.map(e=>({...e,parts:(e.parts||[]).filter(p=>!(p.date===date&&removed.has(p.partId)))}));
 }
};
function fillParts(){const ps=ensureDayPlan(SPD);if(!ps.length)S.dayPlans[SPD]=[['پارت ۱',480,600],['پارت ۲',630,750],['پارت ۳',960,1080]].map(([name,s,e])=>({id:uid(),name,s,e}))}
function parseNaturalPartTemplate(raw,defaultPart=90,defaultBreak=15){
 const digits=String(raw||'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
 const words={'یک':'1','دو':'2','سه':'3','چهار':'4','پنج':'5','شش':'6','هفت':'7','هشت':'8','نه':'9','ده':'10'};
 const lines=digits.split(/[\n؛]+/).map(x=>x.trim()).filter(Boolean),groups=[];
 const clock=x=>{const a=x.split(':').map(Number),h=a[0],m=a.length>1?a[1]:0;if(!Number.isInteger(h)||!Number.isInteger(m)||h<0||h>24||m<0||m>59||(h===24&&m!==0))return null;return h*60+m};
 for(let i=0;i<lines.length;i++){
  let line=lines[i];for(const [w,n] of Object.entries(words))line=line.replace(new RegExp('(^|\\s)'+w+'(?=\\s*پارت)','g'),'$1'+n);
  const cm=line.match(/(\d+)\s*پارت/),rm=line.match(/(?:از\s*)?(?:ساعت\s*)?(\d{1,2}(?::\d{1,2})?)\s*تا\s*(\d{1,2}(?::\d{1,2})?)/);let subjectText='';if(cm){subjectText=line.slice(cm.index+cm[0].length,rm?rm.index:line.length).replace(/^(?:از\s*)?(?:ساعت\s*)?/,'').replace(/\bبا\b.*$/,'').replace(/\bو\b.*$/,'').trim()}
  if(!cm||!rm)throw Error('خط '+(i+1)+' باید تعداد پارت و بازهٔ ساعت را مشخص کند.');
  const count=+cm[1],start=clock(rm[1]),end=clock(rm[2]);
  if(!Number.isInteger(count)||count<1||count>12||start==null||end==null||end<=start)throw Error('تعداد پارت یا ساعت‌های خط '+(i+1)+' معتبر نیست.');
  let rest=defaultBreak;const br=line.match(/(\d+)\s*دقیقه\s*استراحت|استراحت\s*(\d+)\s*دقیقه/);
  if(br)rest=+(br[1]||br[2]);else if(/بدون\s*استراحت/.test(line))rest=0;
  if(rest<0||rest>180)throw Error('مدت استراحت خط '+(i+1)+' معتبر نیست.');
  const available=end-start-rest*(count-1),last=available-defaultPart*(count-1);
  if(available<=0||last<=0)throw Error('زمان خط '+(i+1)+' برای '+count+' پارت با پیش‌فرض فعلی کافی نیست.');
  const parts=[];let cursor=start;
  for(let j=0;j<count;j++){const duration=j===count-1?last:defaultPart;parts.push({s:cursor,e:cursor+duration,name:'پارت '+(j+1)});cursor+=duration+(j<count-1?rest:0)}
  groups.push({start,end,count,rest,subjectText,parts});
 }
 for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++)if(groups[i].start<groups[j].end&&groups[j].start<groups[i].end)throw Error('بازه‌های زمانی با یکدیگر هم‌پوشانی دارند.');
 return {groups,parts:groups.flatMap(g=>g.parts),total:groups.reduce((n,g)=>n+g.parts.length,0)};
}
function swapAcross(dA,a,dB,b){const A=asg(dA,findPart(a,dA)),B=asg(dB,findPart(b,dB));S.ov[dA+'|'+a]=B||0;S.ov[dB+'|'+b]=A||0;
const sw=o=>{if(o.date==dA&&o.part==a){o.date=dB;o.part=b}else if(o.date==dB&&o.part==b){o.date=dA;o.part=a}};
S.logs.forEach(sw);S.timeEntries.forEach(sw);
[[dA,a],[dB,b]].forEach(([d,pid])=>{const p=findPart(pid,d);S.logs.forEach(l=>{if(l.date==d&&l.part==pid&&p&&(l.src=='part'||l.src=='manual-time'))l.h=~~(p.s/60)});reattributePartStudy(d,pid)})}
let PART_PREVIEW=null,M=null,D={},V='home',OC=null,CD=today(),ST_DATE=today(),ST_RANGE_FROM=addD(today(),-29),ST_RANGE_TO=today(),PS='w',PMo=null,PYr=null,SD=null,SPD=today(),PERR='',PVm='l',TSCREEN=false,TIMER_FOCUS=false,WL=null,WAKE_PENDING=false,LT='',ANIM=true,FIRST=true,CEL='',DESK=false,DESKN=0,FOCUS_PID=null;
const err=m=>{const e=$('#merr');if(e)e.textContent=m;return false};
async function wake(){
 const eligible=()=>DESK||!!(TSCREEN&&S.activeTimer&&S.activeTimer.running);
 if(WL||WAKE_PENDING||!eligible()||!navigator.wakeLock)return;
 WAKE_PENDING=true;
 try{
  const lock=await navigator.wakeLock.request('screen');
  if(eligible()){WL=lock;WL.addEventListener('release',()=>{if(WL===lock)WL=null})}
  else await lock.release();
 }catch(e){WL=null}
 finally{WAKE_PENDING=false}
}
function relWake(){const lock=WL;WL=null;try{if(lock)lock.release()}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){wake();timerUpdate()}});
const modalH=()=>M?`<div class=back data-a=mback><div class="sheet${M.kind=='time'?' time-sheet':''}${M.kind=='img'?' image-sheet':''}" role=dialog aria-modal=true><div class=row><h2 class=grow>${M.t}</h2><button class=btn data-a=mclose>بستن</button></div>${M.b}<div id=merr class=err></div><div class=row style="margin-top:12px">${M.s?'<button class="btn p grow" data-a=msave>ذخیره</button>':''}${M.d?`<button class="btn d" data-a=mdel>${M.dl||'حذف'}</button>`:''}</div></div></div>`:'';
const PRESETS={'پایه یازدهم تجربی':[
{n:'ریاضی ۲',t:['فصل ۱: هندسه تحلیلی و جبر','فصل ۲: هندسه','فصل ۳: تابع','فصل ۴: مثلثات','فصل ۵: تابع نمایی و لگاریتم','فصل ۶: حد و پیوستگی','فصل ۷: آمار و احتمال']},
{n:'زیست‌شناسی ۲',t:['فصل ۱: تنظیم عصبی','فصل ۲: حواس','فصل ۳: دستگاه حرکتی','فصل ۴: تنظیم شیمیایی','فصل ۵: ایمنی','فصل ۶: تقسیم یاخته','فصل ۷: تولیدمثل','فصل ۸: تولیدمثل نهاندانگان','فصل ۹: پاسخ گیاهان به محرک‌ها']},
{n:'فیزیک ۲',t:['فصل ۱: الکتریسیته ساکن','فصل ۲: جریان الکتریکی و مدارهای جریان مستقیم','فصل ۳: مغناطیس و القای الکترومغناطیسی']},
{n:'شیمی ۲',t:['فصل ۱: قدر هدایای زمینی را بدانیم','فصل ۲: در پی غذای سالم','فصل ۳: پوشاک، نیازی پایان‌ناپذیر']},
{n:'زبان انگلیسی ۲',t:['درس ۱: Sense of Appreciation','درس ۲: Look it Up!','درس ۳: Renewable Energy']},
{n:'عربی ۲',t:[]},{n:'ادبیات فارسی ۲',t:[]},{n:'دین و زندگی ۲',t:[]},{n:'زمین‌شناسی',t:[]}]};
function presetCard(){return Object.keys(PRESETS).map(k=>{const miss=PRESETS[k].filter(c=>!S.courses.some(x=>x.name==c.n));return miss.length?`<div class=card><h2>درس‌های آماده</h2><p class="muted sm">${k}: ${fa(miss.length)} درس با فصل‌ها یک‌جا اضافه می‌شود.</p><button class="btn p" data-a=preset data-k="${k}">افزودن درس‌های ${k}</button></div>`:''}).join('')}
function coursesV(){
 if(OC&&C(OC))return courseDetail(C(OC));OC=null;
 const totalTopics=S.courses.reduce((n,c)=>n+c.topics.length,0),doneTopics=S.courses.reduce((n,c)=>n+c.topics.filter(t=>t.st==2).length,0);
 let h=`<div class="workspace-page courses-page"><header class="workspace-page-heading"><div class="workspace-page-heading-copy"><span class="workspace-page-kicker">SUBJECT LIBRARY · درس و مبحث</span><h1>درس‌های من</h1><p>ساختار درسی‌ات را مدیریت کن و پیشرفت هر درس را به‌صورت جداگانه دنبال کن.</p></div><div class="workspace-page-statlist"><div><small>درس‌ها</small><b>${fa(S.courses.length)}</b></div><div><small>مباحث</small><b>${fa(totalTopics)}</b></div><div><small>مباحث تمام‌شده</small><b>${fa(doneTopics)}</b></div></div></header><div class="courses-toolbar"><div class="classlinks-nav"><button class="btn" data-a="go" data-v="classlinksmath">لینک کلاس ریاضی</button><button class="btn" data-a="go" data-v="classlinkschem">لینک کلاس شیمی</button></div><button class="btn p courses-create-btn" data-a="newc">＋ درس تازه</button></div><div class="courses-grid">`;
 h+=S.courses.map(c=>{const p=prog(c),done=c.topics.filter(x=>x.st==2).length,active=c.topics.filter(x=>x.st==1).length;return `<article class="card course-card" data-a="opc" data-id="${c.id}" style="--course-color:${c.color}"><div class="course-card-accent"></div><div class="course-card-heading"><span class="course-card-icon">${cic(c.id)}</span><span class="course-card-percent">${fa(p)}٪</span></div><h2>${esc(c.name)}</h2><div class="course-card-progress"><div class="bar"><i style="width:${p}%;background:${c.color}"></i></div><div class="course-card-progress-caption"><span>پیشرفت درس</span><b>${fa(done)} از ${fa(c.topics.length)} مبحث</b></div></div><div class="course-card-footer"><span>${fa(c.topics.length)} مبحث</span><span>${fa(active)} در حال مطالعه</span><span class="course-card-open">مشاهدهٔ درس ←</span></div></article>`}).join('');
 if(!S.courses.length)h+='<div class="card courses-empty"><span>＋</span><b>هنوز درسی اضافه نکرده‌ای</b><p class="muted">از «درس تازه» استفاده کن یا یکی از ساختارهای آماده را اضافه کن.</p><button class="btn p" data-a="newc">افزودن اولین درس</button></div>';
 return h+'</div><div class="courses-presets">'+presetCard()+'</div></div>';
}

const STN=['شروع نشده','در حال مطالعه','تمام‌شده'],WN=['کم','متوسط','زیاد'];
function courseDetail(c){
 const p=prog(c),done=c.topics.filter(t=>t.st===2).length,active=c.topics.filter(t=>t.st===1).length;
 return `<div class="workspace-page course-detail-page" style="--course-color:${c.color}"><div class="course-detail-toolbar"><button class="btn" data-a="bc">← بازگشت به درس‌ها</button><button class="btn" data-a="editc" data-id="${c.id}">ویرایش درس</button></div><header class="course-detail-heading"><div class="course-detail-icon">${cic(c.id)}</div><div class="grow"><span class="workspace-page-kicker">SUBJECT OVERVIEW</span><h1>${esc(c.name)}</h1><p>مدیریت مباحث، وضعیت یادگیری و میزان تسلط بر این درس.</p></div><div class="course-detail-progress"><b>${fa(p)}٪</b><small>پیشرفت کلی</small></div></header><section class="course-detail-overview"><div class="course-detail-progressbar"><i style="width:${p}%;background:${c.color}"></i></div><div class="course-detail-kpis"><div><b>${fa(c.topics.length)}</b><small>کل مباحث</small></div><div><b>${fa(done)}</b><small>تمام‌شده</small></div><div><b>${fa(active)}</b><small>در حال مطالعه</small></div><div><b>${fa(Math.max(0,c.topics.length-done-active))}</b><small>شروع‌نشده</small></div></div></section><section class="card course-topic-panel"><div class="page-panel-heading page-panel-heading-row"><div><span class="workspace-page-kicker">TOPIC TRACKER</span><h2>مبحث‌ها</h2><p>وضعیت و اهمیت هر مبحث را جداگانه تغییر بده.</p></div><span class="tag">${fa(c.topics.length)} مبحث</span></div><div class="course-topic-list">${c.topics.map(t=>`<article class="trow course-topic-row"><button class="course-topic-state st st${t.st}" data-a="ts" data-c="${c.id}" data-p="${t.id}">${STN[t.st]}</button><span class="grow course-topic-name">${esc(t.name)}</span><button class="tag course-topic-priority" data-a="tw" data-c="${c.id}" data-p="${t.id}">اهمیت: ${WN[t.w-1]}</button><button class="btn d course-topic-delete" data-a="delt" data-c="${c.id}" data-p="${t.id}" aria-label="حذف مبحث">×</button></article>`).join('')||'<div class="page-empty-state"><b>هنوز مبحثی تعریف نشده</b><small>از فرم پایین، فصل‌ها و مباحث را اضافه کن.</small></div>'}</div><div class="course-add-topics"><label for="nt">افزودن مبحث (هر مبحث در یک خط)</label><textarea id="nt" rows="3" placeholder="نام هر فصل یا مبحث را در یک خط بنویس"></textarea><button class="btn p" data-a="addt" data-id="${c.id}">افزودن مباحث</button></div></section></div>`;
}

function courseForm(c){const x=c||{name:'',color:PAL[S.courses.length%PAL.length]};M={t:c?'ویرایش درس':'درس تازه',b:`<label>نام درس</label><input id=cn value="${esc(x.name)}"><label>آیکن (ایموجی؛ خالی = خودکار)</label><input id=ci maxlength=8 value="${esc(x.ic||'')}"><div class=row style="margin-top:6px">${['📐','⚡','🧪','🧬','📖','🕌','🌙','🌍','🌋','📊','💡','🎯'].map(e=>`<button type=button class=chip data-a=pickic data-e=${e}>${e}</button>`).join('')}</div><label>رنگ</label><div>${PAL.map(p=>`<label class=sw style="background:${p}"><input type=radio name=cc value=${p}${p==x.color?' checked':''}></label>`).join('')}</div>`,
s(){const n=$('#cn').value.trim();if(!n)return err('نام درس را بنویس.');const o={name:n,ic:$('#ci').value.trim().slice(0,8),color:$('input[name=cc]:checked').value};if(c)Object.assign(c,o);else{const z={id:uid(),topics:[],w:3,...o};S.courses.push(z);OC=z.id}return true},
d:c?()=>{S.courses=S.courses.filter(z=>z!==c);purgeCourse(c.id);OC=null}:null};render()}
function barChart(ds){const mx=Math.max(60,...ds.map(d=>Math.max(d.a,d.p))),h=v=>v/mx*100;return`<svg viewBox="0 0 320 150" class=ch role=img aria-label="ساعت مطالعه در هفت روز گذشته"><line class=gx x1=0 x2=320 y1=120 y2=120 />${ds.map((d,i)=>{const x=8+i*45;return`<rect class=bp x=${x} y=${120-h(d.p)} width=16 height=${h(d.p)} rx=3 /><rect class=ba x=${x+18} y=${120-h(d.a)} width=16 height=${h(d.a)} rx=3 /><text class=tx x=${x+17} y=${116-h(Math.max(d.a,d.p))} text-anchor=middle>${d.a?fh(d.a):''}</text><text class=tx x=${x+17} y=136 text-anchor=middle>${DS[d.w]}</text>`}).join('')}</svg>`}
const lstreak=()=>{const a=[...new Set(S.logs.filter(l=>l.min>0).map(l=>l.date))].sort();let b=0,r=0;a.forEach((d,i)=>{r=i&&diff(d,a[i-1])==1?r+1:1;b=Math.max(b,r)});return b};
const jml=(y,m)=>m<7?31:m<12?30:(g2j(...j2g(y,12,30))[1]==12?30:29);
const isoJ=(y,m,d)=>{const g=j2g(y,m,d);return g[0]+'-'+p2(g[1])+'-'+p2(g[2])};
const rangeMin=(a,b)=>S.logs.filter(l=>l.date>=a&&l.date<=b).reduce((s,l)=>s+l.min,0);
const monthMin=(y,m)=>rangeMin(isoJ(y,m,1),isoJ(y,m,jml(y,m))),yearMin=y=>rangeMin(isoJ(y,1,1),isoJ(y,12,jml(y,12)));
const yearDays=y=>Array.from({length:12},(_,i)=>jml(y,i+1)).reduce((a,b)=>a+b,0);
const goalTargets=()=>({daily:0,monthly:0,yearly:0,monthDays:0,yearDays:0});
const gbar=()=>'';
const weakest=()=>{if(S.courses.length<2)return null;const t=today(),r=S.courses.map(c=>({c,m:S.logs.filter(l=>l.c==c.id&&diff(t,l.date)>=0&&diff(t,l.date)<7).reduce((a,l)=>a+l.min,0)})).sort((a,b)=>a.m-b.m);return r[0].m<r[r.length-1].m?r[0]:null};
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const ICONS={record:'<path d="M8 3h8l4 4v14H4V3zM8 12h8M8 16h8"/>',exams:'<path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/>',home:'<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',plan:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',courses:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4zM5 17a3 3 0 013-3h11"/>',stats:'<path d="M5 20V10M12 20V4M19 20v-7"/>',options:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'};
const navH0=v=>`<div>${[['home','خانه'],['plan','برنامه'],['courses','درس‌ها'],['stats','آمار'],['options','تنظیمات']].map(([k,n])=>`<button class="${v==k?'on':''}" data-a=go data-v=${k}>${ico(k,22)}<span>${n}</span></button>`).join('')}</div>`;
const navH=v=>navH0(v);
function ring(p,txt){const c=2*Math.PI*44,o=c*(1-Math.min(1,p));return`<svg viewBox="0 0 100 100" width=92 height=92 style="direction:ltr" aria-hidden=true><circle cx=50 cy=50 r=44 fill=none stroke="currentColor" stroke-opacity=.25 stroke-width=8 /><circle cx=50 cy=50 r=44 fill=none stroke="currentColor" stroke-width=8 stroke-linecap=round class=rg style="--c:${c}" stroke-dasharray="${c}" stroke-dashoffset="${o}" transform="rotate(-90 50 50)"/><text x=50 y=57 text-anchor=middle font-size=22 font-weight=700 fill="currentColor">${txt}</text></svg>`}

Object.assign(ICONS,{pen:'<path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/>',plus:'<path d="M12 5v14M5 12h14"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',check:'<path d="M5 12l5 5 9-10"/>',grip:'<circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/>',cr:'<path d="M9 6l6 6-6 6"/>',cl:'<path d="M15 6l-6 6 6 6"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13a2 2 0 002 2h6a2 2 0 002-2l1-13"/><path d="M10 11v6M14 11v6"/>'});
Object.assign(ICONS,{
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7 3v4M17 3v4M3 10h18"/>',
 'calendar-days':'<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M8 2.8v3.8M16 2.8v3.8M3 9.5h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01"/>',
 'calendar-check':'<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M8 2.8v3.8M16 2.8v3.8M3 9.5h18M8 15l2.2 2.2L16.5 11"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
 images:'<rect x="7" y="7" width="14" height="14" rx="2"/><path d="M17 7V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h2"/><circle cx="11" cy="11" r="1.4"/><path d="m21 16-4-4-6 7"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',
 'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16.5 9"/>',
 'book-open':'<path d="M3 5.5A2.5 2.5 0 015.5 3H12v17H5.5A2.5 2.5 0 013 17.5zM21 5.5A2.5 2.5 0 0018.5 3H12v17h6.5a2.5 2.5 0 002.5-2.5z"/>',
 'graduation-cap':'<path d="m2 10 10-5 10 5-10 5z"/><path d="M6 12v5c3.5 2.5 8.5 2.5 12 0v-5M22 10v6"/>',
 'chart-line':'<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 6-7"/>',
 'clipboard-list':'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 9h6M9 13h6M9 17h3"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 flame:'<path d="M12 22c4.2 0 7-2.7 7-6.5 0-3.1-1.8-5.3-4.3-8.5-.3 2-1.3 3.1-2.2 3.7C12.2 7.3 10 4.7 8.2 2 8.7 7.2 5 9.6 5 15.3 5 19.2 7.8 22 12 22z"/><path d="M12 22c-1.8-1-2.6-2.5-2.6-4.1 0-1.7 1-3.2 2.6-4.8 1.7 1.7 2.7 3.1 2.7 4.8 0 1.6-.9 3.2-2.7 4.1z"/>',
 sparkles:'<path d="m12 3 1.3 5.1L18 10l-4.7 1.5L12 17l-1.3-5.5L6 10l4.7-1.9zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8zM5 3l.7 2L8 6l-2.3.8L5 9l-.7-2.2L2 6l2.3-1z"/>',
 'pen-line':'<path d="m12 20 8-8-4-4-8 8-1 5zM14 6l4 4"/>',
 'layout-dashboard':'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="11" width="7" height="10" rx="1.5"/><rect x="3" y="14" width="8" height="7" rx="1.5"/>'
});
const ico=(k,sz)=>{
 const key=Object.prototype.hasOwnProperty.call(ICONS,k)?k:'sparkles';
 const size=Number.isFinite(+sz)?Math.max(12,Math.min(64,+sz)):18;
 return `<svg class="app-icon" data-icon="${key}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[key]}</svg>`;
};
const partOpts=(d,ex)=>dayParts(d).filter(p=>p.id!=ex).map(p=>`<option value=${p.id}>${esc(p.name)} (${ftime(p.s)} تا ${ftime(p.e)})</option>`).join('')||'<option value="">پارتی نیست</option>';
const startCard=()=>noParts()?`<div class="card home-setup-card"><h2>اول پارت‌بندی را بساز</h2><p class=muted>پارت یعنی زمانی که می‌خواهی در آن درس بخوانی (مثلاً ۸ تا ۱۰). درس‌هایت فقط داخل پارت‌ها چیده می‌شوند.</p><div class=row><button class="btn p" data-a=presetAll>ساخت پارت‌های پیشنهادی</button><button class=btn data-a=go data-v=options>تنظیم دستی</button></div></div>`:'';
function timeButton(date,p){const sec=partTimeSeconds(date,p.id),active=S.activeTimer&&S.activeTimer.date==date&&S.activeTimer.part==p.id;return`<button class="time-add${sec?' has-time':''}" data-a=timeMenu data-date=${date} data-pid=${p.id}>${ico('clock',14)}${active?'تایمر فعال':sec?fsec(sec)+' ثبت‌شده':'ثبت زمان'}</button>`}
function activeBar(){const t=S.activeTimer;if(!t||TSCREEN)return'';return`<div class="card tbar"><div class=grow><b>${t.running?'تایمر در حال اجراست':'تایمر متوقف است'}</b> · ${esc(timerCourse())}<div class="muted sm" id=barClock style="direction:ltr;text-align:right">${clockText(timerSeconds())}</div></div><button class="btn p" data-a=timerOpen>باز کردن</button><button class="btn d" data-a=timerCancel>لغو</button></div>`}
function dayList(date){const ps=dayParts(date);if(!ps.length)return`<div class=empty><b>برای این روز پارتی تعریف نشده</b><p class="muted sm">زمان‌های مطالعه‌ات را در تنظیمات، بخش پارت‌بندی، تعیین کن.</p><button class="btn p" data-a=go data-v=options>رفتن به پارت‌بندی</button></div>`;
const isT=date==today(),nm=nowMin();
return`<div class=tlv>${ps.map(p=>{const a=asg(date,p),dn=doneLog(date,p.id),live=isT&&nm>=p.s&&nm<p.e,len=p.e-p.s;
if(!a)return`<div class=tr data-date=${date} data-pid=${p.id}><div class="tn e">${ico('plus',20)}</div><div class="pc empty" data-a=editp data-date=${date} data-pid=${p.id}><div class=row style="flex-wrap:nowrap"><b class=grow>${esc(p.name)}</b><span class=cp>${ico('clock',14)}${ftime(p.s)} تا ${ftime(p.e)}</span></div><div class="muted sm" style="margin-top:6px">خالی است؛ برای افزودن درس بزن.</div><div class=chips>${timeButton(date,p)}</div></div></div>`;
const tp=T_(a.c,a.tp),half=a.half?.c?`<div class="half-part-display"><span class="half-part-label">نیم‌پارت دوم</span><b>${cic(a.half.c)} ${esc(cname(a.half.c))}</b><small>${T_(a.half.c,a.half.tp)?esc(T_(a.half.c,a.half.tp).name):''}${a.half.n?((T_(a.half.c,a.half.tp)?' · ':'')+esc(a.half.n)):''}</small></div>`:'';
return`<div class=tr data-date=${date} data-pid=${p.id} data-has=1 style="--c:${ccol(a.c)}"><div class=tn>${ico(dn?'check':'courses',20)}</div><div class="pc${dn?' done':''}${live?' live':''}"><div class=row style="flex-wrap:nowrap;align-items:flex-start"><div class=grow data-a=editp data-date=${date} data-pid=${p.id} style="min-width:0;cursor:pointer"><div class=pt>${cic(a.c)} ${esc(cname(a.c))}${live?'<span class="tg now">اکنون</span>':''}</div><div class="muted sm">${tp?esc(tp.name):''}${a.n?(tp?' · ':'')+esc(a.n):''}</div>${half}</div><div class=pb><button class="ck${dn?' on':''}${LT==date+'|'+p.id?' pop':''}" data-a=ptick data-date=${date} data-pid=${p.id} aria-label="انجام شد">${dn?'✓':''}</button><span class=gr data-dr=1 aria-label="جابه‌جایی">${ico('grip',20)}</span></div></div><div class=chips><span class=cp>${ico('clock',14)}${ftime(p.s)} تا ${ftime(p.e)}</span><span class=cp>${fmin(len)}</span><span class=cp>${esc(p.name)}</span><button class="cp ed" data-a=editp data-date=${date} data-pid=${p.id}>${ico('pen',14)}ویرایش</button>${timeButton(date,p)}</div></div></div>`}).join('')}</div>`}

function partForm(date,pid){const p=findPart(pid,date),a=asg(date,p),k=date+'|'+pid,x=a||{c:S.courses[0]?.id||'',tp:'',n:''},h=a?.half||{c:S.courses[1]?.id||'',tp:'',n:''},dopts=[];
for(let i=-7;i<=28;i++){const d=addD(date,i);dopts.push(`<option value=${d}${d==date?' selected':''}>${DAYS[wd(d)]} ${fj(d)}</option>`)}
M={date,pid,t:esc(p.name)+' · '+ftime(p.s)+' تا '+ftime(p.e),dl:'پاک کردن',b:`<div class="muted sm">${DAYS[wd(date)]} ${fj(date,1)}</div><label>درس اول</label><select id=pc data-a=cchg data-t=pt>${courseOpts(x.c)}</select><label>مبحث درس اول</label><select id=pt>${topicOpts(x.c,x.tp)}</select><label>یادداشت درس اول</label><input id=pn value="${esc(x.n||'')}"><label class="half-part-toggle"><input type=checkbox id=halfEnabled data-a=halfToggle ${a?.half?.c?'checked':''}> فعال‌کردن نیم‌پارت · افزودن درس دوم</label><div id=halfFields class="half-part-fields" ${a?.half?.c?'':'hidden'}><div class="half-part-fields-title">نیم‌پارت دوم <small>نیمهٔ دوم همین بازهٔ زمانی</small></div><label>درس دوم</label><select id=phc data-a=cchg data-t=pht>${courseOpts(h.c)}</select><label>مبحث درس دوم</label><select id=pht>${topicOpts(h.c,h.tp)}</select><label>یادداشت درس دوم</label><input id=phn value="${esc(h.n||'')}"><p class="muted sm">زمان کل پارت تغییر نمی‌کند؛ تایمر و ثبت زمان، مدت این پارت را بین دو درس به‌صورت مساوی تقسیم می‌کنند.</p></div>${a?`<div class=mvbox><label>جابه‌جایی به</label><div class=row><select id=mvd data-a=mvchg style="flex:1 1 140px;width:auto">${dopts.join('')}</select><select id=mvp style="flex:1 1 120px;width:auto">${partOpts(date,pid)}</select></div><button class=btn style="margin-top:8px" data-a=mvgo data-date=${date} data-pid=${pid}>جابه‌جا کن</button></div>`:''}`,
s(){const c=$('#pc').value;if(!c)return err('اول در بخش «درس‌ها» یک درس اضافه کن.');const useHalf=$('#halfEnabled')?.checked,second=$('#phc')?.value||'';if(useHalf&&!second)return err('برای نیم‌پارت، درس دوم را هم انتخاب کن.');if(useHalf&&second===c)return err('درس دوم باید با درس اول متفاوت باشد.');const v={c,tp:$('#pt').value,n:$('#pn').value.trim()};if(useHalf)v.half={c:second,tp:$('#pht').value,n:$('#phn').value.trim()};S.ov[k]=v;reattributePartStudy(date,pid);return true},
d:a?()=>{S.ov[k]=0;reattributePartStudy(date,pid)}:null};render()}
const wkLabel=()=>{const ws=addD(CD,-wd(CD)),we=addD(ws,6),k=Math.round(diff(ws,addD(today(),-wd(today())))/7);return{t:fj(ws)+' تا '+fj(we),r:k==0?'هفته‌ی جاری':k>0?fa(k)+' هفته بعد':fa(-k)+' هفته قبل'}};
function strip(){const ws=addD(CD,-wd(CD)),t=today();return`<div class=strip>${DAYS.map((n,i)=>{const d=addD(ws,i),ps=dayParts(d),f=ps.filter(p=>asg(d,p)).length,dots=[...new Set(ps.map(p=>asg(d,p)?.c).filter(Boolean))].slice(0,3);return`<button class="sd${d==CD?' on':''}${d==t?' td':''}" data-a=pday data-d=${d} aria-label="${n}"><small>${DS[i]}</small><b>${fa(J(d)[2])}</b><span class=dots>${dots.map(c=>`<i style="--c:${ccol(c)}"></i>`).join('')||'<i class=e></i>'}</span><small>${ps.length?fa(f)+'/'+fa(ps.length):'—'}</small></button>`}).join('')}</div>`}
function board(){const ws=addD(CD,-wd(CD)),all=Array.from({length:7},(_,i)=>dayParts(addD(ws,i))).flat();if(!all.length)return'';const lo=Math.floor(Math.min(...all.map(p=>p.s))/60),hi=Math.ceil(Math.max(...all.map(p=>p.e))/60),H=hi-lo,u=Math.max(12,Math.min(26,Math.floor(200/H)));let hrs='';for(let h=lo;h<=hi;h++)hrs+=`<span style="top:${(h-lo)*u}px">${fa(h)}</span>`;
return`<div class=card><h2>نمای کلی هفته</h2><div class=bh><span></span>${DS.map((x,i)=>`<small class="${addD(ws,i)==CD?'on':''}">${x}</small>`).join('')}</div><div class=bb style="height:${H*u}px"><div class=bx>${hrs}</div>${DAYS.map((n,i)=>{const d=addD(ws,i);return`<div class="bc${d==CD?' on':''}" data-a=pday data-d=${d}>${dayParts(d).map(p=>{const a=asg(d,p);return`<i style="--c:${a?ccol(a.c):'var(--muted)'};top:${(p.s-lo*60)/60*u}px;height:${Math.max(4,(p.e-p.s)/60*u-2)}px;${a?'':'opacity:.35'}"></i>`}).join('')}</div>`}).join('')}</div><p class="muted sm">هر ستون یک روز و هر رنگ یک درس است؛ کم‌رنگ یعنی پارت خالی.</p></div>`}
function weekV(){
 const w=wkLabel(),ps=dayParts(CD),tot=planOn(CD),filled=ps.filter(p=>asg(CD,p)).length;
 const ws=addD(CD,-wd(CD)),weekPs=Array.from({length:7},(_,i)=>dayParts(addD(ws,i))).flat();
 const weekMinutes=weekPs.reduce((n,p)=>n+p.e-p.s,0),weekFilled=Array.from({length:7},(_,i)=>{const d=addD(ws,i);return dayParts(d).filter(p=>asg(d,p)).length}).reduce((a,b)=>a+b,0);
 const dayName=DAYS[wd(CD)],dayDate=fj(CD,1);
 return `${startCard()}<div class="planner-page planner-week">
  <header class="planner-heading">
   <div><span class="planner-eyebrow">برنامه‌ریزی تحصیلی</span><h1>برنامهٔ مطالعه</h1><p>برنامهٔ هفتگی‌ات را ببین، مدیریت کن و پیشرفت هر روز را ثبت کن.</p></div>
   <div class="planner-heading-date"><span>${dayName}</span><b>${dayDate}</b></div>
  </header>
  <div class="planner-week-nav">
   <button class="planner-nav-btn" data-a="wk" data-k="-1" aria-label="هفتهٔ قبل">${ico('cr',18)}</button>
   <div class="planner-week-label"><b>${w.t}</b><span>${w.r}</span></div>
   <button class="planner-nav-btn" data-a="wk" data-k="1" aria-label="هفتهٔ بعد">${ico('cl',18)}</button>
   ${CD!==today()?'<button class="planner-today-btn" data-a="tod">بازگشت به امروز</button>':''}
  </div>
  <section class="planner-day-section"><div class="planner-section-label"><b>روزهای هفته</b><span>برای مشاهدهٔ برنامه، یک روز را انتخاب کن</span></div><div class="planner-day-rail">${strip()}</div></section>
  <div class="planner-layout">
   <main class="planner-main">
    <section class="planner-panel">
     <div class="planner-panel-head"><div><span class="planner-eyebrow">برنامهٔ روزانه</span><h2>${dayName}، ${dayDate}</h2><p>${ps.length?`از ${fa(ps.length)} پارت، ${fa(filled)} پارت به درس اختصاص داده شده`:'برای این روز هنوز پارت تعریف نشده است'}</p></div><button class="btn p planner-edit-parts" data-a="go" data-v="options">${ico('calendar',16)} مدیریت پارت‌ها</button></div>
     <div class="planner-metrics"><div><span>تعداد پارت‌ها</span><b>${fa(ps.length)}</b></div><div><span>زمان برنامه‌ریزی‌شده</span><b>${fmin(tot)}</b></div><div><span>پارت‌های تکمیل‌شده</span><b>${fa(ps.filter(p=>doneLog(CD,p.id)).length)}</b></div></div>
     <div class="planner-schedule">${dayList(CD)}</div>
     <div class="planner-clear-actions"><button class="btn d" data-a="clearPlanDay">پاک‌کردن برنامهٔ این روز</button><button class="btn d" data-a="clearPlanWeek">پاک‌کردن برنامهٔ این هفته</button></div>
    </section>
   </main>
   <aside class="planner-aside">
    <section class="planner-aside-card planner-week-overview"><div class="planner-aside-heading"><div><span class="planner-eyebrow">نمای کلی</span><h2>ترکیب هفته</h2></div><span class="planner-aside-icon">${ico('calendar-days',19)}</span></div><div class="planner-aside-stats"><div><b>${fa(weekPs.length)}</b><span>پارت در هفته</span></div><div><b>${fmin(weekMinutes)}</b><span>زمان برنامه‌ریزی</span></div></div>${board()}</section>
    <section class="planner-aside-card planner-poster-card"><span class="planner-eyebrow">خروجی برنامه</span><h2>پوستر برنامه</h2><p>برنامهٔ روز، هفته یا بازهٔ دلخواه را به شکل تصویر ذخیره کن.</p><div class="planner-poster-actions"><button class="btn p" data-a="planImgToday">${ico('image',16)} پوستر امروز</button><button class="btn" data-a="planImgWeek">${ico('images',16)} پوستر هفته</button></div><div class="planner-range-poster"><b>پوستر بازهٔ دلخواه</b>${jalaliDateField('planPosterFrom','از تاریخ',today())}${jalaliDateField('planPosterTo','تا تاریخ',addD(today(),2))}<button class="btn p" data-a="planImgRange">ساخت پوستر بازه</button><small>همهٔ روزهای بازه، حتی روزهای بدون برنامه، نمایش داده می‌شوند.</small></div></section>
    <p class="planner-hint">${ico('info',15)} برای ویرایش هر پارت روی آن بزن؛ برای جابه‌جایی از دستگیرهٔ کنار پارت استفاده کن.</p>
   </aside>
  </div>
 </div>`;
}
function planV(){return `<div class="planner-view-tabs" role="tablist" aria-label="نمای برنامه">${[['w','هفتگی'],['m','ماهانه'],['y','سالانه']].map(([k,n])=>`<button class="planner-view-tab${PS==k?' is-active':''}" data-a="pv" data-k="${k}" role="tab" aria-selected="${PS==k?'true':'false'}">${n}</button>`).join('')}</div>`+(PS=='w'?weekV():PS=='m'?monthV():yearV())}function monthV(){
 if(!PMo){const j=J(today());PMo=[j[0],j[1]]}
 const[y,m]=PMo,n=jml(y,m),first=isoJ(y,m,1),t=today(),off=wd(first),cj=J(t);
 if(!SD||J(SD)[0]!==y||J(SD)[1]!==m)SD=cj[0]===y&&cj[1]===m?t:first;
 let cells='<span></span>'.repeat(off),planned=0,active=0,partsCount=0,maxDay=1;
 for(let day=1;day<=n;day++)maxDay=Math.max(maxDay,planOn(isoJ(y,m,day)));
 for(let day=1;day<=n;day++){const dt=isoJ(y,m,day),mins=planOn(dt),ps=dayParts(dt).filter(p=>asg(dt,p));planned+=mins;if(mins>0)active++;partsCount+=ps.length;cells+='<button class="mc'+(dt===t?' td':'')+(dt===SD?' sel':'')+'" data-a="sday" data-d="'+dt+'" style="--r:'+Math.round(Math.min(1,mins/maxDay)*45)+'%"><b>'+fa(day)+'</b><small>'+(mins?fmin(mins):'—')+'</small></button>'}
 const selectedParts=dayParts(SD).filter(p=>asg(SD,p)).slice().sort((a,b)=>a.s-b.s);
 return '<div class="planner-period-head"><button class="btn" data-a="mnav" data-k="-1">ماه قبل</button><div><span>تقویم برنامه‌ریزی</span><b>'+MONTHS[m-1]+' '+fa(y)+'</b></div><button class="btn" data-a="mnav" data-k="1">ماه بعد</button></div>'+
 '<section class="planner-period-summary"><div><small>زمان برنامه‌ریزی‌شده</small><b>'+fmin(planned)+'</b></div><div><small>روزهای دارای برنامه</small><b>'+fa(active)+' روز</b></div><div><small>مجموع پارت‌ها</small><b>'+fa(partsCount)+'</b></div></section>'+
 '<section class="card planner-month-calendar"><div class="mg">'+DS.map(x=>'<span class=mh>'+x+'</span>').join('')+cells+'</div><p class="muted sm">خانه‌های پررنگ‌تر، روزهایی با زمان برنامه‌ریزی‌شدهٔ بیشتر را نشان می‌دهند. برای دیدن برنامهٔ یک روز، روی تاریخ آن بزن.</p></section>'+
 '<section class="card planner-selected-day"><div class="row"><div class="grow"><span class="planner-eyebrow">برنامهٔ انتخاب‌شده</span><h2>'+DAYS[wd(SD)]+' · '+fj(SD,1)+'</h2><p class="muted sm">'+(selectedParts.length?fa(selectedParts.length)+' پارت · '+fmin(planOn(SD)):'برای این روز هنوز برنامه‌ای چیده نشده است.')+'</p></div><button class="btn p" data-a="go" data-v="options">مدیریت پارت‌ها</button></div>'+(selectedParts.length?dayList(SD):'<div class="planner-empty-day">برای این روز پارت تعریف کن تا در تقویم ماهانه نمایش داده شود.</div>')+'</section>';
}
