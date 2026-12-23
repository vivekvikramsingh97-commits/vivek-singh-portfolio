/* postage stamps, engraved in fine lines. one monument each, two inks. the picture area is 180 wide and 202 tall */
const STAMPS=(()=>{
const n=v=>+v.toFixed(2),p=(d,w=.7,x='')=>`<path d="${d}" stroke-width="${w}" ${x}/>`,body=(d,w=.9)=>p(d,w,'fill="var(--pp)"'),dark=(d,w=.6)=>p(d,w,'fill="var(--ik)"');
const box=(x,y,w,h)=>`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`,H=(x1,x2,y)=>`M${n(x1)} ${n(y)}H${n(x2)}`,V=(x,y1,y2)=>`M${n(x)} ${n(y1)}V${n(y2)}`,seg=(a,b,c,d)=>`M${n(a)} ${n(b)}L${n(c)} ${n(d)}`,dot=(x,y,r)=>`M${n(x-r)} ${n(y)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`;
const each=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
/* a pointed arch, standing on y0, its sides turning in at ys and meeting at yt */
const arch=(c,w,y0,ys,yt)=>{const h=ys-yt;return`M${n(c-w)} ${n(y0)}V${n(ys)}C${n(c-w)} ${n(ys-h*.55)} ${n(c-w*.42)} ${n(yt+h*.2)} ${n(c)} ${n(yt)}C${n(c+w*.42)} ${n(yt+h*.2)} ${n(c+w)} ${n(ys-h*.55)} ${n(c+w)} ${n(ys)}V${n(y0)}z`};
const dome=(c,y,r,k=1)=>{const w=r*k;return`M${n(c-w)} ${n(y)}C${n(c-w*1.2)} ${n(y-r*.75)} ${n(c-w*.45)} ${n(y-r*1.15)} ${n(c)} ${n(y-r*1.5)}C${n(c+w*.45)} ${n(y-r*1.15)} ${n(c+w*1.2)} ${n(y-r*.75)} ${n(c+w)} ${n(y)}z`};
const ribbed=(c,y,r)=>body(dome(c,y,r))+p([.72,.42,.12].map(k=>dome(c,y,r,k)).join(''),.4);
const sun=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--ac)" stroke="none"/>`;
const lines=(a,b,s,w0,w1)=>{let o='';for(let y=a;y<b;y+=s)o+=p(H(0,180,y),n(w0+(w1-w0)*(y-a)/(b-a)));return o};
const rays=(x,y,r,k,w)=>p(each(k,i=>{const t=i/k*2*Math.PI;return seg(x+r*Math.cos(t),y+r*Math.sin(t),x+260*Math.cos(t),y+260*Math.sin(t))}),w);

const art={
/* the great gate in Lucknow: a half dome edged with stone buds, a lantern on top */
India(){const c=90,E=(t,w,ys,yt)=>{const h=ys-yt,q=1-t,x=[w,w,w*.42,0],y=[ys,ys-h*.55,yt+h*.2,yt],b=[q*q*q,3*q*q*t,3*q*t*t,t*t*t];return[b.reduce((s,v,i)=>s+v*x[i],0),b.reduce((s,v,i)=>s+v*y[i],0)]};
 let o=sun(90,92,74)+rays(90,92,78,96,.5);
 for(const s of[-1,1]){const x=c+s*70;o+=body(box(x-11,92,22,88))+p(each(10,i=>H(x-11,x+11,100+i*8)),.4)+[0,1,2].map(i=>dark(arch(x,3.6,122+i*24,113+i*24,107+i*24))).join('')+body(box(x-13,88,26,5))+body(box(x-8,76,16,12))+dark(arch(x-3.6,2,87,82,79)+arch(x+3.6,2,87,82,79),.3)+ribbed(x,76,8)+p(V(x,57,64),.9)}
 o+=body(arch(c,57,180,104,34),1.1);
 let buds='',leaf='';for(const s of[-1,1])for(let i=0;i<=17;i++){const t=i/17.6,[x,y]=E(t,57,104,34),[a,b]=E(t,46,108,50),L=Math.hypot(x-a,y-b)||1,ux=(x-a)/L,uy=(y-b)/L;leaf+=seg(c+s*a,b,c+s*x,y);if(i%2==0){buds+=seg(c+s*x,y,c+s*(x+ux*6),y+uy*6)+dot(c+s*(x+ux*7.4),y+uy*7.4,1.5)}}
 o+=p(leaf,.55)+p(buds,.8,'fill="var(--ik)"')+p(arch(c,51.5,180,106,42),.5)+body(arch(c,46,180,108,50),1);
 o+=[41,36.5,32].map((w,i)=>p(arch(c,w,180,110+i*2,57+i*7),.55)).join('');
 let fan='';for(let i=-7;i<=7;i++)fan+=seg(c+i*4.2,118,c+i*1.1,74+Math.abs(i)*1.4);o+=p(fan,.4)+p(H(60,120,118)+H(60,120,121),.7);
 o+=dark(arch(c,10,180,146,130))+dark(arch(c-21,6,180,154,143))+dark(arch(c+21,6,180,154,143))+p(arch(c,12.5,180,146,126)+arch(c-21,8,180,154,140)+arch(c+21,8,180,154,140),.5)+p(each(5,i=>arch(c-20+i*10,3,128,125,122.5)),.4);
 return o+body(box(c-11,27,22,8))+body(box(c-9,16,18,11))+dark(arch(c-4.5,2.2,27,21,18)+arch(c+4.5,2.2,27,21,18),.3)+ribbed(c,16,8)+p(V(c,-1,4),.9)+body('M0 180H180V202H0z')+p(each(6,i=>H(0,180,183+i*3.6))+each(15,i=>seg(90+(i-7)*8,180,90+(i-7)*26,202)),.45)},
/* the stone tower and its web of cables, seen from the walkway */
'United States'(){let o=sun(128,54,24)+lines(3,150,3.3,1.15,.35);const sky=each(13,i=>{const x=2+i*14.6,h=[22,34,18,42,28,20,12,14,24,38,30,46,26][i];return box(x-3,150-h,13,h)});
 o+=body(sky,.5)+p(each(13,i=>{const x=2+i*14.6,h=[22,34,18,42,28,20,12,14,24,38,30,46,26][i];return each(Math.floor(h/5),k=>`M${n(x)} ${n(150-h+4+k*5)}h7`)}),.9,'stroke-dasharray="1.6 1.1"');
 o+=body('M0 150H180V202H0z',.8)+p(each(9,i=>H(0,180,153+i*5.6)),.35);
 let web='';for(const s of[-1,1]){const X=x=>90+s*x,cab=t=>[37+t*70,40+Math.pow(t,1.35)*150];
  for(let i=1;i<=15;i++){const t=i/15,[x,y]=cab(t);web+=seg(X(x),y,X(37+t*62),Math.max(y,136+t*66))}
  for(let i=1;i<=15;i++)web+=seg(X(36),42,X(37+i/15*78),130+i*4.8);
  let d='';for(let i=0;i<=20;i++){const[x,y]=cab(i/20);d+=(i?'L':'M')+n(X(x))+' '+n(y)}o+=p(d,2.2)}
 o+=p(web,.45);
 const T='M53 180L56 42H124L127 180z';o+=body(T,1.1);let br='';for(let r=0;r<23;r++){const y=48+r*5.8;br+=H(55,125,y);for(let k=0;k<8;k++){const x=58+k*9+(r%2?4.5:0);if(x<124)br+=V(x,y,y+5.8)}}o+=p(br,.32);
 for(const c of[74,106])o+=body(arch(c,12.6,150,86,58),.8)+p(arch(c,10.8,150,87,61.5),.5)+dark(arch(c,9,150,88,65))+`<g stroke="var(--pp)">${p(each(5,i=>seg(c,68,c-8+i*4,132))+each(4,i=>H(c-8.4,c+8.4,92+i*10)),.45)}</g>`;
 o+=body(box(52,36,76,7))+body(box(50,31,80,5))+p(each(18,i=>V(54+i*4.2,36,43)),.45)+p(V(90,12,31),1)+dark('M90 12C96 9 100 15 107 12V21C100 24 96 18 90 21z');
 o+=body('M72 150H108L166 202H14z',1);let pl='';for(let i=0;i<14;i++){const t=Math.pow(i/14,1.5),y=150+t*52,w=18+t*58;pl+=H(90-w,90+w,y)}o+=p(pl,.6)+p([-1,-.5,.5,1].map(k=>seg(90+k*3,150,90+k*24,202)).join(''),.5);
 return o+p([-1,1].map(s=>seg(90+s*18,143,90+s*80,186)+each(8,i=>{const t=i/8;return V(90+s*(18+t*62),143+t*43,150+t*56)})).join(''),.8)},
/* white domes at night, doubled in the pool */
UAE(){let o=`<rect width="180" height="202" fill="var(--ik)" stroke="none"/><g stroke="var(--pp)">${lines(3,140,3.4,.2,.75)}</g>`+sun(138,34,13)+`<circle cx="143" cy="30" r="11.5" fill="var(--ik)" stroke="none"/>`;
 o+=`<g fill="var(--pp)" stroke="none">${[[24,22],[52,44],[40,12],[72,24],[108,14],[166,62],[160,16],[62,64],[30,58]].map(([x,y],i)=>{const r=i%3?1.8:3;return`<path d="M${x} ${y-r*1.6}L${x+r*.35} ${y-r*.35}L${x+r*1.6} ${y}L${x+r*.35} ${y+r*.35}L${x} ${y+r*1.6}L${x-r*.35} ${y+r*.35}L${x-r*1.6} ${y}L${x-r*.35} ${y-r*.35}z"/>`}).join('')}</g>`;
 const fin=(x,y,h)=>`<g stroke="var(--pp)" fill="var(--pp)">${p(V(x,y-h,y),1)}${p(dot(x,y-h*.45,1.1),.4)}</g>`;
 const drum=(c,y,r,h)=>body(box(c-r*.94,y,r*1.88,h))+dark(each(Math.round(r/2),i=>{const k=Math.round(r/2),x=c-r*.94+(i+.5)*r*1.88/k;return arch(x,r*.55/k,y+h-1,y+h*.55,y+h*.25)}),.2);
 let m='';for(const s of[-1,1]){const x=90+s*78;m+=body(box(x-5.5,84,11,66))+p(each(9,i=>H(x-5.5,x+5.5,90+i*6.6)),.4)+dark(arch(x,2.2,112,105,101)+arch(x,2.2,138,131,127),.3)+body(box(x-7.5,80,15,4))+body(box(x-4,56,8,24))+p(V(x-1.4,56,80)+V(x+1.4,56,80),.4)+body(box(x-5.6,53,11.2,3))+body(box(x-2.8,40,5.6,13))+ribbed(x,40,3.6)+fin(x,34.6,9)}
 for(const s of[-1,1])m+=drum(90+s*57,128,8,8)+ribbed(90+s*57,128,8)+fin(90+s*57,116,6)+drum(90+s*36,116,13,12)+ribbed(90+s*36,116,13)+fin(90+s*36,96.5,8);
 m+=body(box(16,136,148,24))+body(box(12,133,156,3.4))+dark(each(17,i=>arch(22.5+i*8.45,2.7,160,149,143)),.3)+p(each(17,i=>arch(22.5+i*8.45,3.6,160,149,141)),.4);
 m+=drum(90,106,24,16)+ribbed(90,106,24)+fin(90,70,12)+body(box(68,122,44,38))+p(box(71,125,38,35),.5)+p(each(9,i=>dot(74+i*4,128,.9)),.4)+dark(arch(90,10,160,144,132))+p(arch(90,12.5,160,144,129)+arch(90,15,160,144,126.5),.5)+dark(arch(75.5,2.6,160,148,142)+arch(104.5,2.6,160,148,142),.3);
 return o+m+body('M0 160H180V166H0z',.6)+`<g opacity=".5" transform="translate(0 332) scale(1 -1)">${m}</g><g stroke="var(--ik)">${p(each(11,i=>H(0,180,168+i*3.3)),1.5)}</g>`+p(H(0,180,166),1)},
/* nine terraces, four stairways, one long shadow */
Mexico(){let o=sun(90,66,44)+p(each(26,i=>dot(90,66,n(48+i*5.2))),.55)+p(each(36,i=>{const t=i/36*2*Math.PI;return seg(90+38*Math.cos(t),66+38*Math.sin(t),90+43*Math.cos(t),66+43*Math.sin(t))}),1);
 let leaves='';for(let r=0;r<3;r++)for(let i=0;i<22;i++){const x=-4+i*9+(r%2)*4.5,y=158+r*7;leaves+=`<path d="M${x-6} ${y+9}C${x-8} ${y-3} ${x+8} ${y-3} ${x+6} ${y+9}M${x} ${y+8}V${y+1}M${x-3} ${y+7}L${x} ${y+4}L${x+3} ${y+7}" fill="var(--pp)" stroke-width=".6"/>`}o+=leaves;
 const N=9,yb=180,yt=84,h=(yb-yt)/N;for(let i=0;i<N;i++){const y=yb-(i+1)*h,w=80-i*6.3,v=w-3;o+=body(`M${n(90-w)} ${n(y+h)}L${n(90-v)} ${n(y)}H${n(90+v)}L${n(90+w)} ${n(y+h)}z`,.8)+p(H(90-v-.6,90+v+.6,y+2),.5);const k=Math.max(3,8-Math.floor(i*.6));for(const s of[-1,1]){let q='';for(let a=0;a<k;a++){const g=(v-19)/k,x=17.5+a*g;q+=box(90+s*(x+g*.42)-g*.3,y+3.8,g*.6,h-5.4)}o+=i%1==0&&s==1?dark(q,.3):p(q,.45)}}
 o+=body('M72 180L79 84H101L108 180z',1)+body('M75.5 180L81.6 84H98.4L104.5 180z',.7);let st='';for(let i=0;i<38;i++){const y=84+i*2.53,w=8.4+(y-84)/96*6.1;st+=H(90-w,90+w,y)}o+=p(st,.5);
 for(const s of[-1,1])o+=dark(`M${90+s*16} 180C${90+s*20} 172 ${90+s*27} 174 ${90+s*26} 180z`);
 o+=body(box(67,62,46,22))+body('M65 62L67 57H113L115 62z')+body(box(69,51,42,6))+p(each(13,i=>`M${n(70.5+i*3.2)} 56l1.6-4l1.6 4`),.45)+p(H(67,113,66)+H(67,113,68.5),.5)+dark(box(83,70,14,14))+`<g stroke="var(--pp)">${p(V(87.6,70,84)+V(92.4,70,84),1.3)}</g>`+p(box(71,72,8,8)+box(101,72,8,8),.5)+p(each(6,i=>V(73+i*6.8,47,51)),1);
 return o+body('M0 180H180V202H0z')+p(each(7,i=>H(0,180,183+i*3))+each(30,i=>`M${n(3+i*6.1)} ${n(188+i%4*3.4)}l1.4-3l1.4 3`),.5)},
/* white sails by the harbour, with the bridge behind */
Australia(){let o=sun(132,58,27)+lines(3,150,3.3,1.1,.35);
 let br='',a1='',a2='';for(let i=0;i<=22;i++){const x=-14+i*5.4,t=(x-45)/60,y=100+30*t*t,z=109+36*t*t;a1+=(i?'L':'M')+n(x)+' '+n(y);a2+=(i?'L':'M')+n(x)+' '+n(z);br+=seg(x,y,x+(i%2?5.4:-5.4),z+1)+V(x,z,140)}
 o+=p(br,.4)+p(a1+a2,1.1)+p(H(0,108,139)+H(0,108,141.5),.9);
 const Q=(a,b,c,t)=>[0,1].map(i=>(1-t)*(1-t)*a[i]+2*t*(1-t)*b[i]+t*t*c[i]);
 /* a sail: a tip, a bowed front edge, a bowed back, and ribs that fan out from the tip */
 const sail=(f,b,tx,ty,y)=>{const s=Math.sign(tx-b),w=Math.abs(f-b),h=y-ty,T=[tx,ty],cf=[f+s*w*.16,y-h*.42],cb=[b+s*w*.12,y-h*.86];
  let d=body(`M${n(f)} ${y}Q${n(cf[0])} ${n(cf[1])} ${n(tx)} ${n(ty)}Q${n(cb[0])} ${n(cb[1])} ${n(b)} ${y}z`,1.1),r='';
  for(let i=1;i<12;i++){const k=i/12,c=[cf[0]+(cb[0]-cf[0])*k,cf[1]+(cb[1]-cf[1])*k];r+=`M${n(tx)} ${n(ty)}Q${n(c[0])} ${n(c[1])} ${n(f+(b-f)*k)} ${y}`}
  for(let q=1;q<7;q++){const t=q/7,A=Q(T,cf,[f,y],t),B=Q(T,cb,[b,y],t),M=[(A[0]+B[0])/2,(A[1]+B[1])/2+3*t];r+=`M${n(A[0])} ${n(A[1])}Q${n(M[0])} ${n(M[1])} ${n(B[0])} ${n(B[1])}`}
  /* the glass mouth, in shadow behind the front edge */
  return dark(`M${n(f)} ${y}Q${n(cf[0])} ${n(cf[1])} ${n(tx)} ${n(ty)}Q${n(f-s*w*.12)} ${n(y-h*.4)} ${n(f-s*w*.2)} ${y}z`,.4)+d+p(r,.4)};
 o+=sail(152,122,166,118,160)+sail(134,92,152,88,160)+sail(104,52,124,58,160)+sail(66,22,82,92,160)+sail(20,44,8,126,160);
 o+=body('M4 160H172L176 170H0z',1)+p(H(2,174,163)+H(1,175,166.5),.5)+body('M0 170H180V181H0z')+p(each(30,i=>V(3+i*6,171.5,180)),.6);
 return o+body('M0 181H180V202H0z')+p(each(5,i=>{let d='';for(let x=-6;x<186;x+=12)d+=`${x<0?'M'+n(x+i%2*6)+' '+n(185+i*3.7):''}q3 -2.4 6 0t6 0`;return d}),.6)},
/* iron lace */
France(){let o=sun(52,60,26)+lines(3,166,3.3,1.1,.3);
 const cl=(x,y,s)=>`<path d="M${x} ${y}h${46*s}c${5*s} ${-8*s} ${-6*s} ${-11*s} ${-10*s} ${-7*s}c${-2*s} ${-9*s} ${-16*s} ${-9*s} ${-18*s} ${-1*s}c${-6*s} ${-6*s} ${-20*s} ${-2*s} ${-18*s} ${8*s}z" fill="var(--pp)" stroke-width=".7"/>`;o+=cl(118,52,1)+cl(6,96,.85)+cl(130,104,.7);
 o+=`<g fill="var(--pp)" stroke-width=".6">${each(24,i=>{const x=i*8-2,r=6+i*7%5;return`<path d="M${x-r} 176C${x-r-2} ${170-r} ${x+r+2} ${170-r} ${x+r} 176z"/>`+p(V(x,170-r*.3,176)+seg(x-3,171,x,174)+seg(x+3,171,x,174),.45)})}</g>`;
 const w=y=>3+53*Math.pow(Math.max(0,(y-26)/152),2.05),q=y=>y<98?0:y<132?(y-98)/34*9+3:13+(y-132)/46*19;
 /* the outline, then a lattice between its edges */
 let L='',R='';for(let y=26;y<=178;y+=4){L+=(y>26?'L':'M')+n(90-w(y))+' '+y;R='L'+n(90+w(y))+' '+y+R}o+=body(L+R+'z',.2);
 const strut=(s,y1,y2,k,in1,in2)=>{let d='';for(let i=0;i<k;i++){const a=y1+(y2-y1)*i/k,b=y1+(y2-y1)*(i+1)/k,A=90+s*w(a),B=90+s*w(b),C=90+s*in1(a),D=90+s*in1(b);d+=seg(A,a,D,b)+seg(C,a,B,b)+seg(A,a,C,a);const M=(a+b)/2;d+=seg((A+B)/2,M,(C+D)/2,M)}let e='';for(let y=y1;y<=y2+.1;y+=(y2-y1)/16)e+=(y>y1?'L':'M')+n(90+s*w(y))+' '+n(y);let f='';for(let y=y1;y<=y2+.1;y+=(y2-y1)/16)f+=(y>y1?'L':'M')+n(90+s*in1(y))+' '+n(y);return p(d,.5)+p(e+f,1.1)};
 o+=body(`M${90-q(178)} 178L${90-q(134)} 134H${90+q(134)}L${90+q(178)} 178z`,.3)+body(`M${n(90-q(128))} 128L87 100H93L${n(90+q(128))} 128z`,.3);
 for(const s of[-1,1])o+=strut(s,134,178,6,q)+strut(s,100,128,5,q);
 let up='';let y=30;while(y<94){const h=2.6+(y-30)*.055;up+=seg(90-w(y),y,90+w(y+h),y+h)+seg(90+w(y),y,90-w(y+h),y+h)+H(90-w(y),90+w(y),y);y+=h}
 let e='';for(const s of[-1,1])for(let a=26;a<=96;a+=5)e+=(a>26?'L':'M')+n(90+s*w(a))+' '+a;o+=p(up,.5)+p(e,1.1);
 const A=q(178)+1;o+=p(`M${n(90-A+3)} 164C${n(90-A+8)} 130 ${n(90+A-8)} 130 ${n(90+A-3)} 164`,1.6)+p(`M${n(90-A+7)} 163C${n(90-A+12)} 136 ${n(90+A-12)} 136 ${n(90+A-7)} 163`,.6);
 o+=body(box(90-w(131)-4,127,2*w(131)+8,7))+p(each(17,i=>arch(90-w(131)+1+i*(2*w(131)-2)/16,1.2,134,131,129)),.4)+body(box(90-w(97)-3,94,2*w(97)+6,5.5))+p(each(9,i=>V(90-w(97)+i*2*w(97)/8,94,99.5)),.45)+body(box(85,27,10,3.6))+body(box(87,21,6,6))+ribbed(90,21,3)+p(V(90,5,17),1);
 for(const s of[-1,1])o+=body(box(90+s*44-14,176,28,5));
 return o+body('M0 180H180V202H0z')+p(each(7,i=>H(0,180,183+i*3))+each(9,i=>seg(90+(i-4)*7,180,90+(i-4)*24,202)),.45)}
};
/* perforated paper, a woven border and a name plate */
const W=240,HH=315,paper=(()=>{const P=15,r=4.4,g=(P-2*r)/2,side=(k,dx,dy)=>each(k,()=>`l${dx*g} ${dy*g}a${r} ${r} 0 0 0 ${dx*2*r} ${dy*2*r}l${dx*g} ${dy*g}`);return'M0 0'+side(16,1,0)+side(21,0,1)+side(16,-1,0)+side(21,0,-1)+'z'})();
const weave=(()=>{let o='';const run=(L,k,f)=>{for(let s=0;s<4;s++){let d='';for(let i=0;i<=L/1.5;i++){const t=i*1.5/L;d+=(i?'L':'M')+f(t*L,3.7*Math.sin(t*k*2*Math.PI+s*Math.PI/2)).map(n).join(' ')}o+=d}};
 run(184,14,(a,b)=>[28+a,20+b]);run(184,14,(a,b)=>[28+a,295+b]);run(259,20,(a,b)=>[20+b,28+a]);run(259,20,(a,b)=>[220+b,28+a]);
 for(const[x,y]of[[20,20],[220,20],[20,295],[220,295]])for(let i=0;i<8;i++)o+=`M${x} ${y}q${n(5*Math.cos(i*.785-.5))} ${n(5*Math.sin(i*.785-.5))} ${n(5.6*Math.cos(i*.785))} ${n(5.6*Math.sin(i*.785))}q${n(-1*Math.cos(i*.785-1.4))} ${n(-1*Math.sin(i*.785-1.4))} ${n(-5.6*Math.cos(i*.785))} ${n(-5.6*Math.sin(i*.785))}`;return o})();
return(name,place,i)=>`<svg viewBox="0 0 ${W} ${HH}" role="img" aria-label="${name}: ${place}"><path d="${paper}" fill="var(--pp)"/><g fill="none" stroke="var(--ik)" stroke-linejoin="round"><path d="${weave}" stroke-width=".55"/><path d="M14 14H226V301H14zM26 26H214V289H26z" stroke-width="1"/><clipPath id="sp${i}"><path d="M0 0H180V202H0z"/></clipPath><g transform="translate(30 30)"><g clip-path="url(#sp${i})">${art[name]()}</g><path d="M0 0H180V202H0z" stroke-width="1.2"/></g></g><path d="M30 237H210V285H30z" fill="var(--ik)"/><g fill="var(--pp)" text-anchor="middle"><text x="120" y="261" class="sc">${name.toUpperCase()}</text><text x="120" y="277" class="sp">${place}</text></g></svg>`;
})();
