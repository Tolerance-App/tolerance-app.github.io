/* d3/demos-elec.js: line-style pictures, wave 5 (2026-12-13). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   Demos: power208v, power208c, power208p, power208r
   power208p  The pack as real hardware: 18650 cells standing in an S x P grid (columns across = series groups, rows back =
              parallel cells), every other column upside down, copper straps welded on top and underneath that join them
              exactly as the count says, with the − and + tabs at the ends.
   power208v  One cell lying on its side above the kept discharge curve. The blue length of the can is the charge left (a
              gauge, said in the caption); an orange arrow leaves the + end when there is a load.
   power208c  One cell standing beside the kept runtime and heat bars; orange arrows = heat leaving it, length grows with I²R.
   power208r  Not drawn: the demo is a heat-versus-load graph of two regulators with no hardware in it.
   Helpers here (could move to the kit): cell (an 18650 along any axis), stackPic (copy of the wave 4 helper). */
(function(){
"use strict";
if(typeof K3!="object")return;
const R=Math.PI/180;
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
const sg=(x,n)=>typeof sig=="function"?sig(x,n):String(+(+x).toPrecision(n||3));
const J=(id,k)=>{try{K3.NEW[id].joints=k}catch(e){}};
const noStack=id=>{try{K3.NEW[id].run.p121=1}catch(e){}};
const ICON=(x,y)=>'<g data-k3m="1"></g>';   /* b404: the grey turn mark is gone; data-k3m marks one turnable picture (d3/kit.js "turning is shown") */
const shell=(H,inner)=>`<svg viewBox="0 0 300 ${H}" data-k3="1" data-nt="1" style="touch-action:pan-y">${inner}</svg>`;
/* picture above the old spec plot (same stacking as PIC121; the plot is kept and marked data-line="skip") */
function stackPic(id,H,draw,joints){
 if(typeof PIC121=="undefined"||typeof stack119!="function")return;
 K3.reg(id,old=>{
  const raw=v=>{const s=PIC121[id];PIC121[id]=null;try{return old.run(v)}finally{PIC121[id]=s}};
  return Object.assign({},old,{run(v){const r=raw(v),b=draw(v,r);
   r.svg=stack119(b+ICON(4,H-6),H,r.svg,"","").replace(/^<svg viewBox="([^"]*)"/,'<svg viewBox="$1" data-k3="1" data-nt="1" style="touch-action:pan-y"').replace('<g transform="translate(0 '+H+')">','<g data-line="skip" transform="translate(0 '+H+')">');return r}})});
 noStack(id);J(id,joints)}
/* an 18650 cell from o along the unit vector u: wrapped can (60), steel shoulder (4), + button (2.5). used = 0..1 of the
   can drawn bare (aluminium) from the + end: the charge gauge of power208v. */
const LB=60,RC=9;
function cell(S,o,u,used,c){const at=d=>[o[0]+u[0]*d,o[1]+u[1]*d,o[2]+u[2]*d],xs=LB*(1-(used||0));   /* c: can colour (default blue = the charge gauge) */
 if(xs>.5)S.cyl(at(0),at(xs),RC,{c:c||"blue",dp:"cell"},{n:14});
 if(xs<LB-.5)S.cyl(at(Math.max(0,xs)),at(LB),RC*(xs>.5?.995:1),{c:"alu",dp:"cell"},{n:14});
 S.cyl(at(LB),at(LB+4),RC-.5,{c:"steel",ds:"contact:cell"},{n:14});
 S.cyl(at(LB+4),at(LB+6.5),3.5,{c:"steel"},{n:10})}

/* ===== power208p: build a pack (3.6 V, 3 Ah cells, S in series, P in parallel) =====
   Column k (along x) is one parallel group of P cells (rows go back along z); columns alternate + up / + down, shown by the
   crimp groove near each cell's + end. Top straps join columns (0,1), (2,3), (4,5); bottom straps join (1,2), (3,4) and
   show as a lip in front. − tab: under column 0. + tab: on the last column (on top when S is odd, underneath when even). */
K3.pic("power208p",(v,r)=>{
 const Sn=Math.round(v.S),Pn=Math.round(v.P),pt=20,pz=27,Hc=65,t=1.2,yaw=-36;   /* yaw -22.5 with 16-sided cells: the silhouettes fall on facet corners (no sliver faces) */
 const S=K3.scene({W:300,H:188,s:1.2-.1*(Pn-1),at:[(Sn-1)*pt/2,Hc/2-2,-(Pn-1)*pz/2+2],yaw,pitch:40,d:0,cx:150,cy:90,line:true,nt:true});
 const ring=(x,y,z,zb)=>{const p=[];for(let i=0;i<=8;i++){const a=(yaw+i*22.5)*R;p.push([x+RC*1.01*Math.cos(a),y,z+RC*1.01*Math.sin(a)])}S.path(p,"blue",1,null,{zb})};
 for(let q=Pn-1;q>=0;q--)for(let k=0;k<Sn;k++){const x=k*pt,z=-q*pz,up=k%2==0;
  S.cyl([x,0,z],[x,Hc,z],RC,{c:"steel",dp:"cells"},{n:16});ring(x,up?Hc-5:5,z,up?0:20)}
 const cu=(zb,top)=>top?{c:"copper",zb,ds:"contact:cells"}:{c:"copper",zb},z0=-(Pn-1)*pz-4;
 /* strap joining columns k and k+1: one strip per row along x, then one across the rows on top of (under) them */
 const link=(k,top)=>{const y=top?Hc+t/2:-t/2,xm=(k+.5)*pt;
  for(let q=0;q<Pn;q++)S.box([xm,y,-q*pz],[pt+8,t,8],cu(top?300:-300,top));
  if(Pn>1||!top){const z1=top?4:RC+7;S.box([xm,top?y+t:y-t,(z0+z1)/2],[6,t,z1-z0],cu(top?420:-420,top))}};
 /* terminal: a strip across the rows of column k and a tab sticking out sideways at the front row */
 const term=(k,top,dir,name)=>{const y=top?Hc+t/2:-t/2,x=k*pt,xe=x+dir*(RC+13),zt=top?-(Pn-1)*pz:0;   /* a top tab leaves from the back row, where nothing stands beside it */
  S.box([x,y,(z0+4)/2],[8,t,4-z0],cu(top?300:-300,top));
  S.box([(x+dir*2+xe)/2,top?y+t:y-t,zt],[Math.abs(xe-x-dir*2),t,8],cu(top?420:-420,top));
  S.label([xe,y,zt],name,{dx:dir*13,dy:8,c:"var(--tx)",w:700,fs:15})};
 for(let k=0;k+1<Sn;k++)link(k,k%2==0);
 term(0,false,-1,"−");term(Sn-1,Sn%2==1,1,"+");
 return shell(188,S.body()+TXT(150,11,"each cell 3.6 V · 3 Ah · groove = + end","middle","var(--mu)",500,9)+TXT(150,181,Sn+"S"+Pn+"P · "+Sn*Pn+" cells","middle","var(--tx)",700,12)+ICON(281,179))});
noStack("power208p");

/* ===== power208v: one cell, full to empty ===== */
stackPic("power208v",104,(v,r)=>{
 const s=+v.s,I=+v.I,V=4.2-.35*(1-Math.exp(-s/8))-.003*s-.55*Math.exp((s-100)/6)-.03*I;
 const S=K3.scene({W:300,H:104,s:2,at:[33,0,0],yaw:-28,pitch:20,d:0,cx:140,cy:60,line:true,nt:true});
 cell(S,[0,0,0],[1,0,0],s/100);
 if(I>0){const xe=72+6+I*.4;S.arrow([72,0,0],[xe,0,0],"orange",{w:2.6});S.label([xe,0,0],"I = "+sg(I,2)+" A",{dx:-4,dy:-9,a:"end",c:"orange",w:700,fs:10})}
 return S.body()+TXT(8,14,"left "+sg(3*(1-s/100),3)+" Ah","start","var(--blue)",700,10.5)+TXT(8,27,"used "+sg(s,3)+"%","start","var(--mu)",600,10)+
  TXT(292,14,"cell "+V.toFixed(2)+" V","end","var(--tx)",700,10.5)+TXT(140,100,"blue length = charge left (a gauge, not a real boundary)","middle","var(--mu)",500,8.5)},
 "none: one cell on its own; the model is electrical (voltage, charge, current), with no loads or supports");

/* ===== power208c: load, runtime and heat ===== */
K3.pic("power208c",(v,r)=>{
 const s0=String(r.svg),i0=s0.indexOf('<g stroke="none"><rect x="118.0"'),i1=s0.lastIndexOf("</svg>");if(i0<0||i1<i0)return "";
 const I=+v.I,P=I*I*.03,yaw=-28,ux=Math.cos(yaw*R),uz=Math.sin(yaw*R),len=3+18*Math.min(1,P/6.75);
 const S=K3.scene({W:300,H:184,s:1.45,at:[0,33,0],yaw,pitch:22,d:0,cx:63,cy:100,line:true,nt:true});
 cell(S,[0,0,0],[0,1,0],0,"alu");   /* bare can: charge is not the subject here */
 /* heat leaving the cell: arrows grow with I²R (bar full = 6.75 W) */
 [14,30,46].forEach(y=>[-1,1].forEach(sd=>S.arrow([sd*(RC+2)*ux,y,sd*(RC+2)*uz],[sd*(RC+2+len)*ux,y,sd*(RC+2+len)*uz],"orange",{w:2.2,head:6})));
 return shell(184,S.body()+TXT(63,30,"heat = I²R","middle","var(--orange)",700,10)+TXT(63,170,"3 Ah cell","middle","var(--mu)",600,10)+
  `<g data-line="skip">${s0.slice(i0,i1)}</g>`+ICON(6,16))});
noStack("power208c");
J("power208c","none: one cell on its own; the model is electrical (current, runtime, heat), with no loads or supports");
})();
