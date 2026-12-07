/* Statics · Internal forces and beam diagrams (unit "vm"). Lesson data only; format in docs/PHYSICS.md, course plan
   in docs/STATICS_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: statics/demos-beam.js (its
   header has the hand checks of the diagram code).
   Sign convention: positive V turns the piece clockwise, positive M makes the beam sag (concave up).
   st-vm-1  demo st-cut
   st-vm-2  demo st-vm (point loads)
   st-vm-3  demo st-vm (uniform load)
   st-vm-4  demo st-vm (cantilever, overhang) */
PH.unit({course:"st",section:"Structures",branch:"Internal forces and beam diagrams",ready:true,
 eqb:{"st-vm":["Internal forces and beam diagrams",[
 ["Peak moment, point load","M = P·a·(L − a)/L","M largest bending moment (N·m), P point load (N), a distance from the left support (m), L span (m); simply supported, weight neglected"],
 ["Peak moment, uniform load","M = w·L²/8","M moment at mid-span (N·m), w load per metre (N/m), L span (m); simply supported, load over the whole span"],
 ["Cantilever, tip load","M = P·L","M size of the moment at the wall (N·m), P tip load (N), L length (m); hogging"],
 ["Cantilever, uniform load","M = w·L²/2","M size of the moment at the wall (N·m), w load per metre (N/m), L length (m); hogging"]]]}},[

{id:"st-vm-1",lv:1,title:"Internal forces at a cut",demo:"st-cut",eqs:["st-vm"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A plank across a ditch sags when you stand on it. Something inside the wood is holding it together."},
      {t:"p",x:"To see it, **cut** the beam in your head."}]},
  /* 1 · three resultants */
  {p:[{t:"p",x:"At a cut, the other side acts on your piece through three resultants."},
      {t:"term",s:"N",x:"normal force, along the beam (tension +)."},
      {t:"term",s:"V",x:"shear force, across the beam."},
      {t:"term",s:"M",x:"bending moment, a couple."},
      {t:"p",x:"They're the same three a fixed support gives: the cut face stops sliding, stretching and [[turning]]."}]},
  /* 2 · signs */
  {p:[{t:"p",x:"This course's convention:"},
      [{t:"pc",l:"V positive",c:"turns the piece",v:"clockwise"},{t:"pc",l:"M positive",c:"beam sags",v:"concave up"}],
      {t:"p",x:"On the right face of a left piece, positive V points down and positive M turns [[counterclockwise]]."}]},
  /* 3 · worked: 4 m, 600 at 1 m, cut at 2: V = 450 − 600 = −150; M = 450·2 − 600·1 = 300 */
  {p:[{t:"p",x:"A 4.0 m beam, 600 N at 1.0 m from A, R_A = 450 N. Cut at 2.0 m and keep the left piece."},
      {t:"step",f:"V = 450 − 600",v:"−150",u:"N"},
      {t:"step",f:"M = 450(2.0) − 600(1.0)",v:"300",u:"N·m",fin:1},
      {t:"take",x:"Moments taken at the cut, so N and V [[drop]] out of that equation."}]},
  /* 4 · Guess */
  {p:[{t:"p",x:"Now cut the same beam at 0.5 m instead."},
      {t:"take",x:"V = +450 N and M = 225 N·m. Internal forces change along the member."}],
   g:{at:1,q:"Is the shear the same at 0.5 m as at 2.0 m?",o:[
    ["No: it changes at the load",1,"Left of the load only R_A acts on the piece."],
    ["Yes: one beam, one value",0,"Each cut's piece carries different loads."]]}},
  /* 5 */
  {p:[{t:"p",x:"Either side of the cut gives the same answer, with equal and opposite arrows."},
      {t:"take",x:"Pick the side with [[fewer]] loads."}]}
 ],
 qs:[
  {t:"mc",q:"What does a cut face in a beam supply in 2D?",ans:"N, V and M",wrong:["Only a normal force","Only a moment","Two normal forces"],
   why:"The face resists sliding along, sliding across and turning."},
  {t:"mc",q:"Positive bending moment in this course means the beam…",ans:"sags, concave up",wrong:["arches, concave down","is in tension along its whole depth","twists"],
   why:"Sagging stretches the bottom fibres; arching (hogging) is negative."},
  {t:"mc",q:"Are the internal forces the same everywhere along a loaded beam?",ans:"No, they vary with position",wrong:["Yes, one value per beam","Only the moment is constant","Only if the beam is steel"],
   why:"Different pieces carry different loads and reactions."},
  /* x=0.5: V = 450 */
  {t:"fill",q:"For the beam shown (600 N at 1.0 m on a 4.0 m span), what is V at a cut 0.6 m from A?",a:450,tol:0.02,unit:"N",
   why:"R_A = 450 N and no load lies between A and the cut, so V = +450 N. 600 N is the applied load.",
   fig:{cap:"Cut at 0.6 m",demo:"st-cut",v:{q:1,x:.6,H:0}}},
  /* M(2) = 300 */
  {t:"fill",q:"For the beam shown, what is the bending moment at the cut 2.0 m from A?",a:300,tol:0.02,unit:"N·m",
   why:"M = 450(2.0) − 600(1.0) = 300 N·m. 900 forgets the load on the piece.",
   fig:{cap:"Cut at 2.0 m",demo:"st-cut",v:{q:1,x:2,H:0}}},
  /* 3 m, from B: V(3) = −150 */
  {t:"fill",q:"For the beam shown, what is V at 3.0 m from A, with its sign?",a:-150,tol:0.02,unit:"N",
   why:"V = 450 − 600 = −150 N.",fig:{cap:"Cut at 3.0 m",demo:"st-cut",v:{q:1,x:3,H:0}}},
  {t:"order",q:"Put the method for internal forces in order.",items:["Find the support reactions","Cut at the point of interest","Draw one piece with N, V and M","Solve its equilibrium"],
   why:"You need the reactions before a piece can balance."},
  {t:"match",q:"Match each term to its meaning.",pairs:[["N","pulling apart or crushing along the axis"],["V","sliding across the cut"],["M","bending"],["either side","same values, opposite arrows"]],
   why:"Each is one of the three ways the two pieces could move apart."},
  {t:"spot",q:"A student finds M at 2.0 m (R_A = 450 N, 600 N at 1.0 m). Which line first goes wrong?",lines:["Keep the left piece.","M = 450(2.0) − 600(2.0)","M = −300 N·m"],bad:1,
   why:"The 600 N load is 1.0 m from the cut, not 2.0 m."},
  {t:"mc",q:"A horizontal beam carries only vertical loads on a pin and roller. What is N along it?",ans:"Zero",wrong:["Equal to the total load","Equal to V","Equal to M divided by length"],
   why:"No force acts along the axis, so no axial force is needed."}
 ]},

{id:"st-vm-2",lv:2,title:"Shear and moment diagrams",demo:"st-vm",eqs:["st-vm"],
 rc:[
  /* 0 */
  {p:[{t:"p",x:"One cut tells you one point. Draw V and M for **every** x and you see the whole beam at once."},
      {t:"p",x:"These are the **shear and moment diagrams**."}]},
  /* 1 · jumps */
  {p:[{t:"p",x:"Walk from the left end. At each point force, V jumps by that force: up for an upward force, down for a downward one."},
      {t:"p",x:"Between point forces, with no spread load, V stays [[constant]]."}]},
  /* 2 · worked: 6 m, 900@2, 300@4: RB 500, RA 700 */
  {p:[{t:"p",x:"6.0 m span, 900 N at 2.0 m, 300 N at 4.0 m. R_A = 700 N, R_B = 500 N."},
      {t:"tbl",head:["x (m)","V (N)"],rows:[["0 to 2","+700"],["2 to 4","−200"],["4 to 6","−500"]]},
      {t:"take",x:"At B, R_B = 500 brings V back to zero: a built-in check."}]},
  /* 3 · M */
  {p:[{t:"p",x:"For the same beam, M changes by the area under V."},
      {t:"step",f:"M(2) = 700 × 2",v:"1400",u:"N·m"},
      {t:"step",f:"M(4) = 1400 − 200 × 2",v:"1000",u:"N·m"},
      {t:"step",f:"M(6) = 1000 − 500 × 2",v:"0",u:"N·m",fin:1},
      {t:"p",x:"With no applied couple, M is [[zero]] at a pin or roller end."}]},
  /* 4 · Guess: 6 m, 600@1, 500@3, 500@4: V 917, 317, −183, −683; M max 1550 at 3 */
  {p:[{t:"p",x:"Loads: 600 N at 1 m, 500 N at 3 m and 500 N at 4 m on 6.0 m."},
      {t:"take",x:"M peaks at 3 m (1550 N·m), where V changes sign, not under the 600 N load (917 N·m)."}],
   g:{at:1,q:"Where is the largest moment?",o:[
    ["Where V changes sign",1,"M grows while V is positive and falls once V turns negative."],
    ["Under the biggest load",0,"The load's size alone doesn't decide it; the reactions and other loads matter."]]}},
  /* 5 */
  {p:[{t:"p",x:"With only point loads, M is a chain of straight segments, kinked at each load."},
      {t:"take",x:"The [[steeper]] the M line, the larger the shear."}]}
 ],
 qs:[
  {t:"mc",q:"What happens to the shear diagram at a downward point load?",ans:"It jumps down by the load",wrong:["It jumps up by the load","It slopes down steadily","It doesn't change"],
   why:"A downward force removes that much from V at that point."},
  {t:"mc",q:"With only point loads, what shape is M between them?",ans:"Straight lines",wrong:["Parabolas","Constant","Circular arcs"],
   why:"V is constant there, and M is its running area."},
  {t:"mc",q:"Where does M reach its peak on a simply supported beam with downward loads?",ans:"Where V changes sign",wrong:["Always at mid-span","Always under the biggest load","At the supports"],
   why:"M rises while V is positive. At the supports of a simply supported beam M is zero."},
  /* RA = 700 */
  {t:"fill",q:"The beam shown spans 6.0 m with 900 N at 2.0 m and 300 N at 4.0 m. What is V between the two loads, with its sign?",a:-200,tol:0.02,unit:"N",
   why:"R_A = 700 N, so V = 700 − 900 = −200 N.",fig:{cap:"Two point loads",demo:"st-vm",v:{q:1,b:{L:6,pts:[[2,900],[4,300]]}}}},
  /* 1400 */
  {t:"fill",q:"For the beam shown, what is the largest bending moment?",a:1400,tol:0.02,unit:"N·m",
   why:"V changes sign at 2.0 m: M = 700 × 2.0 = 1400 N·m.",fig:{cap:"Two point loads",demo:"st-vm",v:{q:1,b:{L:6,pts:[[2,900],[4,300]]}}}},
  {t:"order",q:"Put drawing the diagrams in order.",items:["Find the reactions","Draw V from left to right","Find M as the area under V","Check M returns to zero at the far support"],
   why:"V comes from the forces, M from V, and the end value checks both."},
  {t:"match",q:"Match each feature.",pairs:[["point load","jump in V"],["V positive","M rising"],["V zero crossing","peak in M"],["pin or roller end","M = 0"]],
   why:"These four rules let you sketch most diagrams."},
  {t:"spot",q:"A student draws V for 600 N at mid-span of a 4 m beam. Which line first goes wrong?",lines:["R_A = R_B = 300 N.","V starts at +300 N.","At mid-span V jumps up to +900 N."],bad:2,
   why:"A downward load makes V jump down: 300 − 600 = −300 N."},
  {t:"mc",q:"V is positive on a stretch of beam. What is M doing there?",ans:"Increasing",wrong:["Decreasing","Staying zero","Jumping"],
   why:"The change in M equals the area under V, which is positive."},
  /* 6 m, 600@2: RA 400, M(2) = 800 */
  {t:"fill",q:"A 600 N load sits 2.0 m from A on a 6.0 m simply supported beam. What is the largest bending moment?",a:800,tol:0.02,unit:"N·m",
   why:"R_A = 600 × 4/6 = 400 N, so M = 400 × 2.0 = 800 N·m.",fig:{cap:"One point load",demo:"st-vm",v:{q:1,b:{L:6,pts:[[2,600]]}}}}
 ]},

{id:"st-vm-3",lv:3,title:"Load, shear and moment relations",demo:"st-vm-u",eqs:["st-vm"],
 rc:[
  /* 0 */
  {p:[{t:"p",x:"Snow on a beam gives no single point where V jumps. V slides down steadily instead."},
      {t:"p",x:"Two slope rules handle every case."}]},
  /* 1 · rules */
  {p:[{t:"eq",eq:"dV/dx = −w",cap:"slope of V = minus the load per metre · w downward +"},
      {t:"eq",eq:"dM/dx = V",cap:"slope of M = the shear"},
      {t:"p",x:"Read them as: where the load is heavier, V falls [[faster]]."}]},
  /* 2 · shapes · Guess */
  {p:[{t:"p",x:"Under a uniform load, V is a sloping straight line."},
      {t:"take",x:"So M is a **parabola**: its slope V changes steadily."}],
   g:{at:1,q:"What shape is M under a uniform load?",o:[
    ["A curve (parabola)",1,"Its slope is V, which keeps changing."],
    ["A straight line",0,"A straight M would need constant V, which means no load there."]]}},
  /* 3 · worked: 4 m 300 N/m: V 600 → −600, M max 600 */
  {p:[{t:"p",x:"4.0 m span, 300 N/m over all of it. R_A = R_B = 600 N."},
      {t:"step",f:"V(x) = 600 − 300x, zero at x =",v:"2.0",u:"m"},
      {t:"step",f:"M_max = area of V triangle = 600×2 / 2",v:"600",u:"N·m",fin:1},
      {t:"take",x:"Matches wL²/8 = 300 × 4² / 8."}]},
  /* 4 · area rule */
  {p:[{t:"p",x:"**Area method:** the change in V is minus the area under w. The change in M is the area under the [[shear]] diagram."},
      {t:"take",x:"No equations of x needed, just rectangles and triangles."}]},
  /* 5 */
  {p:[{t:"tbl",head:["load","V","M"],rows:[["none","flat","straight"],["point","jump","kink"],["uniform","sloped","parabola"]]},
      {t:"p",x:"Each step down the chain makes the curve one degree [[higher]]."}]}
 ],
 qs:[
  {t:"mc",q:"What is the slope of the moment diagram equal to?",ans:"The shear V",wrong:["The load w","The reaction","Zero"],
   why:"dM/dx = V. The load is the slope of V, with a minus sign."},
  {t:"mc",q:"Under no load between two supports, what does V do?",ans:"Stays constant",wrong:["Slopes down","Forms a parabola","Drops to zero"],
   why:"dV/dx = −w = 0."},
  {t:"mc",q:"Where a uniform load starts on a beam, the shear diagram…",ans:"starts sloping down",wrong:["jumps down","jumps up","becomes zero"],
   why:"A distributed load has no point force there, only a change of slope."},
  /* wL²/8 = 400·36/8 = 1800 */
  {t:"fill",q:"A 6.0 m simply supported beam carries 400 N/m over the whole span. What is the largest moment?",a:1800,tol:0.02,unit:"N·m",
   why:"M = wL²/8 = 400 × 36 / 8 = 1800 N·m. 3600 uses wL²/4.",fig:{cap:"Uniform load",demo:"st-vm",v:{q:1,b:{L:6,udl:[[0,6,400]]}}}},
  /* partial: RA = 900 */
  {t:"fill",q:"On a 6.0 m beam, 400 N/m covers the first 3.0 m from A. What is the reaction at A?",a:900,tol:0.02,unit:"N",
   why:"R = 1200 N at 1.5 m from A: R_A = 1200 × 4.5/6 = 900 N.",fig:{cap:"Load on the left half",demo:"st-vm",v:{q:1,b:{L:6,udl:[[0,3,400]]}}}},
  /* V zero at 900/400 = 2.25 */
  {t:"fill",q:"For the beam shown, how far from A does the shear cross zero?",a:2.25,tol:0.02,unit:"m",
   why:"V = 900 − 400x = 0 gives x = 2.25 m. 1.5 m is where the load's resultant sits.",fig:{cap:"Load on the left half",demo:"st-vm",v:{q:1,b:{L:6,udl:[[0,3,400]]}}}},
  {t:"order",q:"Rank these by the largest moment, smallest first: 4 m simply supported beam.",items:["300 N point at mid-span","200 N/m uniform","600 N point at mid-span","600 N/m uniform"],
   why:"PL/4 or wL²/8: 300, 400, 600 and 1200 N·m."},
  {t:"match",q:"Match each condition to what the diagrams do.",pairs:[["no load","V flat, M straight"],["uniform load","V sloped, M parabola"],["point load","V jumps, M kinks"],["V = 0","M at a peak or flat"]],
   why:"Load, shear and moment are a chain of slopes."},
  {t:"spot",q:"A student sketches M under a uniform load. Which line first goes wrong?",lines:["w is constant, so V is a sloping straight line.","dM/dx = V, and V changes along x.","So M is also a straight line."],bad:2,
   why:"A changing slope means a curve. M is a parabola."},
  /* Mmax = 900·2.25/2 = 1012.5 */
  {t:"fill",q:"Exam style: a 6.0 m simply supported beam carries 400 N/m on its first 3.0 m from A. What is the largest bending moment?",a:1012.5,tol:0.02,unit:"N·m",
   why:"R_A = 900 N and V reaches zero at 2.25 m. M = area of the V triangle = 900 × 2.25 / 2 = 1010 N·m.",fig:{cap:"Load on the left half",demo:"st-vm",v:{q:1,b:{L:6,udl:[[0,3,400]]}}}}
 ]},

{id:"st-vm-4",lv:3,title:"Cantilevers and overhangs",demo:"st-vm-c",eqs:["st-vm"],
 rc:[
  /* 0 */
  {p:[{t:"p",x:"A diving board bends [[most]] where it leaves its support, not at the tip where you stand."},
      {t:"p",x:"That is a **cantilever**."}]},
  /* 1 · tip load · Guess. 2 m, 500 N: M(0) = −1000 */
  {p:[{t:"p",x:"A 2.0 m cantilever carries 500 N at its free end."},
      {t:"take",x:"M is zero at the tip and 1000 N·m at the wall, **negative** (hogging)."}],
   g:{at:1,q:"Where is the largest moment?",o:[
    ["At the wall",1,"The load's lever arm is longest there."],
    ["At the free end",0,"The load has no arm at the tip, so M is zero there."]]}},
  /* 2 */
  {p:[{t:"eq",eq:"M = −P L",cap:"at the wall, tip load · negative = hogging"},
      {t:"eq",eq:"M = −w L^2 / 2",cap:"uniform load over the cantilever"},
      {t:"p",x:"Doubling the length of a uniformly loaded cantilever makes the wall moment [[four]] times as large."}]},
  /* 3 · overhang: supports 0, 4; 400 N at 5: RB 500, RA −100, M(4) = −400 */
  {p:[{t:"p",x:"A beam on supports at 0 and 4 m overhangs to 5 m, with 400 N at the tip."},
      {t:"step",f:"R_B = 400 × 5 / 4",v:"500",u:"N"},
      {t:"step",f:"R_A = 400 − 500",v:"−100",u:"N"},
      {t:"step",f:"M_B = −400 × 1.0",v:"−400",u:"N·m",fin:1},
      {t:"p",x:"A negative R_A means support A must [[hold the beam down]]."}]},
  /* 4 */
  {p:[{t:"p",x:"With downward load on an overhang, M over its support is negative: the beam arches there and its **top** is stretched."},
      {t:"take",x:"Concrete beams put steel near whichever face is stretched."}]},
  /* 5 */
  {p:[{t:"p",x:"A uniform beam in bending is worked hardest where |M| is largest, whatever its sign."},
      {t:"take",x:"Stress comes later (σ = Mc/I in Mechanical); compare it with the material's rated values, never take a moment as a verdict."}]}
 ],
 qs:[
  {t:"mc",q:"Where is the bending moment largest in a tip-loaded cantilever?",ans:"At the fixed end",wrong:["At the free end","At the middle","It is the same everywhere"],
   why:"The lever arm of the load grows toward the wall."},
  {t:"mc",q:"A negative moment over a support means the beam there…",ans:"arches, stretching its top",wrong:["sags, stretching its bottom","carries no stress","is in pure shear"],
   why:"Negative M is hogging."},
  {t:"mc",q:"A support reaction comes out negative on an overhanging beam. What does that mean?",ans:"The support must pull down",wrong:["The answer is wrong","The load must be pointing up","The support is not needed"],
   why:"A roller that can only push up would lose contact; the support must hold the beam down."},
  /* 500·2 = 1000 */
  {t:"fill",q:"The cantilever shown is 2.0 m long with 500 N at the tip. What is the size of the moment at the wall?",a:1000,tol:0.02,unit:"N·m",
   why:"M = PL = 500 × 2.0 = 1000 N·m (hogging).",fig:{cap:"Cantilever",demo:"st-vm",v:{q:1,b:{L:2,fixed:true,pts:[[2,500]]}}}},
  /* 200·1.5²/2 = 225 */
  {t:"fill",q:"A 1.5 m cantilever carries 200 N/m over its whole length. What is the size of the moment at the wall?",a:225,tol:0.02,unit:"N·m",
   why:"M = wL²/2 = 200 × 1.5² / 2 = 225 N·m. 450 forgets the half.",fig:{cap:"Uniformly loaded cantilever",demo:"st-vm",v:{q:1,b:{L:1.5,fixed:true,udl:[[0,1.5,200]]}}}},
  {t:"order",q:"Rank by wall moment, smallest first: cantilever with a tip load.",items:["100 N on 1 m","300 N on 0.5 m","200 N on 1.5 m","500 N on 1 m"],
   why:"100, 150, 300 and 500 N·m."},
  {t:"match",q:"Match each beam to its moment.",pairs:[["cantilever, tip load","largest at the wall, negative"],["simply supported ends","zero moment"],["roller can only push, reaction negative","the beam would lift off"],["mid-span, simple beam","positive moment"]],
   why:"The sign tells you which face is stretched."},
  {t:"spot",q:"A student finds the wall moment of a 2.0 m cantilever with 500 N at the tip. Which line first goes wrong?",lines:["The moment is largest where the lever arm is longest.","The load is 2.0 m from the wall.","So the largest moment is at the free end."],bad:2,
   why:"The 2.0 m arm is measured from the wall: the moment is largest at the wall and zero at the tip."},
  /* 6 m, supports 0, 4; 300 N/m: RA 450, RB 1350; M(1.5) 337.5, M(4) −600 */
  {t:"fill",q:"Exam style: the beam shown rests on supports at A (0 m) and B (4.0 m) and extends to 6.0 m, with 300 N/m over the whole length. What is the size of the bending moment over B?",a:600,tol:0.02,unit:"N·m",
   why:"The 2.0 m overhang carries 600 N, 1.0 m from B: M = 600 × 1.0 = 600 N·m (hogging). That beats the 338 N·m sagging peak.",
   fig:{cap:"Beam with an overhang",demo:"st-vm",v:{q:1,b:{L:6,xa:0,xb:4,udl:[[0,6,300]]}}}}
 ]}
]);
