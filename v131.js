/* ===== v131 (2026-11-28): thermal, structural and flow demos get the real thing: a nozzle, heat squeezing through a bottleneck, a truss, a buckling column, machines on isolation mounts, pipe pressure drop, a dye streak turning turbulent =====
   Seth: "Please produce more visuals for the app." Seven more demos that were only a plot (audit after b130).
   Pictures above the existing plots via PIC121; plots, sliders and readouts unchanged; formulas are the demos' own.
   1. mech-thermodynamics-3 nozzle: a converging nozzle; particles enter at V1 and leave at V2 = √(V1² + 2Δh), the
      gas colour shifting from hot to cool as enthalpy turns into speed.
   2. mech-heat-transfer-4 bottleneck: the chip, the contact resistance as a neck, then two paths to the 25 °C air,
      each as wide as its conductance and carrying its share of the heat (dots); the chip glows with its temperature.
   3. civil-struct-2 truss: two members meeting at the loaded apex at angle θ; each member drawn thicker and redder as
      its force P/(2 sin θ) grows past P; the supports get the horizontal thrust.
   4. civil-struct-3 Euler buckling: the column with its end conditions (K = 0.5 fixed–fixed, 0.7 fixed–pinned, 1
      pinned–pinned, 2 fixed–free), its height ∝ L, bowing gently in that mode under the load, Pcr labelled.
   5. mech-vibration-resonance-3 base isolation: three machines on spring mounts over the same shaking floor, at
      r = 0.5, 1 and 3; each moves by TR(r, ζ) times the floor, so the middle one rocks and the right one stays calm.
   6. mech-fluids-4 pipe pressure drop: the pipe drawn at its diameter, water particles at the mean speed (a little
      jitter once turbulent), and two pressure columns whose gap shows Δp (squeezed scale, labelled).
   7. mech-fluids-re-1 Reynolds: a dye streak in the pipe; laminar it stays a thin line, between 2300 and 4000 it
      wavers, turbulent it breaks up and fills the pipe. */
try{FB.ver="b131"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Thermal, structural and flow demos show the real thing: a nozzle, heat squeezing through a bottleneck, a truss, a buckling column, machines on isolation mounts and a dye streak turning turbulent."]})}catch(e){}

/* ---------- 1. nozzle ---------- */
PIC121.nozzle=function(v){const dh=+v.dh,V1=+v.V1,V2=Math.sqrt(V1*V1+2*dh*1000),sp=V=>Math.max(6,Math.min(260,V/2.6)),cy=54;
 const prof=[[20,30],[90,30],[170,11],[296,11]],G=G119([[0,"var(--orange)",.5],[.3,"var(--orange)",.45],[.6,"var(--blue)",.4],[1,"var(--blue)",.3]],20,296,0,0,1);
 const top=prof.map(([x,h])=>`${x} ${cy-h}`),bot=prof.slice().reverse().map(([x,h])=>`${x} ${cy+h}`);
 let g=`<defs>${G.def}</defs><path d="M${top.slice(0,3).join("L")}L${prof[2][0]} ${cy+prof[2][1]}L${prof[1][0]} ${cy+30}L20 ${cy+30}Z" fill="url(#${G.id})"/><path d="M170 ${cy-11}L296 ${cy-16}V${cy+16}L170 ${cy+11}Z" fill="var(--blue)" opacity=".14"/>`;
 g+=`<path d="M20 ${cy-32}H90L170 ${cy-13}M20 ${cy+32}H90L170 ${cy+13}" stroke="var(--tx)" stroke-width="3" fill="none"/>`;let css="";
 [-.66,-.22,.22,.66].forEach((r,i)=>{const pts=prof.map(([x,h])=>[x,+(cy+r*h).toFixed(1)]),A=along123(pts,[sp(V1),(sp(V1)+sp(V2))/2,sp(V2)],8,1.9,"var(--tx)",i*.27);g+=A.g;css+=A.css});
 g+=H85.t(50,12,`in ${V1} m/s, hot`,"middle","var(--orange)",10)+H85.t(250,12,`out ${f119(V2,0)} m/s, cooler`,"middle","var(--blue)",10)+H85.t(150,cy+48,`${dh} kJ/kg of enthalpy became speed`,"middle","var(--mu)",9.5);
 return {g,h:cy+54,css}};

/* ---------- 2. thermal bottleneck ---------- */
PIC121.bottleneck=function(v){const P=+v.P,Rc=+v.Rc,R1=+v.R1,R2=+v.R2,Rp=R1*R2/(R1+R2),Ts=25+P*(Rc+Rp),Tj=25+P*Rp,q1=P*R2/(R1+R2),q2=P-q1;
 const hot=Math.max(0,Math.min(1,(Ts-30)/70)),w=R=>Math.max(5,Math.min(30,30/R)),neck=Math.max(4,Math.min(26,16/(Rc+.3)));
 let g=`<rect x="110" y="6" width="80" height="22" rx="4" fill="color-mix(in srgb,var(--bad) ${Math.round(hot*85)}%,var(--s3))" stroke="var(--tx)"/>`+H85.t(150,21,`chip ${f119(Ts,1)} °C`,"middle","var(--tx)",10);
 g+=`<rect x="${150-neck/2}" y="28" width="${neck.toFixed(1)}" height="18" fill="var(--orange)" opacity=".55"/>`+H85.t(150+neck/2+6,41,`contact Rc ${Rc}`,"start","var(--orange)",9);
 g+=`<path d="M${150-neck/2} 46H${150+neck/2}" stroke="var(--fa)"/><path d="M150 46L80 62M150 46L220 62" stroke="var(--fa)"/>`;
 g+=`<rect x="${80-w(R1)/2}" y="62" width="${w(R1).toFixed(1)}" height="36" fill="var(--blue)" opacity=".45"/><rect x="${220-w(R2)/2}" y="62" width="${w(R2).toFixed(1)}" height="36" fill="var(--blue)" opacity=".45"/>`;
 g+=H85.t(80-w(R1)/2-6,84,`R1 ${R1}`,"end","var(--blue)",9)+H85.t(220+w(R2)/2+6,84,`R2 ${R2}`,"start","var(--blue)",9);
 g+=`<path d="M30 106H270" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4 3"/>`+H85.t(150,120,"air 25 °C","middle","var(--ok)",9.5);
 let css="";const lane=(pts,q,o)=>{const A=along123(pts,pts.slice(1).map(()=>24),Math.max(1,Math.round(q/2)),2,"var(--orange)",o);css+=A.css;return A.g};
 g+=lane([[150,28],[150,46],[80,62],[80,104]],q1,0)+lane([[150,28],[150,46],[220,62],[220,104]],q2,.5);
 g+=H85.t(80,58,`${f119(q1,1)} W`,"middle","var(--orange)",9)+H85.t(220,58,`${f119(q2,1)} W`,"middle","var(--orange)",9);
 g+=H85.t(296,12,`floor ${f119(25+P*Rc,1)} °C from Rc alone`,"end","var(--mu)",8.5);
 return {g,h:126,css}};

/* ---------- 3. truss ---------- */
PIC121["x:civil-struct-2"]=function(v){const P=+v.P,th=+v.th,a=th*Math.PI/180,F=P/(2*Math.sin(a)),H=P/(2*Math.tan(a)),span=200,half=span/2,ht=Math.min(80,half*Math.tan(a)),cx=150,yb=96,ax=cx,ay=yb-ht;
 const q=Math.min(1,F/(4*P)),col=`color-mix(in srgb,var(--bad) ${Math.round(q*100)}%,var(--blue))`,wd=2+8*q;
 let g=`<path d="M${cx-half} ${yb}L${ax} ${ay.toFixed(1)}L${cx+half} ${yb}" stroke="${col}" stroke-width="${wd.toFixed(1)}" fill="none" stroke-linejoin="round"/>`;
 [cx-half,cx+half].forEach(x=>{g+=`<path d="M${x} ${yb}l-9 12h18z" fill="var(--s3)" stroke="var(--fa)"/><path d="M${x-14} ${yb+12}H${x+14}" stroke="var(--fa)" stroke-width="2"/>`});
 g+=H85.a(ax,ay-34,ax,ay-4,"var(--orange)",2.4)+H85.t(ax+8,ay-22,`P ${P} kN`,"start","var(--orange)",10);
 const L=Math.min(46,10+H/P*14);g+=H85.a(cx-half-4,yb-8,cx-half-4-L,yb-8,"var(--mu)",1.6)+H85.a(cx+half+4,yb-8,cx+half+4+L,yb-8,"var(--mu)",1.6);
 g+=H85.t(cx-half/2-6,yb-ht/2-8,`${f119(F,1)} kN`,"end",col,10.5)+H85.t(cx-half,yb+28,`thrust ${f119(H,1)} kN`,"middle","var(--mu)",9);
 g+=H85.t(cx+half/2+20,yb-ht/2+12,`${th}°`,"start","var(--mu)",9.5);
 return {g,h:yb+34}};

/* ---------- 4. Euler buckling ---------- */
PIC121["x:civil-struct-3"]=function(v){const E=+v.E,I=+v.I,L=+v.L,K=+v.K,Pcr=Math.PI**2*E*1000*I*1e6/Math.pow(K*L*1000,2)/1000;
 const mode=K<.6?"ff":K<.85?"fp":K<1.5?"pp":"fc",names={ff:"fixed–fixed",fp:"fixed–pinned",pp:"pinned–pinned",fc:"fixed–free"},H=30+80*(L-1)/11,x0=80,yb=124,yt=yb-H,A=12;
 const shape=s=>mode=="pp"?Math.sin(Math.PI*s):mode=="ff"?(1-Math.cos(2*Math.PI*s))/2:mode=="fc"?1-Math.cos(Math.PI*s/2):Math.sin(4.49*s)-4.49*s*Math.cos(4.49)*0+(-.217*4.49*s)*0;
 const fp=s=>{/* fixed at bottom (s=0), pinned at top: y = sin(ks) − ks cos(k) − ... approximate with normalized shape */const k=4.4934,y=Math.sin(k*s)-k*s*Math.cos(k)-(Math.sin(k)-k*Math.cos(k))*s;return y},fpm=Math.max(...Array.from({length:51},(_,i)=>Math.abs(fp(i/50))));
 let p="";for(let i=0;i<=40;i++){const s=i/40,d=(mode=="fp"?fp(1-s)/fpm:shape(mode=="fc"?s:s));p+=(i?"L":"M")+(x0+A*d).toFixed(1)+" "+(yb-H*s).toFixed(1)}
 const Kb=K122("0%,100%{transform:scaleX(.35)}50%{transform:scaleX(1)}");
 let g=`<path d="M${x0} ${yb}V${yt}" stroke="var(--fa)" stroke-width="1" stroke-dasharray="3 3"/><g class="m119" style="transform-box:view-box;transform-origin:${x0}px ${yb}px;animation:${Kb.nm} 4s ease-in-out ${ph122(4).toFixed(2)}s infinite"><path d="${p}" stroke="var(--blue)" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
 const fixed=y=>`<rect x="${x0-18}" y="${y-3}" width="36" height="6" fill="var(--fa)"/>`,pin=(y,up)=>`<circle cx="${x0}" cy="${y}" r="3.5" fill="var(--s1)" stroke="var(--tx)"/><path d="M${x0} ${y}l-8 ${up?-12:12}h16z" fill="none" stroke="var(--fa)"/>`;
 g+=(mode=="pp"?pin(yb,false)+pin(yt,true):mode=="ff"?fixed(yb+3)+fixed(yt-3):mode=="fp"?fixed(yb+3)+pin(yt,true):fixed(yb+3));
 g+=H85.a(x0+(mode=="fc"?A:0),yt-30,x0+(mode=="fc"?A:0),yt-6,"var(--orange)",2.4);
 g+=H85.t(130,30,`${names[mode]} (K = ${K})`,"start","var(--tx)",10.5)+H85.t(130,48,`L = ${L} m, effective ${f119(K*L,2)} m`,"start","var(--mu)",9.5)+H85.t(130,68,`buckles at Pcr = ${Pcr>=1000?f119(Pcr/1000,2)+" MN":f119(Pcr,0)+" kN"}`,"start","var(--orange)",10.5);
 g+=H85.t(130,88,"shape drawn exaggerated","start","var(--mu)",8.5);
 return {g,h:yb+10,css:Kb.css}};

/* ---------- 5. base isolation ---------- */
PIC121["x:mech-vibration-resonance-3"]=function(v){const z=+v.z,TR=r=>Math.sqrt((1+(2*z*r)**2)/((1-r*r)**2+(2*z*r)**2));let g="",css="";
 [[.5,50,"below: follows"],[1,150,"at resonance"],[3,250,"above: isolated"]].forEach(([r,cx,lab])=>{const per=1.6/r,a0=4,am=Math.min(16,a0*TR(r)),ph=ph122(per).toFixed(2);
  const Kf=K122(`0%,100%{transform:translateY(${a0}px)}50%{transform:translateY(${-a0}px)}`),Km=K122(`0%,100%{transform:translateY(${am.toFixed(2)}px)}50%{transform:translateY(${(-am).toFixed(2)}px)}`),lag=r<1?0:r==1?per/4:per/2;css+=Kf.css+Km.css;
  const sp=`M${cx} 74`+Array.from({length:6},(_,i)=>`L${cx+(i%2?-6:6)} ${78+i*3.4}`).join("")+`L${cx} 98`;
  g+=`<g class="m119" style="animation:${Kf.nm} ${per.toFixed(2)}s ease-in-out ${ph}s infinite"><rect x="${cx-34}" y="98" width="68" height="8" fill="var(--fa)"/><path d="${sp}" stroke="var(--blue)" stroke-width="1.6" fill="none"/></g>`;
  g+=`<g class="m119" style="animation:${Km.nm} ${per.toFixed(2)}s ease-in-out ${(+ph-lag).toFixed(2)}s infinite"><rect x="${cx-22}" y="48" width="44" height="26" rx="4" fill="color-mix(in srgb,var(--orange) ${r==1?60:30}%,var(--s2))" stroke="var(--tx)"/><circle cx="${cx}" cy="61" r="6" fill="var(--s1)" stroke="var(--fa)"/></g>`;
  g+=H85.t(cx,22,`r = ${r}`,"middle","var(--tx)",10)+H85.t(cx,36,lab,"middle",r==1?"var(--bad)":r>1.5?"var(--ok)":"var(--mu)",9)+H85.t(cx,124,`TR ${f119(TR(r),2)}`,"middle",TR(r)>1?"var(--bad)":"var(--ok)",10)});
 g+=H85.t(150,138,"same floor shake; r = forcing ÷ natural freq.","middle","var(--mu)",8.5);
 return {g,h:144,css}};

/* ---------- 6. pipe pressure drop ---------- */
PIC121["x:mech-fluids-4"]=function(v){const Q=+v.Q,D=+v.D,L=+v.L,V=4*Q/1000/(Math.PI*D*D/1e6),Re=V*D*1000,f=Math.max(64/Re,.316*Math.pow(Re,-.25)),dp=f*L/(D/1000)*500*V*V/1000,turb=Re>4000,cy=64,h=4+20*(D-10)/90;
 let g=`<rect x="40" y="${(cy-h-3).toFixed(1)}" width="230" height="${(2*h+6).toFixed(1)}" rx="3" fill="var(--blue)" opacity=".16"/><path d="M40 ${(cy-h-3).toFixed(1)}H270M40 ${(cy+h+3).toFixed(1)}H270" stroke="var(--tx)" stroke-width="2.4"/>`;let css="";
 const lanes=Math.max(1,Math.min(4,Math.round(h/5)));for(let i=0;i<lanes;i++){const y=cy+(lanes>1?(-h+2+(2*h-4)*i/(lanes-1)):0),pts=[];for(let x=40;x<=270;x+=23)pts.push([x,+(y+(turb?((x*7+i*13)%5-2)*Math.min(1.6,h/6):0)).toFixed(1)]);
  const A=along123(pts,pts.slice(1).map(()=>Math.max(6,Math.min(220,V*45))),7,1.8,"var(--tx)",i*.3);g+=A.g;css+=A.css}
 const room=cy-h-8,sq=d=>Math.min(room-4,(room-4)*Math.log10(1+d)/Math.log10(1+500)),hA=room,hB=hA-sq(dp);
 [[60,hA],[250,Math.max(4,hB)]].forEach(([x,lv])=>{g+=`<rect x="${x-4}" y="2" width="8" height="${(cy-h-3).toFixed(1)}" rx="3" fill="var(--s2)" stroke="var(--fa)"/><rect x="${x-3}" y="${(cy-h-3-lv).toFixed(1)}" width="6" height="${lv.toFixed(1)}" fill="var(--blue)" opacity=".75"/>`});
 g+=H85.t(155,10,`Δp ${dp>=100?f119(dp,0):f119(dp,2)} kPa over ${L} m (columns squeezed)`,"middle","var(--orange)",9.5);
 g+=H85.t(155,cy+h+20,`D ${D} mm · ${f119(V,2)} m/s · Re ${f119(Re,0)} · ${turb?"turbulent":Re>2300?"transitional":"laminar"}`,"middle",turb?"var(--bad)":"var(--ok)",9.5);
 return {g,h:cy+h+26,css}};

/* ---------- 7. Reynolds: dye streak ---------- */
PIC121["x:mech-fluids-re-1"]=function(v){const V=+v.V,D=+v.D,nu=+v.nu,Re=V*1000*D/nu,cy=46,h=24,D2=6;let g=`<rect x="10" y="${cy-h-3}" width="280" height="${2*h+6}" rx="3" fill="var(--blue)" opacity=".12"/><path d="M10 ${cy-h-3}H290M10 ${cy+h+3}H290" stroke="var(--tx)" stroke-width="2.4"/>`,css="";
 const reg=Re<2300?0:Re<4000?1:2,amp=[0,4,14][reg];g+=`<path d="M10 ${cy}h8" stroke="var(--fa)" stroke-width="3"/>`;
 const streak=(yo,c,w,seed)=>{let p=`M18 ${cy+yo}`;for(let x=24;x<=290;x+=6){const t=(x-18)/272,wv=reg==0?0:amp*t*(Math.sin(x/(reg==1?18:7)+seed)+(reg==2?.6*Math.sin(x/3.1+seed*2):0));p+=`L${x} ${(cy+yo+Math.max(-h+2,Math.min(h-2,wv))).toFixed(1)}`}return p};
 const K=K122(`0%{transform:translateX(0)}100%{transform:translateX(${reg==0?0:-12}px)}`),Ko=K122("0%,100%{opacity:.9}50%{opacity:.6}");css+=K.css+Ko.css;
 if(reg<2)g+=`<path class="m119" d="${streak(0,"",1,0)}" stroke="var(--bad)" stroke-width="2" fill="none" style="animation:${K.nm} ${D2}s ease-in-out ${ph122(D2).toFixed(2)}s infinite alternate"/>`;
 else for(let i=0;i<5;i++)g+=`<path class="m119" d="${streak((i-2)*3,"",1,i*1.7)}" stroke="var(--bad)" stroke-width="${2-i*.2}" fill="none" opacity=".55" style="animation:${K.nm} ${(D2/2+i*.4).toFixed(1)}s ease-in-out ${(ph122(D2)-i).toFixed(2)}s infinite alternate,${Ko.nm} 3s ease-in-out infinite"/>`;
 g+=H85.t(150,cy+h+20,`Re ${f119(Re,0)}: ${["laminar, the dye stays a line","transitional, the dye wavers","turbulent, the dye breaks up"][reg]}`,"middle",["var(--ok)","var(--orange)","var(--bad)"][reg],10.5);
 return {g,h:cy+h+26,css}};

LD121.push("mech-thermodynamics-3","mech-heat-transfer-4","civil-struct-2","civil-struct-3","mech-vibration-resonance-3","mech-fluids-4","mech-fluids-re-1");
inst121();
try{[
 {b:"b131",k:"nz131",t:"Nozzle flow",c:"Nozzle demo: particles speed up and cool through the nozzle as enthalpy becomes speed.",go:["lab","mech-thermodynamics-3"]},
 {b:"b131",k:"bn131",t:"Heat bottleneck",c:"Cooling bottleneck: heat through the contact neck splits into two paths; raise Rc and the chip glows.",go:["lab","mech-heat-transfer-4"]},
 {b:"b131",k:"tr131",t:"Truss members",c:"Shallow truss: flatten the angle and the members thicken and redden.",go:["lab","civil-struct-2"]},
 {b:"b131",k:"bk131",t:"Buckling column",c:"Euler buckling: column bows in its mode; try K = 0.5, 0.7, 1, 2.",go:["lab","civil-struct-3"]},
 {b:"b131",k:"is131",t:"Isolation mounts",c:"Base isolation: three machines on mounts; the resonant one rocks, the r = 3 one stays still.",go:["lab","mech-vibration-resonance-3"]},
 {b:"b131",k:"pd131",t:"Pipe pressure columns",c:"Pipe drop: shrink D and the columns spread and flow turns turbulent.",go:["lab","mech-fluids-4"]},
 {b:"b131",k:"re131",t:"Dye streak",c:"Reynolds: the dye stays a line, wavers, then breaks up as Re passes 2300 and 4000.",go:["lab","mech-fluids-re-1"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
