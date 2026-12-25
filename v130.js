/* ===== v130 (2026-11-28): maths demos get a real picture where one exists: a coffee cooling, a dish filling to capacity, circles drawing a square wave, tiles adding up to a limit, hops closing in =====
   Seth: "Please produce more visuals for the app." The maths demos from the v119 list that have a natural picture.
   Pictures above the existing plots via PIC121; plots, sliders and readouts unchanged.
   1. diffeq-first-order-1 (deivp, Newton cooling y′ = k(Tₑ − y)): a cup whose coffee colour and steam follow
      y(t) = Tₑ + (y₀ − Tₑ)e^(−kt) on a slow loop, with a thermometer and the room at Tₑ.
   2. diffeq-first-order-2 (logistic): a dish that fills with cells along y(t) = K/(1 + (K/y₀ − 1)e^(−rt)); the dashed
      ring is the capacity K. Starting above K, cells die back to it.
   3. diffeq-pde-1 (fourier): rotating circles (radius 4/(πn) for the odd harmonics up to the chosen N), the tip of the
      last one drawing the partial sum, which is the square wave with its Gibbs overshoot.
   4. calc2-series-1 (c2geo): the terms a, ar, ar², … laid end to end as tiles along a ruler, closing in on a/(1 − r);
      negative r overshoots and comes back; |r| ≥ 1 runs off the ruler.
   5. calc2-series-3 (c2alt): the partial sums of the alternating p-series as hops left and right, each shorter, the
      marker closing in on the limit (ln 2 for p = 1). */
try{FB.ver="b130"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Maths demos with a picture: coffee cooling, a dish of cells filling to capacity, spinning circles drawing a square wave, and series as tiles and hops closing in on their limit."]})}catch(e){}

/* ---------- 1. Newton cooling: coffee cup ---------- */
PIC121.deivp=function(v){const k=+v.k,Te=+v.Te,y0=+v.y0,D=8,T=Math.min(12,5/Math.max(k,.05)),y=t=>Te+(y0-Te)*Math.exp(-k*t);
 const col=T=>{const q=Math.max(0,Math.min(1,(T-10)/80));return `color-mix(in srgb,#c0602a ${Math.round(q*100)}%,#5a7fa8)`};
 const fr=smp126(24,s=>`fill:${col(y(s*T))}`),Kc=K122(fr),Ks=K122(smp126(24,s=>`opacity:${Math.max(0,Math.min(.8,(y(s*T)-Te)/60)).toFixed(2)};transform:translateY(${(-6*((s*12)%1)).toFixed(1)}px)`));
 const Kt=K122(smp126(24,s=>`transform:scaleY(${Math.max(.05,Math.min(1,(y(s*T)-0)/100)).toFixed(3)})`)),an=`${D}s linear ${ph122(D).toFixed(2)}s infinite`,cx=90,cy=60;
 let g=`<rect x="0" y="0" width="300" height="104" fill="${col(Te)}" opacity=".07"/>`;
 [cx-12,cx,cx+12].forEach((x,i)=>{g+=`<path class="m119" d="M${x} ${cy-24}c-5 -6 5 -10 0 -16c-5 -6 5 -10 0 -14" stroke="var(--mu)" stroke-width="1.6" fill="none" style="animation:${Ks.nm} ${an};animation-delay:${(ph122(D)-i*.3).toFixed(2)}s"/>`});
 g+=`<path d="M${cx-26} ${cy-20}H${cx+26}L${cx+22} ${cy+24}C${cx+21} ${cy+30} ${cx+16} ${cy+32} ${cx+10} ${cy+32}H${cx-10}C${cx-16} ${cy+32} ${cx-21} ${cy+30} ${cx-22} ${cy+24}Z" fill="var(--s3)" stroke="var(--tx)" stroke-width="1.2"/><path d="M${cx+26} ${cy-10}C${cx+40} ${cy-10} ${cx+40} ${cy+14} ${cx+23} ${cy+12}" stroke="var(--tx)" stroke-width="3" fill="none"/>`;
 g+=`<ellipse class="m119" cx="${cx}" cy="${cy-14}" rx="23" ry="5" style="fill:${col(y0)};animation:${Kc.nm} ${an}"/>`;
 const tx=200,tt=18,tb=86;g+=`<rect x="${tx-5}" y="${tt}" width="10" height="${tb-tt}" rx="5" fill="var(--s2)" stroke="var(--fa)"/><rect class="m119" x="${tx-3}" y="${tt+2}" width="6" height="${tb-tt-2}" rx="3" fill="var(--bad)" style="transform-box:view-box;transform-origin:${tx}px ${tb}px;animation:${Kt.nm} ${an}"/><circle cx="${tx}" cy="${tb+4}" r="7" fill="var(--bad)"/>`;
 const yt=T=>tb-(tb-tt)*T/100;g+=`<path d="M${tx+8} ${yt(Te).toFixed(1)}H${tx+30}" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="3 2"/>`+H85.t(tx+34,yt(Te)+4,`room ${Te} °C`,"start","var(--ok)",9.5)+H85.t(tx+34,yt(y0)+4,`starts ${y0} °C`,"start","var(--orange)",9.5);
 g+=H85.t(cx,100,`k = ${k}/min: cools toward ${Te} °C`,"middle","var(--mu)",9.5);
 return {g,h:106,css:Kc.css+Ks.css+Kt.css}};

/* ---------- 2. logistic: a dish of cells ---------- */
PIC121.logistic=function(v){const r=+v.r,K=+v.K,y0=+v.y0,D=8,T=Math.min(20,8/Math.max(r,.05)),y=t=>K/(1+(K/y0-1)*Math.exp(-r*t)),M=60,cx=90,cy=56,R=46;
 const yMax=Math.max(K,y0),per=M/Math.max(yMax,1e-9),cells=[];for(let i=0;i<M;i++){const a=i*2.39996,rr=R*.9*Math.sqrt((i+.5)/M);cells.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)])}
 const ringR=R*.9*Math.sqrt(Math.min(1,K/yMax));let g=`<circle cx="${cx}" cy="${cy}" r="${R+4}" fill="color-mix(in srgb,var(--blue) 8%,var(--s2))" stroke="var(--fa)" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="${ringR.toFixed(1)}" fill="none" stroke="var(--orange)" stroke-dasharray="4 3"/>`;
 let css="";const show=i=>{const need=(i+1)/per;/* times the population is above `need` */const fr=smp126(32,s=>`opacity:${y(s*T)>=need?1:0}`);const Kc=K122(fr);css+=Kc.css;return Kc.nm};
 const step=Math.max(1,Math.round(M/40));for(let i=0;i<M;i+=step){const nm=show(i);g+=`<circle class="m119" cx="${cells[i][0].toFixed(1)}" cy="${cells[i][1].toFixed(1)}" r="3.3" fill="var(--ok)" style="opacity:${y(T)>=(i+1)/per?1:0};animation:${nm} ${D}s steps(1,end) ${ph122(D).toFixed(2)}s infinite"/>`}
 g+=H85.t(cx+R+18,cy-10,`capacity K = ${K}`,"start","var(--orange)",10)+H85.t(cx+R+18,cy+6,`start y₀ = ${y0}`,"start","var(--ok)",10)+H85.t(cx+R+18,cy+22,y0>K?"too many: dies back to K":"fills fastest at K/2","start","var(--mu)",9.5);
 return {g,h:110,css}};

/* ---------- 3. Fourier: circles drawing a square wave ---------- */
PIC121.fourier=function(v){const N=Math.max(1,Math.round(+v.N)),ns=[];for(let n=1;n<=2*N-1;n+=2)ns.push(n);const cx=60,cy=56,S=26,D=8;
 let g="",css="",x=cx,y=cy;
 /* nested rotating groups: each circle rides on the tip of the previous one */
 const open=[];ns.forEach((n,i)=>{const r=S*4/(Math.PI*n),K=K122(`from{transform:rotate(0deg)}to{transform:rotate(${-360*(n-(i?ns[i-1]:0))}deg)}`); /* nested: relative speed */css+=K.css;
  open.push(`<g class="m119" style="transform-box:view-box;transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px;animation:${K.nm} ${D}s linear ${ph122(D).toFixed(2)}s infinite"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="var(--blue)" stroke-width="1" opacity="${(.9-i*.08).toFixed(2)}"/><path d="M${x.toFixed(1)} ${y.toFixed(1)}h${r.toFixed(1)}" stroke="var(--blue)" stroke-width="1.2"/>`);x+=r});
 g+=open.join("")+`<circle cx="${x.toFixed(1)}" cy="${y}" r="2.6" fill="var(--orange)"/>`+"</g>".repeat(open.length);
 /* the sum it draws, on the right */
 const X0=150,W=140,sum=t=>ns.reduce((s,n)=>s+4/(Math.PI*n)*Math.sin(n*t),0);let p="";for(let i=0;i<=200;i++){const t=2*Math.PI*i/200;p+=(i?"L":"M")+(X0+W*i/200).toFixed(1)+" "+(cy-S*sum(t)).toFixed(1)}
 g+=`<path d="M${X0} ${cy-S}H${X0+W/2}V${cy+S}H${X0+W}" stroke="var(--mu)" stroke-width="1" stroke-dasharray="3 2" fill="none"/><path d="${p}" stroke="var(--orange)" stroke-width="1.8" fill="none"/>`;
 g+=H85.t(cx,cy+S+26,`${ns.length} circle${ns.length>1?"s":""}: n = ${ns.length<=4?ns.join(", "):"1, 3, …, "+ns[ns.length-1]}`,"middle","var(--blue)",9.5)+H85.t(X0+W/2,cy+S+26,"their tip's height, over one turn","middle","var(--orange)",9);
 return {g,h:cy+S+32,css}};

/* ---------- 4. geometric series: tiles on a ruler ---------- */
PIC121.c2geo=function(v){const a=+v.a,r=+v.r,lim=Math.abs(r)<1?a/(1-r):NaN,pts=[0,a,isFinite(lim)?lim:a*4,a*(1+r)],lo0=Math.min(...pts),hi0=Math.max(...pts),pad=(hi0-lo0)*.12+.2,lo=lo0-pad,hi=hi0+pad,X=s=>30+(s-lo)/(hi-lo)*250,cy=56,mx=hi;
 let g=`<path d="M${X(lo)} ${cy+16}H${X(hi)}" stroke="var(--fa)"/>`;const st=(hi-lo)>12?4:(hi-lo)>6?2:1;for(let t=Math.ceil(lo/st)*st;t<=hi;t+=st)g+=`<path d="M${X(t).toFixed(1)} ${cy+12}V${cy+20}" stroke="var(--fa)"/>`+H85.t(X(t),cy+32,t,"middle","var(--mu)",8.5);
 let s=0,term=a,row=0;for(let i=0;i<24;i++){const s2=s+term,x0=X(Math.min(s,s2)),x1=X(Math.max(s,s2));if(x1>X(hi)+4||x0<X(lo)-4)break;if(Math.abs(term)*250/(hi-lo)<.6)break;
  g+=`<rect x="${x0.toFixed(1)}" y="${cy-8-(term<0?10:0)}" width="${Math.max(.6,x1-x0).toFixed(1)}" height="9" rx="1.5" fill="color-mix(in srgb,var(--blue) ${Math.max(25,100-i*9)}%,var(--orange))" opacity=".9"/>`;s=s2;term*=r}
 if(isFinite(lim))g+=`<path d="M${X(lim).toFixed(1)} ${cy-24}V${cy+20}" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="3 2"/>`+H85.t(X(lim),cy-28,`limit a/(1−r) = ${f119(lim,3)}`,"middle","var(--ok)",9.5);
 g+=H85.t(30,10,Math.abs(r)<1?"each tile is r times the last: they pile up to the limit":"tiles never shrink: the sum runs away","start",Math.abs(r)<1?"var(--mu)":"var(--bad)",9.5);
 return {g,h:cy+38}};

/* ---------- 5. alternating series: hops ---------- */
PIC121.c2alt=function(v){const p=+v.p,N=Math.max(1,Math.round(+v.N)),S=[0];for(let n=1;n<=40;n++)S.push(S[n-1]+Math.pow(-1,n+1)/Math.pow(n,p));
 let L=0;for(let n=1;n<=20000;n++)L+=Math.pow(-1,n+1)/Math.pow(n,p);L+=.5/Math.pow(20001,p);/* b397: + half the next term (the limit sits between S_N and S_N+1): at p = 0.3 the raw S_20000 was 0.025 low */const lo=Math.min(0,...S.slice(0,N+1))-.05,hi=Math.max(1,...S.slice(0,N+1))+.05,X=s=>30+(s-lo)/(hi-lo)*250,cy=56,D=7;
 let g=`<path d="M${X(lo)} ${cy}H${X(hi)}" stroke="var(--fa)"/><path d="M${X(L).toFixed(1)} ${cy-30}V${cy+10}" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="3 2"/>`+H85.t(X(L),cy+22,`limit ${f119(L,4)}`,"middle","var(--ok)",9.5);
 for(let n=1;n<=N;n++){const x0=X(S[n-1]),x1=X(S[n]),h=Math.max(4,22/Math.pow(n,.6));g+=`<path d="M${x0.toFixed(1)} ${cy}Q${((x0+x1)/2).toFixed(1)} ${(cy-h*2).toFixed(1)} ${x1.toFixed(1)} ${cy}" stroke="${n%2?"var(--blue)":"var(--orange)"}" stroke-width="1.2" fill="none" opacity="${(1-n/(N+2)*.6).toFixed(2)}"/>`}
 const fr=S.slice(0,N+1).map((s,i)=>`${(i/(N+1)*90).toFixed(1)}%{transform:translateX(${X(s).toFixed(1)}px)}`).join("")+`100%{transform:translateX(${X(S[N]).toFixed(1)}px)}`,K=K122(fr);
 g+=`<circle class="m119" cy="${cy}" r="5" fill="var(--tx)" style="transform:translateX(${X(S[N]).toFixed(1)}px);animation:${K.nm} ${D}s steps(1,end) ${ph122(D).toFixed(2)}s infinite"/>`;
 g+=H85.t(30,12,`after ${N} terms: ${f119(S[N],4)}, off by ${f119(Math.abs(S[N]-L),4)} < next term ${f119(1/Math.pow(N+1,p),4)}`,"start","var(--mu)",9.5);
 return {g,h:cy+30,css:K.css}};

LD121.push("diffeq-first-order-1","diffeq-first-order-2","diffeq-pde-1","calc2-series-1","calc2-series-3");
inst121();
try{[
 {b:"b130",k:"cf130",t:"Coffee cooling",c:"Slope field demo: a cup cools along the curve, steam fades; raise k and it cools faster.",go:["lab","diffeq-first-order-1"]},
 {b:"b130",k:"lg130",t:"Dish filling",c:"Logistic demo: cells fill the dish up to the K ring; start above K and they die back.",go:["lab","diffeq-first-order-2"]},
 {b:"b130",k:"fo130",t:"Fourier circles",c:"Square wave from sines: spinning circles, their tip draws the sum; add terms.",go:["lab","diffeq-pde-1"]},
 {b:"b130",k:"gs130",t:"Series tiles",c:"Geometric series: tiles pile up to a/(1−r); try r = −0.6 and r = 1.",go:["lab","calc2-series-1"]},
 {b:"b130",k:"al130",t:"Alternating hops",c:"Alternating series: hops shrink and close in on the limit.",go:["lab","calc2-series-3"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
