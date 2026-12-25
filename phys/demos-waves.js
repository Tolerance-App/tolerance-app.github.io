/* ===== Physics demos: waves and sound (unit "wav", 2026-12-04) =====
   ph-wave       A travelling wave on a line, transverse or longitudinal. Frequency and wave speed set λ = v/f.
                 One orange bit of the medium only wobbles in place while a crest marker travels at v.
   ph-superpose  Interference: two equal waves with a phase difference, and their sum (2A|cos(φ/2)|).
                 Beats: 10 Hz plus a nearby frequency, summed over time, with the beat envelope.
   ph-standing   Standing waves: a string fixed at both ends, an open pipe, a pipe closed at one end. Harmonic,
                 length; nodes (N) and antinodes (A) marked; f = nv/2L or nv/4L (n odd). Motion slowed down.
   ph-db         Sound level against distance from three sources (inverse-square spreading), I = P/4πr²,
                 β = 10 log(I/10⁻¹² W/m²), with everyday levels marked alongside.
   ph-doppler    A 440 Hz siren moving through still air: wavefronts bunch up ahead and spread out behind.
                 f = f₀·v/(v − vₛ) ahead, f₀·v/(v + vₛ) behind, constant while it approaches. */
(function(){
const {T,Ln,Ar,f1,frame,ctl}=PH;
/* a slider that does nothing in the current mode is hidden (the style rides in the picture, so it goes when the mode changes) */
const HS=ks=>"<style>"+ks.map(k=>`.sl:has(>input[data-k="${k}"])`).join(",")+"{display:none!important}</style>";   /* !important: the lab panel (lab/panel.js) gives slider rows a display of its own */
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const path=(pts,X,Y)=>pts.map((p,i)=>(i?"L":"M")+f1(X(p[0]))+" "+f1(Y(p[1]))).join("");
const SUP={"-":"⁻","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};
const sci=x=>{const e=Math.floor(Math.log10(x)),m=x/Math.pow(10,e);return f1(m,2)+" × 10"+String(e).split("").map(c=>SUP[c]).join("")};

/* ---------- ph-wave ---------- */
function wave(cfg){const TT=8;return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("kd","Wave",[[0,"Transverse"],[1,"Longitudinal"]],0)+slider("f","Frequency f",.25,2,.25,cfg.f)+slider("v","Wave speed v",.5,3,.25,cfg.v)+slider("t","Time t",0,TT,.01,0)+ctl(),
 ro:()=>rof([["Wavelength λ = v/f","l"],["Period T = 1/f","T"],["The orange bit","m"]]),
 run(v){const lam=v.v/v.f,k=2*Math.PI/lam,w=2*Math.PI*v.f,t=v.t,S=68,x0=14,my=78,XM=1.5,X=x=>x0+x*S,ph=x=>k*x-w*t;
  let s=T(4,12,"x from 0 to 4 m · the wave moves to the right",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=Ln(X(0),my,X(4),my,"var(--mu)",1,"2 4");
  /* crest (transverse) or compression (longitudinal) marker, travelling at v */
  const xc=(((+v.kd?lam/2:lam/4)+v.v*t)%lam+lam)%lam;
  if(xc<=4){s+=Ln(X(xc),my-40,X(xc),my+34,"var(--blue)",1,"3 3")+T(X(xc),my-44,+v.kd?"compression":"crest",{fs:9.5,w:700,c:"var(--blue)"})}
  if(!+v.kd){const A=.3,pts=[];for(let i=0;i<=200;i++){const x=4*i/200;pts.push([x,A*Math.sin(ph(x))])}
   s+=`<path d="${pts.map((p,i)=>(i?"L":"M")+f1(X(p[0]))+" "+f1(my-p[1]*S)).join("")}" style="stroke:var(--mu);stroke-width:1.8;fill:none"/>`;
   for(let i=0;i<=16;i++){const x=i/4;if(Math.abs(x-XM)<1e-6)continue;s+=dot(X(x),my-A*S*Math.sin(ph(x)),2.6,"var(--mu)")}
   s+=Ln(X(XM),my-A*S,X(XM),my+A*S,"var(--orange)",1,"2 2")+dot(X(XM),my-A*S*Math.sin(ph(XM)),5,"var(--orange)");
  }else{const a=Math.min(.12,.6/k);
   for(let i=0;i<=40;i++){const x=i/10,xs=x+a*Math.sin(ph(x)),on=Math.abs(x-XM)<1e-6;s+=Ln(X(xs),my-22,X(xs),my+22,on?"var(--orange)":"var(--mu)",on?3:1.4)}
   s+=Ln(X(XM-a),my+30,X(XM+a),my+30,"var(--orange)",1.2)+Ln(X(XM-a),my+27,X(XM-a),my+33,"var(--orange)",1.2)+Ln(X(XM+a),my+27,X(XM+a),my+33,"var(--orange)",1.2)}
  s+=T(150,my+52,+v.kd?"the orange line only shuffles back and forth":"the orange bit only moves up and down",{fs:10,c:"var(--orange)",w:700});
  return {svg:`<svg viewBox="0 0 300 140">${s}</svg>`,lab:{f:fx(v.f,2)+" Hz",v:fx(v.v,2)+" m/s",t:fx(t,2)+" s"},
   out:{l:fx(lam,2)+" m",T:fx(1/v.f,2)+" s",m:+v.kd?"back and forth, in place":"up and down, in place"}}}}}

/* ---------- ph-superpose ---------- */
function superpose(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("md","Show",[[0,"Interference"],[1,"Beats"]],0)+slider("ph","Phase difference",0,360,15,cfg.ph)+slider("f2","Second frequency f₂",10,14,.25,cfg.f2),
 ro:()=>rof([["Result","r"],["Combined","c"]]),
 run(v){let s="",lab,out;
  if(!+v.md){const p=v.ph*Math.PI/180,Fr=frame({x:"x (m)",y:"y",xr:[0,2],yr:[-2.2,2.2],xs:.5,ys:1,h:170,L:34,R:290,Tp:20}),X=Fr.X,Y=Fr.Y,a=[],b=[],c=[];
   for(let i=0;i<=200;i++){const x=2*i/200,y1=Math.sin(2*Math.PI*x),y2=Math.sin(2*Math.PI*x+p);a.push([x,y1]);b.push([x,y2]);c.push([x,y1+y2])}
   const amp=2*Math.abs(Math.cos(p/2));
   s=T(4,12,"two waves, amplitude 1, wavelength 1 m",{a:"start",fs:10,c:"var(--mu)",w:700})+Fr.g+`<path d="${path(a,X,Y)}" style="stroke:var(--mu);stroke-width:1.2;fill:none"/><path d="${path(b,X,Y)}" style="stroke:var(--orange);stroke-width:1.2;fill:none" stroke-dasharray="4 3"/><path d="${path(c,X,Y)}" style="stroke:var(--blue);stroke-width:2.6;fill:none"/>`+Fr.ax;
   s+=T(296,12,"sum in blue",{a:"end",fs:10,c:"var(--blue)",w:700});
   lab={ph:v.ph+"°",f2:"—"};out={r:v.ph%360==0?"constructive: crests meet crests":v.ph==180?"destructive: crests meet troughs":"partly constructive",c:"amplitude "+fx(amp,2)}}
  else{const f2=v.f2,fb=Math.abs(f2-10),Fr=frame({x:"t (s)",y:"y",xr:[0,2],yr:[-2.2,2.2],xs:.5,ys:1,h:170,L:34,R:290,Tp:20}),X=Fr.X,Y=Fr.Y,c=[],e1=[],e2=[];
   for(let i=0;i<=1000;i++){const t=2*i/1000;c.push([t,Math.sin(2*Math.PI*10*t)+Math.sin(2*Math.PI*f2*t)])}
   for(let i=0;i<=200;i++){const t=2*i/200,e=2*Math.abs(Math.cos(Math.PI*fb*t));e1.push([t,e]);e2.push([t,-e])}
   s=T(4,12,"10 Hz plus f₂, added together",{a:"start",fs:10,c:"var(--mu)",w:700})+Fr.g+`<path d="${path(c,X,Y)}" style="stroke:var(--blue);stroke-width:1.1;fill:none"/><path d="${path(e1,X,Y)}" style="stroke:var(--orange);stroke-width:1.4;fill:none" stroke-dasharray="4 3"/><path d="${path(e2,X,Y)}" style="stroke:var(--orange);stroke-width:1.4;fill:none" stroke-dasharray="4 3"/>`+Fr.ax;
   lab={ph:"—",f2:fx(f2,2)+" Hz"};out={r:fb?"beat frequency "+fx(fb,2)+" Hz":"no beats: same frequency",c:fb?"loud every "+fx(1/fb,2)+" s":"steady, amplitude 2"}}
  return {svg:`<svg viewBox="0 0 300 204">${HS(+v.md?["ph"]:["f2"])}${s}</svg>`,lab,out}}}}

/* ---------- ph-standing ---------- */
const SYS=[["String",286],["Open pipe",343],["Closed pipe",343]];
function standing(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sy","System",SYS.map((q,i)=>[i,q[0]]),0)+slider("n","Harmonic",1,5,1,1)+slider("L","Length L",.3,1.5,.05,cfg.L)+slider("t","Time (slowed down)",0,6,.01,0)+ctl(),
 ro:()=>rof([["Wavelength","l"],["Frequency","f"],["Nodes, antinodes","na"]]),
 run(v){const sy=+v.sy||0,n=v.n,L=v.L,vs=SYS[sy][1],h=sy==2?2*n-1:n,lam=sy==2?4*L/h:2*L/n,f=vs/lam;
  const x0=20,W=260,my=72,Am=26,c=Math.cos(2*Math.PI*.5*v.t);
  const shape=sy==0?u=>Math.sin(n*Math.PI*u):sy==1?u=>Math.cos(n*Math.PI*u):u=>Math.sin(h*Math.PI*u/2);
  let s=T(4,12,sy==0?"wave speed on this string 286 m/s":"speed of sound 343 m/s · curve = air moving",{a:"start",fs:10,c:"var(--mu)",w:700});
  if(sy==0){s+=Ln(x0,my-36,x0,my+36,"var(--mu)",3)+Ln(x0+W,my-36,x0+W,my+36,"var(--mu)",3)}
  else{s+=`<rect x="${x0}" y="${my-36}" width="${W}" height="72" rx="2" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.2;opacity:.9"/>`+(sy==2?Ln(x0,my-38,x0,my+38,"var(--mu)",5):"")}
  const env=sg=>{let d="";for(let i=0;i<=120;i++){const u=i/120;d+=(i?"L":"M")+f1(x0+u*W)+" "+f1(my-sg*Am*shape(u))}return d};
  s+=`<path d="${env(1)}" style="stroke:var(--mu);stroke-width:1;fill:none" stroke-dasharray="3 3"/><path d="${env(-1)}" style="stroke:var(--mu);stroke-width:1;fill:none" stroke-dasharray="3 3"/>`;
  let d="";for(let i=0;i<=120;i++){const u=i/120;d+=(i?"L":"M")+f1(x0+u*W)+" "+f1(my-Am*c*shape(u))}
  s+=`<path d="${d}" style="stroke:var(--blue);stroke-width:2.4;fill:none"/>`;
  /* node / antinode labels */
  let nn=0,na=0;const mk=(u,l)=>{s+=T(x0+u*W,my+50,l,{fs:10,w:700,c:l=="N"?"var(--orange)":"var(--ok)"});l=="N"?nn++:na++};
  if(sy==0){for(let j=0;j<=n;j++)mk(j/n,"N");for(let j=0;j<n;j++)mk((j+.5)/n,"A")}
  else if(sy==1){for(let j=0;j<=n;j++)mk(j/n,"A");for(let j=0;j<n;j++)mk((j+.5)/n,"N")}
  else{for(let j=0;2*j<=h;j++)mk(2*j/h,"N");for(let j=0;2*j+1<=h;j++)mk((2*j+1)/h,"A")}
  s+=T(150,my+66,"L = "+fx(L,2)+" m · N node, A antinode",{fs:10,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 146">${s}</svg>`,lab:{n:sy==2?"n = "+h:"n = "+n,L:fx(L,2)+" m",t:fx(v.t,2)+" s"},
   out:{l:fx(lam,3)+" m",f:fx(f,0)+" Hz",na:nn+" N, "+na+" A"}}}}}

/* ---------- ph-db ---------- */
const SRC=[["Person talking",1e-5],["Car horn",1],["Concert speakers",100]];
const MARK=[[30,"whisper"],[60,"talking"],[80,"busy road"],[110,"concert"],[130,"pain"]];
function db(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sr","Source",SRC.map((q,i)=>[i,q[0]]),cfg.sr||0)+slider("r","Distance r",1,50,1,cfg.r),
 ro:()=>rof([["Sound power","P"],["Intensity I = P/4πr²","I"],["Level β","b"],["Intensity vs at 1 m","q"]]),
 run(v){const B=(P,r)=>10*Math.log10(P/(4*Math.PI*r*r)/1e-12),sr=+v.sr||0,P=SRC[sr][1],I=P/(4*Math.PI*v.r*v.r),b=B(P,v.r);
  const Fr=frame({x:"r (m)",y:"level (dB)",xr:[0,50],yr:[20,140],xs:10,ys:20,h:170,L:36,R:222,Tp:32}),X=Fr.X,Y=Fr.Y;
  let gb="";SRC.forEach((q,i)=>{const pts=[];for(let j=0;j<=120;j++){const r=1+49*Math.pow(j/120,2);pts.push([r,B(q[1],r)])}gb+=`<path d="${path(pts,X,Y)}" style="stroke:${i==sr?"var(--blue)":"var(--mu)"};stroke-width:${i==sr?2.4:1.1};fill:none;opacity:${i==sr?1:.5}"/>`});
  gb+=dot(X(v.r),Y(b),4.5,"var(--orange)");
  let mk="";MARK.forEach(q=>{mk+=Ln(228,Y(q[0]),236,Y(q[0]),"var(--mu)",1)+T(240,Y(q[0])+3,q[0]+" "+q[1],{a:"start",fs:9,c:"var(--mu)"})});
  const s=T(4,12,"sound spreading out evenly · no echoes",{a:"start",fs:10,c:"var(--mu)",w:700})+Fr.g+gb+Fr.ax+mk;
  return {svg:`<svg viewBox="0 0 300 216">${s}</svg>`,lab:{r:v.r+" m"},
   out:{P:(P<.01?sci(P):fx(P,0))+" W",I:sci(I)+" W/m²",b:fx(b,0)+" dB",q:v.r==1?"the same":"1/"+(v.r*v.r)}}}}}

/* ---------- ph-doppler ---------- */
function doppler(cfg){const TT=4,C=343,F0=440;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("vs","Source speed vₛ",0,300,10,cfg.vs)+slider("t","Time t (slowed down)",0,TT,.01,0)+ctl(),
 ro:()=>rof([["Heard ahead","fa"],["Heard behind","fb"],["Wavelength ahead","la"]]),
 run(v){const cd=55,beta=v.vs/C,t=v.t,my=90,xs=q=>84+cd*beta*q,dt=.4,te0=-Math.min(1.6,beta>0?66/(cd*beta):1.6);/* earlier rings are centred on screen */
  let w="";for(let te=te0;te<=t+1e-9;te+=dt){const r=cd*(t-te);if(r>0)w+=`<circle cx="${f1(xs(te))}" cy="${my}" r="${f1(r)}" style="fill:none;stroke:var(--blue);stroke-width:1.2;opacity:${f1(Math.max(.25,1-(t-te)/4),2)}"/>`}
  let s=T(4,12,"440 Hz siren · sound 343 m/s",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<defs><clipPath id="dpc"><rect x="0" y="22" width="300" height="136"/></clipPath></defs><g clip-path="url(#dpc)">${w}</g>`;
  const sx=xs(t);s+=dot(sx,my,6,"var(--orange)")+(v.vs?Ar(sx+8,my,sx+8+Math.max(10,beta*44),my,"var(--orange)",2):"");
  s+=T(8,170,"← behind: lower",{a:"start",fs:10,w:700,c:"var(--mu)"})+T(292,170,"ahead: higher →",{a:"end",fs:10,w:700,c:"var(--mu)"});
  const fa=F0*C/(C-v.vs),fb=F0*C/(C+v.vs);
  return {svg:`<svg viewBox="0 0 300 176">${s}</svg>`,lab:{vs:v.vs+" m/s",t:fx(t,2)+" s"},
   out:{fa:fx(fa,0)+" Hz",fb:fx(fb,0)+" Hz",la:fx((C-v.vs)/F0*100,1)+" cm"}}}}}

Object.assign(DEMOS,{
 "ph-wave":wave({title:"A travelling wave",f:.5,v:2,
  hint:"Play it. The crest marker runs along at the wave speed, but the orange bit of the medium just bobs in place. Double f and λ halves: v = fλ. Try Longitudinal: the same idea with squeezes instead of crests, like sound."}),
 "ph-superpose":superpose({title:"Superposition and beats",ph:60,f2:11,
  hint:"Waves add point by point. At 0° the crests line up and the sum doubles; at 180° they cancel. Switch to Beats: two close frequencies drift in and out of step, so the sound swells and fades |f₁ − f₂| times a second."}),
 "ph-standing":standing({title:"Standing waves",L:.65,
  hint:"Step through the harmonics: each fits one more half-wavelength between the ends. Nodes never move. An open pipe has antinodes at both ends; a closed pipe has a node at its closed end, so only odd harmonics fit. A longer L gives a lower note."}),
 "ph-db":db({title:"Sound level and distance",sr:0,r:2,
  hint:"Double the distance: the sound spreads over 4 times the area, so the intensity drops to a quarter, about 6 dB. Each 10 dB is 10 times the intensity. Compare the three sources at the same distance."}),
 "ph-doppler":doppler({title:"The Doppler effect",vs:100,
  hint:"Play it. Each ring is a wavefront, centred where the siren was when it sent it. Ahead they bunch up (shorter wavelength, higher pitch); behind they spread out. The pitch stays the same all the way in, then drops as it passes."})
});
})();
