/* ===== Physics demos: forces and Newton's laws (unit "nl", 2026-12-04) =====
   ph-puck      First law. A 1.0 kg puck sent sliding at v₀ on ice (no friction), wood or carpet. Friction is the
                only horizontal force: f = μmg backward while it moves. On ice nothing pushes it and it never slows.
   ph-push      Second law. A cart of mass m pushed with force F (no friction): a = F/m. "Push lasts" can end the
                push at 2 s: the velocity then stays where it got to. Force sets the acceleration, not the velocity.
   ph-fbd       Free-body diagram. A box of mass m on a frictionless floor, pulled with force F at angle θ
                (+ = pulling up, − = pushing down). Picture on the left, the box as a dot with its forces on the right.
                N = mg − F sinθ (0 once F sinθ ≥ mg: the box lifts).
   ph-pair      Third law. Two skaters push off each other with force F for 0.50 s. Equal and opposite forces,
                different accelerations a = F/m, so the lighter one glides away faster.
   ph-elevator  Apparent weight. A 60 kg person on a scale in an elevator with acceleration a (up +) and velocity v.
                Scale reading N = m(g + a); it doesn't depend on v. */
(function(){
const {T,Ln,Ar,f1,step,num,frame,ctl}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,deg=Math.PI/180;
const SUB=(b,x)=>b+`<tspan baseline-shift="sub" style="font-size:8px">${x}</tspan>`;
const box=(x,y,w,h,c)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="3" style="fill:${c||"var(--blue)"};stroke:none"/>`;
/* a labelled force arrow from (x,y): length L px in direction ang (deg, 0 = right, 90 = up) */
function force(x,y,L,ang,c,lab){if(L<3)return "";L=Math.max(L,39);/* b392: PH.Ar never draws shorter (arrow standard), so the label goes to the drawn end */const ex=x+L*Math.cos(ang*deg),ey=y-L*Math.sin(ang*deg),ux=Math.cos(ang*deg),uy=-Math.sin(ang*deg);
 const lx=ex+ux*11,ly=ey+uy*11+4;return Ar(x,y,ex,ey,c,2.6)+T(lx,ly,lab,{a:Math.abs(ux)<.3?"middle":ux>0?"start":"end",fs:11,w:700,c})}
/* small v–t graph under a scene */
function vgraph(F,TT,t,y0,ylab,note){const P=[];for(let i=0;i<=60;i++){const s=TT*i/60;P.push([s,F(s)])}
 const hi=Math.max(1,...P.map(p=>p[1]))*1.1,lo=Math.min(0,...P.map(p=>p[1]));
 const Fr=frame({x:"t (s)",y:ylab,xr:[0,TT],yr:[lo,hi],xs:1,h:120,Tp:20,note}),path=Q=>Q.map((p,k)=>(k?"L":"M")+f1(Fr.X(p[0]))+" "+f1(Fr.Y(p[1]))).join("");
 return `<g transform="translate(0,${y0})">${Fr.g}<path d="${path(P)}" style="stroke:var(--mu);stroke-width:1.5;fill:none;opacity:.6" stroke-dasharray="4 4"/><path d="${path(P.filter(p=>p[0]<=t+1e-9).concat([[t,F(t)]]))}" style="stroke:var(--blue);stroke-width:2.4;fill:none"/><circle cx="${f1(Fr.X(t))}" cy="${f1(Fr.Y(F(t)))}" r="3.8" style="fill:var(--blue);stroke:var(--s1);stroke-width:1.5"/>${Fr.ax}</g>`}

/* ---------- ph-puck ---------- */
const SURF=[["Ice",0],["Wood",.1],["Carpet",.3]];
function puck(cfg){const TT=6,m=1;
 return {t:cfg.title,hint:cfg.hint,
  ui:()=>pickc("s","Surface",SURF.map((s,i)=>[i,s[0]+(s[1]?" μ = "+s[1]:" (no friction)")]),cfg.s||0)+slider("v0","Starting speed v₀",1,6,.5,cfg.v0)+slider("t","Time t",0,TT,.02,0)+ctl(),
  ro:()=>rof([["Net force","f"],["Velocity","v"],["Distance so far","d"]]),
  run(v){const mu=SURF[+v.s||0][1],a=mu*g,ts=a?v.v0/a:1e9,V=s=>Math.max(0,v.v0-a*Math.min(s,ts)),X=s=>{const u=Math.min(s,ts);return v.v0*u-a*u*u/2},t=v.t;
   const xmax=Math.max(4,X(TT)),SX=x=>58+x/xmax*220,TY=62;
   let s=T(4,12,SURF[+v.s||0][0]+": the only sideways force is friction",{a:"start",fs:10,c:"var(--mu)",w:700});
   s+=`<rect x="8" y="${TY}" width="284" height="10" rx="2" style="fill:${["#9BD7F5","#B98A5A","#8E6FA8"][+v.s||0]};opacity:.35;stroke:none"/>`;
   for(let k=0;k<t-1e-9;k+=.5)s+=`<circle cx="${f1(SX(X(k)))}" cy="${TY-6}" r="2.3" style="fill:var(--mu);opacity:.55;stroke:none"/>`;
   const px=SX(X(t));s+=`<ellipse cx="${f1(px)}" cy="${TY-6}" rx="13" ry="5.5" style="fill:currentColor;stroke:none"/>`;
   const moving=V(t)>1e-6,fr=moving?mu*m*g:0;
   if(fr>0)s+=force(px-14,TY-6,fr*14,180,"var(--orange)","f");
   if(moving)s+=Ar(px,TY-24,px+V(t)*8,TY-24,"var(--blue)",2.2)+T(px+V(t)*8+5,TY-20,"v",{a:"start",fs:11,w:700,c:"var(--blue)"});
   s+=vgraph(V,TT,t,82,"v (m/s)",mu?"friction slows it":"no force: v stays the same");
   return {svg:`<svg viewBox="0 0 300 204">${s}</svg>`,lab:{v0:fx(v.v0)+" m/s",t:fx(t,2)+" s"},out:{f:fx(fr,2)+" N"+(fr?" backward":""),v:fx(V(t),2)+" m/s",d:fx(X(t))+" m"}}}}}

/* ---------- ph-push ---------- */
function push(cfg){const TT=6;
 return {t:cfg.title,hint:cfg.hint,
  ui:()=>pickc("p","Push lasts",[[0,"The whole time"],[1,"First 2 s"]],cfg.p||0)+slider("F","Push F",0,20,1,cfg.F)+slider("m","Mass m",1,10,.5,cfg.m)+slider("t","Time t",0,TT,.02,0)+ctl(),
  ro:()=>rof([["Acceleration a = F/m","a"],["Velocity","v"]]),
  run(v){const on=s=>+v.p?s<2:true,a0=v.F/v.m,tp=+v.p?2:TT,V=s=>a0*Math.min(s,tp),X=s=>{const u=Math.min(s,tp);return a0*u*u/2+a0*tp*Math.max(0,s-tp)},t=v.t;
   const xmax=Math.max(4,X(TT)),SX=x=>84+x/xmax*190,TY=64,w=14+v.m*2;
   let s=T(4,12,"No friction · the push is the only sideways force",{a:"start",fs:10,c:"var(--mu)",w:700})+Ln(8,TY,292,TY,"var(--mu)",2);
   for(let k=0;k<t-1e-9;k+=.5)s+=`<circle cx="${f1(SX(X(k)))}" cy="${TY-4}" r="2.2" style="fill:var(--mu);opacity:.5;stroke:none"/>`;
   const cx=SX(X(t));s+=box(cx-w/2,TY-6-w*.7,w,w*.7)+T(cx,TY-6-w*.35+4,fx(v.m,1).replace(".0","")+" kg",{fs:9.5,c:"#fff",w:700});
   if(on(t)&&v.F>0){const L=v.F*2.6,x0=cx-w/2-2-L;s+=Ar(x0,TY-6-w*.35,cx-w/2-2,TY-6-w*.35,"var(--orange)",2.6)+T(x0-4,TY-6-w*.35+4,"F",{a:"end",fs:11,w:700,c:"var(--orange)"})}
   if(on(t)&&a0>0)s+=Ar(cx-6,TY-14-w*.7,cx-6+a0*6,TY-14-w*.7,"var(--ok)",2.2)+(cx-6+Math.max(a0*6,40)+14<=296?T(cx-6+Math.max(a0*6,40)+4,TY-10-w*.7,"a",{a:"start",fs:11,w:700,c:"var(--ok)"}):T(cx-10,TY-10-w*.7,"a",{a:"end",fs:11,w:700,c:"var(--ok)"}));   /* b399: past the drawn arrow, or behind its tail at the right edge */
   s+=vgraph(V,TT,t,84,"v (m/s)",on(t)?"slope = a = "+fx(a0,2)+" m/s²":"no push: v stays "+fx(V(t),1)+" m/s");
   return {svg:`<svg viewBox="0 0 300 206">${s}</svg>`,lab:{F:fx(v.F,0)+" N",m:fx(v.m)+" kg",t:fx(t,2)+" s"},out:{a:fx(on(t)?a0:0,2)+" m/s²",v:fx(V(t),2)+" m/s"}}}}}

/* ---------- ph-fbd ---------- */
function fbd(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("m","Mass m",1,10,.5,cfg.m)+slider("F","Applied force F",0,100,2,cfg.F)+slider("th","Angle θ (+ pulls up, − pushes down)",-60,60,5,cfg.th),
 ro:()=>rof([["Weight mg","w"],["Normal force N","n"],["Net force (sideways)","fn"],["Acceleration (sideways)","a"]]),
 run(v){const W=v.m*g,Fy=v.F*Math.sin(v.th*deg),Fx=v.F*Math.cos(v.th*deg),N=Math.max(0,W-Fy),lift=Fy>W;
  const k=64/Math.max(30,W+Math.abs(Fy),v.F,W);/* px per N, shared by both panels */
  let s=T(4,12,"The box on a frictionless floor",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,"Free-body diagram",{a:"end",fs:10,c:"var(--mu)",w:700});
  /* picture */
  const FY=150,sm=Math.cbrt(v.m/5),bw=46*sm,bh=34*sm,bx=72-bw/2,by=FY-17-bh-(lift?10:0);/* the box sits on a scale; it leaves it when N reaches 0 */s+=Ln(8,FY,146,FY,"var(--mu)",2);for(let x=12;x<146;x+=10)s+=Ln(x,FY,x-6,FY+6,"var(--mu)",1);
  s+=`<g stroke="none"><rect x="${72-33}" y="${FY-17}" width="66" height="3" rx="1.5" style="fill:var(--mu)"/><rect x="${72-28}" y="${FY-14}" width="56" height="14" rx="3" style="fill:var(--s3)"/></g>`+T(72,FY-3.5,fx(N)+" N",{fs:10,mono:1,w:700,c:lift?"var(--orange)":"var(--ok)"});
  s+=box(bx,by,bw,bh);
  /* rope or pole from the box toward the force direction (pull up = rope from right side, push down = pole from upper left) */
  const ang=v.th,ax0=v.th>=0?bx+bw:bx,ay0=v.th>=0?by+bh/2:by;
  if(v.F>0){if(v.th>=0)s+=Ln(ax0,ay0,ax0+40*Math.cos(ang*deg),ay0-40*Math.sin(ang*deg),"var(--mu)",1.6);
   else s+=Ln(ax0-34*Math.cos(ang*deg),ay0+34*Math.sin(ang*deg),ax0,ay0,"var(--mu)",3)}
  s+=T(72,FY+19,lift?"lifted off the scale":"scale: apparent weight",{fs:10,c:lift?"var(--orange)":"var(--mu)",w:700})+T(72,FY+32,"true weight "+fx(W)+" N",{fs:10,c:"var(--mu)"});
  /* FBD: dot at (222, 92) */
  const cx=222,cy=112;s+=Ln(160,22,160,196,"var(--line)",1);
  s+=`<circle cx="${cx}" cy="${cy}" r="5" style="fill:currentColor;stroke:none"/>`;
  s+=force(cx,cy,W*k,270,"var(--bad)","mg")+force(cx,cy,N*k,90,"var(--ok)","N")+force(cx,cy,v.F*k,ang,"var(--orange)","F");
  const out={w:fx(W)+" N",n:fx(N)+" N",fn:fx(Fx)+" N",a:fx(Fx/v.m,2)+" m/s²"};
  return {svg:`<svg viewBox="0 0 300 200">${s}</svg>`,lab:{m:fx(v.m)+" kg",F:fx(v.F,0)+" N",th:v.th+"°"},out}}}}

/* ---------- ph-pair ---------- */
function pair(cfg){const TT=4,tp=.5;
 return {t:cfg.title,hint:cfg.hint,
  ui:()=>slider("m1","Mass of skater A",30,100,5,cfg.m1)+slider("m2","Mass of skater B",30,100,5,cfg.m2)+slider("F","Push force (0.50 s)",100,400,20,cfg.F)+slider("t","Time t",0,TT,.02,0)+ctl(),
  ro:()=>rof([["Force on A","fa"],["Force on B","fb"],["a of A, a of B","a"],["Speeds after the push","v"]]),
  run(v){const a1=v.F/v.m1,a2=v.F/v.m2,X=(a,s)=>{const u=Math.min(s,tp);return a*u*u/2+a*tp*Math.max(0,s-tp)},t=v.t,on=t<tp;
   const sc=96/Math.max(X(a1,TT),X(a2,TT),1),c=150,xa=c-24-X(a1,t)*sc,xb=c+24+X(a2,t)*sc,FY=120;
   let s=T(4,12,"Ice: no friction",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,on?"pushing":"gliding",{a:"end",fs:10,c:on?"var(--orange)":"var(--mu)",w:700});
   s+=`<rect x="0" y="${FY}" width="300" height="8" style="fill:#9BD7F5;opacity:.3;stroke:none"/>`;
   const fig=(x,m,dir,c)=>{const h=30+m*.32,w=10+m*.12;return `<g stroke="none"><circle cx="${f1(x)}" cy="${f1(FY-h-7)}" r="7" style="fill:${c}"/><rect x="${f1(x-w/2)}" y="${f1(FY-h)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(w/2.5)}" style="fill:${c}"/></g>`+T(x,FY+20,m+" kg",{fs:10,mono:1,c:"var(--mu)"})};
   s+=fig(xa,v.m1,-1,"var(--blue)")+fig(xb,v.m2,1,"var(--orange)");
   /* arms reach to one shared point while they push, so the two visibly touch */
   if(on){const hx=(xa+xb)/2,hy=FY-28,arm=(x,c)=>`<path d="M${f1(x)} ${hy}L${f1(hx)} ${hy}" style="stroke:${c};stroke-width:5;stroke-linecap:butt;fill:none"/>`;
    s+=arm(xa,"var(--blue)")+arm(xb,"var(--orange)")+`<circle cx="${f1(hx)}" cy="${hy}" r="4" style="fill:var(--tx);stroke:none"/>`}
   if(on){const L=v.F*.11;s+=force(xa-6,FY-40,L,180,"var(--blue)","F on A")+force(xb+6,FY-40,L,0,"var(--orange)","F on B")}
   else{const v1=a1*tp,v2=a2*tp;s+=Ar(xa,FY-82,xa-v1*12,FY-82,"var(--blue)",2)+Ar(xb,FY-82,xb+v2*12,FY-82,"var(--orange)",2)+T(xa,FY-92,fx(v1,2)+" m/s",{fs:10,mono:1,c:"var(--blue)"})+T(xb,FY-92,fx(v2,2)+" m/s",{fs:10,mono:1,c:"var(--orange)"})}
   return {svg:`<svg viewBox="0 0 300 150">${s}</svg>`,lab:{m1:v.m1+" kg",m2:v.m2+" kg",F:v.F+" N",t:fx(t,2)+" s"},
    out:{fa:v.F+" N ←",fb:v.F+" N →",a:fx(a1,2)+", "+fx(a2,2)+" m/s²",v:fx(a1*tp,2)+", "+fx(a2*tp,2)+" m/s"}}}}}

/* ---------- ph-elevator ---------- */
function elev(cfg){const m=60;
 return {t:cfg.title,hint:cfg.hint,
  ui:()=>slider("a","Elevator acceleration a (up +)",-4,4,.2,cfg.a)+slider("v","Elevator velocity v (up +)",-3,3,.5,cfg.v),
  ro:()=>rof([["Weight mg","w"],["Scale reads N","n"],["As a mass reading","kg"]]),
  run(v){const N=Math.max(0,m*(g+v.a)),k=.085;
   let s="";
   s+=`<rect x="40" y="22" width="110" height="170" rx="4" style="fill:var(--s2);stroke:var(--line)"/>`+Ln(95,4,95,22,"var(--mu)",1.5);
   /* person */
   s+=`<g stroke="none"><circle cx="95" cy="88" r="10" style="fill:var(--blue)"/><rect x="83" y="100" width="24" height="50" rx="8" style="fill:var(--blue)"/><rect x="85" y="146" width="8" height="30" rx="3" style="fill:var(--blue)"/><rect x="97" y="146" width="8" height="30" rx="3" style="fill:var(--blue)"/></g>`;
   s+=`<rect x="74" y="176" width="42" height="8" rx="2" style="fill:var(--mu);stroke:none"/>`;
   /* velocity and acceleration of the elevator, to the left */
   if(Math.abs(v.v)>.01)s+=Ar(22,110,22,110-v.v*14,"var(--blue)",2.2)+T(22,v.v>0?110-v.v*14-6:110-v.v*14+14,"v",{fs:11,w:700,c:"var(--blue)"});
   if(Math.abs(v.a)>.01)s+=Ar(28+2,150,30,150-v.a*10,"var(--ok)",2.2)+T(30,v.a>0?150-v.a*10-6:150-v.a*10+14,"a",{fs:11,w:700,c:"var(--ok)"});
   /* forces on the person, FBD on the right */
   const cx=230,cy=110;s+=T(230,14,"forces on the 60 kg person",{fs:10,c:"var(--mu)",w:700});
   s+=`<circle cx="${cx}" cy="${cy}" r="5" style="fill:currentColor;stroke:none"/>`+force(cx,cy,m*g*k,270,"var(--bad)","mg")+force(cx,cy,N*k,90,"var(--ok)","N");
   s+=T(230,196,"scale: "+fx(N,0)+" N",{fs:12,mono:1,w:700,c:"var(--ok)"});
   return {svg:`<svg viewBox="0 0 300 204">${s}</svg>`,lab:{a:fx(v.a)+" m/s²",v:fx(v.v)+" m/s"},out:{w:fx(m*g,0)+" N",n:fx(N,0)+" N",kg:fx(N/g)+" kg"}}}}}

Object.assign(DEMOS,{
 "ph-puck":puck({title:"Does motion need a force?",s:0,v0:3,
  hint:"Play it on ice: no force acts sideways, and the puck slides on at the same speed forever. On wood and carpet, friction is a force pointing backward, and that is what slows the puck. Nothing is needed to keep it moving."}),
 "ph-push":push({title:"Force makes acceleration",p:0,F:10,m:4,
  hint:"Double the push: the v–t line gets twice as steep. Double the mass: half as steep. Set the push to last 2 s and play: once the push stops, the cart doesn't slow down. It keeps the velocity it reached."}),
 "ph-fbd":fbd({title:"Forces on one box",m:5,F:40,th:30,
  hint:"Pull upward at an angle: the normal force drops below mg, because the rope holds up part of the box, and the scale under it reads less. Pull hard enough and the box lifts off: the scale reads zero. Push down at an angle: the normal force grows. Only the forces on the box go in its diagram, and there's no \"force of motion\"."}),
 "ph-pair":pair({title:"Equal and opposite",m1:80,m2:40,F:200,
  hint:"Play it. During the push, both arrows are the same length: each skater pushes the other exactly as hard. The lighter skater gets the bigger acceleration (a = F/m) and glides away faster."}),
 "ph-elevator":elev({title:"What does the scale read?",a:0,v:0,
  hint:"Change only the velocity: the reading doesn't move. Change the acceleration: speeding up going up (or slowing down going down) makes you heavier; the reverse makes you lighter. At a = −9.8 m/s² the scale reads zero."})
});
})();
