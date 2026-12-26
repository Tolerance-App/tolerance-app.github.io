/* ===== d3/demos-statics.js: 3D pictures for the Statics course (see d3/kit.js) =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   st-resultant  Three forces on a pin through a round plate, with the resultant in orange, on a grid backboard.
   st-moment     An L-bracket bolted to a wall; the force, its line of action and the perpendicular distance d.
   st-couple     A bar with two equal and opposite forces and a blue pivot you can slide.
   st-supports   Roller, smooth contact, cable, pin and fixed end as a flat textbook side view (view locked); pushes are drawn head at the point.
   st-beam       A rolled I-beam on a pin and a roller; load and reaction arrows are drawn to one force scale.
   st-truss      A Pratt truss (or triangle) of real bars, gusset plates and pins; colour = tension / compression.
   st-strut      A beam pinned to a wall and held by a straight strut, with the strut force drawn along it.
   Helpers here (could move to the kit): vec (arrow with a cone head), ibeam, pinSup, rollSup, away. */
(function(){
if(typeof K3=="undefined")return;
const deg=Math.PI/180,V=K3.v;
const fx=(x,d)=>(Math.round(x*Math.pow(10,d==null?1:d))/Math.pow(10,d==null?1:d)).toFixed(d==null?1:d).replace("-","−");
const note=s=>PH.T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const txt=(x,y,s,o)=>PH.T(x,y,s,o);

/* 3D arrow: round shaft and a cone head, from a to b */
function vec(S,a,b,c,r){r=r||.06;const d=V.sub(b,a),L=V.len(d);if(L<.05)return;const u=V.mul(d,1/L),h=Math.min(r*4.6,L*.55),m=V.sub(b,V.mul(u,h)),mt={c,spec:.35};
 S.cyl(a,m,r,mt,{n:10});S.cyl(m,b,r*2.4,mt,{r2:0,n:12})}
/* screen-direction offset for a label sitting just beyond a tip */
function away(S,tip,tail,d){const a=S.P(tip),b=S.P(tail);let x=a[0]-b[0],y=a[1]-b[1];const l=Math.hypot(x,y)||1;x/=l;y/=l;
 return {dx:x*d,dy:y*d+4,a:x>.35?"start":x<-.35?"end":"middle"}}
/* I-beam along world x from x0 to x1 (centre line y0), cut in segments so the painter's sort stays right */
function ibeam(S,x0,x1,y0,o){o=o||{};const hh=o.h||.5,bw=o.bw||.5,tf=o.tf||.07,tw=o.tw||.06,n=o.n||6,seg=(x1-x0)/n;
 const pf=[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
 for(let i=0;i<n;i++)S.extrude(pf,seg,{c:o.c||"steel",spec:.55,tf:K3.tf([x0+seg*(i+.5),y0,0],0,90,0)})}
/* pin support: a triangular clevis block on a base plate; contact (beam underside) at (x,y) */
function pinSup(S,x,y,w){S.extrude([[0,0],[-.62,-1],[.62,-1]],w*.7,{c:"alu",spec:.45,edge:true,tf:K3.tf([x,y,0],0,0,0)});
 S.box([x,y-1.1,0],[2.1,.2,w],{c:"iron",edge:true});
 S.cyl([x,y+.2,-w*.42],[x,y+.2,w*.42],.15,{c:"brass",spec:.6},{n:14})}
/* roller support: a wheel on a plate */
function rollSup(S,x,y,w){S.box([x,y-1.1,0],[2.7,.2,w],{c:"iron",edge:true});
 S.cyl([x,y-.5,-w*.32],[x,y-.5,w*.32],.5,{c:"steel",spec:.6,edge:true},{n:20});
 S.cyl([x,y-.5,-w*.4],[x,y-.5,w*.4],.1,{c:"iron"},{n:10})}
const lerp=V.lerp;
/* picP: K3.pic plus a control and a hint line that only the 3D picture draws. The old 2D picture (kill switch, d3 not loaded yet,
   a draw error) keeps its own controls, so no control is ever dead there. */
const picP=(id,ui,hint,draw)=>K3.reg(id,old=>Object.assign({},old,{ui:function(){return old.ui.apply(old,arguments)+ui()},hint:(old.hint||"")+" "+hint,
 run(v){const r=old.run.apply(old,arguments),s=draw(v,r,old,arguments[1]);if(s)r.svg=s;return r}}));
/* b400: a short eased change (Off/On pill) for one lab: returns 0..1 for `key`, moving toward `to` over ms after a tap. b is the
   lab's DBASE object (run's second argument). Only a pill tap (a click event) animates, redrawn on rAF through demoU; Reduce
   Motion, a check setting a state, or no DBASE object jumps to the end. */
const TW=new WeakMap();
function ease(b,key,to,ms,sig){ms=ms||400;to=+to?1:0;if(!b||typeof b!="object")return to;let m=TW.get(b);if(!m)TW.set(b,m={});
 const now=performance.now();let o=m[key];if(!o){m[key]={from:to,to,t0:-1e9,sig};return to}
 if(o.sig!==sig){o.sig=sig;if(to&&o.to){o.to=0;o.from=0;o.t0=-1e9}}   /* sig: a new kind of change (another mode) starts again from 0 */
 const cur=()=>{const t=Math.min(1,Math.max(0,(now-o.t0)/ms)),e=t<.5?2*t*t:1-2*(1-t)*(1-t);return o.from+(o.to-o.from)*e};
 if(o.to!==to){o.from=cur();o.to=to;o.t0=now;let rm=true,p=null;
  try{rm=matchMedia("(prefers-reduced-motion: reduce)").matches||!(window.event&&window.event.type=="click")}catch(e){}
  try{for(const k in DBASE)if(DBASE[k]===b)p=k}catch(e){}
  if(rm||!p||typeof demoU!="function")o.t0=-1e9;
  else if(!o.raf){const tick=()=>{o.raf=0;if(!document.querySelector(`.demo[data-p="${p}"]`))return;try{demoU(p)}catch(e){}if(performance.now()-o.t0<ms+34)o.raf=requestAnimationFrame(tick)};o.raf=requestAnimationFrame(tick)}}
 return cur()}
/* 45 degree hatch like S.hatch but with a high depth bias, for a face the wall's own zb pushes to the top */
function hatchTop(S,p0,du,dv,c,step){if(S.ex)return;   /* new drawing: a support block is plain, not hatched */
 const A=V.len(du),B=V.len(dv),ua=V.mul(du,1/A),vb=V.mul(dv,1/B),st=step;
 for(let k=-B+st/2;k<A;k+=st){const b0=Math.max(0,-k),b1=Math.min(B,A-k);if(b1-b0<1e-6)continue;
  S.line(V.add(p0,V.add(V.mul(ua,k+b0),V.mul(vb,b0))),V.add(p0,V.add(V.mul(ua,k+b1),V.mul(vb,b1))),c||"mu",.8,null,{zb:150})}}

/* ---------------- st-resultant ---------------- */
/* line style: steel plate (part "plate") with an iron pin through it that all three forces act on; blue forces, orange resultant */
/* b400 (lab): "Tip to tail" On slides each force so its tail sits on the last one's head (about 400 ms, eased; Reduce Motion jumps)
   and R closes the polygon from the pin to the last head. The scale shrinks just enough for the polygon to fit; arrows are exact
   (vector triangle) while it is on. */
picP("st-resultant",()=>pickc("tip","Tip to tail",[[0,"Off"],[1,"On"]],0),"Tip to tail lays the forces head to tail: R closes the shape.",(v,r0,o0,b)=>{
 const F=[[v.F1,v.a1],[v.F2,v.a2],[v.F3,v.a3]].map(([m,a])=>[m*Math.cos(a*deg),m*Math.sin(a*deg),m,a]);
 const rx=F.reduce((a,f)=>a+f[0],0),ry=F.reduce((a,f)=>a+f[1],0),R=Math.hypot(rx,ry);
 const e=v.q?0:ease(b,"tip",+v.tip),C=[[0,0]];F.forEach(f=>{const c=C[C.length-1];C.push([c[0]+f[0],c[1]+f[1]])});
 const k0=2.15/Math.max(60,R,v.F1,v.F2,v.F3),kp=Math.min(k0,2.9/Math.max(1e-9,...C.map(c=>Math.abs(c[0]))),2.05/Math.max(1e-9,...C.map(c=>Math.abs(c[1])))),k=k0+(kp-k0)*e,Z=.5;
 if(e>0){const S=K3.scene({W:300,H:216,s:41,at:[0,.05,0],yaw:-32,pitch:20,d:0,cy:110,line:true}),ex=+v.tip?{exact:1}:{};
  S.line([-3.5,0,-.45],[3.5,0,-.45],"mu",.8,"9 2.5 1.5 2.5");S.line([0,-2.5,-.45],[0,2.5,-.45],"mu",.8,"9 2.5 1.5 2.5");
  S.label([3.5,0,-.45],"x",{dx:8,dy:4,c:"mu",fs:10,a:"start"});S.label([0,2.5,-.45],"y",{dx:8,dy:2,c:"mu",fs:10,a:"start"});
  S.cyl([0,0,-.25],[0,0,.25],.66,{c:"steel",dp:"plate"},{n:22});
  S.cyl([0,0,-.4],[0,0,-.25],.2,{c:"iron",ds:"pin:plate",ew:.9},{n:12});S.cyl([0,0,.25],[0,0,.4],.2,{c:"iron",ds:"pin:plate",ew:.9},{n:12});
  const live=C.filter((c,i)=>!i||F[i-1][2]),cx=live.reduce((s,c)=>s+c[0],0)/live.length*k,cy=live.reduce((s,c)=>s+c[1],0)/live.length*k,mid=[cx,cy,Z];
  const lab=(a,q,t,c,fs)=>{const m=lerp(a,q,.7),A=S.P(a),B=S.P(q),M=S.P(m),G=S.P(mid);let nx=A[1]-B[1],ny=B[0]-A[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;   /* beside the arrow, on the side away from the middle of the shape (the right side when they are on one line) */
   const sd=(M[0]-G[0])*nx+(M[1]-G[1])*ny;if(sd<-1){nx=-nx;ny=-ny}S.label(m,t,{dx:nx*14,dy:ny*14+4,a:nx>.35?"start":nx<-.35?"end":"middle",c,w:700,fs})};
  F.forEach((f,i)=>{if(!f[2])return;const t=[C[i][0]*k*e,C[i][1]*k*e,Z],h=[t[0]+f[0]*k,t[1]+f[1]*k,Z];S.arrow(t,h,"blue",ex);if(e>.5)lab(t,h,String(i+1),"blue",12);
   else{const o=away(S,h,t,12);S.label(h,String(i+1),{dx:o.dx,dy:o.dy,c:"blue",w:700,fs:12})}});
  if(R>.5){const h=[rx*k,ry*k,Z+.1];S.arrow([0,0,Z+.1],h,"orange",ex);if(e>.5)lab([0,0,Z],h,"R","orange",13)}
  return S.svg(note("tip to tail · R closes the shape")+txt(296,206,R>.5?"R = "+fx(R)+" N":"R = 0: the shape closes",{a:"end",fs:11,w:700,c:"var(--orange)"}))}
 const S=K3.scene({W:300,H:216,s:41,at:[0,.05,0],yaw:-32,pitch:20,d:0,cy:110,line:true});
 /* axes only (no backboard) */
 S.line([-3.5,0,-.45],[3.5,0,-.45],"mu",.8,"9 2.5 1.5 2.5");S.line([0,-2.5,-.45],[0,2.5,-.45],"mu",.8,"9 2.5 1.5 2.5");
 S.label([3.5,0,-.45],"x",{dx:8,dy:4,c:"mu",fs:10,a:"start"});S.label([0,2.5,-.45],"y",{dx:8,dy:2,c:"mu",fs:10,a:"start"});
 /* the plate and the pin that all three forces act on */
 S.cyl([0,0,-.25],[0,0,.25],.66,{c:"steel",dp:"plate"},{n:22});
 S.cyl([0,0,-.4],[0,0,-.25],.2,{c:"iron",ds:"pin:plate",ew:.9},{n:12});   /* pin stubs either side of the plate (cut at its faces so each sorts alone) */
 S.cyl([0,0,.25],[0,0,.4],.2,{c:"iron",ds:"pin:plate",ew:.9},{n:12});
 /* tip-to-tail chain */
 let px=0,py=0;F.forEach((f,i)=>{const nx=px+f[0]*k,ny=py+f[1]*k;if(i&&f[2]&&!v.q)S.line([px,py,Z],[nx,ny,Z],"mu",1,"3 4",{top:1});px=nx;py=ny});
 const same=F.findIndex(f=>f[2]&&Math.hypot(f[0]-rx,f[1]-ry)*k<.15);   /* R lies on one force: one shared label */
 /* b352: a force of 0 N still shows which way its angle slider points: a short dashed ray and its number, in grey */
 const zn=[];if(!v.q)F.forEach((f,i)=>{if(f[2])return;const u=[Math.cos(f[3]*deg),Math.sin(f[3]*deg)],tip=[u[0]*1.25,u[1]*1.25,Z];S.line([u[0]*.7,u[1]*.7,Z],tip,"mu",1.4,"3 3",{top:1});
  /* the label goes where it is farthest from the axes and the other arrows: past the tip, or beside the ray on either side
     (past the tip it landed on an axis whenever the angle was near 0, 90, 180 or 270 degrees) */
  const segs=[[[-3.5,0,-.45],[3.5,0,-.45]],[[0,-2.5,-.45],[0,2.5,-.45]]].concat(F.filter(g=>g[2]).map(g=>[[0,0,Z],[g[0]*k,g[1]*k,Z]])).concat(R>.5?[[[0,0,Z],[rx*k,ry*k,Z]]]:[]).concat(C.slice(1).map((c,j)=>j&&F[j][2]?[[C[j][0]*k,C[j][1]*k,Z],[c[0]*k,c[1]*k,Z]]:null).filter(Boolean)).map(q=>q.map(S.P));
  const dseg=(x,y,a,b2)=>{const vx=b2[0]-a[0],vy=b2[1]-a[1],l2=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/l2));return Math.hypot(x-a[0]-t*vx,y-a[1]-t*vy)};
  const tw=(String(i+1)+" = 0 N").length*10*.58,T0=S.P(tip),M0=S.P([u[0]*1.1,u[1]*1.1,Z]),P0=S.P([0,0,Z]);let ux=T0[0]-P0[0],uy=T0[1]-P0[1];const ul=Math.hypot(ux,uy)||1;ux/=ul;uy/=ul;
  const cand=[];[10,20].forEach(dd=>{cand.push(["t",T0,away(S,tip,[0,0,Z],dd)]);[1,-1].forEach(sd=>{const nx=-uy*sd,ny=ux*sd;cand.push(["s",M0,{dx:nx*(dd+2),dy:ny*(dd+2)+4,a:nx>.35?"start":nx<-.35?"end":"middle"}]);cand.push(["e",T0,{dx:nx*(dd+2),dy:ny*(dd+2)+4,a:nx>.35?"start":nx<-.35?"end":"middle"}])})});
  let best=null,bs=-1e9;cand.forEach(c=>{const o=c[2],x=c[1][0]+o.dx,y=c[1][1]+o.dy,x0=o.a=="start"?x:o.a=="end"?x-tw:x-tw/2;let m=1e9;
   for(let ix=0;ix<=4;ix++)for(let iy=0;iy<=2;iy++){const qx=x0+tw*ix/4,qy=y-8+5*iy;segs.forEach(g=>{m=Math.min(m,dseg(qx,qy,g[0],g[1]))});m=Math.min(m,Math.hypot(qx-P0[0],qy-P0[1])-31)}   /* 31 px: the plate's outline round the pin */
   const cr=(p1,p2,p3,p4)=>{const d=(a1,a2,a3)=>(a2[0]-a1[0])*(a3[1]-a1[1])-(a2[1]-a1[1])*(a3[0]-a1[0]);return d(p1,p2,p3)*d(p1,p2,p4)<0&&d(p3,p4,p1)*d(p3,p4,p2)<0};
   if(segs.slice(2).some(g=>cr([x0+tw/2,y-3],c[1],g[0],g[1])))m-=50;   /* no other arrow between the label and its own ray */
   if(x0<3||x0+tw>297||y<12||y>202)m-=50;m=Math.min(m,14);if(m>bs){bs=m;best=c}});   /* 14 px clear is enough: then past the tip wins, as before */
  /* the offset is put into the anchor (a point in the forces' plane) and the label is marked lead with no leader drawn, so the
     kit never makes it ride with a nearby arrow end that the arrow standard moved (it rode off with arrow 2 at 90 degrees) */
  if(bs<5){zn.push(i+1+" = 0 N");return}   /* no clear spot beside the ray (it lies between two arrows): the value goes in the top note instead */
  const b0=best[0]=="s"?[u[0]*1.1,u[1]*1.1,Z]:tip,Q=S.P(b0),Ex=S.P([b0[0]+.1,b0[1],Z]),Ey=S.P([b0[0],b0[1]+.1,Z]),j00=Ex[0]-Q[0],j10=Ex[1]-Q[1],j01=Ey[0]-Q[0],j11=Ey[1]-Q[1],det=j00*j11-j01*j10||1,ox=best[2].dx,oy=best[2].dy-4;
  S.label([b0[0]+.1*(j11*ox-j01*oy)/det,b0[1]+.1*(-j10*ox+j00*oy)/det,Z],i+1+" = 0 N",{dx:0,dy:4,a:best[2].a,c:"mu",w:700,fs:10,lead:true})});
 F.forEach((f,i)=>{if(!f[2])return;const tip=[f[0]*k,f[1]*k,Z];S.arrow([0,0,Z],tip,"blue",{w:2.6});if(i==same&&!v.q&&R>.5)return;
  const o=away(S,tip,[0,0,Z],12);S.label(tip,v.q?f[2]+" N at "+f[3]+"\u00b0":String(i+1),{dx:o.dx,dy:o.dy,a:v.q?o.a:"middle",c:"blue",w:700,fs:12})});
 if(R>.5&&!v.q){const tip=[rx*k,ry*k,Z+.1];S.arrow([0,0,Z+.1],tip,"orange",{w:3});let o=away(S,tip,[0,0,Z],13);const tp=S.P(tip),par=F.some(f=>f[2]&&Math.hypot(f[0],f[1])>Math.hypot(rx,ry)&&Math.abs(f[0]*ry-f[1]*rx)<.26*Math.hypot(f[0],f[1])*Math.hypot(rx,ry)&&f[0]*rx+f[1]*ry>0);
   if(par){const p0=S.P([0,0,Z]),ux=tp[0]-p0[0],uy=tp[1]-p0[1],l=Math.hypot(ux,uy)||1;o={dx:-uy/l*14,dy:ux/l*14+4,a:-uy/l>0?"start":"end"}}   /* b399: a longer force along R runs on past R's tip: name R beside its tip, not past it */
   if(tp[1]+o.dy>216-4)o={dx:tp[0]>150?-12:12,dy:-2,a:tp[0]>150?"end":"start"};   /* b399: beside the tip when the frame's foot would cut the letter (R near straight down is now drawn longer) */
   S.label(tip,same>=0?"R = "+sym("F",String(same+1),13):"R",{dx:o.dx,dy:o.dy,a:o.a,c:"orange",w:700,fs:13})}
 const extra=note("forces on one pin · x right, y up")+(zn.length?PH.T(4,25,"force "+zn.join(", force "),{a:"start",fs:10,c:"var(--mu)",w:700}):"")+(R>.5&&!v.q?txt(296,206,"R = "+fx(R)+" N",{a:"end",fs:11,w:700,c:"var(--orange)"}):"");
 return S.svg(extra)});

/* ---------------- st-moment ---------------- */
K3.pic("st-moment",(v)=>{
 const g=Math.min(11,4.8/v.x),th=v.th*deg,ux=Math.cos(th),uy=Math.sin(th),X=v.x*g,Y=v.y*g,Fx=v.F*ux,Fy=v.F*uy,M=v.x*Fy-v.y*Fx,d=Math.abs(M)/v.F;
 const S=K3.scene({W:300,H:254,s:30,at:[2.0,1.5,0],yaw:16,pitch:18,d:0,cy:148,line:true});
 const Z=.55;
 /* line style: steel L-bracket (part "bracket") runs into an iron wall block (hatched front); fixed at O */
 S.wall([-.85,1.55,0],[1.2,5.7,2.8],"bracket",{face:"+x"});
 const t=.25,pf=[[-.6,-t],[t,-t],[t,Y-t],[X,Y-t],[X,Y+t],[-.6,Y+t]];
 S.extrude(pf,1.0,{c:"steel",dp:"bracket"});
 /* O and the force */
 S.dot([0,0,Z],4,"blue");
 const Lf=.6+v.F*.005,tail=[X,Y,Z],tip=[X+Lf*ux,Y+Lf*uy,Z];
 const inF=k=>{const q=S.P([X+k*ux,Y+k*uy,Z]);return q[0]>10&&q[0]<286&&q[1]>(v.q?20:36)&&q[1]<244}/* night read: the line of action stops under the two caption lines (at y = 0.3 it ran through "d = …" and the label mover pushed that line into the first) */,clipK=(kmax,sg)=>{let k=kmax;while(k>.3&&!inF(sg*k))k-=.1;return k},k0=-clipK(4.4,-1),k1=clipK(Lf+1.6,1);
 S.line([X+k0*ux,Y+k0*uy,Z],[X+k1*ux,Y+k1*uy,Z],"orange",1.1,"2 4",{top:1});
 S.arrow(tail,tip,"orange",{w:2.6});S.dot(tail,3.2,"orange");
 const o=away(S,tip,tail,12);S.label(tip,"F",{dx:o.dx,dy:o.dy,a:o.a,c:"orange",w:700,fs:13});
 const tt=(0-X)*ux+(0-Y)*uy,fo=[X+tt*ux,Y+tt*uy,Z];
 if(v.q){S.label([X/2,Y,Z],fx(v.x,2)+" m",{dx:0,dy:-22,c:"mu",w:700,lead:true});S.label([0,Y/2,Z],fx(v.y,2)+" m",{dx:-40,dy:-4,a:"end",c:"mu",w:700,lead:true})}
 else if(d>.004*g){S.line([0,0,Z],fo,"blue",2.2,"5 3",{top:1});{const a=S.P([0,0,Z]),b=S.P(fo),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;let nx=dy/l,ny=-dx/l;if(ny>0){nx=-nx;ny=-ny}S.label(lerp([0,0,Z],fo,.5),"d",{dx:nx*13,dy:ny*13+4,c:"blue",w:700,fs:13})}}
 S.label([0,0,Z],"O",{dx:-24,dy:24,c:"mu",w:700,lead:true,fs:12});
 const extra=note("bracket fixed at O · counterclockwise +")+(v.q?txt(296,246,v.F+" N at "+fx(v.th,0)+"° from +x",{a:"end",fs:11,w:700,c:"var(--orange)"}):d>.004?txt(4,28,"d = "+fx(d,3)+" m (dashed blue)",{a:"start",fs:10.5,w:700,c:"var(--blue)"}):"");
 return S.svg(extra)});

/* ---------------- st-couple ---------------- */
/* b400 (lab, not figures): the point's moment arm to each force is a dimension line that changes as the point slides, while one
   blue curl at the point (sized by F·d, the couple) and the total stay the same. Arms: left force |p|, right force |d − p|. */
const RC=1.05;K3.pic("st-couple",(v)=>{
 const k=6,x0=0,x1=v.d*k,px=v.p*k,Lf=(v.q?.7:1.05)+v.F*(v.q?.009:.008),ma=v.F*(0-v.p),mb=-v.F*(v.d-v.p),m=ma+mb;
 if(!v.q){/* a slim plate, so the forces, arms and curl are the subject; the curl rides just in front of it */
  const S=K3.scene({W:300,H:262,s:24,at:[1.75,0,0],yaw:-13,pitch:24,d:0,cy:136,line:true}),hb=.32,zf=.3;
  S.box([1.75,0,0],[11.7,2*hb,2*zf],{c:"steel",dp:"bar"});
  S.cyl([x0,-hb-.07,0],[x0,-hb,0],.25,{c:"iron",ds:"contact:bar",ew:.9,zb:-5},{n:14});S.cyl([x1,hb,0],[x1,hb+.07,0],.55,{c:"iron",ds:"contact:bar",ew:.9,zb:5},{n:16});   /* b401: pads wide enough that the force heads keep 8 px from their rims */
  const tB=hb+.07+Lf,tA=-hb-.07-Lf,yt=tB+.85,yb=tA-.95;
  S.arrow([x0,tA,zf-.03],[x0,-hb-.01,zf-.03],"orange",{w:2.6});S.arrow([x1,tB,0],[x1,hb+.07,0],"orange",{w:2.6});
  /* force labels beside the shaft, on the side away from the point's line */
  S.label([x0,tA+.4,0],v.F+" N",{dx:px>x0+.01?-9:9,dy:4,a:px>x0+.01?"end":"start",c:"orange",w:700,fs:12});
  S.label([x1,tB-.4,0],v.F+" N",{dx:px>x1-.01?-9:9,dy:4,a:px>x1-.01?"end":"start",c:"orange",w:700,fs:12});
  /* lines of action carried on to the arm dimensions, and the point's own line */
  S.line([x1,tB,0],[x1,yt+.15,0],"orange",1,"2 3",{top:1});S.line([x0,tA,zf-.03],[x0,yb-.15,zf-.03],"orange",1,"2 3",{top:1});
  S.line([px,hb,0],[px,yt+.15,0],"blue",1,"2 3",{top:1});S.line([px,-hb,zf],[px,yb-.15,zf],"blue",1,"2 3",{top:1});
  const arm=(xa,y,z,val,up)=>{S.line([px,y,z],[xa,y,z],"mu",1.1,null,{top:1});[px,xa].forEach(x=>S.line([x,y-.14,z],[x,y+.14,z],"mu",1.1,null,{top:1}));
   S.label([(px+xa)/2,y,z],"arm "+fx(Math.abs(val),2)+" m",{dx:0,dy:up?-8:16,c:"mu",w:700,fs:10.5})};
  arm(x1,yt,0,v.d-v.p,true);arm(x0,yb,zf-.03,v.p,false);
  /* the point (blue disc on the near face) and the couple's moment about it: same size wherever the point is */
  S.cyl([px,0,zf],[px,0,zf+.12],.2,{c:"blue",ds:"contact:bar",ew:.9,zb:60},{n:16});
  /* the couple's moment about the point: one ring of fixed radius round it, wherever it is (the lesson) */
  /* the ring's gap faces the nearer force, so the arc and its head stay off that force's line (the sweep is the same for every point) */
  /* b401: the ring never crosses a force's line. On screen, the angles of the ring within 9 px of either force line (left: below the
     bar, right: above it) are blocked; the arc (plus 14 deg past the head) sits centred in the largest free span. When the point sits
     between two close forces both lines cross the ring, so the sweep's top end is lowered for that d (the sweep still runs from its
     smallest to that top across the lab's range, so F still shows): the top is the smallest free span over every point position,
     so the curl keeps one size wherever the point is (the lesson). */
  {const g=q=>-q.F*q.d,rg=K3.vrange(g,v),CM=K3.ARW.CMIN,CX=K3.ARW.CMAX,zr=zf+.14,HX=14;
   const free=pp=>{const ls=[[[x0,yb-.15,zf-.03],[x0,-hb-.01,zf-.03]],[[x1,hb+.07,0],[x1,yt+.15,0]]].map(s=>s.map(S.P)),bl=[];
    for(let i=0;i<360;i++){const a=i*deg,q=S.P([pp+RC*Math.cos(a),RC*Math.sin(a),zr]);
     bl.push(ls.some(([A,B])=>{const dx=B[0]-A[0],dy=B[1]-A[1],t=Math.max(0,Math.min(1,((q[0]-A[0])*dx+(q[1]-A[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(A[0]+t*dx-q[0],A[1]+t*dy-q[1])<9}))}
    if(!bl.some(b=>b))return {L:360,mid:null};let best={L:-1,mid:0};
    for(let i=0;i<360;i++){if(bl[i]||!bl[(i+359)%360])continue;let j=0;while(j<360&&!bl[(i+j)%360])j++;if(j>best.L)best={L:j,mid:i+j/2}}return best};
   let cap=CX;for(let p=-.4;p<=1.0001;p+=.05)cap=Math.min(cap,free(p*k).L-HX);cap=Math.max(CM,cap);
   const sw=CM+(cap-CM)*K3.sweepF(Math.abs(g(v)),rg[0],rg[1]),fs=free(px),nb=Math.abs(x1-px)<=Math.abs(x0-px);
   const mid=fs.mid!=null?fs.mid:Math.atan2(nb?-hb-.6:hb+.6,-((nb?x1:x0)-px))/deg,sl=Math.max(0,(fs.mid!=null?fs.L:360)-sw-HX);
   /* within the slack, the head keeps off the point's own dashed line (it crosses the ring at top and bottom) */
   const own=[[[px,hb,0],[px,yt+.15,0]],[[px,-hb,zf],[px,yb-.15,zf]]].map(s=>s.map(S.P)),hd=b=>{let m=1e9;for(let a=b;a<=b+26;a+=2){const q=S.P([px+RC*Math.cos(a*deg),RC*Math.sin(a*deg),zr]);
    for(const [A,B] of own){const dx=B[0]-A[0],dy=B[1]-A[1],t=Math.max(0,Math.min(1,((q[0]-A[0])*dx+(q[1]-A[1])*dy)/(dx*dx+dy*dy||1)));m=Math.min(m,Math.hypot(A[0]+t*dx-q[0],A[1]+t*dy-q[1]))}}return m};
   let bo=0,bs=-1e9;for(let o=-sl/2;o<=sl/2+1e-9;o+=2){const s=Math.min(hd(mid+o+(sw+HX)/2-sw),12)-Math.abs(o)*.01;if(s>bs){bs=s;bo=o}}
   const a0=(mid+bo+(sw+HX)/2)*deg;
   S.curl([px,0,zr],[0,0,1],RC,{val:g(v),frac:(sw-CM)/(CX-CM),col:"blue",place:false,from:[px+Math.cos(a0),Math.sin(a0),zr]})}
  const extra=note("forces "+fx(v.d,2)+" m apart · CCW +")+txt(150,254,"total about the blue point: "+fx(m)+" N·m",{fs:11.5,w:700,c:"var(--blue)"});
  return S.svg(extra)}
 const S=K3.scene({W:300,H:212,s:29,at:[2.1,.1,0],yaw:-13,pitch:24,d:0,cy:104,line:true});
 /* line style: steel bar (part "bar"), iron pads where the forces touch it, blue pivot disc on the front face */
 S.box([1.9,0,0],[10,.7,1.3],{c:"steel",dp:"bar"});
 S.cyl([x0,-.42,0],[x0,-.35,0],.34,{c:"iron",ds:"contact:bar",ew:.9,zb:-5},{n:14});S.cyl([x1,.35,0],[x1,.42,0],.34,{c:"iron",ds:"contact:bar",ew:.9,zb:5},{n:14});
 S.arrow([x0,-.42-Lf,0],[x0,-.42,0],"orange",{w:2.6});S.arrow([x1,.42+Lf,0],[x1,.42,0],"orange",{w:2.6});
 S.label([x0,-.42-Lf,0],v.F+" N",{dx:0,dy:16,c:"orange",w:700,fs:12});S.label([x1,.42+Lf,0],v.F+" N",{dx:0,dy:-8,c:"orange",w:700,fs:12});
 /* distance between the two lines of action, drawn as a dimension line below the bar */
 const yd=-1.5;S.line([x0,yd,0],[x1,yd,0],"mu",1.1,null,{top:1});S.line([x0,yd-.15,0],[x0,yd+.15,0],"mu",1.1,null,{top:1});S.line([x1,yd-.15,0],[x1,yd+.15,0],"mu",1.1,null,{top:1});
 S.label([(x0+x1)/2,yd,0],"d = "+fx(v.d,2)+" m",{dx:0,dy:-9,c:"mu",w:700,fs:10});
 /* blue pivot: the point the moments are taken about */
 S.cyl([px,0,.65],[px,0,.8],.46,{c:"blue",ds:"contact:bar",ew:.9,zb:60},{n:16});
 S.label([px,0,.75],"point",{dx:px>3?30:px<1?30:-30,dy:-34,a:px>3||px<1?"start":"end",c:"blue",w:700,lead:true,fs:11});
 let extra=note("two equal, opposite forces · CCW +");
 if(!v.q)extra+=txt(150,203,"total about the blue point: "+fx(m)+" N·m",{fs:11.5,w:700,c:"var(--blue)"});
 else if(v.p<0)S.label([px,-.25,0],fx(-v.p,2)+" m from the left force",{dx:0,dy:48,c:"mu",w:700,fs:10,lead:true});
 return S.svg(extra)});

/* dimension line between two world points, label under it */
function dim(S,a,b,lab,dy){S.line(a,b,"mu",1.1,null,{top:1});[a,b].forEach(p=>S.line([p[0],p[1]-.14,p[2]],[p[0],p[1]+.14,p[2]],"mu",1.1,null,{top:1}));
 S.label(lerp(a,b,.5),lab,{dx:0,dy:dy==null?-8:dy,c:"mu",w:700,fs:10})}
/* arc of points about c in the x-y plane (degrees) */
function arc(c,r,a0,a1,z,n){const p=[];n=n||14;for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*deg;p.push([c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),z])}return p}

/* ---------------- st-supports ---------------- */
const SK=["roller","smooth","cable","pin","fixed"],SN={roller:"roller",smooth:"smooth contact",cable:"cable",pin:"pin",fixed:"fixed"};
/* A flat, face-on side view, the way a statics text draws its table of supports (round 2 of b402). The kit draws it with the
   view locked (K3.scene {lock:true}: no turning, no orbit mark), so nothing is seen in perspective. Slim iron beam (dp:"beam"),
   free end on the right. Ground, wall and ceiling are a line with the textbook hatch on the outside edge.
     roller = a wheel between the beam and the surface line;  smooth contact = the beam's own round foot on that line;
     cable = a rope from a ceiling line;  pin = a triangle on a ground line with the pin circle in the beam;  fixed = the beam into a wall.
   Arrow rule (one for all five): NO arrow is drawn across the beam. A force that PUSHES on the beam sits outside it with its HEAD at
   the point it acts on (head at the point): R comes from under the surface, normal to it, head at the contact; Ay comes from below,
   head at the beam under the pin or beside the wall; Ax comes from the left along the axis, head at the beam's end (through the
   wall line for a fixed end). The one force that PULLS, the cable's T, has its tail on the beam beside the eye and runs up beside
   the rope (a pull can only be drawn tail at the point). M is a counterclockwise arc about the wall end, in the free corner above
   the beam. Every unknown the readout counts is always shown; one the load leaves at zero is a short dotted stub named "= 0",
   never an arrow.
   "Load" (None / Along / Across / Twist), one orange arrow on the side the support leaves free, head on the beam: Along = along
   the beam's axis, pushed in at the free end; Across = at right angles to the beam: down through the support point for a roller,
   smooth contact, cable (hung under the eye) or pin, since any other place would also turn the beam, and at the FREE END for a
   fixed end, where the wall then answers with Ay and M; Twist = a clockwise couple, a curl round the free end.
   What holds is worked out, not listed. A support that cannot hold lets the beam go (about 400 ms, eased; Reduce Motion jumps):
   it rolls or slides along the surface, swings on the cable, or turns. The tilt is marked on the surface (or at the rope's top)
   with a small arc and its value. Figures (v.q) draw the bare support.
   b402 notation (docs/LINE_STYLE.md "Lab notation standard", Hibbeler's names): the support point is A; its reactions are
   A_x, A_y and M_A (pin, fixed end), N_A (the normal push of a roller or smooth contact) and T (the cable's pull); the
   applied force is F (b402 polish, was P: only taught names, see LINE_STYLE) and the applied couple M. Real subscripts (sym, a tspan one size down), upright letters. The tilt reads
   θ = ±n° with the slider's sign: + turns the surface, or the cable, counterclockwise. Zero reactions: four dots along the
   line of action and "= 0" beside their middle, never at their end (a label at the end of a dotted line reads as a leader). */
const sym=(b,s,fs,rest)=>b+(s?`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:""):(rest||""));
const SYM={Ax:["A","x"],Ay:["A","y"],N:["N","A"],T:["T",""],M:["M","A"]};
picP("st-supports",()=>pickc("push","Load",[[0,"None"],[1,"Along"],[2,"Across"],[3,"Twist"]],0),"Load: a support pushes back only on a load it can stop. N is the usual letter for a push at right angles to a surface, and T for a cable's pull.",(v,r0,o0,bs)=>{
 const k=SK.includes(v.k)?v.k:SK[+v.k]||"pin",lab=!v.q,pu=lab?Math.round(+v.push||0):0,tl=k=="roller"||k=="smooth"||k=="cable";
 const H=v.q?150:214,sc=v.q?H/190:1,thd=tl?+v.th||0:0,th=thd*deg,cs=Math.cos(th),sn=Math.sin(th),hb=.27,hz=.3,Zf=hz+.3,X1=4.2;
 const nrm=[-sn,cs,0],tng=[cs,sn,0],cab=[-sn,cs,0],Lv=pu==1?[-1,0]:pu==2?[0,-1]:null;   /* b402: the cable leans counterclockwise for + θ, as the surface turns */
 const nm=(n,fs,rest)=>{const q=SYM[n]||[n,""];return sym(q[0],q[1],fs,rest)};
 /* what the support can give against this load: nz = the reactions that are not zero, hold = they balance it */
 const nz={};let hold=false,mv=0;
 if(pu){if(k=="fixed"){hold=true;if(pu==1)nz.Ax=1;if(pu==2){nz.Ay=1;nz.M=1}if(pu==3)nz.M=1}
  else if(k=="pin"){hold=pu<3;if(pu==1)nz.Ax=1;if(pu==2)nz.Ay=1}
  else if(pu<3){const u=k=="cable"?cab:nrm,c=-(Lv[0]*u[0]+Lv[1]*u[1]),x=Math.abs(Lv[0]*u[1]-Lv[1]*u[0]);if(c>1e-6)nz[k=="cable"?"T":"N"]=1;hold=c>1e-6&&x<1e-6;mv=Math.sign(Lv[0]*tng[0]+Lv[1]*tng[1])}}
 const go=pu&&!hold,e=lab?ease(bs,"go",go?1:0,400,k+pu+(tl?v.th:"")):0,TWD=11;
 const S=K3.scene({W:300,H,s:33*sc,at:[2.05,k=="cable"?.3:k=="fixed"?-.05:k=="pin"?-.35:-.5,0],yaw:0,pitch:0,d:0,lock:true,cy:H*.5+(v.q?0:3),line:true});
 const xA=1.15,rw=.4,c0=[xA,k=="smooth"?-hb-.25:-hb-rw,0],ct=[c0[0]-rw*nrm[0],c0[1]-rw*nrm[1]],gap=-hb-ct[1],hC=2.15,eye=[.9,hb+.07],anc=[eye[0]-hC*sn/cs,eye[1]+hC],xP=.45,GT=.07;
 /* how far the beam has gone: a slide D, or a turn of ang degrees about P */
 let D=[0,0,0],P=[0,0,0],ang=0;
 if(go&&pu<3){if(k=="cable"){const ph=(pu==1?-13:-Math.sign(thd)*Math.min(13,Math.abs(thd)))*deg*e,dx=eye[0]-anc[0],dy=eye[1]-anc[1];D=[anc[0]+dx*Math.cos(ph)-dy*Math.sin(ph)-eye[0],anc[1]+dx*Math.sin(ph)+dy*Math.cos(ph)-eye[1],0]}
  else D=V.mul(tng,mv*.3*e)}
 if(go&&pu==3){ang=-TWD*e;P=k=="cable"?[eye[0],eye[1],0]:k=="pin"?[xP,0,0]:c0}
 const T=p=>{const c=Math.cos(ang*deg),s=Math.sin(ang*deg),x=p[0]-P[0],y=p[1]-P[1];return [P[0]+x*c-y*s+D[0],P[1]+x*s+y*c+D[1],p[2]||0]};
 const beam=(x0,x1,zb)=>S.box([0,0,0],[x1-x0,2*hb,2*hz],{c:"iron",dp:"beam",zb:zb||0,tf:K3.tf(T([(x0+x1)/2,0,0]),0,0,ang)});
 /* the textbook hatch: short strokes hanging dt off the outside edge, from p0 every du, left out where skip(i) says an arrow crosses */
 const ticks=(p0,du,n,dt,skip)=>{if(S.ex&&!K3.GROUNDMARK)return;   /* new drawing: kept while K3.GROUNDMARK (fix round: a bare base did not read as ground) */
  for(let i=0;i<n;i++){if(skip&&skip(i))continue;const a=[p0[0]+du[0]*i,p0[1]+du[1]*i,0];S.line(a,[a[0]+dt[0],a[1]+dt[1],0],"mu",.9)}};
 const lbl=(p,s,o,z)=>S.label(p,s,Object.assign({c:"blue",w:700,fs:z?11:13},o));
 /* a reaction that pushes: head at tip, coming along u from outside the beam. At zero: four dots along the same line, ending
    at the point, and "<name> = 0" beside their middle on the side zo says ({dx,dy,a}), never at their far end */
 const rc=(n,tip,u,L,txt,zo)=>{const z=pu&&!nz[n],tail=V.sub(tip,V.mul(u,z?.62:L));
  if(z){for(let i=0;i<4;i++)S.dot(V.sub(tip,V.mul(u,.14+.16*i)),1.5,"blue");lbl(V.sub(tip,V.mul(u,.38)),nm(n,11," = 0"),zo,1);return tail}
  S.arrow(tail,tip,"blue",{fix:"tip"});const o=away(S,tail,tip,8);lbl(tail,txt||nm(n,13),{dx:o.dx,dy:o.dy,a:o.a});return tail};
 /* the point the support acts at, named A (grey, as a point name) */
 const ptA=(p,o)=>S.label(p,"A",Object.assign({c:"mu",w:700,fs:12},o));
 const tv="θ = "+fx(thd,0)+"°";   /* the tilt with the slider's sign */
 /* the tilt, marked where the line leaves the level: a short level line, a small arc, and θ with the slider's sign */
 const tilt=(p,a0,a1,r,ap)=>{if(!thd)return;const m=(a0+a1)/2*deg;S.line(p,[p[0]+(r+.25)*Math.cos(a0*deg),p[1]+(r+.25)*Math.sin(a0*deg),Zf],"mu",.9);
  S.path(arc(p,r,a0,a1,Zf),"mu",1.1,null,{top:1});
  if(ap){S.label(p,tv,{dx:ap*7,dy:4,a:ap>0?"start":"end",c:"mu",w:700,fs:10.5});return}   /* beside the wedge's point, on the outside: clear of N_A, which comes from under the surface */
  if(Math.abs(thd)<30){const aw=(a0-Math.sign(a1-a0)*90)*deg,ca=Math.cos(aw);S.label([p[0]+r*.8*Math.cos(a0*deg),p[1]+r*.8*Math.sin(a0*deg),Zf],tv,{dx:12*ca,dy:3.5-10*Math.sin(aw),a:ca>.3?"start":ca<-.3?"end":"middle",c:"mu",w:700,fs:10.5})}   /* a narrow wedge: the value sits outside it, beside the level line */
  else S.label([p[0]+(r+.5)*Math.cos(m),p[1]+(r+.5)*Math.sin(m),Zf],tv,{dx:0,dy:3.5,c:"mu",w:700,fs:10.5})};
 let A=null;   /* A = the point on the beam the support acts at */
 if(k=="roller"||k=="smooth"){
  /* surface line: its top passes through the contact; the uphill end stops short of the beam, also once the beam has slid or turned */
  const lim=Math.abs(sn)>1e-6?gap/Math.abs(sn)-.65:9,up=pu==3&&sn>0?Math.max(.3,Math.min(.7,gap/(sn+.2*cs)-.45)):Math.max(.3,Math.min(1.5,lim)),dn=2.1;
  const sL=sn>0?dn:sn<0?up:1.5,sR=sn>0?up:sn<0?dn:1.5,len=sL+sR,sm=(sR-sL)/2,pc=[ct[0]+sm*tng[0]-GT/2*nrm[0],ct[1]+sm*tng[1]-GT/2*nrm[1],0];
  S.box([0,0,0],[len,GT,2*hz],{c:"iron",ew:.9,ds:k=="smooth"?"contact:beam":undefined,tf:K3.tf(pc,0,0,thd),world:"ground",mf:"+y"});
  const s0=-sL+.12,nT=Math.floor((len-.24)/.22)+1,low=sn>0?-sL:sR;   /* low = the low end, where the tilt is marked */
  ticks([ct[0]+s0*tng[0]-GT*nrm[0],ct[1]+s0*tng[1]-GT*nrm[1]],V.mul(tng,.22),nT,[-.15*tng[0]-.15*nrm[0],-.15*tng[1]-.15*nrm[1]],i=>{const s=s0+.22*i+D[0]*0;return Math.abs(s-(mv*.3*e))<.3||(thd&&Math.abs(s-low)<1.1)});
  if(thd){const p=[ct[0]+low*tng[0]-GT*nrm[0],ct[1]+low*tng[1]-GT*nrm[1],Zf];if(sn>0)tilt(p,0,thd,.7,-1);else tilt(p,180,180+thd,.7,1)}
  if(k=="roller"){const c=[c0[0]+D[0],c0[1]+D[1]];S.cyl([c[0],c[1],-.03],[c[0],c[1],.03],rw,{c:"mu",ds:"roller:beam",ew:.9},{n:24});   /* hardware grey (--mu, darker in the light look): alu, then steel, were too pale to see on the light look */
   /* the wheel is carried by the beam: a small bracket from the beam down to the axle (part of the beam), so N_A at the wheel's contact reads as a force on the beam */
   S.extrude([[-.3,rw],[.3,rw],[.08,-.06],[-.08,-.06]],.1,{c:"iron",dp:"beam",ew:.9,zb:60,tf:K3.tf(T([c0[0],c0[1],.04]),0,0,ang)});S.cyl([c[0],c[1],-.05],[c[0],c[1],.17],.06,{c:"brass",ds:"roller:beam",ew:.9,zb:90},{n:12})}
  else{const pf=[[-rw,.25],[rw,.25]];for(let i=0;i<=16;i++){const a=-Math.PI*i/16;pf.push([rw*Math.cos(a),rw*Math.sin(a)])}pf.reverse();
   S.extrude(pf,2*hz,{c:"iron",dp:"beam",tf:K3.tf(T([c0[0],c0[1],0]),0,0,ang)})}
  beam(0,X1,50);
  const tip=[ct[0]+D[0],ct[1]+D[1],Zf];rc("N",tip,nrm,v.q?1.5:1.25,v.q?nm("N",13," = "+(v.R||200)+" N"):0,sn<-1e-6?{dx:-9,dy:4,a:"end"}:{dx:9,dy:4,a:"start"});   /* "N_A = 0" on the side the surface rises (b402 polish: on the falling side the hatch pushed it 25 px off the dots) */
  A=[xA,hb,Zf];if(lab){const sa=sn>=0?-1:1;ptA([c0[0]+D[0]+sa*(rw+.2),c0[1]+D[1],Zf],{dx:0,dy:4,a:sa<0?"end":"start"})}}   /* A beside the wheel (or foot), on the downhill side */
 else if(k=="cable"){
  beam(0,X1);
  S.box([0,0,0],[.22,.14,2*hz],{c:"mu",ds:"contact:beam",ew:.9,tf:K3.tf(T([eye[0],eye[1],0]),0,0,ang)});
  const top=anc[1],xc=1.0,w0=4.6;S.box([xc,top+GT/2,0],[w0,GT,2*hz],{c:"iron",ew:.9,world:"fixed",mf:"-y"});
  ticks([xc-w0/2+.1,top+GT],[.22,0],Math.floor((w0-.2)/.22)+1,[.15,.15]);
  const e2=T([eye[0],eye[1]+.07,0]),an=[anc[0],anc[1],0],d=V.norm(V.sub(an,e2));S.tube([e2,an],.045,{c:"mu",ds:"contact:beam"},6);   /* hardware grey (--mu) and a little thicker (.03 was 2 px): steel was too faint on the light look */
  if(thd&&!go)tilt([anc[0],anc[1],Zf],270,270+thd,.5);
  /* T pulls on the beam: drawn on the rope's own line through the attachment point (b402), tail at the eye, head up the rope */
  const sd=d[0]>.02?-1:1,z=pu&&!nz.T,a=[e2[0],e2[1],Zf],Lr=Math.hypot(an[0]-e2[0],an[1]-e2[1]),b=V.add(a,V.mul(d,z?.62:Math.min(1.15,Lr-(thd&&!go?1:.4))));   /* b402: the rope is 2.15 high so the T arrow (at least 39 px, kit rule) ends below the θ arc and its .75 reference line */
  if(z)for(let i=0;i<4;i++)S.dot(V.add(a,V.mul(d,.14+.16*i)),1.5,"blue");else S.arrow(a,b,"blue",{});
  lbl(V.add(a,V.mul(d,z?.38:.62)),nm("T",z?11:13,z?" = 0":""),{dx:sd*9,dy:4,a:sd>0?"start":"end"},z);
  A=[eye[0],0,Zf];if(lab)ptA(T([eye[0],hb,Zf]),{dx:-sd*10,dy:-5,a:sd>0?"end":"start"})}
 else if(k=="pin"){const gy=-hb-.8,hwd=.95;
  /* a triangle on a ground line, drawn in front of the beam with its apex at the pin, and the pin circle on top (b402: the apex
     was hidden behind the beam, so the triangle met nothing) */
  S.box([xP,gy-GT/2,0],[2.3,GT,2*hz],{c:"iron",ew:.9,world:"ground",mf:"+y"});ticks([xP-1.05,gy-GT],[.22,0],10,[-.15,-.15],i=>Math.abs(-1.05+.22*i-.075)<.3);
  beam(0,X1);
  S.extrude([[-hwd,gy],[hwd,gy],[0,0]],.06,{c:"alu",ds:"pin:beam",ew:.9,zb:120,tf:K3.tf([xP,0,hz+.05],0,0,0)});   /* b402: the textbook pin symbol, drawn in front of the beam with its apex on the pin circle */
  S.cyl([xP,0,hz+.1],[xP,0,hz+.14],.11,{c:"brass",ds:"pin:beam",ew:.9,zb:160},{n:16});
  A=[xP,0,Zf];
  rc("Ax",T([0,0,Zf]),[1,0,0],1.2,0,{dx:6,dy:-7,a:"end"});rc("Ay",[xP,-.11,Zf],[0,1,0],1.75,0,{dx:-27,dy:4,a:"end"});
  if(lab)ptA(T([xP+.2,hb,Zf]),{dx:6,dy:-6,a:"start"})}   /* A at the pin: on the beam's top edge just right of it (readers: A under the beam read as the triangle's corner) */
 else{S.box([-.06,0,0],[.12,2.1,2*hz],{c:"iron",ds:"fixed:beam",ew:.9,zb:100,world:"fixed",mf:"+x"});ticks([-.12,-.95],[0,.22],10,[-.15,-.15],i=>Math.abs(-.95+.22*i-.075)<.3);beam(-.04,X1);
  A=[0,0,Zf];
  /* b402 polish: A_x = 0 sits on the beam side at A (it was left of the wall, out among the hatching): four dots along the
     beam's axis ending at the wall face, and the name just above the beam, right of the point name A. A real A_x is still the
     push from the wall side, head at the beam's end. */
  /* b403: the dots run a little further (to .82) and the name starts at 1.0, so "A" and "A_x = 0" no longer sit side by side
     and read as one ("A A_x = 0", Fixed + Twist / Across); the name stays above the dots' outer half, within 16 px of them */
  if(pu&&!nz.Ax){for(let i=0;i<4;i++)S.dot([.13+.23*i,0,Zf],1.5,"blue");lbl([1.0,hb,Zf],nm("Ax",11," = 0"),{dx:0,dy:-3,a:"start"},1)}
  else rc("Ax",[-.12,0,Zf],[1,0,0],1.2,0,{dx:2,dy:15,a:"end"});
  rc("Ay",[.5,-hb,Zf],[0,1,0],1.25,0,{dx:9,dy:4,a:"start"});   /* b402: just off the wall face (arrowstd: not running along it), where A is (readers: "Ay is not at the support") */
  {const z=pu&&!nz.M,r=z?1.05:1.4,a0=z?50:36,a1=z?85:68;   /* b402 polish: the arc starts higher (36, was 22; dots 50 to 85), clear of the A_x = 0 name */
   if(z)for(let i=0;i<5;i++){const a=(a0+(a1-a0)*i/4)*deg;S.dot([r*Math.cos(a),r*Math.sin(a),Zf],1.5,"blue")}
   else S.curl(A,[0,0,1],r,{col:"blue",frac:0,place:false,from:[r*Math.cos(a0*deg),r*Math.sin(a0*deg),Zf]});
   const m=(z?45:76)*deg;lbl([(r+.12)*Math.cos(m),(r+.12)*Math.sin(m),Zf],nm("M",z?11:13,z?" = 0":""),z?{dx:5,dy:-2,a:"start"}:{dx:0,dy:-5},z)}
  if(lab)ptA([.08,hb,Zf],{dx:3,dy:-6,a:"start"})}   /* A on the beam's top corner at the wall: the M_A arc is centred there, A_y and A_x act there */
 /* the applied load (orange), head on the beam, on the side the support leaves free: a force F, or a couple M (b402 polish: F,
    the letter the statics lessons up to st-eq-1 use for a force; P was never shown there) */
 const ld=(p,s,o)=>S.label(p,s,Object.assign({c:"orange",w:700,fs:13},o));
 if(pu==1){const a=T([X1+1.3,0,Zf]),b2=T([X1+.02,0,Zf]);S.arrow(a,b2,"orange",{fix:"tip"});ld(a,"F",{dx:-8,dy:-8})}
 if(pu==2){if(k=="cable"){const a=T([A[0],-hb,Zf]),b2=[a[0],a[1]-1.15,a[2]];S.arrow(a,b2,"orange",{});ld(V.lerp(a,b2,.6),"F",{dx:8,dy:4,a:"start"})}
  else{const x=k=="fixed"?X1-.2:A[0],a=T([x,hb+1.2,Zf]),b2=T([x,hb+.01,Zf]);S.arrow(a,b2,"orange",{fix:"tip"});ld(a,"F",{dx:8,dy:8,a:"start"})}}
 if(pu==3){const r=.72,a0=100*deg,cc=[X1,0,Zf],c=T(cc);S.curl(c,[0,0,-1],r,{frac:200/360,col:"orange",place:false,from:T([cc[0]+r*Math.cos(a0),r*Math.sin(a0),Zf])});ld(T([X1+r,0,Zf]),"M",{dx:7,dy:4,a:"start"})}
 /* one caption under the picture: what is unknown, or what the support does with this load */
 const NM={roller:"a roller",smooth:"a smooth contact",cable:"a cable",pin:"a pin"},won=Object.keys(nz),C=n=>nm(n,11.5);
 const cap=!pu?{roller:"1 unknown: "+C("N")+", normal to the surface",smooth:"1 unknown: "+C("N")+", normal to the surface",cable:"1 unknown: T, along the cable",pin:"2 unknowns: "+C("Ax")+" and "+C("Ay"),fixed:"3 unknowns: "+C("Ax")+", "+C("Ay")+" and "+C("M")}[k]
  :hold?"Holds: "+(won.length>1?won.map(C).join(" and ")+" balance":C(won[0])+" balances")+(pu==3?" M":" F"):pu==3?"Turns: "+NM[k]+" gives no moment":k=="cable"?"Swings: a cable only pulls along itself":(k=="roller"?"Rolls":"Slides")+" away: nothing acts along the surface";
 const extra=v.q?"":note("forces on the beam")+txt(150,H-7,cap,{fs:11.5,w:700});
 return S.svg(extra)});

/* ---------------- st-beam ---------------- */
/* line style (docs/LINE_STYLE.md): steel I-beam (dp:"beam"), pin = clevis + pin through the web at A, roller under B.
   Local helper ibL = I-beam extrusion tagged as a part (could join the kit as S.ibeam). */
K3.pic("st-beam",(v)=>{
 const L=v.L||4,a=v.a,P=v.P,loads=[[a,P]];if(v.P2)loads.push([v.a2,v.P2]);if(v.W)loads.push([L/2,v.W]);
 const R=STB.react(loads,0,L),H=v.q?82+(v.P2?96:74):250,ku=6.2/L,X=x=>x*ku,kf=.0021,hh=.55,ytop=hh/2;
 const rng=v.q?5.1:6.85,S=K3.scene({W:300,H,s:v.q?Math.min(33,(H-24)/rng):29,at:[3.1,v.q?.5:-1.05,0],yaw:20,pitch:15,d:0,cy:H*.5,line:true,nt:!v.q});
 const bw=.7,tf=.09,tw=.08,pf=[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
 /* b400 (lab only): an exaggerated sag under the loads, simply supported elastic shape P·b·x(L² − b² − x²)/(6EIL) summed over the
    loads, scaled so 1000 N at mid-span sags 0.3 units (about 9 px); the figures (v.q) stay straight */
 const sag0=x=>{if(v.q)return 0;let y=0;loads.forEach(([xa,F])=>{const b=L-xa;y+=F*(x<=xa?b*x*(L*L-b*b-x*x):xa*(L-x)*(L*L-xa*xa-(L-x)*(L-x)))/(6*L)});return y*.3/(1000*L*L*L/48)},x7=.7/ku,sag=x=>x<x7?0:sag0(x)-sag0(x7)*(L-x)/(L-x7);   /* drawn from the pin piece on (0 to 0.7 units stays straight, so the paint order at the pin holds) */
 if(v.q)[[0,.7],[.7,6.2]].forEach(([x0,x1])=>S.extrude(pf,x1-x0,{c:"iron",dp:"beam",tf:K3.tf([(x0+x1)/2,0,0],0,90,0)}));   /* two pieces so the painter's sort stays right at the pin */
 else{/* one sheet per side of the I section, bent along the sag (no seams across the beam), and the two end faces */
  const mt={c:"iron",dp:"beam"},at=(x,q)=>[x,-sag(x/ku)+q[1],-q[0]];
  S.extrude(pf,.7,{c:"iron",dp:"beam",tf:K3.tf([.35,0,0],0,90,0)});   /* the end at the pin: one straight piece, so the painter's sort stays right there */
  pf.forEach((a,i)=>{const b=pf[(i+1)%pf.length];S.surf((u,w)=>at(.7+5.5*u,[a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w]),6,1,mt)});
  S.poly(pf.map(q=>at(6.2,q)),mt)}
 /* pin at A: pin through the web near the end, clevis plates either side of the flanges. Written here, not S.pin /
    S.roller: the kit's steel hardware tints to the rubber colour in dark and fails the colour check (alu is used). */
 [-.55,.55].forEach(z=>S.box([.3,-.25,z],[.45,.7,.2],{c:"alu",ds:"pin:beam",ew:.9}));
 [[-.7,-.36],[-.36,-.04],[.04,.36],[.36,.7]].forEach(([z0,z1])=>S.cyl([.3,0,z0],[.3,0,z1],.1,{c:"alu",ds:"pin:beam",ew:.9},{n:16}));   /* cut at the flanges and the web so the painter's sort stays right */
 /* roller at B: a roller under the beam on its surface (iron block) */
 S.cyl([6.2,-hh/2-.3,-.6],[6.2,-hh/2-.3,.6],.3,{c:"alu",ds:"roller:beam",ew:.9},{n:16});
 S.box([6.2,-hh/2-.6-.1,0],[1.3,.2,1.3],{c:"iron",ew:.9});
 S.label([0,-.9,.6],"A",{dx:-22,dy:8,c:"mu",w:700,fs:12,lead:true});S.label([6.2,-1.1,.6],"B",{dx:22,dy:8,c:"mu",w:700,fs:12,lead:true});
 const arrows=[[a,P,P+" N","orange",0]];if(v.P2)arrows.push([v.a2,v.P2,v.P2+" N","orange",0]);if(v.W)arrows.push([L/2,v.W,"weight "+fx(v.W,0)+" N","mu",1]);
 /* b403: in the lab every arrow (loads and reactions) is drawn to one force scale: 40 px (the arrow standard's minimum) at 0 N up
    to 70 px at the largest total load the sliders allow, so a bigger force is always a longer arrow (the 600 N load was shorter
    than the 450 N reaction: loads used F*kf clamped to the minimum, reactions their own range). Lesson figures keep F*kf. */
 const Fm=v.q?1:Math.max(1,K3.vrange(q=>(+q.P||0)+(+q.P2||0)+(+q.W||0),v)[1]),Lf=F=>40+30*Math.min(1,Math.abs(F)/Fm);
 arrows.forEach(([x,F,l,c,z])=>{const Lp=Math.max(.35,F*kf),px=X(x),yt=ytop-sag(x);if(v.q){S.arrow([px,yt+Lp,0],[px,yt,0],c,{w:2.2});S.label([px,yt+Lp,0],l,{dx:0,dy:-8,c,w:700,fs:11});return}
  const ku2=S.P([px,yt,0])[1]-S.P([px,yt+1,0])[1],tl=[px,yt+Lf(F)/ku2,0],ty=S.P(tl)[1];S.arrow(tl,[px,yt,0],c,{fix:"tip"});S.label(tl,l,{dx:8,dy:Math.max(4,27-ty),a:"start",c,w:700,fs:11})});   /* lab: the label beside the tail (above it, a long arrow's label met the top note) */
 if(!v.q){/* b400: each reaction under its support (A: the clevis, B: the roller's block), tip on the support, length following its
    value over the lab's own range (arrow standard); a reaction of 0 N draws no arrow */
  const rq=(q,k)=>{const ls=[[q.a,q.P]];if(q.P2)ls.push([q.a2,q.P2]);if(q.W)ls.push([(q.L||4)/2,q.W]);return STB.react(ls,0,q.L||4)[k]};
  const ya=-.6,yb=-hh/2-.6-.2,Z=.65;
  if(R.A>.5)S.arrow([.3,ya-1.5,Z],[.3,ya,Z],"blue",{len:Lf(R.A),fix:"tip"});
  S.label([.3,ya-1.5,Z],sym("R","A",11," = "+fx(R.A,0)+" N"),{dx:8,dy:4,a:"start",c:"blue",w:700,fs:11});
  if(R.B>.5)S.arrow([6.2,yb-1.5,Z],[6.2,yb,Z],"blue",{len:Lf(R.B),fix:"tip"});
  S.label([6.2,yb-1.5,Z],sym("R","B",11," = "+fx(R.B,0)+" N"),{dx:-8,dy:4,a:"end",c:"blue",w:700,fs:11});
  /* the moment point: A and B on their supports' own centres (the pin, the roller's axle), on the line each reaction acts
     along, so the dot never sits under the load arrow's tip when the load is at a support (b403: at "Load position from A" = 0
     it did); the load point stays on the beam under the load */
  const pt=+v.pt||0;if(pt==0)S.dot([.3,0,.72],4.2,"blue");else if(pt==1)S.dot([6.2,-hh/2-.3,.62],4.2,"blue");else{const xp=X(a);S.dot([xp,ytop-sag(xp/ku)+.02,.4],4.2,"blue")}}
 const yd=v.q?-1.75:-4.15;if(a>0&&Math.abs(a-L)>.005)dim(S,[0,yd,.95],[X(a),yd,.95],fx(a,2)+" m",-7);
 dim(S,[0,yd-.45,.95],[6.2,yd-.45,.95],fx(L,2)+" m",v.q?-7:16);

 return S.svg(note(v.q?"beam on a pin (A) and a roller (B)":"sag drawn exaggerated · up and CCW +"))});

/* ---------------- st-truss (Pratt and the triangle) ---------------- */
/* line style (docs/LINE_STYLE.md): all bars are one part "truss" (boxes in one plane, each a hair thicker than the last so
   coplanar faces never tie). Blue = tension, orange = compression, steel = near-zero. Alu gusset discs sit on both faces of
   every free joint (contact); the pin joint at A is a clevis with the pin through the bars, the roller joint is a roller
   under the bar, with the bar ends meeting at the joint centre. */
K3.pic("st-truss",(v)=>{
 if(v.zf)return "";
 const tri=!!v.tri,G=tri?STT.TRI(v.w||4,v.h||1.5):STT.PRATT,loads=tri?{2:[0,-v.P]}:{[+v.j]:[0,-v.P]},Rr=STT.solve(G.J,G.M,G.S,loads);if(!Rr)return "";
 const y0=v.w>5?196:150,H=v.q?(tri?y0+68:228):200,wmax=tri?(v.w||4):6,g=Math.min(1,5.6/wmax),Q=i=>[G.J[i][0]*g,G.J[i][1]*g],bh=.17,bz=.3;
 const hMax=Math.max(...G.J.map(j=>j[1]))*g;
 const S=K3.scene({W:300,H,s:Math.min(40,(H-40)/(hMax+3.2)),at:[wmax*g/2,hMax*.45,0],yaw:15,pitch:15,d:0,cy:H*.5+(v.q?0:6),line:true,nt:true});
 const fm=Math.max(...Rr.f.map(Math.abs),1),iA=G.S[0][0],iB=G.S[2][0];
 const gr=.22,gh=.25,tr=.17;   /* gusset plate radius / outer face z, bar-end trim from the joint centre */
 G.M.forEach(([i,j],k)=>{const A=Q(i),B=Q(j),f=Rr.f[k],dx=B[0]-A[0],dy=B[1]-A[1],L0=Math.hypot(dx,dy),len=L0-2*tr,ang=Math.atan2(dy,dx)/deg,mid=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  const c=v.q||Math.abs(f)<.5?"steel":f>0?"blue":"orange";
  S.box([0,0,0],[len,bh,bz],{c,dp:"truss",zb:-50,tf:K3.tf([mid[0],mid[1],0],0,0,ang)})});
 /* gusset plates: one round plate on the front face of the bars at every joint (the back one is left out to save shapes) */
 G.J.forEach((j,i)=>{const p=Q(i);S.cyl([p[0],p[1],bz/2+.002],[p[0],p[1],gh],gr,{c:"alu",dp:"truss",ew:.9},{n:8})});
 const s0=Q(iA),s1=Q(iB),px=s0[0],py=s0[1],pr=.1,hp=.55,w=.14;
 /* pin at A: clevis plates outside the gussets, pin cut at every face so each piece sorts alone (the inner pieces are hidden inside the bars and plates) */
 [-1,1].forEach(sg=>S.box([px,py-.35,sg*(hp-w/2)],[.9,1.1,w],{c:"iron",ds:"pin:truss",ew:.9,zb:sg<0?-200:0}));
 [-hp-.06,-hp,-hp+w,-bz/2,bz/2,gh,hp-w,hp,hp+.06].forEach((z,m,zs)=>{if(m<zs.length-1){const z1=zs[m+1];S.cyl([px,py,z],[px,py,z1],pr*(m==2||m==5?.999:1),{c:"alu",ds:"pin:truss",ew:.9,zb:m<2?-250:z1<=gh+.001||m==6?-150:0},{n:8,caps:m==0||m==7?undefined:false})}});
 /* roller at B: one roller under the gusset */
 const ry=s1[1]-gr-.3+.03;   /* own roller (S.roller can't take zb): painted before the bars so their back half sorts right */
 S.cyl([s1[0],ry,-.5],[s1[0],ry,.5],.3,{c:"alu",ds:"roller:truss",ew:.9,zb:-75},{n:12});
 S.box([s1[0],ry-.3-.125,0],[1.4,.25,1.1],{c:"iron",ew:.9,zb:-75});
 Object.entries(loads).forEach(([i,[,fy]])=>{const p=Q(+i),top=G.J[+i][1]>0,Lp=.45+v.P*.0004;
  if(top){S.arrow([p[0],p[1]+.3+Lp,0],[p[0],p[1]+.15,0],"orange",{v,val:q=>+q.P,max:46});S.label([p[0],p[1]+.3+Lp,0],fx(-fy,0)+" N",{dx:-8,dy:8,a:"end",c:"orange",w:700,fs:12})}   /* b399: beside the tail (as st-strut): above it, the frame top held the text while the value-scaled tail (b392) rose into it */
  else{S.arrow([p[0],p[1]-.24,0],[p[0],p[1]-.3-Lp,0],"orange",{v,val:q=>+q.P,max:46});S.label([p[0],p[1]-.3-Lp,0],fx(-fy,0)+" N",{dx:0,dy:16,c:"orange",w:700,fs:12})}});
 S.label([s0[0],s0[1]-1.3,.75],G.names[iA],{dx:-6,dy:26,c:"mu",w:700,fs:12,lead:true});S.label([s1[0],s1[1]-1.3,.75],G.names[iB],{dx:6,dy:26,c:"mu",w:700,fs:12,lead:true});
 if(!v.q){const iT=Rr.f.indexOf(Math.max(...Rr.f)),iC=Rr.f.indexOf(Math.min(...Rr.f));
  [[iT,"blue","T",-1],[iC,"orange","C",1]].forEach(([k,c,t,sg])=>{const f=Rr.f[k];if(Math.abs(f)<.5)return;const [i,j]=G.M[k],A=Q(i),B=Q(j),m=[(A[0]+B[0])/2,(A[1]+B[1])/2,bz/2+.1],side=m[0]<Q(+Object.keys(loads)[0])[0]-.01?-1:1;
   const sd=t=="T"&&m[0]<Q(+Object.keys(loads)[0])[0]+.3?-1:side;S.label(m,fx(Math.abs(f),0)+" N "+t,{dx:sd*(t=="T"?24:26),dy:t=="T"?58:-50,a:sd>0?"start":"end",c,w:700,fs:11,lead:true})})}
 else if(tri)S.label([wmax*g/2,-.1,0],"w "+fx(v.w||4,1)+" m · h "+fx(v.h||1.5,1)+" m",{dx:0,dy:44,c:"mu",w:700,fs:10});
 else S.label([3*g,-.1,0],"panels 2 m · height 1.5 m",{dx:0,dy:44,c:"mu",w:700,fs:10});
 return S.svg(note(v.q?(tri?"pin at A, roller at B · pinned joints":"pin at A, roller at G · pinned joints"):"blue T = tension · orange C = compression"))});

/* ---------------- st-strut ---------------- */
/* line style: steel I-beam (part "beam") pinned to an iron wall at A; blue strut (part "strut") from the wall to D under the beam,
   pins drawn as brass stubs either side of each joint; load in orange, strut force along the strut (label). */
K3.pic("st-strut",(v)=>{
 const L=v.L||2,th=v.th*deg,g=3,drop=v.d*Math.tan(th)*g,dx=v.d*g,tx=L*g,hh=.6,Z=.85;
 const S=K3.scene({W:300,H:254,s:Math.min(30,215/(drop+4.8)),at:[2.6,-drop/2+.1,0],yaw:20,pitch:13,d:0,cy:122,line:true,nt:true});
 const foot=[0,-drop,0],u=[Math.cos(th),Math.sin(th),0],e=V.sub([dx,0,0],V.mul(u,(hh/2)/Math.sin(th))),len=V.len(V.sub(e,foot)),mid=lerp(foot,e,.5);
 /* wall block with a hatched front, painted after the parts (its front corner is nearer than the beam end) */
 S.box([-.65,(2.9-drop-.9)/2,0],[1.3,drop+4.3,.8],{c:"iron",ds:"contact:beam",ew:.9,zb:100,world:"fixed",mf:"+x"});
 hatchTop(S,[-1.3,-drop-1.05,.402],[1.3,0,0],[0,drop+4.3,0],"mu",.28);
 const bw=.75,tf=.1,tw=.09,pf=[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
 [[0,dx],[dx,tx]].forEach(([x0,x1])=>{const n=Math.max(1,Math.ceil((x1-x0)/1.6)),sg=(x1-x0)/n;for(let i=0;i<n;i++)S.extrude(pf,sg,{c:"steel",dp:"beam",tf:K3.tf([x0+sg*(i+.5),0,0],0,90,0)})});//pf,x1-x0,{c:"steel",dp:"beam",tf:K3.tf([(x0+x1)/2,0,0],0,90,0)}));
 S.box([0,0,0],[len,.3,.74],{c:"blue",dp:"strut",zb:-40,tf:K3.tf(mid,0,0,v.th)});
 /* pins: brass stubs in front of and behind each joint */
 const stub=(p,z0,z1,part)=>[[-z1,-z0],[z0,z1]].forEach(([a,b])=>S.cyl([p[0],p[1],a],[p[0],p[1],b],.15,{c:"brass",ds:"pin:"+part,ew:.9,zb:a<0?-60:(p[0]<.01?200:120)},{n:14}));
 stub([0,0],.375,.8,"beam");stub([0,-drop],.38,.8,"strut");stub([e[0],e[1]],.375,.8,"strut");
 S.line(foot,[dx,-drop,0],"mu",1,"3 4",{top:1});S.path(arc([0,-drop],Math.min(1.7,dx*.5),0,v.th,Z),"mu",1.3,null,{top:1});
 S.label([Math.min(1.7,dx*.5)*Math.cos(th/2),-drop+Math.min(1.7,dx*.5)*Math.sin(th/2),Z],v.th+"\u00b0",{dx:34,dy:20,a:"start",c:"mu",w:700,fs:11,lead:true});
 const Lp=.7+v.P*.0016;S.arrow([tx,hh/2+Lp,0],[tx,hh/2,0],"orange",{w:2.6});S.label([tx,hh/2+Lp,0],v.P+" N",{dx:8,dy:8,a:"start",c:"orange",w:700,fs:12});
 S.label([0,.3,.6],"A",{dx:22,dy:-26,c:"mu",w:700,fs:12,lead:true});S.label([dx,-hh/2,.6],"D",{dx:0,dy:26,c:"mu",w:700,fs:12,lead:true});
 const yb=-drop-1.5,F=v.P*L/(v.d*Math.sin(th));
 dim(S,[0,yb,Z],[dx,yb,Z],"",0);S.label([dx,yb,Z],"AD "+fx(v.d,1)+" m",{dx:9,dy:4,a:"start",c:"mu",w:700,fs:10});dim(S,[0,yb-1.4,Z],[tx,yb-1.4,Z],"AB "+fx(L,1)+" m",-6);
 if(!v.q)S.label(e,"F = "+fx(F,0)+" N",{dx:40,dy:46,a:"start",c:"blue",w:700,fs:12,lead:true});
 return S.svg()});
/* ---------------- st-fbd ---------------- */
/* line style: steel beam (part "beam") with a brass block on it; pin clevis at A, roller on a base at B. Candidate arrows keep the old
   colours (green = needed and on, red = wrong and on, faint = off). v.w/a/b/x/i are the Off/On pills. */
K3.pic("st-fbd",(v)=>{
 const H=v.q?136:176,Z=.95,S=K3.scene({W:300,H,s:v.q?31:30,at:[3.0,v.q?-.2:-.1,0],yaw:18,pitch:12,d:0,cy:H*.5+(v.q?4:0),line:true,nt:true});
 const px=.5,hw=.78,beam=(x0,x1)=>S.box([(x0+x1)/2,0,0],[x1-x0,.4,1.2],{c:"steel",dp:"beam"});
 beam(0,.95);beam(.95,6.4);
 [-1,1].forEach(sg=>S.box([px,-.35,sg*(hw-.09)],[.9,1.5,.18],{c:"alu",ds:"pin:beam",ew:.9}));
 [[-hw-.078,-hw],[hw,hw+.078]].forEach(([a,b])=>S.cyl([px,0,a],[px,0,b],.13,{c:"brass",ds:"pin:beam",ew:.9},{n:16}));
 S.box([px,-1.3,0],[1.5,.4,1.5],{c:"iron",ew:.9,zb:-50,world:"ground",mf:"+y"});S.hatch([px-.75,-1.5,.752],[1.5,0,0],[0,.4,0],"mu");
 S.cyl([5.9,-.6,-.75],[5.9,-.6,.75],.4,{c:"alu",ds:"roller:beam",ew:.9},{n:18});
 S.box([5.9,-1.2,0],[2,.4,1.6],{c:"iron",ew:.9,zb:-50,world:"ground",mf:"+y"});S.hatch([4.9,-1.4,.802],[2,0,0],[0,.4,0],"mu");
 S.box([3.0,.5,0],[.9,.6,.9],{c:"brass",dp:"box",ds:"contact:beam",ew:.9});
 S.label([px,.4,.6],"A",{dx:-20,dy:-22,c:"mu",w:700,fs:11,lead:true});S.label([5.9,-.2,.6],"B",{dx:24,dy:-24,c:"mu",w:700,fs:11,lead:true});
 if(v.q)return S.svg();
 const col=k=>+v[k]?(k=="x"||k=="i"?"var(--bad)":"var(--ok)"):"var(--fa)",wd=k=>+v[k]?2.8:1.6,num=(p,t,k,o)=>S.label(p,t,Object.assign({c:col(k),w:700,fs:12},o));
 S.arrow([3.0,2.5,Z],[3.0,.9,Z],col("w"),{flow:wd("w")});num([3.0,2.5,Z],"1","w",{dx:12,dy:2});
 S.arrow([-1.8,0,Z],[-.25,0,Z],col("a"),{flow:wd("a")});num([-1.8,0,Z],"2","a",{dx:-10,dy:4});
 S.arrow([px+.4,-2.3,Z],[px+.4,-.95,Z],col("a"),{flow:wd("a")});num([px+.4,-2.3,Z],"2","a",{dx:12,dy:6});
 S.arrow([5.9,-2.2,Z],[5.9,-1.1,Z],col("b"),{flow:wd("b")});num([5.9,-2.2,Z],"3","b",{dx:12,dy:6});
 S.arrow([4.5,-.3,Z],[4.5,-1.3,Z],col("x"),{flow:wd("x")});num([4.5,-1.3,Z],"4","x",{dx:-12,dy:8});
 S.arrow([1.3,0,Z],[2.1,0,Z],col("i"),{flow:wd("i")});S.arrow([2.1,0,Z],[1.3,0,Z],col("i"),{flow:wd("i")});num([1.7,0,Z],"5","i",{dx:-6,dy:-34,lead:true});
 return S.svg(note("which arrows go on the beam + box FBD?"))});

/* ---------------- st-twoforce ---------------- */
/* line style: steel link (part "link", a bent flat bar made of short boxes, round bosses at the ends) pinned at A and B by brass pins;
   orange force arrows along the dashed A-B line */
picP("st-twoforce",()=>pickc("side","Side force",[[0,"Off"],[1,"On"]],0),"Side force tilts both forces off the line: they turn the link.",(v)=>{
 /* b400 (lab): a bigger link (frame-filling), arrow lengths follow F (arrow standard), and the "Side force" pill tilts both pin
    forces SIDE2 degrees off line AB: still equal and opposite, but no longer on one line, so they form a couple and the link turns */
 const lab=!v.q,side=lab&&+v.side,SIDE2=25;
 const a=(v.q?Math.atan2(v.h||.4,v.w||.3):v.ang*deg),u=[Math.cos(a),Math.sin(a),0],L=lab?4.6:4.4,A=[-u[0]*L/2,-u[1]*L/2,0],B=[u[0]*L/2,u[1]*L/2,0];
 const k=1.4/30*v.bend*(lab?1.15:1),Q=[Math.sin(a)*k,-Math.cos(a)*k,0],Z=.5,len=(24+v.F*.08)/30*1.1,N=6,sg=k>0?1:-1,lx=-Math.sin(a)*sg*26,ly=-Math.cos(a)*sg*26;
 const S=lab?K3.scene({W:300,H:280,s:29,at:[0,0,0],yaw:15,pitch:12,d:0,cy:140,line:true,nt:true}):K3.scene({W:300,H:212,s:26,at:[0,-.1,0],yaw:15,pitch:12,d:0,cy:98,line:true,nt:true});
 const pt=t=>{const m=1-t;return [m*m*A[0]+2*m*t*Q[0]+t*t*B[0],m*m*A[1]+2*m*t*Q[1]+t*t*B[1],0]};
 {/* one link outline: both sides of the curve plus a round eye (r .34) at each pin, so the eyes never cut through the bar */
  const L1=[],R1=[],n6=12,ra=.34,hw=.2,ax=Math.sqrt(ra*ra-hw*hw),ph=Math.atan2(hw,-ax),tn=t=>{const m=1-t,dx=2*m*(Q[0]-A[0])+2*t*(B[0]-Q[0]),dy=2*m*(Q[1]-A[1])+2*t*(B[1]-Q[1]);return Math.atan2(dy,dx)};
  for(let i=0;i<=n6;i++){const t=ax/L+(1-2*ax/L)*i/n6,th=tn(t),p=pt(t),nx=-Math.sin(th)*hw,ny=Math.cos(th)*hw;L1.push([p[0]+nx,p[1]+ny]);R1.push([p[0]-nx,p[1]-ny])}
  const eye=(c,th0,dir)=>{const o=[],a0=th0+dir*(Math.PI-Math.atan2(hw,ax));for(let k=0;k<=10;k++){const a=a0-dir*k/10*2*(Math.PI-Math.atan2(hw,ax));o.push([c[0]+ra*Math.cos(a),c[1]+ra*Math.sin(a)])}return o};
  /* B end: left offset point first, sweep over the front to the right offset point; A end: mirrored */
  const eB=eye(B,tn(1),1),eA=eye(A,tn(0)+Math.PI,1);
  S.extrude(L1.concat(eB,R1.reverse(),eA),.3,{c:"steel",dp:"link",ew:.9})}
 [A,B].forEach(p=>{
  [[-.45,-.16],[.16,.45]].forEach(([z0,z1])=>S.cyl([p[0],p[1],z0],[p[0],p[1],z1],.14,{c:"brass",ds:"pin:link",ew:.9,zb:z0<0?-60:60},{n:12}))});
 S.line(A,B,"orange",1.2,"3 4",{top:1});
 if(!lab){S.arrow([B[0],B[1],Z],[B[0]+u[0]*len,B[1]+u[1]*len,Z],"orange",{w:2.6});S.arrow([A[0],A[1],Z],[A[0]-u[0]*len,A[1]-u[1]*len,Z],"orange",{w:2.6})}
 else{const t=side?SIDE2*deg:0,f=[u[0]*Math.cos(t)-u[1]*Math.sin(t),u[0]*Math.sin(t)+u[1]*Math.cos(t),0],o={v,val:q=>+q.F,max:54};
  S.arrow([B[0],B[1],Z],[B[0]+f[0]*1.6,B[1]+f[1]*1.6,Z],"orange",o);S.arrow([A[0],A[1],Z],[A[0]-f[0]*1.6,A[1]-f[1]*1.6,Z],"orange",o);
  if(side){/* the couple the two tilted forces make: F·L·sin(tilt) about any point, counterclockwise; drawn about the link's middle */
   /* b401: just outside the bow of the link (was on the link's middle, where the ring ran over its edges) */
   const nq=[Math.sin(a)*sg,-Math.cos(a)*sg],c=[(A[0]+B[0])/2+Q[0]/2+nq[0]*1.15,(A[1]+B[1])/2+Q[1]/2+nq[1]*1.15,Z];S.curl(c,[0,0,1],.7,{v,val:q=>+q.F,col:"blue",place:false});
   const dx=Math.sin(a)*sg,dy=Math.cos(a)*sg,pc=S.P(c);
   if(pc[1]+dy*36>236)S.label(c,"net moment",{dx:30,dy:4,a:"start",c:"blue",w:700,fs:11});   /* b401: low in the frame, beside the ring (clear of the line at the foot) */
   else S.label(c,"net moment",{dx:dx*36,dy:dy*36+(Math.abs(dx)>.4?4:dy>0?10:-2),a:dx>.4?"start":dx<-.4?"end":"middle",c:"blue",w:700,fs:11})}}
 S.label([A[0],A[1],Z],"A",{dx:lx,dy:ly,c:"mu",w:700,fs:11,lead:true});S.label([B[0],B[1],Z],"B",{dx:lx,dy:ly,c:"mu",w:700,fs:11,lead:true});
 const ex=v.q?txt(4,206,"B is "+fx(v.w||.3,2)+" m right and "+fx(v.h||.4,2)+" m above A",{a:"start",fs:11,w:700}):side?txt(4,274,"forces off the dashed line: the link turns",{a:"start",fs:10.5,w:700,c:"var(--blue)"}):txt(4,274,"dashed: the line through the two pins",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
 return S.svg(note(v.q?"light link, pinned at A and B":"light link, pins at both ends")+ex)});

/* ---------------- st-equiv (three loads, one resultant) ---------------- */
/* line style: one steel I-beam (part "beam", nothing supports it: the picture is about the load system, joints = none), orange loads on top,
   the blue resultant R below at x = M/R, a blue dot at the reference point A. 2 units per metre. */
/* b400 (lab): "Equivalent at A" On slides R from x̄ to A (about 400 ms) and adds the couple M_A = ΣF·x (clockwise) as a blue curl
   at A with its value: the three loads, R at x̄, and R plus M_A at A are the same system. */
picP("st-equiv",()=>pickc("eqA","Equivalent at A",[[0,"Off"],[1,"On"]],0),"Equivalent at A moves R to A and adds the couple it needs.",(v,r,o,b)=>{
 const Fs=[v.F1,v.F2,v.F3],xs=[v.x1==null?.5:v.x1,v.x2==null?1.5:v.x2,v.x3==null?2.5:v.x3],R=v.F1+v.F2+v.F3,M=Fs.reduce((a,f,i)=>a+f*xs[i],0),xr=R?M/R:0;
 const H=v.q?154:240,S=K3.scene({W:300,H,s:v.q?38:34,at:[v.q?3:2.7,-.9,0],yaw:15,pitch:14,d:0,cy:H*.5,line:true,nt:true});
 const hh=.5,bw=.7,tf=.09,tw=.08,pf=[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
 for(let i=0;i<6;i++)S.extrude(pf,1,{c:"steel",dp:"beam",tf:K3.tf([i+.5,0,0],0,90,0)});
 const X=x=>x*2,top=hh/2;
 /* b403 (lab): the loads and R on one force scale, 40 px (the arrow standard's minimum) at 0 N to 68 px at the largest R the sliders
    allow, so 200 N is longer than 100 N and R is longer than any load (all loads were drawn at the 40 px minimum, R at a fixed
    41-44 px). Lesson figures keep their lengths. */
 const ku2=S.P([0,0,0])[1]-S.P([0,1,0])[1],Fm=Math.max(1,K3.vrange(q=>(+q.F1||0)+(+q.F2||0)+(+q.F3||0),v)[1]),Lf=F=>(40+28*Math.min(1,Math.abs(F)/Fm))/ku2;
 Fs.forEach((f,i)=>{if(!f)return;const px=X(xs[i]),Lp=v.q?.15+f*.003:Lf(f);S.arrow([px,top+Lp,0],[px,top,0],"orange",v.q?{w:2.4}:{fix:"tip"});S.label([px,top+Lp,0],f+" N",{dx:7,dy:-6,a:"start",c:"orange",w:700,fs:11})});
 S.dot([0,0,.4],4.5,"blue");S.label([0,0,.4],"A",+v.eqA&&!v.q?{dx:11,dy:24,a:"start",c:"mu",w:700,fs:11}:{dx:-20,dy:-18,c:"mu",w:700,fs:11,lead:true});
 const yr=v.q?2.1:3.2;   /* b403: the lab's ruler a little lower, under the longer R arrow and its labels */for(let k=0;k<=3;k++){S.line([X(k),-top-yr,0],[X(k),-top-yr-.2,0],"mu",1,null,{top:1});S.label([X(k),-top-yr-.2,0],k+" m",{dx:0,dy:14,c:"mu",w:700,fs:10})}
 if(v.q)Fs.forEach((f,i)=>{S.label([X(xs[i]),-top-2.3,0],xs[i].toFixed(2)+" m",{dx:0,dy:32,c:"mu",w:700,fs:10})});
 if(R&&!v.q){const e=ease(b,"eqA",+v.eqA),xd=xr*(1-e),px=X(xd),rs="R = "+R+" N · at "+fx(e>.999?0:xr,2)+" m",left=S.P([px,0,.5])[0]+10+rs.length*11*.58>297;   /* b403: the label sits beside R's head now, so it goes left when it would not fit on the right (was px > 6, below the head) */const Lr=Lf(R);   /* b400: at least the arrow standard's 40 px, so the labels under it never move */S.arrow([px,-top+.02,.5],[px,-top-Lr,.5],"blue",{w:3.2});
  S.label([px,-top-Lr,.5],rs,{dx:left?-10:10,dy:4,a:left?"end":"start",c:"blue",w:700,fs:11});
  if(e>.999&&M>.5){/* the couple at A: a ring round A, clockwise from just left of R's shaft, over the top, its head stopping above the beam
      (sweep capped at 205 deg so the open part keeps R's shaft and the beam clear) */
   {const g=q=>-((+q.F1||0)*.5+(+q.F2||0)*1.5+(+q.F3||0)*2.5),rg=K3.vrange(g,v),fr=.548*K3.sweepF(Math.abs(g(v)),rg[0],rg[1]),sw=K3.ARW.CMIN+(K3.ARW.CMAX-K3.ARW.CMIN)*fr,a0=(62+sw)*deg;
    S.curl([0,0,.4],[0,0,1],.8,{val:g(v),frac:fr,col:"blue",place:false,from:[Math.cos(a0),Math.sin(a0),.4]})}
   S.label([0,-top-Lr,.5],sym("M","A",11," = "+fx(M,0)+" N·m clockwise"),{dx:10,dy:20,a:"start",c:"blue",w:700,fs:11})}}
 return S.svg(note("three loads on a 3 m beam, measured from A"))});

/* ===== st-ladder: a 5 m ladder on a rough floor against a smooth wall, climber in orange (line style) =====
   Ladder = two alu rails + rungs (part "ladder"); floor and wall are hatched iron blocks it rests on (contact joints).
   Foot at the floor, top touching the wall; same L = 5 m, angle, s and numbers as the 2D picture. Force arrows kept. */
K3.pic("st-ladder",(v,r)=>{
 const L=5,th=v.th*deg,X=L*Math.cos(th),Y=L*Math.sin(th),W=686.7,need=W*v.s*Math.cos(th)/(L*Math.sin(th)),holds=need<=v.mu*W+.01;
 const S=K3.scene({W:300,H:242,s:29.5,at:[1.9,2.8,0],yaw:18,pitch:12,d:0,cy:124,line:true});   /* fixed frame and scale: foot fixed, sized for the 80 deg, 5 m worst case */
 const u=[Math.cos(th),Math.sin(th),0],nrm=[-Math.sin(th),Math.cos(th),0],zr=.42,hw=.07,e=.003;
 /* rail centre: lowest corner just on the floor top (y=0), highest corner just on the wall face */
 const cx=L/2*u[0],cy=L/2*u[1]+hw*u[0]+e,xw=cx+L/2*u[0]+hw*u[1]+e,GW=X+3;
 /* floor slab (runs under the wall) and a narrower wall slab standing on it */
 S.box([(xw+.9-1.8)/2,-.3,0],[xw+2.7,.6,2.4],{c:"iron",ds:"contact:ladder",ew:.9,zb:-200,world:"ground",mf:"+y"});
 S.box([xw+.45,(Y+.3)/2,0],[.9,Y+.3,2.2],{c:"iron",ds:"contact:ladder",ew:.9,zb:-100,world:"fixed",mf:"-x"});
 S.hatch([-1.8,-.6,1.2],[xw+2.7,0,0],[0,.6,0],"mu",8);
 S.hatch([xw,0,1.1],[.9,0,0],[0,Y+.3,0],"mu",8);
 /* the ladder: two rails and rungs */
 [-zr,zr].forEach(z=>S.box([0,0,0],[L,hw*2,.09],{c:"alu",dp:"ladder",tf:K3.tf([cx,cy,z],0,0,v.th)}));
 for(let i=1;i<3;i++){const a=-L/2+i*L/3;S.box([0,0,0],[.07,.07,zr*2],{c:"alu",dp:"ladder",tf:K3.tf([cx+u[0]*a,cy+u[1]*a,0],0,0,v.th)})}
 /* climber at s metres up the ladder */
 const q=[v.s*Math.cos(th),v.s*Math.sin(th)+hw*u[0]],cb=[q[0]+nrm[0]*.3,q[1]+nrm[1]*.3,0];
 S.sphere([cb[0],cb[1]+1.0,0],.17,{c:"orange",dp:"climber"},12);
 S.box([cb[0],cb[1]+.4,0],[.3,.9,.2],{c:"orange",dp:"climber"});
 S.label([cb[0],cb[1]+.85,0],"climber",{dx:-14,dy:-6,a:"end",c:"orange",w:700,fs:10,lead:true});
 S.label([.9*Math.cos(th/2)+0,.9*Math.sin(th/2)*.5,.3],v.th+"°",{dx:26,dy:-4,a:"start",c:"mu",w:700,fs:10});
 /* wall push and floor friction on the ladder, as in the 2D picture */
 if(!v.q){const yw=Y-.25;
  /* b352: the wall push and the floor friction are the same force (no other horizontal force); both arrows grow with it, and a tick marks the most friction the floor can give (mu*N), so the slider moves something */
  const kf=.0038,Lf=Math.min(2.1,Math.max(.4,need*kf)),Lm=Math.min(2.1,v.mu*W*kf);
  S.arrow([xw,yw,.9],[xw-Lf,yw,.9],"blue",{w:2.6});S.label([xw-Lf,yw,.9],"wall "+fx(need,0),{dx:-4,dy:-6,a:"end",c:"blue",w:700,fs:10.5});
  S.arrow([-Lf-.05,.18,.9],[-.05,.18,.9],"blue",{w:2.6});S.label([-Lf-.05,.18,.9],"f",{dx:-6,dy:-6,a:"end",c:"blue",w:700,fs:12});
}
 const xm=-Math.min(2.1,v.mu*W*.0038),pm=v.q?null:S.P([xm,.55,.9]),pb=v.q?null:S.P([xm,-.12,.9]);
 const ex=`<g data-line="skip">${pm?`<path d="M${pb[0].toFixed(1)} ${pb[1].toFixed(1)}L${pm[0].toFixed(1)} ${pm[1].toFixed(1)}" style="fill:none;stroke:${holds?"var(--ok)":"var(--bad)"};stroke-width:2.2"/>`+PH.T(Math.max(26,pm[0]),pm[1]-4,"max \u03bcN",{a:"middle",fs:10,w:700,c:holds?"var(--ok)":"var(--bad)"}):""}${note(v.q?"light ladder · smooth wall":"light 5 m ladder, smooth wall, 70 kg climber")}${v.q?"":PH.T(296,234,holds?"holds":"slips",{a:"end",fs:14,w:700,c:holds?"var(--ok)":"var(--bad)"})}</g>`;
 return S.svg(ex)});
})();
