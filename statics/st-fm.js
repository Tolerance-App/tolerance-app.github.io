/* Statics · Forces and moments (unit "fm"). Lesson data only; format in docs/PHYSICS.md, course plan in
   docs/STATICS_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: statics/demos-forces.js.
   Course conventions: x right, y up, counterclockwise moment positive. g = 9.81 m/s².
   st-fm-1  demo st-resultant
   st-fm-2  demo st-moment
   st-fm-3  demo st-couple
   st-fm-4  demo st-equiv */
PH.unit({course:"st",section:"Forces and equilibrium",branch:"Forces and moments",ready:true,
 eqb:{"st-fm":["Forces and moments",[
 ["x component","Fx = F·cos(θ)","Fx x component (N), F force (N), θ angle measured from the +x axis"],
 ["y component","Fy = F·sin(θ)","Fy y component (N), F force (N), θ angle measured from the +x axis"],
 ["Resultant size","R = √(Rx² + Ry²)","R resultant force (N), Rx sum of x components (N), Ry sum of y components (N)"],
 ["Moment of a force","M = F·d","M size of the moment about a point (N·m), F force (N), d perpendicular distance from the point to the force's line of action (m)"],
 ["Moment from components","M = x·Fy − y·Fx","M moment about the origin (N·m, counterclockwise positive), x and y a point on the force's line (m), Fx and Fy force components (N)"],
 ["Couple","M = F·d","M moment of the couple (N·m), F size of each of the two forces (N), d perpendicular distance between their lines (m)"],
 ["Single-force location","x = M/R","x distance from A to the resultant's line (m), M total moment about A (N·m), R resultant force (N); loads all perpendicular to the line measured along"]]]}},[

{id:"st-fm-1",lv:1,title:"Forces as vectors",demo:"st-resultant",eqs:["st-fm"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Two people pull a stuck car with ropes at an angle to each other. The car feels one combined pull, and it's [[weaker]] than the two pulls added up."},
      {t:"p",x:"Forces have direction as well as size, and statics keeps track of both."}]},
  /* 1 · three properties · Guess */
  {p:[{t:"p",x:"A force has a **size** (in newtons), a **direction** and a **point of application**."},
      {t:"p",x:"Two 100 N ropes pull one hook."},
      {t:"take",x:"The total depends on the angle between them: 200 N when they point the same way, zero when they point opposite ways."}],
   g:{at:2,q:"Is the total pull on the hook always 200 N?",o:[
    ["No: it depends on the angle",1,"Forces add as vectors, tip to tail, not as plain numbers."],
    ["Yes: 100 + 100",0,"Sizes only add directly when both forces point the same way."]]}},
  /* 2 · components. 200cos30 = 173.2, 200 sin30 = 100 */
  {p:[{t:"eq",eq:"F_x = F cos θ",cap:"θ measured from +x · x right, y up"},
      {t:"eq",eq:"F_y = F sin θ",cap:"same θ"},
      {t:"vt",l:"200 N at 30° above +x",v:"F_x = 173, F_y = 100",u:"N"}]},
  /* 3 · angle from vertical · Fill */
  {p:[{t:"p",x:"Check which axis the angle is measured from."},
      {t:"p",x:"If the angle is measured from the **vertical**, sine and cosine [[swap]]: the component along the vertical gets the cosine."},
      {t:"take",x:"120 N at 25° from vertical: 50.7 N across, 109 N up."}]},
  /* 4 · worked resultant. 100@30 + 80@120: Rx = 86.60 − 40 = 46.60, Ry = 50 + 69.28 = 119.28, R = 128.1, θ = 68.7° */
  {p:[{t:"p",x:"A hook is pulled by 100 N at 30° and 80 N at 120°, both from +x."},
      {t:"step",f:"R_x = 86.6 − 40.0",v:"46.6",u:"N"},
      {t:"step",f:"R_y = 50.0 + 69.3",v:"119",u:"N"},
      {t:"step",f:"R = √{R_x^2 + R_y^2}",v:"128",u:"N",fin:1},
      {t:"take",x:"Direction: tan θ = R_y / R_x, so θ = 68.7°."}]},
  /* 5 · 3D. 260 N along (3,4,12), length 13: 60, 80, 240 */
  {p:[{t:"p",x:"In 3D, add a z component. The **direction cosines** are the cosines of the angles to the x, y and z axes."},
      {t:"eq",eq:"F_x = F cos θ_x",cap:"likewise y and z · cos²θ_x + cos²θ_y + cos²θ_z = 1"},
      {t:"vt",l:"260 N along (3, 4, 12), a length of 13",v:"60, 80, 240",u:"N"},
      {t:"p",x:"The closer a force leans to an axis, the [[larger]] its component along it."}]}
 ],
 qs:[
  /* 500 cos35 = 409.6 */
  {t:"fill",q:"A cable pulls on an anchor with 500 N at 35° above the horizontal. What is the horizontal component?",a:409.6,tol:0.02,unit:"N",
   why:"Fx = 500 cos 35° = 410 N. 287 N is the vertical component: sine and cosine swapped."},
  /* 120 cos25 = 108.76 */
  {t:"fill",q:"A rope pulls with 120 N at 25° from the vertical. What is its vertical component?",a:108.8,tol:0.02,unit:"N",
   why:"The angle is measured from vertical, so vertical gets the cosine: 120 cos 25° = 109 N. 50.7 N is the horizontal part."},
  {t:"mc",q:"A 30 N force and a 40 N force act on one point at right angles. What is the size of their resultant?",ans:"50 N",wrong:["70 N","10 N","35 N"],
   why:"R = √(30² + 40²) = 50 N. 70 N adds the sizes (only right if parallel), 10 N subtracts them (only if opposite)."},
  {t:"mc",q:"Which three things determine what a force does to a rigid body?",ans:"Size, direction and where it acts",wrong:["Size and direction only","Size and the object's mass","Direction and the time it acts"],
   why:"The same size and direction at a different place can turn the body differently, so the point of application matters."},
  {t:"mc",q:"Two forces of 60 N act on a ring in exactly opposite directions. What is the resultant?",ans:"Zero",wrong:["120 N","60 N","85 N"],
   why:"Their components cancel. 120 N adds sizes, 85 N is what you'd get at right angles."},
  /* 400@30 + 250@135: Rx = 346.41 − 176.78 = 169.63; Ry = 200 + 176.78 = 376.78; R = 413.2 */
  {t:"fill",q:"The pin shown is pulled by 400 N at 30° and 250 N at 135°, both from +x. What is the size of the resultant?",a:413.2,tol:0.02,unit:"N",
   why:"Rx = 346 − 177 = 170 N and Ry = 200 + 177 = 377 N, so R = √(170² + 377²) = 413 N. 650 N adds the sizes.",
   fig:{cap:"Two pulls on one pin",demo:"st-resultant",v:{q:1,F1:400,a1:30,F2:250,a2:135,F3:0,a3:0}}},
  {t:"order",q:"Two forces of 50 N act on a point. Rank these angles between them by the size of the resultant, smallest first.",items:["180° apart","120° apart","90° apart","0° apart"],
   why:"R is 0, 50, 71 and 100 N. The closer the directions, the bigger the sum."},
  {t:"match",q:"Match each 10 N force to its (x, y) components in newtons.",pairs:[["10 N at 0°","(10, 0)"],["10 N at 90°","(0, 10)"],["10 N at 180°","(−10, 0)"],["10 N at 270°","(0, −10)"]],
   why:"Angles run counterclockwise from +x: right, up, left, down."},
  {t:"spot",q:"A student adds a 60 N force at 0° and an 80 N force at 90°. Which line first goes wrong?",lines:["Rx = 60 N and Ry = 80 N.","R = 60 + 80 = 140 N.","θ = tan⁻¹(80/60) = 53°."],bad:1,
   why:"Perpendicular components combine by Pythagoras: R = √(60² + 80²) = 100 N."},
  /* 100² − 60² = 6400 → 80 */
  {t:"fill",q:"A 100 N force lies in the x–y plane. Its x component is 60 N and its y component is positive. What is the y component?",a:80,tol:0.02,unit:"N",
   why:"Fy = √(100² − 60²) = 80 N. 40 N subtracts the sizes directly."}
 ]},

{id:"st-fm-2",lv:1,title:"Moment of a force",demo:"st-moment",eqs:["st-fm"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A shelf bracket holds a stack of books out from the wall. The screws feel the books pulling the bracket down and also trying to rotate it off the wall."},
      {t:"p",x:"That turning effect is the **moment** (you met it as torque in Physics 1)."}]},
  /* 1 · definition · Fill */
  {p:[{t:"eq",eq:"M = F d",cap:"about a point · counterclockwise +"},
      {t:"p",x:"$d$ is the perpendicular distance from the point to the force's **line of action**. Move the same force's line farther away and the moment gets [[bigger]]."}]},
  /* 2 · perpendicular distance · Guess */
  {p:[{t:"p",x:"A 100 N force acts at the end of a bracket. The straight-line distance from the wall point O to that end is 0.36 m."},
      {t:"p",x:"Its line of action passes 0.20 m from O."},
      {t:"take",x:"M = 100 × 0.20 = 20 N·m. The perpendicular distance counts, not the distance to where the force is applied."}],
   g:{at:2,q:"Which distance goes in M = Fd?",o:[
    ["0.20 m, to the line",1,"d is the shortest distance from O to the force's line."],
    ["0.36 m, to the point",0,"That only works if the force is at right angles to the line from O."]]}},
  /* 3 · components */
  {p:[{t:"eq",eq:"M = x F_y − y F_x",cap:"(x, y) = where the force acts, from O · CCW +"},
      {t:"p",x:"**Varignon's theorem:** the moment of a force [[equals]] the sum of the moments of its components."},
      {t:"take",x:"You don't need to find d: resolve the force into components and use the coordinates."}]},
  /* 4 · worked. F = 250 N at 60°, point (0.40, 0.15): Fx = 125, Fy = 216.5; M = 0.40×216.5 − 0.15×125 = 86.6 − 18.75 = 67.85 */
  {p:[{t:"p",x:"250 N at 60° from +x acts at (0.40, 0.15) m from O."},
      {t:"step",f:"F_x = 250 cos 60°, F_y = 250 sin 60°",v:"125, 217",u:"N"},
      {t:"step",f:"M = 0.40 × 216.5 − 0.15 × 125",v:"67.9",u:"N·m",fin:1},
      {t:"take",x:"Positive, so counterclockwise."}]},
  /* 5 · line through O · Fill */
  {p:[{t:"p",x:"If the force's line passes through O, then d = 0."},
      {t:"p",x:"The moment is then [[zero]], however large the force."},
      {t:"take",x:"Taking moments about a point removes every force whose line runs through it."}]}
 ],
 qs:[
  {t:"fill",q:"A 200 N force acts at right angles to a bracket arm, 0.30 m from the wall point. What is the moment about that point?",a:60,tol:0.02,unit:"N·m",
   why:"M = Fd = 200 × 0.30 = 60 N·m. Dividing gives 667, which isn't a moment."},
  /* 80 × 0.25 × sin60 = 17.32 */
  {t:"fill",q:"An 80 N force acts 0.25 m from point O, at 60° to the line from O to where the force acts. What is the size of its moment about O?",a:17.32,tol:0.02,unit:"N·m",
   why:"d = 0.25 sin 60° = 0.217 m, so M = 80 × 0.217 = 17.3 N·m. 20 N·m uses the full 0.25 m; 10 N·m uses cosine."},
  {t:"mc",q:"A force's line of action passes straight through point P. What is its moment about P?",ans:"Zero",wrong:["F times the distance to where it acts","Half of its largest value","It depends on the force's size"],
   why:"The perpendicular distance from P to the line is zero, so M = F × 0."},
  {t:"mc",q:"With x right, y up and counterclockwise positive, a force pushes straight down at a point to the right of O. Its moment about O is…",ans:"negative (clockwise)",wrong:["positive (counterclockwise)","zero","impossible to tell"],
   why:"x > 0 and Fy < 0, so M = xFy is negative: pushing down on the right turns clockwise."},
  {t:"mc",q:"You slide a force along its line of action. What happens to its moment about a point O?",ans:"Nothing: d is unchanged",wrong:["It grows as the force moves away","It shrinks to zero","It flips sign"],
   why:"The perpendicular distance from O to the line is the same wherever on the line the force sits."},
  /* Fx = 300cos(−25) = 271.9, Fy = −126.8; M = 0.50×(−126.8) − 0.25×271.9 = −63.39 − 67.97 = −131.4 */
  {t:"fill",q:"A 300 N force at −25° from +x acts at the end of the bracket shown. What is the size of its moment about O?",a:131.4,tol:0.02,unit:"N·m",
   why:"Fx = 272 N, Fy = −127 N. M = 0.50 × (−127) − 0.25 × 272 = −131 N·m (clockwise). 4.6 N·m comes from letting the two parts cancel with a sign slip.",
   fig:{cap:"Bracket, wall at O",demo:"st-moment",v:{q:1,F:300,th:-25,x:.5,y:.25}}},
  {t:"order",q:"Each force is 100 N. Rank by the size of its moment about the pivot, smallest first.",items:["0.80 m away, along the line to the pivot","0.20 m away, at right angles","0.60 m away, at 30° to the line to the pivot","0.50 m away, at right angles"],
   why:"0, 20, 30 and 50 N·m. The 0.80 m force has no moment because its line passes through the pivot."},
  {t:"match",q:"Match each idea to what it is.",pairs:[["M = Fd","d is perpendicular to the force's line"],["M = xFy − yFx","moment from components"],["Varignon","moments of components add up"],["sign +","counterclockwise"]],
   why:"Fd and xFy − yFx give the same moment, because the moments of the components add up (Varignon). Counterclockwise is positive."},
  {t:"spot",q:"Find the moment about O of a 100 N downward force at (0.40, 0.30) m. Which line first goes wrong?",lines:["Fx = 0 and Fy = −100 N.","The moment arm is the straight distance to the point, √(0.40² + 0.30²) = 0.50 m.","M = 100 × 0.50 = 50 N·m clockwise."],bad:1,
   why:"The arm is perpendicular to the force's line. The force is vertical, so d is the horizontal 0.40 m, giving 40 N·m clockwise."},
  /* 90 / 0.45 = 200 */
  {t:"fill",q:"A bolt needs 90 N·m. You push at right angles at 0.45 m from it. What force do you need?",a:200,tol:0.02,unit:"N",
   why:"F = M/d = 90/0.45 = 200 N.",vary:{"vars": {"M": {"def": 90, "min": 40, "max": 150, "step": 10}, "d": {"def": 0.45, "min": 0.2, "max": 0.6, "step": 0.05}}, "a": "M/d", "ok": "a>=100&&a<=500", "q": "A bolt needs {M} N·m. You push at right angles at {d:.2} m from it. What force do you need?", "why": "F = M/d = {M}/{d:.2} = {a} N."}}
 ]},

{id:"st-fm-3",lv:2,title:"Couples",demo:"st-couple",eqs:["st-fm"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Turn a steering wheel with both hands: one pushes up, the other pulls down. The wheel spins on its column without being shoved sideways."},
      {t:"p",x:"That pair of forces is a **couple**."}]},
  /* 1 · definition */
  {p:[{t:"p",x:"A couple is two forces that are **equal** in size, **opposite** in direction and **parallel**, on different lines."},
      {t:"eq",eq:"M = F d",cap:"d = perpendicular distance between the two lines"},
      {t:"vt",l:"40 N each, 0.30 m apart",v:"12",u:"N·m"}]},
  /* 2 · no resultant · Guess */
  {p:[{t:"p",x:"Add the two forces of a couple as vectors."},
      {t:"take",x:"They cancel: a couple has no resultant force. It can only turn a body, never push it."}],
   g:{at:1,q:"What is the net force of a couple?",o:[
    ["Zero",1,"Equal and opposite vectors add to nothing."],
    ["2F",0,"That adds the sizes and ignores that the directions are opposite."]]}},
  /* 3 · same moment about every point. About p, left force up at 0, right down at d: F(0−p) − F(d−p) = −Fd */
  {p:[{t:"p",x:"Put the upward force at 0 and the downward force at $d$. Take moments about a point at $p$."},
      {t:"step",f:"M = F(0 − p) − F(d − p)",v:"−F d",fin:1},
      {t:"p",x:"The point $p$ [[cancels]] out."}]},
  /* 4 · free vector · Fill */
  {p:[{t:"p",x:"So a couple's moment is the same about every point, and you can slide or turn it in its plane."},
      {t:"p",x:"It has the same external effect [[anywhere]] on the body. A couple is a **free vector**."},
      {t:"take",x:"A pure moment like this is often drawn as a curved arrow."}]},
  /* 5 · equivalent couples. 60×0.20 = 12; 120×0.10 = 12 */
  {p:[{t:"p",x:"Couples with the same moment and sense are equivalent on a rigid body."},
      [{t:"pc",l:"60 N forces",c:"0.20 m apart",v:"12 N·m"},{t:"pc",l:"120 N forces",c:"0.10 m apart",v:"12 N·m"}],
      {t:"take",x:"Twice the force with [[half]] the spacing gives the same moment, though the local stresses differ."}]}
 ],
 qs:[
  {t:"fill",q:"Two 25 N forces form a couple, with 0.40 m between their lines. What is the size of its moment?",a:10,tol:0.02,unit:"N·m",
   why:"M = Fd = 25 × 0.40 = 10 N·m. 20 N·m counts both forces times the full d.",vary:{"vars": {"F": {"def": 25, "min": 10, "max": 60, "step": 5}, "d": {"def": 0.4, "min": 0.2, "max": 0.8, "step": 0.05}}, "calc": {"M2": "2*F*d"}, "a": "F*d", "q": "Two {F} N forces form a couple, with {d:.2} m between their lines. What is the size of its moment?", "why": "M = Fd = {F} × {d:.2} = {a} N·m. {M2} N·m counts both forces times the full d."}},
  {t:"fill",q:"A couple must supply 48 N·m using forces 0.25 m apart. How big is each force?",a:192,tol:0.02,unit:"N",
   why:"F = M/d = 48/0.25 = 192 N. Each force of the pair has that size."},
  {t:"mc",q:"About which point is the moment of a couple largest?",ans:"It is the same about every point",wrong:["Midway between the forces","On the line of one of the forces","Far from both forces"],
   why:"The two forces' distances change together, and their difference is always d."},
  {t:"mc",q:"What is the resultant force of a couple?",ans:"Zero",wrong:["Equal to one of the forces","Twice one of the forces","F times d"],
   why:"The forces are equal and opposite. F times d is a moment, not a force."},
  {t:"mc",q:"Which pair is a couple?",ans:"Equal, opposite, parallel forces on different lines",wrong:["Equal, opposite forces on the same line","Two equal forces in the same direction","Two perpendicular forces of equal size"],
   why:"Equal, opposite, parallel forces on different lines cancel as forces but still turn the body. On the same line, they cancel with no moment. Same-direction forces add to a net force, and perpendicular forces have a resultant."},
  /* 80 × 0.50 × sin30 = 20 */
  {t:"fill",q:"Two opposite 80 N forces act on a plate at points 0.50 m apart. The line joining the points is at 30° to the forces. What is the moment of the couple?",a:20,tol:0.02,unit:"N·m",
   why:"d is the perpendicular distance between the lines, 0.50 sin 30° = 0.25 m, so M = 80 × 0.25 = 20 N·m. 40 N·m uses the full 0.50 m."},
  {t:"order",q:"Rank these couples by the size of their moment, smallest first.",items:["100 N forces, 0.05 m apart","20 N forces, 0.40 m apart","60 N forces, 0.20 m apart","30 N forces, 0.60 m apart"],
   why:"M = Fd: 5, 8, 12 and 18 N·m."},
  {t:"match",q:"Match each situation to the idea.",pairs:[["steering wheel, two hands","an everyday couple"],["move a couple elsewhere on the body","same moment (free vector)"],["add the two forces","zero resultant"],["double d, keep F","moment doubles"]],
   why:"A couple is pure turning: size F d, same everywhere."},
  {t:"spot",q:"A student finds the moment of a couple (50 N, 0.20 m apart). Which line first goes wrong?",lines:["The two forces are equal, opposite and parallel.","Their resultant is 100 N.","Their moment is 50 × 0.20 = 10 N·m."],bad:1,
   why:"Opposite forces add to zero, not 100 N."},
  /* moment about a point 0.30 left of the left force: up F at 0.30, down F at 0.50: 40×0.30 − 40×0.50 = −8 */
  {t:"fill",q:"On the bar shown, a 40 N force points up and a 40 N force points down 0.20 m to its right. What is the size of the total moment about a point 0.30 m left of the upward force?",a:8,tol:0.02,unit:"N·m",
   why:"40 × 0.30 − 40 × 0.50 = −8 N·m. It equals F d = 40 × 0.20: the point didn't matter. 32 N·m adds the two parts; 20 N·m is the downward force's moment alone.",
   fig:{cap:"A couple on a bar",demo:"st-couple",v:{q:1,F:40,d:.2,p:-.3}}}
 ]},

{id:"st-fm-4",lv:3,title:"Equivalent force–couple systems",demo:"st-equiv",eqs:["st-fm"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A bridge deck carries many wheels at once. The engineer doesn't track each one. They're replaced by one force and one moment that need the same support reactions (the forces inside the deck differ)."},
      {t:"p",x:"Two systems are **equivalent** when their total forces [[match]] and so do their moments about every point."}]},
  /* 1 · sliding vs moving · Guess */
  {p:[{t:"p",x:"You may slide a force along its own line of action without changing its effect on a rigid body."},
      {t:"take",x:"Moving the force sideways to a parallel line changes its moment, so you must add a couple to keep the total moment the same."}],
   g:{at:1,q:"Can you move a force to any point without changing its effect?",o:[
    ["No: only along its own line",1,"Off its line, the moment about every point changes."],
    ["Yes: it's the same force",0,"Same size and direction, but a different line: the turning effect differs."]]}},
  /* 2 · force + couple. 200 N × 0.40 m = 80 N·m */
  {p:[{t:"p",x:"A 200 N force pushes down 0.40 m right of A. Move it to A:"},
      {t:"step",f:"couple added = 200 × 0.40",v:"80",u:"N·m",fin:1},
      {t:"take",x:"Equivalent system: 200 N down at A plus an 80 N·m clockwise couple."}]},
  /* 3 · reducing several. 100@0.5, 200@1.5, 100@2.5: R = 400, M = 50 + 300 + 250 = 600 */
  {p:[{t:"p",x:"Loads of 100, 200 and 100 N push down at 0.5, 1.5 and 2.5 m from A."},
      {t:"step",f:"R = 100 + 200 + 100",v:"400",u:"N"},
      {t:"step",f:"M_A = 100(0.5) + 200(1.5) + 100(2.5)",v:"600",u:"N·m",fin:1},
      {t:"p",x:"So the equivalent system at A is 400 N down plus a 600 N·m clockwise couple."}]},
  /* 4 · one force. x = 600/400 = 1.5 */
  {p:[{t:"p",x:"Now place R where, with no couple, it makes the same 600 N·m about A:"},
      {t:"eq",eq:"x = M_A / R",cap:"loads all perpendicular to the beam"},
      {t:"vt",l:"here",v:"x = 600/400 = 1.50",u:"m"},
      {t:"p",x:"If the loads are arranged symmetrically, R acts in the [[middle]] of them."}]},
  /* 5 · worked check. 300@1, 100@2, 200@4: R 600, M 300+200+800 = 1300, x = 2.17 */
  {p:[{t:"p",x:"Loads of 300, 100 and 200 N at 1, 2 and 4 m from A."},
      {t:"step",f:"R = 300 + 100 + 200",v:"600",u:"N"},
      {t:"step",f:"x = (300 × 1 + 100 × 2 + 200 × 4) / 600",v:"2.17",u:"m",fin:1},
      {t:"take",x:"Check: x must lie [[between]] the first and last load."}]}
 ],
 qs:[
  {t:"fill",q:"A 150 N force pushes down 0.60 m right of point A. What couple must you add if you move the force to A?",a:90,tol:0.02,unit:"N·m",
   why:"Couple = 150 × 0.60 = 90 N·m, clockwise, the moment the force had about A.",
   fig:{cap:"The original load",demo:"st-equiv-move",v:{q:1,F:150,x:.6}}},
  {t:"mc",q:"Which change to a force leaves its effect on a rigid body unchanged?",ans:"Sliding it along its line of action",wrong:["Moving it sideways to a parallel line","Reversing it","Rotating it about its point of action"],
   why:"Only sliding along the line keeps the same force and the same moment about every point."},
  {t:"mc",q:"When are two force systems equivalent?",ans:"Same resultant force and same moment about every point",wrong:["Same resultant force only","Same number of forces","Same moment about one point only"],
   why:"Both the push and the turning must match. With equal resultants, matching at one point makes them match at all."},
  {t:"mc",q:"A single force of 400 N replaces several downward loads. What fixes where it must act?",ans:"Its moment must equal the loads' total moment",wrong:["It goes at the middle of the beam","It goes at the biggest load","It goes at the average of the positions"],
   why:"x = ΣM/R weights each position by its force. A plain average ignores the sizes."},
  /* R = 600, M = 1300 */
  {t:"fill",q:"Downward loads act at distances from end A: 300 N at 1 m, 100 N at 2 m and 200 N at 4 m. How far from A is the single resultant?",a:2.167,tol:0.02,unit:"m",
   why:"x = (300 × 1 + 100 × 2 + 200 × 4)/600 = 1300/600 = 2.17 m. 2.33 m is the plain average of the positions, ignoring the sizes."},
  /* 100/250 = 0.40 */
  {t:"fill",q:"At A there is 250 N down and a 100 N·m clockwise couple. How far right of A must a single 250 N downward force act to replace both?",a:0.4,tol:0.02,unit:"m",
   why:"d = M/F = 100/250 = 0.40 m. A downward force to the right of A turns clockwise, as needed."},
  {t:"order",q:"Rank these loads by the couple needed to move each to point A, smallest first.",items:["500 N at 0.05 m","100 N at 0.40 m","200 N at 0.30 m","150 N at 0.60 m"],
   why:"Couple = F × d: 25, 40, 60 and 90 N·m."},
  {t:"match",q:"Match each step of reducing loads to a resultant.",pairs:[["R","sum of the forces"],["MA","sum of moments about A"],["x = MA/R","where the single force acts"],["sliding along the line","costs no couple"]],
   why:"Add forces, add moments, then place the resultant."},
  {t:"spot",q:"A student reduces loads of 100 N at 1 m and 300 N at 3 m from A. Which line first goes wrong?",lines:["R = 400 N down.","MA = 100(1) + 300(3) = 1000 N·m clockwise.","The resultant acts midway, at 2.0 m."],bad:2,
   why:"x = MA/R = 1000/400 = 2.5 m, nearer the bigger load."},
  /* R = 500, M = 75 + 300 + 200 = 575, x = 1.15 */
  {t:"fill",q:"Exam style: loads of 150 N, 250 N and 100 N push down at 0.50 m, 1.20 m and 2.00 m from end A. Reduce them to a single force: how far from A is it?",a:1.15,tol:0.02,unit:"m",
   why:"R = 500 N; MA = 150(0.50) + 250(1.20) + 100(2.00) = 575 N·m; x = 575/500 = 1.15 m. 1.23 m averages the positions.",
   fig:{cap:"Loads measured from A",demo:"st-equiv",v:{q:1,F1:150,F2:250,F3:100,x1:.5,x2:1.2,x3:2}}}
 ]}
]);
