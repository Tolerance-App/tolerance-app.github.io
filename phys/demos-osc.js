/* ===== Physics demos: oscillations (unit "osc", 2026-12-04) =====
   ph-spring     A block on a frictionless floor on a spring (m, k), pulled out to amplitude A and released.
                 x = A cos(2πt/T) with T = 2π√(m/k), independent of A. Graph of x against t and KE/PE bars.
   ph-pendulum   A simple pendulum (length L, mass m) released from angle θ₀, solved step by step (not the small-angle
                 formula), so large swings show the small slow-down. Small-angle period 2π√(L/g) shown alongside.
   ph-resonance  Free: a damped oscillator (natural frequency 1.0 Hz) dies away inside an exponential envelope.
                 Driven: amplitude against driving frequency for three dampings, peaking near 1.0 Hz (resonance). */
(function(){
const {T,Ln,Ar,f1,frame,ctl}=PH;
/* a slider that does nothing in the current mode is hidden (the style rides in the picture, so it goes when the mode changes) */
const HS=ks=>"<style>"+ks.map(k=>`.sl:has(>input[data-k="${k}"])`).join(",")+"{display:none!important}</style>";   /* !important: the lab panel (lab/panel.js) gives slider rows a display of its own */
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,deg=Math.PI/180;
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const path=(pts,X,Y)=>pts.map((p,i)=>(i?"L":"M")+f1(X(p[0]))+" "+f1(Y(p[1]))).join("");

/* ---------- ph-spring ---------- */
function spring(cfg){const TT=6;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("m","Mass m",.2,4,.1,cfg.m)+slider("k","Spring constant k",5,100,5,cfg.k)+slider("A","Amplitude A",.05,.3,.01,cfg.A)+slider("t","Time t",0,TT,.01,0)+ctl(),
 ro:()=>rof([["Period T = 2π√(m/k)","T"],["Frequency f = 1/T","f"],["Position x","x"],["Speed","v"],["KE, PE","e"]]),
 run(v){const w=Math.sqrt(v.k/v.m),P=2*Math.PI/w,t=v.t,x=v.A*Math.cos(w*t),vv=-v.A*w*Math.sin(w*t),E=v.k*v.A*v.A/2,pe=v.k*x*x/2,ke=E-pe;
  const S=300,x0=140,fy=66;let s=T(4,12,"frictionless floor · x = 0 is where the spring is relaxed",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=Ln(14,fy-34,14,fy+2,"var(--mu)",3)+Ln(14,fy+2,286,fy+2,"var(--mu)",1.5)+Ln(x0,fy+6,x0,fy+12,"var(--mu)",1.2)+T(x0,fy+22,"0",{fs:9,c:"var(--mu)"});
  const bx=x0+x*S,coils=10;let d=`M14 ${fy-14}`;for(let i=1;i<=coils*2;i++)d+=`L${f1(14+(bx-30-14)*i/(coils*2))} ${fy-14+(i%2?-8:8)}`;d+=`L${f1(bx-15)} ${fy-14}`;
  s+=Ln(x0-v.A*S,fy-40,x0-v.A*S,fy+2,"var(--mu)",1,"2 3")+Ln(x0+v.A*S,fy-40,x0+v.A*S,fy+2,"var(--mu)",1,"2 3")+T(x0+v.A*S,fy-44,"A",{fs:10,w:700,c:"var(--mu)"})+T(x0-v.A*S,fy-44,"−A",{fs:10,w:700,c:"var(--mu)"});
  s+=`<path d="${d}" style="stroke:var(--mu);stroke-width:1.6;fill:none"/><rect x="${f1(bx-15)}" y="${fy-30}" width="30" height="30" rx="3" style="fill:var(--blue);stroke:none"/>`;
  /* graph */
  const Fr=frame({x:"t (s)",y:"x (m)",xr:[0,TT],yr:[-.3,.3],xs:1,ys:.15,h:118,L:36,R:226,Tp:8}),X=Fr.X,Y=Fr.Y,pts=[];for(let i=0;i<=200;i++){const q=TT*i/200;if(q>t)break;pts.push([q,v.A*Math.cos(w*q)])}pts.push([t,x]);
  let gb=pts.length>1?`<path d="${path(pts,X,Y)}" style="stroke:var(--blue);stroke-width:2;fill:none"/>`:"";gb+=dot(X(t),Y(x),3.5,"var(--orange)");
  /* bars */
  const B=e=>e/E*84,bx2=244,base=206;s+=`<g>`+[[ke,"var(--blue)","KE"],[pe,"var(--ok)","PE"]].map((q,i)=>`<rect x="${bx2+i*26}" y="${f1(base-B(q[0]))}" width="18" height="${f1(B(q[0]))}" rx="2" style="fill:${q[1]};stroke:none"/>`+T(bx2+9+i*26,base+12,q[2],{fs:9,w:700,c:q[1]})).join("")+Ln(238,base,294,base,"var(--mu)",1)+Ln(238,base-B(E),294,base-B(E),"var(--mu)",1,"2 3")+`</g>`;
  s+=`<g transform="translate(0,96)">${Fr.g}${gb}${Fr.ax}</g>`;
  return {svg:`<svg viewBox="0 0 300 228">${s}</svg>`,lab:{m:fx(v.m)+" kg",k:v.k+" N/m",A:fx(v.A*100,0)+" cm",t:fx(t,2)+" s"},
   out:{T:fx(P,2)+" s",f:fx(1/P,2)+" Hz",x:fx(x*100,1)+" cm",v:fx(Math.abs(vv),2)+" m/s",e:fx(ke,2)+" J, "+fx(pe,2)+" J"}}}}}

/* ---------- ph-pendulum ---------- */
function pendulum(cfg){const TT=10,DT=.004;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("L","Length L",.2,2,.1,cfg.L)+slider("m","Bob mass m",.1,5,.1,cfg.m)+slider("a","Release angle θ₀",2,60,1,cfg.a)+slider("t","Time t",0,TT,.01,0)+ctl(),
 ro:()=>rof([["Small-angle period 2π√(L/g)","T0"],["Actual period","T"],["Angle now","th"]]),
 run(v){const L=v.L,a0=v.a*deg,n=Math.round(v.t/DT);let th=a0,om=0;const f=q=>-g/L*Math.sin(q);
  for(let i=0;i<n;i++){const k1=f(th),l1=om,k2=f(th+l1*DT/2),l2=om+k1*DT/2,k3=f(th+l2*DT/2),l3=om+k2*DT/2,k4=f(th+l3*DT),l4=om+k3*DT;th+=DT*(l1+2*l2+2*l3+l4)/6;om+=DT*(k1+2*k2+2*k3+k4)/6}
  const T0=2*Math.PI*Math.sqrt(L/g),Tact=T0*(1+a0*a0/16+11*Math.pow(a0,4)/3072);
  const px=150,py=24,S=70,Lp=L*S,bx=px+Lp*Math.sin(th),by=py+Lp*Math.cos(th);
  let s=T(4,12,"g = 9.8 m/s² · no air drag",{a:"start",fs:10,c:"var(--mu)",w:700})+Ln(100,py,200,py,"var(--mu)",3);
  s+=`<path d="M${f1(px+Lp*Math.sin(-a0))} ${f1(py+Lp*Math.cos(a0))}A${f1(Lp)} ${f1(Lp)} 0 0 0 ${f1(px+Lp*Math.sin(a0))} ${f1(py+Lp*Math.cos(a0))}" style="fill:none;stroke:var(--mu);stroke-width:1;opacity:.6" stroke-dasharray="3 3"/>`;
  s+=Ln(px,py,px,py+Lp+10,"var(--mu)",1,"2 4")+Ln(px,py,bx,by,"var(--mu)",1.6)+dot(bx,by,6+Math.sqrt(v.m)*3,"var(--orange)");
  s+=T(296,12,"θ₀ = "+v.a+"°",{a:"end",fs:10,c:"var(--mu)",w:700});
  return {svg:`<svg viewBox="0 0 300 200">${s}</svg>`,lab:{L:fx(L)+" m",m:fx(v.m)+" kg",a:v.a+"°",t:fx(v.t,2)+" s"},
   out:{T0:fx(T0,2)+" s",T:fx(Tact,2)+" s",th:fx(th/deg,1)+"°"}}}}}

/* ---------- ph-resonance ---------- */
const DMP=[["Low",.05],["Medium",.15],["High",.4]];
function resonance(cfg){const w0=2*Math.PI,TT=12;return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("md","Show",[[0,"Free, dying away"],[1,"Driven"]],cfg.md||0)+pickc("dm","Damping",DMP.map((q,i)=>[i,q[0]]),cfg.dm||0)+slider("fd","Driving frequency",.2,2,.05,cfg.fd)+slider("t","Time t",0,TT,.01,0)+ctl(),
 ro:()=>rof([["Natural frequency","f0"],["Amplitude now","amp"]]),
 run(v){const z=DMP[+v.dm||0][1],gm=z*w0,t=v.t;let s="";
  if(!+v.md){const wd=w0*Math.sqrt(1-z*z),A=1,x=q=>A*Math.exp(-gm*q)*Math.cos(wd*q);
   const Fr=frame({x:"t (s)",y:"x",xr:[0,TT],yr:[-1,1],xs:2,ys:.5,h:180,L:34,R:290,Tp:20}),X=Fr.X,Y=Fr.Y,pts=[];for(let i=0;i<=600;i++){const q=TT*i/600;if(q>t)break;pts.push([q,x(q)])}pts.push([t,x(t)]);
   const env=s2=>{let d="";for(let i=0;i<=60;i++){const q=TT*i/60;d+=(i?"L":"M")+f1(X(q))+" "+f1(Y(s2*Math.exp(-gm*q)))}return d};
   s=T(4,12,"pulled out and let go · natural frequency 1.0 Hz",{a:"start",fs:10,c:"var(--mu)",w:700})+Fr.g+`<path d="${env(1)}" style="stroke:var(--orange);stroke-width:1.2;fill:none" stroke-dasharray="4 3"/><path d="${env(-1)}" style="stroke:var(--orange);stroke-width:1.2;fill:none" stroke-dasharray="4 3"/>`+(pts.length>1?`<path d="${path(pts,X,Y)}" style="stroke:var(--blue);stroke-width:2;fill:none"/>`:"")+dot(X(t),Y(x(t)),3.5,"var(--orange)")+Fr.ax;
   return {svg:`<svg viewBox="0 0 300 214">${HS(["fd"])}${s}</svg>`,lab:{fd:"—",t:fx(t,2)+" s"},out:{f0:"1.00 Hz",amp:fx(Math.exp(-gm*t)*100,0)+"% of the start"}}}
  const Am=(w,zz)=>1/Math.sqrt(Math.pow(w0*w0-w*w,2)+Math.pow(2*zz*w0*w,2))*w0*w0,wd=2*Math.PI*v.fd;
  const Fr=frame({x:"driving frequency (Hz)",y:"amplitude",xr:[0,2],yr:[0,10.5],xs:.5,ys:2,h:150,L:34,R:290,Tp:32}),X=Fr.X,Y=Fr.Y;
  let gb="";DMP.forEach((q,i)=>{const pts=[];for(let j=1;j<=160;j++){const f=2*j/160;pts.push([f,Math.min(10.5,Am(2*Math.PI*f,q[1]))])}gb+=`<path d="${path(pts,X,Y)}" style="stroke:${i==(+v.dm||0)?"var(--blue)":"var(--mu)"};stroke-width:${i==(+v.dm||0)?2.4:1.2};fill:none;opacity:${i==(+v.dm||0)?1:.5}"/>`});
  const a=Am(wd,z);gb+=Ln(X(1),Y(0),X(1),Y(10.5),"var(--orange)",1,"3 3")+T(X(1)+4,Y(10)+0,"natural frequency",{a:"start",fs:9.5,c:"var(--orange)"})+dot(X(v.fd),Y(Math.min(10.5,a)),4.5,"var(--orange)");
  /* small animated mass under the graph */
  const xa=Math.min(1,a/10.5)*40*Math.cos(wd*t),bx=150+xa;
  s=T(4,12,"pushed back and forth · natural frequency 1.0 Hz",{a:"start",fs:10,c:"var(--mu)",w:700})+Fr.g+gb+Fr.ax+`<rect x="${f1(bx-10)}" y="196" width="20" height="14" rx="3" style="fill:var(--blue);stroke:none"/>`+Ln(100,212,200,212,"var(--mu)",1);
  return {svg:`<svg viewBox="0 0 300 216">${s}</svg>`,lab:{fd:fx(v.fd,2)+" Hz",t:fx(t,2)+" s"},out:{f0:"1.00 Hz",amp:fx(a,2)+" × the swing from very slow pushing"}}}}}

Object.assign(DEMOS,{
 "ph-spring":spring({title:"Mass on a spring",m:1,k:40,A:.2,
  hint:"Play it. The block takes the same time per swing whatever the amplitude: change A and T doesn't move. A heavier block or a softer spring swings slower. Watch the bars: all PE at the ends, all KE in the middle, where it's fastest."}),
 "ph-pendulum":pendulum({title:"The pendulum",L:1,m:1,a:10,
  hint:"Change the bob's mass: the period doesn't change. Make the string 4 times longer: the period doubles. Swing it wide (60°) and it takes a few percent longer than 2π√(L/g), which is a small-angle formula."}),
 "ph-resonance":resonance({title:"Damping and resonance",md:0,dm:0,fd:.5,
  hint:"Free: friction steals a fixed fraction of the energy each swing, so the swings die away smoothly. Driven: push at different frequencies. Near 1.0 Hz, the natural frequency, small pushes build a huge swing, the more so the less damping."})
});
})();
