/* Physics 1 · Units, estimates and vectors (unit "vec"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04 against b144. Demos: phys/demos-vectors.js.
   p1-vec-1  7 cards (G 2, F 0)  qs: mc×4, fill×2, order, match, spot          demo ph-ruler, figure ph-units
   p1-vec-2  6 cards (G 2, F 1)  qs: mc×4, fill×2, order, match, spot          demo ph-fermi
   p1-vec-3  7 cards (G 2, F 1)  qs: mc×4, fill×3, order, match, spot          demo ph-vec
   p1-vec-4  6 cards (G 2, F 1)  qs: mc×3, fill×3, order, match, spot          demo ph-vecadd
   Calculus-only p1c-vec-1 is not written yet. */
PH.unit({course:"p1",section:"Describing motion",branch:"Units, estimates and vectors",ready:true,
 eqb:{"p1-vec":["Vectors",[
 ["x-component","Ax = A·cos(θ)","Ax x-component, A magnitude, θ angle from the +x axis, counterclockwise"],
 ["y-component","Ay = A·sin(θ)","Ay y-component, A magnitude, θ angle from the +x axis, counterclockwise"],
 ["Magnitude from components","A = √(Ax² + Ay²)","A magnitude, Ax x-component, Ay y-component"]]]}},[
{id:"p1-vec-1",lv:1,title:"Units and significant figures",demo:"ph-ruler",
 rc:[
  /* 0 · hook. Mars Climate Orbiter, 1999: one team's software gave impulse in pound-force seconds, the other expected newton seconds */
  {p:[{t:"p",x:"In 1999 NASA lost the **Mars Climate Orbiter**. One team's software gave results in pound-force seconds, but the other team's software read them as newton seconds."},
      {t:"p",x:"The arithmetic was fine. The units weren't. A number without its unit means nothing."}]},
  /* 1 · terms / table · no interaction */
  {p:[{t:"p",x:"Science uses one system, **SI**. Physics 1 needs three of its base units:"},
      {t:"tbl",head:["Quantity","Unit","Symbol"],rows:[["length","metre","m"],["mass","kilogram","kg"],["time","second","s"]]},
      {t:"p",x:"Every other unit is [[built from]] these. A newton is $1 kg·m/s^2$, the force that speeds 1 kg up by 1 m/s every second."}]},
  /* 2 · prefixes · Guess. 1 km = 10^3 m = 10^3 × 10^3 mm = 10^6 mm */
  {p:[{t:"p",x:"A **prefix** multiplies a unit by a power of ten."},
      {t:"tbl",head:["Prefix","Means","Example"],rows:[["k  kilo","10^3","1 km = 1000 m"],["c  centi","10^{-2}","1 cm = 0.01 m"],["m  milli","10^{-3}","1 mm = 0.001 m"],["µ  micro","10^{-6}","1 µm = 10^{-6} m"],["n  nano","10^{-9}","1 nm = 10^{-9} m"]]},
      {t:"step",f:"1 km = 10^3 × 10^3 mm",v:"10^6",u:"mm"}],
   g:{at:2,q:"How many millimetres are in one kilometre?",o:[
    ["10^6",1,"1 km is 1000 m and each metre is 1000 mm: 1000 × 1000 = 10^6."],
    ["10^3",0,"That's metres in a kilometre. Each of those metres still holds 1000 mm."],
    ["10^9",0,"That's three factors of 1000. A kilometre to a millimetre is only two."]]}},
  /* 3 · worked example, conversion as multiplying by 1. 72 × 1000 / 3600 = 20.0 m/s */
  {p:[{t:"p",x:"To convert, multiply by fractions that equal 1, like $1000 m / 1 km$. The quantity [[stays the same]]; only the unit changes."},
      {t:"giv",rows:[["speed","72","km/h"]]},
      {t:"step",f:"72 km/h × 1000 m/km",v:"72 000",u:"m/h"},
      {t:"step",f:"72 000 m/h ÷ 3600 s/h",v:"20.0",u:"m/s",fin:1},
      {t:"take",x:"Units cancel like numbers: km over km, h over h."}]},
  /* 4 · area conversion · Guess, figure ph-units square 1 m. (100 cm)^2 = 10^4 cm²; (100 cm)^3 = 10^6 cm³ = 1000 L */
  {p:[{t:"p",x:"1 m = 100 cm. Now picture a square 1 m on each side."},
      {t:"step",f:"1 m^2 = (100 cm)^2",v:"10 000",u:"cm^2"},
      {t:"take",x:"Square the factor for area and cube it for volume: 1 m³ = 10⁶ cm³ = 1000 litres."}],
   g:{at:1,q:"How many square centimetres fit in one square metre?",o:[
    ["10 000",1,"100 rows of 100 little squares: the factor 100 gets squared."],
    ["100",0,"100 is the length factor. An area has two lengths, so the factor is used twice."]]}},
  /* 5 · sig figs, counting · no interaction. 0.0045 → 2; 2.50 → 3; 3.0 × 10^3 → 2 */
  {p:[{t:"p",x:"**Significant figures** are the digits that were actually measured. A ruler with millimetre marks reads 12.3 cm, which has three."},
      {t:"tbl",head:["Written","Sig figs","Why"],rows:[["0.0045 m","2","leading zeros only place the point"],["2.50 m","3","the last zero was measured"],["3.0 × 10^3 m","2","the zero before × 10^3 was measured"]]},
      {t:"take",x:"More digits claim [[more precision]]. Write only what you measured."}]},
  /* 6 · sig figs in arithmetic · Guess. 3.0/7.0 = 0.428571… → 0.43 (2 s.f.); 12.1 + 0.37 = 12.47 → 12.5 (1 decimal place) */
  {p:[{t:"p",x:"A calculator gives $3.0 m ÷ 7.0 s$ = 0.428571 m/s."},
      [{t:"pc",l:"× and ÷",c:"keep the fewest sig figs",v:"0.43 m/s"},{t:"pc",l:"+ and −",c:"keep the fewest decimal places",v:"12.1 + 0.37 = 12.5"}],
      {t:"take",x:"Extra digits from a calculator add no real precision. Round the answer to match the inputs."}],
   g:{at:1,q:"Both inputs have 2 significant figures. What should you write?",o:[
    ["0.43 m/s",1,"Two sig figs in, two out."],
    ["0.428571 m/s",0,"The calculator's digits claim a precision the 3.0 m and 7.0 s never had."]]}}
 ],
 figs:{4:{cap:"A 1 m square. Each grey square is 10 cm × 10 cm and holds 100 squares of 1 cm².",demo:"ph-units",v:{sh:2,L:1}}},
 qs:[
  /* 90/3.6 = 25.0 */
  {t:"mc",q:"A car drives at 90 km/h. What is that in m/s?",ans:"25.0 m/s",wrong:["324 m/s","1.50 m/s","90 000 m/s"],
   why:"90 × 1000 m ÷ 3600 s = 25.0 m/s. 324 multiplies by 3.6 instead of dividing; 1.50 divides by 60 (minutes, not seconds); 90 000 converts km to m but forgets hours to seconds."},
  /* 2.5 × 10^4 = 25 000 */
  {t:"fill",q:"A tabletop has an area of 2.5 m². What is its area in cm²?",a:25000,tol:0.02,unit:"cm²",
   why:"1 m² = (100 cm)² = 10 000 cm², so 2.5 m² = 25 000 cm². 250 cm² uses the length factor 100 instead of 100²."},
  {t:"mc",q:"How many significant figures does 0.00620 m have?",ans:"3",wrong:["2","5","6"],
   why:"The leading zeros only place the decimal point. The 6, the 2 and the final 0 were measured. 2 drops the final 0, which counts because a trailing zero after the decimal point is written only if it was measured. 5 and 6 count the leading zeros."},
  /* 1 m³ = 1000 L → 1.50 m³ = 1500 L */
  {t:"fill",q:"One cubic metre holds 1000 litres. How many litres does a 1.50 m³ water tank hold?",a:1500,tol:0.02,unit:"L",
   why:"1.50 m³ × 1000 L/m³ = 1500 L. The factor 1000 is already the cubed one (1 m³ = 10⁶ cm³ and 1 L = 1000 cm³)."},
  /* 4.0/3.0 = 1.333 → 1.3 */
  {t:"mc",q:"A runner covers 4.0 m in 3.0 s. The calculator shows 1.333333. What speed should you write?",ans:"1.3 m/s",wrong:["1.333333 m/s","1.33 m/s","1 m/s"],
   why:"Dividing two values with 2 significant figures gives 2: 1.3 m/s. 1.333333 and 1.33 claim digits the measurements don't have; 1 m/s throws away one that they do."},
  {t:"mc",q:"Which length measurement is the most precise?",ans:"12.35 cm",wrong:["12 cm","12.4 cm","0.1 m"],
   why:"12.35 cm is known to 0.01 cm, the smallest step of the four. 12 cm is known to 1 cm, 12.4 cm to 0.1 cm, and 0.1 m only to 0.1 m (10 cm). More decimal places in the same unit means a finer measurement."},
  /* 800 nm = 0.8 µm; 0.05 mm = 50 µm; 2e-4 m = 200 µm; 0.3 cm = 3000 µm */
  {t:"order",q:"Rank these lengths from smallest to largest.",items:["800 nm","0.05 mm","2 × 10⁻⁴ m","0.3 cm"],
   why:"In micrometres: 800 nm = 0.8 µm, 0.05 mm = 50 µm, 2 × 10⁻⁴ m = 200 µm, 0.3 cm = 3000 µm. Convert to one unit before comparing; the prefix matters more than the digits."},
  {t:"match",q:"Match each prefix to what it multiplies by.",pairs:[["k (kilo)","10³"],["c (centi)","10⁻²"],["m (milli)","10⁻³"],["µ (micro)","10⁻⁶"]],
   why:"kilo = thousand, centi = hundredth, milli = thousandth, micro = millionth. Lowercase m (milli) and the unit m (metre) look alike: 1 mm is a thousandth of a metre."},
  {t:"spot",q:"A student converts 3.0 m² to cm². Which line first goes wrong?",lines:["1 m = 100 cm.","So 1 m² = 100 cm².","3.0 m² × 100 = 300 cm².","Answer: 300 cm²."],bad:1,
   why:"1 m² = (100 cm)² = 10 000 cm², so the answer is 30 000 cm². The later lines only carry the wrong factor forward."}
 ]},

{id:"p1-vec-2",lv:1,title:"Estimates and unit checks",demo:"ph-fermi",
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"About how many times will your heart beat in your life? You don't need a calculator to get close."},
      {t:"p",x:"Physicists estimate first. An estimate shows the size of an answer and catches a wrong one before it costs anything."}]},
  /* 1 · order of magnitude · Guess. 365 × 24 × 3600 = 3.15 × 10^7 s → 10^7 */
  {p:[{t:"p",x:"The **order of magnitude** of a number is its nearest power of ten. A 1.7 m person is about $10^0$ m; Everest, 8849 m, is about $10^4$ m."},
      {t:"step",f:"365 × 24 × 3600",v:"3.15 × 10^7",u:"s"},
      {t:"take",x:"A year is about 10⁷ seconds, a handy number to remember."}],
   g:{at:1,q:"What is the order of magnitude of the number of seconds in a year?",o:[
    ["10^7",1,"365 days × 24 h × 3600 s = 3.15 × 10⁷ s."],
    ["10^5",0,"That's about one day (86 400 s). A year is 365 of those."],
    ["10^9",0,"That's about 30 years of seconds."]]}},
  /* 2 · worked Fermi estimate. 70/60 = 1.17 beats/s; 80 × 3.15e7 = 2.52e9 s; 1.17 × 2.52e9 = 2.9e9 ≈ 3 × 10^9 */
  {p:[{t:"p",x:"A **Fermi estimate** breaks a question into pieces you can guess, then multiplies."},
      {t:"step",f:"70 beats/min ÷ 60",v:"1.2",u:"beats/s"},
      {t:"step",f:"80 yr × 3.15 × 10^7 s/yr",v:"2.5 × 10^9",u:"s"},
      {t:"step",f:"1.2 × 2.5 × 10^9",v:"3 × 10^9",u:"beats",fin:1},
      {t:"take",x:"Each guess can be off a little, but the power of ten [[barely moves]]."}]},
  /* 3 · dimensions · Fill "the same". [v] = L/T, [a] = L/T² */
  {p:[{t:"vars",lab:"Every quantity is built from",vars:[["L","length (m)"],["M","mass (kg)"],["T","time (s)"]]},
      {t:"p",x:"Speed is length per time, $L/T$. Acceleration is speed per time, $L/T^2$."},
      {t:"p",x:"Both sides of a correct equation must have [[the same]] dimensions."},
      {t:"eq",eq:"[x] = L",cap:"[x] means the dimensions of x, so every term in a formula for x must be a length"}]},
  /* 4 · dimensional check · Guess. [v t²] = (m/s)(s²) = m·s ≠ m */
  {p:[{t:"p",x:"Check a formula someone hands you: $x = v·t^2$ for a distance."},
      {t:"step",f:"[v t^2] = (m/s) · s^2",v:"m·s",u:""},
      {t:"take",x:"A distance must come out in metres. m·s isn't a distance, so the formula is wrong, whatever numbers it gives."}],
   g:{at:1,q:"Could $x = v·t^2$ give a distance?",o:[
    ["No",1,"Its units come out as m·s, not m."],
    ["Yes, if the numbers fit",0,"Numbers can match by luck. Units can't: m·s is never a length."]]}},
  /* 5 · what the check can't catch · no interaction */
  {p:[{t:"eq",eq:"x = x_0 + v_0 t + ½ a t^2",cap:"for constant a. Every term is in metres."},
      {t:"p",x:"Each term passes: m, (m/s)(s) = m, (m/s²)(s²) = m."},
      [{t:"pc",l:"Catches",c:"a wrong power or a missing quantity",v:"v t² ✗"},{t:"pc",l:"Can't catch",c:"a missing pure number",v:"½ ?",warn:1}],
      {t:"take",x:"Passing the unit check means a formula [[might]] be right. Failing means it's wrong."}]}
 ],
 qs:[
  {t:"mc",q:"What is the order of magnitude of 8000 m?",ans:"10⁴ m",wrong:["10³ m","10⁸ m","10⁵ m"],
   why:"8000 = 8 × 10³, which is closer to 10⁴ (10 000) than to 10³ (1000). 10⁸ counts the digits wrong; 10⁵ is 100 000."},
  {t:"mc",q:"Which formula could give the speed v of an object that has fallen a height h, with g in m/s²?",ans:"v = √(2gh)",wrong:["v = 2gh","v = √(2g/h)","v = gh²"],
   why:"√(2gh): √((m/s²)(m)) = √(m²/s²) = m/s ✓. 2gh is m²/s²; √(2g/h) is √(1/s²) = 1/s; gh² is m³/s². Only one is a speed."},
  /* 70 × 60 × 24 = 100 800 */
  {t:"fill",q:"A resting heart beats 70 times a minute. How many beats is that in one day?",a:100800,tol:0.02,unit:"beats",
   why:"70 × 60 min × 24 h = 100 800, about 10⁵. 4200 is one hour only; 1680 multiplies 70 by 24 and forgets the 60 minutes in each hour."},
  {t:"mc",q:"What are the units of a·t, an acceleration times a time?",ans:"m/s",wrong:["m/s²","m","m·s"],
   why:"(m/s²)(s) = m/s, a velocity. It is the at term in v = v₀ + at. m/s² forgets to multiply by s; m would need s² (that's ½at²); m·s would need s³."},
  /* 10 × 8.0 × 3.0 = 240 m³; × 1.2 = 288 kg */
  {t:"fill",q:"A classroom is 10 m × 8.0 m × 3.0 m. Each cubic metre of air has a mass of 1.2 kg. What is the mass of the air in the room?",a:288,tol:0.02,unit:"kg",
   why:"Volume = 10 × 8.0 × 3.0 = 240 m³; mass = 240 × 1.2 = 288 kg, about the mass of four people. 28.8 kg uses 24 m³ (a factor of ten lost); 200 kg divides by 1.2 instead of multiplying."},
  {t:"mc",q:"A formula passes the unit check. What do you know for sure?",ans:"It might be right",wrong:["It is right","Its numbers are right","It is wrong"],
   why:"It might be right: units can't see pure numbers like ½, so ½at² and at² both pass. The check proves a formula wrong when it fails; passing only means it could be right."},
  /* hair ~1e-4, door ~2 m, football field ~1e2, Earth radius 6.4e6 m */
  {t:"order",q:"Rank by order of magnitude, smallest first.",items:["Width of a human hair","Height of a door","Length of a football field","Radius of the Earth"],
   why:"About 10⁻⁴ m, 10⁰ m (2 m), 10² m (about 100 m) and 10⁷ m (6.4 × 10⁶ m). A powers-of-ten ladder makes huge ranges easy to compare."},
  {t:"match",q:"Match each quantity to its SI units.",pairs:[["velocity","m/s"],["acceleration","m/s²"],["force","kg·m/s²"],["area","m²"]],
   why:"Velocity is metres per second; acceleration is velocity per second; force is mass × acceleration (a newton); area is length × length."},
  {t:"spot",q:"A student checks the formula x = v₀t + at. Which line first goes wrong?",lines:["[v₀t] = (m/s)(s) = m.","[at] = (m/s²)(s) = m.","Both terms are in metres.","So the formula passes the unit check."],bad:1,
   why:"(m/s²)(s) = m/s, a velocity, not metres. So the formula fails the check (the right term is ½at²). The last two lines follow from the slip."}
 ]},

{id:"p1-vec-3",lv:2,title:"Vectors and components",demo:"ph-vec",eqs:["p1-vec"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"\"The café is 500 m away\" isn't enough to find it. You also need the direction."},
      {t:"p",x:"A quantity with a size **and** a direction is a **vector**. Most of Physics 1 is vectors: displacement, velocity, force."}]},
  /* 1 · terms · Guess T/F: speed is a vector → false */
  {p:[{t:"p",x:"A **scalar** has only a size: mass, time, temperature, speed."},
      {t:"p",x:"A **vector** has a size and a direction: displacement, velocity, acceleration, force."},
      {t:"take",x:"Speed is a scalar. Velocity is the speed together with its direction: 20 m/s east."}],
   g:{at:2,q:"True or false: speed is a vector.",o:[
    ["False",1,"Speed has no direction: 20 m/s says how fast, not which way."],
    ["True",0,"That's velocity. Speed is the size of the velocity, without the direction."]]}},
  /* 2 · drawing and angle convention · no interaction */
  {p:[{t:"p",x:"Draw a vector as an arrow. Its length is the **magnitude**, and the way it points is the direction."},
      {t:"vars",lab:"First, the symbols",vars:[["A","magnitude of vector A (always positive)"],["θ","angle from the +x axis, counterclockwise"]]},
      {t:"p",x:"So 90° points along +y, 180° points along −x, and 270° points along −y."}]},
  /* 3 · components · Fill "next to" */
  {p:[{t:"p",x:"Any vector is an x part plus a y part: its **components**."},
      {t:"p",x:"The arrow is the hypotenuse of a right triangle. The component along the side [[next to]] θ uses cosine."},
      {t:"eq",eq:"A_x = A cos θ",cap:"θ measured from the +x axis"},
      {t:"eq",eq:"A_y = A sin θ",cap:"same θ"}]},
  /* 4 · worked example, figure ph-vec 10 at 30°. 10 cos30 = 8.66; 10 sin30 = 5.00 */
  {p:[{t:"giv",rows:[["A","10.0","m"],["θ","30°",""]]},
      {t:"step",f:"A_x = 10.0 cos 30°",v:"8.66",u:"m"},
      {t:"step",f:"A_y = 10.0 sin 30°",v:"5.00",u:"m",fin:1},
      {t:"take",x:"Check: √(8.66² + 5.00²) = 10.0 m, the magnitude back."}]},
  /* 5 · negative components · Guess. 10 cos120 = −5.00 */
  {p:[{t:"p",x:"Now point the same 10.0 m vector at 120°, up and to the left."},
      {t:"step",f:"A_x = 10.0 cos 120°",v:"−5.00",u:"m"},
      {t:"take",x:"If the arrow points left, its x-component is negative. If it points down, its y-component is negative. The magnitude is never negative."}],
   g:{at:1,q:"What sign is $A_x$?",o:[
    ["Negative",1,"The arrow points left of the y axis, toward −x."],
    ["Positive",0,"The magnitude is positive, but the x part of an arrow pointing left is negative."]]}},
  /* 6 · back from components. √(3²+4²) = 5.00; atan(4/3) = 53.1°; atan(8/−6) = −53.1° + 180° = 126.9° */
  {p:[{t:"eq",eq:"A = √{A_x^2 + A_y^2}",cap:"Pythagoras: the components are at right angles"},
      {t:"vt",l:"A_x = 3.0, A_y = 4.0",v:"A = 5.0",u:""},
      {t:"p",x:"For the angle, $tan θ = A_y / A_x$. A calculator's tan⁻¹ answers between −90° and 90°: if $A_x$ is [[negative]], add 180°."}]}
 ],
 figs:{4:{cap:"A 10.0 m vector at 30°. The dashed components are 8.66 m along x and 5.00 m along y.",demo:"ph-vec",v:{A:10,th:30}}},
 qs:[
  {t:"mc",q:"Which of these is a vector?",ans:"Acceleration",wrong:["Speed","Mass","Time"],
   why:"Acceleration has a direction (a car braking accelerates backward). Speed, mass and time have only a size."},
  /* 25 cos40 = 19.15 */
  {t:"fill",q:"A ball is kicked at 25.0 m/s, 40.0° above the horizontal (+x). What is the horizontal component of its velocity?",a:19.15,tol:0.02,unit:"m/s",
   why:"vₓ = 25.0 cos 40.0° = 19.2 m/s. 16.1 m/s uses sin, which gives the component opposite the angle (vertical)."},
  /* 25 sin40 = 16.07 */
  {t:"fill",q:"Same kick: 25.0 m/s at 40.0° above the horizontal. What is the vertical component?",a:16.07,tol:0.02,unit:"m/s",
   why:"vᵧ = 25.0 sin 40.0° = 16.1 m/s. Check: √(19.2² + 16.1²) = 25.0 m/s. 19.2 m/s is the horizontal part."},
  /* 8 at 210°: x = −6.93, y = −4.00 */
  {t:"mc",q:"A force of 8.0 N points at 210° (counterclockwise from +x). What are the signs of its components?",ans:"Fₓ negative, Fᵧ negative",wrong:["Fₓ positive, Fᵧ positive","Fₓ negative, Fᵧ positive","Fₓ positive, Fᵧ negative"],
   why:"210° is past 180°, so the arrow points left and down: Fₓ = 8.0 cos 210° = −6.9 N, Fᵧ = 8.0 sin 210° = −4.0 N. A magnitude is positive, but components carry the direction."},
  /* √(36+64) = 10 */
  {t:"fill",q:"A displacement has components Aₓ = −6.0 m and Aᵧ = 8.0 m. What is its magnitude?",a:10,tol:0.02,unit:"m",
   why:"A = √((−6.0)² + 8.0²) = √100 = 10 m. Squaring removes the sign. 2.0 m adds the components as plain numbers."},
  /* atan(8/−6) = −53.1 → +180 = 126.9 */
  {t:"mc",q:"Same displacement: Aₓ = −6.0 m, Aᵧ = 8.0 m. What angle does it make with the +x axis?",ans:"127°",wrong:["−53.1°","53.1°","36.9°"],
   why:"tan⁻¹(8.0/−6.0) = −53.1° on a calculator, but the vector points up and left, so add 180°: 127°. 53.1° drops the sign; 36.9° is tan⁻¹(6/8), the angle from the y axis."},
  {t:"spot",q:"A student finds the x-component of a 20 N force at 60° above the +x axis. Which line first goes wrong?",lines:["The angle is measured from the +x axis: θ = 60°.","Fₓ = 20 sin 60° = 17.3 N.","Fᵧ = 20 sin 60° = 17.3 N.","So the force points at 45°, since Fₓ = Fᵧ."],bad:1,
   why:"With θ from the +x axis, Fₓ = 20 cos 60° = 10.0 N. Sine gives the side opposite the angle. The last line follows from the slip, and √(17.3² + 17.3²) = 24.5 N ≠ 20 N shows something is wrong."},
  /* 10 m at 180°, 120°, 60°, 0°: x = −10, −5, 5, 10 */
  {t:"order",q:"Four 10 m vectors point at the angles below. Rank them by x-component, most negative first.",items:["180°","120°","60°","0°"],
   why:"Aₓ = 10 cos θ: −10, −5.0, +5.0 and +10 m. Past 90° the cosine (and the x-component) turns negative."},
  {t:"match",q:"Match each direction to the signs of its components (x, y).",pairs:[["30°","(+, +)"],["150°","(−, +)"],["240°","(−, −)"],["300°","(+, −)"]],
   why:"Up to 90°: right and up. 90°–180°: left and up. 180°–270°: left and down. 270°–360°: right and down."},
  /* 10 at 150°: x = −8.66, y = 5.00 */
  {t:"mc",q:"The figure shows a 10 m vector at 150°. What are its components?",ans:"Aₓ = −8.66 m, Aᵧ = 5.00 m",wrong:["Aₓ = 8.66 m, Aᵧ = 5.00 m","Aₓ = −5.00 m, Aᵧ = 8.66 m","Aₓ = 5.00 m, Aᵧ = −8.66 m"],
   fig:{cap:"A 10 m vector at 150° from the +x axis.",demo:"ph-vec",v:{A:10,th:150}},
   why:"Aₓ = 10 cos 150° = −8.66 m (left), Aᵧ = 10 sin 150° = 5.00 m (up). 8.66 forgets the minus sign. 5.00 and −8.66 swaps sin and cos. −5.00 and 8.66 is a vector at 120°, from measuring the 30° from the y axis instead of the −x axis."}
 ]},

{id:"p1-vec-4",lv:2,title:"Adding vectors",demo:"ph-vecadd",eqs:["p1-vec"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Walk 3 blocks east, then 4 blocks north. You've walked 7 blocks."},
      {t:"p",x:"But how far are you from where you started? Adding vectors answers that."}]},
  /* 1 · tip to tail · Guess. √(3² + 4²) = 5.0 */
  {p:[{t:"p",x:"To add two vectors, put the tail of the second at the tip of the first. The **sum** runs from the tail of the first to the tip of the second."},
      {t:"step",f:"R = √{3.0^2 + 4.0^2}",v:"5.0",u:"blocks"},
      {t:"take",x:"Magnitudes add like plain numbers, 3 + 4 = 7, only when both vectors point the same way."}],
   g:{at:1,q:"3 blocks east plus 4 blocks north. How far are you from the start?",o:[
    ["5 blocks",1,"The two legs are at right angles, so the sum is the hypotenuse: √(9 + 16) = 5."],
    ["7 blocks",0,"That's the distance walked. The sum of the vectors is the straight line from start to finish."],
    ["1 block",0,"That would be true only if the second leg pointed back against the first."]]}},
  /* 2 · range · Fill "between". same: 3+4 = 7, opposite: 4−3 = 1 */
  {p:[[{t:"pc",l:"Same direction",c:"angle between them 0°",v:"7 blocks"},{t:"pc",l:"Opposite",c:"angle between them 180°",v:"1 block"}],
      {t:"p",x:"Every other angle gives a sum with a size between those two."},
      {t:"rel",x:"The [[wider]] the angle between them, the smaller the sum: here 7 down to 1."}]},
  /* 3 · by components · no interaction */
  {p:[{t:"p",x:"Drawing works, but components are exact: add the x parts, then add the y parts, [[separately]]."},
      {t:"eq",eq:"R_x = A_x + B_x",cap:"works for any angles and any number of vectors"},
      {t:"eq",eq:"R_y = A_y + B_y",cap:""},
      {t:"p",x:"Then rebuild the magnitude and angle from $R_x$ and $R_y$."}]},
  /* 4 · worked example, figure ph-vecadd. B: 8 cos60 = 4.00, 8 sin60 = 6.93; Rx = 9.00, Ry = 6.93; R = √(81 + 48.0) = 11.4; atan(6.93/9.00) = 37.6° */
  {p:[{t:"p",x:"Add $A$ = 5.0 m at 0° and $B$ = 8.0 m at 60°."},
      {t:"step",f:"R_x = 5.0 + 8.0 cos 60°",v:"9.0",u:"m"},
      {t:"step",f:"R_y = 0 + 8.0 sin 60°",v:"6.93",u:"m"},
      {t:"step",f:"R = √{9.0^2 + 6.93^2}",v:"11.4",u:"m",fin:1},
      {t:"rel",x:"Angle: tan⁻¹(6.93/9.0) = 37.6°. R < A + B ✓"}]},
  /* 5 · subtraction · Guess. v2 − v1 = (0,20) − (20,0) = (−20, 20); |Δv| = 28.3 m/s */
  {p:[{t:"p",x:"To subtract, reverse the vector and add: $A − B = A + (−B)$. For example, a car turns a corner, going from 20 m/s east to 20 m/s north."},
      {t:"step",f:"Δv = (0, 20) − (20, 0)",v:"(−20, 20)",u:"m/s"},
      {t:"step",f:"|Δv| = √{20^2 + 20^2}",v:"28.3",u:"m/s",fin:1},
      {t:"take",x:"The speed didn't change, but the velocity did: a change of direction is a change of velocity."}],
   g:{at:1,q:"The car's speed stays 20 m/s through the turn. Is its change in velocity zero?",o:[
    ["No",1,"Velocity includes direction. East to north is a real change: (−20, 20) m/s."],
    ["Yes",0,"Same speed, but velocity is a vector. Its direction changed, so Δv isn't zero."]]}}
 ],
 figs:{4:{cap:"A = 5.0 m at 0°, B = 8.0 m at 60°, drawn tip to tail. The sum is 11.4 m at 37.6°.",demo:"ph-vecadd",v:{vw:0,A:5,ta:0,B:8,tb:60}}},
 qs:[
  {t:"mc",q:"A box is pulled with 6.0 N east and 8.0 N north. What is the size of the total force?",ans:"10 N",wrong:["14 N","2.0 N","48 N"],
   why:"The forces are perpendicular: √(6.0² + 8.0²) = 10 N. 14 N adds the magnitudes (only true if they pointed the same way); 2.0 N subtracts them (opposite directions); 48 N multiplies."},
  {t:"fill",q:"A hiker walks 12 km east, then 5.0 km north. How far is the hiker from the start?",a:13,tol:0.02,unit:"km",
   why:"√(12² + 5.0²) = √169 = 13 km. 17 km is the distance walked, not the displacement."},
  {t:"mc",q:"Two forces of 5 N and 3 N act on a box, in any directions. Which total is impossible?",ans:"9 N",wrong:["2 N","8 N","5 N"],
   why:"The sum lies between 5 − 3 = 2 N (opposite) and 5 + 3 = 8 N (same direction). 9 N is more than the two together can ever give."},
  /* (3,−2) + (−7,5) = (−4,3) → 5 */
  {t:"fill",q:"A = (3.0, −2.0) m and B = (−7.0, 5.0) m. What is the magnitude of A + B?",a:5,tol:0.02,unit:"m",
   why:"Rₓ = 3.0 − 7.0 = −4.0, Rᵧ = −2.0 + 5.0 = 3.0, so R = √(16 + 9) = 5.0 m. Adding the magnitudes (3.6 + 8.6 m) ignores the directions."},
  /* 20 at 30°, 15 at 120°: 90° apart → √(400+225) = 25 */
  {t:"fill",q:"A plane flies 20.0 km at 30°, then 15.0 km at 120° (angles from +x). What is the magnitude of its displacement?",a:25,tol:0.02,unit:"km",
   why:"The two legs are 90° apart, so R = √(20.0² + 15.0²) = 25.0 km. By components: (17.3 − 7.50, 10.0 + 13.0) = (9.82, 23.0), and √(9.82² + 23.0²) = 25.0 km."},
  /* 30 + atan(15/20) = 66.9° */
  {t:"mc",q:"Same flight: 20.0 km at 30°, then 15.0 km at 120°. What angle does the displacement make with +x?",ans:"66.9°",wrong:["36.9°","75.0°","53.1°"],
   why:"Components (9.82, 23.0) give tan⁻¹(23.0/9.82) = 66.9°, which is 30° + 36.9°. 36.9° is the angle from the first leg, not from +x; 75° averages the two angles, which only works for equal legs; 53.1° is tan⁻¹(20/15), the ratio upside down."},
  {t:"spot",q:"A student adds 4.0 m north and 3.0 m east. Which line has the mistake?",lines:["Tip to tail: 4.0 m north, then 3.0 m east from its tip.","R = 4.0 + 3.0 = 7.0 m.","Direction: tan⁻¹(3.0/4.0) = 36.9° east of north.","So R = 7.0 m at 36.9° east of north."],bad:1,
   why:"Perpendicular legs add by Pythagoras: √(16 + 9) = 5.0 m. 7.0 m is the distance walked. The last line repeats the wrong size."},
  /* |A|=|B|=5, angle between φ: |R| = 2·5·cos(φ/2): 0° → 10, 60° → 8.66, 90° → 7.07, 180° → 0 */
  {t:"order",q:"Two 5.0 m vectors are added. Each item is the angle between them. Rank the angles by the size of the sum, largest first.",items:["0°","60°","90°","180°"],
   why:"Sizes 10, 8.66, 7.07 and 0 m. The closer they point the same way, the bigger the sum; pointing opposite, equal vectors cancel."},
  /* A = (3,0), B = (0,4): A+B = (3,4): 5 at 53.1° N of E; A−B = (3,−4): 5 at 53.1° S of E; B−A = (−3,4): 5 at 53.1° N of W; A+A = 6 E */
  {t:"match",q:"A is 3.0 m east and B is 4.0 m north. Match each combination to its result.",pairs:[["A + B","5.0 m, 53.1° north of east"],["A − B","5.0 m, 53.1° south of east"],["B − A","5.0 m, 53.1° north of west"],["A + A","6.0 m east"]],
   why:"Work by components: A + B = (3, 4), A − B = (3, −4), B − A = (−3, 4), A + A = (6, 0). Subtracting flips the vector being taken away."}
 ]}
]);
