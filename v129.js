/* ===== v129 (2026-11-28): pictures for nine more graph-only demos: SAR input charging, a ground loop, a logger buffer spilling, a ball stepping down the loss bowl, residual squares, error dot grids, colon ranges on a number line, a neuron =====
   Seth: "Please produce more visuals for the app." Continuing the v119 list. Pictures via PIC121; plots, sliders and
   readouts unchanged. Formulas are the demos' own.
   1. adc-driving (odrive): source, R, the sampling switch and C; the capacitor charges during the acquisition on a slow
      loop; a bar of N cells shows how many bits it has settled to, ta/(RC·ln 2) − 1, against the N it needs.
   2. cond-grounding (oground): sensor and ADC on two grounds with the hum source between them; single-ended the hum
      rides on the reading, differential both wires carry it and it cancels by the CMRR. A small trace of the reading.
   3. case-logger (ologger): the buffer as a bucket filling at 1 sample/ms during a slow write and emptying when it
      finishes (min(B, t mod (P + 10)), slowed); if the write outlasts the buffer, samples spill over the top.
   4. ml-nn-2 and ml-learning-2: gradient descent on the bowl, the ball hopping step by step (factor 1 − 2aη per step,
      a = 1 in ml-learning-2 with the minimum at w = 3): creeps in, zigzags in, or flies out.
   5. ml-learning-1: the five data points, your line, and each squared error drawn as a square on its residual.
   (ml-overfitting-validation-2 and code-matlab-1 were on the list but already draw dot grids and a number line.)
   8. ml-nn-1: one neuron, z = w·x + b into ReLU, sigmoid and tanh, labelled with the current w and b. */
try{FB.ver="b129"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["More pictures: an ADC input charging, a ground loop's hum, a logger buffer spilling, gradient descent hopping down a bowl, and squared errors drawn as squares."]})}catch(e){}

/* ---------- 1. odrive ---------- */
PIC121.odrive=function(v){const R=+v.R,C=+v.C,ta=+v.ta,N=+v.N,tau=R*C*1e-3,got=Math.max(0,ta/(tau*Math.LN2)-1),need=N,ok=got>=need,D=5,cy=40;
 const fill=1-Math.exp(-ta/tau),Kf=K122(`0%{transform:scaleY(0)}70%{transform:scaleY(${fill.toFixed(3)})}85%{transform:scaleY(${fill.toFixed(3)})}100%{transform:scaleY(0)}`),Ks=K122("0%,70%{transform:rotate(0deg)}74%,96%{transform:rotate(-28deg)}100%{transform:rotate(0deg)}"),an=`${D}s ease-in-out ${ph122(D).toFixed(2)}s infinite`;
 let g=`<circle cx="24" cy="${cy}" r="12" fill="var(--s2)" stroke="var(--tx)"/>`+H85.t(24,cy+4,"~","middle","var(--tx)",12)+wire123(`M36 ${cy}H66M110 ${cy}H124M150 ${cy}H176V${cy+6}M176 ${cy+18}V${cy+32}`,3)+res123(88,cy,0);
 g+=`<circle cx="124" cy="${cy}" r="2.5" fill="var(--tx)"/><circle cx="150" cy="${cy}" r="2.5" fill="var(--tx)"/><g class="m119" style="transform-box:view-box;transform-origin:124px ${cy}px;animation:${Ks.nm} ${an}"><path d="M124 ${cy}L150 ${cy}" stroke="var(--tx)" stroke-width="2"/></g>`;
 g+=`<path d="M164 ${cy+6}H188M164 ${cy+18}H188" stroke="var(--tx)" stroke-width="2.4"/><rect x="166" y="${cy+7}" width="20" height="10" fill="var(--s2)"/><rect class="m119" x="166" y="${cy+7}" width="20" height="10" fill="var(--blue)" style="transform-box:view-box;transform-origin:176px ${cy+17}px;animation:${Kf.nm} ${an}"/>`+gnd123(176,cy+34);
 g+=H85.t(88,cy-14,`${R} Ω`,"middle","var(--mu)",9)+H85.t(196,cy+16,`${C} pF`,"start","var(--mu)",9)+H85.t(137,cy-12,"switch","middle","var(--mu)",8.5);
 const x0=40,W=250,cw=W/N;g+=H85.t(x0-6,cy+62,"bits","end","var(--mu)",9);
 for(let i=0;i<N;i++){const on=i<Math.floor(got);g+=`<rect x="${(x0+i*cw+1).toFixed(1)}" y="${cy+52}" width="${(cw-2).toFixed(1)}" height="12" rx="2" fill="${on?(ok?"var(--ok)":"var(--blue)"):"var(--s2)"}" stroke="${on?"none":"var(--bad)"}" stroke-width=".8"/>`}
 g+=H85.t(150,cy+82,ok?`settled to all ${N} bits in ${ta} ns`:`only ${f119(Math.min(got,N),1)} of ${N} bits settle: needs ${f119(tau*(N+1)*Math.LN2,0)} ns`,"middle",ok?"var(--ok)":"var(--bad)",10);
 g+=H85.t(296,12,`RC = ${f119(tau,1)} ns`,"end","var(--mu)",9.5);
 return {g,h:cy+90,css:Kf.css+Ks.css}};

/* ---------- 2. oground ---------- */
PIC121.oground=function(v){const d=+v.d==1,vg=+v.vg,cm=+v.cm,k=d?Math.pow(10,-cm/20):1,hum=k*vg;
 let g=`<rect x="10" y="20" width="48" height="34" rx="5" fill="var(--s3)" stroke="var(--fa)"/>`+H85.t(34,41,"sensor","middle","var(--mu)",9)+`<rect x="196" y="20" width="48" height="34" rx="5" fill="var(--s3)" stroke="var(--fa)"/>`+H85.t(220,41,"ADC","middle","var(--mu)",9);
 g+=wire123("M58 30H196",2.5)+(d?wire123("M58 44H196",2.5):"")+wire123(`M34 54V80M220 54V80`,2.5)+gnd123(34,82)+gnd123(220,82);
 g+=`<path d="M48 92H206" stroke="var(--bad)" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="127" cy="92" r="9" fill="var(--s1)" stroke="var(--bad)"/>`+H85.t(127,96,"~","middle","var(--bad)",12)+H85.t(127,112,`grounds differ by ${vg} V of hum`,"middle","var(--bad)",9);
 if(!d)g+=`<path d="M58 44H70M90 44H110" stroke="var(--bad)" stroke-width="1" opacity=".0"/>`+H85.t(127,64,"signal is measured against the other ground","middle","var(--mu)",8.5);
 else g+=H85.t(127,64,"two wires: hum on both, subtracted","middle","var(--mu)",8.5);
 /* reading trace */
 const amp=Math.min(1,hum/1.5);let p="";for(let i=0;i<=120;i++){const t=i/120*.1,y=.6*Math.sin(2*Math.PI*5*t)+amp*Math.sin(2*Math.PI*60*t);p+=(i?"L":"M")+(254+40*i/120).toFixed(1)+" "+(37-14*y).toFixed(1)}
 g+=`<path d="${p}" stroke="${hum>.05?"var(--bad)":"var(--ok)"}" stroke-width="1.3" fill="none"/>`+H85.t(274,12,"reading","middle","var(--mu)",8.5)+H85.t(274,66,`hum ${f119(hum*1000,hum<.01?2:0)} mV`,"middle",hum>.05?"var(--bad)":"var(--ok)",9);
 return {g,h:118}};

/* ---------- 3. ologger ---------- */
PIC121.ologger=function(v){const B=+v.B,P=+v.P,cyc=P+10,top=Math.min(B,P),lost=Math.max(0,P-B),D=4,an=`${D}s linear ${ph122(D).toFixed(2)}s infinite`;
 const bx=40,bw=70,by=14,bh=80,lvl=q=>q/B,tf=Math.min(P,B)/cyc*100,tp=P/cyc*100;
 const Kf=K122(`0%{transform:scaleY(0)}${tf.toFixed(1)}%{transform:scaleY(${lvl(top).toFixed(3)})}${tp.toFixed(1)}%{transform:scaleY(${lvl(top).toFixed(3)})}100%{transform:scaleY(0)}`);
 const Kd=K122("0%{transform:translateY(-14px);opacity:0}20%{opacity:1}100%{transform:translateY(0);opacity:1}"),Kspill=K122(`0%,${tf.toFixed(1)}%{opacity:0}${(tf+2).toFixed(1)}%,${tp.toFixed(1)}%{opacity:1}${(tp+2).toFixed(1)}%,100%{opacity:0}`);
 let g=`<path d="M${bx} ${by}V${by+bh}H${bx+bw}V${by}" stroke="var(--tx)" stroke-width="2" fill="none"/><rect class="m119" x="${bx+2}" y="${by}" width="${bw-4}" height="${bh-1}" fill="var(--blue)" opacity=".6" style="transform-box:view-box;transform-origin:${bx}px ${by+bh}px;animation:${Kf.nm} ${an}"/>`;
 g+=`<circle class="m119" cx="${bx+bw/2}" cy="${by-4}" r="3" fill="var(--blue)" style="animation:${Kd.nm} .25s linear infinite"/>`+H85.t(bx+bw/2+8,by-6,"1 sample/ms","start","var(--blue)",8.5);
 if(lost)g+=`<g class="m119" style="opacity:0;animation:${Kspill.nm} ${an}">`+[0,1,2].map(i=>`<circle cx="${bx+bw+6+i*5}" cy="${by+8+i*10}" r="2.6" fill="var(--bad)"/>`).join("")+H85.t(bx+bw+24,by+20,"spilling","start","var(--bad)",9)+`</g>`;
 g+=`<path d="M${bx-6} ${by}H${bx+bw+4}" stroke="var(--bad)" stroke-width="1" stroke-dasharray="3 2"/>`+H85.t(bx-8,by+4,`${B}`,"end","var(--bad)",8.5);
 g+=`<rect x="196" y="34" width="60" height="40" rx="4" fill="var(--s3)" stroke="var(--fa)"/><path d="M${bx+bw} ${by+bh-8}H196" stroke="var(--fa)" stroke-width="2" stroke-dasharray="4 3"/>`+H85.t(226,52,"SD card","middle","var(--mu)",9)+H85.t(226,66,`writes ${P} ms`,"middle","var(--mu)",8.5);
 g+=H85.t(150,by+bh+18,lost?`${B} ms of buffer, ${P} ms write: ${lost} samples lost`:`${B} ms of buffer ≥ ${P} ms write: none lost`,"middle",lost?"var(--bad)":"var(--ok)",10);
 return {g,h:by+bh+26,css:Kf.css+Kd.css+Kspill.css}};

/* ---------- 4. gradient descent on the bowl ---------- */
function bowl129(fac,w0,wm,lab){const X=w=>150+(w-wm)*34,Y=w=>116-((w-wm)*(w-wm))*5.8,ws=[w0];for(let i=0;i<14;i++)ws.push(wm+(ws[ws.length-1]-wm)*fac);
 const vis=ws.filter((w,i)=>i==0||Math.abs(w-wm)<4.2),D=7;let p="";for(let w=wm-4.1;w<=wm+4.1;w+=.1)p+=(p?"L":"M")+X(w).toFixed(1)+" "+Y(w).toFixed(1);
 let g=`<path d="${p}" stroke="var(--fa)" stroke-width="1.6" fill="none"/><path d="M${X(wm)} ${Y(wm)+6}V${Y(wm)+14}" stroke="var(--ok)" stroke-width="1.4"/>`+H85.t(X(wm),Y(wm)+24,lab,"middle","var(--ok)",9);
 for(let i=1;i<vis.length;i++)g+=`<path d="M${X(vis[i-1]).toFixed(1)} ${Y(vis[i-1]).toFixed(1)}Q${((X(vis[i-1])+X(vis[i]))/2).toFixed(1)} ${(Math.min(Y(vis[i-1]),Y(vis[i]))-14).toFixed(1)} ${X(vis[i]).toFixed(1)} ${Y(vis[i]).toFixed(1)}" stroke="var(--orange)" stroke-width="1" fill="none" opacity="${(1-i/vis.length*.7).toFixed(2)}" stroke-dasharray="2 2"/>`;
 vis.forEach((w,i)=>{g+=`<circle cx="${X(w).toFixed(1)}" cy="${Y(w).toFixed(1)}" r="2.4" fill="var(--orange)" opacity="${(1-i/vis.length*.6).toFixed(2)}"/>`});
 const fr=vis.map((w,i)=>`${(i/(vis.length)*85).toFixed(1)}%{transform:translate(${X(w).toFixed(1)}px,${(Y(w)-6).toFixed(1)}px)}`).join("")+`100%{transform:translate(${X(vis[vis.length-1]).toFixed(1)}px,${(Y(vis[vis.length-1])-6).toFixed(1)}px)}`,K=K122(fr);
 g+=`<circle class="m119" r="6" fill="var(--blue)" stroke="var(--s1)" style="transform:translate(${X(vis[vis.length-1]).toFixed(1)}px,${(Y(vis[vis.length-1])-6).toFixed(1)}px);animation:${K.nm} ${D}s steps(1,end) ${ph122(D).toFixed(2)}s infinite"/>`;
 const a=Math.abs(fac);g+=H85.t(296,14,a<1?(fac<0?"zigzags in":"creeps in"):a==1?"bounces forever":"flies out of the bowl","end",a<1?"var(--ok)":"var(--bad)",10.5)+H85.t(296,28,`×${f119(fac,2)} each step`,"end","var(--mu)",9);
 return {g,css:K.css}}
PIC121["x:ml-nn-2"]=function(v){const o=bowl129(1-2*(+v.a)*(+v.eta),3,0,"minimum");return {g:o.g,h:146,css:o.css}};
PIC121["x:ml-learning-2"]=function(v){const w0=+v.w0;const o=bowl129(1-2*(+v.eta),Math.max(-1,Math.min(7,w0)),3,"w = 3");return {g:o.g,h:146,css:o.css}};

/* ---------- 5. residual squares ---------- */
/* b397: the y scale shrinks (from 8.4 px per unit) when the points, predictions or squares would not fit, so every square
   stays a true square inside the picture; a "10" tick shows the scale */
PIC121["x:ml-learning-1"]=function(v){const w=+v.w,b=+v.b,xs=[1,2,3,4,5],ys=[3.1,4.9,7.2,8.8,11],X=x=>30+x*44,P=xs.map(x=>w*x+b),
 lo=Math.min(0,...P),hi=Math.max(11,...P),mr=Math.max(...xs.map((x,i)=>Math.abs(ys[i]-P[i]))),k=Math.min(8.4,96/(hi-lo),40/Math.max(1e-9,mr)),Y=y=>120-(y-lo)*k;
 let g=`<path d="M30 ${Y(0)}H290M30 ${Y(0)}V6" stroke="var(--line)"/>`+`<path d="M${X(0)} ${Y(b).toFixed(1)}L${X(6)} ${Y(w*6+b).toFixed(1)}" stroke="var(--blue)" stroke-width="2"/>`;let mse=0;
 xs.forEach((x,i)=>{const yh=w*x+b,r=ys[i]-yh,s=Math.abs(r)*k;mse+=r*r/5;const top=Math.min(Y(ys[i]),Y(yh));if(s>.5)g+=`<rect x="${X(x).toFixed(1)}" y="${top.toFixed(1)}" width="${Math.min(40,s).toFixed(1)}" height="${s.toFixed(1)}" fill="var(--orange)" opacity=".28" stroke="var(--orange)" stroke-width=".8"/>`;
  g+=`<path d="M${X(x)} ${Y(ys[i]).toFixed(1)}V${Y(yh).toFixed(1)}" stroke="var(--orange)" stroke-width="1.2"/><circle cx="${X(x)}" cy="${Y(ys[i]).toFixed(1)}" r="3.2" fill="var(--tx)"/>`});
 g+=H85.t(36,14,`squares = squared errors · mean ${f119(mse,2)}`,"start","var(--orange)",9.5);
 g+=`<path d="M26 ${Y(10).toFixed(1)}H30" stroke="var(--line)"/>`+H85.t(24,Y(10)+3,"10","end","var(--mu)",8.5);
 return {g,h:128}};

/* ---------- 8. a neuron ---------- */
PIC121["x:ml-nn-1"]=function(v){const w=+v.w,b=+v.b;
 let g=`<circle cx="30" cy="40" r="12" fill="var(--s2)" stroke="var(--tx)"/>`+H85.t(30,44,"x","middle","var(--tx)",11)+H85.a(42,40,98,40,"var(--blue)",1.6)+H85.t(70,32,`× ${w}`,"middle","var(--blue)",10);
 g+=`<circle cx="114" cy="40" r="16" fill="color-mix(in srgb,var(--blue) 18%,var(--s2))" stroke="var(--tx)"/>`+H85.t(114,44,"Σ","middle","var(--tx)",12)+H85.a(114,70,114,57,"var(--orange)",1.6)+H85.t(114,82,`+ b (${b})`,"middle","var(--orange)",9.5);
 g+=H85.a(130,40,170,40,"var(--tx)",1.6)+H85.t(150,32,"z","middle","var(--mu)",10);
 ["ReLU","sigmoid","tanh"].forEach((n,i)=>{const y=14+i*26;g+=`<rect x="176" y="${y}" width="62" height="20" rx="5" fill="var(--s3)" stroke="var(--fa)"/>`+H85.t(207,y+14,n,"middle","var(--tx)",9.5)+H85.a(238,y+10,262,y+10,"var(--mu)",1.2)});
 g+=H85.t(266,44,"out","start","var(--mu)",9);
 return {g,h:90}};

LD121.push("adc-driving","cond-grounding","case-logger","ml-nn-1","ml-nn-2","ml-learning-1","ml-learning-2","ml-overfitting-validation-2","code-matlab-1");
inst121();
try{[
 {b:"b129",k:"od129",t:"SAR input charging",c:"ADC driving: switch closes, cap charges; bits bar shows how many bits settle; raise R and fewer do.",go:["lab","adc-driving"]},
 {b:"b129",k:"gl129",t:"Ground loop hum",c:"Grounding: hum source between grounds; single-ended reading is hummy, differential clean.",go:["lab","cond-grounding"]},
 {b:"b129",k:"lg129",t:"Logger bucket",c:"Logger case: buffer bucket fills during a slow write and spills when the write outlasts it.",go:["lab","case-logger"]},
 {b:"b129",k:"bw129",t:"Ball down the bowl",c:"Step size demos: the ball hops step by step: creeps, zigzags or flies out (ml-nn-2, ml-learning-2).",go:["lab","ml-nn-2"]},
 {b:"b129",k:"rs129",t:"Residual squares",c:"Fit a line by hand: each squared error is a square; shrink them.",go:["lab","ml-learning-1"]},
 {b:"b129",k:"nr129",t:"Neuron diagram",c:"Activations: x × w + b into ReLU, sigmoid, tanh.",go:["lab","ml-nn-1"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
