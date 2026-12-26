/* d3/demos-phys4.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   ph-inertia  Four shapes of the same mass spinning about their centre: masses on a light rod, hoop, disk, sphere.
   ph-tank     Open tank cut in half: liquid as a flat tinted surface and cut face, probe with pressure arrows, p bar kept.
   ph-buoy     A 20 cm cube floating or resting in a cut tank; W, B and the floor force as arrows.
   ph-pipe     Half-pipe cutaway that narrows (and can rise): streamlines, moving dots, standpipes for p1 and p2.
   ph-expand   Bridge deck fixed in the left abutment, 60 mm gap at the right; the growth is an orange segment (exaggerated).
   ph-piston   Cutaway cylinder with the piston at the gas length; Q and W arrows, energy bars kept. */
(function(){
"use strict";
if(typeof K3!="object")return;
const g=9.8,TAU=6.2832;
const fx=(x,d)=>{d=d==null?1:d;return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace("-","−")};
const sg=(x,d)=>(x>0?"+":"")+fx(x,d);
const tx=(x,y,s,o)=>{o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" style="font-size:${o.fs||10}px;${o.c?"fill:"+o.c+";":""}${o.w?"font-weight:"+o.w+";":""}${o.mono?"font-family:'JetBrains Mono',monospace;":""}stroke:none">${s}</text>`};
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
/* helper (kit candidate, copied from demos-mom2.js): measure at scale 1, then build at the scale that fits (mw x mh px) centred on (tx,ty) */
function fit(opt,pts,mw,mh,tx0,ty0,smax){
 const S0=K3.scene(Object.assign({W:300,H:200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:300,H:200},opt,{s,cx:tx0-s*(x0+x1)/2,cy:ty0-s*(y0+y1)/2}))}}
/* open vessel cut in half at z=0 (kit candidate): back slab, U-shaped wall+base extrusion whose front face is the cut, flat tinted
   liquid cut face (poly, optionally with a hole notch) and flat tinted surface. y=0 is the liquid surface.
   o:{tl,tr,bl,br (inner x at the surface and at the floor), bot (floor y, <0), D (depth), liq (colour), cut (points), surf (points [x,z])} */
function vessel(S,o){
 const D=o.D||70,t=4,wt=o.wt||5,over=o.over==null?12:o.over,bot=o.bot,tl=o.tl,tr=o.tr,bl=o.bl,br=o.br;
 const xl=y=>tl+(bl-tl)*(-y)/(-bot),xr=y=>tr+(br-tr)*(-y)/(-bot),wc=o.wc||"alu";
 const sil=[[xl(over)-wt,over],[xr(over)+wt,over],[br+wt,bot-wt],[bl-wt,bot-wt]];
 S.extrude(sil,t,{c:wc,tf:K3.tf([0,0,-D+t/2]),ew:.9,zb:-3});
 const U=[[xl(over)-wt,over],[xl(over),over],[bl,bot],[br,bot],[xr(over),over],[xr(over)+wt,over],[br+wt,bot-wt],[bl-wt,bot-wt]];
 S.extrude(U,D-t,{c:wc,tf:K3.tf([0,0,(-D+t)/2]),ew:.9});
 if(S.ex)S.poly(U.map(p=>[p[0],p[1],0]),{c:wc,ew:.9,cut:1});   /* new drawing: section lining on the wall's cut face (the U's front face, drawn again over it) */
 const lc=o.liq||"blue";
 if(o.cut!==0)S.poly((o.cut||[[tl,0],[tr,0],[br,bot],[bl,bot]]).map(p=>[p[0],p[1],0]),{c:lc,role:21,ew:.9});/* cut:0 = no front face */
 if(o.surf!==0)S.poly((o.surf||[[tl,-D+t],[tr,-D+t],[tr,0],[tl,0]]).map(p=>[p[0],0,p[1]]),{c:lc,role:30,zb:-8});/* surf:0 = no top plane (ph-buoy draws the waterline instead) */
 return S}

/* ---------- ph-inertia ---------- */
const SHN=["Two masses on a light rod","Hoop","Disk","Solid sphere"],SHF=["I = Mr²","I = Mr²","I = ½Mr²","I = ⅖Mr²"];
K3.pic("ph-inertia",(v,r)=>{try{
 const k=+v.sh||0,a=v.w*v.t*.25,ca=Math.cos(a),sa=Math.sin(a);
 /* one fixed scale (s=30 px per unit) so the axle never changes size or place; only the radius (r) moves the rim and only M sizes the masses */
 const s=30,pxR=k==3?30+(v.r-.1)*115:46+(v.r-.1)*100,Rw=pxR/s;
 const rm=Math.min(Rw*.5,.3+.045*v.M),tb=Math.min(Rw*.3,.11+.02*v.M),th=Math.min(Rw*.5,.7+.06*v.M);
 const S=K3.scene({W:300,H:214,s,cx:150,cy:108,at:[0,0,0],yaw:-20,pitch:k==3?28:42,d:0,line:true,nt:true});
 const zf=k==0?rm:k==1?tb:k==2?th/2:Rw,ax=.18;
 const body={c:"blue",dp:"body",role:30},sh={c:"steel",dp:"body",ew:.9};
 if(k==0){
  const e=[Rw*ca,Rw*sa,0];
  {const q=Math.max(0,(Rw-rm*.97)/Rw);/* each half stops inside its mass, so the rod never pierces a sphere */[-1,1].forEach(o=>S.cyl([0,0,0],[o*e[0]*q,o*e[1]*q,0],ax*.8,sh,{n:24}))}
  [-1,1].forEach(q=>S.sphere([q*e[0],q*e[1],0],rm,body,14));
  S.cyl([0,0,.17],[0,0,1.7],ax*.8,Object.assign({zb:6},sh),{n:10});S.cyl([0,0,-1.7],[0,0,-.17],ax*.8,Object.assign({zb:-6},sh),{n:10});
 }else if(k==1){
  const N=36,P=[...Array(N+1)].map((_,i)=>[Rw*Math.cos(i/N*TAU),Rw*Math.sin(i/N*TAU),0]);
  for(let i=0;i<N;i+=6)S.tube(P.slice(i,i+7),tb/2,body,8);
  [0,Math.PI].forEach(o=>S.cyl([0,0,0],[(Rw-tb/2)*Math.cos(a+o),(Rw-tb/2)*Math.sin(a+o),0],ax*.6,sh,{n:8}));
  S.cyl([0,0,.13],[0,0,1.7],ax*.8,Object.assign({zb:6},sh),{n:10});S.cyl([0,0,-1.7],[0,0,-.13],ax*.8,Object.assign({zb:-6},sh),{n:10});
 }else if(k==2){
  S.cyl([0,0,-th/2],[0,0,th/2],Rw,body,{n:28});
  S.cyl([0,0,th/2],[0,0,th/2+1.5],ax,sh,{n:10});S.cyl([0,0,-th/2-1.5],[0,0,-th/2],ax,sh,{n:10});
 }else{
  S.sphere([0,0,0],Rw,{c:"blue",dp:"body"},16);
  S.cyl([0,0,Rw-.05],[0,0,Rw+1.5],ax,sh,{n:10});
 }
 /* spin marker (orange) */
 if(k==2)S.line([0,0,th/2],[Rw*ca,Rw*sa,th/2],"orange",2.2,null,{top:true});
 else if(k==1)S.dot([Rw*ca,Rw*sa,0],4.2,"orange");
 else if(k==3){const c4=Math.cos(.7),s4=Math.sin(.7);S.dot([Rw*c4*ca,Rw*c4*sa,Rw*s4],4.2,"orange")}
 /* r: dashed radius, fixed */
 S.line([0,0,zf],[Rw,0,zf],"orange",1.3,"3 3",{top:true});
 /* omega arc, static, around the axle on the front */
 if(v.w>0){S.curl([0,0,zf+.1],[0,0,1],.55,{v,val:q=>+q.w});   /* b392: the kit's curl; the head end advances with ω */
  }

 return S.svg(`<g data-line="skip">${tx(4,12,SHN[k]+(v.w?" · slow-mo":""),{a:"start",c:"var(--mu)",w:700})}${tx(296,12,SHF[k],{a:"end",fs:11,w:700,mono:1,c:"var(--orange)"})}${tx(4,208,"M = "+fx(v.M,1)+" kg",{a:"start",mono:1,w:700,c:"var(--blue)"})}${tx(100,208,"r = "+fx(v.r,2)+" m",{a:"start",mono:1,w:700,c:"var(--orange)"})}${v.w>0?tx(268,208,"ω = "+v.w+" rad/s",{a:"end",mono:1,w:700,c:"var(--orange)"}):""}</g>`)}catch(e){return ""}});
J("ph-inertia","none: a body spinning freely about its own centre; the model has only mass, radius and speed, with no supports or loads (the axle and light spokes are drawn only to hold the spinning mass)");

/* ---------- ph-tank ---------- */
const LIQ=[["Water",1000],["Seawater",1025],["Mercury",13600]],LCOL=["blue","blue","steel"];
const SHP=[[70,120,70,120],[20,170,20,170],[20,170,70,120]];
K3.pic("ph-tank",(v,r)=>{try{
 const li=+v.lq||0,rho=LIQ[li][1],sp=SHP[+v.sh||0],tl=sp[0],tr=sp[1],bl=sp[2],br=sp[3],pg=rho*g*v.h/1000,pmax=rho*g*2/1000,P0=101.3,X=x=>x-95;
 const D=70,bot=-120;
 const F=fit({at:[0,0,0],yaw:-20,pitch:18,d:0,line:true,nt:true},[[X(14),18,0],[X(176),18,0],[X(176),bot-6,0],[X(14),bot-6,0],[X(14),18,-D],[X(176),18,-D],[X(176),bot-6,-D]],188,170,118,98,2),S=F.S,s=F.s;
 vessel(S,{tl:X(tl),tr:X(tr),bl:X(bl),br:X(br),bot,D,liq:LCOL[li]});
 for(let x=tl+14;x<tr-6;x+=32)S.arrow([X(x),16,0],[X(x),3,0],"mu",{tick:1});
 const py=-v.h*60,L=5+16*pg/pmax,xd=X(Math.min(tl,bl)-12);
 S.line([xd,0,0],[xd,py,0],"orange",1.3);S.line([xd-3,0,0],[xd+3,0,0],"orange",1.3);S.line([xd-3,py,0],[xd+3,py,0],"orange",1.3);
 if(v.h>0){S.line([xd,py,0],[0,py,0],"orange",.9,"2 2");
  [[0,-1],[0,1],[-1,0],[1,0]].forEach(d=>S.arrow([d[0]*(L+6),py+d[1]*(L+6),0],[d[0]*6,py+d[1]*6,0],"orange"));
  S.label([xd,py/2,0],"h",{dx:-11,dy:4,c:"orange",w:700,mono:true})}
 S.dot([0,py,0],4,"orange");
 const yb=S.P([0,bot,0])[1]-2,Hb=100,pm=P0+pmax,bh=p=>p/pm*Hb,bx=252,bw=22;
 const bar=`<g data-line="skip"><rect x="${bx}" y="${(yb-bh(P0+pg)).toFixed(1)}" width="${bw}" height="${bh(P0+pg).toFixed(1)}" rx="2" style="fill:var(--blue);stroke:none"/><rect x="${bx}" y="${(yb-bh(P0)).toFixed(1)}" width="${bw}" height="${bh(P0).toFixed(1)}" rx="2" style="fill:color-mix(in srgb,var(--mu) 55%,var(--s1));stroke:none"/>`+
  `<path d="M${bx-4} ${yb}H${bx+bw+4}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`+tx(bx+bw/2,yb+12,"p at probe",{fs:9,c:"var(--mu)"})+tx(bx+bw/2,(yb-bh(P0)/2+3).toFixed(1),"p₀",{fs:9,c:"var(--s1)",w:700})+(pg>0&&bh(pg)>10?tx(bx+bw/2,(yb-bh(P0)-bh(pg)/2+3).toFixed(1),"ρgh",{fs:9,c:"var(--s1)",w:700}):"")+
  tx(4,194,"p = p₀ + ρgh",{a:"start",mono:1,w:700,c:"var(--orange)"})+tx(4,12,"liquid 2.0 m deep · air above at p₀ = 101.3 kPa · tank cut in half",{a:"start",c:"var(--mu)",w:700})+`</g>`;
 return S.svg(bar)}catch(e){return ""}});
J("ph-tank","none: liquid at rest in an open tank, cut in half to show the liquid; the model is hydrostatic pressure p = p0 + rho g h, with no supports or loads");

/* ---------- ph-buoy ---------- */
const FL=[["Fresh water",1000],["Seawater",1025],["Oil",900]];
K3.pic("ph-buoy",(v,r)=>{try{
 const fi=+v.fl||0,rf=FL[fi][1],ro=v.ro,V=.008,W=ro*g*V,floats=ro<rf,fr=floats?ro/rf:1,B=rf*g*V*fr,N=W-B;
 const side=60,H2=side/2,bot=-126,D=100,K=.24,hw=110;
 const ytop=floats?(1-fr)*side:bot+side,ybot=ytop-side,my=(ytop+ybot)/2;
 const S=fit({at:[0,0,0],yaw:-20,pitch:20,d:0,line:true,nt:true},[[-hw-6,16,0],[hw+6,16,0],[hw+6,bot-6,0],[-hw-6,bot-6,0],[-hw-6,16,-D],[hw+6,16,-D],[hw+6,bot-6,-D]],268,146,150,112,2).S;
 const lc=fi==2?"brass":"blue";
 let cut;
 if(ybot>bot+.5)cut=[[-hw,0],[-H2,0],[-H2,ybot],[H2,ybot],[H2,0],[hw,0],[hw,bot],[-hw,bot]];
 else cut=[[-hw,0],[hw,0],[hw,bot],[H2,bot],[H2,ytop],[-H2,ytop],[-H2,bot],[-hw,bot]];
 const surf=ytop>0?[[-hw,-D+4],[hw,-D+4],[hw,0],[H2,0],[H2,-H2],[-H2,-H2],[-H2,0],[-hw,0]]:[[-hw,-D+4],[hw,-D+4],[hw,0],[-hw,0]];
 /* b352: the water is its cut front face only (no top plane lying over a sunk cube); its surface is a waterline round the tank.
    The cube is a whole solid, split at the waterline, so a sunk cube shows its top and side as well as the cut face. */
 /* b352 (2nd try): no water plane in front of the cube at all. The water is the back panel and the floor of the
    tank (all behind or beside the cube), with a waterline round the top; the cube is a plain whole solid, so a sunk cube shows its
    top and side. */
 vessel(S,{tl:-hw,tr:hw,bl:-hw,br:hw,bot,D,liq:lc,cut:0,surf:0});
 {const zb=-D+4.6,ix=hw-.6,fy=bot+.6,wm={c:lc,ew:.9};
  S.poly([[-ix,0,zb],[ix,0,zb],[ix,fy,zb],[-ix,fy,zb]],Object.assign({role:21},wm));
  S.poly([[-ix,fy,zb],[ix,fy,zb],[ix,fy,0],[-ix,fy,0]],Object.assign({role:10},wm));
  S.path([[-ix,0,0],[-ix,0,zb],[ix,0,zb],[ix,0,0],[-ix,0,0]],lc,1.1)}
 if(ytop>0.5)S.box([0,ytop/2,-H2],[side,ytop,side],{c:"copper",dp:"cube"});
 S.box([0,(Math.min(ytop,0)+ybot)/2,-H2],[side,Math.min(ytop,0)-ybot,side],{c:"copper",dp:"cube",});
 S.arrow([-14,my,0],[-14,my-W*K,0],"bad",{w:2.6,head:8});
 if(B>.5){S.arrow([14,my,0],[14,my+B*K,0],"blue",{w:2.6,head:8})}
 if(!floats&&N>.5){S.arrow([H2+16,bot,0],[H2+16,bot+N*K,0],"ok",{w:2.4,head:8})}
 return S.svg(`<g data-line="skip">${tx(4,12,"20 cm cube (0.0080 m³) · "+FL[fi][0].toLowerCase()+" "+rf+" kg/m³",{a:"start",c:"var(--mu)",w:700})}${tx(4,206,"W = "+fx(W,1)+" N",{a:"start",c:"var(--bad)",mono:1,w:700})}${tx(92,206,"B = "+fx(B,1)+" N",{a:"start",c:"var(--blue)",mono:1,w:700})}${floats?tx(296-30,206,fx(fr*100,0)+"% under",{a:"end",c:"var(--mu)",mono:1,w:700}):N>.5?tx(266,206,"floor "+fx(N,0)+" N",{a:"end",c:"var(--ok)",mono:1,w:700}):""}</g>`)}catch(e){return ""}});
J("ph-buoy","none: a cube floating in or resting on the floor of a liquid, cut in half to show it; the model is W against B = rho g V_under, the floor push is drawn as an arrow");

/* ---------- ph-pipe ---------- */
K3.pic("ph-pipe",(v,r)=>{try{
 const d1=.04,A1=Math.PI*d1*d1/4,rho=1000,p1=150,Q=v.q/1000,A2=A1*v.r,v1=Q/A1,v2=Q/A2,p2=p1+.5*rho*(v1*v1-v2*v2)/1000-rho*g*v.h/1000;
 const H1=18,H2=18*Math.sqrt(v.r),rise=70/150*rho*g/1000*v.h,XC=155;/* same px per metre of head as the standpipes (70 px = 150 kPa), so the two columns compare honestly */
 const hh=x=>x<120?H1:x<160?H1+(H2-H1)*(x-120)/40:H2,yc=x=>x<120?0:x<160?rise*(x-120)/40:rise;
 const S=fit({at:[0,0,0],yaw:-22,pitch:26,d:0,line:true,nt:true},[[20-XC,0,H1],[290-XC,rise,H2],[20-XC,-H1-4,0],[290-XC,rise-H2-4,0],[20-XC,0,-H1],[290-XC,rise,-H2],[60-XC,78,0],[225-XC,rise+78,0]],268,150,150,104,2).S;
 const xs=[...Array(28)].map((_,i)=>20+i*10);
 S.surf((u,t)=>{const x=20+270*u,a=t*Math.PI;return [x-XC,yc(x)-hh(x)*Math.sin(a),hh(x)*Math.cos(a)]},27,8,{c:"steel",dp:"pipe",ds:"contact:water",ew:.9});
 const top=xs.map(x=>[x-XC,yc(x),hh(x)]),bt=xs.slice().reverse().map(x=>[x-XC,yc(x),-hh(x)]);
 S.poly(top.concat(bt),{c:"blue",dp:"water",role:21,zb:3000});
 [-.5,0,.5].forEach(fy=>{S.path(xs.map(x=>[x-XC,yc(x),fy*hh(x)]),"mu",.9,null,{top:true});
  S.arrow([32-XC,0,fy*H1],[56-XC,0,fy*H1],"mu",{w:1.5,head:5})});
 const cum=[0];for(let x=21;x<=290;x++)cum.push(cum[cum.length-1]+hh(x)*hh(x));
 const tot=cum[cum.length-1],gap=tot/12,shift=(v.t*v1*25*H1*H1)%gap;
 for(let k=0;k<13;k++){const c=k*gap+shift;if(c>tot)break;let i=0;while(i<cum.length-1&&cum[i+1]<c)i++;const x=20+i;[-.5,0,.5].forEach(fy=>S.dot([x-XC,yc(x),fy*hh(x)],2,"orange"))}
 const sp=(x,p,l)=>{const y0=yc(x),hp=Math.max(0,p)/150*70;
  [-5,5].forEach(d=>S.line([x-XC+d,y0,0],[x-XC+d,y0+78,0],"mu",1.2));
  if(hp>1)S.poly([[x-XC-4,y0+1.4,3],[x-XC+4,y0+1.4,3],[x-XC+4,y0+hp+1.4,3],[x-XC-4,y0+hp+1.4,3]],{c:"blue",dp:"water",role:30,zb:4000});
  S.label([x-XC+5,y0+Math.max(hp,6),0],l,{dx:12,dy:-2,a:"start",c:"blue",w:700,mono:true})};
 sp(60,p1,"p₁");sp(225,p2,"p₂");
 S.label([60-XC,-H1,0],"v₁ = "+fx(v1,2)+" m/s",{dx:0,dy:24,c:"orange",w:700,mono:true,fs:10,lead:true});
 S.label([225-XC,rise-H2,0],"v₂ = "+fx(v2,2)+" m/s",{dx:0,dy:26,c:"orange",w:700,mono:true,fs:10,lead:true});
 return S.svg(`<g data-line="skip">${tx(4,12,"water · 4.0 cm pipe · cut in half · "+p1+" kPa gauge, wide part",{a:"start",c:"var(--mu)",w:700})}</g>`)}catch(e){return ""}});
J("ph-pipe","none: water flowing in a pipe, cut in half to show the water; the model is continuity and Bernoulli, with no supports or loads");

/* ---------- ph-expand ---------- */
const MAT=[["Steel",12e-6,"steel"],["Concrete",12e-6,"iron"],["Aluminium",23e-6,"alu"]];
K3.pic("ph-expand",(v,r)=>{try{
 const mt=+v.mt||0,a=MAT[mt][1],dT=v.T-20,dl=a*v.L*dT*1000,gap=60-dl,jam=gap<=0;
 const x0=40,W=50+(v.L-10)/90*90,wall=x0+W+60,XC=150,dk=14,wh=56,Dz=44,wallMax=x0+140+60;/* the drawn deck follows L0 (50 to 140 px); the gap is still 60 px = 60 mm */
 const S=fit({at:[0,0,0],yaw:-16,pitch:16,d:0,line:true,nt:true},[[20-XC,10,Dz/2],[wallMax+40-XC,10,Dz/2],[20-XC,-wh,Dz/2],[wallMax+40-XC,-wh,-Dz/2],[20-XC,10,-Dz/2]],268,120,150,122,2).S;
 const X=x=>x-XC;
 S.wall([X(x0-20+13),-wh/2+2,0],[26,wh+4,Dz+6],"deck",{c:"iron",zb:40});
 S.box([X(wall+20),-wh/2+2,0],[40,wh+4,Dz+6],{c:"iron",ew:.9,world:"fixed",mf:"-x"});   /* new drawing: the far abutment is fixed too (review 5) */
 S.box([X(wall-45),-dk-4.45,0],[90,8,Dz+6],{c:"iron",ds:"roller:deck",ew:.9,zb:-4});
 const xe20=x0+W,xm=xe20+Math.min(0,dl),xg=xe20+Math.max(0,Math.min(dl,60));
 S.box([X(x0+1),-dk/2,0],[10,dk,Dz],{c:MAT[mt][2],dp:"deck",ew:1});
 const xs0=x0+6,L1=xm-xs0,n1=3;
 for(let i=0;i<n1;i++)S.box([X(xs0+L1*(i+.5)/n1),-dk/2,0],[L1/n1,dk,Dz],{c:MAT[mt][2],dp:"deck",ew:1,zb:80});
 if(dl>0.5)S.box([X((xe20+xg)/2),-dk/2,0],[xg-xe20,dk,Dz],{c:"orange",dp:"deck",role:38,zb:80});
 S.line([X(xe20),6,Dz/2+.5],[X(xe20),-dk-6,Dz/2+.5],"mu",1,"3 2",{top:true});
 S.label([X(xe20),6,Dz/2],"20 °C end",{dx:0,dy:-36,c:"mu",fs:9.5,lead:true});
 const xe=dl>0?xg:xm;/* b397: the deck's end now: grown (capped at the abutment) or shrunk; the gap dimension starts there */
 if(!jam){const y=14;S.line([X(xe),y,Dz/2],[X(wall),y,Dz/2],"orange",1.3);S.line([X(xe),y-4,Dz/2],[X(xe),y+4,Dz/2],"orange",1.3);S.line([X(wall),y-4,Dz/2],[X(wall),y+4,Dz/2],"orange",1.3);
  S.label([X((xe+wall)/2),y,Dz/2],"gap "+fx(gap,0)+" mm",{dx:0,dy:-16,c:"orange",w:700,mono:true,fs:10,lead:true})}
 else S.label([X(wall),-dk/2,Dz/2],"gap closed",{dx:-6,dy:-34,a:"end",c:"bad",w:700,fs:10,lead:true});
 if(Math.abs(dl)>=1)S.label([X(xe20+dl/2),-dk,Dz/2],"ΔL = "+sg(dl,1)+" mm",{dx:-6,dy:50,c:"orange",w:700,mono:true,fs:10,lead:true});
 const tx0=270,tb=62,tt=24,ty=t=>tb-(t+20)/70*(tb-tt);
 const th=`<g data-line="skip"><rect x="${tx0-4}" y="${tt-2}" width="8" height="${tb-tt+4}" rx="4" style="fill:none;stroke:var(--mu);stroke-width:1.2"/><rect x="${tx0-2}" y="${ty(v.T).toFixed(1)}" width="4" height="${(tb-ty(v.T)+2).toFixed(1)}" style="fill:var(--orange);stroke:none"/><circle cx="${tx0}" cy="${tb+5}" r="5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`+tx(tx0-10,(ty(v.T)+3).toFixed(1),v.T+" °C",{a:"end",fs:10,w:700,c:"var(--orange)"})+tx(4,12,"gap 60 mm at 20 °C · ΔL drawn 1 px per mm (exaggerated)",{a:"start",c:"var(--mu)",w:700})+`</g>`;
 return S.svg(th)}catch(e){return ""}});
J("ph-expand","none: the left end is fixed in its abutment (declared), the right end rests on a bearing ledge and may touch the right abutment when the gap closes; length change drawn exaggerated");

/* ---------- ph-piston ---------- */
K3.pic("ph-piston",(v,r)=>{try{
 const NR=.4*8.314,dU=v.Q-v.W,T2=300+dU/(1.5*NR);
 const Rb=30,Lb=130,gl=40+(v.W+600)/1600*78,xp=gl,gc=T2>=300?"orange":"blue",gr=Math.abs(T2-300)>150?32:Math.abs(T2-300)>60?24:14;
 const F=fit({at:[0,0,0],yaw:-14,pitch:10,d:0,line:true,nt:true},[[-7,-Rb-26,0],[Lb+40,-Rb-26,0],[Lb+40,Rb+3,0],[-7,Rb+3,0],[-7,0,Rb],[Lb,0,-Rb]],270,100,150,76,2),S=F.S,s=F.s;
 const hp=(rr,xa,xb,m)=>S.surf((u,t)=>{const a=t*Math.PI;return [xa+(xb-xa)*u,rr*Math.cos(a),-rr*Math.sin(a)]},4,12,m);
 hp(Rb,0,Lb,{c:"steel",ds:"contact:gas",ew:.9,zb:-30});
 S.poly([[.5,-Rb+2.2,0],[xp-.3,-Rb+2.2,0],[xp-.3,Rb-2.2,0],[.5,Rb-2.2,0]],{c:gc,dp:"gas",role:gr,zb:-2});
 S.cyl([-7,0,0],[0,0,0],Rb+3,{c:"iron",ds:"contact:gas",zb:-60},{n:16});
 S.cyl([xp,0,0],[xp+9,0,0],Rb-1.6,{c:"iron",ds:"contact:gas",zb:30},{n:16});
 S.cyl([xp+9,0,0],[Lb+34,0,0],2.6,{c:"steel",ew:.9,zb:30},{n:10});
 if(v.W){const d=v.W>0?1:-1,x1=xp+4-(d>0?0:-22);S.arrow([xp-d*10+(d>0?0:22)+6,Rb+11,0],[xp-d*10+(d>0?0:22)+6+d*26,Rb+11,0],"blue",{w:2.6,head:8})}
 if(v.Q){const up=v.Q>0,a=up?[40,-Rb-22,0]:[40,-Rb-4,0],b=up?[40,-Rb-4,0]:[40,-Rb-22,0];S.arrow(a,b,"orange",{w:2.6,head:8})}
 const bx=44,base=152,K=.02,cl=h=>Math.max(-20,Math.min(20,h)),bars=[["Q",v.Q,"var(--orange)"],["W",v.W,"var(--blue)"],["ΔU",dU,"var(--ok)"]];
 let g2=`<path d="M${bx-6} ${base}H${bx+210}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`;
 bars.forEach((q,i)=>{const x=bx+i*72,h=cl(q[1]*K);g2+=`<rect x="${x}" y="${(Math.min(base,base-h)).toFixed(1)}" width="40" height="${Math.abs(h).toFixed(1)}" rx="2" style="fill:${q[2]};stroke:none"/>`+tx(x+20,q[1]<0?base+Math.abs(h)+12:base-Math.max(0,h)-5,q[0]+" "+sg(q[1],0),{fs:9.5,c:q[2],mono:1,w:700})});
 return S.svg(`<g data-line="skip">${g2}${tx(4,12,"0.40 mol monatomic gas · 300 K → "+fx(T2,0)+" K · cutaway",{a:"start",c:"var(--mu)",w:700})}${tx(280,208,"ΔU = Q − W (joules)",{a:"end",fs:9.5,c:"var(--mu)"})}</g>`)}catch(e){return ""}});
J("ph-piston","none: a gas in a cylinder, cut in half to show it; the model is the first law with Q and W as energy flows, the cylinder is held by hand and has no supports");
})();
