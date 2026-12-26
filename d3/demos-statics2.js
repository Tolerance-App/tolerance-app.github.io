/* d3/demos-statics2.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   st-truss-cut  Pratt truss with a cut plane through the panel and the cut members' forces as blue arrows.
   st-frame      A-frame: legs and crossbar as pinned plates, floor forces and the crossbar's pin forces.
   st-pliers     One half of a pair of pliers as a lever: hand force, grip force on a nut, pin force.
   st-distload   An I-beam on a pin and a roller under a trapezoid load; the equivalent resultant in blue.
   st-gate       Water behind a gate hinged at the top: pressure arrows, resultant, stop.
   st-cut        A beam cut open: N, V and M on the cut face of the left piece.
   Helpers here (could join the kit): ibPf / ibSeg (I-beam profile and segments), pinA / rollB (pin and roller hardware), bar (plate bar). */
(function(){
"use strict";
if(typeof K3!="object")return;
const deg=Math.PI/180,V=K3.v;
const fx=(x,d)=>(+x).toFixed(d==null?1:d).replace("-","−");
const note=s=>PH.T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sym() in d3/demos-statics.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
/* dimension line (ticks at both ends) and a label at its middle, dy px */
function dim(S,a,b,lab,dy){S.line(a,b,"mu",1.1,null,{top:1});[a,b].forEach(p=>S.line([p[0],p[1]-.14,p[2]],[p[0],p[1]+.14,p[2]],"mu",1.1,null,{top:1}));
 if(lab)S.label(V.lerp(a,b,.5),lab,{dx:0,dy:dy==null?-8:dy,c:"mu",w:700,fs:10})}
/* I-beam profile (local x-y) and a run of it along world x from x0 to x1, in segments of at most m units */
const ibPf=(hh,bw,tf,tw)=>[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
function ibSeg(S,pf,x0,x1,part,c,m){const n=Math.max(1,Math.ceil((x1-x0)/(m||1.6))),sg=(x1-x0)/n;
 for(let i=0;i<n;i++)S.extrude(pf,sg,{c:c||"steel",dp:part,tf:K3.tf([x0+sg*(i+.5),0,0],0,90,0)})}
/* pin at x under an I-beam of flange width bw: alu clevis plates outside the flanges, pin cut at the flanges and web */
function pinA(S,x,bw,part){const pz=bw/2+.2,zf=bw/2+.01;
 [-pz,pz].forEach(z=>S.box([x,-.25,z],[.45,.7,.2],{c:"alu",ds:"pin:"+part,ew:.9,zb:z<0?-.3:.3}));
 [[-pz-.13,-pz-.1],[-pz-.1,-pz+.1],[-pz+.1,-zf],[-zf,-.04],[.04,zf],[zf,pz-.1],[pz-.1,pz+.1],[pz+.1,pz+.13]].forEach(([z0,z1])=>S.cyl([x,0,z0],[x,0,z1],.1,{c:"alu",ds:"pin:"+part,ew:.9,},{n:16}))}
/* roller under an I-beam of depth hh at x */
function rollB(S,x,hh,bw,part){S.cyl([x,-hh/2-.3,-bw*.86],[x,-hh/2-.3,bw*.86],.3,{c:"alu",ds:"roller:"+part,ew:.9},{n:16});
 S.box([x,-hh/2-.7,0],[1.3,.2,bw*1.8],{c:"iron",ew:.9})}
/* flat bar from p0 to p1 (x-y plane), width w, thickness t, trimmed tr0/tr1 at the ends */
function bar(S,p0,p1,w,t,part,c,tr0,tr1,zb,zc){const dx=p1[0]-p0[0],dy=p1[1]-p0[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],a=V.add([p0[0],p0[1],0],V.mul([u[0],u[1],0],tr0||0)),b=V.sub([p1[0],p1[1],0],V.mul([u[0],u[1],0],tr1||0)),len=V.len(V.sub(b,a));
 const m=V.lerp(a,b,.5);S.box([0,0,0],[len,w,t],{c:c||"steel",dp:part,zb:zb||0,tf:K3.tf([m[0],m[1],zc||0],0,0,Math.atan2(dy,dx)/deg)})}

/* ===== st-truss-cut: method of sections on the course's Pratt truss =====
   Same bars, gussets, pin at A and roller at G as st-truss (copied). Bars the cut crosses are blue (what we solve for), the rest
   steel. A dashed green cut plane, and at each cut member an arrow showing the force the removed part exerts on the kept left
   piece: tension pulls away from the piece (arrow points out), compression pushes into it. 900 N load in orange. */
K3.pic("st-truss-cut",(v)=>{
 const G=STT.PRATT,CUTS=[[1,[4,0]],[3,[3,8,1]],[5,[5,2]]],c=Math.max(1,Math.min(3,+v.c||2)),[xc0,hi]=CUTS[c-1],jl=+v.j||1,loads={[jl]:[0,-900]},Rr=STT.solve(G.J,G.M,G.S,loads);
 if(!Rr)return "";
 const g=5.6/6,H=200,Q=i=>[G.J[i][0]*g,G.J[i][1]*g],bh=.17,bz=.3,gr=.22,gh=.25,tr=.17,xc=xc0*g;
 const S=K3.scene({W:300,H,s:34,at:[3*g,.2,0],yaw:15,pitch:15,d:0,cy:H*.5-4,line:true,nt:true});
 G.M.forEach(([i,j],k)=>{const A=Q(i),B=Q(j),dx=B[0]-A[0],dy=B[1]-A[1],L0=Math.hypot(dx,dy),len=L0-2*tr,mid=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  const col=!v.q&&hi.includes(k)?"blue":"steel";
  S.box([0,0,0],[len,bh,bz],{c:col,dp:"truss",zb:-50,tf:K3.tf([mid[0],mid[1],0],0,0,Math.atan2(dy,dx)/deg)})});
 G.J.forEach((j,i)=>{const p=Q(i);S.cyl([p[0],p[1],bz/2+.002],[p[0],p[1],gh],gr,{c:"alu",dp:"truss",ew:.9},{n:8})});
 /* pin at A (clevis plates, pin cut at every face) and roller at G (copied from st-truss) */
 const iA=G.S[0][0],iB=G.S[2][0],s0=Q(iA),s1=Q(iB),px=s0[0],py=s0[1],pr=.1,hp=.55,w=.14;
 [-1,1].forEach(sg=>S.box([px,py-.35,sg*(hp-w/2)],[.9,1.1,w],{c:"iron",ds:"pin:truss",ew:.9,zb:sg<0?-200:0}));
 [-hp-.06,-hp,-hp+w,-bz/2,bz/2,gh,hp-w,hp,hp+.06].forEach((z,m,zs)=>{if(m<zs.length-1){const z1=zs[m+1];S.cyl([px,py,z],[px,py,z1],pr*(m==2||m==5?.999:1),{c:"alu",ds:"pin:truss",ew:.9,zb:m<2?-250:z1<=gh+.001||m==6?-150:0},{n:8,caps:m==0||m==7?undefined:false})}});
 const ry=s1[1]-gr-.3+.03;
 S.cyl([s1[0],ry,-.5],[s1[0],ry,.5],.3,{c:"alu",ds:"roller:truss",ew:.9,zb:-75},{n:12});
 S.box([s1[0],ry-.3-.125,0],[1.4,.25,1.1],{c:"iron",ew:.9,zb:-75});
 /* the cut plane: a dashed green outline across the whole section */
 const yt=1.5*g+.45,yb=-.55,zc=.55;
 S.path([[xc,yt,zc],[xc,yb,zc],[xc,yb,-zc],[xc,yt,-zc],[xc,yt,zc]],"ok",1.6,"6 4",{top:1});
 /* load, down, at the bottom joint */
 const pl=Q(jl),Lp=.85;S.arrow([pl[0],pl[1]-.3,0],[pl[0],pl[1]-.3-Lp,0],"orange",{w:2.6});S.label([pl[0],pl[1]-.3-Lp,0],"900 N",{dx:0,dy:15,c:"orange",w:700,fs:11});
 if(!v.q){const fm=1.05/1100;
  hi.forEach((k,n)=>{const [i,j]=G.M[k],A=Q(i),B=Q(j),f=Rr.f[k];let u=[B[0]-A[0],B[1]-A[1]];const L0=Math.hypot(u[0],u[1]);u=[u[0]/L0,u[1]/L0];if(u[0]<0)u=[-u[0],-u[1]];
   const t=(xc-A[0])/(B[0]-A[0]),cp=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,.34],len=.3+Math.abs(f)*fm,tip=[cp[0]+u[0]*len,cp[1]+u[1]*len,cp[2]];
   const tens=f>0,nm=G.names[i]+G.names[j];
   if(Math.abs(f)<.5){S.label(cp,nm+" 0",{dx:14,dy:-14+n*0,c:"blue",w:700,fs:11,lead:true});return}
   if(tens)S.arrow(cp,tip,"blue",{w:2.6});else S.arrow(tip,cp,"blue",{w:2.6});
   const ys=hi.map(k2=>{const [i2,j2]=G.M[k2],A2=Q(i2),B2=Q(j2),t2=(xc-A2[0])/(B2[0]-A2[0]);return A2[1]+(B2[1]-A2[1])*t2}),rk=ys.filter(y=>y>cp[1]+1e-6).length,mid=hi.length>2&&rk==1;
   const o=mid?{dx:60,dy:-30,a:"start"}:rk==0?{dx:-54,dy:-34,a:"middle"}:c==3&&jl==2?{dx:12,dy:58,a:"middle"}:{dx:c==3?-54:54,dy:40,a:"middle"};   /* b399: with the load at E its arrow (b392 length) stands where EG's leader went, so the label goes under the roller */
   S.label(cp,nm+" "+fx(Math.abs(f),0)+(tens?" T":" C"),Object.assign(o,{c:"blue",w:700,fs:11,lead:true}))})} return S.svg(note("dashed line: the cut · keep the left piece"))});

/* ===== st-frame: an A-frame of flat plates =====
   Legs AC, BC and the crossbar DE are flat bars in one plane, trimmed so they never overlap, with round alu gusset plates and
   brass pin heads at C, D, E. The feet rest on iron slabs (smooth floor: contact only). Blue = what the question asks for (floor
   forces, the crossbar's pin forces), orange = the load P on the crossbar. Numbers as the 2D demo: x/y scale g = 1.5 per metre. */
K3.pic("st-frame",(v)=>{
 const P=v.P,p=v.s==null?.5:v.s,NA=P*(1.5-p)/2,NB=P*(.5+p)/2,Dy=P*(1-p),Ey=P*p,g=1.5,q=!!v.q,H=204;
 const S=K3.scene({W:300,H,s:q?36:34,at:[0,q?1.05:.9,0],yaw:15,pitch:12,d:0,cy:H*.5-(q?4:0),line:true,nt:true});
 const hw=.13,t=.3,th=Math.atan2(2*g,g),ya=hw*Math.cos(th),A=[-g,ya],B=[g,ya],C=[0,2*g],D=[-.5*g,g],E=[.5*g,g];
 bar(S,A,C,hw*2,t,"legL","steel",0,.4);bar(S,B,C,hw*2,t,"legR","steel",0,.4);
 const xe=.5*g-hw/Math.sin(th);bar(S,[-xe,g],[xe,g],.24,t*.86,"bar","steel",0,0);
 /* gusset plates on the front face, and brass pin heads on them */
 [[C,.3,"legL"],[D,.26,"bar"],[E,.26,"bar"]].forEach(([p0,r,part])=>{S.cyl([p0[0],p0[1],t/2+.002],[p0[0],p0[1],.25],r,{c:"alu",dp:part,ew:.9,zb:50},{n:10});
  S.cyl([p0[0],p0[1],.25],[p0[0],p0[1],.31],.09,{c:"brass",ds:"pin:"+part,ew:.9,zb:60},{n:10});
  S.cyl([p0[0],p0[1],-t/2-.002],[p0[0],p0[1],-.25],r,{c:"alu",dp:part,ew:.9,zb:-250},{n:10});
  S.cyl([p0[0],p0[1],-.3],[p0[0],p0[1],-.25],.09,{c:"brass",ds:"pin:"+part,ew:.9,zb:-300},{n:10})});
 /* the feet on smooth slabs */
 [[A,"legL"],[B,"legR"]].forEach(([p0,part])=>S.box([p0[0],-.1,0],[1.3,.2,1.0],{c:"iron",ds:"contact:"+part,ew:.9}));
 /* load on the crossbar */
 const xp=(-.5+p)*g,Lp=.25+P*.0004;
 S.arrow([xp,g+.14+Lp,.5],[xp,g+.15,.5],"orange");S.label([xp,g+.14+Lp,.5],P+" N",{dx:46,dy:-10,a:"start",c:"orange",w:700,fs:11,lead:true});
 if(q){dim(S,[-g,-.62,.55],[g,-.62,.55],"2.0 m",14);dim(S,[-xe,g-.5,.55],[xe,g-.5,.55],"DE 1.0 m",14)}
 else{
  const nl=n=>.35+n*.0013;
  S.arrow([-g,-.22-nl(NA),.5],[-g,-.22,.5],"blue",{w:2.6});S.label([-g,-.22-nl(NA),.5],sb("N","A",11," "+fx(NA,0)+" N"),{dx:0,dy:14,c:"blue",w:700,fs:11});
  S.arrow([g,-.22-nl(NB),.5],[g,-.22,.5],"blue",{w:2.6});S.label([g,-.22-nl(NB),.5],sb("N","B",11," "+fx(NB,0)+" N"),{dx:0,dy:14,c:"blue",w:700,fs:11});
  [[-xe+.12,Dy,"D_y",-1],[xe-.12,Ey,"E_y",1]].forEach(([x,F,nm,sg])=>{if(F<1)return;const L1=.2+F*.0005;
   S.arrow([x,g-.16-L1,.5],[x,g-.16,.5],"blue",{w:2.6});S.label([x,g-.16-L1,.5],sb(nm[0],nm[2],10),{dx:0,dy:11,c:"blue",w:700,fs:10})})}
 return S.svg(note("A-frame on a smooth floor · pins at C, D, E"))});

/* ===== st-pliers: one half of the pliers as a lever =====
   A steel half (tapered plate, part "half") with a rubber grip, a brass pivot pin at the origin (pin support) and a brass nut under
   the load Q at the jaw (contact). Orange = hand force F, blue = grip force Q and the pin force Q+F (what the readouts give).
   Scale 27.5 units per metre, as the 2D picture's 1100 px per metre / 40. */
K3.pic("st-pliers",(v)=>{
 const K=27.5,a=v.a*K,b=v.b*K,jx=-a,hx=b,F=v.F,Q=F*v.b/v.a,q=!!v.q,hs=Math.max(.7,hx-1.5),e=.17;
 const S=K3.scene({W:300,H:210,s:36,at:[(jx+hx)/2,-.6,0],yaw:-18,pitch:14,d:0,cy:105,line:true,nt:true});
 S.extrude([[jx-.18,-.2],[0,-.3],[hs,-.2],[hs,.2],[0,.3],[jx-.18,.2]],.5,{c:"steel",dp:"half"});
 S.box([(hs+hx+e)/2,0,0],[hx+e-hs,.42,.5],{c:"rubber",dp:"half"});
 [[-.3,-.25],[.25,.3]].forEach(([z0,z1])=>S.cyl([0,0,z0],[0,0,z1],.2,{c:"brass",ds:"pin:half",ew:.9,zb:z0<0?-60:60},{n:14}));
 S.cyl([jx,.24,0],[jx,.56,0],.22,{c:"brass",ds:"contact:half",ew:.9,zb:50},{n:6});
 const Lf=.42+F*.0055;
 S.arrow([hx,.24+Lf,.5],[hx,.24,.5],"orange",{w:2.6});S.label([hx,.24+Lf,.5],"F "+F+" N",{dx:0,dy:-8,c:"orange",w:700,fs:11});
 S.arrow([jx,1.5,.5],[jx,.62,.5],"blue",{w:2.6});S.label([jx,1.5,.5],q?"Q":"Q "+fx(Q,0)+" N",{dx:8,dy:5,a:"start",c:"blue",w:700,fs:11});
 if(!q){S.arrow([0,-1.7,.5],[0,-.36,.5],"blue",{w:2.6});S.label([0,-1.7,.5],"pin "+fx(Q+F,0)+" N",{dx:8,dy:12,a:"start",c:"blue",w:700,fs:11})}
 dim(S,[jx,-2.15,.5],[0,-2.15,.5],"a "+fx(v.a*1000,0)+" mm",14);dim(S,[0,-2.8,.5],[hx,-2.8,.5],"b "+fx(v.b*1000,0)+" mm",14);
 return S.svg(note("one half of the pliers, as a lever"))});

/* ===== st-distload: a beam under a straight-line load, and its resultant =====
   Steel I-beam (part "beam") on a pin at A (x=.3) and a roller at B (x=5.9), as st-beam. Orange arrows and outline = the load per
   metre (kw = 1.15/900 units per N/m); the resultant R (area, at the centroid) is the thick blue arrow below the beam. */
K3.pic("st-distload",(v)=>{
 const L=v.L,w1=v.w1,w2=v.w2,R=(w1+w2)/2*L,xr=R?L*(w1+2*w2)/(3*(w1+w2)):L/2,q=!!v.q;
 const hh=.55,bw=.7,top=hh/2,xa=.55,xb=xa+5.35*(.5+.5*(L-2)/4),X=s=>xa+s/L*(xb-xa),kw=1.15/900,H=q?162:214;
 const S=K3.scene({W:300,H,s:q?35:37,at:[3.1,q?-.05:-.55,0],yaw:20,pitch:14,d:0,cy:H*.5,line:true,nt:true});
 const pf=ibPf(hh,bw,.09,.08);ibSeg(S,pf,0,.7,"beam","steel");ibSeg(S,pf,.7,xb+.3,"beam","steel");
 pinA(S,xa,bw,"beam");rollB(S,xb,hh,bw,"beam");
 if(w1||w2){for(let i=0;i<=8;i++){const px=X(L*i/8),h=(w1+(w2-w1)*i/8)*kw;if(h>.2)S.arrow([px,top+h,0],[px,top+.02,0],"orange",{tick:1,exact:1})}   /* b392: a load profile: each arrow ends on the profile line (exact), field weight (tick) */
  S.path([[X(0),top,0],[X(0),top+w1*kw,0],[X(L),top+w2*kw,0],[X(L),top,0]],"orange",1.4,null,{top:1})}
 S.label([X(0),top+w1*kw,0],w1+" N/m",{dx:-4,dy:-6,a:"end",c:"orange",w:700,fs:10});
 S.label([X(L),top+w2*kw,0],w2+" N/m",{dx:4,dy:-6,a:"start",c:"orange",w:700,fs:10});
 let yd=-top-1.35;
 if(!q&&R){const px=X(xr);S.arrow([px,-top-.05,.9],[px,-top-1.35,.9],"blue",{w:3.2});
  S.label([px,-top-1.35,.9],"R = "+fx(R,0)+" N · "+fx(xr,2)+" m from A",{dx:0,dy:15,c:"blue",w:700,fs:11});yd=-top-2.3}
 dim(S,[xa,yd,.9],[xb,yd,.9],fx(L)+" m",q?-8:15);
 return S.svg(note(q?"load varying in a straight line":"load per metre (N/m) · resultant in blue"))});

/* ===== st-gate: water on a gate hinged at the top =====
   Steel gate (part "gate") hinged at the top by brass pins in iron brackets, resting on an iron stop at the bottom. The water is a
   blue block against its face (contact). Orange arrows = the pressure (length proportional to depth below the surface); the blue
   arrow is the resultant F = rho g h^2 b / 2 acting h/3 above the bottom, drawn on the dry side. */
K3.pic("st-gate",(v)=>{
 const H=v.H||2,b=v.b||1.5,q=!!v.q,h=q?H:v.h,F=.5*9810*h*h*b,z=h/3,s=Math.min(54,142/H),gw=.12;
 const S=K3.scene({W:300,H:q?200:212,s,at:[.2,H/2-.1,0],yaw:-24,pitch:14,d:0,cy:(q?200:212)/2,line:true,nt:true});
 const n=2;for(let i=0;i<n;i++)S.box([0,(H+.08)*(i+.5)/n,0],[.24,(H+.08)/n,.9],{c:"steel",dp:"gate"});
 /* hinge at the top: brackets either side, brass pin stubs from the gate's side faces */
 const hy=H-.15;[-1,1].forEach(sg=>{S.box([0,hy,sg*.72],[.36,.5,.2],{c:"iron",ds:"pin:gate",ew:.9});
  S.cyl([0,hy,sg*.45],[0,hy,sg*.62],.09,{c:"brass",ds:"pin:gate",ew:.9},{n:10});S.cyl([0,hy,sg*.62],[0,hy,sg*.84],.09,{c:"brass",ds:"pin:gate",ew:.9},{n:10})});
 /* the stop at the bottom, on the dry side */
 S.box([gw+.25,.15,0],[.5,.3,.9],{c:"iron",ds:"contact:gate",ew:.9});
 /* water against the wet face */
 {const x0=-gw-2.0,x1=-gw,zw=.58,m={c:"blue",ds:"contact:gate",ew:1};S.poly([[x0,0,zw],[x1,0,zw],[x1,h,zw],[x0,h,zw]],m);S.poly([[x0,h,-zw],[x1,h,-zw],[x1,h,zw],[x0,h,zw]],Object.assign({},m,{ds:undefined}))}
 if(h>.1){const ka=.85,m=6;for(let i=0;i<m;i++){const y=h*(i+.5)/m,len=(h-y)*ka;if(len>.14)S.arrow([-gw-len,y,.72],[-gw,y,.72],"orange",{tick:1,exact:1,behind:"hide"})}   /* b399: a pressure profile ({tick:1,exact:1}, as st-distload): drawn at the 40-unit minimum, shallow water pushed the heads past the gate */   /* b350: the resultant F carries the load; a distribution arrow behind the hinge block is left out */
  S.path([[-gw,h,.72],[-gw-ka*h,0,.72],[-gw,0,.72]],"orange",1.3,null,{top:1})}
 S.label([-gw-2.0,h,.58],q?"water to the top":"depth "+fx(h)+" m",{dx:-2,dy:-24,a:"start",c:"blue",w:700,fs:10.5});
 S.label([gw+.5,0,.45],"stop",{dx:8,dy:34,a:"start",c:"mu",w:700,fs:10,lead:true});
 S.label([.18,hy+.25,.8],"hinge",{dx:30,dy:-30,a:"start",c:"mu",w:700,fs:10,lead:true});
 /* b396: the resultant is the water's push ON the wet face, so its tip sits on that face at h/3 above the base, in the plane of the
    pressure triangle (it was drawn on the dry side pointing away, which read as a pull, and in a nearer plane, so at small depths
    it showed below the base). A dashed line of action carries it to the label on the dry side. */
 if(!q){S.arrow([-gw-Math.max(.75,.57*h+.3),z,.72],[-gw,z,.72],"blue",{w:3.2});S.line([gw,z,.72],[gw+1.5,z,.72],"blue",1,"3 3",{top:1});
  S.label([gw+1.6,z,.72],"F = "+fx(F/1000,1)+" kN",{dx:8,dy:-3,a:"start",c:"blue",w:700,fs:10.5});S.label([gw+1.6,z,.72],fx(z,2)+" m up",{dx:8,dy:10,a:"start",c:"blue",w:700,fs:10.5})}
 else S.label([-gw-1.0,h/2,.7],"width "+fx(b)+" m",{dx:0,dy:4,c:"mu",w:700,fs:10});
 return S.svg(note("vertical gate, hinged at the top · water"))});

/* ===== st-cut: a beam cut open =====
   I-beam (part "beam") on a pin at A and a roller at B (as st-beam), cut by a gap at x. The cut face of the left piece shows what the
   right piece does to it: V (arrow down when positive), the moment as a flange couple (top compressed when M > 0) and N along the
   axis (out of the face when tension). Blue = the internal forces; orange = the load P and the axial pull H. Scale 1.35 units per m. */
K3.pic("st-cut",(v)=>{
 const L=4,a=v.a||1,Pl=v.P||600,Rb=STB.vm({L,pts:[[a,Pl]]}),x=v.x==null?2:v.x,Vc=Rb.V(x),Mc=Rb.M(x),N=v.H||0,q=!!v.q;
 const hh=.8,bw=.9,tf=.1,tw=.09,top=hh/2,xa=.55,X=s=>xa+s*1.34,xb=X(L),xc=X(x),g=.6,H=q?172:206,xf=xc-g/2,xr=xc+g/2;
 const S=K3.scene({W:300,H,s:40,at:[3.2,.1,0],yaw:20,pitch:12,d:0,cy:H*.5,line:true,nt:true});
 const pf=ibPf(hh,bw,tf,tw),xe=xb+.3;
 ibSeg(S,pf,0,Math.min(.7,xf),"beam","steel");if(xf>.7)ibSeg(S,pf,.7,xf,"beam","steel");
 ibSeg(S,pf,xr,xe,"beam","steel");
 pinA(S,xa,bw,"beam");rollB(S,xb,hh,bw,"beam");
 /* the cut plane (dashed green) in the middle of the gap */
 S.path([[xc,top+.35,.7],[xc,-top-.35,.7],[xc,-top-.35,-.7],[xc,top+.35,-.7],[xc,top+.35,.7]],"ok",1.6,"6 4",{top:1});
 /* load P at a, axial pull H at the right end */
 const xp=X(a),Lp=.55+Pl*.0006;
 S.arrow([xp,top+.02+Lp,0],[xp,top+.02,0],"orange",{w:2.6});S.label([xp,top+.02+Lp,0],Pl+" N",{dx:0,dy:-8,c:"orange",w:700,fs:11});
 if(N){S.arrow([xe,0,0],[xe+.25+N*.0005,0,0],"orange",{w:2.6});S.label([xe+.25+N*.0005,0,0],"H "+N+" N",{dx:-6,dy:-36,a:"end",c:"orange",w:700,fs:10.5,lead:true})}
 if(!q){
  /* forces the left piece exerts on the cut face of the right piece (equal and opposite to what the right piece does to the left) */
  if(Math.abs(Vc)>.5){const l=.45+Math.abs(Vc)*.0012,up=Vc>0,y0=up?-.3:.3,y1=y0+(up?l:-l);S.arrow([xr,y0,0],[xr,y1,0],"blue",{w:2.8});
   S.label([xr,y1,0],"V "+fx(Vc,0)+" N",{dx:26,dy:62,a:"start",c:"blue",w:700,fs:10.5,lead:true})}
  if(Math.abs(Mc)>.5){const l=.25+Math.abs(Mc)*.0007,sg=Mc>0?1:-1;
   S.arrow(sg>0?[xr-l,top-.05,0]:[xr,top-.05,0],sg>0?[xr,top-.05,0]:[xr-l,top-.05,0],"blue",{w:2.8});S.arrow(sg>0?[xr,-top+.05,0]:[xr-l,-top+.05,0],sg>0?[xr-l,-top+.05,0]:[xr,-top+.05,0],"blue",{w:2.8});
   S.label([xr-l*.5,top-.05,0],"M "+fx(Mc,0)+" N\u00b7m",{dx:xc<xp-.05?-10:30,dy:-46,a:xc<xp-.05?"end":"start",c:"blue",w:700,fs:10.5,lead:true})}
  if(N){const l=.2+N*.0006;S.arrow([xr,0,0],[xr-l,0,0],"blue",{w:2.8});S.label([xr-l,0,0],"N "+fx(N,0)+" N",{dx:-22,dy:62,a:"end",c:"blue",w:700,fs:10.5,lead:true})}}
 dim(S,[xa,-top-1.5,.9],[xc,-top-1.5,.9],"",0);S.label([xc,-top-1.5,.9],"x = "+fx(x,1)+" m",{dx:x<1.6?8:-4,dy:x<1.6?4:20,a:x<1.6?"start":"end",c:"mu",w:700,fs:10});
 return S.svg(note(q?"pin at A, roller at B · cut at x":"cut the beam · forces on the right piece"))});
})();
