/* Refined desktop pointer layer: subtle magnetic response, local spotlight and clean click feedback. */
(()=>{
 if(window.__plannerMouseUXv2)return;
 window.__plannerMouseUXv2=true;
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const aura=document.createElement('div');aura.id='mouse-aura';aura.setAttribute('aria-hidden','true');document.body.appendChild(aura);
 let frame=0,x=0,y=0,target=null,active=null;
 const cards='.card,.home-v4-panel,.home-v4-stat,.home-v4-action,.planner-panel,.stats-section,.goal-card,.home-today-overview,.home-focus-premium';
 document.addEventListener('pointermove',e=>{
  x=e.clientX;y=e.clientY;target=e.target;
  if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;aura.style.left=x+'px';aura.style.top=y+'px';aura.classList.add('is-visible');
   const card=target instanceof Element?target.closest(cards+',nav button,.home-focus-button'):null;
   if(active&&active!==card){active.classList.remove('is-pointer-active','mouse-spot','mouse-tilt');active.style.removeProperty('--mouse-x');active.style.removeProperty('--mouse-y');active.style.removeProperty('--mouse-rx');active.style.removeProperty('--mouse-ry')}
   active=card;
   if(card){
    const b=card.getBoundingClientRect(),px=Math.max(0,Math.min(1,(x-b.left)/Math.max(1,b.width))),py=Math.max(0,Math.min(1,(y-b.top)/Math.max(1,b.height)));
    card.classList.add('is-pointer-active','mouse-spot');card.style.setProperty('--mouse-x',(px*100)+'%');card.style.setProperty('--mouse-y',(py*100)+'%');
    if(card.matches('.home-v4-stat,.home-v4-action,.goal-card')){card.classList.add('mouse-tilt');card.style.setProperty('--mouse-rx',((.5-py)*1.5)+'deg');card.style.setProperty('--mouse-ry',((px-.5)*1.8)+'deg')}
   }
  });
 },{passive:true});
 document.addEventListener('pointerleave',()=>{aura.classList.remove('is-visible');if(active)active.classList.remove('is-pointer-active','mouse-spot','mouse-tilt')});
 document.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  const el=e.target instanceof Element?e.target.closest('button,.btn,.chip'):null;
  if(!el||el.disabled)return;
  el.classList.remove('mouse-click-feedback');void el.offsetWidth;el.classList.add('mouse-click-feedback');
  const clear=()=>{el.classList.remove('mouse-click-feedback');el.removeEventListener('animationend',clear)};
  el.addEventListener('animationend',clear,{once:true});
 },{passive:true});
 document.addEventListener('wheel',e=>{
  const rail=e.target instanceof Element?e.target.closest('.planner-day-rail,.strip,.theme-grid'):null;
  if(!rail||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||rail.scrollWidth<=rail.clientWidth)return;
  rail.scrollLeft+=e.deltaY;e.preventDefault();
 },{passive:false});
})();