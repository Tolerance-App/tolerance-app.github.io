/* d3/demos-mom3.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   mo-superpose  simply supported beam: P and w together, the sum curve drawn on the beam, three curves kept below.
   mo-limits     same beam, span L: its sag against the L/360 limit; stress and deflection bars kept.
   mo-buckle     slender column, four end conditions, buckled shape (exaggerated) over the straight one.
   mo-vessel     closed cylinder or sphere with a wall patch: hoop and axial stress arrows.
   mo-combined   short post, load P off centre by e, stress profile across the width kept.
   mo-kt         plate with a central hole in tension: flow lines crowd at the hole edge. */
(function(){
"use strict";
if(typeof K3!="object")return;
const fx=(x,d)=>{let s=(+x).toFixed(d==null?1:d);if(/^-0\.?0*$/.test(s))s=s.slice(1);return s.replace("-","−")};
const TAU=6.2832;
/* helper (kit candidate): dry-run a scene at s=1 to measure where 3D points land, then build it at the scale that fits
   (mw x mh px) and centred on (tx,ty). Returns {S,s}. */
function fit(opt,pts,mw,mh,tx,ty,smax){
 const S0=K3.scene(Object.assign({W:300,H:200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:300,H:200},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}}
const circPts=(x,r,n)=>[...Array(n+1)].map((_,i)=>[x,r*Math.cos(i/n*TAU),r*Math.sin(i/n*TAU)]);
const labAt=S=>{const O=S.P([0,0,0]);return (x,y,t,o)=>S.label([0,0,0],t,Object.assign({dx:x-O[0],dy:y-O[1],w:700},o))};
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sym() in d3/demos-statics.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const noteT=(t,x,y,a)=>`<g data-line="skip"><text x="${x}" y="${y}" text-anchor="${a||"start"}" style="fill:var(--mu);font-size:9px">${t}</text></g>`;
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
const E0=2e5;
/* helper (kit candidate): a rectangular beam along +x that can bend. yc(u) = centre line height at u in 0..1 */
function prism(S,o){const L=o.L,b=o.b,h=o.h,nx=o.nx||22,yc=o.yc,m=o.m||{};
 const pt=(u,t,z)=>[u*L,yc(u)+t*h/2,z];
 [b/2,-b/2].forEach(z=>S.surf((u,w)=>pt(u,2*w-1,z),nx,1,Object.assign({},m,{zb:(m.zb||0)+(z>0?.02:-.02)})));
 S.surf((u,w)=>pt(u,1,b/2-w*b),nx,1,m);S.surf((u,w)=>pt(u,-1,b/2-w*b),nx,1,m);
 [0,1].forEach(e=>S.surf((u,w)=>[e*L,yc(e)+(2*u-1)*h/2,b/2-w*b],1,1,m));
 return pt}
/* pin support (line style): clevis plates either side of the beam with a pin through it */
function clevis(S,px,bw,rp,part){const pw=.5,ph=.8,w=.4,zn=bw/2+w/2,pm={c:"iron",ds:"pin:"+part,ew:.9};
 S.box([px,-.3,-zn],[pw,ph,w],Object.assign({zb:-200},pm));S.box([px,-.3,zn],[pw,ph,w],Object.assign({zb:200},pm));
 S.cyl([px,0,-bw/2-w],[px,0,-bw/2],rp,{c:"steel",ds:"pin:"+part,ew:.9,zb:-190},{n:16});
 S.poly([...Array(16)].map((_,k)=>[px+rp*Math.cos(k/16*TAU),rp*Math.sin(k/16*TAU),bw/2+w+.02]),{c:"steel",ds:"pin:"+part,ew:.9,zb:230})}
/* simply supported beam deflection (small, elastic): mm at x mm, E = 200 GPa */
const D3=(x,w,L,EI)=>w*x*(L**3-2*L*x*x+x**3)/(24*EI);
const D4=(x,P,L,EI,a)=>{const b=L-a;return x<=a?P*b*x*(L*L-b*b-x*x)/(6*L*EI):P*a*(L-x)*(L*L-a*a-(L-x)*(L-x))/(6*L*EI)};
const curveP=(f,x0,x1,y0,c,w,dash,n)=>{n=n||40;let d="";for(let k=0;k<=n;k++){const u=k/n;d+=(k?"L":"M")+(x0+(x1-x0)*u).toFixed(1)+" "+(y0+f(u)).toFixed(1)}
 return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w}"${dash?` stroke-dasharray="${dash}"`:""} stroke-linecap="round"/>`};

/* ---------- mo-superpose: 3 m simply supported steel beam 50 x 100 ---------- */
K3.pic("mo-superpose",(v,r)=>{
 const L=3000,EI=E0*50*100**3/12,a=v.a*1000,P=v.P*1000,yp=x=>D4(x,P,L,EI,a),yw=x=>D3(x,v.w,L,EI),ys=x=>yp(x)+yw(x);
 const Lw=5.4,xp=.35,xr=Lw-.35,Ls=xr-xp,hh=.6,bw=.9,Kd=1/16,g=t=>-Kd*ys(t*L);
 const sl0=(g(.01)-g(0))/.01,sl1=(g(1)-g(.99))/.01;
 const yc=u=>{const t=(u*Lw-xp)/Ls;return t<0?sl0*t:t>1?sl1*(t-1):g(t)};
 const topY=x=>yc(x/Lw)+hh/2;
 const {S,s}=fit({at:[0,0,0],yaw:-22,pitch:12,d:0,line:true,nt:true},[[0,-hh/2-.7,-bw/2-.4],[0,hh/2+1.15,bw/2+.4],[Lw,hh/2+1.15,bw/2+.4],[Lw,-hh/2-.7,-bw/2-.4]],
  262,v.q?132:92,150,v.q?92:62,52);
 clevis(S,xp,bw,.2,"beam");
 S.roller([xr,-hh/2-.28,0],[0,0,1],.28,bw+.4,"beam",{n:1,bh:.25});
 const pt=prism(S,{L:Lw,b:bw,h:hh,yc,m:{c:"steel",dp:"beam"}});
 S.line([0,0,bw/2+.02],[Lw,0,bw/2+.02],"mu",1.2,"4 3",{zb:.5});
 /* uniform load: arrows along the beam top, one line across their tails */
 if(v.w){const n=9,ay=x=>topY(x)+.5;
  S.path([...Array(n)].map((_,i)=>{const x=xp+Ls*i/(n-1);return [x,ay(x),0]}),"orange",1.8);
  for(let i=0;i<n;i++){const x=xp+Ls*i/(n-1);S.arrow([x,ay(x),0],[x,topY(x)+.05,0],"orange",{tick:1,exact:1})}}
 /* point load at a */
 const xP=xp+Ls*v.a/3;
 if(v.P){S.arrow([xP,topY(xP)+1.1,0],[xP,topY(xP)+.05,0],"orange",{w:3.4});
  S.label([xP,topY(xP)+1.1,0],"P = "+v.P+" kN",{dy:-7,c:"orange",w:700,mono:1,fs:10.5})}
 /* midspan sag of the sum */
 const xm=Lw/2,dm=ys(L/2);
 S.line([xm,0,bw/2+.04],[xm,yc(.5),bw/2+.04],"blue",2.6,null,{top:true});
 const lab=labAt(S);
 let ex="";
 if(v.w)lab(4,12,"w = "+v.w+" kN/m",{c:"orange",mono:1,a:"start",fs:10.5});
 if(!v.q){
  S.label([xm,yc(.5)-hh/2,0],"midspan "+fx(dm,2)+" mm",{dx:-6,dy:34,c:"blue",w:700,mono:1,lead:true,fs:10.5});
  /* kept: the three curves, one under the other beam */
  const x0=S.P([xp,0,0])[0],x1=S.P([xr,0,0])[0],y0=140,K=3.6,t=u=>u*L;
  ex=`<g data-line="skip">`+curveP(()=>0,x0,x1,y0,"var(--mu)",1)+curveP(u=>K*yp(t(u)),x0,x1,y0,"var(--orange)",1.8,"5 3")+curveP(u=>K*yw(t(u)),x0,x1,y0,"var(--ok)",1.8,"2 3")+curveP(u=>K*ys(t(u)),x0,x1,y0,"var(--blue)",3)
   +`<text x="40" y="188" style="fill:var(--orange);font-size:10.5px;font-weight:700">P alone</text><text x="150" y="188" text-anchor="middle" style="fill:var(--ok);font-size:10.5px;font-weight:700">w alone</text><text x="264" y="188" text-anchor="end" style="fill:var(--blue);font-size:10.5px;font-weight:700">both (sum)</text></g>`}
 return S.svg(ex+noteT("sag exaggerated"+(v.q?"":" · curves: mid-span deflection along the beam"),296,198,"end"))});
J("mo-superpose","");try{delete K3.NEW["mo-superpose"].joints}catch(e){}
/* ---------- mo-limits: uniform load on a simply supported 50 x 100 steel beam, span L ---------- */
K3.pic("mo-limits",(v,r)=>{
 const L=v.L*1000,I=50*100**3/12,Sx=I/50,M=v.w*L*L/8,sg=M/Sx,d=5*v.w*L**4/(384*E0*I),lim=L/360,rs=sg/150,rd=d/lim;
 const Lw=2.4+.5*v.L,xp=.35,xr=Lw-.35,Ls=xr-xp,hh=.5,bw=.8,KL=.2,rdc=Math.min(rd,2.2);
 const g=t=>-KL*rdc*(16*(t*(1-t))*(1+t-t*t))/5;     /* 5wL4/384EI shape (t from the left) scaled so mid = -KL*rd */
 const sl0=(g(.01)-g(0))/.01,sl1=(g(1)-g(.99))/.01;
 const yc=u=>{const t=(u*Lw-xp)/Ls;return t<0?sl0*t*.4:t>1?sl1*(t-1)*.4:g(t)};
 const topY=x=>yc(x/Lw)+hh/2;
 const {S,s}=fit({at:[0,0,0],yaw:-22,pitch:12,d:0,line:true,nt:true},[[0,-hh/2-1.1,-bw/2-.4],[0,hh/2+.9,bw/2+.4],[5.9,hh/2+.9,bw/2+.4],[5.9,-hh/2-1.1,-bw/2-.4]],262,v.q?150:80,150,v.q?96:80,46);
 clevis(S,xp,bw,.2,"beam");
 S.roller([xr,-hh/2-.28,0],[0,0,1],.28,bw+.4,"beam",{n:1,bh:.25});
 prism(S,{L:Lw,b:bw,h:hh,yc,m:{c:"steel",dp:"beam"}});
 S.line([0,0,bw/2+.02],[Lw,0,bw/2+.02],"mu",1.2,"4 3",{zb:.5});
 const n=9,al=.25+.1*v.w,ay=x=>topY(x)+.15+al;
 S.path([...Array(n)].map((_,i)=>{const x=xp+Ls*i/(n-1);return [x,ay(x),0]}),"orange",1.8);
 for(let i=0;i<n;i++){const x=xp+Ls*i/(n-1);S.arrow([x,ay(x),0],[x,topY(x)+.05,0],"orange",{w:1.8,head:6})}
 /* allowed sag L/360 (green) and the real sag (blue) at midspan */
 const xm=Lw/2,zz=bw/2+.04,ylim=-KL;
 S.line([xm-.7,ylim,zz],[xm+.7,ylim,zz],rd>1?"bad":"ok",1.8,"4 3",{top:true});
 S.line([xm,0,zz],[xm,yc(.5),zz],"blue",2.6,null,{top:true});
 const lab=labAt(S);
 lab(4,12,"span "+fx(v.L,2)+" m",{c:"mu",mono:1,a:"start",fs:10.5});
 lab(296,12,"w = "+v.w+" kN/m",{c:"orange",mono:1,a:"end",fs:10.5});
 let ex="";
 if(!v.q){
  S.label([xm+.7,ylim,0],"limit L/360",{dx:-26,dy:30,c:rd>1?"bad":"ok",w:700,fs:10,lead:true,a:"end"});
  lab(4,28,"δ = "+fx(d,1)+" mm",{c:"blue",mono:1,a:"start",fs:11.5});
  const bar=(yy,lb,rr,c)=>{const W=Math.min(1.6,rr)*130;return `<text x="30" y="${yy-4}" style="fill:var(--mu);font-size:10px;font-weight:700">${lb}</text><rect x="30" y="${yy}" width="208" height="10" rx="3" style="fill:var(--s2);stroke:none"/><rect x="30" y="${yy}" width="${W.toFixed(1)}" height="10" rx="3" style="fill:${c};stroke:none"/><text x="296" y="${yy+9}" text-anchor="end" style="fill:${c};font-size:11px;font-weight:700;font-family:'JetBrains Mono',monospace">${fx(100*rr,0)} %</text>`};
  ex=`<g data-line="skip">`+bar(142,"stress ÷ 150 MPa design limit",rs,rs>1?"var(--orange)":"var(--blue)")+bar(174,"deflection ÷ L/360 limit",rd,rd>1?"var(--orange)":"var(--ok)")
   +`<path d="M160 134V184" style="fill:none;stroke:var(--tx);stroke-width:1.2;stroke-dasharray:3 3"/><text x="160" y="193" text-anchor="middle" style="fill:var(--mu);font-size:9px">limit</text></g>`}
 return S.svg(ex+noteT("sag exaggerated"+(rd>2.2?" · capped":""),296,198,"end"))});
J("mo-limits","");try{delete K3.NEW["mo-limits"].joints}catch(e){}
/* ---------- mo-buckle: steel column 20 x 40 (weak or strong axis) or square 30 x 30, four end conditions ---------- */
const SHP={1:u=>Math.sin(Math.PI*u),2:u=>(1-Math.cos(2*Math.PI*u))/2,3:u=>{const k=4.4934;return (Math.sin(k*u)-k*u+k*(1-Math.cos(k*u)))/6.5},4:u=>1-Math.cos(Math.PI*u/2)};
const KE={1:1,2:.5,3:.7,4:2},ENDS={1:"pinned–pinned",2:"fixed–fixed",3:"fixed–pinned",4:"fixed–free"};
/* clevis with a pin along z at c; dir = +1 plates go up from the pin (top joint), -1 down (bottom joint) */
function pinZ(S,c,hz,dir,part,hx){const w=.35,zn=hz+w/2,pm={c:"iron",ds:"pin:"+part,ew:.9},py=c[1]+dir*.18;
 S.box([c[0],py,-zn],[2*hx+.15,.62,w],Object.assign({zb:-200},pm));S.box([c[0],py,zn],[2*hx+.15,.62,w],Object.assign({zb:200},pm));
 S.poly([...Array(16)].map((_,k)=>[c[0]+.14*Math.cos(k/16*TAU),c[1]+.14*Math.sin(k/16*TAU),hz+w+.02]),{c:"steel",ds:"pin:"+part,ew:.9,zb:230})}
K3.pic("mo-buckle",(v,r)=>{
 const sq=!!v.sq,Yl=250,I=sq?30**4/12:v.ax==1?40*20**3/12:20*40**3/12,A=sq?900:800,k=KE[v.e],Le=k*v.L*1000,P=Math.PI**2*E0*I/(Le*Le),rg=Math.sqrt(I/A);
 const H=3.4*(.2+.8*v.L/3),hx=sq?.38:v.ax==1?.25:.5,hz=sq?.38:v.ax==1?.5:.25,amp=.55,f=SHP[v.e];
 let fm=0;for(let i=0;i<=40;i++)fm=Math.max(fm,Math.abs(f(i/40)));
 const xc=u=>amp*f(u)/fm,m={c:"steel",dp:"col"};
 const S=K3.scene({W:300,H:200,s:32,at:[0,0,0],yaw:-28,pitch:12,d:0,cx:78,cy:152,line:true,nt:true});
 const hzc=hz-.03,pt=(u,sx,sz)=>[xc(u)+sx*hx,u*H,sz*hzc],NU=24;
 const e=v.e,botFix=e!=1,topFix=e==2,topPin=e==1||e==3;
 /* bottom end */
 if(botFix){S.box([0,-.225,0],[2*hx,.45,2*hz],{c:"steel",dp:"col",zb:-200});S.wall([0,-.45,0],[2.2,.9,2*hz+.9],"col",{face:"+y",zb:-100})}
 else{pinZ(S,[xc(0),.22,0],hz,-1,"col",hx)}
 /* column, bent */
 [1,-1].forEach(z=>S.surf((a,w)=>pt(a,2*w-1,z),NU,1,m));
 [1,-1].forEach(x=>S.surf((a,w)=>pt(a,x,2*w-1),NU,1,m));
 S.surf((a,w)=>pt(0,2*a-1,2*w-1),1,1,m);S.surf((a,w)=>pt(1,2*a-1,2*w-1),1,1,m);
 /* top end */
 const tx=xc(1);let tipY=H;
 if(topFix){S.box([tx,H+.225,0],[2*hx,.45,2*hz],{c:"steel",dp:"col",zb:-200});S.wall([tx,H+.45,0],[2.2,.9,2*hz+.9],"col",{face:"+y",zb:100});tipY=H+.95}
 else if(topPin){pinZ(S,[tx,H-.22,0],hz,1,"col",hx);tipY=H+.5}
 S.line([0,0,0],[0,H,0],"mu",1.2,"4 3",{top:true});
 S.arrow([tx,tipY+1.0,0],[tx,tipY+.04,0],"orange",{w:3.4});
 S.label([tx,tipY+1.0,0],"P",{dx:14,dy:4,c:"orange",w:700,fs:12});
 const lab=labAt(S);
 lab(160,64,"L = "+fx(v.L,2)+" m",{c:"mu",mono:1,a:"start",fs:11});
 lab(160,84,"K = "+k+"  ("+ENDS[e]+")",{c:"mu",mono:1,a:"start",fs:10.5});
 const yl=P>Yl*A;
 if(!v.q){lab(160,112,sb("P","cr",13," = "+fx(P/1000,1)+" kN"),{c:yl?"mu":"blue",mono:1,a:"start",fs:13});
  lab(160,132,yl?"yields first: no Euler":sq?"":(v.ax==1?"weak axis: goes first":"only if braced"),{c:"mu",a:"start",fs:10.5})}
 lab(160,160,sq?"steel 30 × 30 mm":"steel 20 × 40 mm",{c:"mu",a:"start",fs:10.5});
 return S.svg(noteT("buckled shape exaggerated · dashed = straight",296,198,"end"))});
J("mo-buckle","");try{delete K3.NEW["mo-buckle"].joints}catch(e){}
/* ---------- mo-vessel: closed cylinder or sphere; a wall patch with hoop and axial stress ---------- */
K3.pic("mo-vessel",(v,r)=>{
 const sph=v.sh==2,h=sph?v.p*v.r/(2*v.t):v.p*v.r/v.t,a=v.p*v.r/(2*v.t),rt=v.r/v.t;
 const R=.5+v.r/600*.5,Lc=3.5,thk=.05+v.t*.012,sa=.28,sh=.28,A0=78.75;
 const pl=.4+.1*v.p*(sph?1:1.2);   /* pressure arrows: longer for a higher p */
 const {S,s}=fit({at:[0,0,0],yaw:-24,pitch:14,d:0,line:true,nt:true},sph?[[-2.1,-2.1,-1.2],[2.1,1.8,1.2]]:[[-.9,-1.6,-1],[Lc+.9,1.6,1]],256,106,150,84,56);   /* fixed frame (r = 600): the radius slider changes the drawing, not the scale */
 const mt={c:"steel",dp:"vessel"};let o,tp;
 if(sph){const Rs=R*1.2;S.sphere([0,0,0],Rs,mt,16);o=[0,Rs*.97*Math.cos(A0*Math.PI/180)+0,0];
  const ca=Math.cos(A0*Math.PI/180),sa2=Math.sin(A0*Math.PI/180),d=Rs*.97+thk/2;o=[0,d*ca,d*sa2];
  for(let i=0;i<6;i++){const th=(i+.5)/6*TAU+.2,ux=Math.cos(th),uy=Math.sin(th);if(uy>.2&&ux>-.2&&ux<.7)continue;
   S.arrow([ux*Rs,uy*Rs,0],[ux*(Rs+pl),uy*(Rs+pl),0],"orange",{w:2.4,head:7})}}
 else{S.cyl([0,0,0],[Lc,0,0],R,mt,{n:30});
  S.path(circPts(Lc+.004,R-(.05+v.t*.012),30),"mu",1.2,null,{top:1});   /* the wall's inner edge on the end face: its width is t (drawn thicker) */
  const d=R*Math.cos(Math.PI/16)+thk/2,ca=Math.cos(A0*Math.PI/180),sa2=Math.sin(A0*Math.PI/180);o=[Lc/2,d*ca,d*sa2];
  [[0,-1],[Lc,1]].forEach(([x,sg])=>{[0,.5,-.5].forEach(y=>S.arrow([x,y*R,0],[x+sg*pl,y*R,0],"orange",{w:2.4,head:7}))})}
 tp=K3.tf(o,A0,0,0);
 S.box([0,0,0],[2*sa,thk,2*sh],{c:"blue",dp:"patch",tf:tp,zb:2,ew:1.2});
 const hl=.2+.6*Math.min(1,h/300),al=(.2+.6*Math.min(1,a/300))*(sph?1:.7),yt=thk/2+.02;   /* stress arrows grow with the stress */
 [-1,1].forEach(g=>{S.arrow(tp([0,yt,g*sh]),tp([0,yt,g*(sh+hl)]),"blue",{w:2.8,head:8});
  S.arrow(tp([g*sa,yt,0]),tp([g*(sa+al),yt,0]),"ok",{w:2.8,head:8})});
 const lab=labAt(S);
 lab(4,176,"p = "+fx(v.p,1)+" MPa",{c:"orange",mono:1,a:"start",fs:11.5});
 lab(4,192,"r = "+v.r+", t = "+v.t+" mm",{c:"mu",mono:1,a:"start",fs:10.5});
 if(!v.q){lab(296,176,(sph?"hoop ":"hoop ")+fx(h)+" MPa",{c:"blue",mono:1,a:"end",fs:11.5});
  lab(296,192,(sph?"also ":"axial ")+fx(a)+" MPa",{c:"ok",mono:1,a:"end",fs:11.5});
  if(rt<10)lab(4,16,"r/t < 10: not thin",{c:"orange",a:"start",fs:10.5})}
 return S.svg(noteT(sph?"sphere, gauge pressure · wall drawn thicker":"closed cylinder, gauge pressure · wall drawn thicker",296,12,"end"))});
J("mo-vessel","none: closed vessel, no supports; the wall patch sits on the shell");
/* ---------- mo-combined: 60 x 60 mm post from a wall, compressive load P at offset e (up) on the free end ---------- */
K3.pic("mo-combined",(v,r)=>{
 const A=3600,I=60**4/12,a=-v.P*1000/A,bm=v.P*1000*v.e*30/I,nn=a-bm,ff=a+bm;   /* nn on the loaded (top) face, ff on the far (bottom) face */
 const b=1.8,Lp=4.2,ye=v.e*.03,al=.4+.8*v.P/100;   /* load arrow: longer for a bigger P */
 const {S,s}=fit({at:[0,0,0],yaw:-24,pitch:12,d:0,line:true,nt:true},[[-.9,-1.7,-1.7],[-.9,1.7,1.7],[Lp+1.3,1.7,1.7],[Lp+1.3,1.7,-1.7]],212,v.q?150:136,v.q?150:112,v.q?96:88,48);
 S.box([-.45,0,0],[.9,b,b],{c:"steel",dp:"post",zb:-200});
 S.wall([-.45,0,0],[.9,3.2,3.2],"post",{face:"+x",zb:-100});
 S.box([Lp/2,0,0],[Lp,b,b],{c:"steel",dp:"post"});
 S.line([Lp+.03,0,0],[Lp+.03,0,0],"mu",1);
 S.line([-.2,0,b/2+.03],[Lp+.03,0,b/2+.03],"mu",1.2,"4 3",{top:true});
 S.arrow([Lp+.04+al,ye,0],[Lp+.04,ye,0],"orange",{w:3.4});
 if(v.e>0){S.line([Lp+.04,0,.02],[Lp+.04,ye,.02],"orange",1.6,null,{top:true});S.dot([Lp+.04,0,.02],2.4,"mu")}
 const lab=labAt(S);
 lab(4,14,"P = "+v.P+" kN",{c:"orange",mono:1,a:"start",fs:11.5});
 lab(4,30,"e = "+v.e+" mm",{c:"orange",mono:1,a:"start",fs:11.5});
 let ex="";
 if(!v.q){
  lab(4,164,"direct −P/A = "+fx(a)+" MPa",{c:"mu",mono:1,a:"start",fs:10.5});
  lab(4,180,"bending ±P·e·c/I = ±"+fx(bm)+" MPa",{c:"mu",mono:1,a:"start",fs:10.5});
  /* kept: stress across the section, loaded face on top (value to the right = tension) */
  const yT=S.P([Lp,b/2,0])[1],yB=S.P([Lp,-b/2,0])[1],xa=266,K=36/Math.max(20,Math.abs(nn),Math.abs(ff)),xT=xa+nn*K,xB=xa+ff*K;
  const fl=(c)=>`fill:color-mix(in srgb,var(--${c}) 21%,var(--s1));stroke:var(--${c});stroke-width:1.8`;
  let g=`<path d="M${xa} ${yT-6}V${yB+6}" style="fill:none;stroke:var(--mu);stroke-width:1.2"/>`;
  if(nn*ff<0){const yz=yT+(yB-yT)*nn/(nn-ff),n0=nn<0;
   g+=`<path d="M${xa} ${yT}L${xT.toFixed(1)} ${yT}L${xa} ${yz.toFixed(1)}Z" style="${fl(n0?"orange":"blue")}"/><path d="M${xa} ${yz.toFixed(1)}L${xB.toFixed(1)} ${yB}L${xa} ${yB}Z" style="${fl(n0?"blue":"orange")}"/>`}
  else g+=`<path d="M${xa} ${yT}L${xT.toFixed(1)} ${yT}L${xB.toFixed(1)} ${yB}L${xa} ${yB}Z" style="${fl(nn<0?"orange":"blue")}"/>`;
  const tx=(x,y,t,c,an)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}" style="fill:var(--${c});font-size:11px;font-weight:700;font-family:'JetBrains Mono',monospace">${t}</text>`;
  g+=tx(xa,yT-10,fx(nn),nn<0?"orange":"blue","middle")+tx(xa,yB+17,fx(ff),ff<0?"orange":"blue","middle");
  ex=`<g data-line="skip">${g}</g>`}
 return S.svg(ex+noteT(v.q?"post pushed off centre":"right of line = tension · left = compression (MPa)",296,198,"end"))});
J("mo-combined","");try{delete K3.NEW["mo-combined"].joints}catch(e){}
/* ---------- mo-kt: plate 100 wide, 10 thick, central hole d, tension P ---------- */
K3.pic("mo-kt",(v,r)=>{
 const sn=v.P*1000/((100-v.d)*10),Kt=2+(1-v.d/100)**3,sm=Kt*sn,ku=.02,tk=.6,W=2.2,rm=Math.max(2,v.d/2),Rh=rm*ku;
 const {S,s}=fit({at:[0,0,0],yaw:-36,pitch:22,d:0,line:true,nt:true},[[-W-1.2,-1.1,-.2],[-W-1.2,1.1,.2],[W+1.2,1.1,.2],[W+1.2,-1.1,-.2]],262,v.q?120:104,150,v.q?92:80,52);
 const zf=tk/2;
 S.box([0,0,0],[2*W,2.0,tk],{c:"steel",dp:"plate"});
 /* the hole: background-coloured disc on the face, and the visible part of its wall */
 const NH=28,rim=z=>[...Array(NH+1)].map((_,i)=>[Rh*Math.cos(i/NH*TAU),Rh*Math.sin(i/NH*TAU),z]);
 S.poly(rim(zf+.004).slice(0,NH),{c:"s1",role:0,dp:"plate",zb:3});
 /* the back rim seen through the hole shows the plate's thickness */
 const O=S.P([0,0,0]),dv=[S.P([1,0,0])[2]-O[2],S.P([0,1,0])[2]-O[2]],arc=[];
 for(let j=0;j<=NH;j++){const t=j/NH*TAU;if(-(Math.cos(t)*dv[0]+Math.sin(t)*dv[1])>0)arc.push([Rh*Math.cos(t),Rh*Math.sin(t),-zf])}
 if(arc.length>1)S.path(arc,"mu",1,null,{top:true});
 /* load paths: lines bend round the hole and crowd at its edge */
 for(let i=-4;i<=4;i++){if(!i)continue;const y0=i*10,sg=Math.sign(i),yb=Math.abs(y0)<rm+4+Math.abs(i)*2?sg*(rm+3+Math.abs(i)*2.2):y0,Wk=rm+34;
  const pts=[];for(let k=0;k<=28;k++){const x=-105+210*k/28,w=Math.abs(x)<Wk?(1+Math.cos(Math.PI*x/Wk))/2:0;pts.push([x*ku,(y0+(yb-y0)*w)*ku,zf+.02])}
  S.path(pts,"blue",1.3,null,{top:true})}
 S.path(rim(zf+.025),"orange",1.8,null,{top:true});
 const al=.6+.6*v.P/80;   /* pull arrows: longer for a bigger P */
 S.arrow([-W,0,0],[-W-al,0,0],"orange",{v,val:q=>+q.P,max:62,fix:"tail"});S.arrow([W,0,0],[W+al,0,0],"orange",{v,val:q=>+q.P,max:62,fix:"tail"});
 S.label([W+al,0,0],v.P+" kN",{dx:4,dy:34,c:"orange",w:700,mono:1,a:"middle",fs:11});
 const lab=labAt(S);
 lab(4,176,"d = "+v.d+" mm",{c:"mu",mono:1,a:"start",fs:11});
 if(!v.q){lab(4,192,"net σ = "+fx(sn)+" MPa",{c:"mu",mono:1,a:"start",fs:11});
  lab(296,176,sb("K","t",11.5," = "+fx(Kt,2)),{c:"blue",mono:1,a:"end",fs:11.5});
  S.label([0,Rh,zf],"peak ≈ "+fx(sm,0)+" MPa",{dx:-30,dy:-58,c:"orange",w:700,mono:1,lead:true,fs:11.5,a:"end"})}
 return S.svg(noteT("plate 100 × 10 mm · blue lines = load paths",296,198,"end"))});
J("mo-kt","none: plate pulled at both ends, no supports in the model");
})();
