/* Desktop pointer interactions: visual-only, no changes to planner data. */
(()=>{
 if(window.__plannerMouseUX)return;
 window.__plannerMouseUX=true;
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 if(!fine.matches)return;
 const aura=document.createElement('div');aura.id='mouse-aura';aura.setAttribute('aria-hidden','true');document.body.appendChild(aura);
 let raf=0,lastX=0,lastY=0;
 document.addEventListener('pointermove',e=>{
  lastX=e.clientX;lastY=e.clientY;
  if(raf)return;
  raf=requestAnimationFrame(()=>{
   raf=0;aura.style.left=lastX+'px';aura.style.top=lastY+'px';aura.classList.add('is-visible');
   const card=e.target.closest('.card,.home-v4-panel,.home-v4-stat,.home-v4-action,.planner-panel,.stats-section,.goal-card,.home-today-overview');
   document.querySelectorAll('.is-pointer-active').forEach(n=>{if(n!==card)n.classList.remove('is-pointer-active')});
   if(card){
    const b=card.getBoundingClientRect(),x=(lastX-b.left)/Math.max(1,b.width),y=(lastY-b.top)/Math.max(1,b.height);
    card.classList.add('is-pointer-active','mouse-spot');
    card.style.setProperty('--mouse-x',(x*100)+'%');card.style.setProperty('--mouse-y',(y*100)+'%');
    if(card.matches('.home-v4-stat,.home-v4-action,.goal-card')){
     card.classList.add('mouse-tilt');
     card.style.setProperty('--mouse-rx',((.5-y)*2.2)+'deg');
     card.style.setProperty('--mouse-ry',((x-.5)*2.8)+'deg');
    }
   }
  });
 },{passive:true});
 document.addEventListener('pointerleave',()=>aura.classList.remove('is-visible'));
 document.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  const target=e.target.closest('.btn,.chip,.home-agenda-item,.planner-nav-btn,.planner-today-btn,.timer-tool');
  if(!target||target.disabled)return;
  const b=target.getBoundingClientRect(),r=document.createElement('i');
  r.className='mouse-ripple';r.style.left=(e.clientX-b.left)+'px';r.style.top=(e.clientY-b.top)+'px';
  if(getComputedStyle(target).position==='static')target.style.position='relative';
  target.style.overflow='hidden';target.appendChild(r);setTimeout(()=>r.remove(),620);
 },{passive:true});
 document.addEventListener('pointerout',e=>{
  const card=e.target.closest('.card,.home-v4-panel,.home-v4-stat,.home-v4-action,.planner-panel,.stats-section,.goal-card');
  if(card&&!card.contains(e.relatedTarget)){card.classList.remove('is-pointer-active');card.style.removeProperty('--mouse-rx');card.style.removeProperty('--mouse-ry')}
 });
 document.addEventListener('wheel',e=>{
  const rail=e.target.closest('.planner-day-rail,.strip,.theme-grid');
  if(!rail||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
  if(rail.scrollWidth>rail.clientWidth){rail.scrollLeft+=e.deltaY;e.preventDefault()}
 },{passive:false});
})();