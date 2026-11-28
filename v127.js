/* ===== v127 (2026-11-28): last flag batch: requirement in words, the fit drawn as a real hole and shaft, a wrench, packet layers; model sets only in their courses =====
   Seth's b120 flags.
   1. req-lang-2 (otestable): "Put it in words as you move sliders? Just an idea." The requirement is written out under
      the plot as a sentence that changes with the sliders, with the verdict and the margin. Kept to this demo for
      Seth to judge before using it elsewhere.
   2. vocab2 (fits): "Rebuild for better clarity." The two worst cases drawn as a real hole in a block with a shaft
      in it: loosest (largest hole, smallest shaft) and tightest (smallest hole, largest shaft); the gap is green, an
      overlap red, both exaggerated and labelled in µm. The tolerance-band diagram stays underneath with named edges.
   3. vocab1 (torque): a wrench on a nut, the force at angle θ split into the part that turns (F·sin θ, orange) and the
      part that only pulls along the handle (grey), and a turning arrow as thick as the torque. "Visual. Low priority"
   4. cs-networking-1 (overhead): the frame as a bar of its layers, Ethernet 18 | IP 20 | TCP 20 | payload, drawn to
      scale with a minimum width so tiny headers stay readable, and a frame travelling between two computers. "Visual?"
   5. Model sets (Lab): "Model sets show up in every course. Find where they should go." Computational Methods
      belongs with Numerical methods and Dynamics and Control with Controls (their models open numm-opt-1…4,
      numm-reg-1 and ctrl-exam-1…4). A course now shows only its own set; All and search still show both. */
try{FB.ver="b127"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["New pictures for fits, torque and network packets. Lab model sets now sit in their own course (Numerical methods, Controls) instead of every course."]})}catch(e){}

/* ---------- 1. requirement in words ---------- */
PIC121.otestable=function(v){const tau=+v.tau,Tt=+v.Tt,tl=+v.tl,T0=20,Tinf=80,t=Tt>=Tinf?Infinity:-tau*Math.log(1-(Tt-T0)/(Tinf-T0)),ok=t<=tl;
 const l1=`“The heater shall reach ${Tt} °C within ${tl} s of switch-on,`,l2=`starting from ${T0} °C.”`;
 const l3=isFinite(t)?(ok?`It gets there in ${f119(t,1)} s: pass, ${f119(tl-t,1)} s to spare.`:`It needs ${f119(t,1)} s: fail by ${f119(t-tl,1)} s.`):`It settles at ${Tinf} °C and never gets there: fail.`;
 return {below:H85.t(150,18,l1,"middle","var(--tx)",10.5)+H85.t(150,33,l2,"middle","var(--tx)",10.5)+H85.t(150,52,l3,"middle",ok?"var(--ok)":"var(--bad)",10.5),h:62}};

/* ---------- 2. fits: loosest and tightest ---------- */
PIC121.fits=function(v,r){const th=+v.th,es=+v.es,ts=+v.ts,ei=es-ts,cmax=th-ei,cmin=-es,type=cmin>=0?"Clearance":cmax<=0?"Interference":"Transition",k=.5;
 const panel=(x0,title,c)=>{const cx=x0+70,bore=64,w=bore-c*k,yb=24,hh=58;let s=`<rect x="${x0}" y="${yb}" width="${(140-bore)/2}" height="${hh}" fill="color-mix(in srgb,var(--tx) 22%,var(--s2))" stroke="var(--fa)"/><rect x="${x0+70+bore/2}" y="${yb}" width="${(140-bore)/2}" height="${hh}" fill="color-mix(in srgb,var(--tx) 22%,var(--s2))" stroke="var(--fa)"/>`;
  for(let y=yb+6;y<yb+hh;y+=8)s+=`<path d="M${x0+3} ${y+5}l8 -8M${x0+140-(140-bore)/2+3} ${y+5}l8 -8" stroke="var(--fa)" stroke-width=".8"/>`;
  s+=`<rect x="${(cx-w/2).toFixed(1)}" y="${yb-8}" width="${w.toFixed(1)}" height="${hh+16}" rx="3" fill="color-mix(in srgb,var(--orange) 30%,var(--s2))" stroke="var(--orange)" stroke-width="1.3"/>`;
  if(c>0)s+=`<rect x="${cx-bore/2}" y="${yb+hh/2-4}" width="${(c*k/2).toFixed(1)}" height="8" fill="var(--ok)" opacity=".8"/><rect x="${(cx+w/2).toFixed(1)}" y="${yb+hh/2-4}" width="${(c*k/2).toFixed(1)}" height="8" fill="var(--ok)" opacity=".8"/>`;
  else if(c<0)s+=`<rect x="${(cx-w/2).toFixed(1)}" y="${yb}" width="${(-c*k/2).toFixed(1)}" height="${hh}" fill="var(--bad)" opacity=".65"/><rect x="${cx+bore/2}" y="${yb}" width="${(-c*k/2).toFixed(1)}" height="${hh}" fill="var(--bad)" opacity=".65"/>`;
  s+=H85.t(cx,12,title.split(": ")[0],"middle","var(--tx)",10)+H85.t(cx,yb+hh+34,title.split(": ")[1],"middle","var(--mu)",9)+H85.t(cx,yb+hh+22,c>=0?`gap ${c} µm`:`overlap ${-c} µm`,"middle",c>=0?"var(--ok)":"var(--bad)",10.5);return s};
 let g=panel(8,"loosest: big hole, small shaft",cmax)+panel(152,"tightest: small hole, big shaft",cmin);
 g+=H85.t(150,134,`${type} fit · gaps drawn hugely enlarged`,"middle",type=="Clearance"?"var(--ok)":type=="Interference"?"var(--bad)":"var(--orange)",10);
 /* band diagram, named edges */
 const z=204,kk=1.4,Y=u=>z-u*kk;let b=`<path d="M10 ${z}H290" stroke="var(--fa)" stroke-width="1.2"/>`+H85.t(12,z+12,"basic size","start","var(--mu)",9);
 b+=`<rect x="70" y="${Y(th).toFixed(1)}" width="70" height="${(th*kk).toFixed(1)}" fill="color-mix(in srgb,var(--blue) 22%,transparent)" stroke="var(--blue)" stroke-width="1.4"/>`+H85.t(105,Y(th)-5,`hole 0 to +${th}`,"middle","var(--blue)",9.5);
 b+=`<rect x="160" y="${Y(es).toFixed(1)}" width="70" height="${(ts*kk).toFixed(1)}" fill="color-mix(in srgb,var(--orange) 22%,transparent)" stroke="var(--orange)" stroke-width="1.4"/>`+H85.t(195,Math.min(Y(es),z)-5,`shaft ${ei} to ${es>0?"+":""}${es}`,"middle","var(--orange)",9.5);
 b+=H85.t(296,z+12,"µm","end","var(--mu)",9);
 return {full:`<svg viewBox="0 0 300 ${z+Math.max(18,ts*kk-es*kk+20)}">`,g:g+b,css:""}};

/* ---------- 3. torque wrench ---------- */
PIC121.torque=function(v){const F=+v.F,r=+v.r,th=+v.th,T=F*r*Math.sin(th*Math.PI/180),nx=56,ny=62,L=60+260*(r-.1)/.5*.5,ex=nx+L,ey=ny,a=th*Math.PI/180,fl=16+44*F/400;
 const fx=ex+fl*Math.cos(a),fy=ey-fl*Math.sin(a),pp=fl*Math.sin(a),pa=fl*Math.cos(a);
 let g=`<path d="M${nx-14} ${ny}L${nx-7} ${ny-12}H${nx+7}L${nx+14} ${ny}L${nx+7} ${ny+12}H${nx-7}Z" fill="var(--s3)" stroke="var(--tx)" stroke-width="1.2"/><circle cx="${nx}" cy="${ny}" r="4" fill="var(--s1)" stroke="var(--fa)"/>`;
 g+=`<path d="M${nx+14} ${ny-5}H${ex}C${ex+6} ${ny-5} ${ex+6} ${ny+5} ${ex} ${ny+5}H${nx+14}Z" fill="color-mix(in srgb,var(--tx) 30%,var(--s2))" stroke="var(--tx)" stroke-width="1"/>`;
 g+=`<path d="M${ex} ${ey}H${(ex+pa).toFixed(1)}" stroke="var(--mu)" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M${(ex+pa).toFixed(1)} ${ey}V${fy.toFixed(1)}" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="3 2"/>`;
 if(Math.abs(pp)>3)g+=H85.a(ex,ey,ex,ey-pp,"var(--orange)",2.2);g+=H85.a(ex,ey,fx,fy,"var(--blue)",2.4);
 g+=H85.t(fx+(Math.cos(a)>=0?6:-6),fy-4,`F ${F} N`,Math.cos(a)>=0?"start":"end","var(--blue)",10)+H85.t(ex-6,ey-pp/2,"turns it","end","var(--orange)",9);
 const w=1+5*Math.abs(T)/240,rr=26;if(Math.abs(T)>.5)g+=`<path d="M${nx+rr*Math.cos(2.4)} ${ny-rr*Math.sin(2.4)}A${rr} ${rr} 0 0 0 ${nx-rr} ${ny+3}" stroke="var(--ok)" stroke-width="${w.toFixed(1)}" fill="none"/><path d="M${nx-rr-5} ${ny}l5 7l5 -7z" fill="var(--ok)"/>`;
 g+=H85.t(nx,ny+34,`T = ${f119(T,1)} N·m`,"middle","var(--ok)",10.5)+H85.t((nx+ex)/2,ny+22,`r = ${r} m`,"middle","var(--mu)",9);
 return {g,h:104}};

/* ---------- 4. packet layers ---------- */
PIC121.overhead=function(v){const L=+v.L,tot=L+58,W=230,x0=36,mn=18,parts=[["Eth",18,"var(--mu)"],["IP",20,"var(--blue)"],["TCP",20,"var(--ok)"],["data",L,"var(--orange)"]];
 const raw=parts.map(p=>Math.max(mn,W*p[1]/tot)),sc=W/raw.reduce((a,b)=>a+b,0);let x=x0,g="";
 parts.forEach(([n,b,c],i)=>{const w=raw[i]*sc;g+=`<rect x="${x.toFixed(1)}" y="16" width="${(w-1).toFixed(1)}" height="20" rx="3" fill="color-mix(in srgb,${c} 35%,var(--s2))" stroke="${c}"/>`+(w>22?H85.t(x+w/2,30,n,"middle","var(--tx)",9):"")+H85.t(x+w/2,48,b+"",  "middle",c,8.5);x+=w});
 g+=H85.t(x0-4,30,"frame","end","var(--mu)",9)+H85.t(150,62,`${tot} bytes on the wire, ${f119(L/tot*100,1)}% of it your data`,"middle","var(--orange)",10);
 const K=K122("0%{transform:translateX(0)}100%{transform:translateX(190px)}"),pw=Math.max(8,Math.min(40,tot/1518*40));
 g+=`<rect x="10" y="74" width="28" height="20" rx="3" fill="var(--s3)" stroke="var(--fa)"/><rect x="262" y="74" width="28" height="20" rx="3" fill="var(--s3)" stroke="var(--fa)"/><path d="M38 84H262" stroke="var(--fa)" stroke-width="2"/>`;
 g+=`<g class="m119" style="animation:${K.nm} 4s linear ${ph122(4).toFixed(2)}s infinite"><rect x="${40}" y="79" width="${(pw*58/tot).toFixed(1)}" height="10" fill="var(--blue)"/><rect x="${(40+pw*58/tot).toFixed(1)}" y="79" width="${(pw*L/tot).toFixed(1)}" height="10" fill="var(--orange)"/></g>`;
 return {g,h:100,css:K.css}};

/* ---------- 5. model sets only in their course ---------- */
const XSC127={numm:"x:cm",ctrl:"x:dc"};
try{const _lr127=labRender;labRender=function(){const r=_lr127.apply(this,arguments);
 try{const c=labCur(),box=$("#labres");if(!box||c=="all"||(typeof LABQ=="string"&&LABQ.trim())||XS39.some(s=>s.id==c))return r;
  const blk=[...box.querySelectorAll(".labu")].find(u=>{const h=u.querySelector(".labuh");return h&&h.textContent.trim()=="Model sets"});if(!blk)return r;
  const keep=XSC127[c];if(!keep){blk.remove();return r}
  blk.querySelectorAll(".labrow").forEach(row=>{const b=row.querySelector(".labgo");if(b&&b.getAttribute("onclick").indexOf(keep)<0)row.remove()})}catch(e){}return r}}catch(e){}

LD121.push("req-lang-2","vocab2","vocab1","cs-networking-1");
inst121();
try{[
 {b:"b127",k:"rq127",t:"Requirement in words",c:"Testable requirement: the sentence under the plot changes with the sliders and gives pass/fail with the margin. Like it? Could go on more demos.",go:["lab","req-lang-2"]},
 {b:"b127",k:"ft127",t:"Fits as a real hole",c:"Hole and shaft fit: loosest and tightest cases drawn as a shaft in a bore; green gap, red overlap.",go:["lab","vocab2"]},
 {b:"b127",k:"tq127",t:"Wrench picture",c:"Torque and angle: wrench on a nut, force split into the turning part and the part along the handle.",go:["lab","vocab1"]},
 {b:"b127",k:"oh127",t:"Packet layers",c:"Header overhead: frame bar of Ethernet/IP/TCP/data to scale; slide payload down to 1 byte.",go:["lab","cs-networking-1"]},
 {b:"b127",k:"ms127",t:"Model sets in their course",c:"Lab: pick Mechanical, no model sets; pick Numerical methods or Controls, only that set.",go:["lab",null]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
