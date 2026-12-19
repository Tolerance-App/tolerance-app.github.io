/* ===== Statics demos: trusses, frames and machines (unit "tr", 2026-12-06) =====
   Conventions: x right, y up, counterclockwise moment positive; truss members: tension positive.
   STT.solve(J, M, S, L)  method of joints as a linear system. J joints [[x,y]], M members [[i,j]], S supports
                          [[joint, "x"|"y"]], L loads {joint:[Fx,Fy]}. Returns {f:[member forces], r:[reactions]}.
     Checked by hand (see TESTS below):
       triangle A(0,0) B(4,0) C(2,1.5), 900 N down at C: R = 450 each, AC = BC = −750 (C), AB = +600 (T).
       Pratt panel truss, 900 N down at C(2,0): RA 600, RG 300; AC 800, CE 400, EG 400, DF −800, AD −1000,
       FG −500, CD 600, CF 500, EF 0.
   st-truss      Pratt truss, move the load: members blue (tension) or orange (compression).
   st-truss-cut  Slide a cut across it; the cut members and their forces show.
   st-frame      A-frame with a loaded crossbar: floor forces and the pin forces on the crossbar.
   st-pliers     One handle of a pair of pliers as a lever.
   st-cutter     Compound lever of a bolt cutter (question figure).
   v.q = 1 draws the givens only. */
var STT=(function(){
function solve(J,M,S,L){const n=M.length+S.length,A=[...Array(2*J.length)].map(()=>Array(n+1).fill(0));
 M.forEach(([i,j],k)=>{const dx=J[j][0]-J[i][0],dy=J[j][1]-J[i][1],d=Math.hypot(dx,dy);A[2*i][k]=dx/d;A[2*i+1][k]=dy/d;A[2*j][k]=-dx/d;A[2*j+1][k]=-dy/d});
 S.forEach(([i,a],k)=>{A[2*i+(a=="y"?1:0)][M.length+k]=1});
 Object.entries(L).forEach(([i,[fx,fy]])=>{A[2*i][n]-=fx;A[2*i+1][n]-=fy});
 for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<A.length;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];
  if(Math.abs(A[c][c])<1e-9)return null; /* unstable or not determinate */
  for(let r=0;r<A.length;r++)if(r!=c&&A[r][c]){const k=A[r][c]/A[c][c];for(let q=c;q<=n;q++)A[r][q]-=k*A[c][q]}}
 const x=A.slice(0,n).map((row,c)=>{const v=row[n]/row[c];return Math.abs(v)<1e-6?0:v});
 return {f:x.slice(0,M.length),r:x.slice(M.length)}}
/* the two trusses used in the course */
const PRATT={J:[[0,0],[2,0],[4,0],[6,0],[2,1.5],[4,1.5]],names:["A","C","E","G","D","F"],
 M:[[0,1],[1,2],[2,3],[4,5],[0,4],[5,3],[1,4],[2,5],[1,5]],S:[[0,"x"],[0,"y"],[3,"y"]]};
const TRI=(w,h)=>({J:[[0,0],[w,0],[w/2,h]],names:["A","B","C"],M:[[0,1],[0,2],[1,2]],S:[[0,"x"],[0,"y"],[1,"y"]]});
return {solve,PRATT,TRI}})();

(function(){
const {T,Ln,Ar,f1}=PH,{solve,PRATT,TRI}=STT;
const fx=(x,d)=>f1(x,d==null?0:d).replace("-","−");
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const col=f=>Math.abs(f)<.5?"var(--mu)":f>0?"var(--blue)":"var(--orange)";
const val=f=>Math.abs(f)<.5?"0":fx(Math.abs(f))+(f>0?" T":" C");
const dim=(x0,x1,y,l)=>Ln(x0,y,x1,y,"var(--mu)",1)+Ln(x0,y-5,x0,y+5,"var(--mu)",1)+Ln(x1,y-5,x1,y+5,"var(--mu)",1)+T((x0+x1)/2,y-5,l,{fs:10,w:700});

/* shared drawing. o:{G, loads, S (px per m), x0, y0, q, hi:set of member indices to colour (others faded), off} */
function drawTruss(o){const G=o.G,P=i=>[o.x0+G.J[i][0]*o.S,o.y0-G.J[i][1]*o.S],R=solve(G.J,G.M,G.S,o.loads);let s="";
 G.M.forEach(([i,j],k)=>{const a=P(i),b=P(j),on=!o.hi||o.hi.includes(k),f=R.f[k],c=o.q?"var(--mu)":on?col(f):"var(--fa)";
  s+=Ln(a[0],a[1],b[0],b[1],c,on&&!o.q?4:2.5,!o.q&&on&&Math.abs(f)<.5?"5 4":null)});
 /* member labels, nudged off the member */
 if(!o.q)G.M.forEach(([i,j],k)=>{if(o.hi&&!o.hi.includes(k))return;const a=P(i),b=P(j),t=(o.at&&o.at[k])||.5,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,[dx,dy]=(o.off&&o.off[k])||[0,0];
  /* push the number out along the member's normal until its box clears the line */
  const len=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/len,ny=(b[0]-a[0])/len,txt=val(R.f[k]),d=dx*nx+dy*ny,
   need=Math.abs(nx)*txt.length*3.2+Math.abs(ny)*6+3,e=Math.max(0,need-Math.abs(d))*((d||-ny)<0?-1:1);
  s+=T(x+dx+nx*e,y+dy+ny*e+4,txt,{fs:10.5,w:700,c:col(R.f[k]),cls:"h52"})});
 /* supports: pin at joint 0, roller at the other end */
 const s0=P(G.S[0][0]),s1=P(G.S[2][0]);
 s+=`<polygon points="${f1(s0[0])},${f1(s0[1])} ${f1(s0[0]-9)},${f1(s0[1]+15)} ${f1(s0[0]+9)},${f1(s0[1]+15)}" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`+Ln(s0[0]-14,s0[1]+15,s0[0]+14,s0[1]+15,"var(--mu)",2.5);
 s+=dot(s1[0],s1[1]+8,7,"var(--mu)")+Ln(s1[0]-14,s1[1]+15,s1[0]+14,s1[1]+15,"var(--mu)",2.5);
 G.J.forEach((j,i)=>{const p=P(i);s+=dot(p[0],p[1],3.5,"var(--mu)");const top=j[1]>0,end=i==G.S[0][0]||i==G.S[2][0];
  s+=T(p[0]+(end?(j[0]?16:-16):top?0:-9),p[1]+(top?-9:end?4:16),G.names[i],{fs:11,w:700})});
 Object.entries(o.loads).forEach(([i,[,fy]])=>{const p=P(+i),top=G.J[+i][1]>0,L=30;
  if(top)s+=Ar(p[0]+0,p[1]-L-14,p[0],p[1]-18,"var(--bad)",3)+T(p[0]+8,p[1]-L-4,fx(-fy)+" N",{a:"start",fs:11,w:700,c:"var(--bad)"});
  else s+=Ar(p[0],p[1]+20,p[0],p[1]+20+L,"var(--bad)",3)+T(p[0]+8,p[1]+20+L,fx(-fy)+" N",{a:"start",fs:11,w:700,c:"var(--bad)"})});
 return {svg:s,R,P}}

const PO={0:[0,13],1:[0,13],2:[0,13],3:[0,-10],4:[-18,-4],5:[18,-4],6:[-3,0],7:[16,0],8:[0,0]};
const JN=[[1,"C (bottom)"],[2,"E (bottom)"],[4,"D (top)"],[5,"F (top)"]];
function truss(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Load P (down)",300,1500,100,cfg.P)+pickc("j","Load at joint",JN,cfg.j),
 ro:()=>rof([["Reaction at A","a"],["Reaction at G","g"],["Largest tension","t"],["Largest compression","c"]]),
 run(v){if(v.zf){ /* the two zero-force joint rules */
   const z=(a,b,c,d)=>Ln(a,b,c,d,"var(--mu)",3,"7 5"),m=(a,b,c,d)=>Ln(a,b,c,d,"var(--blue)",4),t=(x,y,l)=>T(x,y,l,{fs:11,w:700});
   return {svg:`<svg viewBox="0 0 300 130">${z(70,70,20,70)+z(70,70,110,24)+dot(70,70,5,"var(--mu)")+t(70,112,"2 not in line: both 0")
    +m(175,70,285,70)+z(230,70,230,18)+dot(230,70,5,"var(--mu)")+t(225,112,"2 in line: third is 0")}</svg>`,lab:{},out:{}}}
  let o,tri=!!v.tri;
  const k=v.w>5?33:50,y0=v.w>5?196:150;
  if(tri)o=drawTruss({G:TRI(v.w||4,v.h||1.5),loads:{2:[0,-v.P]},S:k,x0:30,y0,q:v.q});
  else o=drawTruss({G:PRATT,loads:{[+v.j]:[0,-v.P]},S:40,x0:30,y0:132,q:v.q,off:PO,at:{8:.42}});
  let s=(v.q?note(tri?"pin at A, roller at B · pinned joints":"pin at A, roller at G · pinned joints"):note("blue T = tension · orange C = compression"))+o.svg;
  if(tri){const w=v.w||4,h=v.h||1.5,x1=30+w*k;s+=dim(30,x1,y0+60,fx(w,1)+" m")+Ln(x1+24,y0,x1+24,y0-h*k,"var(--mu)",1)+T(x1+29,y0-h*k/2,fx(h,1)+" m",{a:"start",fs:10,w:700})}
  else if(v.q)s+=dim(30,110,205,"2 m")+dim(110,190,205,"2 m")+dim(190,270,205,"2 m")+T(150,222,"height 1.5 m",{fs:10,w:700});
  const R=o.R;
  return {svg:`<svg viewBox="0 0 300 ${v.q?(tri?y0+68:228):200}">${s}</svg>`,lab:{P:v.P+" N"},
   out:{a:fx(R.r[1])+" N up",g:fx(R.r[2])+" N up",t:fx(Math.max(0,...R.f))+" N",c:fx(Math.max(0,...R.f.map(f=>-f)))+" N"}}}}}

/* cut positions: x (m) and the members it crosses */
const CUT=[[1,[4,0]],[3,[3,8,1]],[5,[5,2]]];
function cut(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("c","Cut through panel",1,3,1,cfg.c)+pickc("j","900 N load at joint",JN.slice(0,2),cfg.j),
 ro:()=>rof([["Members cut","n"],["Their forces","f"],["One-equation trick","m"]]),
 run(v){const [x,hi]=CUT[v.c-1],o=drawTruss({G:PRATT,loads:{[+v.j]:[0,-900]},S:40,x0:30,y0:132,hi,q:v.q,off:PO,at:{8:.42}});
  let s=note("dashed line: the cut · keep one side")+o.svg;const X=30+x*40+(v.c==2?26:0);
  s+=Ln(X,34,X,160,"var(--ok)",2,"6 4");
  const nm=k=>PRATT.M[k].map(i=>PRATT.names[i]).join("");
  return {svg:`<svg viewBox="0 0 300 200">${s}</svg>`,lab:{c:"panel "+v.c},
   out:{n:hi.map(nm).join(", "),f:hi.map(k=>nm(k)+" "+val(o.R.f[k])).join(", "),m:v.c==2?"ΣM about C gives DF; about F gives CE":"only two members: use the joint"}}}}}

/* ---------- st-frame ---------- */
/* feet A(−1,0), B(1,0) on a smooth floor, apex pin C(0,2), crossbar DE at height 1 (x = ∓0.5), load P at s from D.
   N_A = P(1.5 − s)/2, N_B = P(0.5 + s)/2, D_y = P(1 − s), E_y = P s, D_x on bar = 0.5 D_y − N_A = −E_x (tension). */
function frame(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Load on the crossbar",200,1000,50,cfg.P)+slider("s","Load position from D",0,1,.05,cfg.s),
 ro:()=>rof([["Floor force at A, B","n"],["Crossbar pin D: up","d"],["Crossbar pin E: up","e"],["Crossbar tension","h"]]),
 run(v){const P=v.P,p=v.s,NA=P*(1.5-p)/2,NB=P*(.5+p)/2,Dy=P*(1-p),Ey=P*p,H=NA-.5*Dy;
  const X=x=>150+x*70,Y=y=>150-y*60;
  let s=note("A-frame on a smooth floor · pins at C, D, E");
  s+=Ln(60,Y(0),240,Y(0),"var(--mu)",2.5);
  s+=Ln(X(-1),Y(0),X(0),Y(2),"var(--mu)",7)+Ln(X(1),Y(0),X(0),Y(2),"var(--mu)",7)+Ln(X(-.5),Y(1),X(.5),Y(1),"var(--mu)",7);
  [[-1,0,"A",-14,-4],[1,0,"B",14,-4],[0,2,"C",14,2],[-.5,1,"D",-14,2],[.5,1,"E",14,2]].forEach(([x,y,n,dx,dy])=>{s+=dot(X(x),Y(y),4,"var(--blue)")+T(X(x)+dx,Y(y)+dy,n,{fs:11,w:700})});
  const lx=X(-.5+p);s+=Ar(lx,Y(1)-30,lx,Y(1)-4,"var(--bad)",3)+T(lx,Y(1)-35,P+" N",{fs:11,w:700,c:"var(--bad)",cls:"h52"});
  if(v.q){s+=dim(X(-1),X(1),176,"2.0 m")+Ln(262,Y(0),262,Y(1),"var(--mu)",1)+Ln(262,Y(1),262,Y(2),"var(--mu)",1)+T(268,Y(.5)+4,"1.0 m",{a:"start",fs:10,w:700})+T(268,Y(1.5)+4,"1.0 m",{a:"start",fs:10,w:700})+T(150,196,"crossbar DE is 1.0 m long; load "+fx(p,2)+" m from D",{fs:10,w:700});
   return {svg:`<svg viewBox="0 0 300 204">${s}</svg>`,lab:{},out:{}}}
  s+=Ar(X(-1),190,X(-1),158,"var(--blue)",3)+T(X(-1)+7,184,fx(NA)+" N",{a:"start",fs:11,w:700,c:"var(--blue)"});
  s+=Ar(X(1),190,X(1),158,"var(--blue)",3)+T(X(1)-7,184,fx(NB)+" N",{a:"end",fs:11,w:700,c:"var(--blue)"});
  /* crossbar alone */
  const y=244,x0=105,x1=195,bx=x0+p*90;
  s+=T(4,212,"crossbar alone: pin forces on it",{a:"start",fs:10,c:"var(--mu)",w:700})+Ln(x0,y,x1,y,"var(--mu)",7)+Ar(bx,y-26,bx,y-4,"var(--bad)",2.5);
  s+=Ar(x0,y+36,x0,y+6,"var(--blue)",3)+T(x0+6,y+32,fx(Dy),{a:"start",fs:11,w:700,c:"var(--blue)"})+Ar(x1,y+36,x1,y+6,"var(--blue)",3)+T(x1-6,y+32,fx(Ey),{a:"end",fs:11,w:700,c:"var(--blue)"});
  if(H>1)s+=Ar(x0-4,y,x0-38,y,"var(--orange)",3)+T(x0-42,y+4,fx(H),{a:"end",fs:11,w:700,c:"var(--orange)"})+Ar(x1+4,y,x1+38,y,"var(--orange)",3)+T(x1+42,y+4,fx(H),{a:"start",fs:11,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 286">${s}</svg>`,lab:{P:P+" N",s:fx(p,2)+" m"},
   out:{n:fx(NA)+" N, "+fx(NB)+" N",d:fx(Dy)+" N",e:fx(Ey)+" N",h:fx(H)+" N"}}}}}

/* ---------- st-pliers ---------- */
function pliers(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F","Hand force F",20,200,10,cfg.F)+slider("b","Hand to pivot b",.08,.16,.01,cfg.b)+slider("a","Jaw to pivot a",.02,.06,.005,cfg.a),
 ro:()=>rof([["Grip force Q","q"],["Mechanical advantage b/a","ma"],["Pin force on this half","p"]]),
 run(v){const S=1100,px=100,y=110,jx=px-v.a*S,hx=px+v.b*S,Q=v.F*v.b/v.a;
  let s=note("one half of the pliers, as a lever");
  s+=`<path d="M${f1(jx-6)} ${y-6}L${px} ${y-9}L${f1(hx+6)} ${y-5}L${f1(hx+6)} ${y+5}L${px} ${y+9}L${f1(jx-6)} ${y+6}Z" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`+dot(px,y,5,"var(--blue)");
  const lF=16+v.F*.2;s+=Ar(hx,y-lF-6,hx,y-6,"var(--orange)",3)+T(hx,y-lF-12,"F "+v.F+" N",{fs:11,w:700,c:"var(--orange)"});
  s+=Ar(jx,y-56,jx,y-7,"var(--bad)",3)+T(jx,y-62,v.q?"Q":"Q "+fx(Q)+" N",{fs:11,w:700,c:"var(--bad)"});
  if(!v.q)s+=Ar(px,y+52,px,y+10,"var(--blue)",3)+T(px+7,y+48,"pin "+fx(Q+v.F)+" N",{a:"start",fs:11,w:700,c:"var(--blue)"});
  s+=dim(jx,px,y+72,"a "+fx(v.a*1000)+" mm")+dim(px,hx,y+94,"b "+fx(v.b*1000)+" mm");
  s+=T(4,27,"F: your hand · Q: the nut's push",{a:"start",fs:10,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 210">${s}</svg>`,lab:{F:v.F+" N",b:fx(v.b*1000)+" mm",a:fx(v.a*1000)+" mm"},
   out:{q:fx(Q)+" N",ma:fx(v.b/v.a,1),p:fx(Q+v.F)+" N"}}}}}

/* ---------- st-cutter: two levers in series ---------- */
function cutter(){return {t:"Bolt cutter",hint:"Two levers in series.",ui:()=>"",ro:()=>"",run(v){
  let s=note("bolt cutter as two levers (not to scale)");
  const lever=(y,px,xa,xb,la,lb,fa,fb,name)=>{let g=Ln(Math.min(xa,xb,px)-8,y,Math.max(xa,xb,px)+8,y,"var(--mu)",7)+dot(px,y,5,"var(--blue)")+T(px,y+19,name,{fs:10,w:700,c:"var(--blue)"});
   g+=Ar(xa,y-32,xa,y-5,"var(--orange)",2.6)+T(xa,y-37,fa,{fs:11,w:700,c:"var(--orange)"})+Ar(xb,y-32,xb,y-5,"var(--bad)",2.6)+T(xb,y-37,fb,{fs:11,w:700,c:"var(--bad)"});
   return g+dim(Math.min(px,xa),Math.max(px,xa),y+36,la)+dim(Math.min(px,xb),Math.max(px,xb),y+58,lb)};
  s+=lever(70,90,270,50,"400 mm","40 mm","150 N","link L","handle pivot");
  s+=lever(206,150,250,100,"50 mm","25 mm","link L","cut force Q","jaw pivot");
  return {svg:`<svg viewBox="0 0 300 270">${s}</svg>`,lab:{},out:{}}}}}

Object.assign(DEMOS,{
 "st-truss":truss({title:"Forces in a truss",P:900,j:1,
  hint:"Move the load from joint to joint. Each member is a two-force member, so it only pulls (blue, T) or pushes (orange, C). Watch which members carry nothing."}),
 "st-truss-cut":cut({title:"Method of sections",c:2,j:1,
  hint:"Cut through at most three members and keep one side. Three equilibrium equations then give all three forces, without solving every joint first."}),
 "st-frame":frame({title:"An A-frame",P:800,s:.5,
  hint:"The legs and crossbar carry forces at three places or bend, so they aren't two-force members. Take the frame apart: the pin forces on the crossbar are equal and opposite on the legs."}),
 "st-pliers":pliers({title:"Pliers",F:80,b:.15,a:.03,
  hint:"Moments about the pin: F·b = Q·a. A shorter jaw distance a or a longer handle b gives more grip, and the handle moves farther for each bit the jaw closes."}),
 "st-cutter":cutter()
});
})();
