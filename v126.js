/* ===== v126 (2026-11-28): mechanical pictures: a mass ringing on its spring, a shaft whirling near its critical speed, a rotor shaking until it is balanced, the stress block beside Mohr's circle, the bolted joint pulled apart; Roche limit and datums rebuilt =====
   Seth's b120 flags (and the old b1 "I just don't understand this" on the bolted-joint demo).
   1. mech-vibration-resonance-1 (msd) "Visual": the mass on its spring and damper, knocked and ringing down at its
      natural frequency (slowed for the eye, decay set by ζ). The plot is unchanged.
   2. -4 (campbell) "Visual? I don't know what it is": a disc on a shaft between two spring bearings. When the first
      critical speed falls inside the operating range the shaft bows and whirls; outside it runs straight.
   3. -5 (unbal) "could be improved": a Correction weight Off/On pill. Off, the heavy spot's spinning force shakes the
      rotor and its bearings; On, the green weight cancels it and the rotor runs still.
   4. mech-mohr-1 "Can we show a unit block with given stresses?": the element as given (σx, σy, τxy on its faces) and
      the same element turned by θp, where only σ1 and σ2 act and the shear is zero.
   5. mech3 bolted joint (demo): the plates, bolt and nut; P pulls the plates apart, the clamp arrows shrink with the
      clamp force, the bolt is coloured by its force, and past separation a gap opens. Seth: "Can we make a visual to
      show what's happening? ... the plates being pulled apart".
   6. cool-roche-1 rebuilt, no graph. Seth: "The whole point ... when it gets within a certain distance the planet pulls
      harder than the moon on itself. I don't even think we need a graph. Make it so you can pick water or solid."
      A planet, a moon at distance d (in planet radii), Moon pill Water/Solid. Bars: the planet's stretching pull
      across the moon against the moon's own gravity holding it together. For a solid moon the two meet at
      d = 1.26·R·(ρp/ρm)^(1/3) (tidal 2·(ρp/ρm)·(R/d)³ = self-gravity); a water moon bulges toward the planet, which
      raises the stretch, so it breaks up farther out, at 2.44·R·(ρp/ρm)^(1/3). Inside its limit a solid moon cracks
      into pieces, a water moon stretches and spills into a ring.
   7. gdt-datums-1 rebuilt. Seth: "be able to choose the datums and then move the block" / "the datum planes clip".
      Datum pills A (bottom), B (back), C (side), each Off/On. The datums that are on take 3, 2, 1 degrees of freedom
      in A-B-C order; the block keeps jiggling in exactly the motions still free; chips list them. The planes are
      drawn inside the picture, nothing clipped. */
try{FB.ver="b126"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Mechanical demos: a mass ringing on its spring, a shaft whirling at its critical speed, a rotor shaking until you add the balance weight, the stress block beside Mohr's circle, and the bolted joint pulled apart.","The Roche limit demo is rebuilt: pick a water or solid moon and watch it break up inside the limit. The datums demo lets you switch each datum on and see what the part can still do."]})}catch(e){}

const smp126=(n,f)=>{let s="";for(let i=0;i<=n;i++)s+=`${(i/n*100).toFixed(2)}%{${f(i/n)}}`;return s};

/* ---------- 1. mass on a spring ---------- */
PIC121.msd=function(v){const m=+v.m,k=+v.k*1000,z=+v.z,fn=Math.sqrt(k/m)/(2*Math.PI),D=7,fv=.7+1.1*Math.log10(fn/1.5)/Math.log10(33),A=14,top=10,L0=44,cx=70;
 const y=t=>A*Math.exp(-z*2*Math.PI*fv*t*D)*Math.cos(2*Math.PI*fv*Math.sqrt(1-z*z)*t*D);
 const Km=K122(smp126(60,t=>`transform:translateY(${y(t).toFixed(2)}px)`)),Ks=K122(smp126(60,t=>`transform:scaleY(${((L0+y(t))/L0).toFixed(4)})`)),ph=ph122(D).toFixed(2);
 const bw=22+10*Math.cbrt(m/10),an=`${D}s linear ${ph}s infinite`;
 let zig=`M${cx-12} ${top}H${cx+2}`;for(let i=0;i<8;i++)zig+=`L${i%2?cx-6:cx+10} ${top+4+i*(L0-8)/8+(L0-8)/16}`;zig+=`L${cx+2} ${top+L0-4}V${top+L0}`;
 let g=`<path d="M${cx-40} ${top}H${cx+40}" stroke="var(--fa)" stroke-width="3"/>`;for(let x=cx-36;x<=cx+36;x+=8)g+=`<path d="M${x} ${top}l-5 -6" stroke="var(--fa)" stroke-width="1"/>`;
 g+=`<g class="m119" style="transform-box:view-box;transform-origin:${cx}px ${top}px;animation:${Ks.nm} ${an}"><path d="${zig}" stroke="var(--blue)" stroke-width="1.8" fill="none"/></g>`;
 g+=`<path d="M${cx-22} ${top}V${top+18}M${cx-28} ${top+18}H${cx-16}" stroke="var(--fa)" stroke-width="1.6"/>`;
 g+=`<g class="m119" style="animation:${Km.nm} ${an}"><path d="M${cx-29} ${top+10}V${top+30}H${cx-15}V${top+10}" stroke="var(--fa)" stroke-width="1.4" fill="none"/><path d="M${cx-22} ${top+30}V${top+L0}" stroke="var(--fa)" stroke-width="1.6"/>`;
 const Gm=G119([[0,"color-mix(in srgb,var(--orange) 55%,var(--s2))"],[1,"color-mix(in srgb,var(--orange) 25%,var(--s2))"]],0,0,0,1);
 g+=`<defs>${Gm.def}</defs><rect x="${(cx-bw/2-6).toFixed(1)}" y="${top+L0}" width="${(bw+12).toFixed(1)}" height="${bw.toFixed(1)}" rx="4" fill="url(#${Gm.id})" stroke="var(--tx)" stroke-width="1.2"/>`+H85.t(cx,top+L0+bw/2+4,`${m} kg`,"middle","var(--tx)",9.5)+`</g>`;
 g+=H85.t(150,30,`knocked once, it rings at fn = ${f119(fn,fn<10?2:1)} Hz`,"start","var(--blue)",10.5)+H85.t(150,46,`ζ = ${z}: ${z<.08?"rings a long time":z<.25?"dies out in a few swings":"barely swings"}`,"start","var(--mu)",9.5);
 g+=H85.t(150,62,`peak amplification ${f119(1/(2*z*Math.sqrt(1-z*z)),1)}× if forced at fn`,"start","var(--orange)",9.5)+H85.t(150,78,"motion slowed for the eye","start","var(--mu)",8.5);
 return {g,h:Math.max(100,top+L0+bw+A+6),css:Km.css+Ks.css}};

/* ---------- 2. Campbell: shaft whirl ---------- */
PIC121.campbell=function(v){const fi=v.f0/Math.sqrt(1+(+v.kr)),gy=.12,Nc=fi/(1/60-fi*gy/6000),lo=Math.min(+v.n1,+v.n2),hi=Math.max(+v.n1,+v.n2),inR=Nc>=lo&&Nc<=hi;
 const near=Math.min(Math.abs(lo-Nc),Math.abs(hi-Nc),inR?0:1e9),rr=inR?1:Math.max(.08,Math.min(1,1/Math.abs(1-((lo+hi)/2/Nc)**2)/6)),Am=2+16*rr,D=1.6;
 const Kb=K122(smp126(24,t=>`transform:scaleY(${Math.cos(2*Math.PI*t).toFixed(3)})`)),Kd=K122(smp126(24,t=>`transform:translateY(${(Am/2*Math.cos(2*Math.PI*t)).toFixed(2)}px)`)),an=`${D}s linear ${ph122(D).toFixed(2)}s infinite`;
 const spring=(x)=>{let p=`M${x} 64`;for(let i=0;i<6;i++)p+=`L${x+(i%2?-5:5)} ${66+i*3.5}`;return p+`L${x} 88`};
 let g=`<path d="M20 92H280" stroke="var(--fa)" stroke-width="2"/>`;
 [40,260].forEach(x=>{g+=`<path d="${spring(x)}" stroke="var(--blue)" stroke-width="1.4" fill="none"/><rect x="${x-9}" y="44" width="18" height="16" rx="3" fill="var(--s3)" stroke="var(--fa)"/>`});
 g+=`<g class="m119" style="transform-box:view-box;transform-origin:150px 52px;animation:${Kb.nm} ${an}"><path d="M40 52Q150 ${(52+2*Am/2).toFixed(1)} 260 52" stroke="var(--tx)" stroke-width="4" fill="none" vector-effect="non-scaling-stroke"/></g>`;
 g+=`<g class="m119" style="animation:${Kd.nm} ${an}"><rect x="143" y="28" width="14" height="48" rx="3" fill="color-mix(in srgb,var(--orange) 40%,var(--s2))" stroke="var(--tx)" stroke-width="1.2"/></g>`;
 g+=H85.t(150,124,`spring bearings (kr ${v.kr}): softer = lower critical`,"middle","var(--blue)",9)+H85.t(150,16,`first critical speed ≈ ${f119(Nc,0)} rpm`,"middle","var(--tx)",10.5);
 g+=H85.t(150,108,inR?`inside ${lo}–${hi} rpm: it whirls`:`outside ${lo}–${hi} rpm: runs straight`,"middle",inR?"var(--bad)":"var(--ok)",10.5);
 return {g,h:130,css:Kb.css+Kd.css}};

/* ---------- 3. unbalance: correction weight Off/On ---------- */
try{const D=DEMOS.unbal,ui=D.ui;D.ui=()=>pickc("cw","Correction weight",[[0,"Off"],[1,"On"]],1)+ui()}catch(e){}
PIC121.unbal=function(v,r){const on=v.cw==null||+v.cw==1,U=v.m*v.e,w=2*Math.PI*v.rpm/60,Fu=U*1e-6*w*w,mc=U/v.rc,cx=78,cy=88,R=62,sc=R/90,per=Math.max(.35,60/Math.max(60,+v.rpm)*20);
 const sh=on?0:Math.min(7,1.5+5.5*Fu/200),Kr=K122("from{transform:rotate(0deg)}to{transform:rotate(360deg)}"),Ks=K122(smp126(16,t=>`transform:translate(${(sh*Math.cos(2*Math.PI*t)).toFixed(2)}px,${(sh*Math.sin(2*Math.PI*t)).toFixed(2)}px)`));
 const an=d=>`${d}s linear ${ph122(d).toFixed(2)}s infinite`,G=R119([[0,"color-mix(in srgb,var(--tx) 22%,var(--s2))"],[1,"var(--s2)"]]);
 let rot=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${G.id})" stroke="var(--blue)" stroke-width="1.6"/>`;for(let k=0;k<8;k++){const a=k*Math.PI/4;rot+=`<circle cx="${(cx+R*.72*Math.cos(a)).toFixed(1)}" cy="${(cy+R*.72*Math.sin(a)).toFixed(1)}" r="2.2" fill="var(--s1)" stroke="var(--fa)"/>`}
 rot+=`<circle cx="${cx+v.e*sc}" cy="${cy}" r="${3+Math.sqrt(v.m)*1.1}" fill="var(--bad)"/>`+H85.a(cx+6,cy,cx+Math.max(14,Math.min(R-4,10+R*Fu/220)),cy,"var(--bad)",2.2);
 if(on)rot+=`<circle cx="${cx-v.rc*sc}" cy="${cy}" r="${3+Math.sqrt(mc)*1.1}" fill="var(--ok)"/>`+H85.a(cx-6,cy,cx-Math.max(14,Math.min(R-4,10+R*Fu/220)),cy,"var(--ok)",2.2);
 rot+=`<circle cx="${cx}" cy="${cy}" r="6" fill="var(--s1)" stroke="var(--tx)"/>`;
 let g=`<defs>${G.def}</defs><path d="M${cx-24} ${cy+R+10}L${cx-14} ${cy+R-2}H${cx+14}L${cx+24} ${cy+R+10}Z" fill="var(--s3)" stroke="var(--fa)"/>`;
 g+=`<g class="m119" style="animation:${Ks.nm} ${an(per)}"><g class="m119" style="transform-box:view-box;transform-origin:${cx}px ${cy}px;animation:${Kr.nm} ${an(per)}">${rot}</g></g>`;
 if(!on)[0,1,2].forEach(i=>{g+=`<path class="m119" d="M${cx-34+i*6} ${cy+R+16}q3 -3 6 0" stroke="var(--bad)" stroke-width="1.2" fill="none" opacity=".7"/>`});
 /* Fu against rpm, as before */
 const x0=180,x1=292,y0=150,y1=40,Fm=U*1e-6*(2*Math.PI*100)**2,X=n=>x0+(x1-x0)*n/6000,Y=F=>y0-(y0-y1)*F/Fm;let p="";for(let n=0;n<=6000;n+=150)p+=(n?"L":"M")+X(n).toFixed(1)+" "+Y(U*1e-6*(2*Math.PI*n/60)**2).toFixed(1);
 g+=`<path d="M${x0} ${y1}V${y0}H${x1}" stroke="var(--line)" fill="none"/><path d="${p}" stroke="var(--bad)" stroke-width="1.8" fill="none"/><circle cx="${X(v.rpm).toFixed(1)}" cy="${Y(Fu).toFixed(1)}" r="3.5" fill="var(--bad)"/>`;
 g+=H85.t(x0-4,y1+4,f119(Fm,0),"end","var(--mu)",9)+H85.t(x0-4,y0,"0","end","var(--mu)",9)+H85.t(x1,y0+13,"rpm 6,000","end","var(--mu)",9)+H85.t(x0+4,y1-6,"Fu (N)","start","var(--mu)",9);
 g+=H85.t(cx,14,on?"balanced: the two forces cancel, it runs still":`${f119(Fu,1)} N spins with it: the rotor shakes`,"middle",on?"var(--ok)":"var(--bad)",10);
 return {full:`<svg viewBox="0 0 300 ${cy+R+26}">`,g,css:Kr.css+Ks.css}};

/* ---------- 4. Mohr: the stress element ---------- */
PIC121.mohr32=function(v){const sx=+v.sx,sy=+v.sy,t=+v.txy,C=(sx+sy)/2,R=Math.hypot((sx-sy)/2,t),s1=C+R,s2=C-R,tp=.5*Math.atan2(2*t,sx-sy)*180/Math.PI,h=20,mx=Math.max(1,Math.abs(sx),Math.abs(sy),Math.abs(t),Math.abs(s1),Math.abs(s2)),k=28/mx;
 const nrm=(x,y,dx,dy,s,c)=>{if(Math.abs(s)<.5)return"";const L=Math.max(5,Math.abs(s)*k),o=s>0;return o?H85.a(x+dx*2,y+dy*2,x+dx*(2+L),y+dy*(2+L),c,1.8):H85.a(x+dx*(2+L),y+dy*(2+L),x+dx*2,y+dy*2,c,1.8)};
 const shr=(x,y,dx,dy,c)=>Math.abs(t)<.5?"":H85.a(x-dx*Math.min(h-3,Math.abs(t)*k/2),y-dy*Math.min(h-3,Math.abs(t)*k/2),x+dx*Math.min(h-3,Math.abs(t)*k/2),y+dy*Math.min(h-3,Math.abs(t)*k/2),c,1.6);
 const blk=(cx,cy)=>`<rect x="${cx-h}" y="${cy-h}" width="${2*h}" height="${2*h}" fill="color-mix(in srgb,var(--blue) 14%,var(--s2))" stroke="var(--tx)" stroke-width="1.2"/>`;
 const ax=78,ay=62,s=Math.sign(t)||1;
 let g=blk(ax,ay)+nrm(ax+h,ay,1,0,sx,"var(--blue)")+nrm(ax-h,ay,-1,0,sx,"var(--blue)")+nrm(ax,ay-h,0,-1,sy,"var(--ok)")+nrm(ax,ay+h,0,1,sy,"var(--ok)");
 g+=shr(ax+h+4,ay,0,-s,"var(--orange)")+shr(ax-h-4,ay,0,s,"var(--orange)")+shr(ax,ay-h-4,s,0,"var(--orange)")+shr(ax,ay+h+4,-s,0,"var(--orange)");
 g+=H85.t(ax,ay+h+44,"as given","middle","var(--mu)",9.5)+H85.t(ax+h+34,ay-4,`σx ${sx}`,"start","var(--blue)",9.5)+H85.t(ax,ay-h-34,`σy ${sy}`,"middle","var(--ok)",9.5)+H85.t(ax+h+34,ay+12,`τ ${t}`,"start","var(--orange)",9.5);
 const bx=226,by=62;g+=`<g transform="rotate(${(-tp).toFixed(2)} ${bx} ${by})">`+blk(bx,by)+nrm(bx+h,by,1,0,s1,"var(--bad)")+nrm(bx-h,by,-1,0,s1,"var(--bad)")+nrm(bx,by-h,0,-1,s2,"var(--blue)")+nrm(bx,by+h,0,1,s2,"var(--blue)")+`</g>`;
 g+=H85.t(bx,by+h+44,`turned ${f119(tp,1)}°: no shear`,"middle","var(--mu)",9.5)+H85.t(296,12,`σ1 ${f119(s1,0)} · σ2 ${f119(s2,0)} MPa`,"end","var(--bad)",9.5);
 return {g,h:132}};

/* ---------- 5. bolted joint ---------- */
PIC121.bolt=function(v){const Fi=+v.Fi,C=+v.C,P=+v.P,Fb=Math.max(Fi+C*P,P),Fc=Math.max(0,Fi-(1-C)*P),sep=Fc<=0&&P>0,gap=sep?Math.min(8,2+(P-Fi/(1-C))/3):0,cx=150,q=Math.min(1,Fb/30);
 const plate=(y,hh)=>`<rect x="40" y="${y}" width="220" height="${hh}" rx="3" fill="color-mix(in srgb,var(--tx) 22%,var(--s2))" stroke="var(--fa)"/>`;
 const yT=30-gap/2,yB=62+gap/2,bc=`color-mix(in srgb,var(--bad) ${Math.round(q*100)}%,var(--orange))`;
 let g=plate(yT,26)+plate(yB,26)+`<rect x="${cx-7}" y="${yT-14}" width="14" height="${yB+26-yT+28}" rx="2" fill="${bc}" opacity=".85"/><rect x="${cx-18}" y="${yT-16}" width="36" height="10" rx="2" fill="${bc}"/><rect x="${cx-18}" y="${yB+28}" width="36" height="10" rx="2" fill="${bc}"/>`;
 const cl=Math.max(0,Math.min(18,18*Fc/20));if(cl>1)[90,210].forEach(x=>{g+=H85.a(x,yT-4-cl,x,yT-3,"var(--ok)",2)+H85.a(x,yB+30+cl,x,yB+29,"var(--ok)",2)});
 const pl=4+22*P/30;if(P>0)[52,248].forEach(x=>{g+=H85.a(x,yT,x,yT-pl,"var(--bad)",2)+H85.a(x,yB+26,x,yB+26+pl,"var(--bad)",2)});
 g+=H85.t(cx+24,yT-8,`bolt ${f119(Fb,1)} kN`,"start",q>.6?"var(--bad)":"var(--orange)",10)+H85.t(258,yB+56,`P ${P} kN`,"end","var(--bad)",9.5);
 g+=H85.t(40,yB+56,sep?"separated: the bolt takes all of P":cl>1?`clamp ${f119(Fc,1)} kN left`:"clamp nearly gone","start",sep?"var(--bad)":"var(--ok)",10);
 if(sep)g+=H85.t(cx-24,(yT+26+yB)/2+3,"gap","end","var(--bad)",9);
 return {g,h:yB+62}};

/* ---------- 6. Roche limit, rebuilt ---------- */
try{DEMOS["x:cool-roche-1"]={pic85:1,t:"When the planet tears a moon apart",
 hint:"The planet pulls harder on the moon's near side than its far side, which stretches the moon. The moon's own gravity holds it together. Move it closer and the stretch grows as 1/d³ until it wins: a solid moon breaks up at 1.26·R·(ρp/ρm)^(1/3), a water moon, which bulges and stretches more, already at 2.44·R·(ρp/ρm)^(1/3).",
 ui:()=>pickc("w","Moon",[[1,"Water"],[0,"Solid"]],1)+slider("d","Distance d (planet radii)",1.1,5,.05,3)+slider("P","Planet density (kg/m³)",500,8000,10,5514)+slider("M","Moon density (kg/m³)",500,8000,10,3344),
 ro:()=>rof([["Breaks up inside","a"],["Stretch ÷ hold","b"],["Status","c"]]),
 run(v){const wat=+v.w==1,d=+v.d,P=+v.P,M=+v.M,lim=(wat?2.44:1.26)*Math.cbrt(P/M),tid=2*(P/M)/d**3,ratio=(lim/d)**3,brk=d<lim;
  /* b396: the planet is drawn with radius 1 R on its own axis (X(1) - X(0); it was 36 units = 0.78 R), the axis starts 8 further
     right so the disc stays in the frame, and the moon symbol (not to scale) shrinks when it would overlap the planet's surface */
  const X=r=>48+r*44.6,pr=X(1)-X(0),mx=X(d),cy=92,mr=Math.max(3,Math.min(13,(mx-X(1)-1)/1.35)),D=6,an=`${D}s ease-in-out ${ph122(D).toFixed(2)}s infinite`;
  const Gp=R119([[0,"color-mix(in srgb,var(--blue) 55%,var(--s2))"],[1,"color-mix(in srgb,var(--blue) 22%,var(--s2))"]]),mc=wat?"#4aa3ff":"#b9a58a",Gm=R119([[0,mc],[1,`color-mix(in srgb,${mc} 45%,var(--s2))`]]);
  let css="",g=`<defs>${Gp.def}${Gm.def}</defs><circle cx="${X(0)}" cy="${cy}" r="${pr}" fill="url(#${Gp.id})" stroke="var(--fa)"/>`;
  g+=`<path d="M${X(lim).toFixed(1)} ${cy-52}V${cy+52}" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="4 3"/>`+H85.t(Math.min(286,X(lim)+4),cy+54,`limit ${f119(lim,2)} R`,X(lim)>230?"end":"start","var(--bad)",9.5);
  for(let r=1;r<=5;r++)g+=`<path d="M${X(r)} ${cy+60}V${cy+66}" stroke="var(--fa)"/>`+H85.t(X(r),cy+78,r+(r==5?" R":""),"middle","var(--mu)",9);
  g+=`<path d="M${X(0)} ${cy+63}H${X(5)}" stroke="var(--fa)"/>`;
  if(!brk){const st=Math.min(.35,(ratio)*(wat?.35:.06));g+=`<ellipse cx="${mx}" cy="${cy}" rx="${(mr*(1+st)).toFixed(1)}" ry="${(mr*(1-st*.5)).toFixed(1)}" fill="url(#${Gm.id})" stroke="var(--fa)"/>`;
   const ta=Math.min(20,4+10*ratio),ha=10;g+=H85.a(mx-mr-2,cy,mx-mr-2-ta,cy,"var(--orange)",2)+H85.a(mx+mr+2,cy,mx+mr+2+ta*.8,cy,"var(--orange)",2)+H85.a(mx,cy-mr-2-ha,mx,cy-mr-2,"var(--ok)",2)+H85.a(mx,cy+mr+2+ha,mx,cy+mr+2,"var(--ok)",2)}
  else if(wat){/* a water moon spills into a ring arc */
   const K=K122("0%{transform:rotate(0deg)}100%{transform:rotate(-24deg)}");css+=K.css;const rr=mx-X(0);let arc="";for(let i=0;i<26;i++){const a=(-.38+i*.03),x=X(0)+rr*Math.cos(a),y=cy+rr*Math.sin(a)*.32;arc+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.6+2.4*Math.exp(-(((i-13)/7)**2))).toFixed(1)}" fill="${mc}" opacity=".85"/>`}
   g+=`<g class="m119" style="transform-box:view-box;transform-origin:${X(0)}px ${cy}px;animation:${K.nm} ${an} alternate">${arc}</g>`}
  else{const K=K122("0%,20%{transform:translate(0,0)}100%{transform:translate(var(--dx),var(--dy))}");css+=K.css;
   [[-6,-5,7],[6,-4,6],[-4,6,6],[7,6,5],[0,0,5]].map(q=>q.map(u=>+(u*mr/13).toFixed(1))).forEach(([dx,dy,r])=>{g+=`<circle class="m119" cx="${mx+dx}" cy="${cy+dy}" r="${r}" fill="url(#${Gm.id})" stroke="var(--fa)" style="--dx:${dx*1.2}px;--dy:${dy*1.2}px;animation:${K.nm} ${an} alternate"/>`})}
  g+=H85.t(mx,cy-mr-26,`${wat?"water":"solid"} moon`,"middle","var(--mu)",9.5);
  /* stretch vs hold */
  const bx=150,bw=136,s=Math.min(1,ratio/2),hld=.5,y0=10;
  g+=H85.t(bx-6,y0+9,"stretch","end","var(--orange)",9.5)+`<rect x="${bx}" y="${y0}" width="${bw}" height="10" rx="3" fill="var(--s2)"/><rect x="${bx}" y="${y0}" width="${(bw*s).toFixed(1)}" height="10" rx="3" fill="var(--orange)" opacity=".85"/>`;
  g+=H85.t(bx-6,y0+25,"hold","end","var(--ok)",9.5)+`<rect x="${bx}" y="${y0+16}" width="${bw}" height="10" rx="3" fill="var(--s2)"/><rect x="${bx}" y="${y0+16}" width="${(bw*hld).toFixed(1)}" height="10" rx="3" fill="var(--ok)" opacity=".85"/>`;
  g+=H85.t(X(0),cy+3,"planet","middle","var(--mu)",9);
  const st=brk?(wat?"Inside the limit: it spills into a ring":"Inside the limit: it breaks apart"):ratio>.7?"Close: stretched but holding":"Holding together";
  return {svg:`<svg viewBox="0 0 300 ${cy+86}"><style>${css}</style><g stroke="none">${g}</g></svg>`,lab:{w:wat?"Water":"Solid",d:f119(d,2)+" R",P:P+" kg/m³",M:M+" kg/m³"},
   out:{a:`${f119(lim,3)} planet radii`,b:f119(ratio,ratio<10?2:0)+(brk?" (stretch wins)":""),c:st}}}}}catch(e){}

/* ---------- 7. datums, rebuilt ---------- */
try{delete PIC85["gdt-datums-1"]}catch(e){}
try{DEMOS["x:gdt-datums-1"]={pic85:1,t:"Locking down a part, 3-2-1",
 hint:"A datum is a perfect plane the part rests on. The first one it touches (primary) takes 3 degrees of freedom: one slide and two tilts. The second (secondary) takes 2, the third (tertiary) the last 1. Switch datums on and watch which motions the block still has.",
 ui:()=>pickc("A","Datum A (bottom)",[[0,"Off"],[1,"On"]],1)+pickc("B","Datum B (back)",[[0,"Off"],[1,"On"]],0)+pickc("C","Datum C (side)",[[0,"Off"],[1,"On"]],0),
 ro:()=>rof([["Degrees of freedom removed","a"],["Degrees of freedom left","b"],["Contact points used","c"]]),
 run(v){const on=["A","B","C"].filter(k=>+v[k]==1),nrm={A:"z",B:"y",C:"x"},oth={x:["y","z"],y:["x","z"],z:["x","y"]},free={tx:1,ty:1,tz:1,rx:1,ry:1,rz:1},role={};
  on.forEach((k,i)=>{const n=nrm[k];role[k]=i;delete free["t"+n];if(i==0)oth[n].forEach(a=>delete free["r"+a]);if(i==1)delete free["r"+nrm[on[0]]]});
  const left=Object.keys(free).length,used=on.reduce((s,k,i)=>s+[3,2,1][i],0);
  const s=19,ox=150,oy=58,P=(x,y,z)=>[ox+(x-y)*.866*s,oy+(x+y)*.5*s-z*s],pt=a=>a.map(p=>P(...p).map(q=>q.toFixed(1)).join(" ")).join("L");
  const pl=(k,pts,lbl,lp)=>{const o=+v[k]==1,c=o?"var(--ok)":"var(--fa)";return `<path d="M${pt(pts)}Z" fill="${c}" fill-opacity="${o?.16:.05}" stroke="${c}" stroke-width="${o?1.4:1}" ${o?"":'stroke-dasharray="3 3"'}/>`+H85.t(...P(...lp),lbl+(o?` · ${["primary","secondary","tertiary"][role[k]]}`:""),"middle",o?"var(--ok)":"var(--mu)",9)};
  let g=pl("B",[[-.6,0,-.2],[4.8,0,-.2],[4.8,0,3],[-.6,0,3]],"B",[2.1,0,3.45])+pl("C",[[0,-.6,-.2],[0,3.8,-.2],[0,3.8,3],[0,-.6,3]],"C",[0,4.6,3.2])+pl("A",[[-.6,-.6,0],[4.8,-.6,0],[4.8,3.8,0],[-.6,3.8,0]],"A",[5.6,4.6,0]);
  /* free motions: small sinusoids, one per free DOF, different periods */
  const D=6,tr={tx:[.866,.5],ty:[-.866,.5],tz:[0,-1]},rot={rx:-1,ry:1,rz:1};const cx=P(2,1.5,1)[0],cy=P(2,1.5,1)[1];
  const fr=smp126(48,t=>{let dx=0,dy=0,a=0;Object.keys(free).forEach((k,i)=>{const w=Math.sin(2*Math.PI*(t*(i%2?1:2)+i*.17));if(tr[k]){dx+=tr[k][0]*5*w;dy+=tr[k][1]*5*w}else a+=rot[k]*(k=="rz"?6:3)*w});return `transform:translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) rotate(${a.toFixed(2)}deg)`});
  const K=K122(fr),Gb=G119([[0,"color-mix(in srgb,var(--tx) 32%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 16%,var(--s2))"]],0,0,0,1);   /* b396: a steel block, not navy */
  const box=`<path d="M${pt([[0,3,2],[4,3,2],[4,3,0],[0,3,0]])}Z" fill="color-mix(in srgb,var(--tx) 22%,var(--s2))" stroke="var(--tx)" stroke-width="1.2"/><path d="M${pt([[4,0,2],[4,3,2],[4,3,0],[4,0,0]])}Z" fill="color-mix(in srgb,var(--tx) 12%,var(--s2))" stroke="var(--tx)" stroke-width="1.2"/><path d="M${pt([[0,0,2],[4,0,2],[4,3,2],[0,3,2]])}Z" fill="url(#${Gb.id})" stroke="var(--tx)" stroke-width="1.2"/>`;
  g+=`<defs>${Gb.def}</defs><g class="m119" style="transform-box:view-box;transform-origin:${cx.toFixed(1)}px ${cy.toFixed(1)}px;${left?`animation:${K.nm} ${D}s ease-in-out ${ph122(D).toFixed(2)}s infinite`:""}">${box}</g>`;
  const cp={A:[[1,.8,0],[3.2,.8,0],[2,2.4,0]],B:[[1,0,.6],[3,0,1.4],[2.2,0,.4]],C:[[0,1.5,1],[0,.7,.5],[0,2.4,1.4]]};on.forEach((k,i)=>cp[k].slice(0,[3,2,1][i]).forEach(p=>{const [x,y]=P(...p);g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="none" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="2 1.4"/>`}));   /* b396: the datum faces (bottom z = 0, back y = 0, side x = 0) are the three faces this view hides, so their contact points are hidden marks (dashed rings), not solid dots that read as sitting on the top and front faces */
  const names={tx:"move x",ty:"move y",tz:"move z",rx:"tilt x",ry:"tilt y",rz:"spin z"};let cxp=9;
  Object.keys(names).forEach(k=>{const f=free[k],w=50;g+=`<rect x="${cxp}" y="164" width="${w-6}" height="17" rx="4" fill="${f?"color-mix(in srgb,var(--orange) 22%,var(--s2))":"var(--s2)"}" stroke="${f?"var(--orange)":"var(--line)"}"/>`+H85.t(cxp+(w-6)/2,176.5,names[k],"middle",f?"var(--orange)":"var(--mu)",9);cxp+=w-3});
  g+=H85.t(150,198,left?`${left} of 6 motions left: it can still ${left>3?"slide and tip":"move"}`:"all 6 locked: the part is located","middle",left?"var(--mu)":"var(--ok)",10);
  return {svg:`<svg viewBox="0 0 300 206"><style>${K.css}</style><g stroke="none">${g}</g></svg>`,lab:{A:+v.A?"On":"Off",B:+v.B?"On":"Off",C:+v.C?"On":"Off"},out:{a:String(6-left),b:String(left),c:String(used)}}}}}catch(e){}

LD121.push("mech-vibration-resonance-1","mech-vibration-resonance-4","mech-vibration-resonance-5","mech-mohr-1","mech3");
inst121();
try{[
 {b:"b126",k:"msd126",t:"Mass ringing on a spring",c:"Forced response demo: mass knocked and ringing at fn; raise ζ and it dies out fast.",go:["lab","mech-vibration-resonance-1"]},
 {b:"b126",k:"cb126",t:"Shaft whirl",c:"Campbell demo: shaft bows and whirls when the critical speed is inside the operating range.",go:["lab","mech-vibration-resonance-4"]},
 {b:"b126",k:"ub126",t:"Balance weight Off/On",c:"Unbalance demo: Correction weight Off shakes the rotor; On it runs still.",go:["lab","mech-vibration-resonance-5"]},
 {b:"b126",k:"mo126",t:"Stress block",c:"Mohr's circle: the element as given and turned by θp with only σ1, σ2.",go:["lab","mech-mohr-1"]},
 {b:"b126",k:"bj126",t:"Bolted joint pulled apart",c:"Bolted joint demo: P pulls the plates, clamp arrows shrink, past separation a gap opens.",go:["lab","mech3"]},
 {b:"b126",k:"ro126",t:"Roche rebuilt",c:"Roche limit: no graph; pick Water/Solid, slide the moon in; it stretches, then spills into a ring or breaks.",go:["lab","cool-roche-1"]},
 {b:"b126",k:"dt126",t:"Choose datums",c:"Datums demo: switch A, B, C on; the block jiggles only in the motions still free; nothing clipped.",go:["lab","gdt-datums-1"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
