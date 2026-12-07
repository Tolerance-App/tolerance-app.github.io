/* Statics · Rigid-body equilibrium (unit "eq"). Lesson data only; format in docs/PHYSICS.md, course plan in
   docs/STATICS_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: statics/demos-supports.js,
   statics/demos-beam.js. Conventions: x right, y up, counterclockwise moment positive. g = 9.81 m/s².
   st-eq-1  demo st-supports
   st-eq-2  demo st-fbd
   st-eq-3  demo st-beam
   st-eq-4  demo st-twoforce */
PH.unit({course:"st",section:"Forces and equilibrium",branch:"Rigid-body equilibrium",ready:true,
 eqb:{"st-eq":["Rigid-body equilibrium",[
 ["Reaction at the far support","RB = P·a/L","RB upward reaction at B (N), P point load (N), a load position from A (m), L span between supports (m); beam weight neglected"],
 ["Reaction at the near support","RA = P·(L − a)/L","RA upward reaction at A (N), P point load (N), a load position from A (m), L span (m); beam weight neglected"],
 ["Weight","W = m·g","W weight (N), m mass (kg), g = 9.81 m/s²"],
 ["Strut force","F = P·L/(d·sin(θ))","F force in the strut (N), P tip load (N), L beam length from the pin (m), d distance from the pin to the strut (m), θ strut angle to the beam; beam weight neglected"]]]}},[

{id:"st-eq-1",lv:1,title:"Supports and their reactions",demo:"st-supports",eqs:["st-eq"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Many bridges are pinned at one end and sit on rollers at the other. On a hot day the deck grows a little longer."},
      {t:"p",x:"The roller lets that end move, so heating builds up [[far less]] force than if both ends were held."}]},
  /* 1 · the rule · Guess */
  {p:[{t:"p",x:"A support pushes or twists back only against a motion it **prevents**. These pushes are its **reactions**."},
      {t:"p",x:"A beam end sits on a **pin**, like a door on a single hinge pin."},
      {t:"take",x:"A pin holds the end in place but lets the beam turn: two forces, no couple."}],
   g:{at:2,q:"Does an ideal pin stop the beam from rotating about it?",o:[
    ["No: it lets it turn",1,"A frictionless pin gives no couple, so it can't resist turning."],
    ["Yes: it holds the beam",0,"It holds the position of that point, not the beam's angle."]]}},
  /* 2 · roller vs pin */
  {p:[{t:"p",x:"A **roller** stops motion only into or off its surface."},
      [{t:"pc",l:"Roller",c:"force normal to the surface",v:"1 unknown"},{t:"pc",l:"Pin",c:"F_x and F_y",v:"2 unknowns"}],
      {t:"p",x:"Tilt the surface under a roller and its force [[tilts]] with it, staying perpendicular to the surface."}]},
  /* 3 · fixed */
  {p:[{t:"p",x:"A **fixed** end, like a post set in concrete, stops sliding, lifting **and** turning."},
      {t:"giv",lab:"Reactions at a fixed end",rows:[["F_x","force",""],["F_y","force",""],["M","couple",""]]},
      {t:"take",x:"Three unknowns: two forces and one couple."}]},
  /* 4 · cable and smooth contact */
  {p:[{t:"p",x:"A **cable** pulls along its own length. A **smooth contact** pushes at right angles to the surfaces."},
      {t:"p",x:"A cable can never push, and a smooth surface can never [[pull]]."},
      {t:"take",x:"If your answer needs a cable in compression, the cable goes slack and the model is wrong."}]},
  /* 5 · counting table */
  {p:[{t:"p",x:"Count the unknowns before you write any equation."},
      {t:"tbl",head:["Support","Unknowns"],rows:[["roller, cable, smooth","1"],["pin","2"],["fixed","3"]]},
      {t:"p",x:"The more motions a support stops, the more unknowns it adds."}]}
 ],
 qs:[
  {t:"mc",q:"A beam end rests on a roller on a level floor. Which way can the floor's reaction on the beam point?",ans:"Straight up, normal to the floor",wrong:["Horizontally along the floor","At any angle in the plane","Up, plus a couple"],
   why:"A roller stops only motion into or off its surface. Any-angle force belongs to a pin, and a couple to a fixed end."},
  {t:"mc",q:"Which support can resist a couple?",ans:"A fixed end",wrong:["A pin","A roller","A cable"],
   why:"Only a fixed end stops the body turning. A pin, roller or cable lets it rotate."},
  {t:"mc",q:"A sign hangs from a thin cable. What can the cable do to the sign?",ans:"Pull along the cable",wrong:["Push along the cable","Push at right angles to it","Resist the sign turning"],
   why:"A cable is limp: it carries tension along its length and nothing else."},
  /* fixed end: 2 forces + 1 couple = 3 */
  {t:"fill",q:"How many unknown reaction components does a fixed support give in a 2D problem?",a:3,tol:0.01,unit:"unknowns",
   why:"F_x, F_y and a couple M. Two is the count for a pin."},
  /* 200 sin30 = 100 */
  {t:"fill",q:"The roller shown rests on a surface tilted 30° to the horizontal and pushes on the beam with 200 N. What is the size of the horizontal part of that force?",a:100,tol:0.02,unit:"N",
   why:"The force is normal to the surface, 30° from vertical, so its horizontal part is 200 sin 30° = 100 N. 173 N is the vertical part.",
   fig:{cap:"Roller on a slope",demo:"st-supports",v:{q:1,k:"roller",th:30,R:200}}},
  /* 200 × 1.5 = 300 */
  {t:"fill",q:"A light cantilever is fixed in a wall and carries 200 N straight down at 1.5 m from the wall. What size of couple must the wall supply?",a:300,tol:0.02,unit:"N·m",
   why:"The couple balances the load's moment about the wall: 200 × 1.5 = 300 N·m. The wall also supplies a 200 N upward force."},
  {t:"order",q:"Rank these supports by the number of unknowns they add, fewest first.",items:["roller","pin","fixed end"],
   why:"1, 2 and 3: each extra motion stopped adds one unknown."},
  {t:"match",q:"Match each support to its reactions.",pairs:[["smooth contact","one push, normal to the surface"],["cable","one pull along its length"],["pin","two force components"],["fixed end","two forces and a couple"]],
   why:"A reaction exists only for a motion the support prevents."},
  {t:"spot",q:"A student lists the reactions of a beam with a pin at A and a roller on a level floor at B. Which line first goes wrong?",lines:["The pin at A gives A_x and A_y.","The roller at B gives B_x and B_y.","So there are 4 unknowns."],bad:1,
   why:"A roller on a level floor can't hold the end sideways, so it gives only B_y. The count is 3."},
  {t:"mc",q:"A ladder's top leans on a smooth wall. What does the wall do to the ladder there?",ans:"Pushes horizontally, away from the wall",wrong:["Pushes up and out","Pulls the ladder toward the wall","Pushes up only"],
   why:"A smooth contact gives only a force normal to the surface, a push. Upward force there would need friction."}
 ]},

{id:"st-eq-2",lv:2,title:"Drawing the free-body diagram",demo:"st-fbd",eqs:["st-eq"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A shelf with a motor on it, a bracket and two screws: which forces do you solve for first?"},
      {t:"p",x:"A **free-body diagram** (FBD) answers it: one body, drawn alone, with every force acting on it from [[outside]]."}]},
  /* 1 · routine */
  {p:[{t:"chain",items:["pick a body","cut it free","draw outside forces","add axes","write equations"],hl:1},
      {t:"p",x:"Wherever you cut a support away, draw its reactions [[in its place]]."}]},
  /* 2 · on vs by · Guess */
  {p:[{t:"p",x:"A book rests on a table. You draw the FBD of the **book**."},
      {t:"take",x:"Only forces acting **on** the book: gravity pulls it down and the table pushes it up."}],
   g:{at:1,q:"Does \"book pushes down on the table\" go on the book's FBD?",o:[
    ["No: it acts on the table",1,"That force is on the table, so it belongs on the table's diagram."],
    ["Yes: the book does it",0,"A body's push on others is drawn on their diagrams, not on its own."]]}},
  /* 3 · internal forces · Fill */
  {p:[{t:"p",x:"Forces between parts **inside** the body come in equal and opposite pairs."},
      {t:"p",x:"Within one body they [[cancel]], so they never appear on its FBD."},
      {t:"take",x:"To find one, cut the body there and draw only one side."}]},
  /* 4 · weight. 40 × 9.81 = 392.4 */
  {p:[{t:"p",x:"Draw weight straight down through the **centre of gravity**."},
      {t:"eq",eq:"W = m g",cap:"g = 9.81 m/s²"},
      {t:"vt",l:"a 40 kg sign",v:"392",u:"N"},
      {t:"p",x:"Leave weight out only when the problem says it's [[negligible]] or the body is called light."}]},
  /* 5 · guess directions */
  {p:[{t:"p",x:"For an unknown reaction, pick a direction and draw it."},
      {t:"take",x:"Solve with that sign convention. A negative answer means it points the [[opposite]] way, with the same size."}]}
 ],
 qs:[
  {t:"mc",q:"You draw the FBD of a ladder leaning on a smooth wall with its foot on a rough floor. Which force belongs?",ans:"The wall's push on the ladder",wrong:["The ladder's push on the floor","The ladder's push on the wall","The floor's push on the Earth"],
   why:"Only forces on the ladder from outside it. The others act on the floor, wall or Earth."},
  {t:"mc",q:"What replaces a support when you cut a body free from it?",ans:"The reactions the support can give",wrong:["Nothing","The weight of the support","The body's push on the support"],
   why:"The support acted on the body, so its reactions take its place. The push on the support acts on the support."},
  {t:"mc",q:"Why are internal forces left off the FBD of a whole beam?",ans:"They cancel in equal, opposite pairs",wrong:["They are always zero","They are too small to matter","They act on the supports"],
   why:"Each internal force has a partner inside the same body. They are not zero: cut the beam and they appear."},
  {t:"mc",q:"You drew a reaction pointing left and solved F = −80 N. What does it mean?",ans:"The force is 80 N, pointing right",wrong:["The force is zero","There is a mistake: forces can't be negative","The force is 80 N, still pointing left"],
   why:"The sign tells you the true direction is opposite to your arrow. The size is 80 N."},
  /* 25 × 9.81 = 245.25 */
  {t:"fill",q:"A 25 kg motor sits on a beam. What force does gravity put on the motor's FBD? (g = 9.81 m/s²)",a:245.3,tol:0.02,unit:"N",
   why:"W = mg = 25 × 9.81 = 245 N. 25 N confuses mass with weight."},
  /* 18 × 9.81 = 176.58 */
  {t:"fill",q:"An 18 kg lamp hangs from one vertical cable. What tension does the cable put on the lamp's FBD? (g = 9.81 m/s²)",a:176.6,tol:0.02,unit:"N",
   why:"The lamp's FBD has T up and W down: T = 18 × 9.81 = 177 N."},
  {t:"order",q:"Put the steps of solving an equilibrium problem in order.",items:["Pick the body","Cut it free from its supports","Draw all outside forces","Write the equilibrium equations","Check units and signs"],
   why:"You can only write equations for what is on the diagram, and checking comes last."},
  {t:"match",q:"Match each item to whether it goes on the beam's FBD.",pairs:[["weight of the beam","yes, down at its centre of gravity"],["beam's push on the roller","no, it acts on the roller"],["roller's push on the beam","yes, it replaces the support"],["force inside the beam","no, it cancels"]],
   why:"Outside forces on the body go in; forces by the body, or inside it, stay out."},
  {t:"spot",q:"A student draws the FBD of the beam shown. Which line first goes wrong?",lines:["Draw the load down on the beam.","At pin A draw A_x and A_y.","At roller B draw the beam's downward push on the roller."],bad:2,
   why:"The FBD shows the roller's force on the beam, upward. The beam's push on the roller belongs to the roller's diagram.",
   fig:{cap:"A beam with a box on it",demo:"st-fbd",v:{q:1}}},
  {t:"mc",q:"A 30 kg crate rests on a level floor. Which two forces make its complete FBD?",ans:"Its weight down and the floor's push up",wrong:["Its weight down and its push on the floor","The floor's push up only","Its weight down and the Earth's reaction on the floor"],
   why:"The push on the floor acts on the floor. Without the floor's force the crate would fall."}
 ]},

{id:"st-eq-3",lv:2,title:"Equilibrium in 2D",demo:"st-beam",eqs:["st-eq"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Two people carry a plank with a toolbox on it. The one standing closer to the box feels [[more]] of its weight."},
      {t:"p",x:"Equilibrium says exactly how much."}]},
  /* 1 · equations · Guess */
  {p:[{t:"p",x:"A rigid body at rest in a plane satisfies three equations."},
      {t:"eq",eq:"ΣF_x = 0, ΣF_y = 0, ΣM = 0",cap:"x right, y up · CCW + · M about any point"},
      {t:"take",x:"Three independent equations, so they can solve for at most three unknowns. Extra moment points add no new information."}],
   g:{at:2,q:"Can a second moment point give you a 4th independent equation?",o:[
    ["No: only three exist",1,"Once forces and one moment balance, every other moment equation follows from them."],
    ["Yes: each point is new",0,"Another point can replace a force equation, but it can't add one."]]}},
  /* 2 · choosing the point · Fill */
  {p:[{t:"p",x:"Take moments about a point where **two unknowns meet**: their lines pass through it, so they drop out."},
      {t:"p",x:"The point need not be a support. Any point is [[allowed]]."},
      {t:"take",x:"A good choice leaves one equation with one unknown."}]},
  /* 3 · worked. 4.0 m, 600 N at 1.0 m: RB 150, RA 450; check about B: −450·4 + 600·3 = 0 */
  {p:[{t:"p",x:"A light 4.0 m beam, pin at A and roller at B, carries 600 N at 1.0 m from A."},
      {t:"p",x:"Moments about A first, then forces up and down."},
      {t:"step",f:"R_B = 600(1.0) / 4.0",v:"150",u:"N"},
      {t:"step",f:"R_A = 600 − 150",v:"450",u:"N",fin:1},
      {t:"take",x:"Check with ΣM_B: −450(4.0) + 600(3.0) = 0. A_x = 0, since no force acts along x."}]},
  /* 4 · with self weight. 30×9.81 = 294.3; RB = (294.3·2.5 + 400·4)/5 = 467.15; RA = 227.15 */
  {p:[{t:"p",x:"A uniform 30 kg, 5.0 m beam, pin at A and roller at B, carries 400 N at 4.0 m from A. g = 9.81 m/s²."},
      {t:"step",f:"W = 30 × 9.81, at mid-span 2.5 m",v:"294",u:"N"},
      {t:"step",f:"R_B = [294(2.5) + 400(4.0)] / 5.0",v:"467",u:"N"},
      {t:"step",f:"R_A = 294 + 400 − 467",v:"227",u:"N",fin:1}]},
  /* 5 · indeterminate · Fill */
  {p:[{t:"p",x:"Pin both ends of a beam and add a roller under the middle: now there are 5 unknowns."},
      {t:"p",x:"With more unknowns than equations the beam is **statically indeterminate**."},
      {t:"take",x:"Statics alone can't split the load. You also need how much each part deflects."}]}
 ],
 qs:[
  /* RB = 900·2/6 = 300 */
  {t:"fill",q:"The light beam shown spans 6.0 m with a 900 N load 2.0 m from A. What is the reaction at B?",a:300,tol:0.02,unit:"N",
   why:"ΣM_A: R_B(6.0) = 900(2.0), so R_B = 300 N. 600 N is the reaction at A, the nearer support.",
   fig:{cap:"A simply supported beam",demo:"st-beam",v:{q:1,L:6,P:900,a:2}}},
  /* RA = 600 */
  {t:"fill",q:"For the same 6.0 m beam with 900 N at 2.0 m from A, what is the reaction at A?",a:600,tol:0.02,unit:"N",
   why:"R_A = 900 − 300 = 600 N. The support nearer the load takes more.",
   fig:{cap:"A simply supported beam",demo:"st-beam",v:{q:1,L:6,P:900,a:2}}},
  {t:"mc",q:"A beam has unknowns A_x, A_y and B_y. Where is the best point for the first moment equation?",ans:"At A, where A_x and A_y both act",wrong:["At the middle of the beam","Only at B","Far to the left of the beam"],
   why:"A removes two unknowns at once, leaving B_y. B also works (it gives A_y), so it is not the only choice; mid-span or off to the left mixes A_y and B_y."},
  {t:"mc",q:"A body in a plane has 4 unknown reaction components and no other information. What is true?",ans:"Statics alone can't solve it",wrong:["Take two moment points to get a 4th equation","It must be unstable","One unknown is always zero"],
   why:"There are only three independent equations. This is statically indeterminate."},
  {t:"mc",q:"A point load on a simply supported beam moves from A toward B. What happens to the reaction at A?",ans:"It falls steadily to zero",wrong:["It rises","It stays the same","It falls to half, then rises"],
   why:"R_A = P(L − a)/L shrinks in a straight line as a grows."},
  /* RB = (500·2 + 700·6)/8 = 650 */
  {t:"fill",q:"On the beam shown, 500 N acts at 2.0 m and 700 N at 6.0 m from A, on an 8.0 m span. What is the reaction at B?",a:650,tol:0.02,unit:"N",
   why:"R_B = [500(2.0) + 700(6.0)]/8.0 = 650 N. 550 N is R_A.",
   fig:{cap:"Two loads",demo:"st-beam",v:{q:1,L:8,P:500,a:2,P2:700,a2:6}}},
  {t:"order",q:"A point load sits on a beam with supports A (left) and B (right). Rank these positions by the reaction at A, smallest first.",items:["right next to B","three quarters from A","at mid-span","right next to A"],
   why:"R_A = P(L − a)/L: nearly 0, then P/4, P/2 and nearly P."},
  {t:"match",q:"Match each statement to what it does.",pairs:[["ΣF_x = 0","balances left and right pushes"],["ΣF_y = 0","balances up and down pushes"],["ΣM = 0","balances turning"],["moment about A","removes forces through A"]],
   why:"Each equation answers one question about balance."},
  {t:"spot",q:"A student finds the reaction at B for the 4.0 m beam with 600 N at 1.0 m from A. Which line first goes wrong?",lines:["Take moments about A, counterclockwise positive.","R_B(4.0) + 600(1.0) = 0","R_B = −150 N"],bad:1,
   why:"The load turns clockwise about A, so it is negative: R_B(4.0) − 600(1.0) = 0, giving +150 N."},
  {t:"mc",q:"You may take moments about a point that is not a support. True or false, and why?",ans:"True: equilibrium holds about every point",wrong:["False: only supports are allowed","True, but only on the beam itself","False: it must be the centre of gravity"],
   why:"A body at rest has zero net moment about any point in the plane, on or off the body."},
  {t:"mc",q:"A beam is fixed at both ends. What do you need, besides the equilibrium equations, to find all its reactions?",ans:"How the beam deforms",wrong:["A fourth moment point","A more accurate value of g","Nothing: three equations are enough"],
   why:"It has 6 unknowns and 3 equations, so it is statically indeterminate. Extra moment points add no new equation; the deflections supply the rest."}
 ]},

{id:"st-eq-4",lv:3,title:"Two-force members and 3D equilibrium",demo:"st-twoforce",eqs:["st-eq"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A gas strut holds a car's hatch open. It is pinned at both ends and carries no other load."},
      {t:"p",x:"Its force points straight along it, from pin to pin."}]},
  /* 1 · definition · Guess */
  {p:[{t:"p",x:"A **two-force member** is loaded only at two pins: no other forces, no couples, weight neglected."},
      {t:"p",x:"Take a bent link of this kind."},
      {t:"take",x:"Its two forces are equal, opposite and along the line **between the pins**, not along the bend."}],
   g:{at:2,q:"Which way does the force at a bent link's pin point?",o:[
    ["Along the pin-to-pin line",1,"Only then does it have no moment about the other pin."],
    ["Along the bent link's end",0,"The link's shape can't create the moment balance. Only the pin positions matter."]]}},
  /* 2 · why · Fill */
  {p:[{t:"p",x:"Take moments about pin A. The only other force acts at pin B."},
      {t:"p",x:"That moment must be [[zero]], so B's force points along a line through A."},
      {t:"take",x:"One unknown (the size) instead of two components."}]},
  /* 3 · worked. beam 2.0 m, load 600 at tip, strut at D = 1.5 m, 40°: F = 600·2/(1.5 sin40) = 1245; Ax = −953, Ay = −200 */
  {p:[{t:"p",x:"A light 2.0 m beam is pinned at A. A strut from the wall below, at 40° to the beam, holds it at D, 1.5 m out. 600 N hangs at the tip."},
      {t:"step",f:"F sin 40° (1.5) = 600 (2.0)",v:"1245",u:"N"},
      {t:"step",f:"A_x = −F cos 40°",v:"−953",u:"N"},
      {t:"step",f:"A_y = 600 − F sin 40°",v:"−200",u:"N",fin:1},
      {t:"p",x:"A negative A_y means the pin pulls [[down]]."}]},
  /* 4 · 3D */
  {p:[{t:"p",x:"In 3D a rigid body has **six** equations: three force sums and three moment sums."},
      {t:"eq",eq:"ΣF_x = ΣF_y = ΣF_z = 0",cap:"forces"},
      {t:"eq",eq:"ΣM_x = ΣM_y = ΣM_z = 0",cap:"moments about the x, y, z axes"},
      {t:"p",x:"That allows up to six unknowns."}]},
  /* 5 · 3D supports */
  {p:[{t:"p",x:"**Ball and socket** (a car's ball joint): three force components, no couples."},
      {t:"p",x:"**Journal bearing**, ideal and well aligned: two forces across the shaft. A **thrust bearing** adds one along it."},
      {t:"p",x:"A fixed end in 3D gives three forces and three couples."},
      {t:"take",x:"Same rule as in 2D: a reaction only for a motion it prevents."}]}
 ],
 qs:[
  {t:"mc",q:"A light curved link is pinned at both ends and loaded nowhere else. Which way is the force at each pin?",ans:"Along the straight line joining the pins",wrong:["Along the curve's tangent at the pin","Vertically, along gravity","Perpendicular to the curve"],
   why:"Moment balance about either pin forces the line through both pins, whatever the shape."},
  {t:"mc",q:"Which member is a two-force member?",ans:"A light link loaded only at its two end pins",wrong:["A beam carrying a load at mid-span","A bar with a couple applied to it","A heavy rod pinned at both ends"],
   why:"Any load, couple or weight between the pins is a third action."},
  {t:"mc",q:"How many independent equilibrium equations does a rigid body have in 3D?",ans:"Six",wrong:["Three","Four","Nine"],
   why:"Three force sums and three moment sums. Three is the count in a plane."},
  {t:"mc",q:"What reactions does an ideal ball-and-socket joint give?",ans:"Three force components, no couple",wrong:["Two forces and a couple","Three forces and three couples","One force along the socket"],
   why:"It holds the point in place but lets the body turn any way."},
  /* A(0,0) B(0.30,0.40): 250 × 0.30/0.50 = 150 */
  {t:"fill",q:"The link shown carries 250 N at each pin. B is 0.30 m right and 0.40 m above A. What is the horizontal component of the force at B?",a:150,tol:0.02,unit:"N",
   why:"The force lies along AB, length 0.50 m: horizontal = 250 × 0.30/0.50 = 150 N. 200 N is the vertical part.",
   fig:{cap:"A bent link",demo:"st-twoforce",v:{q:1,F:250,bend:40,ang:53,w:.3,h:.4}}},
  /* 120 × 9.81 / 3 = 392.4 */
  {t:"fill",q:"A 120 kg stand rests on three vertical legs placed symmetrically round its centre of gravity. What force does each leg carry? (g = 9.81 m/s²)",a:392.4,tol:0.02,unit:"N",
   why:"Symmetry gives equal shares: 120 × 9.81 / 3 = 392 N."},
  {t:"order",q:"Rank by the number of unknown reaction components, fewest first.",items:["the force in a two-force member","a pin in 2D","a ball-and-socket joint","a fixed end in 3D"],
   why:"1 (just the size), 2, 3 and 6."},
  {t:"match",q:"Match each support or part to what it gives.",pairs:[["two-force member","one force along the pin-to-pin line"],["ball and socket","three forces"],["journal bearing","two forces across the shaft"],["thrust bearing","adds a force along the shaft"]],
   why:"Each one resists only the motions it stops."},
  {t:"spot",q:"A student analyses a bent light link pinned at both ends. Which line first goes wrong?",lines:["It has loads only at its two pins.","So it is a two-force member.","So the force at each pin points along the link's end segment."],bad:2,
   why:"The force points along the line joining the two pins, not along the shape of the link."},
  /* beam 2.4 m, 450 N at tip, strut at 1.6 m, 35°: F = 450·2.4/(1.6 sin35) = 1176.8 */
  {t:"fill",q:"Exam style: the light beam shown is 2.4 m long, pinned at A, with a straight strut at 35° meeting it 1.6 m from A. A 450 N load hangs at the tip. What is the force in the strut?",a:1176.8,tol:0.02,unit:"N",
   why:"The strut is a two-force member. ΣM_A: F sin 35° (1.6) = 450 (2.4), so F = 1180 N. 675 N forgets the sine.",
   fig:{cap:"Beam on a strut",demo:"st-strut",v:{q:1,L:2.4,P:450,d:1.6,th:35}}}
 ]}
]);
