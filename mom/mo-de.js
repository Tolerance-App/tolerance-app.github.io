/* Mechanics of materials · Deflection and buckling (unit "de"). Lesson data only; format in docs/PHYSICS.md,
   course plan in docs/MOM_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: mom/demos-deflect.js.
   Steel E = 200 GPa. Deflection curves checked against a numeric double integration of M/EI at x = L/4, L/2
   and 0.99L (3 m, 50×100 steel): cantilever 3.713, 13.50, 42.55 (4 kN); centre load 1.856, 2.700, 0.081;
   uniform 2 kN/m 1.804, 2.531, 0.081; load at 0.75 m 1.519, 1.856, 0.051 mm. All matched the closed forms.
   mo-de-1 demo mo-deflect, mo-de-2 demo mo-superpose, mo-de-3 demo mo-limits, mo-de-4 demo mo-buckle */
PH.unit({course:"mo",section:"Beams",branch:"Deflection and buckling",ready:true,
 eqb:{"mo-de":["Deflection and buckling",[
 ["Cantilever, end load","δ = P·L^3/(3·E·I)","δ tip deflection (mm), P load (N), L length (mm), E modulus (MPa), I second moment (mm⁴); small deflection, elastic"],
 ["Simply supported, centre load","δ = P·L^3/(48·E·I)","δ midspan deflection (mm), P load (N), L span (mm), E (MPa), I (mm⁴)"],
 ["Simply supported, uniform load","δ = 5·w·L^4/(384·E·I)","δ midspan deflection (mm), w load per length (N/mm), L span (mm), E (MPa), I (mm⁴)"],
 ["Euler critical load","Pcr = π^2·E·I/(K·L)^2","Pcr critical load (N), E (MPa), I smallest second moment (mm⁴), K end factor, L length (mm); straight, elastic column"],
 ["Radius of gyration","r = √(I/A)","r radius of gyration (mm), I smallest second moment (mm⁴), A area (mm²)"]]]}},[

{id:"mo-de-1",lv:2,title:"Beam deflection from tables",demo:"mo-deflect",eqs:["mo-de"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Stand in the middle of a long plank bridge and it sags. Stand on a short one and you barely notice."},
      {t:"p",x:"Engineers rarely find the sag by integrating by hand, because standard cases are listed in tables."}]},
  /* 1 · three cases */
  {p:[{t:"eq",eq:"δ = P L^3 / (3 E I)",cap:"cantilever, load at the free end"},
      {t:"eq",eq:"δ = P L^3 / (48 E I)",cap:"simply supported, load at midspan"},
      {t:"eq",eq:"δ = 5 w L^4 / (384 E I)",cap:"simply supported, uniform load w per length"}]},
  /* 2 · EI */
  {p:[{t:"p",x:"All three assume a slender, linear-elastic beam with constant $EI$ and small deflections."},
      {t:"p",x:"$E I$ is the **flexural rigidity**: material stiffness times section shape. Doubling it makes the sag [[half]] as big."}]},
  /* 3 · length · Guess */
  {p:[{t:"p",x:"Double the span of a beam with a fixed centre load."},
      {t:"take",x:"The deflection grows 8 times, because it goes as $L^3$."}],
   g:{at:1,q:"What happens to the sag?",o:[
    ["It grows 8 times",1,"δ ∝ L³: 2³ = 8."],
    ["It doubles",0,"Deflection isn't linear in span; the longer beam also has a longer lever arm."]]}},
  /* 4 · worked. 4000×3000³/(48×2e5×4.167e6) = 2.70 */
  {p:[{t:"p",x:"A 3 m steel beam (50 × 100, I = 4.17×10^6 mm^4) carries 4 kN at midspan."},
      {t:"step",f:"δ = 4000 × 3000^3 / (48 × 200 000 × 4.17×10^6)",v:"2.70",u:"mm",fin:1},
      {t:"take",x:"Use N, mm and MPa and δ comes out in mm."}]},
  /* 5 · cantilever compare. same load and length: 16× */
  {p:[{t:"p",x:"With the same load and length, a cantilever sags [[far more]] than a simply supported beam, because its formula divides by 3 instead of 48."},
      {t:"take",x:"That's 16 times the sag for the same $EI$, with the load at the tip versus at midspan."}]}
 ],
 qs:[
  /* 500×500³/(3×69000×26667) = 11.32 */
  {t:"fill",q:"An aluminium cantilever (E = 69 GPa) 500 mm long, 40 mm wide and 20 mm deep carries 500 N at its tip. What is the tip deflection?",a:11.32,tol:0.02,unit:"mm",
   why:"I = 40 × 20³/12 = 26 700 mm⁴, δ = PL³/(3EI) = 11.3 mm. 0.71 mm uses 48 in place of 3."},
  /* 1e4×4000³/(48×2e5×2e7) = 3.333 */
  {t:"fill",q:"A simply supported steel beam (E = 200 GPa), span 4.0 m and I = 20×10⁶ mm⁴, carries 10 kN at midspan. What is the deflection there?",a:3.333,tol:0.02,unit:"mm",
   why:"δ = PL³/(48EI) = 3.33 mm. 53 mm uses the cantilever's 3."},
  {t:"mc",q:"What is E·I called?",ans:"Flexural rigidity",wrong:["Section modulus","Second moment of area","Torsional stiffness"],
   why:"I alone is the second moment, I/c the section modulus, and G·J belongs to torsion."},
  {t:"mc",q:"A uniformly loaded beam's span doubles, same w per length. Its midspan deflection is multiplied by…",ans:"16",wrong:["8","4","2"],
   why:"δ ∝ wL⁴. Eight is the point-load result."},
  {t:"mc",q:"Doubling the depth of a rectangular beam (same load) changes its deflection by…",ans:"÷8",wrong:["÷2","÷4","×2"],
   why:"I = bh³/12, so I grows 8×. ÷2 treats I as proportional to h, ÷4 as h², and ×2 goes the wrong way."},
  /* 5×3×4000⁴/(384×2e5×(50×150³/12)) = 5×3×2.56e14/(384×2e5×1.4063e7) = 3.556 */
  {t:"fill",q:"What is the midspan deflection of the steel beam shown (E = 200 GPa)?",a:3.556,tol:0.02,unit:"mm",
   why:"I = 50 × 150³/12 = 14.1×10⁶ mm⁴, δ = 5wL⁴/(384EI) = 3.56 mm.",
   fig:{cap:"Uniform load, simply supported",demo:"mo-deflect",v:{q:1,k:3,F:3,L:4,h:150}}},
  {t:"order",q:"Same beam, same load P and span (cantilever length equals span). Rank by deflection, smallest first.",items:["Simply supported, centre load","Cantilever, load at mid-length","Cantilever, load at the tip"],
   why:"PL³/48EI, then the cantilever with a shorter lever arm (5/48 PL³/EI), then the tip load (1/3)."},
  {t:"match",q:"Match each case to the formula for its largest deflection.",pairs:[["cantilever, tip load","PL³/(3EI)"],["simply supported, centre load","PL³/(48EI)"],["simply supported, uniform load","5wL⁴/(384EI)"]],
   why:"The support conditions set the number; the load type sets the power of L."},
  {t:"spot",q:"A student finds a tip deflection with P = 1 kN, L = 2 m, E = 200 GPa. Which line first goes wrong?",lines:["P = 1000 N.","L = 2 mm, since the beam is 2 m.","δ = PL³/(3EI) with E = 200 000 MPa."],bad:1,
   why:"L = 2 m is 2000 mm. Using 2 mm makes L³ too small by a factor of 10⁹, because the length error is cubed."}
 ]},

{id:"mo-de-2",lv:3,title:"Superposition",demo:"mo-superpose",eqs:["mo-de"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A shelf sags under its own weight and sags more with books. You can guess the total by adding the two."},
      {t:"p",x:"Beams let you do that, while certain conditions hold."}]},
  /* 1 · rule */
  {p:[{t:"p",x:"If the material stays linear elastic and deflections are small, the deflection from several loads is the [[sum]] of the deflections from each alone, **point by point**."},
      {t:"take",x:"Look up each case, then add at the same x."}]},
  /* 2 · worked. P=4k centre 2.70; w=2: 5×2×3000⁴/(384×2e5×4.167e6) = 2.53; total 5.23 */
  {p:[{t:"p",x:"The 3 m beam: 4 kN at midspan plus 2 kN/m along its length."},
      {t:"step",f:"δ_P at midspan",v:"2.70",u:"mm"},
      {t:"step",f:"δ_w at midspan",v:"2.53",u:"mm"},
      {t:"step",f:"δ = δ_P + δ_w",v:"5.23",u:"mm",fin:1}]},
  /* 3 · different places · Guess */
  {p:[{t:"p",x:"Move the point load to a quarter of the span. The point load's largest sag is then no longer at midspan."},
      {t:"take",x:"Add the two curves at the same position, or find the peak of the summed curve. Adding two separate maxima overstates the peak."}],
   g:{at:1,q:"Can you add the two largest sags to get the total largest sag?",o:[
    ["Only if they're at the same spot",1,"The two peaks must be at one x for their sum to be a real deflection."],
    ["Yes, always",0,"Peaks at different places never happen together at one point."]]}},
  /* 4 · stresses too */
  {p:[{t:"p",x:"Stresses add the same way: bending stresses from each load at one point simply add."},
      {t:"take",x:"The same linearity covers reactions, moments, slopes and deflections."}]},
  /* 5 · limits */
  {p:[{t:"p",x:"Superposition fails once part of the beam yields, or when deflections are large enough to change the geometry."},
      {t:"take",x:"Then solve with all the loads acting together."}]}
 ],
 qs:[
  {t:"mc",q:"Which condition makes superposition of deflections valid?",ans:"Linear elastic with small deflections",wrong:["The beam has yielded","Large deflections","Different materials for each load"],
   why:"Superposition is a property of linear systems. Yielding and large deflections make it nonlinear."},
  /* 3.1+1.4 */
  {t:"fill",q:"At midspan one load alone gives 3.1 mm and another gives 1.4 mm. What is the total there?",a:4.5,tol:0.01,unit:"mm",
   why:"At the same point they add: 4.5 mm."},
  /* P=12k centre L=4m I=20e6: 4.00; w=3: 2.50; total 6.5 */
  {t:"fill",q:"A simply supported steel beam (E = 200 GPa, span 4 m, I = 20×10⁶ mm⁴) carries 12 kN at midspan and 3 kN/m uniformly. What is the midspan deflection?",a:6.5,tol:0.02,unit:"mm",
   why:"δ_P = PL³/(48EI) = 4.0 mm and δ_w = 5wL⁴/(384EI) = 2.5 mm: 6.5 mm."},
  {t:"mc",q:"Two downward loads: A peaks at 1 m and B peaks at 2 m from one end. The true maximum deflection of both together is…",ans:"less than the two maxima added",wrong:["Equal to the sum of the two peaks","Equal to the larger single peak","Zero"],
   why:"No single point gets both peaks. The total is at least the larger one and at most their sum."},
  {t:"mc",q:"You double every load on an elastic beam. The deflections…",ans:"double",wrong:["stay the same","quadruple","go up eight times"],
   why:"Linear: twice the load, twice the response."},
  {t:"mc",q:"Which is a case where superposition should not be used?",ans:"A beam loaded past yield",wrong:["Two small point loads","A point load plus self-weight","Three loads within the elastic range"],
   why:"Once yielded, stress no longer follows strain in a straight line."},
  {t:"order",q:"At midspan of the 3 m, 50 × 100 steel beam, rank these by deflection, smallest first.",items:["2 kN/m uniform load","4 kN centre load","Both together"],
   why:"2.53 mm, 2.70 mm and 5.23 mm."},
  {t:"match",q:"Match each idea to its meaning.",pairs:[["superposition","add results of separate loads"],["same point","where values may be added"],["linear elastic","needed for adding"],["large deflection","breaks the rule"]],
   why:"Only linear responses with small deflections can be added."},
  {t:"spot",q:"On a simply supported beam, a point load at 0.75 m gives 1.52 mm of sag under the load. A uniform load gives 2.53 mm at midspan. A student wants the midspan total. Which line first goes wrong?",lines:["Each case is elastic and small.","The midspan total is 1.52 + 2.53 = 4.05 mm.","So midspan sags 4.05 mm."],bad:1,
   why:"1.52 mm is the sag under the point load, not at midspan. The midspan value is 1.86 mm, so the total there is 4.39 mm."},
  /* P=4k at a=0.75 on 3m: midspan 1.856; w=2: 2.531; sum 4.39 */
  {t:"fill",q:"For the beam shown (4 kN at 0.75 m, 2 kN/m), the point load alone gives 1.86 mm at midspan and the uniform load 2.53 mm. What is the midspan total?",a:4.39,tol:0.02,unit:"mm",
   why:"Both values are at midspan, so they add: 1.86 + 2.53 = 4.39 mm.",
   fig:{cap:"Two loads on one beam",demo:"mo-superpose",v:{q:1,P:4,a:.75,w:2}}}
 ]},

{id:"mo-de-3",lv:3,title:"Stiffness limits vs strength limits",demo:"mo-limits",eqs:["mo-de"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A bouncy floor can feel alarming even when its beams are nowhere near their strength."},
      {t:"p",x:"Beams are checked twice: for how much stress they carry and for how far they move."}]},
  /* 1 · limits */
  {p:[{t:"p",x:"**Serviceability** limits restrict deflection. A common floor limit is span / 360. Machine frames and optics need much tighter limits."},
      {t:"eq",eq:"δ ≤ L / 360",cap:"a typical figure; the code or spec sets the real one"},
      {t:"vt",l:"3 m span",v:"8.33",u:"mm"}]},
  /* 2 · which grows faster · Guess. stress ∝ L², δ/limit ∝ L³ */
  {p:[{t:"p",x:"Stretch a beam keeping the same section and load per metre. Bending stress grows as L^2."},
      {t:"p",x:"Deflection grows as $L^4$, but the limit L/360 grows only as L."},
      {t:"take",x:"This is why long beams are often governed by deflection."}],
   g:{at:2,q:"On a long span, which limit is reached first?",o:[
    ["Deflection",1,"δ ÷ limit grows as L³, faster than stress ÷ limit, which grows as L²."],
    ["Stress",0,"Stress grows too, but more slowly relative to its limit."]]}},
  /* 3 · worked. 50×100, w=2, allow 150: L=3: 27 MPa (18 %), δ 2.53 vs 8.33 (30 %). L=6: 108 (72 %), 40.5 vs 16.7 (243 %) */
  {p:[{t:"p",x:"Steel 50 × 100, 2 kN/m, design stress limit 150 MPa."},
      {t:"tbl",head:["span","stress","deflection"],rows:[["3 m","27 MPa (18 %)","2.5 mm (30 %)"],["6 m","108 MPa (72 %)","40.5 mm (243 %)"]]},
      {t:"take",x:"At 6 m the stress is still within its limit, but the deflection is far over its limit."}]},
  /* 4 · grade */
  {p:[{t:"p",x:"A stronger steel grade raises the allowable stress, but its $E$ is still about 200 GPa."},
      {t:"p",x:"So it does [[nothing]] for deflection."}]},
  /* 5 · what helps */
  {p:[{t:"p",x:"To reduce deflection, add depth, shorten the span, add a support, or use a material with a [[higher]] E."},
      {t:"take",x:"Depth is usually the cheapest lever: I grows with its cube."}]}
 ],
 qs:[
  /* 5400/360 = 15 */
  {t:"fill",q:"A floor beam spans 5.4 m with an L/360 deflection limit. What is the largest allowed deflection?",a:15,tol:0.01,unit:"mm",
   why:"5400/360 = 15 mm."},
  /* 12/10 = 1.2 */
  {t:"fill",q:"A 3.6 m beam deflects 12 mm and the limit is L/360. What is the ratio of deflection to limit?",a:1.2,tol:0.02,unit:"",
   why:"Limit = 3600/360 = 10 mm, ratio 1.2, so the limit is exceeded by 20 %."},
  /* I = PL³/(48Eδ) = 8000×3000³/(48×2e5×8.333) = 2.70e6 */
  {t:"fill",q:"A 3 m steel beam (E = 200 GPa) carries 8 kN at midspan with a limit of L/360. What is the smallest I needed?",a:2700000,tol:0.02,unit:"mm⁴",
   why:"δ_lim = 8.33 mm, I = PL³/(48Eδ) = 2.70×10⁶ mm⁴."},
  {t:"mc",q:"A steel beam is replaced by a higher-strength one of the same size, under the same load. Its deflection…",ans:"stays about the same",wrong:["halves","goes to zero","doubles"],
   why:"Deflection depends on E, which is nearly the same for all steels. Halving, doubling or zero would need E to change."},
  {t:"mc",q:"Which change cuts deflection most for the same material and weight budget?",ans:"A deeper section",wrong:["A stronger grade","A wider, shallower section","A smoother surface"],
   why:"I grows with depth cubed. Width only counts once."},
  {t:"mc",q:"What does a serviceability limit protect?",ans:"How the structure performs in use",wrong:["Against breaking only","The paint colour","The yield strength"],
   why:"It's about movement: cracked finishes, bouncy floors, misaligned machinery. Breaking and yield are strength limits."},
  {t:"order",q:"The same uniform load per metre: rank these spans by deflection ÷ (L/360), smallest first.",items:["2 m","3 m","4 m","6 m"],
   why:"The ratio grows as L³."},
  {t:"match",q:"Match each property to what it controls.",pairs:[["E","the material's stiffness"],["yield strength","how much stress before permanent set"],["I","how the section shape resists bending"],["L/360","a deflection limit"]],
   why:"Stiffness and strength are separate questions."},
  {t:"spot",q:"A student fixes a bouncy steel beam. Which line first goes wrong?",lines:["The deflection exceeds L/360.","Use a higher-strength steel to stiffen it.","Then check stress again."],bad:1,
   why:"A higher-strength steel has nearly the same E, so it does not stiffen the beam. Increase I or shorten the span instead."},
  /* L=4, w=2: δ=5×2×4000⁴/(384×2e5×4.167e6) = 8.0 mm */
  {t:"fill",q:"Exam style: what is the midspan deflection of the beam shown (E = 200 GPa, 50 × 100 mm, I = 4.17×10⁶ mm⁴)?",a:8.0,tol:0.02,unit:"mm",
   why:"δ = 5 × 2 × 4000⁴/(384 × 200 000 × 4.17×10⁶) = 8.0 mm. The L/360 limit is 11.1 mm.",
   fig:{cap:"4 m span, 2 kN/m",demo:"mo-limits",v:{q:1,L:4,w:2}}}
 ]},

{id:"mo-de-4",lv:3,title:"Column buckling",demo:"mo-buckle",eqs:["mo-de"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Push the two ends of a plastic ruler toward each other. It bows out sideways with a snap, long before it crushes."},
      {t:"p",x:"That is **buckling**."}]},
  /* 1 · Euler */
  {p:[{t:"eq",eq:"P_{cr} = π^2 E I / (K L)^2",cap:"straight, slender, elastic column, load along the axis"},
      {t:"p",x:"It depends on stiffness $E$ and on the [[smallest]] $I$, not on the material's strength."}]},
  /* 2 · K */
  {p:[{t:"p",x:"$K$ depends on how the ends are held. These values assume ideal ends, and only fixed–free can sway. $K L$ is the **effective length**."},
      {t:"tbl",head:["ends","K"],rows:[["pinned–pinned","1"],["fixed–fixed","0.5"],["fixed–pinned","0.7"],["fixed–free","2"]]}]},
  /* 3 · axis · Guess */
  {p:[{t:"p",x:"A 20 × 40 mm bar in compression can bow two ways."},
      {t:"take",x:"It buckles about the weak axis, the one with the smaller I."}],
   g:{at:1,q:"Which way does it buckle?",o:[
    ["About the weak axis",1,"The smaller I gives the lower critical load, which is reached first."],
    ["About the strong axis",0,"That needs a higher load, which is never reached unless it's braced the other way."]]}},
  /* 4 · worked. I_weak = 40×20³/12 = 26 667; L=2000: Pcr = π²×2e5×26667/4e6 = 13.16 kN; yield 800×250 = 200 kN */
  {p:[{t:"p",x:"A steel bar, 20 × 40 mm and 2 m long, is pinned at both ends. E = 200 GPa and $S_y$ = 250 MPa."},
      {t:"step",f:"I = 40 × 20^3 / 12",v:"26 700",u:"mm^4"},
      {t:"step",f:"P_{cr} = π^2 × 200 000 × I / 2000^2",v:"13.2",u:"kN",fin:1},
      {t:"take",x:"Crushing at yield would take 800 mm² × 250 MPa = 200 kN, so this column buckles first, by far."}]},
  /* 5 · slenderness. r = sqrt(I/A) = 5.77; KL/r = 346 */
  {p:[{t:"eq",eq:"r = √{I / A}",cap:"radius of gyration, smallest I"},
      {t:"p",x:"The **slenderness** $K L / r$ sorts columns. Long slender ones buckle; short stocky ones yield, and Euler [[overpredicts]] them."}]}
 ],
 qs:[
  /* π²×2e5×5e4/1500² = 43.86 kN */
  {t:"fill",q:"A pinned–pinned steel column (E = 200 GPa) 1.5 m long has a smallest I of 5.0×10⁴ mm⁴. What is its Euler critical load?",a:43.86,tol:0.02,unit:"kN",
   why:"P_cr = π²EI/L² = 43.9 kN."},
  /* K=2: /4 */
  {t:"fill",q:"A steel column (I = 5.0×10⁴ mm⁴, 1.5 m long, E = 200 GPa) is fixed at the base and free at the top. What is P_cr?",a:10.97,tol:0.02,unit:"kN",
   why:"K = 2 doubles the effective length, so P_cr is a quarter of the pinned–pinned 43.9 kN: 11.0 kN."},
  /* 2000/10 = 200 */
  {t:"fill",q:"A pinned column 2 m long has r = 10 mm. What is its slenderness?",a:200,tol:0.01,unit:"",
   why:"KL/r = 1 × 2000/10 = 200."},
  {t:"mc",q:"About which axis does a column buckle?",ans:"The one with the smaller I",wrong:["The one with the larger I","The longer side","Whichever is vertical"],
   why:"The lowest critical load is reached first, and it comes with the smallest I. The larger I gives a higher load. Side length and orientation do not decide it."},
  {t:"mc",q:"A very slender steel column is made from higher-strength steel. Its Euler load…",ans:"hardly changes",wrong:["rises with the yield strength","falls","doubles"],
   why:"P_cr depends on E, I and length, not strength."},
  {t:"mc",q:"Halving a column's effective length multiplies P_cr by…",ans:"4",wrong:["2","8","1/2"],
   why:"P_cr ∝ 1/(KL)²."},
  {t:"order",q:"One column is tested with each set of end conditions below. Rank them by critical load, smallest first.",items:["Fixed–free","Pinned–pinned","Fixed–pinned","Fixed–fixed"],
   why:"K is 2, 1, 0.7 and 0.5; a smaller K means a larger load."},
  {t:"match",q:"Match each end condition to its K.",pairs:[["pinned–pinned","1"],["fixed–fixed","0.5"],["fixed–pinned","0.7"],["fixed–free","2"]],
   why:"These are the ideal values; real joints are somewhere in between."},
  {t:"spot",q:"A student finds the buckling load of a 20 × 40 column. Which line first goes wrong?",lines:["It buckles about its weakest axis.","I = 20 × 40³/12 = 106 700 mm⁴.","P_cr = π²EI/(KL)²."],bad:1,
   why:"The weak axis has I = 40 × 20³/12 = 26 700 mm⁴; the line used the strong one."},
  /* square 30: I = 67500; K .7, L 2.5 → Le = 1750; Pcr = π²×2e5×67500/1750² = 43.51 kN */
  {t:"fill",q:"Exam style: the 30 × 30 mm steel column shown (E = 200 GPa) is fixed at the base and pinned at the top. What is P_cr?",a:43.51,tol:0.02,unit:"kN",
   why:"I = 30⁴/12 = 67 500 mm⁴, KL = 0.7 × 2500 = 1750 mm, P_cr = π² × 200 000 × 67 500/1750² = 43.5 kN. 21 kN forgets K.",
   fig:{cap:"2.5 m square column",demo:"mo-buckle",v:{q:1,sq:1,L:2.5,e:3,ax:1}}},
  /* r = sqrt(26667/800) = 5.774; 1500/5.774 = 259.8 */
  {t:"fill",q:"A pinned steel bar 20 × 40 mm is 1.5 m long. What is its slenderness about the weak axis?",a:259.8,tol:0.02,unit:"",
   why:"r = √(I/A) = √(26 700/800) = 5.77 mm, so KL/r = 1500/5.77 = 260. 130 uses the strong axis."}
 ]}
]);
