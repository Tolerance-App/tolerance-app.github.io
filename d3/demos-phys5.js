/* d3/demos-phys5.js: line-style pictures, wave 6, Physics (algebra) (2026-12-13). See docs/LINE_STYLE.md and docs/LINE_WAVE6.md
   ph-conduct, ph-calor, ph-engine, ph-gas, ph-resonance, ph-standing, ph-doppler, ph-gravity, ph-orbit (one K3.pic each). */
(function(){
"use strict";
if(typeof K3!="object")return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const HS=s=>(String(s).match(/<style[\s\S]*?<\/style>/)||[""])[0];/* keeps the 'hide this slider' style the 2D demo puts in its picture */
const fx=(x,d)=>{d=d==null?1:d;return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace("-","−")};
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sym() in d3/demos-statics.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
function fit(opt,pts,mw,mh,tx,ty,smax){
 const S0=K3.scene(Object.assign({W:300,H:200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:300,H:200},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}}
const box8=(x0,x1,y0,y1,z0,z1)=>[x0,x1].flatMap(x=>[y0,y1].flatMap(y=>[z0,z1].map(z=>[x,y,z])));
const labAt=S=>(x3,y,t,o)=>S.label(x3,t,Object.assign({dy:y-S.P(x3)[1],w:700,fs:10.5},o));

/* open vessel cut in half at z=0 (copied from demos-phys4.js): back slab + U-shaped wall, flat tinted liquid cut face and surface.
   y=0 is the liquid surface. o:{tl,tr,bl,br (inner x at the surface and at the floor), bot (floor y, <0), D (depth), liq, wc, over} */
function vessel(S,o){
 const D=o.D||70,t=4,wt=o.wt||5,over=o.over==null?12:o.over,bot=o.bot,tl=o.tl,tr=o.tr,bl=o.bl,br=o.br;
 const xl=y=>tl+(bl-tl)*(-y)/(-bot),xr=y=>tr+(br-tr)*(-y)/(-bot),wc=o.wc||"alu";
 const sil=[[xl(over)-wt,over],[xr(over)+wt,over],[br+wt,bot-wt],[bl-wt,bot-wt]];
 S.extrude(sil,t,{c:wc,tf:K3.tf([0,0,-D+t/2]),ew:.9,zb:-3});
 const U=[[xl(over)-wt,over],[xl(over),over],[bl,bot],[br,bot],[xr(over),over],[xr(over)+wt,over],[br+wt,bot-wt],[bl-wt,bot-wt]];
 S.extrude(U,D-t,{c:wc,tf:K3.tf([0,0,(-D+t)/2]),ew:.9});
 if(S.ex)S.poly(U.map(p=>[p[0],p[1],0]),{c:wc,ew:.9,cut:1});   /* new drawing: section lining on the wall's cut face (the U's front face, drawn again over it) */
 const lc=o.liq||"blue";
 const lv=o.lv==null?0:o.lv;/* liquid level (default: at the rim line y = 0) */
 S.poly([[tl,lv],[tr,lv],[br,bot],[bl,bot]].map(p=>[p[0],p[1],0]),{c:lc,role:21,ew:.9});
 S.poly([[tl,-D+t],[tr,-D+t],[tr,lv],[tl,lv]].map(p=>[p[0],lv,p[1]]),{c:lc,role:30,zb:-8});
 return S}
const mono=(x,y,s,c,a,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c};font-size:${fs||10}px;font-weight:700;font-family:'JetBrains Mono',monospace;stroke:none">${s}</text>`;

/* ===== ph-conduct: heat through a wall =====
   Slab thickness follows d (as the 2D wall). Material pill picks the slab's colour. Orange arrows cross the front face
   (width grows with log of the power P = kAdT/d, as the 2D arrows). Inside and outside temperatures sit beside the faces. */
const WMAT=["copper","steel","brass","alu"],WK=[.6,.8,.12,.04];
K3.pic("ph-conduct",(v,r)=>{try{
 const mt=+v.mt||0,k=WK[mt],dT=20-v.To,P=k*10*dT/(v.d/100),aw=cl(1.2+(Math.log10(1+P)-.9)*1.35,1.2,6);
 const t=18+v.d*1.3,Hh=84,Dz=70,H=170,tM=18+30*1.3;
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-34,pitch:18,d:0,line:true,nt:true},box8(-tM/2-20,tM/2+20,-Hh/2,Hh/2,-Dz/2,Dz/2),268,118,150,84,8);/* fixed extents: a thicker wall is drawn thicker, not re-fitted */
 S.box([0,0,0],[t,Hh,Dz],{c:WMAT[mt],dp:"wall",zb:0});
 const zf=Dz/2+.8;
 if(dT)[-Hh*.22,Hh*.22].forEach(y=>S.arrow([-t/2-18,y,zf],[t/2+18,y,zf],"orange",{flow:aw,head:7+aw*.7}));
 const xs=box8(-t/2,t/2,0,0,-Dz/2,Dz/2).map(q=>S.P(q)[0]),mnx=Math.min(...xs),mxx=Math.max(...xs);
 const lab=(x,y,s,c)=>TXT(x,y,s,"middle",c,700,10.5);
 const ax0=S.P([-t/2-18,0,zf])[0],ax1=S.P([t/2+18,0,zf])[0],lx=Math.max(30,Math.min(mnx,ax0)-28),rx=Math.min(270,Math.max(mxx,ax1)+34);
 return S.svg(lab(lx,66,"inside","var(--orange)")+`<text x="${lx.toFixed(1)}" y="80" text-anchor="middle" style="fill:var(--orange);font-size:11px;font-weight:700;font-family:'JetBrains Mono',monospace;stroke:none">20 °C</text>`
  +lab(rx,66,"outside","var(--blue)")+`<text x="${rx.toFixed(1)}" y="80" text-anchor="middle" style="fill:var(--blue);font-size:11px;font-weight:700;font-family:'JetBrains Mono',monospace;stroke:none">${fx(v.To,0)} °C</text>`
  +TXT(150,H-8,"10 m² wall · d = "+v.d+" cm · arrow width grows with the heat flow","middle","var(--mu)",500,9))}catch(e){return ""}});
J("ph-conduct","none: steady conduction through a slab; no supports or loads in the model");

/* ===== ph-calor: hot block in water, insulated cup =====
   Cup cut in half, water depth follows its mass, the block (material pill) sits on the floor, its edge follows its mass. Orange
   arrows leave the block; their width follows the temperature gap. Under it the old temperature graph, redrawn and kept. */
const CMET=[["alu",900],["iron",450],["copper",385]];
K3.pic("ph-calor",(v,r)=>{try{
 const TW=20,CW=4186,tau=10,TT=60,mt=+v.mt||0,c=CMET[mt][1],C1=v.m*c,C2=v.mw*CW,Tf=(C1*v.Th+C2*TW)/(C1+C2),e=Math.exp(-v.t/tau),Tb=Tf+(v.Th-Tf)*e,Tw=Tf+(TW-Tf)*e;
 const dep=46+44*v.mw,eb=13+15*Math.cbrt(v.m),H=300,W2=44,D=50;
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-24,pitch:20,d:0,line:true,nt:true},box8(-W2-6,W2+6,-90-6,14,-D,28+2),262,122,150,90,8);/* extents fixed at the largest water and block, so the cup does not re-fit when the water mass changes */
 vessel(S,{tl:-W2,tr:W2,bl:-W2,br:W2,bot:-90,lv:dep-90,D,liq:"blue",wc:"alu"});/* one fixed cup; the water level rises with the water mass */
 const by=-90+eb/2,gap=Math.max(0,Tb-Tw),aw=cl(1.4+gap/45,1.4,4.6);
 S.box([0,by,eb/2+.5],[eb,eb,eb],{c:CMET[mt][0],dp:"block",zb:20});
 if(gap>1){[[-1,0],[1,0],[0,1]].forEach(d=>{const o=eb/2+4,L=10+gap/12;S.arrow([d[0]*o,by+d[1]*o,eb+1],[d[0]*(o+L),by+d[1]*(o+L),eb+1],"orange",{flow:aw,head:6+aw*.6})})}
 const picT="";
 /* graph */
 const gx0=40,gx1=284,gy0=282,gy1=178,X=t=>gx0+(gx1-gx0)*t/TT,Y=T=>gy0-(gy0-gy1)*T/200;
 let a="",b="";for(let i=0;i<=120;i++){const t=TT*i/120;if(t>v.t)break;const ee=Math.exp(-t/tau);a+=(a?"L":"M")+X(t).toFixed(1)+" "+Y(Tf+(v.Th-Tf)*ee).toFixed(1);b+=(b?"L":"M")+X(t).toFixed(1)+" "+Y(Tf+(TW-Tf)*ee).toFixed(1)}
 a+="L"+X(v.t).toFixed(1)+" "+Y(Tb).toFixed(1);b+="L"+X(v.t).toFixed(1)+" "+Y(Tw).toFixed(1);
 let g=`<path d="M${gx0} ${gy1}V${gy0}H${gx1}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`;
 [0,100,200].forEach(q=>{g+=`<path d="M${gx0-3} ${Y(q).toFixed(1)}H${gx1}" style="fill:none;stroke:var(--line);stroke-width:.6"/>`+TXT(gx0-6,Y(q)+3,q,"end","var(--mu)",600,9)});
 [0,20,40,60].forEach(q=>g+=TXT(X(q),gy0+12,q,"middle","var(--mu)",600,9));
 g+=`<path d="M${gx0} ${Y(Tf).toFixed(1)}H${gx1}" style="fill:none;stroke:var(--mu);stroke-width:1;stroke-dasharray:4 3"/>`;
 g+=`<path d="${a}" style="fill:none;stroke:var(--orange);stroke-width:2.2"/><path d="${b}" style="fill:none;stroke:var(--blue);stroke-width:2.2"/>`;
 g+=`<circle cx="${X(v.t).toFixed(1)}" cy="${Y(Tb).toFixed(1)}" r="3.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/><circle cx="${X(v.t).toFixed(1)}" cy="${Y(Tw).toFixed(1)}" r="3.5" style="fill:var(--blue);stroke:var(--s1);stroke-width:1.5"/>`;
 g+=TXT(gx0,gy1-8,"T (°C)","start","var(--mu)",600,9)+TXT(gx1,gy0+24,"t (s)","end","var(--mu)",600,9);
 g+=TXT(124,168,"block","end","var(--orange)",700,10)+TXT(166,168,"water","start","var(--blue)",700,10)+TXT(gx1,168,"final "+fx(Tf,1)+" °C","end","var(--mu)",700,9.5);
 return S.svg(picT+mono(150-8,16,"block "+fx(Tb,1)+" °C","var(--orange)","end",10.5)+mono(150+8,16,"water "+fx(Tw,1)+" °C","var(--blue)","start",10.5)+`<g data-line="skip">${g}</g>`)}catch(e){return ""}});
J("ph-calor","none: an insulated cup of water with a metal block in it, cut in half to show them; the model is heat balance, no supports or loads");

/* ===== ph-engine: heat engine or fridge between two reservoirs =====
   Hot reservoir (orange) over a steel machine over the cold reservoir (blue); arrows carry Q_h, Q_c and W (width grows with the
   energy, as the 2D arrows). Fridge: the arrows turn round. */
K3.pic("ph-engine",(v,r)=>{try{
 const fr=+v.md,ok=v.Tc<v.Th,H=250;let Qh,Qc,W;
 if(ok){if(fr){const cop=v.Tc/(v.Th-v.Tc);Qc=1000;W=Qc/(cop*v.g/100);Qh=Qc+W}else{const e=1-v.Tc/v.Th;Qh=1000;W=Qh*e*v.g/100;Qc=Qh-W}}
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-24,pitch:14,d:0,line:true,nt:true},box8(-66,66+58,-70,70,-23,23),236,150,176,122,5);
 S.box([0,62,0],[132,16,46],{c:"orange",dp:"hot",zb:10});
 S.box([0,-62,0],[132,16,46],{c:"blue",dp:"cold",zb:-10});
 S.box([0,0,0],[64,34,40],{c:"steel",dp:"machine",zb:0});
 S.cyl([32,0,0],[46,0,0],13,{c:"iron",dp:"machine"},{n:20});
 [[17,54,5],[-54,-17,-5]].forEach(y=>S.cyl([10,y[0],-10],[10,y[1],-10],4.5,{c:"copper",ds:"contact:machine",zb:y[2]},{n:10}));
 if(ok){const wd=q=>cl(.6+q/1000*5,1.6,5.6),z=23.6,hd=a=>5+a*.8;
  const A=(a,b,c,q)=>S.arrow(a,b,c,{flow:wd(q),head:hd(wd(q))});
  if(!fr){A([-18,53,z],[-18,19,z],"orange",Qh);A([-18,-19,z],[-18,-53,z],"blue",Qc);A([52,0,z],[104,0,z],"ok",W)}
  else{A([-18,19,z],[-18,53,z],"orange",Qh);A([-18,-53,z],[-18,-19,z],"blue",Qc);A([104,0,z],[52,0,z],"ok",W)}}
 const q=(x,y,z)=>S.P([x,y,z]);
 const ys=box8(-66,66,-70,70,-23,23).map(p=>q(...p)[1]),xs=box8(-66,66,-70,70,-23,23).map(p=>q(...p)[0]),yt=Math.min(...ys),yb=Math.max(...ys),xl=Math.min(...xs)-6;
 let ex=TXT(8,12,fr?"fridge: moves 1000 J out of the cold side each cycle":"engine: takes 1000 J from the hot side each cycle","start","var(--mu)",700,10);
 ex+=mono(q(0,0,0)[0],yt-9,"hot "+sb("T","h",11," = "+v.Th+" K"),"var(--orange)","middle",11)+mono(q(0,0,0)[0],yb+16,"cold "+sb("T","c",11," = "+v.Tc+" K"),"var(--blue)","middle",11);
 if(!ok)ex+=TXT(150,H-12,"needs "+sb("T","h",11," above ")+sb("T","c",11),"middle","var(--bad)",700,11);
 else{
  ex+=mono(xl,q(-18,36,23)[1]+4,sb("Q","h",10," "+fx(Qh,0)+" J"),"var(--orange)","end",10)+mono(xl,q(-18,-36,23)[1]+4,sb("Q","c",10," "+fx(Qc,0)+" J"),"var(--blue)","end",10)
   +mono(q(78,0,23)[0],q(78,-24,23)[1]+4,"W "+fx(W,0)+" J","var(--ok)","middle",10)+TXT(150,H-8,sb("Q","h",10," = W + ")+sb("Q","c",10),"middle","var(--mu)",600,10)}
 return S.svg(ex)}catch(e){return ""}});
J("ph-engine","none: a machine between two heat reservoirs; the model is energy bookkeeping, no supports or loads");

/* ===== ph-gas: gas particles in a box with a movable wall =====
   Open-front container (back wall, floor, ceiling, left wall in steel) and an orange piston wall at x = V*46. The 30 dots
   move as in the 2D demo (same seeds, same time slider); the third coordinate is new. The pressure bar is kept. */
const GR=8.314,GNDOT=30,GSEED=Array.from({length:GNDOT},(_,i)=>{const r=k=>{const x=Math.sin((i+1)*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)};const a=r(3)*2*Math.PI;return [r(1),r(2),Math.cos(a),Math.sin(a),.6+.8*r(4),r(5),r(6)]});
const tri=x=>{const m=((x%2)+2)%2;return m<1?m:2-m};
K3.pic("ph-gas",(v,r)=>{try{
 const p=.1*GR*v.T/(v.V/1000)/1000,W=v.V*46,Hh=110,D=56,sp=.06*Math.sqrt(v.T/300),H=190,wt=5;
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-24,pitch:16,d:0,line:true,nt:true},box8(-wt,W+8+26,-Hh/2-wt,Hh/2+wt,-D/2-wt,D/2),236,134,138,84,6);
 const X=x=>x-0;
 S.box([(W+8-wt)/2,0,-D/2-wt/2],[W+8+wt,Hh+wt*2,wt],{c:"steel",ew:.9,zb:-30});
 S.box([(W+8)/2,-Hh/2-wt/2,0],[W+8,wt,D],{c:"steel",ew:.9,zb:-15});
 S.box([-wt/2,0,0],[wt,Hh+wt*2,D],{c:"steel",ew:.9,zb:-25});
 S.box([(W+8)/2,Hh/2+wt/2,0],[W+8,wt,D],{c:"steel",ew:.9,zb:-15});
 S.box([W+4,0,0],[8,Hh,D],{c:"orange",dp:"piston",zb:-25});
 S.arrow([W+10,0,0],[W+10+26,0,0],"orange",{w:3,head:9});
 GSEED.forEach(q=>{const x=5+tri(q[0]+q[2]*q[4]*sp*v.t*300/W)*(W-10),y=-Hh/2+5+tri(q[1]+q[3]*q[4]*sp*v.t*300/Hh)*(Hh-10),z=-D/2+5+tri(q[5]+q[6]*q[4]*sp*v.t*1.3)*(D-10);S.dot([x,y,z],3.2,"blue")});
 const gx=266,gb=166,gh=Math.min(1,p/520)*110;
 const g=`<g data-line="skip"><rect x="${gx}" y="${(gb-gh).toFixed(1)}" width="14" height="${gh.toFixed(1)}" rx="2" style="fill:var(--blue);stroke:none"/><path d="M${gx-3} ${gb}H${gx+17}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`+TXT(gx+7,gb+12,"p","middle","var(--mu)",700,10)+`</g>`;
 return S.svg(TXT(8,14,"0.10 mol of gas · box 1 m deep into the screen, not to scale","start","var(--mu)",700,10)+g)}catch(e){return ""}});
J("ph-gas","none: gas in an open-front box with a movable wall, cut away to show the molecules; the model is pV = nRT, no supports or loads");

/* ===== ph-resonance: driven mass on a spring =====
   Wall, steel coil spring, blue block on an iron rail (as ph-spring). Free: the block follows the dying swing, x(t). Driven: the block
   swings at the driving frequency with the amplitude from the response curve, and an orange arrow shows the push. The old graphs
   (ring-down with envelope; response curves for three dampings) are redrawn under the picture and kept. */
const RDMP=[.05,.15,.4];
K3.pic("ph-resonance",(v,r)=>{try{
 const w0=2*Math.PI,TT=12,z=RDMP[+v.dm||0],gm=z*w0,t=v.t,drv=!!+v.md,H=318;
 let xb,Ad=0,wd=2*Math.PI*v.fd;
 const Am=(w,zz)=>1/Math.sqrt(Math.pow(w0*w0-w*w,2)+Math.pow(2*zz*w0*w,2))*w0*w0;
 if(!drv){const wdd=w0*Math.sqrt(1-z*z);xb=40*Math.exp(-gm*t)*Math.cos(wdd*t)}
 else{Ad=Am(wd,z);xb=Math.min(1,Ad/10.5)*40*Math.cos(wd*t)}
 const S=K3.scene({W:300,H,s:1.4,at:[0,0,0],yaw:-22,pitch:20,d:0,cx:150,cy:86,line:true,nt:true});
 const xw=-86,bw=26,xl=xb-bw/2;
 S.box([7,-4,0],[196,8,30],{c:"iron",dp:"rail",ds:"contact:block",ew:.9,zb:-200,world:"ground",mf:"+y",nw:1});   /* new drawing: the base is fixed (review 5); the wall's word says it */
 S.wall([xw-5,22,0],[10,44,30],"rail",{face:"+x"});
 const N=96,turns=8,x0=xw+5.2,Lc=xl-.2-x0;
 const pt=i=>{const u=i/N,rr=8.5*Math.min(1,u/.05,(1-u)/.05),ph=2*Math.PI*turns*u;return [x0+u*Lc,13+rr*Math.cos(ph),rr*Math.sin(ph)]};
 for(let k=0;k<4;k++){const pp=[];for(let i=k*N/4;i<=(k+1)*N/4;i++)pp.push(pt(i));S.tube(pp,1.5,{c:"steel",dp:"spring",ds:"contact:block"},4)}
 S.box([xb,12,0],[bw,24,22],{c:"blue",dp:"block",ds:"contact:spring"});
 if(drv){const f=Math.cos(wd*t)*26;if(Math.abs(f)>2)S.arrow([xb+(f>0?bw/2+2:-bw/2-2)-0,31,0],[xb+(f>0?bw/2+2:-bw/2-2)+f,31,0],"orange",{w:2.6,head:8})}
 const Fm=(o)=>{const L=36,R=290,Tp=o.Tp,h=o.h,X=q=>L+(R-L)*(q-o.xr[0])/(o.xr[1]-o.xr[0]),Y=q=>Tp+h-h*(q-o.yr[0])/(o.yr[1]-o.yr[0]);
  let g=`<path d="M${L} ${Tp}V${Tp+h}H${R}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`;
  for(let q=o.yr[0];q<=o.yr[1]+1e-9;q+=o.ys)g+=`<path d="M${L-3} ${Y(q).toFixed(1)}H${R}" style="fill:none;stroke:var(--line);stroke-width:.6"/>`+TXT(L-6,Y(q)+3,fx(q,o.ys<1?1:0),"end","var(--mu)",600,9);
  for(let q=o.xr[0];q<=o.xr[1]+1e-9;q+=o.xs)g+=TXT(X(q),Tp+h+12,fx(q,o.xs<1?1:0),"middle","var(--mu)",600,9);
  return {g:g+TXT(R,Tp+h+24,o.xl,"end","var(--mu)",600,9)+TXT(L,Tp-6,o.yl,"start","var(--mu)",600,9),X,Y}};
 let gr="";
 if(!drv){const F=Fm({xr:[0,TT],yr:[-1,1],xs:2,ys:.5,h:112,Tp:146,xl:"t (s)",yl:"x"}),wdd=w0*Math.sqrt(1-z*z),X=F.X,Y=F.Y;
  const env=s2=>{let d="";for(let i=0;i<=60;i++){const q=TT*i/60;d+=(i?"L":"M")+X(q).toFixed(1)+" "+Y(s2*Math.exp(-gm*q)).toFixed(1)}return d};
  let a="";for(let i=0;i<=600;i++){const q=TT*i/600;if(q>t)break;a+=(a?"L":"M")+X(q).toFixed(1)+" "+Y(Math.exp(-gm*q)*Math.cos(wdd*q)).toFixed(1)}
  const xn=Math.exp(-gm*t)*Math.cos(wdd*t);a+=(a?"L":"M")+X(t).toFixed(1)+" "+Y(xn).toFixed(1);
  gr=F.g+`<path d="${env(1)}" style="fill:none;stroke:var(--orange);stroke-width:1.2;stroke-dasharray:4 3"/><path d="${env(-1)}" style="fill:none;stroke:var(--orange);stroke-width:1.2;stroke-dasharray:4 3"/>`+`<path d="${a}" style="fill:none;stroke:var(--blue);stroke-width:2"/><circle cx="${X(t).toFixed(1)}" cy="${Y(xn).toFixed(1)}" r="3.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`}
 else{const F=Fm({xr:[0,2],yr:[0,10],xs:.5,ys:2,h:112,Tp:146,xl:"driving frequency (Hz)",yl:"amplitude"}),X=F.X,Y=F.Y;
  RDMP.forEach((zz,i)=>{let d="";for(let j=1;j<=160;j++){const f=2*j/160;d+=(j>1?"L":"M")+X(f).toFixed(1)+" "+Y(Math.min(10.5,Am(2*Math.PI*f,zz))).toFixed(1)}const on=i==(+v.dm||0);gr+=`<path d="${d}" style="fill:none;stroke:${on?"var(--blue)":"var(--mu)"};stroke-width:${on?2.4:1.2};opacity:${on?1:.5}"/>`});
  gr=F.g+gr+`<path d="M${X(1).toFixed(1)} ${Y(0)}V${Y(10)}" style="fill:none;stroke:var(--orange);stroke-width:1;stroke-dasharray:3 3"/>`+TXT(X(1)+4,Y(10)+8,"natural frequency","start","var(--orange)",600,9.5)+`<circle cx="${X(v.fd).toFixed(1)}" cy="${Y(Math.min(10.5,Ad)).toFixed(1)}" r="4.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`}
 return S.svg(HS(r.svg)+TXT(8,128,drv?"pushed back and forth · natural frequency 1.0 Hz":"pulled out and let go · natural frequency 1.0 Hz","start","var(--mu)",700,10)+`<g data-line="skip">${gr}</g>`)}catch(e){return ""}});
J("ph-resonance","none: a mass on a spring and rail, held by the wall (declared); the driver is shown only as a push arrow");

/* ===== ph-standing: string, open pipe, closed pipe =====
   String: a steel string (tube) clamped into two hatched posts, shown with its dashed envelope. Pipes: a half-pipe cutaway (aluminium
   shell, closed end an iron cap) with the displacement curve in the cut plane. N and A mark nodes and antinodes below, as in 2D. */
K3.pic("ph-standing",(v,r)=>{try{
 const sy=+v.sy||0,n=v.n,L=v.L,h=sy==2?2*n-1:n,lam=sy==2?4*L/h:2*L/n,H=150,HM=130,Hw=70+(L-.3)/1.2*60,sh=Hw-HM,Am=22,R=30,c=Math.cos(2*Math.PI*.5*v.t);
 const shape=sy==0?u=>Math.sin(n*Math.PI*u):sy==1?u=>Math.cos(n*Math.PI*u):u=>Math.sin(h*Math.PI*u/2);
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-20,pitch:14,d:0,line:true,nt:true},box8(-HM-14,HM+14,-R-4,R+4,-R,R),262,80,150,62,6);
 const P=sg=>{const a=[];for(let i=0;i<=72;i++){const u=i/72;a.push([-Hw+2*Hw*u+sh,sg*Am*shape(u),0])}return a};
 if(sy==0){
  S.box([-Hw-6+sh,0,0],[12,64,24],{c:"iron",ds:"contact:string",ew:.9});S.box([Hw+6+sh,0,0],[12,64,24],{c:"iron",ds:"contact:string",ew:.9});
  const a=P(c);a[0][0]+=.5;a[72][0]-=.5;S.tube(a,1.5,{c:"steel",dp:"string"},4);
 }else{
  const hp=(xa,xb)=>S.surf((u,t)=>{const a=t*Math.PI;return [xa+(xb-xa)*u,R*Math.cos(a),-R*Math.sin(a)]},4,14,{c:"alu",ew:.9,zb:-30});
  hp(-Hw+sh,Hw+sh);
  if(sy==2)S.cyl([-Hw-7+sh,0,0],[-Hw+sh,0,0],R+2,{c:"iron",zb:-50},{n:20});
  S.path(P(c),"blue",2.4,null,{top:true});
 }
 S.path(P(1),"mu",1,"3 3",{top:true});S.path(P(-1),"mu",1,"3 3",{top:true});
 const nn=[],na=[],mk=(u,l)=>(l=="N"?nn:na).push(u);
 if(sy==0){for(let j=0;j<=n;j++)mk(j/n,"N");for(let j=0;j<n;j++)mk((j+.5)/n,"A")}
 else if(sy==1){for(let j=0;j<=n;j++)mk(j/n,"A");for(let j=0;j<n;j++)mk((j+.5)/n,"N")}
 else{for(let j=0;2*j<=h;j++)mk(2*j/h,"N");for(let j=0;2*j+1<=h;j++)mk((2*j+1)/h,"A")}
 const yl=Math.max(...[-Hw+sh,Hw+sh].map(x=>S.P([x,-R-4,R])[1]))+14;
 let ex=TXT(8,14,sy==0?"wave speed on this string 286 m/s":"speed of sound 343 m/s · curve = air moving","start","var(--mu)",700,10);
 nn.forEach(u=>ex+=TXT(S.P([-Hw+2*Hw*u+sh,0,0])[0],yl,"N","middle","var(--orange)",700,10));na.forEach(u=>ex+=TXT(S.P([-Hw+2*Hw*u+sh,0,0])[0],yl,"A","middle","var(--ok)",700,10));
 ex+=TXT(150,H-8,"L = "+fx(L,2)+" m · N node, A antinode","middle","var(--mu)",600,10);
 return S.svg(ex)}catch(e){return ""}});
J("ph-standing","none: a string held in two posts (declared) or a half-pipe cutaway; the curve is the standing wave, no loads in the model");

/* ===== ph-doppler: moving siren and its wavefronts =====
   Siren (iron body, aluminium horn) moving to the right over a flat plane; blue rings are the wavefronts it sent out every 0.4 s,
   seen at an angle (same radii and centres as the 2D rings: they bunch up ahead, spread out behind). Rings are cut where they leave the frame. */
K3.pic("ph-doppler",(v,r)=>{try{
 const TT=4,C=343,cd=40,beta=v.vs/C,t=v.t,dt=.4,H=176,xs=q=>90+cd*beta*q-150,k=1.2,y0=22*k;/* b352: bigger siren standing on the plane (so no wavefront runs over it) */
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-8,pitch:40,d:0,line:true,nt:true},box8(-150,150,0,0,-95,95),300,120,150,92,1);
 const sx=xs(t);
 S.cyl([sx-22*k,y0,0],[sx+6*k,y0,0],11*k,{c:"iron",dp:"siren",zb:10},{n:16});
 S.cyl([sx+6*k,y0,0],[sx+30*k,y0,0],22*k,{c:"alu",dp:"siren",zb:10},{n:18,r2:10*k});
 /* rings sent before the clock started are drawn too, so there are wavefronts at t = 0 */
 for(let te=-3.6;te<=t+1e-9;te+=dt){const rr=cd*(t-te);if(rr<=1)continue;const cx=xs(te);let run=[];
  const flush=()=>{if(run.length>1)S.path(run,"blue",1.2);run=[]};
  for(let i=0;i<=72;i++){const a=i/72*2*Math.PI,p=[cx+rr*Math.cos(a),0,rr*Math.sin(a)],q=S.P(p);if(q[0]>=4&&q[0]<=296&&q[1]>=26&&q[1]<=158)run.push(p);else flush()}flush()}
 if(v.vs)S.arrow([sx+30*k+4,y0,0],[sx+30*k+4+Math.max(12,beta*30),y0,0],"orange",{w:2.6,head:8});
 return S.svg(TXT(8,14,"440 Hz siren · sound 343 m/s","start","var(--mu)",700,10)+TXT(8,H-8,"← behind: lower","start","var(--mu)",700,10)+TXT(292,H-8,"ahead: higher →","end","var(--mu)",700,10))}catch(e){return ""}});
J("ph-doppler","none: a siren moving through still air; the rings are wavefronts, no supports or loads");

/* satellite or capsule (kit candidate): iron body, two aluminium solar panels, centred on c; k = size in scene units */
function sat(S,c,k,dp){
 S.box(c,[k,k*.8,k*.8],{c:"iron",dp,zb:10});
 [-1,1].forEach(q=>S.box([c[0],c[1],c[2]+q*(k*.4+k*.55)],[k*.7,k*.1,k*1.1],{c:"alu",dp,zb:10}));
 return S}
const RE5=6371;
/* b352: Earth as one clean round ball: one flat tint (role 21) with one soft crescent of the darker tint (a cap of the surface round
   the direction away from the light). The two are complementary patches of one sphere, so nothing overlaps and no facets show. */
function earth5(S,R){
 const d=[.78,-.42,.46],l=Math.hypot(...d),dn=d.map(x=>x/l),e1=(()=>{const a=[0,1,0],c=[a[1]*dn[2]-a[2]*dn[1],a[2]*dn[0]-a[0]*dn[2],a[0]*dn[1]-a[1]*dn[0]],m=Math.hypot(...c);return c.map(x=>x/m)})(),
  e2=[dn[1]*e1[2]-dn[2]*e1[1],dn[2]*e1[0]-dn[0]*e1[2],dn[0]*e1[1]-dn[1]*e1[0]],A=62*Math.PI/180;
 const patch=(a0,a1,role,nv)=>S.surf((u,w)=>{const b=u*2*Math.PI,a=a0+(a1-a0)*w,ca=Math.cos(a),sa=Math.sin(a);return [0,1,2].map(i=>R*(ca*dn[i]+sa*(Math.cos(b)*e1[i]+Math.sin(b)*e2[i])))},20,nv,{c:"blue",dp:"earth",role});
 patch(0,A,10,6);return patch(A,Math.PI,21,12)}

/* ===== ph-gravity: Earth and a capsule rising along a line =====
   Earth sphere at the left (as the 2D circle: one Earth radius = one unit of the graph's x axis), a small capsule on a dashed
   line at the distance d from Earth's centre. The g-against-distance graph is redrawn under the picture and kept. */
K3.pic("ph-gravity",(v,r)=>{try{
 const d=RE5+v.h,x=d/RE5,gg=9.8/(x*x),L=42,Rr=292,X=q=>L+(Rr-L)*q/7,ER=X(1)-X(0),H=316;
 const S=K3.scene({W:300,H,s:1,at:[0,0,0],yaw:0,pitch:20,d:0,cx:X(0),cy:72,line:true,nt:true});
 earth5(S,ER);
 const cx=X(x)-X(0)+11*Math.max(0,1-(x-1)/5.65);/* clear of Earth at the ground, tapering to 0 so the capsule and its label stay inside the frame at 36,000 km */
 S.cyl([ER-1,0,0],[cx,0,0],.7,{c:"steel",dp:"rod",zb:-5},{n:6});
 S.path([[cx+12,0,0],[X(7)-X(0),0,0]],"mu",1,"2 4");
 const kk=8+12*((+v.m||70)-40)/80;/* a heavier you is a bigger capsule (m 40-120 kg: 8-20 px) */
 sat(S,[cx,0,0],kk,"capsule");
 const px=S.P([cx,0,0]);
 const Fm=(()=>{const gx0=L,gx1=Rr,gy1=136,gy0=272,Xg=q=>gx0+(gx1-gx0)*q/7,Yg=q=>gy0-(gy0-gy1)*q/10;
  let g=`<path d="M${gx0} ${gy1}V${gy0}H${gx1}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`;
  for(let q=0;q<=10;q+=2)g+=`<path d="M${gx0-3} ${Yg(q)}H${gx1}" style="fill:none;stroke:var(--line);stroke-width:.6"/>`+TXT(gx0-6,Yg(q)+3,q,"end","var(--mu)",600,9);
  for(let q=0;q<=7;q++)g+=TXT(Xg(q),gy0+12,q,"middle","var(--mu)",600,9);
  g+=TXT((gx0+gx1)/2-10,gy0+26,"distance from Earth’s centre (Earth radii)","middle","var(--mu)",600,9)+TXT(gx0,gy1-6,"g (m/s²)","start","var(--mu)",600,9);
  let p="";for(let i=0;i<=60;i++){const xx=1+6*i/60;p+=(i?"L":"M")+Xg(xx).toFixed(1)+" "+Yg(9.8/(xx*xx)).toFixed(1)}
  g+=`<path d="${p}" style="fill:none;stroke:var(--blue);stroke-width:2.2"/>`;
  const mk=(h,l,dy,a)=>{const xx=(RE5+h)/RE5;return `<circle cx="${Xg(xx).toFixed(1)}" cy="${Yg(9.8/(xx*xx)).toFixed(1)}" r="3" style="fill:var(--mu);stroke:var(--s1);stroke-width:1.5"/>`+TXT(Xg(xx)+(a?-2:6),Yg(9.8/(xx*xx))+dy,l,a||"start","var(--mu)",600,9.5)};
  g+=mk(400,"ISS",-6)+mk(35786,"geostationary",-9,"end")+`<circle cx="${Xg(x).toFixed(1)}" cy="${Yg(gg).toFixed(1)}" r="4.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`;
  return g})();
 const you=TXT(Math.min(px[0],276),px[1]-12-kk*.5,"you","middle","var(--orange)",700,10);
 return S.svg(TXT(4,12,"g = 9.8 at the ground, then 1/d²","start","var(--mu)",700,10)+TXT(X(0),Math.max(28,72-ER-6),"Earth","middle","var(--mu)",700,10)+you+`<g data-line="skip">${Fm}</g>`)}catch(e){return ""}});
J("ph-gravity","none: a capsule at a distance from Earth with no supports; the model is g = GM/d², no loads drawn");

/* ===== ph-orbit: satellite circling Earth, to scale =====
   Earth sphere, the satellite's orbit (blue dashed ring), the geostationary ring (grey dashed), the satellite as a small solid with
   its velocity (blue) and gravity (orange) arrows; seen from 40 degrees above the orbit plane. Sizes as the 2D picture. */
K3.pic("ph-orbit",(v,r)=>{try{
 const RE=6371,GM=3.986e14,GEO=42164,rr=(RE+v.h)*1e3,sp=Math.sqrt(GM/rr),P=2*Math.PI*rr/sp,gg=GM/(rr*rr),a=2*Math.PI*v.t*3600/P,H=222;
 const Sc=86/GEO,R=(RE+v.h)*Sc,ER=RE*Sc;   /* b392: 86 (was 98), so the velocity arrow stays in the frame at geostationary height */
 const S=K3.scene({W:300,H,s:1.42,at:[0,0,0],yaw:-12,pitch:36,d:0,cx:150,cy:122,line:true,nt:true});
 const ring=(rad,m)=>{const a=[];for(let i=0;i<=96;i++){const q=i/96*2*Math.PI;a.push([rad*Math.cos(q),0,-rad*Math.sin(q)])}return a};
 S.path(ring(GEO*Sc),"mu",1,"2 4");
 earth5(S,ER);
 S.path(ring(R),"blue",1.4,S.ex?undefined:"4 3");   /* new drawing: the orbit is solid where seen and hidden behind Earth (dashed means hidden in the app; review 2) */
 const k=9,Rs=/* the satellite stays small whatever its mass (mass does not change the orbit) */Math.max(R,ER+k*1.0),sx=Rs*Math.cos(a),sz=-Rs*Math.sin(a),ux=-Math.sin(a),uz=-Math.cos(a),Lv=10+3*sp/1000,La=Math.min(30,8+2.4*gg);
 /* night read: the radius from Earth to the satellite was a solid steel cylinder (read as a rod holding the satellite up);
    it is a thin grey dashed radius guide now, from Earth's surface to the satellite */
 {const o=1-k*.7/Rs,e=ER/Rs;if(o>e+.02)S.line([sx*e,0,sz*e],[sx*o,0,sz*o],"mu",1,"2 3")}
 sat(S,[sx,0,sz],k,"sat");
 S.arrow([sx,0,sz],[sx+Lv*ux*.0+ux*(Lv+k),0,sz+uz*(Lv+k)],"blue",{fix:"tail"});
 if(R>ER+La+6){const o=1-k*.7/Rs;S.arrow([sx*o,0,sz*o],[sx*o-La*sx/R,0,sz*o-La*sz/R],"orange",{fix:"tail"})}   /* b392: starts at the satellite's inner edge, so its whole shaft shows */
 const rp=[...ring(R),...ring(GEO*Sc)].map(q=>S.P(q)),tp=[sx+ux*(Lv+k+4),sz+uz*(Lv+k+4)],e0=S.P([0,0,0]);
 for(let i=0;i<=8;i++){const f=i/8;rp.push(S.P([sx+ux*(Lv+k)*f,0,sz+uz*(Lv+k)*f]));rp.push(S.P([sx-La*sx/R*f,0,sz-La*sz/R*f]));rp.push(S.P([sx*f,0,sz*f]))}
 let pv=null,bd=-1e9;
 for(let m=12;m<=44;m+=4)for(let g=0;g<24;g++){const aa=g/24*2*Math.PI,q=S.P([tp[0]+m*Math.cos(aa),0,tp[1]+m*Math.sin(aa)]);
  const dm=Math.min(...rp.map(z=>Math.hypot(z[0]-q[0],z[1]-q[1])),Math.hypot(e0[0]-q[0],e0[1]-q[1])-ER*1.42-4)-m*.15;
  if(q[0]>10&&q[0]<290&&q[1]>24&&q[1]<H-14&&(dm>=17?1e3-m:dm)>bd){bd=dm>=17?1e3-m:dm;pv=q}}
 const Pt=P<3*3600?fx(P/60,1)+" min":fx(P/3600,2)+" h";
 return S.svg(TXT(4,12,"drawn to scale","start","var(--mu)",700,10)+TXT(296,12,"geostationary orbit","end","var(--mu)",600,9.5)+TXT(pv[0],pv[1]+4,"v","middle","var(--blue)",700,11)+TXT(4,H-6,"mass cancels: same orbit","start","var(--mu)",600,9))}catch(e){return ""}});
J("ph-orbit","none: a satellite in free fall around Earth; no supports, the arrows are velocity and gravity");
})();
