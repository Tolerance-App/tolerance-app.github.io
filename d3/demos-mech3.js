/* d3/demos-mech3.js: line-style pictures, wave 4 (2026-12-11), gated and repaired in wave 5 (2026-12-13).
   See docs/LINE_STYLE.md, docs/LINE_WAVE4.md and docs/LINE_WAVE5.md
   slab      Heat conduction through a wall: hot plate | wall in its material | cold plate, heat arrows (width grows with Q).
   msd       Mass on spring and damper (horizontal), knocked once (rest position dashed); the response plot is kept.
   unbal     Rotor on two bearings, heavy spot and correction mass, force arrows; Fu-vs-rpm curve kept below.
   torque    Wrench on a bolt, seen from the front: force F at angle theta, its turning part, the torque arc; the plot is kept.
   fits      Hole and shaft cut open, loosest and tightest fit side by side; the tolerance band diagram is kept.
   firstlaw  Closed gas system: heat Q in, work W out through the piston, gas tint = change in internal energy.
   Helpers here (could move to the kit): fit (scale a scene to fill a frame), stackPic (picture above a kept spec plot), coil,
   hatchZ (hatching with a set paint order). */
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
 const ICON='<g data-k3m="1"></g>';   /* b404: the grey turn mark is gone (d3/kit.js "turning is shown") */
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
   The wall in its material is the big part: its thickness follows L (16 + L/200*110, as the 2D picture) and its face grows
   with the area A. A thin orange plate marks the hot face and a thin blue plate the cold face (accents only). Orange arrows
   are the heat flow from hot to cold; their width grows with log of the heat rate (as in 2D). */
K3.pic("slab",(v,r)=>{
 const k=+v.k,A=+v.A,dT=+v.dT,L=+v.L,Q=k*A*dT/(L/1000);
 const mat=k<.1?["Foam","brass"]:k<2?["Brick","copper"]:k<50?["Stainless steel","steel"]:["Aluminum","alu"];
 const w=16+L/200*110,sd=20+10*Math.sqrt(A),pw=6,ps=sd+6,aw=Math.max(1.4,Math.min(5.5,.6+Math.log10(Math.max(Q,1))*1.1));
 const H=144;
 const S=K3.scene({W:300,H,s:1.6,at:[0,0,0],yaw:-14,pitch:12,d:0,cx:150,cy:66,line:true,nt:true});
 S.box([-w/2-pw/2,0,0],[pw,ps,ps],{c:"orange",ds:"contact:wall",zb:-200});
 S.box([0,0,0],[w,sd,sd],{c:mat[1],dp:"wall",zb:0});
 S.box([w/2+pw/2,0,0],[pw,ps,ps],{c:"blue",ds:"contact:wall",zb:200});
 const zf=ps/2+.6,ar=[-sd*.28,0,sd*.28];
 ar.forEach(y=>S.arrow([-w/2-pw-12,y,zf],[w/2+pw+13,y,zf],"orange",{flow:aw,head:7+aw*.5}));
 const O=S.P([0,0,0]),at=(x,yy,t,o)=>S.label([x,0,0],t,Object.assign({dy:yy-O[1],w:700,fs:10.5},o));
 at(-w/2-pw,14,"Hot side +"+fx(dT,0)+" K",{c:"orange",mono:true,dx:2,a:"end"});
 at(w/2+pw,14,"Cold side",{c:"blue",dx:-2,a:"start"});
 at(0,H-22,mat[0]+" \u00b7 L "+fx(L,0)+" mm",{c:"mu",mono:true});
 const plot=String(r.svg).replace(/^<svg class="scene25"[\s\S]*?<\/svg>/,"");
 return S.svg(TXT(8,H-6,"arrow width grows with the heat rate Q̇","start","var(--mu)",500,9))+plot});

/* ===== firstlaw: heat, work and energy for a closed gas system =====
   Horizontal cylinder cut open: steel half-shell, iron end cap and piston, a rod of fixed length that moves with the piston. The gas (a tinted block) is the
   system. Orange arrow = heat Q (into the gas from below, out of it when Q < 0); blue arrow = work W done by the gas on the
   piston (left into the rod when W < 0). The piston sits at 80 + 0.45 W (px of gas length), the dashed ring marks W = 0.
   The gas is orange when dU = Q - W >= 0 (energy stored), blue when it falls. */
K3.pic("firstlaw",(v,r)=>{
 const Q=+v.Q,W=+v.W,dU=Q-W,Rb=26,Rg=25.4,Lb=150,gl=80+.45*W,gl0=80,hot=dU>=0;
 const {S}=fit({W:320,H:154,at:[0,0,0],yaw:-14,pitch:10,d:0,line:true,nt:true},
  [[-8,-Rb-40,0],[-8,Rb+8,0],[236,Rb+8,0],[236,-Rb-40,0]],304,116,160,72,3);
 const hp=(rr,xa,xb,m)=>S.surf((u,t)=>{const a=t*Math.PI;return [xa+(xb-xa)*u,rr*Math.cos(a),-rr*Math.sin(a)]},1,36,m);
 hp(Rb,0,Lb,{c:"steel",ds:"contact:gas",zb:-30});
 S.poly([[.5,-Rg+2.2,0],[gl-.3,-Rg+2.2,0],[gl-.3,Rg-2.2,0],[.5,Rg-2.2,0]],{c:hot?"orange":"blue",dp:"gas",role:Math.round(Math.min(42,10+.2*Math.abs(dU))),zb:-2});
 S.cyl([-7,0,0],[0,0,0],Rb+3,{c:"iron",ds:"contact:gas",zb:-60},{n:16});
 S.cyl([gl,0,0],[gl+9,0,0],Rg+.2,{c:"iron",ds:"contact:gas",zb:30},{n:16});
 S.cyl([gl+8.8,0,0],[gl+69,0,0],3.2,{c:"steel",zb:40},{n:10});   /* the rod keeps its length and moves with the piston */
 const ring=[];for(let i=0;i<=18;i++){const a=i/18*TAU;ring.push([gl0,Rg*Math.cos(a),Rg*Math.sin(a)])}S.path(ring,"mu",1.1,"4 3",{top:1});
 /* heat: from below into the gas (arrow length grows with |Q|) */
 const ql=10+.26*Math.abs(Q),xq=22;
 if(Math.abs(Q)>=2){const y0=-Rb-3,y1=-Rb-3-ql;if(Q>0)S.arrow([xq,y1,0],[xq,y0,0],"orange",{w:2.6});else S.arrow([xq,y0,0],[xq,y1,0],"orange",{w:2.6});
  S.label([xq,y1,0],"heat "+(Q>0?"in":"out")+" Q = "+fx(Math.abs(Q),0)+" J",{dx:12,dy:6,a:"start",c:"orange",w:700,fs:10.5,mono:true})}
 /* work: along the rod, to the right when the gas does work */
 const wl=8+.3*Math.abs(W),xr=gl+73;
 if(Math.abs(W)>=2){if(W>0)S.arrow([xr,0,0],[xr+wl,0,0],"blue",{w:2.6});else S.arrow([xr+wl,0,0],[xr,0,0],"blue",{w:2.6});
  S.label([xr+wl,0,0],"work "+(W>0?"out":"in")+" W = "+fx(Math.abs(W),0)+" J",{dx:26,dy:-Rb*1.3-4,a:"end",c:"blue",w:700,fs:10.5,mono:true})}
 S.label([gl/2,Rg,0],"gas ΔU = "+(dU>0?"+":"")+fx(dU,0)+" J",{dx:0,dy:-Rb*1.3-4,a:"middle",c:"var(--tx)",w:700,fs:10.5,mono:true});
 return S.svg(TXT(8,148,"cutaway · dashed ring = piston at W = 0 · gas "+(hot?"orange: energy stored":"blue: energy lost"),"start","var(--mu)",500,9))});
J("firstlaw","none: a closed system energy balance (heat, work, internal energy); the model has no loads on a support");

/* label at an absolute screen position (x from a 3D point, y in svg units) */
/* a real subscript in a picture label of size fs (docs/LINE_STYLE.md "Lab notation standard") */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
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
 return S.body()+TXT(150,12,"knocked once, it rings at "+sb("f","n",10.5," = "+fx(fnh,fnh<10?2:1)+" Hz"),"middle","var(--blue)",700,10.5)+
  TXT(150,26,"\u03b6 = "+fx(z,2)+": "+(z<.08?"rings a long time":z<.25?"dies out in a few swings":"barely swings")+" \u00b7 peak "+fx(1/(2*z*Math.sqrt(1-z*z)),1)+"\u00d7 at "+sb("f","n",9.5),"middle","var(--orange)",9.5)+
  TXT(150,38,"still frame just after the knock \u00b7 dashed line: rest position","middle","var(--mu)",500,8.5)},
 "none: a free mass on a spring and damper (the wall is the fixed end); no external load apart from the knock");
try{delete K3.NEW.msd.joints}catch(e){}

/* ===== torque: wrench on a bolt =====
   Seen from the front: a hex bolt threaded into a hatched block (bolt axis toward the viewer), an aluminium box-end wrench on
   its head (length from r), force F at angle theta to the handle, in the plane of the wrench so the angle reads true.
   Orange = the force, with its part across the handle (the part that turns it) as a thinner arrow; blue arc = torque
   T = F r sin(theta) about the bolt. Handle length is drawn as 74 + 136 (r - 0.1) (compressed from the 2D 60 + 260 (r - 0.1)
   so the longest wrench fits). */
stackPic("torque",150,(v,r)=>{
 const F=+v.F,rr=+v.r,th=+v.th,a=th*Math.PI/180,T=F*rr*Math.sin(a),L=74+136*(rr-.1),fl=14+32*F/400,Rr=15;
 const {S}=fit({W:300,H:150,at:[0,0,0],yaw:-24,pitch:14,d:0,line:true,nt:true},
  [[-55,-55,-30],[-55,48,12],[142+46,-55,12],[142+46,48,12]],290,122,150,82,3);
 S.wall([0,0,-14],[32,32,12],"bolt",{face:"+z",zb:-100,step:8,nw:1});   /* nw: no world word (new drawing): the label-tidy layers move F after the kit places a word, onto its leader at some angles */   /* b392: a thinner block (was 22 deep), so the torque curl clears its far right edge */
 S.cyl([0,0,-16],[0,0,-8],5,{c:"iron",dp:"bolt",zb:-200},{n:10});
 S.cyl([0,0,-8],[0,0,0],5,{c:"iron",dp:"bolt",zb:-60},{n:10});
 S.cyl([0,0,0],[0,0,3],10.5,{c:"iron",dp:"bolt",zb:-30},{n:12});
 /* box-end wrench: a ring round the hex head (the head stands just proud of the ring) and a flat handle */
 S.cyl([0,0,3],[0,0,10],Rr,{c:"alu",dp:"wrench",ds:"contact:bolt",zb:0},{n:14});
 S.cyl([0,0,10],[0,0,12.5],9.5,{c:"iron",dp:"bolt",zb:20},{n:6,hex:1});
 S.box([(Rr-1+L)/2,0,6.5],[L-Rr+1,9,5],{c:"alu",dp:"wrench",zb:-2});
 const zf=10.4,tip=[L,0,zf],cs=Math.cos(a),sn=Math.sin(a),Fe=[L+fl*cs,fl*sn,zf];
 /* components: along the handle (dashed grey), across it (dashed orange) */
 S.path([tip,[L+fl*cs,0,zf]],"mu",1.4,"3 2",{top:1});
 S.path([[L+fl*cs,0,zf],Fe],"orange",1.4,"3 2",{top:1});
 S.arrow(tip,Fe,"orange",{w:2.6});
 if(Math.abs(fl*sn)>5)S.arrow(tip,[L,fl*sn,zf],"orange",{w:1.8});
 /* torque arc about the bolt (counterclockwise for a push that lifts the handle end) */
 /* b392: the kit's curl; the head end advances with |T| over the sliders' own range (before, the stroke got thicker) */
 const RC=53;   /* b392 curl clearance: outside the whole block (corners 31 from the axis, far right edge further); at 26 the ring ran along its edges */
 if(Math.abs(T)>.5)S.curl([0,0,17],[0,0,1],RC,{col:"blue",v,val:q=>Math.abs(q.F*q.r*Math.sin(q.th*Math.PI/180)),from:[RC*Math.cos(1.9),RC*Math.sin(1.9),17]});
 /* r dimension under the handle, from the bolt axis to the point where F acts */
 const yd=-15;
 S.path([[0,yd,zf],[L,yd,zf]],"mu",.9,"3 3",{top:1});
 S.path([[0,yd-3,zf],[0,yd+3,zf]],"mu",.9,null,{top:1});S.path([[L,yd-3,zf],[L,-5.5,zf]],"mu",.9,null,{top:1});
 S.label([Math.max(L/2-28,40),yd,zf],"r = "+fx(rr,2)+" m",{dx:0,dy:14,a:"start",c:"mu",w:700,fs:10.5,mono:true});
 const up=sn>.3;
 if(cs<0&&Math.abs(sn)<.3)S.label([(tip[0]+Fe[0])/2,(tip[1]+Fe[1])/2,zf],"F = "+fx(F,0)+" N",{dx:0,dy:-11,a:"middle",c:"orange",w:700,fs:10.5,mono:true});/* b352: a push back along the handle (about 180 deg): label above the middle of its arrow */
 else S.label(Fe,"F = "+fx(F,0)+" N",{dx:cs>=0?8:-8,dy:up?-5:cs>=0?4:-12,a:cs>=0?"start":"end",c:"orange",w:700,fs:10.5,mono:true});
 if(Math.abs(fl*sn)>14)S.label([L,fl*sn,zf],"turns it",{dx:cs>=0?-7:7,dy:-2,a:cs>=0?"end":"start",c:"orange",w:700,fs:9.5});
 /* b403: the curl as short straight steps (each under 2 px, so it looks the same): as ~150 cubic pieces, the label-tidy layers
    (v257/v259) sampled it point by point and a redraw at F = 400 N took 60-85 ms */
 const N="(-?[\\d.]+)",CS=new RegExp(["C"+N,N,N,N,N,N].join(" "),"g");
 return S.body().replace(/(data-arw="c"[^>]*? d=")([^"]+)"/g,(m,a,d)=>/^[MCL\d .\-]+$/.test(d)?a+d.replace(CS,"L$5 $6")+'"':m)+TXT(8,14,"T = "+fx(T,1)+" N\u00b7m","start","var(--blue)",700,11)},
 "none: a wrench and its bolt (the block the bolt is threaded into holds it fixed)");
try{delete K3.NEW.torque.joints}catch(e){}

/* ===== fits: hole and shaft fit (basic-hole system) =====
   Two assemblies cut open at the mid-plane: an iron housing (hatched cut faces, the bore wall shows in the gap) with a steel
   shaft in its bore. Left = loosest (biggest hole, smallest shaft), right = tightest. As in the 2D picture the bore is drawn
   at one size and the whole clearance goes into the shaft width (0.45 px per micrometre on the diameter, hugely enlarged).
   Blue edge = the hole, orange edge = the shaft (the colours of the two tolerance bands below); a green bar marks a gap, a
   red bar an overlap. The tolerance band diagram of the 2D picture is kept underneath.
   Helper here: hatchZ (45 degree hatch whose paint order can be set, so a part in front of the cut face covers it). */
function hatchZ(S,p0,du,dv,step,zb){const V=K3.v,A=V.len(du),B=V.len(dv),ua=V.norm(du),vb=V.norm(dv);
 for(let k=-B+step/2;k<A;k+=step){const b0=Math.max(0,-k),b1=Math.min(B,A-k);if(b1-b0<1e-6)continue;
  S.line(V.add(p0,V.add(V.mul(ua,k+b0),V.mul(vb,b0))),V.add(p0,V.add(V.mul(ua,k+b1),V.mul(vb,b1))),"mu",.8,null,{zb})}}
K3.pic("fits",(v,r)=>{
 const th=+v.th,es=+v.es,ts=+v.ts,ei=es-ts,cmax=th-ei,cmin=-es,type=cmin>=0?"Clearance":cmax<=0?"Interference":"Transition";
 const z=214,kk=Math.min(1.4,62/Math.max(1,-ei)),Y=u=>z-u*kk,Ht=290,sg=n=>String(n).replace("-","\u2212");
 const B=58,k=.45,Wd=116,hh=50,D=42,ext=10,hs=hh+2*ext,N=12;
 const one=(cx,c)=>{
  const S=K3.scene({W:300,H:Ht,s:1,at:[0,0,0],yaw:-18,pitch:20,d:0,cx,cy:68,line:true,nt:true}),w=B-c*k;
  /* housing: one solid, the profile (seen from above) is a block with a half-round notch, extruded along the bore axis */
  const P=[[-Wd/2,0],[-Wd/2,-D],[Wd/2,-D],[Wd/2,0],[B/2,0]];
  for(let i=1;i<N;i++){const t=i/N*Math.PI;P.push([B/2*Math.cos(t),-B/2*Math.sin(t)])}P.push([-B/2,0]);
  S.extrude(P,hh,{c:"iron",tf:K3.tf([0,0,0],90,0,0),zb:-300,ew:.9});
  [-1,1].forEach(s=>{const x0=s<0?-Wd/2:B/2;if(S.ex)S.hatch([x0,-hh/2,.05],[(Wd-B)/2,0,0],[0,hh,0],"mu",8,{cut:1,hx:[0,1,0]});else hatchZ(S,[x0,-hh/2,.05],[(Wd-B)/2,0,0],[0,hh,0],8,-150);   /* new drawing: section lining on the housing's cut faces (the shaft, cut along its length, stays plain) */
   S.line([s*B/2,-hh/2,.06],[s*B/2,hh/2,.06],"blue",1.5,null,{zb:-140})});
  /* shaft, cut at the same plane: its flat cut face and the half-round top end */
  S.poly([[-w/2,-hs/2,.1],[w/2,-hs/2,.1],[w/2,hs/2,.1],[-w/2,hs/2,.1]],{c:"steel",zb:0,role:36});
  const cap=[];for(let i=0;i<=N;i++){const t=i/N*Math.PI;cap.push([w/2*Math.cos(t),hs/2,.1-w/2*Math.sin(t)])}
  S.poly(cap,{c:"steel",zb:0,role:44});   /* 36 and 44: steel tints the colour check reads as steel in both themes */
  [-1,1].forEach(s=>{S.line([s*w/2,-hs/2,.3],[s*w/2,hs/2,.3],"orange",1.5,null,{zb:100});
   if(c<0)S.line([s*B/2,-hh/2,.3],[s*B/2,hh/2,.3],"blue",1.2,"3 2.5",{zb:100});
   const g=Math.abs(c)*k/2,i=Math.min(1.5,g/2),a=Math.min(B,w)/2+i,b=Math.max(B,w)/2-i;
   if(c)S.line([s*a,0,.4],[s*b,0,.4],c>0?"ok":"bad",3.4,null,{top:1})});
  return S};
 const S1=one(69,cmax),S2=one(219,cmin);
 const pan=(x,t1,t2,c)=>TXT(x,11,t1,"middle","var(--tx)",600,10)+TXT(x,123,c>=0?"gap "+c+" \u00b5m":"overlap "+(-c)+" \u00b5m","middle",c>=0?"var(--ok)":"var(--bad)",700,10.5)+TXT(x,134,t2,"middle","var(--mu)",500,9);
 let g=pan(75,"loosest","big hole, small shaft",cmax)+pan(225,"tightest","small hole, big shaft",cmin);
 g+=TXT(150,148,type+" fit \u00b7 cut open, gaps drawn hugely enlarged","middle",type=="Clearance"?"var(--ok)":type=="Interference"?"var(--bad)":"var(--orange)",600,10);
 /* kept: the tolerance band diagram, named edges */
 let b=`<path d="M10 ${z}H290" style="fill:none;stroke:var(--fa);stroke-width:1.2"/>`+TXT(12,z+12,"basic size","start","var(--mu)",500,9);
 b+=`<rect x="70" y="${Y(th).toFixed(1)}" width="70" height="${(th*kk).toFixed(1)}" style="fill:color-mix(in srgb,var(--blue) 22%,transparent);stroke:var(--blue);stroke-width:1.4"/>`+TXT(105,Y(th)-5,"hole 0 to +"+th,"middle","var(--blue)",600,9.5);
 b+=`<rect x="160" y="${Y(es).toFixed(1)}" width="70" height="${(ts*kk).toFixed(1)}" style="fill:color-mix(in srgb,var(--orange) 22%,transparent);stroke:var(--orange);stroke-width:1.4"/>`+TXT(195,Math.min(Y(es),z)-5,"shaft "+sg(ei)+" to "+(es>0?"+":"")+sg(es),"middle","var(--orange)",600,9.5);
 b+=TXT(268,z+12,"\u00b5m","end","var(--mu)",500,9);
 return S1.svg(S2.body()+g+`<g data-line="skip">${b}</g>`)});
try{K3.NEW.fits.run.p121=1}catch(e){}
J("fits","none: a fit is a size comparison (gap or overlap between hole and shaft, drawn enlarged); the model has no loads or supports");

/* ===== unbal: unbalanced rotor =====
   Steel disc on a shaft through two bearing rings. The heavy spot (orange mass, radius e) sits at the top of the disc, the
   correction mass (blue, radius rc) opposite when the Correction weight pill is On. Red arrow = the spinning force
   Fu = m e w^2 on the heavy side, green arrow = the correction's force. Off: red marks at the bearings show the shaking.
   A mass is drawn no closer to the shaft than its own radius allows, and no bigger than 13 px. Fu against rpm is kept below.
   Paint order is set piece by piece along the shaft (far end first): the shaft is cut at the bearings and the disc. */
K3.pic("unbal",(v,r)=>{
 const on=v.cw==null||+v.cw==1,U=v.m*v.e,w=TAU*v.rpm/60,Fu=U*1e-6*w*w,mc=U/v.rc,R=52,sc=R/90,rs=5,xb=72,xe=104;
 const rm=Math.min(13,3+Math.sqrt(v.m)*1.1),rc=Math.min(13,3+Math.sqrt(mc)*1.1),ym=Math.max(v.e*sc,rs+rm+4),yc=Math.max(v.rc*sc,rs+rc+4);
 const S=K3.scene({W:300,H:260,s:1.06,at:[0,0,0],yaw:-36,pitch:12,d:0,cx:150,cy:99,line:true,nt:true});
 const sh=(x0,x1,zb)=>S.cyl([x0,0,0],[x1,0,0],rs,{c:"steel",dp:"shaft",zb},{n:12});
 const brg=(x,zb)=>S.cyl([x-4.5,0,0],[x+4.5,0,0],rs*1.9,{c:"iron",ds:"bearing:shaft",ew:.9,zb},{n:18});
 sh(-xe,-xb-4,-600);brg(-xb,-400);sh(-xb+4,-5.5,-200);
 S.cyl([-6,0,0],[6,0,0],R,{c:"steel",dp:"rotor",zb:0},{n:24});
 S.cyl([6,ym,0],[15,ym,0],rm,{c:"orange",dp:"rotor",zb:200},{n:14});
 if(on)S.cyl([6,-yc,0],[15,-yc,0],rc,{c:"blue",dp:"rotor",zb:200},{n:14});
 sh(5.5,xb-4,400);brg(xb,600);sh(xb+4,xe,800);
 const Lf=Math.max(14,Math.min(R-4,10+R*Fu/220));
 S.arrow([19,6,0],[19,6+Lf,0],"bad",{w:2.4});
 if(on)S.arrow([19,-6,0],[19,-6-Lf,0],"ok",{w:2.4});
 else[-xb,xb].forEach(x=>[0,1,2].forEach(i=>S.path([[x-8+i*8,-18,0],[x-5+i*8,-21,0],[x-2+i*8,-18,0]],"bad",1.3,null,{top:1})));
 /* kept Fu against rpm */
 const x0=40,x1=262,y0=246,y1=206,Fm=U*1e-6*Math.pow(TAU*100,2),X=n=>x0+(x1-x0)*n/6000,Y=F=>y0-(y0-y1)*F/Fm;
 let p="";for(let n=0;n<=6000;n+=150)p+=(n?"L":"M")+X(n).toFixed(1)+" "+Y(U*1e-6*Math.pow(TAU*n/60,2)).toFixed(1);
 const g=`<g data-line="skip"><path d="M${x0} ${y1-4}V${y0}H${x1}" style="fill:none;stroke:var(--line);stroke-width:1"/><path d="${p}" style="fill:none;stroke:var(--bad);stroke-width:1.8"/><circle cx="${X(v.rpm).toFixed(1)}" cy="${Y(Fu).toFixed(1)}" r="3.5" style="fill:var(--bad)"/>`+
  TXT(x0-4,y1+3,fx(Fm,0),"end","var(--mu)",500,9)+TXT(x0-4,y0+3,"0","end","var(--mu)",500,9)+TXT(x1,y0+12,"rpm 6,000","end","var(--mu)",500,9)+TXT(x0+4,y1-8,"Fu (N)","start","var(--mu)",500,9)+`</g>`;
 const fu=fx(Fu,Fu<1?2:1),head=on?"balanced: "+fx(mc,mc<10?1:0)+" g at "+v.rc+" mm cancels "+fu+" N":fu+" N spins with it: "+(Fu<2?"barely shakes":Fu<50?"the rotor shakes":"the rotor shakes hard");
 return S.svg(g+TXT(150,12,head,"middle",on?"var(--ok)":"var(--bad)",600,10.5)+
  TXT(150,31,"heavy spot "+v.m+" g at "+v.e+" mm","middle","var(--orange)",700,10)+
  (on?TXT(150,172,"correction "+fx(mc,1)+" g at "+v.rc+" mm","middle","var(--blue)",700,10):"")+
  TXT(150,185,"red arrow: the heavy spot's spinning force"+(on?" \u00b7 green: the correction's":""),"middle","var(--mu)",500,9))});
try{K3.NEW.unbal.run.p121=1}catch(e){}
})();
