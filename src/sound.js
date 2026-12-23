/* ---- sounds, made on the spot: film ticking past, a pencil tap, a shutter, a scribble. no audio files ---- */
const snd=(()=>{let c=null,out,hiss,on=true,last=0,before=false;try{on=localStorage.snd!='off'}catch{}
 const ready=()=>on&&c&&c.state=='running';
 /* browsers only allow sound after a first click, tap or key */
 const wake=()=>{const A=window.AudioContext||window.webkitAudioContext;if(!on||!A)return;
  if(!c){c=new A;out=c.createGain();out.gain.value=2.4;const lim=c.createDynamicsCompressor();lim.threshold.value=-8;lim.ratio.value=12;lim.attack.value=.001;lim.release.value=.06;const end=c.createGain();end.gain.value=.78;out.connect(lim).connect(end).connect(c.destination);c.onstatechange=()=>mark();hiss=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(c.state!='running')c.resume().catch(()=>{})};
 const env=(t,v,a,d)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(out);return g};
 const noise=(t,v,f,q,a,d,type='bandpass')=>{const s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=hiss;b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b).connect(env(t,v,a,d));s.start(t,Math.random()*.5,a+d+.02)};
 const knock=(t,v,f1,f2,d)=>{const o=c.createOscillator();o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(env(t,v,.002,d));o.start(t);o.stop(t+d+.02)};
 const tone=(t,v,f,d)=>{const s=c.createOscillator();s.frequency.value=f;s.connect(env(t,v,.004,d));s.start(t);s.stop(t+d+.03)};
 const V={
  /* scrolling: a small warm wooden tock. one steady note, no hiss and no falling pitch */
  tick(){const n=performance.now();if(n-last<60)return;last=n;const t=c.currentTime,f=587*(1+(Math.random()-.5)*.03);tone(t,.075,f,.055);tone(t,.02,f*2.76,.022)},
  /* the Work page: the same tock, lower and rounder, once per project */
  roll(){const n=performance.now();if(n-last<90)return;last=n;const t=c.currentTime;tone(t,.07,440,.085);tone(t,.014,440*2.76,.03)},
  tap(){const t=c.currentTime;noise(t,.3,1500,.8,.001,.03);knock(t,.26,430,230,.05)},
  shutter(){const t=c.currentTime;noise(t,.5,3200,1.2,.001,.03);knock(t,.24,300,130,.05);noise(t+.085,.4,2100,1.2,.001,.045);knock(t+.085,.2,220,100,.06)},
  /* fully open: two soft notes, like a tiny doorbell */
  stop(){const t=c.currentTime;tone(t,.08,523,.2);tone(t+.09,.08,784,.32)},
  scribble(){const t=c.currentTime;for(let i=0;i<9;i++)noise(t+i*.092+Math.random()*.012,.26+Math.random()*.1,(i%2?2300:3100)+Math.random()*500,.9,.022,.062)}};
 const mark=()=>{document.querySelectorAll('.snd').forEach(b=>b.setAttribute('aria-pressed',on));document.documentElement.classList.toggle('heard',!!ready())};
 ['pointerdown','keydown'].forEach(e=>addEventListener(e,()=>{before=ready();wake()},true));['pointerup','click'].forEach(e=>addEventListener(e,wake,true));
 document.addEventListener('click',e=>{const b=e.target.closest('.snd');
  /* if nothing could be heard yet, the speaker turns sound on. it only mutes what was playing */
  if(b){on=!before;try{localStorage.snd=on?'on':'off'}catch{}mark();if(on){wake();play('tap')}return}
  const a=e.target.closest('a,button');if(!a||a.closest('#row'))return;const h=a.getAttribute('href')||'';
  play(a.dataset.zoom||h.startsWith(LK)&&PROJECTS.some(p=>p.id==h.slice(LK.length))?'shutter':'tap')},true);
 const play=(k,v)=>{if(ready())V[k](v);else if(on&&c&&k!='tick'&&k!='roll'&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))c.resume().then(()=>V[k](v)).catch(()=>{})};
 const button=()=>`<button class="snd" aria-label="Sound" aria-pressed="${on}"><svg viewBox="0 0 34 26" aria-hidden="true"><path d="M3 10C6 9 8 10 10 9L17 3C18 9 17 17 17.500 23L10 17C8 16 5 17 3 16z"/><path class="w" d="M22 9C24 11 24 15 22 17M26 5C31 9 31 17 26 21"/><path class="x" d="M22 9L31 18M31 8L22 18"/></svg></button>`;
 wake(); /* some browsers allow it straight away */
 return{play,mark,button,get on(){return on},get live(){return!!ready()}}})();
