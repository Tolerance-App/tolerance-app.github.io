/* ===== v134 (2026-11-28): eight more graph-only Lab demos get the real thing: a shaft key in shear, a casting freezing, an unbalanced rotor on a dial gauge, a bolt torqued to preload, a spindle at its rpm cap, a strain-gauge bridge, a 4–20 mA loop, an aircraft after a gust =====
   Seth: "Fix flags and visuals. Find only graph labs and build visuals." flags.html had 0 open flags (326 total, all
   triaged). An audit of every Lab demo (mounted in the Lab, counting gradients, keyframes and filled shapes, then a
   contact sheet looked at by eye) found these engineering demos that were still only a plot. Pictures above the
   existing plots via PIC121; plots, sliders, readouts and formulas are the demos' own.
   1. mech1 (key): the shaft, key and hub end-on, turning; beside it the key side-on between hub and shaft, the
      shear plane dashed, coloured by τ = 2T/(d·w·L).
   2. design4 (cast): a thin wall running into a thick boss inside the sand mold; each section's liquid core shrinks
      to nothing at a time ∝ thickness² (Chvorinov), so the thicker one freezes last and, past 2× thicker, leaves a
      shrinkage void in its centre.
   3. gdt-form-4: a disc whose centre sits e off the shaft axis, turning (spin slowed); a dial indicator plunger on
      the rim moves 2e per turn; the unbalance force arrow m·e·ω² turns with the shaft.
   4. mech-machine-1: the bolted joint in section, the shank coloured by preload / proof load, and a wrench turning
      the nut from above; the threads drawn oiled, dry or rough with K.
   5. cam-feeds-speeds-3: the 10 mm end mill turning (flutes running) and a spindle gauge, red past the limit;
      a dashed needle shows the requested speed when the spindle caps it.
   6. cond-bridge: a cantilever with a strain gauge flexing on a loop, and the Wheatstone bridge with its meter
      needle swinging in step; output Vex·GF·ε/4 with GF = 2.
   7. cond-4-20 (o420): a tank whose level transmitter drives the loop: supply, wires, 250 Ω sense resistor, dots
      moving at a speed set by the current; the transmitter goes red when too few volts are left at 20 mA.
   8. aero-stability-control-1: an airliner pitched by the gust Δα (drawn larger, capped at 16°) with the moment −k·Δα as a curved
      arrow; positive k swings it back toward level, negative k pushes it further, zero leaves it tilted.
   Still only a plot after this batch (natural pictures first): elec-sensors-1/2/3 (scatter, calib, rss),
   design3 (layers), gdt-datums-4, mfg-additive-4 (cost per plate), cad-modeling-2 (hole spacing), ctrl-pid-3/4,
   ctrl-exam-2 (satellite attitude), adc-what/quantization/architectures/enob, logic-timing/cdc, cs1 (growth),
   cs-data-structures-4, code-* plots, ml-learning-3/4, ml-overfitting-validation-1/4, review-types, talk-numbers,
   translated-words, numm-opt-1..4, ctrl-exam-4. Maths courses are left as plots on purpose. */
try{FB.ver="b134"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Eight more Lab demos show the real thing: a key in a turning shaft, a casting freezing, a wobbling rotor on a dial gauge, a bolt being torqued, a spindle at its speed limit, a strain-gauge bridge, a 4–20 mA loop and an airliner after a gust."]})}catch(e){}

const nf134=x=>isFinite(x)?Math.round(x).toLocaleString("en-US"):"—";
const sg134=(x,n)=>isFinite(x)?(+x.toPrecision(n||3)).toLocaleString("en-US",{maximumFractionDigits:6}):"—";
const spin134=(cx,cy,D,rev)=>{const K=K122(`from{transform:rotate(0deg)}to{transform:rotate(${rev?-360:360}deg)}`);
 return {css:K.css,st:`${TO119(cx,cy)}animation:${K.nm} ${D}s linear ${ph122(D).toFixed(2)}s infinite`}};
const MET134="color-mix(in srgb,var(--tx) 30%,var(--s2))",MET134D="color-mix(in srgb,var(--tx) 16%,var(--s2))";

/* ---------- 1. shaft key ---------- */
PIC121.key=function(v){const T=+v.T,d=+v.d,w=+v.w,L=+v.L,tau=2*T*1000/d/(w*L),q=Math.min(1,tau/250),
 kc=`color-mix(in srgb,var(--orange) ${Math.round(q*100)}%,var(--blue))`,cx=58,cy=60,R=14+d*.4,Ro=R+12,kw=Math.max(5,w*1.4),kh=kw*.9,S=spin134(cx,cy,8);
 let g=`<g class="m119" style="${S.st}"><circle cx="${cx}" cy="${cy}" r="${Ro}" fill="${MET134}" stroke="var(--fa)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${MET134D}" stroke="var(--fa)"/>`+
  `<rect x="${(cx-kw/2).toFixed(1)}" y="${(cy-R-kh/2).toFixed(1)}" width="${kw.toFixed(1)}" height="${kh.toFixed(1)}" fill="${kc}" stroke="var(--tx)" stroke-width=".8"/><circle cx="${cx}" cy="${cy}" r="2" fill="var(--fa)"/></g>`;
 const x0=150,Lp=L*1.5,y0=24;
 g+=`<rect x="${x0-8}" y="${y0}" width="${Lp+16}" height="34" fill="${MET134}" stroke="var(--fa)"/><rect x="${x0-8}" y="${y0+34}" width="${Lp+16}" height="34" fill="${MET134D}" stroke="var(--fa)"/>`+
  `<rect x="${x0}" y="${y0+22}" width="${Lp}" height="24" fill="${kc}" stroke="var(--tx)" stroke-width=".8"/><path d="M${x0-4} ${y0+34}h${Lp+8}" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="4 3"/>`;
 const m=x0+Lp/2;g+=H85.a(m-16,y0+11,m+16,y0+11,"var(--tx)",1.6)+H85.a(m+16,y0+57,m-16,y0+57,"var(--tx)",1.6);
 g+=H85.t(x0-12,y0+15,"hub","end","var(--mu)")+H85.t(x0-12,y0+61,"shaft","end","var(--mu)");
 g+=H85.t(x0-8,y0+86,`shear plane ${w}×${L} mm`,"start","var(--bad)")+H85.t(x0-8,y0+102,`τ ${sg134(tau)} MPa`,"start","var(--orange)");
 return {g,h:130,css:S.css}};

/* ---------- 2. casting: which section freezes last ---------- */
PIC121.cast=function(v){const t=+v.t,tw=+v.tw,s=2.2,bt=Math.max(5,t*s),wt=Math.max(5,tw*s),cy=54,bx=230,mx=Math.max(t,tw),D=8,ph=ph122(D).toFixed(2);
 const fb=Math.max(2,80*(t/mx)**2),fw=Math.max(2,80*(tw/mx)**2),wx0=24,wx1=bx-bt/2;
 const Kb=K122(`0%{transform:scale(1)}${fb.toFixed(1)}%,100%{transform:scale(0)}`),Kw=K122(`0%{transform:scale(1,1)}${fw.toFixed(1)}%,100%{transform:scale(1,0)}`),Kv=K122(`0%,${(fb-.5).toFixed(1)}%{opacity:0}${fb.toFixed(1)}%,100%{opacity:1}`);
 const hot=R119([[0,"#ffd27a"],[.6,"var(--orange)"],[1,"color-mix(in srgb,var(--orange) 70%,var(--bad))"]]);
 const H=Math.max(bt,wt);let g=`<defs>${hot.def}</defs><rect x="8" y="${cy-H/2-12}" width="284" height="${H+24}" rx="4" fill="color-mix(in srgb,#c9a66b 30%,var(--s2))"/>`;
 g+=`<rect x="${wx0}" y="${(cy-wt/2).toFixed(1)}" width="${(wx1-wx0).toFixed(1)}" height="${wt.toFixed(1)}" fill="${MET134}"/><rect x="${(bx-bt/2).toFixed(1)}" y="${(cy-bt/2).toFixed(1)}" width="${bt.toFixed(1)}" height="${bt.toFixed(1)}" rx="2" fill="${MET134}"/>`;
 g+=`<rect class="m119" x="${wx0}" y="${(cy-wt/2).toFixed(1)}" width="${(wx1-wx0).toFixed(1)}" height="${wt.toFixed(1)}" fill="var(--orange)" style="${TO119((wx0+wx1)/2,cy)}animation:${Kw.nm} ${D}s ease-in ${ph}s infinite"/>`;
 g+=`<rect class="m119" x="${(bx-bt/2).toFixed(1)}" y="${(cy-bt/2).toFixed(1)}" width="${bt.toFixed(1)}" height="${bt.toFixed(1)}" fill="url(#${hot.id})" style="${TO119(bx,cy)}animation:${Kb.nm} ${D}s ease-in ${ph}s infinite"/>`;
 const vd=t>=2*tw;if(vd)g+=`<ellipse class="m119" cx="${bx}" cy="${cy}" rx="${Math.max(2,bt/9).toFixed(1)}" ry="${Math.max(1.5,bt/12).toFixed(1)}" fill="var(--bg)" style="animation:${Kv.nm} ${D}s linear ${ph}s infinite"/>`;
 const yl=cy+H/2+28,last=t>=tw?"boss":"wall";
 g+=H85.t((wx0+wx1)/2,yl,`wall ${tw} mm${last=="wall"?" · last":""}`,"middle",last=="wall"?"var(--orange)":"var(--mu)")+H85.t(Math.min(bx,262),yl,`boss ${t} mm${last=="boss"?" · last":""}`,"middle",last=="boss"?"var(--orange)":"var(--mu)");
 if(vd)g+=H85.t(150,yl+16,"the boss's last liquid shrinks: a void","middle","var(--bad)");
 return {g,h:yl+(vd?24:8),css:Kb.css+Kw.css+Kv.css}};

/* ---------- 3. runout and unbalance ---------- */
PIC121["x:gdt-form-4"]=function(v){const m=+v.m,off=+v.off,n=+v.n,F=m*off/1000*Math.pow(n*2*Math.PI/60,2),cx=74,cy=58,R=40,ex=Math.max(2,Math.min(14,off*140)),
 D=Math.max(1.5,Math.min(6,3600/n)),S=spin134(cx,cy,D),al=8+30*Math.log10(1+F)/4,ph=ph122(D).toFixed(2);
 const disc=R119([[0,MET134],[.85,MET134D],[1,"var(--fa)"]]);
 let g=`<defs>${disc.def}</defs><g class="m119" style="${S.st}"><circle cx="${cx+ex}" cy="${cy}" r="${R}" fill="url(#${disc.id})" stroke="var(--fa)"/><circle cx="${cx+ex+R-7}" cy="${cy}" r="4" fill="var(--orange)"/>`+
  H85.a(cx,cy,cx+Math.min(R-2,al),cy,"var(--bad)",2.2)+`</g><circle cx="${cx}" cy="${cy}" r="4" fill="var(--tx)"/>`;
 const tip=cx+R+ex,Kp=K122(smp126(24,u=>`transform:translateX(${(ex*(Math.cos(2*Math.PI*u)-1)).toFixed(2)}px)`)),Kn=K122(smp126(24,u=>`transform:rotate(${(40*(Math.cos(2*Math.PI*u)-1)/2).toFixed(2)}deg)`));
 g+=`<g class="m119" style="animation:${Kp.nm} ${D}s linear ${ph}s infinite"><path d="M${tip} ${cy}h22" stroke="var(--tx)" stroke-width="2.4"/><circle cx="${tip+1}" cy="${cy}" r="2" fill="var(--tx)"/></g>`;
 const bx=tip+22,dx=bx+24,dy=cy;g+=`<rect x="${bx}" y="${cy-7}" width="14" height="14" fill="var(--s3)" stroke="var(--fa)"/><circle cx="${dx}" cy="${dy}" r="12" fill="var(--s1)" stroke="var(--fa)"/>`+
  `<path class="m119" d="M${dx} ${dy}V${dy-10}" stroke="var(--orange)" stroke-width="1.6" style="${TO119(dx,dy)}animation:${Kn.nm} ${D}s linear ${ph}s infinite"/>`;
 g+=H85.t(296,30,`runout ${sg134(2*off)} mm`,"end","var(--tx)")+H85.t(296,48,`force ${sg134(F)} N`,"end","var(--bad)")+H85.t(296,92,"offset drawn larger","end","var(--mu)")+H85.t(296,108,"spin slowed down","end","var(--mu)");
 return {g,h:116,css:S.css+Kp.css+Kn.css}};

/* ---------- 4. bolt torque and preload ---------- */
PIC121["x:mech-machine-1"]=function(v){const T=+v.T,d=+v.d,K=+v.K,Fp=+v.Fp,P=T/(K*d/1000)/1000,q=P/Fp,cx=74,bw=6+d*.6,y1=34,y2=86;
 let g=`<rect x="20" y="${y1}" width="108" height="26" fill="${MET134}" stroke="var(--fa)"/><rect x="20" y="${y1+26}" width="108" height="26" fill="${MET134D}" stroke="var(--fa)"/>`;
 g+=`<rect x="${cx-bw/2-1}" y="${y1}" width="${bw+2}" height="52" fill="var(--bg)"/><rect x="${(cx-bw/2).toFixed(1)}" y="${y1-6}" width="${bw.toFixed(1)}" height="${y2-y1+20}" fill="${SC119(q)}"/>`;
 g+=`<rect x="${(cx-bw*.95).toFixed(1)}" y="${y1-14}" width="${(bw*1.9).toFixed(1)}" height="10" rx="1.5" fill="var(--s3)" stroke="var(--fa)"/><rect x="${(cx-bw*.95).toFixed(1)}" y="${y2}" width="${(bw*1.9).toFixed(1)}" height="11" rx="1.5" fill="var(--s3)" stroke="var(--fa)"/>`;
 for(let y=y2+1;y<y2+16;y+=2.5)g+=`<path d="M${(cx-bw/2).toFixed(1)} ${y}l${bw.toFixed(1)} 1.6" stroke="var(--bg)" stroke-width=".8" opacity=".6"/>`;
 if(K<.16)for(let i=0;i<3;i++)g+=`<circle cx="${(cx+bw/2+4+i*3).toFixed(1)}" cy="${y2+15+i*3}" r="1.6" fill="#d8b44a"/>`;
 const al=6+14*Math.min(1.2,q);g+=H85.a(36,y1-6-al,36,y1-3,"var(--blue)",2)+H85.a(36,y2+6+al,36,y2+3,"var(--blue)",2)+H85.a(112,y1-6-al,112,y1-3,"var(--blue)",2)+H85.a(112,y2+6+al,112,y2+3,"var(--blue)",2);
 /* nut from above with a wrench turning it */
 const nx=222,ny=52,D=5,Kw=K122("0%,100%{transform:rotate(-18deg)}50%{transform:rotate(14deg)}"),hx=[...Array(6)].map((_,i)=>[nx+15*Math.cos(i*Math.PI/3),ny+15*Math.sin(i*Math.PI/3)]);
 g+=`<g class="m119" style="${TO119(nx,ny)}animation:${Kw.nm} ${D}s ease-in-out ${ph122(D).toFixed(2)}s infinite"><path d="M${nx+12} ${ny-9}L${nx+64} ${ny-6}A6 6 0 0 1 ${nx+64} ${ny+6}L${nx+12} ${ny+9}Z" fill="${MET134}" stroke="var(--fa)"/>`+
  `<path d="M${hx.map(p=>p.map(c=>c.toFixed(1)).join(" ")).join("L")}Z" fill="var(--s3)" stroke="var(--fa)"/><circle cx="${nx}" cy="${ny}" r="${(bw/2).toFixed(1)}" fill="${SC119(q)}"/></g>`;
 g+=`<path d="M${nx-26} ${ny+18}A32 32 0 0 0 ${nx+10} ${ny+31}" stroke="var(--orange)" stroke-width="1.6" fill="none"/>`+H85.a(nx+4,ny+32,nx+12,ny+30,"var(--orange)",1.6)+H85.t(nx,ny-26,`${T} N·m`,"middle","var(--orange)");
 const th=K<.16?"oiled threads":K>=.28?"rough, dry threads":"plain dry steel";
 g+=H85.t(20,128,`K ${K}: ${th}`,"start","var(--mu)")+H85.t(20,144,`clamps with ${sg134(P)} kN, ${Math.round(q*100)}% of proof`,"start",q>1?"var(--bad)":q>=.75?"var(--orange)":"var(--ok)");
 return {g,h:152,css:Kw.css}};

/* ---------- 5. spindle speed cap ---------- */
PIC121["x:cam-feeds-speeds-3"]=function(v){const tg=+v.target,lim=+v.limit,req=1000*tg/(Math.PI*10),act=Math.min(req,lim),Vc=Math.PI*10*act/1000,cap=req>lim;
 const tx=56,Ds=Math.max(.6,Math.min(3,4800/act)),Kf=K122("from{transform:translateY(0)}to{transform:translateY(12px)}"),cid="c134_"+(++N119);
 let g=`<defs><clipPath id="${cid}"><rect x="${tx-9}" y="58" width="18" height="40" rx="2"/></clipPath></defs>`+
  `<rect x="${tx-26}" y="4" width="52" height="34" rx="5" fill="${MET134}" stroke="var(--fa)"/><rect x="${tx-12}" y="38" width="24" height="10" fill="${MET134D}" stroke="var(--fa)"/><rect x="${tx-7}" y="48" width="14" height="12" fill="${MET134}"/>`+
  `<rect x="${tx-9}" y="58" width="18" height="40" rx="2" fill="${MET134}"/><g clip-path="url(#${cid})"><g class="m119" style="animation:${Kf.nm} ${Ds.toFixed(2)}s linear ${ph122(Ds).toFixed(2)}s infinite">`;
 for(let y=34;y<110;y+=12)g+=`<path d="M${tx-12} ${y}l24 10" stroke="var(--bg)" stroke-width="3" opacity=".7"/>`;
 g+=`</g></g>`+H85.t(tx,116,`edge ${nf134(Vc)} m/min`,"middle","var(--tx)");
 const gx=204,gy=88,R=58,ang=r=>Math.PI*(1-Math.min(1,r/10000)),P=(r,rr)=>[gx+rr*Math.cos(ang(r)),gy-rr*Math.sin(ang(r))];
 const a0=P(lim,R),a1=P(10000,R);
 g+=`<path d="M${gx-R} ${gy}A${R} ${R} 0 0 1 ${gx+R} ${gy}" stroke="var(--fa)" stroke-width="8" fill="none"/><path d="M${a0[0].toFixed(1)} ${a0[1].toFixed(1)}A${R} ${R} 0 0 1 ${a1[0].toFixed(1)} ${a1[1].toFixed(1)}" stroke="var(--bad)" stroke-width="8" fill="none"/>`;
 if(cap){const p=P(req,R-12);g+=H85.l(gx,gy,p[0],p[1],"var(--orange)",1.6,"4 3")}
 const pn=P(act,R-10);g+=H85.l(gx,gy,pn[0],pn[1],"var(--tx)",2.4)+`<circle cx="${gx}" cy="${gy}" r="4" fill="var(--tx)"/>`;
 g+=H85.t(gx-R,gy+14,"0","middle","var(--mu)")+H85.t(gx+R,gy+14,"10k","middle","var(--mu)")+H85.t(gx,gy+20,`${nf134(act)} rev/min`,"middle",cap?"var(--bad)":"var(--tx)");
 if(cap)g+=H85.t(gx,gy+36,`asked ${nf134(req)}: capped`,"middle","var(--orange)");
 return {g,h:cap?132:120,css:Kf.css}};

/* ---------- 6. strain gauge and bridge ---------- */
PIC121["x:cond-bridge"]=function(v){const V=+v.V,s=+v.s,out=V*2*s/4000,D=6,ph=ph122(D).toFixed(2),ang=7*s/3000,na=Math.min(70,out/15*70);
 const Kb=K122(`0%,100%{transform:rotate(0deg)}50%{transform:rotate(${ang.toFixed(2)}deg)}`),Kn=K122(`0%,100%{transform:rotate(-35deg)}50%{transform:rotate(${(na-35).toFixed(2)}deg)}`);
 let g=`<rect x="8" y="22" width="14" height="52" fill="var(--fa)"/><g class="m119" style="${TO119(22,48)}animation:${Kb.nm} ${D}s ease-in-out ${ph}s infinite">`+
  `<rect x="22" y="43" width="128" height="10" fill="${MET134}" stroke="var(--fa)"/><path d="M36 41.5h4l1.5 -2 2 4 2 -4 2 4 2 -4 2 4 2 -4 1.5 2h4" stroke="var(--orange)" stroke-width="1.3" fill="none"/>`+
  H85.a(144,22,144,40,"var(--blue)",2)+`</g>`+H85.t(48,32,"gauge","middle","var(--orange)");
 const bx=228,by=60,r=32,T=[bx,by-r],Rt=[bx+r,by],B=[bx,by+r],Lf=[bx-r,by];
 const res=(a,b,c)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,an=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;return `<rect x="${mx-8}" y="${my-3.5}" width="16" height="7" rx="2" fill="${c}" stroke="var(--tx)" stroke-width=".8" transform="rotate(${an.toFixed(1)} ${mx} ${my})"/>`};
 g+=`<path d="M${T}L${Rt}L${B}L${Lf}Z" stroke="${CU123}" stroke-width="1.6" fill="none"/>`+res(Lf,T,"var(--orange)")+res(T,Rt,"var(--s1)")+res(Rt,B,"var(--s1)")+res(B,Lf,"var(--s1)");
 g+=`<path d="M${Lf[0]} ${by}H${bx-11}M${bx+11} ${by}H${Rt[0]}" stroke="${CU123}" stroke-width="1.4"/><circle cx="${bx}" cy="${by}" r="11" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.2"/>`+
  `<path class="m119" d="M${bx} ${by+5}V${by-8}" stroke="var(--orange)" stroke-width="1.6" style="${TO119(bx,by+5)}animation:${Kn.nm} ${D}s ease-in-out ${ph}s infinite"/>`;
 g+=`<path d="M${bx} ${by-r}V${by-r-6}" stroke="${CU123}" stroke-width="1.4"/>`+H85.t(bx,by-r-10,`+${V} V`,"middle","var(--tx)")+`<path d="M${bx} ${by+r}V${by+r+4}" stroke="${CU123}" stroke-width="1.4"/>`+gnd123(bx,by+r+4);
 g+=H85.t(80,96,`${nf134(s)} µε, flex drawn larger`,"middle","var(--mu)")+H85.t(bx,124,`out ${sg134(out)} mV`,"middle","var(--orange)");
 return {g,h:132,css:Kb.css+Kn.css}};

/* ---------- 7. 4–20 mA loop ---------- */
PIC121.o420=function(v){const p=+v.p,Vs=+v.Vs,Rw=+v.Rw,Vt=+v.Vt,I=4+16*p/100,left=Vs-.02*(Rw+250),bad=left<Vt;
 const ty=30,tb=106,lv=tb-(tb-ty)*p/100;
 let g=`<rect x="14" y="${ty}" width="60" height="${tb-ty}" rx="4" fill="var(--s1)" stroke="var(--fa)"/><rect x="16" y="${lv.toFixed(1)}" width="56" height="${(tb-2-lv).toFixed(1)}" rx="2" fill="color-mix(in srgb,var(--blue) 45%,var(--s2))"/>`+
  `<path d="M44 ${ty}V${ty-6}" stroke="var(--fa)" stroke-width="3"/><rect x="30" y="6" width="28" height="18" rx="3" fill="var(--s3)" stroke="${bad?"var(--bad)":"var(--fa)"}" stroke-width="${bad?2:1}"/>`;
 const loop=[[58,12],[284,12],[284,110],[96,110],[96,20],[58,20]];
 g+=wire123("M"+loop.map(q=>q.join(" ")).join("L"),2.4);
 const A=along123(loop,[I*3,I*3,I*3,I*3,I*3],12,1.7,"#ffe9c7");g+=A.g;
 g+=`<rect x="274" y="44" width="20" height="30" rx="3" fill="var(--s3)" stroke="var(--tx)"/><path d="M279 54h10M284 49v10M279 66h10" stroke="var(--tx)" stroke-width="1.2"/>`+H85.t(270,64,`${Vs} V`,"end","var(--tx)");
 g+=res123(200,110,false,0)+H85.t(200,96,"250 Ω","middle","var(--mu)")+H85.t(190,30,`wires ${Rw} Ω`,"middle","var(--mu)");
 g+=H85.t(190,58,`${sg134(I)} mA`,"middle","var(--orange)")+H85.t(190,76,bad?"short of volts at 20 mA":"4 mA empty · 20 mA full","middle",bad?"var(--bad)":"var(--mu)");
 g+=H85.t(44,124,`level ${p}%`,"middle","var(--blue)");
 return {g,h:132,css:A.css}};

/* ---------- 8. pitch stiffness after a gust ---------- */
PIC121["x:aero-stability-control-1"]=function(v){const k=+v.stiffness,da=+v.angle,M=-k*da,A=Math.max(-16,Math.min(16,2*da*180/Math.PI)),cx=150,cy=68,D=6,ph=ph122(D).toFixed(2);
 const fr=k>0?`0%,15%{transform:rotate(${-A}deg)}65%,100%{transform:rotate(0deg)}`:k<0?`0%,15%{transform:rotate(${-A}deg)}75%,100%{transform:rotate(${(-Math.sign(A)*Math.min(24,Math.abs(A)*1.6)).toFixed(2)}deg)}`:`0%,100%{transform:rotate(${-A}deg)}`;
 const Kp=K122(fr);let g="";
 [48,68,88].forEach(y=>g+=H85.a(6,y,34,y,"var(--mu)",1.3));
 g+=`<g class="m119" style="${TO119(cx,cy)}animation:${Kp.nm} ${D}s ease-in-out ${ph}s infinite">${plane125(cx-6,cy,.8,0)}</g>`;
 if(Math.abs(M)>1e-9){const dir=M<0?1:-1,r=80,a0=-A,a1=a0+dir*(12+18*Math.min(1,Math.abs(M)/4)),P=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)],p0=P(a0),p1=P(a1),pe=P(a1-dir*3);
  g+=`<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}A${r} ${r} 0 0 ${dir>0?1:0} ${pe[0].toFixed(1)} ${pe[1].toFixed(1)}" stroke="var(--orange)" stroke-width="2" fill="none"/>`+H85.a(pe[0],pe[1],p1[0],p1[1],"var(--orange)",2)}
 const msg=da==0?"level: no moment":k>0?"moment pulls it back toward level":k<0?"moment pushes it further away":"no moment: it stays tilted";
 g+=H85.t(150,128,msg,"middle",k>0||da==0?"var(--ok)":k<0?"var(--bad)":"var(--mu)")+H85.t(150,144,"gust angle drawn larger","middle","var(--mu)");
 return {g,h:150,css:Kp.css}};

LD121.push("gdt-form-4","mech-machine-1","cam-feeds-speeds-3","cond-bridge","aero-stability-control-1");
inst121();
try{[
 {b:"b134",k:"key134",t:"Shaft key",c:"Key shear: the key turns with the shaft; shorter or narrower and it goes orange.",go:["lab","mech1"]},
 {b:"b134",k:"cast134",t:"Casting freezing",c:"Thin wall vs thick boss: the thicker core freezes last, a void past 2×.",go:["lab","design4"]},
 {b:"b134",k:"run134",t:"Runout dial",c:"Offset rotor: plunger moves 2e a turn, force arrow grows with speed².",go:["lab","gdt-form-4"]},
 {b:"b134",k:"bolt134",t:"Bolt torque",c:"Nut factor: oil the threads (low K) and the shank goes red past proof.",go:["lab","mech-machine-1"]},
 {b:"b134",k:"spin134",t:"Spindle cap",c:"Ask for more Vc than the spindle allows: dashed needle, red zone.",go:["lab","cam-feeds-speeds-3"]},
 {b:"b134",k:"brg134",t:"Strain bridge",c:"Beam flexes with the gauge, bridge meter swings in step.",go:["lab","cond-bridge"]},
 {b:"b134",k:"l420_134",t:"4–20 mA loop",c:"Tank level drives the current; long wires and low supply go red.",go:["lab","cond-4-20"]},
 {b:"b134",k:"pitch134",t:"Pitch after a gust",c:"Restoring k swings the plane back; negative k pushes it further.",go:["lab","aero-stability-control-1"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
