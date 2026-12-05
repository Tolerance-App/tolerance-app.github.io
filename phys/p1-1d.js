/* Physics 1 · Motion in a line (unit "1d"). Lesson data only; format in docs/PHYSICS.md and codex/tasks/physics.md.
   p1-1d-1, -2, -4, -5 written by Claude 2026-12-04. p1-1d-3 is Claude's reference lesson for the physics courses (cards, figures, questions). */
PH.unit({course:"p1",section:"Describing motion",branch:"Motion in a line",ready:true,
 eqb:{"p1-kin":["Motion in a line",[
 ["Average velocity","v = (x − x0)/t","v average velocity (m/s), x final position (m), x0 start position (m), t time taken (s)"],
 ["Average acceleration","a = (v − v0)/t","a average acceleration (m/s²), v final velocity (m/s), v0 initial velocity (m/s), t time taken (s)"],
 ["Velocity, constant a","v = v0 + a·t","v velocity (m/s), v0 initial velocity (m/s), a constant acceleration (m/s²), t time (s)"],
 ["Position, constant a","x = x0 + v0·t + ½·a·t²","x position (m), x0 start position (m), v0 initial velocity (m/s), a constant acceleration (m/s²), t time (s)"],
 ["No time, constant a","v = √(v0² + 2·a·(x − x0))","v speed (m/s, the positive root), v0 initial velocity (m/s), a constant acceleration (m/s²), x position (m), x0 start position (m)"]]]}},[
{id:"p1-1d-1",lv:1,title:"Position, displacement and distance",demo:"ph-pos",eqs:["p1-kin"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A runner finishes a 400 m lap right where they started."},
      {t:"p",x:"They ran 400 m, yet they're 0 m from the start. Physics keeps those two numbers apart."}]},
  /* 1 · position · Fill "which side" */
  {p:[{t:"p",x:"First pick an **origin**, the point $x = 0$, and which way is positive."},
      {t:"p",x:"**Position** $x$ says where the object is, in metres. Its sign tells you [[which side]] of the origin it's on."},
      {t:"vt",l:"3 m left of the origin, right positive",v:"x = −3",u:"m"}]},
  /* 2 · displacement · no interaction. −5 − 2 = −7 m */
  {p:[{t:"vars",lab:"First, the symbols",vars:[["Δx","displacement: the change in position, in m"],["x_f","final position"],["x_i","initial position"]]},
      {t:"eq",eq:"Δx = x_f − x_i",cap:"depends only on where it starts and ends"},
      {t:"vt",l:"from x = 2 m to x = −5 m",v:"Δx = −7",u:"m"}]},
  /* 3 · distance vs displacement · Guess. 0 → +8 → +3: distance 8 + 5 = 13 m, displacement +3 m */
  {p:[{t:"p",x:"A cart rolls from $x = 0$ out to $x = 8 m$, then back to $x = 3 m$."},
      [{t:"pc",l:"Displacement",c:"start to end, with a sign",v:"+3 m"},{t:"pc",l:"Distance",c:"every metre covered",v:"8 + 5 = 13 m"}],
      {t:"take",x:"They match only if the object never turns around."}],
   g:{at:1,q:"How far did the cart travel in total?",o:[
    ["13 m",1,"8 m out plus 5 m back: distance counts both legs."],
    ["3 m",0,"That's the displacement, start to end. The cart covered more ground than that."],
    ["11 m",0,"That adds 8 and 3, but the trip back was from 8 m to 3 m: 5 m, not 3."]]}},
  /* 4 · motion diagram · Guess, figure: gaps 6, 4.5, 3, 1.5 m (shrinking) */
  {p:[{t:"p",x:"A **motion diagram** shows the object at equal time steps, like a strobe photo."},
      {t:"p",x:"Equal gaps: steady speed. Growing gaps: speeding up. Shrinking gaps: slowing down."}],
   g:{at:1,q:"The dots get closer together toward the right. What is the object doing?",o:[
    ["Slowing down",1,"It covers less ground in each equal time step."],
    ["Speeding up",0,"Speeding up would cover more ground each step, so the gaps would grow."]]}},
  /* 5 · worked example. east +: +30 then −50: distance 80 m, displacement −20 m */
  {p:[{t:"giv",rows:[["walk east","30","m"],["then west","50","m"]]},
      {t:"step",f:"distance = 30 + 50",v:"80",u:"m"},
      {t:"step",f:"Δx = +30 + (−50)",v:"−20",u:"m",fin:1},
      {t:"take",x:"Check: the walker ends 20 m west of the start, so Δx is negative with east positive."}]}
 ],
 figs:{4:{cap:"A ball drawn at five equal time steps, t₀ to t₄.",demo:"ph-dots",v:{p:0}}},
 qs:[
  {t:"mc",q:"A ball moves from x = 4 m to x = −2 m. What is its displacement?",ans:"−6 m",wrong:["+6 m","+2 m","−2 m"],
   why:"Δx = final − initial = −2 − 4 = −6 m. +6 m reverses final and initial; +2 m adds them; −2 m is the final position, not the change."},
  {t:"fill",q:"A dog runs 12 m east, then 5.0 m west. What total distance does it run?",a:17,tol:0.02,unit:"m",
   why:"Distance counts every metre: 12 + 5.0 = 17 m. 7 m is the displacement."},
  {t:"fill",q:"Same dog: 12 m east, then 5.0 m west, with east positive. What is its displacement?",a:7,tol:0.02,unit:"m",
   why:"Δx = +12 + (−5.0) = +7.0 m, east of the start. 17 m is the distance, which ignores direction."},
  {t:"mc",q:"When is the distance travelled equal to the size of the displacement?",ans:"When the object never turns around",wrong:["Always","Only when it starts at the origin","Only when its speed is constant"],
   why:"Turning back adds distance but takes away displacement. Where it starts and how fast it goes don't matter."},
  {t:"mc",q:"A runner completes one full 400 m lap, finishing at the start line. What is the displacement?",ans:"0 m",wrong:["400 m","200 m","127 m"],
   why:"Start and finish are the same point, so Δx = 0. 400 m is the distance; 200 m is half a lap; 127 m is 400/π, the diameter if the lap were a circle."},
  {t:"mc",q:"The motion diagram shows a cart at equal time steps. What is it doing?",ans:"Moving at a steady speed",wrong:["Speeding up","Slowing down","Standing still"],
   fig:{cap:"A ball drawn at five equal time steps, t₀ to t₄.",demo:"ph-dots",v:{p:1}},
   why:"Equal gaps in equal times mean the same distance each step: steady speed. Growing gaps would be speeding up, shrinking ones slowing down, and a standing cart would show one dot."},
  {t:"order",q:"Rank these trips by displacement, most negative first (right is positive).",items:["3 m right, then 8 m left","2 m left, then 1 m left","6 m right, then 6 m left","4 m right, then 2 m right"],
   why:"Displacements: +3 − 8 = −5 m, −2 − 1 = −3 m, +6 − 6 = 0 and +4 + 2 = +6 m. The longest trip (12 m) has zero displacement."},
  {t:"match",q:"Match each word to its meaning.",pairs:[["origin","the point where x = 0"],["position","where the object is, measured from the origin"],["displacement","the change in position, final minus initial"],["distance","the total length of the path, always positive"]],
   why:"Position is a place; displacement is a change of place with a sign; distance adds up every metre of the path regardless of direction."},
  {t:"spot",q:"A walker goes 5 m east, then 5 m west. Which line first goes wrong?",lines:["Distance = 5 + 5 = 10 m.","Displacement = 5 + 5 = 10 m.","So the walker ends 10 m from the start."],bad:1,
   why:"With east positive, Δx = +5 + (−5) = 0. The walker is back at the start. The last line follows from the wrong displacement."},
  /* demo ph-pos: x0 = −6, turns at −0.67 m, ends at −9 m: Δx = −9 − (−6) = −3 m; distance 5.33 + 8.33 = 13.7 m */
  {t:"mc",q:"In the demo, a cart starts at x = −6 m, rolls right to x = −0.7 m, then back left to x = −9 m. What is its displacement?",ans:"−3 m",wrong:["−9 m","13.7 m","+3 m"],
   why:"Δx = final − initial = −9 − (−6) = −3 m. −9 m is the final position; 13.7 m is the distance (5.33 m right plus 8.33 m left); +3 m flips the subtraction."}
 ]},
{id:"p1-1d-2",lv:1,title:"Velocity and x–t graphs",demo:"ph-vel",eqs:["p1-kin"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"After a drive with red lights, a map app says \"average speed 48 km/h\". The speedometer showed 0, 70 and everything between."},
      {t:"p",x:"Both are right. One is an average over the whole trip; the other is the value at one instant."}]},
  /* 1 · average velocity · no interaction. 30/6.0 = 5.0 m/s */
  {p:[{t:"vars",lab:"First, the symbols",vars:[["v_{avg}","average velocity, in m/s"],["Δx","displacement, in m"],["Δt","time taken, in s"]]},
      {t:"eq",eq:"v_{avg} = Δx / Δt",cap:"over the whole time interval Δt"},
      {t:"vt",l:"Δx = +30 m in 6.0 s",v:"v_{avg} = 5.0",u:"m/s"}]},
  /* 2 · avg speed vs avg velocity · Guess. 400/80 = 5.0 m/s; 0/80 = 0 */
  {p:[{t:"p",x:"**Average speed** uses distance instead: distance ÷ time. It has no sign."},
      [{t:"pc",l:"Average speed",c:"400 m ÷ 80 s",v:"5.0 m/s"},{t:"pc",l:"Average velocity",c:"0 m ÷ 80 s",v:"0 m/s"}],
      {t:"take",x:"Back where you started, the average velocity is zero however fast you ran."}],
   g:{at:1,q:"A runner does one 400 m lap in 80 s, ending at the start. What is the average velocity?",o:[
    ["0 m/s",1,"The displacement is zero, so Δx/Δt is zero."],
    ["5.0 m/s",0,"That's the average speed, distance over time. Velocity uses displacement."]]}},
  /* 3 · slope of x–t · Fill "faster", figure. (12 − 0)/4.0 = 3.0 m/s */
  {p:[{t:"p",x:"On a position–time graph, the **slope** is the velocity: rise $Δx$ over run $Δt$."},
      {t:"step",f:"slope = (12 − 0) / 4.0",v:"3.0",u:"m/s"},
      {t:"p",x:"A steeper line means a [[faster]] object; a flat line means it's at rest."}]},
  /* 4 · height ≠ slope · Guess, figure. A: 10 → 15 m in 5 s (1.0 m/s); B: 0 → 15 m in 5 s (3.0 m/s) */
  {p:[{t:"p",x:"Two carts, A and B. At $t = 2$ s, A is at 12 m and B at 6 m."},
      {t:"take",x:"Height is position; slope is velocity. B is behind but faster: 3.0 m/s against 1.0 m/s."}],
   g:{at:1,q:"At t = 2 s, which cart is moving faster?",o:[
    ["B",1,"Its line is steeper: 15 m in 5 s against A's 5 m in 5 s."],
    ["A",0,"A's line is higher, so A is further along. But speed is the slope, and A's line is flatter."]]}},
  /* 5 · tangent, figure x = t². tangent at t = 2 through (1,0) and (3,8): slope 8/2 = 4.0 m/s (= 2t) */
  {p:[{t:"p",x:"A curved x–t graph means the velocity is changing. The velocity at one instant is the slope of the **tangent** line there."},
      {t:"step",f:"slope at t = 2 s: 8 / 2",v:"4.0",u:"m/s"},
      {t:"take",x:"Where the curve is flat for an instant, the object is stopped for an instant."}]},
  /* 6 · negative slope · no interaction. (4 − 12)/2.0 = −4.0 m/s; speed 4.0 m/s */
  {p:[{t:"p",x:"A line sloping down means the position is decreasing: moving in the negative direction."},
      {t:"vt",l:"from 12 m to 4 m in 2.0 s",v:"v = −4.0",u:"m/s"},
      {t:"take",x:"**Speed** is the size of the velocity: 4.0 m/s here. Velocity adds the direction, shown by the sign."}]}
 ],
 figs:{
  3:{cap:"A cart's position rises steadily from 0 to 12 m in 4.0 s.",plot:{x:"t (s)",y:"x (m)",xr:[0,5],yr:[0,15],xs:1,ys:5,h:150,lines:[{pts:[[0,0],[4,12]]}],pts:[{at:[4,12],l:"12 m",a:"end",dx:-8,dy:-6}]}},
  4:{cap:"Positions of carts A and B.",plot:{x:"t (s)",y:"x (m)",xr:[0,5.5],yr:[0,18],xs:1,ys:5,h:150,lines:[{pts:[[0,10],[5,15]],l:"A",lat:[0.4,10.4]},{pts:[[0,0],[5,15]],c:"orange",l:"B",lat:[1.2,3.6]}],vl:[2]}},
  5:{cap:"x = t² (m, s). The orange tangent touches the curve at t = 2 s.",plot:{x:"t (s)",y:"x (m)",xr:[0,4],yr:[0,16],xs:1,ys:4,h:150,lines:[{fn:"x*x",from:0,to:4},{pts:[[1,0],[3,8]],c:"orange"}],pts:[{at:[2,4]}]}}},
 qs:[
  {t:"mc",q:"A cyclist rides 120 m along a straight road in 15 s. What is the average velocity?",ans:"8.0 m/s",wrong:["1800 m/s","0.125 m/s","135 m/s"],
   why:"average velocity = Δx/Δt = 120/15 = 8.0 m/s. 1800 multiplies; 0.125 divides time by distance; 135 adds the two numbers."},
  /* (5 − 25)/4.0 = −5.0 */
  {t:"fill",q:"A cart's position changes from x = 25 m to x = 5 m in 4.0 s. What is its average velocity?",a:-5,tol:0.02,unit:"m/s",
   why:"average velocity = (5 − 25)/4.0 = −20/4.0 = −5.0 m/s. The minus sign means it moved in the negative direction. +5.0 drops the sign."},
  /* 120 km in 2.0 h = 60 km/h */
  {t:"mc",q:"You drive 60 km north in 1.0 h, then 60 km back south in 1.0 h. What is your average speed for the whole trip?",ans:"60 km/h",wrong:["0 km/h","120 km/h","30 km/h"],
   why:"Average speed = distance/time = 120 km / 2.0 h = 60 km/h. 0 km/h is the average velocity (you're back home); 120 forgets the second hour; 30 uses the 60 km displacement of one leg over both hours."},
  /* (17 − 2)/5 = 3.0 */
  {t:"fill",q:"The graph shows a cart's position. What is its velocity?",a:3,tol:0.02,unit:"m/s",
   fig:{cap:"x rises from 2 m to 17 m in 5.0 s.",plot:{x:"t (s)",y:"x (m)",xr:[0,6],yr:[0,20],xs:1,ys:5,h:150,lines:[{pts:[[0,2],[5,17]]}],pts:[{at:[0,2],l:"2 m",dx:7,dy:4},{at:[5,17],l:"17 m",a:"end",dx:-8,dy:-6}]}},
   why:"Slope = (17 − 2)/5.0 = 3.0 m/s. 3.4 m/s divides the final position by the time, forgetting the cart started at 2 m."},
  {t:"mc",q:"The graph shows two carts. Which statement is true at t = 3 s?",ans:"P is ahead, but Q is faster",wrong:["P is ahead and faster","Q is ahead and faster","They have the same speed"],
   fig:{cap:"Positions of carts P and Q.",plot:{x:"t (s)",y:"x (m)",xr:[0,5.5],yr:[0,24],xs:1,ys:5,h:150,lines:[{pts:[[0,12],[5,17]],l:"P",lat:[0.4,12.6]},{pts:[[0,0],[5,20]],c:"orange",l:"Q",lat:[1.2,4.6]}],vl:[3]}},
   why:"At 3 s, P is at 15 m and Q at 12 m, so P is ahead (higher line). Q's line is steeper (4.0 m/s against 1.0 m/s), so Q is faster. Height is position; slope is velocity."},
  /* x = 8t − 2t²: flat at t = 2 s (x = 8 m), back at 0 at t = 4 */
  {t:"mc",q:"The graph shows a ball's position. At what time is it momentarily at rest?",ans:"2.0 s",wrong:["0 s","4.0 s","1.0 s"],
   fig:{cap:"x = 8t − 2t² (m, s).",plot:{x:"t (s)",y:"x (m)",xr:[0,4.5],yr:[0,10],xs:1,ys:2,h:150,lines:[{fn:"8*x-2*x*x",from:0,to:4}]}},
   why:"At rest means zero slope: the top of the curve, t = 2.0 s. At 0 s and 4.0 s the position is 0 but the curve is steep, so it's moving fast; at 1.0 s it's still rising."},
  {t:"order",q:"Rank these x–t lines by velocity, most negative first.",items:["Falls 10 m in 2 s","Falls 3 m in 3 s","Stays flat","Rises 6 m in 2 s"],
   why:"Slopes: −5.0, −1.0, 0 and +3.0 m/s. A line that falls fast has the most negative velocity, even though its speed is the largest."},
  {t:"match",q:"Match each position–time graph to the motion.",pairs:[["Horizontal line","At rest"],["Straight line going up","Constant velocity in the + direction"],["Straight line going down","Constant velocity in the − direction"],["Curve getting steeper","Speeding up"]],
   why:"The slope is the velocity: zero for a flat line, constant for a straight one, and growing in size when the curve steepens."},
  {t:"spot",q:"A cart starts at x = 10 m and is at x = 2 m after 4.0 s. Which line first goes wrong?",lines:["Δx = 10 − 2 = 8 m.","Average velocity = 8 / 4.0 = 2.0 m/s.","The velocity is positive, so the cart moved in the +x direction."],bad:0,
   why:"Displacement is final minus initial: 2 − 10 = −8 m, so the average velocity is −2.0 m/s and the cart moved in the −x direction. The other lines follow from the flipped subtraction."}
 ]},
{id:"p1-1d-3",lv:2,title:"Acceleration and velocity–time graphs",demo:"ph-acc",eqs:["p1-kin"],
 rc:[
  /* 0 · hook · no interaction */
  {p:[{t:"p",x:"Your speedometer shows **velocity**. **Acceleration** is how fast that reading changes."},
      {t:"p",x:"It's what you feel. Cruising at a steady 100 km/h on a smooth road feels like sitting still; braking pushes you forward."}]},
  /* 1 · Legend → formula · Fill "twice the". 30/10 = 3.0 m/s² */
  {p:[{t:"vars",lab:"First, the symbols",vars:[["a","average acceleration, in m/s²"],["Δv","change in velocity: final minus initial, in m/s"],["Δt","time the change takes, in s"]]},
      {t:"eq",eq:"a = Δv / Δt",cap:"average over Δt; motion along one straight line"},
      {t:"p",x:"The same $Δv$ in half the time means [[twice the]] acceleration."},
      {t:"vt",l:"0 → 30 m/s in 10 s",v:"a = 3.0",u:"m/s²"}]},
  /* 2 · sign of a · Guess. Δv = −5 − (−2) = −3 m/s */
  {p:[{t:"p",x:"Acceleration has a sign, like velocity. Take right as positive."},
      {t:"step",f:"Δv = −5 − (−2)",v:"−3",u:"m/s"},
      {t:"take",x:"Same signs for $v$ and $a$: speeding up. Opposite signs: slowing down."}],
   g:{at:1,q:"A cart moving left speeds up: $v$ goes from −2 to −5 m/s. What sign is $a$?",o:[
    ["Negative",1,"Δv = −5 − (−2) = −3 m/s, so a is negative even though the cart speeds up."],
    ["Positive",0,"Speeding up doesn't make a positive. The sign of a is the direction the velocity changes: here, to the left."]]}},
  /* 3 · slope · worked steps, figure. (10 − 2)/4.0 = 2.0 m/s² */
  {p:[{t:"p",x:"On a velocity–time graph, the **slope** is the acceleration: rise $Δv$ over run $Δt$."},
      {t:"step",f:"Δv = 10 − 2",v:"8.0",u:"m/s"},
      {t:"step",f:"a = 8.0 / 4.0",v:"2.0",u:"m/s²",fin:1},
      {t:"take",x:"Flat line: zero acceleration. Steeper line: larger acceleration."}]},
  /* 4 · area · Guess, figure. 2.0×4.0 = 8.0; ½×4.0×8.0 = 16; total 24 m (check: average v 6.0 × 4.0 = 24) */
  {p:[{t:"p",x:"The **area** between the line and the time axis is the **displacement**: velocity × time, added up."},
      {t:"step",f:"rectangle  2.0 × 4.0",v:"8.0",u:"m"},
      {t:"step",f:"triangle  ½ × 4.0 × 8.0",v:"16",u:"m"},
      {t:"step",f:"Δx = 8.0 + 16",v:"24",u:"m",fin:1}],
   g:{at:1,q:"How far does the cart go in these 4.0 s?",o:[
    ["24 m",1,"A 2 m/s rectangle (8 m) plus the triangle on top (16 m)."],
    ["40 m",0,"That's 10 m/s for all 4 s, but the cart only reaches 10 m/s at the very end."],
    ["8 m",0,"8 m/s is the change in velocity, not the area."]]}},
  /* 5 · area below the axis · Fill "subtracts from". ½×2×4 = 4 m above, 4 m below */
  {p:[{t:"p",x:"Below the time axis $v$ is negative: the cart is moving backward."},
      {t:"p",x:"Area below the axis [[subtracts from]] the displacement."},
      [{t:"pc",l:"Displacement",c:"areas with their signs",v:"4 − 4 = 0 m"},{t:"pc",l:"Distance",c:"every area counted positive",v:"4 + 4 = 8 m"}]]}
 ],
 figs:{
  3:{cap:"A cart's velocity rises from 2 m/s to 10 m/s in 4.0 s.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,5],yr:[0,12],xs:1,ys:2,h:150,
     lines:[{pts:[[0,2],[4,10]]}],vl:[4],pts:[{at:[0,2],l:"2 m/s",dx:7,dy:4},{at:[4,10],l:"10 m/s",a:"end",dx:-8,dy:-6}]}},
  4:{cap:"Same cart. The shaded area, split into a rectangle and a triangle, is how far it went.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,5],yr:[0,12],xs:1,ys:2,h:150,
     lines:[{pts:[[0,2],[4,10]]},{pts:[[0,2],[4,2]],c:"mu",dash:true}],area:{line:0,from:0,to:4},vl:[4]}},
  5:{cap:"v falls from +4 m/s to −4 m/s in 4.0 s.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,5],yr:[-6,6],xs:1,ys:2,h:150,
     lines:[{pts:[[0,4],[4,-4]]}],area:{line:0,from:0,to:4}}}},
 qs:[
  {t:"mc",q:"A cart's velocity goes from 3.0 m/s to 9.0 m/s in 2.0 s along a straight track. What is its average acceleration?",ans:"3.0 m/s²",
   wrong:["6.0 m/s²","4.5 m/s²","12 m/s²"],
   why:"a = Δv/Δt = (9.0 − 3.0)/2.0 = 3.0 m/s². 6.0 is Δv not divided by the time; 4.5 divides the final velocity by the time instead of the change; 12 multiplies Δv by Δt."},
  {t:"fill",q:"A cyclist slows from 12.0 m/s to 4.0 m/s in 5.0 s, riding in the positive direction. What is the average acceleration?",a:-1.6,tol:0.02,unit:"m/s²",
   why:"a = (4.0 − 12.0)/5.0 = −8.0/5.0 = −1.6 m/s². It's negative because the velocity got smaller in the positive direction. +1.6 drops the sign; −8.0 forgets to divide by the time."},
  {t:"mc",q:"Take right as positive. Which cart is slowing down?",ans:"v = +3 m/s, a = −1 m/s²",
   wrong:["v = −3 m/s, a = −1 m/s²","v = +3 m/s, a = +1 m/s²","v = −3 m/s, a = 0"],
   why:"Slowing down means v and a point opposite ways: +3 and −1. With −3 and −1 both point left, so that cart speeds up to the left. +3 and +1 speed up to the right. a = 0 means the speed doesn't change."},
  {t:"fill",q:"The graph shows a cart's velocity on a straight track. What is its acceleration?",a:-2,tol:0.02,unit:"m/s²",
   fig:{cap:"Velocity of a cart, from 8 m/s down to 0 in 4.0 s.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,5],yr:[0,10],xs:1,ys:2,h:150,lines:[{pts:[[0,8],[4,0]]}]}},
   why:"Slope = Δv/Δt = (0 − 8)/4.0 = −2.0 m/s². The line falls, so the slope is negative. 2.0 drops the sign; −8 is Δv without dividing by the 4.0 s."},
  {t:"fill",q:"Same cart as the graph: velocity falls steadily from 8 m/s to 0 in 4.0 s. How far does it travel in those 4.0 s?",a:16,tol:0.02,unit:"m",
   fig:{cap:"Velocity of a cart, from 8 m/s down to 0 in 4.0 s.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,5],yr:[0,10],xs:1,ys:2,h:150,lines:[{pts:[[0,8],[4,0]]}]}},
   why:"Distance is the area under the v–t line: a triangle, ½ × 4.0 × 8 = 16 m. 32 m uses 8 m/s for the whole 4 s (a rectangle), but the cart is slowing the whole time."},
  {t:"order",q:"Rank these straight-track motions by acceleration, most negative first.",
   items:["Velocity drops 6 m/s in 2.0 s","Velocity drops 2 m/s in 4.0 s","Velocity stays at 5 m/s","Velocity rises 9 m/s in 3.0 s"],
   why:"a = Δv/Δt: −6/2.0 = −3.0, −2/4.0 = −0.50, 0, and +9/3.0 = +3.0 m/s². A big drop over a long time can be a gentler acceleration than a smaller drop over a short time."},
  {t:"match",q:"Match each velocity–time graph to the motion it shows.",
   pairs:[["Flat line above the time axis","Moving forward at constant speed"],["Line on the time axis","At rest"],["Straight line rising from zero","Speeding up from rest at a steady rate"],["Straight line falling to zero from above","Slowing to a stop while moving forward"]],
   why:"Height is velocity and slope is acceleration. Flat means a = 0; on the axis means v = 0; rising from zero is speeding up from rest; falling toward zero from above is slowing down while still moving forward."},
  {t:"spot",q:"A student's solution: a car speeds up steadily from rest to 12 m/s in 4.0 s. Which line has the mistake?",
   lines:["The v–t graph is a straight line from (0, 0) to (4.0 s, 12 m/s).","Acceleration: a = 12 / 4.0 = 3.0 m/s².","Displacement: area = 12 × 4.0 = 48 m.","So the car covers 48 m in the 4.0 s."],bad:2,
   why:"The area under a line from 0 to 12 m/s is a triangle: ½ × 4.0 × 12 = 24 m. 12 × 4.0 is the rectangle the car would cover at 12 m/s the whole time. The last line only repeats that wrong number."},
  {t:"mc",q:"The graph shows a cart's velocity: +6 m/s falling steadily to −2 m/s over 4.0 s. What is its displacement over the 4.0 s?",ans:"8 m",
   wrong:["10 m","9 m","12 m"],
   fig:{cap:"v(t) crosses zero at t = 3.0 s.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,5],yr:[-4,8],xs:1,ys:2,h:150,lines:[{pts:[[0,6],[4,-2]]}],area:{line:0,from:0,to:4}}},
   why:"The line crosses zero at 3.0 s. Above: ½ × 3.0 × 6 = 9 m forward. Below: ½ × 1.0 × 2 = 1 m backward. Displacement = 9 − 1 = 8 m. 10 m adds the backward part (that's the distance); 9 m stops at the axis; 12 m is a triangle that ignores the crossing."}
 ]},
{id:"p1-1d-4",lv:2,title:"Constant-acceleration equations",demo:"ph-suvat",eqs:["p1-kin"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A car at 25 m/s brakes hard. How far does it go before it stops?"},
      {t:"p",x:"A few equations answer every question like this, as long as the acceleration stays constant."}]},
  /* 1 · v = v0 + at · Fill "the same" */
  {p:[{t:"p",x:"With constant $a$, the v–t graph is a straight line of slope $a$."},
      {t:"p",x:"Each second, the velocity changes by [[the same]] amount: $a$."},
      {t:"eq",eq:"v = v_0 + a t",cap:"constant a · v₀ is the velocity at t = 0"}]},
  /* 2 · position from the area · figure. v0 = 4, a = 2, t = 5: 4×5 = 20 m; ½×2×25 = 25 m; total 45 m */
  {p:[{t:"p",x:"The displacement is the area under the v–t line: a rectangle plus a triangle."},
      {t:"eq",eq:"x − x_0 = v_0 t + ½ a t^2",cap:"constant a"},
      {t:"rel",x:"Here: 4 × 5 + ½ × 2 × 5² = 20 + 25 = 45 m"}]},
  /* 3 · choosing an equation · Guess, table with the no-t row highlighted */
  {p:[{t:"p",x:"Each constant-$a$ equation leaves out one quantity. Pick the one that leaves out what you don't know and don't need."},
      {t:"tbl",head:["Equation","Leaves out"],rows:[["v = v_0 + a t","x"],["x − x_0 = v_0 t + ½ a t^2","v"],["v^2 = v_0^2 + 2 a (x − x_0)","t"],["x − x_0 = ½ (v_0 + v) t","a"]],hi:[2,0]}],
   g:{at:1,q:"You know $v_0$, $v$ and $a$, and you want the distance. Which equation?",o:[
    ["The one without t",1,"t is neither known nor wanted, so use v² = v₀² + 2a(x − x₀)."],
    ["v = v₀ + at",0,"That one has no distance in it at all, and it needs t."]]}},
  /* 4 · worked stopping distance. 0 = 25.0² + 2(−7.00)Δx → Δx = 625/14.0 = 44.6 m; t = 25.0/7.00 = 3.57 s */
  {p:[{t:"giv",rows:[["v_0","25.0","m/s"],["v","0","m/s"],["a","−7.00","m/s²"]]},
      {t:"step",f:"Δx = (0 − 25.0^2) / (2 × −7.00)",v:"44.6",u:"m",fin:1},
      {t:"step",f:"t = 25.0 / 7.00",v:"3.57",u:"s"},
      {t:"take",x:"Check: a is negative because the car slows while moving forward, and Δx comes out positive."}]},
  /* 5 · constant a only · Guess */
  {p:[{t:"p",x:"A sports car's acceleration is biggest at the start and falls off as it gets faster."},
      [{t:"pc",l:"Use them",c:"steady braking, free fall without air resistance",v:"a constant ✓"},{t:"pc",l:"Don't",c:"a changes during the motion",v:"split it up",warn:1}],
      {t:"take",x:"Split a changing motion into pieces where a is constant, or use the graph."}],
   g:{at:1,q:"Can you use $x − x_0 = v_0 t + ½ a t^2$ for that whole run with one value of $a$?",o:[
    ["No",1,"Every one of these equations assumes a stays constant."],
    ["Yes, with the average a",0,"An average a gives the right final velocity but the wrong distance when a changes along the way."]]}}
 ],
 figs:{2:{cap:"v rises from 4 m/s to 14 m/s in 5.0 s. Rectangle: v₀t. Triangle: ½at².",plot:{x:"t (s)",y:"v (m/s)",xr:[0,6],yr:[0,16],xs:1,ys:4,h:150,lines:[{pts:[[0,4],[5,14]]},{pts:[[0,4],[5,4]],c:"mu",dash:true}],area:{line:0,from:0,to:5},vl:[5],labels:[{at:[2.5,1.6],l:"20 m"},{at:[3.6,6.2],l:"25 m"}]}}},
 qs:[
  /* 3.0 × 5.0 = 15.0 */
  {t:"fill",q:"A car starts from rest and accelerates at a constant 3.0 m/s² for 5.0 s. What is its final speed?",a:15,tol:0.02,unit:"m/s",
   why:"v = v₀ + at = 0 + 3.0 × 5.0 = 15 m/s. 37.5 is the distance, not the speed."},
  /* ½ × 3.0 × 25 = 37.5 */
  {t:"fill",q:"Same car: from rest at 3.0 m/s² for 5.0 s. How far does it travel?",a:37.5,tol:0.02,unit:"m",
   why:"Δx = v₀t + ½at² = 0 + ½ × 3.0 × 5.0² = 37.5 m. 75 m forgets the ½; 15 m is the final speed in m/s."},
  /* 20² / (2 × 5.0) = 40 */
  {t:"fill",q:"A bike at 20 m/s brakes at a constant 5.0 m/s² until it stops. How far does it travel while braking?",a:40,tol:0.02,unit:"m",
   why:"0 = v₀² + 2aΔx with a = −5.0: Δx = 400/10 = 40 m. 80 m forgets the 2; 4.0 m is the stopping time in seconds."},
  {t:"mc",q:"You know v₀, a and the displacement, and you need v. The time isn't given or asked for. Which equation do you use?",ans:"v² = v₀² + 2a(x − x₀)",wrong:["v = v₀ + at","x − x₀ = v₀t + ½at²","x − x₀ = ½(v₀ + v)t"],
   why:"It's the only one without t. The others all need the time, which you don't have."},
  {t:"mc",q:"When can you use the constant-acceleration equations?",ans:"Only while the acceleration stays constant",wrong:["Only when the object starts from rest","Only when the velocity is positive","For any motion in a straight line"],
   why:"Every one of them assumes constant a. Starting from rest (v₀ = 0) and negative velocities are fine; a changing acceleration is not."},
  /* 80² / (2 × 2.0) = 1600 */
  {t:"mc",q:"A plane needs 80 m/s to take off and accelerates at a constant 2.0 m/s² from rest. What is the shortest runway it can use?",ans:"1600 m",wrong:["3200 m","40 m","800 m"],
   why:"v² = 2aΔx → Δx = 80²/(2 × 2.0) = 1600 m. 3200 forgets the 2 in 2a; 40 is the time in seconds (80/2.0); 800 uses 4a instead of 2a."},
  /* d = v0²/(2|a|): 20/8 → 25; 15/3 → 37.5; 30/10 → 45; 10/1 → 50 */
  {t:"order",q:"Rank these braking cars by stopping distance, shortest first.",items:["20 m/s, braking at 8 m/s²","15 m/s, braking at 3 m/s²","30 m/s, braking at 10 m/s²","10 m/s, braking at 1 m/s²"],
   why:"d = v₀²/(2a): 400/16 = 25 m, 225/6 = 37.5 m, 900/20 = 45 m, 100/2 = 50 m. The slowest car stops last because its brakes are so weak."},
  {t:"match",q:"Match each equation to the quantity it leaves out.",pairs:[["v = v₀ + at","displacement"],["x − x₀ = v₀t + ½at²","final velocity v"],["v² = v₀² + 2a(x − x₀)","time"],["x − x₀ = ½(v₀ + v)t","acceleration"]],
   why:"Look for the quantity that isn't in the equation. That's the one you can skip finding."},
  {t:"spot",q:"A car at 30 m/s brakes at 6.0 m/s² to a stop. Which line first goes wrong?",lines:["At the stop, v = 0.","v² = v₀² + 2a(x − x₀).","0 = 900 + 2(6.0)Δx.","Δx = −75 m."],bad:2,
   why:"Braking while moving forward means a = −6.0 m/s²: 0 = 900 + 2(−6.0)Δx, so Δx = +75 m. Using +6.0 gives a negative distance, which the last line shows."},
  /* (4 + 16)/2 × 6.0 = 60 */
  {t:"fill",q:"The graph shows a cart's velocity. How far does it travel in the 6.0 s?",a:60,tol:0.02,unit:"m",
   fig:{cap:"v rises steadily from 4 m/s to 16 m/s in 6.0 s.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,7],yr:[0,20],xs:1,ys:4,h:150,lines:[{pts:[[0,4],[6,16]]}],area:{line:0,from:0,to:6},pts:[{at:[0,4],l:"4 m/s",dx:7,dy:12},{at:[6,16],l:"16 m/s",a:"end",dx:-8,dy:-6}]}},
   why:"Area = ½(v₀ + v)t = ½(4 + 16)(6.0) = 60 m, the same as v₀t + ½at² with a = 2.0 m/s². 96 m uses 16 m/s for the whole time; 36 m is only the triangle."}
 ]},
{id:"p1-1d-5",lv:3,title:"Free fall",demo:"ph-fall",eqs:["p1-kin"],
 rc:[
  /* 0 · hook. Apollo 15, 1971 */
  {p:[{t:"p",x:"In 1971 an Apollo 15 astronaut dropped a hammer and a falcon feather on the Moon at the same moment."},
      {t:"p",x:"With no air to slow the feather, they hit the ground together."}]},
  /* 1 · g, mass doesn't matter · Guess */
  {p:[{t:"p",x:"Near Earth's surface, with air resistance ignored, everything falls with the same acceleration $g$ = 9.8 m/s², straight down."},
      {t:"take",x:"Mass doesn't matter. Both balls speed up by 9.8 m/s every second and land together."}],
   g:{at:1,q:"A 1 kg ball and a 10 kg ball are dropped together, no air resistance. Which lands first?",o:[
    ["They land together",1,"Both have acceleration g, so they keep the same speed all the way down."],
    ["The 10 kg ball",0,"It's pulled harder, but it's also harder to speed up by the same factor. The acceleration is the same."]]}},
  /* 2 · equations with up positive · no interaction */
  {p:[{t:"p",x:"Take up as positive. Then $a = −g$, and the constant-acceleration equations become:"},
      {t:"eq",eq:"v = v_0 − g t",cap:"up positive · no air resistance · g = 9.8 m/s²"},
      {t:"eq",eq:"y = y_0 + v_0 t − ½ g t^2",cap:"same conditions"}]},
  /* 3 · at the top · Guess */
  {p:[{t:"p",x:"Throw a ball straight up. At the top, $v = 0$ for an instant."},
      {t:"p",x:"But the velocity is still changing: a moment earlier it was rising, a moment later it's falling."},
      {t:"take",x:"The acceleration is g downward the whole flight: going up, at the top, and coming down."}],
   g:{at:2,q:"What is the ball's acceleration at the very top?",o:[
    ["9.8 m/s² downward",1,"Gravity doesn't switch off. Zero velocity doesn't mean zero acceleration."],
    ["Zero",0,"If a were zero at the top, v would stay zero and the ball would hang there."]]}},
  /* 4 · worked example. 12.0/9.8 = 1.22 s; 12.0²/(2 × 9.8) = 7.35 m */
  {p:[{t:"giv",rows:[["v_0","12.0","m/s up"],["v at top","0","m/s"]]},
      {t:"step",f:"t_{top} = 12.0 / 9.8",v:"1.22",u:"s"},
      {t:"step",f:"h = 12.0^2 / (2 × 9.8)",v:"7.35",u:"m",fin:1},
      {t:"take",x:"Check the units: (m/s)² ÷ (m/s²) = m."}]},
  /* 5 · symmetry · Fill "the same" */
  {p:[{t:"p",x:"Coming down, it passes each height at [[the same]] speed it had going up."},
      [{t:"pc",l:"Time up",c:"launch to top",v:"1.22 s"},{t:"pc",l:"Time down",c:"top to launch height",v:"1.22 s"}],
      {t:"take",x:"It returns to the launch height at 12.0 m/s, now downward, 2.45 s after the throw."}]}
 ],
 qs:[
  /* 9.8 × 3.0 = 29.4 */
  {t:"mc",q:"A stone is dropped from rest. Ignoring air resistance, how fast is it falling after 3.0 s?",ans:"29.4 m/s",wrong:["9.8 m/s","44.1 m/s","3.27 m/s"],
   why:"v = gt = 9.8 × 3.0 = 29.4 m/s. 9.8 m/s is after 1 s only; 44.1 is the distance fallen (½gt², in m); 3.27 divides instead of multiplying."},
  /* ½ × 9.8 × 4.0 = 19.6 */
  {t:"fill",q:"A phone is dropped from rest. How far does it fall in the first 2.0 s? (No air resistance.)",a:19.6,tol:0.02,unit:"m",
   why:"y = ½gt² = ½ × 9.8 × 2.0² = 19.6 m. 39.2 forgets the ½; 9.8 uses t instead of t²."},
  /* 19.6²/(2 × 9.8) = 19.6 */
  {t:"fill",q:"A ball is thrown straight up at 19.6 m/s. How high does it rise above the launch point?",a:19.6,tol:0.02,unit:"m",
   why:"At the top v = 0: h = v₀²/(2g) = 19.6²/19.6 = 19.6 m. 39.2 forgets the 2 in 2g; 2.0 is the time to the top in seconds."},
  {t:"mc",q:"A ball is thrown straight up. What is its acceleration at the highest point?",ans:"9.8 m/s² downward",wrong:["Zero","9.8 m/s² upward","It depends on how hard it was thrown"],
   why:"Gravity acts the whole time, so a = g downward everywhere in the flight. v is zero at the top, a isn't. Throwing harder changes how high it goes, not g."},
  {t:"mc",q:"A bowling ball and a tennis ball are dropped from the same height at the same time. Ignoring air resistance, what happens?",ans:"They land at the same time",wrong:["The bowling ball lands first","The tennis ball lands first","The bowling ball lands first, but only from a great height"],
   why:"Without air resistance every object falls with the same acceleration g, whatever its mass. In real air a light, large object slows more, but the question removes air."},
  /* √(2 × 45.0 / 9.8) = 3.03 */
  {t:"fill",q:"A stone falls from rest off a 45.0 m cliff. How long does it take to reach the bottom? (No air resistance.)",a:3.03,tol:0.02,unit:"s",
   why:"45.0 = ½(9.8)t² → t = √(90.0/9.8) = 3.03 s. 9.18 s skips the square root; 4.59 s is 45/9.8, which forgets the ½."},
  /* thrown up at 15 m/s: v = 15 − 9.8t, zero at 1.53 s, −15 at 3.06 s */
  {t:"mc",q:"The graph shows the velocity of a ball thrown straight up (up positive). What does its slope tell you?",ans:"a = −9.8 m/s² the whole time, even where v = 0",wrong:["a is zero where the line crosses zero","a changes sign at the top","a is largest at the start"],
   fig:{cap:"Thrown up at 15 m/s; v reaches zero at 1.53 s.",plot:{x:"t (s)",y:"v (m/s)",xr:[0,3.5],yr:[-20,20],xs:1,ys:10,h:160,lines:[{pts:[[0,15],[3.06,-15]]}],pts:[{at:[1.53,0],l:"top",dx:6,dy:-8}]}},
   why:"One straight line means one constant slope: −9.8 m/s². Crossing zero is where v = 0 (the top), but the slope doesn't change there. Velocity changes sign; acceleration doesn't."},
  /* v0 = 10 m/s: |10 − 9.8t| at 0.20 → 8.04, 1.70 → 6.66, 0.50 → 5.10, 1.00 → 0.20 */
  {t:"order",q:"A ball is thrown up at 10 m/s. Rank these moments by its speed, fastest first.",items:["0.20 s after the throw","1.70 s after the throw","0.50 s after the throw","1.00 s after the throw"],
   why:"Speed = |10 − 9.8t|: 8.04, 6.66, 5.10 and 0.20 m/s. At 1.70 s it's on the way down, already moving fast again; 1.00 s is almost at the top (1.02 s)."},
  {t:"match",q:"Match each moment of a ball thrown straight up to its velocity and acceleration.",pairs:[["Rising","v up, a down"],["At the top","v zero, a down"],["Falling","v down, a down"],["Resting on the ground afterwards","v zero, a zero"]],
   why:"While it's in the air, a = g downward whatever it's doing. Only on the ground, when the ground holds it up, is the acceleration zero."},
  {t:"spot",q:"A ball is thrown up at 15 m/s. A student finds its maximum height. Which line first goes wrong?",lines:["At the top, v = 0.","v² = v₀² − 2g(y − y₀).","0 = 225 − 2(9.8)h.","h = 225 / 9.8 = 23.0 m."],bad:3,
   why:"Solving 0 = 225 − 19.6h gives h = 225/19.6 = 11.5 m. The last line dropped the 2."},
  /* symmetry: returns to launch height at the launch speed */
  {t:"mc",q:"A ball is thrown straight up at 12.0 m/s. How fast is it moving when it comes back down to the launch height? (No air resistance.)",ans:"12.0 m/s, downward",wrong:["0 m/s","24.0 m/s, downward","6.0 m/s, downward"],
   why:"The flight is symmetric: it passes each height at the same speed going down as going up, so it's back to 12.0 m/s, now downward. 0 m/s is the speed at the top; 24.0 adds the speeds; 6.0 halves it."}
 ]}

]);
