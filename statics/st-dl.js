/* Statics · Distributed loads and centroids (unit "dl"). Lesson data only; format in docs/PHYSICS.md, course plan in
   docs/STATICS_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: statics/demos-areas.js.
   x right, y up, CCW +. g = 9.81 m/s², water 1000 kg/m³.
   st-dl-1  demo st-distload
   st-dl-2  demo st-centroid
   st-dl-3  demo st-inertia
   st-dl-4  demo st-gate */
PH.unit({course:"st",section:"Structures",branch:"Distributed loads and centroids",ready:true,
 eqb:{"st-dl":["Distributed loads and centroids",[
 ["Uniform load resultant","R = w·L","R resultant (N), w load per metre (N/m), L loaded length (m); acts at the middle"],
 ["Triangular load resultant","R = w·L/2","R resultant (N), w peak load per metre (N/m), L loaded length (m); acts L/3 from the peak end"],
 ["Pressure at depth","p = ρ·g·h","p gauge pressure (Pa), ρ density (kg/m³), g = 9.81 m/s², h depth below the free surface (m); fluid at rest"],
 ["Force on a wall","F = ρ·g·h²·b/2","F force (N), h water depth (m), b wall width (m); vertical rectangle from the surface down; acts h/3 above the bottom"],
 ["Rectangle second moment","I = b·h³/12","I about the centroidal axis parallel to b (m⁴), b width (m), h height across the axis (m)"],
 ["Parallel axis","I = Ic + A·d²","I about a parallel axis (m⁴), Ic about the centroidal axis (m⁴), A area (m²), d distance between axes (m)"]]]}},[

{id:"st-dl-1",lv:1,title:"Distributed loads",demo:"st-distload",eqs:["st-dl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Snow on a flat roof doesn't push at one point. Every metre of the beam below carries some of it."},
      {t:"p",x:"We describe that with **load per metre**, $w$, in N/m."}]},
  /* 1 · area. 500 × 4 = 2000 */
  {p:[{t:"p",x:"For equilibrium, a single force can replace the whole spread-out load."},
      {t:"eq",eq:"R = area under w",cap:"N/m × m = N · for reactions only"},
      {t:"vt",l:"uniform 500 N/m over 4.0 m",v:"2000",u:"N"}]},
  /* 2 · location · Guess */
  {p:[{t:"p",x:"Now the load rises in a straight line from zero at one end to $w$ at the other, so its graph is a **triangle**."},
      {t:"take",x:"R = wL/2, acting L/3 from the **heavy** end, at the triangle's balance point."}],
   g:{at:1,q:"Where does the resultant of a triangular load act?",o:[
    ["Nearer the heavy end",1,"More load sits there, so the balance point moves that way: L/3 from it."],
    ["At the middle",0,"The middle is right only for a uniform load."]]}},
  /* 3 · rule */
  {p:[{t:"p",x:"The resultant acts at the **centroid** of the load's area, its balance point."},
      [{t:"pc",l:"Uniform",c:"rectangle",v:"L/2"},{t:"pc",l:"Triangle",c:"from the heavy end",v:"L/3"}],
      {t:"p",x:"A load that [[grows]] toward one end pulls the resultant toward that end."}]},
  /* 4 · trapezoid: 200..800 over 3: rect 600 at 1.5, tri 900 at 2.0: R 1500 at 1.8 */
  {p:[{t:"p",x:"A load from 200 to 800 N/m over 3.0 m splits into a rectangle plus a triangle. Measure from the light end."},
      {t:"step",f:"R = 200×3 + 600×3/2",v:"1500",u:"N"},
      {t:"step",f:"x = (600×1.5 + 900×2.0) / 1500",v:"1.80",u:"m",fin:1}]},
  /* 5 */
  {p:[{t:"p",x:"The single force gives the right **support reactions**."},
      {t:"p",x:"It does **not** give the forces inside the beam: those depend on where the load really is, so they come [[later]]."}]}
 ],
 qs:[
  {t:"mc",q:"What does the area under a load-per-metre graph give?",ans:"The total force on the beam",wrong:["The moment at the supports","The pressure","The beam's weight only"],
   why:"N/m times m gives N. A moment would need another length."},
  {t:"fill",q:"A beam carries a uniform 300 N/m over 6.0 m. What is the resultant force?",a:1800,tol:0.02,unit:"N",
   why:"R = wL = 300 × 6.0 = 1800 N.",fig:{cap:"A uniform load",demo:"st-distload",v:{q:1,w1:300,w2:300,L:6}}},
  /* 900 × 4 / 2 = 1800 */
  {t:"fill",q:"A load rises from zero at A to 900 N/m at B over 4.0 m. What is the resultant?",a:1800,tol:0.02,unit:"N",
   why:"Triangle area: 900 × 4.0 / 2 = 1800 N. 3600 N forgets the half.",fig:{cap:"A triangular load",demo:"st-distload",v:{q:1,w1:0,w2:900,L:4}}},
  /* 2/3 × 4 = 2.667 */
  {t:"fill",q:"For the same load (zero at A, 900 N/m at B, 4.0 m), how far from A does the resultant act?",a:2.667,tol:0.02,unit:"m",
   why:"L/3 from the heavy end B, so 2L/3 = 2.67 m from A. 1.33 m measures from the wrong end.",fig:{cap:"A triangular load",demo:"st-distload",v:{q:1,w1:0,w2:900,L:4}}},
  {t:"mc",q:"A simply supported beam AB is loaded over its whole span in two cases with the same total load: uniform, or triangular and heavier at B. How do the reactions at B compare?",ans:"Larger for the triangular load",wrong:["Equal, since the totals match","Larger for the uniform load","Zero for the triangular load"],
   why:"Same R, but the triangle's R is nearer B, so B takes more of it."},
  {t:"mc",q:"A student replaces a distributed load with its resultant and then reads the beam's internal moment at mid-span. Why is that risky?",ans:"The replacement only keeps external effects",wrong:["The resultant has the wrong size","Moments don't exist in beams","It is fine: nothing changes"],
   why:"Equivalent systems match for reactions. Inside the beam, where the load actually acts matters."},
  {t:"order",q:"Rank by the size of the resultant, smallest first.",items:["triangle: peak 400 N/m over 2 m","uniform 300 N/m over 2 m","triangle: peak 500 N/m over 3 m","uniform 400 N/m over 3 m"],
   why:"400, 600, 750 and 1200 N."},
  {t:"match",q:"Match each item to its rule for a distributed load's resultant.",pairs:[["uniform","middle of the loaded length"],["triangle","a third from the heavy end"],["trapezoid","split into rectangle and triangle"],["total force","area of the load diagram"]],
   why:"The resultant's size is the area of the load diagram, and it acts at that area's centroid. Split a trapezoid into shapes with known centroids."},
  {t:"spot",q:"A student finds the reaction at B for 600 N/m at B falling to zero at A over 3.0 m. Which line first goes wrong?",lines:["R = 600 × 3.0 / 2 = 900 N.","It acts at the middle, 1.5 m from A.","So RB = 900 × 1.5 / 3.0 = 450 N."],bad:1,
   why:"A triangular load's resultant acts a third of the span from the heavy end B, so 2.0 m from A, not at the middle. Then RB = 900 × 2/3 = 600 N."},
  {t:"mc",q:"A 2.0 m shelf is evenly loaded with books. Where does the resultant act?",ans:"At the middle, 1.0 m from either end",wrong:["At the left support","A third from the wall","At the far end"],
   why:"A uniform load's centroid is the middle of its length."}
 ]},

{id:"st-dl-2",lv:2,title:"Centroids of composite areas",demo:"st-centroid",eqs:["st-dl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Cut a shape from card and it balances on one fingertip at a single point: its **centroid**."},
      {t:"p",x:"Engineers need the centroid of beam sections, gate faces and brackets."}]},
  /* 1 · weighting · Guess */
  {p:[{t:"p",x:"A big square and a small square are glued side by side."},
      {t:"take",x:"The centroid sits nearer the big square, because each part counts in proportion to its **area**."}],
   g:{at:1,q:"Is the centroid halfway between the two squares' centres?",o:[
    ["No: nearer the big one",1,"The larger area pulls the balance point toward itself."],
    ["Yes: halfway",0,"That is a plain average, which ignores how much area each part has."]]}},
  /* 2 · formula */
  {p:[{t:"eq",eq:"x̄ = Σ(A x) / ΣA",cap:"x = each part's own centroid · likewise for ȳ"},
      {t:"p",x:"Pick one origin and measure every part from [[it]]."}]},
  /* 3 · L shape. A1 2400 at (10,60), A2 1600 at (60,10): x 30, y 40 */
  {p:[{t:"p",x:"An L-shape has an upright 20 × 120 mm and a foot 80 × 20 mm to its right. The origin is at the bottom left."},
      {t:"tbl",head:["Part","$A (mm²)$","$x, y (mm)$"],rows:[["upright","2400","10, 60"],["foot","1600","60, 10"]]},
      {t:"step",f:"x̄ = (2400·10 + 1600·60) / 4000",v:"30",u:"mm"},
      {t:"step",f:"ȳ = (2400·60 + 1600·10) / 4000",v:"40",u:"mm",fin:1}]},
  /* 4 · hole: (20000·100 − 1256.6·150) / 18743 = 96.65 */
  {p:[{t:"p",x:"A hole is **negative area**: subtract it. A 200 × 100 mm plate with a 40 mm hole centred at x = 150:"},
      {t:"step",f:"x̄ = (20000·100 − 1257·150) / 18743",v:"96.6",u:"mm",fin:1},
      {t:"p",x:"The centroid moves away from the hole."}]},
  /* 5 */
  {p:[{t:"p",x:"If a shape has a line of symmetry, the centroid lies **on** it."},
      {t:"take",x:"Two lines of symmetry locate the centroid where they cross, with no arithmetic."}]}
 ],
 qs:[
  {t:"mc",q:"What goes into x̄ = Σ(Ax)/ΣA for each part?",ans:"Its area and its own centroid's x",wrong:["Its width and its left edge","Its perimeter and centre","Only its centroid's x"],
   why:"Each part is weighted by area, measured from one shared origin."},
  {t:"mc",q:"A uniform rectangular plate has a hole to the right of its middle. Where is the centroid?",ans:"Left of the plate's middle",wrong:["Right of the middle","Exactly at the middle","At the hole's centre"],
   why:"Removing material on the right moves the balance point left."},
  {t:"mc",q:"A rectangle has a symmetric notch cut at the top centre. Where is its centroid horizontally?",ans:"On the vertical line of symmetry",wrong:["Left of it","Right of it","It can't be found"],
   why:"The shape mirrors itself about that line, so the parts either side balance."},
  /* T: (1600·40 + 2000·90)/3600 = 67.78 */
  {t:"fill",q:"A T-section has a web 20 × 80 mm under a flange 100 × 20 mm. How high above the bottom is its centroid?",a:67.78,tol:0.02,unit:"mm",
   why:"ȳ = (1600 × 40 + 2000 × 90)/3600 = 67.8 mm. 65 mm is the plain average of the two part centres.",
   fig:{cap:"T-section, mm",demo:"st-centroid",v:{q:1,k:1,foot:100,flg:100,hx:150}}},
  /* L foot to 120: (2400·10 + 2000·70)/4400 = 37.27 */
  {t:"fill",q:"The L shown (upright 20 × 120 mm, foot to a total width of 120 mm, 20 mm thick) has its origin at the bottom left. What is x̄?",a:37.27,tol:0.02,unit:"mm",
   why:"(2400 × 10 + 2000 × 70)/4400 = 37.3 mm. 40 mm is the plain average of the two part positions.",fig:{cap:"L-shape, mm",demo:"st-centroid",v:{q:1,k:0,foot:120,flg:100,hx:150}}},
  /* equal squares at x=0 and x=100, areas 100 and 300: (100·0+300·100)/400 = 75 */
  {t:"fill",q:"Parts of area 100 mm² and 300 mm² have centroids at x = 0 and x = 100 mm. Where is the combined centroid?",a:75,tol:0.02,unit:"mm",
   why:"(100 × 0 + 300 × 100)/400 = 75 mm. 50 mm ignores the areas."},
  {t:"order",q:"Put the steps for a composite centroid in order.",items:["Sketch the shape and pick one origin","Split it into simple parts","Find each part's area and centroid","Sum A·x and A","Divide"],
   why:"The origin must be fixed before any distance is written."},
  {t:"match",q:"Match each idea to its rule.",pairs:[["a hole","negative area"],["a line of symmetry","centroid lies on it"],["big part","pulls the centroid toward it"],["origin","same for every part"]],
   why:"These rules cover nearly every composite section."},
  {t:"spot",q:"A student finds ȳ of the T-section (web 1600 mm² at 40, flange 2000 mm² at 90). Which line first goes wrong?",lines:["Web: A = 1600 mm², y = 40 mm.","Flange: A = 2000 mm², y = 90 mm.","ȳ = (40 + 90)/2 = 65 mm."],bad:2,
   why:"The average must be weighted by area: (64000 + 180000)/3600 = 67.8 mm."},
  {t:"mc",q:"A uniform flat part's centre of gravity and its area centroid are…",ans:"the same point",wrong:["always a fixed distance apart","unrelated","the same only if it is square"],
   why:"With uniform thickness and density, weight is proportional to area."}
 ]},

{id:"st-dl-3",lv:3,title:"Area moment of inertia",demo:"st-inertia",eqs:["st-dl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A ruler laid flat bends easily. Turned on edge, it barely bends. The material and area are the same."},
      {t:"p",x:"What changed is how far the material sits from the bending axis."}]},
  /* 1 · definition */
  {p:[{t:"p",x:"The **second moment of area** $I$ adds up each bit of area times its distance from the axis **squared**."},
      {t:"eq",eq:"I = ∫ y^2 dA",cap:"y = distance from the axis · units mm⁴"},
      {t:"p",x:"Material far from the axis counts [[far more]] than material near it."}]},
  /* 2 · rectangle. 20×80: 853333; 80×20: 53333 */
  {p:[{t:"eq",eq:"I = b h^3 / 12",cap:"about the centroid · h is measured across the axis"},
      [{t:"pc",l:"Flat",c:"b 80, h 20 mm",v:"53 300 mm⁴"},{t:"pc",l:"On edge",c:"b 20, h 80 mm",v:"853 000 mm⁴"}]]},
  /* 3 · Guess */
  {p:[{t:"p",x:"Both bars have the same area, 1600 mm²."},
      {t:"take",x:"The bar on edge has 16 times the I, because h enters **cubed** and b only once."}],
   g:{at:1,q:"Same area: do they have the same bending stiffness?",o:[
    ["No: shape matters",1,"Where the area sits decides I."],
    ["Yes: same material, same area",0,"Stiffness goes with EI, and I depends on how the area is spread."]]}},
  /* 4 · parallel axis. A=1000, d=95: Ic 8333 + 9.025e6 */
  {p:[{t:"p",x:"About an axis a distance $d$ from a part's own centroid:"},
      {t:"eq",eq:"I = Ī + A d^2",cap:"Ī about the part's centroid · parallel axes"},
      {t:"p",x:"An I-beam flange (100 × 10 mm, centre 95 mm from the axis) gets almost all its $I$ from $A d^2$. Without $A d^2$, the answer is [[far too small]]."}]},
  /* 5 · I-section: flanges 2×(8333+9.025e6) + web 4.86e6 = 22.93e6; solid square of 3800 mm²: 3800²/12 = 1.203e6 */
  {p:[{t:"p",x:"An I-section of 3800 mm² (200 mm deep) has I ≈ 22.9 × 10⁶ mm⁴. A solid square of the same area has only 1.20 × 10⁶."},
      {t:"take",x:"That is why beams are I-shaped, with the flanges [[far]] from the axis. How much load a section can take still depends on its material and what it's rated for."}]}
 ],
 qs:[
  {t:"mc",q:"Why is a plank stiffer on edge than flat?",ans:"More of its area is far from the bending axis",wrong:["It has more area","Its material gets stronger","Its length changes"],
   why:"Same area and material; I depends on distance from the axis squared."},
  {t:"mc",q:"Doubling the height h of a rectangle (same width) multiplies I by…",ans:"8",wrong:["2","4","16"],
   why:"I = bh³/12, and 2³ = 8. 4 treats it like a squared term."},
  {t:"mc",q:"Doubling the width b (same height) multiplies I by…",ans:"2",wrong:["8","4","1.41"],
   why:"b enters once."},
  /* 40 × 100³ / 12 = 3.333e6 */
  {t:"fill",q:"A rectangle is 40 mm wide and 100 mm deep. What is I about its centroidal axis parallel to the 40 mm side, in mm⁴?",a:3333333,tol:0.02,unit:"mm⁴",
   why:"I = 40 × 100³ / 12 = 3.33 × 10⁶ mm⁴. 533 000 swaps b and h."},
  /* 66667 + 2000×60² = 7266667 */
  {t:"fill",q:"A part of area 2000 mm² has Ī = 66 700 mm⁴. What is its I about a parallel axis 60 mm from its centroid, in mm⁴?",a:7266700,tol:0.02,unit:"mm⁴",
   why:"I = Ī + Ad² = 66 700 + 2000 × 60² = 7.27 × 10⁶ mm⁴. 186 700 forgets to square d."},
  {t:"mc",q:"Where is an I-beam's material mostly placed, and why?",ans:"In the flanges, far from the axis",wrong:["In the web, near the axis","Spread evenly","At the centre, to save weight"],
   why:"Area times distance squared rewards material far out."},
  {t:"order",q:"Rank by I about the horizontal axis, smallest first (same area).",items:["80 wide × 20 deep","40 × 40 square","20 wide × 80 deep"],
   why:"53 300, 213 000 and 853 000 mm⁴."},
  {t:"match",q:"Match each item to its meaning.",pairs:[["∫y² dA","definition of I"],["bh³/12","rectangle about its centroid"],["Ad²","the shift to a parallel axis"],["mm⁴","units of I"]],
   why:"I is a property of the shape, not the material."},
  {t:"spot",q:"A student finds I of an I-section flange about the beam's axis. Which line first goes wrong?",lines:["The flange is 100 × 10 mm, centre 95 mm from the axis.","Its own Ī = 100 × 10³ / 12 = 8330 mm⁴.","So its I about the beam's axis is 8330 mm⁴."],bad:2,
   why:"Add A d² = 1000 × 95² = 9.03 × 10⁶ mm⁴, far larger than Ī."},
  /* T: web 853333 + 1600×27.78² = 2.0879e6; flange 66667 + 2000×22.22² = 1.0543e6; total 3.142e6 */
  {t:"fill",q:"Exam style: a T-section has a web 20 × 80 mm under a flange 100 × 20 mm, with its centroid 67.8 mm above the bottom. What is I about the horizontal centroidal axis, in mm⁴?",a:3142200,tol:0.02,unit:"mm⁴",
   why:"Web: 853 000 + 1600 × 27.8² = 2.09 × 10⁶. Flange: 66 700 + 2000 × 22.2² = 1.05 × 10⁶. Total 3.14 × 10⁶ mm⁴.",
   fig:{cap:"T-section, mm",demo:"st-centroid",v:{q:1,k:1,foot:100,flg:100,hx:150}}}
 ]},

{id:"st-dl-4",lv:3,title:"Fluid pressure on walls and gates",demo:"st-gate",eqs:["st-dl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Dive a few metres and your ears hurt. Water pushes harder the [[deeper]] you go."},
      {t:"p",x:"A dam or a tank wall feels that push on every square metre."}]},
  /* 1 · p = ρgh · Fill */
  {p:[{t:"eq",eq:"p = ρ g h",cap:"gauge pressure · fluid at rest · g = 9.81 m/s², water ρ = 1000 kg/m³"},
      {t:"p",x:"Pressure [[grows]] in proportion to depth, so it is largest at the bottom of a wall."}]},
  /* 2 · force and point · Guess */
  {p:[{t:"p",x:"Treat the wall like a beam with a triangular load, zero at the surface."},
      {t:"take",x:"The resultant acts a third of the water depth above the **bottom** (two thirds of the way down)."}],
   g:{at:1,q:"At what depth does the total force act?",o:[
    ["Two thirds of the depth",1,"The pressure triangle's centroid is a third up from the bottom."],
    ["Half the depth",0,"That would need the same pressure at every depth."]]}},
  /* 3 · worked: 0.5·1000·9.81·9·2 = 88290 */
  {p:[{t:"eq",eq:"F = ρ g h^2 b / 2",cap:"b = wall width · average pressure × area"},
      {t:"step",f:"3.0 m deep, 2.0 m wide: 1000·9.81·3²·2 / 2",v:"88.3",u:"kN",fin:1},
      {t:"take",x:"It acts 1.0 m above the bottom."}]},
  /* 4 · gate. H 2, b 1.5: F = 29430, stop = 29430·(2−2/3)/2 = 19620, hinge 9810 */
  {p:[{t:"p",x:"A 2.0 m gate, 1.5 m wide, hinged at the top, water to the top. A stop holds the bottom. Air behind; gate weight ignored."},
      {t:"step",f:"F = 1000·9.81·2²·1.5 / 2",v:"29.4",u:"kN"},
      {t:"step",f:"stop: S(2.0) = F(2.0 − 0.667)",v:"19.6",u:"kN",fin:1},
      {t:"p",x:"The hinge takes the rest, 9.8 kN. Because the force is low, the bottom support carries [[more]]."}]},
  /* 5 */
  {p:[{t:"p",x:"For the same width, [[double]] the water depth and the force grows **four** times."},
      {t:"take",x:"The force's moment about the base grows eight times, since its lever arm h/3 also doubles. Compare these loads with what the gate and hinges are rated for."}]}
 ],
 qs:[
  {t:"mc",q:"How does water pressure on a wall vary with depth?",ans:"In a straight line from zero at the surface",wrong:["It is the same everywhere","It falls with depth","It grows with depth squared"],
   why:"p = ρgh is linear in h. The force, not the pressure, grows with h²."},
  {t:"mc",q:"Where does the total water force act on a vertical rectangular wall with water to the top?",ans:"A third of the height above the bottom",wrong:["Halfway up","At the bottom","A third below the top"],
   why:"That is the centroid of the pressure triangle. A third below the top is mirrored."},
  {t:"mc",q:"Water depth against a wall doubles. The total force becomes…",ans:"4 times as large",wrong:["2 times","8 times","the same"],
   why:"F = ρgh²b/2 goes with h². The moment about the base would go with h³."},
  /* 9810 × 5 = 49050 */
  {t:"fill",q:"What is the gauge pressure 5.0 m below the surface of still water, in kPa? (g = 9.81 m/s²)",a:49.05,tol:0.02,unit:"kPa",
   why:"p = 1000 × 9.81 × 5.0 = 49 050 Pa = 49.1 kPa."},
  /* 0.5·9810·1.5²·4 = 44145 */
  {t:"fill",q:"A tank wall 4.0 m wide holds water 1.5 m deep. What total force does the water put on it, in kN?",a:44.15,tol:0.02,unit:"kN",
   why:"F = 1000 × 9.81 × 1.5² × 4.0 / 2 = 44.1 kN. 88.3 forgets the half."},
  {t:"order",q:"Rank by total water force on a wall of the same width, smallest first.",items:["depth 1 m","depth 2 m","depth 3 m","depth 4 m"],
   why:"The force goes with depth squared, so 1, 4, 9 and 16 in proportion."},
  {t:"match",q:"Match each item to its meaning.",pairs:[["p = ρgh","pressure at depth h"],["F = ρgh²b/2","force on the wall"],["h/3 from bottom","where F acts"],["moment about base","grows with h³"]],
   why:"Find the pressure, then the resultant force, then where it acts. The base moment is F × h/3, so it grows with h³."},
  {t:"spot",q:"A student finds the stop force at the bottom of a gate hinged at the top, water to the top. Which line first goes wrong?",lines:["F = 29.4 kN.","It acts halfway down, 1.0 m below the hinge.","Stop force = 29.4 × 1.0 / 2.0 = 14.7 kN."],bad:1,
   why:"The resultant acts two thirds of the way down, 1.33 m below the hinge, not halfway. So the stop force is 29.4 × 1.33 / 2.0 = 19.6 kN."},
  {t:"mc",q:"Why are dams built thicker at the bottom?",ans:"Pressure is greatest there",wrong:["Water is denser at the top","The top carries the moment","Water pushes only on the bottom"],
   why:"p grows with depth, and the bending at the base grows fastest."},
  /* 0.5·9810·2.4²·1.2 = 33903; stop = F·(2.4 − 0.8)/2.4 = F·2/3 = 22602 */
  {t:"fill",q:"Exam style: the gate shown is 2.4 m high and 1.2 m wide, hinged at the top, with water to the top. What force must the stop at the bottom provide, in kN?",a:22.6,tol:0.02,unit:"kN",
   why:"F = 1000 × 9.81 × 2.4² × 1.2 / 2 = 33.9 kN, acting 1.6 m below the hinge. About the hinge: S × 2.4 = 33.9 × 1.6, so S = 22.6 kN. 17.0 kN puts F at mid-height.",
   fig:{cap:"A hinged gate",demo:"st-gate",v:{q:1,H:2.4,b:1.2}}}
 ]}
]);
