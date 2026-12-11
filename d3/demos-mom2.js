/* d3/demos-mom2.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   mo-stepped   two-diameter bar from a wall, loads at B and C, each part stretches (exaggerated), N diagram kept.
   mo-thermal   bar between two rigid walls with a gap: free growth, contact, then compression.
   mo-power     motor - shaft - load: the shaft diameter follows the allowable stress for T = P/w.
   mo-hollow    tube and solid shaft of the same outer diameter on one wall, same torque.
   mo-shear     beam piece cut open: shear force V on the face and the tau profile across the section.
   mo-composite timber with a steel plate: neutral axis and the stresses at the fibres. */
(function(){
"use strict";
if(typeof K3!="object")return;
const fx=(x,d)=>(Math.round(x*Math.pow(10,d==null?1:d))/Math.pow(10,d==null?1:d)).toFixed(d==null?1:d).replace("-","−");
const TAU=6.2832;
/* helper (kit candidate): dry-run a scene at s=1 to measure where 3D points land, then build it at the scale that fits
   (mw x mh px) and centred on (tx,ty). Returns {S,s}. */
function fit(opt,pts,mw,mh,tx,ty,smax){
 const S0=K3.scene(Object.assign({W:300,H:200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:300,H:200},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}}
/* a label at an absolute screen position */
const labAt=S=>{const O=S.P([0,0,0]);return (x,y,t,o)=>S.label([0,0,0],t,Object.assign({dx:x-O[0],dy:y-O[1],w:700},o))};
const circPts=(x,r,n,za)=>[...Array(n+1)].map((_,i)=>[x,r*Math.cos(i/n*TAU),r*Math.sin(i/n*TAU)]);
const noteT=(t,x,y,a)=>`<g data-line="skip"><text x="${x}" y="${y}" text-anchor="${a||"start"}" style="fill:var(--mu);font-size:9px">${t}</text></g>`;
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
const ydir=S=>{const o=S.P([0,0,0]);return [1,2,3].length&&[S.P([1,0,0])[2]-o[2],S.P([0,1,0])[2]-o[2],S.P([0,0,1])[2]-o[2]]};
function arc(S,x,R,front,txt){const pts=[...Array(21)].map((_,i)=>{const a=front+.6+i/20*4.4;return [x+.2,R*1.45*Math.cos(a),R*1.45*Math.sin(a)]});
 S.path(pts.slice(0,19),"orange",3);S.arrow(pts[18],pts[20],"orange",{w:3,head:10});
 if(txt){let hi=pts[0];pts.forEach(q=>{if(S.P(q)[1]<S.P(hi)[1])hi=q});S.label(hi,txt,{dy:-9,dx:14,c:"orange",w:700,mono:1,a:"middle"})}}
const frontA=(S,x,R)=>{let best=0,bd=-1e9;for(let j=0;j<16;j++){const a=j/16*TAU,d=S.P([x,R*Math.cos(a),R*Math.sin(a)])[2];if(d>bd){bd=d;best=a}}return best};

/* ---------- mo-stepped ---------- */
K3.pic("mo-stepped",(v,r)=>{
 const N2=v.PC,N1=v.PB+v.PC,d1=N1*1000*500/(v.A1*2e5),d2=N2*1000*400/(v.A2*2e5);
 const R1=Math.sqrt(v.A1)*.0265,R2=Math.sqrt(v.A2)*.0265,ex=x=>Math.max(-.45,Math.min(.45,x*6));
 const L1=3,L2=2.4,e1=ex(d1),e2=ex(d2),xB=L1+e1,xC=xB+L2+e2,xo=L1+L2;
 const aC=v.PC?.5+Math.abs(v.PC)/40*.6:0;
 const {S,s}=fit({at:[0,0,0],yaw:-24,pitch:14,d:0,line:true,nt:true},[[-.5,-R1-.6,0],[-.5,R1+.9,0],[xC+aC+.1,R1+.9,0],[xC+aC+.1,-R1-.6,0]],270,66,150,58,52);
 const mat={c:"steel",dp:"bar"};
 S.cyl([-.5,0,0],[0,0,0],R1,{c:"steel",dp:"bar",zb:-200},{n:16});
 S.wall([-.5,0,0],[1,R1*2.6+.8,R1*2.6+.8],"bar",{zb:-100});
 for(let i=0;i<3;i++)S.cyl([xB*i/3,0,0],[xB*(i+1)/3,0,0],R1,mat,{n:16,caps:i==2});
 for(let i=0;i<3;i++)S.cyl([xB+(xC-xB)*i/3,0,0],[xB+(xC-xB)*(i+1)/3,0,0],R2,mat,{n:16,caps:i==2});
 /* loads: B on top of the step, C on the tip */
 if(v.PB){const dir=v.PB>0?1:-1,a=.5+Math.abs(v.PB)/40*.7;
  S.arrow([xB-dir*a/2,R1+.5,0],[xB+dir*a/2,R1+.5,0],"orange",{w:3.2});
  S.line([xB,R1+.1,0],[xB,R1+.5,0],"orange",1.2,"2 2");
  S.label([xB,R1+.5,0],Math.abs(v.PB)+" kN at B",{dy:-9,c:"orange",w:700,mono:1,fs:10.5})}
 if(v.PC){const dir=v.PC>0?1:-1;
  S.arrow(dir>0?[xC,0,0]:[xC+aC,0,0],dir>0?[xC+aC,0,0]:[xC,0,0],"orange",{w:3.2});
  S.label([xC+aC/2,R2*.2,0],Math.abs(v.PC)+" kN at C",{dy:-R2*s-12,dx:0,c:"orange",w:700,mono:1,fs:10.5,a:"middle"})}
 /* where B and C were (dashed) */
 if(Math.abs(e1)>.04||Math.abs(e2)>.04){[xo-L2,xo].forEach(x=>S.line([x,-R1-.42,0],[x,-R1-.12,0],"orange",1.3,"3 2"))}
 const q=S.P([0,0,0]),yb=S.P([0,-R1-.5,0])[1];
 const lab=labAt(S),pB=S.P([xB,0,0])[0],pC=S.P([xC,0,0])[0],p0=S.P([0,0,0])[0];
 lab((p0+pB)/2,yb+21,"500 mm",{c:"mu",fs:10});lab((pB+pC)/2,yb+21,"400 mm",{c:"mu",fs:10});
 let ex2="";
 if(v.q){lab(4,150,"A1 = "+v.A1+" mm²",{c:"mu",mono:1,a:"start"});lab(4,168,"A2 = "+v.A2+" mm²",{c:"mu",mono:1,a:"start"})}
 else{/* kept: internal force diagram N along the bar */
  const y0=148,k=.35,bar=(a,b,N)=>{if(!N)return `<text x="${(a+b)/2}" y="${y0-5}" text-anchor="middle" style="fill:var(--mu);font-size:11px;font-weight:700">0</text>`;
   const hh=Math.abs(N)*k,up=N>0,c=up?"var(--blue)":"var(--orange)";
   return `<rect x="${a}" y="${up?y0-hh:y0}" width="${b-a}" height="${hh}" style="fill:color-mix(in srgb,${c} 21%,var(--s1));stroke:${c};stroke-width:1.5"/><text x="${(a+b)/2}" y="${up?y0-hh-4:y0+hh+11}" text-anchor="middle" style="fill:${c};font-size:11px;font-weight:700;font-family:'JetBrains Mono',monospace">${N>0?"+":"−"}${Math.abs(N)}</text>`};
  ex2=`<g data-line="skip"><text x="4" y="122" style="fill:var(--mu);font-size:10px;font-weight:700">internal force N (kN)</text><path d="M${p0} ${y0}H${pC}" style="fill:none;stroke:var(--mu);stroke-width:1.2"/>${bar(p0,pB,N1)}${bar(pB,pC,N2)}</g>`;
  lab(4,194,"total stretch = "+fx(d1+d2,3)+" mm",{c:"blue",mono:1,a:"start",fs:11})}
 return S.svg(ex2+noteT("stretch exaggerated",296,194,"end"))});
J("mo-stepped","");try{delete K3.NEW["mo-stepped"].joints}catch(e){}

/* ---------- mo-thermal ---------- */
K3.pic("mo-thermal",(v,r)=>{
 const hotm=v.m==1,a=(hotm?12:23)*1e-6,E=(hotm?200:69)*1000,Lm=v.L*1000,free=a*v.dT*Lm,blocked=Math.max(0,free-v.gap),sg=E*blocked/Lm;
 const K=.3,Lw=4,gU=v.gap*K,grow=Math.min(free,v.gap)*K,xw=Lw+gU,tip=Lw+grow,R=.4,blk=blocked>0;
 const gEnd=Math.min(Lw+free*K,xw+.9);
 const {S,s}=fit({at:[0,0,0],yaw:-24,pitch:14,d:0,line:true,nt:true},[[-1,-1.1,-.9],[-1,1.2,.9],[xw+.9,1.2,.9],[xw+.9,-1.1,-.9]],270,84,150,76,52);
 const mc=hotm?"steel":"alu",mat={c:mc,dp:"bar"};
 /* a rigid rail across the top joins the two walls (the model's rigid supports) */
 S.box([xw/2,.98,0],[xw,.16,.5],{c:"iron",ew:.9});
 S.cyl([-.5,0,0],[0,0,0],R,{c:mc,dp:"bar",zb:-200},{n:16});
 S.wall([-.5,0,0],[1,2.2,1.8],"bar",{zb:-100});
 S.box([xw+.45,0,0],[.9,2.2,1.8],{c:"iron",ew:.9,zb:50});
 S.hatch([xw,-1.1,.9],[.9,0,0],[0,2.2,0],"mu");
 const tipx=tip+(blk?.05:0);
 for(let i=0;i<4;i++)S.cyl([tipx*i/4,0,0],[tipx*(i+1)/4,0,0],R,{c:mc,dp:"bar"},{n:16,caps:i==3});
 if(free>v.gap+.001&&!v.q){const gx=Math.max(gEnd,xw+.15);[R,-R].forEach(y=>S.line([tip,y,0],[gx,y,0],"orange",1.3,"4 3",{top:true}));S.line([gx,R,0],[gx,-R,0],"orange",1.3,"4 3",{top:true})}
 const lab=labAt(S);
 if(blk&&!v.q){const al=.35+.9*Math.min(1,sg/150);
  S.arrow([.2,-R-.5,.6],[.2+al,-R-.5,.6],"blue",{w:3});S.arrow([xw-.2,-R-.5,.6],[xw-.2-al,-R-.5,.6],"blue",{w:3})}
 const pL=S.P([0,0,0]),pW=S.P([xw,0,0]);
 lab(4,160,"ΔT = "+v.dT+" K",{c:"orange",mono:1,a:"start",fs:11.5});
 lab(4,178,"L = "+fx(v.L,1)+" m · "+(hotm?"steel":"aluminium"),{c:"mu",mono:1,a:"start",fs:10.5});
 if(v.gap>0)S.label([xw-gU/2,1.06,0],"gap "+fx(v.gap,1)+" mm",{dx:-6,dy:-34,c:"mu",w:700,fs:10.5,lead:true,mono:1});
 if(!v.q)lab(296,160,blk?"σ = "+fx(sg)+" MPa":"free: no stress yet",{c:"blue",mono:1,a:"end",fs:11.5});
 return S.svg(noteT("growth drawn exaggerated",296,194,"end"))});

/* ---------- mo-power ---------- */
K3.pic("mo-power",(v,r)=>{
 const w=2*Math.PI*v.n/60,Tq=v.P*1000/w,d=Math.cbrt(16*Tq*1000/(Math.PI*v.ta)),R=Math.max(.1,Math.min(.6,d*.012)),Lw=3.4;
 const {S,s}=fit({at:[0,0,0],yaw:-30,pitch:16,d:0,line:true,nt:true},[[-1.6,-1,-1],[-1.6,1,1],[Lw+.9,-1.5,-1.5],[Lw+.9,1.5,1.5]],262,92,150,100,44);
 const mat={c:"blue",dp:"shaft"};
 S.cyl([-.3,0,0],[0,0,0],R,{c:"blue",dp:"shaft",zb:-200},{n:16,caps:false});
 S.cyl([-1.5,0,0],[0,0,0],.85,{c:"iron",ds:"bearing:shaft",ew:.9,zb:-100},{n:24});
 for(let i=0;i<4;i++)S.cyl([Lw*i/4,0,0],[Lw*(i+1)/4,0,0],R,mat,{n:16,caps:false});
 S.cyl([Lw-.2,0,0],[Lw+.05,0,0],R,{c:"blue",dp:"shaft",zb:-200},{n:16});
 S.cyl([Lw,0,0],[Lw+.5,0,0],1.05,{c:"steel",ds:"bearing:shaft",ew:.9},{n:24});
 const fr=frontA(S,Lw/2,R);
 arc(S,Lw+.3,.7,fr,"T = "+fx(Tq)+" N·m");
 const lab=labAt(S);
 lab(4,22,v.P+" kW at "+v.n+" rev/min",{c:"orange",mono:1,a:"start",fs:11.5});
 if(!v.q){lab(4,38,"ω = "+fx(w)+" rad/s",{c:"mu",mono:1,a:"start",fs:10.5});
  S.label([Lw*.35,-R,0],"d = "+fx(d)+" mm",{dx:-8,dy:62,c:"blue",w:700,mono:1,lead:true,fs:11.5})}
 S.label([-.9,-1,0],"motor",{dx:-14,dy:46,c:"mu",w:700,fs:10,lead:true});
 S.label([Lw+.25,-1.05,0],"load",{dx:20,dy:44,c:"mu",w:700,fs:10,lead:true});
 lab(296,22,"allowable τ = "+v.ta+" MPa",{c:"mu",mono:1,a:"end",fs:10.5});
 return S.svg(noteT("diameter from τ = 16T/πd³",296,194,"end"))});

/* ---------- mo-hollow ---------- */
K3.pic("mo-hollow",(v,r)=>{
 const di=v.do*v.r,jj=Math.PI*(v.do**4-di**4)/32,tm=v.T*1000*v.do/2/jj,mass=1-v.r*v.r,jr=1-v.r**4;
 const R=v.do*.0145,Ri=R*v.r,L=2.4,zt=1.1,zs=-1.1,ww=4.2;
 const {S,s}=fit({at:[0,0,0],yaw:-58,pitch:12,d:0,line:true,nt:true},[[-1,-1.3,-2.1],[-1,1.3,2.1],[L+.6,-1.3,-2.1],[L+.6,1.3,2.1],[L+.5,-1.3,0],[L+.5,1.3,0]],240,104,150,112,50);
 const mc="steel",mt=zc=>({c:mc,dp:"shafts"});
 S.wall([-.5,0,0],[1,2.4,ww],"shafts",{zb:-100});
 [zt,zs].forEach(zc=>{S.cyl([-.5,0,zc],[0,0,zc],R,{c:mc,dp:"shafts",zb:-200},{n:14,caps:false})});
 for(let i=0;i<3;i++){const a=L*i/3,b=L*(i+1)/3;
  S.cyl([a,0,zt],[b,0,zt],R,{c:mc,dp:"shafts"},{n:14,caps:false});
  S.cyl([a,0,zs],[b,0,zs],R,{c:mc,dp:"shafts"},{n:14,caps:i==2})}
 /* tube bore: end ring and the far inside wall (only the patches that face us) */
 const dv=ydir(S),NS=14,pz=(x,rr,a)=>[x,rr*Math.cos(a),zt+rr*Math.sin(a)];
 if(Ri>.02){for(let j=0;j<NS;j++){const a0=j/NS*TAU,a1=(j+1)/NS*TAU,am=(a0+a1)/2;
   S.poly([pz(L,Ri,a0),pz(L,R,a0),pz(L,R,a1),pz(L,Ri,a1)],{c:mc,dp:"shafts",zb:3});
   if(-(Math.cos(am)*dv[1]+Math.sin(am)*dv[2])>0)S.surf((u,w2)=>pz(L*(.04+.96*u),Ri,a0+(a1-a0)*w2),3,1,{c:mc,role:10,dp:"shafts"})}}
 else S.poly(circPts(L,R,20).map(q=>[q[0],q[1],zt+q[2]]),{c:mc,dp:"shafts",zb:3});
 const f1=frontA(S,L,R);
 arc(S,L,R,f1,"");
 const lab=labAt(S);
 S.label([L,-R,zt],"hollow",{dx:-30,dy:44,c:"mu",w:700,fs:10.5,lead:true});
 S.label([L,-R,zs],"solid",{dx:30,dy:44,c:"mu",w:700,fs:10.5,lead:true});
 lab(296,22,"T = "+v.T+" N·m on each",{c:"orange",mono:1,a:"end",fs:11.5});
 if(!v.q){lab(4,22,"tube τmax = "+fx(tm)+" MPa",{c:"blue",mono:1,a:"start",fs:11.5});
  lab(4,38,"J "+fx(100*jr,0)+" % · mass "+fx(100*mass,0)+" % of solid",{c:"mu",mono:1,a:"start",fs:10})}
 else lab(4,22,"outer "+v.do+" mm, inner "+fx(di,0)+" mm",{c:"mu",mono:1,a:"start",fs:10});
 return S.svg(noteT("same outer diameter, same τ limit",296,194,"end"))});

/* ---------- shared: beam piece cut open, end face at x = Lx ---------- */
const sect=(S,prof,Lx,m)=>S.extrude(prof,Lx,Object.assign({ew:1,tf:K3.tf([Lx/2,0,0],0,90,0)},m));
/* ---------- mo-shear ---------- */
K3.pic("mo-shear",(v,r)=>{
 const rs=v.sh==1,c=rs?50:80,I=rs?50*100**3/12:11.3e6,A=rs?5000:3000,kk=1/30,Lx=1.5;
 const tau=y=>{const a=Math.abs(y);if(rs)return v.V*1000*50*(2500-a*a)/2/(I*50);
  if(a>69.9999)return v.V*1000*80*(6400-a*a)/2/(I*80);return v.V*1000*(80*10*75+10*(4900-a*a)/2)/(I*10)};
 const tm=tau(0),hb=rs?25:40,prof=(rs?[[-25,-50],[25,-50],[25,50],[-25,50]]:[[-40,80],[40,80],[40,70],[5,70],[5,-70],[40,-70],[40,-80],[-40,-80],[-40,-70],[-5,-70],[-5,70],[-40,70]]).map(q=>[q[0]*kk,q[1]*kk]);
 const W=1.1,zb0=-(hb*kk+.2),X=Lx+.03,ys=rs?[...Array(21)].map((_,i)=>-50+5*i):[-80,-75,-70,-69.999,-52,-35,-17,0,17,35,52,69.999,70,75,80];
 const pts=[[0,-c*kk,-hb*kk],[0,c*kk,hb*kk],[Lx+.1,c*kk,zb0-W-.1],[Lx+.1,-c*kk,hb*kk+.8],[Lx+.1,c*kk,hb*kk+.8]];
 const {S,s}=fit({at:[0,0,0],yaw:-58,pitch:12,d:0,line:true,nt:true},pts,200,100,130,112,52);
 sect(S,prof,Lx,{c:"steel",dp:"section"});
 const lab=labAt(S);
 if(!v.q){
  const P=ys.map(y=>[X,y*kk,zb0-W*tau(y)/tm]);
  S.line([X,-c*kk,zb0],[X,c*kk,zb0],"mu",1.2,null,{top:true});
  [-.8,-.5,-.2,0,.2,.5,.8].forEach(t=>{const y=t*c;if(!rs&&Math.abs(y)>70&&0)return;S.line([X,y*kk,zb0],[X,y*kk,zb0-W*tau(y)/tm],"blue",1,null,{top:true})});
  S.path(P,"blue",2,null,{top:true});
  S.line([X,0,-hb*kk-.1],[X,0,zb0-W-.15],"ok",1.2,"5 3",{top:true})}
 const al=1.3,zz=hb*kk+.45;
 S.arrow([X,al/2,zz],[X,-al/2,zz],"orange",{w:3.4});
 lab(4,176,"V = "+v.V+" kN",{c:"orange",mono:1,a:"start",fs:11.5});
 if(!v.q){lab(4,22,"τmax = "+fx(tm,2)+" MPa",{c:"blue",mono:1,a:"start",fs:11.5});
  lab(4,38,"avg V/A = "+fx(v.V*1000/A,2)+" MPa (×"+fx(tm/(v.V*1000/A),2)+")",{c:"mu",mono:1,a:"start",fs:10});
  S.label([X,0,zb0-W-.15],"neutral axis",{dx:36,dy:40,c:"ok",w:700,fs:10,a:"start",lead:true})}
 lab(4,192,rs?"rectangle 50 × 100":"I-section, 160 deep",{c:"mu",fs:10.5,a:"start"});
 return S.svg(noteT("profile on the cut face",296,194,"end"))});
J("mo-shear","none: one beam section cut, shear force V shown on its face; the model has no supports");

/* ---------- mo-composite ---------- */
K3.pic("mo-composite",(v,r)=>{
 const n=200/11,t=v.t,pos=v.pos,At=20000,Ap=n*100*t,yt=100+(pos==1?t:0),yp=pos==1?t/2:pos==2?200+t/2:100,H=200+(pos==3?0:t);
 const yb=(At*yt+Ap*yp)/(At+Ap),I=100*200**3/12+At*(yt-yb)**2+n*100*t**3/12+Ap*(yp-yb)**2,M=v.M*1e6;
 const tb=pos==1?t:0,tt=pos==2?200:H,sTop=M*(tt-yb)/I,sBot=M*(yb-tb)/I,sTim=Math.max(sTop,sBot),sSt=t?n*M*Math.max(Math.abs(yp-t/2-yb),Math.abs(yp+t/2-yb))/I:0;
 const kk=1/40,td=Math.max(t,2.8),Hd=200+(pos==3?0:t?td:0),hc=Hd/2,Lx=1.5,X=Lx+.05,b=100*kk;
 const Y=m=>(m-hc)*kk,rect=(a,c2)=>[[-b/2,Y(a)],[b/2,Y(a)],[b/2,Y(c2)],[-b/2,Y(c2)]];
 const {S,s}=fit({at:[0,0,0],yaw:-58,pitch:12,d:0,line:true,nt:true},[[0,Y(0),-b/2],[0,Y(Hd),b/2],[Lx,Y(0),-b/2-.3-3.4],[Lx,Y(Hd),b/2]],200,92,120,104,44);
 if(t==0)sect(S,rect(0,200),Lx,{c:"brass",dp:"timber"});
 else if(pos==1){sect(S,rect(0,td),Lx,{c:"steel",dp:"plate"});sect(S,rect(td,td+200),Lx,{c:"brass",dp:"timber"})}
 else if(pos==2){sect(S,rect(0,200),Lx,{c:"brass",dp:"timber"});sect(S,rect(200,200+td),Lx,{c:"steel",dp:"plate"})}
 else{sect(S,rect(0,100-td/2),Lx,{c:"brass",dp:"timber"});sect(S,rect(100-td/2,100+td/2),Lx,{c:"steel",dp:"plate"});sect(S,rect(100+td/2,200),Lx,{c:"brass",dp:"timber"})}
 /* stress profile on the cut face, in the face plane (as the 2D picture): tension right, compression left.
    Timber fills Wd; the steel is drawn at the same scale and cut off at 1.6 Wd (labelled when it is) */
 const Wd=.9,CL=1.6*Wd,z0=-b/2-.3-CL,unit=Wd/Math.max(sTim,1),sig=(y,fac)=>fac*M*(yb-y)/I,ZZ=sg=>z0-Math.max(-CL,Math.min(CL,unit*sg));
 S.line([X,Y(tb),z0],[X,Y(Math.max(tt,pos==2?200+t:0)),z0],"mu",1.2,null,{top:true});
 const prof=(ya,yc,fac)=>{[[ya,Math.min(yc,yb)],[Math.max(ya,yb),yc]].forEach(([u,w])=>{if(w-u<1e-6)return;
   const c=(u+w)/2>yb?"orange":"blue",P=[u,w].map(y=>[X,Y(y),ZZ(sig(y,fac))]);
   S.path(P,c,2.2,null,{top:true});P.forEach(q=>S.line([X,q[1],z0],q,c,1,null,{top:true}))})};
 if(!v.q){
  if(t==0)prof(0,200,1);
  else if(pos==1)prof(td,td+200,1);else if(pos==2)prof(0,200,1);else{prof(0,100-td/2,1);prof(100+td/2,200,1)}
  if(t){const ya=pos==1?0:pos==2?200:100-td/2,yc=pos==1?td:pos==2?200+td:100+td/2;prof(ya,yc,n)}}
 const lab=labAt(S),pr=S.P([X,Y(yb),z0-CL]);
 S.line([X,Y(yb),-b/2-.1],[X,Y(yb),z0-CL-.1],"ok",1.3,"5 3",{top:true});
 lab(4,192,"plate "+(t?t+" mm "+["on the bottom","on top","at mid-depth"][pos-1]:"none"),{c:"mu",fs:10.5,a:"start"});
 lab(296,22,"M = "+v.M+" kN·m",{c:"orange",mono:1,a:"end",fs:11.5});
 if(!v.q){lab(4,22,"timber "+fx(sTim,1)+" MPa",{c:"mu",mono:1,a:"start",fs:11.5});
  lab(4,38,t?"steel "+fx(sSt,1)+" MPa"+(unit*sSt>CL?"*":""):"no steel",{c:"blue",mono:1,a:"start",fs:11.5});
  lab(pr[0]+6,pr[1]-4,"NA "+fx(yb,0)+" mm up",{c:"ok",fs:10,a:"start",mono:1});
  lab(pr[0]+6,pr[1]-72,"compression",{c:"orange",fs:10,a:"start"});lab(pr[0]+6,pr[1]+66,"tension",{c:"blue",fs:10,a:"start"})}
 return S.svg(noteT("profile = bending stress"+(t&&unit*sSt>CL?" · * steel plot capped":""),296,194,"end"))});
J("mo-composite","none: one beam section cut, no supports or loads on it in the model");
})();
