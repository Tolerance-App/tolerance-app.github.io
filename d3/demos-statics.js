/* ===== d3/demos-statics.js: 3D pictures for the Statics course (see d3/kit.js) =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   st-resultant  Three forces on a pin through a round plate, with the resultant in orange, on a grid backboard.
   st-moment     An L-bracket bolted to a wall; the force, its line of action and the perpendicular distance d.
   st-couple     A bar with two equal and opposite forces and a blue pivot you can slide.
   st-supports   Roller, smooth contact, cable, pin and fixed end drawn as hardware under a beam, with reactions.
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
/* 45 degree hatch like S.hatch but with a high depth bias, for a face the wall's own zb pushes to the top */
function hatchTop(S,p0,du,dv,c,step){const A=V.len(du),B=V.len(dv),ua=V.mul(du,1/A),vb=V.mul(dv,1/B),st=step;
 for(let k=-B+st/2;k<A;k+=st){const b0=Math.max(0,-k),b1=Math.min(B,A-k);if(b1-b0<1e-6)continue;
  S.line(V.add(p0,V.add(V.mul(ua,k+b0),V.mul(vb,b0))),V.add(p0,V.add(V.mul(ua,k+b1),V.mul(vb,b1))),c||"mu",.8,null,{zb:150})}}

/* ---------------- st-resultant ---------------- */
/* line style: steel plate (part "plate") with an iron pin through it that all three forces act on; blue forces, orange resultant */
K3.pic("st-resultant",(v)=>{
 const F=[[v.F1,v.a1],[v.F2,v.a2],[v.F3,v.a3]].map(([m,a])=>[m*Math.cos(a*deg),m*Math.sin(a*deg),m,a]);
 const rx=F.reduce((a,f)=>a+f[0],0),ry=F.reduce((a,f)=>a+f[1],0),R=Math.hypot(rx,ry);
 const k=2.15/Math.max(60,R,v.F1,v.F2,v.F3),Z=.5;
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
 if(!v.q)F.forEach((f,i)=>{if(f[2])return;const u=[Math.cos(f[3]*deg),Math.sin(f[3]*deg)],tip=[u[0]*1.25,u[1]*1.25,Z];S.line([u[0]*.7,u[1]*.7,Z],tip,"mu",1.4,"3 3",{top:1});const o=away(S,tip,[0,0,Z],10);S.label(tip,i+1+" = 0 N",{dx:o.dx,dy:o.dy,a:o.a,c:"mu",w:700,fs:10})});
 F.forEach((f,i)=>{if(!f[2])return;const tip=[f[0]*k,f[1]*k,Z];S.arrow([0,0,Z],tip,"blue",{w:2.6});if(i==same&&!v.q&&R>.5)return;
  const o=away(S,tip,[0,0,Z],12);S.label(tip,v.q?f[2]+" N at "+f[3]+"\u00b0":String(i+1),{dx:o.dx,dy:o.dy,a:v.q?o.a:"middle",c:"blue",w:700,fs:12})});
 if(R>.5&&!v.q){const tip=[rx*k,ry*k,Z+.1];S.arrow([0,0,Z+.1],tip,"orange",{w:3});const o=away(S,tip,[0,0,Z],13);S.label(tip,same>=0?"R = F"+(same+1):"R",{dx:o.dx,dy:o.dy,a:o.a,c:"orange",w:700,fs:13})}
 const extra=note("forces on one pin · x right, y up")+(R>.5&&!v.q?txt(296,206,"R = "+fx(R)+" N",{a:"end",fs:11,w:700,c:"var(--orange)"}):"");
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
 const inF=k=>{const q=S.P([X+k*ux,Y+k*uy,Z]);return q[0]>10&&q[0]<286&&q[1]>20&&q[1]<244},clipK=(kmax,sg)=>{let k=kmax;while(k>.3&&!inF(sg*k))k-=.1;return k},k0=-clipK(4.4,-1),k1=clipK(Lf+1.6,1);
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
K3.pic("st-couple",(v)=>{
 const k=6,x0=0,x1=v.d*k,px=v.p*k,Lf=.7+v.F*.009,ma=v.F*(0-v.p),mb=-v.F*(v.d-v.p),m=ma+mb;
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
const SK=["roller","smooth","cable","pin","fixed"],SN={roller:"roller",smooth:"smooth contact",cable:"cable",pin:"pin",fixed:"fixed"},SU={roller:1,smooth:1,cable:1,pin:2,fixed:3};
/* line style (docs/LINE_STYLE.md): iron beam (dp:"beam"); each support drawn as its boundary condition:
   fixed = beam runs into a hatched wall, pin = clevis with the pin through the beam, roller / smooth = roller or flat
   surface on a hatched base tilted by th, cable = rope from a hatched ceiling. Reactions are blue arrows. */
K3.pic("st-supports",(v)=>{
 const k=SK.includes(v.k)?v.k:SK[+v.k]||"pin",H=v.q?150:174,sc=H/174,th=v.th*deg,w=1.2,Z=.85;
 const S=K3.scene({W:300,H,s:32*sc,at:[1.5,k=="cable"?.9:-.2,0],yaw:20,pitch:14,d:0,cy:H*.5+(k=="cable"?0:6*sc),line:true});
 const nrm=[-Math.sin(th),Math.cos(th),0],rz=(p,o)=>[o[0]+p[0]*Math.cos(th)-p[1]*Math.sin(th),o[1]+p[0]*Math.sin(th)+p[1]*Math.cos(th),p[2]||0];
 const col="blue",beam=(x0,x1,zb)=>S.box([(x0+x1)/2,0,0],[x1-x0,.4,w],{c:"iron",dp:"beam",zb:zb||0});
 /* tilted support block: centre in the local frame about contact point cp, hatched front face */
 const slab=(cp,lc,sz,m,hz)=>{S.box([0,0,0],sz,Object.assign({tf:K3.tf(rz(lc,cp),0,0,v.th)},m));
  S.hatch(rz([lc[0]-sz[0]/2,lc[1]-sz[1]/2],cp).slice(0,2).concat(hz),[sz[0]*Math.cos(th),sz[0]*Math.sin(th),0],[-sz[1]*Math.sin(th),sz[1]*Math.cos(th),0],"mu")};
 if(k=="roller"||k=="smooth"){
  const cp=[k=="roller"?.55:0,-.2,0],L=1.9,tip=V.add(cp,V.mul(nrm,L)),a=[cp[0],cp[1],Z],b=[tip[0],tip[1],Z];
  beam(0,5.8,50);
  if(k=="roller"){const r=.4,c=[cp[0],cp[1]-r,0],sc2=[c[0]-nrm[0]*(r+.2),c[1]-nrm[1]*(r+.2)];
   S.cyl([c[0],c[1],-.75],[c[0],c[1],.75],r,{c:"alu",ds:"roller:beam",ew:.9},{n:20});
   slab(sc2,[0,0],[2.8,.4,1.6],{c:"iron",ew:.9},.802)}
  else slab(cp,[-1.2,-.25],[2.4,.5,1.6],{c:"iron",ds:"contact:beam",ew:.9},.802);
  S.arrow(a,b,col,{w:2.2});const o=away(S,b,a,12);S.label(b,v.q?"R = "+(v.R||200)+" N":"R",{dx:o.dx,dy:o.dy,a:o.a,c:col,w:700,fs:13});
  if(v.th){S.line([cp[0],cp[1],Z],[cp[0],cp[1]+2.5,Z],"mu",1,"3 4",{top:1});S.path(arc([cp[0],cp[1]],1.3,90,90+v.th,Z),"mu",1.3,null,{top:1});
   S.label([cp[0]+1.3*Math.cos((90+v.th/2)*deg),cp[1]+1.3*Math.sin((90+v.th/2)*deg),Z],Math.abs(v.th)+"°",{dx:v.th>0?-8:8,dy:-6,a:v.th>0?"end":"start",c:"mu",w:700,fs:11})}}
 else if(k=="cable"){const h=2.6,Lc=h/Math.cos(th),A=[.3,.2,0],tip=[A[0]+Lc*Math.sin(th),.2+h,0],ux=Math.sin(th),uy=Math.cos(th);
  beam(0,5.8);
  S.box([A[0],.33,0],[.34,.26,.5],{c:"alu",ds:"contact:beam",ew:.9});
  S.box([1.2,.2+h+.2,0],[7,.4,1.8],{c:"iron",ew:.9});S.hatch([-2.3,.2+h,.902],[7,0,0],[0,.4,0],"mu");
  S.tube([[A[0],.46,0],tip],.05,{c:"alu",ds:"contact:beam"},6);
  const a=[A[0],.2,Z],b=[A[0]+ux*1.9,.2+uy*1.9,Z];S.arrow(a,b,col,{w:2.2});const o=away(S,b,a,12);S.label(b,"T",{dx:o.dx,dy:o.dy,a:o.a,c:col,w:700,fs:13})}
 else if(k=="pin"){const px=.5,py=0,hw=.78,pl=[.9,1.5,.18];
  beam(0,.95);beam(.95,5.8);
  [-1,1].forEach(sg=>S.box([px,py-.35,sg*(hw-pl[2]/2)],pl,{c:"alu",ds:"pin:beam",ew:.9}));
  const pz=[-hw-.6*.13,-hw,-hw+.18,hw-.18,hw,hw+.6*.13];for(let i=0;i<5;i+=4)S.cyl([px,py,pz[i]],[px,py,pz[i+1]],.13*(i==1||i==3?.999:1),{c:"brass",ds:"pin:beam",ew:.9,zb:i==4?60:i==0?-60:0},{n:16,caps:i==0||i==4?undefined:false});   /* cut at every plate face so each piece sorts alone */
  S.box([px,-1.3,0],[1.5,.4,1.5],{c:"iron",ew:.9,zb:-50});S.hatch([px-.75,-1.5,.752],[1.5,0,0],[0,.4,0],"mu");
  S.arrow([-2.4,0,Z],[-.3,0,Z],col,{w:2.2});S.label([-2.4,0,Z],"Ax",{dx:-6,dy:5,a:"end",c:col,w:700,fs:13});
  S.arrow([px,.55,Z],[px,2.3,Z],col,{w:2.2});S.label([px,2.3,Z],"Ay",{dx:0,dy:-9,c:col,w:700,fs:13})}
 else{S.box([-.5,0,0],[1,.4,w],{c:"iron",dp:"beam",zb:-200});
  S.wall([-.5,0,0],[1.6,3.8,1.2],"beam",{zb:100});hatchTop(S,[-1.3,-1.9,.602],[1.6,0,0],[0,3.8,0],"mu",.28);   /* wall hatch painted after the wall (kit hatch has a tiny zb) */beam(.3,5.8);
  S.arrow([-3.0,.5,Z],[-1.35,.5,Z],col,{w:2.2});S.label([-3.0,.5,Z],"Ax",{dx:-4,dy:5,a:"end",c:col,w:700,fs:13});
  S.arrow([.7,.4,Z],[.7,2.3,Z],col,{w:2.2});S.label([.7,2.3,Z],"Ay",{dx:0,dy:-9,c:col,w:700,fs:13});
  const pts=arc([2.5,0],1.1,-55,135,Z,16),e=pts[pts.length-1],q=pts[pts.length-3];S.path(pts.slice(0,-2),col,2.2,null,{top:1});
  S.arrow(q,[e[0]+(e[0]-q[0])*.35,e[1]+(e[1]-q[1])*.35,Z],col,{w:2.2});S.label([2.5,1.1,Z],"M",{dx:10,dy:-7,a:"start",c:col,w:700,fs:13})}
 const extra=(v.q?"":note(SN[k]+" · forces on the beam"))+(v.q?"":txt(296,166,SU[k]+(SU[k]>1?" unknowns":" unknown"),{a:"end",fs:12,w:700,c:"var(--blue)"}));
 return S.svg(extra)});

/* ---------------- st-beam ---------------- */
/* line style (docs/LINE_STYLE.md): steel I-beam (dp:"beam"), pin = clevis + pin through the web at A, roller under B.
   Local helper ibL = I-beam extrusion tagged as a part (could join the kit as S.ibeam). */
K3.pic("st-beam",(v)=>{
 const L=v.L||4,a=v.a,P=v.P,loads=[[a,P]];if(v.P2)loads.push([v.a2,v.P2]);if(v.W)loads.push([L/2,v.W]);
 const R=STB.react(loads,0,L),H=v.q?82+(v.P2?96:74):82+128,ku=6.2/L,X=x=>x*ku,kf=.0021,hh=.55,ytop=hh/2;
 const rng=v.q?5.1:6.85,S=K3.scene({W:300,H,s:Math.min(33,(H-24)/rng),at:[3.1,v.q?.5:-.6,0],yaw:20,pitch:15,d:0,cy:H*.5,line:true});
 const bw=.7,tf=.09,tw=.08,pf=[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
 [[0,.7],[.7,6.2]].forEach(([x0,x1])=>S.extrude(pf,x1-x0,{c:"iron",dp:"beam",tf:K3.tf([(x0+x1)/2,0,0],0,90,0)}));   /* two pieces so the painter's sort stays right at the pin */
 /* pin at A: pin through the web near the end, clevis plates either side of the flanges. Written here, not S.pin /
    S.roller: the kit's steel hardware tints to the rubber colour in dark and fails the colour check (alu is used). */
 [-.55,.55].forEach(z=>S.box([.3,-.25,z],[.45,.7,.2],{c:"alu",ds:"pin:beam",ew:.9}));
 [[-.7,-.36],[-.36,-.04],[.04,.36],[.36,.7]].forEach(([z0,z1])=>S.cyl([.3,0,z0],[.3,0,z1],.1,{c:"alu",ds:"pin:beam",ew:.9},{n:16}));   /* cut at the flanges and the web so the painter's sort stays right */
 /* roller at B: a roller under the beam on its surface (iron block) */
 S.cyl([6.2,-hh/2-.3,-.6],[6.2,-hh/2-.3,.6],.3,{c:"alu",ds:"roller:beam",ew:.9},{n:16});
 S.box([6.2,-hh/2-.6-.1,0],[1.3,.2,1.3],{c:"iron",ew:.9});
 S.label([0,-.9,.6],"A",{dx:-22,dy:8,c:"mu",w:700,fs:12,lead:true});S.label([6.2,-1.1,.6],"B",{dx:22,dy:8,c:"mu",w:700,fs:12,lead:true});
 const arrows=[[a,P,P+" N","orange",0]];if(v.P2)arrows.push([v.a2,v.P2,v.P2+" N","orange",0]);if(v.W)arrows.push([L/2,v.W,"weight "+fx(v.W,0)+" N","mu",1]);
 arrows.forEach(([x,F,l,c,z])=>{const Lp=Math.max(.35,F*kf),px=X(x);S.arrow([px,ytop+Lp,0],[px,ytop,0],c,{w:2.2});S.label([px,ytop+Lp,0],l,{dx:0,dy:-8,c,w:700,fs:11})});
 if(!v.q){const ra=Math.max(.2,R.A*.0015),rb=Math.max(.2,R.B*.0015),Z=.95,yb=-.65;
  S.arrow([0,yb-ra-.1,Z],[0,yb,Z],"blue",{w:2.2});S.arrow([6.2,yb-rb-.1-.9,Z],[6.2,yb-.9,Z],"blue",{w:2.2});
  S.label([0,yb-ra-.1,Z],"R_A = "+fx(R.A,0)+" N",{dx:-6,dy:14,a:"start",c:"blue",w:700,fs:11});S.label([6.2,yb-.9-rb/2-.05,Z],"R_B = "+fx(R.B,0)+" N",{dx:-9,dy:4,a:"end",c:"blue",w:700,fs:11});
  const pt=+v.pt||0,xp=pt==0?0:pt==1?6.2:X(a);S.dot([xp,ytop+.02,.4],4.2,"blue");}
 const yd=v.q?-1.75:-3.3;if(a>0&&Math.abs(a-L)>.005)dim(S,[0,yd,.95],[X(a),yd,.95],fx(a,2)+" m",-7);
 dim(S,[0,yd-.45,.95],[6.2,yd-.45,.95],fx(L,2)+" m",-7);
 return S.svg(note(v.q?"beam on a pin (A) and a roller (B)":"pin at A, roller at B · up and CCW +"))});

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
  if(top){S.arrow([p[0],p[1]+.3+Lp,0],[p[0],p[1]+.15,0],"orange",{w:2.2});S.label([p[0],p[1]+.3+Lp,0],fx(-fy,0)+" N",{dx:0,dy:-8,c:"orange",w:700,fs:12})}
  else{S.arrow([p[0],p[1]-.24,0],[p[0],p[1]-.3-Lp,0],"orange",{w:2.2});S.label([p[0],p[1]-.3-Lp,0],fx(-fy,0)+" N",{dx:0,dy:16,c:"orange",w:700,fs:12})}});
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
 S.box([-.65,(2.9-drop-.9)/2,0],[1.3,drop+4.3,.8],{c:"iron",ds:"contact:beam",ew:.9,zb:100});
 hatchTop(S,[-1.3,-drop-1.05,.402],[1.3,0,0],[0,drop+4.3,0],"mu",.28);
 const bw=.75,tf=.1,tw=.09,pf=[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
 [[0,dx],[dx,tx]].forEach(([x0,x1])=>{const n=Math.max(1,Math.ceil((x1-x0)/1.6)),sg=(x1-x0)/n;for(let i=0;i<n;i++)S.extrude(pf,sg,{c:"steel",dp:"beam",tf:K3.tf([x0+sg*(i+.5),0,0],0,90,0)})});//pf,x1-x0,{c:"steel",dp:"beam",tf:K3.tf([(x0+x1)/2,0,0],0,90,0)}));
 S.box([0,0,0],[len,.3,.74],{c:"blue",dp:"strut",zb:-40,tf:K3.tf(mid,0,0,v.th)});
 /* pins: brass stubs in front of and behind each joint */
 const stub=(p,z0,z1,part)=>[[-z1,-z0],[z0,z1]].forEach(([a,b])=>S.cyl([p[0],p[1],a],[p[0],p[1],b],.15,{c:"brass",ds:"pin:"+part,ew:.9,zb:a<0?-60:(p[0]<.01?200:120)},{n:14}));
 stub([0,0],.375,.8,"beam");stub([0,-drop],.38,.8,"strut");stub([e[0],e[1]],.375,.8,"strut");
 S.line(foot,[dx,-drop,0],"mu",1,"3 4",{top:1});S.path(arc([0,-drop],Math.min(1.7,dx*.5),0,v.th,Z),"mu",1.3,null,{top:1});
 S.label([Math.min(1.7,dx*.5)*Math.cos(th/2),-drop+Math.min(1.7,dx*.5)*Math.sin(th/2),Z],v.th+"\u00b0",{dx:34,dy:20,a:"start",c:"mu",w:700,fs:11,lead:true});
 const Lp=.7+v.P*.0016;S.arrow([tx,hh/2+Lp,0],[tx,hh/2,0],"orange",{w:2.6});S.label([tx,hh/2+Lp,0],v.P+" N",{dx:0,dy:-8,c:"orange",w:700,fs:12});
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
 S.box([px,-1.3,0],[1.5,.4,1.5],{c:"iron",ew:.9,zb:-50});S.hatch([px-.75,-1.5,.752],[1.5,0,0],[0,.4,0],"mu");
 S.cyl([5.9,-.6,-.75],[5.9,-.6,.75],.4,{c:"alu",ds:"roller:beam",ew:.9},{n:18});
 S.box([5.9,-1.2,0],[2,.4,1.6],{c:"iron",ew:.9,zb:-50});S.hatch([4.9,-1.4,.802],[2,0,0],[0,.4,0],"mu");
 S.box([3.0,.5,0],[.9,.6,.9],{c:"brass",dp:"box",ds:"contact:beam",ew:.9});
 S.label([px,.4,.6],"A",{dx:-20,dy:-22,c:"mu",w:700,fs:11,lead:true});S.label([5.9,-.2,.6],"B",{dx:24,dy:-24,c:"mu",w:700,fs:11,lead:true});
 if(v.q)return S.svg();
 const col=k=>+v[k]?(k=="x"||k=="i"?"var(--bad)":"var(--ok)"):"var(--fa)",wd=k=>+v[k]?2.8:1.6,num=(p,t,k,o)=>S.label(p,t,Object.assign({c:col(k),w:700,fs:12},o));
 S.arrow([3.0,2.5,Z],[3.0,.9,Z],col("w"),{w:wd("w")});num([3.0,2.5,Z],"1","w",{dx:12,dy:2});
 S.arrow([-1.8,0,Z],[-.25,0,Z],col("a"),{w:wd("a")});num([-1.8,0,Z],"2","a",{dx:-10,dy:4});
 S.arrow([px+.4,-2.3,Z],[px+.4,-.95,Z],col("a"),{w:wd("a")});num([px+.4,-2.3,Z],"2","a",{dx:12,dy:6});
 S.arrow([5.9,-2.2,Z],[5.9,-1.1,Z],col("b"),{w:wd("b")});num([5.9,-2.2,Z],"3","b",{dx:12,dy:6});
 S.arrow([4.5,-.3,Z],[4.5,-1.3,Z],col("x"),{w:wd("x")});num([4.5,-1.3,Z],"4","x",{dx:-12,dy:8});
 S.arrow([1.3,0,Z],[2.1,0,Z],col("i"),{w:wd("i")});S.arrow([2.1,0,Z],[1.3,0,Z],col("i"),{w:wd("i")});num([1.7,0,Z],"5","i",{dx:-6,dy:-34,lead:true});
 return S.svg(note("which arrows go on the beam + box FBD?"))});

/* ---------------- st-twoforce ---------------- */
/* line style: steel link (part "link", a bent flat bar made of short boxes, round bosses at the ends) pinned at A and B by brass pins;
   orange force arrows along the dashed A-B line */
K3.pic("st-twoforce",(v)=>{
 const a=(v.q?Math.atan2(v.h||.4,v.w||.3):v.ang*deg),u=[Math.cos(a),Math.sin(a),0],L=4.4,A=[-u[0]*L/2,-u[1]*L/2,0],B=[u[0]*L/2,u[1]*L/2,0];
 const k=1.4/30*v.bend,Q=[Math.sin(a)*k,-Math.cos(a)*k,0],Z=.5,len=(24+v.F*.08)/30*1.1,N=6,sg=k>0?1:-1,lx=-Math.sin(a)*sg*26,ly=-Math.cos(a)*sg*26;
 const S=K3.scene({W:300,H:212,s:26,at:[0,-.1,0],yaw:15,pitch:12,d:0,cy:98,line:true,nt:true});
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
 S.arrow([B[0],B[1],Z],[B[0]+u[0]*len,B[1]+u[1]*len,Z],"orange",{w:2.6});S.arrow([A[0],A[1],Z],[A[0]-u[0]*len,A[1]-u[1]*len,Z],"orange",{w:2.6});
 S.label([A[0],A[1],Z],"A",{dx:lx,dy:ly,c:"mu",w:700,fs:11,lead:true});S.label([B[0],B[1],Z],"B",{dx:lx,dy:ly,c:"mu",w:700,fs:11,lead:true});
 const ex=v.q?txt(4,206,"B is "+fx(v.w||.3,2)+" m right and "+fx(v.h||.4,2)+" m above A",{a:"start",fs:11,w:700}):txt(4,206,"dashed: the line through the two pins",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
 return S.svg(note(v.q?"light link, pinned at A and B":"light link, pins at both ends")+ex)});

/* ---------------- st-equiv (three loads, one resultant) ---------------- */
/* line style: one steel I-beam (part "beam", nothing supports it: the picture is about the load system, joints = none), orange loads on top,
   the blue resultant R below at x = M/R, a blue dot at the reference point A. 2 units per metre. */
K3.pic("st-equiv",(v)=>{
 const Fs=[v.F1,v.F2,v.F3],xs=[v.x1==null?.5:v.x1,v.x2==null?1.5:v.x2,v.x3==null?2.5:v.x3],R=v.F1+v.F2+v.F3,M=Fs.reduce((a,f,i)=>a+f*xs[i],0),xr=R?M/R:0;
 const H=v.q?154:204,S=K3.scene({W:300,H,s:38,at:[3,v.q?-.9:-.9,0],yaw:15,pitch:14,d:0,cy:H*.5,line:true,nt:true});
 const hh=.5,bw=.7,tf=.09,tw=.08,pf=[[-bw/2,-hh/2],[bw/2,-hh/2],[bw/2,-hh/2+tf],[tw/2,-hh/2+tf],[tw/2,hh/2-tf],[bw/2,hh/2-tf],[bw/2,hh/2],[-bw/2,hh/2],[-bw/2,hh/2-tf],[-tw/2,hh/2-tf],[-tw/2,-hh/2+tf],[-bw/2,-hh/2+tf]];
 for(let i=0;i<6;i++)S.extrude(pf,1,{c:"steel",dp:"beam",tf:K3.tf([i+.5,0,0],0,90,0)});
 const X=x=>x*2,top=hh/2;
 Fs.forEach((f,i)=>{if(!f)return;const px=X(xs[i]),Lp=.15+f*.003;S.arrow([px,top+Lp,0],[px,top,0],"orange",{w:2.4});S.label([px,top+Lp,0],f+" N",{dx:7,dy:-6,a:"start",c:"orange",w:700,fs:11})});
 S.dot([0,0,.4],4.5,"blue");S.label([0,0,.4],"A",{dx:-20,dy:-18,c:"mu",w:700,fs:11,lead:true});
 for(let k=0;k<=3;k++){S.line([X(k),-top-2.1,0],[X(k),-top-2.3,0],"mu",1,null,{top:1});S.label([X(k),-top-2.3,0],k+" m",{dx:0,dy:14,c:"mu",w:700,fs:10})}
 if(v.q)Fs.forEach((f,i)=>{S.label([X(xs[i]),-top-2.3,0],xs[i].toFixed(2)+" m",{dx:0,dy:32,c:"mu",w:700,fs:10})});
 if(R&&!v.q){const px=X(xr),left=px>6;const Lr=Math.min(1.3,Math.max(.2,R*.0015));S.arrow([px,-top+.02,.5],[px,-top-Lr,.5],"blue",{w:3.2});
  S.label([px,-top-Lr,.5],"R = "+R+" N · at "+fx(xr,2)+" m",{dx:left?10:-10,dy:16,a:left?"end":"start",c:"blue",w:700,fs:11})}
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
 S.box([(xw+.9-1.8)/2,-.3,0],[xw+2.7,.6,2.4],{c:"iron",ds:"contact:ladder",ew:.9,zb:-200});
 S.box([xw+.45,(Y+.3)/2,0],[.9,Y+.3,2.2],{c:"iron",ds:"contact:ladder",ew:.9,zb:-100});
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
