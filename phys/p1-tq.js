/* Physics 1 · Torque and angular momentum (unit "tq"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-torque.js. g = 9.8 m/s². Counterclockwise torque counts positive.
   p1-tq-1  6 cards (G 1, F 1)  demo ph-wrench
   p1-tq-2  6 cards (G 1, F 1)  demo ph-seesaw
   p1-tq-3  6 cards (G 1, F 1)  demo ph-pulley
   p1-tq-4  6 cards (G 1, F 1)  demo ph-skater
   Calculus-only p1c-tq-1 is not written yet. */
PH.unit({course:"p1",section:"Rotation",branch:"Torque and angular momentum",ready:true,
 eqb:{"p1-tq":["Torque",[
 ["Torque","τ = r·F·sin(θ)","τ torque (N·m), r distance from the pivot to where the force acts (m), F force (N), θ angle between r and F"],
 ["Lever arm","d = r·sin(θ)","d perpendicular distance from the pivot to the force's line (m), r distance to the point of action (m), θ angle between r and F"],
 ["Balancing a seesaw","d2 = m1·d1/m2","d2 distance the second child sits from the pivot (m), m1 first child's mass (kg), d1 first child's distance (m), m2 second child's mass (kg); light seesaw, balanced"],
 ["Rotational second law","τ = I·α","τ net torque (N·m), I moment of inertia (kg·m²), α angular acceleration (rad/s²)"],
 ["Block on a disk pulley","a = m·g/(m + M/2)","a block's acceleration (m/s²), m hanging mass (kg), M pulley mass (kg), solid-disk pulley on a fixed axle, light string"],
 ["Angular momentum","L = I·ω","L angular momentum (kg·m²/s), I moment of inertia (kg·m²), ω angular speed (rad/s); constant when no net outside torque acts"]]]}},[
{id:"p1-tq-1",lv:1,title:"Torque",demo:"ph-wrench",eqs:["p1-tq"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Push a door right next to its hinges and it [[barely moves]]. Push at the handle with the same force and it swings open."},
      {t:"p",x:"Where and in what direction you push matters as much as how hard."}]},
  /* 1 · definition */
  {p:[{t:"eq",eq:"τ = r F sin θ",cap:"θ between r and F · counterclockwise +"},
      {t:"p",x:"**Torque** is the turning effect of a force, in N·m. $r \\sin θ$ is the **lever arm**: the [[perpendicular]] distance from the pivot to the force's line."}]},
  /* 2 · worked. 50 × 0.30 × sin90 = 15; × sin30 = 7.5 */
  {p:[{t:"p",x:"You push a wrench with 50 N, 0.30 m from the bolt."},
      {t:"step",f:"at 90°: 0.30 × 50 × sin 90°",v:"15",u:"N·m"},
      {t:"step",f:"at 30°: 0.30 × 50 × sin 30°",v:"7.5",u:"N·m",fin:1},
      {t:"take",x:"Same push, [[half the]] turning effect."}]},
  /* 3 · zero torque · Guess */
  {p:[{t:"p",x:"Now push the door's edge straight toward the hinges."},
      {t:"take",x:"The force's line passes through the pivot, so the lever arm is zero: no torque, however hard you push."}],
   g:{at:1,q:"How much does the door turn?",o:[
    ["Not at all",1,"θ = 0°, sin 0° = 0: the force has no lever arm."],
    ["A little, because you push hard",0,"Torque needs a lever arm. A force aimed at the pivot can't turn anything."]]}},
  /* 4 · distance · Fill "distance" */
  {p:[{t:"p",x:"Doubling the distance from the pivot [[doubles]] the torque."},
      [{t:"pc",l:"0.20 m wrench",c:"80 N·m bolt",v:"needs 400 N"},{t:"pc",l:"0.40 m wrench",c:"same bolt",v:"needs 200 N"}],
      {t:"take",x:"That's why a longer wrench loosens a stuck bolt, and why door handles sit far from the hinges."}]},
  /* 5 · net torque. 20 × 0.50 − 30 × 0.20 = 4.0 */
  {p:[{t:"p",x:"With several forces, add their torques, counting counterclockwise as positive. On a wheel, 20 N at 0.50 m turns it counterclockwise, and 30 N at 0.20 m turns it clockwise, both at right angles:"},
      {t:"step",f:"Στ = 20 × 0.50 − 30 × 0.20",v:"4.0",u:"N·m",fin:1},
      {t:"take",x:"The smaller force gives the bigger torque, because its lever arm is [[longer]]."}]}
 ],
 qs:[
  {t:"fill",q:"You push at right angles to a wrench with 40 N, 0.25 m from the bolt. What torque do you apply?",a:10,tol:0.02,unit:"N·m",
   why:"τ = rF sin 90° = 0.25 × 40 = 10 N·m."},
  /* 0.30 × 60 × sin60 = 15.6 */
  {t:"fill",q:"You pull with 60 N, 0.30 m from the bolt, at 60° to the wrench handle. What torque do you apply?",a:15.59,tol:0.02,unit:"N·m",
   why:"τ = rF sinθ = 0.30 × 60 × sin 60° = 15.6 N·m. 9.0 N·m uses cos instead of sin."},
  {t:"mc",q:"Where and how should you push a door to open it most easily?",ans:"At the handle, at right angles to the door",wrong:["Near the hinges, at right angles","At the handle, toward the hinges","Anywhere: only the force matters"],
   why:"The biggest lever arm, r sinθ, comes from pushing far from the hinge (big r) and at 90° (sinθ = 1)."},
  {t:"fill",q:"A wheel nut needs 80 N·m to loosen. Your wrench is 0.40 m long. What force must you apply at the end, at right angles?",a:200,tol:0.02,unit:"N",
   why:"F = τ/r = 80/0.40 = 200 N. With a 0.80 m bar, 100 N would do."},
  {t:"mc",q:"You pull a wrench straight along its handle, away from the bolt. What torque do you apply?",ans:"Zero",wrong:["rF","Half of rF","It depends on how hard you pull"],
   why:"The force's line goes through the bolt, so the lever arm is zero: θ = 0° and sin 0° = 0."},
  {t:"fill",q:"On a wheel, 20 N acts 0.50 m from the axle (counterclockwise) and 30 N acts 0.20 m from it (clockwise), both at right angles. What is the size of the net torque?",a:4,tol:0.02,unit:"N·m",
   why:"Στ = 20 × 0.50 − 30 × 0.20 = 10 − 6.0 = 4.0 N·m, counterclockwise."},
  {t:"fill",q:"A force acts 0.40 m from a pivot, at 30° to the line from the pivot. What is its lever arm?",a:0.2,tol:0.02,unit:"m",
   why:"Lever arm = r sinθ = 0.40 × sin 30° = 0.20 m."},
  {t:"order",q:"Rank by torque, least first.",items:["20 N at 0.40 m, at 30°","10 N at 0.50 m, at 90°","40 N at 0.20 m, at 90°","30 N at 0.40 m, at 60°"],
   why:"rF sinθ: 4.0, 5.0, 8.0 and 10.4 N·m."},
  {t:"match",q:"Match each angle between r and F to the torque, as a fraction of rF.",pairs:[["0°","0"],["30°","0.50 rF"],["60°","0.87 rF"],["90°","rF, the most"]],
   why:"τ = rF sinθ: sin 0° = 0, sin 30° = 0.50, sin 60° = 0.87, sin 90° = 1."},
  {t:"spot",q:"A student reasons about loosening a stuck bolt. Which line first goes wrong?",lines:["A longer wrench lets me push farther from the bolt.","Torque = force × distance, when I push at right angles.","So a longer wrench needs more force for the same torque."],bad:2,
   why:"A bigger distance means less force for the same torque: F = τ/r. That's the whole point of a longer wrench."}
 ]},

{id:"p1-tq-2",lv:2,title:"Static equilibrium",demo:"ph-seesaw",eqs:["p1-tq"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A tower crane lifts tonnes at the end of its long arm without toppling. The trick is a heavy counterweight on the short arm."},
      {t:"p",x:"For an object to stay at rest, the forces and the turning effects must both [[cancel]]."}]},
  /* 1 · two conditions · Fill "torque" */
  {p:[{t:"eq",eq:"ΣF = 0",cap:"no linear acceleration"},
      {t:"eq",eq:"Στ = 0",cap:"no angular acceleration"},
      {t:"p",x:"Static equilibrium needs zero net force and zero net [[torque]]."}]},
  /* 2 · seesaw. 40 × 1.5 = 30 × d → 2.0 */
  {p:[{t:"p",x:"A 40 kg child sits 1.5 m from the middle of a light seesaw. Where must a 30 kg child sit to balance?"},
      {t:"step",f:"40g × 1.5 = 30g × d",v:"2.0",u:"m",fin:1},
      {t:"take",x:"g cancels. The [[lighter]] child sits farther out."}]},
  /* 3 · pivot choice · Guess */
  {p:[{t:"p",x:"You take torques about one chosen point. So far, that point has been the real pivot."},
      {t:"take",x:"At rest, the net torque is zero about every point. So choose the point that removes an unknown: where an unknown force acts, its torque is zero."}],
   g:{at:1,q:"Must you take torques about the real support?",o:[
    ["No: any point works",1,"If it's not rotating, Στ = 0 about any point you choose."],
    ["Yes: only the support counts",0,"Any point works for an object in equilibrium. Picking a clever one removes unknowns."]]}},
  /* 4 · beam on supports. 4.0 m, 20 kg beam, 60 kg person 1.0 m from left. Torques about left: R × 4 = 196 × 2 + 588 × 1 → R = 245; L = 784 − 245 = 539 */
  {p:[{t:"p",x:"A uniform 4.0 m, 20 kg plank (196 N, at its middle) rests on supports L and R. A 60 kg person (588 N) stands 1.0 m from L. Torques about L:"},
      {t:"step",f:"R × 4.0 = 196 × 2.0 + 588 × 1.0",v:"R = 245",u:"N"},
      {t:"step",f:"forces: L = 784 − 245",v:"539",u:"N",fin:1}]},
  /* 5 · centre of gravity */
  {p:[{t:"p",x:"Weight acts at the **centre of gravity**: the middle, for a uniform object."},
      {t:"take",x:"The support nearer the person carries [[more]] of the load: 539 N against 245 N."}]}
 ],
 qs:[
  {t:"fill",q:"A 25 kg child sits 2.0 m from the pivot of a light seesaw. How far from the pivot must a 50 kg parent sit to balance it?",a:1,tol:0.02,unit:"m",
   why:"25 × 2.0 = 50 × d, so d = 1.0 m on the other side. Twice the mass, half the distance."},
  {t:"fill",q:"A 30 kg child sits 1.6 m from the pivot. Where must a 40 kg child sit to balance?",a:1.2,tol:0.02,unit:"m",
   why:"30 × 1.6 = 40 × d, so d = 48/40 = 1.2 m."},
  {t:"mc",q:"What two conditions must hold for an object to stay at rest?",ans:"Zero net force and zero net torque",wrong:["Zero net force only","Zero net torque only","Equal forces on each side"],
   why:"Zero net force stops it moving off; zero net torque stops it starting to spin. Both are needed."},
  /* (30 + 40) × 9.8 = 686 */
  {t:"fill",q:"A 30 kg and a 40 kg child balance on a light seesaw. Use g = 9.8 m/s². How hard does the pivot push up?",a:686,tol:0.02,unit:"N",
   why:"ΣF = 0: the pivot holds both weights, (30 + 40) × 9.8 = 686 N."},
  /* 120 × 2/6 = 40 */
  {t:"fill",q:"A light 6.0 m beam rests on supports at both ends. A 120 N load hangs 2.0 m from the left end. What force does the right support provide?",a:40,tol:0.02,unit:"N",
   why:"Torques about the left support: R × 6.0 = 120 × 2.0, so R = 40 N. 80 N is the left support's share."},
  {t:"fill",q:"Same beam (6.0 m, 120 N load 2.0 m from the left, right support 40 N). What force does the left support provide?",a:80,tol:0.02,unit:"N",
   why:"ΣF = 0: L + 40 = 120, so L = 80 N. The support closer to the load carries more."},
  {t:"mc",q:"Solving for the forces on a resting beam, which point should you take torques about?",ans:"Any point, ideally where an unknown force acts",wrong:["Only the beam's centre","Only one of the real supports","Only the point where the heaviest load is"],
   why:"At rest, Στ = 0 about every point. Choosing a point on an unknown force's line removes it from the equation."},
  {t:"order",q:"A 60 kg adult sits 1.0 m from the pivot of a light seesaw. Rank these children by how far out they must sit to balance, closest first.",items:["60 kg","50 kg","40 kg","30 kg"],
   why:"d = 60 × 1.0/m: 1.0, 1.2, 1.5 and 2.0 m."},
  {t:"match",q:"Match each idea to what it means.",pairs:[["ΣF = 0","no linear acceleration"],["Στ = 0","no angular acceleration"],["a uniform beam's weight","acts at its centre"],["the point for torques","any point you like"]],
   why:"Those are the tools for every statics problem: two conditions, weight at the centre, and a free choice of pivot."},
  {t:"spot",q:"A 40 kg child sits 1.5 m left of the pivot and a 30 kg child 1.5 m right. Which line first goes wrong?",lines:["Left torque: 40 × 9.8 × 1.5 = 588 N·m.","Right torque: 30 × 9.8 × 1.5 = 441 N·m.","To balance, the 30 kg child must move closer to the pivot."],bad:2,
   why:"The 30 kg child's torque is too small, so that child must move farther out: 30 × 9.8 × d = 588 gives d = 2.0 m."}
 ]},

{id:"p1-tq-3",lv:3,title:"Torque and angular acceleration",demo:"ph-pulley",eqs:["p1-tq","p1-rot"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A heavy flywheel is hard to spin up and [[just as hard]] to stop. A light bicycle wheel spins up with a flick."},
      {t:"p",x:"Rotation has its own version of F = ma."}]},
  /* 1 · τ = Iα · Fill */
  {p:[{t:"eq",eq:"Στ = I α",cap:"rotational second law · fixed axis"},
      {t:"p",x:"Torque plays the part of force and the [[moment of inertia]] plays the part of mass."}]},
  /* 2 · worked. 2.0/0.50 = 4.0 */
  {p:[{t:"p",x:"A 2.0 N·m torque acts on a wheel with I = 0.50 kg·m²:"},
      {t:"step",f:"α = 2.0 / 0.50",v:"4.0",u:"rad/s²",fin:1}]},
  /* 3 · pulley. m 2, M 4: a = 19.6/4 = 4.9; T = ½ × 4 × 4.9 = 9.8 */
  {p:[{t:"p",x:"A 2.0 kg block hangs from a string wound round a 4.0 kg disk pulley. Block: $mg − T = ma$. Pulley (a solid disk, I = ½MR²): $TR = ½MR^2 (a/R)$, so $T = ½Ma$."},
      {t:"step",f:"a = mg/(m + ½M) = 2.0 × 9.8 / (2.0 + 2.0)",v:"4.9",u:"m/s²"},
      {t:"step",f:"T = ½ × 4.0 × 4.9",v:"9.8",u:"N",fin:1}]},
  /* 4 · tension · Guess */
  {p:[{t:"p",x:"The block's weight is 2.0 × 9.8 = 19.6 N."},
      {t:"take",x:"The cord pulls up with only 9.8 N, less than the block's weight, because the block accelerates down. The pulley's inertia sets how much less."}],
   g:{at:1,q:"How does the tension compare with the block's weight?",o:[
    ["It's less",1,"The net force on the block points down, so T < mg."],
    ["It's equal",0,"If T = mg, the block wouldn't accelerate. It does, so T must be smaller."]]}},
  /* 5 · yo-yo. 9.8/1.5 = 6.53 */
  {p:[{t:"p",x:"A yo-yo (roughly a solid disk) falls as its string unwinds from a hand held still. The same steps give $a = g / (1 + ½)$:"},
      {t:"vt",l:"falling yo-yo",v:"a = 6.53",u:"m/s²"},
      {t:"take",x:"Two-thirds of free fall: part of the lost PE spins it up."}]}
 ],
 qs:[
  {t:"fill",q:"A 6.0 N·m net torque acts on a wheel with I = 1.5 kg·m². What is its angular acceleration?",a:4,tol:0.02,unit:"rad/s²",
   why:"α = τ/I = 6.0/1.5 = 4.0 rad/s². 9.0 multiplies instead of dividing."},
  {t:"fill",q:"A grinding wheel with I = 0.20 kg·m² must reach α = 30 rad/s². What net torque does its motor need?",a:6,tol:0.02,unit:"N·m",
   why:"τ = Iα = 0.20 × 30 = 6.0 N·m."},
  /* 1.0 × 9.8/(1.0 + 1.0) = 4.9 */
  {t:"fill",q:"A 1.0 kg block hangs from a string wound round a 2.0 kg solid-disk pulley on a fixed axle. What is the block's acceleration?",a:4.9,tol:0.02,unit:"m/s²",
   why:"a = mg/(m + M/2) = 9.8/(1.0 + 1.0) = 4.9 m/s². 3.27 m/s² treats the pulley as if its whole mass moved with the block."},
  {t:"fill",q:"Same setup (1.0 kg block, 2.0 kg disk pulley, a = 4.9 m/s²). What is the string tension?",a:4.9,tol:0.02,unit:"N",
   why:"T = ½Ma = ½ × 2.0 × 4.9 = 4.9 N. Check with the block: 9.8 − 4.9 = 1.0 × 4.9."},
  {t:"mc",q:"A block hangs from a string wound round a heavy pulley and accelerates downward. The string tension is…",ans:"less than the block's weight",wrong:["equal to the block's weight","more than the block's weight","zero"],
   why:"The block accelerates down, so mg − T = ma > 0 and T < mg. T can't be zero, or the pulley wouldn't spin up."},
  {t:"mc",q:"If the pulley in a single-block setup had no mass, what would the block's acceleration be?",ans:"g",wrong:["g/2","Zero","2g"],
   why:"With M = 0, a = mg/(m + 0) = g: nothing holds the block back, so it falls freely (the massless pulley just spins along)."},
  {t:"fill",q:"A yo-yo, modelled as a solid disk, falls as its string unwinds from a fixed hand. What is its acceleration?",a:6.533,tol:0.02,unit:"m/s²",
   why:"a = g/(1 + ½) = 2g/3 = 6.53 m/s². Part of its energy goes into spinning."},
  {t:"order",q:"A block of mass m hangs from a disk pulley of mass M. Rank by the block's acceleration, smallest first.",items:["m = 1 kg, M = 6 kg","m = 1 kg, M = 2 kg","m = 2 kg, M = 2 kg","m = 4 kg, M = 2 kg"],
   why:"a = mg/(m + M/2): 2.45, 4.90, 6.53 and 7.84 m/s²."},
  {t:"match",q:"Match each straight-line quantity to its rotational twin.",pairs:[["force F","torque τ"],["mass m","moment of inertia I"],["acceleration a","angular acceleration α"],["F = ma","τ = Iα"]],
   why:"Rotation has a twin for every straight-line law."},
  {t:"spot",q:"A 2.0 kg block hangs from a string wound round a 4.0 kg disk pulley. Which line first goes wrong?",lines:["For the block: mg − T = ma.","The tension equals the block's weight, 19.6 N.","So the block doesn't accelerate."],bad:1,
   why:"If T were 19.6 N, the block would have zero net force and stay still, yet that tension would spin the pulley and unwind the cord. In fact T = ½Ma = 9.8 N and a = 4.9 m/s²."}
 ]},

{id:"p1-tq-4",lv:3,title:"Angular momentum",demo:"ph-skater",eqs:["p1-tq"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A figure skater spinning slowly pulls in her arms, and suddenly she spins very quickly."},
      {t:"p",x:"Nothing pushed her round [[faster]]. So where did the extra spin come from?"}]},
  /* 1 · L = Iω · Fill "torque" */
  {p:[{t:"eq",eq:"L = I ω",cap:"angular momentum, kg·m²/s"},
      {t:"p",x:"Angular momentum stays constant as long as no net outside [[torque]] acts, just as momentum stays constant without an outside force."}]},
  /* 2 · skater worked. 4.0 × 2.0 = 1.2ω → 6.67 */
  {p:[{t:"p",x:"Arms out: I = 4.0 kg·m², ω = 2.0 rad/s. Arms in: I = 1.2 kg·m²."},
      {t:"step",f:"4.0 × 2.0 = 1.2 ω",v:"6.67",u:"rad/s",fin:1},
      {t:"take",x:"Smaller I, [[bigger]] ω: L stays 8.0 kg·m²/s."}]},
  /* 3 · Guess */
  {p:[{t:"p",x:"The ice is almost frictionless, so nothing twists her from outside."},
      {t:"take",x:"Pulling the arms in changes how her mass is spread, not her angular momentum."}],
   g:{at:1,q:"Does she need a torque to spin faster?",o:[
    ["No: L is conserved, and I got smaller",1,"With L fixed, a smaller I must mean a bigger ω."],
    ["Yes: something must push her round",0,"A torque would change L. Here L stays the same; the speed-up comes from the smaller I."]]}},
  /* 4 · KE rises. ½ × 4.0 × 2.0² = 8.0 J → ½ × 1.2 × 6.67² = 26.7 J */
  {p:[{t:"tbl",head:["","Arms out","Arms in"],rows:[["L = Iω","8.0","8.0"],["KE = ½Iω²","8.0 J","26.7 J"]],hi:[1,2]},
      {t:"take",x:"Her spin energy more than [[triples]]. Her arm muscles do work pulling the arms inward."}]},
  /* 5 · divers and stars */
  {p:[[{t:"pc",l:"A diver",c:"tucks to flip, opens to stop",v:"I down, ω up"},{t:"pc",l:"A collapsing star core",c:"shrinks to city size",v:"can spin hundreds of times a second"}],
      {t:"take",x:"Same law, from the diving board to neutron stars."}]}
 ],
 qs:[
  {t:"fill",q:"A disk with I = 0.80 kg·m² spins at 5.0 rad/s. What is its angular momentum?",a:4,tol:0.02,unit:"kg·m²/s",
   why:"L = Iω = 0.80 × 5.0 = 4.0 kg·m²/s."},
  /* 3.5 × 2.0/1.4 = 5.0 */
  {t:"fill",q:"A skater spins at 2.0 rad/s with I = 3.5 kg·m², then pulls in her arms so I = 1.4 kg·m². What is her new angular speed?",a:5,tol:0.02,unit:"rad/s",
   why:"L is conserved: 3.5 × 2.0 = 1.4ω, so ω = 7.0/1.4 = 5.0 rad/s. 0.80 rad/s divides the wrong way."},
  {t:"mc",q:"Why does a spinning skater speed up when she pulls in her arms?",ans:"Her I gets smaller while her L stays the same",wrong:["The ice pushes her round faster","Her arms push her round","Her angular momentum increases"],
   why:"No outside torque acts, so L = Iω is constant. Smaller I means bigger ω."},
  {t:"mc",q:"A spinning skater pulls her arms in. What happens to her rotational kinetic energy?",ans:"It increases",wrong:["It stays the same","It decreases","It drops to zero"],
   why:"KE = L²/(2I): with L fixed and I smaller, KE goes up. Her muscles do the work of pulling her arms in."},
  /* 12 × 3.0/4.0 = 9.0 */
  {t:"fill",q:"A diver leaves the board spinning at 3.0 rad/s with I = 12 kg·m², then tucks to I = 4.0 kg·m². How fast does she spin now?",a:9,tol:0.02,unit:"rad/s",
   why:"12 × 3.0 = 4.0ω, so ω = 9.0 rad/s, three times faster for a third of the inertia."},
  {t:"mc",q:"What can change an object's angular momentum?",ans:"A net outside torque",wrong:["Changing its shape","Any outside force, whatever its line","Nothing ever can"],
   why:"τ changes L, as force changes momentum. Changing shape changes I and ω but not L; a force through the axis gives no torque."},
  /* L = 200; I = 200 + 50 × 2² = 400; ω = 0.50 */
  {t:"fill",q:"A merry-go-round with I = 200 kg·m² turns at 1.0 rad/s. A 50 kg child, at rest beforehand, jumps on at its edge, 2.0 m from the centre. What is the new angular speed?",a:0.5,tol:0.02,unit:"rad/s",
   why:"The child adds mr² = 50 × 4.0 = 200 kg·m², so I = 400. L = 200 stays, so ω = 200/400 = 0.50 rad/s."},
  {t:"order",q:"A skater has L = 8.0 kg·m²/s. Rank these arm positions by angular speed, slowest first.",items:["I = 4.0 kg·m²","I = 2.0 kg·m²","I = 1.6 kg·m²","I = 1.0 kg·m²"],
   why:"ω = L/I: 2.0, 4.0, 5.0 and 8.0 rad/s. The smaller I, the faster the spin."},
  {t:"match",q:"Match each straight-line idea to its rotational twin.",pairs:[["momentum p","angular momentum L"],["mv","Iω"],["force changes p","torque changes L"],["impulse FΔt","angular impulse τΔt"]],
   why:"Angular momentum follows the same rules as momentum, with torque in place of force."},
  {t:"spot",q:"A student explains a skater pulling in her arms. Which line first goes wrong?",lines:["She spins at 2.0 rad/s with I = 4.0 kg·m².","She pulls her arms in, so I drops to 2.0 kg·m².","Nothing pushes her round, so she keeps spinning at 2.0 rad/s."],bad:2,
   why:"L = Iω must stay 8.0 kg·m²/s, so ω rises to 4.0 rad/s. No torque means constant L, not constant ω."}
 ]}
]);
