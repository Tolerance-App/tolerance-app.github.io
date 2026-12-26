/* d3/demos-statics3.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   st-tip      A crate pushed at height h: slides when P = mu*W, tips about its front corner when P*h = W*b/2.
   st-wedge    A wedge pushed under a guided block: P = W*(tan(a+phi)+mu).
   st-capstan  A rope wound round a fixed peg: T_load = T_hold*e^(mu*beta).
   st-vm, st-vm-u, st-vm-c  An I-beam on a pin and a roller (or from a wall) with its shear and moment diagrams kept below.
   Helpers here (could move to the kit): fit (dry-run at scale 1 then scale to fill), slab (hatched support block). */
(function(){
"use strict";
if(typeof K3!="object")return;
const deg=Math.PI/180,V=K3.v;
const fx=(x,d)=>(Math.round(x*Math.pow(10,d==null?1:d))/Math.pow(10,d==null?1:d)).toFixed(d==null?1:d).replace("-","−");
const note=s=>PH.T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const txt=(x,y,s,o)=>PH.T(x,y,s,o);
/* a real subscript in a picture label of size fs (docs/LINE_STYLE.md "Lab notation standard"; as sb() in statics/demos-supports.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
/* measure the points at scale 1, then build the scene at the scale that fits mw x mh px centred on (tx,ty) */
function fit(opt,pts,mw,mh,tx,ty,smax,W,H){
 const S0=K3.scene(Object.assign({W:W||300,H:H||200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||60,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:W||300,H:H||200},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}}
/* a hatched support block (top face at y=ytop) with its front face hatched; part = the part it touches */
function slab(S,x0,x1,ytop,t,hz,part){S.box([(x0+x1)/2,ytop-t/2,0],[x1-x0,t,hz*2],{c:"iron",ds:"contact:"+part,ew:.9,zb:-200,world:"ground",mf:"+y"});
 S.hatch([x0,ytop-t,hz*1.002],[x1-x0,0,0],[0,t,0],"mu",7)}
function dimL(S,a,b,lab,o){o=o||{};S.line(a,b,"mu",1.1,null,{top:1});
 [a,b].forEach(p=>S.line(o.v?[p[0]-.08,p[1],p[2]]:[p[0],p[1]-.08,p[2]],o.v?[p[0]+.08,p[1],p[2]]:[p[0],p[1]+.08,p[2]],"mu",1.1,null,{top:1}));
 S.label(V.lerp(a,b,.5),lab,Object.assign({c:"mu",w:700,fs:10},o.l))}

/* ---------------- st-tip ---------------- */
/* line style: a blue crate (part "crate") standing on a hatched iron floor block (contact); P pushes at height h (orange),
   W acts at the centre (red); the blue dot is the front bottom corner it tips about. Same numbers as the 2D picture
   (1 unit = 1 m, crate 1.3 m tall, b wide); the scale is fixed so the sliders visibly move things. */
K3.pic("st-tip",(v)=>{
 const W=v.W||490.5,Ps=v.mu*W,Pt=W*v.b/(2*v.h),tips=Pt<Ps-.05,Hc=1.3,D=.9,x0=-.55,xe=1.3;
 const {S}=fit({at:[0,0,0],yaw:-24,pitch:15,d:0,line:true},[[-1.5,-.25,-.6],[1.7,-.25,.6],[-1.5,Hc+.6,-.6],[1.7,Hc+.6,.6],[-1.5,Hc+.6,.6]],268,128,150,98,70,300,208);
 slab(S,-1.5,1.7,0,.25,.6,"crate");
 S.box([x0+v.b/2,.012+Hc/2,0],[v.b,Hc,D],{c:"blue",dp:"crate",zb:20});
 const hy=v.h,Z=D/2+.05;
 S.arrow([x0-.95,hy,Z],[x0-.02,hy,Z],"orange",{w:3});
 S.label([x0-.95,hy,Z],"P",{dx:-10,dy:4,a:"end",c:"orange",w:700,fs:12});
 if(!v.noh){const xd=x0-1.15;dimL(S,[xd,0,Z],[xd,hy,Z],"h "+fx(v.h,2),{v:1,l:{dx:-6,dy:4,a:"end"}})}
 dimL(S,[x0,Hc+.28,Z],[x0+v.b,Hc+.28,Z],"b "+fx(v.b,2)+" m",{l:{dx:0,dy:-8}});
 if(!v.q){const cx=x0+v.b/2;S.arrow([cx,Hc/2+.4,Z],[cx,Hc/2-.35,Z],"bad",{w:2.4});S.label([cx,Hc/2-.35,Z],"W",{dx:10,dy:2,a:"start",c:"bad",w:700,fs:11});
  if(tips)S.dot([x0+v.b,.012,Z],4.2,"blue")}
 const ex=note(v.q?"crate on a level floor":"50 kg crate (490 N), push harder")+(v.q?"":txt(296,32,tips?"tips first":"slides first",{a:"end",fs:13,w:700,c:"var(--blue)"}));
 return S.svg(ex)});

/* ---------------- st-wedge ---------------- */
/* line style: a blue wedge (part "wedge", thin end left) on a hatched floor block; a steel block (part "block") rides on its
   sloped face between two iron guide plates; W presses down (red), P pushes the wedge left (orange). 1 unit = 50 px of the 2D picture. */
K3.pic("st-wedge",(v)=>{
 const W=v.W||2000,a=v.al*deg,phi=Math.atan(v.mu),P=W*(Math.tan(a+phi)+v.mu),lock=a<=2*phi,Lw=3.4,t0=.28,h=Math.tan(a)*Lw,D=1.2;
 const sl=x=>t0+x/Lw*h,bx=.85,bw=1.1,bh=.7,hMax=t0+Math.tan(30*deg)*Lw;
 const {S}=fit({at:[0,0,0],yaw:-20,pitch:14,d:0,line:true},[[-.9,-.25,-.7],[Lw+2.2,-.25,.7],[-.9,2.9,-.7],[Lw+2.2,2.9,.7],[-.9,2.9,.7]],268,150,150,100,60,300,208);
 slab(S,-.9,Lw+1.6,0,.25,.7,"wedge");
 /* wedge: 4 pieces along x so the sort stays right on the long slope */
 for(let i=0;i<4;i++){const xa=Lw*i/4,xb=Lw*(i+1)/4;S.extrude([[xa,.015],[xb,.015],[xb,sl(xb)],[xa,sl(xa)]],D,{c:"blue",dp:"wedge",ds:"contact:block",tf:K3.tf([0,0,0],0,0,0)})}
 /* block with its bottom on the slope; the block's top is flat */
 const yl=sl(bx)+.012,yr=sl(bx+bw)+.012,top=yr+bh;
 /* b396: block and guides as deep as the wedge, so at steep angles the wedge's front face no longer hides the block's
    bottom edge (it read as the wedge passing through the block) */
 S.extrude([[bx,yl],[bx+bw,yr],[bx+bw,top],[bx,top]],D,{c:"steel",dp:"block"});
 /* guide plates either side of the block, standing on the slope */
 [[bx-.16,bx-.025],[bx+bw+.025,bx+bw+.16]].forEach(([xa,xb])=>S.extrude([[xa,sl(xa)+.03],[xb,sl(xb)+.03],[xb,top+.55],[xa,top+.55]],D,{c:"iron",ds:"contact:block",ew:.9}));
 const Z=D/2+.05,cx=bx+bw/2;
 S.arrow([cx,top+1.2,0],[cx,top+.05,0],"bad",{w:2.8});S.label([cx,top+1.2,0],"W "+W+" N",{dx:8,dy:2,a:"start",c:"bad",w:700,fs:11});
 const yp=Math.min(.32,sl(Lw)*.55);
 const Lp=.4+.75*Math.min(2.4,P/W);   /* b352: the push arrow grows with P, so mu and the angle show */
 S.arrow([Lw+.03+Lp,yp,Z],[Lw+.03,yp,Z],"orange",{w:3});S.label([Lw+.03+Lp,yp,Z],"P "+Math.round(P)+" N",{dx:0,dy:-9,c:"orange",w:700,fs:12});
 S.path(arcP(0,t0,.62,0,v.al,Z),"mu",1.2,null,{top:1});S.line([0,t0,Z],[.8,t0,Z],"mu",1,"3 3",{top:1});
 S.label([.62,t0+.05,Z],"α = "+v.al+"°",{dx:-6,dy:30,a:"start",c:"mu",w:700,fs:11,lead:true});
 const ex=note("wedge pushed left under a guided load")+(v.q?"":txt(296,40,lock?"stays put":"squeezed back out",{a:"end",fs:12,w:700,c:lock?"var(--ok)":"var(--bad)"}));
 return S.svg(ex)});
function arcP(x,y,r,a0,a1,z){const p=[];for(let i=0;i<=10;i++){const a=(a0+(a1-a0)*i/10)*deg;p.push([x+r*Math.cos(a),y+r*Math.sin(a),z])}return p}

/* ---------------- st-capstan ---------------- */
/* line style: a steel peg (part "peg") stands out of a hatched iron wall (fixed); a blue rope (part "rope") winds round it
   n times in a helix (the 2D picture is the top view). The load end hangs down at the front (red, W) and the rope goes up
   from it over the top of the peg, so the hand end leaves upward at the front after whole wraps and downward at the back
   after half wraps (b396: the winding ran the other way, which folded the rope at the load end and flipped the hand end).
   Hand arrow length follows the force ratio. */
K3.pic("st-capstan",(v)=>{
 const W=v.W||5000,b=v.n*2*Math.PI,r=Math.exp(v.mu*b),H=W/r,Rp=.5,rr=.075,Rc=Rp+rr+.045,pit=.28,x0=1.0,Lp=3.3,Lw=.8;
 const half=v.n%1>0,Lh=.4+.6*Math.min(1,H/W*1.2);
 const {S}=fit({at:[0,0,0],yaw:-22,pitch:14,d:0,line:true,nt:true},[[-.4,-1.7,-1.1],[Lp+.1,-1.7,1.1],[-.4,1.6,-1.1],[Lp+.1,1.6,1.1]],275,168,150,106,70,300,212);
 /* wall block at x<0, peg runs into it */
 S.cyl([-.35,0,0],[0,0,0],Rp,{c:"steel",dp:"peg",zb:-200});
 S.wall([-.4,0,0],[.8,3.0,2.0],"peg",{zb:-100});
 const bx=[0,.95,1.35,1.9,Lp];for(let i=0;i<4;i++)S.cyl([bx[i],0,0],[bx[i+1],0,0],Rp,{c:"steel",dp:"peg",ds:"contact:rope"},{caps:i==3});
 /* rope: angle a from 90deg (front, z>0); y = Rc*cos a, z = Rc*sin a. The load tail hangs below the front point and the rope
    carries on upward from it (a decreasing), tangent to the peg. */
 const A1=(90-360*v.n)*deg,pt=(t)=>{const a=(90-360*v.n*t)*deg;return [x0+pit*v.n*t,Rc*Math.cos(a),Rc*Math.sin(a)]};
 const N=Math.max(8,Math.round(v.n*16)),pc=[];for(let i=0;i<=N;i++)pc.push(pt(i/N));
 const per=2;for(let i=0;i<N;i+=per)S.tube(pc.slice(i,Math.min(N,i+per)+1),rr,{c:"blue",dp:"rope"},5);
 const e0=pc[0],e1=pc[N];
 for(let i=0;i<3;i++)S.tube([[e0[0],e0[1]-Lw*i/3,e0[2]],[e0[0],e0[1]-Lw*(i+1)/3,e0[2]]],rr,{c:"blue",dp:"rope"},5);
 const dir=half?-1:1,ye=dir>0?Math.max(e1[1]+Lh,Rp+.14):-Rp-.1-Lh*.5;S.tube([e1,[e1[0],ye,e1[2]]],rr,{c:"blue",dp:"rope"},6);
 S.arrow([e0[0],e0[1]-Lw,e0[2]],[e0[0],e0[1]-Lw-.55,e0[2]],"bad",{w:3});
 S.label([e0[0],e0[1]-Lw-.55,e0[2]],"load "+W+" N",{dx:-9,dy:2,a:"end",c:"bad",w:700,fs:11});
 const La=.12+.43*Math.sqrt(Math.min(1,H/W));S.arrow([e1[0],ye,e1[2]],[e1[0],ye+dir*La,e1[2]],"orange",{v,val:q=>(q.W||5000)/Math.exp(q.mu*q.n*2*Math.PI),max:45});
 S.label([e1[0],ye+dir*La,e1[2]],v.q?"hand":"hand "+fx(H,0)+" N",{dx:6,dy:dir<0?14:-8,a:"start",c:"orange",w:700,fs:11});
 const ex=note("rope wrapped round a fixed post")+txt(4,206,fx(v.n,1)+" wraps · "+sb("μ","s",11," = "+fx(v.mu,2)),{a:"start",fs:11,w:700});
 return S.svg(ex)});

/* ---------------- st-vm, st-vm-u, st-vm-c: a beam with its shear and moment diagrams ---------------- */
/* line style: an iron I-beam (part "beam") 6.2 units long whatever the span L: on a pin (clevis plates + pin through the web) and a
   roller, or built into a hatched wall for the cantilever. Point loads are orange arrows, a uniform load a row of arrows.
   The old V and M diagrams are kept below the scene (data-line="skip"), drawn under the beam's own x positions. */
function vmBuild(v){if(v.b)return v.b;const k=+v.k||0,P=v.P,a=v.a;
 if(k==0)return {L:6,pts:[[a,P],[4,300]]};
 if(k==1)return {L:4,udl:[[0,4,v.w]]};
 if(k==2)return {L:4,fixed:true,pts:[[a>0?a:4,P]]};
 return {L:6,xa:0,xb:4,pts:[[6,P]]}}
function vmDiagram(b,f,y0,h,col,name,unit,X0,X1){const X=x=>X0+x/b.L*(X1-X0),pos=[];
 const br=[0,b.L,b.xa||0,b.xb==null?b.L:b.xb,...(b.pts||[]).map(p=>p[0]),...(b.udl||[]).flatMap(u=>[u[0],u[1]])];
 for(let i=0;i<=120;i++)pos.push(b.L*i/120);br.forEach(x=>pos.push(Math.max(0,x-1e-6),Math.min(b.L,x+1e-6)));
 const xs=pos.filter(x=>x>0&&x<b.L).sort((p,q)=>p-q);xs.unshift(1e-6);xs.push(b.L-1e-6);
 const vs=xs.map(f),max=Math.max(1,...vs.map(Math.abs)),Y=u=>y0-u/max*h,r1=x=>Math.round(x*10)/10;
 let o=`<path d="M${r1(X0)} ${y0}${xs.map((x,i)=>`L${r1(X(x))} ${r1(Y(vs[i]))}`).join("")}L${r1(X1)} ${y0}Z" style="fill:color-mix(in srgb,${col} 21%,var(--s1));stroke:${col};stroke-width:1.8"/>`;
 o+=PH.Ln(X0,y0,X1,y0,"var(--mu)",1.2)+PH.T(4,y0+4,name,{a:"start",fs:12,w:700,c:col});
 const hi=Math.max(...vs),lo=Math.min(...vs),at=u=>{const ii=xs.filter((x,i)=>Math.abs(vs[i]-u)<max*1e-3);return Math.min(X1-28,Math.max(X0+28,X((ii[0]+ii[ii.length-1])/2)))};
 if(hi>max*.02)o+=PH.T(at(hi),Y(hi)-4,"+"+fx(hi,0)+" "+unit,{fs:10.5,w:700,c:col,cls:"h52"});
 if(lo<-max*.02)o+=PH.T(at(lo),Y(lo)+12,fx(lo,0)+" "+unit,{fs:10.5,w:700,c:col,cls:"h52"});
 return {svg:o,hi,lo}}
function vmPic(v){
 const b=vmBuild(v),R=STB.vm(b),L=b.L,fixed=!!b.fixed,xa=b.xa||0,xb=b.xb==null?L:b.xb,BL=6.2,ku=BL/L,X=x=>x*ku;
 const marks=v.q?[...new Set([...(b.pts||[]).map(p=>p[0]),...(b.udl||[]).flatMap(u=>[u[0],u[1]]),...(b.xb!=null?[b.xb]:[])])].filter(x=>x>0&&x<L).sort((p,q)=>p-q):[];
 const H=v.q?122+marks.length*20:282,hh=.5,ytop=hh/2,eL=!fixed&&xa==0?.3:0,eR=!fixed&&xb==L?.3:0,tall=(b.udl&&b.udl.length)?.95:1.45;
 const x0=-eL,x1=BL+eR,wx=fixed?-1.1:x0-.1;
 const {S}=fit({at:[0,0,0],yaw:fixed?-18:18,pitch:12,d:0,line:true,nt:true},
  [[wx,-(fixed?1.5:1.15),-.9],[x1+.1,-(fixed?1.5:1.15),.9],[wx,ytop+tall+.35,-.9],[x1+.1,ytop+tall+.35,.9],[x1+.1,ytop+tall+.35,-.9]],270,v.q?84:92,150,v.q?58:64,60,300,H);
 const bw=.7,tf=.09,tw=.08,pf=[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
 const nb=7,bx0=fixed?.006:x0,seg=(x1-bx0)/nb;

 
 if(fixed)S.extrude(pf,.28,{c:"iron",dp:"beam",zb:-200,tf:K3.tf([-.16,0,0],0,90,0)});
 for(let i=0;i<nb;i++)S.extrude(pf,seg,{c:"iron",dp:"beam",tf:K3.tf([bx0+seg*(i+.5),0,0],0,90,0)});
 if(fixed)S.wall([-.55,0,0],[1.1,3.0,1.2],"beam",{zb:-100});
 else{
  /* pin at A: clevis plates either side of the beam and a brass-free alu pin through the web (as st-beam) */
  const px=X(xa);[-.55,.55].forEach(z=>S.box([px,-.25,z],[.45,.7,.2],{c:"alu",ds:"pin:beam",ew:.9}));
  [[-.7,-.36],[-.36,-.04],[.04,.36],[.36,.7]].forEach(([z0,z1])=>S.cyl([px,0,z0],[px,0,z1],.1,{c:"alu",ds:"pin:beam",ew:.9},{n:14}));
  /* roller at B */
  const rx=X(xb);S.cyl([rx,-hh/2-.3,-.6],[rx,-hh/2-.3,.6],.3,{c:"alu",ds:"roller:beam",ew:.9},{n:14});
  S.box([rx,-hh/2-.7,0],[1.3,.2,1.3],{c:"iron",ew:.9});
  S.label([px,-.7,.6],"A",{dx:-24,dy:12,c:"mu",w:700,fs:11,lead:true});S.label([rx,-.95,.6],"B",{dx:26,dy:10,c:"mu",w:700,fs:11,lead:true})}
 /* loads */
 (b.udl||[]).forEach(([u1,u2,w])=>{const a=X(u1),c=X(u2),yy=ytop+.3+Math.min(900,w)*.0012;S.line([a,yy,0],[c,yy,0],"orange",1.5,null,{top:1});
  for(let i=0;i<=8;i++){const px=a+(c-a)*i/8;S.arrow([px,yy,0],[px,ytop,0],"orange",{tick:1})}
  S.label([(a+c)/2,yy,0],w+" N/m",{dx:0,dy:-8,c:"orange",w:700,fs:11})});
 const pl=(b.pts||[]).filter(q=>q[1]).slice().sort((p,q)=>p[0]-q[0]);
 pl.forEach(([x,P],i)=>{const Lp=.55+P/1000*.6,gp=i>0?X(x-pl[i-1][0]):9,gn=i<pl.length-1?X(pl[i+1][0]-x):9;
  const mode=gp<2.8?1:gn<2.8?-1:(fixed&&X(x)<1.3?1:0);
  S.arrow([X(x),ytop+Lp,0],[X(x),ytop,0],"orange",{len:40+P/1000*7});S.label([X(x),ytop+Lp,0],P+" N",{dx:(mode||1)*7,dy:5,a:mode<0?"end":"start",c:"orange",w:700,fs:11})});   /* b392: beside the tail (the standard arrow is longer; above it the label met the caption) */
 const X0=S.P([x0>0?0:0,0,0])[0],xl=S.P([0,0,0])[0],xr=S.P([BL,0,0])[0];
 let ex="";
 if(v.q){ex=PH.Ln(0,0,0,0,"none",0)+STB.dim(xl,xr,112,fx(L,L%1?1:0)+" m");marks.forEach((x,i)=>{ex+=STB.dim(xl,xl+(xr-xl)*x/L,132+i*20,fx(x,x%1?1:0)+" m")});
  return S.svg('<g data-line="skip">'+ex+'</g>')}
 const Vd=vmDiagram(b,R.V,154,28,"var(--blue)","V","N",xl,xr),Md=vmDiagram(b,R.M,246,28,"var(--ok)","M","N·m",xl,xr);
 ex=note("V + turns a piece clockwise · M + sags")+Vd.svg+Md.svg;
 return S.svg('<g data-line="skip">'+ex+'</g>')}
["st-vm","st-vm-u","st-vm-c"].forEach(id=>K3.pic(id,vmPic));
})();
