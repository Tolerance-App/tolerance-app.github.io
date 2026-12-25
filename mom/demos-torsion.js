/* ===== Mechanics of materials demos: torsion (unit "to", 2026-12-06) =====
   Torque by the right-hand rule; d in mm, T in N·m, stress in MPa. Steel G = 77 GPa, aluminium G = 26 GPa.
   mo-torsion  Round shaft with a torque: lines twist, shear stress grows linearly from zero at the centre.
   mo-twist    Angle of twist of the free end: torque, length, diameter, material.
   mo-power    Power and speed give the torque; the torque and a chosen allowable stress give a diameter.
   mo-hollow   Tube vs solid of the same outer diameter: J, peak stress and mass. */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const G={1:["steel",77],2:["aluminium",26]};
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const circ=(x,y,r,fill,stroke,dash)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${fill};stroke:${stroke||"var(--mu)"};stroke-width:1.4"${dash?` stroke-dasharray="${dash}"`:""}/>`;
const wall=(x,y,h)=>`<rect x="${x-8}" y="${y}" width="8" height="${h}" style="fill:var(--mu);stroke:none"/>`;
const J=d=>Math.PI*d**4/32;
/* curved torque arrow around the shaft end, seen from the side */
const twistArrow=(x,cy,r)=>{const P=[];for(let i=0;i<=24;i++){const a=(-90+205*i/24)*Math.PI/180;P.push([x+9*Math.cos(a),cy+r*Math.sin(a)])}return PH.Curl(P,"var(--orange)")};   /* b392: the phys kit's flat curl (PH.Curl) (one arrow standard) */
/* side view of a shaft: grid lines slant by `tw` px from the wall to the tip */
function side(x0,x1,cy,h,tw){let g=`<rect x="${x0}" y="${f1(cy-h/2)}" width="${x1-x0}" height="${f1(h)}" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.2"/>`;
 for(let k=1;k<4;k++){const y=cy-h/2+h*k/4,y2=Math.min(cy+h/2-1,y+tw);g+=Ln(x0,y,x1,y2,"var(--blue)",1.4)}
 return g}

/* ---------- mo-torsion ---------- */
function torsion(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("T","Torque T",20,500,20,cfg.T)+slider("d","Shaft diameter d",16,40,2,cfg.d),
 ro:()=>rof([["Polar second moment J","J"],["Max shear stress at the surface","tm"],["Stress at half the radius","th"]]),
 run(v){const j=J(v.d),c=v.d/2,tm=v.T*1000*c/j,h=14+v.d*.9,cy=62,tw=Math.min(h/4,tm*.05);
  let g=note("round shaft, elastic · twist exaggerated");
  g+=wall(34,cy-30,60)+side(34,220,cy,h,tw)+twistArrow(232,cy,h/2+4)+T(246,cy+4,v.T+" N·m",{a:"start",fs:11,w:700,c:"var(--orange)"});
  g+=T(34,cy+h/2+18,"d = "+v.d+" mm",{a:"start",fs:11,w:700});
  if(v.q)return {svg:`<svg viewBox="0 0 300 ${f1(cy+h/2+28)}">${g}</svg>`,lab:{},out:{}};
  /* stress against radius */
  const X0=60,X1=250,Yb=214,Yt=138,S=(Yb-Yt)/Math.max(120,tm);
  g+=T(4,122,"shear stress τ vs radius ρ",{a:"start",fs:10,w:700,c:"var(--mu)"});
  g+=Ln(X0,Yb,X1+10,Yb,"var(--mu)",1.2)+Ln(X0,Yb,X0,Yt-6,"var(--mu)",1.2);
  g+=`<path d="M${X0} ${Yb}L${X1} ${f1(Yb-tm*S)}L${X1} ${Yb}Z" style="fill:var(--blue);fill-opacity:.22;stroke:var(--blue);stroke-width:2"/>`;
  for(let k=1;k<=4;k++){const x=X0+(X1-X0)*k/4;g+=Ln(x,Yb,x,Yb-tm*S*k/4,"var(--blue)",1)}
  g+=T(X1,Yb-tm*S-7,fx(tm)+" MPa",{a:"end",fs:11.5,w:700,c:"var(--blue)"});
  g+=T(X0,Yb+14,"centre",{fs:10,c:"var(--mu)"})+T(X1,Yb+14,"surface",{fs:10,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 234">${g}</svg>`,lab:{T:v.T+" N·m",d:v.d+" mm"},
   out:{J:fx(j/1000,1)+"×10³ mm⁴",tm:fx(tm)+" MPa",th:fx(tm/2)+" MPa"}}}}}

/* ---------- mo-twist ---------- */
function twist(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("T","Torque T",50,500,25,cfg.T)+slider("L","Length L",.5,3,.25,cfg.L)+slider("d","Diameter d",20,50,2,cfg.d)+pickc("m","Material",[[1,"Steel"],[2,"Aluminium"]],cfg.m),
 ro:()=>rof([["Polar second moment J","J"],["Angle of twist φ","r"],["The same in degrees","deg"],["Surface shear stress","tm"]]),
 run(v){const M=G[v.m],j=J(v.d),phi=v.T*1000*v.L*1000/(M[1]*1000*j),deg=phi*180/Math.PI,tm=v.T*1000*v.d/2/j,h=14+v.d*.7,cy=56,x1=60+v.L*55,tw=Math.min(h/4,deg*1.5);
  let g=note(M[0]+" shaft, one end held, elastic");
  g+=wall(34,cy-30,60)+side(34,x1,cy,h,tw)+twistArrow(x1+12,cy,h/2+4)+T(x1+26,cy+4,v.T+" N·m",{a:"start",fs:11,w:700,c:"var(--orange)"});
  g+=T(34,cy+h/2+18,"L = "+fx(v.L,2)+" m, d = "+v.d+" mm",{a:"start",fs:11,w:700});
  if(v.q)return {svg:`<svg viewBox="0 0 300 ${f1(cy+h/2+28)}">${g}</svg>`,lab:{},out:{}};
  /* end view: a radius turns by phi, drawn to scale (capped at 90°) */
  const ex=150,ey=168,R=46,a=Math.min(90,deg)*Math.PI/180;
  g+=T(4,110,"end view",{a:"start",fs:10,w:700,c:"var(--mu)"})+circ(ex,ey,R,"var(--s2)");
  g+=Ln(ex,ey,ex,ey-R,"var(--mu)",2,"4 3")+Ln(ex,ey,ex+R*Math.sin(a),ey-R*Math.cos(a),"var(--blue)",3);
  g+=T(ex+R+12,ey-14,"φ = "+fx(deg,1)+"°",{a:"start",fs:12.5,w:700,c:"var(--blue)"})+(deg>90?T(ex+R+12,ey+4,"drawn to 90°",{a:"start",fs:10,c:"var(--mu)"}):"");
  return {svg:`<svg viewBox="0 0 300 222">${g}</svg>`,lab:{T:v.T+" N·m",L:fx(v.L,2)+" m",d:v.d+" mm"},
   out:{J:fx(j/1000,1)+"×10³ mm⁴",r:fx(phi,4)+" rad",deg:fx(deg,2)+"°",tm:fx(tm)+" MPa"}}}}}

/* ---------- mo-power ---------- */
function power(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Power P",2,50,1,cfg.P)+slider("n","Speed n",100,3000,100,cfg.n)+slider("ta","Allowable shear stress",20,80,5,cfg.ta),
 ro:()=>rof([["Angular speed ω","w"],["Torque T = P/ω","T"],["Smallest solid diameter","d"]]),
 run(v){const w=2*Math.PI*v.n/60,Tq=v.P*1000/w,d=Math.cbrt(16*Tq*1000/(Math.PI*v.ta)),r=Math.min(52,d*.9),cx=82,cy=100;
  let g=note("solid round shaft");
  if(v.q){g+=circ(cx,cy,34,"var(--s2)")+twistArrow(cx+34,cy,30)+T(150,90,v.P+" kW at "+v.n+" rev/min",{a:"start",fs:12,w:700})+T(150,110,"allowable τ = "+v.ta+" MPa",{a:"start",fs:12,w:700,c:"var(--orange)"});
   return {svg:`<svg viewBox="0 0 300 160">${g}</svg>`,lab:{},out:{}}}
  g+=circ(cx,cy,r,"var(--s2)","var(--blue)")+Ln(cx-r,cy,cx+r,cy,"var(--blue)",1.2,"4 3")+T(cx,cy+r+18,"d = "+fx(d)+" mm",{fs:12,w:700,c:"var(--blue)"});
  g+=T(168,70,"ω = "+fx(w)+" rad/s",{a:"start",fs:11.5,w:700})+T(168,96,"T = "+fx(Tq)+" N·m",{a:"start",fs:13,w:700,c:"var(--orange)"})+T(168,122,"τ_max = "+v.ta+" MPa",{a:"start",fs:11.5,w:700,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 180">${g}</svg>`,lab:{P:v.P+" kW",n:v.n+" rev/min",ta:v.ta+" MPa"},
   out:{w:fx(w)+" rad/s",T:fx(Tq)+" N·m",d:fx(d)+" mm"}}}}}

/* ---------- mo-hollow ---------- */
function hollow(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("r","Inner ÷ outer diameter",0,.9,.05,cfg.r)+slider("do","Outer diameter",30,60,2,cfg.do)+slider("T","Torque T",100,800,50,cfg.T),
 ro:()=>rof([["Inner diameter","di"],["J of the tube","J"],["Max shear stress","tm"],["Mass, compared with solid","m"]]),
 run(v){const di=v.do*v.r,j=J(v.do)-J(di),tm=v.T*1000*v.do/2/j,mass=1-v.r*v.r,jr=1-v.r**4,R=44,cx=76,cy=92;
  let g=note("same outer diameter, core removed");
  g+=circ(cx,cy,R,"var(--s2)","var(--blue)");if(v.r>0)g+=circ(cx,cy,R*v.r,"var(--s1)","var(--blue)");
  if(v.q){g+=T(150,80,"outer "+v.do+" mm, inner "+fx(di,0)+" mm",{a:"start",fs:11.5,w:700})+T(150,104,"T = "+v.T+" N·m",{a:"start",fs:12,w:700,c:"var(--orange)"});
   return {svg:`<svg viewBox="0 0 300 150">${g}</svg>`,lab:{},out:{}}}
  g+=T(cx,cy+R+20,"τ_max = "+fx(tm)+" MPa",{fs:12,w:700,c:"var(--blue)"});
  const bar=(y,lab,f,c)=>T(150,y-5,lab,{a:"start",fs:10.5,w:700,c:"var(--mu)"})+`<rect x="150" y="${y}" width="100" height="10" rx="3" style="fill:var(--s2);stroke:none"/><rect x="150" y="${y}" width="${f1(100*f)}" height="10" rx="3" style="fill:${c};stroke:none"/>`+T(296,y+9,fx(100*f,0)+" %",{a:"end",fs:11,w:700,c});
  g+=T(150,34,"compared with solid",{a:"start",fs:10,c:"var(--mu)"})+bar(60,"torque for same τ",jr,"var(--blue)")+bar(108,"mass",mass,"var(--orange)");
  return {svg:`<svg viewBox="0 0 300 172">${g}</svg>`,lab:{r:fx(v.r,2),do:v.do+" mm",T:v.T+" N·m"},
   out:{di:fx(di)+" mm",J:fx(j/1000,1)+"×10³ mm⁴",tm:fx(tm)+" MPa",m:fx(100*mass,0)+" %"}}}}}

Object.assign(DEMOS,{
 "mo-torsion":torsion({title:"Shear stress in a shaft",T:200,d:26,
  hint:"The stress is zero on the axis and largest at the surface, rising in a straight line. A little more diameter lowers the peak fast, because J grows with d to the fourth."}),
 "mo-twist":twist({title:"Angle of twist",T:200,L:1.5,d:26,m:1,
  hint:"Twist grows with torque and length, and falls with d⁴. Change steel to aluminium: the stress stays the same, but the shaft twists about three times as far."}),
 "mo-power":power({title:"Power, speed and size",P:15,n:1500,ta:40,
  hint:"For a fixed power, a slow shaft carries more torque, so it needs to be fatter. The diameter comes from the allowable stress you choose, and design codes add more than this."}),
 "mo-hollow":hollow({title:"Hollow against solid",r:.7,do:40,T:400,
  hint:"Slide the core out. The torque the tube takes at the same peak stress falls more slowly than its mass, especially for a small bore, because the middle was hardly working."})
});
})();
