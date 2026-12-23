/* writes out the words and pictures of every page, for people and search engines that don't run scripts. used by build.py */
const fs=require('fs'),vm=require('vm');
/* a stand-in for the browser: it says yes to everything and does nothing */
const nil=new Proxy(function(){},{get:(t,k)=>k==Symbol.toPrimitive?()=>0:k==Symbol.iterator?function*(){}:nil,set:()=>true,apply:()=>nil,construct:()=>nil});
const app=fs.readFileSync('app.js','utf8'),cut=app.indexOf("$('menu').innerHTML=");if(cut<0)throw Error('menu not found');
const c={console,Error,document:nil,navigator:nil,matchMedia:()=>nil,localStorage:nil,sessionStorage:nil,history:nil,performance,addEventListener(){},setTimeout(){},clearTimeout(){},requestAnimationFrame(){},scrollTo(){},getComputedStyle:()=>nil,innerWidth:1440,innerHeight:820,scrollY:0,Image:nil,IntersectionObserver:nil,ResizeObserver:nil,location:{hostname:'localhost',hash:'',pathname:'/'}};
c.window=c;vm.createContext(c);
const code=app.slice(0,cut)+`
const say=(s)=>plain(s);
globalThis.OUT={me:[HELLO.behance,HELLO.linkedin],pages:[
 ...PROJECTS.map(p=>({id:p.id,name:p.name,kind:group(p.g)[1],title:TITLE(p.id),desc:say(p.lede)+(p.did?' '+say(p.did[1]):p.brief?' '+say(p.brief[2]):''),html:project(p)})),
 {id:'work',title:TITLE('work'),desc:PROJECTS.length+' projects by Vivek Singh: '+GROUPS.map(g=>g[1].toLowerCase()).join(', ')+'.',html:grid()},
 {id:'about',title:TITLE('about'),desc:say(ABOUT.lede),html:about()},
 {id:'pricing',title:TITLE('pricing'),desc:say(PRICE.lede),html:pricing()},
 {id:'hello',title:TITLE('hello'),desc:say(HELLO.lede),html:hello()}]}}`;
vm.runInContext(code,c);
/* a description stays near the length Google shows, and ends on a whole sentence or word */
const trim=s=>{s=s.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();if(s.length<=165)return s;const h=s.slice(0,165),e=h.lastIndexOf('. ');return e>60?h.slice(0,e+1):h.slice(0,h.lastIndexOf(' ')).replace(/[,.:]$/,'')+'…'};
for(const p of c.OUT.pages)p.desc=trim(p.desc);
process.stdout.write(JSON.stringify(c.OUT));
