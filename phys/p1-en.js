/* Physics 1 · Work and energy (unit "en"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-energy.js. g = 9.8 m/s².
   p1-en-1  6 cards (G 1, F 1)  demo ph-work
   p1-en-2  6 cards (G 1, F 1)  demo ph-brake
   p1-en-3  6 cards (G 1, F 1)  demo ph-skate
   p1-en-4  6 cards (G 1, F 1)  demo ph-skate (friction on)
   p1-en-5  6 cards (G 1, F 1)  demo ph-power */
PH.unit({course:"p1",section:"Energy and momentum",branch:"Work and energy",ready:true,
 eqb:{"p1-en":["Work, energy, power",[
 ["Work","W = F·d·cos(θ)","W work (J), F force (N), d distance moved (m), θ angle between the force and the motion"],
 ["Kinetic energy","KE = ½·m·v²","KE kinetic energy (J), m mass (kg), v speed (m/s)"],
 ["Work–energy theorem","W = ½·m·v2² − ½·m·v1²","W net work on the object (J), m mass (kg), v1 starting speed, v2 final speed (m/s)"],
 ["Gravitational potential energy","PE = m·g·h","PE potential energy (J), m mass (kg), g = 9.8 m/s², h height above a chosen level (m); near Earth's surface"],
 ["Spring potential energy","PE = ½·k·x²","PE energy stored (J), k spring constant (N/m), x stretch or squeeze (m)"],
 ["Speed after a drop","v = √(2·g·h)","v speed (m/s), g = 9.8 m/s², h height dropped (m); from rest, no friction or air drag"],
 ["Stopping distance","d = v²/(2·μ·g)","d stopping distance (m), v starting speed (m/s), μ coefficient of friction, g = 9.8 m/s²; level road, wheels sliding"],
 ["Power","P = W/t","P power (W), W work or energy (J), t time (s)"],
 ["Power of a moving force","P = F·v","P power (W), F force along the motion (N), v speed (m/s)"]]]}},[
{id:"p1-en-1",lv:1,title:"Work",demo:"ph-work",eqs:["p1-en"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Hold a heavy bag still for a minute and your arms ache. In physics, though, you've done no work on the bag."},
      {t:"p",x:"Work means a force moving something along the direction it acts."}]},
  /* 1 · definition */
  {p:[{t:"eq",eq:"W = F d cos θ",cap:"constant force · θ between the force and the motion"},
      {t:"p",x:"Only the part of the force along the motion, $F$ cos θ, counts. Work is measured in **joules**: 1 J = 1 N·m."}]},
  /* 2 · worked. 40 × 15 × cos30° = 520 J */
  {p:[{t:"p",x:"You pull a suitcase 15 m with 40 N along a strap tilted 30° above the floor."},
      {t:"step",f:"W = 40 × 15 × cos 30°",v:"520",u:"J",fin:1},
      {t:"take",x:"Less than 40 × 15 = 600 J: part of your pull lifts on the handle instead of moving it along."}]},
  /* 3 · sign table · Fill "zero" */
  {p:[{t:"tbl",head:["Angle θ","Work"],rows:[["0° to 90°","positive"],["90°","zero"],["90° to 180°","negative"]],hi:[1,1]},
      {t:"p",x:"A force at right angles to the motion does [[zero]] work. Friction, pointing backward, does negative work."}]},
  /* 4 · carrying · Guess */
  {p:[{t:"p",x:"A waiter carries a tray across a room at a steady speed. They push up on it; it moves sideways."},
      {t:"take",x:"Up is at 90° to sideways, so the waiter's hold does no work on the tray."}],
   g:{at:1,q:"How much work does the waiter's upward push do on the tray?",o:[
    ["None",1,"The force is perpendicular to the motion: cos 90° = 0."],
    ["Force × distance walked",0,"That only works when the force points along the motion. Here it points up and the tray moves sideways."]]}},
  /* 5 · lifting. 2.0 × 9.8 × 1.5 = 29.4 J */
  {p:[{t:"p",x:"Lift a 2.0 kg bag 1.5 m at a steady speed. You push up with 19.6 N, the way it moves:"},
      {t:"step",f:"W = 19.6 × 1.5",v:"29.4",u:"J",fin:1},
      {t:"take",x:"Gravity points the other way and does −29.4 J. The net work is zero, and the speed doesn't change."}]}
 ],
 qs:[
  {t:"fill",q:"You push a cart 8.0 m along the floor with a steady 50 N horizontal force. How much work do you do?",a:400,tol:0.02,unit:"J",
   why:"Force and motion point the same way (θ = 0), so W = Fd = 50 × 8.0 = 400 J."},
  /* 60 × 12 × cos40 = 552 */
  {t:"fill",q:"You pull a sled 12 m with 60 N along a rope 40° above the horizontal. How much work do you do?",a:551.6,tol:0.02,unit:"J",
   why:"W = Fd cosθ = 60 × 12 × cos 40° = 552 J. 720 J ignores the angle; 463 J uses sin instead of cos."},
  {t:"mc",q:"A weightlifter holds a 100 kg barbell still above their head for 3 seconds. How much work do they do on it?",ans:"None",wrong:["980 J","2940 J","It depends on their height"],
   why:"Work needs movement along the force. The barbell doesn't move, so W = 0, even though their muscles tire."},
  {t:"mc",q:"A box slides across the floor and slows down. What sign is the work done on it by friction?",ans:"Negative",wrong:["Positive","Zero","It depends on the speed"],
   why:"Friction points opposite to the motion (θ = 180°, cos = −1), so its work is negative: it takes energy away."},
  /* 5.0 × 9.8 × 2.0 = 98 */
  {t:"fill",q:"How much work do you do lifting a 5.0 kg box 2.0 m straight up at a steady speed?",a:98,tol:0.02,unit:"J",
   why:"At steady speed you push up with mg = 49 N, along the motion: W = 49 × 2.0 = 98 J. 10 J forgets g."},
  {t:"mc",q:"A satellite moves in a circular orbit. How much work does gravity do on it over one lap?",ans:"None",wrong:["Positive work","Negative work","GMm/r"],
   why:"Gravity points to the centre, always at 90° to the motion, so it does no work and the speed stays constant."},
  {t:"fill",q:"A 30 N friction force acts on a box as it slides 4.0 m. What is the size of the work friction does?",a:120,tol:0.02,unit:"J",
   why:"|W| = 30 × 4.0 = 120 J. The work is negative because friction acts backward, so the box loses 120 J."},
  {t:"order",q:"Rank by the work done, least first.",items:["20 N at 90° to the motion, over 5 m","20 N at 60° to the motion, over 5 m","10 N along the motion, over 10 m","40 N at 30° to the motion, over 5 m"],
   why:"W = Fd cosθ: 0, 50, 100 and 173 J."},
  {t:"match",q:"Match each angle between force and motion to the work done.",pairs:[["0°","Fd, the most possible"],["60°","half of Fd"],["90°","zero"],["180°","−Fd"]],
   why:"cos 0° = 1, cos 60° = 0.5, cos 90° = 0, cos 180° = −1."},
  {t:"spot",q:"A waiter carries a 3.0 kg tray 10 m across a room at a steady speed. Which line first goes wrong?",lines:["The waiter pushes up on the tray with 29.4 N.","The tray moves 10 m sideways.","So the waiter does 29.4 × 10 = 294 J of work on the tray."],bad:2,
   why:"The push is up and the motion is sideways, at 90°, so the waiter's push does no work on the tray: W = 0."}
 ]},

{id:"p1-en-2",lv:2,title:"Kinetic energy and the work–energy theorem",demo:"ph-brake",eqs:["p1-en"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Drive at twice the speed and your car needs about four times the distance to stop, not twice."},
      {t:"p",x:"The reason is in how energy depends on speed."}]},
  /* 1 · KE. ½ × 1200 × 20² = 240 kJ */
  {p:[{t:"eq",eq:"KE = ½ m v^2",cap:"kinetic energy, in joules"},
      {t:"step",f:"1200 kg car at 20 m/s: ½ × 1200 × 20²",v:"240,000",u:"J",fin:1},
      {t:"take",x:"Speed is squared: at 40 m/s the same car has 960 kJ, four times as much."}]},
  /* 2 · work–energy theorem · Fill "net" */
  {p:[{t:"eq",eq:"W_{net} = ΔKE",cap:"work–energy theorem"},
      {t:"p",x:"The [[net]] work done on an object equals its change in kinetic energy. Positive work speeds it up; negative work slows it down."}]},
  /* 3 · braking. 20²/(2 × 0.7 × 9.8) = 29.2 m */
  {p:[{t:"p",x:"When a car skids to a stop, friction μmg does negative work over the stopping distance $d$ until all the KE is gone:"},
      {t:"eq",eq:"μ m g d = ½ m v^2",cap:"friction's work = KE"},{t:"eq",eq:"d = v^2 / (2 μ g)",cap:"level road · mass cancels"},
      {t:"vt",l:"20 m/s, dry road (μ = 0.7)",v:"d = 29.2",u:"m"}]},
  /* 4 · Guess: double speed */
  {p:[{t:"tbl",head:["Speed","Stopping distance (dry)"],rows:[["10 m/s","7.3 m"],["20 m/s","29.2 m"],["30 m/s","65.6 m"]]},
      {t:"take",x:"Distance grows as v²: three times the speed, nine times the distance."}],
   g:{at:1,q:"A car's speed doubles. Its stopping distance…",o:[
    ["becomes 4 times longer",1,"d ∝ v², because the kinetic energy to remove goes as v²."],
    ["doubles",0,"There's 4 times the kinetic energy to remove, and the friction force is the same, so 4 times the distance."]]}},
  /* 5 · reaction distance */
  {p:[{t:"p",x:"Real stopping also includes your reaction time, about 1 s. At 20 m/s that's 20 m travelled before braking even starts."},
      {t:"take",x:"Reaction distance grows as v, braking distance as v². At motorway speeds, braking dominates."}]}
 ],
 qs:[
  /* ½ × 0.145 × 40² = 116 */
  {t:"fill",q:"A 0.145 kg baseball is thrown at 40 m/s. What is its kinetic energy?",a:116,tol:0.02,unit:"J",
   why:"KE = ½mv² = ½ × 0.145 × 1600 = 116 J. 2.9 J forgets to square v."},
  /* ½ × 1500 × 25² = 468.75 kJ */
  {t:"fill",q:"What is the kinetic energy of a 1500 kg car at 25 m/s, in kJ?",a:468.75,tol:0.02,unit:"kJ",
   why:"KE = ½ × 1500 × 625 = 468,750 J = 469 kJ."},
  {t:"mc",q:"A runner doubles her speed. What happens to her kinetic energy?",ans:"It becomes 4 times bigger",wrong:["It doubles","It stays the same","It becomes 8 times bigger"],
   why:"KE ∝ v², so doubling v multiplies KE by 2² = 4."},
  /* ½ × 2 × (25 − 9) = 16 */
  {t:"fill",q:"How much net work does it take to speed a 2.0 kg cart up from 3.0 m/s to 5.0 m/s?",a:16,tol:0.02,unit:"J",
   why:"W = ΔKE = ½(2.0)(5.0² − 3.0²) = 25 − 9 = 16 J. 4 J uses (5 − 3)², which isn't the change in KE."},
  /* 900/(2 × 0.4 × 9.8) = 115 */
  {t:"fill",q:"A car skids to a stop from 30 m/s on a wet road with μ = 0.40. How far does it slide?",a:114.8,tol:0.02,unit:"m",
   why:"d = v²/(2μg) = 900/7.84 = 115 m. On a dry road (μ = 0.7) it would be 65.6 m."},
  {t:"mc",q:"A car braking from 15 m/s stops in 16 m. On the same road, how far does it need from 30 m/s?",ans:"64 m",wrong:["32 m","48 m","16 m"],
   why:"Double the speed means 4 times the kinetic energy, and the same friction force: 4 × 16 = 64 m."},
  /* 200,000/25 = 8000 N */
  {t:"fill",q:"A 1000 kg car stops from 20 m/s in 25 m. What is the average braking force?",a:8000,tol:0.02,unit:"N",
   why:"KE = ½ × 1000 × 400 = 200 kJ, removed over 25 m: F = 200,000/25 = 8000 N. 800 N uses mv instead of ½mv²."},
  {t:"order",q:"Rank by kinetic energy, least first.",items:["a 10 g bullet at 400 m/s","a 70 kg runner at 8 m/s","a 1000 kg car at 10 m/s","a 200 kg motorbike at 30 m/s"],
   why:"½mv²: 800 J, 2240 J, 50 kJ and 90 kJ. The fast bullet has little energy because its mass is tiny."},
  {t:"match",q:"Match each expression to what it gives.",pairs:[["½mv²","kinetic energy"],["W_net","the change in kinetic energy"],["Fd cosθ","work done by one force"],["v²/(2μg)","stopping distance"]],
   why:"KE = ½mv²; the work–energy theorem says the net work equals ΔKE; and setting μmgd = ½mv² gives the stopping distance."},
  {t:"spot",q:"A 1200 kg car speeds up from 10 m/s to 20 m/s. Which line first goes wrong?",lines:["KE at 10 m/s = ½ × 1200 × 10² = 60 kJ.","Doubling the speed doubles the KE, so KE at 20 m/s = 120 kJ.","So the net work is 120 − 60 = 60 kJ."],bad:1,
   why:"KE goes as v², so doubling v gives 4 × 60 = 240 kJ. The net work is 240 − 60 = 180 kJ."}
 ]},

{id:"p1-en-3",lv:2,title:"Potential energy and conservation",demo:"ph-skate",eqs:["p1-en"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"After the first hill, a roller coaster has no engine. Every bit of its speed comes from the height it started at."},
      {t:"p",x:"Height is stored energy."}]},
  /* 1 · mgh. 50 × 9.8 × 4.0 = 1960 J */
  {p:[{t:"eq",eq:"PE = m g h",cap:"near Earth's surface · h from any level you choose"},
      {t:"step",f:"50 kg skater 4.0 m up: 50 × 9.8 × 4.0",v:"1960",u:"J",fin:1},
      {t:"p",x:"Only changes in height matter, so pick whatever zero level makes the sums easy."}]},
  /* 2 · conservation · Fill "mass". √(2 × 9.8 × 5) = 9.90 */
  {p:[{t:"p",x:"With no friction or drag, KE + PE stays constant. Drop from height $h$: $mgh = ½mv^2$, and the [[mass]] cancels."},
      {t:"eq",eq:"v = √{2 g h}",cap:"from rest · no friction"},
      {t:"vt",l:"h = 5.0 m",v:"v = 9.90",u:"m/s"}]},
  /* 3 · path independence · Guess */
  {p:[{t:"p",x:"Two frictionless slides start at the same height. One is steep and short, the other gentle and long."},
      {t:"take",x:"Same drop in height, same energy turned into KE, same speed at the bottom. The steep one just gets there sooner."}],
   g:{at:1,q:"Which rider is faster at the bottom?",o:[
    ["Neither: the same speed",1,"Speed at the bottom depends only on the height dropped: v = √(2gh)."],
    ["The one on the steep slide",0,"The steep slide speeds you up faster, but over a shorter distance. The final speed only depends on height."]]}},
  /* 4 · spring PE. ½ × 200 × 0.10² = 1.00 J */
  {p:[{t:"eq",eq:"PE = ½ k x^2",cap:"ideal spring, stretched or squeezed by x"},
      {t:"step",f:"k = 200 N/m, x = 0.10 m: ½ × 200 × 0.10²",v:"1.00",u:"J",fin:1},
      {t:"take",x:"A squeezed spring in a toy launcher stores energy the same way a raised ball does."}]},
  /* 5 · bar chart. 50 kg from 5.0 m: 2450 J total */
  {p:[{t:"p",x:"Energy bar chart for a 50 kg skater released from 5.0 m:"},
      {t:"tbl",head:["Where","PE","KE"],rows:[["top","2450 J","0"],["halfway down","1225 J","1225 J"],["bottom","0","2450 J"]],hi:[2,2]}]}
 ],
 qs:[
  /* 12 × 9.8 × 1.5 = 176.4 */
  {t:"fill",q:"How much potential energy does a 12 kg box gain when lifted onto a 1.5 m shelf?",a:176.4,tol:0.02,unit:"J",
   why:"PE = mgh = 12 × 9.8 × 1.5 = 176 J."},
  /* √(2 × 9.8 × 20) = 19.8 */
  {t:"fill",q:"A stone is dropped from a 20 m cliff. Ignoring air drag, how fast is it going when it hits the ground?",a:19.8,tol:0.02,unit:"m/s",
   why:"mgh = ½mv² gives v = √(2gh) = √392 = 19.8 m/s. 392 m/s forgets the square root."},
  {t:"mc",q:"Two frictionless slides start 5 m up. One is steep, one gentle. How do the riders' speeds at the bottom compare?",ans:"They're the same",wrong:["The steep slide's rider is faster","The gentle slide's rider is faster","It depends on their masses"],
   why:"Both drop 5 m, so both turn the same PE per kilogram into KE: v = √(2gh). The shape only changes how long it takes."},
  /* 36/19.6 = 1.84 */
  {t:"fill",q:"A skateboarder moving at 6.0 m/s at the bottom of a frictionless ramp rolls up it. How high does she get?",a:1.837,tol:0.02,unit:"m",
   why:"½mv² = mgh, so h = v²/(2g) = 36/19.6 = 1.84 m. Her mass cancels."},
  /* ½ × 400 × 0.05² = 0.50 */
  {t:"fill",q:"A spring with k = 400 N/m is squeezed 0.050 m. How much energy does it store?",a:0.5,tol:0.02,unit:"J",
   why:"PE = ½kx² = ½ × 400 × 0.0025 = 0.50 J. 10 J forgets to square x."},
  {t:"mc",q:"From a cliff top, you throw one ball up and an identical ball down, both at 10 m/s. Ignoring air, how do their speeds compare when they hit the beach?",ans:"They're the same",wrong:["The one thrown down is faster","The one thrown up is faster","It depends on the cliff height"],
   why:"Both start with the same KE and the same PE, and end at the same height, so they end with the same KE. Direction doesn't matter to energy."},
  /* √(2 × 9.8 × 25) = 22.1 */
  {t:"fill",q:"A coaster starts from rest at the top of a 40 m hill. Ignoring friction, how fast is it going 15 m above the ground?",a:22.14,tol:0.02,unit:"m/s",
   why:"It has dropped 40 − 15 = 25 m: v = √(2 × 9.8 × 25) = 22.1 m/s. 28.0 m/s uses the full 40 m; 17.1 m/s uses 15 m."},
  {t:"order",q:"Rank by gravitational potential energy above the ground, least first.",items:["2 kg at 5 m","5 kg at 3 m","10 kg at 2 m","1 kg at 25 m"],
   why:"mgh: 98, 147, 196 and 245 J. Mass and height both count."},
  {t:"match",q:"Match each kind of energy to its formula.",pairs:[["gravitational PE","mgh"],["spring PE","½kx²"],["kinetic energy","½mv²"],["work","Fd cosθ"]],
   why:"These are the four energy expressions of the unit."},
  /* √(2 × 9.8 × 5) = 9.90 */
  {t:"spot",q:"A 2.0 kg ball is dropped from 5.0 m. Which line first goes wrong?",lines:["PE at the top = 2.0 × 9.8 × 5.0 = 98 J.","At the ground it's all KE: ½ × 2.0 × v² = 98.","So v = 98 m/s."],bad:2,
   why:"½ × 2.0 × v² = 98 gives v² = 98, so v = √98 = 9.90 m/s. The student forgot the square root."}
 ]},

{id:"p1-en-4",lv:3,title:"Friction and lost energy",demo:"ph-skate",eqs:["p1-en"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A dropped ball bounces lower every time, then stops. Where did its energy go?"},
      {t:"p",x:"Not away. It warmed the ball, the floor and the air a tiny bit."}]},
  /* 1 · thermal energy · Guess */
  {p:[{t:"p",x:"Friction turns kinetic energy into **thermal energy**: the random jiggling of atoms that we feel as warmth."},
      {t:"take",x:"Total energy is always conserved. What friction removes is mechanical energy, KE + PE."}],
   g:{at:1,q:"When friction slows a sliding box, is energy destroyed?",o:[
    ["No: it becomes thermal energy",1,"The box and floor warm up by exactly the energy lost. Rub your hands together to feel it."],
    ["Yes: friction destroys it",0,"Energy is never destroyed. It changes into thermal energy, which is just harder to use."]]}},
  /* 2 · energy equation */
  {p:[{t:"p",x:"Add a thermal term to the energy balance:"},
      {t:"eq",eq:"E_i = E_f + f d",cap:"E = KE + PE · f friction force, d distance slid"},
      {t:"p",x:"$f d$ is the work friction takes, which ends up as thermal energy."}]},
  /* 3 · slide worked. 40 × 9.8 × 3.0 = 1176; ½ × 40 × 36 = 720; 456 J */
  {p:[{t:"p",x:"A 40 kg child slides down a 3.0 m high slide and reaches the bottom at 6.0 m/s."},
      {t:"step",f:"PE at top: 40 × 9.8 × 3.0",v:"1176",u:"J"},
      {t:"step",f:"KE at bottom: ½ × 40 × 6.0²",v:"720",u:"J"},
      {t:"step",f:"thermal: 1176 − 720",v:"456",u:"J",fin:1}]},
  /* 4 · level stop · Fill "thermal". ½ × 50 × 16 = 400 J; 400/20 = 20 m */
  {p:[{t:"p",x:"A 50 kg sled at 4.0 m/s glides onto flat snow with 20 N of friction. Its 400 J of KE all becomes [[thermal]] energy:"},
      {t:"step",f:"d = 400 / 20",v:"20",u:"m",fin:1}]},
  /* 5 · bar chart */
  {p:[{t:"p",x:"The slide's energy bar chart:"},
      {t:"tbl",head:["Where","PE","KE","Thermal"],rows:[["top","1176 J","0","0"],["bottom","0","720 J","456 J"]]},
      {t:"take",x:"The total stays 1176 J. Friction moves energy into a bar we can't easily get back."}]}
 ],
 figs:{2:{cap:"Friction on: KE and PE shrink each swing while the heat bar grows. The total bar never moves.",demo:"ph-skate",v:{sh:0,fr:1,h:6,t:5}}},
 qs:[
  {t:"mc",q:"A car brakes to a stop. Where does most of its kinetic energy go?",ans:"Into heating the brakes",wrong:["It's destroyed by friction","Back into the fuel tank","Into the car's potential energy"],
   why:"Friction in the brakes turns KE into thermal energy, mostly in the brakes, which is why brake discs get hot. Energy isn't destroyed. (Electric cars can recover some.)"},
  /* 30 × 9.8 × 2.5 = 735; ½ × 30 × 25 = 375; 360 */
  {t:"fill",q:"A 30 kg child slides down a 2.5 m high slide and reaches the bottom at 5.0 m/s. How much thermal energy did friction produce?",a:360,tol:0.02,unit:"J",
   why:"PE at the top is 735 J; KE at the bottom is ½ × 30 × 25 = 375 J. The rest, 360 J, became thermal energy."},
  /* ½ × 60 × 25 = 750; 750/50 = 15 */
  {t:"fill",q:"A 60 kg sled moving at 5.0 m/s slides onto level snow, where friction is 50 N. How far does it slide before stopping?",a:15,tol:0.02,unit:"m",
   why:"Its KE, ½ × 60 × 25 = 750 J, is all taken by friction: d = 750/50 = 15 m."},
  {t:"mc",q:"A block slides down a rough ramp. What happens to the total energy (KE + PE + thermal)?",ans:"It stays the same",wrong:["It decreases","It increases","It drops to zero at the bottom"],
   why:"Total energy is conserved. KE + PE decreases, and thermal energy increases by exactly the same amount."},
  /* v = √(2(196 − 60)/10) = 5.22 */
  {t:"fill",q:"A 10 kg box starts from rest and slides 4.0 m down a ramp, dropping 2.0 m in height. Friction is 15 N. How fast is it going at the bottom?",a:5.215,tol:0.02,unit:"m/s",
   why:"PE lost: 10 × 9.8 × 2.0 = 196 J. Thermal: 15 × 4.0 = 60 J. KE = 136 J, so v = √(2 × 136/10) = 5.22 m/s. Without friction it would be 6.26 m/s."},
  {t:"mc",q:"A ball dropped from 2.0 m bounces back up to 1.5 m. What fraction of its mechanical energy was lost in the bounce?",ans:"25%",wrong:["50%","75%","0.5%"],
   why:"PE is proportional to height: it went from mg(2.0) to mg(1.5), so it kept 75% and lost 25%."},
  /* ½ × 1200 × 625 = 375 kJ */
  {t:"fill",q:"A 1200 kg car brakes from 25 m/s to rest. How much thermal energy is produced, in kJ?",a:375,tol:0.02,unit:"kJ",
   why:"All the KE, ½ × 1200 × 25² = 375,000 J = 375 kJ, becomes thermal energy in the brakes and tyres."},
  {t:"order",q:"Rank by the thermal energy produced, least first.",items:["a 0.50 kg ball dropped from 2.0 m that bounces to 1.0 m","a 20 kg sled sliding to a stop from 3.0 m/s","a 40 kg child going down a 3.0 m slide, reaching 6.0 m/s at the bottom","a 1000 kg car braking to a stop from 2.0 m/s"],
   why:"Lost mechanical energy each time: 4.9 J, 90 J, 456 J and 2000 J."},
  {t:"match",q:"Match each process to its main energy change.",pairs:[["braking a car","kinetic → thermal"],["sliding down a frictionless slide","potential → kinetic"],["squeezing a spring","work → spring potential"],["lifting a box at a steady speed","work → gravitational potential"]],
   why:"Friction turns KE into thermal energy; falling turns PE into KE; your push stores energy in a spring; a steady lift stores your work as height."},
  {t:"spot",q:"A 40 kg child slides down a 3.0 m slide and reaches the bottom at 6.0 m/s. Which line first goes wrong?",lines:["PE at the top = 40 × 9.8 × 3.0 = 1176 J.","KE at the bottom = ½ × 40 × 6.0² = 720 J.","So friction destroyed 456 J of energy."],bad:2,
   why:"The 456 J isn't destroyed: it became thermal energy in the slide and the child's clothes. Energy is always conserved."}
 ]},

{id:"p1-en-5",lv:2,title:"Power",demo:"ph-power",eqs:["p1-en"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Walk up a flight of stairs, then run up it. Same height, same you, same energy."},
      {t:"p",x:"So why is running so much harder? It's the rate."}]},
  /* 1 · definition · Fill "rate" */
  {p:[{t:"eq",eq:"P = W / t",cap:"power: energy per second"},
      {t:"p",x:"Power is the [[rate]] of doing work, measured in **watts**: 1 W = 1 J/s."}]},
  /* 2 · stairs · Guess. 60 × 9.8 × 3.0 = 1764 J; /4.0 = 441 W */
  {p:[{t:"p",x:"A 60 kg student runs up 3.0 m of stairs in 4.0 s."},
      {t:"step",f:"energy: 60 × 9.8 × 3.0",v:"1764",u:"J"},
      {t:"step",f:"power: 1764 / 4.0",v:"441",u:"W",fin:1}],
   g:{at:1,q:"Walking up instead takes 10 s. What changes?",o:[
    ["Less power, same energy",1,"1764 J spread over 10 s is 176 W."],
    ["Less energy, same power",0,"The energy is set by the height: mgh = 1764 J either way. Spreading it over more time lowers the power."]]}},
  /* 3 · horsepower. 441/746 = 0.59 hp */
  {p:[{t:"p",x:"Car engines are often rated in **horsepower**: 1 hp = 746 W."},
      {t:"vt",l:"the stair runner",v:"0.59",u:"hp"},
      {t:"take",x:"A typical car engine gives about 100 kW, around 130 hp."}]},
  /* 4 · P = Fv. 600 × 30 = 18 kW */
  {p:[{t:"p",x:"For a force moving something at speed $v$: $W = Fd$, and $d/t = v$, so"},
      {t:"eq",eq:"P = F v",cap:"force along the motion · steady speed"},
      {t:"step",f:"600 N of drag at 30 m/s: 600 × 30",v:"18,000",u:"W",fin:1}]},
  /* 5 · kWh */
  {p:[{t:"p",x:"Energy = power × time. Electricity bills use the **kilowatt-hour**: 1 kW for 1 hour."},
      {t:"step",f:"1 kWh = 1000 W × 3600 s",v:"3.6",u:"MJ"},
      {t:"take",x:"A 10 W LED bulb takes 100 hours to use 1 kWh. Power is how fast; energy is how much."}]}
 ],
 qs:[
  /* 200 × 9.8 × 15/20 = 1470 */
  {t:"fill",q:"A crane lifts a 200 kg load 15 m in 20 s at a steady speed. What power does it deliver?",a:1470,tol:0.02,unit:"W",
   why:"Work = mgh = 200 × 9.8 × 15 = 29,400 J. P = 29,400/20 = 1470 W."},
  {t:"mc",q:"You walk up a flight of stairs, then run up the same stairs. Compared with walking, running takes…",ans:"the same energy and more power",wrong:["more energy and more power","more energy and the same power","the same energy and the same power"],
   why:"The energy is mgh either way. Running does it in less time, so the power, energy per second, is higher."},
  /* 70 × 9.8 × 12/15 = 549 */
  {t:"fill",q:"A 70 kg hiker climbs 12 m of stairs in 15 s. What is her power output?",a:548.8,tol:0.02,unit:"W",
   why:"P = mgh/t = 70 × 9.8 × 12 / 15 = 549 W."},
  /* 800 × 25 = 20,000 W */
  {t:"fill",q:"A car cruises at 25 m/s against 800 N of drag and rolling resistance. What power must reach the wheels, in kW?",a:20,tol:0.02,unit:"kW",
   why:"At steady speed the drive force equals the resistance: P = Fv = 800 × 25 = 20,000 W = 20 kW."},
  /* 2000 × 180 = 360 kJ */
  {t:"fill",q:"A 2.0 kW kettle runs for 3.0 minutes. How much energy does it use, in kJ?",a:360,tol:0.02,unit:"kJ",
   why:"E = Pt = 2000 W × 180 s = 360,000 J = 360 kJ. 6 kJ forgets to change minutes to seconds."},
  {t:"mc",q:"How many joules are in 1 kilowatt-hour?",ans:"3.6 million",wrong:["1000","3600","60,000"],
   why:"1 kWh = 1000 J/s × 3600 s = 3,600,000 J."},
  /* 150,000/746 = 201 */
  {t:"fill",q:"A car engine is rated at 150 kW. What is that in horsepower?",a:201,tol:0.02,unit:"hp",
   why:"150,000 W ÷ 746 W/hp = 201 hp."},
  {t:"order",q:"Rank by power, least first.",items:["lifting 10 kg up 1.0 m in 1.0 s","a 60 kg person climbing 3.0 m in 4.0 s","a 1500 N force moving something at 2.0 m/s","lifting 100 kg up 10 m in 2.0 s"],
   why:"98 W, 441 W, 3000 W and 4900 W."},
  {t:"match",q:"Match each quantity to its formula.",pairs:[["power","W/t"],["power of a moving force","Fv"],["energy used","P × t"],["work","Fd cosθ"]],
   why:"Power is work per time, which for a moving force is Fv; energy used is power times time."},
  {t:"spot",q:"A 1000 W microwave runs for 2.0 minutes. Which line first goes wrong?",lines:["Power = 1000 W = 1000 J/s.","It runs for 2.0 minutes.","Energy = 1000 × 2.0 = 2000 J."],bad:2,
   why:"Watts are joules per second, so time must be in seconds: 120 s. Energy = 1000 × 120 = 120,000 J = 120 kJ."}
 ]}
]);
