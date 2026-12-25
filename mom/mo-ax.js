/* Mechanics of materials · Axial load (unit "ax"). Lesson data only; format in docs/PHYSICS.md, course plan in
   docs/MOM_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: mom/demos-axial.js.
   Course conventions: normal stress tension positive. SI; MPa = N/mm². Steel E = 200 GPa, α = 12e-6 /K;
   aluminium 6061 E = 69 GPa, α = 23e-6 /K. This file also gives the course its colour and icon.
   mo-ax-1  demo mo-axial
   mo-ax-2  demo mo-stepped
   mo-ax-3  demo mo-indet (card figure mo-walls)
   mo-ax-4  demo mo-thermal */
try{SC.mom="#A3E635";IC.bartn=ic('<rect x="7" y="9" width="10" height="6" rx="1"/><path d="M7 12H3M17 12h4M5.2 9.8L3 12l2.2 2.2M18.8 9.8L21 12l-2.2 2.2"/>');SICON.mom="bartn"}catch(e){}
PH.unit({course:"mo",section:"Axial and torsion",branch:"Axial load",ready:true,
 eqb:{"mo-ax":["Axial load",[
 ["Normal stress","σ = P/A","σ stress (MPa = N/mm², tension positive), P internal axial force (N), A cross-section area (mm²)"],
 ["Strain","ε = δ/L","ε strain (no unit), δ change in length (mm), L original length (mm)"],
 ["Hooke's law","σ = E·ε","σ stress (MPa), E Young's modulus (MPa), ε strain; linear elastic only"],
 ["Axial deformation","δ = P·L/(A·E)","δ change in length (mm), P internal force (N), L length (mm), A area (mm²), E modulus (MPa)"],
 ["Share of two parallel bars","P1 = P·E1·A1/(E1·A1 + E2·A2)","P1 force in bar 1 (N), P total load (N), E moduli (MPa), A areas (mm²); equal lengths and equal stretch"],
 ["Free thermal growth","δ = α·ΔT·L","δ growth (mm), α expansion coefficient (1/K), ΔT temperature change (K), L length (mm)"],
 ["Fully restrained thermal stress","σ = E·α·ΔT","σ size of the stress (MPa), E modulus (MPa), α coefficient (1/K), ΔT temperature change (K)"]]]}},[

{id:"mo-ax-1",lv:1,title:"Stress, strain and Hooke's law",demo:"mo-axial",eqs:["mo-ax"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Hang a bag of shopping from a thin cord and it stretches a lot. Hang it from a thick strap and you barely see it move."},
      {t:"p",x:"Mechanics of materials asks two things: how hard is the material working, and how far does the part move?"}]},
  /* 1 · stress. 10000/(π·10²/4) = 127.3 */
  {p:[{t:"p",x:"**Stress** is the internal force spread over the area that carries it."},
      {t:"eq",eq:"σ = P / A",cap:"axial load, away from the ends · tension +, compression −"},
      {t:"vt",l:"10 kN on a 10 mm diameter rod, A = 78.5 mm²",v:"127",u:"MPa"},
      {t:"take",x:"1 MPa is 1 N on each mm²."}]},
  /* 2 · thicker rod · Guess */
  {p:[{t:"p",x:"Take two steel rods of the same grade and length, one with twice the area, under the same load."},
      {t:"take",x:"The thicker rod stretches half as far because it has twice the area. The material itself is no different."}],
   g:{at:1,q:"Why does the fatter rod stretch less?",o:[
    ["More area shares the load",1,"Stress P/A is halved, so each bit of steel is stretched half as hard."],
    ["Its steel is stronger",0,"Same grade means the same stiffness and strength. Size isn't a material property."]]}},
  /* 3 · strain */
  {p:[{t:"p",x:"**Strain** is the stretch divided by the original length."},
      {t:"eq",eq:"ε = δ / L",cap:"no unit · often written in µε (millionths)"},
      {t:"vt",l:"1 mm of stretch in 2 m",v:"500",u:"µε"},
      {t:"p",x:"A long wire and a short wire at the same strain stretch by [[different]] amounts."}]},
  /* 4 · Hooke */
  {p:[{t:"p",x:"In the elastic range, stress is proportional to strain. Unload and the part springs back."},
      {t:"eq",eq:"σ = E ε",cap:"E = elastic modulus · linear elastic · small strains"},
      [{t:"pc",l:"Steel",c:"E",v:"200 GPa"},{t:"pc",l:"Aluminium 6061",c:"E",v:"69 GPa"}],
      {t:"p",x:"At the same stress, aluminium strains [[more]] than steel."}]},
  /* 5 · worked. 30000/200 = 150 MPa; 150/200000 = 750 µε; ×2000 = 1.50 mm */
  {p:[{t:"p",x:"A 2 m steel bar (200 mm², E = 200 GPa) carries 30 kN of tension."},
      {t:"step",f:"σ = 30 000 N / 200 mm^2",v:"150",u:"MPa"},
      {t:"step",f:"ε = 150 / 200 000",v:"750",u:"µε"},
      {t:"step",f:"δ = ε L = 750×10^{-6} × 2000",v:"1.50",u:"mm",fin:1},
      {t:"take",x:"Check: a millimetre or so on a 2 m bar is plausible."}]}
 ],
 qs:[
  /* 20000/201.06 = 99.47 */
  {t:"fill",q:"A rod of 16 mm diameter carries a 20 kN tensile load. What is the axial stress?",a:99.47,tol:0.02,unit:"MPa",
   why:"A = π(16)²/4 = 201 mm², so σ = 20 000/201 = 99.5 MPa. 24.9 MPa uses πd² in place of πd²/4."},
  /* 1.2/800 = 1500e-6 */
  {t:"fill",q:"A 0.80 m rod stretches by 1.2 mm. What is its strain in microstrain (µε)?",a:1500,tol:0.02,unit:"µε",
   why:"ε = 1.2/800 = 0.0015 = 1500 µε. 1.2/0.8 = 1.5 mixes mm with m: put both in mm."},
  /* 69000×800e-6 = 55.2 */
  {t:"fill",q:"An aluminium strut (E = 69 GPa) shows a strain of 800 µε, still elastic. What is the stress?",a:55.2,tol:0.02,unit:"MPa",
   why:"σ = Eε = 69 000 × 0.0008 = 55.2 MPa. 160 MPa would use steel's 200 GPa."},
  {t:"mc",q:"Under our sign convention, what does a normal stress of −40 MPa mean?",ans:"40 MPa of compression",wrong:["40 MPa of tension","40 MPa of shear","The material has yielded"],
   why:"Tension is positive, so a negative normal stress is a squeeze. The sign says nothing about shear or yield."},
  {t:"mc",q:"Two rods of the same steel carry the same load. One has twice the diameter. How does its stress compare?",ans:"One quarter",wrong:["One half","Twice","The same"],
   why:"Area grows with d², so 2× diameter is 4× area and a quarter of the stress. \"Half\" scales with d instead of d²."},
  {t:"mc",q:"The same steel rod is pulled twice as hard, still elastic. What happens to its strain?",ans:"It doubles",wrong:["It stays the same","It quadruples","It halves"],
   why:"σ doubles with P, and ε = σ/E with E fixed, so strain doubles."},
  /* EA: St20 62.8 MN, Al20 21.7, St10 15.7, Al10 5.4 */
  {t:"order",q:"Four equal-length rods carry the same load. Rank by stretch, smallest first.",items:["Steel, 20 mm diameter","Aluminium, 20 mm diameter","Steel, 10 mm diameter","Aluminium, 10 mm diameter"],
   why:"Stretch goes as 1/(E·A): E·A is about 63, 22, 16 and 5.4 MN, so the biggest E·A moves least."},
  {t:"match",q:"Match each quantity to its unit.",pairs:[["stress σ","MPa (N/mm²)"],["strain ε","no unit"],["modulus E","GPa"],["stretch δ","mm"]],
   why:"Strain is a length over a length, so it carries no unit. Stress and E share units because ε has none."},
  {t:"spot",q:"A student finds the stress in a 10 mm diameter rod under 8 kN. Which line first goes wrong?",lines:["The area of a circle is πd²/4.","A = π(10)² = 314 mm².","σ = 8000/314 = 25.5 MPa."],bad:1,
   why:"A = π(10)²/4 = 78.5 mm², so σ = 102 MPa. The line drops the divide by 4."},
  /* 15000/113.10 = 132.6; ×1500/69000 = 2.883 */
  {t:"fill",q:"The aluminium rod shown (E = 69 GPa) is pulled by 15 kN. How much does it stretch?",a:2.883,tol:0.02,unit:"mm",
   why:"σ = 15 000/113 = 133 MPa, ε = 133/69 000, δ = ε × 1500 = 2.88 mm. 0.99 mm uses steel's E.",
   fig:{cap:"Aluminium rod, 12 mm diameter",demo:"mo-axial",v:{q:1,P:15,d:12,L:1.5,m:2}}}
 ]},

{id:"mo-ax-2",lv:1,title:"Axial deformation",demo:"mo-stepped",eqs:["mo-ax"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A long lift cable stretches noticeably when people step in. A short sling made of the same cable hardly moves."},
      {t:"p",x:"The stretch depends on the force, the length, the cross-section and the material together."}]},
  /* 1 · formula */
  {p:[{t:"p",x:"Put $σ = P / A$ and $ε = δ / L$ into Hooke's law, $σ = E ε$:"},
      {t:"eq",eq:"δ = P L / (A E)",cap:"uniform bar, constant P, linear elastic, away from the ends"},
      {t:"p",x:"Doubling the length makes the stretch [[twice]] as large."}]},
  /* 2 · worked. 40000×2000/(314.16×200000) = 1.273 */
  {p:[{t:"p",x:"A 2 m steel rod (20 mm diameter, E = 200 GPa) carries 40 kN of tension."},
      {t:"step",f:"A = π(20)^2 / 4",v:"314",u:"mm^2"},
      {t:"step",f:"δ = (40 000 × 2000) / (314 × 200 000)",v:"1.27",u:"mm",fin:1},
      {t:"take",x:"Work in N and mm, with E in MPa (N/mm²), and δ comes out in mm."}]},
  /* 3 · internal force · Guess */
  {p:[{t:"p",x:"A bar is fixed to a wall on the left. At point B, partway along, a 30 kN force pushes left. At the free tip C, a 20 kN force pulls right."},
      {t:"p",x:"Cut through the part next to the wall and keep everything to the right of the cut. The force at the cut balances both loads."},
      {t:"take",x:"Part next to the wall: N = 20 − 30 = −10 kN, so 10 kN of compression. Outer part: N = +20 kN."}],
   g:{at:2,q:"What force does the part next to the wall carry?",o:[
    ["10 kN compression",1,"Add all the loads beyond the cut: 20 right and 30 left."],
    ["20 kN tension",0,"That's only the tip load. The load at B is also beyond this cut."]]}},
  /* 4 · sum of segments */
  {p:[{t:"p",x:"With several parts, find each internal force from a cut, then add the stretches:"},
      {t:"eq",eq:"δ = Σ N L / (A E)",cap:"each part uses its own internal force N · tension +"},
      {t:"p",x:"A part in compression [[shortens]], so its negative δ reduces the total."}]},
  /* 5 · worked stepped. N1 = −10 kN, A1 = 400, L1 = 500: −0.0625. N2 = 20, A2 = 200, L2 = 400: 0.200. total 0.1375 */
  {p:[{t:"p",x:"Same bar in steel (E = 200 GPa). Part next to the wall: 500 mm long, 400 mm². Outer part: 400 mm long, 200 mm²."},
      {t:"step",f:"δ_1 = (−10 000 × 500) / (400 × 200 000)",v:"−0.0625",u:"mm"},
      {t:"step",f:"δ_2 = (20 000 × 400) / (200 × 200 000)",v:"0.200",u:"mm"},
      {t:"step",f:"δ = δ_1 + δ_2",v:"0.138",u:"mm",fin:1},
      {t:"take",x:"The part next to the wall carries both loads together: 20 − 30 = −10 kN."}]}
 ],
 qs:[
  /* 18000×1500/(250×69000) = 1.565 */
  {t:"fill",q:"A 1.5 m aluminium tie (E = 69 GPa, 250 mm²) carries 18 kN of tension. How much does it stretch?",a:1.565,tol:0.02,unit:"mm",
   why:"δ = 18 000 × 1500/(250 × 69 000) = 1.57 mm. 0.54 mm would use steel's 200 GPa."},
  {t:"mc",q:"A rod's length doubles while its load, area and material stay the same. Its stretch…",ans:"doubles",wrong:["halves","stays the same","goes up four times"],
   why:"δ = PL/(AE) is proportional to L. Four times would need δ to go as L²."},
  {t:"mc",q:"A rod's diameter doubles with load, length and material fixed. Its stretch becomes…",ans:"one quarter",wrong:["one half","double","one eighth"],
   why:"δ goes as 1/A and A goes as d². Half forgets the square."},
  {t:"mc",q:"What is the internal force at a cut in a bar?",ans:"The sum of the loads on one side of it",wrong:["Take the largest applied load","Take the load nearest the wall","Add every load on the bar"],
   why:"Cut, keep one side and balance it. The loads on the other side don't enter that balance."},
  {t:"mc",q:"A stepped bar has a segment in compression and one in tension. How do you find the total length change?",ans:"Add the signed stretches",wrong:["Add their sizes","Use only the longer segment","Use the largest load for both"],
   why:"Compression gives a negative δ, so signed addition lets it partly cancel."},
  /* N1 = 15+25 = 40; d1 = 40000×500/(500×2e5) = 0.2; d2 = 25000×400/(250×2e5) = 0.2 */
  {t:"fill",q:"For the steel bar shown (E = 200 GPa), a 15 kN load at B and a 25 kN load at C both pull right. What is the total stretch?",a:0.4,tol:0.02,unit:"mm",
   why:"N1 = 40 kN next to the wall, N2 = 25 kN outside. δ = 0.20 + 0.20 = 0.40 mm. Using 15 kN in part 1 gives 0.28 mm.",
   fig:{cap:"Wall on the left, loads at B and C",demo:"mo-stepped",v:{q:1,PB:15,PC:25,A1:500,A2:250}}},
  /* steel, A in mm², L in m: (10,1,200)=0.25, (10,1,100)=0.5, (30,1,200)=0.75, (20,2,200)=1.0 */
  {t:"order",q:"Rank these steel rods by stretch, smallest first.",items:["10 kN, 1 m, 200 mm²","10 kN, 1 m, 100 mm²","30 kN, 1 m, 200 mm²","20 kN, 2 m, 200 mm²"],
   why:"PL/A is 50, 100, 150 and 200, so the stretches are 0.25, 0.50, 0.75 and 1.0 mm."},
  {t:"match",q:"Match each change to its effect on δ = PL/(AE).",pairs:[["double P","δ doubles"],["double A","δ halves"],["double L and P","δ goes up ×4"],["double L and A","δ stays the same"]],
   why:"P and L are on top, A and E underneath: count each factor."},
  {t:"spot",q:"A student finds the stretch of a wall-mounted bar with a 30 kN push (left) at B and a 20 kN pull (right) at C. Which line first goes wrong?",lines:["Cutting the outer part: N2 = 20 kN tension.","Cutting the inner part: N1 = 30 kN compression.","δ = N1·L1/(A1·E) + N2·L2/(A2·E)."],bad:1,
   why:"The cut next to the wall has both loads beyond it: N1 = 20 − 30 = −10 kN. 30 kN forgets the tip load."},
  /* N1 = 25 − 40 = −15 → compression 15 kN */
  {t:"fill",q:"A wall-mounted bar has a 40 kN push (toward the wall) at B and a 25 kN pull at the tip C. What is the size of the force in the part between the wall and B?",a:15,tol:0.02,unit:"kN",
   why:"Loads beyond the cut: +25 − 40 = −15 kN, so 15 kN of compression. 40 kN ignores the tip load; 65 kN adds the sizes."}
 ]},

{id:"mo-ax-3",lv:2,title:"Statically indeterminate bars",demo:"mo-indet",eqs:["mo-ax"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A table stands on four legs. Statics gives three equations for four unknown leg forces, so it can't say how much each leg carries."},
      {t:"p",x:"In a real table, each leg's share depends on how much it squashes."}]},
  /* 1 · two unknowns · Fill */
  {p:[{t:"p",x:"A bar is held between two rigid walls and loaded partway along. Statics says the two wall forces add up to $P$."},
      {t:"p",x:"One equation, two unknowns: the problem is **statically indeterminate**."},
      {t:"take",x:"The missing equation comes from how the bar [[deforms]]."}]},
  /* 2 · compatibility */
  {p:[{t:"p",x:"**Compatibility:** the walls don't move, so the total length change is zero."},
      {t:"eq",eq:"δ_{left} + δ_{right} = 0",cap:"rigid walls, same bar throughout"},
      {t:"p",x:"Pushing right at the load point stretches the left part and [[squeezes]] the right part by the same amount."}]},
  /* 3 · worked walls. L=900, a=300, b=600, P=60: RL = 60×600/900 = 40, RR = 20 */
  {p:[{t:"p",x:"A 900 mm uniform bar between walls gets 60 kN to the right, 300 mm from the left wall."},
      {t:"step",f:"N_{left} × 300 / (AE) = N_{right} × 600 / (AE)",v:"N_{left} = 2 N_{right}"},
      {t:"step",f:"N_{left} + N_{right} = 60",v:"40, 20",u:"kN",fin:1},
      {t:"take",x:"The short side is stiffer, so it takes the larger share (40 kN in tension, 20 kN in compression)."}]},
  /* 4 · parallel · Guess. EsAs = 200×300 = 60, EaAa = 69×600 = 41.4 */
  {p:[{t:"p",x:"Now put a steel bar (300 mm², E = 200 GPa) beside an aluminium bar (600 mm², E = 69 GPa) under a rigid plate that stays level."},
      {t:"p",x:"The bars have the same length, and the level plate gives them the same stretch."},
      {t:"take",x:"Each takes load in proportion to its stiffness E·A: steel 60, aluminium 41.4, so steel takes 59 %."}],
   g:{at:2,q:"Which bar carries more of the load?",o:[
    ["The steel, though thinner",1,"E·A decides: 200×300 beats 69×600."],
    ["The aluminium: twice the area",0,"Area alone ignores that steel is nearly three times stiffer."]]}},
  /* 5 · worked parallel. 100×60/101.4 = 59.17, 40.83; stresses 197, 68.0 */
  {p:[{t:"p",x:"100 kN on the two bars (E = 200 and 69 GPa):"},
      {t:"step",f:"P_s = 100 × 60 / (60 + 41.4)",v:"59.2",u:"kN"},
      {t:"step",f:"P_a = 100 − 59.2",v:"40.8",u:"kN"},
      {t:"step",f:"σ_s = 59 200 / 300, σ_a = 40 800 / 600",v:"197, 68.0",u:"MPa",fin:1},
      {t:"take",x:"The strains are equal, so each stress is proportional to its E."}]}
 ],
 figs:{1:{cap:"Bar between walls, loaded partway",demo:"mo-walls",v:{q:1,a:300,P:60}}},
 qs:[
  {t:"mc",q:"Why can't statics alone find the forces in a bar between two walls?",ans:"One equation, two unknown wall forces",wrong:["The load has no known size","The walls aren't touching the bar","Stress isn't the same as force"],
   why:"Only the axial force balance applies, and it holds two unknowns."},
  {t:"mc",q:"Which condition is compatibility for a bar between rigid walls?",ans:"Its total length change is zero",wrong:["The two wall forces are equal","The stress is the same everywhere","The load splits evenly"],
   why:"The walls stay put, so the stretching and squeezing must cancel. Forces and stresses needn't match."},
  {t:"mc",q:"Two equal-length bars share a load through a rigid plate. Which takes more force?",ans:"The one with the larger E·A",wrong:["The one with the higher yield strength","The longer one in every case","They split it equally"],
   why:"Equal stretch means force is proportional to stiffness. Strength decides what a bar can survive, not its share."},
  {t:"mc",q:"A steel rod is swapped for a higher-strength steel of the same size. What happens to the load shares in a parallel assembly?",ans:"Unchanged, E is the same",wrong:["The new rod takes more","The new rod takes less","The total load changes"],
   why:"Both steels have E about 200 GPa, so E·A and the shares don't change."},
  /* equal areas: 200/(200+69) × 80 = 59.48 */
  {t:"fill",q:"Equal-area steel (200 GPa) and aluminium (69 GPa) bars of equal length share 80 kN through a rigid plate. How much does the steel carry?",a:59.48,tol:0.02,unit:"kN",
   why:"P_s = 80 × 200/(200 + 69) = 59.5 kN. 40 kN splits it evenly and ignores stiffness."},
  /* 90×800/1200 = 60 */
  {t:"fill",q:"A 1200 mm uniform bar between rigid walls gets 90 kN to the right, 400 mm from the left wall. What is the left wall's force?",a:60,tol:0.02,unit:"kN",
   why:"R_L = P × b/L = 90 × 800/1200 = 60 kN: the short side takes more. 30 kN swaps the lengths; 45 kN splits evenly."},
  /* Es As = 200×200 = 40000, EaAa = 69×800 = 55200 → Pa = 120×55200/95200 = 69.58 */
  {t:"fill",q:"The plate shown spreads 120 kN between steel (200 GPa, 200 mm²) and aluminium (69 GPa, 800 mm²). What force does the aluminium take?",a:69.58,tol:0.02,unit:"kN",
   why:"E·A: steel 40, aluminium 55.2 (in 10⁶ N). P_a = 120 × 55.2/95.2 = 69.6 kN. 96 kN splits by area alone.",
   fig:{cap:"Two bars under a rigid plate",demo:"mo-indet",v:{q:1,As:200,Aa:800,P:120}}},
  /* shares .33, .59, .74, .94 */
  {t:"order",q:"Equal lengths, rigid plate. Rank by the fraction of load the steel takes, smallest first.",items:["Steel 100, Al 600 mm²","Steel 200, Al 400 mm²","Steel 300, Al 300 mm²","Steel 500, Al 100 mm²"],
   why:"Steel's share is 200A_s/(200A_s + 69A_a): about 33 %, 59 %, 74 % and 94 %."},
  {t:"match",q:"Match each condition to its equation or idea.",pairs:[["equilibrium","wall forces add up to P"],["walls don't move","total δ = 0"],["bars side by side","equal δ"],["stiffness of a bar","E·A/L"]],
   why:"Equilibrium plus one geometry condition solves the pair."},
  {t:"spot",q:"A student splits 90 kN between equal-length steel and aluminium bars of equal area under a rigid plate. Which line first goes wrong?",lines:["Both bars stretch by the same amount.","Same area and same stretch, so each carries 45 kN.","Stresses are then equal in the two bars."],bad:1,
   why:"Equal stretch gives equal strain, but stress is E times strain. Steel's E is about 2.9 times higher, so it takes about 67 kN."}
 ]},

{id:"mo-ax-4",lv:2,title:"Thermal stress",demo:"mo-thermal",eqs:["mo-ax"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Run hot water over a stuck jar lid and it loosens, because the metal lid grows more than the glass. Bridges grow too, so they have gaps at their ends."},
      {t:"p",x:"Trap that growth and the part pushes back."}]},
  /* 1 · free growth. 12e-6×40×25000 = 12.0 */
  {p:[{t:"eq",eq:"δ = α ΔT L",cap:"free to grow · α constant over the range"},
      {t:"vt",l:"25 m steel rail, +40 K, α = 12×10^{-6} /K",v:"12.0",u:"mm"},
      {t:"p",x:"A free part heated evenly has [[no]] stress from the growth."}]},
  /* 2 · restrained. 200000×12e-6×40 = 96 */
  {p:[{t:"p",x:"Now hold both ends so the length can't change. The walls must push the bar back by all the length the heat would add."},
      {t:"eq",eq:"σ = E α ΔT",cap:"fully restrained, elastic · compression if heated"},
      {t:"vt",l:"steel, E = 200 GPa, +40 K",v:"96",u:"MPa"}]},
  /* 3 · length · Guess */
  {p:[{t:"p",x:"Two steel bars between rigid walls, one 1 m and one 4 m, are both heated by 40 K."},
      {t:"take",x:"Both reach 96 MPa. The longer bar tries to grow more, but it's also more flexible, and the two cancel."}],
   g:{at:1,q:"Which bar has more stress?",o:[
    ["Both the same",1,"σ = Eα ΔT has no length or area in it."],
    ["The longer one",0,"It grows more, but spreads that over more length, so the strain is the same."]]}},
  /* 4 · gap · Fill. L=2000, ΔT=60, g=0.5: free 1.44; contact at 0.5/(12e-6×2000) = 20.8 K; σ = 200000×0.94/2000 = 94 */
  {p:[{t:"p",x:"With a gap, the bar grows freely until it [[touches]] the wall."},
      {t:"eq",eq:"σ = E (α ΔT L − g) / L",cap:"only once α ΔT L is larger than the gap g"},
      {t:"vt",l:"2 m steel, g = 0.50 mm, +60 K",v:"94",u:"MPa"}]},
  /* 5 · worked force. 96 MPa × 500 mm² = 48 kN */
  {p:[{t:"p",x:"The 96 MPa steel bar has an area of 500 mm². The force on each wall is stress times area."},
      {t:"step",f:"F = σ A = 96 × 500 mm^2",v:"48.0",u:"kN",fin:1},
      {t:"take",x:"Cooling a restrained part puts it in tension instead. Either way, compare the stress with what the material is rated for."}]}
 ],
 qs:[
  /* 23e-6×50×3000 = 3.45 */
  {t:"fill",q:"A 3.0 m aluminium pipe (α = 23×10⁻⁶ /K) is free to expand and warms by 50 K. How much longer does it get?",a:3.45,tol:0.02,unit:"mm",
   why:"δ = 23×10⁻⁶ × 50 × 3000 = 3.45 mm. 1.8 mm uses steel's α."},
  /* 200000×12e-6×30 = 72 */
  {t:"fill",q:"A steel rod held between rigid walls cools by 30 K. What is the size of the stress (E = 200 GPa, α = 12×10⁻⁶ /K)?",a:72,tol:0.02,unit:"MPa",
   why:"σ = Eα ΔT = 200 000 × 12×10⁻⁶ × 30 = 72 MPa, in tension because it wants to shrink and can't."},
  {t:"mc",q:"A steel bar clamped between rigid walls is heated. Which stress appears?",ans:"Compression",wrong:["Tension","None","Shear only"],
   why:"The bar wants to lengthen and the walls hold it back, so they push on it."},
  {t:"mc",q:"A restrained bar is made twice as long, same heating. Its thermal stress is…",ans:"unchanged",wrong:["doubled","halved","four times larger"],
   why:"Free growth and flexibility both double, so the strain the wall removes is the same."},
  {t:"mc",q:"Why do long welded rails need care on hot days?",ans:"Blocked growth puts them in compression",wrong:["Steel gets weaker in the sun","The rails shrink as they warm","Warm air adds weight to them"],
   why:"The ballast and fixings hold the rail's length, so heating builds compressive stress that can buckle it."},
  /* 200000×12e-6×25 = 60 MPa × 500 = 30 kN */
  {t:"fill",q:"A fully restrained steel bar with 500 mm² area warms by 25 K. What force does it push on each wall? (E = 200 GPa, α = 12×10⁻⁶ /K)",a:30,tol:0.02,unit:"kN",
   why:"σ = 200 000 × 12×10⁻⁶ × 25 = 60 MPa, F = 60 × 500 = 30 000 N = 30 kN."},
  /* 31.7, 48, 63.5, 96 */
  {t:"order",q:"Fully restrained bars. Rank by thermal stress, smallest first (aluminium: 69 GPa, 23×10⁻⁶; steel: 200 GPa, 12×10⁻⁶).",items:["Aluminium, +20 K","Steel, +20 K","Aluminium, +40 K","Steel, +40 K"],
   why:"σ = Eα ΔT gives 32, 48, 63 and 96 MPa. Aluminium grows more, but it's much softer."},
  {t:"match",q:"Match each situation to what happens.",pairs:[["free to grow, heated","length changes, no stress"],["rigidly held, heated","compression"],["rigidly held, cooled","tension"],["gap just closed, heated further","stress starts to build"]],
   why:"Stress needs a restraint that stops the length change."},
  {t:"spot",q:"A student finds the stress in a 4 m steel bar between walls heated by 20 K. Which line first goes wrong?",lines:["Free growth: α ΔT L = 12×10⁻⁶ × 20 × 4000 = 0.96 mm.","Stress = E × 0.96 mm.","The walls put the bar in compression."],bad:1,
   why:"Stress is E times strain: 0.96/4000. That gives 48 MPa. The line multiplies by a length, not a strain."},
  /* free = 23e-6×60×1500 = 2.07; excess 1.57; σ = 69000×1.57/1500 = 72.22 */
  {t:"fill",q:"Exam style: the aluminium bar shown (E = 69 GPa, α = 23×10⁻⁶ /K) is heated by 60 K with a 0.50 mm gap. What compressive stress results?",a:72.22,tol:0.02,unit:"MPa",
   why:"Free growth is 2.07 mm. The wall blocks 1.57 mm, so σ = 69 000 × 1.57/1500 = 72.2 MPa. 95 MPa ignores the gap.",
   fig:{cap:"1.5 m aluminium bar with a gap",demo:"mo-thermal",v:{q:1,dT:60,gap:.5,L:1.5,m:2}}}
 ]}
]);
