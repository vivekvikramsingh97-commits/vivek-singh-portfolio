/* ---- a brand book, for whoever wants one. a project with book:[folder, pages] gets a button after its pictures, and nothing loads until it is pressed ---- */
const BK=(()=>{
const door=p=>`<section class="s sand bkd"><div class="r one"><div class="c"><p class="L">There’s a full book behind this, if you’d like to look.</p><button class="btn" data-book="${p.id}">Open the brand book</button></div></div></section>`;
let d=null;
const open=p=>{const[dir,N]=p.book,at=i=>dir+String(i+1).padStart(2,'0')+'.webp';
 if(!d){d=document.createElement('dialog');d.id='bkv';document.body.append(d)}
 d.setAttribute('aria-label',p.name+' brand book');
 d.innerHTML=`<div class="bh m"><span>${p.name}, the brand book</span><button class="btn" data-x>Close</button></div><div class="bk" tabindex="0" role="region" aria-label="Pages">${Array.from({length:N},(_,i)=>`<div><img src="${IM+at(i)}" alt="Spread ${i+1} of ${N}" width="1607" height="1005" loading="${i<2?'eager':'lazy'}" decoding="async"></div>`).join('')}</div><div class="bc m"><button class="btn" data-b>Back</button><span aria-live="polite">1/${N}</span><button class="btn" data-n>Next</button></div>`;
 const q=s=>d.querySelector(s),B=q('.bk'),L=[...B.children];let k=0,w=0;
 const mid=e=>e.offsetLeft+e.offsetWidth/2-B.clientWidth/2,go=i=>B.scrollTo({left:mid(L[Math.max(0,Math.min(N-1,i))]),behavior:still?'auto':'smooth'});
 const mark=()=>{k=L.reduce((b,e,i)=>Math.abs(mid(e)-B.scrollLeft)<Math.abs(mid(L[b])-B.scrollLeft)?i:b,0);q('.bc span').textContent=`${k+1}/${N}`;q('[data-b]').disabled=!k;q('[data-n]').disabled=k==N-1;[k+1,k+2].forEach(i=>{if(L[i])L[i].firstChild.loading='eager'})};
 B.addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(()=>{w=0;mark()})},{passive:true});q('[data-b]').onclick=()=>go(k-1);q('[data-n]').onclick=()=>go(k+1);q('[data-x]').onclick=()=>d.close();
 d.onkeydown=e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){e.preventDefault();go(k+s)}};
 d.showModal();B.focus({preventScroll:true});B.scrollLeft=0;mark()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(b)open(PROJECTS.find(p=>p.id==b.dataset.book))});
addEventListener('popstate',()=>d&&d.open&&d.close());
return{door}})();
/* ---- a brand told in chapters: a short line, then what it turned into ---- */
const ST=p=>p.story.map(c=>`<section class="s white stl"><div class="r one"><div class="c">${c.k?`<p class="m dim">${c.k}</p>`:''}<h2 class="T">${c.h}</h2>${c.p?`<p class="bd">${c.p}</p>`:''}</div></div>${c.pal?`<ul class="pal">${c.pal.map(([n,x,w])=>`<li style="--c:${x};--w:${w};--k:${/^#(10|FC|23|14)/.test(x)?'#fff':'#101123'}"><b>${n}</b><span>${x}</span></li>`).join('')}</ul>`:''}${c.cards?`<ul class="cds">${c.cards.map(([n,x,t,f,a])=>`<li style="--c:${x};--k:${x=='#EEE4CF'?'#0a3735':'#fff'}"><div><h3 class="t">${n}</h3><p>${t}</p><p class="m">${x}</p></div><img src="${src(f)}" alt="${esc(a)}" loading="lazy" decoding="async"></li>`).join('')}</ul>`:''}</section>${c.rows?gallery(p,c.l.map(([n,alt])=>({n,alt,notes:[]})),c.rows,c.frame):''}`).join('');
