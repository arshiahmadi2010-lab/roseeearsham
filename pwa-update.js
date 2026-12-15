/* Planner PWA update manager · release v1.0.24 */
if('serviceWorker' in navigator){
 (()=> {
  const VERSION='1.0.24';
  let reg=null,accepted=false,reloading=false,promptShown=false,deferred=false,checking=false,lastCheck=0;
  let uiObserver=null;
  const $=s=>document.querySelector(s);
  function mountVersionTools(){
   const top=$('#app .top');
   if(!top||top.querySelector('.planner-version-tools'))return;
   const box=document.createElement('div');
   box.className='planner-version-tools';
   box.innerHTML='<span class="planner-version-label" title="نسخهٔ فعلی برنامه">v'+VERSION+'</span><button class="planner-update-check" type="button" aria-label="بررسی به‌روزرسانی" title="بررسی و دریافت نسخهٔ جدید">بررسی آپدیت</button><span class="planner-update-status" aria-live="polite"></span>';
   top.appendChild(box);
   box.querySelector('button').addEventListener('click',()=>checkForUpdate(true));
  }
  function status(message,kind=''){
   mountVersionTools();
   const el=$('.planner-update-status');if(!el)return;
   el.textContent=message;el.dataset.state=kind;
  }
  function showUpdatePrompt(){
   if(deferred||promptShown||!reg||!reg.waiting)return;
   if($('#planner-update-layer'))return;
   promptShown=true;
   const layer=document.createElement('div');
   layer.id='planner-update-layer';layer.dir='rtl';
   layer.innerHTML='<section class="planner-update-dialog" role="dialog" aria-modal="true" aria-labelledby="planner-update-title"><div class="planner-update-icon">✨</div><div class="planner-update-version">نسخهٔ v'+VERSION+' ← نسخهٔ جدید</div><h2 id="planner-update-title">آپدیت آمادهٔ دریافت است</h2><p>نسخهٔ جدید دانلود و آماده شده. با تأیید تو، برنامه یک‌بار به‌روزرسانی می‌شود؛ اطلاعات ذخیره‌شده‌ات باقی می‌مانند.</p><div class="planner-update-actions"><button id="planner-update-later" type="button" class="btn">بعداً</button><button id="planner-update-now" type="button" class="btn p">دریافت و راه‌اندازی</button></div></section>';
   document.body.appendChild(layer);
   layer.querySelector('#planner-update-later').addEventListener('click',()=>{deferred=true;layer.remove();promptShown=false;status('آپدیت برای بعد نگه داشته شد')});
   layer.querySelector('#planner-update-now').addEventListener('click',async()=>{
    const button=layer.querySelector('#planner-update-now');button.disabled=true;button.textContent='در حال اعمال آپدیت…';
    try{if(typeof save==='function')save()}catch(e){console.warn('Save before update:',e)}
    accepted=true;
    let waiting=reg&&reg.waiting;
    if(!waiting&&reg){try{await reg.update();waiting=reg.waiting}catch(e){console.warn('Update retry:',e)}}
    if(waiting){waiting.postMessage({type:'SKIP_WAITING'});return}
    accepted=false;button.disabled=false;button.textContent='نسخهٔ جدیدی پیدا نشد';
    setTimeout(()=>{layer.remove();promptShown=false},1600);
   });
  }
  async function checkForUpdate(manual=false){
   if(!reg||checking)return;
   const now=Date.now();
   if(!manual&&now-lastCheck<30000)return;
   checking=true;lastCheck=now;
   const btn=$('.planner-update-check');
   if(manual&&btn){btn.disabled=true;btn.textContent='در حال بررسی…'}
   if(manual)status('در حال بررسی نسخهٔ سرور…');
   try{
    await reg.update();
    if(reg.waiting){status('نسخهٔ جدید آماده است','ready');showUpdatePrompt()}
    else if(manual)status('اپ به‌روز است ✓','ok');
   }catch(error){console.warn('PWA update check:',error);if(manual)status('بررسی ناموفق بود؛ اتصال را چک کن','error')}
   finally{
    checking=false;
    const current=$('.planner-update-check');
    if(current){current.disabled=false;current.textContent='بررسی آپدیت'}
   }
  }
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
   if(!accepted||reloading)return;
   reloading=true;location.reload();
  });
  async function boot(){
   try{
    reg=await navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'});
    const watch=()=>{
     const worker=reg.installing;
     if(!worker||worker.__plannerUpdateWatched)return;
     worker.__plannerUpdateWatched=true;
     worker.addEventListener('statechange',()=>{
      if(worker.state==='installed'&&reg.waiting){status('نسخهٔ جدید آماده است','ready');showUpdatePrompt()}
     });
    };
    reg.addEventListener('updatefound',watch);watch();
    mountVersionTools();
    if(reg.waiting)showUpdatePrompt();
    await checkForUpdate(false);
    if(window.MutationObserver&&$('#app')){
     uiObserver=new MutationObserver(()=>mountVersionTools());
     uiObserver.observe($('#app'),{childList:true,subtree:true});
    }
   }catch(error){console.warn('PWA registration/update:',error);status('سامانهٔ آپدیت در دسترس نیست','error')}
  }
  window.addEventListener('load',boot,{once:true});
  window.addEventListener('focus',()=>checkForUpdate(false));
  window.addEventListener('online',()=>checkForUpdate(true));
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkForUpdate(false)});
 })();
}