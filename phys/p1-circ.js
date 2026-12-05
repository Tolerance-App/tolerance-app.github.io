/* Physics 1 · Circular motion and gravity (unit "circ"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-circ.js. g = 9.8 m/s², G = 6.67×10⁻¹¹ N·m²/kg², GM(Earth) = 3.986×10¹⁴ m³/s²,
   Earth radius 6371 km.
   p1-circ-1  6 cards (G 2, F 1)  demo ph-circle
   p1-circ-2  6 cards (G 1, F 1)  demo ph-curve
   p1-circ-3  6 cards (G 1, F 1)  demo ph-loop
   p1-circ-4  6 cards (G 2, F 1)  demo ph-gravity
   p1-circ-5  6 cards (G 1, F 1)  demo ph-orbit
   Calculus-only p1c-circ-1 is not written yet. */
PH.unit({course:"p1",section:"Forces",branch:"Circular motion and gravity",ready:true,
 eqb:{"p1-circ":["Circles and gravity",[
 ["Centripetal acceleration","a = v²/r","a acceleration toward the centre (m/s²), v speed (m/s), r radius of the circle (m); constant speed"],
 ["Period","T = 2πr/v","T time for one lap (s), r radius (m), v speed (m/s)"],
 ["Net force on a circle","F = m·v²/r","F net force toward the centre (N), m mass (kg), v speed (m/s), r radius (m)"],
 ["Fastest speed on a flat curve","v = √(μs·g·r)","v top speed before skidding (m/s), μs static friction coefficient, g = 9.8 m/s², r radius (m)"],
 ["Banked curve, no friction","θ = atan(v²/(r·g))","θ bank angle, v speed that needs no friction (m/s), r radius (m), g = 9.8 m/s²"],
 ["Slowest speed at the top of a loop","v = √(g·r)","v speed where the track stops pushing (m/s), g = 9.8 m/s², r loop radius (m)"],
 ["Universal gravitation","F = G·m1·m2/r²","F attraction between two masses (N), G = 6.67×10⁻¹¹ N·m²/kg², m1 and m2 masses (kg), r centre-to-centre distance (m)"],
 ["Circular orbit speed","v = √(G·M/r)","v orbit speed (m/s), G·M = 3.986×10¹⁴ m³/s² for Earth, r distance from Earth's centre (m)"],
 ["Kepler's third law","T = 2·π·√(r³/(G·M))","T orbit period (s), r orbit radius from the centre (m), G·M for the body orbited (m³/s²)"]]]}},[
{id:"p1-circ-1",lv:1,title:"Uniform circular motion",demo:"ph-circle",eqs:["p1-circ"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A car circles a roundabout with the speedometer steady on 30 km/h. It's accelerating the whole time."},
      {t:"p",x:"Not speeding up or slowing down: turning."}]},
  /* 1 · velocity changes direction · Guess */
  {p:[{t:"p",x:"Velocity has a size and a direction. On a circle the size stays the same, but the direction keeps changing."},
      {t:"take",x:"A change in velocity is an acceleration, even when the speed is constant."}],
   g:{at:1,q:"A ball moves round a circle at a steady 5 m/s. Is it accelerating?",o:[
    ["Yes",1,"Its direction changes all the time, so its velocity changes: that's acceleration."],
    ["No",0,"The speed is constant, but the direction isn't. Velocity includes direction."]]}},
  /* 2 · a = v²/r · Fill "centre" */
  {p:[{t:"eq",eq:"a = v^2 / r",cap:"constant speed v on a circle of radius r"},
      {t:"p",x:"This **centripetal** acceleration always points toward the [[centre]] of the circle."},
      {t:"p",x:"The velocity points along the circle, at right angles to it."}]},
  /* 3 · worked. 15²/50 = 4.50; 2π(50)/15 = 20.9 s */
  {p:[{t:"p",x:"A car drives round a circle of radius 50 m at 15 m/s."},
      {t:"step",f:"a = 15² / 50",v:"4.50",u:"m/s²"},
      {t:"eq",eq:"T = 2πr / v",cap:"period: the time for one lap"},
      {t:"step",f:"T = 2π × 50 / 15",v:"20.9",u:"s",fin:1}]},
  /* 4 · cut the string · Guess */
  {p:[{t:"p",x:"Whirl a ball on a string, then let go at the top of the circle."},
      {t:"take",x:"There is no outward force. Without the string's pull the ball just carries on in a straight line, the way it was going."}],
   g:{at:1,q:"Which way does the ball go?",o:[
    ["Straight on, along the circle's edge line",1,"With no force on it (ignoring gravity), it keeps the velocity it had: tangent to the circle."],
    ["Straight outward, away from the centre",0,"That would need an outward force. 'Centrifugal force' is just the feeling of your body carrying on straight."]]}},
  /* 5 · scaling · no interaction */
  {p:[{t:"tbl",head:["Change","Acceleration"],rows:[["speed × 2","× 4"],["radius × 2","÷ 2"]],hi:[0,1]},
      {t:"take",x:"Speed counts twice over: going faster means turning more often and changing more velocity each time. Tight, fast turns need the biggest pull."}]}
 ],
 qs:[
  {t:"fill",q:"A runner rounds a curve of radius 36 m at 12 m/s. What is the runner's centripetal acceleration?",a:4,tol:0.02,unit:"m/s²",
   why:"a = v²/r = 144/36 = 4.00 m/s². 0.333 m/s² divides v by r without squaring."},
  /* 2π(0.50)/0.25 = 12.6 */
  {t:"fill",q:"A washing-machine drum of radius 0.50 m spins once every 0.25 s. How fast does a sock on the wall of the drum move?",a:12.57,tol:0.02,unit:"m/s",
   why:"One lap is 2πr = 3.14 m, covered in 0.25 s: v = 3.14/0.25 = 12.6 m/s. 2.0 m/s forgets the 2π."},
  {t:"mc",q:"An object moves in a circle at constant speed. Which way does its acceleration point?",ans:"Toward the centre",wrong:["Along its velocity","Away from the centre","Nowhere: it isn't accelerating"],
   why:"The velocity keeps turning toward the centre, so the change in velocity, the acceleration, points to the centre."},
  {t:"mc",q:"A hammer thrower spins and lets go. Which way does the hammer fly, seen from above?",ans:"Along the tangent, the way it was moving",wrong:["Straight outward from the centre","Curving round the circle","Back toward the thrower"],
   why:"Once released, no sideways force acts, so it keeps its velocity: tangent to the circle. No outward force throws it out."},
  {t:"fill",q:"A car on a curve of radius 75 m has a centripetal acceleration of 3.0 m/s². How fast is it going?",a:15,tol:0.02,unit:"m/s",
   why:"v² = a·r = 3.0 × 75 = 225, so v = 15.0 m/s. 225 m/s forgets the square root."},
  {t:"mc",q:"A car takes the same curve twice, the second time at double the speed. What happens to its centripetal acceleration?",ans:"It becomes 4 times bigger",wrong:["It doubles","It stays the same","It halves"],
   why:"a = v²/r, so doubling v multiplies a by 2² = 4."},
  /* 2π(1.496e11)/(365.25 d) = 29.8 km/s */
  {t:"fill",q:"Earth circles the Sun once a year (365.25 days) at a radius of 1.496×10¹¹ m. What is Earth's orbital speed, in km/s?",a:29.8,tol:0.02,unit:"km/s",
   why:"v = 2πr/T = 2π × 1.496×10¹¹ / (365.25 × 86,400 s) = 29,800 m/s = 29.8 km/s."},
  {t:"order",q:"Rank by centripetal acceleration, smallest first.",items:["10 m/s on a 50 m radius","10 m/s on a 20 m radius","20 m/s on a 50 m radius","5 m/s on a 1 m radius"],
   why:"a = v²/r: 100/50 = 2, 100/20 = 5, 400/50 = 8 and 25/1 = 25 m/s². A slow but very tight turn can beat a fast, wide one."},
  {t:"match",q:"For uniform circular motion, match each quantity to its description.",pairs:[["velocity","along the circle, tangent to it"],["acceleration","toward the centre"],["period","time for one lap"],["radius","distance from the centre"]],
   why:"Velocity is tangent, acceleration points in, the period is one lap's time, and the radius is the circle's size."},
  {t:"spot",q:"A ball on a string whirls in a horizontal circle at a steady speed. Which line first goes wrong?",lines:["The ball's speed is constant.","So its velocity is constant.","So its acceleration is zero."],bad:1,
   why:"Velocity includes direction, which keeps changing. So the velocity is not constant, and the acceleration is v²/r toward the centre."}
 ]},

{id:"p1-circ-2",lv:2,title:"What makes things turn",demo:"ph-curve",eqs:["p1-circ"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"On sheet ice you can turn the steering wheel all you like and the car carries straight on."},
      {t:"p",x:"Turning needs a force pulling toward the centre. On ice there's nothing to provide it."}]},
  /* 1 · centripetal is a role · no interaction */
  {p:[{t:"p",x:"**Centripetal force** isn't a new kind of force. It's a job, done by whatever real force points to the centre:"},
      {t:"tbl",head:["Turning object","Pulled in by"],rows:[["ball on a string","tension"],["car on a flat curve","friction"],["the Moon","Earth's gravity"]]}]},
  /* 2 · FBD · Guess */
  {p:[{t:"p",x:"Draw the free-body diagram for a car on a flat curve."},
      {t:"eq",eq:"F_{net} = m v^2 / r",cap:"net force, toward the centre"},
      {t:"take",x:"Never add an extra arrow labelled 'centripetal force'. It's the result of the real forces, not one of them."}],
   g:{at:1,q:"Which forces act on the car?",o:[
    ["Weight, normal force, friction",1,"Those are all. Friction points to the centre and is the net force."],
    ["Weight, normal, friction and a centripetal force",0,"That counts friction twice. The centripetal force is the friction here."]]}},
  /* 3 · flat curve worked. 1200 × 15²/50 = 5400 N; Fill "friction" */
  {p:[{t:"p",x:"On a flat road, [[friction]] from the tyres is the only sideways force. For a 1200 kg car on a 50 m curve at 15 m/s:"},
      {t:"step",f:"F = 1200 × 15² / 50",v:"5400",u:"N",fin:1},
      {t:"p",x:"It's static friction: the tyres grip, they don't slide sideways."}]},
  /* 4 · max speed. √(0.70 × 9.8 × 50) = 18.5 */
  {p:[{t:"p",x:"Static friction tops out at μₛmg. Set it equal to mv²/r:"},
      {t:"eq",eq:"v_{max} = √{μ_s g r}",cap:"flat curve · mass cancels"},
      {t:"vt",l:"μₛ = 0.70, r = 50 m",v:"v_{max} = 18.5",u:"m/s"}]},
  /* 5 · banked. √(80 × 9.8 × tan20°) = 16.9 */
  {p:[{t:"p",x:"Tilt the road inward and the normal force tips toward the centre too. At one speed it does the whole job, with no friction needed:"},
      {t:"eq",eq:"tan θ = v^2 / (r g)",cap:"banked at θ, no friction"},
      {t:"vt",l:"θ = 20°, r = 80 m",v:"v = 16.9",u:"m/s"}]}
 ],
 qs:[
  {t:"mc",q:"A car rounds a flat curve at a steady speed without skidding. What force pulls it toward the centre?",ans:"Static friction from the road",wrong:["Kinetic friction from the road","The normal force","Centrifugal force"],
   why:"The tyres grip without sliding sideways, so it's static friction. The normal force is vertical on a flat road; centrifugal force isn't a real force."},
  /* 1500 × 196/40 = 7350 */
  {t:"fill",q:"A 1500 kg car takes a flat curve of radius 40 m at 14 m/s. How much friction force does it need?",a:7350,tol:0.02,unit:"N",
   why:"F = mv²/r = 1500 × 196 / 40 = 7350 N. 525 N forgets to square the speed."},
  /* √(0.5 × 9.8 × 60) = 17.1 */
  {t:"fill",q:"A flat curve has radius 60 m and the tyres have μₛ = 0.50. What is the fastest a car can take it without skidding?",a:17.15,tol:0.02,unit:"m/s",
   why:"v = √(μₛgr) = √(0.50 × 9.8 × 60) = √294 = 17.1 m/s. 294 m/s forgets the square root."},
  {t:"mc",q:"A heavy truck and a light car have tyres with the same μₛ. On the same flat curve, how do their top speeds compare?",ans:"They're the same",wrong:["The truck's is higher","The car's is higher","It depends on the engine"],
   why:"More mass needs more force, but also gives more friction. They cancel: v = √(μₛgr) has no mass in it."},
  {t:"mc",q:"What provides the centripetal force that keeps the Moon in its orbit?",ans:"Earth's gravity",wrong:["The Moon's speed","The Sun's light","Centrifugal force"],
   why:"Gravity pulls the Moon toward Earth's centre. Speed isn't a force, and there's no outward force to balance."},
  /* √(120 × 9.8 × tan15°) = 17.8 */
  {t:"fill",q:"A curve of radius 120 m is banked at 15°. At what speed does a car need no friction at all?",a:17.75,tol:0.02,unit:"m/s",
   why:"v² = r g tanθ = 120 × 9.8 × 0.268 = 315, so v = 17.8 m/s."},
  /* atan(625/1960) = 17.7° */
  {t:"fill",q:"Engineers want cars at 25 m/s to need no friction on a curve of radius 200 m. What bank angle do they need?",a:17.69,tol:0.02,unit:"°",
   why:"tanθ = v²/(rg) = 625/1960 = 0.319, so θ = 17.7°."},
  {t:"order",q:"Rank these flat curves by the fastest safe speed, slowest first.",items:["r = 20 m, μₛ = 0.50","r = 50 m, μₛ = 0.30","r = 50 m, μₛ = 0.70","r = 100 m, μₛ = 0.50"],
   why:"v = √(μₛgr): 9.90, 12.1, 18.5 and 22.1 m/s. A grippier road and a wider curve both raise the limit."},
  {t:"match",q:"Match each turning object to the force that pulls it toward the centre.",pairs:[["a ball whirled on a string","tension"],["a car on a flat curve","friction"],["a satellite","gravity"],["a rider pressed against a spinning drum wall","the normal force"]],
   why:"The centripetal force is always a real force doing the job: the string's tension, tyre friction, gravity, or the wall pushing in."},
  {t:"spot",q:"A student draws the free-body diagram for a car on a flat curve. Which line first goes wrong?",lines:["Weight, pointing down.","Normal force, pointing up.","Friction, pointing toward the centre.","A centripetal force, also toward the centre."],bad:3,
   why:"Friction is the centripetal force here. Adding it again as a separate arrow counts it twice."}
 ]},

{id:"p1-circ-3",lv:3,title:"Vertical circles",demo:"ph-loop",eqs:["p1-circ"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"On a roller coaster you're pressed into the seat at the bottom of a dip and float up at the top of a hill."},
      {t:"p",x:"Your weight hasn't changed. How hard the seat pushes on you has."}]},
  /* 1 · bottom. 60(9.8 + 22.5) = 1938 N = 3.30 × weight */
  {p:[{t:"p",x:"At the bottom of a loop the centre is above you. N pushes up, mg pulls down, and the net force must point up:"},
      {t:"eq",eq:"N − m g = m v^2 / r",cap:"bottom of the circle"},
      {t:"step",f:"60 kg, 15 m/s, r = 10 m: N = 60 (9.8 + 22.5)",v:"1940",u:"N",fin:1},
      {t:"take",x:"That's 3.3 times the rider's weight."}]},
  /* 2 · top · Guess. Both N and mg point down */
  {p:[{t:"p",x:"At the top of the loop you're upside down. The centre is below you, so the track and gravity both push toward it:"},
      {t:"eq",eq:"N + m g = m v^2 / r",cap:"top, inside the loop"},
      {t:"take",x:"Gravity helps at the top, so the track pushes less."}],
   g:{at:1,q:"Where does the track push on the rider hardest?",o:[
    ["At the bottom",1,"There N has to hold the rider up and turn them: N = m(g + v²/r)."],
    ["At the top",0,"At the top gravity already points to the centre and does part of the turning, so N is smaller."]]}},
  /* 3 · minimum speed. √(9.8 × 10) = 9.90; Fill "gravity" */
  {p:[{t:"p",x:"Slow down at the top and N shrinks. At the slowest safe speed N = 0 and [[gravity]] alone turns the car:"},
      {t:"eq",eq:"v_{min} = √{g r}",cap:"top of a loop"},
      {t:"vt",l:"r = 10 m",v:"v_{min} = 9.90",u:"m/s"}]},
  /* 4 · top worked. 60(14.4 − 9.8) = 276 N = 0.47 weight */
  {p:[{t:"p",x:"The same rider at the top at 12 m/s:"},
      {t:"step",f:"N = 60 (12²/10 − 9.8)",v:"276",u:"N",fin:1},
      {t:"take",x:"Less than half their weight: they feel light. Any slower than 9.90 m/s and the car would fall away from the track."}]},
  /* 5 · hump. N = m(g − v²/r); √(9.8 × 20) = 14.0 */
  {p:[{t:"p",x:"Driving over a hump, the centre is below the road. Now the road pushes up while you curve down:"},
      {t:"eq",eq:"N = m (g − v^2 / r)",cap:"top of a hump, on the outside"},
      {t:"take",x:"Over a 20 m radius hump at 14 m/s, N drops to zero: that floating feeling is 'airtime'."}]}
 ],
 qs:[
  /* 50(9.8 + 18) = 1390 */
  {t:"fill",q:"A 50 kg rider passes the bottom of a loop of radius 8.0 m at 12 m/s. How hard does the seat push on them?",a:1390,tol:0.02,unit:"N",
   why:"N = m(g + v²/r) = 50(9.8 + 18) = 1390 N, nearly 3 times their 490 N weight. 410 N subtracts g instead of adding it."},
  /* √(9.8 × 12) = 10.8 */
  {t:"fill",q:"What is the slowest a coaster can go at the top of a loop of radius 12 m and stay on the track?",a:10.84,tol:0.02,unit:"m/s",
   why:"At the minimum, gravity alone provides mv²/r: v = √(gr) = √117.6 = 10.8 m/s. The mass cancels."},
  {t:"mc",q:"A rider goes round a vertical loop. Where is the force from the seat largest?",ans:"At the bottom",wrong:["At the top","Halfway up the side","It's the same everywhere"],
   why:"At the bottom the seat must hold the rider up and turn them, so N = m(g + v²/r). At the top gravity helps, so N = m(v²/r − g)."},
  /* 70(19.6 − 9.8) = 686 */
  {t:"fill",q:"A 70 kg rider passes the top of a loop of radius 10 m at 14 m/s. How hard does the track push on them?",a:686,tol:0.02,unit:"N",
   why:"At the top N + mg = mv²/r, so N = 70(19.6 − 9.8) = 686 N, exactly their weight. 2058 N adds g instead of subtracting it."},
  {t:"mc",q:"A coaster passes the top of a loop at exactly the minimum speed √(gr). Which forces act on the rider there?",ans:"Only gravity",wrong:["Gravity and the normal force","Gravity and an outward force","No forces at all"],
   why:"At the minimum speed N = 0, so gravity alone provides the centripetal force. There's no outward force."},
  /* √(9.8 × 30) = 17.1 */
  {t:"fill",q:"A car drives over a hump with a 30 m radius. At what speed do the passengers feel weightless at the top?",a:17.15,tol:0.02,unit:"m/s",
   why:"Weightless means N = 0, so g = v²/r and v = √(gr) = √294 = 17.1 m/s."},
  {t:"mc",q:"You swing a bucket of water in a vertical circle fast enough. Why doesn't the water fall out at the top?",ans:"Gravity alone is less than the force needed to turn it, so the bucket pushes too",wrong:["An outward centrifugal force holds it in","Gravity switches off at the top","Air pressure holds the water in"],
   why:"At speed, mv²/r is bigger than mg, so the bucket's bottom must push down on the water as well. Gravity still acts; there's no outward force."},
  {t:"order",q:"Rank by how heavy the rider feels (N ÷ mg), lightest first.",items:["top of a 10 m loop at exactly √(gr)","top of a 20 m hump at 10 m/s","stopped on level ground","bottom of a 20 m dip at 10 m/s"],
   why:"N ÷ mg is 0 (gravity alone turns them), 1 − 100/196 = 0.49, exactly 1, and 1 + 100/196 = 1.51."},
  {t:"match",q:"Match each spot to the normal force on a rider moving at speed v.",pairs:[["bottom of a loop","m(g + v²/r)"],["top of a loop, inside","m(v²/r − g)"],["top of a hump, outside","m(g − v²/r)"],["level, straight road","mg"]],
   why:"Write ΣF = mv²/r toward the centre each time. At the bottom N fights gravity; at the top of a loop N and gravity both point in; over a hump gravity points in and N out."},
  /* 60(14.4 − 9.8) = 276 */
  {t:"spot",q:"A 60 kg rider passes the top of a 10 m loop at 12 m/s. Which line first goes wrong?",lines:["At the top, N and mg both point down, toward the centre.","N + mg = mv²/r.","N = 60 × 14.4 + 588 = 1452 N."],bad:2,
   why:"Rearranging gives N = mv²/r − mg = 864 − 588 = 276 N. The student added mg instead of subtracting it."}
 ]},

{id:"p1-circ-4",lv:2,title:"Universal gravitation",demo:"ph-gravity",eqs:["p1-circ"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Newton's big idea: the force that drops an apple is the same force that holds the Moon in its orbit."},
      {t:"p",x:"Every mass pulls on every other mass."}]},
  /* 1 · law */
  {p:[{t:"eq",eq:"F = G m_1 m_2 / r^2",cap:"r measured centre to centre"},
      {t:"vars",lab:"The symbols",vars:[["G","6.67×10⁻¹¹ N·m²/kg², a tiny constant"],["m₁, m₂","the two masses, in kg"]]},
      {t:"take",x:"Both masses feel the same size of pull, in opposite directions: Newton's third law."}]},
  /* 2 · tiny for people · Guess. 6.67e-11 × 4900 = 3.27e-7 N */
  {p:[{t:"p",x:"Two 70 kg people stand 1.0 m apart:"},
      {t:"step",f:"F = 6.67×10⁻¹¹ × 70 × 70 / 1.0²",v:"3.3×10⁻⁷",u:"N",fin:1},
      {t:"take",x:"Far too small to feel. Gravity only becomes big when one of the masses is a planet."}],
   g:{at:1,q:"Earth pulls you down with 700 N. How hard do you pull up on Earth?",o:[
    ["700 N",1,"Third law: the forces are equal and opposite. Earth just has so much mass that it barely accelerates."],
    ["Almost nothing",0,"The force is the same 700 N. It's Earth's acceleration that's tiny, not the force."]]}},
  /* 3 · inverse square · Fill "4" */
  {p:[{t:"tbl",head:["Distance","Force"],rows:[["× 2","÷ 4"],["× 3","÷ 9"],["× 10","÷ 100"]],hi:[0,1]},
      {t:"p",x:"Move twice as far away and the pull is [[four]] times weaker."}]},
  /* 4 · g at height · Guess. 9.8(6371/6771)² = 8.68 */
  {p:[{t:"p",x:"At Earth's surface you're 6371 km from the centre and g = 9.8 m/s². The ISS orbits 400 km higher, at 6771 km:"},
      {t:"step",f:"g = 9.8 × (6371 / 6771)²",v:"8.68",u:"m/s²",fin:1},
      {t:"take",x:"Still about 89% of the gravity on the ground."}],
   g:{at:1,q:"How strong is gravity where the ISS orbits?",o:[
    ["Most of its strength on the ground",1,"400 km is small next to 6371 km, so gravity has barely weakened."],
    ["About zero",0,"Astronauts float, but not because gravity is gone. 400 km up, it's still 89% as strong."]]}},
  /* 5 · free fall */
  {p:[{t:"p",x:"Astronauts float because they and the station are falling together, all the time. Nothing presses on them, so they feel weightless."},
      {t:"take",x:"They never hit the ground because they're also moving sideways at 7.7 km/s. More on that in the next lesson."}]}
 ],
 qs:[
  /* 6.67e-11 × 1e6/4 = 1.67e-5 N = 16.7 µN */
  {t:"fill",q:"Two 1000 kg cars are parked with their centres 2.0 m apart. What is the gravitational pull between them, in micronewtons (µN)?",a:16.68,tol:0.02,unit:"µN",
   why:"F = Gm₁m₂/r² = 6.67×10⁻¹¹ × 10⁶ / 4.0 = 1.67×10⁻⁵ N = 16.7 µN. 33.4 µN forgets to square the distance."},
  {t:"mc",q:"Two moons move to three times their original distance apart. What happens to the gravitational force between them?",ans:"It becomes 1/9 as big",wrong:["It becomes 1/3 as big","It becomes 1/6 as big","It stays the same"],
   why:"F ∝ 1/r², so tripling r divides the force by 3² = 9."},
  /* 9.8/4 = 2.45 */
  {t:"fill",q:"A probe is 6371 km above Earth's surface (one Earth radius up). What is g there?",a:2.45,tol:0.02,unit:"m/s²",
   why:"It's 2 Earth radii from the centre, twice as far, so g = 9.8/2² = 2.45 m/s². 4.9 m/s² divides by 2 instead of 2²."},
  {t:"mc",q:"Why do astronauts on the ISS float?",ans:"They and the station are falling freely together",wrong:["There's no gravity in space","They're too far away for Earth to pull them","The station's spin cancels gravity"],
   why:"Gravity there is about 89% of its ground value. Everything falls together, so nothing pushes on the astronauts and they feel weightless."},
  /* 6.67e-11 × 7.35e22/(1.737e6)² = 1.62 */
  {t:"fill",q:"The Moon has mass 7.35×10²² kg and radius 1.737×10⁶ m. What is g on its surface? Use G = 6.67×10⁻¹¹ N·m²/kg².",a:1.625,tol:0.02,unit:"m/s²",
   why:"g = GM/R² = 6.67×10⁻¹¹ × 7.35×10²² / (1.737×10⁶)² = 1.62 m/s², about a sixth of Earth's."},
  {t:"mc",q:"Earth pulls a falling apple down with 1.0 N. What force does the apple exert on Earth?",ans:"1.0 N upward",wrong:["Almost zero","1.0 N downward","It depends on how far it has fallen"],
   why:"Newton's third law: equal size, opposite direction. Earth's acceleration from it is tiny because Earth's mass is huge."},
  /* 80 × 8.68 = 694 */
  {t:"fill",q:"An 80 kg astronaut is on the ISS, 400 km up, where g = 8.68 m/s². What is the gravitational force on them?",a:694,tol:0.02,unit:"N",
   why:"F = mg = 80 × 8.68 = 694 N, nearly the 784 N they weigh on the ground. They float because they're in free fall, not because the force is gone."},
  {t:"order",q:"Rank these places by the strength of Earth's gravity, weakest first.",items:["geostationary orbit, 35,800 km up","one Earth radius up, 6371 km","the ISS, 400 km up","Earth's surface"],
   why:"g = 9.8 × (6371/d)², with d from the centre: 0.224, 2.45, 8.68 and 9.8 m/s²."},
  {t:"match",q:"Match each change to what happens to the gravitational force.",pairs:[["double one mass","× 2"],["double the distance","÷ 4"],["triple the distance","÷ 9"],["halve the distance","× 4"]],
   why:"F ∝ m₁m₂/r²: the force is proportional to each mass and to 1 over the distance squared."},
  {t:"spot",q:"A student explains why astronauts float. Which line first goes wrong?",lines:["The ISS orbits about 400 km above the ground.","That's so far up that there's no gravity there.","So the astronauts float."],bad:1,
   why:"400 km is small next to Earth's 6371 km radius; gravity there is about 89% of its ground value. They float because they're in free fall."}
 ]},

{id:"p1-circ-5",lv:3,title:"Orbits",demo:"ph-orbit",eqs:["p1-circ"],
 rc:[
  /* 0 · hook (Newton's cannon) */
  {p:[{t:"p",x:"Fire a cannonball sideways from a very tall mountain. The faster you fire it, the farther it lands."},
      {t:"p",x:"Fast enough, and the ground curves away as quickly as the ball falls. It never lands: it's in orbit."}]},
  /* 1 · orbit speed · Guess */
  {p:[{t:"p",x:"For a circular orbit, gravity provides the centripetal force:"},
      {t:"eq",eq:"G M m / r^2 = m v^2 / r",cap:"M Earth's mass, m the satellite's"},
      {t:"eq",eq:"v = √{G M / r}",cap:"the satellite's mass m cancels"}],
   g:{at:2,q:"A satellite twice as heavy goes into the same orbit. What speed does it need?",o:[
    ["The same speed",1,"Twice the mass feels twice the pull but also needs twice the force to turn. m cancels."],
    ["A faster speed",0,"It feels more gravity, but it also needs more force to turn by the same amount. They cancel."]]}},
  /* 2 · ISS worked. GM = 3.986e14, r = 6.771e6: v = 7670 m/s, T = 92.4 min */
  {p:[{t:"p",x:"For Earth, GM = 3.986×10¹⁴ m³/s². The ISS orbits 6771 km from the centre:"},
      {t:"step",f:"v = √(3.986×10¹⁴ / 6.771×10⁶)",v:"7670",u:"m/s"},
      {t:"step",f:"T = 2π × 6.771×10⁶ / 7670",v:"5547",u:"s",fin:1},
      {t:"take",x:"That's 92.4 minutes per lap: about 16 sunrises a day."}]},
  /* 3 · Kepler's third · Fill "slower" */
  {p:[{t:"eq",eq:"T^2 = 4π^2 r^3 / (G M)",cap:"Kepler's third law · circular orbit"},
      {t:"p",x:"Higher orbits are [[slower]], and they have farther to go, so each lap takes longer."}]},
  /* 4 · geostationary. T = 86,164 s → r = 42,164 km, h ≈ 35,800 km, v = 3.07 km/s */
  {p:[{t:"p",x:"Raise the orbit until one lap takes 23.9 h, the time Earth takes to spin once:"},
      {t:"vt",l:"r from Earth's centre",v:"42,164",u:"km"},
      {t:"take",x:"About 35,800 km up. Over the equator, such a satellite stays above one spot: geostationary. Satellite TV dishes point at it and never move."}]},
  /* 5 · Moon. r = 384,400 km → T ≈ 27 days */
  {p:[{t:"p",x:"The same law reaches the Moon, 384,400 km away:"},
      {t:"tbl",head:["Orbit","Speed","One lap"],rows:[["ISS","7.67 km/s","92 min"],["Geostationary","3.07 km/s","1 day"],["Moon","1.02 km/s","27 days"]]}]}
 ],
 qs:[
  /* √(3.986e14/7e6) = 7546 m/s */
  {t:"fill",q:"A satellite orbits 7000 km from Earth's centre. What is its speed, in km/s? (GM = 3.986×10¹⁴ m³/s²)",a:7.546,tol:0.02,unit:"km/s",
   why:"v = √(GM/r) = √(3.986×10¹⁴ / 7.0×10⁶) = 7546 m/s = 7.55 km/s. Remember to change km to m first."},
  {t:"mc",q:"A 500 kg satellite and a 5000 kg satellite share the same circular orbit. How do their speeds compare?",ans:"They're the same",wrong:["The heavier one is 10 times faster","The lighter one is faster","The heavier one is a little faster"],
   why:"v = √(GM/r) has no satellite mass in it: m cancels between gravity and the centripetal force."},
  /* 2π(7e6)/7546 = 5829 s = 97.1 min */
  {t:"fill",q:"The same satellite (7000 km from the centre, 7546 m/s). How long does one orbit take, in minutes?",a:97.1,tol:0.02,unit:"min",
   why:"T = 2πr/v = 2π × 7.0×10⁶ / 7546 = 5829 s = 97.1 min."},
  {t:"mc",q:"A satellite is boosted to a higher circular orbit. Compared with before, it moves…",ans:"slower, and takes longer per lap",wrong:["faster, and takes longer per lap","faster, and takes less time per lap","at the same speed, but takes longer"],
   why:"v = √(GM/r) falls as r grows, and the path is longer too, so the period grows a lot: T² ∝ r³."},
  {t:"mc",q:"How long does a geostationary satellite take for one orbit?",ans:"About one day",wrong:["About 90 minutes","About 12 hours","About a month"],
   why:"It matches Earth's spin (23.9 h), so it stays above the same spot on the equator. 90 minutes is low orbit, 12 hours is GPS, a month is the Moon."},
  {t:"mc",q:"A satellite's orbit radius is made 4 times bigger. By what factor does its period change?",ans:"× 8",wrong:["× 4","× 2","× 16"],
   why:"T² ∝ r³, so T ∝ r^1.5. 4^1.5 = √64 = 8."},
  /* GPS T = 11.97 h → r = 26,561 km, h = 20,190 km */
  {t:"fill",q:"GPS satellites orbit once every 11.97 hours. How far are they from Earth's centre, in km? (GM = 3.986×10¹⁴ m³/s²)",a:26560,tol:0.02,unit:"km",
   why:"r³ = GMT²/(4π²) with T = 43,090 s: r³ = 1.874×10²² m³, so r = 2.656×10⁷ m = 26,560 km (about 20,200 km above the ground)."},
  {t:"order",q:"Rank these orbits by period, shortest first.",items:["the ISS, 400 km up","GPS, 20,200 km up","geostationary, 35,800 km up","the Moon, 384,000 km away"],
   why:"Higher orbits take longer: about 92 minutes, 12 hours, 1 day and 27 days."},
  {t:"match",q:"Match each orbit to its speed.",pairs:[["the ISS, 400 km up","7.67 km/s"],["GPS, 20,200 km up","3.87 km/s"],["geostationary","3.07 km/s"],["the Moon","1.02 km/s"]],
   why:"v = √(GM/r): the farther from Earth's centre, the slower the orbit."},
  {t:"spot",q:"A student works out what speed a satellite needs. Which line first goes wrong?",lines:["Gravity provides the centripetal force: GMm/r² = mv²/r.","So v = √(GM/r).","A heavier satellite feels more gravity, so it needs to go faster."],bad:2,
   why:"m cancels in the first line, which is why v = √(GM/r) has no satellite mass. More gravity is matched by more mass to turn."}
 ]}
]);
