/* ===== v133 (2026-11-28): manufacturing and board demos get the real thing: a mold cycling, a wall cooling, a press holding a mold shut, a bend stretching its outside, a press brake, a printer laying layers, a printed bar loaded at an angle, an RC filter's tones, a trace heating =====
   Seth: "Please produce more visuals for the app." Nine more demos that were only a plot. Pictures above the
   existing plots via PIC121; formulas are the demos' own.
   1. mfg-injection-molding-1: the mold with its n cavities closing, filling, opening and dropping parts, one cycle per
      loop (time scaled), parts per hour labelled.
   2. -2: a section through the wall between two mold plates with cooling channels; the plastic cools from the skin
      in, the core last; loop length follows C·s².
   3. -3: the press holding the mold shut against the cavity pressure; past the press capacity the mold parts and
      plastic flashes out of the split line.
   4. mfg-sheet-1: the bend in section, the outside fibre stretched by 1/(2R/t + 1); past the elongation limit it shows
      cracks.
   5. mfg-sheet-4: a press brake from the front, bend length L, the force against the brake's capacity.
   6. mfg-additive-1: a nozzle laying the part layer by layer (lines drawn to the layer height, up to 60), with the
      layer count and build time.
   7. mfg-additive-3: a printed bar with its layer lines, pulled at the chosen angle to them; near 90° it fails along
      a layer line.
   8. elec3 RC low-pass: the circuit and three test tones (fc/10, fc, 10·fc) in and out: passed, −3 dB and 45° late,
      cut to a tenth.
   9. design2 PCB trace: a trace of width w carrying I (moving dots), glowing with its temperature rise. */
try{FB.ver="b133"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Manufacturing demos show the process: a mold cycling and cooling, a press holding it shut, a bend stretching, a press brake, a printer laying layers, plus an RC filter's tones and a PCB trace heating up."]})}catch(e){}

/* ---------- 1. molding cycle ---------- */
PIC121["x:mfg-injection-molding-1"]=function(v){const n=Math.round(+v.n),t=+v.t,D=Math.max(2,t/6),pph=3600/t*n,cols=Math.min(4,n),rows=Math.ceil(n/cols),cw=14,ch=10,ph=ph122(D).toFixed(2);
 const Kl=K122("0%,10%{transform:translateX(-22px)}25%,70%{transform:translateX(0)}85%,100%{transform:translateX(-22px)}"),Kf=K122("0%,25%{opacity:0}40%,72%{opacity:1}80%,100%{opacity:0}"),Kd=K122("0%,75%{transform:translateY(0);opacity:0}78%{opacity:1}100%{transform:translateY(34px);opacity:0}");
 const cav=(x0,y0,f)=>{let s="";for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols);s+=`<rect x="${x0+c*(cw+4)}" y="${y0+r*(ch+4)}" width="${cw}" height="${ch}" rx="2" fill="${f}"/>`}return s};
 const W=cols*(cw+4)+8,H=rows*(ch+4)+8,mx=140,my=12;
 let g=`<rect x="${mx}" y="${my}" width="16" height="${H+12}" fill="var(--fa)"/>`+`<rect x="${mx+18}" y="${my+6}" width="${W}" height="${H}" fill="var(--s3)" stroke="var(--fa)"/>`+cav(mx+22,my+10,"var(--bg)")+`<g class="m119" style="opacity:0;animation:${Kf.nm} ${D}s linear ${ph}s infinite">${cav(mx+22,my+10,"var(--orange)")}</g>`;
 g+=`<g class="m119" style="animation:${Kl.nm} ${D}s ease-in-out ${ph}s infinite"><rect x="${mx-W-2}" y="${my+6}" width="${W}" height="${H}" fill="var(--s3)" stroke="var(--fa)" transform="translate(${W+20} 0)" opacity=".0"/><rect x="${mx-6}" y="${my}" width="10" height="${H+12}" fill="var(--blue)" opacity=".5"/></g>`;
 g+=`<g class="m119" style="opacity:0;animation:${Kd.nm} ${D}s ease-in ${ph}s infinite">${cav(mx+22,my+10+H,"var(--orange)")}</g>`;
 g+=`<path d="M${mx+10} ${my+H+50}H${mx+W+30}V${my+H+64}H${mx+10}Z" fill="none" stroke="var(--fa)"/>`+H85.t(mx+W/2+20,my+H+76,"parts","middle","var(--mu)",8.5);
 g+=H85.t(10,30,`${n} cavit${n>1?"ies":"y"}, ${t} s cycle`,"start","var(--tx)",10.5)+H85.t(10,48,`${f119(pph,0)} parts per hour`,"start","var(--orange)",10.5)+H85.t(10,64,"cycle sped up for the eye","start","var(--mu)",8.5);
 return {g,h:Math.max(90,my+H+80),css:Kl.css+Kf.css+Kd.css}};

/* ---------- 2. wall cooling ---------- */
PIC121["x:mfg-injection-molding-2"]=function(v){const C=+v.C,s=+v.s,tc=C*s*s,D=Math.max(2,Math.min(9,tc/4)),w=Math.max(8,s*18),cx=150,y0=14,h=70,ph=ph122(D).toFixed(2);
 const Kc=K122("0%{opacity:1}100%{opacity:0}"),Ks=K122("0%{opacity:.7}60%,100%{opacity:0}");
 let g=`<rect x="${cx-w/2-46}" y="${y0}" width="46" height="${h}" fill="color-mix(in srgb,var(--tx) 26%,var(--s2))" stroke="var(--fa)"/><rect x="${cx+w/2}" y="${y0}" width="46" height="${h}" fill="color-mix(in srgb,var(--tx) 26%,var(--s2))" stroke="var(--fa)"/>`;
 [y0+18,y0+52].forEach(y=>{g+=`<circle cx="${cx-w/2-24}" cy="${y}" r="7" fill="var(--blue)" opacity=".7"/><circle cx="${cx+w/2+24}" cy="${y}" r="7" fill="var(--blue)" opacity=".7"/>`});
 const G=G119([[0,"var(--blue)"],[.5,"var(--orange)"],[1,"var(--blue)"]],cx-w/2,cx+w/2,0,0,1);
 g+=`<defs>${G.def}</defs><rect x="${cx-w/2}" y="${y0}" width="${w}" height="${h}" fill="color-mix(in srgb,var(--blue) 45%,var(--s2))"/><rect class="m119" x="${cx-w/2}" y="${y0}" width="${w}" height="${h}" fill="url(#${G.id})" style="animation:${Kc.nm} ${D}s ease-in ${ph}s infinite"/>`;
 g+=H85.t(cx,y0+h+14,`${s} mm wall: ${f119(tc,1)} s to cool (${f119((s/2)**2,2)}× a 2 mm wall)`,"middle","var(--tx)",10)+H85.t(cx-w/2-23,y0-3,"mold","middle","var(--mu)",8.5)+H85.t(cx+w/2+23,y0-3,"mold","middle","var(--mu)",8.5);
 return {g,h:y0+h+22,css:Kc.css+Ks.css}};

/* ---------- 3. clamp force ---------- */
PIC121["x:mfg-injection-molding-3"]=function(v){const p=+v.p,A=+v.A,cap=+v.cap,F=p*A/10,flash=F>cap,gap=flash?Math.min(8,2+(F/cap-1)*6):0,cx=110,w=40+90*Math.sqrt(A/500),ym=52;
 let g=`<rect x="${cx-w/2-12}" y="${ym-34-gap/2}" width="${w+24}" height="14" fill="var(--fa)"/><rect x="${cx-w/2-12}" y="${ym+20+gap/2}" width="${w+24}" height="14" fill="var(--fa)"/>`;
 g+=`<rect x="${cx-w/2}" y="${ym-20-gap/2}" width="${w}" height="20" fill="var(--s3)" stroke="var(--tx)"/><rect x="${cx-w/2}" y="${ym+gap/2}" width="${w}" height="20" fill="var(--s3)" stroke="var(--tx)"/><rect x="${cx-w/2+8}" y="${ym-6-gap/2}" width="${w-16}" height="${12+gap}" rx="3" fill="var(--orange)" opacity=".75"/>`;
 if(flash)g+=`<path d="M${cx-w/2} ${ym}h-14M${cx+w/2} ${ym}h14" stroke="var(--bad)" stroke-width="${gap}" stroke-linecap="round"/>`;
 const L=Math.min(30,8+22*Math.min(F,cap)/3000);g+=H85.a(cx,ym-34-gap/2-L-4,cx,ym-36-gap/2,"var(--blue)",2.4)+H85.a(cx,ym+34+gap/2+L+4,cx,ym+36+gap/2,"var(--blue)",2.4);
 g+=H85.t(210,30,`needs ${f119(F,0)} kN`,"start","var(--orange)",10.5)+H85.t(210,48,`press ${cap} kN`,"start","var(--blue)",10.5)+H85.t(210,68,flash?"too little: it flashes":"held shut","start",flash?"var(--bad)":"var(--ok)",10.5);
 return {g,h:ym+34+gap/2+L+10}};

/* ---------- 4. bend strain ---------- */
PIC121["x:mfg-sheet-1"]=function(v){const Rt=+v.Rt,el=+v.el,e=100/(2*Rt+1),crack=e>el,t=12,Ri=Math.max(3,Rt*t),cx=120,cy=24;
 const arc=(r,c,w)=>`<path d="M${cx-80} ${cy+r}H${cx}A${r} ${r} 0 0 0 ${cx+r} ${cy}V${cy-20}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
 const q=Math.min(1,e/Math.max(el,1));let g=`<path d="M${cx-80} ${cy+Ri+t/2}H${cx}A${Ri+t/2} ${Ri+t/2} 0 0 0 ${cx+Ri+t/2} ${cy}V${cy-20}" stroke="color-mix(in srgb,var(--tx) 26%,var(--s2))" stroke-width="${t}" fill="none" transform="translate(0 40)"/>`;
 g=`<g transform="translate(0 40)">`+`<path d="M${cx-80} ${cy+Ri+t/2}H${cx}A${Ri+t/2} ${Ri+t/2} 0 0 0 ${cx+Ri+t/2} ${cy}V${cy-30}" stroke="color-mix(in srgb,var(--tx) 26%,var(--s2))" stroke-width="${t}" fill="none"/>`;
 g+=`<path d="M${cx} ${cy+Ri+t}A${Ri+t} ${Ri+t} 0 0 0 ${cx+Ri+t} ${cy}" stroke="color-mix(in srgb,var(--bad) ${Math.round(q*100)}%,var(--orange))" stroke-width="2.4" fill="none"/><path d="M${cx} ${cy+Ri}A${Ri} ${Ri} 0 0 0 ${cx+Ri} ${cy}" stroke="var(--blue)" stroke-width="2" fill="none"/>`;
 if(crack){const R=Ri+t;for(let k=1;k<=3;k++){const a=k*Math.PI/8,x=cx+R*Math.sin(a),y=cy+R*Math.cos(a);g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(-4*Math.sin(a)).toFixed(1)} ${(-4*Math.cos(a)).toFixed(1)}" stroke="var(--bad)" stroke-width="1.6"/>`}}
 g+=`</g>`;
 g+=H85.t(190,40,`outside stretched ${f119(e,1)}%`,"start",crack?"var(--bad)":"var(--orange)",10.5)+H85.t(190,56,"inside squeezed","start","var(--blue)",9.5)+H85.t(190,74,crack?`over the ${el}% limit: cracks`:`under the ${el}% limit`,"start",crack?"var(--bad)":"var(--ok)",10);
 return {g,h:116}};

/* ---------- 5. press brake ---------- */
PIC121["x:mfg-sheet-4"]=function(v){const L=+v.L,t=+v.t,U=+v.U,Vt=+v.Vt,cap=+v.cap,F=1.33*L*t*t*U/(Vt*t)/1000,over=F>cap,len=40+200*L/3000,cx=150;
 let g=`<rect x="${cx-130}" y="8" width="260" height="22" rx="3" fill="var(--s3)" stroke="var(--fa)"/><path d="M${cx-len/2} 30L${cx} 44L${cx+len/2} 30Z" fill="color-mix(in srgb,var(--blue) 22%,var(--s2))" stroke="var(--blue)"/>`;
 g+=`<rect x="${cx-len/2}" y="44" width="${len}" height="${Math.max(2,t*1.2).toFixed(1)}" fill="var(--orange)" opacity=".85"/><rect x="${cx-130}" y="${46+t*1.2}" width="260" height="18" rx="3" fill="var(--s3)" stroke="var(--fa)"/>`;
 const bw=200,bx=50,by=88,fr=Math.min(1.2,F/cap);g+=`<rect x="${bx}" y="${by}" width="${bw}" height="10" rx="3" fill="var(--s2)" stroke="var(--fa)"/><rect x="${bx}" y="${by}" width="${(bw*Math.min(1,fr)).toFixed(1)}" height="10" rx="3" fill="${over?"var(--bad)":"var(--ok)"}" opacity=".85"/>`;
 g+=H85.t(bx,by-4,`needs ${f119(F,0)} kN of ${cap}`,"start",over?"var(--bad)":"var(--tx)",10)+H85.t(bx+bw,by-4,over?"too big for this brake":"fits","end",over?"var(--bad)":"var(--ok)",9.5)+H85.t(cx,by+24,`${L} mm long, ${t} mm thick`,"middle","var(--mu)",9);
 return {g,h:by+30}};

/* ---------- 6. printer layers ---------- */
PIC121["x:mfg-additive-1"]=function(v){const H=+v.H,lh=+v.lh,tl=+v.tl,N=H/lh,hrs=N*tl/3600,ph=40+60*H/200,bx=70,bw=90,yb=110,lines=Math.min(60,Math.round(N)),D=6;
 const Kx=K122("0%,100%{transform:translateX(0)}50%{transform:translateX(90px)}"),Ky=K122(`0%{transform:translateY(0)}100%{transform:translateY(${-ph}px)}`);
 let g=`<rect x="40" y="${yb}" width="150" height="6" fill="var(--fa)"/><rect x="${bx}" y="${yb-ph}" width="${bw}" height="${ph}" fill="color-mix(in srgb,var(--orange) 40%,var(--s2))"/>`;
 for(let i=1;i<lines;i++)g+=`<path d="M${bx} ${(yb-ph*i/lines).toFixed(1)}h${bw}" stroke="var(--bg)" stroke-width=".7" opacity=".6"/>`;
 g+=`<g class="m119" style="animation:${Ky.nm} ${D*4}s linear ${ph122(D*4).toFixed(2)}s infinite"><g class="m119" style="animation:${Kx.nm} ${D/3}s ease-in-out ${ph122(D/3).toFixed(2)}s infinite"><path d="M${bx-6} ${yb-12}l6 10l6 -10z" fill="var(--tx)"/><rect x="${bx-8}" y="${yb-26}" width="16" height="14" rx="2" fill="var(--s3)" stroke="var(--fa)"/></g></g>`;
 g+=H85.t(200,40,`${f119(N,0)} layers of ${lh} mm`,"start","var(--tx)",10.5)+H85.t(200,58,`${f119(hrs,hrs<10?1:0)} h to build`,"start","var(--orange)",10.5)+H85.t(200,74,lines<N?"layer lines thinned to draw":"","start","var(--mu)",8.5);
 return {g,h:yb+10,css:Kx.css+Ky.css}};

/* ---------- 7. printed bar at an angle ---------- */
PIC121["x:mfg-additive-3"]=function(v){const Sin=+v.Sin,r=+v.r,a=+v.a,S=1/Math.sqrt((Math.cos(a*Math.PI/180)/Sin)**2+(Math.sin(a*Math.PI/180)/(Sin*r/100))**2),q=(Sin-S)/(Sin-Sin*r/100||1),cx=110,cy=56,ra=-a*Math.PI/180;
 const rot=(x,y)=>[cx+x*Math.cos(ra)-y*Math.sin(ra),cy+x*Math.sin(ra)+y*Math.cos(ra)],poly=[[-70,-14],[70,-14],[70,14],[-70,14]].map(p=>rot(...p).map(z=>z.toFixed(1)).join(" ")).join("L"),clip="pr133_"+(++N119);
 let lines="";for(let y=cy-80;y<=cy+80;y+=6)lines+=`<path d="M${cx-90} ${y}H${cx+90}" stroke="var(--bg)" stroke-width="1" opacity=".55"/>`;
 let g=`<defs><clipPath id="${clip}"><path d="M${poly}Z"/></clipPath></defs><path d="M${poly}Z" fill="color-mix(in srgb,var(--orange) 45%,var(--s2))" stroke="var(--tx)"/><g clip-path="url(#${clip})">${lines}</g>`;
 const [ex,ey]=rot(70,0),[fx,fy]=rot(100,0),[bx,by]=rot(-70,0),[gx,gy]=rot(-100,0);g+=H85.a(ex,ey,fx,fy,"var(--bad)",2.4)+H85.a(bx,by,gx,gy,"var(--bad)",2.4);
 g+=H85.t(cx-90,cy+52,"layer lines","start","var(--mu)",8.5);
 g+=H85.t(230,36,`pulled ${a}° to the layers`,"middle","var(--tx)",10)+H85.t(230,54,`${f119(S,1)} MPa`,"middle",q>.6?"var(--bad)":"var(--orange)",11)+H85.t(230,72,a>60?"fails between layers":a<20?"pulls the strands":"in between","middle","var(--mu)",9.5);
 return {g,h:118}};

/* ---------- 8. RC filter tones ---------- */
PIC121.rc=function(v){const R=Math.pow(10,+v.r),C=Math.pow(10,+v.c),fc=1/(2*Math.PI*R*C),fmt=f=>f>=1e6?f119(f/1e6,2)+" MHz":f>=1e3?f119(f/1e3,2)+" kHz":f119(f,1)+" Hz";
 let g=wire123("M10 22H40M78 22H120",2.5)+res123(59,22,0)+`<path d="M100 22V30M90 30H110M90 36H110M100 36V44" stroke="var(--tx)" stroke-width="2"/>`+gnd123(100,46)+H85.t(10,12,"in","start","var(--mu)",9)+H85.t(120,12,"out","end","var(--mu)",9);
 g+=H85.t(66,72,`fc = ${fmt(fc)}`,"middle","var(--orange)",10.5);
 [[.1,"fc/10"],[1,"fc"],[10,"10·fc"]].forEach(([k,lab],i)=>{const y=18+i*30,gain=1/Math.sqrt(1+k*k),phs=-Math.atan(k),x0=150,W=110;let pi="",po="";
  for(let j=0;j<=80;j++){const t=j/80*4*Math.PI;pi+=(j?"L":"M")+(x0+W*j/80).toFixed(1)+" "+(y-10*Math.sin(t)).toFixed(1);po+=(j?"L":"M")+(x0+W*j/80).toFixed(1)+" "+(y-10*gain*Math.sin(t+phs)).toFixed(1)}
  g+=`<path d="${pi}" stroke="var(--mu)" stroke-width="1" fill="none" opacity=".6"/><path d="${po}" stroke="var(--blue)" stroke-width="1.8" fill="none"/>`+H85.t(x0-4,y+4,lab,"end","var(--mu)",9)+H85.t(296,y+4,`×${f119(gain,2)}`,"end",gain>.9?"var(--ok)":gain>.5?"var(--orange)":"var(--bad)",9.5)});
 return {g,h:106}};

/* ---------- 9. PCB trace heating ---------- */
PIC121.trace=function(v){const I=+v.I,w=+v.w,oz=+v.oz,dT=Math.pow(I/(.048*Math.pow(w*1.37*oz,.725)),1/.44),q=Math.max(0,Math.min(1,dT/60)),tw=Math.max(2,Math.min(30,w/10)),cy=40;
 const col=`color-mix(in srgb,var(--bad) ${Math.round(q*100)}%,${CU123})`;let g=`<rect x="6" y="8" width="288" height="64" rx="6" fill="color-mix(in srgb,var(--ok) 22%,var(--s2))" stroke="var(--fa)"/>`;
 if(q>.15)g+=`<rect x="20" y="${cy-tw/2-6}" width="260" height="${tw+12}" rx="6" fill="var(--bad)" opacity="${(q*.35).toFixed(2)}" style="filter:blur(4px)"/>`;
 g+=`<rect x="20" y="${(cy-tw/2).toFixed(1)}" width="260" height="${tw.toFixed(1)}" rx="${Math.min(3,tw/2)}" fill="${col}"/>`;
 const A=along123([[22,cy],[278,cy]],[Math.max(8,Math.min(160,I*14))],10,1.6,"#ffe9c7");g+=A.g;
 g+=`<circle cx="20" cy="${cy}" r="${tw/2+5}" fill="none" stroke="${CU123}" stroke-width="3"/><circle cx="280" cy="${cy}" r="${tw/2+5}" fill="none" stroke="${CU123}" stroke-width="3"/>`;
 g+=H85.t(150,90,`${I} A in a ${w} mil, ${oz} oz trace: +${f119(Math.min(dT,999),dT<10?1:0)} °C`,"middle",q>.6?"var(--bad)":q>.25?"var(--orange)":"var(--ok)",10.5);
 return {g,h:98,css:A.css}};

LD121.push("mfg-injection-molding-1","mfg-injection-molding-2","mfg-injection-molding-3","mfg-sheet-1","mfg-sheet-4","mfg-additive-1","mfg-additive-3","elec3","design2");
inst121();
try{[
 {b:"b133",k:"im1_133",t:"Mold cycling",c:"Cycle time: the mold closes, fills, opens and drops n parts per loop.",go:["lab","mfg-injection-molding-1"]},
 {b:"b133",k:"im2_133",t:"Wall cooling",c:"Cooling time: thicker wall, longer for the orange core to cool.",go:["lab","mfg-injection-molding-2"]},
 {b:"b133",k:"im3_133",t:"Press and flash",c:"Clamp force: raise area or pressure past the press and the mold flashes.",go:["lab","mfg-injection-molding-3"]},
 {b:"b133",k:"sh1_133",t:"Bend strain",c:"Outer-fiber strain: tighten R/t past the limit and the outside cracks.",go:["lab","mfg-sheet-1"]},
 {b:"b133",k:"sh4_133",t:"Press brake force",c:"Brake tonnage: longer, thicker, stronger and the bar fills past capacity.",go:["lab","mfg-sheet-4"]},
 {b:"b133",k:"am1_133",t:"Printer layers",c:"Layer height: nozzle builds the part, more lines with thinner layers.",go:["lab","mfg-additive-1"]},
 {b:"b133",k:"am3_133",t:"Printed bar angle",c:"Strength vs angle: rotate the load across the layer lines.",go:["lab","mfg-additive-3"]},
 {b:"b133",k:"rc133",t:"RC tones",c:"RC filter: three tones in and out at fc/10, fc, 10·fc.",go:["lab","elec3"]},
 {b:"b133",k:"tr133",t:"Hot trace",c:"PCB trace: narrow it or push current and it glows.",go:["lab","design2"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
