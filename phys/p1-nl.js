/* Physics 1 · Newton's laws (unit "nl"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04 against b147. Demos: phys/demos-forces.js. g = 9.8 m/s².
   p1-nl-1  6 cards (G 1, F 1)  qs: mc×5, fill×2, order, match, spot          demo ph-puck
   p1-nl-2  7 cards (G 2, F 1)  qs: mc×3, fill×4, order, match, spot          demo ph-push
   p1-nl-3  6 cards (G 2, F 0)  qs: mc×4, fill×3, order, match, spot          demo ph-fbd (figures: ph-fbd frames)
   p1-nl-4  6 cards (G 1, F 1)  qs: mc×5, fill×2, order, match, spot          demo ph-pair
   p1-nl-5  6 cards (G 1, F 1)  qs: mc×4, fill×3, order, match, spot          demo ph-elevator */
PH.unit({course:"p1",section:"Forces",branch:"Newton's laws",ready:true,
 eqb:{"p1-nl":["Newton's laws",[
 ["Second law","a = Fnet/m","a acceleration (m/s²), Fnet net force: the vector sum of every force on the object (N), m mass (kg)"],
 ["Weight","W = m·g","W weight, the force of gravity (N), m mass (kg), g = 9.8 m/s² near Earth's surface"],
 ["Normal force, pulled at an angle","N = m·g − F·sin(θ)","N normal force from a level floor (N), m mass (kg), F applied force (N), θ angle above the horizontal (negative if pushing down)"],
 ["Apparent weight in an elevator","N = m·(g + a)","N scale reading (N), m mass (kg), g = 9.8 m/s², a elevator acceleration, up positive (m/s²)"]]]}},[
{id:"p1-nl-1",lv:1,title:"Force and the first law",demo:"ph-puck",eqs:["p1-nl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Slide a puck across ice and it glides almost forever. Slide your phone across carpet and it stops in a hand's width."},
      {t:"p",x:"For 2000 years people thought moving things need a push to keep going. They don't."}]},
  /* 1 · force · no interaction */
  {p:[{t:"p",x:"A **force** is a push or a pull. It's measured in **newtons**, N, and it's a vector: it has a size and a direction."},
      {t:"p",x:"Contact forces need touching: a push, friction, a rope's pull. Gravity acts from a distance."},
      {t:"vt",l:"holding up an apple takes about",v:"1",u:"N"}]},
  /* 2 · first law · Fill "the same" */
  {p:[{t:"p",x:"**Newton's first law:** with no net force, an object keeps [[the same]] velocity."},
      [{t:"pc",l:"At rest",c:"no net force",v:"stays at rest"},{t:"pc",l:"Moving",c:"no net force",v:"same speed, straight line"}],
      {t:"take",x:"This is **inertia**: objects resist changes to their motion."}]},
  /* 3 · misconception · Guess */
  {p:[{t:"p",x:"A puck leaves your stick and slides across frictionless ice at 3 m/s."},
      {t:"take",x:"Once it leaves the stick, nothing pushes it forward. It keeps going because nothing stops it."}],
   g:{at:1,q:"What force keeps the puck moving forward?",o:[
    ["None",1,"With no net force the velocity just stays the same. No forward force is needed."],
    ["The force of the hit, still acting",0,"The stick's force stops the instant they lose contact. A force isn't something the puck carries."],
    ["Its inertia",0,"Inertia isn't a force. It's the name for the fact that no force is needed."]]}},
  /* 4 · net force, balanced · no interaction */
  {p:[{t:"p",x:"The **net force** is the vector sum of every force on the object."},
      [{t:"pc",l:"Engine and road push",c:"forward",v:"600 N"},{t:"pc",l:"Air and rolling drag",c:"backward",v:"600 N"}],
      {t:"take",x:"Net force zero: the car cruises at a steady 100 km/h. Constant velocity doesn't need a net force, however fast."}]},
  /* 5 · why things stop · no interaction */
  {p:[{t:"p",x:"So why does the phone stop on carpet? A force acts on it: **friction**, pointing backward."},
      {t:"p",x:"On ice, friction is tiny, so the puck hardly slows."},
      {t:"take",x:"Things slow down because a force acts against the motion, not because a push runs out."}]}
 ],
 qs:[
  {t:"mc",q:"A puck slides across perfectly frictionless ice. What happens to it?",ans:"It keeps moving at the same speed in a straight line",wrong:["It slowly comes to a stop","It speeds up","It curves to the side"],
   why:"With no net force, the first law says the velocity stays the same. Slowing down would need a backward force, speeding up a forward one, and curving a sideways one."},
  {t:"mc",q:"A book rests on a table. What is the net force on it?",ans:"Zero",wrong:["Its weight, downward","The normal force, upward","Weight plus normal force, downward"],
   why:"The book's velocity isn't changing (it stays at rest), so the forces balance: the table's upward push cancels gravity. Each force alone isn't the net force."},
  {t:"mc",q:"A car drives along a straight road at a steady 90 km/h. What is the net force on it?",ans:"Zero",wrong:["Forward, equal to the engine's force","Forward, a little bigger than the drag","Backward, because of air resistance"],
   why:"Constant velocity means zero net force: the forward force from the road exactly balances the drag. A net forward force would make it speed up."},
  {t:"mc",q:"An astronaut in deep space, far from any planet, lets go of a wrench that was moving at 2 m/s. What does the wrench do?",ans:"Keeps moving at 2 m/s in a straight line",wrong:["Stops right away","Slows down and stops","Floats in place next to the astronaut"],
   why:"No force acts on it, so its velocity doesn't change. Stopping or slowing would need a force against the motion."},
  /* 50 − 30 = 20 N east */
  {t:"fill",q:"A crate is pushed with 50 N toward the east while friction pushes 30 N toward the west. What is the size of the net force?",a:20,tol:0.02,unit:"N",
   why:"Opposite directions subtract: 50 − 30 = 20 N, toward the east. 80 N adds them as if both pointed east."},
  /* 12 − 5 − 4 = 3 */
  {t:"fill",q:"Three forces act on a cart along a track: 12 N to the right, 5 N to the left and 4 N to the left. What is the size of the net force?",a:3,tol:0.02,unit:"N",
   why:"Right positive: 12 − 5 − 4 = 3 N, to the right. 21 N adds them all; 7 N forgets one of the leftward forces."},
  /* 0, 3, 6, 8 */
  {t:"order",q:"Rank these by the size of the net force, smallest first.",items:["10 N right and 10 N left","8 N right and 5 N left","6 N right alone","4 N right and 4 N right"],
   why:"Net forces: 0, 3, 6 and 8 N. Opposite forces subtract and same-direction forces add."},
  {t:"match",q:"Match each car to the net force on it.",pairs:[["Parked","zero, at rest"],["Cruising on a straight road at 60 km/h","zero, moving steadily"],["Speeding up from a traffic light","forward"],["Braking to a stop","backward"]],
   why:"Net force zero means constant velocity, whether that's 0 or 60 km/h. A net force changes the velocity, in its own direction."},
  {t:"spot",q:"A student explains why a thrown ball keeps moving forward. Which line first goes wrong?",lines:["Once it leaves the hand, the forces on it are gravity and air drag.","The force of the throw stays with the ball and carries it forward.","Gravity curves its path downward."],bad:1,
   why:"The throwing force ends when the hand lets go. The ball keeps moving forward because nothing stops it (first law), not because it carries a force."},
  {t:"mc",q:"Why does a ball rolling across grass slow down?",ans:"Friction and drag push backward on it",wrong:["The force from the kick runs out","Moving things naturally stop","Its inertia wears off"],
   why:"A change in velocity needs a force: here friction from the grass and air drag, pointing backward. There's no stored push to run out, and inertia doesn't wear off."}
 ]},

{id:"p1-nl-2",lv:1,title:"Second law: F = ma",demo:"ph-push",eqs:["p1-nl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Push an empty shopping cart and a full one equally hard. The empty one speeds up much faster."},
      {t:"p",x:"Newton's second law says exactly how much faster."}]},
  /* 1 · legend → formula · Fill "half the" */
  {p:[{t:"vars",lab:"First, the symbols",vars:[["F_{net}","net force: the vector sum of all forces, in N"],["m","mass, in kg"],["a","acceleration, in m/s²"]]},
      {t:"eq",eq:"F_{net} = m a",cap:"constant mass · a points the same way as F_net"},
      {t:"p",x:"Same force on twice the mass gives [[half the]] acceleration."}]},
  /* 2 · newton · no interaction. 0.10 kg × 9.8 = 0.98 N */
  {p:[{t:"p",x:"This defines the newton: 1 N gives 1 kg an acceleration of 1 m/s²."},
      {t:"eq",eq:"1 N = 1 kg·m/s^2",cap:""},
      {t:"vt",l:"gravity on a 100 g apple",v:"0.98",u:"N"}]},
  /* 3 · scaling table · Guess. a = F/m */
  {p:[{t:"p",x:"A 4 kg cart pushed with 10 N accelerates at 2.5 m/s². What if you change things?"},
      {t:"tbl",head:["Change","$a$"],rows:[["force × 2","× 2"],["mass × 2","÷ 2"],["both × 2","same"]],hi:[1,1]},
      {t:"rel",x:"a = F/m: proportional to force, inversely proportional to mass."}],
   g:{at:1,q:"Same 10 N push, but the cart's mass doubles to 8 kg. The acceleration…",o:[
    ["halves",1,"a = F/m: twice the mass, half the acceleration, 1.25 m/s²."],
    ["doubles",0,"More mass makes it harder to speed up, not easier."],
    ["stays the same",0,"That would need the force to double too."]]}},
  /* 4 · force → acceleration, not velocity · Guess */
  {p:[{t:"p",x:"Push a cart on a frictionless track for 2 s, then let go."},
      {t:"take",x:"A force changes the velocity. Once the force stops, the velocity stops changing: the cart rolls on at the speed it reached."}],
   g:{at:1,q:"After the push ends, what does the cart do?",o:[
    ["Rolls on at the speed it reached",1,"No net force, no acceleration: the velocity stays where the push left it."],
    ["Slows down to a stop",0,"Slowing down would need a backward force, and the track is frictionless."]]}},
  /* 5 · worked example. 27/9.0 = 3.0 m/s²; 1200 × 3.0 = 3600 N */
  {p:[{t:"giv",rows:[["m","1200","kg"],["v","0 → 27","m/s"],["t","9.0","s"]]},
      {t:"step",f:"a = 27 / 9.0",v:"3.0",u:"m/s²"},
      {t:"step",f:"F_{net} = 1200 × 3.0",v:"3600",u:"N",fin:1},
      {t:"take",x:"That's the net force: the road's push minus the drag."}]},
  /* 6 · weight · no interaction. 70 × 9.8 = 686 N; 70 × 1.62 = 113 N */
  {p:[{t:"p",x:"**Weight** is the force of gravity. In free fall it gives $a = g$, so by the second law:"},
      {t:"eq",eq:"W = m g",cap:"near Earth's surface, g = 9.8 m/s²"},
      [{t:"pc",l:"70 kg on Earth",c:"g = 9.8 m/s²",v:"686 N"},{t:"pc",l:"70 kg on the Moon",c:"g = 1.62 m/s²",v:"113 N"}],
      {t:"take",x:"Mass (kg) is the same everywhere; weight (N) depends on where you are."}]}
 ],
 qs:[
  {t:"fill",q:"A net force of 24 N acts on a 6.0 kg box. What is its acceleration?",a:4,tol:0.02,unit:"m/s²",
   why:"a = F/m = 24/6.0 = 4.0 m/s². 144 multiplies; 0.25 divides the mass by the force."},
  {t:"fill",q:"What net force gives a 1500 kg car an acceleration of 2.0 m/s²?",a:3000,tol:0.02,unit:"N",
   why:"F = ma = 1500 × 2.0 = 3000 N. 750 N divides instead of multiplying."},
  {t:"mc",q:"The net force on an object doubles and its mass triples. What happens to its acceleration?",ans:"It becomes 2/3 as big",wrong:["It becomes 6 times as big","It becomes 3/2 as big","It stays the same"],
   why:"a = F/m, so a changes by 2/3. 6 multiplies both changes; 3/2 flips the fraction; staying the same would need F and m to change by the same factor."},
  {t:"mc",q:"A cart on a frictionless track is pushed for 3 s and then released. What happens after it's released?",ans:"It moves at a constant velocity",wrong:["It slows down and stops","It keeps speeding up","It stops at once"],
   why:"With no net force there's no acceleration, so the velocity stays at whatever the push gave it. Slowing needs a backward force; speeding up needs the push to continue."},
  /* (200 − 150)/50 = 1.0 */
  {t:"fill",q:"A 50 kg crate is pushed with 200 N while friction acts against it with 150 N. What is its acceleration?",a:1,tol:0.02,unit:"m/s²",
   why:"F_net = 200 − 150 = 50 N; a = 50/50 = 1.0 m/s². 4.0 m/s² uses the push alone, not the net force."},
  {t:"mc",q:"What is the weight of a 5.0 kg bag on Earth?",ans:"49 N",wrong:["5.0 N","0.51 N","9.8 N"],
   why:"W = mg = 5.0 × 9.8 = 49 N. 5.0 N mixes up kilograms and newtons; 0.51 divides by g; 9.8 N is the weight of 1 kg."},
  /* 70 × 1.62 = 113 */
  {t:"fill",q:"On the Moon, g = 1.62 m/s². What is the weight of a 70 kg astronaut there?",a:113.4,tol:0.02,unit:"N",
   why:"W = mg = 70 × 1.62 = 113 N. The mass is still 70 kg; only the weight changes. 686 N is the weight on Earth."},
  /* 10/2 = 5, 12/4 = 3, 6/3 = 2, 20/20 = 1 */
  {t:"order",q:"Rank these by acceleration, largest first.",items:["10 N on 2 kg","12 N on 4 kg","6 N on 3 kg","20 N on 20 kg"],
   why:"a = F/m: 5, 3, 2 and 1 m/s². The biggest force doesn't give the biggest acceleration if the mass is large too."},
  {t:"match",q:"Match each term to its meaning.",pairs:[["1 newton","1 kg·m/s²"],["net force","the vector sum of all forces on an object"],["mass","how hard an object is to accelerate, in kg"],["weight","the force of gravity on an object, mg"]],
   why:"Mass resists acceleration; weight is a force that depends on g; the net force is what the second law uses; a newton is defined through F = ma."},
  /* 24/8.0 = 3.0; 1200 × 3.0 = 3600 */
  {t:"spot",q:"A 1200 kg car goes from rest to 24 m/s in 8.0 s. A student finds the net force. Which line first goes wrong?",lines:["a = 24 / 8.0 = 3.0 m/s².","F = m / a = 1200 / 3.0 = 400 N.","So the net force is 400 N."],bad:1,
   why:"The second law is F = ma = 1200 × 3.0 = 3600 N. Dividing by a gives the wrong units (kg·s²/m) and a far too small force."}
 ]},

{id:"p1-nl-3",lv:2,title:"Free-body diagrams",demo:"ph-fbd",eqs:["p1-nl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Engineers check every bridge, crane and chair the same way: draw the forces on one piece at a time."},
      {t:"p",x:"That drawing is a **free-body diagram**, and it turns any force problem into simple sums."}]},
  /* 1 · the routine · no interaction */
  {p:[{t:"p",x:"The routine:"},
      {t:"chain",items:["pick one object","draw it as a dot","every force on it","choose axes","sum each axis"],hl:2},
      {t:"take",x:"Only forces acting ON the object go in. Forces it exerts on other things don't."}]},
  /* 2 · common forces · no interaction */
  {p:[{t:"tbl",head:["Force","Direction"],rows:[["weight  mg","straight down"],["normal  N","perpendicular to the surface, pushing out"],["tension  T","along the rope, pulling"],["friction  f","along the surface, against sliding"]]},
      {t:"p",x:"Each one comes from something: Earth, a surface, a rope. If nothing touches the object, only gravity acts."}]},
  /* 3 · "force of motion" · Guess */
  {p:[{t:"p",x:"A ball flies through the air after a throw. Ignore air resistance."},
      {t:"take",x:"Only gravity acts. There's no \"force of motion\": the ball keeps moving forward because nothing stops it."}],
   g:{at:1,q:"Which forces act on the ball in flight?",o:[
    ["Only gravity",1,"Nothing is touching it, so the only force is its weight."],
    ["Gravity and the force of the throw",0,"The throw's force ended when the ball left the hand."]]}},
  /* 4 · N ≠ mg · Guess, figure. 5.0 × 9.8 = 49 N; 40 sin30 = 20 N; N = 29 N */
  {p:[{t:"p",x:"A 5.0 kg box on a level floor is pulled with 40 N at 30° above the horizontal."},
      {t:"step",f:"N = 49 − 40 sin 30°",v:"29",u:"N",fin:1},
      {t:"take",x:"The rope holds up part of the box. N = mg only when nothing else pushes or pulls vertically."}],
   g:{at:1,q:"Is the normal force smaller than the box's weight (49 N), or equal to it?",o:[
    ["Smaller",1,"The rope pulls partly upward, so the floor has less to hold up."],
    ["Equal",0,"That's only true with no other vertical forces. Here the rope pulls up too."]]}},
  /* 5 · sideways sum. 40 cos30 = 34.6 N; 34.6/5.0 = 6.93 m/s² */
  {p:[{t:"p",x:"Now the horizontal axis. The floor is frictionless, so only the rope's x-component acts."},
      {t:"step",f:"ΣF_x = 40 cos 30°",v:"34.6",u:"N"},
      {t:"step",f:"a = 34.6 / 5.0",v:"6.93",u:"m/s²",fin:1},
      {t:"take",x:"One equation per axis: vertical gives N, horizontal gives a."}]}
 ],
 figs:{4:{cap:"The pulled box and its free-body diagram.",demo:"ph-fbd",v:{m:5,F:40,th:30}}},
 qs:[
  {t:"mc",q:"A book rests on a table. Which forces belong on the book's free-body diagram?",ans:"Its weight and the normal force from the table",wrong:["Its weight only","Its weight, the normal force and the book's push on the table","The normal force only"],
   why:"Two things act on the book: Earth (weight, down) and the table (normal, up). The book's push on the table acts on the table, so it belongs on the table's diagram."},
  /* 3.0 × 9.8 = 29.4 */
  {t:"fill",q:"A 3.0 kg box rests on a level table with nothing else touching it. What is the normal force?",a:29.4,tol:0.02,unit:"N",
   why:"Only weight and normal act vertically and the box doesn't accelerate, so N = mg = 3.0 × 9.8 = 29.4 N."},
  /* 98 + 50 sin30 = 123 */
  {t:"fill",q:"A 10 kg box on a level floor is pushed with 50 N directed 30° below the horizontal. What is the normal force?",a:123,tol:0.02,unit:"N",
   why:"The push has a downward part, 50 sin 30° = 25 N, so N = 98 + 25 = 123 N. 73 N subtracts it, as if pulling up; 98 N ignores it."},
  /* 20 cos37 / 4.0 = 3.99 */
  {t:"fill",q:"A 4.0 kg box on a frictionless floor is pulled with 20 N at 37° above the horizontal. What is its acceleration?",a:3.99,tol:0.02,unit:"m/s²",
   why:"Only the horizontal part speeds it up: 20 cos 37° = 16.0 N, a = 16.0/4.0 = 3.99 m/s². 5.0 uses the whole 20 N; 3.0 uses the sine."},
  {t:"mc",q:"A box was shoved and is now sliding across a frictionless floor. Which forces act on it?",ans:"Weight and the normal force",wrong:["Weight, normal force and the shove","Weight, normal force and a forward force of motion","The shove only"],
   why:"The shove ended when the hand left; there's no \"force of motion\". On a frictionless floor only Earth and the floor act on the box."},
  {t:"mc",q:"A 2.0 kg lamp hangs at rest from a single vertical cord. What is the tension in the cord?",ans:"19.6 N",wrong:["2.0 N","9.8 N","39.2 N"],
   why:"At rest, T balances the weight: T = mg = 2.0 × 9.8 = 19.6 N. 2.0 N confuses kg with N; 9.8 N is for 1 kg; 39.2 N doubles it."},
  {t:"mc",q:"A box sits on a sloping ramp. Which way does the normal force on the box point?",ans:"Perpendicular to the ramp's surface, away from it",wrong:["Straight up","Straight down","Along the ramp, uphill"],
   why:"A surface pushes straight out from itself. On a ramp that's tilted away from vertical, so N isn't straight up (and isn't equal to mg). Along the ramp is friction's direction."},
  /* 10 kg (98 N): 40 N straight up → 58; 40 N at 30° up → 78; nothing → 98; 40 N at 30° down → 118 */
  {t:"order",q:"A 10 kg box sits on a level floor. Rank by normal force, smallest first.",items:["Pulled with 40 N straight up","Pulled with 40 N at 30° above horizontal","Nothing else acting","Pushed with 40 N at 30° below horizontal"],
   why:"N = 98 N minus the upward part of the force (or plus the downward part): 98 − 40 = 58, 98 − 20 = 78, 98, and 98 + 20 = 118 N."},
  {t:"match",q:"Match each force to its direction.",pairs:[["weight","straight down"],["normal force","perpendicular to the surface, pushing out"],["tension","along the rope, pulling on the object"],["kinetic friction","along the surface, against the sliding"]],
   why:"Gravity pulls toward Earth's center; surfaces push out; ropes can only pull; friction opposes sliding along the surface."},
  /* N + 20 − 49 = 0 → 29 N */
  {t:"spot",q:"A 5.0 kg box is pulled with 40 N at 30° above horizontal. A student finds the normal force. Which line first goes wrong?",lines:["Vertical forces: N up, 49 N down, 40 sin 30° = 20 N up.","The box doesn't move vertically: N + 20 − 49 = 0.","N = 49 + 20 = 69 N.","So the floor pushes harder than the box's weight."],bad:2,
   why:"Solving N + 20 − 49 = 0 gives N = 49 − 20 = 29 N. The rope's upward pull reduces the normal force."}
 ]},

{id:"p1-nl-4",lv:2,title:"Third-law pairs",demo:"ph-pair",eqs:["p1-nl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Sit on a rolling chair and push off a wall. You roll backward."},
      {t:"p",x:"You pushed the wall, but something pushed you. The wall did."}]},
  /* 1 · third law · no interaction */
  {p:[{t:"p",x:"**Newton's third law:** if A pushes on B, then B pushes on A with a force of the same size, in the opposite direction."},
      {t:"eq",eq:"F_{A on B} = −F_{B on A}",cap:"always: any objects, moving or not, touching or not"}]},
  /* 2 · different objects · Fill "different" */
  {p:[{t:"p",x:"The two forces of a pair act on [[different]] objects."},
      {t:"take",x:"So they never cancel each other, and they never appear on the same free-body diagram."},
      {t:"p",x:"Walking: your foot pushes the ground back, so the ground pushes you forward. A rocket pushes gas back; the gas pushes the rocket forward."}]},
  /* 3 · truck and mosquito · Guess */
  {p:[{t:"p",x:"A truck hits a mosquito on the highway."},
      {t:"take",x:"Same force on each. The mosquito's tiny mass gives it a huge acceleration (a = F/m); the truck barely notices."}],
   g:{at:1,q:"Which feels the bigger force?",o:[
    ["Same size",1,"They're a third-law pair: equal and opposite, always."],
    ["The mosquito",0,"The mosquito gets the bigger acceleration, because its mass is tiny. The forces are equal."],
    ["The truck",0,"Heavier or faster doesn't mean pushing harder. Each pushes the other equally."]]}},
  /* 4 · skaters worked. 200/80 = 2.50, 200/40 = 5.00 m/s²; after 0.50 s: 1.25, 2.50 m/s */
  {p:[{t:"p",x:"Skaters of 80 kg and 40 kg push off each other with 200 N for 0.50 s."},
      {t:"step",f:"a_{80} = 200 / 80",v:"2.50",u:"m/s²"},
      {t:"step",f:"a_{40} = 200 / 40",v:"5.00",u:"m/s²"},
      {t:"step",f:"v after 0.50 s",v:"1.25 and 2.50",u:"m/s",fin:1}]},
  /* 5 · pairs vs balanced forces · no interaction */
  {p:[{t:"p",x:"A book on a table. Each force on the book has its own partner on something else:"},
      [{t:"pc",l:"Earth pulls book down",c:"partner",v:"book pulls Earth up"},{t:"pc",l:"Table pushes book up",c:"partner",v:"book pushes table down"}],
      {t:"take",x:"N and mg on the book are equal because the book doesn't accelerate (second law), not because of the third law."}]}
 ],
 qs:[
  {t:"mc",q:"A truck collides head-on with a small car. How do the forces they exert on each other compare?",ans:"They're equal in size",wrong:["The truck's force on the car is bigger","The car's force on the truck is bigger","It depends on which is moving faster"],
   why:"Third-law pair: equal and opposite, whatever the masses or speeds. The car suffers more because the same force gives its smaller mass a bigger acceleration."},
  {t:"mc",q:"Earth pulls down on you with a force equal to your weight. What is the third-law partner of that force?",ans:"You pull up on Earth with the same force",wrong:["The floor pushes up on you","Your weight pushes down on the floor","There isn't one for gravity"],
   why:"A pair involves the same two objects: Earth on you ↔ you on Earth. The floor's push on you is a different force (it's the partner of you pushing on the floor)."},
  /* 150/50 = 3.0 */
  {t:"fill",q:"A 50 kg skater and a 75 kg skater push off each other with 150 N. What is the acceleration of the 50 kg skater during the push?",a:3,tol:0.02,unit:"m/s²",
   why:"The 50 kg skater feels the full 150 N: a = 150/50 = 3.0 m/s². 1.2 divides by both masses together."},
  /* 150/75 = 2.0 */
  {t:"fill",q:"Same push: 150 N between a 50 kg and a 75 kg skater. What is the acceleration of the 75 kg skater?",a:2,tol:0.02,unit:"m/s²",
   why:"Same 150 N, bigger mass: a = 150/75 = 2.0 m/s². Equal forces, unequal accelerations."},
  {t:"mc",q:"If third-law forces are always equal and opposite, why don't they cancel?",ans:"They act on different objects",wrong:["One of them is always slightly bigger","They act at different times","They only cancel when nothing moves"],
   why:"Forces cancel only when they act on the same object. A third-law pair acts on two different objects, at the same instant and always with equal size."},
  {t:"mc",q:"How does a rocket accelerate in empty space, with nothing to push against?",ans:"It pushes exhaust gas backward, and the gas pushes the rocket forward",wrong:["The exhaust pushes against the vacuum","It can't: rockets need air to push on","Its engine pulls it forward from inside"],
   why:"The rocket and its exhaust are a third-law pair: rocket pushes gas backward, gas pushes rocket forward. No air is needed; the gas is what it pushes on."},
  /* 120 N on each partner: 20 kg → 6, 40 → 3, 60 → 2, 120 → 1 */
  {t:"order",q:"A skater pushes off different partners with the same 120 N. Rank the partners by their acceleration, largest first.",items:["20 kg partner","40 kg partner","60 kg partner","120 kg partner"],
   why:"Each partner feels the same 120 N; a = F/m gives 6, 3, 2 and 1 m/s². The force is shared equally; the acceleration isn't."},
  {t:"match",q:"Match each force to its third-law partner.",pairs:[["Earth pulls an apple down","the apple pulls Earth up"],["A foot pushes the ground backward","the ground pushes the foot forward"],["A table pushes a book up","the book pushes the table down"],["A rope pulls a bucket up","the bucket pulls the rope down"]],
   why:"Swap the two objects and flip the direction: \"A on B\" pairs with \"B on A\". Same type of force, same size."},
  {t:"spot",q:"A student explains how a horse can pull a cart. Which line first goes wrong?",lines:["The horse pulls the cart forward with 500 N.","The cart pulls the horse backward with 500 N.","These cancel, so the cart can never accelerate.","So the horse can't get the cart moving."],bad:2,
   why:"The 500 N forces act on different objects, so they don't cancel. The cart speeds up because the horse's pull on it beats the friction on the cart; the horse moves because the ground pushes it forward harder than the cart pulls back."},
  {t:"mc",q:"When you walk forward, what force pushes you forward?",ans:"The ground's friction on your foot",wrong:["Your leg muscles' push on your body","Your foot's push on the ground","Your momentum"],
   why:"Your foot pushes the ground backward; its third-law partner, the ground pushing your foot forward (friction), is the outside force that accelerates you. Forces inside your body can't move you as a whole."}
 ]},

{id:"p1-nl-5",lv:3,title:"Apparent weight and elevators",demo:"ph-elevator",eqs:["p1-nl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"In a fast elevator you feel heavier as it starts up, and lighter as it slows at the top."},
      {t:"p",x:"Your mass didn't change and neither did gravity. So what did?"}]},
  /* 1 · scale reads N · no interaction */
  {p:[{t:"p",x:"A bathroom scale doesn't measure gravity. It measures how hard it pushes up on you: the normal force $N$."},
      {t:"p",x:"That push is what you feel as your weight. Call it your **apparent weight**."}]},
  /* 2 · constant velocity · Guess */
  {p:[{t:"p",x:"The elevator moves down at a steady 3 m/s."},
      {t:"take",x:"Constant velocity means a = 0 and N = mg: the scale reads your normal weight, going up or down."}],
   g:{at:1,q:"What does the scale read?",o:[
    ["Your normal weight",1,"No acceleration, so the forces balance: N = mg."],
    ["Less than your normal weight",0,"Moving down isn't the same as accelerating down. At steady speed nothing changes."]]}},
  /* 3 · the equation · worked. 60 × (9.8 + 2.0) = 708 N */
  {p:[{t:"p",x:"Take up as positive. The second law on you: $N − mg = ma$."},
      {t:"eq",eq:"N = m (g + a)",cap:"a is the elevator's acceleration, up positive"},
      {t:"vt",l:"60 kg, a = +2.0 m/s²",v:"N = 708",u:"N"},
      {t:"rel",x:"That's 120 N more than at rest (588 N)."}]},
  /* 4 · cases · Fill "heavier" */
  {p:[{t:"p",x:"Slowing down on the way down needs an upward acceleration, so it feels [[heavier]]."},
      {t:"tbl",head:["Elevator","$a$","Scale"],rows:[["starting up","up","more"],["slowing at the top","down","less"],["starting down","down","less"],["slowing at the bottom","up","more"]]},
      {t:"take",x:"Only the acceleration matters, never the direction of motion."}]},
  /* 5 · free fall · no interaction */
  {p:[{t:"p",x:"If the cable snapped, the elevator and you would fall together with $a = −g$."},
      {t:"step",f:"N = m (g − g)",v:"0",u:"N"},
      {t:"take",x:"The scale reads zero: you feel weightless. Astronauts in orbit float for the same reason: they're falling too."}]}
 ],
 qs:[
  /* 70 × 11.3 = 791 */
  {t:"fill",q:"A 70 kg person stands on a scale in an elevator that accelerates upward at 1.5 m/s². What does the scale read?",a:791,tol:0.02,unit:"N",
   why:"N = m(g + a) = 70 × (9.8 + 1.5) = 791 N. 686 N is the reading at rest; 581 N subtracts the acceleration."},
  /* 70 × 8.3 = 581 */
  {t:"fill",q:"Same 70 kg person, but now the elevator accelerates downward at 1.5 m/s². What does the scale read?",a:581,tol:0.02,unit:"N",
   why:"With up positive, a = −1.5: N = 70 × (9.8 − 1.5) = 581 N. Accelerating down, the floor pushes less."},
  {t:"mc",q:"An elevator moves downward at a constant 4 m/s. How does a scale reading compare with the person's weight mg?",ans:"It equals mg",wrong:["It's less than mg","It's more than mg","It's zero"],
   why:"Constant velocity means zero acceleration, so N = mg. Moving down only matters if the speed is changing."},
  {t:"mc",q:"When does a scale in an elevator read less than your weight?",ans:"When the elevator accelerates downward",wrong:["Whenever the elevator moves downward","Whenever the elevator moves upward","When the elevator moves up at a steady speed"],
   why:"N = m(g + a) is less than mg only when a points down: starting downward or slowing on the way up. Steady motion either way gives N = mg."},
  /* 900/75 − 9.8 = 2.2 up */
  {t:"fill",q:"A 75 kg person's scale reads 900 N in an elevator. What is the elevator's acceleration (up positive)?",a:2.2,tol:0.02,unit:"m/s²",
   why:"a = N/m − g = 900/75 − 9.8 = 12.0 − 9.8 = 2.2 m/s², upward. 12.0 forgets to subtract g."},
  {t:"mc",q:"An elevator's cable snaps and it falls freely (ignore air and brakes). What does the scale under a passenger read?",ans:"Zero",wrong:["Their normal weight","Twice their weight","Half their weight"],
   why:"Everything falls together with a = −g, so N = m(g − g) = 0. Gravity still acts; the scale just isn't pushing."},
  /* 60 kg: a = +3 → 768; steady up → 588; a = −2 → 468; free fall → 0 */
  {t:"order",q:"A 60 kg person rides an elevator. Rank the scale readings, largest first.",items:["Accelerating upward at 3 m/s²","Moving up at a steady 3 m/s","Accelerating downward at 2 m/s²","Falling freely"],
   why:"N = 60(9.8 + a): 768, 588, 468 and 0 N. The velocity of the steady ride doesn't matter, only the acceleration."},
  {t:"match",q:"Match each elevator ride to the scale reading.",pairs:[["Starting to move upward","more than mg"],["Moving down at a constant speed","exactly mg"],["Slowing down near the top floor","less than mg"],["Falling freely","zero"]],
   why:"Starting up: a up. Constant speed: a = 0. Slowing on the way up: a down. Free fall: a = −g, so N = 0."},
  /* a = −2.0 → N = 60 × 7.8 = 468 */
  {t:"spot",q:"A 60 kg person is in an elevator accelerating downward at 2.0 m/s². Which line first goes wrong?",lines:["Up positive: N − mg = ma.","a = +2.0 m/s².","N = 60 × (9.8 + 2.0) = 708 N.","So the person feels heavier."],bad:1,
   why:"Downward acceleration with up positive is a = −2.0 m/s², so N = 60 × 7.8 = 468 N: lighter, not heavier."},
  {t:"mc",q:"Astronauts float inside the International Space Station. Why?",ans:"They and the station are falling around Earth together",wrong:["There's no gravity in orbit","They're too far from Earth to feel gravity","The station's engines cancel gravity"],
   why:"At the station's height gravity is still about 90% as strong as on the ground. Everything there is in free fall together, so nothing pushes on the astronauts, just like the falling elevator."}
 ]}
]);
