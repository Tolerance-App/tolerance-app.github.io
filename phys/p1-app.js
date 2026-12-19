/* Physics 1 · Friction, inclines and pulleys (unit "app"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04 against b148. Demos: phys/demos-friction.js. g = 9.8 m/s².
   p1-app-1  6 cards (G 1, F 1)  qs: mc×3, fill×4, order, match, spot         demo ph-friction
   p1-app-2  7 cards (G 1, F 1)  qs: mc×2, fill×5, order, match, spot         demo ph-incline (figure: ph-incline frame)
   p1-app-3  6 cards (G 1, F 1)  qs: mc×3, fill×4, order, match, spot         demo ph-atwood
   p1-app-4  6 cards (G 2, F 1)  qs: mc×4, fill×3, order, match, spot         demo ph-drag
   Calculus-only p1c-app-1 is not written yet. */
PH.unit({course:"p1",section:"Forces",branch:"Friction, inclines and pulleys",ready:true,
 eqb:{"p1-app":["Friction, ramps, springs",[
 ["Kinetic friction","fk = μk·N","fk kinetic friction while sliding (N), μk coefficient of kinetic friction (no units), N normal force (N)"],
 ["Most static friction","fs = μs·N","fs the largest static friction the surfaces can give before slipping (N), μs coefficient of static friction, N normal force (N)"],
 ["Weight along a ramp","F = m·g·sin(θ)","F part of the weight pointing down the slope (N), m mass (kg), g = 9.8 m/s², θ ramp angle"],
 ["Normal force on a ramp","N = m·g·cos(θ)","N normal force (N), m mass (kg), g = 9.8 m/s², θ ramp angle (no other forces perpendicular to the ramp)"],
 ["Steepest ramp before slipping","θ = atan(μs)","θ largest angle a block stays put, μs coefficient of static friction"],
 ["Atwood machine","a = (m2 − m1)·g/(m1 + m2)","a acceleration (m/s²), m2 heavier mass (kg), m1 lighter mass (kg), light string, frictionless pulley"],
 ["Hooke's law","F = k·x","F spring force size (N), k spring constant (N/m), x stretch or squeeze from the natural length (m)"],
 ["Terminal speed","v = √(m·g/c)","v terminal speed (m/s), m mass (kg), g = 9.8 m/s², c drag constant in drag = c·v² (kg/m)"]]]}},[
{id:"p1-app-1",lv:1,title:"Static and kinetic friction",demo:"ph-friction",eqs:["p1-app"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Pushing a heavy couch, the hardest part is getting it to start. Once it slides, it's [[easier]] to keep it going."},
      {t:"p",x:"Starting and sliding involve two kinds of friction, with two different rules."}]},
  /* 1 · static friction · Guess. 5.0 kg, μs = 0.60: max 0.60 × 49 = 29.4 N; push 10 N → friction 10 N */
  {p:[{t:"p",x:"A 5.0 kg box sits on the floor. Its static friction can reach at most 29.4 N. You push it sideways with 10 N and it doesn't move."},
      {t:"eq",eq:"f_s ≤ μ_s N",cap:"static: only as much as needed, up to μ_s N"},
      {t:"take",x:"Static friction matches your push exactly: 10 N. It reaches 29.4 N only when the box is about to slip."}],
   g:{at:1,q:"How big is the friction force on the box?",o:[
    ["10 N",1,"The box doesn't accelerate, so friction must balance the 10 N push exactly."],
    ["29.4 N",0,"That's the most static friction can give. If it gave 29.4 N against a 10 N push, the box would accelerate backward."]]}},
  /* 2 · μ table · no interaction. typical values (OpenStax table 6.1) */
  {p:[{t:"p",x:"The **coefficient of friction** $μ$ has no units and depends on the two surfaces. Typical values:"},
      {t:"tbl",head:["Surfaces","$μ_s$","$μ_k$"],rows:[["rubber on dry concrete","1.0","0.7"],["wood on wood","0.5","0.3"],["ice on ice","0.1","0.03"]]},
      {t:"p",x:"$N$ is the normal force pressing the surfaces together, [[not always]] mg."}]},
  /* 3 · kinetic friction · Fill "smaller than" */
  {p:[{t:"eq",eq:"f_k = μ_k N",cap:"while sliding · taken as the same at any speed"},
      {t:"p",x:"The kinetic coefficient is usually [[smaller than]] the static one."},
      {t:"take",x:"So it takes more force to start something sliding than to keep it sliding."}]},
  /* 4 · worked. N = 49.0; start: 0.60 × 49.0 = 29.4 N; sliding friction 0.40 × 49.0 = 19.6 N; a = (29.4 − 19.6)/5.0 = 1.96 m/s² */
  {p:[{t:"giv",rows:[["m","5.0","kg"],["μ_s","0.60",""],["μ_k","0.40",""]]},
      {t:"step",f:"to start: 0.60 × 49.0",v:"29.4",u:"N"},
      {t:"step",f:"sliding: 0.40 × 49.0",v:"19.6",u:"N"},
      {t:"step",f:"a = (29.4 − 19.6) / 5.0",v:"1.96",u:"m/s²",fin:1},
      {t:"take",x:"Once the box slides, friction drops to 19.6 N, so the same 29.4 N push speeds it up."}]},
  /* 5 · ABS · no interaction */
  {p:[{t:"p",x:"A rolling tyre doesn't slide on the road, so the grip is static friction. A locked, skidding tyre slides: kinetic."},
      [{t:"pc",l:"Rolling",c:"static, μ_s ≈ 1.0",v:"more grip"},{t:"pc",l:"Skidding",c:"kinetic, μ_k ≈ 0.7",v:"less grip",warn:1}],
      {t:"take",x:"That's why anti-lock brakes keep the wheels turning: the car stops in a [[shorter]] distance."}]}
 ],
 qs:[
  /* 10 kg, μs 0.50: max 49 N; push 30 N → 30 N */
  {t:"mc",q:"A 10 kg crate rests on a floor with μₛ = 0.50. You push it sideways with 30 N and it doesn't move. What is the friction force?",ans:"30 N",wrong:["49 N","0 N","19 N"],
   why:"Static friction matches the push while the crate stays put: 30 N. 49 N is the most it can give (0.50 × 98); 0 N would leave the 30 N push unbalanced; 19 N subtracts."},
  {t:"fill",q:"Same crate: 10 kg, μₛ = 0.50 on a level floor. What sideways push gets it just to start moving?",a:49,tol:0.02,unit:"N",
   why:"It starts when the push exceeds μₛN = 0.50 × 98 = 49 N. 5.0 N forgets g (uses N = 10)."},
  {t:"fill",q:"Once the crate slides, μₖ = 0.30. What is the kinetic friction force on the 10 kg crate?",a:29.4,tol:0.02,unit:"N",
   why:"fₖ = μₖN = 0.30 × 98 = 29.4 N, less than the 49 N it took to start it."},
  /* (49 − 29.4)/10 = 1.96 */
  {t:"fill",q:"You keep pushing the sliding 10 kg crate with 49 N while kinetic friction is 29.4 N. What is its acceleration?",a:1.96,tol:0.02,unit:"m/s²",
   why:"Net force 49 − 29.4 = 19.6 N; a = 19.6/10 = 1.96 m/s². 4.9 m/s² ignores friction."},
  {t:"mc",q:"Why is it easier to keep a heavy box sliding than to get it started?",ans:"The kinetic coefficient is smaller than the static one",wrong:["The box gets lighter once it moves","Friction disappears once it moves","Its inertia pushes it along"],
   why:"μₖ < μₛ, so sliding friction is less than the most static friction. The mass doesn't change and friction doesn't vanish; inertia isn't a force."},
  {t:"mc",q:"A box rests on a level floor and nobody pushes it. What is the friction force on it?",ans:"Zero",wrong:["μₛmg","μₖmg","Its weight"],
   why:"Static friction only acts to oppose a push that would make it slide. With no sideways push there's nothing to oppose, so it's zero."},
  /* μk 0.10: a = 0.98; d = 8.0²/(2 × 0.98) = 32.7 m */
  {t:"fill",q:"A puck slides across ice at 8.0 m/s with μₖ = 0.10. How far does it slide before stopping?",a:32.7,tol:0.02,unit:"m",
   why:"Friction gives a = μₖg = 0.98 m/s² backward. 0 = 8.0² − 2(0.98)d → d = 64/1.96 = 32.7 m. The mass cancels. 65.3 m forgets the 2."},
  /* 10 kg, μs 0.5 (max 49), μk 0.3 (29.4): no push → 0; 20 N → 20; 60 N → slides, 29.4; 45 N → 45 */
  {t:"order",q:"A 10 kg box has μₛ = 0.50 and μₖ = 0.30. Rank the friction force on it, smallest first.",items:["No push","Pushed with 20 N","Pushed with 60 N","Pushed with 45 N"],
   why:"Up to 49 N the box stays put and friction matches the push: 0, 20, 45 N. At 60 N it slides, and friction drops to μₖN = 29.4 N, less than for the 45 N push."},
  {t:"match",q:"Match each symbol to what it means.",pairs:[["fₛ","static friction: as much as needed, up to μₛN"],["fₖ","kinetic friction while sliding, μₖN"],["μ","a number with no units that depends on the surfaces"],["N","the normal force pressing the surfaces together"]],
   why:"Both frictions are proportional to N; the coefficient depends on the materials. Static friction has a maximum; kinetic has a fixed value."},
  /* 20 kg, μs 0.40: N 196, max 78.4; push 50 → friction 50, stays */
  {t:"spot",q:"A 20 kg box has μₛ = 0.40. A student pushes it with 50 N. Which line first goes wrong?",lines:["N = 20 × 9.8 = 196 N.","Most static friction = 0.40 × 196 = 78.4 N.","So friction on the box is 78.4 N.","Friction beats the push, so the box moves backward."],bad:2,
   why:"The push (50 N) is below 78.4 N, so the box stays put and friction is exactly 50 N. Static friction never exceeds what's needed, so it can't push the box backward."}
 ]},

{id:"p1-app-2",lv:2,title:"Inclines",demo:"ph-incline",eqs:["p1-app"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A car parked on a steep street, a skier and a box on a loading ramp are all the same problem."},
      {t:"p",x:"The trick is to tilt your axes [[along with]] the slope."}]},
  /* 1 · tilted axes · no interaction */
  {p:[{t:"p",x:"Choose $x$ along the slope and $y$ [[perpendicular]] to it."},
      {t:"p",x:"Then the normal force and friction already lie on the axes. Only the weight, straight down, needs splitting."}]},
  /* 2 · components · Fill "bigger", figure ph-incline 30° */
  {p:[{t:"eq",eq:"along the slope:  m g sin θ",cap:"θ is the ramp angle"},
      {t:"eq",eq:"into the slope:  m g cos θ",cap:"same θ"},
      {t:"p",x:"The steeper the ramp, the [[bigger]] the part along the slope, and the smaller the part into it."}]},
  /* 3 · N on a slope · Guess. 49.0 cos30 = 42.4 N */
  {p:[{t:"p",x:"A 5.0 kg block (weight 49.0 N) sits on a 30° ramp."},
      {t:"step",f:"N = 49.0 cos 30°",v:"42.4",u:"N"},
      {t:"take",x:"On a slope, N = mg cosθ, less than mg. The ramp only pushes back against the part of the weight pressing into it."}],
   g:{at:1,q:"What is the normal force on the block?",o:[
    ["42.4 N",1,"N balances only the perpendicular part of the weight, mg cos 30°."],
    ["49.0 N",0,"N = mg only on level ground. On a slope part of the weight points along the ramp instead."]]}},
  /* 4 · frictionless slide. a = 9.8 sin30 = 4.90 */
  {p:[{t:"p",x:"With no friction, the only force along the slope is mg sinθ:"},
      {t:"eq",eq:"a = g sin θ",cap:"frictionless ramp · mass cancels"},
      {t:"vt",l:"θ = 30°",v:"a = 4.90",u:"m/s²"}]},
  /* 5 · angle of repose. tan⁻¹(0.60) = 31.0° */
  {p:[{t:"p",x:"With friction, the block stays put while mg sinθ ≤ μₛ mg cosθ. Divide by mg cosθ:"},
      {t:"eq",eq:"tan θ_{max} = μ_s",cap:"block at rest, just about to slip"},
      {t:"vt",l:"μₛ = 0.60",v:"θ_{max} = 31.0°",u:""}]},
  /* 6 · sliding with friction, worked. 40°, μk 0.40: a = 9.8(0.643 − 0.400 × 0.766) = 3.30 m/s² */
  {p:[{t:"p",x:"On a slope steeper than $θ_{max}$, the block [[slides]] and kinetic friction μₖN acts up the slope. Take 40° and μₖ = 0.40:"},
      {t:"eq",eq:"a = g (sin θ − μ_k cos θ)",cap:"sliding down · μ_k constant"},
      {t:"step",f:"9.8 (sin 40° − 0.40 cos 40°)",v:"3.30",u:"m/s²",fin:1}]}
 ],
 figs:{2:{cap:"A 5.0 kg block on a frictionless 30° ramp. Dashed: the part of the weight along the slope.",demo:"ph-incline",v:{mu:0,th:30,m:5}}},
 qs:[
  /* 98 sin20 = 33.5 */
  {t:"fill",q:"A 10 kg box sits on a 20° ramp. What is the part of its weight that points down along the slope?",a:33.5,tol:0.02,unit:"N",
   why:"mg sinθ = 98 × sin 20° = 33.5 N. 92.1 N uses cos, which is the part into the slope."},
  /* 98 cos20 = 92.1 */
  {t:"fill",q:"Same 10 kg box on the 20° ramp. What is the normal force?",a:92.1,tol:0.02,unit:"N",
   why:"N = mg cosθ = 98 × cos 20° = 92.1 N, a little less than the 98 N weight."},
  /* 9.8 sin35 = 5.62 */
  {t:"fill",q:"A block slides down a frictionless 35° ramp. What is its acceleration?",a:5.62,tol:0.02,unit:"m/s²",
   why:"a = g sinθ = 9.8 × sin 35° = 5.62 m/s². 8.03 uses cos; 9.8 would be free fall."},
  {t:"mc",q:"How does the normal force on a block resting on a ramp compare with its weight mg?",ans:"It's less than mg",wrong:["It equals mg","It's more than mg","It's zero"],
   why:"N = mg cosθ, and cosθ < 1 for any tilt. The ramp only has to hold up the part of the weight pressing into it."},
  {t:"mc",q:"Two blocks, 2 kg and 8 kg, slide down the same frictionless ramp. How do their accelerations compare?",ans:"They're the same",wrong:["The 8 kg block's is 4 times bigger","The 2 kg block's is bigger","The 8 kg block's is a little bigger"],
   why:"a = g sinθ: the mass cancels, because a bigger mass has a bigger mg sinθ pulling it but needs more force to accelerate."},
  /* tan⁻¹(0.45) = 24.2° */
  {t:"fill",q:"A crate on a tilting truck bed has μₛ = 0.45. At what angle does it start to slide?",a:24.2,tol:0.02,unit:"°",
   why:"tan θ = μₛ, so θ = tan⁻¹(0.45) = 24.2°. 26.7° is sin⁻¹(0.45); 63.3° is cos⁻¹(0.45)."},
  /* 9.8(0.5 − 0.2 × 0.866) = 3.20 */
  {t:"fill",q:"A box slides down a 30° ramp with μₖ = 0.20. What is its acceleration?",a:3.2,tol:0.02,unit:"m/s²",
   why:"a = g(sinθ − μₖ cosθ) = 9.8(0.500 − 0.173) = 3.20 m/s². 4.90 ignores friction, and 2.94 leaves the cos θ out of the friction term."},
  /* 30° μ0 → 4.90; 30° μ0.2 → 3.20; 45° μ0.5 → 3.46; 60° μ0.9 → 4.08 */
  {t:"order",q:"Blocks slide down different ramps. Rank by acceleration, smallest first.",items:["30°, μₖ = 0.20","45°, μₖ = 0.50","60°, μₖ = 0.90","30°, frictionless"],
   why:"a = g(sinθ − μₖcosθ): 3.20, 3.46, 4.08 and 4.90 m/s². The steepest ramp isn't the fastest when its friction is large."},
  {t:"match",q:"Match each ramp angle to the part of the weight along the slope.",pairs:[["0° (flat)","0"],["30°","0.50 mg"],["60°","0.87 mg"],["90° (vertical)","mg"]],
   why:"The part along the slope is mg sinθ: sin 0° = 0, sin 30° = 0.50, sin 60° = 0.87, sin 90° = 1."},
  /* 8.0 kg, 25°: N = 78.4 cos25 = 71.1 N */
  {t:"spot",q:"A student analyses an 8.0 kg block on a 25° ramp. Which line first goes wrong?",lines:["Axes along and perpendicular to the slope.","Perpendicular: N = mg = 78.4 N.","Along the slope: mg sin 25° = 33.1 N."],bad:1,
   why:"Perpendicular to the slope, N balances mg cos 25° = 71.1 N, not the whole weight. The along-slope line is right."}
 ]},

{id:"p1-app-3",lv:3,title:"Connected objects and pulleys",demo:"ph-atwood",eqs:["p1-app","p1-nl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"An elevator car hangs from a cable that runs over a wheel to a heavy counterweight."},
      {t:"p",x:"Objects tied together share one acceleration, and that makes them [[easier]] to solve than they look."}]},
  /* 1 · rules · no interaction */
  {p:[{t:"p",x:"Two rules, for a taut string that doesn't stretch:"},
      [{t:"pc",l:"Same acceleration",c:"both ends move together",v:"one a"},{t:"pc",l:"Same tension",c:"light string, frictionless pulley",v:"one T"}],
      {t:"p",x:"A light string is one whose mass is small enough to ignore."}]},
  /* 2 · system approach, Atwood. (5.0 − 3.0)(9.8)/8.0 = 2.45 m/s² */
  {p:[{t:"p",x:"In an **Atwood machine**, masses of 3.0 kg and 5.0 kg hang over a pulley. Treat both as one system, in which the weight difference accelerates the total mass."},
      {t:"eq",eq:"a = Δm·g / (m_1+m_2)",cap:"Δm = m_2 − m_1 · light string, frictionless pulley"},
      {t:"step",f:"a = 2.0 × 9.8 / 8.0",v:"2.45",u:"m/s²",fin:1}]},
  /* 3 · tension · Guess. 3.0(9.8 + 2.45) = 36.8 N; check 5.0(9.8 − 2.45) = 36.8 N */
  {p:[{t:"p",x:"For the tension, use one block's free-body diagram. The 3.0 kg block accelerates up:"},
      {t:"step",f:"T = 3.0 (9.8 + 2.45)",v:"36.8",u:"N"},
      {t:"take",x:"Check with the 5.0 kg block: 5.0(9.8 − 2.45) = 36.8 N. T sits between the two weights (29.4 N and 49.0 N)."}],
   g:{at:1,q:"Compared with the 5.0 kg block's weight (49.0 N), the tension is…",o:[
    ["less",1,"If T equalled its weight, the 5.0 kg block wouldn't accelerate down."],
    ["equal",0,"That would balance the heavy block, so it couldn't speed up downward."]]}},
  /* 4 · cart on table · Fill "both". 9.8/5.0 = 1.96; T = 4.0 × 1.96 = 7.84 N */
  {p:[{t:"p",x:"A 4.0 kg cart on a frictionless table is pulled by a 1.0 kg block hanging over the edge."},
      {t:"p",x:"The hanging weight, 9.8 N, has to speed up [[both]] masses."},
      {t:"step",f:"a = 9.8 / (4.0 + 1.0)",v:"1.96",u:"m/s²"},
      {t:"step",f:"T = 4.0 × 1.96",v:"7.84",u:"N",fin:1}]},
  /* 5 · limits · no interaction */
  {p:[[{t:"pc",l:"Equal masses",c:"weights balance",v:"a = 0, T = mg"},{t:"pc",l:"m₂ much heavier",c:"m₁ hardly matters",v:"a close to g"}],
      {t:"take",x:"Equal masses can still be moving, at a [[constant]] speed. The net force is zero, not the velocity."}]}
 ],
 qs:[
  /* 9.8/5 = 1.96 */
  {t:"fill",q:"An Atwood machine holds 2.0 kg and 3.0 kg masses over a light, frictionless pulley. What is the acceleration?",a:1.96,tol:0.02,unit:"m/s²",
   why:"a = (3.0 − 2.0) × 9.8 / (2.0 + 3.0) = 1.96 m/s². 9.8 divides by the 1.0 kg difference instead of the total."},
  /* 2.0 × 11.76 = 23.5 */
  {t:"fill",q:"Same machine (2.0 kg and 3.0 kg, a = 1.96 m/s²). What is the tension in the string?",a:23.52,tol:0.02,unit:"N",
   why:"For the 2.0 kg block (accelerating up): T − 19.6 = 2.0 × 1.96, so T = 23.5 N. Check: 3.0(9.8 − 1.96) = 23.5 N."},
  {t:"mc",q:"A block hangs from a string and accelerates downward. How does the string's tension compare with the block's weight?",ans:"Less than the weight",wrong:["Equal to the weight","More than the weight","Zero"],
   why:"Accelerating down means the net force points down: mg − T = ma > 0, so T < mg. T = mg only with no acceleration; T = 0 only in free fall."},
  /* 2.0 × 9.8/8.0 = 2.45 */
  {t:"fill",q:"A 6.0 kg cart on a frictionless table is pulled by a 2.0 kg block hanging over a pulley. What is the acceleration?",a:2.45,tol:0.02,unit:"m/s²",
   why:"a = 2.0 × 9.8 / (6.0 + 2.0) = 2.45 m/s². 3.27 divides by the cart alone; 9.8 forgets the cart."},
  {t:"fill",q:"Same setup (6.0 kg cart, a = 2.45 m/s²). What is the tension in the string?",a:14.7,tol:0.02,unit:"N",
   why:"The string is the only horizontal force on the cart: T = 6.0 × 2.45 = 14.7 N, less than the hanging block's 19.6 N weight."},
  {t:"mc",q:"An Atwood machine has two equal masses. You give one a push so they start moving. What happens next?",ans:"They keep moving at a constant speed",wrong:["They slow down and stop","The lower one speeds up","They swing back to where they started"],
   why:"Equal weights balance, so the net force is zero and the velocity stays constant (first law). Zero acceleration doesn't mean zero velocity."},
  {t:"mc",q:"In an Atwood machine, both masses are doubled (say 2 kg and 3 kg become 4 kg and 6 kg). What happens to the acceleration?",ans:"It stays the same",wrong:["It doubles","It halves","It quadruples"],
   why:"a = (m₂ − m₁)g/(m₁ + m₂): the top and bottom both double, so a is unchanged. (The tension does double.)"},
  /* (5,5) → 0; (4,6) → 1.96; (2,6) → 4.90; (1,9) → 7.84 */
  {t:"order",q:"Rank these Atwood machines by acceleration, smallest first.",items:["5 kg and 5 kg","4 kg and 6 kg","2 kg and 6 kg","1 kg and 9 kg"],
   why:"a = (difference/total) × g: 0, 0.2g = 1.96, 0.5g = 4.90 and 0.8g = 7.84 m/s². What matters is the difference as a fraction of the total."},
  {t:"match",q:"An Atwood machine holds 3.0 kg and 5.0 kg. Match each quantity to its value.",pairs:[["acceleration","2.45 m/s²"],["tension","36.8 N"],["weight of the 5.0 kg block","49.0 N"],["weight of the 3.0 kg block","29.4 N"]],
   why:"a = 2.0 × 9.8/8.0 = 2.45 m/s²; T = 3.0(9.8 + 2.45) = 36.8 N, between the two weights 29.4 N and 49.0 N."},
  /* 4.0 kg cart + 1.0 kg hanging: a = 1.96, T = 7.84 */
  {t:"spot",q:"A 4.0 kg cart on a frictionless table is pulled by a hanging 1.0 kg block. Which line first goes wrong?",lines:["The hanging block's weight is 9.8 N.","The tension is 9.8 N, the hanging block's weight.","Cart: a = 9.8 / 4.0 = 2.45 m/s²."],bad:1,
   why:"The hanging block accelerates down, so T is less than its weight. The whole system gives a = 9.8/5.0 = 1.96 m/s², and then T = 4.0 × 1.96 = 7.84 N."}
 ]},

{id:"p1-app-4",lv:3,title:"Springs and drag",demo:"ph-drag",eqs:["p1-app"],
 rc:[
  /* 0 · hook. 80 kg, c = 0.25 kg/m → √(784/0.25) = 56 m/s ≈ 200 km/h */
  {p:[{t:"p",x:"A skydiver jumps and speeds up. Within about 15 seconds the speed [[levels off]] near 56 m/s (about 200 km/h) and stays there all the way down."},
      {t:"p",x:"Two forces that change as things move explain it: springs and air drag."}]},
  /* 1 · Hooke's law · Fill "twice the" */
  {p:[{t:"vars",lab:"First, the symbols",vars:[["k","spring constant: stiffness, in N/m"],["x","stretch or squeeze from the natural length, in m"]]},
      {t:"eq",eq:"F = −k x",cap:"ideal spring, not stretched past its limit · minus: it pulls back"},
      {t:"p",x:"Stretch it twice as far and the force [[doubles]]."}]},
  /* 2 · worked. 0.50 × 9.8 = 4.90 N; 4.90/40 = 0.1225 m = 12.3 cm */
  {p:[{t:"p",x:"Hang a 0.50 kg mass from a spring with $k$ = 40 N/m. It stops where the spring force equals the weight."},
      {t:"step",f:"k x = m g = 0.50 × 9.8",v:"4.90",u:"N"},
      {t:"step",f:"x = 4.90 / 40",v:"0.123",u:"m",fin:1},
      {t:"rel",x:"About 12 cm. A 1.0 kg mass would stretch it [[twice as far]]."}]},
  /* 3 · drag ∝ v² · Guess */
  {p:[{t:"p",x:"Air pushes back on anything moving through it, and harder the faster it goes. At everyday speeds, drag ≈ $c v^2$."},
      {t:"tbl",head:["Speed","Drag"],rows:[["× 2","× 4"],["× 3","× 9"]],hi:[0,1]},
      {t:"take",x:"That's why a car at 120 km/h faces about 1.8 times the drag it does at 90 km/h."}],
   g:{at:1,q:"The skydiver's speed doubles. The drag force…",o:[
    ["is 4 times bigger",1,"Drag ∝ v², and 2² = 4."],
    ["doubles",0,"That would be true if drag were proportional to v. At these speeds it goes as v²."]]}},
  /* 4 · terminal speed · Guess. √(80 × 9.8/0.25) = 56 m/s */
  {p:[{t:"p",x:"As the skydiver speeds up, drag grows until it equals the weight, at the **terminal speed**."},
      {t:"eq",eq:"v_t = √{m g / c}",cap:"drag = c v², terminal when c v² = m g"},
      {t:"vt",l:"80 kg, c = 0.25 kg/m",v:"v_t = 56",u:"m/s"}],
   g:{at:1,q:"At terminal speed, what is the net force on the skydiver?",o:[
    ["Zero",1,"Drag balances weight, so there's no acceleration: the speed stays constant."],
    ["Their weight, downward",0,"Gravity still acts, but drag now cancels it. The skydiver is still falling, at a constant speed."]]}},
  /* 5 · body position. c = 0.06: √(784/0.06) = 114 m/s */
  {p:[[{t:"pc",l:"Spread out",c:"c = 0.25 kg/m",v:"56 m/s"},{t:"pc",l:"Head down",c:"c = 0.06 kg/m",v:"114 m/s"}],
      {t:"take",x:"Less drag for each speed means a [[higher]] terminal speed. A parachute does the opposite: its huge c gives a low terminal speed and a gentle landing."}]}
 ],
 qs:[
  /* 200 × 0.15 = 30 */
  {t:"fill",q:"A spring with k = 200 N/m is stretched 0.15 m. How hard does it pull back?",a:30,tol:0.02,unit:"N",
   why:"F = kx = 200 × 0.15 = 30 N. 1333 N divides instead of multiplying."},
  /* 19.6/98 = 0.20 */
  {t:"fill",q:"A 2.0 kg mass hangs at rest from a spring with k = 98 N/m. How far is the spring stretched?",a:0.2,tol:0.02,unit:"m",
   why:"kx = mg → x = 2.0 × 9.8 / 98 = 0.20 m. 0.020 m forgets g."},
  {t:"mc",q:"You stretch a spring twice as far. What happens to the force it exerts?",ans:"It doubles",wrong:["It stays the same","It quadruples","It halves"],
   why:"Hooke's law F = kx is proportional: double x, double F. (Drag is different: it goes as the square of speed.)"},
  {t:"mc",q:"A skydiver has reached terminal speed. What is the net force on them?",ans:"Zero",wrong:["Their weight, downward","The drag, upward","Slightly downward, so they keep falling"],
   why:"At terminal speed drag equals weight, so the net force is zero and the velocity stays constant. Falling at a constant speed needs no net force (first law)."},
  {t:"mc",q:"A car's speed doubles from 15 m/s to 30 m/s. Roughly how does the air drag change?",ans:"It becomes about 4 times bigger",wrong:["It doubles","It stays the same","It becomes 8 times bigger"],
   why:"Drag ≈ cv², so doubling v multiplies drag by 2² = 4. Doubling is the linear guess; ×8 would be v³."},
  /* √(70 × 9.8/0.20) = 58.6 */
  {t:"fill",q:"A 70 kg skydiver has a drag constant c = 0.20 kg/m (drag = cv²). What is the terminal speed?",a:58.6,tol:0.02,unit:"m/s",
   why:"v = √(mg/c) = √(686/0.20) = √3430 = 58.6 m/s. 3430 forgets the square root."},
  /* vt = 56: 56 tanh(9.8t/56) */
  {t:"mc",q:"The graph shows a skydiver's speed. What is the net force on them at t = 25 s?",ans:"About zero",wrong:["Their full weight, downward","About half their weight","Upward, slowing them down"],
   fig:{cap:"Speed of a falling skydiver.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,30],yr:[0,70],xs:5,ys:20,h:150,lines:[{fn:"56*Math.tanh(9.8*x/56)",from:0,to:30},{pts:[[0,56],[30,56]],c:"orange",dash:true,l:"56 m/s",lat:[22,56]}],vl:[25]}},
   why:"At 25 s the curve is flat: the speed isn't changing, so a = 0 and the net force is zero (drag = weight). The full weight acts as the net force only at t = 0, when v = 0 and there's no drag."},
  /* (60, 0.25) 48.5; (80, 0.25) 56.0; (80, 0.06) 114; (100, 0.05) 140 */
  {t:"order",q:"Rank these skydivers by terminal speed, slowest first.",items:["60 kg, c = 0.25 kg/m","80 kg, c = 0.25 kg/m","80 kg, c = 0.06 kg/m","100 kg, c = 0.05 kg/m"],
   why:"v = √(mg/c): 48.5, 56.0, 114 and 140 m/s. More mass or less drag per speed means a faster terminal speed."},
  {t:"match",q:"Match each spring to the force it exerts.",pairs:[["k = 100 N/m, stretched 0.10 m","10 N"],["k = 100 N/m, stretched 0.20 m","20 N"],["k = 50 N/m, stretched 0.10 m","5 N"],["k = 300 N/m, stretched 0.10 m","30 N"]],
   why:"F = kx each time: 100 × 0.10, 100 × 0.20, 50 × 0.10 and 300 × 0.10."},
  {t:"spot",q:"A student explains terminal speed. Which line first goes wrong?",lines:["Drag grows as the skydiver speeds up.","When drag equals weight, the net force is zero.","So at terminal speed the skydiver stops moving."],bad:2,
   why:"Zero net force means zero acceleration, not zero velocity. The skydiver keeps falling at a constant speed."}
 ]}
]);
