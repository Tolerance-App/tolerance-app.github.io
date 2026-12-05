/* Physics 1 · Momentum and collisions (unit "mom"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-momentum.js. g = 9.8 m/s².
   p1-mom-1  6 cards (G 1, F 1)  demo ph-impulse
   p1-mom-2  6 cards (G 1, F 1)  demo ph-carts (figure: spring apart)
   p1-mom-3  6 cards (G 1, F 1)  demo ph-carts
   p1-mom-4  6 cards (G 1, F 1)  demo ph-carts (figure: elastic)
   p1-mom-5  6 cards (G 1, F 1)  demo ph-com
   Calculus-only p1c-mom-1..3 are not written yet. */
PH.unit({course:"p1",section:"Energy and momentum",branch:"Momentum and collisions",ready:true,
 eqb:{"p1-mom":["Momentum",[
 ["Momentum","p = m·v","p momentum (kg·m/s), m mass (kg), v velocity (m/s); a vector, same direction as v"],
 ["Impulse","J = F·t","J impulse (N·s), F average force (N), t time the force acts (s); J equals the change in momentum"],
 ["Total momentum (two objects)","p = m1·v1 + m2·v2","p total momentum (kg·m/s), m1, m2 masses (kg), v1, v2 velocities (m/s); the same before and after when no net outside force acts"],
 ["Sticking together","v = (m1·v1 + m2·v2)/(m1 + m2)","v shared velocity after (m/s), m1, m2 masses (kg), v1, v2 velocities before (m/s)"],
 ["Elastic, target at rest: projectile after","u1 = (m1 − m2)·v1/(m1 + m2)","u1 velocity of the moving object after (m/s), m1 its mass, m2 the target's mass (kg), v1 its velocity before"],
 ["Elastic, target at rest: target after","u2 = 2·m1·v1/(m1 + m2)","u2 target's velocity after (m/s), m1 moving object's mass, m2 target's mass (kg), v1 velocity before (m/s)"],
 ["Centre of mass (two objects)","x = (m1·x1 + m2·x2)/(m1 + m2)","x centre of mass position (m), m1, m2 masses (kg), x1, x2 positions (m)"]]]}},[
{id:"p1-mom-1",lv:1,title:"Momentum and impulse",demo:"ph-impulse",eqs:["p1-mom"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Jump off a wall onto concrete and it hurts. Jump onto a gym mat from the same height and it doesn't."},
      {t:"p",x:"You land at the same speed both times. What differs is how long it takes you to stop."}]},
  /* 1 · momentum. 1500 × 20 = 30,000; 0.15 × 40 = 6.0 */
  {p:[{t:"eq",eq:"p = m v",cap:"momentum, in kg·m/s · a vector, along v"},
      {t:"tbl",head:["Object","Momentum"],rows:[["1500 kg car at 20 m/s","30,000 kg·m/s"],["0.15 kg ball at 40 m/s","6.0 kg·m/s"]]},
      {t:"p",x:"Momentum measures how hard something is to stop."}]},
  /* 2 · Guess. truck 2000 vs bullet 4 */
  {p:[{t:"p",x:"A 2000 kg truck rolls at 1.0 m/s. A 10 g bullet flies at 400 m/s."},
      {t:"take",x:"Truck: 2000 kg·m/s. Bullet: 0.010 × 400 = 4.0 kg·m/s. Mass counts as much as speed."}],
   g:{at:1,q:"Which has more momentum?",o:[
    ["The truck",1,"2000 × 1.0 = 2000 kg·m/s, 500 times the bullet's."],
    ["The bullet",0,"Its speed is huge, but its mass is tiny: only 4.0 kg·m/s."]]}},
  /* 3 · impulse · Fill "longer" */
  {p:[{t:"eq",eq:"F Δt = Δp",cap:"impulse: average force × time = change in momentum"},
      {t:"p",x:"To stop, your momentum must drop to zero, a fixed Δp. Make the stop take [[longer]] and the force gets smaller."}]},
  /* 4 · airbag. 70 × 15 = 1050; /0.10 = 10.5 kN; /0.010 = 105 kN */
  {p:[{t:"p",x:"A 70 kg passenger at 15 m/s must lose 1050 kg·m/s in a crash."},
      [{t:"pc",l:"Airbag",c:"Δt = 0.10 s",v:"10.5 kN"},{t:"pc",l:"Dashboard",c:"Δt = 0.010 s",v:"105 kN",warn:1}],
      {t:"take",x:"Same impulse, ten times the time, a tenth of the force. Crumple zones and bent knees work the same way."}]},
  /* 5 · p vs KE */
  {p:[{t:"p",x:"Momentum and kinetic energy are different things:"},
      {t:"tbl",head:["","1 kg at 2 m/s","2 kg at 1 m/s"],rows:[["momentum mv","2 kg·m/s","2 kg·m/s"],["KE ½mv²","2 J","1 J"]]},
      {t:"take",x:"Same momentum, different energy. Momentum has a direction; energy doesn't."}]}
 ],
 qs:[
  {t:"fill",q:"A 57 g tennis ball is served at 50 m/s. What is its momentum?",a:2.85,tol:0.02,unit:"kg·m/s",
   why:"p = mv = 0.057 × 50 = 2.85 kg·m/s. 2850 forgets to change grams to kilograms."},
  /* 0.45 × 25/0.010 = 1125 */
  {t:"fill",q:"A 0.45 kg football is kicked from rest to 25 m/s. The boot touches it for 0.010 s. What is the average force on the ball?",a:1125,tol:0.02,unit:"N",
   why:"Δp = 0.45 × 25 = 11.25 kg·m/s, so F = Δp/Δt = 11.25/0.010 = 1125 N."},
  {t:"mc",q:"Why does an airbag reduce injuries in a crash?",ans:"It makes the stop take longer, so the force is smaller",wrong:["It reduces the passenger's change in momentum","It absorbs the passenger's momentum so none is left","It makes the passenger's mass smaller"],
   why:"The passenger still goes from moving to stopped, the same Δp. Spreading it over more time lowers the force: F = Δp/Δt."},
  /* 0.50 × (6 + 4) = 5.0 */
  {t:"fill",q:"A 0.50 kg ball hits a wall at 6.0 m/s and bounces straight back at 4.0 m/s. What is the size of its change in momentum?",a:5,tol:0.02,unit:"kg·m/s",
   why:"Take toward the wall as +: p goes from +3.0 to −2.0 kg·m/s, a change of 5.0. 1.0 forgets that the direction reversed."},
  {t:"mc",q:"A 1 kg cart and a 4 kg cart have the same momentum. How do their kinetic energies compare?",ans:"The 1 kg cart has 4 times the KE",wrong:["They're equal","The 4 kg cart has 4 times the KE","The 1 kg cart has twice the KE"],
   why:"Same mv means the 1 kg cart is 4 times faster. KE = ½mv² = p²/(2m), so the lighter one has 4 times the KE."},
  {t:"fill",q:"A hockey stick gives a 0.40 kg puck at rest an impulse of 2.0 N·s. How fast does the puck move off?",a:5,tol:0.02,unit:"m/s",
   why:"Impulse = Δp = mv, so v = 2.0/0.40 = 5.0 m/s. 0.80 m/s multiplies instead of dividing."},
  {t:"mc",q:"The same egg is dropped from the same height onto a pillow and onto a hard floor. Compared with the floor, the pillow gives…",ans:"the same impulse over a longer time, so a smaller force",wrong:["a smaller impulse","a bigger impulse over a longer time","the same force for a longer time"],
   why:"The egg goes from the same speed to rest either way, so Δp is the same. The pillow stretches the time, so the force is smaller."},
  {t:"order",q:"Rank by momentum, least first.",items:["a 10 g bullet at 400 m/s","a 145 g baseball at 40 m/s","a 70 kg runner at 8.0 m/s","a 1000 kg car rolling at 1.0 m/s"],
   why:"mv: 4.0, 5.8, 560 and 1000 kg·m/s."},
  {t:"match",q:"Match each quantity to its unit.",pairs:[["momentum","kg·m/s"],["impulse","N·s"],["force","N"],["kinetic energy","J"]],
   why:"kg·m/s and N·s are the same unit in disguise (1 N = 1 kg·m/s²), which is why impulse equals a change in momentum."},
  {t:"spot",q:"A 0.50 kg ball hits a wall at 6.0 m/s and bounces straight back at 6.0 m/s. Which line first goes wrong?",lines:["Momentum before = 0.50 × 6.0 = 3.0 kg·m/s toward the wall.","Momentum after = 3.0 kg·m/s, the same as before.","So Δp = 0 and the wall gives no impulse."],bad:1,
   why:"After, it's 3.0 kg·m/s away from the wall: −3.0 if toward the wall is +. Δp = −6.0 kg·m/s, so the wall gives a 6.0 N·s impulse."}
 ]},

{id:"p1-mom-2",lv:2,title:"Conservation of momentum",demo:"ph-carts",eqs:["p1-mom"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Two skaters stand still on ice, then push off each other. Both slide away, in opposite directions."},
      {t:"p",x:"Neither could have moved without the other pushing back."}]},
  /* 1 · law · Fill "outside" */
  {p:[{t:"eq",eq:"Σp_{before} = Σp_{after}",cap:"Σp = m₁v₁ + m₂v₂ + …"},
      {t:"p",x:"The total momentum of a system stays the same as long as no net [[outside]] force acts on it. Forces between the objects cancel in pairs (third law)."}]},
  /* 2 · skaters · Guess. 50 kg and 75 kg */
  {p:[{t:"p",x:"A 50 kg and a 75 kg skater push apart from rest. Total momentum before: zero. So after, 50 $v_A$ = 75 $v_B$ in opposite directions."},
      {t:"take",x:"Equal and opposite momentum: the lighter skater moves 1.5 times faster."}],
   g:{at:1,q:"Who slides away faster?",o:[
    ["The 50 kg skater",1,"Equal momentum each way, so the smaller mass gets the bigger speed."],
    ["The 75 kg skater",0,"Their momenta are equal and opposite. For the same mv, the heavier one moves slower."]]}},
  /* 3 · recoil. 0.010 × 400/4.0 = 1.0 */
  {p:[{t:"p",x:"A 4.0 kg rifle fires a 10 g bullet at 400 m/s. Momentum was zero before, so the rifle must carry the opposite momentum:"},
      {t:"step",f:"4.0 u = 0.010 × 400",v:"1.0",u:"m/s",fin:1},
      {t:"take",x:"That's the kick into your shoulder."}]},
  /* 4 · each object's momentum changes */
  {p:[[{t:"pc",l:"Each object",c:"pushed by the other",v:"momentum changes"},{t:"pc",l:"The system",c:"pushes cancel",v:"total stays put"}],
      {t:"p",x:"Conservation is about the total, never one object alone."}]},
  /* 5 · rockets */
  {p:[{t:"p",x:"A rocket in space has nothing to push against. It throws hot gas backward at high speed; the gas carries backward momentum, so the rocket gains the same amount forward."},
      {t:"take",x:"Same physics as the rifle, done continuously."}]}
 ],
 figs:{2:{cap:"Spring apart: 1 kg and 3 kg carts. The total momentum stays zero, but each cart's changes.",demo:"ph-carts",v:{ty:2,m1:1,m2:3,v1:0,v2:0,t:.6}}},
 qs:[
  /* 40 × 3.0/60 = 2.0 */
  {t:"fill",q:"A 60 kg skater and a 40 kg skater push off each other from rest. The 40 kg skater moves off at 3.0 m/s. How fast does the 60 kg skater move?",a:2,tol:0.02,unit:"m/s",
   why:"Total momentum stays zero: 60u = 40 × 3.0 = 120, so u = 2.0 m/s the other way. 4.5 m/s swaps the masses."},
  /* 5.0 × 150/500 = 1.5 */
  {t:"fill",q:"A 500 kg cannon fires a 5.0 kg ball at 150 m/s. How fast does the cannon recoil?",a:1.5,tol:0.02,unit:"m/s",
   why:"500u = 5.0 × 150 = 750 kg·m/s, so u = 1.5 m/s backward."},
  {t:"mc",q:"When is the total momentum of a system conserved?",ans:"When no net outside force acts on it",wrong:["Only in elastic collisions","Only when everything is at rest","When kinetic energy is conserved"],
   why:"Internal forces come in equal and opposite pairs and cancel. Only an outside force can change the total."},
  {t:"mc",q:"Two skaters at rest push apart. What is their total momentum afterward?",ans:"Zero",wrong:["The lighter skater's momentum","Twice either skater's momentum","It depends on how hard they pushed"],
   why:"It was zero before and no outside force acts, so it's still zero: their momenta are equal and opposite."},
  /* 2.0 × 9.0/90 = 0.20 */
  {t:"fill",q:"A 90 kg astronaut (with suit), at rest in space, throws a 2.0 kg wrench at 9.0 m/s. How fast does she drift the other way?",a:0.2,tol:0.02,unit:"m/s",
   why:"90u = 2.0 × 9.0 = 18, so u = 0.20 m/s. Slow, but it's how she could get back to the station."},
  {t:"mc",q:"How does a rocket speed up in empty space, with nothing to push against?",ans:"It pushes exhaust gas backward, and the gas pushes it forward",wrong:["The exhaust pushes against the air behind it","It can't speed up in empty space","Gravity pulls it along"],
   why:"The gas gets backward momentum and the rocket gets the same forward momentum. No air or ground is needed."},
  /* 0.40 × 1.5/0.20 = 3.0 */
  {t:"fill",q:"A 0.20 kg cart and a 0.40 kg cart are held together with a squeezed spring, then released. The 0.40 kg cart moves at 1.5 m/s. How fast does the 0.20 kg cart move?",a:3,tol:0.02,unit:"m/s",
   why:"0.20u = 0.40 × 1.5 = 0.60, so u = 3.0 m/s in the opposite direction."},
  {t:"order",q:"Rank by recoil speed, slowest first.",items:["a 60 kg skater throwing a 3.0 kg ball at 10 m/s","a 5.0 kg rifle firing a 10 g bullet at 400 m/s","a 0.50 kg toy launcher firing a 50 g dart at 12 m/s","a 2.0 kg pistol firing an 8.0 g bullet at 350 m/s"],
   why:"Recoil speed = (small mass × speed) ÷ big mass: 0.50, 0.80, 1.2 and 1.4 m/s."},
  {t:"match",q:"Match each event to the two things that get equal and opposite momentum.",pairs:[["a gun firing","the bullet and the gun"],["a rocket in space","the rocket and its exhaust"],["a swimmer pushing off the pool wall","the swimmer and the Earth"],["skaters pushing apart","the two skaters"]],
   why:"Momentum is always shared in equal and opposite amounts by whatever pushes on what. The wall is fixed to Earth, so Earth takes the swimmer's opposite momentum, far too little to notice."},
  {t:"spot",q:"A student analyses two skaters pushing apart. Which line first goes wrong?",lines:["A 50 kg and a 75 kg skater stand still on ice.","Their total momentum before is zero.","Each skater's momentum is conserved, so both stay still."],bad:2,
   why:"Only the total is conserved. Each skater's momentum changes; they become equal and opposite, adding to zero."}
 ]},

{id:"p1-mom-3",lv:2,title:"Inelastic collisions",demo:"ph-carts",eqs:["p1-mom"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"In a crash test, two cars crumple and lock together. Work out their speed afterward and you know how violent the crash was."},
      {t:"p",x:"Momentum is the tool, because it survives every collision."}]},
  /* 1 · stick together. 1.0 × 2.0/2.0 = 1.0 */
  {p:[{t:"eq",eq:"v = Σp / (m_1+m_2)",cap:"perfectly inelastic: they stick"},
      {t:"step",f:"1.0 kg at 2.0 m/s hits 1.0 kg at rest: v = 2.0 / 2.0",v:"1.0",u:"m/s",fin:1}]},
  /* 2 · KE lost · Guess. 2.0 J → 1.0 J */
  {p:[{t:"p",x:"Back to the 1.0 kg cart at 2.0 m/s sticking to the 1.0 kg cart at rest."},
      {t:"tbl",head:["","Before","After"],rows:[["momentum","2.0 kg·m/s","2.0 kg·m/s"],["KE","2.0 J","1.0 J"]],hi:[1,2]},
      {t:"take",x:"Half the kinetic energy went into bending, heat and sound."}],
   g:{at:1,q:"Is kinetic energy conserved when the carts stick together?",o:[
    ["No: some of it is lost",1,"Momentum is conserved in every collision; KE only in elastic ones."],
    ["Yes: energy is always conserved",0,"Total energy is, but kinetic energy isn't: some becomes thermal energy and deformation."]]}},
  /* 3 · head-on with signs · Fill "direction". (500 − 320)/180 = 1.0 */
  {p:[{t:"p",x:"Pick a [[direction]] as positive and give velocities signs. A 100 kg player at 5.0 m/s tackles an 80 kg player running at 4.0 m/s the other way:"},
      {t:"step",f:"v = (100 × 5.0 − 80 × 4.0) / 180",v:"1.0",u:"m/s",fin:1},
      {t:"take",x:"Positive: they move off the way the 100 kg player was going."}]},
  /* 4 · where KE goes */
  {p:[{t:"p",x:"During the brief collision, the forces between the objects are huge compared with friction or gravity, so the outside forces barely matter."},
      {t:"take",x:"Momentum is conserved through the crash. KE is kept only if nothing crumples, heats up or makes noise: an elastic collision."}]},
  /* 5 · car crash. 1200 × 20/3000 = 8.0; KE 240 → 96 kJ */
  {p:[{t:"p",x:"A 1200 kg car at 20 m/s hits a stationary 1800 kg car, and they lock together."},
      {t:"step",f:"v = 1200 × 20 / 3000",v:"8.0",u:"m/s"},
      {t:"step",f:"KE: 240 kJ before, ½ × 3000 × 8.0² after",v:"96",u:"kJ",fin:1},
      {t:"take",x:"60% of the KE went into crumpling metal."}]}
 ],
 qs:[
  {t:"fill",q:"A 2.0 kg cart moving at 3.0 m/s hits a 1.0 kg cart at rest, and they stick. How fast do they move together?",a:2,tol:0.02,unit:"m/s",
   why:"(2.0 × 3.0)/(2.0 + 1.0) = 6.0/3.0 = 2.0 m/s. 3.0 m/s ignores the second cart's mass."},
  /* 9.0 − 6.0 = 3.0 */
  {t:"fill",q:"Same collision (2.0 kg at 3.0 m/s sticks to 1.0 kg at rest, moving off at 2.0 m/s). How much kinetic energy is lost?",a:3,tol:0.02,unit:"J",
   why:"Before: ½ × 2.0 × 3.0² = 9.0 J. After: ½ × 3.0 × 2.0² = 6.0 J. 3.0 J became heat, sound and deformation."},
  {t:"mc",q:"Two objects collide and stick together. What is conserved?",ans:"Momentum, but not kinetic energy",wrong:["Kinetic energy, but not momentum","Both momentum and kinetic energy","Neither"],
   why:"Momentum is conserved in every collision with no outside force. Objects that stick lose KE whenever they were moving relative to each other."},
  /* (400 − 300)/180 = 0.556 */
  {t:"fill",q:"An 80 kg player running east at 5.0 m/s tackles a 100 kg player running west at 3.0 m/s, and they hold on. What is their velocity just after (east positive)?",a:0.556,tol:0.02,unit:"m/s",
   why:"(80 × 5.0 − 100 × 3.0)/180 = 100/180 = +0.556 m/s, so east. 3.89 m/s forgets the minus sign for the westbound player."},
  /* 0.010 × 300/2.01 = 1.49 */
  {t:"fill",q:"A 10 g bullet at 300 m/s embeds in a 2.0 kg wooden block at rest on ice. How fast does the block move?",a:1.49,tol:0.02,unit:"m/s",
   why:"0.010 × 300 = (2.0 + 0.010)v, so v = 3.0/2.01 = 1.49 m/s."},
  {t:"mc",q:"Two identical cars at the same speed collide head-on and lock together. What happens just after?",ans:"They stop",wrong:["They keep moving at half speed","They bounce apart at the same speed","They move off the way the faster one was going"],
   why:"Equal and opposite momenta add to zero, so the wreck has zero momentum: it stops. All the KE goes into the crash."},
  /* (30,000 + 5000)/4000 = 8.75 */
  {t:"fill",q:"A 3000 kg truck at 10 m/s rear-ends a 1000 kg car moving the same way at 5.0 m/s, and they lock together. How fast do they move?",a:8.75,tol:0.02,unit:"m/s",
   why:"(3000 × 10 + 1000 × 5.0)/4000 = 35,000/4000 = 8.75 m/s."},
  {t:"order",q:"A moving cart hits a cart at rest and they stick. Rank by the fraction of KE lost, smallest first.",items:["3 kg hits 1 kg","1 kg hits 1 kg","1 kg hits 3 kg","1 kg hits 9 kg"],
   why:"The fraction lost is m₂/(m₁ + m₂): 25%, 50%, 75% and 90%. Hitting something heavy and sticking wastes most of the energy."},
  {t:"match",q:"Match each kind of collision to what is conserved.",pairs:[["elastic","momentum and KE"],["perfectly inelastic","momentum; the objects stick together"],["explosion","momentum; KE increases"],["a dropped ball hitting soft clay","momentum; KE lost"]],
   why:"Momentum is conserved for the whole system whenever no outside force acts (for the clay, the system is the ball plus Earth). KE is kept only in elastic collisions; explosions release stored energy."},
  /* 2.0 × 4.0 = 8.0; v = 2.0 */
  {t:"spot",q:"A 2.0 kg cart at 4.0 m/s hits a 2.0 kg cart at rest, and they stick. Which line first goes wrong?",lines:["Momentum before = 2.0 × 4.0 = 8.0 kg·m/s.","After: 4.0v = 8.0, so v = 2.0 m/s.","KE before was 16 J, so KE after must also be 16 J."],bad:2,
   why:"KE isn't conserved when objects stick. KE after is ½ × 4.0 × 2.0² = 8.0 J: half was lost."}
 ]},

{id:"p1-mom-4",lv:3,title:"Elastic collisions",demo:"ph-carts",eqs:["p1-mom"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Pull back one ball of a Newton's cradle and let go. One ball flies out the other end, and the rest barely move."},
      {t:"p",x:"That's what happens when kinetic energy is kept as well as momentum."}]},
  /* 1 · formulas */
  {p:[{t:"p",x:"In an **elastic** collision both momentum and KE are conserved. For a target at rest:"},
      {t:"eq",eq:"u_1 = Δm v_1 / M",cap:"Δm = m₁ − m₂, M = m₁ + m₂ · the moving object after"},
      {t:"eq",eq:"u_2 = 2 m_1 v_1 / M",cap:"the target after"}]},
  /* 2 · equal masses · Guess */
  {p:[{t:"p",x:"A 1 kg cart at 2 m/s hits an identical cart at rest."},
      {t:"p",x:"With $m_1 = m_2$, Δm = 0: so $u_1 = 0$ and $u_2 = v_1$."},
      {t:"take",x:"Equal masses swap velocities. The cue ball stops dead and the target ball rolls off at its speed."}],
   g:{at:1,q:"The collision is elastic. What happens?",o:[
    ["The first stops; the second moves at 2 m/s",1,"Only this keeps both momentum (2 kg·m/s) and KE (2 J)."],
    ["Both move at 1 m/s",0,"That keeps momentum but halves the KE (1 J): that's the sticking case."]]}},
  /* 3 · light hits heavy. 1 kg at 3 hits 3 kg: u1 = −1.5, u2 = 1.5 */
  {p:[{t:"p",x:"A 1.0 kg cart at 3.0 m/s hits a 3.0 kg cart at rest:"},
      {t:"step",f:"u₁ = (1 − 3) × 3.0 / 4",v:"−1.5",u:"m/s"},
      {t:"step",f:"u₂ = 2 × 1 × 3.0 / 4",v:"1.5",u:"m/s",fin:1},
      {t:"take",x:"The light cart bounces back. Check KE: 4.5 J before, 1.125 + 3.375 = 4.5 J after."}]},
  /* 4 · heavy hits light · Fill "faster". 3 kg at 2 hits 1 kg: u1 = 1.0, u2 = 3.0 */
  {p:[{t:"p",x:"Swap them: a 3.0 kg cart at 2.0 m/s hits a 1.0 kg cart at rest. It slows to 1.0 m/s, and the light cart shoots off at 3.0 m/s, [[faster]] than the cart that hit it."},
      {t:"take",x:"A bowling ball barely slows while the pins fly."}]},
  /* 5 · real collisions */
  {p:[{t:"p",x:"In an elastic collision the objects separate as fast as they approached. Real collisions fall in between:"},
      [{t:"pc",l:"Nearly elastic",c:"billiard balls, steel spheres",v:"KE ≈ kept"},{t:"pc",l:"Very inelastic",c:"clay, car crashes",v:"KE lost"}]]}
 ],
 figs:{3:{cap:"Elastic: a 1 kg cart at 3 m/s hits a 3 kg cart at rest. Both bars match before and after.",demo:"ph-carts",v:{ty:1,m1:1,m2:3,v1:3,v2:0,t:.8}}},
 qs:[
  {t:"mc",q:"A moving billiard ball hits an identical ball at rest, head-on and elastically. What happens?",ans:"The first ball stops and the second moves off at its speed",wrong:["Both move forward at half the speed","The first bounces back and the second moves forward","They both stop"],
   why:"Equal masses swap velocities in an elastic head-on collision. That's the only result that keeps both momentum and KE."},
  {t:"fill",q:"A 2.0 kg cart at 4.0 m/s hits an identical cart at rest, elastically and head-on. How fast does the second cart move?",a:4,tol:0.02,unit:"m/s",
   why:"Equal masses swap velocities: the second cart takes all 4.0 m/s and the first stops. 2.0 m/s is the sticking case."},
  /* 1.0 kg at 6.0 hits 2.0 kg: u2 = 2 × 1 × 6/3 = 4.0 */
  {t:"fill",q:"A 1.0 kg cart at 6.0 m/s hits a 2.0 kg cart at rest, elastically. How fast does the 2.0 kg cart move off?",a:4,tol:0.02,unit:"m/s",
   why:"u₂ = 2m₁v₁/(m₁ + m₂) = 2 × 1.0 × 6.0/3.0 = 4.0 m/s."},
  /* u1 = (1 − 2) × 6/3 = −2.0 */
  {t:"fill",q:"Same collision (1.0 kg at 6.0 m/s hits 2.0 kg at rest, elastically). How fast does the 1.0 kg cart bounce back?",a:2,tol:0.02,unit:"m/s",
   why:"u₁ = (m₁ − m₂)v₁/(m₁ + m₂) = (1.0 − 2.0) × 6.0/3.0 = −2.0 m/s: 2.0 m/s backward. Check: momentum 6.0 = −2.0 + 2.0 × 4.0."},
  {t:"mc",q:"What is conserved in an elastic collision?",ans:"Both momentum and kinetic energy",wrong:["Only momentum","Only kinetic energy","Only the speed of each object"],
   why:"That's what 'elastic' means: no KE is turned into heat or deformation, and momentum is conserved as in every collision."},
  {t:"mc",q:"A ping-pong ball hits a bowling ball at rest, head-on and elastically. What happens to the ping-pong ball?",ans:"It bounces back at almost the same speed",wrong:["It stops dead","It carries on at almost the same speed","It sticks to the bowling ball"],
   why:"With m₂ much bigger than m₁, u₁ = (m₁ − m₂)v₁/(m₁ + m₂) ≈ −v₁. The bowling ball barely moves."},
  /* ½ × 2.0 × 4.0² = 16 J */
  {t:"fill",q:"Back to the 1.0 kg cart at 6.0 m/s hitting the 2.0 kg cart (which moves off at 4.0 m/s). How much KE does the 2.0 kg cart carry away?",a:16,tol:0.02,unit:"J",
   why:"½ × 2.0 × 4.0² = 16 J. The 1.0 kg cart keeps ½ × 1.0 × 2.0² = 2.0 J: 18 J total, the same as before."},
  {t:"order",q:"A cart at 2.0 m/s hits a cart at rest, elastically. Rank by the target's speed after, slowest first.",items:["1 kg hits 9 kg","1 kg hits 3 kg","1 kg hits 1 kg","3 kg hits 1 kg"],
   why:"u₂ = 2m₁v₁/(m₁ + m₂): 0.40, 1.0, 2.0 and 3.0 m/s. A heavy cart hitting a light one launches it fastest."},
  {t:"match",q:"In an elastic collision with a target at rest, match the masses to what the moving object does.",pairs:[["much lighter than the target","bounces back"],["equal to the target","stops"],["a bit heavier than the target","keeps going, slower"],["much heavier than the target","hardly slows down"]],
   why:"u₁ = (m₁ − m₂)v₁/(m₁ + m₂): negative when m₁ < m₂, zero when equal, positive and smaller when m₁ > m₂, close to v₁ when m₁ ≫ m₂."},
  {t:"spot",q:"A 1.0 kg cart at 3.0 m/s hits an identical cart at rest, elastically. Which line first goes wrong?",lines:["Momentum before = 3.0 kg·m/s.","KE before = ½ × 1.0 × 3.0² = 4.5 J.","They share the motion: both move at 1.5 m/s."],bad:2,
   why:"Both at 1.5 m/s keeps momentum but has only 2.25 J of KE. Elastic means KE stays 4.5 J, so the first stops and the second moves at 3.0 m/s."}
 ]},

{id:"p1-mom-5",lv:3,title:"Centre of mass and 2D collisions",demo:"ph-com",eqs:["p1-mom"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Throw a hammer spinning through the air. Its head and handle trace wild loops, but one point follows a smooth parabola."},
      {t:"p",x:"That point is the centre of mass."}]},
  /* 1 · formula · Fill "heavier". (2 × 0 + 6 × 4)/8 = 3.0 */
  {p:[{t:"eq",eq:"x_{cm} = Σ m x / M",cap:"M total mass · a mass-weighted average position"},
      {t:"step",f:"2.0 kg at 0, 6.0 kg at 4.0 m: 24 / 8.0",v:"3.0",u:"m",fin:1},
      {t:"p",x:"It sits closer to the [[heavier]] mass."}]},
  /* 2 · COM motion · Guess */
  {p:[{t:"p",x:"The centre of mass moves as if all the mass were there and all the outside forces acted on it. With no outside force, it moves at a constant velocity:"},
      {t:"eq",eq:"v_{cm} = p_{total} / M",cap:"M the total mass"}],
   g:{at:1,q:"A firework shell explodes at the top of its arc. What path does the centre of mass of all the pieces follow?",o:[
    ["The same parabola the shell was on",1,"The explosion's forces are internal. Only gravity acts from outside, so the centre of mass carries on as before (until pieces land)."],
    ["It stops and falls straight down",0,"The explosion can't change the total momentum, so the centre of mass keeps its sideways velocity."]]}},
  /* 3 · 2D */
  {p:[{t:"p",x:"Momentum is a vector, so in two dimensions it's conserved in each direction separately:"},
      {t:"eq",eq:"Σp_x before = Σp_x after",cap:"and the same for y"}]},
  /* 4 · glancing worked. A 0.50 kg at 4.0 east; after A 2.0 m/s at 60° left → B 3.46 m/s at 30° right */
  {p:[{t:"p",x:"Puck A (0.50 kg, 4.0 m/s east) glances off identical puck B at rest. A leaves at 2.0 m/s, 60° north of east. Per kilogram, momentum is just velocity:"},
      {t:"step",f:"B east: 4.0 − 2.0 cos 60°",v:"3.0",u:"m/s"},
      {t:"step",f:"B north: 0 − 2.0 sin 60°",v:"−1.73",u:"m/s"},
      {t:"take",x:"So B moves at 3.46 m/s, 30° south of east."}]},
  /* 5 · 90° rule */
  {p:[{t:"p",x:"A's path and B's path are 60° + 30° = 90° apart. That's no accident."},
      {t:"take",x:"When equal masses collide elastically and one starts at rest, they always leave at right angles, as long as the hit is glancing, not head-on. Pool players use it every game."}]}
 ],
 qs:[
  {t:"fill",q:"A 3.0 kg mass sits at x = 1.0 m and a 1.0 kg mass at x = 5.0 m. Where is their centre of mass?",a:2,tol:0.02,unit:"m",
   why:"x = (3.0 × 1.0 + 1.0 × 5.0)/4.0 = 8.0/4.0 = 2.0 m, closer to the heavier mass. 3.0 m is the plain midpoint."},
  /* 7.35e22 × 3.84e8/6.04e24 = 4670 km */
  {t:"fill",q:"Earth (5.97×10²⁴ kg) and the Moon (7.35×10²² kg) are 3.84×10⁵ km apart, centre to centre. How far from Earth's centre is their centre of mass, in km?",a:4670,tol:0.02,unit:"km",
   why:"x = m_Moon × d/(m_Earth + m_Moon) = 7.35×10²² × 3.84×10⁵ / 6.04×10²⁴ = 4670 km. That's inside Earth, whose radius is 6371 km."},
  {t:"mc",q:"A firework shell explodes into pieces at the top of its flight. Until the first piece lands, the centre of mass of the pieces…",ans:"keeps following the shell's original parabola",wrong:["stops and falls straight down","moves straight up","moves in a straight line at constant speed"],
   why:"The explosion forces are internal. Gravity, the only outside force, keeps acting, so the centre of mass follows the same parabola."},
  /* vx = 8.0, vy = 9.0 → 12.0 m/s */
  {t:"fill",q:"A 1000 kg car heading east at 20 m/s collides with a 1500 kg car heading north at 15 m/s, and they lock together. How fast is the wreck moving?",a:12.04,tol:0.02,unit:"m/s",
   why:"East: 20,000/2500 = 8.0 m/s. North: 22,500/2500 = 9.0 m/s. Speed = √(8.0² + 9.0²) = 12.0 m/s."},
  /* atan(9/8) = 48.4° */
  {t:"fill",q:"Same crash (wreck moving 8.0 m/s east and 9.0 m/s north). At what angle north of east does it slide?",a:48.4,tol:0.02,unit:"°",
   why:"tanθ = 9.0/8.0, so θ = 48.4° north of east. 41.6° is the angle from north instead."},
  {t:"mc",q:"A pool ball hits an identical ball at rest, off-centre. Assuming an elastic collision, how do their paths compare afterward?",ans:"They move apart at 90° to each other",wrong:["They move off together","They move apart at 45° to each other","The first ball always stops"],
   why:"Equal masses, one at rest, elastic, glancing: the two paths are always at right angles. (Head-on, the first ball stops.)"},
  /* 2 × 3/3 = 2.0 */
  {t:"fill",q:"A 2.0 kg cart moves at 3.0 m/s toward a 1.0 kg cart at rest. What is the velocity of their centre of mass?",a:2,tol:0.02,unit:"m/s",
   why:"v_cm = total momentum/total mass = 6.0/3.0 = 2.0 m/s, and it stays 2.0 m/s through any collision between them."},
  {t:"order",q:"A mass sits at x = 0 and another at x = 4 m. Rank by the position of their centre of mass, smallest first.",items:["3 kg at 0, 1 kg at 4 m","1 kg at 0, 1 kg at 4 m","1 kg at 0, 3 kg at 4 m","1 kg at 0, 9 kg at 4 m"],
   why:"x = 4 × m₂/(m₁ + m₂): 1.0, 2.0, 3.0 and 3.6 m. The centre of mass slides toward whichever end is heavier."},
  {t:"match",q:"Match each system to how its centre of mass moves.",pairs:[["a system at rest with no outside force","stays where it is"],["a puck sliding on frictionless ice","a straight line at constant speed"],["a spinning hammer thrown through the air","a parabola"],["a car braking","slows down"]],
   why:"Only outside forces move the centre of mass: none means rest or constant velocity, gravity alone means a parabola, and road friction slows the braking car."},
  {t:"spot",q:"A 60 kg person walks from one end of a 40 kg canoe to the other. The canoe floats on still water and starts at rest. Which line first goes wrong?",lines:["The person and the canoe start at rest.","Water drag is tiny, so no outside horizontal force acts.","So the canoe stays still as the person walks."],bad:2,
   why:"With no outside force the centre of mass stays still, so as the person moves one way the canoe slides the other way."}
 ]}
]);
