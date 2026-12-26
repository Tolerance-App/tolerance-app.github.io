/* ===== d3/show-spin.js: showpiece demos (see d3/kit.js, docs/D3.md) =====
   x-flip   The tennis-racket (Dzhanibekov) effect. A steel T-handle spins in zero g with no torque. Euler's equations
            for a free rigid body plus a unit quaternion, RK4 at a fixed 1 ms step from rest of the story at t = 0;
            the whole 20 s run is cached per (axis, wobble) so scrubbing costs one partial step.
   x-wave   The pendulum wave. n pendulums tuned so pendulum k makes N + k swings in 60 s (T = 2π√(L/g) solved for L).
            Exact small-angle motion θ_k(t) = θ₀ cos(2π(N+k)t/60), so the patterns at 60·p/q s are exact.
   x-gyro   A flywheel on an axle, one end on a pivot post. It doesn't fall; it precesses at Ω = mgr/(Iω)
            (fast-top approximation). Bearing friction on: ω decays, so Ω climbs.
   Helpers here that could live in the kit: qmul/qmat (quaternion → matrix tf), ball() (a shaded sphere as one
   gradient circle, depth-sorted through S.dot), the 2D time-trace inset. */
(function(){
if(typeof K3=="undefined"||typeof DEMOS=="undefined")return;
const V=K3.v,PI=Math.PI;
const fx=(x,d)=>{const s=(+x).toFixed(d==null?1:d);return (/^-0\.?0*$/.test(s)?s.slice(1):s).replace("-","−")};
const MONO="font-family:'JetBrains Mono',monospace;";
const TX=(x,y,s,o)=>{o=o||{};return `<text x="${fx(x)}" y="${fx(y)}" text-anchor="${o.a||"start"}" style="fill:${o.c||"var(--mu)"};font-size:${o.fs||10}px;${o.m?MONO:""}${o.w?"font-weight:"+o.w+";":""}stroke:none">${s}</text>`};
const sup={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};
const sci=(x,d)=>{if(!x)return "0";const [m,e]=x.toExponential(d==null?2:d).split("e");return m.replace("-","−")+"×10"+String(+e).split("").map(c=>sup[c]).join("")};
const PCK=(id,lab,opts,val)=>pickc(id,lab,opts,val);

/* quaternions [w,x,y,z]; qmat(q) = body → world rotation as a function */
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
function qmat(q){const [w,x,y,z]=q,M=[1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)];
 return p=>[M[0]*p[0]+M[1]*p[1]+M[2]*p[2],M[3]*p[0]+M[4]*p[1]+M[5]*p[2],M[6]*p[0]+M[7]*p[1]+M[8]*p[2]]}
const qax=(ax,ang)=>{const s=Math.sin(ang/2),n=V.norm(ax);return [Math.cos(ang/2),n[0]*s,n[1]*s,n[2]*s]};

/* a shaded ball as one circle (radial gradient), depth-sorted like a solid: S.dot with a gradient fill */
const GRAD=(id,c0,c1,c2)=>`<radialGradient id="${id}" cx=".36" cy=".32" r=".72"><stop offset="0" stop-color="${c0}"/><stop offset=".38" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
function ball(S,p,r,gid){const a=S.P(p),b=S.P([p[0],p[1]+r,p[2]]);S.dot(p,Math.max(1.5,Math.abs(a[1]-b[1])),`var(--k3-none,url(#${gid}))`,{top:false})}

/* ==================================================================================================
   x-flip: the tennis-racket effect
   ================================================================================================== */
/* the T-handle, in mm, body axes: x = crossbar, y = stem, z = normal to the T. Steel bar and hub, aluminium stem. */
const RHO={st:7.85e-6,al:2.70e-6};/* kg/mm³ */
const TP=[/* [axis, centre, length, radius, rho] solid cylinders as drawn */
 ["x",[-29,0,0],42,6,RHO.st],["x",[29,0,0],42,6,RHO.st],/* bar arms, |x| 8..50 */
 ["y",[0,0,0],21,10,RHO.st],/* hub (with its chamfers) */
 ["y",[0,31,0],41,4,RHO.al]];/* stem y 10.5..51.5 */
const TI=(function(){let m=0,c=[0,0,0];TP.forEach(p=>{const mi=PI*p[3]*p[3]*p[2]*p[4];p.m=mi;m+=mi;c=V.add(c,V.mul(p[1],mi))});c=V.mul(c,1/m);
 const I=[0,0,0];TP.forEach(p=>{const k="xyz".indexOf(p[0]),ax=p.m*p[3]*p[3]/2,tr=p.m*(3*p[3]*p[3]+p[2]*p[2])/12,d=V.sub(p[1],c);
  for(let i=0;i<3;i++){const own=i==k?ax:tr,par=p.m*(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]-d[i]*d[i]);I[i]+=own+par}});
 return {m,c,I:I.map(x=>x*1e-6)}})();/* kg, mm, kg·m² */
const W0=3*PI,DT=1e-3,TM=20,NS=Math.round(TM/DT);/* spin 1.5 rev/s; 1 ms RK4 step; 20 s */
function deriv(s,I){const [w,x,y,z,a,b,c]=s;return [-.5*(x*a+y*b+z*c),.5*(w*a+y*c-z*b),.5*(w*b+z*a-x*c),.5*(w*c+x*b-y*a),
 (I[1]-I[2])*b*c/I[0],(I[2]-I[0])*c*a/I[1],(I[0]-I[1])*a*b/I[2]]}
function rk4(s,h,I){const k1=deriv(s,I),k2=deriv(s.map((v,i)=>v+h/2*k1[i]),I),k3=deriv(s.map((v,i)=>v+h/2*k2[i]),I),k4=deriv(s.map((v,i)=>v+h*k3[i]),I);
 const o=s.map((v,i)=>v+h/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i])),n=Math.hypot(o[0],o[1],o[2],o[3]);for(let i=0;i<4;i++)o[i]/=n;return o}
const FC=new Map();
function flipSim(ax,lw){const key=ax+"|"+lw;if(FC.has(key))return FC.get(key);
 const I=TI.I,eps=Math.pow(10,lw),om=[eps*W0,eps*W0,eps*W0];om[ax]=W0;
 /* start: the spin axis points up; then turn the whole body so L is exactly vertical (world y) */
 const q0=[[Math.cos(PI/4),0,0,Math.sin(PI/4)],[1,0,0,0],[Math.cos(-PI/4),Math.sin(-PI/4),0,0]][ax];
 const Lb=om.map((w,i)=>w*I[i]),Lw=V.norm(qmat(q0)(Lb)),cr=V.cross(Lw,[0,1,0]),ang=Math.acos(Math.max(-1,Math.min(1,Lw[1])));
 const q=V.len(cr)>1e-15?qmul(qax(cr,ang),q0):q0;
 const A=new Float64Array(7*(NS+1));let s=[...q,...om];A.set(s,0);const fl=[];
 for(let i=1;i<=NS;i++){const p=s[4+ax];s=rk4(s,DT,I);A.set(s,7*i);if(p*s[4+ax]<0)fl.push((i-1+p/(p-s[4+ax]))*DT)}
 const E=st=>.5*(I[0]*st[4]*st[4]+I[1]*st[5]*st[5]+I[2]*st[6]*st[6]),Lm=st=>Math.hypot(I[0]*st[4],I[1]*st[5],I[2]*st[6]);
 const s0=Array.from(A.subarray(0,7)),r={A,fl,I,E0:E(s0),L0:Lm(s0),E,Lm,
  at(t){t=Math.max(0,Math.min(TM,t));const i=Math.min(NS,Math.floor(t/DT+1e-9));let x=Array.from(A.subarray(7*i,7*i+7));const h=t-i*DT;if(h>1e-12)x=rk4(x,h,I);return x}};
 if(FC.size>8)FC.delete(FC.keys().next().value);FC.set(key,r);return r}

function flipRun(v){const ax=Math.round(v.ax),lw=v.wob,t=v.t,F=flipSim(ax,lw),s=F.at(t),R=qmat(s.slice(0,4)),c=TI.c;
 const S=K3.scene({W:300,H:230,s:1.72,at:[0,0,0],yaw:-28,pitch:14,d:650,cx:150,cy:100});
 const tf=p=>R(V.sub(p,c)),M=(col,o)=>Object.assign({c:col,spec:.55,sh:30,tf},o||{});
 /* L: fixed, vertical, through the centre of mass */
 /* b378: in short pieces (about one 7 px dash period each), so each sorts by its own depth and the body hides the part inside it (one long line was painted over the blue handle) */
 for(let i=0;i<27;i++)S.line([0,-52+i*4,0],[0,-48+i*4,0],"mu",1,"3 4");S.label([0,56,0],"L fixed",{dx:22,dy:-4,a:"start",fs:10,c:"mu",w:700,lead:true});
 /* the handle */
 const st=M("steel"),dk=M("iron",{spec:.3}),bl=M("blue",{spec:.6}),or=M("orange",{spec:.4});
 [-1,1].forEach(sg=>{
  for(let k=0;k<3;k++){const a=8+k*13.5,b=a+13.5;S.cyl([sg*a,0,0],[sg*b,0,0],6,st,{n:26,caps:false})}
  S.cyl([sg*48.5,0,0],[sg*50,0,0],6,st,{n:26,r2:4.6});/* chamfered end */
  S.cyl([sg*36,0,0],[sg*38,0,0],6.25,dk,{n:26,caps:false})});
 S.cyl([40,0,0],[46,0,0],6.3,or,{n:26,caps:false});/* paint mark: shows the bar turning */
 S.cyl([0,-9,0],[0,9,0],10,st,{n:32,caps:false});S.cyl([0,9,0],[0,10.5,0],10,st,{n:32,r2:8.4});S.cyl([0,-9,0],[0,-10.5,0],10,st,{n:32,r2:8.4});
 S.cyl([0,10.5,0],[0,31,0],4,bl,{n:22,caps:false});S.cyl([0,31,0],[0,50,0],4,bl,{n:22,caps:false});S.cyl([0,50,0],[0,51.5,0],4,bl,{n:22,r2:3});
 /* ω, the angular velocity (orange): it wanders, L does not */
 const ow=R(s.slice(4,7)),wl=V.len(ow);S.arrow([0,0,0],V.mul(ow,50/W0),"orange",{w:2,head:7});
 /* readouts in the picture: flips counter, and the ω₁ ω₂ ω₃ trace */
 const nf=F.fl.filter(x=>x<=t).length,stable=ax!=1;
 let g=`<defs></defs>`+TX(6,14,"zero g · no torque · 1.5 rev/s",{fs:10,w:700})+TX(6,27,"orange: spin axis ω",{fs:9.5,c:"var(--orange)"});
 g+=TX(294,16,"flips: "+nf,{a:"end",fs:13,w:700,m:1,c:nf?"var(--orange)":"var(--mu)"});
 const gx0=32,gx1=272,gy=210,gh=14,X=tt=>gx0+(gx1-gx0)*tt/TM,Y=w=>gy-gh*w/W0;
 g+=`<path d="M${gx0} ${gy}H${gx1}M${gx0} ${gy-gh}V${gy+gh}" style="fill:none;stroke:var(--line);stroke-width:1"/>`;
 const cols=["var(--mu)","var(--blue)","var(--ok)"],nm=["ω₁","ω₂","ω₃"];
 for(let i=0;i<3;i++){let d="";const n=Math.floor(t/.04);for(let k=0;k<=n;k++){const j=Math.min(NS,k*40);d+=(k?"L":"M")+fx(X(j*DT))+" "+fx(Y(F.A[7*j+4+i]))}
  if(t>0){const tt=s[4+i];d+=(n<0?"M":"L")+fx(X(t))+" "+fx(Y(tt))}
  g+=`<path d="${d}" style="fill:none;stroke:${cols[i]};stroke-width:${i==ax?1.8:1.2}" stroke-linejoin="round"/>`;
  g+=TX(4,gy-gh+4+i*12.5,nm[i],{fs:10,w:700,c:cols[i]})}
 g+=`<path d="M${fx(X(t))} ${gy-gh-2}V${gy+gh+2}" style="fill:none;stroke:var(--tx);stroke-width:1;opacity:.5"/>`+TX(gx1,gy-gh-5,"20 s",{a:"end",fs:8.5});
 const E=F.E(s),L=F.Lm(s),dE=Math.abs(E/F.E0-1),dL=Math.abs(L/F.L0-1);
 const gaps=F.fl.slice(1).map((x,i)=>x-F.fl[i]),gap=gaps.length?gaps.reduce((a,b)=>a+b,0)/gaps.length:null;
 const tilt=Math.pow(10,lw)*Math.SQRT2*180/PI;
 return {svg:S.svg(g),lab:{wob:(tilt>=.1?fx(tilt,1):tilt>=.001?fx(tilt,3):sci(tilt,1))+"° off the axis",t:fx(t,2)+" s"},
  out:{I:TI.I.map(x=>fx(x*1e5,2)).join(", ")+" ×10⁻⁵ kg·m²",ax:["axis 1 (smallest I): steady","axis 2 (middle I): unstable","axis 3 (largest I): steady"][ax],
   E:fx(E*1e3,4)+" mJ · drift "+sci(dE||1e-16,0),L:fx(L*1e4,4)+"×10⁻⁴ kg·m²/s · drift "+sci(dL||1e-16,0),
   n:String(nf),gap:stable?"none: it only wobbles":gap?fx(gap,2)+" s":F.fl.length?"first at "+fx(F.fl[0],2)+" s":"longer than 20 s"}}}

K3.add("x-flip",{t:"The flip that comes from nowhere",
 hint:"A steel T-handle spins in zero gravity with nothing touching it, so energy and angular momentum L stay fixed (check the readouts). Spin it about its middle axis (2) and it flips over, again and again. Make the starting wobble ten thousand times smaller: it still flips, only about a second and a half later, because the wobble grows exponentially. Axes 1 and 3 only wobble. Model: rigid body, no torque, Euler's equations, RK4 with a 1 ms step; I from the drawn parts (steel 7850 kg/m³, aluminium stem 2700 kg/m³).",
 ui:()=>PCK("ax","Spin it about",[[0,"1 · smallest I"],[1,"2 · middle I"],[2,"3 · largest I"]],1)+slider("wob","Tiny starting wobble (tilt off the axis)",-6,-1,.5,-2)+slider("t","Time t",0,TM,.01,0)+PH.ctl(),
 ro:()=>rof([["Moments of inertia I₁, I₂, I₃","I"],["Spinning about","ax"],["Energy ½Σ Iω² (constant)","E"],["Angular momentum |L| (constant)","L"],["Flips so far","n"],["Time between flips","gap"]]),
 run:flipRun,_sim:flipSim,_qmat:qmat});/* _sim/_qmat: for tools/check.py eval (conservation checks) */

/* ==================================================================================================
   x-wave: the pendulum wave
   ================================================================================================== */
const G=9.81,TH0=.15,SP=.036,RB=.0135;/* g, release angle (rad), spacing, bob radius (m) */
/* b385: at t = 60·p/q s every q-th pendulum is in step, so there are q groups. Only q = 1 and q = 2 are rows of bobs: for
   q = 3 the three groups sit at +θ₀, −θ₀/2 and −θ₀/2, so at that instant the eye sees two rows (the label said "three rows"). */
const NAMES=["","all in one line","two rows","3 groups in step","4 groups in step","5 groups in step","6 groups in step"];
const gcd=(a,b)=>b?gcd(b,a%b):a;
function nextPat(t){let best=null;for(let q=1;q<=6;q++){const p=Math.floor(t*q/60+1e-9)+1,tp=60*p/q;if(gcd(p,q)!=1&&q>1)continue;
  if(tp<=60+1e-9&&(!best||tp<best.t-1e-9))best={t:tp,q}}return best}
function nearPat(t){for(let q=1;q<=6;q++){const p=Math.round(t*q/60);if(p<0||(q>1&&gcd(p,q)!=1)||(p==0&&q>1))continue;if(Math.abs(t-60*p/q)<.35)return q}return 0}
/* b385, the views. Before: all three had strong perspective (eye 0.95 to 3 m from a 0.6 m rig), so equal bobs were drawn at
   different sizes and equal swings at different widths; "down the row" was 34° off the row; "from above" was 62° up, so
   the shorter strings lifted their bobs up the screen and the starting line of bobs was a slope. Now no perspective in
   any view, "down the row" is 32° off the row with every bob the same size (a swing is a sideways offset on screen)
   and "from above" looks straight down (the kit stops at 88°), so the bobs draw the pattern itself. The top bar and
   posts are see-through where they would cover bobs. Each view says what it shows. */
const WCAM=[{yaw:-24,pitch:30,cap:"longest on the left · floor shadows: the view from above"},
 {yaw:-58,pitch:24,cap:"down the row, shortest nearest · they swing across the screen"},
 {yaw:0,pitch:88,cap:"straight down · longest on the left · frame see-through"}];
function waveRun(v){const n=Math.round(v.n),N=Math.round(v.N),t=v.t,cam=Math.max(0,Math.min(2,Math.round(v.cam)||0));
 const L=[],Tp=[];for(let k=0;k<n;k++){Tp.push(60/(N+k));L.push(G*Math.pow(Tp[k]/(2*PI),2))}
 const H=L[0]+.05,W=(n-1)*SP,X0=-W/2,xe=W/2+.05,FZ=.1;
 const C=WCAM[cam],at=[0,H*.5,0];
 const T0=K3.scene({W:300,H:230,s:1,at,yaw:C.yaw,pitch:C.pitch,d:0,cx:0,cy:0}),bx=[1e9,-1e9],by=[1e9,-1e9];
 [-1,1].forEach(i=>[-1,1].forEach(j=>[0,H+.03].forEach(y=>{const q=T0.P([i*(xe+.03),y,j*FZ]);bx[0]=Math.min(bx[0],q[0]);bx[1]=Math.max(bx[1],q[0]);by[0]=Math.min(by[0],q[1]);by[1]=Math.max(by[1],q[1])})));
 const sc=Math.min(284/(bx[1]-bx[0]),166/(by[1]-by[0]));
 const S=K3.scene({W:300,H:230,s:sc,at,yaw:C.yaw,pitch:C.pitch,d:0,cx:150-sc*(bx[0]+bx[1])/2,cy:135-sc*(by[0]+by[1])/2});
 S.ground(0,{x:[-xe-.03,xe+.03],z:[-FZ,FZ],step:.04,fill:"wood",fa:.28});
 const see=cam?.3:null,fr={c:"alu",spec:.5,sh:24,a:see},ft={c:"iron",spec:.3,a:cam==1?.3:null};
 [-1,1].forEach(sg=>{const x=sg*xe;S.box([x,.006,0],[.03,.012,2*FZ],ft);S.box([x,(H+.032)/2,0],[.018,H+.008,.018],fr)});
 const nb=8;for(let k=0;k<nb;k++){const a=-xe+2*xe*k/nb,b=a+2*xe/nb;S.box([(a+b)/2,H+.012,0],[b-a,.016,.016],fr)}
 for(let k=0;k<n;k++){const th=TH0*Math.cos(2*PI*(N+k)*t/60),x=X0+k*SP,y=H-L[k]*Math.cos(th),z=L[k]*Math.sin(th),b=[x,y,z];
  S.line([x-.011,H+.004,0],b,"mu",.7);S.line([x+.011,H+.004,0],b,"mu",.7);
  if(cam!=2)S.shadow([x,0,z],RB*1.15,RB*.9,0,.28);
  if(typeof BALL385=="function")BALL385(S,b,RB,"brass");else ball(S,b,RB,"xwb")}
 const q=nearPat(t),np=nextPat(t);
 let g=typeof BALL385=="function"?BALL385.defs(S):`<defs>${GRAD("xwb","#fff3cf","#d4a94e","#5e4314")}</defs>`;
 g+=TX(6,16,"t = "+fx(t,2)+" s",{fs:14,w:700,m:1,c:"var(--tx)"});
 g+=TX(6,32,n+" pendulums · "+N+" to "+(N+n-1)+" swings in 60 s",{fs:9.5,w:700});
 g+=TX(6,45,C.cap,{fs:8.5});
 if(q&&t>.2)g+=TX(294,17,NAMES[q],{a:"end",fs:13,w:700,c:"var(--orange)"});
 return {svg:S.svg(g),lab:{n:String(n),N:String(N),t:fx(t,2)+" s"},
  out:{t:fx(t,2)+" s",L:fx(L[0],3)+" m / "+fx(L[n-1],3)+" m",T:fx(Tp[0],3)+" s / "+fx(Tp[n-1],3)+" s",
   nx:np?NAMES[np.q]+" at t = "+fx(np.t,1)+" s":"all done: back in line at 60 s"}}}

K3.add("x-wave",{t:"The pendulum wave",
 hint:"Each pendulum is a little shorter than the one before, tuned so that in 60 s they make N, N+1, N+2 … full swings. They start in a line, slip out of step into travelling waves, look scrambled, split into two rows at 30 s (neighbours exactly opposite), and all line up again at exactly 60 s. At 20 s every third one is in step (three groups), at 15 s every fourth. The floor shadows, and the view from above, show the pattern itself; no view has perspective, so equal swings look equal. Model: small-angle (linear) pendulums, θ = θ₀cos(2πft) with θ₀ = 0.15 rad, T = 2π√(L/g), g = 9.81 m/s², no air drag. At 0.15 rad a real pendulum runs about 0.14 % slow. All of them slow by the same share, so a real rig lines up again a little after 60 s.",
 ui:()=>PCK("cam","View",[[0,"three-quarter"],[1,"down the row"],[2,"from above"]],0)+slider("N","Swings of the longest in 60 s (N)",40,60,1,51)+slider("n","Number of pendulums",12,15,1,15)+slider("t","Time t",0,60,.01,0)+PH.ctl(),
 view385:["cam"],
 ro:()=>rof([["Time","t"],["Longest / shortest length","L"],["Longest / shortest period","T"],["Next pattern","nx"]]),
 run:waveRun});

/* ==================================================================================================
   x-gyro: a gyroscope that precesses instead of falling
   ================================================================================================== */
const GR={R:32,h:10,rho:8500,post:118};/* brass flywheel Ø64 × 10 mm; pivot 118 mm up */
GR.m=GR.rho*PI*Math.pow(GR.R/1000,2)*GR.h/1000;GR.I=GR.m*Math.pow(GR.R/1000,2)/2;/* kg, kg·m² (light axle) */
const TAU=12;/* bearing spin-down time constant, s */
function gyroRun(v){const w0=v.rpm*2*PI/60,r=v.r/1000,fr=Math.round(v.fr),t=v.t,tq=GR.m*G*r,O0=tq/(GR.I*w0);
 const w=fr?w0*Math.exp(-t/TAU):w0,Om=tq/(GR.I*w),ph=-(fr?O0*TAU*(Math.exp(t/TAU)-1):O0*t);
 const S=K3.scene({W:300,H:262,s:1.02,at:[0,70,0],yaw:-30,pitch:24,d:700,cx:150,cy:146});/* 262 high: the dashed floor circle fits at r = 80 mm */
 const P=[0,GR.post,0],ea=[Math.cos(ph),0,Math.sin(ph)],ec=V.cross(ea,[0,1,0]);
 const tf=p=>V.add(P,V.add(V.mul(ea,p[0]),V.add([0,p[1],0],V.mul(ec,p[2])))),M=(c,o)=>Object.assign({c,spec:.55,sh:30,tf},o||{});
 const rr=v.r;/* mm */
 S.ground(0,{x:[-130,130],z:[-130,130],step:26,fill:"s2",fa:.5});
 /* the rotor's path, on the floor */
 const cir=[];for(let i=0;i<=48;i++){const a=i/48*2*PI;cir.push([rr*Math.cos(a),0,rr*Math.sin(a)])}S.path(cir,"blue",1,"3 4",{zb:-1e6});
 S.shadow([P[0]+ea[0]*rr,0,ea[2]*rr],GR.R*.75,GR.R*.75,0,.25);
 /* stand */
 const ir={c:"iron",spec:.35},stl={c:"steel",spec:.6};
 S.cyl([0,0,0],[0,7,0],38,ir,{n:36});S.cyl([0,7,0],[0,10,0],38,ir,{n:36,r2:33});
 S.cyl([0,10,0],[0,60,0],4.5,stl,{n:20,caps:false});S.cyl([0,60,0],[0,GR.post-9,0],4.5,stl,{n:20,caps:false});
 S.cyl([0,GR.post-9,0],[0,GR.post-3,0],4.5,stl,{n:20,r2:6.5});S.cyl([0,GR.post-3,0],[0,GR.post,0],6.5,stl,{n:20,r2:2});
 /* axle, hub, flywheel (local x along the axle) */
 const ax={...M("steel"),spec:.7},br=M("brass",{spec:.65}),dk=M("iron");
 /* b403: the hub and axle on the side of the wheel turned away from the camera are painted before the wheel, the ones on the near
    side after it (zb). Sorted by centre depth alone, the far hub's edge came out on top of the near face (a dark notch on the
    disc when the inner face was toward the camera) */
 const fo=S.P(tf([rr+5,0,0]))[2]>S.P(tf([rr,0,0]))[2],zi={zb:fo?-15:15},zo={zb:fo?15:-15};
 S.cyl([0,0,0],[Math.max(1,rr-9)/2,0,0],2.6,ax,{n:14});S.cyl([Math.max(1,rr-9)/2,0,0],[rr-9,0,0],2.6,ax,{n:14,caps:false});
 S.cyl([rr-9,0,0],[rr-5,0,0],7,{...dk,...zi},{n:22});S.cyl([rr+5,0,0],[rr+9,0,0],7,{...dk,...zo},{n:22});
 S.cyl([rr-5,0,0],[rr-4,0,0],GR.R-1.2,br,{n:44,r2:GR.R});S.cyl([rr-4,0,0],[rr+4,0,0],GR.R,br,{n:44,caps:false});S.cyl([rr+4,0,0],[rr+5,0,0],GR.R,br,{n:44,r2:GR.R-1.2});
 S.cyl([rr+9,0,0],[rr+15,0,0],2.6,{...ax,...zo},{n:14});
 /* spin marks on the outer face (slowed 40×) */
 const ps=w0*(fr?TAU*(1-Math.exp(-t/TAU)):t)/40;
 /* b378: only while that face is turned to the camera (a mark on the far face was painted over the rim) */
 if(S.P(tf([rr+5,0,0]))[2]>S.P(tf([rr,0,0]))[2])for(let k=0;k<3;k++){const a=ps+k*2*PI/3;S.line(tf([rr+5.3,10*Math.cos(a),10*Math.sin(a)]),tf([rr+5.3,(GR.R-4)*Math.cos(a),(GR.R-4)*Math.sin(a)]),"#3a2a10",1.6)}
 /* L along the axle (blue), τ = dL/dt at its tip (orange), weight (mu) */
 const L=GR.I*w,Lmax=GR.I*6000*2*PI/60,ll=12+24*L/Lmax,a0=tf([rr+15,0,0]),a1=tf([rr+15+ll,0,0]),dl=V.mul(V.cross([0,1,0],ea),-1);
 const tq1=V.add(a1,V.mul(dl,26));
 /* letters: τ past the tip of its arrow, L past the tip of its own and on the side away from τ, so they never sit on each other */
 const p0=S.P(a0),p1=S.P(a1),p2=S.P(tq1),un=(x,y,fb)=>{const l=Math.hypot(x,y);return l>5?[x/l,y/l]:fb},uL=un(p1[0]-p0[0],p1[1]-p0[1],[1,0]),uT=un(p2[0]-p1[0],p2[1]-p1[1],[0,-1]);
 /* b378: a letter that would sit on the disc (the wheel turned to the camera) moves out along its own direction until it clears the disc's outline */
 const rim=o=>{const q=[];for(let i=0;i<24;i++){const a=i/24*2*PI;q.push(S.P(tf([rr+o,GR.R*Math.cos(a),GR.R*Math.sin(a)])))}return q},RG=[rim(-5),rim(5)];
 const inP=(q,x,y)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])s=!s}return s};
 const onD=(x,y)=>[[0,0],[-6,-6],[6,-6],[-6,5],[6,5]].some(([ox,oy])=>RG.some(q=>inP(q,x+ox,y+oy)));
 const clr=(p,dx,dy,u)=>{let k=0;while(k<90&&onD(p[0]+dx+u[0]*k,p[1]+dy-4+u[1]*k))k+=2;return {dx:dx+u[0]*k,dy:dy+u[1]*k}};
 S.arrow(a0,a1,"blue",{w:2.4});S.label(a1,"L",Object.assign(clr(p1,uL[0]*8-uT[0]*8,uL[1]*8-uT[1]*8+4,[-uT[0],-uT[1]]),{a:"middle",fs:11,w:700,c:"blue"}));
 S.arrow(a1,tq1,"orange",{w:2.2});S.label(tq1,"τ",Object.assign(clr(p2,uT[0]*9,uT[1]*9+4,uT),{a:"middle",fs:11,w:700,c:"orange"}));
 const cg=tf([rr,-GR.R-4,0]),cg2=V.add(cg,[0,-20,0]),sd=S.P(cg)[0]>S.P(P)[0]?1:-1;S.arrow(cg,cg2,"mu",{w:1.8,head:7});S.label(cg2,"mg",{dx:13*sd,dy:4,a:sd>0?"start":"end",fs:10,w:700,c:"mu"});
 const ratio=Om/w,laps=Math.abs(ph)/(2*PI);
 let g=ratio>.3?TX(6,14,"spin too slow: a real one would wobble and drop",{fs:9.5,w:700,c:"var(--bad)"}):TX(6,14,"spinning flywheel on a pivot · spin marks slowed 40×",{fs:9.5,w:700});
 g+=TX(6,32,"Ω = "+fx(Om,2)+" rad/s",{fs:13,w:700,m:1,c:"var(--orange)"})+TX(6,46,"laps round the post: "+fx(laps,1),{fs:10.5,m:1,c:"var(--mu)"});
 return {svg:S.svg(g),lab:{rpm:v.rpm+" rpm",r:v.r+" mm",t:fx(t,2)+" s"},
  out:{w:fx(w*60/(2*PI),0)+" rpm = "+fx(w,0)+" rad/s",L:fx(L,4)+" kg·m²/s",tq:fx(tq*1e3,1)+" mN·m",
   Om:fx(Om,2)+" rad/s · one lap in "+fx(2*PI/Om,2)+" s",ok:fx(ratio,3)+(ratio<.1?" (≪ 1: model holds)":ratio<.3?" (getting large)":" (too large)")}}}

K3.add("x-gyro",{t:"Why a gyroscope doesn't fall",
 hint:"Gravity pulls the flywheel down, a twist τ = mgr about the pivot. With the wheel spinning, that twist doesn't tip it over: it swings the angular momentum L sideways, so the whole thing turns slowly round the post at Ω = mgr/(Iω). Spin it slower and it goes round faster. Turn on bearing friction and watch Ω climb as the spin dies. Model: fast-top approximation (Ω ≪ ω, nutation damped out), brass flywheel Ø64 × 10 mm (m = "+fx(GR.m,3)+" kg, I = ½mR² = "+fx(GR.I*1e4,2)+"×10⁻⁴ kg·m²), light axle, g = 9.81 m/s², friction spin-down time 12 s.",
 ui:()=>slider("rpm","Spin rate",1000,6000,100,3000)+slider("r","Pivot to flywheel r",20,80,1,50)+PCK("fr","Bearing friction",[[0,"Off"],[1,"On"]],0)+slider("t","Time t",0,20,.01,0)+PH.ctl(),
 ro:()=>rof([["Spin ω","w"],["Angular momentum L = Iω","L"],["Gravity's twist τ = mgr","tq"],["Precession Ω = mgr/(Iω)","Om"],["Fast-top check Ω/ω","ok"]]),
 run:gyroRun});
})();
