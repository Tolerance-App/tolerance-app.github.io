/* ===== d3/demos-calc.js: 3D pictures for the maths demos, line style (see d3/kit.js, docs/LINE_STYLE.md) =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   Maths axes are mapped to the kit's world with M(x,y,z)=[x,z,-y]: maths z points UP the screen, maths y goes away.
   No floors, grids or shadows. Surfaces are S.surf meshes (flat tints by face role), maths vectors are solid arrows.
   proj       a, the projection of b on a, and b lying on the page; the leftover triangle tinted
   c3cross    a and b lying on the page, the parallelogram tinted, a×b standing up out of it (length = area)
   c3grad     the surface z = x² + b·y², its level curve through the point, the gradient arrow
   c3lagrange the saddle z = xy with the constraint circle drawn ON it, ∇f and ∇g in the xy plane
   c3limit    z = xy/(x²+y²) as a twisted sheet, the path y = mx on it and the limit height above the origin
   c2washer   the solid of revolution (top wedge cut away) with one washer pulled out toward the viewer
   c2centroid the plate y = xᵖ balanced on a needle under its centroid
   Local helpers (could move to the kit): arr3 (thick 3D arrow), freeLab (label at a free spot), arc3, onSurf. */
(function(){
if(typeof K3=="undefined")return;
const V=K3.v,R=Math.PI/180,M=(x,y,z)=>[x,z,-y],cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const num=(x,d)=>(Math.abs(x)<5e-4?0:x).toFixed(d==null?2:d);
const sub=(b,x)=>b+`<tspan baseline-shift="sub" style="font-size:8px">${x}</tspan>`;
const none=(id,why)=>{try{K3.NEW[id].joints="none: "+why}catch(e){}};

/* thick arrow a→b: round shaft plus a cone head (line style: flat tints, part colour c) */
function arr3(S,a,b,c,r,op){op=op||{};const d=V.sub(b,a),L=V.len(d);if(L<1e-6)return;
 const hl=Math.min(L*.55,r*4.4),u=V.mul(d,1/L),m=V.sub(b,V.mul(u,hl)),mat={c,ew:.9,zb:op.zb||0};
 if(L>hl+1e-6){const L2=L-hl,k=Math.max(1,Math.ceil(L2/(op.seg||1.1)));
  for(let i=0;i<k;i++)S.cyl(V.lerp(a,m,i/k),V.lerp(a,m,(i+1)/k),r,mat,{n:op.n||10,caps:i==0})}
 S.cyl(m,b,r*2.3,mat,{r2:0,n:op.n||10})}
/* arc in a plane: fn(angle degrees)→point */
function arc3(S,fn,a0,a1,c,w){const n=Math.max(2,Math.ceil(Math.abs(a1-a0)/8)),P=[];for(let i=0;i<=n;i++)P.push(fn(a0+(a1-a0)*i/n));S.path(P,c,w||1.4)}
/* a curve that lies on a surface: drawn as short pieces so each sorts with the patches next to it */
function onSurf(S,pts,c,w,dash,zb){let run=[];const out=()=>{if(run.length>1)S.path(run,c,w,dash,{zb:zb==null?.12:zb});run=[]};
 for(let i=0;i<pts.length;i++){if(!pts[i]){out();continue}run.push(pts[i]);if(run.length>=7){const l=run[run.length-1];out();run=[l]}}out()}
/* label for world point p placed at screen (sx,sy) with a leader line: keeps the text off a big surface */
function sideLab(S,p,txt,sx,sy,op){const q=S.P(p);S.label(p,txt,Object.assign({dx:sx-q[0],dy:sy-q[1],lead:true},op))}
/* label at world point p, put at the free spot among 16 offsets around it (segs = world segments to keep clear of,
   used = earlier label boxes). Copied from d3/demos-phys-motion.js, with the picture height as a parameter. */
function freeLab(S,p,txt,segs,used,op,wpx,H){H=H||200;const q=S.P(p),w=(wpx||txt.length*6.3)/2+5,hh=10,CAP=6,
 SG=segs.map(g=>{const a=S.P(g[0]),b=S.P(g[1]);return [a,b,Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1]),Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/9))]});
 const dseg=(cx,cy,g)=>{if(g[2]>cx+w+CAP||g[3]<cx-w-CAP||g[4]>cy+hh+CAP||g[5]<cy-hh-CAP)return CAP;let m=1e9;const n=g[6];
  for(let i=0;i<=n;i++){const x=g[0][0]+(g[1][0]-g[0][0])*i/n,y=g[0][1]+(g[1][1]-g[0][1])*i/n,
   dx=Math.max(Math.abs(x-cx)-w,0),dy=Math.max(Math.abs(y-cy)-hh,0);m=Math.min(m,Math.hypot(dx,dy))}return m};
 let best=null;
 const pass=(rads,na)=>{for(const rad of rads)for(let k=0;k<na;k++){const an=k*2*Math.PI/na,ox=Math.cos(an)*(rad+w*.6),oy=-Math.sin(an)*rad,cx=q[0]+ox,cy=q[1]+oy;
  if(cx-w<4||cx+w>296||cy-hh<14||cy+hh>H-6)continue;
  let sc=CAP;for(let i=0;i<SG.length&&sc>-1e8;i++)sc=Math.min(sc,dseg(cx,cy,SG[i]));
  used.forEach(u=>{const ex=Math.max(Math.abs(cx-u[0])-w-u[2],0),ey=Math.max(Math.abs(cy-u[1])-hh-7,0);sc=Math.min(sc,Math.hypot(ex,ey))});
  const tot=(sc>=2.5?sc*10:sc*50-60)-rad*.12;if(!best||tot>best.tot)best={sc,tot,ox,oy,cx,cy}}};
 pass([13,20,28,38,50,64,80,100],24);
 if(!best||best.sc<2.5)pass([24,34,44,56,72,90,110,130],36);
 if(!best||best.sc<2.5){const r3=[];for(let r=18;r<=170;r+=8)r3.push(r);pass(r3,60)}
 if(!best)return;used.push([best.cx,best.cy,w]);
 S.label(p,txt,Object.assign({dx:best.ox,dy:best.oy+4,a:"middle"},op))}

/* ---------- cross product: a and b on the page, the parallelogram tinted, a×b standing up ---------- */
K3.pic("c3cross",(v)=>{
 const ax=v.la*Math.cos(v.ta*R),ay=v.la*Math.sin(v.ta*R),bx=v.lb*Math.cos(v.tb*R),by=v.lb*Math.sin(v.tb*R),cz=ax*by-ay*bx,k=.4;
 const xs=[0,ax,bx,ax+bx],ys=[0,ay,by,ay+by],x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),mx=(x0+x1)/2,my=(y0+y1)/2;
 /* measure the picture once at s=42, then scale and shift it to fill the frame (arrow up or down) */
 const T=K3.scene({W:300,H:200,s:42,at:[mx,0,-my],yaw:-30,pitch:40,d:0,cy:100,line:true}),
  q=[M(0,0,0),M(ax,ay,0),M(bx,by,0),M(ax+bx,ay+by,0),M(0,0,cz*k+.4)].map(p=>T.P(p)),
  qx0=Math.min(...q.map(p=>p[0])),qx1=Math.max(...q.map(p=>p[0])),qy0=Math.min(...q.map(p=>p[1])),qy1=Math.max(...q.map(p=>p[1])),
  f=Math.min(1,235/Math.max(qx1-qx0,1),128/Math.max(qy1-qy0,1)),s=42*f,cy=112-f*((qy0+qy1)/2-100),cx=150-f*((qx0+qx1)/2-150);
 const S=K3.scene({W:300,H:200,s,at:[mx,0,-my],yaw:-30,pitch:40,d:0,cy,cx,line:true});
 const O=M(0,0,0),A=M(ax,ay,0),B=M(bx,by,0),AB=M(ax+bx,ay+by,0),r=.085;
 /* a in steel, b in brass, the parallelogram and a×b (the question) in blue; arrows stacked in height so joints sort */
 S.poly([O,A,AB,B],{c:"blue",role:21,zb:-3});
 arr3(S,M(0,0,.12),M(ax,ay,.12),"steel",r,{zb:0});
 arr3(S,M(0,0,.3),M(bx,by,.3),"brass",r,{zb:1.5});
 if(Math.abs(cz)>.05)arr3(S,M(0,0,cz>0?.36:.05),M(0,0,cz*k+(cz>0?.36:.05)),"blue",r*1.2,{zb:cz>0?3:-1});
 S.label(A,"a",{dx:ax>=0?10:-10,dy:-4,c:"steel",w:700});S.label(B,"b",{dx:bx>=0?12:-12,dy:-8,c:"brass",w:700});
 if(Math.abs(cz)>.05){const sg=[[M(0,0,.12),M(ax,ay,.12)],[M(0,0,.3),M(bx,by,.3)],[M(0,0,0),M(0,0,cz*k+.4)],[A,AB],[B,AB]],used=[];
  freeLab(S,M(0,0,cz*k+(cz>0?.4:0)),"a×b",sg,used,{c:"blue",w:700,fs:12,lead:true},32,200)}
 const o0=S.P(M(0,0,0));S.label(M(0,0,0),"|a×b| = "+num(Math.abs(cz)),{dx:6-o0[0],dy:16-o0[1],a:"start",mono:true,c:"blue",w:700});
 return S.svg()});
none("c3cross","free vectors and their parallelogram; the model has no supports or loads");

/* ---------- gradient on the surface z = x² + b y² ---------- */
K3.pic("c3grad",(v)=>{
 const b=v.b,px=v.px,py=v.py,hs=.14,f=(x,y)=>x*x+b*y*y,Z=(x,y)=>M(x,y,f(x,y)*hs);
 const S=K3.scene({W:300,H:200,s:38,at:[0,.9,0],yaw:-24,pitch:40,d:0,cy:102,line:true,nt:true});
 S.surf((u,w)=>Z(-2+4*u,-2+4*w),12,12,{c:"steel"});
 /* the level curve through the point (blue, the question): on the surface and under it in the xy plane */
 const c=f(px,py),A=Math.sqrt(c),B=Math.sqrt(c/b),on=[],fl=[];
 for(let i=0;i<=36;i++){const t=i/36*2*Math.PI,x=A*Math.cos(t),y=B*Math.sin(t);if(Math.abs(x)<=2&&Math.abs(y)<=2){on.push(Z(x,y));fl.push(M(x,y,0))}else{on.push(null);fl.push(null)}}
 if(c>.02){onSurf(S,on,"blue",2.4,null,.2);onSurf(S,fl,"blue",1.2,"3 3",.05)}
 const P0=Z(px,py),F0=M(px,py,0),fx=2*px,fy=2*b*py,g=Math.hypot(fx,fy)||1,ux=fx/g,uy=fy/g,L=.3+.065*g,T=M(px+ux*L,py+uy*L,(f(px,py)+g*L)*hs);
 S.line(P0,F0,"mu",1,"2 3");
 S.arrow(F0,M(px+ux*L,py+uy*L,0),"orange",{w:2.2,head:8});
 S.arrow(P0,T,"orange",{w:3.4,head:11});
 S.dot(P0,3.4,"orange");
 const tq=S.P(T);sideLab(S,T,"∇f",tq[0]>150?276:24,28,{c:"orange",w:700});
 sideLab(S,M(-A,0,0),"level curve",6,176,{a:"start",c:"blue",w:700});
 return S.svg()});
none("c3grad","a maths surface and its gradient; the model has no supports or loads");

/* ---------- Lagrange: saddle z = xy with the constraint circle on it ---------- */
K3.pic("c3lagrange",(v)=>{
 const r=v.r,th=v.th*R,px=r*Math.cos(th),py=r*Math.sin(th),hs=.4,Z=(x,y)=>M(x,y,x*y*hs),zf=-1.35;
 const S=K3.scene({W:300,H:200,s:27,at:[0,.3,0],yaw:-36,pitch:34,d:0,cy:104,line:true});
 S.surf((u,w)=>Z(-2.2+4.4*u,-2.2+4.4*w),14,14,{c:"steel"});
 const circ=[],cf=[];for(let i=0;i<=64;i++){const t=i/64*2*Math.PI;circ.push(Z(r*Math.cos(t),r*Math.sin(t)));cf.push(M(r*Math.cos(t),r*Math.sin(t),zf))}
 onSurf(S,circ,"blue",2.6,null,.2);onSurf(S,cf,"blue",1.2,"3 3",.05);
 /* level curve of f through the point: the hyperbola xy = c */
 const c=px*py;
 if(Math.abs(c)>.05)for(const sg of [1,-1]){const h=[];for(let i=0;i<=24;i++){const x=sg*(Math.abs(c)/2.2+(2.2-Math.abs(c)/2.2)*i/24);const y=c/x;h.push(Math.abs(y)<=2.2?Z(x,y):null)}
  onSurf(S,h,"ok",1.8,null,.18)}
 else{onSurf(S,[Z(-2.2,0),Z(2.2,0)],"ok",1.8,null,.18);onSurf(S,[Z(0,-2.2),Z(0,2.2)],"ok",1.8,null,.18)}
 const P0=Z(px,py),F0=M(px,py,zf);
 S.line(P0,F0,"mu",1,"2 3");
 S.arrow(F0,M(px+py*.55,py+px*.55,zf),"ok",{w:3,head:10});
 S.arrow(F0,M(px+px*.55,py+py*.55,zf),"orange",{w:3,head:10});
 S.dot(P0,3.6,"orange");
 {/* ∇g label: tried at ring positions around the arrow tip; take the one furthest from both arrows, the dot and the saddle's outline (inside it counts negative) */
  const tp=M(px+px*.55,py+py*.55,zf),sp=S.P(tp),s0=S.P(F0),sf=S.P(M(px+py*.55,py+px*.55,zf)),sd=S.P(P0);
  const sg=(q,a0,b0)=>{const dx=b0[0]-a0[0],dy=b0[1]-a0[1],l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((q[0]-a0[0])*dx+(q[1]-a0[1])*dy)/l2));return Math.hypot(q[0]-a0[0]-t*dx,q[1]-a0[1]-t*dy)};
  const hc=[[-2.2,-2.2],[2.2,-2.2],[2.2,2.2],[-2.2,2.2]].map(q=>S.P(Z(q[0],q[1]))),cx=hc.reduce((a,q)=>a+q[0],0)/4,cy=hc.reduce((a,q)=>a+q[1],0)/4;
  hc.sort((a,b)=>Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx));
  const hull=q=>{let m=1e9,ins=true;for(let i=0;i<4;i++){const a=hc[i],b=hc[(i+1)%4];m=Math.min(m,sg(q,a,b));if((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0])<0)ins=false}return ins?-m:m};
  let best=null;for(let i=0;i<16;i++)for(const R of [14,22,32,44,60,80]){const an=i*Math.PI/8,q=[sp[0]+R*Math.cos(an),sp[1]+R*Math.sin(an)],
   sc=Math.min(sg(q,s0,sp)-3,sg(q,s0,sf)-3,Math.hypot(q[0]-sd[0],q[1]-sd[1])-6,hull(q)-8,q[0]-12,288-q[0],q[1]-24,192-q[1])-R*.04;
   if(!best||sc>best.sc)best={sc,q}}
  S.label(tp,"∇g",{dx:best.q[0]-sp[0],dy:best.q[1]-sp[1]+4,c:"orange",w:700,lead:true})}
 S.label(M(r*Math.cos(th+Math.PI*.78),r*Math.sin(th+Math.PI*.78),0),"g = r",{dx:-52,dy:-34,a:"end",c:"blue",w:700,lead:true});
 return S.svg(`<text x="296" y="14" text-anchor="end" style="fill:var(--ok);font-size:11px;font-weight:700;stroke:none">green arrow: ∇f</text>`)});
none("c3lagrange","a maths saddle with a constraint circle; the model has no supports or loads");

/* ---------- limits along paths: z = xy/(x²+y²), a sheet that twists about the vertical axis ---------- */
K3.pic("c3limit",(v)=>{
 const m=v.m,hs=2.1,f=(x,y)=>{const d=x*x+y*y;return d<1e-9?0:x*y/d},Z=(x,y)=>M(x,y,f(x,y)*hs),Lm=m/(1+m*m),zf=-1.1;
 const S=K3.scene({W:300,H:200,s:30,at:[0,.2,0],yaw:-30,pitch:30,d:0,cy:104,line:true});
 /* f is constant along each ray from the origin, so a polar mesh (48 sectors x 3 rings) is exact */
 const RR=2.3;
 S.surf((u,w)=>{const t=u*2*Math.PI,r=w*RR;return M(r*Math.cos(t),r*Math.sin(t),Math.sin(2*t)/2*hs)},48,3,{c:"steel"});
 const tm=2/Math.max(1,Math.abs(m)),path=[],fl=[];
 for(let i=0;i<=28;i++){const t=-tm+2*tm*i/28;if(Math.abs(t)<.04){path.push(null);fl.push(M(t,m*t,zf));continue}path.push(Z(t,m*t));fl.push(M(t,m*t,zf))}
 onSurf(S,path,"orange",3,null,.25);
 onSurf(S,fl,"orange",1.2,"3 3",.05);
 S.line(M(0,0,zf),M(0,0,1.25),"mu",1.2,"2 3");
 S.dot(M(0,0,Lm*hs),4,"blue");
 S.label(M(0,0,Lm*hs),"limit "+num(Lm),{dx:62,dy:-28,a:"start",c:"blue",w:700,mono:true,lead:true});
 S.label(path[3]||M(-1,-1*m,0),"path y = mx",{dx:-30,dy:26,a:"end",c:"orange",w:700,lead:true});
 return S.svg()});
none("c3limit","a maths surface and a path on it; the model has no supports or loads");

/* ---------- solid of revolution by washers ---------- */
K3.pic("c2washer",(v)=>{
 const x0=v.x0,Rf=x=>Math.sqrt(Math.max(0,x)),rf=x=>x/2,t0=.26;
 const S=K3.scene({W:300,H:200,s:44,at:[1.9,-.2,1.2],yaw:-30,pitch:26,d:0,cy:112,line:true});
 /* the body: outer surface r = √x, hole r = x/2, the top wedge (40° to 130° about the x axis) cut away.
    x runs 0..4 as 4u² (fine where √x is steep); the kept 270° is cut into 16 pieces of 0.29 rad */
 const a0=130*R,a1=400*R,X=u=>4*u*u,pt=(x,r,ph)=>[x,r*Math.cos(ph),r*Math.sin(ph)];
 S.surf((u,w)=>{const x=X(u);return pt(x,Rf(x),a0+(a1-a0)*w)},10,16,{c:"blue"});
 S.surf((u,w)=>{const x=X(u);return pt(x,rf(x),a0+(a1-a0)*w)},4,16,{c:"blue"});
 [a0,a1].forEach(ph=>S.surf((u,w)=>{const x=X(u);return pt(x,rf(x)+(Rf(x)-rf(x))*w,ph)},12,1,{c:"blue",cut:1}));   /* the wedge's two cut faces: section lining in the new drawing */
 /* where the slice sits: a ring on the outer surface at x0 */
 const ring=[];for(let i=0;i<=16;i++)ring.push(pt(x0,Rf(x0)*1.002,a0+(a1-a0)*i/16));
 if(x0>.05)onSurf(S,ring,"orange",1.6,null,.2);
 const R0=Rf(x0),r0=rf(x0);
 S.line([-.5,0,0],[4.5,0,0],"mu",1,"9 2.5 1.5 2.5",{zb:-30});
 /* the washer, pulled out toward the viewer */
 const o=[x0-t0/2,-.2,3.4];
 if(R0-r0>.01){
  S.revolve([[r0,0],[R0,0],[R0,t0],[r0,t0],[r0,0]],{c:"orange",tf:K3.tf(o,0,0,-90)},22);
  S.line([x0,0,0],[x0,o[1],o[2]],"orange",1.2,"3 3");
  S.label([x0,o[1]-R0*.6,o[2]],"washer",{dx:-Math.round(R0*40+22),dy:16,a:"end",c:"orange",w:700,lead:true})}
 S.label([3.6,.9,.6],"R = √x, r = x/2",{dx:40,dy:-34,a:"start",c:"blue",w:700,lead:true,mono:true});
 return S.svg()});
none("c2washer","a maths solid of revolution; the model has no supports or loads");

/* ---------- centroid: a plate balanced on a needle ---------- */
K3.pic("c2centroid",(v)=>{
 const p=v.p,A=1/(p+1),xb=(1/(p+2))/A,yb=(1/(2*(2*p+1)))/A,hp=.55,th=.07;
 const S=K3.scene({W:300,H:200,s:140,at:[.52,hp,-.45],yaw:-18,pitch:36,d:0,cy:116,line:true,nt:true});
 /* plate lying flat: maths x → world x, maths y → world -z */
 const pr=[[0,0],[1,0]];for(let i=0;i<=20;i++){const x=1-i/20*(1);pr.push([x,Math.pow(x,p)])}
 /* the needle (steel) touches the underside of the plate at the centroid; its foot is a small iron disc */
 S.cyl([xb,0,-yb],[xb,hp-th/2+.002,-yb],.03,{c:"steel",ds:"contact:plate",ew:.9},{r2:.007,n:12});
 S.extrude(pr.map(q=>[q[0],q[1]]),th,{c:"blue",dp:"plate",tf:K3.tf([0,hp,0],-90,0,0)});
 const top=hp+th/2+.004;
 S.line([0,top,0],[1.12,top,0],"mu",1.2);S.line([0,top,0],[0,top,-1.1],"mu",1.2);
 for(let k=1;k<=4;k++){S.line([k*.25,top,-.012],[k*.25,top,.012],"mu",1.2);S.line([-.012,top,-k*.25],[.012,top,-k*.25],"mu",1.2)}
 S.line([xb,top,-yb],[xb,top,0],"orange",1.4,"4 3",{top:true});S.line([xb,top,-yb],[0,top,-yb],"orange",1.4,"4 3",{top:true});
 S.dot([xb,top,-yb],4.2,"orange");
 {/* centroid tag: above the plate's far corner (always empty sky), joined to the dot by a leader */
  const sd=S.P([xb,top,-yb]),sc=S.P([1,top,-1]);
  S.label([xb,top,-yb],"centroid",{dx:Math.min(sc[0]+8,236)-sd[0],dy:sc[1]-34-sd[1],a:"start",c:"orange",w:700,lead:true})}
 S.label([xb,top,0],"x̄",{dx:-16,dy:26,c:"orange",w:700,mono:true,lead:true});
 S.label([0,top,-yb],"ȳ",{dx:-12,dy:5,c:"orange",w:700,mono:true});
 return S.svg()});

/* ---------- dot product and projection ---------- */
K3.pic("proj",(v)=>{
 const ax=v.la*Math.cos(v.ta*R),ay=v.la*Math.sin(v.ta*R),bx=v.lb*Math.cos(v.tb*R),by=v.lb*Math.sin(v.tb*R),d=ax*bx+ay*by,k=d/(v.la*v.la),px=k*ax,py=k*ay,H=200;
 const t0=Math.min(0,k)-.12,t1=Math.max(1,k)+.12,Lx=[t0*ax,t1*ax],Ly=[t0*ay,t1*ay];
 const xs=[0,ax,bx,px,Lx[0],Lx[1]],ys=[0,ay,by,py,Ly[0],Ly[1]],x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys,0),y1=Math.max(...ys),
  s=Math.min(250/Math.max(x1-x0,4),140/Math.max((y1-y0)*.85,3),46),mx=(x0+x1)/2,my=(y0+y1)/2;
 const S=K3.scene({W:300,H:H,s,at:[mx,0,-my],yaw:-6,pitch:58,d:0,cy:104,line:true,nt:true});
 const r=.1,Qh=(x,y,h)=>[x,h,-y],segs=[],seg=(a,b)=>segs.push([a,b]);
 /* a in steel, b in orange (the thing that changes), the projection of b on a (the question) in blue */
 S.line(Qh(Math.min(0,x0)-.5,0,0),Qh(Math.max(0,x1)+.5,0,0),"mu",1.2);S.line(Qh(0,0,0),Qh(0,y1+.8,0),"mu",1.2);
 seg(Qh(Math.min(0,x0)-.5,0,0),Qh(Math.max(0,x1)+.5,0,0));seg(Qh(0,0,0),Qh(0,y1+.8,0));
 S.line(Qh(Lx[0],Ly[0],.03),Qh(Lx[1],Ly[1],.03),"mu",1,"2 3");seg(Qh(Lx[0],Ly[0],.03),Qh(Lx[1],Ly[1],.03));
 S.poly([Qh(0,0,0),Qh(px,py,0),Qh(bx,by,0)],{c:"orange",role:14,zb:-3});
 seg(Qh(bx,by,0),Qh(px,py,0));
 arr3(S,Qh(0,0,.1),Qh(ax,ay,.1),"steel",r,{zb:0});seg(Qh(0,0,.1),Qh(ax,ay,.1));
 arr3(S,Qh(0,0,.46),Qh(bx,by,.46),"orange",r,{zb:1.5});seg(Qh(0,0,.46),Qh(bx,by,.46));
 if(Math.abs(d)/v.la>.06){arr3(S,Qh(0,0,.28),Qh(px,py,.28),"blue",r*1.2,{zb:.75});seg(Qh(0,0,.28),Qh(px,py,.28))}
 /* right angle where b's shadow meets a's line */
 const lb=Math.hypot(bx-px,by-py);
 if(lb>.5&&Math.abs(k)*v.la>.5){const u1=[Math.sign(k)*-ax/v.la*.28,Math.sign(k)*-ay/v.la*.28],u2=[(bx-px)/lb*.28,(by-py)/lb*.28];
  S.path([Qh(px+u1[0],py+u1[1],.03),Qh(px+u1[0]+u2[0],py+u1[1]+u2[1],.03),Qh(px+u2[0],py+u2[1],.03)],"mu",1)}
 const used=[],tha=Math.min(v.ta,v.tb)*R,thb=Math.max(v.ta,v.tb)*R,ra=Math.min(1,.5*Math.min(v.la,v.lb));
 if(thb-tha>.15&&ra>.5){arc3(S,a=>Qh(ra*Math.cos(a*R),ra*Math.sin(a*R),.03),tha/R,thb/R,"mu",1.3);
  for(let i=0;i<8;i++)seg(Qh(ra*Math.cos((tha+(thb-tha)*i/8)),ra*Math.sin((tha+(thb-tha)*i/8)),.03),Qh(ra*Math.cos((tha+(thb-tha)*(i+1)/8)),ra*Math.sin((tha+(thb-tha)*(i+1)/8)),.03));
  const am=(tha+thb)/2;freeLab(S,Qh((ra+.35)*Math.cos(am),(ra+.35)*Math.sin(am),0),"θ",segs,used,{c:"mu",fs:11,w:700},12,H)}
 freeLab(S,Qh(ax,ay,.1),"a",segs,used,{c:"steel",fs:12,w:700},9,H);
 freeLab(S,Qh(bx,by,.46),"b",segs,used,{c:"orange",fs:12,w:700},9,H);
 if(Math.abs(d)/v.la>.5)freeLab(S,Qh(px/2,py/2,.28),"proj "+num(d/v.la),segs,used,{c:"blue",fs:11,w:700,mono:1},70,H);
 return S.svg()});
none("proj","free vectors on the page; the model has no supports or loads");
})();
