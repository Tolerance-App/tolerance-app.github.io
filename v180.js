/* ===== v180 (2026-12-06): Gears, the new first unit of Mechanical =====
   docs/REDESIGN_PLAN.md → O7. Seth: "make the Mechanical first unit an extra-nice gears unit (spur, helical,
   herringbone, visual vocab)". With the pick-3 model, unit 1 of each picked course is the free one, so this unit is
   what a new Mechanical player sees first.
   1. Four new lessons, new ids mech-gear-1 … 4, Machine design → branch "Gears". build() puts BUNDLE lessons after
      BASE, so a build wrapper moves them ahead of the first Mechanical lesson in LS; tree() orders units by first
      appearance, so "Gears" becomes unit 1. Existing lessons, ids and question keys are untouched.
   2. Four demos with true involute teeth (20° pressure angle, addendum m, dedendum 1.25 m), turning together:
      gears180p parts (name a part), gears180s ratio/speed/torque (idler on/off), gears180h spur/helical/herringbone
      thrust, gears180x bevel/worm/rack/planetary.
   3. EQB.gears: the unit's equations for the calculator and Field calc.
   Numbers re-derived in comments next to each card and question. */
try{FB.ver="b180"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Mechanical starts with a new Gears unit: parts of a gear, ratio and torque, helical and herringbone, then bevel, worm, rack and planetary sets. Every lesson has gears you can turn."]})}catch(e){}

try{const s=document.createElement("style");s.id="css180";s.textContent=`
@keyframes osc180{from{transform:rotate(-60deg)}to{transform:rotate(60deg)}}
@keyframes rk180{from{transform:translateX(52.36px)}to{transform:translateX(-52.36px)}}
@keyframes dn180{to{transform:translateY(14px)}}
@keyframes wt180{to{transform:translateX(9.425px)}}
@keyframes da180{to{stroke-dashoffset:-20}}
.osc180{animation:osc180 linear infinite alternate}
.rk180{animation:rk180 linear infinite alternate}
.dn180{animation:dn180 linear infinite}
.wt180{animation:wt180 linear infinite}
.da180{animation:da180 linear infinite;stroke-dasharray:6 4}
@media (prefers-reduced-motion:reduce){.osc180,.rk180,.dn180,.wt180,.da180{animation:none}}`;document.head.appendChild(s)}catch(e){}

/* ---------- geometry ---------- */
const PA180=20*Math.PI/180,INV180=a=>Math.tan(a)-a;
const RM180=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
const F180=x=>(+x).toFixed(2);
/* involute outline centred on 0,0 (module m already in px). A tooth is centred on angle ph (deg).
   o.ad / o.de: addendum and dedendum in modules; o.bl: backlash per flank (px); o.one: one tooth only. */
function gp180(N,m,o){o=o||{};const r=m*N/2,rb=r*Math.cos(PA180),ra=r+(o.ad!=null?o.ad:1)*m,rf=r-(o.de!=null?o.de:1.25)*m,ph=(o.ph||0)*Math.PI/180;
 const half=Math.PI/(2*N)-(o.bl||0)/r,inv0=INV180(PA180);
 const psi=rho=>Math.max(.001,half+inv0-INV180(Math.acos(Math.min(1,rb/rho))));
 const r0=Math.max(rb,rf+.01),K=6,P=(rho,a)=>F180(rho*Math.cos(a))+" "+F180(rho*Math.sin(a));
 const pts=[];for(let j=0;j<=K;j++){const rho=r0+(ra-r0)*j/K;pts.push([rho,psi(rho)])}
 let d="";const n=o.one?1:N;
 for(let k=0;k<n;k++){const c=ph+2*Math.PI*k/N,s0=c-psi(r0);
  d+=(k?"L":"M")+P(rf,s0)+"L"+P(r0,s0);pts.forEach(([rho,p])=>{d+="L"+P(rho,c-p)});
  d+="A"+F180(ra)+" "+F180(ra)+" 0 0 1 "+P(ra,c+psi(ra));
  for(let j=K;j>=0;j--){const[rho,p]=pts[j];d+="L"+P(rho,c+p)}
  d+="L"+P(rf,c+psi(r0));
  if(!o.one)d+="A"+F180(rf)+" "+F180(rf)+" 0 0 1 "+P(rf,c+2*Math.PI/N-psi(r0))}
 return d+"Z"}
/* a gear turning at period T (s; 0 = still), rev = counter-clockwise, phase ph (deg) */
function gear180(cx,cy,N,m,col,T,rev,ph,o){o=o||{};const t=performance.now()/1000,mo=T>0&&!RM180(),r=m*N/2;
 const body=`<path d="${gp180(N,m,{ph:0,bl:o.bl||0})}" fill="color-mix(in srgb,${col} ${o.fill||18}%,var(--s1))" stroke="${col}" stroke-width="1.3" stroke-linejoin="round"/>`+
  `<circle r="${F180(Math.max(3,r*.2))}" fill="var(--s2)" stroke="${col}" stroke-width="1.2"/><path d="M0 0L${F180(r*.62)} 0" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`+(o.inner||"");
 return `<g transform="translate(${F180(cx)} ${F180(cy)})"><g class="${mo?"spin"+(rev?" rev":""):""}" style="${mo?`animation-duration:${T.toFixed(3)}s;animation-delay:${(-(t%T)).toFixed(3)}s`:""}"><g transform="rotate(${F180(ph||0)})">${body}</g></g></g>`}
const TX180=(x,y,s,a="middle",c="var(--mu)",w=600,fs=10)=>`<text x="${F180(x)}" y="${F180(y)}" text-anchor="${a}" style="fill:${c};font-size:${fs}px;font-weight:${w}">${s}</text>`;
const AR180=(x1,y1,x2,y2,c,w=2)=>{const a=Math.atan2(y2-y1,x2-x1),h=7,s=.45;return `<line x1="${F180(x1)}" y1="${F180(y1)}" x2="${F180(x2-Math.cos(a)*h*.8)}" y2="${F180(y2-Math.sin(a)*h*.8)}" stroke="${c}" stroke-width="${w}"/><path d="M${F180(x2)} ${F180(y2)}L${F180(x2-h*Math.cos(a-s))} ${F180(y2-h*Math.sin(a-s))}L${F180(x2-h*Math.cos(a+s))} ${F180(y2-h*Math.sin(a+s))}Z" fill="${c}" stroke="none"/>`};
const SLOW180=n=>60/VIS350(n); /* seconds per input turn as drawn. b351 (Seth, phone, build 49: "What was cool last time was how slow it moved. Revert it
   back to that speed, only let them vary it from 1/2x to 2x the previous speed"): the default (1500 rpm) is drawn at the old 6 s a turn (10 rpm), and the
   slider only moves the drawing between half and twice that (60 rpm → 12 s, 3000 rpm → 3 s). History: 9000/n (b180), true speed up to 60 rpm (b350). */
function VIS350(n){n=Math.max(1,+n||1500);const f=n<1500?Math.pow(2,Math.max(-1,Math.log(n/1500)/Math.log(25))):Math.min(2,n/1500);return 10*f}   /* rpm as drawn: 5 to 20 */

/* ---------- demo 1: parts of a spur gear ---------- */
const HL180=[["Tooth: each one pushes a tooth of the mating gear",0],["Pitch circles roll on each other: d = m·N",1],["Addendum: tooth height above the pitch circle, m",2],["Dedendum: depth below the pitch circle, 1.25 m",3],["Backlash: a small gap so mating teeth don't jam",4]];
DEMOS.gears180p={t:"Parts of a spur gear",
 hint:"Standard involute teeth: 20° pressure angle, addendum = m, dedendum = 1.25 m. Two gears mesh only with the same module and pressure angle; their pitch circles touch at the pitch point and roll without slipping. Changing the module scales the whole gear (watch the scale bar); changing the tooth count at the same module changes its size. Backlash is drawn larger than real, which is a few hundredths of a module. Below about 17 teeth a standard 20° pinion gets undercut, so the pinion starts at 17.",
 ui:()=>slider("m","Module m",1,4,.5,2)+slider("N1","Pinion teeth",17,30,1,18)+slider("N2","Gear teeth",30,60,1,36)+pickc("hl","Name a part",[[0,"Tooth"],[1,"Pitch circle"],[2,"Addendum"],[3,"Dedendum"],[4,"Backlash"]],1),
 ro:()=>rof([["Pinion d₁","d1"],["Gear d₂","d2"],["Pinion tip dₐ₁","da"],["Centre distance a","a"]]),
 run(v){const m=v.m,N1=Math.round(v.N1),N2=Math.round(v.N2),hl=Math.round(v.hl)||0;
  const d1=m*N1,d2=m*N2,a=(d1+d2)/2,ra1=d1/2+m,ra2=d2/2+m;
  const s=Math.min(280/(ra1+a+ra2),158/(2*ra2)),M=m*s,cy=86,x1=10+(280-(ra1+a+ra2)*s)/2+ra1*s,x2=x1+a*s,r1=d1/2*s,r2=d2/2*s;
  const T1=10,T2=T1*N2/N1,bl=hl==4?.14*M:.05*M,O="var(--orange)";
  let hi="",inner="";
  if(hl==0)inner=`<path d="${gp180(N2,M,{ph:0,one:1,bl})}" fill="color-mix(in srgb,${O} 70%,transparent)" stroke="${O}" stroke-width="1.4"/>`;
  if(hl==1)hi=`<circle cx="${F180(x1)}" cy="${cy}" r="${F180(r1)}" fill="none" stroke="${O}" stroke-width="1.6" stroke-dasharray="5 3"/><circle cx="${F180(x2)}" cy="${cy}" r="${F180(r2)}" fill="none" stroke="${O}" stroke-width="1.6" stroke-dasharray="5 3"/><circle cx="${F180(x1+r1)}" cy="${cy}" r="3.2" fill="${O}" stroke="none"/>`;
  if(hl==2||hl==3){const ro=hl==2?r2+M:r2,rin=hl==2?r2:r2-1.25*M;
   hi=`<path d="M${F180(x2+ro)} ${cy}A${F180(ro)} ${F180(ro)} 0 1 1 ${F180(x2-ro)} ${cy}A${F180(ro)} ${F180(ro)} 0 1 1 ${F180(x2+ro)} ${cy}ZM${F180(x2+rin)} ${cy}A${F180(rin)} ${F180(rin)} 0 1 0 ${F180(x2-rin)} ${cy}A${F180(rin)} ${F180(rin)} 0 1 0 ${F180(x2+rin)} ${cy}Z" fill="color-mix(in srgb,${O} 32%,transparent)" stroke="${O}" stroke-width="1" fill-rule="evenodd"/>`}
  if(hl==4)hi=`<circle cx="${F180(x1+r1)}" cy="${cy}" r="${F180(Math.max(9,2.6*M))}" fill="none" stroke="${O}" stroke-width="2"/>`;
  /* scale bar: a round length that draws 30–110 px */
  const L=[2,5,10,20,50,100,200].find(l=>l*s>=30)||200,Lp=L*s;
  const svg=`<svg viewBox="0 0 300 212">`+
   gear180(x1,cy,N1,M,"var(--blue)",T1,0,0,{bl})+gear180(x2,cy,N2,M,"var(--tx)",T2,1,180+180/N2,{bl,fill:8,inner})+hi+
   TX180(150,186,HL180[hl][0],"middle",O,600,10)+
   `<g stroke="none"><rect x="10" y="199" width="${F180(Lp)}" height="3" fill="var(--mu)"/></g>`+TX180(16+Lp,203,L+" mm","start","var(--mu)",500,9)+
   TX180(290,203,"blue: pinion · grey: gear","end","var(--mu)",500,9)+`</svg>`;
  return {svg,lab:{m:m+" mm",N1:N1,N2:N2},out:{d1:sig(d1)+" mm",d2:sig(d2)+" mm",da:sig(d1+2*m)+" mm",a:sig(a)+" mm"}}}};

/* ---------- demo 2: ratio, speed, torque ---------- */
DEMOS.gears180s={t:"Gear ratio, speed and torque",
 hint:"Ratio i = driven teeth / driver teeth. The output turns at (input speed) / i and, minus losses, gives i times the torque: T out = i·η·T in with η = 0.98 per mesh (a typical value for a good spur pair). Each mesh reverses the direction, so an idler makes the output turn the same way as the input without changing the ratio; it adds one more mesh and its loss. Turning shown 150× slower.",
 ui:()=>slider("N1","Driver teeth",12,40,1,18)+slider("N2","Driven teeth",12,72,1,54)+slider("n","Input speed",100,3000,100,1500)+slider("T","Input torque",1,20,.5,9)+pickc("id","Idler",[[0,"Off"],[1,"On"]],0),
 ro:()=>rof([["Ratio i","r"],["Output speed","o"],["Output torque","t"],["Output turns","w"]]),
 run(v){const N1=Math.round(v.N1),N2=Math.round(v.N2),Ni=20,idl=Math.round(v.id)==1,i=N2/N1,eta=Math.pow(.98,idl?2:1);
  const ra=N=>N/2+1,W=idl?ra(N1)+(N1+Ni)/2+(Ni+N2)/2+ra(N2):ra(N1)+(N1+N2)/2+ra(N2),Hm=2*Math.max(ra(N1),ra(N2),idl?ra(Ni):0);
  const s=Math.min(280/W,150/Hm),cy=88,T1=SLOW180(v.n);let x=10+(280-W*s)/2+ra(N1)*s,g="";
  g+=gear180(x,cy,N1,s,"var(--blue)",T1,0,0);
  if(idl){const xi=x+(N1+Ni)/2*s;g+=gear180(xi,cy,Ni,s,"var(--mu)",T1*Ni/N1,1,180+180/Ni);
   /* driven meshes the idler: idler tooth at 0° lines up with ph 180+180/Ni+… ; phase from the idler's angle at t=0 */
   const xo=xi+(Ni+N2)/2*s,phI=180+180/Ni,phO=180+180/N2-(phI*Ni/N2);g+=gear180(xo,cy,N2,s,"var(--orange)",T1*N2/N1,0,phO)}
  else g+=gear180(x+(N1+N2)/2*s,cy,N2,s,"var(--orange)",T1*N2/N1,1,180+180/N2);
  const no=v.n/i,To=i*eta*v.T;
  g+=TX180(8,190,"Input ↻ "+sig(v.n)+" rpm","start","var(--blue)",700,10.5)+TX180(292,190,"Output "+(idl?"↻ ":"↺ ")+sig(no)+" rpm","end","var(--orange)",700,10.5)+TX180(150,205,"shown 150× slower","middle","var(--mu)",500,9);
  return {svg:`<svg viewBox="0 0 300 212">${g}</svg>`,lab:{N1,N2,n:v.n+" rpm",T:v.T+" N·m"},out:{r:sig(i)+" : 1",o:sig(no)+" rpm",t:sig(To)+" N·m",w:idl?"same way as input":"opposite way"}}}};

/* ---------- demo 3: spur, helical, herringbone ---------- */
DEMOS.gears180h={t:"Spur, helical and herringbone",
 hint:"Looking at the rim from the side, shaft left to right. Spur teeth run parallel to the shaft and take load all at once across the face. Helical teeth are cut at the helix angle ψ, so each tooth enters the mesh gradually (quieter), but the slant pushes along the shaft: Fa = Ft·tan ψ (friction ignored). Herringbone puts two opposite-hand halves together; each carries half the load and their thrusts cancel.",
 ui:()=>pickc("ty","Teeth",[[0,"Spur"],[1,"Helical"],[2,"Herringbone"]],1)+slider("psi","Helix angle ψ",5,45,1,20)+slider("Ft","Tangential force Fₜ",.5,10,.5,5),
 ro:()=>rof([["Axial thrust","a"],["Each half","h"],["Teeth engage","e"]]),
 run(v){const ty=Math.round(v.ty),psi=ty?v.psi:0,tn=Math.tan(psi*Math.PI/180),Ft=v.Ft,P=14,x0=40,y0=24,w=140,h=128,mo=!RM180(),t=performance.now()/1000,T=2.2;
  const dy=w*tn,half=w/2*tn;let st="";
  for(let y=y0-P-(ty==1?dy:ty==2?half:0)-P;y<y0+h+P;y+=P){
   const d=ty==2?`M${x0} ${F180(y)}L${x0+w/2} ${F180(y+half)}L${x0+w} ${F180(y)}`:`M${x0} ${F180(y)}L${x0+w} ${F180(y+(ty==1?dy:0))}`;
   st+=`<path d="${d}" fill="none" stroke="color-mix(in srgb,var(--blue) 70%,var(--s1))" stroke-width="${P*.46}" stroke-linejoin="miter"/>`}
  const anim=mo?`class="dn180" style="animation-duration:${T}s;animation-delay:${(-(t%T)).toFixed(2)}s"`:"";
  let g=`<defs><clipPath id="cl180h"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4"/></clipPath></defs>`+
   `<g stroke="none"><rect x="8" y="${y0+h/2-7}" width="284" height="14" rx="3" fill="var(--s3)"/></g>`+
   `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" fill="var(--s2)" stroke="var(--line)"/>`+
   `<g clip-path="url(#cl180h)"><g ${anim}>${st}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`;
  /* Ft: tangential, down the face */
  const k=12,Lt=Ft*k;g+=AR180(200,y0+8,200,y0+8+Lt,"var(--blue)",2.4)+TX180(207,y0+12+Lt/2,"Fₜ","start","var(--blue)",700,11);
  /* axial thrust under the rim */
  const ya=y0+h+16,cx=x0+w/2,O="var(--orange)";
  if(ty==1){const La=Math.max(2,Ft*tn*k);g+=AR180(cx,ya,cx+La,ya,O,2.4)+TX180(cx+La+5,ya+4,"Fₐ","start",O,700,11)}
  else if(ty==2){const La=Math.max(2,Ft/2*tn*k);g+=AR180(cx-2,ya,cx-2-La,ya,O,2.4)+AR180(cx+2,ya,cx+2+La,ya,O,2.4)+TX180(cx+La+8,ya+4,"net 0","start",O,700,10)}
  else g+=TX180(cx,ya+4,"no axial force","middle","var(--mu)",600,10);
  g+=TX180(150,206,ty==0?"teeth straight across: load all at once":ty==1?"slanted teeth: quieter, but they push along the shaft":"opposite slants: thrusts cancel","middle","var(--mu)",500,9.5);
  const Fa=Ft*tn;
  return {svg:`<svg viewBox="0 0 300 212">${g}</svg>`,lab:{psi:ty?Math.round(v.psi)+"°":"0° (spur)",Ft:v.Ft+" kN"},
   out:{a:ty==2?"0 kN (cancels)":sig(Fa)+" kN",h:ty==2?sig(Fa/2)+" kN each way":"—",e:ty?"gradually":"all at once"}}}};

/* ---------- demo 4: bevel, worm, rack, planetary ---------- */
DEMOS.gears180x={t:"Bevel, worm, rack and planetary",
 hint:"Fixed examples. Bevel 15 → 30 teeth on shafts at 90°: 2 : 1. Worm with 1 start and a 40-tooth wheel: 40 : 1, and back-driving is blocked when the lead angle is small enough that friction wins. Rack and pinion, m = 2 mm, 20 teeth: d = 40 mm, so the rack moves πd = 125.7 mm per turn. Planetary with the ring held: sun 24, planets 24, ring 72, so i = 1 + 72/24 = 4, output on the carrier. Turning shown 150× slower.",
 ui:()=>pickc("ty","Type",[[0,"Bevel"],[1,"Worm"],[2,"Rack"],[3,"Planetary"]],0)+slider("n","Input speed",60,3000,60,1500),
 ro:()=>rof([["Ratio","r"],["Output speed","o"],["Output","w"]]),
 run(v){const ty=Math.round(v.ty),n=v.n,T=SLOW180(n),mo=!RM180(),t=performance.now()/1000,dl=TT=>mo?`animation-duration:${TT.toFixed(3)}s;animation-delay:${(-(t%TT)).toFixed(3)}s`:"";
  let g="",out;
  if(ty==0){/* side view: pinion axis left, gear axis down, common apex O */
   const O=[190,72],A=112,g1=Math.atan(15/30),g2=Math.PI/2-g1,c1=Math.cos(g1),s1=Math.sin(g1),r1=A*s1,r2=A*Math.sin(g2),k=.68;
   const xb=O[0]-A*c1,xi=O[0]-k*A*c1,yb=O[1]+A*Math.cos(g2),yi=O[1]+k*A*Math.cos(g2);
   g+=`<g stroke="none"><rect x="6" y="${O[1]-5}" width="${xb-6}" height="10" fill="var(--s3)"/><rect x="${O[0]-6}" y="${yb}" width="12" height="${200-yb}" fill="var(--s3)"/></g>`;
   /* gear (drawn first) */
   let gl="";for(let j=-7;j<=7;j++){const f=j/7.6*Math.PI/2;gl+=`<line x1="${F180(O[0]+k*r2*Math.sin(f))}" y1="${F180(yi)}" x2="${F180(O[0]+r2*Math.sin(f))}" y2="${F180(yb)}" stroke="var(--orange)" stroke-width="1" opacity=".7"/>`}
   g+=`<path d="M${F180(O[0]-k*r2)} ${F180(yi)}L${F180(O[0]+k*r2)} ${F180(yi)}L${F180(O[0]+r2)} ${F180(yb)}L${F180(O[0]+r2)} ${F180(yb+12)}L${F180(O[0]-r2)} ${F180(yb+12)}L${F180(O[0]-r2)} ${F180(yb)}Z" fill="color-mix(in srgb,var(--orange) 14%,var(--s1))" stroke="var(--orange)" stroke-width="1.3"/>`+gl;
   let pl="";for(let j=-5;j<=5;j++){const f=j/5.6*Math.PI/2;pl+=`<line x1="${F180(xi)}" y1="${F180(O[1]+k*r1*Math.sin(f))}" x2="${F180(xb)}" y2="${F180(O[1]+r1*Math.sin(f))}" stroke="var(--blue)" stroke-width="1" opacity=".8"/>`}
   g+=`<path d="M${F180(xi)} ${F180(O[1]-k*r1)}L${F180(xi)} ${F180(O[1]+k*r1)}L${F180(xb)} ${F180(O[1]+r1)}L${F180(xb-12)} ${F180(O[1]+r1)}L${F180(xb-12)} ${F180(O[1]-r1)}L${F180(xb)} ${F180(O[1]-r1)}Z" fill="color-mix(in srgb,var(--blue) 18%,var(--s1))" stroke="var(--blue)" stroke-width="1.3"/>`+pl;
   /* turning arrows around each shaft */
   g+=`<ellipse cx="34" cy="${O[1]}" rx="6" ry="15" fill="none" stroke="var(--blue)" stroke-width="2" class="da180" style="${dl(T/4)}"/>`+
    `<ellipse cx="${O[0]}" cy="186" rx="17" ry="5" fill="none" stroke="var(--orange)" stroke-width="2" class="da180" style="${dl(T/2)}"/>`;
   g+=TX180(10,22,"input shaft","start","var(--blue)",700,10)+TX180(212,186,"output, 90°","start","var(--orange)",700,10);
   out={r:"2 : 1 (15 → 30 teeth)",o:sig(n/2)+" rpm",w:"shaft turned 90°"}}
  else if(ty==1){const m=3,N=40,cx=150,cy=136,r=m*N/2,rw=12,yw=cy-r-rw,p=Math.PI*m;
   g+=gear180(cx,cy,N,m,"var(--orange)",T*N,0,0);
   let th="";for(let x=40-2*p;x<262;x+=p)th+=`<line x1="${F180(x)}" y1="${yw-rw-m}" x2="${F180(x+p*.55)}" y2="${yw+rw+m}" stroke="var(--blue)" stroke-width="2.4"/>`;
   g+=`<defs><clipPath id="cl180w"><rect x="60" y="${yw-rw-m}" width="180" height="${2*(rw+m)}" rx="7"/></clipPath></defs>`+
    `<g stroke="none"><rect x="8" y="${yw-4}" width="284" height="8" fill="var(--s3)"/></g>`+
    `<rect x="60" y="${yw-rw-m}" width="180" height="${2*(rw+m)}" rx="7" fill="color-mix(in srgb,var(--blue) 16%,var(--s1))" stroke="var(--blue)" stroke-width="1.3"/>`+
    `<g clip-path="url(#cl180w)"><g class="${mo?"wt180":""}" style="${dl(T)}">${th}</g></g>`;
   g+=TX180(8,18,"worm (input)","start","var(--blue)",700,10)+TX180(292,18,"wheel, 40 teeth","end","var(--orange)",700,10);
   out={r:"40 : 1 (1 start, 40 teeth)",o:sig(n/40)+" rpm",w:"wheel, at 90° to the worm"}}
  else if(ty==2){const m=5,N=20,cx=150,cy=70,r=m*N/2,yp=cy+r,p=Math.PI*m,ta=Math.tan(PA180);
   let rk=`M-60 ${yp+1.25*m+22}`;for(let x=-60;x<360;x+=p){const c=x+p/2;
    rk+=`L${F180(x)} ${F180(yp+1.25*m)}L${F180(c-p/4-1.25*m*ta)} ${F180(yp+1.25*m)}L${F180(c-p/4+m*ta)} ${F180(yp-m)}L${F180(c+p/4-m*ta)} ${F180(yp-m)}L${F180(c+p/4+1.25*m*ta)} ${F180(yp+1.25*m)}`}
   rk+=`L${F180(360+p)} ${F180(yp+1.25*m)}L${F180(360+p)} ${yp+1.25*m+22}Z`;
   const ofs=cx-(-60+p/2)-Math.round((cx-(-60+p/2))/p)*p+p/2; /* a rack gap under the pinion centre */
   const D=T/3; /* 120° each way at the input speed */
   g+=`<g transform="translate(${F180(ofs)} 0)"><g class="${mo?"rk180":""}" style="${mo?`animation-duration:${D.toFixed(3)}s;animation-delay:${(-(t%(2*D))).toFixed(3)}s`:""}"><path d="${rk}" fill="color-mix(in srgb,var(--orange) 16%,var(--s1))" stroke="var(--orange)" stroke-width="1.3" stroke-linejoin="round"/></g></g>`;
   g+=`<g transform="translate(${cx} ${cy})"><g class="${mo?"osc180":""}" style="${mo?`animation-duration:${D.toFixed(3)}s;animation-delay:${(-(t%(2*D))).toFixed(3)}s`:""}"><g transform="rotate(90)"><path d="${gp180(N,m,{bl:.2})}" fill="color-mix(in srgb,var(--blue) 18%,var(--s1))" stroke="var(--blue)" stroke-width="1.3"/><circle r="10" fill="var(--s2)" stroke="var(--blue)" stroke-width="1.2"/><path d="M0 0L${r*.62} 0" stroke="var(--blue)" stroke-width="2" stroke-linecap="round"/></g></g></g>`;
   g+=TX180(8,18,"pinion d = 40 mm","start","var(--blue)",700,10)+TX180(150,204,"rack moves πd = 125.7 mm per pinion turn","middle","var(--orange)",600,10);
   out={r:"125.7 mm per turn",o:sig(Math.PI*.04*n/60)+" m/s",w:"straight-line motion"}}
  else{const m=2.4,Zs=24,Zp=24,Zr=72,cx=150,cy=100,rs=m*Zs/2,rp=m*Zp/2,rr=m*Zr/2,Rc=rs+rp,Ro=rr+2.5*m,Tc=T*4;
   const hole=gp180(Zr,m,{ad:1.25,de:1,ph:180/Zr});
   g+=`<path d="M${F180(cx+Ro)} ${cy}A${Ro} ${Ro} 0 1 1 ${F180(cx-Ro)} ${cy}A${Ro} ${Ro} 0 1 1 ${F180(cx+Ro)} ${cy}Z" fill="var(--s3)" stroke="var(--line)" stroke-width="1"/>`+
    `<path transform="translate(${cx} ${cy})" d="${hole}" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.2" stroke-linejoin="round"/>`;
   let car=`<path d="M0 0L${Rc} 0M0 0L${F180(Rc*Math.cos(2.0944))} ${F180(Rc*Math.sin(2.0944))}M0 0L${F180(Rc*Math.cos(4.1888))} ${F180(Rc*Math.sin(4.1888))}" stroke="var(--orange)" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
   [0,120,240].forEach(a=>{car+=`<g transform="rotate(${a}) translate(${F180(Rc)} 0)"><g class="${mo?"spin rev":""}" style="${dl(Tc/3)}"><g transform="rotate(${F180(180+180/Zp)})"><path d="${gp180(Zp,m)}" fill="color-mix(in srgb,var(--mu) 22%,var(--s1))" stroke="var(--mu)" stroke-width="1.2"/><circle r="4" fill="var(--orange)" stroke="none"/></g></g></g>`});
   g+=`<g transform="translate(${cx} ${cy})"><g class="${mo?"spin":""}" style="${dl(Tc)}">${car}</g></g>`;
   g+=gear180(cx,cy,Zs,m,"var(--blue)",T,0,0);
   g+=TX180(6,14,"ring held still","start","var(--mu)",600,10)+TX180(6,198,"sun (input)","start","var(--blue)",700,10)+TX180(294,198,"carrier (output)","end","var(--orange)",700,10);
   out={r:"4 : 1 (sun 24, ring 72)",o:sig(n/4)+" rpm",w:"carrier, same axis"}}
  return {svg:`<svg viewBox="0 0 300 212">${g}</svg>`,lab:{n:n+" rpm"},out}}};

/* ---------- equations ---------- */
try{EQB.gears={t:"Gears",e:[["Pitch diameter","d = m · N","d pitch diameter (mm), m module (mm), N teeth"],["Tip diameter","da = d + 2·m","da tip (outside) diameter, addendum = m"],
 ["Centre distance","a = m · (N1 + N2) / 2","a distance between shaft centres"],["Gear ratio","i = Nout / Nin","Nin teeth on the driving gear"],["Output speed","nout = nin / i","n speed (rpm)"],
 ["Output torque","Tout = i · η · Tin","η mesh efficiency (about 0.98 per spur mesh)"],["Helical axial thrust","Fa = Ft · tan ψ","Ft tangential force, ψ helix angle, friction ignored"],
 ["Worm ratio","i = Nw / z","Nw wheel teeth, z worm starts"],["Rack travel per pinion turn","s = π · d","d pinion pitch diameter"],["Planetary, ring fixed","i = 1 + Zr / Zs","sun in, carrier out; Zr ring teeth, Zs sun teeth"]]}}catch(e){}

/* ---------- lessons ---------- */
const L180=(id,lv,title,req,plain,demo,cards,qs)=>({id,sub:"mech",subName:"Mechanical",field:"Mechanical",section:"Machine design",branch:"Gears",lv,title,req,plain,cards,eqs:["gears"],demo,qs});
const XL180=[
/* ===== mech-gear-1 · parts ===== */
L180("mech-gear-1",1,"Spur gears and their parts",[],"A gear is a wheel with teeth. When two gears mesh, their teeth fit together, so turning one turns the other.","gears180p",[
 "The smaller of two meshing gears is the pinion; the larger is the gear. Two external gears in mesh turn in opposite directions.",
 "Pitch diameter d = m·N: the module m (mm) sets the tooth size and N is the number of teeth. m = 2 mm and N = 20 give d = 40 mm. Gears that mesh share the same module.",
 "Addendum = m (tooth height above the pitch circle); dedendum = 1.25 m (depth below it, the extra 0.25 m is clearance). Tip diameter da = d + 2m. Backlash is a small gap between mating teeth so they don't jam.",
 "Tooth flanks are involute curves, which keep the speed ratio constant as contact moves along the tooth. The standard pressure angle is 20°; gears mesh only if module and pressure angle match."],[
 /* 0 */ {t:"mc",q:"Two gears mesh. What is the smaller one called?",ans:"Pinion",wrong:["Rack","Idler","Worm"],why:"The smaller gear of a pair is the pinion. A rack is a straight toothed bar, an idler sits between two gears, and a worm is a screw-like gear."},
 /* 1 · d = 2.5 × 32 = 80 mm */ {t:"fill",q:"A spur gear has module m = 2.5 mm and N = 32 teeth. What is its pitch diameter d?",a:80,tol:.01,unit:"mm",why:"d = m·N = 2.5 × 32 = 80 mm. Using the tip diameter (d + 2m = 85 mm) or dividing (32/2.5) are the common slips."},
 /* 2 · da = 80 + 2 × 2.5 = 85 mm */ {t:"fill",q:"Same gear (m = 2.5 mm, N = 32). What is its tip (outside) diameter da?",a:85,tol:.01,unit:"mm",why:"The addendum is m, on both sides: da = d + 2m = 80 + 5 = 85 mm. Adding m only once gives 82.5 mm; adding the dedendum 1.25 m gives 86.25 mm."},
 /* 3 */ {t:"mc",q:"What must two spur gears share to mesh properly?",ans:"The same module and pressure angle",wrong:["The same number of teeth","The same pitch diameter","The same face width"],why:"Tooth size (module) and tooth shape (pressure angle) must match. Tooth count and diameter can differ, which is what gives a ratio. Face width can differ too."},
 /* 4 */ {t:"match",q:"Match each term to its meaning.",pairs:[["Addendum","Tooth height above the pitch circle"],["Dedendum","Tooth depth below the pitch circle"],["Backlash","Small gap between mating teeth"],["Pitch circle","Circles of two meshing gears that roll on each other"]],why:"Addendum (m) is above the pitch circle and dedendum (1.25 m) below it; swapping them is the usual slip. Backlash is play between mating teeth, not a circle. Pitch circles are the ones that roll on each other and touch at the pitch point."},
 /* 5 */ {t:"mc",q:"Why are gear teeth shaped as involute curves?",ans:"The speed ratio stays constant as the teeth roll through contact",wrong:["They are the strongest possible shape","They need no lubrication","They let any two gears mesh, whatever the module"],why:"An involute profile gives a constant ratio through each tooth's contact, and it tolerates small centre-distance errors. It doesn't remove the need for lubrication or for a matching module."},
 /* 6 · a = 2 × (18 + 42)/2 = 60 mm */ {t:"fill",q:"A pinion with 18 teeth meshes with a 42-tooth gear, module 2 mm. What is the centre distance a between the shafts?",a:60,tol:.01,unit:"mm",why:"a = (d₁ + d₂)/2 = m(N₁ + N₂)/2 = 2 × 60 / 2 = 60 mm. Adding the full diameters gives 120 mm, which is twice the distance."}]),
/* ===== mech-gear-2 · ratio ===== */
L180("mech-gear-2",1,"Ratio, speed and torque",["mech-gear-1"],"Gears trade speed for torque: a small gear driving a big one turns it slower but with more twisting force.","gears180s",[
 "Gear ratio i = N_out / N_in, where N_in is the driving gear's tooth count. The output speed is n_out = n_in / i, because meshing teeth share the same pitch-line speed.",
 "Torque goes the other way: T_out = i·η·T_in, where η is the mesh efficiency (about 0.98 for a good spur pair). Power out = η × power in.",
 "Each mesh reverses the direction. An idler between two gears makes the output turn the same way as the input; its tooth count cancels, so the ratio is still N_out / N_in. It adds one more mesh, and that mesh's loss.",
 "Example: 18 → 54 teeth, 1500 rpm, 9.0 N·m, η = 0.98. i = 3, n_out = 500 rpm, T_out = 3 × 0.98 × 9.0 = 26.5 N·m."],[
 /* 0 · i = 50/20 = 2.5; 1200/2.5 = 480 */ {t:"fill",q:"A 20-tooth gear drives a 50-tooth gear at 1200 rpm. What is the output speed?",a:480,tol:.01,unit:"rpm",why:"i = 50/20 = 2.5, so n_out = 1200 / 2.5 = 480 rpm. Multiplying by 2.5 (3000 rpm) speeds it up, which a bigger driven gear can't do."},
 /* 1 · 12 × 2.5 = 30 */ {t:"fill",q:"Same pair (20 → 50 teeth). The input torque is 12 N·m. Ignoring losses, what is the output torque?",a:30,tol:.01,unit:"N·m",why:"T_out = i·T_in = 2.5 × 12 = 30 N·m. Speed drops by 2.5 and torque rises by 2.5, so power is unchanged. Dividing gives 4.8 N·m, the speed rule used backwards."},
 /* 2 */ {t:"mc",q:"Gear A (20 teeth) drives an idler (35 teeth), which drives gear B (40 teeth). How does B turn compared with A?",ans:"Same direction, ratio 2 : 1",wrong:["Opposite direction, ratio 2 : 1","Same direction, ratio 3.5 : 1","Opposite direction, ratio 1.75 : 1"],why:"Two meshes reverse twice, so B turns the same way as A; 'opposite' counts only one mesh. The idler's 35 teeth cancel: i = 40/20 = 2. 3.5 or 1.75 come from treating the idler as part of the ratio."},
 /* 3 · 2400/3 = 800 */ {t:"spot",q:"Which line has the mistake?",lines:["Driver 15 teeth, driven 45 teeth","i = 45 / 15 = 3","Input speed 2400 rpm","Output speed = 2400 × 3 = 7200 rpm","Output torque is about 3 × the input torque"],bad:3,why:"Line 4 multiplies by the ratio, but a bigger driven gear turns slower: 2400 / 3 = 800 rpm. Line 2 (i = 45/15 = 3) is right, line 3 is a given, and line 5 is right because torque rises by i (minus losses)."},
 /* 4 · i = 4; 30.4/(4 × 8.0) = 0.95 */ {t:"fill",q:"A 15-tooth pinion drives a 60-tooth gear. Input torque 8.0 N·m, measured output torque 30.4 N·m. What is the mesh efficiency?",a:95,tol:.01,unit:"%",why:"Ideal output = i·T_in = 4 × 8.0 = 32 N·m. η = 30.4 / 32 = 0.95 = 95 %. Dividing 30.4 by 8.0 (3.8) forgets the ratio."},
 /* 5 */ {t:"mc",q:"What happens to power through a gear pair?",ans:"It stays the same, minus small losses",wrong:["It is multiplied by the ratio","It is divided by the ratio","It doubles when torque doubles"],why:"Power = torque × speed. Torque rises by i while speed falls by i, so power passes through, less the mesh loss (about 2 % for a good spur pair). Multiplying by i applies only to torque and dividing only to speed; doubling the torque halves the speed, so power doesn't double. Gears can't make power."}]),
/* ===== mech-gear-3 · helical ===== */
L180("mech-gear-3",2,"Helical and herringbone gears",["mech-gear-2"],"Helical gears have slanted teeth, so they run quieter, but the slant pushes along the shaft. Herringbone gears put two opposite slants together so the pushes cancel.","gears180h",[
 "Spur teeth run straight across the face, parallel to the shaft, and take load all at once. Helical teeth are cut at a helix angle ψ, so each tooth enters the mesh gradually: quieter and smoother at speed.",
 "The slant turns part of the tooth force along the shaft: axial thrust F_a = F_t·tan ψ (friction ignored). At ψ = 20°, F_a = 0.364 F_t; at 30°, 0.577 F_t. Bearings must carry this thrust.",
 "Herringbone (double helical) gears put two helical halves of opposite hand side by side. Their thrusts point opposite ways and cancel, so there is no net thrust on the shaft. They cost more to make.",
 "On parallel shafts, two helical gears mesh with the same helix angle and opposite hands: one left-hand, one right-hand."],[
 /* 0 */ {t:"mc",q:"Why do helical gears run quieter than spur gears?",ans:"Each tooth engages gradually across the face",wrong:["They always have more teeth","They turn more slowly","They have no backlash"],why:"A slanted tooth comes into contact a little at a time instead of all at once, so the load changes smoothly. Tooth count, speed and backlash aren't the reason."},
 /* 1 · 2.0 × tan 25° = 2.0 × 0.46631 = 0.9326 */ {t:"fill",q:"A helical gear carries a tangential force of 2.0 kN with a helix angle of 25°. What is the axial thrust (friction ignored)?",a:.933,tol:.01,unit:"kN",why:"F_a = F_t·tan ψ = 2.0 × tan 25° = 2.0 × 0.466 = 0.933 kN. Using sin 25° gives 0.845 kN; cos 25° gives 1.81 kN."},
 /* 2 */ {t:"mc",q:"What is the main advantage of a herringbone gear over a single helical gear?",ans:"The axial thrusts of its two halves cancel",wrong:["A higher ratio from one pair","It is cheaper to make","It can join shafts at 90°"],why:"Two opposite-hand halves push opposite ways along the shaft, so the net thrust is zero. The ratio is set by tooth counts as usual, herringbones cost more to cut, and shafts at 90° need bevel or worm gears."},
 /* 3 · atan(1.82/5.0) = atan(0.364) = 19.997° */ {t:"fill",q:"A helical gear has a tangential force of 5.0 kN and an axial thrust of 1.82 kN. What is the helix angle?",a:20,tol:.01,unit:"°",why:"tan ψ = F_a / F_t = 1.82 / 5.0 = 0.364, so ψ = arctan 0.364 = 20.0°. Taking arcsin (21.3°) or forgetting the arctan (0.364) are the usual slips."},
 /* 4 */ {t:"match",q:"Match each gear to what it does.",pairs:[["Spur","Teeth parallel to the shaft, no axial thrust"],["Helical","Slanted teeth: quieter, with axial thrust"],["Herringbone","Two opposite slants: thrusts cancel"],["Helix angle ψ","Angle between the teeth and the shaft axis"]],why:"Spur teeth are straight, so there is no thrust; giving spur the thrust mixes it up with helical. Helical teeth make thrust F_t·tan ψ, and herringbone halves cancel it, so herringbone isn't the one with net thrust. ψ is measured from the shaft axis, not from the gear face."},
 /* 5 */ {t:"mc",q:"Two helical gears mesh on parallel shafts. What must be true of their teeth?",ans:"Same helix angle, opposite hands",wrong:["Same helix angle, same hand","Different helix angles","Any angle, as long as the module matches"],why:"Where the teeth touch, a left-hand tooth lies along a right-hand one, so the hands are opposite and the angles equal. Same-hand helicals mesh only on crossed shafts. Different angles would leave the teeth crossing instead of lying along each other, and a matching module alone doesn't make the slants line up."}]),
/* ===== mech-gear-4 · other types ===== */
L180("mech-gear-4",2,"Bevel, worm, rack and planetary",["mech-gear-3"],"Other gear types change what the motion does: bevel gears turn a corner, a worm gives a big reduction, a rack turns rotation into a straight line, and a planetary set packs a big ratio into a small space.","gears180x",[
 "Bevel gears are cone-shaped and join shafts that meet, usually at 90°: a hand drill or a car's rear axle. Spiral bevel teeth run quieter, like helical teeth.",
 "A worm is a screw meshing with a wheel. Ratio i = N_wheel / z, where z is the number of starts: 1 start and 40 teeth give 40 : 1 in one stage. If the lead angle is small enough that friction wins, the wheel can't drive the worm back: it is self-locking.",
 "A rack is a straight toothed bar. The pinion's pitch line moves at v = ωr, so the rack moves πd per pinion turn: m = 2 mm, N = 20, d = 40 mm gives 125.7 mm per turn.",
 "Planetary set: a sun in the middle, planets around it, a ring outside, planets held by a carrier. Ring held, sun in, carrier out: i = 1 + Z_r / Z_s. Sun 24, ring 72 gives 4 : 1. Teeth must fit: Z_r = Z_s + 2Z_p, and for equally spaced planets (Z_s + Z_r) divided by the number of planets must be a whole number."],[
 /* 0 */ {t:"match",q:"Match each gear type to what it's used for.",pairs:[["Bevel","Joining shafts that meet at an angle"],["Worm","A large ratio in one stage"],["Rack and pinion","Turning rotation into straight-line motion"],["Planetary","A compact ratio on one axis"]],why:"Bevels turn the drive through an angle; a worm typically gives 20:1 to 100:1 in one stage; a rack converts rotation to translation; a planetary set keeps input and output on the same axis."},
 /* 1 · 50/2 = 25 */ {t:"fill",q:"A 2-start worm drives a 50-tooth wheel. What is the ratio i? (Type 25 for 25 : 1.)",a:25,tol:.01,unit:"",why:"i = N_wheel / z = 50 / 2 = 25. Each worm turn advances the wheel 2 teeth. Using 50 forgets the second start; 100 multiplies instead of dividing."},
 /* 2 · π × 30 = 94.248 */ {t:"fill",q:"A pinion with pitch diameter 30 mm drives a rack. How far does the rack move per pinion turn?",a:94.25,tol:.01,unit:"mm",why:"One turn rolls the pitch circle's circumference along the rack: s = πd = π × 30 = 94.25 mm. Using the radius gives 47.1 mm; 2πd gives 188.5 mm."},
 /* 3 · i = 1 + 70/20 = 4.5; 1500/4.5 = 333.3 */ {t:"fill",q:"A planetary set has a 20-tooth sun and a 70-tooth ring. The ring is held, the sun turns at 1500 rpm. How fast does the carrier turn?",a:333.3,tol:.01,unit:"rpm",why:"i = 1 + Z_r/Z_s = 1 + 70/20 = 4.5, so the carrier turns at 1500 / 4.5 = 333.3 rpm. Forgetting the 1 + gives i = 3.5 and 428.6 rpm."},
 /* 4 */ {t:"mc",q:"What does it mean that a worm drive is self-locking?",ans:"The wheel can't turn the worm backward, because friction wins at the small lead angle",wrong:["The worm can't turn the wheel","It locks up when it is overloaded","It needs a separate brake to hold a load"],why:"The worm still drives the wheel. Self-locking means back-driving is blocked: with a small enough lead angle, friction exceeds the push that would turn the worm. It isn't an overload lock, and it's what lets a worm hold a load without a brake (designers still add one where safety depends on it)."},
 /* 5 */ {t:"mc",q:"A rear-wheel-drive car turns the driveshaft's rotation through 90° to drive the axle. Which gear type usually does this?",ans:"Bevel (usually spiral bevel or hypoid)",wrong:["Rack and pinion","Spur","Planetary"],why:"The driveshaft and axle meet at 90°, which is a bevel job. A rack and pinion makes straight-line motion (steering), and spur and planetary gears work on parallel or shared axes."}])];
try{XL180.forEach(l=>{if(!BUNDLE.some(b=>b&&b.id==l.id))BUNDLE.push(l)})}catch(e){}

/* ---------- reveal cards (index 0 is the plain card) ---------- */
/* card 0 of each lesson: the plain card (Fill on gear-1, -2, -4; plain on -3) */
rc98("mech-gear-1",0,{p:[
 {t:"p",x:"A gear is a wheel with [[teeth]]."},
 {t:"take",x:"Gears pass turning from one shaft to another: turn one, and the gear meshed with it turns too."}]});
rc98("mech-gear-2",0,{p:[
 {t:"p",x:"Gears trade speed for torque, the twisting force on a shaft."},
 {t:"take",x:"A small gear driving a big one turns it [[slower]], but with more torque."}]});
rc98("mech-gear-3",0,{p:[
 {t:"p",x:"**Helical** gears have slanted teeth, so they run quieter. The slant also pushes the gear along its shaft."},
 {t:"take",x:"**Herringbone** gears put two opposite slants together, so the two pushes cancel."}]});
rc98("mech-gear-4",0,{p:[
 {t:"p",x:"Other gear types change what the motion does."},
 {t:"term",s:"B",x:"**Bevel** gears turn the drive through a corner."},
 {t:"term",s:"W",x:"A **worm** gives a big speed [[reduction]] in one step."},
 {t:"term",s:"R",x:"A **rack** turns rotation into a straight line."},
 {t:"term",s:"P",x:"A **planetary** set packs a big ratio into a small space."}]});
rc98("mech-gear-1",1,{p:[
 {t:"term",s:"P",x:"**Pinion**: the smaller of two meshing gears."},
 {t:"term",s:"G",x:"**Gear**: the larger one. Their teeth fit together, so turning one turns the other."},
 {t:"take",x:"Two external gears in mesh turn in **opposite** directions."}],
 g:{at:2,q:"Do two meshing gears turn the same way?",o:[["No, opposite ways",1,"Right: at the point where they touch, the teeth move together, so the two wheels turn opposite ways."],["Yes, the same way",0,"That's two pulleys on a belt. Teeth in direct contact push each other the opposite way."]]}});
/* d = 2 × 20 = 40 mm */
rc98("mech-gear-1",2,{p:[
 {t:"vars",lab:"First, the symbols",vars:[["d","pitch diameter (mm)"],["m","module: tooth size (mm)"],["N","number of teeth"]]},
 {t:"eq",eq:"d = m N",cap:"standard spur gear; meshing gears share the same m"},
 {t:"vt",l:"m = 2 mm, N = 20",v:"40",u:"mm"},
 {t:"rel",x:"Same module, more teeth: a bigger gear. Bigger module: bigger teeth."}]});
/* m = 2: da = 40 + 4 = 44 mm, root = 40 − 5 = 35 mm */
rc98("mech-gear-1",3,{p:[
 {t:"pc",l:"Addendum",c:"tooth above the pitch circle",v:"m"},
 {t:"pc",l:"Dedendum",c:"below it, with 0.25 m clearance",v:"1.25 m"},
 [{t:"eq",eq:"d_a = d + 2m",cap:"tip (outside) diameter"},{t:"vt",l:"m = 2 mm, d = 40 mm",v:"44",u:"mm"}],
 {t:"p",x:"**Backlash** is a small gap between mating teeth, so they don't jam when warm or slightly off-centre."}]});
rc98("mech-gear-1",4,{p:[
 {t:"p",x:"Tooth flanks are **involute** curves: the path traced by the end of a taut string unwound from a circle."},
 {t:"p",x:"Involute teeth keep the speed ratio [[constant]] as contact slides along each tooth."},
 {t:"take",x:"Standard pressure angle: **20°**. Gears mesh only when module and pressure angle match."}]});

rc98("mech-gear-2",1,{p:[
 {t:"vars",lab:"First, the symbols",vars:[["i","gear ratio"],["N_{in}","teeth on the driving gear"],["N_{out}","teeth on the driven gear"],["n","speed (rpm)"]]},
 {t:"eq",eq:"i = N_{out} / N_{in}",cap:"one pair of meshing gears"},
 {t:"p",x:"Meshing teeth move at the same speed where they touch, so the bigger gear turns slower."},
 {t:"eq",eq:"n_{out} = n_{in} / i"}]});
/* i = 3: 1500 → 500 rpm; 9.0 × 3 × 0.98 = 26.46 N·m; P_in = 9.0 × 157.08 = 1413.7 W, P_out = 26.46 × 52.36 = 1385.4 W */
rc98("mech-gear-2",2,{p:[
 {t:"p",x:"A 3 : 1 pair, losing 2 % in the mesh."},
 {t:"tbl",head:["","Speed","Torque","Power"],rows:[["In","1500 rpm","9.0 N·m","1414 W"],["Out","500 rpm","26.5 N·m","1385 W"]],hi:[1,2]},
 {t:"eq",eq:"T_{out} = i η T_{in}",cap:"η mesh efficiency, about 0.98 for a good spur pair",vars:[["η","mesh efficiency"]]},
 {t:"take",x:"Speed down by i, torque up by i: power passes through, minus losses."}],
 g:{at:1,q:"Output speed drops to a third. What does the torque do?",o:[["Goes up about 3×",1,"Right: power = torque × speed, so a third of the speed means about three times the torque (minus the 2 % loss)."],["Drops to a third",0,"That would lose two thirds of the power. Torque goes the opposite way to speed."],["Stays the same",0,"Then power would fall to a third. Gears trade speed for torque."]]}});
rc98("mech-gear-2",3,{p:[
 {t:"p",x:"Each mesh reverses the direction of rotation."},
 {t:"p",x:"An idler between two gears makes the output turn the [[same way]] as the input."},
 {t:"chain",items:["Driver ↻","Idler ↺","Driven ↻"],hl:2},
 {t:"take",x:"The idler's teeth cancel out: the ratio is still $N_{out} / N_{in}$. It does add one more mesh, and its loss."}]});
rc98("mech-gear-2",4,{p:[
 {t:"giv",lab:"Given",rows:[["N_{in}","18","teeth"],["N_{out}","54","teeth"],["n_{in}","1500","rpm"],["T_{in}","9.0","N·m"],["η","0.98",""]]},
 {t:"step",f:"i = 54 / 18",v:"3",u:""},
 {t:"step",f:"n_{out} = 1500 / 3",v:"500",u:"rpm"},
 {t:"step",f:"T_{out} = 3 × 0.98 × 9.0",v:"26.5",u:"N·m",fin:1}]});

rc98("mech-gear-3",1,{p:[
 {t:"term",s:"S",x:"**Spur**: teeth straight across the face, parallel to the shaft. Each tooth takes load all at once."},
 {t:"term",s:"H",x:"**Helical**: teeth cut at a helix angle $ψ$ to the shaft."},
 {t:"take",x:"A helical tooth enters the mesh gradually, so it runs **quieter** and smoother at speed."}]});
/* tan 20° = 0.3640, tan 30° = 0.5774 */
rc98("mech-gear-3",2,{p:[
 {t:"eq",eq:"F_a = F_t tan ψ",cap:"F_t at the pitch circle; friction ignored",vars:[["F_a","axial thrust, along the shaft"],["F_t","tangential tooth force"],["ψ","helix angle"]]},
 {t:"vt",l:"ψ = 20°",v:"0.364",u:"× F_t"},
 {t:"vt",l:"ψ = 30°",v:"0.577",u:"× F_t"},
 {t:"rel",x:"A bigger helix angle runs smoother but pushes harder along the shaft, and the bearings carry it."}],
 g:{at:2,q:"At ψ = 30°, is the thrust more or less than at 20°?",o:[["More: 0.577 F_t",1,"Right: tan 30° = 0.577, up from 0.364 at 20°."],["Less",0,"tan ψ grows with the angle, so a steeper helix pushes harder along the shaft."],["Exactly half of F_t",0,"That's sin 30°. The thrust uses tan ψ."]]}});
rc98("mech-gear-3",3,{p:[
 {t:"p",x:"**Herringbone** (double helical): two helical halves of opposite hand, side by side."},
 {t:"p",x:"Their thrusts point opposite ways along the shaft and [[cancel]]."},
 {t:"take",x:"No net thrust on the shaft, at a higher cost to make."}]});
rc98("mech-gear-3",4,{p:[
 {t:"p",x:"Two helical gears on parallel shafts:"},
 {t:"pc",l:"Helix angle",c:"both gears",v:"the same"},
 {t:"pc",l:"Hand",c:"one left, one right",v:"opposite",warn:1},
 {t:"take",x:"Where they touch, a left-hand tooth lies along a right-hand one."}]});

rc98("mech-gear-4",1,{p:[
 {t:"term",s:"B",x:"**Bevel**: cone-shaped gears that join shafts that meet, usually at 90°."},
 {t:"p",x:"A hand drill and a car's rear axle both use them. **Spiral bevel** teeth curve, and run quieter, like helical teeth."},
 {t:"take",x:"Bevel gears turn the drive through a corner, and can change speed too."}]});
/* 1 start, 40 teeth: 40 */
rc98("mech-gear-4",2,{p:[
 {t:"eq",eq:"i = N_w / z",cap:"worm with z starts driving a wheel with N_w teeth",vars:[["N_w","wheel teeth"],["z","worm starts (thread count)"]]},
 {t:"vt",l:"1 start, 40 teeth",v:"40 : 1",u:""},
 {t:"p",x:"If the lead angle is small enough that friction wins, the wheel can't turn the worm back: the drive is [[self-locking]]."},
 {t:"take",x:"Big ratio in one stage, and a self-locking worm can hold a load. It also loses more to sliding friction than spur gears do."}]});
/* d = 2 × 20 = 40 mm; π × 40 = 125.66 mm */
rc98("mech-gear-4",3,{p:[
 {t:"p",x:"A **rack** is a straight toothed bar. The pinion's pitch circle rolls along it."},
 {t:"eq",eq:"s = π d",cap:"rack travel per pinion turn, no slip"},
 {t:"vt",l:"m = 2 mm, N = 20, d = 40 mm",v:"125.7",u:"mm per turn"},
 {t:"rel",x:"Double the teeth at the same module: d doubles, so the travel per turn doubles."}],
 g:{at:3,q:"Double the pinion's teeth, same module. The travel per turn…",o:[["Doubles",1,"Right: d = mN doubles, and s = πd."],["Halves",0,"That mixes it up with speed: the bigger pinion still turns at the input speed, and its circumference is twice as long."],["Stays the same",0,"Travel follows the pitch circumference, which grows with the tooth count."]]}});
/* sun 24, ring 72: i = 1 + 3 = 4; 72 = 24 + 2 × 24 */
rc98("mech-gear-4",4,{p:[
 {t:"chain",items:["Sun (in)","Planets","Carrier (out)"],hl:2},
 {t:"eq",eq:"i = 1 + Z_r / Z_s",cap:"ring held still, sun in, carrier out",vars:[["Z_r","ring teeth"],["Z_s","sun teeth"]]},
 {t:"vt",l:"Sun 24, ring 72",v:"4 : 1",u:""},
 {t:"p",x:"The teeth must fit: $Z_r = Z_s + 2 Z_p$, so 72 = 24 + 2 × 24; three equally spaced planets need $(Z_s + Z_r)/3$ whole: 96/3 = 32. Several planets share the load, which keeps it compact."}]});

/* ---------- first lesson with an engineering feel (b180 playtests: high-schooler and first-year both quit-risked on
   sig figs as lesson 1). Mechanical, which now opens with Gears, leads the High school and Student pre-picks. ---------- */
try{REC176.hs=["mech","phys1a","aero"];REC176.stu=["mech","phys1a","calc1"]}catch(e){}

/* ---------- Gears is unit 1 of Mechanical ---------- */
try{const _bu180=build;build=function(){const r=_bu180.apply(this,arguments);
 try{const g=LS.filter(l=>/^mech-gear-\d$/.test(l.id));if(g.length){LS=LS.filter(l=>!g.includes(l));const i=LS.findIndex(l=>l.sub=="mech");LS.splice(i<0?LS.length:i,0,...g)}}catch(e){}
 return r}}catch(e){}
