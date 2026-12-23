/* Unified pointer, hover and click response layer for the whole planner. */
(()=>{
 if(window.__plannerMouseUXv3)return;
 window.__plannerMouseUXv3=true;
 const finePointer=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const surfaces='.card,.home-v4-panel,.home-v4-stat,.home-v4-action,.planner-panel,.planner-aside-card,.stats-section,.goal-card,.home-today-overview,.home-focus-premium,.settings-section,.workspace-page-heading,.home-day-timeline,[data-pointer-surface]';
 let aura=null,frame=0,lastX=0,lastY=0,lastTarget=null,activeSurface=null;
 const clearSurface=()=>{
  if(!activeSurface)return;
  activeSurface.classList.remove('is-pointer-active','mouse-spot','mouse-tilt');
  ['--mouse-x','--mouse-y','--mouse-rx','--mouse-ry'].forEach(k=>activeSurface.style.removeProperty(k));
  activeSurface=null;
 };
 if(finePointer&&!reducedMotion){
  aura=document.createElement('div');
  aura.id='mouse-aura';
  aura.setAttribute('aria-hidden','true');
  document.body.appendChild(aura);
  document.addEventListener('pointermove',e=>{
   lastX=e.clientX;lastY=e.clientY;lastTarget=e.target;
   if(frame)return;
   frame=requestAnimationFrame(()=>{
    frame=0;
    if(aura){aura.style.left=lastX+'px';aura.style.top=lastY+'px';aura.classList.add('is-visible')}
    const surface=lastTarget instanceof Element?lastTarget.closest(surfaces):null;
    if(activeSurface&&activeSurface!==surface)clearSurface();
    if(!surface)return;
    activeSurface=surface;
    const rect=surface.getBoundingClientRect();
    const px=Math.max(0,Math.min(1,(lastX-rect.left)/Math.max(1,rect.width)));
    const py=Math.max(0,Math.min(1,(lastY-rect.top)/Math.max(1,rect.height)));
    surface.classList.add('is-pointer-active','mouse-spot');
    surface.style.setProperty('--mouse-x',(px*100).toFixed(2)+'%');
    surface.style.setProperty('--mouse-y',(py*100).toFixed(2)+'%');
    if(surface.matches('.home-v4-stat,.home-v4-action,.goal-card,.home-day-timeline')){
     surface.classList.add('mouse-tilt');
     surface.style.setProperty('--mouse-rx',((.5-py)*1.25).toFixed(2)+'deg');
     surface.style.setProperty('--mouse-ry',((px-.5)*1.55).toFixed(2)+'deg');
    }
   });
  },{passive:true});
  document.addEventListener('pointerleave',()=>{if(aura)aura.classList.remove('is-visible');clearSurface()});
  document.addEventListener('pointerdown',e=>{if(e.button===0&&aura)aura.classList.add('is-pressed')},{passive:true});
  document.addEventListener('pointerup',()=>{if(aura)aura.classList.remove('is-pressed')},{passive:true});
 }
 document.addEventListener('pointerdown',e=>{
  if(e.button!==0&&e.pointerType!=='touch')return;
  const target=e.target instanceof Element?e.target.closest('button:not(:disabled),a[href],.chip,.planner-view-tab,.planner-nav-btn,[role="button"]'):null;
  if(!target)return;
  target.classList.remove('mouse-click-feedback');
  void target.offsetWidth;
  target.classList.add('mouse-click-feedback');
  const end=()=>target.classList.remove('mouse-click-feedback');
  target.addEventListener('animationend',end,{once:true});
  if(reducedMotion)return;
  const rect=target.getBoundingClientRect();
  const ripple=document.createElement('span');
  ripple.className='mouse-ripple';
  ripple.setAttribute('aria-hidden','true');
  ripple.style.left=Math.max(0,Math.min(rect.width,e.clientX-rect.left))+'px';
  ripple.style.top=Math.max(0,Math.min(rect.height,e.clientY-rect.top))+'px';
  target.classList.add('mouse-ripple-host');
  target.appendChild(ripple);
  window.setTimeout(()=>ripple.remove(),650);
 },true);
 document.addEventListener('click',e=>{
  const target=e.target instanceof Element?e.target.closest('button:not(:disabled),a[href],.chip,.planner-view-tab,.planner-nav-btn,[role="button"]'):null;
  if(!target)return;
  if(!target.classList.contains('mouse-click-feedback')){
   target.classList.add('mouse-click-feedback');
   const end=()=>target.classList.remove('mouse-click-feedback');
   target.addEventListener('animationend',end,{once:true});
  }
  if(reducedMotion||target.querySelector('.mouse-ripple'))return;
  const rect=target.getBoundingClientRect();
  const ripple=document.createElement('span');
  ripple.className='mouse-ripple';
  ripple.setAttribute('aria-hidden','true');
  ripple.style.left=Math.max(0,Math.min(rect.width,e.clientX-rect.left))+'px';
  ripple.style.top=Math.max(0,Math.min(rect.height,e.clientY-rect.top))+'px';
  target.classList.add('mouse-ripple-host');
  target.appendChild(ripple);
  window.setTimeout(()=>ripple.remove(),650);
 },true);
 document.addEventListener('wheel',e=>{
  const rail=e.target instanceof Element?e.target.closest('.planner-day-rail,.strip,.theme-grid'):null;
  if(!rail||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||rail.scrollWidth<=rail.clientWidth)return;
  rail.scrollLeft+=e.deltaY;e.preventDefault();
 },{passive:false});
})();
/* Anchor the fixed navigation to the actual app content center, not the viewport. */
(()=>{
 const root=document.documentElement;
 let observer=null,resizeObserver=null,scheduled=false;
 const align=()=>{
  scheduled=false;
  /* Only the top-level app dock is fixed. Settings tabs are nested navigation
     and must never be selected or repositioned by this viewport alignment. */
  const nav=document.querySelector('#app>nav'),wrap=document.querySelector('#app>.wrap');
  if(!nav||!wrap)return;
  if(window.matchMedia('(max-width:767px)').matches){
   root.style.removeProperty('--planner-app-center');
   nav.style.setProperty('left','8px','important');
   nav.style.setProperty('right','8px','important');
   nav.style.setProperty('transform','none','important');
   return;
  }
  if(window.matchMedia('(min-width:1280px)').matches){
   root.style.removeProperty('--planner-app-center');
   nav.style.setProperty('left','auto','important');
   nav.style.setProperty('right','24px','important');
   nav.style.setProperty('transform','none','important');
   return;
  }
  const rect=wrap.getBoundingClientRect();
  const center=rect.left+rect.width/2;
  root.style.setProperty('--planner-app-center',center+'px');
  nav.style.setProperty('left',center+'px','important');
  nav.style.setProperty('right','auto','important');
  nav.style.setProperty('transform','translateX(-50%)','important');
 };
 const queue=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(align)};
 const start=()=>{
  queue();
  if(observer)observer.disconnect();
  observer=new MutationObserver(queue);
  observer.observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
  if(resizeObserver)resizeObserver.disconnect();
  resizeObserver=new ResizeObserver(queue);
  const wrap=document.querySelector('#app .wrap');
  if(wrap)resizeObserver.observe(wrap);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 window.addEventListener('resize',queue,{passive:true});
 window.addEventListener('orientationchange',queue,{passive:true});
})();
