/* Physics 1 · Rotational motion (unit "rot"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-rot.js. g = 9.8 m/s².
   p1-rot-1  6 cards (G 1, F 1)  demo ph-wheel
   p1-rot-2  6 cards (G 1, F 1)  demo ph-wheel
   p1-rot-3  6 cards (G 1, F 1)  demo ph-inertia
   p1-rot-4  6 cards (G 1, F 1)  demo ph-race
   Calculus-only p1c-rot-1 is not written yet. */
PH.unit({course:"p1",section:"Rotation",branch:"Rotational motion",ready:true,
 eqb:{"p1-rot":["Rotation",[
 ["Arc length","s = r·θ","s distance along the arc (m), r radius (m), θ angle turned (rad)"],
 ["Speed of a point","v = r·ω","v speed (m/s), r distance from the axis (m), ω angular speed (rad/s)"],
 ["Angular speed","ω = ω0 + α·t","ω angular speed (rad/s), ω0 starting angular speed, α angular acceleration (rad/s²), t time (s); constant α"],
 ["Angle turned","θ = ω0·t + ½·α·t²","θ angle turned (rad), ω0 starting angular speed (rad/s), α angular acceleration (rad/s²), t time (s); constant α"],
 ["Angular speed without time","ω = √(ω0² + 2·α·θ)","ω final and ω0 starting angular speed (rad/s), α angular acceleration (rad/s²), θ angle turned (rad); constant α"],
 ["Tangential acceleration","a = r·α","a acceleration along the rim (m/s²), r radius (m), α angular acceleration (rad/s²)"],
 ["Moment of inertia (point masses)","I = m·r²","I moment of inertia (kg·m²), m mass (kg), r distance from the axis (m); add up one term per mass"],
 ["Rotational kinetic energy","KE = ½·I·ω²","KE spin energy (J), I moment of inertia (kg·m²), ω angular speed (rad/s)"],
 ["Rolling speed at the bottom","v = √(2·g·h/(1 + k))","v speed (m/s), g = 9.8 m/s², h height dropped (m), k = I/(m·R²): 1 hoop, ½ disk, ⅖ solid sphere; rolling without slipping"]]]}},[
{id:"p1-rot-1",lv:1,title:"Angular position and speed",demo:"ph-wheel",eqs:["p1-rot"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"On a merry-go-round, the child at the edge whips round much faster than the one near the middle."},
      {t:"p",x:"Yet both take exactly the same time to go round once."}]},
  /* 1 · radians · Fill "2π" */
  {p:[{t:"eq",eq:"θ = s / r",cap:"angle in radians: arc length ÷ radius"},
      {t:"p",x:"One full turn is an arc of 2πr, so one turn is 2π radians (360°). One radian is the angle whose arc is as long as the [[radius]]: about 57.3°."}]},
  /* 2 · ω. 120 rpm = 12.6 rad/s */
  {p:[{t:"p",x:"**Angular speed** $ω$ is the angle turned per second, in rad/s. A wheel turning at 120 revolutions per minute:"},
      {t:"step",f:"ω = 120 × 2π / 60",v:"12.6",u:"rad/s",fin:1}]},
  /* 3 · same ω · Guess */
  {p:[{t:"p",x:"Two ladybugs ride a spinning record, one near the label and one near the edge."},
      {t:"take",x:"In one turn, both sweep the same 2π radians in the same time. Every point of a rigid spinning object has the same ω."}],
   g:{at:1,q:"Which ladybug has the bigger angular speed?",o:[
    ["Neither: the same ω",1,"They turn through the same angle in the same time."],
    ["The one near the edge",0,"It moves faster in m/s, but it turns through the same angle per second."]]}},
  /* 4 · v = rω. 0.35 × 12.57 = 4.40 */
  {p:[{t:"eq",eq:"v = r ω",cap:"speed of a point at radius r · ω in rad/s"},
      {t:"step",f:"bike wheel, r = 0.35 m, ω = 12.57 rad/s: v = 0.35 × 12.57",v:"4.40",u:"m/s",fin:1},
      {t:"take",x:"Same ω, but farther out means more distance per turn, so more speed."}]},
  /* 5 · Earth. 2π/86,400 = 7.27e-5; 463 m/s */
  {p:[{t:"p",x:"Earth spins once a day:"},
      {t:"tbl",head:["","Value"],rows:[["ω","7.27×10⁻⁵ rad/s"],["speed at the equator (r = 6.37×10⁶ m)","463 m/s"],["speed at the poles","0"]]},
      {t:"take",x:"Everywhere on Earth has the same tiny ω; your speed depends on how far you are from the axis."}]}
 ],
 qs:[
  {t:"fill",q:"What is 90° in radians?",a:1.571,tol:0.02,unit:"rad",
   why:"360° is 2π rad, so 90° is 2π/4 = π/2 = 1.57 rad."},
  /* 300 rpm = 31.4 rad/s */
  {t:"fill",q:"A ceiling fan turns at 300 revolutions per minute. What is its angular speed?",a:31.42,tol:0.02,unit:"rad/s",
   why:"300 rev/min = 5 rev/s, and each rev is 2π rad: ω = 10π = 31.4 rad/s. 5.0 rad/s forgets the 2π."},
  {t:"mc",q:"On a spinning merry-go-round, a child near the edge and a child near the centre compare. The child near the edge has…",ans:"the same angular speed and a bigger speed",wrong:["a bigger angular speed and a bigger speed","the same speed and a bigger angular speed","a smaller angular speed and the same speed"],
   why:"Every point turns through the same angle per second (same ω), but v = rω, so the outer child moves faster."},
  {t:"fill",q:"A point 0.20 m from the centre of a disk spinning at 15 rad/s. How fast is it moving?",a:3,tol:0.02,unit:"m/s",
   why:"v = rω = 0.20 × 15 = 3.0 m/s."},
  /* 25/0.30 = 83.3 */
  {t:"fill",q:"A car's wheels have radius 0.30 m. The car drives at 25 m/s without skidding. What is the wheels' angular speed?",a:83.33,tol:0.02,unit:"rad/s",
   why:"ω = v/r = 25/0.30 = 83.3 rad/s, about 13 turns per second."},
  {t:"mc",q:"Which quantity is the same for every point on a rigid spinning wheel?",ans:"Angular speed",wrong:["Speed","Distance travelled","Centripetal acceleration"],
   why:"All points turn through the same angle in the same time. Speed, distance and rω² all grow with radius."},
  {t:"fill",q:"A point 0.50 m from the axis turns through 3.0 rad. How far does it travel along its arc?",a:1.5,tol:0.02,unit:"m",
   why:"s = rθ = 0.50 × 3.0 = 1.5 m. Radians make this simple; in degrees it wouldn't work."},
  {t:"order",q:"Rank these points by speed, slowest first.",items:["r = 0.10 m, ω = 20 rad/s","r = 0.50 m, ω = 5.0 rad/s","r = 0.30 m, ω = 10 rad/s","r = 0.20 m, ω = 20 rad/s"],
   why:"v = rω: 2.0, 2.5, 3.0 and 4.0 m/s."},
  {t:"match",q:"Match each angle to radians.",pairs:[["360°","2π"],["180°","π"],["90°","π/2"],["57.3°","1 rad"]],
   why:"360° = 2π rad, so 1 rad = 360°/2π = 57.3°."},
  {t:"spot",q:"A disk turns at 5.0 rad/s. Point A is 0.10 m from the centre, B is 0.40 m. Which line first goes wrong?",lines:["A moves at 0.10 × 5.0 = 0.50 m/s.","B moves faster: 0.40 × 5.0 = 2.0 m/s.","So B also has the bigger angular speed."],bad:2,
   why:"Both turn at 5.0 rad/s: angular speed is the same everywhere on a rigid disk. Only the speed v differs."}
 ]},

{id:"p1-rot-2",lv:2,title:"Constant angular acceleration",demo:"ph-wheel",eqs:["p1-rot"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Switch off a ceiling fan and it slows steadily to a stop."},
      {t:"p",x:"It's the same maths as a braking car, with angles in place of distances."}]},
  /* 1 · analogy */
  {p:[{t:"tbl",head:["Straight line","Rotation"],rows:[["position x (m)","angle θ (rad)"],["velocity v (m/s)","angular speed ω (rad/s)"],["acceleration a (m/s²)","angular acceleration α (rad/s²)"]]},
      {t:"p",x:"Every motion-in-a-line equation has a twin."}]},
  /* 2 · equations · Fill "constant" */
  {p:[{t:"eq",eq:"ω = ω_0 + α t",cap:"constant α"},
      {t:"eq",eq:"θ = ω_0 t + ½ α t^2",cap:"constant α"},
      {t:"p",x:"They only work while α stays [[constant]], just like the straight-line versions."}]},
  /* 3 · fan worked. 20/2 = 10 s; θ = 20 × 10 − ½ × 2 × 100 = 100 rad = 15.9 rev */
  {p:[{t:"p",x:"A fan at 20 rad/s slows at 2.0 rad/s² (so α = −2.0)."},
      {t:"step",f:"stops when 0 = 20 − 2.0t",v:"10",u:"s"},
      {t:"step",f:"θ = 20 × 10 − ½ × 2.0 × 10²",v:"100",u:"rad",fin:1},
      {t:"take",x:"That's 100/2π = 15.9 turns before it stops."}]},
  /* 4 · two accelerations · Guess */
  {p:[{t:"p",x:"A point on a turning wheel can have two accelerations at once:"},
      [{t:"pc",l:"Along the rim",c:"changes the speed",v:"a = rα"},{t:"pc",l:"Toward the centre",c:"changes the direction",v:"a = rω²"}]],
   g:{at:1,q:"A wheel spins at a steady ω, with α = 0. Does a point on its rim accelerate?",o:[
    ["Yes, toward the centre",1,"Its direction keeps changing, so it has centripetal acceleration rω², even with α = 0."],
    ["No: α is zero",0,"α = 0 only removes the acceleration along the rim. The point still moves in a circle, so it accelerates toward the centre."]]}},
  /* 5 · worked. r = 0.30, ω = 10, α = 4: 1.2 and 30 */
  {p:[{t:"p",x:"A point 0.30 m out, at ω = 10 rad/s, while the wheel speeds up at α = 4.0 rad/s²:"},
      {t:"step",f:"along the rim: 0.30 × 4.0",v:"1.2",u:"m/s²"},
      {t:"step",f:"toward the centre: 0.30 × 10²",v:"30",u:"m/s²",fin:1}]}
 ],
 qs:[
  {t:"fill",q:"A wheel starts from rest with α = 3.0 rad/s². What is its angular speed after 4.0 s?",a:12,tol:0.02,unit:"rad/s",
   why:"ω = ω₀ + αt = 0 + 3.0 × 4.0 = 12 rad/s."},
  {t:"fill",q:"Same wheel (from rest, α = 3.0 rad/s²). Through what angle does it turn in those 4.0 s?",a:24,tol:0.02,unit:"rad",
   why:"θ = ½αt² = ½ × 3.0 × 4.0² = 24 rad, a little under 4 turns. 48 rad forgets the ½."},
  {t:"fill",q:"A drill goes from rest to 300 rad/s in 2.0 s. What is its angular acceleration?",a:150,tol:0.02,unit:"rad/s²",
   why:"α = Δω/Δt = 300/2.0 = 150 rad/s²."},
  /* 64/40 = 1.6 */
  {t:"fill",q:"A wheel spinning at 8.0 rad/s slows steadily and stops after turning 20 rad. What is the size of its angular acceleration?",a:1.6,tol:0.02,unit:"rad/s²",
   why:"ω² = ω₀² + 2αθ: 0 = 64 + 2α × 20, so α = −1.6 rad/s². Its size is 1.6 rad/s²."},
  {t:"mc",q:"A turntable spins at a constant angular speed. What acceleration does a point on its edge have?",ans:"Only centripetal, toward the centre",wrong:["None at all","Only tangential, along the edge","Both tangential and centripetal"],
   why:"Constant ω means α = 0, so no tangential acceleration. Moving in a circle still needs rω² toward the centre."},
  {t:"fill",q:"A wheel speeds up at α = 6.0 rad/s². What is the tangential acceleration of a point 0.25 m from the axis?",a:1.5,tol:0.02,unit:"m/s²",
   why:"a = rα = 0.25 × 6.0 = 1.5 m/s²."},
  {t:"fill",q:"A point is 0.40 m from the axis of a wheel turning at 5.0 rad/s. What is its centripetal acceleration?",a:10,tol:0.02,unit:"m/s²",
   why:"a = rω² = 0.40 × 25 = 10 m/s². 2.0 m/s² forgets to square ω."},
  {t:"order",q:"Wheels start from rest with angular acceleration α for time t. Rank by angle turned, least first.",items:["α = 2 rad/s², t = 3 s","α = 1 rad/s², t = 5 s","α = 4 rad/s², t = 3 s","α = 2 rad/s², t = 5 s"],
   why:"θ = ½αt²: 9, 12.5, 18 and 25 rad. Time counts squared."},
  {t:"match",q:"Match each straight-line quantity or equation to its rotational twin.",pairs:[["x","θ"],["v","ω"],["a","α"],["v = v₀ + at","ω = ω₀ + αt"]],
   why:"Rotation with constant α uses the same equations as motion in a line, with θ, ω and α."},
  {t:"spot",q:"A fan at 20 rad/s slows at 2.0 rad/s² until it stops. Which line first goes wrong?",lines:["It stops after 20 ÷ 2.0 = 10 s.","Angle turned = ω₀t = 20 × 10 = 200 rad.","That's 200 ÷ 2π = 31.8 turns."],bad:1,
   why:"It's slowing down, so θ = ω₀t + ½αt² = 200 − 100 = 100 rad (15.9 turns). ω₀t assumes it kept full speed."}
 ]},

{id:"p1-rot-3",lv:2,title:"Moment of inertia and rotational KE",demo:"ph-inertia",eqs:["p1-rot"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A tightrope walker carries a long, heavy pole. It makes them harder to tip over, because mass far from the axis resists turning."},
      {t:"p",x:"For rotation, where the mass is matters as much as how much there is."}]},
  /* 1 · I = Σmr² · Fill "squared". 2 × 2.0 × 0.50² = 1.0 */
  {p:[{t:"eq",eq:"I = Σ m r^2",cap:"moment of inertia · r from the axis"},
      {t:"p",x:"Each bit of mass counts by its distance from the axis [[squared]]."},
      {t:"step",f:"two 2.0 kg masses, 0.50 m out: 2 × 2.0 × 0.50²",v:"1.0",u:"kg·m²",fin:1}]},
  /* 2 · hoop vs disk · Guess */
  {p:[{t:"p",x:"A hoop and a solid disk have the same mass and radius."},
      {t:"take",x:"The hoop has all its mass at the rim; the disk has much of it near the axis. Hoop: I = MR². Disk: I = ½MR²."}],
   g:{at:1,q:"Which is harder to set spinning?",o:[
    ["The hoop",1,"Its mass is all far from the axis, so its I is twice the disk's."],
    ["Neither: same mass, same I",0,"I depends on where the mass is, not only how much. The hoop's mass sits farther out."]]}},
  /* 3 · shapes */
  {p:[{t:"tbl",head:["Shape (about its centre)","I"],rows:[["hoop or ring","MR²"],["solid disk or cylinder","½MR²"],["solid sphere","⅖MR²"],["rod of length L","(1/12)ML²"]]},
      {t:"p",x:"The more mass near the axis, the smaller the number in front."}]},
  /* 4 · rot KE. disk 20 kg, r 0.30: I 0.90; ½ × 0.90 × 100² = 4500 J */
  {p:[{t:"eq",eq:"KE = ½ I ω^2",cap:"rotational kinetic energy"},
      {t:"step",f:"20 kg flywheel disk, r = 0.30 m: I = ½ × 20 × 0.30²",v:"0.90",u:"kg·m²"},
      {t:"step",f:"at 100 rad/s: ½ × 0.90 × 100²",v:"4500",u:"J",fin:1}]},
  /* 5 · r² effect */
  {p:[[{t:"pc",l:"Masses 0.25 m out",c:"two 2.0 kg masses",v:"I = 0.25 kg·m²"},{t:"pc",l:"Masses 0.50 m out",c:"same masses",v:"I = 1.0 kg·m²"}],
      {t:"take",x:"Twice the distance, four times the moment of inertia, and four times the energy at the same ω."}]}
 ],
 qs:[
  {t:"fill",q:"Two 3.0 kg masses sit on a light rod, each 0.40 m from the axis. What is the moment of inertia?",a:0.96,tol:0.02,unit:"kg·m²",
   why:"I = Σmr² = 2 × 3.0 × 0.40² = 0.96 kg·m². 2.4 forgets to square r."},
  {t:"fill",q:"What is the moment of inertia of a 2.0 kg solid disk of radius 0.10 m about its centre?",a:0.01,tol:0.02,unit:"kg·m²",
   why:"I = ½MR² = ½ × 2.0 × 0.010 = 0.010 kg·m²."},
  {t:"mc",q:"A hoop and a solid disk have the same mass and radius. Which has the bigger moment of inertia about its centre?",ans:"The hoop",wrong:["The disk","They're equal","It depends on how fast they spin"],
   why:"The hoop's mass is all at the rim (I = MR²); the disk's is spread inward (I = ½MR²)."},
  {t:"fill",q:"A wheel with I = 0.50 kg·m² spins at 8.0 rad/s. What is its rotational kinetic energy?",a:16,tol:0.02,unit:"J",
   why:"KE = ½Iω² = ½ × 0.50 × 64 = 16 J."},
  {t:"mc",q:"Two masses on a light rod are moved out to twice their distance from the axis. What happens to the moment of inertia?",ans:"It becomes 4 times bigger",wrong:["It doubles","It stays the same","It halves"],
   why:"I = Σmr², so doubling r multiplies I by 2² = 4."},
  /* I = 1.5 × 0.16 = 0.24; KE = ½ × 0.24 × 100 = 12 */
  {t:"fill",q:"A 1.5 kg hoop of radius 0.40 m spins at 10 rad/s about its centre. What is its rotational kinetic energy?",a:12,tol:0.02,unit:"J",
   why:"I = MR² = 1.5 × 0.16 = 0.24 kg·m²; KE = ½ × 0.24 × 100 = 12 J."},
  /* ⅓ × 2.0 × 1.2² = 0.96 */
  {t:"fill",q:"A 2.0 kg rod 1.2 m long swings about one end, where I = ⅓ML². What is its moment of inertia?",a:0.96,tol:0.02,unit:"kg·m²",
   why:"I = ⅓ × 2.0 × 1.44 = 0.96 kg·m², four times the 0.24 kg·m² it has about its centre."},
  {t:"order",q:"Rank by moment of inertia, least first. Each has total mass 2.0 kg.",items:["solid sphere, radius 0.50 m","solid disk, radius 0.50 m","hoop, radius 0.50 m","two 1.0 kg masses, each 0.80 m from the axis"],
   why:"⅖MR² = 0.20, ½MR² = 0.25, MR² = 0.50, and 2 × 1.0 × 0.80² = 1.28 kg·m²."},
  {t:"match",q:"Match each shape to its moment of inertia about its centre.",pairs:[["hoop","MR²"],["solid disk","½MR²"],["solid sphere","⅖MR²"],["thin rod","(1/12)ML²"]],
   why:"The more of the mass sits close to the axis, the smaller the fraction."},
  {t:"spot",q:"A student compares a 2.0 kg hoop and a 2.0 kg disk, both of radius 0.30 m. Which line first goes wrong?",lines:["Both have the same mass and radius.","Moment of inertia depends only on mass.","So they're equally easy to spin up."],bad:1,
   why:"I depends on where the mass is. The hoop's is all at the rim: I = 0.18 kg·m², twice the disk's 0.090 kg·m²."}
 ]},

{id:"p1-rot-4",lv:3,title:"Rolling",demo:"ph-race",eqs:["p1-rot"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Race a solid ball against a hoop down a ramp. The ball wins every time, whatever they weigh and however big they are."},
      {t:"p",x:"The hoop isn't slower because of friction. It's spending its energy on spinning."}]},
  /* 1 · v = Rω */
  {p:[{t:"eq",eq:"v = R ω",cap:"rolling without slipping"},
      {t:"p",x:"The point touching the ground is momentarily at rest, so static friction does no work. The rolling object loses no energy to it."}]},
  /* 2 · energy split */
  {p:[{t:"p",x:"Rolling energy comes in two parts, moving along and spinning. With $I = kmR^2$ and $ω = v/R$:"},
      {t:"eq",eq:"m g h = ½ m v^2 (1 + k)",cap:"k = 1 hoop, ½ disk, ⅖ sphere"},
      {t:"eq",eq:"v = √{2 g h / (1 + k)}",cap:"mass and radius cancel"}]},
  /* 3 · race table. h = 1.0 m */
  {p:[{t:"p",x:"Speed at the bottom of a 1.0 m high ramp:"},
      {t:"tbl",head:["Object","k","Speed"],rows:[["block sliding, no friction","0","4.43 m/s"],["solid sphere","⅖","3.74 m/s"],["solid disk","½","3.61 m/s"],["hoop","1","3.13 m/s"]],hi:[0,2]}]},
  /* 4 · mass doesn't matter · Guess */
  {p:[{t:"p",x:"A steel ball and a wooden ball of the same size roll down the same ramp."},
      {t:"take",x:"Both are solid spheres, so k = ⅖ for both, and neither m nor R appears in the speed."}],
   g:{at:1,q:"Which reaches the bottom first?",o:[
    ["They tie",1,"The speed only depends on h and the shape (k)."],
    ["The heavier steel ball",0,"More mass means more gravity, but also more inertia to move and to spin. It cancels, as in free fall."]]}},
  /* 5 · fraction rotating · Fill "half" */
  {p:[{t:"p",x:"A rolling hoop has [[half]] of its kinetic energy in spinning. A disk has a third; a solid sphere 2/7."},
      {t:"take",x:"The more energy goes into spin, the less is left for speed."}]}
 ],
 qs:[
  {t:"fill",q:"A bike wheel of radius 0.35 m rolls along at 7.0 m/s without slipping. What is its angular speed?",a:20,tol:0.02,unit:"rad/s",
   why:"ω = v/R = 7.0/0.35 = 20 rad/s."},
  /* √(2 × 9.8 × 2/1.4) = 5.29 */
  {t:"fill",q:"A solid ball rolls without slipping down a ramp 2.0 m high, starting from rest. How fast is it going at the bottom?",a:5.292,tol:0.02,unit:"m/s",
   why:"v = √(2gh/(1 + ⅖)) = √(39.2/1.4) = 5.29 m/s. 6.26 m/s ignores the spinning energy."},
  {t:"mc",q:"A hoop, a solid disk and a solid sphere roll down the same ramp from rest. In what order do they finish?",ans:"Sphere, then disk, then hoop",wrong:["Hoop, then disk, then sphere","All together","Disk, then sphere, then hoop"],
   why:"Smaller k means less energy spent spinning: sphere (⅖) beats disk (½) beats hoop (1)."},
  {t:"mc",q:"A heavy solid ball and a light solid ball of the same size roll down the same ramp. Which wins?",ans:"They tie",wrong:["The heavy one","The light one","It depends on the ramp angle"],
   why:"Both have k = ⅖, and v = √(2gh/(1 + k)) has no mass in it."},
  /* √(9.8 × 1.5) = 3.83 */
  {t:"fill",q:"A hoop rolls without slipping down a ramp 1.5 m high, from rest. How fast is it going at the bottom?",a:3.834,tol:0.02,unit:"m/s",
   why:"For a hoop k = 1, so v = √(2gh/2) = √(gh) = √14.7 = 3.83 m/s."},
  /* ½ × 2 × 9 × 1.5 = 13.5 */
  {t:"fill",q:"A 2.0 kg solid disk rolls at 3.0 m/s without slipping. What is its total kinetic energy?",a:13.5,tol:0.02,unit:"J",
   why:"KE = ½mv²(1 + ½) = 9.0 × 1.5 = 13.5 J: 9.0 J moving along and 4.5 J spinning."},
  {t:"mc",q:"A block slides down a frictionless ramp while a ball rolls down an identical one. Why does the block reach the bottom first?",ans:"None of its energy goes into spinning",wrong:["It's heavier","Rolling friction slows the ball down","The ball has to travel farther"],
   why:"Both lose the same PE per kilogram. The block turns all of it into speed; the ball puts some into spinning."},
  {t:"order",q:"Each starts from rest at the top of a 1.0 m high ramp. Rank by speed at the bottom, slowest first.",items:["a rolling hoop","a rolling solid disk","a rolling solid sphere","a block sliding with no friction"],
   why:"v = √(2gh/(1 + k)): 3.13, 3.61, 3.74 and 4.43 m/s."},
  {t:"match",q:"Match each object to the fraction of its kinetic energy that's in spinning.",pairs:[["rolling hoop","1/2"],["rolling disk","1/3"],["rolling solid sphere","2/7"],["block sliding without friction","0"]],
   why:"The spin fraction is k/(1 + k): 1/2, (½)/(1½) = 1/3, (⅖)/(1⅖) = 2/7, and 0 for something that doesn't spin."},
  /* √(2 × 9.8/1.4) = 3.74 */
  {t:"spot",q:"A solid ball rolls from rest down a ramp 1.0 m high. Which line first goes wrong?",lines:["It starts from rest, 1.0 m up.","All its PE becomes ½mv², so mgh = ½mv².","So v = √(2gh) = 4.43 m/s."],bad:1,
   why:"Some PE becomes spin energy: mgh = ½mv²(1 + ⅖). Then v = 3.74 m/s."}
 ]}
]);
