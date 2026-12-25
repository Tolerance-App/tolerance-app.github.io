/* d3/demos-mech4.js: line-style pictures, wave 6, Mechanical course (2026-12-13).
   See docs/LINE_STYLE.md and docs/LINE_WAVE6.md
   resnet      Heat through two layers: hot plate | layer 1 | layer 2 | cold plate, temperatures above, heat arrows.
   lumped      A hot block cooling in still air: block size follows the mass, heat arrows leave its faces.
   bottleneck  Chip, contact neck, a bus bar and two heat paths to the air; the old plot is kept under the picture.
   Helpers here (copied from demos-mech3.js, could move to the kit): fit, labAt, TXT, fx, stackPic. */
(function(){
"use strict";
if(typeof K3!="object")return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fx=(x,d)=>{x=+x;return (Math.abs(x)>=100?String(Math.round(x)):x.toFixed(d==null?1:d)).replace("-","−")};
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
function fit(opt,pts,mw,mh,tx,ty,smax){
 const S0=K3.scene(Object.assign({W:300,H:200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:300,H:200},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}}
const box8=(x0,x1,y0,y1,z0,z1)=>[x0,x1].flatMap(x=>[y0,y1].flatMap(y=>[z0,z1].map(z=>[x,y,z])));
const labAt=S=>(x3,y,t,o)=>S.label(x3,t,Object.assign({dy:y-S.P(x3)[1],w:700,fs:10.5},o));
/* picture above the old spec plot (same stacking as PIC121; the plot is kept and marked data-line="skip") */
function stackPic(id,H,draw,joints){
 if(typeof PIC121=="undefined"||typeof stack119!="function")return;
 const ICON=`<path d="M281 ${H-9}a6 6 0 1 1 9 -3m0 -4v4h-4" style="fill:none;stroke:var(--mu);stroke-width:1.2;opacity:.55"/>`;
 K3.reg(id,old=>{
  const raw=v=>{const s=PIC121[id];PIC121[id]=null;try{return old.run(v)}finally{PIC121[id]=s}};
  return Object.assign({},old,{run(v){const r=raw(v),b=draw(v,r);
   r.svg=stack119(b+ICON,H,r.svg,"","").replace(/^<svg viewBox="([^"]*)"/,'<svg viewBox="$1" data-k3="1" data-nt="1" style="touch-action:pan-y"').replace('<g transform="translate(0 '+H+')">','<g data-line="skip" transform="translate(0 '+H+')">');return r}})});
 try{K3.NEW[id].run.p121=1;K3.NEW[id].joints=joints}catch(e){}}
const plotOf=r=>String(r.svg).replace(/^<svg class="scene25"[\s\S]*?<\/svg>/,"");

/* ===== resnet: temperature through two layers =====
   Hot plate (orange accent), two layers of equal thickness (layer 1 steel, layer 2 brass) and a cold plate (blue accent),
   all touching. Temperatures are written above the hot face, the interface and the cold face; the same heat flows through
   both layers (orange arrows, width grows with log of the rate). The steeper layer in the plot is the better insulator. */
K3.pic("resnet",(v,r)=>{
 const R1=+v.R1,R2=+v.R2,Th=+v.Th,Tc=+v.Tc,Q=(Th-Tc)/(R1+R2),Ti=Th-(Th-Tc)*R1/(R1+R2),aw=cl(1.2+Math.log10(Math.max(Math.abs(Q),1))*.8,1.4,4);
 const lw=66,pw=8,h=44,d=32,ph=54,pd=38,H=150;
 const xs=[-lw-pw,lw+pw];
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-22,pitch:14,d:0,line:true,nt:true},
  box8(-lw-pw-14,lw+pw+14,-ph/2,ph/2,-pd/2,pd/2),284,82,150,72,5);
 const T=labAt(S);
 S.box([-lw-pw/2,0,0],[pw,ph,pd],{c:"orange",ds:"contact:l1",zb:-300});
 S.box([-lw/2,0,0],[lw,h,d],{c:"steel",dp:"l1",zb:-100});
 S.box([lw/2,0,0],[lw,h,d],{c:"brass",dp:"l2",ds:"contact:l1",zb:100});
 S.box([lw+pw/2,0,0],[pw,ph,pd],{c:"blue",ds:"contact:l2",zb:300});
 const zf=pd/2+.6,fw=Q>=0?1:-1;
 [-h*.3,0,h*.3].forEach(y=>{const a=[-lw-pw-13*fw,y,zf],b=[lw+pw+13*fw,y,zf];S.arrow(a,b,"orange",{flow:aw,head:6+aw*.6})});
 T([-lw-pw/2,0,0],16,fx(Th,0)+" °C hot",{c:"orange",mono:true});
 T([0,0,0],16,fx(Ti,1)+" °C",{c:"var(--tx)",mono:true});
 T([lw+pw/2,0,0],16,fx(Tc,0)+" °C cold",{c:"blue",mono:true});
 T([-lw/2,0,0],128,"layer 1 · R1 "+fx(R1,2),{c:"mu",mono:true,fs:10});
 T([lw/2,0,0],128,"layer 2 · R2 "+fx(R2,2),{c:"mu",mono:true,fs:10});
 return S.svg(TXT(8,H-6,"equal layers · arrow width grows with heat rate","start","var(--mu)",500,9))+plotOf(r)});
J("resnet","none: steady conduction through layers in contact; no supports or loads in the model");

/* ===== lumped: a hot block cooling in air =====
   Steel block, edge 34 + 12 cbrt(m/0.2) (compressed from the 2D picture so the block fills the frame). Orange arrows leave three faces; their width grows with the
   convection rate h A (T - 20). The temperature is a label (the tint cannot carry it in the line style). */
K3.pic("lumped",(v,r)=>{
 const m=+v.m,h=+v.h,A=+v.A,tt=+v.tt,tau=m*500/(h*A),T=20+80*Math.exp(-tt/tau),q=h*A*(T-20),sd=34+Math.cbrt(m/.2)*12,fA=cl(Math.pow(A/.1,.17),.8,1.3),bw=sd*fA,bh=sd/(fA*fA),hs=bw/2,hv=bh/2;
 const aw=cl(2+Math.log10(Math.max(q,1))*.9,2.4,5.2),HH=150,sh=Math.min(1,(T-20)/60);
 /* frame fits the heaviest block (edge 61.6) plus the longest arrows, so the default block fills the picture */
 const {S}=fit({W:300,H:HH,at:[0,0,0],yaw:-32,pitch:16,d:0,line:true,nt:true},
  box8(-30,30+3+23,-30,30+3+23,-30,30+3+35),270,118,140,76,8);
 S.box([0,0,0],[bw,bh,bw],{c:"steel",dp:"block",zb:0});
 if(T-20>.5){const L=14+8*sh,hd=7+aw*.9;
  S.arrow([0,hv+3,0],[0,hv+3+L,0],"orange",{flow:aw,head:hd});
  S.arrow([hs+3,0,0],[hs+3+L,0,0],"orange",{flow:aw,head:hd});
  S.arrow([0,0,hs+3],[0,0,hs+3+L*1.9],"orange",{flow:aw,head:hd})}
 const O=S.P([0,0,0]);
 S.label([hs+3+20,0,0],"T = "+fx(T,1)+" °C",{dx:16,dy:-2,a:"start",c:"orange",w:700,fs:11,mono:true});
 return S.svg(TXT(10,18,"air 20 °C","start","var(--blue)",700,10.5)+TXT(10,HH-8,"t = "+fx(tt,0)+" s","start","var(--mu)",600,10)+TXT(150,HH-8,"arrow width grows with the heat rate","middle","var(--mu)",500,9))+plotOf(r)});
J("lumped","none: a free body in air; heat leaves by convection, no supports or loads in the model");

/* ===== bottleneck: chip, contact neck, two heat paths =====
   Chip (blue: its temperature is asked), a brass neck whose width follows 16/(Rc+0.3) (as the 2D picture), a copper bus bar
   and two aluminium fins whose width follows 30/R. Orange arrows run down each fin: width grows with the heat it carries. */
stackPic("bottleneck",150,(v,r)=>{
 const P=+v.P,Rc=+v.Rc,R1=+v.R1,R2=+v.R2,Rp=R1*R2/(R1+R2),Ts=25+P*(Rc+Rp),q1=P*R2/(R1+R2),q2=P-q1;
 const wf=R=>Math.max(6,Math.min(30,30/R)),neck=Math.max(5,Math.min(26,16/(Rc+.3))),xf=76,bh=10,fh=44,H=150;
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-18,pitch:14,d:0,line:true,nt:true},
  box8(-xf-18,xf+18,-fh-bh/2+12,52,-14,14),268,96,150,68,5);
 const T=labAt(S),aw=q=>cl(1.2+Math.log10(Math.max(q,.5))*1.1,1.4,4);
 S.box([0,40,0],[84,22,42],{c:"blue",dp:"chip",zb:60});
 S.box([0,23,0],[neck,12,22],{c:"brass",dp:"neck",ds:"contact:chip",zb:40});
 S.box([0,12,0],[xf*2+wf(R1)/2+wf(R2)/2,bh,22],{c:"copper",dp:"bus",ds:"contact:neck",zb:20});
 S.box([-xf,12-bh/2-fh/2,0],[wf(R1),fh,22],{c:"alu",dp:"p1",ds:"contact:bus",zb:0});
 S.box([xf,12-bh/2-fh/2,0],[wf(R2),fh,22],{c:"alu",dp:"p2",ds:"contact:bus",zb:0});
 [[-xf,q1,wf(R1)],[xf,q2,wf(R2)]].forEach(([x,q,w])=>{const y0=12-bh/2-4;S.arrow([x,y0,11.6],[x,y0-fh+8,11.6],"orange",{flow:aw(q),head:5+aw(q)*.6})});
 const ya=12-bh/2-fh-6,pa=S.P([0,ya,0]),pb=S.P([-xf-14,ya,0]),pc=S.P([xf+14,ya,0]);
 const air=`<path d="M${pb[0].toFixed(1)} ${pb[1].toFixed(1)}L${pc[0].toFixed(1)} ${pc[1].toFixed(1)}" style="fill:none;stroke:var(--mu);stroke-width:1.1;stroke-dasharray:4 3"/>`;
 T([-xf,0,0],H-16,"R1 "+fx(R1,1)+" · "+fx(q1,1)+" W",{c:"mu",mono:true,fs:10,dx:-6,a:"middle"});
 T([xf,0,0],H-16,"R2 "+fx(R2,1)+" · "+fx(q2,1)+" W",{c:"mu",mono:true,fs:10,dx:6,a:"middle"});
 T([-46,0,0],18,"chip "+fx(Ts,1)+" °C",{c:"blue",mono:true,a:"start",dx:-70});
 T([neck/2,0,0],18+0,"",{});
 S.label([neck/2+2,22,0],"contact Rc "+fx(Rc,2),{dx:36,dy:-6,a:"start",c:"orange",w:700,fs:9.5,mono:true,lead:true});
 return S.body()+air+TXT(pc[0]+4,pc[1]+3,"air 25 °C","start","var(--mu)",600,9)+TXT(292,12,"floor "+fx(25+P*Rc,1)+" °C from Rc alone","end","var(--mu)",500,8.5)},
 "none: heat flow through a chain of resistances; no supports or loads in the model");
try{delete K3.NEW.bottleneck.joints}catch(e){}
J("bottleneck","none: heat flow through a chain of resistances; no supports or loads in the model");
})();
