/* ---- the full UX case study. src/cases.js holds the content, this file draws it: headings stay on the left, everything else sits
   to the right of one pencil line, and each kind of block has its own small drawing below ---- */
const CS=(()=>{
const file=n=>'case/'+n,lab=t=>t?`<p class="m cl0">${t}</p>`:'',P=t=>t?`<p>${t}</p>`:'',attr=t=>esc(String(t||'').replace(/<[^>]+>/g,''));
const list=(l,k='')=>Array.isArray(l)?`<ul class="ls ${k}">${l.map(t=>`<li>${t}</li>`).join('')}</ul>`:P(l);
/* one picture. it keeps its shape while it loads, and opens larger when pressed */
const pic=(n,alt,o={})=>{const[w,h]=CDIM[n]||[16,9],pins=(o.pins||[]).map((p,i)=>`<b class="pin" style="left:${p[0]}%;top:${p[1]}%">${o.pins.length>1?i+1:''}</b>`).join('');
 return`<div class="im"><button class="cr" data-zoom="${file(n)}" aria-label="See it larger: ${attr(alt)}" style="aspect-ratio:${w}/${h}"><img src="${IM+file(n)}" alt="${attr(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async" data-far></button>${pins}</div>`};
const cap=f=>{const t=f.h&&/^(\d+|[A-Z]\d+)$/.test(f.h)?`<b class="m">${f.h}</b> `:f.h?`<b>${f.h}</b> `:'';return f.pt?`<ol class="pt">${f.pt.map((x,i)=>`<li><i class="n">${i+1}.</i><span>${x}</span></li>`).join('')}</ol>`:t||f.c?`${t}${f.c?`<span>${f.c}</span>`:''}`:''};
const fig=(f,k='')=>{const[w,h]=CDIM[f.i]||[16,9],tall=w/h,c=cap(f);
 return`<figure class="pc fg ${k}${tall<.8?' tl0':''}"${!k&&tall<1.25?` style="max-width:calc(86svh*${tall.toFixed(3)})"`:''}>${f.k?lab(f.k):''}${f.v?`<div class="im"><div class="cr" data-mini="${f.v}" style="aspect-ratio:${w}/${h}"><img src="${IM+file(f.i)}" alt="${attr(f.a||f.c)}" loading="lazy" decoding="async" data-far></div></div>`:pic(f.i,f.a||f.c,f)}${c?`<figcaption>${c}</figcaption>`:''}</figure>`};
const cell=(c,k='')=>`<div class="ce ${k}">${lab(c.s)}${c.h?`<h4 class="h3">${c.h}</h4>`:''}${c.p?`<p${c.big?' class="L"':''}>${c.p}</p>`:''}${(c.x||[]).map(([a,b])=>`<p><b class="m">${a}</b>${b}</p>`).join('')}</div>`;
const to=(id,t)=>`<button class="lnk" data-to="${id}">${t}</button>`;
const D={
 p:b=>P(b.t),note:b=>`<p class="m dim nt0">${b.t}</p>`,ul:b=>list(b.l),
 q:b=>`<blockquote class="hm"><p class="n">${b.l}</p><p class="L">${b.t}</p></blockquote>`,
 links:b=>`<p class="m lks"><span class="dim">${b.h}</span>${b.l.map(([t,u])=>`<a class="lnk" href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</p>`,
 stats:b=>`<dl class="stats k${b.l.length>4?3:b.l.length}">${b.l.map(([n,t,s])=>`<div><dt>${n}</dt><dd>${t}${s?`<small class="dim">${s}</small>`:''}</dd></div>`).join('')}</dl>`,
 /* three or more longish texts read better as rows: a label on the left, its text on the right */
 cells:b=>`<div class="cg k${b.n}${b.n>2&&b.l.every(c=>c.p&&!c.x&&!c.big)&&b.l.reduce((s,c)=>s+c.p.length,0)/b.l.length>70?' lr':''}${b.ev?' ev':''}">${b.l.map(c=>cell(c)).join('')}</div>`,
 kv:b=>`<dl class="kv">${b.l.map(([a,s,d])=>`<div><dt><b class="h3">${a}</b>${s?`<span class="m dim">${s}</span>`:''}</dt><dd>${list(d)}</dd></div>`).join('')}</dl>`,
 brief:b=>`<div class="bf"><p class="n">${b.h}</p><div class="cg k3">${b.l.map((x,i)=>`<div class="ce${x.st||x.ba||x.res||i>2&&b.l.some(y=>y.st||y.ba)?' wide':''}${x.res?' res':''}">${lab(x.h)}${x.t?`<p${x.res?' class="L"':''}>${x.t}</p>`:''}${x.st?`<div class="cg k3 in0">${x.st.map(s=>fig({i:s.i,a:s.a,h:s.g,c:s.t})).join('')}</div>`:''}${x.ba?`<div class="bna">${x.ba.map(z=>`<div>${lab(z.h)}${P(z.t)}${z.l.length>1?`<div class="pile">${z.l.map(f=>fig(f,'sm')).join('')}</div>`:fig({i:z.l[0].i,a:z.l[0].a})}${z.n?`<p class="n">${z.n}</p>`:''}</div>`).join('')}</div>`:''}</div>`).join('')}</div></div>`,
 snap:b=>`<div class="cg k${b.l.length} snap">${b.l.map(c=>`<div class="ce">${lab(to(c.to,c.s))}${c.p?`<p class="h3">${c.p}</p>`:''}${c.l?`<ol>${c.l.map(([n,h,s])=>`<li><i class="m dim">${n}</i><div><b>${h}</b><span>${s}</span></div></li>`).join('')}</ol>`:''}${c.d?D.stats({l:c.d}).replace(/k\d/,'k1'):''}</div>`).join('')}</div>`,
 seven:b=>`<div class="cg k4 sv"><div class="ce"><p class="T">${b.n}</p><p>${b.t}</p><p class="m dim">${b.m.join(', ')}<br>${b.w}</p></div>${b.l.map(c=>`<div class="ce"><p class="m">${to(c.to,c.h)} <span class="ck">${c.g}</span></p><p class="h3">${c.q}</p><p><b class="m">${c.dl}</b>${c.d}</p></div>`).join('')}</div>`,
 prob:b=>`<p class="L">${b.t}</p>${P(b.p)}<div class="cg k3 pr0">${b.l.map(x=>`<div class="ce">${x.i?`<img class="art" src="${IM+file(x.i)}" alt="" loading="lazy" decoding="async" data-far>`:''}<h4 class="h3">${x.h}</h4>${P(x.p)}</div>`).join('')}</div>${b.o?`<p class="h3 goal">${SQ}${b.o}</p>`:''}`,
 who:b=>`${P(b.t)}<div class="cg k${b.l.length==1?1:b.l.length} who${b.l.length==1?' one':''}">${b.l.map(x=>`<div class="ce">${x.i?`<img class="art" src="${IM+file(x.i)}" alt="" loading="lazy" decoding="async" data-far>`:''}<div><h4 class="t">${x.h}</h4>${x.r?`<p class="m dim">${x.r}</p>`:''}<dl>${x.d.map(([a,d])=>`<div><dt class="m">${a}</dt><dd>${list(d)}</dd></div>`).join('')}</dl>${x.u?`<p class="m us">${x.u.map(([i,t])=>to(i,t)).join('')}</p>`:''}</div></div>`).join('')}</div>`,
 pbl:b=>`<ol class="rows">${b.l.map(x=>`<li><span class="m dim">${x.s}</span><b class="h3">${x.h}</b><p>${x.p}</p><span class="m">${to(x.to,x.g)}</span></li>`).join('')}</ol>`,
 loop:b=>`<ol class="cg k4 loop">${b.l.map((x,i)=>`<li class="ce"><i class="n">${i+1}</i><h4 class="h3">${x.h}</h4>${P(x.t)}${x.w?`<p class="m dim">${x.w.join(', ')}</p>`:''}${(x.e||[]).map(e=>fig({i:e.i,a:e.a,c:e.c},'sm')).join('')}</li>`).join('')}</ol>${b.t?`<p class="n">${b.t}</p>`:''}`,
 figs:b=>`<div class="fgs k${Math.min(b.n,b.l.length)}${b.lead&&b.l.length>1?' lead':''}">${b.l.map(f=>fig(f)).join('')}</div>`,
 comps:b=>`<div class="cmps">${b.l.map(f=>fig(f,'cmp')).join('')}</div>`,
 ba:b=>`<div class="fgs k2 ba">${b.l.map(f=>fig(f)).join('')}</div>`,
 line:b=>`<ol class="tl">${b.l.map(([a,t,on])=>`<li${on?' class="on"':''}><b class="m">${a}</b><span>${t}</span></li>`).join('')}</ol>`,
 sub:b=>`<div class="sub">${lab(b.l)}${blocks(b.b)}</div>`,
 more:b=>`<details class="mo"><summary><span class="h3">${b.h}</span>${b.s?`<span class="m dim">${b.s}</span>`:''}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12H22"/><path class="up" d="M12 2V22"/></svg></summary><div class="bl">${blocks(b.b)}</div></details>`,
 tried:b=>`<div class="tr0">${b.l.map(x=>`<div class="ce">${fig({i:x.i,a:x.h},'sm')}${lab(x.g)}<h4 class="h3">${x.h}</h4>${P(x.w)}</div>`).join('')}</div>`,
 dropt:b=>D.cells({n:3,l:b.l.map(([h,p])=>({h,p}))}),
 demo:b=>{const[w,h]=CDIM[b.v||b.l[0].i];return`<div class="dm0 pc"${b.v?` data-film="${b.v}"`:' data-slides'}>${lab(b.kick)}<div class="im"><div class="cr" style="aspect-ratio:${w}/${h}">${b.v?`<img src="${IM+file(b.i)}" alt="${attr(b.l.map(c=>c.h).join(', '))}" loading="lazy" decoding="async" data-far>`:b.l.map((c,i)=>`<img src="${IM+file(c.i)}" alt="${attr(c.a)}"${i?' hidden':''} loading="lazy" decoding="async" data-far>`).join('')}</div>${b.v?'<button class="m pp" data-pp>Pause</button>':''}</div>
  <ol class="chs" style="--n:${b.l.length}">${b.l.map((c,i)=>`<li><button data-ch="${i}" data-t="${c.t||0}"${c.e?` data-e="${c.e}"`:''}${i?'':' aria-current="true"'}><u><i></i></u><span class="m dim">${String(i+1).padStart(2,'0')}</span><b class="h3">${c.h}</b>${c.c?`<span>${c.c}</span>`:''}</button></li>`).join('')}</ol></div>`},
 solve:b=>`<div class="cg k2 so">${b.l.map(x=>`<div class="ce">${lab(x.h)}${P(x.t)}${x.o?`<p class="h3 hot">${x.o}</p>`:''}${x.c?`<p><b class="m">${x.cl}</b>${x.c}</p>`:''}</div>`).join('')}${b.td?`<div class="ce wide td">${b.td.map(([g,l])=>`<div><p class="m dim">${g}</p><p>${l.map(([t,on])=>`<span class="ck${on?' on':''}">${t}</span>`).join('')}</p></div>`).join('')}</div>`:''}</div>`,
 main:b=>`<div class="mn0"><header>${b.g?`<p class="m"><span class="ck">${b.g}</span></p>`:''}<h4 class="t">${b.h}</h4>${P(b.p)}</header>${blocks(b.b)}</div>`,
 others:b=>`<div class="ots">${lab(b.h)}<div class="otw">${b.l.map(x=>`<article><div class="ot"><div>${x.g?`<p class="m"><span class="ck">${x.g}</span></p>`:''}<h4 class="t">${x.h}</h4>${P(x.q)}${lab(x.l)}${P(x.p)}</div>${x.f?fig(x.f):''}</div>${x.m?D.more(x.m):''}</article>`).join('')}</div></div>`,
 sy:b=>`<div class="cg k3 sy"><div class="ce">${lab(b.a[0])}${list(b.a[1],'no')}</div><div class="ce">${lab(b.b[0])}<h4 class="h3">${b.b[1]}</h4><div class="dg">${b.b[2]}</div></div><div class="ce">${lab(b.c[0])}<ul class="ls yes">${b.c[1].map(t=>`<li>${SQ}<span>${t}</span></li>`).join('')}</ul></div></div>`,
 opt:b=>`<div class="op"><div>${lab(b.l)}<h4 class="h3">${b.h}</h4><ul class="ops">${b.o.map(([t,on])=>`<li${on?' class="on"':''}>${on?SQ:'<i></i>'}<span>${t}</span></li>`).join('')}</ul></div><div>${P(b.p)}${b.c?`<p class="dim">${b.c}</p>`:''}</div></div>`,
 dec:b=>`<section class="de">${lab(b.n)}<h4 class="t">${b.h}</h4><div class="cg k3">${b.l.map(([a,d,on])=>`<div class="ce${on?' on':''}">${lab((on?SQ:'')+a)}${list(d,'nu')}</div>`).join('')}</div></section>`,
 bars:b=>`${P(b.t)}<div class="cg k2 brs">${b.l.map(q=>{const m=Math.max(...q.l.map(x=>x[1]));return`<div class="ce"><h4 class="h3">${q.h}</h4><ul>${q.l.map(([t,v,on])=>`<li${on?' class="on"':''}><span>${t}</span><b class="m">${v}</b><i style="--w:${(v/m*100).toFixed(1)}%"><em class="fill"></em></i></li>`).join('')}</ul>${P(q.n)}</div>`}).join('')}</div>`,
 tab:b=>`<div class="tb"><table><thead><tr>${b.h.map(h=>`<th class="m">${h}</th>`).join('')}</tr></thead><tbody>${b.r.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${attr(b.h[i])}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
 modes:b=>`<div class="mds" data-modes id="${b.id}"><header><div>${lab(b.l)}<h4 class="t">${b.h}</h4></div><div class="vw" role="group" aria-label="Theme">${b.m.map((t,i)=>`<button class="m" data-mode="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div></header>${b.f.map(f=>`<div>${fig({i:f.a,a:f.aa,h:f.h,c:f.c},'lt')}${fig({i:f.b,a:f.ba,h:f.h,c:f.c},'dkm')}</div>`).join('')}</div>`,
 say:b=>`<div class="cg k2">${b.l.map(x=>`<blockquote class="ce"><p class="L">“${x.t}”</p><p class="m dim">${[x.b,...x.r].join('<br>')}</p></blockquote>`).join('')}</div>`,
 go:b=>`<div class="ce goto"><h4 class="t">${b.h}</h4>${P(b.t)}<a class="btn" href="${b.u}" target="_blank" rel="noopener">${b.g}</a></div>`};
const draw=b=>{const f=D[b.k];if(!f)throw Error('no drawing for block '+b.k);return f(b)};
function blocks(l){return l.map(b=>`<div class="b b-${b.k}">${draw(b)}</div>`).join('')}
/* a row: the heading on the left stays in view while its blocks go past on the right */
const row=(head,l,id,k='')=>`<div class="q ${k}"${id?` id="${id}"`:''}><div class="ql"><div>${head}</div></div><div class="qr">${blocks(l)}</div><i class="v q1"></i><i class="h"></i></div>`;
const gens=b=>b.g&&b.g.length?`<p class="m dim">${b.g.join(', ')}</p>`:'';
const topic=b=>row(`<i class="n no0">${+b.no||b.no}</i><h3 class="qt big">${b.h}</h3>${gens(b)}`,[...(b.p?[{k:'sub',l:b.l,b:[{k:'q0',t:b.p}]}]:[]),...(b.ev?[{k:'sub',l:b.el,b:[{k:'cells',ev:1,n:Math.max(2,b.ev.length),l:b.ev.map(([s,p])=>({s,p}))}]}]:[]),...b.b],b.id,'tp0');
const chap=b=>row(`${b.no.map(t=>`<p class="m">${t}</p>`).join('')}${b.tag?`<p class="m"><span class="ck">${b.tag}</span></p>`:''}<h3 class="qt big">${b.h}</h3>`,[...(b.p?[{k:'q0',t:b.p}]:[]),...b.b],b.id,'tp0');
D.q0=b=>`<p class="L">${b.t}</p>`;
/* cut a section into rows at every heading. problems and chapters always get a row of their own */
const split=s=>{const o=[];let cur=null;const open=(t,id)=>{cur={t,id,l:[]};o.push(cur)};for(const b of s.b){if(b.k=='h')open(b.t,b.id);else if(b.k=='topic'||b.k=='chap'||b.k=='modes'){o.push({b});cur=null}else{if(!cur)open('','');cur.l.push(b)}}return o.filter(r=>r.b||r.l.length||r.t)};
const TONE={identify:'sand',iterate:'white',future:'sand',impact:'tint'};
const section=(s,i)=>{const rows=split(s).map(r=>r.b?(r.b.k=='topic'?topic(r.b):r.b.k=='chap'?chap(r.b):row('',[r.b],'','tp0')):row(r.t?`<h3 class="qt">${r.t}</h3>`:'',r.l,r.id));
 return`<section class="s ${i?TONE[s.id]||'white':'white'} csx" id="cs-${s.id}">${s.t?`<div class="q hd"><div class="ql"><p class="m">${s.n} ${s.l}</p></div><div class="qr"><h2 class="T">${s.t}</h2></div><i class="v q1"></i></div>`:''}${rows.join('')}</section>`};
const page=c=>{const S=[...c.s.map(s=>[s.id,s.n,s.l]),...(c.refl?[['reflection','','Reflection']]:[])];
 return`<div class="case"><nav class="cn" aria-label="On this page"><div>${S.map(([id,n,l],i)=>`<button class="m" data-to="cs-${id}"${i?'':' aria-current="true"'}>${n?`<span>${n}</span> `:''}${l}</button>`).join('')}</div></nav>${c.s.map(section).join('')}
 ${c.refl?`<section class="s th csx rf" id="cs-reflection"><div class="q"><div class="ql"><p class="m">Reflection</p></div><div class="qr"><p class="L">${c.refl}</p></div><i class="v q1"></i></div></section>`:''}
 ${c.srcs?`<section class="s white csx"><div class="q src"><div class="ql"><p class="m">Sources</p></div><div class="qr"><ul class="m">${c.srcs.map(t=>`<li>${t}</li>`).join('')}</ul></div><i class="v q1"></i></div></section>`:''}</div>`};

/* ---- the moving parts: short product films with chapters, slides, small loops, light and dark, and the bar that keeps your place ---- */
let F=[],ob=null,sp=null,raf=0;
const clean=()=>{F.forEach(f=>{f.v&&f.v.pause();clearInterval(f.iv)});F=[];if(ob)ob.disconnect();if(sp)sp.disconnect();cancelAnimationFrame(raf);raf=0};
const SMALL=/^(zb-v|ce-|mdm-)/;
const vid=(box,n)=>{const v=document.createElement('video');v.muted=v.defaultMuted=v.loop=v.playsInline=true;for(const a of['muted','playsinline','disablepictureinpicture','disableremoteplayback'])v.setAttribute(a,'');v.preload='auto';v.tabIndex=-1;v.setAttribute('aria-hidden','true');const u=IM+file(innerWidth<=760&&SMALL.test(n)?n.replace('.mp4','-sm.mp4'):n);/* the films are small, so each is fetched whole: jumping to a chapter then works on every host */ fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{v.src=URL.createObjectURL(b)}).catch(()=>{v.src=u}).then(()=>{if(v.want)v.play().catch(()=>{})});v.addEventListener('playing',()=>v.classList.add('on'));box.append(v);return v};
function wire(){clean();const root=document.querySelector('#page .case');if(!root)return;
 root.querySelectorAll('[data-film]').forEach(e=>{const B=[...e.querySelectorAll('[data-ch]')],pp=e.querySelector('[data-pp]');const f={e,box:e.querySelector('.cr'),n:e.dataset.film,B,T:B.map((b,i)=>[+b.dataset.t,b.dataset.e?+b.dataset.e:B[i+1]?+B[i+1].dataset.t:0]),k:0,hold:still,pp};
  const seek=i=>{f.k=i;f.hold=false;load(f);f.v.want=1;const go=()=>{f.v.currentTime=f.T[i][0]+.03;f.v.play().catch(()=>{})};f.v.readyState?go():f.v.addEventListener('loadedmetadata',go,{once:true});mark(f)};
  B.forEach((b,i)=>b.onclick=()=>seek(i));pp.onclick=()=>{f.hold=!f.hold;load(f);f.v.want=!f.hold;f.hold?f.v.pause():f.v.play().catch(()=>{});mark(f)};mark(f);F.push(f)});
 root.querySelectorAll('[data-mini]').forEach(e=>F.push({e,box:e,n:e.dataset.mini,mini:1,hold:still}));
 root.querySelectorAll('[data-slides]').forEach(e=>{const B=[...e.querySelectorAll('[data-ch]')],I=[...e.querySelectorAll('.cr img')],f={e,B,I,k:0,sl:1,hold:still};f.go=i=>{f.k=i%B.length;I.forEach((m,j)=>m.hidden=j!=f.k);B.forEach((b,j)=>{b.toggleAttribute('aria-current',j==f.k);b.querySelector('i').style.transform=`scaleX(${j==f.k?1:0})`})};B.forEach((b,i)=>b.onclick=()=>{f.hold=true;f.go(i)});f.go(0);f.iv=setInterval(()=>{if(f.see&&!f.hold&&!document.hidden)f.go(f.k+1)},5000);F.push(f)});
 ob=new IntersectionObserver(l=>{l.forEach(x=>{const f=F.find(f=>f.e==x.target);if(f){f.see=x.intersectionRatio>.25;f.near=x.isIntersecting;if(f.sl&&f.near)f.I.forEach(m=>m.loading='eager')}});F.forEach(f=>{if(f.sl)return;if(f.see&&!f.hold){load(f);f.v.want=1;f.v.play().catch(()=>{})}else if(f.v){f.v.want=0;f.v.pause()}});if(!raf)raf=requestAnimationFrame(tick)},{threshold:[0,.26,.6]});F.forEach(f=>ob.observe(f.e));
 const bar=root.querySelector('.cn'),bt=[...bar.querySelectorAll('button')];
 sp=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){bt.forEach(b=>{const on=b.dataset.to==x.target.id;b.toggleAttribute('aria-current',on);if(on){const w=bar.firstElementChild;w.scrollTo({left:b.offsetLeft-w.clientWidth/2+b.offsetWidth/2,behavior:still?'auto':'smooth'})}})}}),{rootMargin:'-45% 0px -54% 0px'});root.querySelectorAll('.csx[id]').forEach(s=>sp.observe(s));
 /* back at the top of the page, the bar goes back to its first name */
 const tp=new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)&&bt[0]){bt.forEach((b,i)=>b.toggleAttribute('aria-current',!i));bar.firstElementChild.scrollTo({left:0})}},{rootMargin:'-45% 0px -54% 0px'});document.querySelectorAll('#page .hero .hp,#page .ov').forEach(e=>tp.observe(e));
 root.querySelectorAll('[data-modes]').forEach(m=>m.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{m.classList.toggle('night',b.dataset.mode=='1');m.querySelectorAll('[data-mode]').forEach(c=>c.setAttribute('aria-pressed',c==b))}));
 root.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{sd=5;ruled(d.closest('.q'))}))}
const load=f=>{if(f.v)return;f.v=vid(f.box,f.n);if(f.T&&f.T[f.k][0])f.v.addEventListener('loadedmetadata',()=>{if(f.v.currentTime<f.T[f.k][0])f.v.currentTime=f.T[f.k][0]+.03},{once:true})};
const mark=f=>{f.B.forEach((b,i)=>{b.toggleAttribute('aria-current',i==f.k)});f.pp.textContent=f.hold?'Play':'Pause'};
/* films only play their own chapters: at the end of one, on to the next */
const tick=()=>{raf=0;let on=false;for(const f of F){if(!f.T||!f.v||f.v.paused||!f.see)continue;on=true;const t=f.v.currentTime,D=f.v.duration||1e9;let[a,z]=f.T[f.k];z=z||D;
  if(!f.v.seeking&&(t>=z-.04||t<a-.6)){const n=(f.k+1)%f.T.length;f.k=n;mark(f);if(Math.abs(f.T[n][0]-t)>.25)f.v.currentTime=f.T[n][0]+.03}
  f.B.forEach((b,i)=>b.querySelector('i').style.transform=`scaleX(${i==f.k?Math.min(1,Math.max(0,(t-a)/(z-a))):0})`)}
 if(on||F.some(f=>f.see&&f.T))raf=requestAnimationFrame(tick)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-to]');if(!b)return;const t=document.getElementById(b.dataset.to)||document.getElementById('cs-'+b.dataset.to);if(t){const y=t.getBoundingClientRect().top+scrollY-(t.classList.contains('csx')?44:44);scrollTo({top:y,behavior:still||Math.abs(y-scrollY)>4000?'auto':'smooth'})}});
return{page,wire}})();
