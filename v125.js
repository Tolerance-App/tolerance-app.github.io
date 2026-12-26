/* ===== v125 (2026-11-28): aero pictures: air flowing over a wing, a rocket's propellant and Δv, jets trading mass for speed, the aircraft pitching about its CG, the elevator at trim, the tail in the wake, a banked turn =====
   Seth's b120 flags ("Visual" on each): aero1 lift, aero2 rocket, aero-propulsion-1/2/4, aero-stability-control-2/3/4,
   aero-aerodynamics-3 ("Viausl"). Pictures above the existing plots (PIC121); sliders, readouts and ideas unchanged.
   1. aero1 Lift and speed: a cambered airfoil at an angle of attack that grows with CL, streamlines whose dots run
      faster over the top and turn down behind it, lift against the 10 kN weight: climbs, holds or sinks.
   2. aero2 Rocket equation: the rocket with its propellant share (1 − 1/MR) filled in the tank, a plume that grows with
      ve, and a Δv bar against the ≈ 9.4 km/s launch budget.
   3. aero-propulsion-1: one engine, its jet as wide as the mass flow and as fast as ΔV = F/ṁ; the jet glows with the
      kinetic power left in it. 4. aero-propulsion-2: tanks feeding a chamber (feed dots ∝ ṁ) and the exhaust at
      ve = Isp·g0. 5. aero-propulsion-4: air in at the flight speed, out at the exhaust speed, and the wake you leave
      behind (Ve − V0 in the ground frame), with the efficiency.
   6. aero-stability-control-2: the aircraft with its CG and neutral point on the chord; it pitches after a gust and
      settles (CG ahead), holds (at the neutral point) or diverges (behind it).
   7. -3: the tail with the elevator at the trim deflection inside its ±10° travel; beyond it the elevator sits at the
      stop in red. 8. -4: flow over the tail at the local speed, the tail force and the 2 m arm to the CG.
   9. aero-aerodynamics-3 Stall in a turn: front view banked at φ; lift tilts with the wings and must grow to n·W so its
      vertical part still holds the weight, the sideways part turns the aircraft. */
try{FB.ver="b125"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Aerospace demos now show the aircraft and engines: air flowing over a wing, a rocket's propellant, jets, pitch stability, the elevator at trim and a banked turn."]})}catch(e){}

/* side-view airliner body (from b121), centred on (165,98) in its own units */
function plane125(tx,ty,s,rot,extra){const fus=G119([[0,"color-mix(in srgb,var(--tx) 30%,var(--s2))"],[.55,"color-mix(in srgb,var(--tx) 14%,var(--s2))"],[1,"var(--s2)"]],0,0,0,1),sk="var(--fa)";
 return `<defs>${fus.def}</defs><g transform="translate(${tx} ${ty}) rotate(${rot||0}) scale(${s}) translate(-165 -98)">`+
 `<path d="M70 93L57 60C56 57 57.5 55.5 60.5 55.5L69 55.5C72 55.5 74 57 76 60L101 89Z" fill="url(#${fus.id})" stroke="${sk}" stroke-width="1"/>`+
 `<path d="M64 96C82 99 108 107 116 107L232 107C250 107 264 104 273 98.5C265 92.5 251 88 233 88L104 89C88 89.5 74 92 64 96Z" fill="url(#${fus.id})" stroke="${sk}" stroke-width="1"/>`+
 `<path d="M56 95.5C64 92.5 84 92.5 94 95C84 97.5 64 98 56 95.5Z" fill="color-mix(in srgb,var(--tx) 30%,var(--s2))" stroke="${sk}" stroke-width=".8"/>`+
 `<path d="M197 101C197 97.5 189 96 177 96C161 96 141 99 125 102.5C141 104 166 105 182 105C192 105 197 103.5 197 101Z" fill="color-mix(in srgb,var(--tx) 30%,var(--s2))" stroke="${sk}" stroke-width=".8"/>`+
 `<path d="M249 92.5C255 90.5 262 91.5 267 95.5L252 95.5C250 95.5 249 94 249 92.5Z" fill="color-mix(in srgb,var(--tx) 22%,var(--bg))" stroke="${sk}" stroke-width=".8"/>`+(extra||"")+`</g>`}
/* straight lanes of dots: from x0 to x1 at y, speed per piece [[xEnd,speed]...] */
function lane125(y,x0,pieces,n,r,c){const pts=[[x0,y]],sp=[];pieces.forEach(([x,s])=>{pts.push([x,y]);sp.push(s)});return along123(pts,sp,n,r,c,Math.abs(Math.sin(y*12.9898)*43758.5453)%1)}

/* ---------- 1. aero1: airfoil and streamlines ---------- */
PIC121.lift=function(v){const rho=+(v.rho||1.225),V=+v.V,cl=+v.cl,S=16,W=1e4,L=.5*rho*V*V*S*cl,cy=58,c=124,xle=88,aoa=Math.max(-2,Math.min(14,(cl-.35)/.1)),ra=aoa*Math.PI/180;
 /* NACA 4412-like section, rotated nose-up by aoa about the quarter chord */
 const yt=x=>5*.12*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1015*x**4),yc=x=>x<.4?.04/.16*(.8*x-x*x):.04/.36*(.2+.8*x-x*x);
 const R=(x,y)=>{const px=xle+x*c,py=cy-y*c,qx=xle+.25*c;return [qx+(px-qx)*Math.cos(ra)-(py-cy)*Math.sin(ra),cy+(px-qx)*Math.sin(ra)+(py-cy)*Math.cos(ra)]};
 const up=[],lo=[];for(let i=0;i<=40;i++){const x=(1-Math.cos(Math.PI*i/40))/2;up.push(R(x,yc(x)+yt(x)));lo.push(R(x,yc(x)-yt(x)))}
 const foil="M"+up.map(p=>p.map(q=>q.toFixed(1)).join(" ")).join("L")+"L"+lo.slice().reverse().map(p=>p.map(q=>q.toFixed(1)).join(" ")).join("L")+"Z";
 const xte=up[40][0],yte=up[40][1],dw=Math.tan((2+3*cl)*Math.PI/180);
 const surf=(x,top)=>{const arr=top?up:lo;let best=arr[0];for(const p of arr)if(Math.abs(p[0]-x)<Math.abs(best[0]-x))best=p;return best[1]};
 const stream=d=>{const pts=[],k=Math.exp(-Math.abs(d)/22),top=d<0;for(let x=6;x<=294;x+=12){let e;const xl=up[0][0];
  if(x<xl)e=(surf(xl,top)-cy)*Math.exp(-(xl-x)/26)-(xl-x)*dw*.15*k;else if(x<=xte)e=surf(x,top)-cy;else e=(yte-cy)+(x-xte)*dw;
  pts.push([x,+(cy+d+e*(top?k:k)).toFixed(1)])}return pts};
 const sp=s=>Math.max(6,Math.min(140,s*V*.9));let g="",css="";
 [[-34,1.08],[-16,1.22],[-6,1.32],[7,.9],[18,.95],[34,.98]].forEach(([d,f],i)=>{const P=stream(d);g+=`<path d="M${P.map(p=>p.join(" ")).join("L")}" stroke="var(--line)" stroke-width="1" fill="none"/>`;
  const A=along123(P,P.slice(1).map(()=>sp(f)),7,1.8,d<0?"var(--blue)":"color-mix(in srgb,var(--blue) 55%,var(--mu))");g+=A.g;css+=A.css});
 const Gf=G119([[0,"color-mix(in srgb,var(--tx) 34%,var(--s2))"],[1,"var(--s2)"]],0,0,0,1);
 g=`<defs>${Gf.def}</defs>`+g+`<path d="${foil}" fill="url(#${Gf.id})" stroke="var(--tx)" stroke-width="1.2"/>`;
 const qx=xle+.25*c,Ll=Math.min(66,40*L/W),ok=Math.abs(L/W-1)<.03;
 g+=H85.a(qx,cy-8,qx,cy-8-Ll,"var(--ok)",2.4)+H85.a(qx+16,cy+6,qx+16,cy+46,"var(--bad)",2.2);
 g+=H85.t(qx-6,Math.max(10,cy-12-Ll+8),`lift ${f119(L/1000,1)} kN`,"end","var(--ok)",10.5)+H85.t(qx+22,cy+42,"weight 10 kN","start","var(--bad)",10);
 g+=H85.t(296,108,ok?"lift = weight: level":L>W?"lift > weight: climbs":"lift < weight: sinks","end",ok?"var(--ok)":L>W?"var(--ok)":"var(--bad)",10.5);
 g+=H85.t(6,108,`angle of attack ≈ ${f119(aoa,0)}°`,"start","var(--mu)",9.5);
 return {g,h:118,css}};

/* ---------- 2. aero2: rocket ---------- */
PIC121.rocket=function(v){const ve=+v.ve,mr=+v.mr,pf=1-1/mr,dv=ve*Math.log(mr)/1000,x=46,top=8,bot=86,tk0=26,tk1=78,pl=10+30*(ve-2000)/2500;
 const Kf=K122("0%,100%{transform:scaleY(1)}35%{transform:scaleY(.86)}70%{transform:scaleY(1.06)}"),Gp=G119([[0,"#fff3c4"],[.35,"var(--orange)"],[1,"var(--bad)",0]],0,0,0,1);
 let g=`<defs>${Gp.def}</defs><path class="m119" d="M${x-7} ${bot+2}L${x+7} ${bot+2}L${x+3} ${bot+2+pl}L${x} ${bot+6+pl}L${x-3} ${bot+2+pl}Z" fill="url(#${Gp.id})" style="transform-box:view-box;transform-origin:${x}px ${bot+2}px;animation:${Kf.nm} 1.8s ease-in-out ${ph122(1.8).toFixed(2)}s infinite"/>`;
 g+=`<path d="M${x-10} ${bot}V24C${x-10} 14 ${x} ${top} ${x} ${top}C${x} ${top} ${x+10} 14 ${x+10} 24V${bot}Z" fill="var(--s3)" stroke="var(--tx)" stroke-width="1.2"/><path d="M${x-10} ${bot-14}L${x-18} ${bot+2}H${x-10}ZM${x+10} ${bot-14}L${x+18} ${bot+2}H${x+10}Z" fill="var(--s3)" stroke="var(--tx)" stroke-width="1"/>`;
 const fh=(tk1-tk0)*pf;g+=`<rect x="${x-7}" y="${tk0}" width="14" height="${tk1-tk0}" rx="2" fill="var(--s1)" stroke="var(--fa)" stroke-width=".8"/><rect x="${x-7}" y="${(tk1-fh).toFixed(1)}" width="14" height="${fh.toFixed(1)}" rx="2" fill="var(--orange)" opacity=".75"/>`;
 g+=H85.t(x+22,(tk0+tk1)/2,`${f119(pf*100,0)}% propellant`,"start","var(--orange)",10)+H85.t(x+22,(tk0+tk1)/2+13,`ve ${ve} m/s`,"start","var(--mu)",9.5);
 const bx=150,bw=140,mx=12,X=d=>bx+bw*Math.min(1,d/mx),by=48;
 g+=`<rect x="${bx}" y="${by}" width="${bw}" height="12" rx="3" fill="var(--s2)" stroke="var(--fa)"/><rect x="${bx}" y="${by}" width="${(X(dv)-bx).toFixed(1)}" height="12" rx="3" fill="${dv>=9.4?"var(--ok)":"var(--blue)"}" opacity=".85"/>`;
 g+=`<path d="M${X(9.4).toFixed(1)} ${by-6}V${by+18}" stroke="var(--bad)" stroke-width="1.6" stroke-dasharray="3 2"/>`+H85.t(X(9.4),by+30,"orbit ≈ 9.4","middle","var(--bad)",9);
 g+=H85.t(bx,by-8,`Δv ${f119(dv,2)} km/s`,"start",dv>=9.4?"var(--ok)":"var(--blue)",11)+H85.t(bx+bw,by-8,"0–12 km/s","end","var(--mu)",8.5);
 g+=H85.t(220,100,dv>=9.4?"one stage could reach orbit":"one stage falls short: stage it","middle","var(--mu)",9.5);
 return {g,h:Math.max(108,bot+10+pl),css:Kf.css}};

/* engine nacelle (side cut) centred at cx, cy, half height h */
function nac125(cx,cy,h,len){const x0=cx-len/2,x1=cx+len/2,G=G119([[0,"color-mix(in srgb,var(--tx) 32%,var(--s2))"],[1,"var(--s2)"]],0,0,0,1);
 const cowl=sg=>{const y=cy-sg*h,o=-sg;return `M${x0} ${y}C${x0} ${y+o*7} ${x0+len*.25} ${y+o*10} ${x0+len*.55} ${y+o*9}C${x0+len*.8} ${y+o*8} ${x1} ${y+o*5} ${x1} ${y+o*2}L${x1} ${y}C${x0+len*.6} ${y+o*.5} ${x0+len*.2} ${y+sg*1.5} ${x0} ${y}Z`};
 return `<defs>${G.def}</defs><path d="M${x0+8} ${cy-h+2}V${cy+h-2}" stroke="var(--fa)" stroke-width="2.4" stroke-dasharray="1.5 2.5"/><ellipse cx="${x0+8}" cy="${cy}" rx="5" ry="${Math.max(3,h*.28)}" fill="var(--s3)" stroke="var(--fa)"/><path d="${cowl(1)}" fill="url(#${G.id})" stroke="var(--tx)" stroke-width="1"/><path d="${cowl(-1)}" fill="url(#${G.id})" stroke="var(--tx)" stroke-width="1"/>`}

/* ---------- 3. aero-propulsion-1: same thrust, different jets ---------- */
PIC121["x:aero-propulsion-1"]=function(v){const F=+v.F,m=+v.m,dV=F*1000/m,P=F*F*1e6/(2*m)/1e6,cy=50,h=8+24*Math.sqrt((m-20)/980),vin=18,vo=Math.min(260,vin+14*Math.log2(1+dV/25));
 const lanes=Math.max(2,Math.min(6,Math.round(h/6)));let g="",css="";
 const glow=Math.min(1,Math.log10(1+P)/2.2),Gj=G119([[0,"var(--orange)",.15+.5*glow],[1,"var(--orange)",0]],150,296,0,0,1);
 g+=`<defs>${Gj.def}</defs><path d="M150 ${cy-h+4}L296 ${cy-h-6}V${cy+h+6}L150 ${cy+h-4}Z" fill="url(#${Gj.id})"/>`;
 for(let i=0;i<lanes;i++){const y=cy-h+6+(2*h-12)*(lanes>1?i/(lanes-1):.5),A=lane125(+y.toFixed(1),6,[[90,vin],[150,(vin+vo)/2],[296,vo]],9,1.9,"var(--tx)");g+=A.g;css+=A.css}
 g+=nac125(120,cy,h,64);
 g+=H85.t(6,12,`ṁ ${m} kg/s in`,"start","var(--mu)",9.5)+H85.t(296,12,`ΔV ${f119(dV,dV<100?1:0)} m/s out`,"end","var(--orange)",10.5);
 g+=H85.t(150,cy+h+22,`same ${F} kN thrust · ${f119(P,P<10?2:1)} MW left in the jet`,"middle",glow>.6?"var(--bad)":"var(--mu)",10);
 return {g,h:cy+h+30,css}};

/* ---------- 4. aero-propulsion-2: Isp and propellant flow ---------- */
PIC121["x:aero-propulsion-2"]=function(v){const F=+v.F,I=+v.I,ve=I*9.81,md=F*1000/ve,cy=46,fr=Math.min(1,Math.log10(1+md)/2.5);
 const feed=n=>Math.max(2,Math.min(12,Math.round(2+10*fr)));let g="",css="";
 [[28,24,"var(--blue)","oxidiser"],[28,70,"var(--orange)","fuel"]].forEach(([x,y,c,t])=>{g+=`<circle cx="${x}" cy="${y}" r="17" fill="color-mix(in srgb,${c} 30%,var(--s2))" stroke="var(--fa)"/>`+H85.t(x,y+4,t,"middle","var(--mu)",8);
  const A=along123([[x+17,y],[96,y],[104,cy]],[14+40*fr,14+40*fr],feed(),2,c);g+=wire123(`M${x+17} ${y}H96L104 ${cy}`,3)+A.g;css+=A.css});
 const vo=Math.max(30,Math.min(240,ve/12));for(let i=0;i<4;i++){const y=cy-9+i*6,A=lane125(y,142,[[296,vo]],8,1.8,"#ffd59a");g+=A.g;css+=A.css}
 g+=`<path d="M104 ${cy-14}H126L144 ${cy-6}L166 ${cy-20}V${cy+20}L144 ${cy+6}L126 ${cy+14}H104Z" fill="var(--s3)" stroke="var(--tx)" stroke-width="1.2"/>`+H85.t(120,cy+4,"burn","middle","var(--bad)",8.5);
 g+=H85.t(296,12,`ve = Isp·g0 = ${f119(ve,0)} m/s`,"end","var(--orange)",10.5)+H85.t(296,cy+36,`burns ${f119(md,md<10?2:0)} kg/s for ${F} kN`,"end","var(--blue)",10.5);
 return {g,h:96,css}};

/* ---------- 5. aero-propulsion-4: propulsive efficiency ---------- */
PIC121["x:aero-propulsion-4"]=function(v){const V0=+v.V0,Ve=+v.Ve,eff=200/(1+Ve/V0),cy=40,s=x=>Math.max(8,Math.min(220,x/5)),thrust=Ve>V0;
 let g="",css="";for(let i=0;i<4;i++){const y=cy-12+i*8,A=lane125(y,6,[[100,s(V0)],[150,s((V0+Ve)/2)],[296,s(Ve)]],8,1.9,"var(--tx)");g+=A.g;css+=A.css}
 g+=nac125(124,cy,16,60)+H85.t(6,10,`air in at V0 = ${V0} m/s`,"start","var(--mu)",9.5)+H85.t(296,10,`out at Ve = ${Ve} m/s`,"end","var(--orange)",9.5);
 const w=Ve-V0,L=Math.min(120,Math.abs(w)/6);g+=`<path d="M40 82H260" stroke="var(--line)" stroke-width="1"/>`;
 if(Math.abs(w)>.5)g+=H85.a(180,74,180+(w>0?L:-L),74,w>0?"var(--orange)":"var(--bad)",2.2)+H85.t(176,78,"wake left behind","end","var(--mu)",9)+H85.t(186+(w>0?L:-L)*(w>0?1:0),66,`${f119(Math.abs(w),0)} m/s`,"start",w>0?"var(--orange)":"var(--bad)",9.5);
 g+=H85.t(150,100,thrust?`efficiency ${sig(eff,3)}%: slower exhaust wastes less`:"exhaust slower than flight: no thrust","middle",thrust?"var(--ok)":"var(--bad)",10.5);
 return {g,h:108,css}};

/* ---------- 6. aero-stability-control-2: CG and neutral point ---------- */
PIC121["x:aero-stability-control-2"]=function(v){const cg=+v.cg,SM=(1.2-cg)/2,D=7,X=m=>105+m*60,cx=X(cg),cy=46;
 let fr="";for(let i=0;i<=40;i++){const t=i/40,tt=t*D;let a;
  if(SM>.01)a=8*Math.exp(-tt/(1.2/(SM*8+.1)))*Math.cos(2*Math.PI*tt/1.6);else if(SM>-.01)a=6*Math.cos(2*Math.PI*tt/2.2);else a=Math.min(14,1.2*Math.exp(tt*(-SM*6+.25)))*(t>.85?(1-t)/.15:1);
  fr+=`${(t*100).toFixed(1)}%{transform:rotate(${(-a).toFixed(2)}deg)}`}
 const K=K122(fr);
 let g=`<g class="m119" style="transform-box:view-box;transform-origin:${cx}px ${cy}px;animation:${K.nm} ${D}s ease-in-out ${ph122(D).toFixed(2)}s infinite">`+plane125(150,cy,.9,0)+`</g>`;
 g+=`<path d="M${X(0)} 86H${X(2)}" stroke="var(--fa)" stroke-width="1.4"/>`;for(let m=0;m<=2;m+=.5)g+=`<path d="M${X(m)} 82V90" stroke="var(--fa)"/>`+H85.t(X(m),100,m+(m==2?" m":""),"middle","var(--mu)",8.5);
 g+=`<path d="M${X(1.2)-5} 74L${X(1.2)+5} 74L${X(1.2)} 83Z" fill="var(--blue)"/>`+H85.t(X(1.2)+8,72,"neutral pt","start","var(--blue)",9);
 g+=`<circle cx="${cx}" cy="${cy}" r="5" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.2"/><path d="M${cx} ${cy-5}A5 5 0 0 1 ${cx+5} ${cy}H${cx}Z M${cx} ${cy+5}A5 5 0 0 1 ${cx-5} ${cy}H${cx}Z" fill="var(--tx)"/><path d="M${cx} ${cy+6}V82" stroke="var(--tx)" stroke-width="1" stroke-dasharray="2 2"/>`;
 g+=H85.t(cx-8,80,"CG","end","var(--tx)",9.5);
 g+=H85.t(296,12,SM>.01?`margin ${f119(SM,2)}: a gust dies out`:SM>-.01?"at the neutral point: no return":`margin ${f119(SM,2)}: it diverges`,"end",SM>.01?"var(--ok)":SM>-.01?"var(--orange)":"var(--bad)",10.5);
 return {g,h:106,css:K.css}};

/* ---------- 7. aero-stability-control-3: elevator at trim ---------- */
PIC121["x:aero-stability-control-3"]=function(v){const SM=+v.margin,CL=+v.liftCoeff,d=(SM*CL-.02)/(-.01),dd=Math.max(-10,Math.min(10,d)),out=Math.abs(d)>10,hx=170,hy=52;
 let g=`<path d="M40 ${hy}C40 ${hy-6} 60 ${hy-8} 100 ${hy-6}L${hx} ${hy-3}L${hx} ${hy+3}L100 ${hy+5}C60 ${hy+6} 40 ${hy+5} 40 ${hy}Z" fill="color-mix(in srgb,var(--tx) 26%,var(--s2))" stroke="var(--tx)" stroke-width="1.1"/>`;
 const P=a=>[hx+70*Math.cos(a*Math.PI/180),hy+70*Math.sin(a*Math.PI/180)],[ax,ay]=P(-10),[bx,by]=P(10);
 g+=`<path d="M${hx} ${hy}L${ax.toFixed(1)} ${ay.toFixed(1)}A70 70 0 0 1 ${bx.toFixed(1)} ${by.toFixed(1)}Z" fill="var(--blue)" opacity=".08"/><path d="M${ax.toFixed(1)} ${ay.toFixed(1)}A70 70 0 0 1 ${bx.toFixed(1)} ${by.toFixed(1)}" stroke="var(--blue)" stroke-width="1" stroke-dasharray="3 2" fill="none"/>`;
 g+=H85.t(ax+4,ay-4,"−10°","start","var(--mu)",8.5)+H85.t(bx+4,by+10,"+10°","start","var(--mu)",8.5);
 /* b396: SVG rotate(+) is clockwise on screen, which drops the trailing edge (right of the hinge); the -10 deg label is the upper stop,
    so a negative (trailing edge up) deflection is rotate(dd), not rotate(-dd): it drooped toward +10 deg while the text said "up" */
 g+=`<g transform="rotate(${dd.toFixed(2)} ${hx} ${hy})"><path d="M${hx} ${hy-3}L${hx+62} ${hy-.6}L${hx+62} ${hy+.6}L${hx} ${hy+3}Z" fill="${out?"var(--bad)":"var(--orange)"}" stroke="var(--tx)" stroke-width="1"/></g><circle cx="${hx}" cy="${hy}" r="2.5" fill="var(--tx)"/>`;
 g+=H85.t(40,16,"tailplane","start","var(--mu)",9)+H85.t(296,16,out?`needs ${f119(d,1)}°: past the stop`:`trim at ${f119(d,1)}° (${d<0?"trailing edge up":"trailing edge down"})`,"end",out?"var(--bad)":"var(--orange)",10.5);
 g+=H85.t(296,108,out?"no trim left: move the CG or fly another CL":`${f119(10-Math.abs(d),1)}° of travel to spare`,"end",out?"var(--bad)":"var(--ok)",9.5);
 return {g,h:116}};

/* ---------- 8. aero-stability-control-4: tail in local flow ---------- */
PIC121["x:aero-stability-control-4"]=function(v){const Vt=+v.tailSpeed,q=.5*Vt*Vt,Ft=q*.5,M=Ft*2,cy=60,tx=230,cgx=70;
 let g="",css="";for(let i=0;i<4;i++){const y=cy-26+i*14+(i>1?14:0),A=lane125(y,150,[[296,Vt*4]],7,1.9,"var(--blue)");g+=`<path d="M150 ${y}H296" stroke="var(--line)" stroke-width="1"/>`+A.g;css+=A.css}
 g+=`<path d="M${cgx} ${cy}H${tx}" stroke="var(--fa)" stroke-width="3"/><path d="M${tx-26} ${cy}C${tx-26} ${cy-5} ${tx-10} ${cy-6} ${tx+30} ${cy-2}V${cy+2}C${tx-10} ${cy+5} ${tx-26} ${cy+5} ${tx-26} ${cy}Z" fill="color-mix(in srgb,var(--tx) 30%,var(--s2))" stroke="var(--tx)"/>`;
 g+=`<circle cx="${cgx}" cy="${cy}" r="6" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.2"/><path d="M${cgx} ${cy-6}A6 6 0 0 1 ${cgx+6} ${cy}H${cgx}Z M${cgx} ${cy+6}A6 6 0 0 1 ${cgx-6} ${cy}H${cgx}Z" fill="var(--tx)"/>`+H85.t(cgx,cy+20,"CG","middle","var(--tx)",9.5);
 const L=6+34*Ft/112.5;g+=H85.a(tx,cy-6,tx,cy-6-L,"var(--ok)",2.4)+H85.t(tx-6,cy-10-L+10,`${f119(Ft,0)} N`,"end","var(--ok)",10);
 g+=`<path d="M${cgx} ${cy+28}H${tx}" stroke="var(--mu)" stroke-width="1"/><path d="M${cgx} ${cy+24}V${cy+32}M${tx} ${cy+24}V${cy+32}" stroke="var(--mu)"/>`+H85.t((cgx+tx)/2,cy+42,"arm 2 m","middle","var(--mu)",9);
 g+=H85.t(296,118,`local Vt ${Vt} m/s · q ${f119(q,0)} Pa`,"end","var(--blue)",10)+H85.t(6,118,`moment up to ${f119(M,0)} N·m`,"start","var(--ok)",10.5);
 return {g,h:124,css}};

/* ---------- 9. aero-aerodynamics-3: banked turn, front view ---------- */
PIC121.turnstall=function(v){const Vs=+v.Vs,ph=+v.ph,n=1/Math.cos(ph*Math.PI/180),cx=110,cy=58,W=34,L=W*n,r=ph*Math.PI/180;
 let g=`<g transform="rotate(${ph} ${cx} ${cy})"><path d="M${cx-78} ${cy+2}C${cx-40} ${cy-1} ${cx+40} ${cy-1} ${cx+78} ${cy+2}L${cx+78} ${cy+5}C${cx+40} ${cy+3} ${cx-40} ${cy+3} ${cx-78} ${cy+5}Z" fill="color-mix(in srgb,var(--tx) 30%,var(--s2))" stroke="var(--fa)"/><circle cx="${cx}" cy="${cy+3}" r="10" fill="color-mix(in srgb,var(--tx) 22%,var(--s2))" stroke="var(--fa)"/><path d="M${cx-1.5} ${cy-7}L${cx-1} ${cy-24}H${cx+1}L${cx+1.5} ${cy-7}Z" fill="var(--s3)" stroke="var(--fa)"/></g>`;
 const ex=cx+L*Math.sin(r),ey=cy-L*Math.cos(r);
 g+=H85.a(cx,cy,ex,ey,"var(--ok)",2.6)+`<path d="M${cx} ${cy}V${cy-W}M${cx} ${cy-W}H${ex.toFixed(1)}" stroke="var(--ok)" stroke-width="1.2" stroke-dasharray="3 3" fill="none"/>`+H85.a(cx,cy+12,cx,cy+12+W,"var(--bad)",2.2);
 g+=H85.t(ex+6,ey+4,`lift = ${f119(n,2)}·W`,"start","var(--ok)",10.5)+H85.t(cx+6,cy+12+W,"W","start","var(--bad)",10)+H85.t((cx+ex)/2,cy-W-5,"turns it","middle","var(--mu)",8.5);
 g+=H85.t(296,96,`stall ${f119(Vs/Math.sqrt(Math.cos(r)),1)} m/s (level ${Vs})`,"end","var(--orange)",10.5)+H85.t(296,82,`bank ${ph}°`,"end","var(--mu)",9.5);
 return {g,h:104}};

LD121.push("aero1","aero2","aero-propulsion-1","aero-propulsion-2","aero-propulsion-4","aero-stability-control-2","aero-stability-control-3","aero-stability-control-4","aero-aerodynamics-3");
inst121();
try{[
 {b:"b125",k:"lf125",t:"Wing and streamlines",c:"Lift and speed: airfoil, dots faster over the top, downwash; lift vs weight says climbs/holds/sinks.",go:["lab","aero1"]},
 {b:"b125",k:"rk125",t:"Rocket propellant and Δv",c:"Rocket equation: tank fills with the propellant share, plume grows with ve, Δv bar vs 9.4 km/s.",go:["lab","aero2"]},
 {b:"b125",k:"j1_125",t:"Wide slow jet vs fast",c:"Same thrust, different jets: jet width = mass flow, speed = ΔV, glow = power wasted.",go:["lab","aero-propulsion-1"]},
 {b:"b125",k:"j2_125",t:"Tanks, chamber, exhaust",c:"Isp demo: feed dots = propellant flow, exhaust speed = Isp·g0.",go:["lab","aero-propulsion-2"]},
 {b:"b125",k:"j4_125",t:"Wake left behind",c:"Propulsive efficiency: air in at V0, out at Ve, the wake arrow is the waste.",go:["lab","aero-propulsion-4"]},
 {b:"b125",k:"s2_125",t:"CG vs neutral point",c:"CG margin: aircraft pitches after a gust and settles, holds or diverges as the CG moves aft.",go:["lab","aero-stability-control-2"]},
 {b:"b125",k:"s3_125",t:"Elevator at trim",c:"Trim demo: elevator at the trim angle inside ±10°, red at the stop when it runs out.",go:["lab","aero-stability-control-3"]},
 {b:"b125",k:"s4_125",t:"Tail in the wake",c:"Tail authority: local flow speed, tail force and the 2 m arm.",go:["lab","aero-stability-control-4"]},
 {b:"b125",k:"ts125",t:"Banked turn",c:"Stall in a turn: front view banked, lift tilts and grows to n·W.",go:["lab","aero-aerodynamics-3"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
