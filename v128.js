/* ===== v128 (2026-11-28): more graph-only demos get the real thing: a fatigue test bar, ADC bits, noisy derivative, poles crossing the axis, a quadcopter holding altitude, r² split, two gauge specs =====
   Seth: "Please produce more visuals for the app." Next eight from the v119 list of demos that were only a plot.
   Pictures above (or beside) the existing plots via PIC121; plots, sliders and readouts unchanged.
   1. mat-basics-4 S-N: a rotating-beam fatigue test (spinning bar, hanging load ∝ stress amplitude). Finite life:
      a crack at the neck and the predicted cycles; below the endurance limit it runs forever.
   2. elec-mcu-3 ADC: an example 1.00 V input through the ADC: the code it becomes, lit as binary bits (n of them),
      and the voltage the processor reads back, with the error. Static (no blinking bits).
   3. ctrl-pid-2 derivative filter: the same noisy measurement through a pure and a filtered derivative, drawn at one
      scale: the pure one is mostly amplified noise, the filtered one shows the trend.
   4. ctrl-exam-1 Routh: the s-plane with the three closed-loop poles of s³ + 6s² + 5s + K (faint root locus for
      K = 1…40); at K = 30 the pair crosses the jω axis at ±√5 j.
   5. ctrl-exam-3 quadcopter: the drone follows the simulated step response (m = 1.2 kg, z_ref = 1 m, PD / PD + gravity
      feedforward / PID), lands, repeats; the gap between where it settles and the target line is the offset.
   6. (cs-networking-4 retries was on the list but already draws both message sequences; left as it is.)
   7. numm-reg-1 r²: a bar of the total variation split into explained and residual (from the demo's own readouts).
   8. req-lang-6: two gauges reading the same pressure, one with a ±% of full-scale band (same width everywhere) and one
      with ±% of reading (shrinks with the reading). */
try{FB.ver="b128"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["More demos show the real thing: a fatigue test, ADC bits, poles crossing into instability, a quadcopter fighting gravity, and gauge accuracy bands."]})}catch(e){}

/* ---------- 1. S-N: rotating-beam test ---------- */
PIC121["x:mat-basics-4"]=function(v){const Su=+v.Su,kf=+v.kf,Sa=+v.Sa,Se=.5*Su*kf,inf=Sa<=Se,lg=Math.min(8,3+3*Math.log10(.9*Su/Sa)/Math.log10(.9/(.5*kf))),cy=44;
 const K=K122("from{transform:translateX(0)}to{transform:translateX(-16px)}"),clip="sn128_"+(++N119);
 let stripes="";for(let x=40;x<=290;x+=16)stripes+=`<path d="M${x} ${cy-10}l8 20" stroke="var(--fa)" stroke-width="2" opacity=".5"/>`;
 let g=`<defs><clipPath id="${clip}"><path d="M40 ${cy-10}H120C135 ${cy-10} 140 ${cy-6} 150 ${cy-6}C160 ${cy-6} 165 ${cy-10} 180 ${cy-10}H260V${cy+10}H180C165 ${cy+10} 160 ${cy+6} 150 ${cy+6}C140 ${cy+6} 135 ${cy+10} 120 ${cy+10}H40Z"/></clipPath></defs>`;
 g+=`<rect x="14" y="${cy-18}" width="26" height="36" rx="4" fill="var(--s3)" stroke="var(--fa)"/><rect x="260" y="${cy-18}" width="26" height="36" rx="4" fill="var(--s3)" stroke="var(--fa)"/>`;
 g+=`<g clip-path="url(#${clip})"><rect x="40" y="${cy-10}" width="220" height="20" fill="color-mix(in srgb,var(--tx) 28%,var(--s2))"/><g class="m119" style="animation:${K.nm} .9s linear ${ph122(.9).toFixed(2)}s infinite">${stripes}</g></g>`;
 g+=`<path d="M40 ${cy-10}H120C135 ${cy-10} 140 ${cy-6} 150 ${cy-6}C160 ${cy-6} 165 ${cy-10} 180 ${cy-10}H260M40 ${cy+10}H120C135 ${cy+10} 140 ${cy+6} 150 ${cy+6}C160 ${cy+6} 165 ${cy+10} 180 ${cy+10}H260" stroke="var(--tx)" stroke-width="1.1" fill="none"/>`;
 if(!inf)g+=`<path d="M150 ${cy-6}l-2 4l3 3l-1 3" stroke="var(--bad)" stroke-width="1.8" fill="none"/>`;
 const wl=6+22*Math.min(1,Sa/800);[100,200].forEach(x=>{g+=`<path d="M${x} ${cy+10}V${cy+20}" stroke="var(--fa)"/><rect x="${x-wl/2}" y="${cy+20}" width="${wl}" height="${wl*.7}" rx="2" fill="var(--blue)" opacity=".7"/>`});
 g+=H85.t(150,12,`stress amplitude ${Sa} MPa · endurance limit ${f119(Se,0)} MPa`,"middle","var(--mu)",9.5);
 /* b396: an amplitude at or above the ultimate strength is past the S-N line's range: the first load cycle already reaches the
    strength, so the model predicts a break on the first load (it said "fails after about 10 cycles" at 800 MPa on a 600 MPa steel) */
 const life=Math.pow(10,lg);g+=H85.t(150,cy+48,Sa>=Su?"ultimate strength reached: breaks on the first load":inf?"below the endurance limit: it spins forever":`crack at the neck, fails after ≈ ${life>=1e6?f119(life/1e6,1)+" million":(Math.round(life/100)*100).toLocaleString("en-US")} cycles`,"middle",inf?"var(--ok)":"var(--bad)",10.5);
 return {g,h:cy+56,css:K.css}};

/* ---------- 2. ADC: one example voltage ---------- */
PIC121["x:elec-mcu-3"]=function(v){const n=Math.round(+v.n),Vr=+v.Vr,Vin=Math.min(1,Vr*.999),N=Math.pow(2,n),code=Math.min(N-1,Math.floor(Vin/Vr*N)),back=code*Vr/N,bits=code.toString(2).padStart(n,"0");
 let g=H85.t(8,30,`${f119(Vin,2)} V in`,"start","var(--blue)",11)+H85.a(70,26,98,26,"var(--mu)",1.6)+`<rect x="100" y="12" width="40" height="28" rx="4" fill="var(--s3)" stroke="var(--fa)"/>`+H85.t(120,30,"ADC","middle","var(--tx)",10);
 const bw=Math.min(14,140/n),x0=150;bits.split("").forEach((b,i)=>{const x=x0+i*(bw+2),on=b=="1";g+=`<rect x="${x.toFixed(1)}" y="17" width="${bw.toFixed(1)}" height="18" rx="3" fill="${on?"var(--orange)":"var(--s2)"}" stroke="${on?"var(--orange)":"var(--line)"}"/>`+(bw>=11?H85.t(x+bw/2,30,b,"middle",on?"var(--bg)":"var(--mu)",9):"")});
 g+=H85.t(x0,52,`code ${code} of ${N-1}`,"start","var(--orange)",10)+H85.t(8,74,`reads back ${f119(back,3)} V · error ${f119((Vin-back)*1000,1)} mV (step ${f119(Vr/N*1000,1)} mV)`,"start","var(--mu)",9.5);
 return {g,h:82}};

/* ---------- 3. derivative: pure vs filtered on noisy data ---------- */
PIC121["x:ctrl-pid-2"]=function(v){const Kd=+v.Kd,wf=+v.wf,w1=2,wn=3000,an=.02,dp=(w)=>Kd*w,df=w=>Kd*w/Math.sqrt(1+(w/wf)**2);
 const sig=(t,g)=>g(w1)*Math.cos(w1*t)+an*g(wn)*Math.cos(wn*t+.7),T=Math.PI,N=360,mx=Math.max(1e-9,dp(w1)+an*dp(wn));
 const tr=(g,y0,c)=>{let p="";for(let i=0;i<=N;i++){const t=T*i/N;p+=(i?"L":"M")+(30+260*i/N).toFixed(1)+" "+(y0-20*sig(t,g)/mx).toFixed(1)}return `<path d="${p}" stroke="${c}" stroke-width="1.3" fill="none"/>`};
 let g=`<path d="M30 30H290M30 82H290" stroke="var(--line)"/>`+tr(dp,30,"var(--bad)")+tr(df,82,"var(--ok)");
 g+=H85.t(30,8,`pure derivative: noise ×${f119(dp(wn)*an/dp(w1),1)} the signal`,"start","var(--bad)",9.5)+H85.t(30,60,`filtered at ${wf} rad/s: noise ×${f119(df(wn)*an/df(w1),2)}`,"start","var(--ok)",9.5);
 g+=H85.t(290,112,"same measurement: slow trend + 2% fast noise","end","var(--mu)",8.5);
 return {g,h:118}};

/* ---------- 4. Routh: poles on the s-plane ---------- */
function roots128(K){/* real root of s³+6s²+5s+K by bisection on [-8,0), then the quadratic */let a=-8,b=0;for(let i=0;i<80;i++){const m=(a+b)/2,f=x=>x*x*x+6*x*x+5*x+K;if(f(a)*f(m)<=0)b=m;else a=m}
 const r=(a+b)/2,B=6+r,C=5+r*B,D=B*B-4*C;return D>=0?[[r,0],[(-B+Math.sqrt(D))/2,0],[(-B-Math.sqrt(D))/2,0]]:[[r,0],[-B/2,Math.sqrt(-D)/2],[-B/2,-Math.sqrt(-D)/2]]}
PIC121.ctRouth=function(v){const K=+v.kg,X=s=>190+s*24,Y=w=>58-w*16;
 let g=`<rect x="${X(0)}" y="4" width="${300-X(0)}" height="108" fill="var(--bad)" opacity=".08"/><rect x="0" y="4" width="${X(0)}" height="108" fill="var(--ok)" opacity=".06"/>`;
 g+=`<path d="M4 ${Y(0)}H296M${X(0)} 4V112" stroke="var(--fa)" stroke-width="1"/>`+H85.t(X(0)+4,12,"jω","start","var(--mu)",9)+H85.t(294,Y(0)-4,"σ","end","var(--mu)",9);
 let loc="";for(let k=1;k<=40;k+=.5)roots128(k).forEach(([s,w])=>{loc+=`<circle cx="${X(s).toFixed(1)}" cy="${Y(w).toFixed(1)}" r="1" fill="var(--mu)" opacity=".45"/>`});g+=loc;
 [[0,Math.sqrt(5)],[0,-Math.sqrt(5)]].forEach(([s,w])=>{g+=`<circle cx="${X(s)}" cy="${Y(w).toFixed(1)}" r="4" fill="none" stroke="var(--orange)" stroke-width="1.2" stroke-dasharray="2 1.5"/>`});
 const P=roots128(K),uns=K>30;P.forEach(([s,w])=>{const x=X(s),y=Y(w);g+=`<path d="M${x-5} ${y-5}l10 10m0 -10l-10 10" stroke="${uns&&s>-1e-6?"var(--bad)":"var(--blue)"}" stroke-width="2.4"/>`});
 g+=H85.t(8,16,"stable side","start","var(--ok)",9)+H85.t(296,108,"unstable side","end","var(--bad)",9)+H85.t(X(0)+8,Y(Math.sqrt(5))-6,"K = 30 crossing","start","var(--orange)",9);
 g+=H85.t(8,108,`K = ${K}: ${K<30?"all poles left":K==30?"on the axis: rings forever":"two poles right: grows"}`,"start",K<30?"var(--ok)":K==30?"var(--orange)":"var(--bad)",10);
 return {g,h:118}};

/* ---------- 5. quadcopter altitude ---------- */
PIC121.ctQuadAlt=function(v){const md=Math.round(+v.md||0),kp=+v.kp,kd=+v.kd,ki=md==2?+v.ki:0,m=1.2,gr=9.81,ff=md>=1?m*gr:0,D=7;
 let z=0,zd=0,I=0;const dt=.002,pts=[];for(let i=0;i<=5000;i++){if(i%125==0)pts.push(z);const e=1-z;I+=e*dt;const u=kp*e-kd*zd+ki*I+ff,za=(u-m*gr)/m;zd+=za*dt;z+=zd*dt;if(z<0&&zd<0){z=0;zd=0}}
 const zs=pts[pts.length-1],H=86,Y=zz=>100-Math.max(-.1,Math.min(1.5,zz))/1.5*H,fr=pts.map((zz,i)=>`${(i/(pts.length-1)*80).toFixed(2)}%{transform:translateY(${(Y(zz)-100).toFixed(1)}px)}`).join("")+`90%{transform:translateY(${(Y(zs)-100).toFixed(1)}px)}100%{transform:translateY(0px)}`;
 const K=K122(fr),Kp=K122("from{transform:scaleX(1)}50%{transform:scaleX(.25)}to{transform:scaleX(1)}"),cx=90;
 const prop=x=>`<ellipse class="m119" cx="${x}" cy="-8" rx="13" ry="2" fill="var(--mu)" opacity=".6" style="transform-box:fill-box;transform-origin:center;animation:${Kp.nm} .25s linear infinite"/>`;
 let g=`<path d="M20 100H280" stroke="var(--fa)" stroke-width="2"/><path d="M20 ${Y(1)}H280" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="5 4"/>`+H85.t(276,Y(1)-5,"target 1 m","end","var(--ok)",9.5);
 g+=`<path d="M150 ${Y(zs).toFixed(1)}H270" stroke="var(--orange)" stroke-width="1.2" stroke-dasharray="2 3"/>`;
 if(Math.abs(1-zs)>.01)g+=H85.a(262,Y(zs),262,Y(1)+2,"var(--orange)",1.4)+H85.t(256,(Y(zs)+Y(1))/2+4,`offset ${f119((1-zs)*100,0)} cm`,"end","var(--orange)",9.5);
 g+=`<g class="m119" style="transform:translateY(${(Y(zs)-100).toFixed(1)}px);animation:${K.nm} ${D}s ease-in-out ${ph122(D).toFixed(2)}s infinite"><g transform="translate(${cx} 100)"><rect x="-16" y="-10" width="32" height="8" rx="3" fill="var(--s3)" stroke="var(--tx)"/><path d="M-26 -8H26" stroke="var(--tx)" stroke-width="2"/>${prop(-26)}${prop(26)}<path d="M-8 -2l-4 6M8 -2l4 6" stroke="var(--fa)" stroke-width="1.4"/></g></g>`;
 g+=H85.t(150,14,["PD: gravity drags it below the target","PD + feedforward: gravity cancelled","PID: the integral works off the offset"][md],"middle","var(--mu)",9.5);
 return {g,h:108,css:K.css+Kp.css}};

/* ---------- 6. (retries: dropped, the demo already draws the two sequences) ---------- */

/* ---------- 7. r²: explained vs residual ---------- */
PIC121.cmR2=function(v,r){const o=r&&r.out||{},vals=Object.values(o).map(s=>parseFloat(String(s).replace(/,/g,""))),Sr=vals[0],St=vals[1];if(!(St>0))return null;const r2=Math.max(0,1-Sr/St),W=240,x0=40;
 let g=`<rect x="${x0}" y="10" width="${(W*r2).toFixed(1)}" height="14" rx="3" fill="var(--blue)" opacity=".85"/><rect x="${(x0+W*r2).toFixed(1)}" y="10" width="${(W*(1-r2)).toFixed(1)}" height="14" rx="3" fill="var(--orange)" opacity=".85"/>`;
 g+=H85.t(x0-4,21,"St","end","var(--mu)",9.5)+H85.t(x0,38,`explained ${f119(r2*100,1)}% = r²`,"start","var(--blue)",9.5)+H85.t(x0+W,38,`left over Sr ${f119(Sr/St*100,1)}%`,"end","var(--orange)",9.5);
 return {g,h:44}};

/* ---------- 8. two gauge specs ---------- */
/* b397: a reading past full scale pegs the needle at full scale (as the readouts already assume): the gauges say so */
PIC121.obounds=function(v){const fs=+v.fs,pc=+v.pc,ov=+v.r>fs,rd=Math.min(+v.r,fs),eF=pc/100*fs,eR=pc/100*rd;
 const gauge=(cx,title,e,c)=>{const cy=66,R=40,a=t=>(210-240*Math.max(0,Math.min(1,t)))*Math.PI/180,P=(t,rr)=>[cx+rr*Math.cos(a(t)),cy-rr*Math.sin(a(t))];
  const arc=(t0,t1,rr,col,w,op)=>{const [x0,y0]=P(t0,rr),[x1,y1]=P(t1,rr);return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${rr} ${rr} 0 ${(t1-t0)*240>180?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${col}" stroke-width="${w}" fill="none" opacity="${op||1}"/>`};
  let s=arc(0,1,R,"var(--fa)",3)+(ov?"":arc((rd-e)/fs,(rd+e)/fs,R-6,c,9,.55));const [nx,ny]=P(rd/fs,R-10);
  s+=`<path d="M${cx} ${cy}L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="var(--tx)" stroke-width="2" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="var(--tx)"/>`;
  s+=H85.t(cx,12,title,"middle",c,9.5)+H85.t(cx,cy+28,ov?"over range":`${rd} ± ${f119(e,e<10?2:1)} kPa`,"middle",ov?"var(--bad)":"var(--tx)",10)+H85.t(cx,cy+42,ov?"no valid reading":`± ${f119(e/rd*100,1)}% of this reading`,"middle",ov?"var(--bad)":"var(--mu)",9);return s};
 return {g:gauge(78,`± ${pc}% of full scale`,eF,"var(--orange)")+gauge(222,`± ${pc}% of reading`,eR,"var(--blue)"),h:116}};

LD121.push("mat-basics-4","elec-mcu-3","ctrl-pid-2","ctrl-exam-1","ctrl-exam-3","numm-reg-1","req-lang-6");
inst121();
try{[
 {b:"b128",k:"sn128",t:"Fatigue test bar",c:"S-N demo: spinning test bar; above the endurance limit it cracks and says the cycles, below it spins forever.",go:["lab","mat-basics-4"]},
 {b:"b128",k:"adc128",t:"ADC bits",c:"ADC demo: 1.00 V becomes a code lit as bits and reads back with an error; add bits and the error shrinks.",go:["lab","elec-mcu-3"]},
 {b:"b128",k:"dd128",t:"Noisy derivative",c:"Derivative filter: the pure derivative is mostly noise, the filtered one shows the trend.",go:["lab","ctrl-pid-2"]},
 {b:"b128",k:"rt128",t:"Poles crossing",c:"Routh demo: s-plane poles; past K = 30 two cross to the right.",go:["lab","ctrl-exam-1"]},
 {b:"b128",k:"qa128",t:"Quadcopter offset",c:"Altitude demo: drone flies the step response; PD sits low, feedforward or PID reach 1 m.",go:["lab","ctrl-exam-3"]},
 {b:"b128",k:"r2_128",t:"r² bar",c:"r² demo: bar of explained vs left over.",go:["lab","numm-reg-1"]},
 {b:"b128",k:"gb128",t:"Gauge accuracy bands",c:"% of reading vs % of full scale: two gauges with their error bands; lower the reading.",go:["lab","req-lang-6"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
