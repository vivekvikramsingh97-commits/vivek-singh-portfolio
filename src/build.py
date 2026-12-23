"""Builds index.html from the files in src/. Run from the repo root: python3 src/build.py (needs node)."""
import re,json,os,subprocess
O=open('src/opening.html').read();js=O[O.index('<script>')+8:O.index('</script>')].strip()
def r(a,b,n=1):
    global js
    assert js.count(a)==n,(js.count(a),a[:70]);js=js.replace(a,b)
# the opening, kept as it was, with sketched frames that lead somewhere
js=js[1:].rstrip()[:-1]
a=js.index("const P=[[");b=js.index("const D={");js=js[:a]+'''const P=[['ranbhoomi','ranbhoomi'],['squirrel','squirrel'],['bubble','pop-the-bubble'],['pepsi','pepsi'],['apocalyptica','apocalyptica'],['deerupt','deerupt'],['zbrain','zbrain'],['vidhi','vidhi']].map(([f,id])=>{const p=PROJECTS.find(x=>x.id==id);return[f,p.name,p.line,id]});
/* the picture is coloured in by hand, so its edges stay ragged */
const ragged=(w,h,k)=>{const D=max(9,w*.042);let d='';const e=()=>R()*D*1.25-D*.15;
 if(k%2)for(let x=2;x<w-1;x+=3.4)d+=`M${n1(x+j(1.5)+2)} ${n1(e())}L${n1(x+j(1.5)-1)} ${n1(h-e())}`;else for(let y=2;y<h-1;y+=3.4)d+=`M${n1(e())} ${n1(y+j(1.5)+1.5)}L${n1(w-e())} ${n1(y+j(1.5)-1)}`;
 for(let i=0;i<5;i++){const y=k%2?0:R()<.5?D*.4:h-D*.4;if(!(k%2))d+=`M${n1(D+R()*w*.2)} ${n1(y+j(2))}L${n1(w-D-R()*w*.3)} ${n1(y+j(4))}`}
 return`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect x="${D}" y="${D}" width="${w-2*D}" height="${h-2*D}"/><path d="${d}" fill="none" stroke="#000" stroke-width="4.6" stroke-linecap="round"/></svg>`)}") 0 0/100% 100% no-repeat`};
/* and boxed in twice with a quick white pencil */
const boxed=(w,h)=>{const s=(o,v)=>{const q=(x1,y1,x2,y2)=>`M${n1(x1+j(3))} ${n1(y1+j(3))}Q${n1((x1+x2)/2+j(5))} ${n1((y1+y2)/2+j(5))} ${n1(x2+j(3))} ${n1(y2+j(3))}`;return q(o-v,o,w-o+v*1.5,o)+q(w-o,o-v,w-o,h-o+v)+q(w-o+v,h-o,o-v*1.4,h-o)+q(o,h-o+v,o,o-v)};return`<svg viewBox="0 0 ${n1(w)} ${n1(h)}" fill="none" stroke="#fff" stroke-linecap="round" aria-hidden="true"><path d="${s(3,7)}" stroke-width="2.4"/><path d="${s(-1.5,3)}" stroke-width="1.3" opacity=".7"/></svg>`};
'''+js[b:]
# the first screen: a wide quote on top, the roll standing two thirds across, a hello beside it
r("W=s.clientWidth;H=s.clientHeight;m=W<700;","W=s.clientWidth;H=s.clientHeight;ls=W<1000&&H<480&&W>H;m=W<700&&!ls;big=W>=1000;pad=parseFloat(getComputedStyle(document.body).getPropertyValue('--in'))||min(56,max(20,W*.03));lo=m&&H<745;hq=m?(lo?min(30,(W-2*pad)/14.4):min(36,(W-2*pad)/11)):big?min(W*.033,H*.06,64):ls?min(26,H*.064):min(W*.043,40);qt=ls?54:m?(lo?66:76):big?max(84,H*.115):104;const qb=qt+(m&&!lo?3.06:2.04)*hq+36,foot=H-(lo?164:172),head=lo?196:230;")
r("let W,H,fw,","let big,lo,ls,qt,pad,hq,W,H,fw,")
r("fh=min(H*(m?.29:.36),W*(m?.8:.44)/1.5,400)","fh=big?min((H-qb-158)/1.2/1.32,W*.25,470):m?max(96,min((foot-22-head)/1.584,W*.55,400)):ls?max(84,(H-206)/1.584):max(120,min((H-qb-279)/1.584,W*.44/1.5,400))")
r("y0=H*(m?.52:.585);","y0=big?H-90-.6*T-max(0,H-154-qb-1.2*T)*.2:m?max((qb+foot)/2-6,head+.6*T):ls?H-68-.6*T:qb+64+.6*T+max(0,H-qb-279-1.2*T)*.5;")
r("x0=(m?-cw*.45:max(W*.032,18))+cw","x0=(m?-cw*.45:pad+6)+cw")
r("s0=(m?.36:.95)*st+R0;\n anc=.5+(st/2+g/2)/W;","anc=.5+(st/2+g/2)/W;s0=big?anc*W-x0:(m?.36:.95)*st+R0;")
r("const hq=m?33:min(W*.038,H*.06,50),mk=marks.length;","")
# the quote, the hello and the nudge sit still on top, while the film runs underneath
a=js.index("+`<h1 style");c=js.index("+(m?note(mid(8)-fw*.44");js=js[:a]+js[c:]
r(";\n $('ask').style.top=",""";
 $('fix').innerHTML=`<h1 class="first on" style="left:${pad}px;top:${qt}px;width:${big?hq*17.6:W-2*pad}px;font-size:${hq}px">“To see behind walls, draw closer, to find each other, and to feel.”<cite>from The Secret Life of Walter Mitty</cite></h1><div class="first on hey" style="left:${pad}px;width:${big||m||ls?W-2*pad:620}px;top:${ls?H-46:m?foot:y0+T/2+A+(big?30:40)}px"><p>I’m Vivek, a designer from Lucknow,</p><p class="cray">winner of DNA Paris 2024, with 20+ clients from Microsoft to Hackett to DK.</p></div><button class="hand on" id="hint" style="${big?`left:${W*.82}px;width:${W*.18-pad}px;top:${y0}px`:`${m?'left':'right'}:${pad}px;top:${ls?qt+30:m?H-(lo?62:68):y0+T/2+A+32}px`}"><span>scroll</span><svg viewBox="0 0 120 84" aria-hidden="true"><path d="M3 50C16 16 52 12 58 40C62 64 38 66 40 44C43 22 84 30 114 38M92 59L116 39L95 16"/></svg></button>`;
 $('ask').style.top=""")
r("$('ask').style.top=(y0+T/2+A+(m?24:14))+'px';","$('hint').onclick=()=>slide(scrollY+st);{const o=$('offer').style,x=anc*W+W*.03+18;o.left=(big?x:pad)+'px';o.width=(big?W-pad-x:ls?W-2*pad:min(W-2*pad,520))+'px';o.top=(big?y0:ls?H-54:y0+T/2+A+(m?46:64))+'px'};{const a=$('ask').style;a.left=pad+'px';a.right=m?pad+'px':'auto';a.top=(big||ls?qt:lo?58:m?66:96)+'px'};")
r("if(Math.abs(mid(i)-at_)<st*.52&&X>mid(i)+fw*.3)f=i","if(i==0||X>mid(i)+fw*.36)f=i");r("$('c'+i).classList.toggle('on',i==f)","$('p'+i).tabIndex=i==f?0:-1")
r("$('hint').classList.toggle('on',s<s0+st*.35);","{const open=s>S-st*.12,w=big||s<s0+st*.5?'scroll':s<S-st*1.6?'keep scrolling':'nearly there',h=$('hint');h.classList.toggle('on',!open);if(h.firstChild.textContent!=w)h.firstChild.textContent=w;document.querySelectorAll('.first').forEach(e=>e.classList.toggle('on',!open))}")
a=js.index("const c=mid(i),q=()=>");b=js.index("caps+=`<div class=\"cap\"")
js=js[:a]+'''const c=mid(i),mk=ragged(Math.round(fw),Math.round(fh),i);
  pics+=`<a class="pic" id="p${i}" href="#/${p[3]}" tabindex="-1" aria-label="${p[1]}, look inside" style="left:${c-fw/2}px;top:${Y(c)-fh/2}px;width:${fw}px;height:${fh}px;transform:rotate(${G(c)}rad)"><i style='-webkit-mask:${mk};mask:${mk}'><img src="bw/${p[0]}.jpg" alt=""><img src="roll/${p[0]}.jpg" alt=""></i>${boxed(fw,fh)}</a>`;
  '''+js[b:]
a=js.index('caps+=`<div class="cap"');c=js.index('`})',a);js=js[:a]+'})'+js[c+3:]
r("requestAnimationFrame(tick)}\nfunction paint","if(live)requestAnimationFrame(tick)}\nfunction paint")
a=js.index("$('work').onclick=");b=js.index("/* grab the roll");js=js[:a]+js[b:]
r("const go=y=>scrollTo","const slide=y=>scrollTo");r("e.preventDefault();go(scrollY","e.preventDefault();slide(scrollY")
r("addEventListener('keydown',e=>{if(","addEventListener('keydown',e=>{if(live&&(");r("e.key=='ArrowLeft'){","e.key=='ArrowLeft')){")
r("const size=()=>{const s=$('stage');","const size=()=>{const s=$('stage');if(!live||!s.clientWidth)return;")
r("addEventListener('resize',size);blank();size();requestAnimationFrame(tick);","addEventListener('resize',size);blank();\nreturn{on(v){const was=live;live=v;if(v&&!was){pt=0;cur=null;last=-1;if($('stage').clientWidth!=bw)size();requestAnimationFrame(tick)}}}")
r("const $=i=>document.getElementById(i),{sin","const {sin");r("let sd=7,","let live=false;const kinds=['product','brand','world','story'];let sd=7,")
r("$('ask').inert=!done;","$('ask').inert=!done;$('offer').classList.toggle('on',done);$('offer').inert=!done;")
a=js.index("const arts=[");b=js.index("\n];",a)+3;js=js[:a]+js[b:]
a=js.index("function paint(");b=js.index("const slide=",a);js=js[:a]+'''$('row').innerHTML=['A brand','A book','A game','A product','Not sure yet'].map(n=>`<button>${n}</button>`).join('');[...$('row').children].forEach((b,i)=>b.onclick=()=>guide(['brand','story','game','product',''][i]));
'''+js[b:]
r("blank();\nreturn","\nreturn");r("if(picked>=0)paint(picked,1);","");r(",picked=-1;",";");r("const kinds=['product','brand','world','story'];","")
# the question sits above, on the right. the note about no. 25 sits below
a=js.index("+(m?note(mid(8)-fw*.44");b=js.index("\n",a);js=js[:a]+"+(ls?'':note(mid(8)-fw*(m?.4:.36),y0+T/2+(m?12:16),'we never found no. 25',blue,-3,x0+S-st*.12))"+js[b:]
# the page behind the film is beige, so its holes are too
js=js.replace('<path d="${h}" fill="#fff"/>','<path d="${h}" fill="#f1e9e1"/>').replace('ry="${ry}" fill="#fff"','ry="${ry}" fill="#f1e9e1"').replace('stroke="#c9c9ce"','stroke="#c4bab0"')
# the label on the can asks the visitor something, and the roll pulls out slowly the first time
a=js.index('font-size="${cw*.42}"');b=js.index('</g>`',a);js=js[:a]+'font-size="${cw*(m?.235:.4)}" fill="#1c1c20"><text x="${cx+cw*(m?.745:.5)}" y="${cy+ch*.485}">got an</text><text x="${cx+cw*(m?.745:.5)}" y="${cy+ch*.6}">idea?</text>'+js[b:]
r("max(0,scrollY));","max(0,scrollY));let ease=95;");r(",200)/95)",",200)/ease)")
r("\nreturn{on(v)","\nreturn{pull(){if(live&&!still&&scrollY<4){cur=R0*.7;ease=430;setTimeout(()=>ease=95,2200)}},on(v)")
# the film ticks as its holes go past, and knocks when it is fully open
r("function draw(s,rock=0){","let notch=null,wasDone=false;\nfunction draw(s,rock=0){const nk=Math.floor(s/(fw/7));if(nk!==notch){if(notch!=null)snd.play('tick');notch=nk}")
r("$('ask').classList.toggle('on',done);","if(done&&!wasDone)snd.play('stop');wasDone=done;$('ask').classList.toggle('on',done);")
opening='const OPEN=(()=>{\n'+js.strip()+'\n})();'
P=subprocess.run(['node','src/words.js'],capture_output=True,text=True,check=True).stdout;pages=open('src/pages.js').read();css=open('src/site.css').read()
# picture sizes, by file name. add a line to sizes.json when you add a picture to img/
dim=json.load(open('src/sizes.json'))
AR='<svg class="ar" viewBox="0 0 46 24" aria-hidden="true"><path d="M2 13C14 9 28 15 43 12M32 3L44 12L33 22"/></svg>'
PRE=[d+'/'+f for d in('roll','bw','img')for f in sorted(os.listdir(d)) if 'x_cl_' not in f and 'clubhouse' not in f]
html=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Vivek Singh | Brand, game and product designer</title>
<meta name="claude:search" content="Vivek Singh's full design portfolio site, a working prototype. It opens on a pencil-drawn film roll that unrolls as you scroll and ends on an empty frame 25. Each of the 22 projects has its own page, led by large pictures of the work: AI products, brands, board and card games, books, posters and research. Includes a work list, an about page and a say hello page.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Vivek Singh is a designer from Lucknow who turns fuzzy ideas into brands, games and products. Winner of DNA Paris 2024. Open for freelance, worldwide.">
<link rel="canonical" href="http://makewithvivek.com/">
<meta name="theme-color" content="#f1e9e1">
<link rel="icon" href="favicon.ico?v=2" sizes="48x48">
<link rel="icon" href="meta/icon-32.png?v=2" sizes="32x32" type="image/png">
<link rel="icon" href="meta/icon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="meta/apple-touch-icon.png?v=2">
<link rel="manifest" href="site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Vivek Singh">
<meta property="og:url" content="http://makewithvivek.com/">
<meta property="og:title" content="Vivek Singh | Brand, game and product designer">
<meta property="og:description" content="I turn fuzzy ideas into brands, games and products. Open for freelance, worldwide.">
<meta property="og:image" content="http://makewithvivek.com/meta/card.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A hand-drawn roll of film with two projects by Vivek Singh. I turn fuzzy ideas into brands, games and products.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="http://makewithvivek.com/meta/card.jpg">
<link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300;400;500&family=DM+Mono&family=Reenie+Beanie&display=swap" rel="stylesheet">
<style>
{css}</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wax" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" result="d"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.3" result="g"/><feComposite in="d" in2="g" operator="in"/></filter></svg>
<div id="load" role="status" aria-label="Loading the site"></div>
<div id="track" hidden><main id="stage">
 <header class="bar"><a href="#/"><b>Vivek Singh</b></a><nav><a href="#/work">Work</a><a href="#/about">About</a><a href="#/pricing">Pricing</a><a href="#/hello">Say hello</a><span id="sndhome"></span><button class="mn" data-menu aria-haspopup="dialog">Menu</button></nav></header>
 <div id="world"></div>
 <svg id="roll" aria-hidden="true"></svg><div id="grab"></div>
 <div id="fix"></div>
 <section id="ask"><h2>What are you bringing?</h2><div class="row" id="row"></div></section>
 <section id="offer" aria-label="What I do" inert><p>I help startups turn a fuzzy idea into a brand, a game or a product. Open for freelance, worldwide.</p><div class="row"><a class="go" href="#/work">See all the work {AR}</a></div></section>
</main></div>
<main id="page" hidden></main>
<footer id="foot"></footer>
<div id="birds" aria-hidden="true"></div>
<div id="cur" aria-hidden="true"></div>
<div id="guide" role="status" hidden></div>
<dialog id="menu" aria-label="Menu"></dialog>
<dialog id="zoom" aria-label="Larger picture"><img alt=""><button class="btn">Close</button></dialog>
<script>
{{
{P}
const DIM={json.dumps(dim)};
const PRE={json.dumps(PRE)};
{pages.split('/* ---- printer')[0].split("let sd=5;")[0]}
{open('src/sound.js').read()}
{open('src/stamps.js').read()}
{opening}
$('sndhome').outerHTML=snd.button();
{pages.replace("const $=i=>document.getElementById(i);","",1)}
}}
</script>
</body>
</html>
'''
open('index.html','w').write(html)
print('built index.html,',len(PRE),'pictures')
