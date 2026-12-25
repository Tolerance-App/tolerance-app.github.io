/* ===== d3/show-chaos.js: showpiece demos (see d3/kit.js, docs/D3.md) =====
   x-double   Two double pendulums on one axle, released a tiny angle apart (1° … 0.001°). Exact equations of motion
              (point bobs, light rigid arms, no friction), RK4 at 1 ms, cached per setting. Trails of the lower bobs,
              the gap between them, when they part (gap > 10 cm), energy and its drift, and a log strip of gap vs time
              for all four start gaps: 10× closer buys only about one more second.
   x-lorenz   The Lorenz system (σ = 10, β = 8/3, ρ slider) as a 3D curve, two starts 1e-5 apart, slow turn as t runs.
   x-galton   A Galton board: seeded balls bounce through tilted pegs into bins; the pile is compared with the binomial. */
(function(){
if(typeof K3=="undefined"||typeof PH=="undefined")return;
const {f1,ctl}=PH,R=Math.PI/180;
const T=(x,y,s,o)=>{o=o||{};return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a||"middle"}" style="${o.c?`fill:${o.c};`:""}font-size:${o.fs||10}px;${o.w?`font-weight:${o.w};`:""}${o.mono?"font-family:'JetBrains Mono',monospace;":""}stroke:none">${s}</text>`};
const rgba=(c,a)=>{const q=K3.rgb(c);return `rgba(${q[0]|0},${q[1]|0},${q[2]|0},${a.toFixed(3)})`};
const sup=n=>String(n).replace(/[-0-9]/g,c=>"⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)]);
const sci=(x,d)=>{if(!x)return "0";const e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);return (d==null?m.toFixed(0):m.toFixed(d))+"×10"+sup(e)};
const sf=v=>v.toFixed(v<10?2:v<100?1:0);
const fmtL=d=>d<1e-3?sf(d*1e6)+" µm":d<1?sf(d*1e3)+" mm":d.toFixed(2)+" m";
/* small cache: key → value, keeps the last few */
/* b380: x-double turned to the side (drag) put its stand and floor over the "largest gap so far" line, and the label tidy
   then pushed that line into the strip. Turned, the scene is clipped above the line; unturned it is drawn as before. */
const turned=()=>{try{const v=K3._p&&K3.VIEW[K3._p];return !!(v&&(v.y||v.p))}catch(e){return false}};
let CL380=0;
/* b385: a ball is one vector circle with a gradient (BALL385, v385.js), not the kit's faceted lit sphere */
const ball385=(S,c,r,col,sp)=>{if(typeof BALL385=="function")BALL385(S,c,r,col);else S.sphere(c,r,{c:col,spec:sp||.5},16)};
const bdefs=S=>typeof BALL385=="function"?BALL385.defs(S):"";
const memo=(n)=>{const m=new Map();return (k,mk)=>{if(m.has(k))return m.get(k);const v=mk();m.set(k,v);if(m.size>n)m.delete(m.keys().next().value);return v}};

/* =====================================================================================================
   x-double: two double pendulums
   θ1, θ2 from straight down; point bobs m1 = m2 = 1 kg on light rigid arms l1 = l2 = 0.5 m; g = 9.81 m/s².
   Δ = θ1 − θ2, D = 2m1 + m2 − m2 cos 2Δ
   θ1'' = [−g(2m1+m2) sinθ1 − m2 g sin(θ1−2θ2) − 2 sinΔ m2 (ω2² l2 + ω1² l1 cosΔ)] / (l1 D)
   θ2'' = [2 sinΔ (ω1² l1 (m1+m2) + g (m1+m2) cosθ1 + ω2² l2 m2 cosΔ)] / (l2 D)
   E = ½(m1+m2) l1² ω1² + ½ m2 l2² ω2² + m2 l1 l2 ω1 ω2 cosΔ + (m1+m2) g l1 (1−cosθ1) + m2 g l2 (1−cosθ2)
   ===================================================================================================== */
const DP={g:9.81,l:.5,m:1,h:.001,every:10,tmax:20,apart:.1};
const DD=[1,.1,.01,.001];
function dpF(s,o){const {g,l,m}=DP,a=s[0],b=s[1],w1=s[2],w2=s[3],d=a-b,sd=Math.sin(d),cd=Math.cos(d),D=2*m+m-m*Math.cos(2*d);
 o[0]=w1;o[1]=w2;
 o[2]=(-g*(2*m+m)*Math.sin(a)-m*g*Math.sin(a-2*b)-2*sd*m*(w2*w2*l+w1*w1*l*cd))/(l*D);
 o[3]=(2*sd*(w1*w1*l*(m+m)+g*(m+m)*Math.cos(a)+w2*w2*l*m*cd))/(l*D)}
const dpE=(a,b,w1,w2)=>{const {g,l,m}=DP;return .5*(2*m)*l*l*w1*w1+.5*m*l*l*w2*w2+m*l*l*w1*w2*Math.cos(a-b)+2*m*g*l*(1-Math.cos(a))+m*g*l*(1-Math.cos(b))};
/* RK4 from 0 to tmax; stores θ1, θ2 and E every `every` steps (every 0.01 s) */
function dpRun(a0,b0){const {h,every,tmax}=DP,N=Math.round(tmax/h/every),th=new Float64Array(2*(N+1)),E=new Float64Array(N+1);
 let s=[a0,b0,0,0];const k1=[0,0,0,0],k2=[0,0,0,0],k3=[0,0,0,0],k4=[0,0,0,0],q=[0,0,0,0];
 th[0]=a0;th[1]=b0;E[0]=dpE(a0,b0,0,0);
 for(let n=1;n<=N;n++){for(let j=0;j<every;j++){
   dpF(s,k1);for(let i=0;i<4;i++)q[i]=s[i]+h/2*k1[i];dpF(q,k2);for(let i=0;i<4;i++)q[i]=s[i]+h/2*k2[i];dpF(q,k3);for(let i=0;i<4;i++)q[i]=s[i]+h*k3[i];dpF(q,k4);
   for(let i=0;i<4;i++)s[i]+=h/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i])}
  th[2*n]=s[0];th[2*n+1]=s[1];E[n]=dpE(s[0],s[1],s[2],s[3])}
 return {th,E,N}}
const bobXY=(th,n)=>{const l=DP.l,a=th[2*n],b=th[2*n+1];return [l*Math.sin(a)+l*Math.sin(b),-l*Math.cos(a)-l*Math.cos(b)]};
/* one release angle: pendulum A (θ0, θ0) and four B's (θ0 + δ, θ0); gap series, parting times, energy drift */
const dpCache=memo(6);
function dpSet(th0){return dpCache(th0,()=>{const a=th0*R,A=dpRun(a,a),B=DD.map(d=>dpRun(a+d*R,a));
 const gaps=B.map(b=>{const g=new Float64Array(A.N+1);for(let n=0;n<=A.N;n++){const p=bobXY(A.th,n),q=bobXY(b.th,n);g[n]=Math.hypot(p[0]-q[0],p[1]-q[1])}return g});
 const tp=gaps.map(g=>{for(let n=0;n<g.length;n++)if(g[n]>DP.apart)return n*DP.h*DP.every;return null});
 return {A,B,gaps,tp}})}

function xDouble(){return {t:"Chaos: two double pendulums",
 hint:"Two identical double pendulums, released from almost the same angle. For a few seconds they swing as one; then the tiny start difference grows about tenfold every second or so and they go completely separate ways. Make the start gap 10× smaller: they stay together only about one second longer, because the gap grows exponentially (the log strip shows straight lines). Try 30°: at low energy the motion is regular and they never part. Model: point bobs 1 kg on light rigid 0.5 m arms, no friction or air drag, g = 9.81 m/s²; solved with RK4 at 1 ms, so the energy stays constant to about 10⁻⁶ J.",
 rate:v=>v.sp||1,
 view385:["sp"],   /* b385: the speed picker does not restart a run (v385.js) */
 ui:()=>slider("th","Release angle (both arms)",20,170,5,120)+pickc("dd","Start difference",[[0,"1°"],[1,"0.1°"],[2,"0.01°"],[3,"0.001°"]],1)
  +pickc("sp","Speed",[[1,"real time"],[.5,"½ ×"],[.25,"¼ ×"]],1)+slider("t","Time t",0,DP.tmax,.01,0)+ctl(),
 ro:()=>rof([["Gap between the lower bobs","gap"],["They agreed for","agree"],["Parting time for each start difference","tbl"],["Energy (blue) and drift since release","E"]]),
 run(v){const th0=v.th,k=Math.max(0,Math.min(3,Math.round(v.dd||0))),set=dpSet(th0),A=set.A,B=set.B[k],gap=set.gaps[k],tp=set.tp[k];
  const dt=DP.h*DP.every,n=Math.max(0,Math.min(A.N,Math.round(v.t/dt))),t=n*dt,L=DP.l;
  const S=K3.scene({W:300,H:256,s:92,at:[0,0,0],cx:150,cy:98,yaw:-26,pitch:9,d:5});
  const zA=.09,zB=-.09,yF=-1.1;
  /* floor, shadow, stand: one post behind, axle out toward the viewer */
  S.ground(yF,{x:[-.3,.45],z:[-.45,.15],step:.15,fill:"s2",fa:.35});/* kept clear of the status text, bottom left */
  S.shadow([0,0,-.3],.22,.12,yF,.25);
  S.box([0,yF+.02,-.3],[.7,.04,.32],{c:"iron",edge:true});
  S.box([0,(yF+.04+.06)/2,-.3],[.07,-yF+.02,.07],{c:"iron",edge:true,spec:.2});
  S.cyl([0,0,-.34],[0,0,zA+.04],.02,{c:"steel",spec:.6},{n:20});
  /* one pendulum */
  const pend=(th,z,col,arm)=>{const a=th[2*n],b=th[2*n+1],j=[L*Math.sin(a),-L*Math.cos(a),z],q=[j[0]+L*Math.sin(b),j[1]-L*Math.cos(b),z];
   S.box([0,-L/2,0],[.032,L,.016],{c:arm,edge:true,spec:.3,tf:K3.tf([0,0,z],0,0,a/R)});
   S.box([0,-L/2,0],[.026,L,.014],{c:arm,edge:true,spec:.3,tf:K3.tf([j[0],j[1],z+.002],0,0,b/R)});
   S.cyl([0,0,z-.02],[0,0,z+.02],.028,{c:"steel",spec:.5},{n:20});
   ball385(S,j,.034,col);ball385(S,q,.055,col,.6);
   if(q[0]>-.3&&q[0]<.45)S.shadow([q[0],0,z],.05,.03,yF,.18);return q};/* only where there is floor under the bob */
  /* fading trails of the lower bobs: last 1.6 s, in chunks */
  const trail=(th,z,col,w)=>{const m=Math.round(1.6/dt),n0=Math.max(0,n-m),C=6;
   for(let i=n0;i<n;i+=C){const pts=[];for(let j=i;j<=Math.min(n,i+C);j++){const p=bobXY(th,j);pts.push([p[0],p[1],z])}
    const age=(n-i)/m;S.path(pts,rgba(col,.9*Math.pow(1-age,1.4)),w,null,{zb:-.03})}};   /* b385: a trail lies just behind its pendulum's plane, so it never paints over the hub or the bob that drew it */
  trail(B.th,zB,"orange",2);trail(A.th,zA,"blue",2);
  const armA=K3.mix("steel","blue",.3),armB=K3.mix("steel","orange",.3);
  pend(B.th,zB,"orange",armB);pend(A.th,zA,"blue",armA);
  /* status line, bottom left, clear of the swing */
  const g=gap[n],parted=tp!=null&&t>=tp-1e-9;
  let x=T(6,186,parted?"apart after "+tp.toFixed(1)+" s":t>0?"still together":"two pendulums",{a:"start",fs:11,w:700,c:parted?"var(--orange)":"var(--blue)"})
   +T(6,198,parted?"start gap "+DD[k]+"°":t>0?"gap "+fmtL(g):"released "+DD[k]+"° apart",{a:"start",fs:9,c:"var(--mu)",mono:true});
  /* log strip: gap vs time for all four start differences */
  const x0=34,x1=276,y0=216,y1=252,lo=-6,hi=.5,X=tt=>x0+(x1-x0)*tt/DP.tmax,Y=d=>y1-(y1-y0)*(Math.log10(Math.max(d,1e-7))-lo)/(hi-lo);
  x+=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="3" style="fill:var(--s2);fill-opacity:.55;stroke:none"/>`;
  [[1,"1 m"],[1e-3,"1 mm"],[1e-6,"1 µm"]].forEach(([d,s])=>{x+=`<path d="M${x0} ${f1(Y(d))}H${x1}" style="fill:none;stroke:var(--line);stroke-width:.6"/>`+T(x0-3,Y(d)+3,s,{a:"end",fs:7.5,c:"var(--mu)",mono:true})});
  x+=`<path d="M${x0} ${f1(Y(DP.apart))}H${x1}" style="fill:none;stroke:var(--orange);stroke-width:.8;opacity:.7" stroke-dasharray="3 3"/>`;
  /* largest gap so far: a clean rising line whose slope is the growth rate */
  const line=(gg,upto,st)=>{let d="",mx=0;const step=3;for(let i=0;i<=upto;i++){mx=Math.max(mx,gg[i]);if(i%step==0||i==upto)d+=(d?"L":"M")+f1(X(i*dt))+" "+f1(Y(mx))}return `<path d="${d}" style="fill:none;${st}"/>`};
  set.gaps.forEach((gg,i)=>{if(i!=k)x+=line(gg,A.N,"stroke:var(--mu);stroke-width:.8;opacity:.45")});
  x+=line(gap,n,"stroke:var(--orange);stroke-width:1.6");
  set.tp.forEach((tq,i)=>{if(tq!=null&&(i!=k||parted))x+=`<circle cx="${f1(X(tq))}" cy="${f1(Y(DP.apart))}" r="${i==k?2.6:1.6}" style="fill:${i==k?"var(--orange)":"var(--mu)"};stroke:none"/>`});
  x+=`<path d="M${f1(X(t))} ${y0}V${y1}" style="fill:none;stroke:var(--blue);stroke-width:1;opacity:.8"/>`;
  x+=T(6,210,"largest gap so far (log) · dashed = apart (10 cm)",{a:"start",fs:7.5,c:"var(--mu)"});
  /* energy drift so far */
  let dr=0;for(let i=0;i<=n;i++)dr=Math.max(dr,Math.abs(A.E[i]-A.E[0]));
  const tbl=DD.map((d,i)=>d+"°: "+(set.tp[i]==null?"> "+DP.tmax+" s":set.tp[i].toFixed(1)+" s")).join(" · ");
  /* turned: the strip label keeps the place the tidy gives it unturned (it took the clipped stand for a reason to move) */
  try{if(typeof PIN257=="object"){if(turned())PIN257["x-double"]=["largest gap so far"];else delete PIN257["x-double"]}}catch(e){}
  const cid="cl380x_"+(++CL380),svg=!turned()?S.svg(bdefs(S)+x):`<svg viewBox="0 0 300 256" data-k3="1" style="touch-action:pan-y">${bdefs(S)}<defs><clipPath id="${cid}"><rect x="0" y="0" width="300" height="198"/></clipPath></defs><g clip-path="url(#${cid})">${S.body()}</g>${x}<path d="M281 247a6 6 0 1 1 9 -3m0 -4v4h-4" style="fill:none;stroke:var(--mu);stroke-width:1.2;opacity:.55"/></svg>`;
  return {svg,lab:{th:th0+"°",t:t.toFixed(2)+" s"},
   out:{gap:fmtL(g),agree:tp==null?"never parted in "+DP.tmax+" s":parted?tp.toFixed(1)+" s":"so far "+t.toFixed(1)+" s",tbl,
    E:A.E[0].toFixed(2)+" J · drift "+(dr<1e-12?"0":sci(dr,1))+" J"}}}}}

/* =====================================================================================================
   x-lorenz: x' = σ(y − x), y' = x(ρ − z) − y, z' = xy − βz, σ = 10, β = 8/3. Dimensionless time.
   Drawn with x → right, z → up, y → depth. Two starts (−8, 8, 27) and (−8 + 10⁻⁵, 8, 27). RK4, h = 0.005.
   ===================================================================================================== */
const LZ={s:10,b:8/3,h:.005,every:4,tmax:40,win:14};
const lzCache=memo(8);
function lzRun(rho){return lzCache(rho,()=>{const {s,b,h,every,tmax}=LZ,N=Math.round(tmax/h/every),f=(p,o)=>{o[0]=s*(p[1]-p[0]);o[1]=p[0]*(rho-p[2])-p[1];o[2]=p[0]*p[1]-b*p[2]};
 const go=p=>{const out=new Float64Array(3*(N+1)),k1=[0,0,0],k2=[0,0,0],k3=[0,0,0],k4=[0,0,0],q=[0,0,0];out.set(p,0);
  for(let n=1;n<=N;n++){for(let j=0;j<every;j++){f(p,k1);for(let i=0;i<3;i++)q[i]=p[i]+h/2*k1[i];f(q,k2);for(let i=0;i<3;i++)q[i]=p[i]+h/2*k2[i];f(q,k3);for(let i=0;i<3;i++)q[i]=p[i]+h*k3[i];f(q,k4);
    for(let i=0;i<3;i++)p[i]+=h/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i])}out.set(p,3*n)}return out};
 const A=go([-8,8,27]),B=go([-8+1e-5,8,27]),gap=new Float64Array(N+1);let tp=null;
 for(let n=0;n<=N;n++){gap[n]=Math.hypot(A[3*n]-B[3*n],A[3*n+1]-B[3*n+1],A[3*n+2]-B[3*n+2]);if(tp==null&&gap[n]>1)tp=n*h*every}
 return {A,B,gap,N,tp}})}
const rhoH=10*(10+8/3+3)/(10-8/3-1);/* 24.74: above this the two steady rolls are unstable */
const regime=r=>r<1?"no convection: dies to rest":r<13.93?"steady roll: settles to one point":r<24.06?"wanders, then settles to a steady roll":r<rhoH?"chaos or steady roll, by start":"chaos: the butterfly";

function xLorenz(){return {t:"Chaos: the Lorenz butterfly",
 hint:"Lorenz (1963) cut a model of a fluid layer heated from below down to three numbers: x is how fast the convection roll turns, y and z are temperature differences. ρ is how hard it is heated. Below 1 everything dies to rest. Above 1 the roll settles to a steady spin (one of the two grey points); try 14. Near 24 it can wander for a long time before it settles, and above 24.74 it never settles: the butterfly. Two starts only 0.00001 apart (blue and orange) trace the same curve for a while, then go separate ways. Weather has the same property, which is why forecasts lose detail after about two weeks. σ = 10, β = 8/3, dimensionless time, RK4 with step 0.005. Drag to turn it.",
 ui:()=>slider("rho","Heating ρ (Rayleigh number ratio)",.5,35,.5,28)+slider("t","Time t",0,LZ.tmax,.01,0)+ctl(),
 ro:()=>rof([["What it does","reg"],["Gap between blue and orange","gap"],["They agreed until","agree"]]),
 run(v){const rho=v.rho,Z=lzRun(rho),dt=LZ.h*LZ.every,n=Math.max(0,Math.min(Z.N,Math.round(v.t/dt))),t=n*dt;
  const big=Math.max(28,rho),zc=.86*big,sc=4.3*30/(big+2);
  const S=K3.scene({W:300,H:230,s:sc,at:[0,zc,0],cx:150,cy:118,yaw:45-40*Math.sin(Math.PI*t/20),pitch:12,d:160});
  const W=(P,i)=>[P[3*i],P[3*i+2],P[3*i+1]];/* (x, z, y) → world */
  S.ground(0,{x:[-20,20],z:[-25,25],step:10,c:"line"});
  if(rho>1){const c=Math.sqrt(8/3*(rho-1));[[c,c],[-c,-c]].forEach(([x,y])=>{const p=[x,rho-1,y];S.line([p[0],0,p[2]],p,"mu",.7,"2 3");S.dot(p,2,"mu",{top:false})})}
  else S.dot([0,0,0],2,"mu",{top:false});
  /* the whole path of blue, faint, behind everything: the shape it lives on */
  {let pts=[];for(let i=0;i<=Z.N;i+=2)pts.push(W(Z.A,i));S.path(pts,rgba("mu",.16),.7,null,{zb:-1e6})}
  const m=Math.round(LZ.win/dt),n0=Math.max(0,n-m),C=6;
  const curve=(P,col,w,zb,two)=>{for(let i=n0;i<n;i+=C){const pts=[];for(let j=i;j<=Math.min(n,i+C);j++)pts.push(W(P,j));
    const age=(n-i)/m,dz=S.P(pts[0])[2]/40;/* nearer = brighter */
    S.path(pts,rgba(K3.mix(col,"bg",Math.max(0,Math.min(.4,.18-dz*.3))),.15+.85*Math.pow(1-age,1.2)),w,two&&Z.gap[i]<.25?"2 4":null,{zb})}};/* orange is dashed while it sits on blue */
  curve(Z.A,"blue",3,0);curve(Z.B,"orange",1.4,.02,1);
  const hA=W(Z.A,n),hB=W(Z.B,n);S.dot(hA,3.6,"blue");S.dot(hB,2.6,"orange");
  const g=Z.gap[n],parted=Z.tp!=null&&t>=Z.tp;
  const x=T(6,14,"ρ = "+(+rho.toFixed(1)),{a:"start",fs:11,w:700,c:"var(--blue)"})+T(6,26,regime(rho).split(":")[0],{a:"start",fs:9.5,c:"var(--mu)"})
   +(t>0?T(294,14,parted?"apart at t = "+Z.tp.toFixed(1):"gap "+(g<1e-3?sci(g,1):g.toFixed(3)),{a:"end",fs:10,w:700,c:parted?"var(--orange)":"var(--mu)",mono:true}):T(6,40,"two starts 0.00001 apart",{a:"start",fs:9.5,c:"var(--mu)"}));
  return {svg:S.svg(x),lab:{rho:(+rho.toFixed(1))+"",t:t.toFixed(2)},
   out:{reg:regime(rho),gap:g<1e-3?sci(g,1):g.toFixed(3),agree:Z.tp==null?"never parted (t ≤ "+LZ.tmax+")":parted?"t = "+Z.tp.toFixed(1):"so far t = "+t.toFixed(1)}}}}}

/* =====================================================================================================
   x-galton: n rows of pegs; at each peg a ball goes right with chance p. Bin k (k rights) gets
   P(k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ: mean np, spread √(np(1−p)). Balls are seeded, so the picture is pure in t.
   ===================================================================================================== */
const GB={rate:12,tmax:30,row:.085,drop:.32,dy:.8};
const hash=(i,k)=>{let x=(i*374761393+k*668265263+1013904223)|0;x=Math.imul(x^(x>>>13),1274126177);x^=x>>>16;return (x>>>0)/4294967296};
const binom=(n,p)=>{const o=[];let c=1;for(let k=0;k<=n;k++){o.push(c*Math.pow(p,k)*Math.pow(1-p,n-k));c=c*(n-k)/(k+1)}return o};
const gbCache=memo(8);
function gbSet(n,p){return gbCache(n+"|"+p,()=>{const N=Math.round(GB.rate*GB.tmax),balls=[];
 for(let i=0;i<N;i++){const d=[];let r=0;for(let k=0;k<n;k++){const s=hash(i,k)<p?1:0;d.push(s);r+=s}balls.push({t0:i/GB.rate,d,bin:r,tl:i/GB.rate+n*GB.row+GB.drop})}
 return {balls,pmf:binom(n,p),N}})}

function xGalton(){return {t:"Order from chance: a Galton board",
 hint:"Every peg is a coin toss: the ball goes right with chance p, left otherwise. No single ball is predictable, yet the pile always grows into the same shape: the binomial distribution, which for many rows looks like the bell curve (orange). Tilt the pegs (p above or below 0.5) and the pile slides over and leans. More rows: a wider, smoother bell (spread √(np(1−p))). Assumes each bounce is independent and balls don't knock each other; motion is drawn, not simulated, 12 balls a second.",
 ui:()=>slider("n","Rows of pegs n",4,12,1,10)+slider("p","Chance to go right p (peg tilt)",.2,.8,.05,.5)+slider("t","Time t",0,GB.tmax,.01,0)+ctl(),
 ro:()=>rof([["Balls in the pile","nb"],["Pile matches the binomial","fit"],["Middle: measured vs np","mean"],["Spread: measured vs √(np(1−p))","sd"]]),
 run(v){const n=Math.round(v.n),p=Math.round(v.p*100)/100,t=v.t,G=gbSet(n,p),pmf=G.pmf;
  const dy=GB.dy,Hb=3.8,yTop=n*dy+1.0,Htot=yTop+Hb+.4,sc=Math.min(205/(n+2.2),196/Htot);
  const S=K3.scene({W:300,H:230,s:sc,at:[0,(yTop-Hb)/2,0],cx:150,cy:116,yaw:-16,pitch:10,d:60,nt:true});
  const pegY=k=>yTop-1-k*dy,yBin=-Hb,half=(n+1)/2,zb=-.45,zf=.45;
  /* back board and floor */
  S.poly([[-half-.3,yBin-.1,zb],[half+.3,yBin-.1,zb],[half+.3,yTop+.2,zb],[-half-.3,yTop+.2,zb]],{c:"s2",flat:true,zb:-50});
  S.box([0,yBin-.25,0],[2*half+.8,.3,1.1],{c:"iron",edge:true});
  /* funnel */
  S.extrude([[-1.6,0],[-.35,-.7],[-.25,-.7],[-1.45,0]],.8,{c:"steel",edge:true,tf:K3.tf([0,yTop+.15,0])});
  S.extrude([[1.6,0],[.35,-.7],[.25,-.7],[1.45,0]],.8,{c:"steel",edge:true,tf:K3.tf([0,yTop+.15,0])});
  /* pegs: wedges tilted by p (a steeper slope on one side sends more balls that way) */
  const tilt=(p-.5)*70,wd=[[-.22,-.12],[.22,-.12],[0,.24]];
  for(let k=0;k<n;k++)for(let j=0;j<=k;j++)S.extrude(wd,.7,{c:"steel",edge:true,spec:.3,tf:K3.tf([j-k/2,pegY(k),0],0,0,-tilt)});
  /* landed counts */
  const cnt=new Array(n+1).fill(0);let nb=0;const fly=[];
  for(const b of G.balls){if(b.t0>t)break;if(b.tl<=t){cnt[b.bin]++;nb++}else fly.push(b)}
  const pk=Math.max(...pmf),hb=(Hb-.5)/(G.N*pk),ball=.17;
  /* bins: dividers and piles (blue columns with a mark every 10 balls) */
  for(let k=0;k<=n+1;k++)S.box([k-half,yBin+Hb*.5-.05,0],[.07,Hb*1.0,.9],{c:"alu",a:.55,edge:true});
  for(let k=0;k<=n;k++){const h=cnt[k]*hb;if(h<=.01)continue;const x=k-n/2;
   S.box([x,yBin+h/2,0],[.86,h,.7],{c:"blue",spec:.25,edge:true});
   for(let q=10;q<cnt[k];q+=10)S.line([x-.43,yBin+q*hb,zf-.1],[x+.43,yBin+q*hb,zf-.1],"rgba(255,255,255,.35)",.6)}
  /* expected pile: binomial bars as orange ticks and the normal curve, at the front */
  const mu=n*p,sd=Math.sqrt(n*p*(1-p)),cur=[];
  if(nb>0){for(let i=0;i<=60;i++){const x=-n/2-.5+(n+1)*i/60,k=x+n/2,y=nb*hb*Math.exp(-((k-mu)**2)/(2*sd*sd))/(sd*Math.sqrt(2*Math.PI));cur.push([x,yBin+y,zf])}
   S.path(cur,"orange",1.6,null,{top:true});
   for(let k=0;k<=n;k++){const y=yBin+nb*pmf[k]*hb;S.line([k-n/2-.3,y,zf],[k-n/2+.3,y,zf],"orange",2.2,null,{top:true})}}
  /* balls in flight */
  for(const b of fly){const s=t-b.t0,k=Math.floor(s/GB.row);let P;
   if(k<n){const u=s/GB.row-k;let r=0;for(let i=0;i<k;i++)r+=b.d[i];const x0=r-k/2,x1=x0+(b.d[k]?.5:-.5),y0=pegY(k)+.3;
    P=[x0+(x1-x0)*u,y0-dy*u*u+.25*Math.sin(Math.PI*u)*(k?1:0),0]}
   else{const u=(s-n*GB.row)/GB.drop,x=b.bin-n/2,y0=pegY(n-1)+.3-dy,y1=yBin+cnt[b.bin]*hb+ball;P=[x,y0+(y1-y0)*u*u,0]}
   ball385(S,P,ball,"steel",.6)}
  /* fit: 1 − total variation distance between pile fractions and the binomial */
  let tv=0,m1=0,m2=0;for(let k=0;k<=n;k++){const f=nb?cnt[k]/nb:0;tv+=Math.abs(f-pmf[k]);m1+=k*f}tv/=2;for(let k=0;k<=n;k++)m2+=(nb?cnt[k]/nb:0)*(k-m1)**2;
  const fit=nb?((1-tv)*100).toFixed(0)+" %":"—";
  /* short lines, so they stay left of the board at every n */
  const x=nb?T(6,15,nb+"",{a:"start",fs:13,w:700,mono:true,c:"var(--blue)"})+T(6,29,"balls",{a:"start",fs:9,c:"var(--mu)"})+T(6,50,fit,{a:"start",fs:11,w:700,mono:true,c:"var(--orange)"})+T(6,63,"match",{a:"start",fs:9,c:"var(--mu)"})
   :T(6,15,"press",{a:"start",fs:11,w:700,c:"var(--blue)"})+T(6,28,"Play",{a:"start",fs:11,w:700,c:"var(--blue)"});
  return {svg:S.svg(bdefs(S)+x),lab:{n:n+"",p:p.toFixed(2),t:t.toFixed(1)+" s"},
   out:{nb:nb+" of "+G.N,fit,mean:nb?m1.toFixed(2)+" vs "+mu.toFixed(2):"—",sd:nb?Math.sqrt(m2).toFixed(2)+" vs "+sd.toFixed(2):"—"}}}}}

K3.add("x-double",xDouble());
K3.add("x-lorenz",xLorenz());
K3.add("x-galton",xGalton());
})();
