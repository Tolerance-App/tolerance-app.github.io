/* ===== v205 (2026-12-06): Gears lesson 1 is gentler (docs/GEARS_PLAN.md → G1) =====
   Seth: "the gears card reads super hard, especially for the first intro". Flags: card 4 "Need a visual or better
   explanation"; card 5 "Is involute circles supposed to be defined? Why's it bold?"
   1. mech-gear-1 cards rebuilt as shorter reveal cards: at most 2 new terms and 1 equation each, a term defined where
      it's first used. Questions are untouched. LS card order: 0 plain, 1 pinion, 2 pitch circle + module,
      3 d = mN, 4 centre distance, 5 addendum + dedendum, 6 tip diameter + backlash, 7 involute + pressure angle.
   2. A tooth close-up (cards 5, 6; true involute outlines from gp180) and an unwinding-string involute (card 7).
   3. Every bold word on these cards has a tap-to-define entry.
   Numbers: d = 2 × 20 = 40 mm; d2 = 2 × 50 = 100 mm; a = (40 + 100)/2 = 70 mm; da = 40 + 2 × 2 = 44 mm.
   The centre-distance example uses 20 and 50 teeth so it doesn't hand over question 7 (18 and 42). */
try{FB.ver="b205"}catch(e){}

/* ---------- card text (index 0, the plain card, comes from `plain`) ---------- */
try{const l=BUNDLE.find(b=>b&&b.id=="mech-gear-1");if(l)l.cards=[
 "The smaller of two meshing gears is the pinion; the larger one is simply the gear. Two meshing gears like these turn in opposite directions.",
 "Meshing gears roll like two smooth wheels: those imaginary wheels are the pitch circles. The module (mm) sets the tooth size; double it and each tooth is twice as tall. Meshing gears share one module.",
 "The pitch diameter d is the width of the pitch circle: d = m·N, where m is the module and N the number of teeth. m = 2 mm and N = 20 give d = 40 mm.",
 "The pitch circles just touch, so the centre distance between the two shafts is a = (d₁ + d₂)/2. With d₁ = 40 mm and d₂ = 100 mm, a = 70 mm.",
 "Addendum: how far a tooth sticks out past the pitch circle, one module m. Dedendum: how deep it goes below, 1.25 m; the extra 0.25 m leaves room for the other gear's tooth tip.",
 "The tip diameter da = d + 2m is the gear's outside width: 40 mm gives 44 mm at m = 2 mm. Backlash is a small gap between mating teeth, so they don't jam.",
 "Tooth sides are involute curves, the path traced by the end of a tight string unwound from a spool. They keep the speed ratio steady. The pressure angle is how far the push between teeth tilts from the way the pitch circles move, usually 20°."]}catch(e){}

/* ---------- reveal cards ---------- */
rc98("mech-gear-1",1,{p:[
 {t:"term",s:"P",x:"**Pinion**: the smaller of two meshing gears."},
 {t:"term",s:"G",x:"The larger one is simply the gear. Their teeth fit together, so turning one turns the other."},
 {t:"take",x:"Two meshing gears like these turn in opposite directions."}],
 g:{at:2,q:"Do two meshing gears turn the same way?",o:[["No, opposite ways",1,"Right: at the point where they touch, the teeth move together, so the two wheels turn opposite ways."],["Yes, the same way",0,"That's two pulleys on a belt. Teeth in direct contact push each other the opposite way."]]}});
/* cd188: tells v192 not to append its centre-distance line here (it has its own card now) */
rc98("mech-gear-1",2,{cd188:1,p:[
 {t:"p",x:"Meshing gears roll on each other like two smooth wheels."},
 {t:"p",x:"Each imaginary wheel is that gear's **pitch circle**."},
 {t:"p",x:"The **module**, in mm, sets the tooth size. Double the module and each tooth is [[twice as]] tall."},
 {t:"take",x:"Gears that mesh must have the same module."}]});
rc98("mech-gear-1",3,{p:[
 {t:"vars",lab:"First, the symbols",vars:[["d","**pitch diameter**: width of the pitch circle (mm)"],["m","module: tooth size (mm)"],["N","number of teeth"]]},
 {t:"eq",eq:"d = m N",cap:"standard gear with straight (spur) teeth"},
 {t:"vt",l:"m = 2 mm, N = 20",v:"40",u:"mm"},
 {t:"rel",x:"Same module, more teeth: a [[bigger]] gear."}]});
rc98("mech-gear-1",4,{p:[
 {t:"p",x:"The two pitch circles just touch. So the **centre distance**, shaft to shaft, is one radius plus the other."},
 {t:"eq",eq:"a = (d_1 + d_2) / 2",cap:"two meshing gears, pitch circles touching"},
 [{t:"p",x:"Module 2 mm, 20 and 50 teeth:"},
  {t:"step",f:"d_1 = 2 × 20",v:"40",u:"mm"},
  {t:"step",f:"d_2 = 2 × 50",v:"100",u:"mm"},
  {t:"step",f:"a = (40 + 100) / 2",v:"70",u:"mm",fin:1}]]});
rc98("mech-gear-1",5,{p:[
 {t:"p",x:"**Addendum**: how far a tooth sticks out past the pitch circle. It is one module, $m$."},
 {t:"p",x:"**Dedendum**: how far the tooth goes below the pitch circle. It is a little [[deeper]]: $1.25 m$."},
 {t:"take",x:"The extra $0.25 m$ leaves room for the other gear's tooth tip."}]});
rc98("mech-gear-1",6,{p:[
 {t:"p",x:"The **tip diameter** is the gear's full outside width: one addendum on each side."},
 [{t:"eq",eq:"d_a = d + 2m"},{t:"vt",l:"d = 40 mm, m = 2 mm",v:"44",u:"mm"}],
 {t:"p",x:"**Backlash**: a small gap left between mating teeth, so they don't jam."}]});
rc98("mech-gear-1",7,{p:[
 {t:"p",x:"Tooth sides are curved. The curve is an **involute**: the path of a tight string's end as it unwinds from a spool."},
 {t:"p",x:"Involute teeth keep the speed ratio [[steady]] while they roll through contact."},
 {t:"p",x:"**Pressure angle**: how far the teeth’s push tilts from the way the pitch circles move, usually 20°."},
 {t:"take",x:"Gears mesh only if both module and pressure angle match."}]});

/* ---------- figures ---------- */
try{const s=document.createElement("style");s.id="css205";s.textContent=`
.fig205{margin:6px 0 8px;padding:4px}
.fig205 svg{max-height:190px}
.fig205 figcaption{margin:2px 4px;font-size:12px}
@media (max-height:720px){.fig205 svg{max-height:112px}.fig205 figcaption{display:none}.fig205~.cardbox.rv98 .idea{font-size:15.5px;line-height:1.45;gap:8px}.fig205~.cardbox.rv98 .eq98{font-size:21px}}`;document.head.appendChild(s)}catch(e){}

/* two meshing teeth, close up: 18-tooth gears, module 34 px, pitch point at (150, 88) */
function tooth205(hi){const N=18,m=34,r=m*N/2,px=150,py=88,cyA=py+r,cyB=py-r,bl=.07*m,B="var(--blue)",O="var(--orange)",G="var(--ok)",MU="var(--mu)";
 const gear=(cy,ph,col,fill,rot)=>`<path transform="translate(${px} ${cy}) rotate(${F180(rot||0)})" d="${gp180(N,m,{ph,bl})}" style="fill:color-mix(in srgb,${col} ${fill}%,var(--s1));stroke:${col};stroke-width:1.4"/>`;
 const ring=(rad,col,dash)=>`<circle cx="${px}" cy="${cyA}" r="${F180(rad)}" style="fill:none;stroke:${col};stroke-width:1.2;stroke-dasharray:${dash}"/>`;
 /* the upper gear is turned a touch so its tooth bears on one side and the whole backlash shows on the other */
 let g=gear(cyB,90+180/N,MU,10,2*bl/r*180/Math.PI)+gear(cyA,-90,B,20,0)+
  ring(r+m,MU,"2 3")+ring(r,"var(--tx)","6 4")+ring(r-1.25*m,MU,"2 3");
 /* radial dimension arrows on the neighbouring tooth of the lower gear */
 const a=(-90+360/N)*Math.PI/180,P=rad=>[px+rad*Math.cos(a),cyA+rad*Math.sin(a)];
 const [x0,y0]=P(r),[x1,y1]=P(r+m),[x2,y2]=P(r-1.25*m);
 const tag=(x,y,s,col,anc)=>`<text x="${x}" y="${y}" text-anchor="${anc||"start"}" style="fill:${col};stroke:var(--s1);stroke-width:3.5px;paint-order:stroke;font-size:11px;font-weight:700">${s}</text>`;
 g+=AR180(x0,y0,x1,y1,O,2.2)+AR180(x0,y0,x2,y2,G,2.2)+
  tag(298,F180(y1-7),"addendum m",O,"end")+tag(298,F180(y2+15),"dedendum 1.25 m",G,"end")+
  tag(4,F180(cyA-Math.sqrt((r+m)**2-146**2)-4),"tip circle",MU)+
  tag(4,F180(cyA-Math.sqrt(r**2-146**2)-4),"pitch circle","var(--tx)")+
  tag(4,F180(cyA-Math.sqrt((r-1.25*m)**2-146**2)+12),"root circle",MU);
 if(hi=="bl"){/* the gap: left flank of the meshing tooth */
  const gx=px-Math.PI*m/4+bl*.2;
  g+=`<circle cx="${F180(gx)}" cy="${py}" r="9" style="fill:none;stroke:${O};stroke-width:2"/>`+tag(F180(gx-12),F180(py-18),"backlash",O,"end")}
 return `<svg viewBox="0 0 300 170" aria-label="Close-up of two meshing gear teeth">${g}</svg>`}

/* involute: the end of a string unwound from a spool, x = R(cos t + t sin t), y = R(sin t − t cos t), y up */
function invol205(){const R=40,cx=110,cy=110,T=2.3,K=24,mo=!RM180(),
  pt=t=>[cx+R*(Math.cos(t)+t*Math.sin(t)),cy-R*(Math.sin(t)-t*Math.cos(t))],
  on=t=>[cx+R*Math.cos(t),cy-R*Math.sin(t)],ts=Array.from({length:K+1},(_,i)=>T*i/K);
 const d="M"+ts.map(t=>pt(t).map(F180).join(" ")).join("L");
 const an=(attr,f)=>mo?`<animate attributeName="${attr}" dur="4s" repeatCount="indefinite" begin="-3.1s" values="${ts.map(t=>F180(f(t))).join(";")+(";"+F180(f(T))).repeat(8)}"/>`:"";
 let len=0;const cum=ts.map((t,i)=>{if(i){const a=pt(ts[i-1]),b=pt(t);len+=Math.hypot(b[0]-a[0],b[1]-a[1])}return len});
 const [ex,ey]=pt(T),[sx,sy]=on(T),O="var(--orange)";
 const dash=mo?`<animate attributeName="stroke-dashoffset" dur="4s" repeatCount="indefinite" begin="-3.1s" values="${cum.map(c=>F180(len-c)).join(";")+";0".repeat(8)}"/>`:"";
 return `<svg viewBox="0 0 300 156" aria-label="A string unwinding from a spool traces an involute curve">`+
  `<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:var(--s3);stroke:var(--mu);stroke-width:1.4"/><circle cx="${cx}" cy="${cy}" r="4" style="fill:var(--mu);stroke:none"/>`+
  `<path d="${d}" style="fill:none;stroke:${O};stroke-width:2.6;stroke-dasharray:${F180(len)};stroke-dashoffset:0">${dash}</path>`+
  `<line x1="${F180(sx)}" y1="${F180(sy)}" x2="${F180(ex)}" y2="${F180(ey)}" style="stroke:var(--tx);stroke-width:1.6">${an("x1",t=>on(t)[0])}${an("y1",t=>on(t)[1])}${an("x2",t=>pt(t)[0])}${an("y2",t=>pt(t)[1])}</line>`+
  `<circle cx="${F180(ex)}" cy="${F180(ey)}" r="4" style="fill:${O};stroke:none">${an("cx",t=>pt(t)[0])}${an("cy",t=>pt(t)[1])}</circle>`+
  `<text x="${cx}" y="${cy+R-8}" text-anchor="middle" style="fill:var(--tx);font-size:11px;font-weight:600">spool</text>`+
  `<text x="176" y="52" style="fill:${O};font-size:11px;font-weight:700">involute</text>`+
  `<text x="36" y="42" style="fill:var(--tx);font-size:11px;font-weight:600">tight string</text></svg>`}

const FIG205={5:[()=>tooth205(),"The blue gear’s teeth reach above and below its dashed pitch circle."],
 6:[()=>tooth205("bl"),"Backlash is drawn much larger than real."],
 7:[()=>invol205(),"The end of the string draws the curve of a tooth side."]};
try{const _cs205=cardScreen;cardScreen=function(){const r=_cs205.apply(this,arguments);
 try{const f=SS&&SS.l&&SS.l.id=="mech-gear-1"&&!SS.qs&&FIG205[SS.ci],box=$(".lesson .cardbox");
  if(f&&box&&!$(".fig17"))box.insertAdjacentHTML("beforebegin",`<figure class="fig fig17 fig205">${f[0]()}<figcaption>${f[1]}</figcaption></figure>`)}catch(e){}return r}}catch(e){}

/* ---------- tap-to-define ---------- */
const G205=["mech-gear-1","mech-gear-2","mech-gear-3","mech-gear-4"];
try{gl89("mech",[
 ["pitch circles?","The imaginary circle where a gear touches its partner and rolls without slipping.","Two rolling pins pressed together, turning each other.",{only:G205}],
 ["pitch diameters?","The width across a gear’s pitch circle: the size of the smooth wheel the gear behaves like.","A little smaller than what you’d measure across the tooth tips.",{only:G205}],
 ["modules?","The number that says how big a gear’s teeth are, in millimetres.","Like a shoe size for teeth: two gears need the same one to fit.",{only:G205}],
 ["centre distance","How far apart the two gear shafts are, centre to centre.","The gap between the two axles you’d drill into a board.",{only:G205}],
 ["addendum","The part of a tooth that sticks out past the pitch circle.","The tip of your finger poking past the knuckle line when you lace your hands.",{only:G205}],
 ["dedendum","The part of a tooth below the pitch circle, down to the bottom of the gap.","The valley between two knuckles where a finger from the other hand sits.",{only:G205}],
 ["tip diameters?","The full outside width of a gear, measured across the tips of its teeth.","What a ruler would read laid straight across the gear.",{only:G205}],
 ["backlash","The small gap between mating gear teeth, so there is a little free play.","The tiny wiggle you feel rocking one gear while its partner is held still.",{only:G205}],
 ["involute","The curve the end of a tight string draws as you unwind it from a round spool.","Unwinding tape from a roll while holding the end tight.",{only:G205}],
 ["pressure angle","How far the push between two teeth tilts from the direction their pitch circles move.","Pushing a door at a slight angle instead of straight on.",{only:G205}]
])}catch(e){}
try{const g=ALL89.find(g=>g.re.source.includes("(pinions?)"));if(g&&!g.l)g.l="The little cog that a hand drill’s big crank wheel spins."}catch(e){}

try{TF48.unshift({b:"b205",k:"gear205",t:"Gears lesson 1, gentler",c:"Mechanical → Spur gears: shorter cards, one idea at a time. Card 6 has a close-up of the tooth (addendum, dedendum) and the last card shows a string unwinding for “involute”. Tap the bold words.",go:["lesson","mech-gear-1"]})}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Gears lesson 1 is gentler: shorter cards and a tooth diagram."]})}catch(e){}
