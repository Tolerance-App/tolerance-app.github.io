/* d3/demos-mech3.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   slab      Heat conduction through a wall: hot block | wall in its material | cold block, heat arrows (width grows with Q).
   msd       Mass on spring and damper (horizontal), knocked once (rest position dashed); the response plot is kept.
   unbal     Rotor on two bearings, heavy spot and correction mass, force arrows; Fu-vs-rpm curve kept below.
   torque    Wrench on a bolt: force F at angle theta, its turning part, the torque arc; the torque-angle plot is kept.
   fits      Hole and shaft cut open, loosest and tightest fit; the tolerance band diagram is kept.
   firstlaw  Closed gas system: heat Q in, work W out through the piston, gas tint = change in internal energy.
   Helpers here (could move to the kit): fit (scale a scene to fill a frame), stackPic (picture above a kept spec plot), coil. */
(function(){
"use strict";
if(typeof K3!="object")return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const TAU=6.2832;
const fx=(x,d)=>{x=+x;return (Math.abs(x)>=100?String(Math.round(x)):x.toFixed(d==null?1:d)).replace("-","−")};
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
const DASHDOT="9 2.5 1.5 2.5";
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
/* helper (kit candidate): dry-run a scene at s=1 to measure where 3D points land, then build it at the scale that fits
   (mw x mh px), centred on (tx,ty). Pass the worst-case points so the scale does not change with the sliders. */
function fit(opt,pts,mw,mh,tx,ty,smax){
 const S0=K3.scene(Object.assign({W:300,H:200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:300,H:200},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}}
/* picture above the old spec plot (same stacking as PIC121; the plot is kept and marked data-line="skip") */
function stackPic(id,H,draw,joints){
 if(typeof PIC121=="undefined"||typeof stack119!="function")return;
 const ICON=`<path d="M281 ${H-9}a6 6 0 1 1 9 -3m0 -4v4h-4" style="fill:none;stroke:var(--mu);stroke-width:1.2;opacity:.55"/>`;
 K3.reg(id,old=>{
  const raw=v=>{const s=PIC121[id];PIC121[id]=null;try{return old.run(v)}finally{PIC121[id]=s}};
  return Object.assign({},old,{run(v){const r=raw(v),b=draw(v,r);
   r.svg=stack119(b+ICON,H,r.svg,"","").replace(/^<svg viewBox="([^"]*)"/,'<svg viewBox="$1" data-k3="1" data-nt="1" style="touch-action:pan-y"').replace('<g transform="translate(0 '+H+')">','<g data-line="skip" transform="translate(0 '+H+')">');return r}})});
 try{K3.NEW[id].run.p121=1;K3.NEW[id].joints=joints}catch(e){}}
/* a coil drawn as short stroked segments along x (a tube-swept spring fails paint order and time) */
function coil(S,x0,x1,yc,zc,rc,turns,col,w){const N=turns*6,pts=[];
 for(let i=0;i<=N;i++){const a=i/6*TAU,x=x0+(x1-x0)*i/N;pts.push([x,yc+rc*Math.sin(a),zc+rc*Math.cos(a)])}
 for(let i=0;i<N;i+=6)S.path(pts.slice(i,Math.min(N,i+6)+1),col,w,null)}

/* ===== slab: conduction through a wall =====
   Hot block (orange) | wall in its material | cold block (blue). Wall thickness follows L (16 + L/200*110, as the 2D picture),
   its face grows with the area A. Orange arrows are the heat flow; their width grows with log of the heat rate (as in 2D). */
K3.pic("slab",(v,r)=>{
 const k=+v.k,A=+v.A,dT=+v.dT,L=+v.L,Q=k*A*dT/(L/1000);
 const mat=k<.1?["Foam","brass"]:k<2?["Brick","copper"]:k<50?["Stainless steel","steel"]:["Aluminum","alu"];
 const w=16+L/200*110,sd=20+10*Math.sqrt(A),bw=34,bs=sd*1.25,aw=Math.max(1.4,Math.min(4,1.2+Math.log10(Math.max(Q,1))*.7));
 const H=144;
 const S=K3.scene({W:300,H,s:1.5,at:[0,0,0],yaw:-14,pitch:12,d:0,cx:150,cy:64,line:true,nt:true});
 S.box([0,0,0],[w,sd,sd],{c:mat[1],dp:"wall"});
 S.box([-w/2-bw/2,0,0],[bw,bs,bs],{c:"orange",ds:"contact:wall"});
 S.box([w/2+bw/2,0,0],[bw,bs,bs],{c:"blue",ds:"contact:wall"});
 const zf=bs/2+.6,ar=[-bs*.28,0,bs*.28];
 ar.forEach(y=>S.arrow([-w/2-bw+4,y,zf],[w/2+bw-4,y,zf],"orange",{w:aw,head:7+aw*.5}));
 const O=S.P([0,0,0]),at=(x,yy,t,o)=>S.label([x,0,0],t,Object.assign({dy:yy-O[1],w:700,fs:10.5},o));
 at(-w/2-bw/2,14,"Hot side +"+fx(dT,0)+" K",{c:"orange",mono:true,dx:-6,a:"end"});
 at(w/2+bw/2,14,"Cold side",{c:"blue",dx:6,a:"start"});
 at(0,H-22,mat[0]+" \u00b7 L "+fx(L,0)+" mm",{c:"mu",mono:true});
 const plot=String(r.svg).replace(/^<svg class="scene25"[\s\S]*?<\/svg>/,"");
 return S.svg(TXT(8,H-6,"arrow width grows with the heat rate Q̇","start","var(--mu)",500,9))+plot});

/* ===== firstlaw: heat, work and energy for a closed gas system =====
   Horizontal cylinder cut open: steel half-shell, iron end cap and piston, rod out to the right. The gas (a tinted block) is the
   system. Orange arrow = heat Q (into the gas from below, out of it when Q < 0); blue arrow = work W done by the gas on the
   piston (left into the rod when W < 0). The piston sits at 80 + 0.45 W (px of gas length), the dashed ring marks W = 0.
   The gas is orange when dU = Q - W >= 0 (energy stored), blue when it falls. */
K3.pic("firstlaw",(v,r)=>{
 const Q=+v.Q,W=+v.W,dU=Q-W,Rb=26,Rg=25.4,Lb=150,gl=80+.45*W,gl0=80,hot=dU>=0;
 const {S}=fit({W:320,H:154,at:[0,0,0],yaw:-14,pitch:10,d:0,line:true,nt:true},
  [[-8,-Rb-40,0],[-8,Rb+8,0],[Lb+30+50,Rb+8,0],[Lb+30+50,-Rb-40,0]],304,116,160,72,3);
 const hp=(rr,xa,xb,m)=>S.surf((u,t)=>{const a=t*Math.PI;return [xa+(xb-xa)*u,rr*Math.cos(a),-rr*Math.sin(a)]},3,14,m);
 hp(Rb,0,Lb,{c:"steel",ds:"contact:gas",zb:-30});
 S.poly([[.5,-Rg+2.2,0],[gl-.3,-Rg+2.2,0],[gl-.3,Rg-2.2,0],[.5,Rg-2.2,0]],{c:hot?"orange":"blue",dp:"gas",role:Math.round(Math.min(42,10+.2*Math.abs(dU))),zb:-2});
 S.cyl([-7,0,0],[0,0,0],Rb+3,{c:"iron",ds:"contact:gas",zb:-60},{n:16});
 S.cyl([gl,0,0],[gl+9,0,0],Rg+.2,{c:"iron",ds:"contact:gas",zb:30},{n:16});
 S.cyl([gl+8.8,0,0],[Lb+30,0,0],3.2,{c:"steel",zb:40},{n:10});
 const ring=[];for(let i=0;i<=18;i++){const a=i/18*TAU;ring.push([gl0,Rg*Math.cos(a),Rg*Math.sin(a)])}S.path(ring,"mu",1.1,"4 3",{top:1});
 /* heat: from below into the gas (arrow length grows with |Q|) */
 const ql=10+.26*Math.abs(Q),xq=22;
 if(Math.abs(Q)>=2){const y0=-Rb-3,y1=-Rb-3-ql;if(Q>0)S.arrow([xq,y1,0],[xq,y0,0],"orange",{w:2.6});else S.arrow([xq,y0,0],[xq,y1,0],"orange",{w:2.6});
  S.label([xq,y1,0],"heat "+(Q>0?"in":"out")+" Q = "+fx(Math.abs(Q),0)+" J",{dx:12,dy:6,a:"start",c:"orange",w:700,fs:10.5,mono:true})}
 /* work: along the rod, to the right when the gas does work */
 const wl=8+.42*Math.abs(W),xr=Lb+34;
 if(Math.abs(W)>=2){if(W>0)S.arrow([xr,0,0],[xr+wl,0,0],"blue",{w:2.6});else S.arrow([xr+wl,0,0],[xr,0,0],"blue",{w:2.6});
  S.label([xr+wl/2,0,0],"work "+(W>0?"out":"in")+" W = "+fx(Math.abs(W),0)+" J",{dx:0,dy:-Rb*1.3-4,a:"middle",c:"blue",w:700,fs:10.5,mono:true})}
 S.label([gl/2,Rg,0],"gas ΔU = "+(dU>0?"+":"")+fx(dU,0)+" J",{dx:0,dy:-Rb*1.3-4,a:"middle",c:"var(--tx)",w:700,fs:10.5,mono:true});
 return S.svg(TXT(8,148,"cutaway · dashed ring = piston at W = 0 · gas "+(hot?"orange: energy stored":"blue: energy lost"),"start","var(--mu)",500,9))});
J("firstlaw","none: a closed system energy balance (heat, work, internal energy); the model has no loads on a support");

/* label at an absolute screen position (x from a 3D point, y in svg units) */
const labAt=S=>{const O=S.P([0,0,0]);return (x3,y,t,o)=>S.label(x3,t,Object.assign({dy:y-O[1],w:700,fs:10.5},o))};

/* ===== msd: mass, spring and damper, knocked once (horizontal, no gravity) =====
   Wall (hatched) holds a dashpot (aluminium cylinder + rod) below and a steel coil spring above; both push on the blue mass.
   Still frame just after the knock: the mass is pushed in by 18 and the dashed line marks its rest position. The spring wire
   grows with k, the damper cylinder with the damping ratio, the mass block with m. The response plot below is kept. */
stackPic("msd",150,(v,r)=>{
 const m=+v.m,k=+v.k,z=+v.z,fn=Math.sqrt(k*1000/m)/TAU*1,fnh=fn*1,Amp=18,xr=40,xm=xr-Amp,cb=Math.cbrt(m/10);
 const bw=24+10*cb,bh=36+8*cb,bd=32,rd=5+6*z;
 const {S}=fit({W:300,H:150,at:[0,0,0],yaw:-20,pitch:12,d:0,line:true,nt:true},
  [[-104,-bh/2-6,-bd/2],[-104,bh/2+6,bd/2],[xr+44,bh/2+6,bd/2],[xr+44,-bh/2-6,-bd/2]],292,84,150,94,3);
 const T=labAt(S);
 S.wall([-98,0,0],[8,60,44],"damper",{zb:-100});
 S.cyl([-98,-10,0],[-94,-10,0],rd,{c:"alu",dp:"damper",zb:-200},{n:16});
 S.cyl([-94,-10,0],[-30,-10,0],rd,{c:"alu",dp:"damper",zb:-40},{n:16});
 S.cyl([-30,-10,0],[xm,-10,0],2.6,{c:"steel",dp:"damper",ds:"contact:mass",zb:-40},{n:10});
 coil(S,-94,xm,12,0,5.5,7,"steel",1.4+1.8*Math.sqrt(k/50));
 S.box([xm+bw/2,0,0],[bw,bh,bd],{c:"blue",dp:"mass",zb:20});
 S.path([[xr+bw,-bh/2-6,bd/2+.5],[xr+bw,bh/2+6,bd/2+.5]],"mu",1.1,"4 3",{top:1});
 S.arrow([xm+bw+34,0,bd/2+.5],[xm+bw+3,0,bd/2+.5],"orange",{w:2.6});
 T([xm+bw+34,0,0],50,"knock",{c:"orange",a:"start",dx:-4});
 T([xm+bw/2,0,0],50,"m = "+fx(m,1)+" kg",{c:"blue",mono:true,dx:-10});
 T([-60,0,0],52,"k = "+fx(k,1)+" kN/m",{c:"mu",mono:true,dx:-10});
 T([-62,0,0],146,"damper \u03b6 = "+fx(z,2),{c:"mu",mono:true,dx:6});
 return S.body()+TXT(150,12,"knocked once, it rings at fn = "+fx(fnh,fnh<10?2:1)+" Hz","middle","var(--blue)",700,10.5)+
  TXT(150,26,"\u03b6 = "+fx(z,2)+": "+(z<.08?"rings a long time":z<.25?"dies out in a few swings":"barely swings")+" \u00b7 peak "+fx(1/(2*z*Math.sqrt(1-z*z)),1)+"\u00d7 at fn","middle","var(--orange)",9.5)+
  TXT(150,38,"still frame just after the knock","middle","var(--mu)",8.5)},
 "none: a free mass on a spring and damper (the wall is the fixed end); no external load apart from the knock");
try{delete K3.NEW.msd.joints}catch(e){}

/* ===== torque: wrench on a bolt =====
   Hex bolt threaded into a hatched block, an aluminium box-end wrench on its head (length from r), force F at angle theta to the
   handle, drawn in the horizontal plane. Orange = the force, with its part across the handle (the part that turns it) as a
   thinner arrow; blue arc = torque T = F r sin(theta) about the bolt. Handle length is drawn as 70 + 150 (r - 0.1) (compressed from the 2D 60 + 260 (r - 0.1) so the longest wrench fits). */
stackPic("torque",150,(v,r)=>{
 const F=+v.F,rr=+v.r,th=+v.th,a=th*Math.PI/180,T=F*rr*Math.sin(a),L=70+150*(rr-.1),fl=14+30*F/400,Rr=16;
 const {S}=fit({W:300,H:150,at:[0,0,0],yaw:-10,pitch:52,d:0,line:true,nt:true},
  [[-30,0,-46],[-30,0,40],[145+34,0,-46],[145+34,0,40],[145+34,20,0]],290,112,150,76,3);
 const T0=labAt(S);
 S.wall([0,-22,0],[56,28,56],"bolt",{face:"+y",zb:-100});
 S.cyl([0,-16,0],[0,-8,0],5,{c:"iron",dp:"bolt",zb:-200},{n:14});
 S.cyl([0,-8,0],[0,0,0],5,{c:"iron",dp:"bolt",zb:-60},{n:14});
 S.cyl([0,0,0],[0,3,0],10,{c:"iron",dp:"bolt",zb:-30},{n:6});
 S.cyl([0,3,0],[0,10,0],Rr,{c:"alu",dp:"wrench",ds:"contact:bolt",zb:0},{n:16});
 S.cyl([0,10,0],[0,16,0],10,{c:"iron",dp:"bolt",zb:20},{n:6});
 S.box([(Rr+.4+L)/2,6.5,0],[L-Rr-.4,6.2,9],{c:"alu",dp:"wrench",zb:0});
 const tip=[L,10.4,0],cs=Math.cos(a),sn=Math.sin(a),Fe=[L+fl*cs,10.4,-fl*sn];
 /* components: along the handle (dashed grey), across it (dashed orange) */
 S.path([tip,[L+fl*cs,10.4,0]],"mu",1.4,"3 2",{top:1});
 S.path([[L+fl*cs,10.4,0],Fe],"orange",1.4,"3 2",{top:1});
 S.arrow(tip,Fe,"orange",{w:2.6});
 if(Math.abs(fl*sn)>5)S.arrow(tip,[L,10.4,-fl*sn],"orange",{w:1.8});
 /* torque arc about the bolt */
 const w=1.6+3.4*Math.abs(T)/240,pts=[];for(let i=0;i<=16;i++){const b=1.9+2.3*i/16;pts.push([27*Math.cos(b),17,-27*Math.sin(b)])}
 if(Math.abs(T)>.5){S.path(pts.slice(0,15),"blue",w,null,{top:1});S.arrow(pts[14],pts[16],"blue",{w,head:9})}
 /* r dimension along the handle */
 S.path([[0,2,13],[L,2,13]],"mu",.9,"3 3",{top:1});
 S.label([L/2,2,13],"r = "+fx(rr,2)+" m",{dx:0,dy:16,a:"middle",c:"mu",w:700,fs:10.5,mono:true});
 S.label([-27*0.3,17,-25],"T = "+fx(T,1)+" N\u00b7m",{dx:-18,dy:-14,a:"end",c:"blue",w:700,fs:10.5,mono:true});
 S.label(Fe,"F = "+fx(F,0)+" N",{dx:cs>=0?8:-8,dy:-8,a:cs>=0?"start":"end",c:"orange",w:700,fs:10.5,mono:true});
 if(Math.abs(fl*sn)>14)S.label([L,10.4,-fl*sn],"turns it",{dx:-8,dy:-4,a:"end",c:"orange",w:700,fs:9.5});
 return S.body()},
 "none: a wrench and its bolt (the block the bolt is threaded into holds it fixed)");
try{delete K3.NEW.torque.joints}catch(e){}

/* ===== unbal: unbalanced rotor =====
   Steel disc on a shaft through two bearings. The heavy spot (orange block, radius e) sits on top of the disc, the correction
   mass (blue block, radius rc) opposite when the Correction weight pill is On. Red arrow = the spinning force Fu = m e w^2 on the
   heavy side, green arrow = the correction's force. Off: red marks at the bearings show the shaking. Fu against rpm is kept below. */
K3.pic("unbal",(v,r)=>{
 const on=v.cw==null||+v.cw==1,U=v.m*v.e,w=TAU*v.rpm/60,Fu=U*1e-6*w*w,mc=U/v.rc,R=52,sc=R/90,rm=3+Math.sqrt(v.m)*1.1,rc=3+Math.sqrt(mc)*1.1;
 const {S}=fit({W:300,H:250,at:[0,0,0],yaw:-36,pitch:12,d:0,line:true,nt:true},
  [[-125,-R-12,-12],[-125,R+14,12],[125,R+14,12],[125,-R-12,-12]],284,124,150,94,3);
 const T=labAt(S);
 S.cyl([-125,0,0],[-5.5,0,0],5,{c:"steel",dp:"shaft",zb:-20},{n:12});
 S.cyl([5.5,0,0],[125,0,0],5,{c:"steel",dp:"shaft",zb:20},{n:12});
 S.cyl([-6,0,0],[6,0,0],R,{c:"steel",dp:"rotor"},{n:24});
 S.bearing([-92,0,0],[1,0,0],5,"shaft",{t:9});S.bearing([92,0,0],[1,0,0],5,"shaft",{t:9});
 S.cyl([6,v.e*sc,0],[16,v.e*sc,0],rm,{c:"orange",dp:"rotor",zb:30},{n:14});
 if(on)S.cyl([6,-v.rc*sc,0],[16,-v.rc*sc,0],rc,{c:"blue",dp:"rotor",zb:30},{n:14});
 const Lf=Math.max(14,Math.min(R-4,10+R*Fu/220));
 S.arrow([19,6,0],[19,6+Lf,0],"bad",{w:2.4});
 if(on)S.arrow([19,-6,0],[19,-6-Lf,0],"ok",{w:2.4});
 else[-92,92].forEach(x=>[0,1,2].forEach(i=>S.path([[x-8+i*8,-20,0],[x-5+i*8,-23,0],[x-2+i*8,-20,0]],"bad",1.3,null,{top:1})));
 T([6,v.e*sc,0],18,"heavy spot "+v.m+" g at "+v.e+" mm",{c:"orange",mono:true,dx:-6,a:"end"});
 if(on)T([6,-v.rc*sc,0],166,"correction "+fx(mc,1)+" g at "+v.rc+" mm",{c:"blue",mono:true,dx:-6,a:"end"});
 /* kept Fu against rpm */
 const x0=40,x1=280,y0=238,y1=190,Fm=U*1e-6*Math.pow(TAU*100,2),X=n=>x0+(x1-x0)*n/6000,Y=F=>y0-(y0-y1)*F/Fm;
 let p="";for(let n=0;n<=6000;n+=150)p+=(n?"L":"M")+X(n).toFixed(1)+" "+Y(U*1e-6*Math.pow(TAU*n/60,2)).toFixed(1);
 const g=`<g data-line="skip"><path d="M${x0} ${y1-4}V${y0}H${x1}" style="fill:none;stroke:var(--line);stroke-width:1"/><path d="${p}" style="fill:none;stroke:var(--bad);stroke-width:1.8"/><circle cx="${X(v.rpm).toFixed(1)}" cy="${Y(Fu).toFixed(1)}" r="3.5" style="fill:var(--bad)"/>`+
  TXT(x0-4,y1+3,fx(Fm,0),"end","var(--mu)",9)+TXT(x0-4,y0+3,"0","end","var(--mu)",9)+TXT(x1,y0+12,"rpm 6,000","end","var(--mu)",9)+TXT(x0+4,y1-8,"Fu (N)","start","var(--mu)",9)+`</g>`;
 return S.svg(g+TXT(150,12,on?"balanced: the two forces cancel, it runs still":fx(Fu,1)+" N spins with it: the rotor shakes","middle",on?"var(--ok)":"var(--bad)",10.5)+TXT(150,180,"red: heavy spot and its force \u00b7 green: correction","middle","var(--mu)",9))});
})();
