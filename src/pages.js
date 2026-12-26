/* ---- inside pages ---- */
const $=i=>document.getElementById(i);
let sd=5;const R=()=>(sd=sd*16807%2147483647)/2147483647,j=a=>(R()-.5)*2*a,f1=v=>v.toFixed(1);
const esc=s=>s.replace(/"/g,'&quot;');
const U=s=>s.replace(/\{([^}]+)\}/g,(_,t)=>`<span class="u">${t}<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 9C50 3 130 2 198 6C130 6 70 9 30 15C80 11 130 12 170 15" fill="none" stroke="var(--ac)" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg></span>`);
const plain=s=>s.replace(/[{}]/g,'');
/* on the website every page has its own address, like /ranbhoomi. anywhere else, such as a private preview, they sit behind a # instead */
const REAL=/^(www\.)?makewithvivek\.com$|^localhost$/.test(location.hostname),LK=REAL?'/':'#/',IM=REAL?'/':'';
if(REAL&&location.hash.startsWith('#/'))history.replaceState(null,'','/'+location.hash.slice(2).replace(/^pepsi$/,'rise-up-baby'));
const src=n=>n.includes('/')?IM+n:IM+'img/'+(n.includes('.')?n:n+'.webp');
const line=(x1,y1,x2,y2,a=1.6)=>{const L=Math.hypot(x2-x1,y2-y1),n=Math.max(2,Math.round(L/120)),q=[];for(let k=0;k<=n;k++)q.push([x1+(x2-x1)*k/n+j(a),y1+(y2-y1)*k/n+j(a)]);let d=`M${f1(q[0][0])} ${f1(q[0][1])}`;for(let k=1;k<q.length;k++){const m=[(q[k-1][0]+q[k][0])/2+j(a),(q[k-1][1]+q[k][1])/2+j(a)];d+=`Q${f1(m[0])} ${f1(m[1])} ${f1(q[k][0])} ${f1(q[k][1])}`}return d};

/* ---- pencil sketches, drawn in 1200 x 700, for work that has to stay private ---- */
function sketch(name){
 sd=name.length*97+name.charCodeAt(name.length-1);let o='';
 const P=(d,w=2.6,c='var(--line)',x='')=>o+=`<path d="${d}" stroke="${c}" stroke-width="${w}" ${x}/>`,A='var(--ac)';
 const box=(x,y,w,h,c,sw=2.6)=>{P(line(x-5,y,x+w+6,y)+line(x+w,y-5,x+w,y+h+6)+line(x+w+5,y+h,x-6,y+h)+line(x,y+h+5,x,y-6),sw,c);P(line(x+2,y+3,x+w-2,y+2)+line(x+w-3,y+3,x+w-2,y+h-3),1.1,c,'opacity=".5"')};
 const txt=(x,y,w,n=1,g=22)=>{for(let k=0;k<n;k++){let d='',W=k==n-1&&n>1?w*.6:w;for(let i=0;i<W;i+=9)d+=(i?'L':'M')+f1(x+i)+' '+f1(y+k*g+(i/9%2?-4:4)*(.4+R()*.7));P(d,1.7,'var(--soft)')}};
 const say=(x,y,t,s=44,c='var(--line)',a='start')=>o+=`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" stroke="none" text-anchor="${a}">${t}</text>`;
 const shade=(x,y,w,h,c=A,op=.5,s=9)=>{let d='';for(let i=0,k=0;i<w;i+=s*(.7+R()*.6),k++)d+=(k?'L':'M')+f1(x+i)+' '+f1(k%2?y+j(3):y+h+j(3));P(d,3,c,`opacity="${op}"`)};
 const ring=(x,y,r,c,w=2.6)=>P(`M${x-r} ${y}C${x-r} ${y-r*1.3} ${x+r} ${y-r*1.3} ${x+r} ${y}S${x-r+3} ${y+r*1.35} ${x-r-2} ${y-4}`,w,c);
 const bub=(x,y,w,h,r)=>{box(x,y,w,h);P(r?`M${x+w-34} ${y+h}l22 20l-4 -20`:`M${x+34} ${y+h}l-22 20l4 -20`,2.6)};
 const btn=(x,y,w,t)=>{shade(x+4,y+5,w-8,50,A,.2,7);box(x,y,w,60,A,3);say(x+w/2,y+44,t,44,'var(--line)','middle')};
 if(name=='ce1'){
  box(40,50,350,600);say(64,102,'the chat');P(line(40,122,390,122));
  bub(126,150,244,84,1);say(144,204,'can we save 10%?',35);bub(64,270,250,112);txt(84,300,205,3);bub(190,416,174,70,1);txt(208,452,140);bub(64,520,270,84);txt(84,550,225,2);
  P('M412 340C446 306 474 310 508 338M486 314L510 340L476 350',4,A);
  box(540,50,620,600);say(566,102,'the deal');P(line(540,122,1160,122));ring(1122,86,14);
  box(566,146,568,200);say(586,192,'draft plan',42,A);for(let k=0;k<3;k++){txt(586,226+k*40,170);txt(800,226+k*40,90);P(line(586,244+k*40,1110,244+k*40,1),1.1)}
  for(let k=0;k<3;k++)shade(966,214+k*40,60+k*38,18,A,.6,6);
  P(line(580,620,850,620)+line(580,386,580,620));[70,110,96,150,190].forEach((h,k)=>shade(602+k*48,618-h,30,h,k>2?A:'var(--soft)',.55,6));
  box(880,376,254,250);say(900,420,'same chat',38);bub(960,436,156,54,1);txt(976,464,120);bub(900,520,200,70);txt(916,544,166,2)
 }else if(name=='ce2'){
  say(50,92,'what if…',58);
  ['price','growth','years'].forEach((t,k)=>{const y=196+k*150;say(50,y-26,t,42);P(line(50,y,520,y),3);const a=[480,330,420][k],b=[300,400,250][k];P(`M${a} ${y-18}v36`,3.4,A,'stroke-dasharray="7 6"');ring(b,y,17);shade(b-10,y-10,20,20,'var(--line)',.7,5)});
  say(50,622,'the dashes are a suggestion.',36,A);say(50,658,'the dots are yours.',36);
  box(620,50,530,480);say(646,100,'side by side',42);P(line(660,480,1116,480)+line(660,140,660,480));
  [[150,120],[190,160],[230,186],[290,214]].forEach(([a,b],k)=>{const x=690+k*108;shade(x,478-a,34,a,'var(--soft)',.55,6);shade(x+42,478-b,34,b,A,.6,6)});
  say(690,516,'today',34,'var(--soft)');say(790,516,'with the plan',34,A);
  btn(944,572,206,'Apply');say(912,616,'nothing happens until…',38,'var(--line)','end')
 }else if(name=='mdm1'){
  box(40,40,1120,620);say(66,90,'good morning',44);ring(1118,76,15);P(line(40,112,1160,112));
  [['Updates',74,4],['Now',428,2],['Upcoming',782,3]].forEach(([t,x,n],k)=>{box(x,140,340,300,k==1?A:'var(--line)',k==1?3.6:2.4);say(x+20,190,t,46,k==1?A:'var(--line)');for(let i=0;i<n;i++){const y=212+i*(k==1?104:54);if(k==1){shade(x+18,y+4,14,76,A,.7,5);box(x+44,y,276,84);txt(x+62,y+26,230,3,20)}else{ring(x+30,y+18,8);txt(x+54,y+20,240)}}});
  say(74,506,'every open deal',42);for(let k=0;k<3;k++){const y=536+k*38;txt(74,y,250);txt(428,y,150);txt(660,y,110);shade(860,y-9,60+k*50,18,'var(--soft)',.5,6);P(line(66,y+20,1134,y+20,1),1.1)}
 }else{
  box(40,40,700,620);say(66,92,'the quote',46);P(line(40,114,740,114));
  for(let k=0;k<6;k++){const y=160+k*58;txt(66,y,240);txt(380,y,90);txt(590,y,100);P(line(60,y+28,716,y+28,1),1.1)}
  shade(56,316,660,42,A,.28,10);say(66,574,'total',48);say(700,574,'the price',48,'var(--line)','end');P(line(470,590,706,590)+line(480,598,700,598),2);
  box(790,40,370,620,A,3.2);say(816,92,'a hand, if you want one',38,A);P(line(790,114,1160,114),2.6,A);
  say(816,166,'why am I telling you?',37);txt(816,200,310,4,26);say(816,346,'what you could do',37);
  for(let k=0;k<3;k++){box(818,370+k*54,26,26);txt(862,384+k*54,230)}
  btn(816,570,150,'ok');box(986,570,150,60);say(1061,614,'not now',38,'var(--line)','middle');P('M768 330C750 330 746 334 736 336M752 322L734 337L752 350',3,A)
 }
 return`<svg viewBox="0 0 1200 700" font-family="Reenie Beanie,cursive" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${o}</svg>`}

/* ---- films: silent, looping, only while you can see them. every film has one player, so it never loads twice and carries on
   where it was when you come back. its first frame shows until it is ready. on the Work page only the project in front plays,
   and the next film loads once that one is safely on its way ---- */
/* at: where the subject sits across the film, as a share of its height (94.4 = 1020 of 1080). the crop then follows it, whatever shape the frame is */
const filmBox=(f,n,alt,wait,at)=>`<div class="film${at?' aim':''}" data-film="${f}"${at?` style="--at:${at}"`:''}><img ${wait?'data-src':'src'}="${src(n)}" alt="${esc(alt||'')}" decoding="async" draggable="false"></div>`;
const film=(()=>{const V={};let L=[],io=null;
 const make=n=>{const v=document.createElement('video');v.muted=v.defaultMuted=v.loop=v.playsInline=true;for(const a of['muted','playsinline','disablepictureinpicture','disableremoteplayback'])v.setAttribute(a,'');v.preload='auto';v.tabIndex=-1;v.setAttribute('aria-hidden','true');
  const f=IM+'video/'+n+'-',s=innerWidth<=760?[['720.webm','video/webm; codecs="av01.0.08M.10"'],['720-hevc.mp4','video/mp4; codecs="hvc1.1.6.L120.90"'],['720.mp4','video/mp4']]:[['1080.webm','video/webm; codecs="av01.0.09M.10"'],['1080-hevc.mp4','video/mp4; codecs="hvc1.1.6.L123.90"'],['720.mp4','video/mp4']];
  v.innerHTML=s.map(([u,t])=>`<source src="${f+u}" type='${t}'>`).join('');v.addEventListener('playing',()=>v.classList.add('on'));v.addEventListener('canplaythrough',()=>next(v));return v};
 const next=v=>{const i=L.indexOf(v.parentNode);if(i>=0&&front(L[i])&&L[i+1])put(L[i+1])};
 const put=e=>{const n=e.dataset.film,v=V[n]||(V[n]=make(n));if(v.parentNode!=e)e.append(v);return v};
 const front=e=>{const i=e.closest('.it');return!i||i.classList.contains('act')};
 const sync=()=>L.forEach(e=>{if(front(e)){const v=put(e);if(e.seen&&!document.documentElement.classList.contains('loading'))v.play().catch(()=>{});else v.pause();if(v.readyState>3)next(v)}else{const v=e.querySelector('video');if(v)v.pause()}});
 const wire=()=>{if(io)io.disconnect();L=[];for(const n in V){V[n].pause();if(/^(remindful-care|the-nai|hum)-loop$/.test(n)&&V[n].currentTime)V[n].currentTime=0}/* these tell a story, so they start over on every page */if(still||(navigator.connection&&navigator.connection.saveData))return;
  L=[...document.querySelectorAll('#page .film')];if(!L.length)return;
  io=new IntersectionObserver(l=>{l.forEach(x=>x.target.seen=x.isIntersecting);sync()},{threshold:.05});
  L.forEach(e=>{if(V[e.dataset.film]||!e.closest('.it'))put(e);io.observe(e)})};
 return{wire,sync}})();

/* ---- pictures ---- */
const pins=x=>{const c=x.c||[0,0,1,1];return x.notes.map(n=>[(n[0]-c[0])/(c[2]-c[0]),(n[1]-c[1])/(c[3]-c[1]),n[2]]).sort((a,b)=>a[1]-b[1])};
const dots=x=>pins(x).map((n,i,l)=>`<b class="pin" style="left:${f1(n[0]*100)}%;top:${f1(n[1]*100)}%">${l.length>1?i+1:''}</b>`).join('');
const list=x=>!x.notes.length?'':`<ol class="n pl">${pins(x).map((n,i,l)=>`<li>${l.length>1?`<i>${i+1}.</i>`:'<i class="o"></i>'}<span>${n[2]}</span></li>`).join('')}</ol>`;
const art=(x,{zoom=1,ar,pos='50% 50%',lazy=1,pin=0}={})=>{const P=pin?dots(x):'';
 if(x.film)return`<div class="im"><div class="cr" style="aspect-ratio:16/9">${filmBox(x.film,x.n,x.alt)}</div></div>`;
 if(x.sk)return`<div class="im"><div class="cr sk" role="img" aria-label="${esc(x.alt||'')}" style="aspect-ratio:${ar||'12/7'}">${sketch(x.sk)}</div>${P}</div>`;
 const[w,h]=DIM[x.n],c=x.c||[0,0,1,1],cw=c[2]-c[0],ch=c[3]-c[1],T=zoom?'button':'div',at=`src="${src(x.n)}" alt="${esc(x.alt||'')}"${lazy?' loading="lazy"':''} decoding="async"`;
 return`<div class="im"><${T} class="cr${ar?' cov':''}"${zoom?` data-zoom="${x.n}" aria-label="See it larger: ${esc(x.alt)}"`:''} style="aspect-ratio:${ar||f1(w*cw)+'/'+f1(h*ch)}"><img ${at} style="${ar?`object-position:${pos}`:`width:${100/cw}%;left:${-c[0]/cw*100}%;top:${-c[1]/ch*100}%`}"></${T}>${P}</div>`};
/* ---- the pencil grid: four equal columns. V rules a column edge, HR rules a row ---- */
const LINE='<i class="v vr"></i>',V=(...c)=>c.map(k=>`<i class="v v${k}" style="left:${k*25}%"></i>`).join(''),HR='<i class="h"></i>',SQ='<i class="sq"></i>';
/* pencil birds: three quick drawings each, flicked through. they fly up the empty column and slip behind the picture */
const bird=n=>{const f=['M4 13C12 3 24 5 32 23C38 8 50 1 62 9','M3 21C13 11 25 14 32 24C40 14 52 10 63 18','M5 33C13 20 25 19 32 23C40 18 52 20 60 31'];return`<i class="b${n}"><svg viewBox="0 0 66 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${f.map(d=>`<g><path d="${d}" stroke-width="2.3"/><path d="${d}" stroke-width="1" opacity=".6" transform="translate(1.2 1.8)"/></g>`).join('')}</svg></i>`};
const sky=(n=3)=>`<div class="sky fl" aria-hidden="true">${[1,2,3].slice(0,n).map(bird).join('')}</div>`;
const NAV=[['work','Work'],['about','About'],['pricing','Pricing'],['hello','Say hello']];
const MENU='<button class="mn" data-menu aria-haspopup="dialog">Menu</button>';
const bar=(on='',mid='')=>`<header class="bar g"><a class="c" href="${LK}"><b>Vivek Singh</b></a><div class="c m mid">${mid}</div><nav class="c m">${NAV.map(([k,t])=>`<a href="${LK}${k}"${k==on?' aria-current="page"':''}>${t}</a>`).join('')}${snd.button()}${mode.button()}${MENU}</nav></header>`;
const N=PROJECTS.length,SHOT={deerupt:'x_de_billboard.jpg'},shot=p=>SHOT[p.id]||p.cover[0];
/* a title, split into words so they can rise in one by one */
const W=h=>h.split(' ').map((t,i)=>`<span class="w" style="--i:${i}"><span>${U(t)}</span></span>`).join(' ');
const group=k=>GROUPS.find(g=>g[0]==k);

/* ---- the gallery: pictures only, edge to edge. each project has its own rows. pictures in a row share one height,
   and a list inside a row is a pair stacked on top of each other. a picture missing from the rows goes at the end, full width ---- */
const ROWS={
 uvvis:[['x_uv_cards'],['x_uv_logo','x_uv_dots-blue'],['x_uv_badge','x_uv_letterhead']],
 spectrum:[['x_sp_signage'],['x_sp_stationery',['x_sp_logo','x_sp_product']],['x_sp_campaign'],['x_sp_brochure']],
 deerupt:[['x_de_poster'],[['x_de_logotype','x_de_totes'],'x_de_social'],['de-tee.jpg']],
 'rise-up-baby':[['x_pp_can-hand'],['pp-pop.jpg','pp-street.jpg'],['x_pp_compare'],['x_pp_billboard',['x_pp_shelter','x_pp_hoodie']]],
 'pop-the-bubble':[['x_pb_spread-data','x_pb_spread-hex'],['x_pb_caps'],['x_pb_stage1','x_pb_stage3']],
 vidhi:[['x_vd_chapter'],[['x_vd_spread-2','x_vd_spread-3'],'x_vd_spread-1'],['x_vd_covers-spread']],
 aciar:[['x_ac_kiosk'],['x_ac_poster1','x_ac_poster3'],['x_ac_process']],
 'subtleties-of-crime':[['img_27-466','img_27-474']],
 ranbhoomi:[['x_rb_board-top',['x_rb_divyastra','x_rb_board-stand']],['x_rb_card-close'],['x_rb_cards-green','x_rb_box-open']],
 apocalyptica:[['x_ap_players'],['x_ap_box','img_27-107']]};
const ratio=x=>{if(x.sk)return 1.72;const[w,h]=DIM[x.n],c=x.c||[0,0,1,1];return w*(c[2]-c[0])/(h*(c[3]-c[1]))};
function gallery(p,l,R0,fr){
 const by={};l.forEach(x=>by[x.n]=x);
 const rows=(R0||ROWS[p.id]||[]).map(r=>r.map(y=>[].concat(y).map(n=>{const x=by[n];if(!x)throw Error(p.id+': no picture '+n);delete by[n];return x})));
 Object.values(by).forEach(x=>rows.push([[x]]));
 const R=y=>1/y.reduce((s,x)=>s+1/ratio(x),0);
 return`<section class="s ${p.dark?'dk':'white'} gal${fr?' frm':''}"${fr?` style="--f:${fr}"`:''}>${rows.map(r=>`<div class="gr${r.length>1?'':' one'}" style="--r:${r.reduce((s,y)=>s+R(y),0).toFixed(4)}">${r.map(y=>`<div class="gc${y.length>1?' st':''}" style="--w:${R(y).toFixed(4)};--s:${y.reduce((s,x)=>s+ratio(x),0).toFixed(3)}">${y.map(x=>{const c=x.c||[0,0,1,1],w=c[2]-c[0],h=c[3]-c[1],a=ratio(x).toFixed(4);return`<div class="pc" style="--a:${a};--b:${(1/ratio(x)).toFixed(4)}"><button class="cr im" data-zoom="${x.n}" aria-label="See it larger: ${esc(x.alt)}"><img src="${src(x.n)}" alt="${esc(x.alt)}" loading="lazy" decoding="async" style="width:${100/w}%;height:${100/h}%;left:${-c[0]/w*100}%;top:${-c[1]/h*100}%"></button></div>`}).join('')}</div>`).join('')}</div>`).join('')}</section>`}
/* every ending points at what comes next */
const ARROW='<svg class="arr" viewBox="0 0 240 62" aria-hidden="true"><path pathLength="1" d="M4 38C44 16 96 14 116 32C130 47 108 58 104 42C100 24 150 26 232 32"/><path pathLength="1" d="M206 10L235 32L209 55"/></svg>';
const onward=(href,label,name,note,shot,tone)=>`<section class="s ${tone} nxt"><a class="r" href="${href}">${HR}<div class="rail"><p class="m">${label}</p><h2 class="T">${name}</h2>${ARROW}${note?`<p class="n">${note}</p>`:''}</div><div class="hp px">${shot}</div>${LINE}</a></section>`;
const still1=q=>q.cover.sk?sketch(q.cover.sk):`<img src="${src(shot(q))}" alt="" loading="lazy" decoding="async">`;
/* ---- a UX case study: the short version first, then numbered chapters in one calm column, with a list that keeps your place ---- */
const logo=(n,t,k='')=>`<img class="lg-${n} ${k}" src="${IM}img/logo-${n}.webp" alt="${t}">`;
const FROM={zbrain:['hackett','The Hackett Group'],xplr:['hackett','The Hackett Group'],squirrel:['squirrel','Squirrel'],'ce-agent':['microsoft','Microsoft'],'mdm-copilot':['microsoft','Microsoft'],ranbhoomi:['sutradhar','Sutradhar']};
const nums=x=>`<dl class="stats k${x.l.length}">${x.l.map(y=>`<div><dt>${y[0]}</dt><dd>${y[1]}</dd></div>`).join('')}</dl>`;
const fig=x=>x.k=='w'?`<div class="duo">${x.l.map(y=>`<figure class="pc">${art({n:y[0],alt:y[1]})}<figcaption class="n">${y[2]}</figcaption></figure>`).join('')}</div>`:x.k=='n'?nums(x):`<div class="pc own${ratio(x)<1.25?' tall':''}">${art(x,{pin:1})}${list(x)}</div>`;
const study=s=>{const L=[];for(const x of s)x.k=='t'?L.push({h:x.h,p:x.p,l:[]}):L.length&&L[L.length-1].l.push(x);
 /* chapters with pictures first, the ones that are only words close the page */
 const put=(l,k)=>l.length?`<section class="s white cs ${k}">${l.map(c=>`<article class="cc"><header><h2 class="t">${c.h}</h2><p class="bd">${c.p}</p></header>${c.l.map(fig).join('')}</article>`).join('')}</section>`:'';
 return put(L.filter(c=>c.l.length),'')+put(L.filter(c=>!c.l.length),'end')};
/* ---- a project. words live on the left, pictures on the right, and one pencil line runs between them ---- */
/* two halves of one job point at each other */
const kin=p=>{const[id,t,b]=KIN[p.id],q=PROJECTS.find(x=>x.id==id);return`<section class="s white kin"><a href="${LK}${id}"><div class="px">${still1(q)}</div><div class="c"><h2 class="T">${t}</h2><span class="btn">${b}</span></div></a></section>`};
function project(p){
 const at=PROJECTS.indexOf(p),q=PROJECTS[(at+1)%N],nda=(p.note||'').includes('private'),lead=p.s[0],band='th',tone=p.dark?['dk','coal']:['white','tint'];
 /* pictures first, then the kind words and the numbers at the very end */
 const rest=p.s.slice(1),flat=rest.flatMap(x=>x.k=='f'?[x]:x.k=='w'?x.l.map(y=>({n:y[0],alt:y[1]})):[]);
 const cs=CASES[p.id],out=cs?CS.page(cs):p.brief?study(rest):p.story?ST(p):gallery(p,flat)+rest.map(x=>
  x.k=='n'?`<section class="s ${band} nums"><div class="r one"><div class="cols k${x.l.length}">${x.l.map(y=>`<div class="c"><b${y[0].length>6?' class="lg"':''}>${y[0]}</b><p>${y[1]}</p></div>`).join('')}</div></div></section>`:
  x.k=='q'?`<section class="s ${tone[1]} say"><div class="r one"><blockquote class="c"><p class="L">“${x.q}”</p><p class="m dim">${x.by}</p></blockquote></div></section>`:'').join('');
 const facts=[['Project',p.name],...(cs?cs.meta:p.meta),...(LIVE[p.id]?[[LIVE[p.id][2]||'See it live',`<a class="lnk" href="${LIVE[p.id][0]}" target="_blank" rel="noopener">${LIVE[p.id][1]}</a>`]]:[])],aside=(FROM[p.id]?logo(...FROM[p.id],'cl'):'')+(p.note?`<p class="${nda?'n':'m dim'} nb">${p.note}</p>`:'');
 return`${cs?'<div class="ux">':''}<section class="s ${p.dark?'coal':'sand'} hero">${bar('',`<a href="${LK}work/${p.g}">${group(p.g)[1]}</a>, ${at+1}/${N}`)}<div class="r">${HR}
 <div class="rail"><h1 class="T${p.h.length>36?' lo':''}">${W(p.h)}</h1>${sky()}${list(lead)}</div><div class="hp">${art(lead,{lazy:0,pin:1})}</div>${LINE}</div>
 <dl class="r facts m${cs?' six':''}">${HR}${facts.map(([k,v],i)=>`<div class="c${i?'':' f0'}"><dt class="dim">${k}</dt><dd>${v}</dd></div>`).join('').replace(/(<div class="c f0">.*?<\/div>)([\s\S]*)/,(_,a,b)=>a+`<div class="cols k${facts.length>5?3:facts.length-1}">${b}</div>`)}${LINE}</dl></section>
<section class="s ${band} say ov"><div class="r${aside?'':' one'}">${aside?`<div class="rail">${aside}</div>`:''}<div class="c">${cs?`<p class="m dim">${cs.crumb.filter(Boolean).join('. ')}</p><p class="L">${cs.tag}</p><p class="lede2">${cs.lede}</p>`:`<p class="L">${p.lede}</p>`}${KIN[p.id]?`<p class="kl"><a class="lnk" href="${LK}${KIN[p.id][0]}">${KIN[p.id][2]}</a></p>`:''}${cs?'':p.brief?`<dl class="brief">${['The problem','What I did','How it turned out'].map((h,i)=>`<div><dt class="m">${h}</dt><dd>${p.brief[i]}</dd></div>`).join('')}</dl>`:p.did?`<dl class="brief two">${['What I did','How it turned out'].map((h,i)=>`<div><dt class="m">${h}</dt><dd>${p.did[i]}</dd></div>`).join('')}</dl>`:''}</div>${aside?LINE:''}</div></section>
${out}${p.book?BK.door(p):''}${KIN[p.id]?kin(p):''}
${onward(LK+q.id,`Next project, ${PROJECTS.indexOf(q)+1}/${N}`,q.name,'',still1(q),p.dark?'coal':'sand')}${cs?'</div>':''}`}

/* ---- the Work page. pictures slide sideways, the list on the left opens as you go ---- */
const kept0=[];
const TITLE=a=>{const p=PROJECTS.find(x=>x.id==a),o={work:'Work',about:'About',pricing:'Pricing',hello:'Say hello'};return p?`${p.name.replace('!','')}: ${p.line} | Vivek Singh`:o[a]?o[a]+' | Vivek Singh':'Vivek Singh | Brand, game and product designer'};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* two ways to look at the work, as two little pencil icons at the foot of the list: one at a time, or all of it at once */
const views=g=>{const I=d=>`<svg viewBox="0 0 26 22" aria-hidden="true">${d}</svg>`,b=(x,y,w,h)=>`<path d="M${x-.4} ${y+.5}L${x+w+.6} ${y}L${x+w} ${y+h+.5}L${x} ${y+h}L${x+.3} ${y-.6}"/>`;
 return`<div class="vw" role="group" aria-label="View"><a href="${LK}work" title="One at a time" aria-label="One at a time"${g?'':' aria-current="true"'}>${I(b(6.5,3,13,16)+'<path d="M2.300 6L2 16.300M23.800 5.700L24 16"/>')}</a><a href="${LK}work/grid" title="All at once" aria-label="All at once"${g?' aria-current="true"':''}>${I(b(4,2.5,7.4,7)+b(14.8,2.5,7.4,7)+b(4,12.6,7.4,7)+b(14.8,12.6,7.4,7))}</a></div>`};
let only='';
const grid=()=>`<h1 class="sr">Things I’ve made</h1><section class="s sand gd">${bar('work')}<div class="gs"><div class="fil" role="group" aria-label="Show">${[['','All work','All'],...GROUPS.map(g=>[g[0],g[1],g[3]])].map(([k,t,s])=>`<button data-only="${k}" aria-pressed="${k==only}"><span class="lg1">${t}</span><span class="sm1">${s}</span></button>`).join('')}</div></div>${V(1)}
 <ul class="gi">${PROJECTS.map(p=>`<li data-g="${p.g}"${only&&only!=p.g?' hidden':''}><a href="${LK}${p.id}"><div class="px">${still1(p)}</div><h2 class="t">${p.name}</h2><p>${p.line}</p></a></li>`).join('')}</ul>${views(1)}</section>`;
const wireGrid=()=>{const B=[...document.querySelectorAll('[data-only]')];B.forEach(b=>b.onclick=()=>{only=b.dataset.only;B.forEach(c=>c.setAttribute('aria-pressed',c==b));document.querySelectorAll('.gi li').forEach(e=>e.hidden=!!only&&e.dataset.g!=only);if(scrollY>0)scrollTo(0,0);dress()})};
const work=()=>`<h1 class="sr">Things I’ve made</h1><p class="sr" id="now" aria-live="polite"></p><section id="reel" aria-label="All projects, one at a time"><div class="s sand" id="st">
 ${bar('work')}<div class="ruler" role="group" aria-label="All projects">${PROJECTS.map((p,i)=>`<button data-go="${i}" title="${p.name}" aria-label="${p.name}"${i&&PROJECTS[i-1].g!=p.g?' class="gap"':''}></button>`).join('')}<b class="kn" aria-hidden="true"></b></div>
 ${sky()}<nav class="c cats" aria-label="Kinds of work">${GROUPS.map(([k,t,,s])=>`<div class="gp" data-g="${k}"><button data-cat="${k}" aria-label="${t}"><span class="lg1">${t}</span><span class="sm1">${s}</span></button><ul><div>${PROJECTS.map((p,i)=>p.g==k?`${SUBS[p.id]?`<li class="m sub">${SUBS[p.id]}</li>`:''}<li><button data-go="${i}">${p.name}</button></li>`:'').join('')}</div></ul></div>`).join('')}</nav>
 <div class="win">${PROJECTS.map(p=>`<a class="it" href="${LK}${p.id}" tabindex="-1" draggable="false"><div class="px">${p.film?filmBox(p.film[0],p.film[1],'',1,p.film[2]):p.cover.sk?sketch(p.cover.sk):`<img data-src="${src(shot(p))}" alt="" decoding="async" draggable="false">`}</div><div class="cp"><span class="up">${p.name}</span><span class="tg"><u class="m tap">Look inside</u></span></div></a>`).join('')}</div>
 ${V(1)}<p class="c n note" aria-hidden="true"></p><div class="wire" aria-hidden="true"></div><p class="c m cnt"><span class="num"></span><span class="cue">Scroll</span></p>${views(0)}</div></section>`;
const reel=(()=>{const cl=(v,a,b)=>Math.min(b,Math.max(a,v)),qa=(s,e=document)=>[...e.querySelectorAll(s)];
 let live=false,o=null,at=0,p=0,rest=0,touch=0,tick=0,last=0,idle=0,nt=0,notch=null,W=[],K=[],held=0;const kept=[];
 const first=k=>Math.max(0,PROJECTS.findIndex(x=>x.g==k)),step=()=>Math.max(300,innerHeight*.5),end=()=>(N-1)*step(),target=()=>cl(scrollY/step(),0,N-1),phone=()=>innerWidth<=760,strip=()=>phone()||matchMedia('(pointer:coarse)').matches;
 /* the scroller: a red frame that slides along the ticks, and can be dragged */
 const knob=q=>{if(!K.length)return;const i=Math.min(N-2,Math.floor(q)),x=K[i]+(K[i+1]-K[i])*(q-i);o.kn.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`};
 const measure=()=>{const b=document.createElement('div');b.style.cssText='position:absolute;visibility:hidden;font-size:100px';b.innerHTML=PROJECTS.map(x=>`<span class="up" style="position:absolute">${x.name}</span>`).join('');document.body.append(b);W=[...b.children].map(e=>e.offsetWidth);b.remove()};
 const load=i=>qa('#st [data-src]').forEach(e=>{const k=o.it.indexOf(e.closest('.it'));if(Math.abs(k-i)<4){e.src=e.dataset.src;e.removeAttribute('data-src')}});
 function layout(){const st=$('st');if(!st)return;measure();const b=st.querySelector('.win'),ph=phone(),m=strip(),w=ph&&innerHeight<480&&innerWidth>innerHeight?(b.clientHeight-56)*1.5:ph?Math.min(b.clientWidth*.84,(b.clientHeight-96)*.8,440):b.clientWidth*.84;st.classList.toggle('sw',m);$('reel').style.height=m?'auto':end()+st.offsetHeight+'px';o={it:qa('.it',b),im:qa('.it .px>*',b),cp:qa('.it .cp',b),w,st,b,m,kn:st.querySelector('.kn')};b.style.paddingInline=ph?(b.clientWidth-w)/2+'px':m?`0 ${b.clientWidth-w}px`:'';st.querySelector('.cue').textContent=m?'Swipe':'Scroll';if(m){for(const e of[...o.it,...o.im,...o.cp]){e.style.transform='';e.hidden=false}}else b.scrollLeft=0;
  o.it.forEach((e,i)=>{e.style.width=w+'px';e.querySelector('.up').style.fontSize=Math.min(ph?42:cl(innerWidth*.061,40,100),(ph?w:w*.86)/W[i]*100)+'px'});
  sd=11;qa('.ruler button').forEach(e=>e.innerHTML=`<i><svg width="1" height="22" viewBox="0 0 1 22" fill="none" stroke="currentColor" stroke-linecap="round"><path d="${line(j(1),0,j(1),22,.7)}" stroke-width="2"/></svg></i>`);K=qa('.ruler button').map(e=>e.offsetLeft+e.offsetWidth/2);o.kn.innerHTML=`<svg viewBox="-13 0 26 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-9.500 2.500L9 1.500L10 32L-10 32.500L-9 1"/></svg>`;knob(m?at:p);draw();active(at,1)}
 const draw=()=>o.m||o.it.forEach((e,i)=>{const d=i-p,on=d>-1.02&&d<1.3;e.hidden=!on;if(on){e.style.transform=`translate3d(${d*(o.w+14)}px,0,0)`;if(!still){o.im[i].style.transform=`translate3d(${(-d*5).toFixed(2)}%,0,0) scale(1.1)`;o.cp[i].style.transform=`translate3d(${(d*46).toFixed(1)}px,0,0)`}}});
 /* the note, its line, and the piece of sky that is left over for the birds */
 function extras(){if(!o||!live)return;const n=o.st.querySelector('.note'),w=o.st.querySelector('.wire'),S=o.st.getBoundingClientRect(),air=o.st.querySelector('.sky'),q=o.st.querySelector('.cats'),c={bottom:q.getBoundingClientRect().top+parseFloat(getComputedStyle(q).paddingTop)+qa('.gp>button',q).reduce((v,e)=>v+e.offsetHeight,0)+q.querySelector('.open ul>div').scrollHeight},cnt=o.st.querySelector('.cnt').getBoundingClientRect();
  if(phone())return;const r=document.createRange();r.selectNodeContents(n);const a=r.getBoundingClientRect(),b=o.st.querySelector('.win').getBoundingClientRect(),fits=c.bottom<a.top-10;
  const top=c.bottom-S.top+14,bot=(fits?a.top:cnt.top)-S.top-16;air.style.top=top+'px';air.style.height=Math.max(0,bot-top)+'px';air.style.opacity=bot-top<64?0:'';
  if(!fits)return;const x1=a.right-S.left+9,y1=a.top-S.top+15,x2=b.left-S.left+26,y2=y1-16;w.innerHTML=x2-x1<16?'':`<svg width="1" height="1" fill="none" stroke="currentColor" stroke-linecap="round"><path pathLength="1" d="M${f1(x1)} ${f1(y1)}Q${f1((x1+x2)/2)} ${f1(y1-15)} ${f1(x2)} ${f1(y2)}a6.5 6.5 0 1 1 -1.6 6.6" stroke-width="2.2"/></svg>`;n.offsetWidth;n.classList.add('on');w.classList.add('on')}
 function active(i,force){if(i==at&&!force)return;at=i;const x=PROJECTS[i];
  qa('#st .gp').forEach(e=>{const on=e.dataset.g==x.g;e.classList.toggle('open',on);e.firstElementChild.setAttribute('aria-current',on)});qa('#st li button').forEach(e=>e.setAttribute('aria-current',e.dataset.go==i));
  qa('.ruler button').forEach((e,k)=>e.classList.toggle('act',k==i));o.it.forEach((e,k)=>{e.classList.toggle('act',k==i);e.tabIndex=k==i?0:-1});
  o.st.querySelector('.num').textContent=`${i+1}/${N}`;$('now').textContent=x.name;load(i);film.sync();
  o.st.querySelector('.note').classList.remove('on');o.st.querySelector('.wire').classList.remove('on');clearTimeout(nt);nt=setTimeout(extras,still?0:500)}
 function frame(t){tick=0;if(!live||!o||o.m)return;const dt=cl(t-last,0,120);last=t;const g=still?Math.round(target()):target();p=cl(p+(g-p)*(still?1:1-Math.exp(-dt/135)),0,N-1);if(Math.abs(g-p)<.0006)p=g;draw();knob(p);active(Math.round(p));const k=Math.round(p*2);if(k!=notch){if(notch!=null)snd.play('roll');notch=k}if(p!=g)tick=requestAnimationFrame(frame)}
 const wake=()=>{if(live&&o&&!o.m&&!tick){last=performance.now();tick=requestAnimationFrame(frame)}};
 /* it always comes to rest on a project. past the last one, the page scrolls on to the footer */
 const settle=()=>{if(!live||!o||o.m||touch)return;if(scrollY>end()+2){rest=N-1;return}const y=scrollY/step(),d=y-rest;rest=cl(Math.abs(d)<.12?rest:d>0?Math.ceil(y-.12):Math.floor(y+.12),0,N-1);if(Math.abs(rest*step()-scrollY)>1)scrollTo(0,rest*step())};
 const slide=(i,soft)=>o.b.scrollTo({left:i*(o.w+14),behavior:soft&&!still?'smooth':'instant'});
 const seek=i=>{rest=cl(i,0,N-1);if(o&&o.m){slide(rest,Math.abs(rest-at)<4);return}if(Math.abs(rest-p)>3)p=rest-Math.sign(rest-p)*2.4;scrollTo(0,rest*step());wake()};
 const later=()=>{clearTimeout(idle);idle=setTimeout(settle,130)};
 addEventListener('scroll',()=>{if(live){wake();later()}},{passive:true});
 let tx=0,ty=0;addEventListener('touchstart',e=>{touch=1;tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
 addEventListener('touchend',e=>{touch=0;if(!live||!o||o.m)return;const t=e.changedTouches[0],x=t.clientX-tx,y=t.clientY-ty;if(e.target.closest('.win')&&Math.abs(x)>44&&Math.abs(x)>Math.abs(y)*1.4)seek(rest+(x<0?1:-1));else later()},{passive:true});addEventListener('touchcancel',()=>{touch=0;later()},{passive:true});
 addEventListener('keydown',e=>{if(!live||e.metaKey||e.ctrlKey||e.altKey||scrollY>end()+2)return;const k=e.key,b=e.target.closest?.('button,a'),d={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[k]||(k==' '&&!b?(e.shiftKey?-1:1):0);
  if(k=='Home'){e.preventDefault();seek(0)}else if(d&&!(d>0&&rest==N-1&&k!='ArrowRight')){e.preventDefault();seek(rest+d)}});
 function wire(){const st=$('st'),cats=st.querySelector('.cats');
  st.querySelector('.win').addEventListener('scroll',()=>{if(!live||!o||!o.m)return;const q=cl(o.b.scrollLeft/(o.w+14),0,N-1),i=Math.round(q);knob(q);if(Math.abs(q-at)>.56&&i!=at){if(!held)rest=i;active(i);snd.play('roll')}},{passive:true});
  /* drag the red frame, or press anywhere along the ticks */
  const ru=st.querySelector('.ruler'),find=e=>{const x=e.clientX-ru.getBoundingClientRect().left;let i=0;while(i<N-2&&x>K[i+1])i++;return cl(i+(x-K[i])/(K[i+1]-K[i]),0,N-1)};let q0=0,free=0;
  ru.addEventListener('pointerdown',e=>{if(e.button||!o)return;held=touch=1;q0=find(e);ru.setPointerCapture(e.pointerId);ru.classList.add('held');clearTimeout(free);if(o.m)o.b.style.scrollSnapType='none'});
  ru.addEventListener('pointermove',e=>{if(!held||!o)return;q0=find(e);if(o.m)o.b.scrollLeft=q0*(o.w+14);else scrollTo(0,q0*step())});
  const drop=()=>{if(!held)return;held=touch=0;ru.classList.remove('held');if(!o)return;seek(Math.round(q0));free=setTimeout(()=>{if(o)o.b.style.scrollSnapType=''},600)};
  ru.addEventListener('pointerup',drop);ru.addEventListener('pointercancel',drop);
  st.addEventListener('wheel',e=>{if(!o.m&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();scrollBy(0,e.deltaX)}},{passive:false});
  st.addEventListener('click',e=>{const b=e.target.closest('[data-go],[data-cat]'),c=e.target.closest('.it');
   if(b){const cat=b.dataset.cat,i=cat?first(cat):+b.dataset.go;
    if(cat&&phone()){const same=cats.classList.contains('drop')&&PROJECTS[at].g==cat;cats.classList.toggle('drop',!same);if(PROJECTS[rest].g!=cat)seek(i);return}
    cats.classList.remove('drop');if(!cat&&i==at&&b.closest('li'))go(PROJECTS[i].id,o.it[i].querySelector('.px'));else seek(i);return}
   if(cats.classList.contains('drop')&&!e.target.closest('.cats')){cats.classList.remove('drop');if(c){e.preventDefault();e.stopPropagation();return}}
   if(c&&!c.classList.contains('act')&&!e.metaKey&&!e.ctrlKey){e.preventDefault();e.stopPropagation();seek(o.it.indexOf(c))}});
  /* fetch the rest quietly, one by one, so jumps don't wait */
  if(!kept.length)(async()=>{for(const x of PROJECTS)if(!x.cover.sk){const i=new Image;kept.push(i);i.src=src(shot(x));await i.decode().catch(()=>{})}})()}
 return{first,seek,layout,wire,snap(i,back){if(!o)return;if(o.m){rest=cl(i??(back?at:0),0,N-1);slide(rest);active(rest,1);knob(rest);return}if(i!=null){rest=cl(i,0,N-1);scrollTo(0,rest*step())}p=target();rest=Math.round(p);draw();knob(p);active(Math.round(p),1)},refit(){if(!o)return;const was=o.m,k=!was&&scrollY>end()+2?-1:rest;layout();if(k<0)return;if(o.m&&!was)scrollTo(0,0);this.snap(k)},on(v){live=v;if(!v){o=null;clearTimeout(nt);clearTimeout(idle)}}}})();

/* ---- about, hello ---- */
const part=(tone,h,x,k='')=>`<section class="s ${tone} say ${k}"><div class="r"><div class="rail"><h2 class="t">${h}</h2></div><div class="c">${x}</div>${LINE}</div></section>`;
const list3=l=>`<div class="its k${l.length>3?2:3}">${l.map(([t,d,id])=>`<div><h3 class="h3">${id?`<a class="lnk" href="${LK}${id}">${t}</a>`:t}</h3><p>${d}</p></div>`).join('')}</div>`;
const stamp=([c,at_,d,id,ink,ac],i)=>{const T=id?'a':'div';return`<li><${T} class="stamp" ${id?`href="${LK}${id}"`:''} style="--ik:${ink};--ac:${ac};--rt:${[-2.2,1.4,-1,2,-1.6][i%5]}deg">${STAMPS(c,at_,i)}<span class="n">${d}</span></${T}></li>`};
const wall=()=>`<ul class="wall">${CLIENTS.map(([f,n,id,z])=>`<li>${id?`<a href="${LK}${id}" style="--z:${z}">`:`<span style="--z:${z}">`}${logo(f,n)}${id?'</a>':'</span>'}</li>`).join('')}<li class="you"><a href="${LK}hello"><span class="n">this one’s empty on purpose</span><span class="m">Yours?</span></a></li></ul>`;
const about=()=>{const A=ABOUT,O=A.off;
 return`<section class="s sand ab hero">${bar('about')}<div class="r">${HR}<div class="rail"><h1 class="T">${W(A.h)}</h1>${sky()}<p class="n">${A.note}</p></div><div class="a2"><div class="c"><p class="L">${A.lede}</p><p class="bio">${A.bio}</p></div><div class="hp"><img src="${IM}img/about-tea.webp" alt="Vivek seen from behind, walking into misty tea gardens"></div></div>${LINE}</div></section>
${part('white','Where I’ve worked',`<ul class="jobs">${A.jobs.map(([y,w,r])=>`<li><span class="m dim">${y}</span><b class="h3">${w}</b><span>${r}</span></li>`).join('')}</ul>`)}
${part('sand','What it led to',list3(RESULTS))}
<section class="s white say pad"><div class="top"><h2 class="t">Good company</h2><p>People and places I’ve designed for.</p></div>${wall()}</section>
<section class="s sand say pad"><div class="top"><h2 class="t">Stamps so far</h2><p>Six countries, one desk in Lucknow.</p></div><ul class="stamps">${PLACES.map(stamp).join('')}</ul></section>
<section class="s white say pad"><div class="top"><h2 class="t">${O[0]}</h2><p>${O[1]}</p></div><ul class="snaps">${O[2].map(([f,alt,t])=>`<li><img src="${IM}img/about-${f}.webp" alt="${alt}" loading="lazy" decoding="async"><p class="n">${t}</p></li>`).join('')}</ul></section>
${onward(LK+'work','Next','See the work','',still1(PROJECTS[0]),'sand')}`};
const pricing=()=>{const P=PRICE;
 return`<section class="s sand pr hero">${bar('pricing')}<div class="r">${HR}<div class="rail"><h1 class="T">${W(P.h)}</h1></div><div class="c"><p class="L">${P.lede}</p><a class="btn" href="${LK}hello">Ask for a price</a></div>${LINE}</div></section>
<section class="s white say pad"><div class="top"><h2 class="t">What a project can hold</h2></div><ul class="scopes">${P.scopes.map(c=>{const p=PROJECTS.find(x=>x.id==c.like);return`<li><a href="${LK}${p?p.id:'hello'}"><div class="st"><h3 class="T">${c.t}</h3><p>${c.d}</p></div><ul class="in">${c.has.map(t=>`<li>${t}</li>`).join('')}</ul><div class="sh">${p?`<div class="px">${still1(p)}</div><span class="m lnk">See ${p.name}</span>`:`<div class="px mt"><div class="fr" aria-hidden="true"></div><span class="n">yours goes here</span></div><span class="m lnk">Tell me about it</span>`}</div></a></li>`}).join('')}</ul></section>
${part('sand','How we get to a price',list3(P.steps))}
${part('white','What moves the price',list3(P.moves))}
${part('sand','Good to know',list3(P.know))}
<section class="s white say pad"><div class="top"><h2 class="t">You’d be in good company</h2></div>${wall()}</section>
<section class="s sand say pad"><div class="top"><h2 class="t">From people who use the work</h2></div><ul class="prz">${PRAISE.map(([q,by,u,l])=>`<li><p class="L">${q}</p><p class="m dim">${by}</p><a class="m lnk" href="${u}"${u[0]=='h'?' target="_blank" rel="noopener"':''}>${l}</a></li>`).join('')}</ul></section>`};
let kind='';
/* every email link opens with a short letter already written. whatever you typed or picked goes into it */
const mailto=(k,msg)=>{k=k||'';msg=msg||'';if(k=='Not sure yet')k='Something I’m not sure about yet';const t=['Hi Vivek,','',msg||'I saw your work on makewithvivek.com, and I’d like to talk about a project.','','What it is: '+k,...(msg?[]:['What I need: ']),'When I need it: ','Rough budget: ','','Thanks,',''];return`mailto:${HELLO.mail}?subject=${encodeURIComponent('A project for you')}&body=${encodeURIComponent(t.join('\r\n'))}`};
const hello=()=>`<section class="s sand he hero">${bar('hello')}<div class="r">${HR}<div class="rail"><h1 class="T">${W(HELLO.h)}</h1>${sky()}<div class="alt"><p class="n">or skip the form</p><p><a class="lnk" href="${mailto()}" target="_blank" rel="noopener">${HELLO.mail}</a></p><p><a class="lnk" href="${HELLO.linkedin}" target="_blank" rel="noopener">LinkedIn</a></p><p><a class="lnk" href="${HELLO.behance}" target="_blank" rel="noopener">Behance</a></p></div></div>
 <div class="c form"><p class="L">${HELLO.lede}</p><p class="m" id="kl">What is it?</p><div class="kinds" role="group" aria-labelledby="kl">${HELLO.kinds.map(([t,k])=>`<button data-kind="${t}" aria-pressed="${kind===k}">${t}</button>`).join('')}</div>
 <textarea id="msg" aria-label="Your message" placeholder="So, I have this idea…"></textarea><a class="btn" id="send" target="_blank" rel="noopener">Open it in your email</a></div>${LINE}</div></section>`;
function wireHello(){const up=()=>{const k=document.querySelector('[data-kind][aria-pressed=true]');$('send').href=mailto(k&&k.dataset.kind,$('msg').value.trim())};
 document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-kind]').forEach(c=>c.setAttribute('aria-pressed',c==b));up()});$('msg').oninput=up;up()}

/* ---- pencil work: rules, little squares, colouring in, and the lines from each note ---- */
const grit=()=>Array.from({length:14},(_,i)=>f1(i%2?1+R()*3:5+R()*26)).join(' ');
const rule=(...A)=>`<path d="${line(...A,.8)}" stroke-width="1.15" opacity=".8"/><path d="${line(...A,1.3)}" stroke-width="2" opacity=".34" stroke-dasharray="${grit()}"/>`;
const pen=(w,h,s)=>`<svg width="${w}" height="${h}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
const ruled=root=>{root.querySelectorAll('.v').forEach(e=>{const h=e.offsetHeight;e.innerHTML=h?pen(1,h,rule(0,-2,0,h+2)):''});root.querySelectorAll('.h').forEach(e=>{const w=e.offsetWidth;e.innerHTML=w?pen(w,1,rule(0,0,w,0)):''});
 root.querySelectorAll('.sq').forEach(e=>{let d='';for(let x=0;x<=14;x+=2.3)d+=`${d?'L':'M'}${f1(x+j(.6))} ${f1(j(1))}L${f1(x+1+j(.6))} ${f1(13+j(1))}`;e.innerHTML=`<svg viewBox="0 0 15 13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`});
 root.querySelectorAll('.fr').forEach(e=>{const w=e.offsetWidth,h=e.offsetHeight;e.innerHTML=pen(w,h,rule(-3,1,w+4,0)+rule(w,-4,w-1,h+3)+rule(w+3,h,-4,h-1)+rule(0,h+4,1,-3))});
 root.querySelectorAll('.fill').forEach(e=>{const w=e.offsetWidth,h=e.offsetHeight;let d='';for(let y=3;y<h-1;y+=6.2)d+=`${d?'L':'M'}${f1(1+R()*13)} ${f1(y+j(1.6))}L${f1(w-1-R()*15)} ${f1(y+3+j(1.6))}`;e.innerHTML=pen(w,h,`<path d="${d}" stroke-width="7.6"/>`)})};
let lw=0;const dress=()=>{sd=5;ruled($('page'));lw=innerWidth};
/* motion: things arrive once, as they come into view. a chapter's note changes with the picture in front of you */
const come=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');come.unobserve(e.target)}}),{rootMargin:'0px 0px -14% 0px'});
/* the list beside a case study follows the chapter you are reading */
const watch=()=>{document.querySelectorAll('#page .pc,#page .nt,#page .say,#page .nums,#page .nxt').forEach(e=>come.observe(e));
 /* fetch this page's pictures ahead of you, once the first one is in */
 const el=$('page').firstElementChild;setTimeout(()=>{if(el&&el.isConnected)$('page').querySelectorAll('img[loading]:not([data-far])').forEach(i=>i.loading='eager')},900)};

/* ---- the footer: one question, one address, one line of links ---- */
function foot(){
 const A=(h,t)=>`<a href="${h}"${h.startsWith(LK)?'':' target="_blank" rel="noopener"'}>${t}</a>`;
 $('foot').innerHTML=`<div class="foot-t"><h2 class="T" id="ask2"></h2><div class="acts"><a class="btn" href="${LK}hello" id="fh">Say hello</a><a class="ma" href="${mailto()}" target="_blank" rel="noopener" id="ma">${HELLO.mail}</a><button class="m" id="cp">Copy</button></div></div>
<div class="foot-b m"><span>© ${new Date().getFullYear()} Vivek Singh<span class="ck0" id="clk"></span></span><nav aria-label="Footer">${NAV.slice(0,3).map(([k,t])=>A(LK+k,t)).join('')}${A(HELLO.behance,'Behance')}${A(HELLO.linkedin,'LinkedIn')}</nav><button id="up">Back to top</button></div>`;
 const clk=()=>$('clk').textContent='Lucknow '+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date);clk();setInterval(clk,15000);
 $('up').onclick=()=>scrollTo({top:0,behavior:still?'auto':'smooth'});
 $('cp').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(HELLO.mail);b.textContent='Copied'}catch{getSelection().selectAllChildren($('ma'));b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',2200)}}
$('menu').innerHTML=`<div class="mh"><b>Vivek Singh</b><button class="btn">Close</button></div><nav aria-label="Menu">${[['','Start'],...NAV].map(([k,t])=>`<a class="T" href="${LK}${k}">${t}</a>`).join('')}</nav><p class="n">pick a door</p>`;
if(!REAL)document.querySelectorAll('.bar a[href^="/"],#offer a').forEach(a=>a.setAttribute('href','#'+a.getAttribute('href')));
foot();$('birds').innerHTML=bird(1)+bird(2);

/* the pointer: an ordinary arrow and hand everywhere. over a picture it becomes one ink dot that says, in my handwriting, what a click will do */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const c=$('cur'),W=[['.it.act,.pic,.nxt .hp,.gi .px,.kin .px,.scopes .px:not(.mt)','look inside'],['.it:not(.act)','next one'],['[data-zoom]','look closer'],['#grab','pull me']];
 let x=0,y=0,X=0,Y=0,word='',raf=0,wait=0,last=0;c.innerHTML='<b></b>';const w=c.firstChild;
 const put=()=>c.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0)`;
 const move=t=>{const k=still?1:1-Math.exp(-Math.min(60,t-last)/42);last=t;X+=(x-X)*k;Y+=(y-Y)*k;put();raf=word||Math.hypot(x-X,y-Y)>.3?requestAnimationFrame(move):0};
 const go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(move)}};
 const see=t=>{const h=t&&t.closest&&!document.querySelector('dialog[open]')&&!document.documentElement.classList.contains('loading')?W.find(([q])=>t.closest(q)):null,v=h?h[1]:'';if(v==word)return;if(v&&!word){X=x;Y=y;put()}word=v;if(v)w.textContent=v;document.documentElement.classList.toggle('dot',!!v);if(v)go()};
 addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;x=e.clientX;y=e.clientY;see(e.target);if(word)go()},{passive:true});
 addEventListener('pointerdown',()=>c.classList.add('dn'),{passive:true});['pointerup','pointercancel'].forEach(k=>addEventListener(k,()=>c.classList.remove('dn'),{passive:true}));
 const again=()=>{if(!wait)wait=setTimeout(()=>{wait=0;see(document.elementFromPoint(x,y))},90)};
 addEventListener('click',()=>setTimeout(again,60));addEventListener('scroll',again,{passive:true});addEventListener('popstate',()=>{see(null);setTimeout(again,900)});document.documentElement.addEventListener('pointerleave',()=>see(null));addEventListener('blur',()=>see(null))}

/* every project page wears its own colours, footer included */
/* in the dark, a project's accent is whichever of its own colours still reads well */
const lum=h=>{const x=h.length<5?h.slice(1).replace(/./g,'$&$&'):h.slice(1),[r,g,b]=[0,2,4].map(i=>{const v=parseInt(x.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const glow=c=>[c[2],c[0],c[3]].find(x=>(lum(x)+.05)/.0575>5.5)||'#ff8a4c';
const paintIn=p=>{for(const e of[$('page'),$('foot')]){e.classList.toggle('themed',!!p);['tb','tf','ta','tl','tt'].forEach((k,i)=>p&&p.color[i]?e.style.setProperty('--'+k,p.color[i]):e.style.removeProperty('--'+k));if(p)e.style.setProperty('--td',glow(p.color))}};
/* on phones, long rows are swiped. a thin line under each shows how far along you are */
const strips=()=>document.querySelectorAll('.ux .case :is(.fgs,.cmps,.in0,.pile,.who:not(.one),.loop,.tr0,.otw),.stamps,.snaps').forEach(e=>{const n=e.children.length;if(n<2)return;const s=document.createElement('div');s.className='stp';s.setAttribute('aria-hidden','true');s.innerHTML=`<span>1/${n}</span><u><i style="width:${100/n}%"></i></u>`;e.after(s);if(innerWidth<=760){e.tabIndex=0;e.setAttribute('role','group')}
 const t=s.firstChild,b=s.querySelector('i');e.addEventListener('scroll',()=>{const q=Math.min(1,Math.max(0,e.scrollLeft/Math.max(1,e.scrollWidth-e.clientWidth)));t.textContent=`${Math.round(q*(n-1))+1}/${n}`;b.style.transform=`translateX(${q*(n-1)*100}%)`},{passive:true})});
/* point at a project and its first picture starts to load, so the page is ready when you land */
{const had=new Set,warm=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const p=PROJECTS.find(x=>a.getAttribute('href')==LK+x.id);if(!p||had.has(p.id))return;had.add(p.id);const n=(p.s[0]&&p.s[0].n)||shot(p);if(n)new Image().src=src(n)};addEventListener('pointerover',warm,{passive:true});addEventListener('focusin',warm)}
/* ---- moving between pages ---- */
const spot={};let here=null;
const parse=()=>REAL?location.pathname.slice(1).replace(/\.html$/,''):location.hash.replace(/^#\/?/,'');
function show(r,back,into){
 if(here!==null)spot[here]=scrollY;here=r;if(r=='about/hire')r=here='pricing';const[a,b]=r.split('/'),all=r=='work/grid',p=PROJECTS.find(x=>x.id==a),home=!p&&!['work','about','pricing','hello'].includes(a);
 $('track').hidden=!home;$('page').hidden=home;$('birds').hidden=!home;OPEN.on(home);document.body.className=home?'home':'inside'+(p&&CASES[p.id]?' read':'');document.documentElement.classList.remove('up1');$('top').hidden=home||a=='work';if(!home)$('top').innerHTML=bar(p?'work':a);$('ask2').innerHTML=U(p?p.ask:'Got something in {mind}?');$('fh').href=LK+'hello'+(p?'/'+p.g:'');$('foot').hidden=home||a=='hello';paintIn(p);
 document.title=TITLE(p?p.id:home?'':a);
 if(!home){if(a=='hello')kind=b===undefined?null:b;$('page').innerHTML=p?project(p):all?grid():a=='work'?work():a=='about'?about():a=='pricing'?pricing():hello();if(a=='hello')wireHello();reel.on(a=='work'&&!all);dress();if(all)wireGrid();else if(a=='work'){reel.layout();reel.wire()}$('page').className=(p?'themed ':'')+(back?'':into?'go enter':'go');watch()}else{$('page').innerHTML='';reel.on(false)}
 film.wire();CS.wire();strips();
 scrollTo(0,back||home?spot[r]||0:0);if(a=='work'&&!all)reel.snap(!back&&b?reel.first(b):null,back);
}
/* the picture you picked travels into the page it belongs to, and back again */
let hopping=0;
const inView=e=>{if(!e)return null;const q=e.getBoundingClientRect();return q.width&&q.bottom>0&&q.top<innerHeight&&q.right>0&&q.left<innerWidth?e:null};
const hero=()=>document.querySelector('#page .hero .hp');
/* going in: the picture glides to its place on the page while the words rise beside it */
const hop=async(r,back,from)=>{
 const id=r.split('/')[0],p=PROJECTS.find(x=>x.id==id),old=here,me=++hopping;
 if(!document.startViewTransition||still||document.hidden){show(r,back);return}
 from=inView(from);
 if(p&&p.s[0].n){const i=new Image;i.src=src(p.s[0].n);await Promise.race([i.decode().catch(()=>{}),new Promise(f=>setTimeout(f,450))]);if(me!==hopping)return}
 const root=document.documentElement,into=p&&!back&&from,a=into&&from.getBoundingClientRect();let to=null;
 root.classList.toggle('into',!!into);if(from)from.style.viewTransitionName='frame';
 const t=document.startViewTransition(()=>{if(from)from.style.viewTransitionName='';show(r,back,into);
  to=p&&!back?hero():inView(document.querySelector(`.it.act[href="${LK}${old}"] .px,.gi a[href="${LK}${old}"] .px`)||document.querySelector(`#track:not([hidden]) .pic.on[href="${LK}${old}"] i`));if(to)to.style.viewTransitionName='frame'});
 t.ready.then(()=>{if(!into||!to)return;const b=to.getBoundingClientRect(),M=(x,y,w,h)=>({transform:`translate(${x}px,${y}px)`,width:w+'px',height:h+'px'});
  root.animate([M(a.left,a.top,a.width,a.height),M(b.left,b.top,b.width,b.height)],{duration:900,easing:'cubic-bezier(.7,0,.16,1)',fill:'both',pseudoElement:'::view-transition-group(frame)'})}).catch(()=>{});
 t.finished.catch(()=>{}).then(()=>{if(to)to.style.viewTransitionName='';if(me===hopping)root.classList.remove('into')})};
/* a choice on the first page: the screen is scribbled white, a note says where you are going, and then you are there */
let soon=0;
const guide=k=>{const g=$('guide'),r=k?'work/'+k:'hello/',l=PROJECTS.filter(p=>p.g==k),w=innerWidth,h=innerHeight,t=h/8;let d='M'+-t+' '+-t;sd=9;
 for(let y=0;y<h+t*2;y+=t*.62)d+=`L${f1(w+t)} ${f1(y-t*.5+j(12))}L${f1(-t)} ${f1(y+j(12))}`;
 const leave=()=>{clearTimeout(soon);g.onclick=null;hopping++;history.pushState(null,'',LK+r);show(r);g.classList.add('out');soon=setTimeout(()=>g.hidden=true,480)};
 snd.play('scribble');clearTimeout(soon);g.className=k||'talk';g.hidden=false;
 g.innerHTML=`<svg class="wash" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path pathLength="1" d="${d}" stroke-width="${f1(t*.95)}"/><path class="lead" pathLength="1" d="${d}" stroke-width="2"/></svg><div class="way"><p class="big">${k?'this way to the '+{product:'products',brand:'brands',game:'games',story:'books'}[k]:'not sure yet? that’s fine'}</p>${ARROW}<p class="m">${k?`${l.length} projects, starting with ${l[0].name}`:'Let’s just say hello'}</p></div>`;
 soon=setTimeout(leave,still?1100:2500);g.onclick=leave};
const stay=()=>{if(!$('guide').hidden&&!$('guide').classList.contains('out')){clearTimeout(soon);$('guide').hidden=true}};
addEventListener('popstate',stay);addEventListener('keydown',e=>{if(e.key=='Escape')stay()});$('guide').addEventListener('wheel',e=>e.preventDefault(),{passive:false});
const go=(r,from)=>{try{history.pushState(null,'',LK+r)}catch{}hop(r,0,from)};
history.scrollRestoration='manual';
/* a picture that drops on a shaky connection gets two more tries */
addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||(i.tries=(i.tries||0)+1)>2)return;const u=i.getAttribute('src');setTimeout(()=>{i.src=u},500*i.tries)},true);
addEventListener('popstate',()=>{const r=parse();if(r!==here)hop(r,1,hero())});
document.addEventListener('click',e=>{const mb=e.target.closest('[data-menu]');if(mb){$('menu').showModal();return}if(e.target.closest('#menu a,#menu .btn'))$('menu').close();
 const a=e.target.closest(`a[href^="${LK}"]`);if(a&&!e.metaKey&&!e.ctrlKey){e.preventDefault();go(a.getAttribute('href').slice(LK.length),a.querySelector('.px,i')||(a.matches('.cap')&&document.querySelector('.pic.on i')));return}
 const z=e.target.closest('[data-zoom]');if(z)look.open(z)});
/* looking closer. arrow keys, a swipe or the two arrows move through the page's pictures. a click shows it at full size */
const look=(()=>{const d=$('zoom'),im=d.querySelector('img');let L=[],i=0,x0=null;
 const put=k=>{i=(k+L.length)%L.length;const z=L[i];d.classList.remove('big');im.style.animation='none';im.src=src(z.dataset.zoom);im.alt=z.querySelector('img').alt;im.offsetWidth;im.style.animation='';d.querySelector('.zn').textContent=`${i+1}/${L.length}`;if(L.length>1){const n=new Image;n.src=src(L[(i+1)%L.length].dataset.zoom)}};
 d.querySelector('.pv').onclick=()=>put(i-1);d.querySelector('.nx').onclick=()=>put(i+1);d.querySelector('.btn').onclick=()=>d.close();
 im.onclick=()=>{d.classList.toggle('big');d.scrollTo((d.scrollWidth-d.clientWidth)/2,0)};d.onclick=e=>{if(e.target==d)d.close()};
 d.addEventListener('keydown',e=>{if(L.length<2||d.classList.contains('big'))return;if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();put(i+(e.key=='ArrowRight'?1:-1))}});
 d.addEventListener('touchstart',e=>x0=e.touches.length==1?e.touches[0].clientX:null,{passive:true});d.addEventListener('touchend',e=>{if(x0===null||L.length<2||d.classList.contains('big'))return;const x=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(x)>50)put(i+(x<0?1:-1))},{passive:true});
 return{open(z){L=[...document.querySelectorAll('#page [data-zoom]')].filter(e=>e.offsetWidth);d.classList.toggle('solo',L.length<2);put(Math.max(0,L.indexOf(z)));d.showModal();d.scrollTo(0,0)}}})();
/* the bar slides back in when you scroll up a long page */
{let y0=0;addEventListener('scroll',()=>{const y=scrollY,d=y-y0;if(Math.abs(d)<8)return;y0=y;const t=$('top');document.documentElement.classList.toggle('up1',!t.hidden&&d<0&&y>innerHeight*.7)},{passive:true})}
addEventListener('resize',()=>{if(innerWidth!=lw&&here&&!$('page').hidden){dress();if(here.startsWith('work')){reel.refit()}}});
document.fonts.ready.then(()=>{if(!$('page').hidden){dress();if(here.startsWith('work')){reel.refit()}}});
show(parse());
/* ---- before anything: every picture is fetched while a pencil shades in one frame ---- */
(()=>{const L=$('load'),root=document.documentElement,under=['track','page','foot'].map($),T0=performance.now();let seen=0;try{seen=sessionStorage.seen;sessionStorage.seen=1}catch{}
 root.classList.add('loading');under.forEach(e=>e.inert=true);sd=11;
 const box=(x,y,w,h,v)=>`M${f1(x+j(v))} ${f1(y+j(v))}L${f1(x+w+j(v))} ${f1(y+j(v))}L${f1(x+w+j(v))} ${f1(y+h+j(v))}L${f1(x+j(v))} ${f1(y+h+j(v))}z`;
 let holes='',hatch='',zig='';for(let k=0;k<11;k++)holes+=box(14+k*53,13,30,24,2)+box(14+k*53,363,30,24,2);
 for(let x=3;x<598;x+=6)hatch+=`M${f1(x+j(3))} ${f1(j(4))}l${f1(j(4))} ${f1(50+j(4))}M${f1(x+j(3))} ${f1(350+j(4))}l${f1(j(4))} ${f1(50+j(4))}`;
 for(let x=24,k=0;x<690;x+=8.5+R()*4,k++){const y=k%2?66+R()*12:324+R()*12,X=x-(k%2?0:92);zig+=(k?'L':'M')+f1(Math.min(576+j(6),Math.max(24+j(6),X)))+' '+f1(y)}
 L.innerHTML=`<div class="lf"><p class="no"><span>1</span><svg viewBox="0 0 120 76" aria-hidden="true"><path d="M20 44C10 14 48 4 74 8C108 12 118 34 104 52C88 72 34 72 20 52C10 36 26 14 58 10" /></svg></p><svg class="film" viewBox="-6 -6 612 412" aria-hidden="true"><path d="M0 0H600V50H0zM0 350H600V400H0z" fill="var(--fm)"/><path d="${hatch}" stroke="var(--fe)" stroke-width="2.4" opacity=".55"/><path d="${holes}" fill="var(--paper)"/><path class="zig" pathLength="1" d="${zig}"/><path d="${box(2,1,596,398,3)}${box(10,54,580,292,4)}${box(12,52,576,296,5)}" stroke="var(--fe)" stroke-width="2.6"/></svg><p class="say"></p></div><p class="m"><span>0%</span></p>`;
 const zg=L.querySelector('.zig'),no=L.querySelector('.no span'),say=L.querySelector('.say'),pc=L.querySelector('.m span'),lines=['finding the roll','sharpening the pencils','developing the pictures','looking for no. 25'];
 document.fonts.load('40px "Reenie Beanie"').catch(()=>{}).then(()=>L.classList.add('ready'));setTimeout(()=>L.classList.add('ready'),1500);
 let got=0,p=0,line=-1,over=false;/* only the roll's own pictures hold the door. every other page fetches its own when you get there */
 const now=PRE,lean=now.length;
 now.forEach(u=>{const i=new Image;i.onload=i.onerror=()=>got++;i.src=IM+u;kept0.push(i)});
 const least=seen?500:1800,most=12000;
 const write=t=>{say.textContent=t;say.style.animation='none';say.offsetWidth;say.style.animation=''};
 /* one click lets the sound play, so the door waits a moment for it. scrolling, or just waiting, opens it too */
 const open=()=>{if(over)return;over=true;if(!snd.on||snd.live){write('come on in');enter();return}
  write((matchMedia('(pointer:coarse)').matches?'tap':'click')+' to come in');let gone=false;const evs=['pointerup','click','keydown','wheel'],inn=e=>{if(gone)return;gone=true;if(e&&e.type!='wheel')snd.play('shutter');clearTimeout(wait);evs.forEach(e=>removeEventListener(e,inn));seen=1;enter()},wait=setTimeout(inn,5000);evs.forEach(e=>addEventListener(e,inn,{passive:true}))};
 const enter=()=>{setTimeout(()=>{root.classList.remove('loading');film.sync();under.forEach(e=>e.inert=false);OPEN.pull();L.classList.add('out');setTimeout(()=>L.remove(),700)},seen?150:650)};
 const step=()=>{const t=performance.now()-T0,want=t>most?1:Math.min(got/lean,t/least);p+=(want-p)*.16;if(want==1&&p>.985)p=1;
  zg.style.strokeDashoffset=1-p;no.textContent=1+Math.floor(p*23);pc.textContent=Math.round(p*100)+'%';
  const l=Math.min(3,Math.floor(p*4.7));if(l!=line&&p<1){line=l;say.textContent=lines[l];say.style.animation='none';say.offsetWidth;say.style.animation=''}
  if(p==1)open();else setTimeout(step,33)};step()})();
