/* Statics · Friction (unit "fr"). Lesson data only; format in docs/PHYSICS.md, course plan in docs/STATICS_PLAN.md.
   Written by Claude 2026-12-06. Demos and question pictures: statics/demos-friction.js. Dry (Coulomb) friction,
   μ taken as a given number; g = 9.81 m/s².
   st-fr-1  demo st-tip
   st-fr-2  demo st-ladder
   st-fr-3  demo st-wedge
   st-fr-4  demo st-capstan */
PH.unit({course:"st",section:"Friction",branch:"Friction",ready:true,
 eqb:{"st-fr":["Friction",[
 ["Largest static friction","F = μ·N","F largest friction force before sliding (N), μ static friction coefficient, N normal force (N)"],
 ["Push to tip","P = W·b/(2·h)","P horizontal push at which tipping starts (N), W weight (N), b base width along the push (m), h push height (m)"],
 ["Ladder climb limit","s = μ·L·tan(θ)","s farthest distance up the ladder (m), μ floor friction, L ladder length (m), θ angle from the floor; light ladder, smooth wall"],
 ["Wedge push","P = W·(tan(α + φ) + μ)","P push to raise the load (N), W load (N), α wedge angle, φ friction angle (tan φ = μ), μ friction on floor and top face; guided load, wedge weight neglected"],
 ["Belt or capstan","T2 = T1·exp(μ·β)","T2 larger tension (N), T1 smaller tension (N), μ friction coefficient, β wrap angle (rad); slipping about to start"]]]}},[

{id:"st-fr-1",lv:1,title:"Sliding or tipping",demo:"st-tip",eqs:["st-fr"],
 rc:[
  /* 0 */
  {p:[{t:"p",x:"Push a tall wardrobe near the top and it rocks. Push it low down and it scrapes along."},
      {t:"p",x:"The same wardrobe can move in two ways: it can tip or it can slide."}]},
  /* 1 · inequality · Guess. 20 kg, μ 0.5: max 98.1; push 50 → friction 50 */
  {p:[{t:"p",x:"A 20 kg box (W = 196 N) sits on a floor with μs = 0.5. You push with 50 N and it doesn't move."},
      {t:"take",x:"Friction is 50 N, exactly enough to balance the push. μs·N = 98 N is only its **limit**."}],
   g:{at:1,q:"How big is the friction force now?",o:[
    ["50 N",1,"Static friction matches the push, up to its limit."],
    ["98 N",0,"98 N is the most it can give. Giving that against 50 N would push the box backward."]]}},
  /* 2 · law */
  {p:[{t:"eq",eq:"f ≤ μ_s N",cap:"static, dry contact · equality only when sliding is about to start"},
      {t:"p",x:"At that moment, called **impending motion**, friction is [[largest]]."}]},
  /* 3 · tipping */
  {p:[{t:"p",x:"Tipping starts when the floor's upward push has moved all the way to the front bottom corner."},
      {t:"eq",eq:"P h = W b / 2",cap:"moments about that corner · uniform crate, width b, push height h"},
      {t:"p",x:"A higher push has a longer lever arm, so a [[smaller]] P tips the crate."}]},
  /* 4 · worked: 50 kg, μ .4, b .6, h 1.0: Ps 196, Pt 147 */
  {p:[{t:"p",x:"50 kg crate, μs = 0.4, 0.60 m wide, pushed 1.0 m up. W = 490 N."},
      {t:"step",f:"slide: 0.4 × 490",v:"196",u:"N"},
      {t:"step",f:"tip: 490 × 0.60 / (2 × 1.0)",v:"147",u:"N",fin:1},
      {t:"take",x:"The smaller threshold is reached first, so the crate tips."}]},
  /* 5 */
  {p:[{t:"p",x:"Check **both** and take the smaller push."},
      {t:"take",x:"Equal when h = b / (2 μs): above that height it tips, below it slides."}]}
 ],
 qs:[
  {t:"mc",q:"A box with μs·N = 100 N is pushed with 30 N and stays still. What is the friction force?",ans:"30 N",wrong:["100 N","70 N","Zero"],
   why:"Static friction balances the push. 100 N is only the limit."},
  {t:"mc",q:"When does static friction equal μs·N?",ans:"When sliding is about to start",wrong:["Always","Whenever the body is at rest","Only while sliding fast"],
   why:"f ≤ μsN. Equality marks impending motion."},
  {t:"mc",q:"You raise the height of a push on a crate. What happens to the force needed to tip it?",ans:"It falls",wrong:["It rises","It stays the same","It becomes zero"],
   why:"P = Wb/(2h): a longer arm needs less force."},
  /* 0.3 × 40 × 9.81 = 117.7 */
  {t:"fill",q:"A 40 kg crate rests on a floor with μs = 0.30. What horizontal push starts it sliding? (g = 9.81 m/s²)",a:117.7,tol:0.02,unit:"N",
   why:"0.30 × 40 × 9.81 = 118 N."},
  /* 300 × 0.4 / (2×0.8) = 75 */
  {t:"fill",q:"A uniform crate weighs 300 N, is 0.40 m wide and is pushed 0.80 m above the floor. What push starts it tipping?",a:75,tol:0.02,unit:"N",
   why:"P h = W b/2: P = 300 × 0.40 / (2 × 0.80) = 75 N.",fig:{cap:"A crate pushed high",demo:"st-tip",v:{q:1,h:.8,mu:.4,b:.4}}},
  {t:"order",q:"Rank by the push needed to slide, smallest first (same floor, μs = 0.4).",items:["10 kg box","20 kg box","35 kg box","60 kg box"],
   why:"The limit μs·m·g is proportional to mass, so the lightest box needs the smallest push."},
  {t:"match",q:"Match each idea to its meaning.",pairs:[["f ≤ μsN","any value from zero up to a limit"],["impending motion","sliding is about to start"],["tipping","floor force at the corner"],["compare both","the smaller push comes first"]],
   why:"Static friction can take any value up to μsN and reaches it at impending motion. Tipping starts when the floor force reaches the corner. Check both; the smaller push comes first."},
  {t:"spot",q:"A 20 kg box, μs = 0.5, is pushed with 50 N and does not move. Which line first goes wrong?",lines:["N = 196 N.","The friction force is 0.5 × 196 = 98 N.","So the net force is 48 N backwards."],bad:1,
   why:"98 N is only the limit. At rest, friction equals the 50 N push."},
  {t:"mc",q:"A narrow, tall box on a very rough floor, pushed near the top, will most likely…",ans:"tip before it slides",wrong:["slide before it tips","lift straight up","never move"],
   why:"Large μs raises the sliding force; a high push and narrow base lower the tipping force."},
  /* h = b/(2 mu) = 0.5/(2×0.35) = 0.714 */
  {t:"fill",q:"A uniform crate is 0.50 m wide on a floor with μs = 0.35. Above what push height does it tip instead of slide?",a:0.7143,tol:0.02,unit:"m",
   why:"Equate μsW = Wb/(2h): h = b/(2μs) = 0.50/0.70 = 0.71 m. The weight cancels.",fig:{cap:"Which comes first?",demo:"st-tip",v:{q:1,h:1,mu:.35,b:.5,noh:1}}}
 ]},

{id:"st-fr-2",lv:2,title:"Ladders and two contacts",demo:"st-ladder",eqs:["st-fr"],
 rc:[
  /* 0 */
  {p:[{t:"p",x:"A ladder feels solid on the first rung and starts to slip near the top."},
      {t:"p",x:"The climber's position changes how much friction the floor must supply."}]},
  /* 1 · FBD · Guess */
  {p:[{t:"p",x:"The ladder leans on a **smooth** wall with its foot on a **rough** floor."},
      {t:"take",x:"The wall gives only a horizontal push, but the floor gives a normal force and friction."}],
   g:{at:1,q:"Is there friction at the smooth wall?",o:[
    ["No: normal force only",1,"Smooth means no force along the surface."],
    ["Yes: it holds the top up",0,"That would need a rough wall."]]}},
  /* 2 · equations */
  {p:[{t:"p",x:"For a light ladder: the floor's normal force equals the climber's weight $W$, and friction equals the wall push."},
      {t:"eq",eq:"f = W s cos θ / (L sin θ)",cap:"moments about the foot · s = climber's distance up the ladder"},
      {t:"p",x:"The friction needed grows as the climber goes [[higher]]."}]},
  /* 3 · limit: 0.25·5·tan60 = 2.165 */
  {p:[{t:"eq",eq:"s_max = μ_s L tan θ",cap:"light ladder · smooth wall"},
      {t:"step",f:"5.0 m, 60°, μs = 0.25: 0.25 × 5.0 × 1.732",v:"2.17",u:"m",fin:1},
      {t:"take",x:"The climber's weight cancels."}]},
  /* 4 */
  {p:[{t:"p",x:"Make the ladder steeper and the limit moves [[up]]."},
      {t:"take",x:"A ladder's own weight and a rough wall change the numbers; add them to the FBD the same way."}]},
  /* 5 · two contacts */
  {p:[{t:"p",x:"With friction at **two** rough surfaces, assume both are about to slip together."},
      {t:"take",x:"Friction at each opposes the motion that would happen there."}]}
 ],
 qs:[
  {t:"mc",q:"What forces does a smooth wall put on a ladder?",ans:"A horizontal push only",wrong:["A push and an upward friction","Only an upward force","A couple"],
   why:"Smooth surfaces give only normal forces."},
  {t:"mc",q:"A climber moves up a ladder. What happens to the friction needed at the floor?",ans:"It increases",wrong:["It decreases","It stays the same","It drops to zero at the top"],
   why:"The moment of the weight about the foot grows with distance, and the wall push with it."},
  {t:"mc",q:"Does a light ladder's maximum climb depend on how heavy the climber is?",ans:"No: weight cancels",wrong:["Yes, heavier slips sooner","Yes, heavier holds better","Only on a rough floor"],
   why:"Both the needed friction and the available friction grow with W."},
  /* 0.25 × 5 × tan60 = 2.165 */
  {t:"fill",q:"The light 5.0 m ladder shown stands at 60° with μs = 0.25 at the floor and a smooth wall. How far up can a climber go before it slips?",a:2.165,tol:0.02,unit:"m",
   why:"s = μsL tan θ = 0.25 × 5.0 × tan 60° = 2.17 m.",fig:{cap:"Ladder at 60°",demo:"st-ladder",v:{q:1,s:0,mu:.25,th:60}}},
  /* floor friction at s = 2: W=600 N: f = 600×2×cos60/(5 sin60)=138.6 */
  {t:"fill",q:"A 600 N climber stands 2.0 m up a light 5.0 m ladder at 60°, smooth wall. What friction does the floor supply?",a:138.6,tol:0.02,unit:"N",
   why:"f = W s cos θ / (L sin θ) = 600 × 2.0 × 0.5 / (5.0 × 0.866) = 139 N."},
  {t:"order",q:"Rank these ladders by how far up one can climb, shortest first (same length, light, smooth wall).",items:["μs = 0.2 at 60°","μs = 0.2 at 75°","μs = 0.4 at 65°","μs = 0.4 at 75°"],
   why:"μs tan θ: 0.35, 0.75, 0.86 and 1.49."},
  {t:"match",q:"Match each item to what it does in the ladder problem.",pairs:[["smooth wall","normal push only"],["rough floor","normal plus friction"],["climber","weight, straight down"],["moments about the foot","removes the floor forces"]],
   why:"A smooth wall pushes only normal to itself, the rough floor adds friction, and the climber's weight acts straight down. Taking moments about the foot removes both floor forces."},
  {t:"spot",q:"A student draws a ladder on a smooth wall and rough floor. Which line first goes wrong?",lines:["At the floor: normal force and friction.","At the wall: a horizontal push.","At the wall: friction up the wall too."],bad:2,
   why:"A smooth wall can't give friction."},
  {t:"mc",q:"Which way does floor friction on a leaning ladder point?",ans:"Toward the wall",wrong:["Away from the wall","Straight up","Down into the floor"],
   why:"The foot would slide away from the wall, so friction opposes that, toward the wall."},
  /* light ladder: smallest angle for s = L: tan θ = 1/mu = 2.857 → 70.7 */
  {t:"fill",q:"Exam style: a light ladder leans on a smooth wall with μs = 0.35 at the floor. What is the smallest angle from the floor at which a climber can reach the very top? Answer in degrees.",a:70.71,tol:0.01,unit:"°",
   why:"s = L needs μs tan θ = 1: tan θ = 1/0.35, θ = 70.7°."},
  {t:"mc",q:"A ladder has friction at both the wall and the floor and is about to slip. What do you assume?",ans:"Both contacts are at their friction limit",wrong:["Only the floor has friction","The wall friction is zero","Both frictions are half their limit"],
   why:"Neither end can slide without the other, so impending slip means both reach μsN together, each opposing its own motion."}
 ]},

{id:"st-fr-3",lv:2,title:"Wedges",demo:"st-wedge",eqs:["st-fr"],
 rc:[
  /* 0 */
  {p:[{t:"p",x:"A thin shim tapped under a wobbly machine lifts it and then stays there."},
      {t:"p",x:"A **wedge** turns a push into a force at right angles to it, often a [[larger]] one."}]},
  /* 1 · directions · Guess */
  {p:[{t:"p",x:"A wedge is driven under a load. Both its faces slide."},
      {t:"take",x:"Each friction force lies along **its own** face and opposes that face's sliding."}],
   g:{at:1,q:"How do you set each face's friction direction?",o:[
    ["Against that face's sliding",1,"Look at which way each surface moves relative to the wedge."],
    ["Copy the other face's arrow",0,"The faces are tilted differently and slide on different bodies."]]}},
  /* 2 · friction angle */
  {p:[{t:"p",x:"On a sliding face, tilt the contact force from the normal by the **friction angle** $φ$."},
      {t:"eq",eq:"tan φ = μ_s",cap:"contact force = normal + friction"},
      {t:"vt",l:"μs = 0.20",v:"11.3",u:"°"}]},
  /* 3 · worked: α=10, μ .2, W 2000: tan21.31 = .3901; P = 1180 */
  {p:[{t:"p",x:"A guided 2000 N load sits on a 10° wedge on a level floor, with μs = 0.20 on both wedge faces."},
      {t:"eq",eq:"P = W [tan(α + φ) + μ_s]",cap:"frictionless guide · weightless wedge · same μ on both faces"},
      {t:"step",f:"P = 2000 [tan(10° + 11.3°) + 0.20]",v:"1180",u:"N",fin:1},
      {t:"take",x:"The push is [[smaller]] than the load it lifts."}]},
  /* 4 · self-locking */
  {p:[{t:"p",x:"Let go. If $α$ ≤ 2$φ$, friction holds the wedge: it is **self-locking**."},
      {t:"p",x:"A wedge steeper than 2φ gets [[squeezed out]] by the load."},
      {t:"vt",l:"μs = 0.20: self-locking up to",v:"22.6",u:"°"}]},
  /* 5 */
  {p:[{t:"p",x:"Self-locking depends on friction, which oil or vibration can [[lower]]."},
      {t:"take",x:"Don't rely on self-locking for anything that must not move. Add a positive stop."}]}
 ],
 qs:[
  {t:"mc",q:"What is the friction angle φ?",ans:"The angle whose tangent is μs",wrong:["The wedge angle","The angle of the load","Always 45°"],
   why:"tan φ = f/N at the limit, which equals μs."},
  {t:"mc",q:"A wedge is self-locking when…",ans:"its angle is at most twice the friction angle",wrong:["its angle is at least 45°","the load is small","the faces are smooth"],
   why:"With friction on both faces, α ≤ 2φ."},
  {t:"mc",q:"What happens to the push needed if the wedge angle is made smaller?",ans:"It decreases",wrong:["It increases","It stays the same","It becomes negative"],
   why:"tan(α + φ) falls with α. A thinner wedge needs less push but moves farther."},
  /* atan 0.25 = 14.04 */
  {t:"fill",q:"What is the friction angle for μs = 0.25, in degrees?",a:14.04,tol:0.02,unit:"°",
   why:"φ = tan⁻¹ 0.25 = 14.0°."},
  /* W 3000, α 8, μ .25: tan(22.04)=.4048 + .25 → 1964 */
  {t:"fill",q:"A guided 3000 N load is raised by an 8° wedge with μs = 0.25 on both faces (frictionless guide, light wedge). Using P = W[tan(α + φ) + μs], what push is needed?",a:1964,tol:0.02,unit:"N",
   why:"φ = 14.0°, tan 22.0° = 0.405, so P = 3000 × 0.655 = 1960 N."},
  {t:"order",q:"Rank by push needed to raise the same load, smallest first (same μs).",items:["5° wedge","10° wedge","20° wedge","30° wedge"],
   why:"The steeper the wedge, the larger tan(α + φ), so the larger the push."},
  {t:"match",q:"Match each idea.",pairs:[["tan φ = μs","friction angle"],["α ≤ 2φ","self-locking"],["thin wedge","small push, long travel"],["each face","friction opposes its own sliding"]],
   why:"tan φ = μs defines the friction angle, and α ≤ 2φ is the self-locking test. A thin wedge needs a small push but travels far, and each face's friction opposes that face's own sliding."},
  {t:"spot",q:"A student checks a 30° wedge with μs = 0.20 on both faces. Which line first goes wrong?",lines:["φ = tan⁻¹ 0.20 = 11.3°.","2φ = 22.6°.","30° is more than 2φ, so it is self-locking."],bad:2,
   why:"Self-locking needs α ≤ 2φ. 30° is larger, so it slides out."},
  {t:"mc",q:"Why add a stop even to a self-locking wedge?",ans:"Vibration or oil can lower friction",wrong:["Self-locking never works","Stops reduce the push","Friction grows over time"],
   why:"The hold depends on a coefficient that conditions can change."},
  /* W 1500 α 12 μ .15: 786.7 */
  {t:"fill",q:"Exam style: a guided 1500 N load sits on a 12° wedge, μs = 0.15 on both faces (frictionless guide, light wedge). With P = W[tan(α + φ) + μs], what push raises it?",a:786.7,tol:0.02,unit:"N",
   why:"φ = 8.53°, tan 20.53° = 0.375, so P = 1500 × (0.375 + 0.15) = 787 N.",fig:{cap:"A wedge under a guided load",demo:"st-wedge",v:{q:1,al:12,mu:.15,W:1500}}}
 ]},

{id:"st-fr-4",lv:3,title:"Belt friction",demo:"st-capstan",eqs:["st-fr"],
 rc:[
  /* 0 */
  {p:[{t:"p",x:"A sailor holds a heavy boat with one hand after wrapping the rope round a post a couple of times."},
      {t:"p",x:"Friction along the whole wrap carries most of the load."}]},
  /* 1 · equation */
  {p:[{t:"eq",eq:"T_2 = T_1 e^{μ β}",cap:"slip about to happen · β in radians · T_2 the larger side"},
      {t:"p",x:"Half a turn is β = π; two full turns are 4π. Degrees must be [[converted]] first."}]},
  /* 2 · Guess. μ .3: one wrap 6.59, two 43.4 */
  {p:[{t:"p",x:"With μ = 0.3, one wrap multiplies the load you can hold by 6.6."},
      {t:"take",x:"Two wraps give 6.6 × 6.6 ≈ 43: each wrap **multiplies**."}],
   g:{at:1,q:"What does a second wrap do?",o:[
    ["Multiplies by 6.6 again",1,"β doubles inside the exponent."],
    ["Adds another 6.6",0,"Exponents turn added angle into multiplied force."]]}},
  /* 3 · worked: 5000 N, μ .25, 2.5 wraps: e^3.93 = 50.8 → 98.5 */
  {p:[{t:"p",x:"A 5000 N load is held by 2.5 rope wraps with μ = 0.25. What pull is needed?"},
      {t:"step",f:"β = 2.5 × 2π",v:"15.7",u:"rad"},
      {t:"step",f:"e^{μβ} = e^{3.93}",v:"50.8",u:""},
      {t:"step",f:"T_1 = 5000 / 50.8",v:"98.5",u:"N",fin:1}]},
  /* 4 */
  {p:[{t:"p",x:"The post's **diameter** doesn't appear in the formula."},
      {t:"take",x:"Only μ and the wrap angle set the ratio (real ropes also care about tight bends)."}]},
  /* 5 */
  {p:[{t:"p",x:"Belt drives work the same way: for the same slack-side tension, the tension difference they can carry grows with wrap."},
      {t:"take",x:"Idler pulleys are placed to wrap the belt [[further]] round the driver."}]}
 ],
 qs:[
  {t:"mc",q:"In T₂ = T₁e^(μβ), what units must β have?",ans:"Radians",wrong:["Degrees","Revolutions","Metres"],
   why:"One turn is 2π radians."},
  {t:"mc",q:"Doubling the number of wraps does what to the tension ratio?",ans:"Squares it",wrong:["Doubles it","Leaves it unchanged","Halves it"],
   why:"e^(2μβ) = (e^(μβ))²."},
  {t:"mc",q:"A thicker post, same μ and wrap angle: the tension ratio…",ans:"is unchanged",wrong:["grows","shrinks","goes to one"],
   why:"The radius cancels in the ideal formula."},
  /* e^(.3π) = 2.566 */
  {t:"fill",q:"A rope wraps half a turn over a post with μ = 0.30. What is the ratio T₂/T₁ when it is about to slip?",a:2.566,tol:0.02,unit:"",
   why:"e^(0.30π) = 2.57."},
  /* 3000 / e^(.3·3π) = 177.5 */
  {t:"fill",q:"A load of 3000 N is held by a rope wrapped 1.5 turns round a fixed post, μ = 0.30. What is the smallest force that holds it?",a:177.5,tol:0.02,unit:"N",
   why:"β = 3π, ratio e^(0.90π) = 16.9, so T₁ = 3000/16.9 = 178 N."},
  {t:"order",q:"Rank by tension ratio, smallest first (same μ).",items:["quarter turn","half turn","one turn","two turns"],
   why:"The ratio rises with the wrap angle."},
  {t:"match",q:"Match each wrap to its angle.",pairs:[["half a turn","π rad"],["one turn","2π rad"],["quarter turn","π/2 rad"],["two turns","4π rad"]],
   why:"A full turn is 2π radians."},
  {t:"spot",q:"A student finds the ratio for a half turn with μ = 0.30. Which line first goes wrong?",lines:["β is half a turn.","β = 180.","Ratio = e^(0.30 × 180)."],bad:1,
   why:"β must be in radians: π, not 180."},
  {t:"mc",q:"Which side of a slipping rope carries the larger tension T₂?",ans:"The side it is about to slip toward",wrong:["The side held by the hand always","Both are equal","The side with the shorter length"],
   why:"Friction on the rope opposes the motion, so it adds to the smaller tension to balance the larger one."},
  /* belt: T1 = 400, β 160° = 2.793, μ .35 → e^.9774 = 2.657 → 1063 */
  {t:"fill",q:"Exam style: a belt wraps 160° round a pulley with μ = 0.35. The slack side carries 400 N. What is the largest tight-side tension before slipping?",a:1063,tol:0.02,unit:"N",
   why:"β = 160π/180 = 2.79 rad. T₂ = 400 e^(0.35 × 2.79) = 400 × 2.66 = 1060 N."}
 ]}
]);
