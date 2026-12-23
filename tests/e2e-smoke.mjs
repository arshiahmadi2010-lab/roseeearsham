import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { chromium } from 'playwright';

const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{
  try{
    const pathname=new URL(req.url,'http://127.0.0.1').pathname;
    const file=resolve(root,pathname==='/'?'index.html':'.'+pathname);
    if(!file.startsWith(root)){res.writeHead(403).end();return}
    const body=await readFile(file);
    res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream','cache-control':'no-store'}).end(body);
  }catch{res.writeHead(404).end('Not found')}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
  browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
  const context=await browser.newContext({serviceWorkers:'block'});
  const page=await context.newPage();
  const errors=[];
  page.setDefaultTimeout(6000);
  page.setDefaultNavigationTimeout(10000);
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/assistant',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({answer:'پاسخ آزمایشی'})}));
  const routes=[
    ['home','امروز'],['plan','هفتگی'],['record','ثبت عملکرد'],['strategy','استراتژی و نقشهٔ راه'],
    ['exams','آزمون‌ها و تحلیل'],['courses','درس'],['stats','آمار مطالعه'],['options','تنظیمات'],
    ['reviews','مرور زمان‌بندی‌شده'],['resources','کتابخانهٔ منابع'],['academic','تحلیل درس و مبحث'],
    ['roadmap','نقشهٔ راه'],['scenarios','طراحی سناریوی برنامه'],['backlog','صف جبران عقب‌ماندگی'],
    ['recommendations','پیشنهادهای داده‌محور'],['assistant','دستیار هوشمند مطالعه']
  ];
  for(const [route,expected] of routes){
    console.log('Checking route: '+route);
    await page.goto(origin+'/#'+route,{waitUntil:'load'});
    await page.locator('#app').waitFor();
    await page.waitForTimeout(120);
    const text=await page.locator('#app').innerText();
    assert.ok(text.trim().length>10,route+' page must render content. Page errors: '+errors.join(' | '));
    if(route!=='courses'&&route!=='plan'&&route!=='home')assert.ok(text.includes(expected),route+' page heading/content missing: '+expected);
  }
  const mapContext=await browser.newContext({viewport:{width:1440,height:900},serviceWorkers:'block'});
  const mapPage=await mapContext.newPage();
  mapPage.setDefaultTimeout(6000);
  mapPage.on('pageerror',e=>errors.push('24-hour clock: '+e.message));
  await mapPage.goto(origin+'/#home',{waitUntil:'load'});
  await mapPage.evaluate(()=>{
    const date=today(),cid='timeline-course';
    S.courses=[{id:cid,name:'زیست‌شناسی',color:'#2f9e8f',w:3,ic:'',topics:[]}];
    S.dayPlans[date]=[
      {id:'timeline-morning',s:55,e:115,name:'مطالعهٔ صبح'},
      {id:'timeline-noon',s:690,e:750,name:'عبور از ظهر'},
      {id:'timeline-afternoon',s:790,e:890,name:'مطالعهٔ عصر'},
      {id:'timeline-overlap',s:820,e:860,name:'پارت هم‌زمان'},
      {id:'timeline-night',s:1400,e:1430,name:'مرور شب'},
      {id:'timeline-unassigned',s:300,e:330,name:'پارت بدون تخصیص'}
    ];
    S.ov=S.ov||{};
    for(const id of ['timeline-morning','timeline-noon','timeline-afternoon','timeline-overlap','timeline-night'])S.ov[date+'|'+id]={c:cid,tp:'',n:''};
    S.activeTimer=null;save();render();
  });
  await mapPage.locator('.home-day-dial-card').waitFor({state:'attached'});
  const dayClock=await mapPage.evaluate(()=>({
    segments:[...document.querySelectorAll('.home-clock-part')].map(x=>({id:x.dataset.pid,lane:Number(x.dataset.lane),d:x.querySelector('.home-clock-part-arc')?.getAttribute('d'),cls:x.className.baseVal})),
    ticks:document.querySelectorAll('.home-clock-hour-tick').length,
    labels:[...document.querySelectorAll('.home-clock-hour-label')].map(x=>x.textContent),
    clock:document.querySelector('#homeClockTime')?.textContent,
    hand:document.querySelector('#homeClockNowHand')?.getAttribute('transform'),
    dial:document.querySelector('.home-clock-dial')?.getAttribute('viewBox'),
    centerFill:getComputedStyle(document.querySelector('.home-clock-center-time')).fill,
    extras:!!document.querySelector('.home-clock-summary,.home-clock-legend,.home-clock-footer,.home-clock-live'),
    layout:(()=>{const grid=document.querySelector('.home-today-overview-grid-v2')?.getBoundingClientRect(),c=document.querySelector('.home-today-clock-wrap')?.getBoundingClientRect(),f=document.querySelector('.home-today-focus-wrap')?.getBoundingClientRect();return {gridLeft:grid?.left,gridRight:grid?.right,clockLeft:c?.left,focusRight:f?.right,gridWidth:grid?.width}})()
  }));
  assert.equal(dayClock.ticks,24,'the single clock must display all 24 hourly ticks');
  assert.equal(dayClock.labels.length,8,'the 24-hour dial must label every three hours');
  assert.equal(dayClock.segments.length,6,'all six daily parts must be drawn exactly once on the same dial');
  for(const id of ['timeline-morning','timeline-noon','timeline-afternoon','timeline-overlap','timeline-night','timeline-unassigned'])assert.equal(dayClock.segments.filter(x=>x.id===id).length,1,'each part must have one visible arc: '+id);
  assert.notEqual(dayClock.segments.find(x=>x.id==='timeline-afternoon').lane,dayClock.segments.find(x=>x.id==='timeline-overlap').lane,'overlapping parts must use separate concentric lanes');
  assert.ok(dayClock.segments.every(x=>typeof x.d==='string'&&x.d.startsWith('M ')),'each schedule arc must have a valid SVG path');
  assert.ok(dayClock.segments.find(x=>x.id==='timeline-unassigned').cls.includes('is-unassigned'),'unassigned parts must remain visible and distinct');
  assert.ok(dayClock.clock&&dayClock.hand?.startsWith('rotate('),'the live time and analog hand must render');
  assert.equal(dayClock.centerFill,'rgb(255, 255, 255)','digital clock digits must stay white');
  assert.equal(dayClock.extras,false,'the clock should not show extra summary or legend decorations');
  assert.ok(Math.abs(dayClock.layout.clockLeft-dayClock.layout.gridLeft)<2&&Math.abs(dayClock.layout.focusRight-dayClock.layout.gridRight)<2,'clock and focus columns should align to the overview grid edges: '+JSON.stringify(dayClock.layout));
  await mapPage.locator('.home-clock-part[data-pid="timeline-morning"]').click();
  const editState=await mapPage.evaluate(()=>({date:M?.date,pid:M?.pid}));
  assert.equal(editState.pid,'timeline-morning','clicking a clock arc must open that exact part for editing');
  await mapPage.evaluate(()=>{M=null;render()});
  await mapPage.locator('.home-v4-stat').first().scrollIntoViewIfNeeded();
  const hoverTarget=await mapPage.locator('.home-v4-stat').first().boundingBox();
  await mapPage.mouse.move(hoverTarget.x+hoverTarget.width/2,hoverTarget.y+hoverTarget.height/2);
  await mapPage.waitForTimeout(80);
  assert.equal(await mapPage.locator('.home-v4-stat').first().evaluate(x=>x.classList.contains('is-pointer-active')),true,'mouse movement should activate the shared pointer surface');
  await mapPage.evaluate(()=>{const b=document.createElement('button');b.id='plannerUxClickProbe';b.className='btn';b.textContent='probe';b.style.cssText='position:fixed;top:18px;left:18px;z-index:20000;width:104px;height:52px';document.body.appendChild(b)});
  const probe=await mapPage.locator('#plannerUxClickProbe').boundingBox();
  await mapPage.mouse.move(probe.x+probe.width/2,probe.y+probe.height/2);
  await mapPage.locator('#plannerUxClickProbe').click();
  assert.equal(await mapPage.locator('#plannerUxClickProbe .mouse-ripple').count(),1,'clicks should create the common ripple response');
  await mapPage.locator('#plannerUxClickProbe').evaluate(x=>x.remove());
  await mapContext.close();
  await page.goto(origin+'/#record');
  await page.locator('#recordAddReview').waitFor({state:'attached'});
  assert.equal(await page.locator('#recordAddReview').count(),1,'study record should offer review scheduling');
  await page.goto(origin+'/#options');
  await page.locator('.settings-tabs').waitFor({state:'attached'});
  assert.equal(await page.locator('.settings-tab').count(),5,'settings should expose five focused categories');
  assert.equal(await page.locator('.settings-tab[aria-selected="true"]').count(),1,'only one settings category should be active');
  await page.locator('[data-a="settingsTab"][data-k="appearance"]').click();
  await page.locator('details[data-settings-subgroup="display-preferences"] > summary').click();
  await page.locator('#prefDensity').selectOption('compact');
  assert.equal(await page.locator('[data-a="settingsTab"][data-k="appearance"]').getAttribute('aria-selected'),'true','saving a setting should keep the selected tab');
  assert.equal(await page.locator('details[data-settings-subgroup="display-preferences"]').evaluate(x=>x.open),true,'saving a setting should preserve the expanded subsection');
  await page.locator('#prefDensity').selectOption('comfortable');
  await page.locator('[data-a="settingsTab"][data-k="timer"]').click();
  assert.equal(await page.locator('details[data-settings-subgroup="timer-background"]').evaluate(x=>x.open),false,'timer settings should be compact and collapsed by default');
  await page.locator('[data-a="settingsTab"][data-k="data"]').click();
  assert.equal(await page.locator('[data-sync-action="repair-primary"]').count(),1,'primary sync repair control should be available in data settings');
  assert.equal(await page.locator('#cloudcode').getAttribute('type'),'password','backup recovery code should be concealed by default');
  await page.locator('details[data-settings-subgroup="cloud-backup"] > summary').click();
  assert.equal(await page.locator('details[data-settings-subgroup="cloud-backup"]').evaluate(x=>x.open),true,'backup subsection should open on demand');
  await page.locator('[data-a="settingsTab"][data-k="updates"]').click();
  assert.ok((await page.locator('.planner-version-label').innerText()).includes('1.0.64'),'settings release label should match the deployed release');
  await page.locator('[data-a="settingsTab"][data-k="planning"]').click();
  const dayA=await page.locator('#partDate').inputValue();
  const [dy,dm,dd]=dayA.split('-').map(Number);
  const dayB=new Date(Date.UTC(dy,dm-1,dd+1)).toISOString().slice(0,10);
  await page.locator('#partDate').fill(dayB);
  await page.locator('[data-a="addpart"]').first().click();
  await page.locator('.prow').waitFor({state:'attached'});
  assert.equal(await page.locator('.prow').count(),1,'new date should receive its own part');
  await page.locator('#partDate').fill(dayA);
  await page.waitForTimeout(100);
  assert.equal(await page.locator('.prow').count(),0,'editing the next date must not change today');
  await page.locator('#partDate').fill(dayB);
  await page.waitForTimeout(100);
  assert.equal(await page.locator('.prow').count(),1,'daily part should persist on its own date');
  await page.evaluate(()=>{for(const name of ['زیست آزمایشی','فیزیک آزمایشی']){courseForm();$('#cn').value=name;$('#ci').value='';if(!M?.s?.())throw Error('course fixture could not be saved');M=null;save();render()}});
  await page.evaluate(({date})=>{const p=dayParts(date)[0];if(!p)throw Error('part fixture missing');partForm(date,p.id);}, {date:dayB});
  await page.locator('#halfEnabled').check();
  await page.locator('#halfFields').waitFor({state:'visible'});
  await page.locator('#pc').selectOption({index:1});
  await page.locator('#phc').selectOption({index:0});
  await page.evaluate(()=>{if(!M?.s?.())throw Error('half-part form did not save');M=null;save();render()});
  const halfState=await page.evaluate(({date})=>{const p=dayParts(date)[0],a=asg(date,p);return {first:a?.c,second:a?.half?.c,visible:document.querySelector('#app')?.innerText.includes('نیم‌پارت دوم')}},{date:dayB});
  assert.ok(halfState.first&&halfState.second&&halfState.first!==halfState.second,'half-part must persist two distinct lessons: '+JSON.stringify(halfState));
  await page.goto(origin+'/#stats');
  await page.locator('[data-a="exportReport"]').waitFor({state:'attached'});
  assert.equal(await page.locator('[data-a="exportReport"]').count(),1,'CSV report export should render');
  for(const action of ['imgToday','imgWeek','imgMonth','imgYear','imgRange']){
    await page.locator('[data-a="'+action+'"]').click();
    await page.locator('#imgprev').waitFor({state:'visible',timeout:15000});
    await page.locator('#imgprev').evaluate(img=>img.decode());
    const posterSize=await page.locator('#imgprev').evaluate(img=>({width:img.naturalWidth,height:img.naturalHeight}));
    assert.equal(posterSize.width,1800,action+' poster should render at full width');
    assert.ok(posterSize.height>=2250,action+' poster should render at a valid portrait height');
    await page.locator('[data-a="mclose"]').click();
    await page.locator('#imgprev').waitFor({state:'detached'});
  }
  await page.goto(origin+'/#assistant');
  await page.locator('#assistantConsent').waitFor({state:'attached'});
  assert.equal(await page.locator('#assistantConsent').count(),1,'assistant privacy consent should render');
  await page.goto(origin+'/#exams');
  await page.locator('#breakExam').waitFor({state:'attached'});
  assert.equal(await page.locator('#breakExam').count(),1,'exam topic breakdown form should render');
  await page.goto(origin+'/#strategy');
  await page.locator('[data-a="go"][data-v="roadmap"]').waitFor({state:'attached'});
  await page.locator('[data-a="go"][data-v="roadmap"]').click();
  console.log('Roadmap render state:',await page.evaluate(()=>({view:V,fn:typeof roadmapV,map:typeof VIEWS.roadmap,html:document.querySelector('#app')?.innerHTML.slice(0,700)})));
  await page.locator('#roadmapExamDate').waitFor({state:'attached'});
  assert.equal(await page.locator('#roadmapExamDate').count(),1,'exam roadmap date should render');
  await page.goto(origin+'/#record');
  await page.locator('.record-page').waitFor({state:'attached'});
  await page.goto(origin+'/#exams');
  await page.locator('.exam-page').waitFor({state:'attached'});
  await page.goto(origin+'/#strategy');
  await page.locator('.strategy-page').waitFor({state:'attached'});
  await page.goto(origin+'/#reviews');
  await page.locator('#reviewTitle').fill('مرور آزمایشی');
  await page.locator('#reviewDue').fill(new Date().toISOString().slice(0,10));
  await page.locator('[data-a="addReview"]').click();
  await page.waitForTimeout(100);
  assert.ok((await page.locator('#app').innerText()).includes('مرور آزمایشی'),'review creation should work');

  await page.goto(origin+'/#home');
  const desktopNav=await page.locator('#app>nav').evaluate(el=>({width:el.getBoundingClientRect().width,right:innerWidth-el.getBoundingClientRect().right,position:getComputedStyle(el).position}));
  assert.equal(desktopNav.position,'fixed','desktop navigation should remain fixed');
  assert.ok(desktopNav.width>=220&&desktopNav.width<=250,'desktop navigation should use the workspace rail width: '+JSON.stringify(desktopNav));
  const timerContext=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
  const timerPage=await timerContext.newPage();
  timerPage.setDefaultTimeout(6000);
  timerPage.on('pageerror',e=>errors.push('timer: '+e.message));
  await timerPage.goto(origin+'/#home',{waitUntil:'domcontentloaded'});
  await timerPage.evaluate(()=>{
    const d=today(),previous=addD(d,-1),pid='timer-smoke-id';
    S.dayPlans={};
    S.dayPlans[previous]=[{id:pid,s:600,e:660,name:'پارت روز قبل'}];
    const start=nowMin()-15,end=nowMin()+45;
    S.dayPlans[d]=[{id:pid,s:start,e:end,name:'پارت امروز'}];
    S.activeTimer={date:d,part:pid,elapsedSec:0,startedAt:Date.now()-1250,running:true,h:12};
    TIMER_DRAFT=null;TSCREEN=true;TIMER_FOCUS=false;save();render();
  });
  const timerBeforeReload=await timerPage.evaluate(()=>({seconds:timerSeconds(),startedAt:S.activeTimer?.startedAt}));
  await timerPage.reload({waitUntil:'domcontentloaded'});
  const timerAfterReload=await timerPage.evaluate(()=>({running:!!S.activeTimer?.running,seconds:timerSeconds(),startedAt:S.activeTimer?.startedAt}));
  assert.equal(timerAfterReload.running,true,'refresh must preserve the active timer state');
  assert.equal(timerAfterReload.startedAt,timerBeforeReload.startedAt,'refresh must preserve the original timer start timestamp');
  assert.ok(timerAfterReload.seconds>=timerBeforeReload.seconds,'timer elapsed time must not move backwards after refresh');
  await timerPage.evaluate(()=>{TSCREEN=true;render()});
  await timerPage.locator('#timerRingProgress').waitFor({state:'attached'});
  const scheduledSummary=await timerPage.evaluate(()=>{const t=S.activeTimer,p=dayParts(t.date).find(x=>x.id===t.part),expected=timerScheduleState(t,p);return {progress:document.querySelector('#timerProgressValue')?.textContent,elapsed:document.querySelector('#timerElapsedMeta')?.textContent,remaining:document.querySelector('#timerProgressText')?.textContent,expectedProgress:fa(expected.progress)+'٪',expectedElapsed:fmin(expected.elapsed),expectedRemaining:'تا پایان پارت '+fmin(expected.remaining)+' باقی مانده'}});
  assert.equal(scheduledSummary.progress,scheduledSummary.expectedProgress,'summary progress must follow the schedule clock, not stopwatch elapsed time: '+JSON.stringify(scheduledSummary));
  assert.equal(scheduledSummary.elapsed,scheduledSummary.expectedElapsed,'summary elapsed must follow scheduled part start: '+JSON.stringify(scheduledSummary));
  assert.equal(scheduledSummary.remaining,scheduledSummary.expectedRemaining,'summary remaining must be based on scheduled part end: '+JSON.stringify(scheduledSummary));
  const mobileTimerLayout=await timerPage.evaluate(()=>{const screen=document.querySelector('#timerRingProgress')?.closest('.time-screen'),aside=screen?.querySelector('.timer-v2-aside');return {viewport:innerWidth,scroll:screen?.scrollWidth??Infinity,classes:screen?.className||'',aside:aside?getComputedStyle(aside).display:'missing'}});
  assert.ok(mobileTimerLayout.classes.includes('timer-v2'),'redesigned timer root must render on mobile: '+JSON.stringify(mobileTimerLayout));
  assert.ok(mobileTimerLayout.scroll<=mobileTimerLayout.viewport+2,'timer must not overflow horizontally on mobile: '+JSON.stringify(mobileTimerLayout));
  assert.equal(mobileTimerLayout.aside,'flex','mobile timer summary should remain visible');
  assert.ok((await timerPage.locator('.timer-part').innerText()).includes('پارت امروز'),'timer must resolve the part using its own date');
  const clockSeconds=value=>value.split(':').reduce((n,x)=>n*60+Number(x),0);
  const clockBefore=clockSeconds(await timerPage.locator('#timerDigits').innerText());
  await timerPage.waitForTimeout(1100);
  const clockAfter=clockSeconds(await timerPage.locator('#timerDigits').innerText());
  assert.ok(clockAfter>clockBefore,'running timer clock must update while visible');
  await timerPage.locator('[data-a="timerToggle"]').click();
  const pausedAt=await timerPage.locator('#timerDigits').innerText();
  await timerPage.waitForTimeout(650);
  assert.equal(await timerPage.locator('#timerDigits').innerText(),pausedAt,'paused timer must not keep accumulating time');
  await timerPage.locator('[data-a="timerToggle"]').click();
  await timerPage.waitForTimeout(550);
  await timerPage.locator('[data-a="timerFinish"]').click();
  const timerResult=await timerPage.evaluate(()=>({active:S.activeTimer,entry:S.timeEntries.find(x=>x.method==='timer'&&x.part==='timer-smoke-id')}));
  assert.equal(timerResult.active,null,'finishing a timer should clear the active session');
  assert.ok(timerResult.entry&&timerResult.entry.seconds>0,'finishing a timer should save one positive-duration study entry');
  await timerContext.close();

  const desktopTimerContext=await browser.newContext({viewport:{width:1440,height:900},serviceWorkers:'block'});
  const desktopTimer=await desktopTimerContext.newPage();
  desktopTimer.setDefaultTimeout(6000);
  desktopTimer.on('pageerror',e=>errors.push('desktop timer: '+e.message));
  await desktopTimer.goto(origin+'/#home',{waitUntil:'domcontentloaded'});
  await desktopTimer.evaluate(()=>{
    const d=today(),pid='desktop-timer-smoke';
    S.dayPlans[d]=[{id:pid,s:540,e:600,name:'جلسهٔ دسکتاپ'}];
    S.activeTimer={date:d,part:pid,elapsedSec:0,startedAt:null,running:false,h:10};
    TIMER_DRAFT=null;TSCREEN=true;TIMER_FOCUS=false;render();
  });
  await desktopTimer.locator('.timer-v2-layout').waitFor({state:'attached'});
  const desktopTimerLayout=await desktopTimer.evaluate(()=>{
    const layout=document.querySelector('.timer-v2-layout'),screen=layout?.closest('.time-screen'),aside=screen?.querySelector('.timer-v2-aside');
    return {viewport:innerWidth,scroll:screen?.scrollWidth??Infinity,classes:screen?.className||'',columns:getComputedStyle(layout).gridTemplateColumns.split(' ').length,aside:aside?getComputedStyle(aside).display:'missing'};
  });
  assert.ok(desktopTimerLayout.scroll<=desktopTimerLayout.viewport+2,'desktop timer must not overflow horizontally: '+JSON.stringify(desktopTimerLayout));
  assert.ok(desktopTimerLayout.columns>=2,'desktop timer must use a true multi-column workspace: '+JSON.stringify(desktopTimerLayout));
  assert.notEqual(desktopTimerLayout.aside,'none','desktop timer summary must be visible');
  await desktopTimerContext.close();
  const mobileContext=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
  const mobile=await mobileContext.newPage();
  mobile.setDefaultTimeout(6000);
  mobile.on('pageerror',e=>errors.push('mobile: '+e.message));
  for(const viewportWidth of [320,360,390,430]){
    await mobile.setViewportSize({width:viewportWidth,height:844});
    for(const route of ['home','plan','record','strategy','stats','options','academic','roadmap','assistant']){
      await mobile.goto(origin+'/#'+route,{waitUntil:'domcontentloaded'});
      await mobile.locator('#app').waitFor();
      await mobile.waitForTimeout(80);
      const dimensions=await mobile.evaluate(()=>{const nav=document.querySelector('#app>nav'),r=nav?.getBoundingClientRect(),tabs=document.querySelector('.settings-page-v2>nav.settings-tabs');return {width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,settingsTabsPosition:tabs?getComputedStyle(tabs).position:null,nav:nav?{left:r.left,right:r.right,width:r.width,position:getComputedStyle(nav).position,transform:getComputedStyle(nav).transform}:null,overflow:[...document.querySelectorAll('#app .wrap,#app main,#app>nav,#app>nav button')].map(el=>({tag:el.tagName,id:el.id,cls:typeof el.className==='string'?el.className:'',left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right)})).filter(x=>x.right>innerWidth+2||x.left< -2).slice(0,10)}});
      assert.ok(dimensions.scroll<=dimensions.width+2,'mobile horizontal overflow at '+viewportWidth+'px on '+route+': '+JSON.stringify(dimensions));
      assert.ok(dimensions.nav&&dimensions.nav.position==='fixed','mobile dock must remain fixed at '+viewportWidth+'px: '+JSON.stringify(dimensions));
      assert.ok(dimensions.nav.left>=-1&&dimensions.nav.right<=viewportWidth+1&&dimensions.nav.width>=viewportWidth-24,'mobile dock must fit the viewport at '+viewportWidth+'px: '+JSON.stringify(dimensions));
      if(route==='options')assert.equal(dimensions.settingsTabsPosition,'static','settings category tabs must stay in normal flow on mobile: '+JSON.stringify(dimensions));
    }
  }
  await mobileContext.close();
  assert.deepEqual(errors,[],'no uncaught browser errors: '+errors.join(' | '));
  console.log('Planner browser smoke tests passed ('+routes.length+' routes)');
} finally {
  if(browser)await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
