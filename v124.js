/* ===== v124 (2026-11-28): motors and drives come alive: a spinning DC motor with its magnets and coil forces, the supply split into heat and back voltage, a flywheel spinning up, regeneration power flow =====
   Seth's b120 flags: elec-motors-drives-1 "So boring. Visuals or complete rebuild", -2 "Boring. Visuals or complete
   rebuild", -3 "Boring. Visuals", -4 "Visual". Pictures above the existing plots (PIC121); sliders, readouts and the
   numbers (V = 12 V, R = 2 Ω, ke = kt = 0.1) unchanged.
   Shared drawing motor124: stator ring with N (red) and S (blue) magnets, a rotor with two coil sides (⊙ current
   out, ⊗ in) that turns at a speed set by the demo, slowed for the eye and labelled so.
   1. Torque follows current: the drive pushes current (dots in the leads, reversing with the sign), the coil sides
      feel equal and opposite forces (length ∝ |I|), the curved arrow is the torque kt·I, and the rotor turns that way.
   2. Back voltage: the rotor speed is the steady ω; a brake on the rim stands for the load torque; a bar splits the
      12 V supply into I·R (heat in the winding) and the back voltage ke·ω that is left for speed. At 0.6 N·m it stalls.
   3. Current sets acceleration: a flywheel (size ∝ J) spins up as ½·α·t² over the plotted 2 s, in slow motion, with a
      playhead on the graph; net torque ≤ 0 shows it staying put.
   4. Regeneration: battery, drive and motor; power dots run battery → motor while motoring and motor → battery past
      120 rad/s, where the back voltage beats the supply and the battery charges. */
try{FB.ver="b124"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["The motors and drives lessons show a real motor now: magnets, coil forces, back voltage eating the supply, a flywheel spinning up and power flowing back into the battery."]})}catch(e){}

/* motor at (cx,cy), rotor radius R, spin in deg/s (signed); I sign sets ⊙/⊗ and force arrows (0 = none).
   b396: the coil sides are marked where they carry the torque, under the poles (left and right), fixed in space as the commutator
   keeps them, and F = I L x B there is vertical (B runs N to S, left to right): I > 0 = out of the page under N, force up, in under S,
   force down, so the rotor turns clockwise. Before, the marks sat at the top and bottom, rode round with the rotor (so they never
   showed a reversal) and the force arrows ran along B. */
function motor124(cx,cy,R,spin,I,fmax){const G=G119([[0,"color-mix(in srgb,var(--tx) 26%,var(--s2))"],[1,"var(--s2)"]],0,0,0,1),Ro=R+9;
 const arc=(a0,a1,r)=>{const p=a=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)],[x0,y0]=p(a0),[x1,y1]=p(a1);return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`};
 let g=`<defs>${G.def}</defs><circle cx="${cx}" cy="${cy}" r="${Ro+5}" fill="var(--s3)" stroke="var(--fa)" stroke-width="1"/>`;
 g+=`<path d="${arc(125,235,Ro)}" stroke="var(--bad)" stroke-width="8" fill="none" opacity=".85"/><path d="${arc(-55,55,Ro)}" stroke="var(--blue)" stroke-width="8" fill="none" opacity=".85"/>`;
 g+=H85.t(cx-Ro-14,cy+4,"N","middle","var(--bad)",11)+H85.t(cx+Ro+14,cy+4,"S","middle","var(--blue)",11);
 const per=Math.abs(spin)>2?Math.min(30,360/Math.abs(spin)):0,K=per?K122(`from{transform:rotate(0deg)}to{transform:rotate(${spin>0?360:-360}deg)}`):null;
 const mark=(x,out)=>`<circle cx="${x}" cy="${cy}" r="5.5" fill="var(--s1)" stroke="var(--orange)" stroke-width="1.4"/>`+(out?`<circle cx="${x}" cy="${cy}" r="1.8" fill="var(--orange)"/>`:`<path d="M${x-3} ${cy-3}l6 6m0 -6l-6 6" stroke="var(--orange)" stroke-width="1.4"/>`);
 g+=`<g ${K?`class="m119" `:""}style="transform-box:view-box;transform-origin:${cx}px ${cy}px;${K?`animation:${K.nm} ${per.toFixed(2)}s linear ${ph122(per).toFixed(2)}s infinite`:""}"><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${G.id})" stroke="var(--tx)" stroke-width="1.2"/>`;
 for(let k=0;k<6;k++){const a=k*Math.PI/3;g+=`<path d="M${(cx+8*Math.cos(a)).toFixed(1)} ${(cy+8*Math.sin(a)).toFixed(1)}L${(cx+(R-3)*Math.cos(a)).toFixed(1)} ${(cy+(R-3)*Math.sin(a)).toFixed(1)}" stroke="var(--fa)" stroke-width="1" opacity=".6"/>`}
 g+=`<circle cx="${cx}" cy="${cy}" r="5" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.2"/></g>`+(I?mark(cx-R+9,I>0)+mark(cx+R-9,I<0):"");
 if(I&&fmax){const L=Math.max(6,Math.min(fmax,Math.sqrt(R*R-(R-9)*(R-9))-9)*Math.min(1,Math.abs(I))),s=I>0?1:-1;g+=H85.a(cx-R+9,cy-s*7,cx-R+9,cy-s*(7+L),"var(--orange)",2)+H85.a(cx+R-9,cy+s*7,cx+R-9,cy+s*(7+L),"var(--orange)",2)}
 return {g,css:K?K.css:""}}
/* curved torque arrow around (cx,cy) at radius r; dir +1 = counter-clockwise on screen */
function tq124(cx,cy,r,dir,w,c){if(!dir)return "";const s0=dir>0?30:150,e=dir>0?150:30,P=a=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)];
 const [x0,y0]=P(s0),[x1,y1]=P(e),ea=e*Math.PI/180,d=dir>0?[-Math.sin(ea),-Math.cos(ea)]:[Math.sin(ea),Math.cos(ea)],n=[-d[1],d[0]];
 const tip=[x1+d[0]*6,y1+d[1]*6],b1=[x1-d[0]*3+n[0]*4.5,y1-d[1]*3+n[1]*4.5],b2=[x1-d[0]*3-n[0]*4.5,y1-d[1]*3-n[1]*4.5];
 return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 ${dir>0?0:1} ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${c}" stroke-width="${w.toFixed(1)}" fill="none"/><path d="M${tip.map(q=>q.toFixed(1)).join(" ")}L${b1.map(q=>q.toFixed(1)).join(" ")}L${b2.map(q=>q.toFixed(1)).join(" ")}Z" fill="${c}"/>`}

/* ---------- 1. torque follows current ---------- */
PIC121["x:elec-motors-drives-1"]=function(v){const I=+v.current,T=.1*I,cx=82,cy=64,dir=Math.sign(I),A=Math.abs(I);
 const M=motor124(cx,cy,34,dir*120*A/5,dir*Math.max(.3,A/5),22);
 const lead=dir>=0?[[264,52],[150,52],[150,40]]:[[150,40],[150,52],[264,52]],lead2=dir>=0?[[150,88],[150,76],[264,76]]:[[264,76],[150,76],[150,88]];
 const sp=10+16*A,n=A>0?8:0,D1=along123(dir>=0?[[264,52],[130,52]]:[[130,52],[264,52]],[sp],n,2.1,"var(--orange)"),D2=along123(dir>=0?[[130,76],[264,76]]:[[264,76],[130,76]],[sp],n,2.1,"var(--orange)");
 let g=wire123("M130 52H264M130 76H264",3)+D1.g+D2.g+M.g+tq124(cx,cy,54,-dir,1.5+A*.5,"var(--ok)");
 g+=`<rect x="238" y="36" width="56" height="56" rx="6" fill="var(--s3)" stroke="var(--fa)"/>`+H85.t(266,58,"drive","middle","var(--mu)",9.5)+H85.t(266,74,`${f119(I,1)} A`,"middle","var(--orange)",11);
 g+=H85.t(140,22,A?`torque ${f119(T,2)} N·m ${dir>0?"clockwise":"anticlockwise"}`:"no current, no torque","start","var(--ok)",10.5);
 g+=H85.t(296,118,"⊙ current out, ⊗ in: force on each coil side","end","var(--mu)",9);
 return {g,h:126,css:M.css+D1.css+D2.css}};

/* ---------- 2. back voltage ---------- */
PIC121["x:elec-motors-drives-2"]=function(v){const T=+v.loadTorque,I=T/.1,w=Math.max(0,(12-2*I)/.1),emf=.1*w,ir=Math.min(12,2*I),cx=78,cy=62;
 const M=motor124(cx,cy,34,360*w/120,1,0);
 let g=M.g;
 /* brake shoe on the rim, pressed by the load */
 const F=4+20*T/.6;g+=`<rect x="${cx-12}" y="${cy-60}" width="24" height="8" rx="2" fill="var(--orange)" opacity=".85"/>`+H85.a(cx,cy-60-F,cx,cy-61,"var(--orange)",1.8)+H85.t(cx+16,cy-56,`load ${f119(T,2)} N·m`,"start","var(--orange)",9.5);
 /* the 12 V split */
 const x=196,y0=10,H=96,hr=H*ir/12,he=H*emf/12;
 g+=`<rect x="${x}" y="${y0}" width="26" height="${H}" rx="4" fill="var(--s2)" stroke="var(--fa)"/>`;
 g+=`<rect x="${x}" y="${(y0+H-hr).toFixed(1)}" width="26" height="${hr.toFixed(1)}" rx="3" fill="var(--bad)" opacity=".7"/><rect x="${x}" y="${(y0+H-hr-he).toFixed(1)}" width="26" height="${he.toFixed(1)}" rx="3" fill="var(--blue)" opacity=".75"/>`;
 g+=H85.t(x-6,y0+9,"12 V","end","var(--mu)",9.5);
 g+=H85.t(x+32,Math.max(y0+10,y0+H-hr-he/2+4),`back V ${f119(emf,1)} V`,"start","var(--blue)",10)+H85.t(x+32,y0+H-Math.min(hr/2,H-30)+4,`I·R ${f119(ir,1)} V`,"start","var(--bad)",10);
 g+=H85.t(cx,cy+60,w>0.5?`ω = ${f119(w,0)} rad/s, I = ${f119(I,1)} A`:"stalled: all 12 V goes to I·R","middle",w>.5?"var(--tx)":"var(--bad)",10);
 return {g,h:132,css:M.css}};

/* ---------- 3. flywheel spins up ---------- */
PIC121["x:elec-motors-drives-3"]=function(v){const I=+v.current,L=+v.load,J=+v.inertia,a=(.1*I-L)/J,D=6,cx=60,cy=58,fx=170,R=16+26*(J-.005)/.025;
 const M=motor124(cx,cy,26,0,0,0);let css=M.css,fly="";
 if(a>1e-9){let fr="";for(let i=0;i<=24;i++){const t=2*i/24,th=.5*a*t*t/4*180/Math.PI;fr+=`${(i/24*100).toFixed(2)}%{transform:rotate(${th.toFixed(1)}deg)}`}const K=K122(fr);css+=K.css;fly=`class="m119" style="transform-box:view-box;transform-origin:${fx}px ${cy}px;animation:${K.nm} ${D}s linear ${ph122(D).toFixed(2)}s infinite"`}
 const Gf=G119([[0,"color-mix(in srgb,var(--blue) 40%,var(--s2))"],[1,"var(--s2)"]],0,0,0,1);
 let g=`<defs>${Gf.def}</defs>`+`<path d="M${cx+30} ${cy}H${fx}" stroke="var(--fa)" stroke-width="5"/>`+M.g;
 g+=`<g ${fly}><circle cx="${fx}" cy="${cy}" r="${R.toFixed(1)}" fill="url(#${Gf.id})" stroke="var(--tx)" stroke-width="1.4"/><path d="M${fx} ${cy}L${fx} ${(cy-R+3).toFixed(1)}" stroke="var(--orange)" stroke-width="3" stroke-linecap="round"/><circle cx="${fx}" cy="${cy}" r="4" fill="var(--s1)" stroke="var(--tx)"/></g>`;
 g+=H85.t(fx,cy+R+14,`flywheel J = ${J} kg·m²`,"middle","var(--mu)",9.5)+H85.t(cx,cy+46,`${f119(.1*I,2)} N·m from ${I} A`,"middle","var(--ok)",9.5);
 g+=H85.t(262,cy-10,a>1e-9?`α = ${f119(a,a<10?2:0)} rad/s²`:"net torque ≤ 0","middle",a>1e-9?"var(--orange)":"var(--bad)",10.5)+H85.t(262,cy+6,a>1e-9?"slow motion":"it does not spin up","middle","var(--mu)",9);
 const Kp=K122("from{transform:translateX(0)}to{transform:translateX(246px)}");css+=Kp.css;
 const over=a>1e-9?`<path class="m119" d="M44 18V170" stroke="var(--orange)" stroke-width="1.3" opacity=".7" fill="none" style="animation:${Kp.nm} ${D}s linear ${ph122(D).toFixed(2)}s infinite"/>`:"";
 return {g,h:120,css,over}};

/* ---------- 4. regeneration ---------- */
PIC121["x:elec-motors-drives-4"]=function(v){const w=+v.speed,I=(12-.1*w)/2,Pe=12*I,Pm=.1*I*w,cx=236,cy=58,s=Math.sign(I),A=Math.abs(I);
 const M=motor124(cx,cy,30,360*w/180,s||0,s?14:0);
 const sp=8+30*Math.min(1,Math.abs(Pe)/40),pts=s>=0?[[40,40],[196,40]]:[[196,40],[40,40]],pts2=s>=0?[[196,76],[40,76]]:[[40,76],[196,76]];
 const D1=s?along123(pts,[sp],10,2.3,s>0?"var(--orange)":"var(--ok)"):{g:"",css:""},D2=s?along123(pts2,[sp],10,2.3,s>0?"var(--orange)":"var(--ok)"):{g:"",css:""};
 let g=wire123("M40 40H200M40 76H200",3)+D1.g+D2.g+M.g;
 g+=`<rect x="8" y="30" width="40" height="56" rx="5" fill="var(--s3)" stroke="var(--fa)"/><rect x="20" y="25" width="16" height="6" rx="1" fill="var(--fa)"/>`;
 const lv=.62,fill=s<0?"var(--ok)":"var(--blue)";g+=`<rect x="13" y="${(80-44*lv).toFixed(1)}" width="30" height="${(44*lv).toFixed(1)}" rx="3" fill="${fill}" opacity=".6"/>`;
 if(s<0)g+=`<path d="M30 44L23 60H29L26 72L35 54H29Z" fill="var(--tx)"/>`;
 g+=`<rect x="108" y="46" width="40" height="24" rx="4" fill="var(--s3)" stroke="var(--fa)"/>`+H85.t(128,62,"drive","middle","var(--mu)",9);
 g+=H85.t(28,100,"battery","middle","var(--mu)",9)+H85.t(cx,cy+48,`ω ${w} rad/s`,"middle","var(--tx)",9.5);
 const msg=Math.abs(I)<.01?"at 120 rad/s back V = 12 V: no current":s>0?`motoring: battery → motor, ${f119(Pe,1)} W in`:`generating: motor → battery, ${f119(-Pe,1)} W back`;
 g+=H85.t(128,16,msg,"middle",s>0?"var(--orange)":s<0?"var(--ok)":"var(--mu)",10.5);
 return {g,h:112,css:M.css+D1.css+D2.css}};

LD121.push("elec-motors-drives-1","elec-motors-drives-2","elec-motors-drives-3","elec-motors-drives-4");
inst121();
try{[
 {b:"b124",k:"m1_124",t:"Motor: torque from current",c:"Torque follows current: coil forces and the rotor turn with I; slide I negative and everything reverses.",go:["lab","elec-motors-drives-1"]},
 {b:"b124",k:"m2_124",t:"Motor: back voltage",c:"Back voltage: brake on the rim, bar splits 12 V into I·R and back V; push the load to 0.6 N·m to stall it.",go:["lab","elec-motors-drives-2"]},
 {b:"b124",k:"m3_124",t:"Flywheel spin-up",c:"Current sets acceleration: flywheel spins up with a playhead on the graph; raise J and it is slower.",go:["lab","elec-motors-drives-3"]},
 {b:"b124",k:"m4_124",t:"Regen power flow",c:"Regeneration: power dots flip direction past 120 rad/s and the battery charges.",go:["lab","elec-motors-drives-4"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
