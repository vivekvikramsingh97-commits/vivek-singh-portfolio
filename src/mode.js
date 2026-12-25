/* ---- light and dark. the site opens in light, and remembers what you chose. the change spreads out from the switch, like a lamp ---- */
const mode=(()=>{const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let dark=false;try{dark=localStorage.mode=='dark'}catch{}
 const mark=()=>{root.classList.toggle('dark',dark);document.querySelectorAll('.lamp').forEach(b=>{b.setAttribute('aria-pressed',dark);b.title=dark?'Lights on':'Lights off'});const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark?'#151210':'#f1e9e1'};
 const flip=b=>{dark=!dark;try{localStorage.mode=dark?'dark':'light'}catch{}
  if(!document.startViewTransition||calm){mark();return}
  const q=b.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  root.classList.add('lights');const t=document.startViewTransition(mark);
  t.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:800,easing:'cubic-bezier(.6,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
  t.finished.catch(()=>{}).then(()=>root.classList.remove('lights'))};
 document.addEventListener('click',e=>{const b=e.target.closest('.lamp');if(b)flip(b)});
 const button=()=>`<button class="lamp" aria-label="Dark version" aria-pressed="${dark}" title="${dark?'Lights on':'Lights off'}"><svg viewBox="0 0 32 30" aria-hidden="true"><path class="mo" d="M20 4C13 5 8 10 9 17C10 24 18 28 26 22C19 23 14 19 14.500 13C15 9 17 6 20 4z"/><g class="su"><path d="M10 15C10 7 22 7 22 15C22 23 10 23 10 14"/><path d="M16 1.500V4M16 26V28.500M3 15H5.500M26.500 15H29M6.500 5.500L8.500 7.500M23.500 22.500L25.500 24.500M25.500 5.500L23.500 7.500M8.500 22.500L6.500 24.500"/></g></svg></button>`;
 mark();return{button,mark,get dark(){return dark}}})();
