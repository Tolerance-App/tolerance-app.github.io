/* Mechanics of materials · Combined loads and failure (unit "cf"). Lesson data only; format in docs/PHYSICS.md,
   course plan in docs/MOM_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: mom/demos-combined.js.
   Tension positive. Mohr's circle: τxy plotted upward for the x face (some textbooks flip it).
   Stress is compared with a stated criterion, never called safe.
   mo-cf-1 demo mo-vessel, mo-cf-2 demo mo-combined, mo-cf-3 demo mo-mohr, mo-cf-4 demo mo-failure,
   mo-cf-5 demo mo-kt */
PH.unit({course:"mo",section:"Combined loads",branch:"Combined loads and failure",ready:true,
 eqb:{"mo-cf":["Combined loads and failure",[
 ["Hoop stress, thin cylinder","σ = p·r/t","σ hoop stress (MPa), p gauge pressure (MPa), r radius (mm), t wall (mm); r/t ≥ 10"],
 ["Axial stress, thin cylinder","σ = p·r/(2·t)","σ lengthwise stress (MPa); also the stress in a thin sphere"],
 ["Eccentric axial load","σ = P/A + P·e·c/I","σ at the face the offset points to (MPa, tension +), P axial force (N, tension +), A (mm²), e offset (mm), c (mm), I (mm⁴)"],
 ["Principal stress","s1 = (sx + sy)/2 + √(((sx − sy)/2)^2 + txy^2)","s1 largest in-plane principal stress (MPa), sx sy normal stresses (MPa), txy shear (MPa)"],
 ["von Mises, plane stress","sv = √(s1^2 − s1·s2 + s2^2)","sv von Mises stress (MPa), s1 s2 principal stresses (MPa), third is zero"],
 ["Factor of safety against yield","n = Sy/sv","n factor of safety, Sy yield strength (MPa), sv equivalent stress (MPa)"],
 ["Stress concentration","σ = Kt·σn","σ peak stress (MPa), Kt stress concentration factor, σn nominal stress (MPa); elastic"]]]}},[

{id:"mo-cf-1",lv:3,title:"Thin-walled pressure vessels",demo:"mo-vessel",eqs:["mo-cf"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A sausage splits along its length when it cooks too fast, hardly ever around its middle."},
      {t:"p",x:"Pipes, gas bottles and aircraft cabins carry the same two wall stresses, around and along."}]},
  /* 1 · formulas */
  {p:[{t:"eq",eq:"σ_{hoop} = p r / t",cap:"around the circle · thin wall, r / t ≥ 10"},
      {t:"eq",eq:"σ_{axial} = p r / (2 t)",cap:"along the length · closed ends, away from the caps"},
      {t:"p",x:"p is the gauge pressure inside, r is the radius and t is the wall thickness."}]},
  /* 2 · which · Guess */
  {p:[{t:"p",x:"A long closed pipe is pressurised."},
      {t:"take",x:"The hoop stress is twice the axial stress, so the cylinder tends to split along its length."}],
   g:{at:1,q:"Where is the wall stressed hardest?",o:[
    ["Around the circle (hoop)",1,"σ = pr/t, twice the lengthwise value."],
    ["The end caps",0,"The caps carry the axial force, which gives half the hoop stress in the cylinder wall."]]}},
  /* 3 · worked p=2, r=300, t=6: 100, 50 */
  {p:[{t:"p",x:"A 600 mm diameter cylinder with a 6 mm wall holds 2 MPa. r/t = 50."},
      {t:"step",f:"σ_{hoop} = 2 × 300 / 6",v:"100",u:"MPa"},
      {t:"step",f:"σ_{axial} = 2 × 300 / 12",v:"50.0",u:"MPa",fin:1},
      {t:"take",x:"Compare these stresses with what the material and welds are rated for."}]},
  /* 4 · sphere */
  {p:[{t:"p",x:"A thin sphere is the same in every direction:"},
      {t:"eq",eq:"σ = p r / (2 t)",cap:"thin sphere"},
      {t:"p",x:"So for the same radius, pressure and allowed stress, a sphere needs [[half]] the wall a cylinder does."}]},
  /* 5 · limits */
  {p:[{t:"p",x:"Both formulas ignore how stress varies through the wall. With a thick wall (r / t below about 10), or near nozzles and caps, use thick-wall or detailed analysis."},
      {t:"take",x:"Pressure vessel codes add more rules than this."}]}
 ],
 qs:[
  /* 1.5×400/8 = 75 */
  {t:"fill",q:"A cylinder of radius 400 mm and wall 8 mm holds 1.5 MPa. What is the hoop stress?",a:75,tol:0.02,unit:"MPa",
   why:"σ = pr/t = 1.5 × 400/8 = 75 MPa. 37.5 MPa is the lengthwise value."},
  /* 0.8×1000/(2×10) = 40 */
  {t:"fill",q:"A thin sphere of radius 1000 mm and wall 10 mm holds 0.8 MPa. What is the stress in its wall?",a:40,tol:0.02,unit:"MPa",
   why:"σ = pr/(2t) = 0.8 × 1000/20 = 40 MPa. 80 MPa uses the cylinder's hoop formula."},
  /* t = 3×250/150 = 5 */
  {t:"fill",q:"A cylinder of radius 250 mm holds 3 MPa and the hoop stress must not exceed 150 MPa. What wall thickness does that need?",a:5,tol:0.02,unit:"mm",
   why:"t = pr/σ = 3 × 250/150 = 5.0 mm. 2.5 mm uses the axial formula, which isn't the controlling one."},
  {t:"mc",q:"In a pressurised thin cylinder, which stress is larger?",ans:"Hoop, twice the axial",wrong:["Axial, twice the hoop","They are equal","Radial, through the wall"],
   why:"Equal values belong to a sphere, and the radial stress is small compared with the others in a thin wall."},
  {t:"mc",q:"When does thin-wall theory apply?",ans:"r/t of about 10 or more",wrong:["Any wall thickness","r/t below 5","Only for liquids"],
   why:"It assumes the stress barely changes through the wall."},
  {t:"mc",q:"For the same radius, wall and pressure, which vessel has the lowest wall stress?",ans:"A sphere",wrong:["A long cylinder, hoop direction","A short closed cylinder, hoop direction","They are all equal"],
   why:"A sphere shares the load equally both ways at pr/(2t); a cylinder's hoop stress is pr/t, long or short."},
  /* p=2,r=300,t=6: hoop 100 */
  {t:"fill",q:"For the cylinder shown, what is the hoop stress?",a:125,tol:0.02,unit:"MPa",
   why:"σ = pr/t = 2.5 × 400/8 = 125 MPa. 62.5 MPa is the axial value.",
   fig:{cap:"Pressurised cylinder",demo:"mo-vessel",v:{q:1,sh:1,p:2.5,r:400,t:8}}},
  {t:"order",q:"All thin-walled, same p, r and t. Rank by largest wall stress, smallest first.",items:["Sphere","Cylinder, hoop stress","Cylinder, hoop stress at double the pressure"],
   why:"pr/(2t), then pr/t, then 2pr/t."},
  {t:"match",q:"Match each to its formula.",pairs:[["cylinder hoop","p r / t"],["cylinder axial","p r / (2 t)"],["wall thickness for an allowed hoop stress","p r / σ"]],
   why:"Hoop sets the wall thickness of a cylinder."},
  {t:"spot",q:"A student sizes a cylinder: p = 2 MPa, r = 300 mm, 100 MPa allowed. Which line first goes wrong?",lines:["Hoop stress is the larger one.","Use σ = pr/(2t) for the hoop stress.","t = 3 mm."],bad:1,
   why:"Hoop is pr/t, giving t = 6 mm. pr/(2t) is the lengthwise stress."}
 ]},

{id:"mo-cf-2",lv:3,title:"Combined loading at a point",demo:"mo-combined",eqs:["mo-cf"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A street sign out on an arm squashes its post and bends it at once. Different points in the post carry different total stresses."},
      {t:"p",x:"So add the stresses from each load at one chosen point."}]},
  /* 1 · superpose */
  {p:[{t:"p",x:"While everything is elastic, normal stresses from separate loads add at the **same point**."},
      {t:"p",x:"Shear stresses from torsion and shear force add among themselves, but a normal stress and a shear stress don't simply add."},
      {t:"take",x:"Combine those with principal stresses or a failure rule."}]},
  /* 2 · eccentric */
  {p:[{t:"p",x:"A force $P$ offset by $e$ from the centroid acts like the same force at the centroid plus a moment $P e$."},
      {t:"eq",eq:"σ = P/A ± P e c / I",cap:"tension +; the sign of each term depends on which face"}]},
  /* 3 · worked P=-50k, e=20: A 3600, I 1.08e6: -13.9; ±27.8; -41.7 and +13.9 */
  {p:[{t:"p",x:"A 60 × 60 post is pushed down with 50 kN, 20 mm off centre. The near face is the side the load is offset toward."},
      {t:"step",f:"−P/A = −50 000 / 3600",v:"−13.9",u:"MPa"},
      {t:"step",f:"P e c / I = 50 000 × 20 × 30 / 1.08×10^6",v:"27.8",u:"MPa"},
      {t:"step",f:"near face, far face",v:"−41.7, +13.9",u:"MPa",fin:1},
      {t:"take",x:"A compressive load put the far face into tension."}]},
  /* 4 · same point · Guess */
  {p:[{t:"p",x:"A crank arm bends and twists a shaft at once. Bending stress peaks at the top and bottom, torsion all round the surface."},
      {t:"take",x:"Combine the values at one point. The peak stresses from different loads need not be at the same point."}],
   g:{at:1,q:"Can you add the largest stress of every load?",o:[
    ["Only where they occur together",1,"Stresses belong to a point; take them at the same place."],
    ["Yes, always",0,"Peaks at different points never act on the same bit of material."]]}},
  /* 5 · kern. h/6 = 10 */
  {p:[{t:"p",x:"For a rectangle, a compressive load within $h/6$ of the centre keeps the whole section in [[compression]]."},
      {t:"vt",l:"60 mm post",v:"e ≤ 10",u:"mm"}]}
 ],
 qs:[
  {t:"fill",q:"A 60 × 60 mm post carries a 36 kN compressive load through its centre. What is the stress (compression negative)?",a:-10,tol:0.02,unit:"MPa",
   why:"σ = −36 000/3600 = −10 MPa, uniform. A positive 10 loses the sign.",vary:{"vars": {"b": {"def": 60, "pick": [40, 50, 60, 80]}, "P": {"def": 36, "min": 10, "max": 80, "step": 2}}, "calc": {"N": "P*1000", "A": "b*b", "S": "N/A"}, "a": "-S", "ok": "S>=2&&S<=40", "q": "A {b} × {b} mm post carries a {P} kN compressive load through its centre. What is the stress (compression negative)?", "why": "σ = −{N:s}/{A} = {a:m} MPa, uniform. A positive {S} loses the sign."}},
  /* P=30k, e=10: -8.33; Mc/I = 30000×10×30/1.08e6 = 8.33; far 0 */
  {t:"fill",q:"A 60 × 60 mm post is loaded with 30 kN of compression, 10 mm off centre. What is the size of the compressive stress on the near face, the side the load is offset toward?",a:16.67,tol:0.02,unit:"MPa",
   why:"P/A = 8.33 MPa and Pec/I = 8.33 MPa add to 16.7 MPa. The far face is exactly zero."},
  {t:"mc",q:"An axial compressive load is moved off centre. What can happen on the far face?",ans:"It can go into tension",wrong:["Its compression always rises","Nothing changes","It gets pure shear"],
   why:"Bending adds tension there. Past e = h/6 the total turns positive."},
  {t:"mc",q:"At one point you have 40 MPa tension from bending and 10 MPa tension from axial load. The total normal stress is…",ans:"50 MPa tension",wrong:["30 MPa tension","41 MPa tension","400 MPa"],
   why:"Same direction, same point, so they add. Subtracting or multiplying has no basis, and Pythagoras is for shear."},
  {t:"mc",q:"At a point there is σ = 60 MPa from bending and τ = 40 MPa from torsion. What should you do?",ans:"Use them together in principal stresses or a failure rule",wrong:["Add them: 100 MPa","Take the larger one only","Subtract them"],
   why:"They are different kinds of stress. Adding them arithmetically has no physical meaning."},
  {t:"mc",q:"On the surface of a round shaft that is bent and twisted, where is the bending stress zero while the torsional shear stays at its peak?",ans:"At the sides, on the neutral axis",wrong:["At the top and bottom","At the centre of the section","Nowhere on the surface"],
   why:"Torsion is the same all round the surface; bending is zero at the neutral axis and largest at the top and bottom."},
  /* fig: P=40, e=20: a=-11.11, b=40000×20×30/1.08e6=22.22; far +11.1 */
  {t:"fill",q:"What is the stress on the far face of the post shown (A = 3600 mm², I = 1.08×10⁶ mm⁴)? Tension positive.",a:11.11,tol:0.02,unit:"MPa",
   why:"−11.1 MPa direct plus 22.2 MPa bending gives +11.1 MPa. −33.3 MPa is the near face.",
   fig:{cap:"Off-centre post",demo:"mo-combined",v:{q:1,P:40,e:20}}},
  {t:"order",q:"Same compressive load, 60 mm post. Rank by far-face stress from most compressive to most tensile.",items:["e = 0","e = 5 mm","e = 10 mm","e = 20 mm"],
   why:"The far face goes −P/A, half of it, zero, then tension as e grows."},
  {t:"match",q:"Match each load to the stress it makes.",pairs:[["axial force","uniform normal stress"],["bending moment","normal stress varying with y"],["torque","shear around the surface"],["offset axial force","axial plus bending"]],
   why:"Each load has its own pattern across the section."},
  {t:"spot",q:"A student finds the far-face stress for a 50 kN push at e = 20 mm on a 60 × 60 mm post. Which line first goes wrong?",lines:["Direct stress: −13.9 MPa.","Bending stress on the far face: −27.8 MPa.","Total: −41.7 MPa."],bad:1,
   why:"On the far face bending stretches the fibres, so it's +27.8 MPa and the total is +13.9 MPa."}
 ]},

{id:"mo-cf-3",lv:4,title:"Stress transformation and principal stresses",demo:"mo-mohr",eqs:["mo-cf"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Pull a chalk stick and it snaps straight across. Twist it and it breaks on a spiral, at 45°."},
      {t:"p",x:"The direction of the largest stress isn't always along the axes you drew."}]},
  /* 1 · same state */
  {p:[{t:"p",x:"One state of stress can be shown on a square element turned to any angle."},
      {t:"p",x:"The numbers on the faces [[change]] with the angle, but the state doesn't."}]},
  /* 2 · principal */
  {p:[{t:"eq",eq:"σ_{1,2} = C ± R",cap:"plane stress, C = (σ_x + σ_y)/2"},
      {t:"eq",eq:"R = √{((σ_x − σ_y)/2)^2 + τ_{xy}^2}",cap:"radius of Mohr's circle"},
      {t:"p",x:"On the principal planes, the shear stress is [[zero]]."}]},
  /* 3 · biggest · Guess */
  {p:[{t:"p",x:"Take σ_x = 80, σ_y = −20 and τ_{xy} = 30 MPa."},
      {t:"take",x:"σ_1 = 88.3 MPa, bigger than 80, on a face turned 15.5° counterclockwise."}],
   g:{at:1,q:"Is 80 MPa the biggest normal stress here?",o:[
    ["No: it's higher on another face",1,"Shear on the x face means a turned face carries more."],
    ["Yes: x has the largest value",0,"Only true when there's no shear on those faces."]]}},
  /* 4 · worked C=30, R=58.31 */
  {p:[{t:"p",x:"Same state:"},
      {t:"step",f:"C = (80 + (−20))/2",v:"30.0",u:"MPa"},
      {t:"step",f:"R = √{50^2 + 30^2}",v:"58.3",u:"MPa"},
      {t:"step",f:"σ_1, σ_2 = C ± R",v:"88.3, −28.3",u:"MPa",fin:1},
      {t:"take",x:"The largest in-plane shear is R = 58.3 MPa, on faces 45° from the principal ones."}]},
  /* 5 · Mohr */
  {p:[{t:"p",x:"**Mohr's circle** plots (normal, shear) for each face. Here τ_{xy} is plotted upward for the x face; some books flip it."},
      {t:"p",x:"Positive τ_{xy} acts toward +y on the +x face. Turning the element counterclockwise by θ moves the x-face point clockwise by [[twice]] θ."}]}
 ],
 qs:[
  /* sx=60, sy=20, t=15: C=40, R=sqrt(400+225)=25 → 65 */
  {t:"fill",q:"σx = 60, σy = 20 and τxy = 15 MPa. What is the larger principal stress σ1?",a:65,tol:0.02,unit:"MPa",
   why:"C = 40, R = √(20² + 15²) = 25, so σ1 = 65 MPa. 60 MPa ignores the shear."},
  {t:"fill",q:"For the same state (σx = 60, σy = 20, τxy = 15 MPa), what is the largest in-plane shear stress?",a:25,tol:0.02,unit:"MPa",
   why:"It's the radius R = 25 MPa. 15 MPa is only the shear on the x face."},
  /* pure shear 50: s1=50 */
  {t:"fill",q:"A point is in pure shear with τxy = 50 MPa. What is σ1?",a:50,tol:0.02,unit:"MPa",
   why:"C = 0 and R = 50, so σ1 = +50 and σ2 = −50 MPa, on faces at 45°."},
  {t:"mc",q:"On a principal plane, the shear stress is…",ans:"zero",wrong:["largest","equal to σ1","equal to the radius"],
   why:"Those points are where the circle crosses the normal-stress axis."},
  {t:"mc",q:"What does the radius of Mohr's circle give?",ans:"The largest in-plane shear",wrong:["σ1","The average stress","The yield strength"],
   why:"The centre is the average; centre plus radius gives σ1."},
  {t:"mc",q:"You turn the element 30°. How far does the point move round Mohr's circle?",ans:"60°",wrong:["30°","15°","90°"],
   why:"Circle angles are twice physical angles."},
  /* sx=80 sy=-20 t=30: 88.3 */
  {t:"fill",q:"The element shown has σx = 80, σy = −20 and τxy = 30 MPa. What is σ2?",a:-28.31,tol:0.02,unit:"MPa",
   why:"σ2 = C − R = 30 − 58.3 = −28.3 MPa, in compression. −20 ignores the shear.",
   fig:{cap:"Stress element, not turned",demo:"mo-mohr",v:{q:1,th:0,sx:80,sy:-20,t:30}}},
  {t:"order",q:"Rank these states by σ1, smallest first.",items:["σx = 40, nothing else","Pure shear τ = 50","σx = 60, σy = 20, τ = 15","σx = 80, σy = −20, τ = 30"],
   why:"σ1 = 40, 50, 65 and 88.3 MPa."},
  {t:"match",q:"Match each term.",pairs:[["centre C","average of σx and σy"],["radius R","largest in-plane shear"],["σ1","C + R"],["σ2","C − R"]],
   why:"Everything on the circle comes from C and R."},
  {t:"spot",q:"A student finds σ1 for σx = 50, σy = 10, τxy = 20 MPa. Which line first goes wrong?",lines:["C = (50 + 10)/2 = 30.","R = √((50 − 10)² + 20²) = 44.7.","σ1 = 74.7 MPa."],bad:1,
   why:"The difference is halved first: √(20² + 20²) = 28.3, so σ1 = 58.3 MPa."}
 ]},

{id:"mo-cf-4",lv:4,title:"Failure theories: von Mises and Tresca",demo:"mo-failure",eqs:["mo-cf"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A test coupon is pulled one way until it yields. A real part is pushed and twisted several ways at once."},
      {t:"p",x:"A failure theory turns that mix into one number you can compare with the test."}]},
  /* 1 · vM */
  {p:[{t:"p",x:"**von Mises:** a ductile metal yields when its distortion energy matches that of a uniaxial test."},
      {t:"eq",eq:"σ' = √{σ_1^2 − σ_1 σ_2 + σ_2^2}",cap:"plane stress, third principal stress zero"},
      {t:"eq",eq:"n = S_y / σ'",cap:"factor of safety against yield by von Mises"}]},
  /* 2 · Tresca */
  {p:[{t:"p",x:"**Tresca:** a ductile metal yields when its largest shear stress matches that of a uniaxial test. Compare the largest difference among σ_1, σ_2 and 0 with $S_y$."},
      {t:"p",x:"Tresca is the more [[conservative]]: its n is never larger than von Mises'."}]},
  /* 3 · shortcut · Guess. s1=88.3 s2=-28.3 */
  {p:[{t:"p",x:"σ_1 = 88.3 and σ_2 = −28.3 MPa, with $S_y$ = 250 MPa."},
      {t:"take",x:"The compressive σ_2 adds distortion, so σ' and the Tresca value are larger than σ_1. Comparing σ_1 alone overstates n."}],
   g:{at:1,q:"Is it enough to compare σ1 with S_y?",o:[
    ["No: σ2 matters too",1,"Opposite-sign principal stresses raise the shear and the distortion."],
    ["Yes: σ1 is the largest",0,"Yield depends on the difference between principal stresses, not only the largest."]]}},
  /* 4 · worked. vM 105.4 → 2.37; Tresca 116.6 → 2.14 */
  {p:[{t:"p",x:"Same state:"},
      {t:"step",f:"σ' = √{88.3^2 − 88.3×(−28.3) + 28.3^2}",v:"105",u:"MPa"},
      {t:"step",f:"n = 250 / 105",v:"2.37",u:""},
      {t:"step",f:"Tresca: σ_1 − σ_2 = 116.6, n = 250/116.6",v:"2.14",u:"",fin:1}]},
  /* 5 · brittle */
  {p:[{t:"p",x:"Brittle materials such as cast iron or glass break before they yield much. A simple rule compares the largest principal stress with the [[ultimate]] strength."},
      {t:"take",x:"Their tensile and compressive strengths differ, so check both."}]}
 ],
 qs:[
  /* s1=100, s2=40: sqrt(10000-4000+1600)=87.18 */
  {t:"fill",q:"σ1 = 100 and σ2 = 40 MPa (plane stress). What is the von Mises stress?",a:87.18,tol:0.02,unit:"MPa",
   why:"σ′ = √(100² − 100×40 + 40²) = 87.2 MPa. 108 MPa adds the squares only."},
  /* shaft s=60 t=40: vM = sqrt(60²+3×40²)= 91.65 */
  {t:"fill",q:"A shaft surface has σ = 60 MPa and τ = 40 MPa. With σ′ = √(σ² + 3τ²), what is the von Mises stress?",a:91.65,tol:0.02,unit:"MPa",
   why:"√(60² + 3 × 40²) = 91.7 MPa. 100 MPa is the Tresca value √(σ² + 4τ²)."},
  /* 250/105.36 = 2.373 */
  {t:"fill",q:"The von Mises stress at a point is 105.4 MPa and the yield strength is 250 MPa. What is n against yield by von Mises?",a:2.372,tol:0.02,unit:"",
   why:"n = S_y/σ′ = 250/105.4 = 2.37."},
  {t:"mc",q:"Between von Mises and Tresca, which never gives the larger n?",ans:"Tresca",wrong:["von Mises","Both always equal","The largest principal stress"],
   why:"Tresca's hexagon sits inside the von Mises ellipse; comparing σ1 alone can give a larger n than either."},
  {t:"mc",q:"Which materials are these two yield criteria meant for?",ans:"Ductile metals",wrong:["Brittle ceramics","Soft rubber","Concrete in tension"],
   why:"They describe yielding. Brittle materials fracture and use other rules."},
  {t:"mc",q:"For uniaxial tension σ = 200 MPa, the von Mises stress is…",ans:"200 MPa",wrong:["100 MPa","346 MPa","0"],
   why:"Both criteria are built to match the tensile test: σ′ = σ for one stress."},
  /* s1=160 s2=-60: vM = sqrt(25600+9600+3600)=sqrt(38800)=196.98 → n = 1.269; Tresca 220 → 1.136 */
  {t:"fill",q:"For the point shown (σ1 = 160, σ2 = −60 MPa, S_y = 250 MPa), what is n against yield by Tresca?",a:1.136,tol:0.02,unit:"",
   why:"Tresca uses σ1 − σ2 = 220 MPa, so n = 250/220 = 1.14. 1.56 uses σ1 alone.",
   fig:{cap:"A point in the σ1–σ2 plane",demo:"mo-failure",v:{q:1,s1:160,s2:-60}}},
  {t:"order",q:"For σ1 = 88.3 and σ2 = −28.3 MPa, rank these stresses from smallest to largest.",items:["σ1 alone (88.3)","von Mises (105)","Tresca difference (117)"],
   why:"Opposite signs raise both criteria above σ1."},
  {t:"match",q:"Match each term.",pairs:[["von Mises","distortion energy"],["Tresca","largest shear"],["max normal stress","largest principal stress"],["n","strength divided by equivalent stress"]],
   why:"Different physics, same job: one number against a limit."},
  {t:"spot",q:"A student checks a ductile part with σ1 = 150 and σ2 = −100 MPa and S_y = 250 MPa. Which line first goes wrong?",lines:["The largest principal stress is 150 MPa.","So n = 250/150 = 1.67 against yield.","The material is ductile."],bad:1,
   why:"Use von Mises: σ′ = √(150² + 150×100 + 100²) = 218 MPa, so n = 1.15 (Tresca gives 1.0)."}
 ]},

{id:"mo-cf-5",lv:4,title:"Stress concentrations",demo:"mo-kt",eqs:["mo-cf"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A packet is tough to tear until you find the little notch. Then it rips with a fingertip."},
      {t:"p",x:"Holes and sharp corners concentrate stress in parts the same way."}]},
  /* 1 · Kt */
  {p:[{t:"eq",eq:"σ_{max} = K_t σ_{nom}",cap:"elastic · K_t from charts or analysis"},
      {t:"p",x:"$σ_{nom}$ is usually computed on the **net** section left beside the hole."},
      {t:"p",x:"$K_t$ depends on the [[geometry]], not on the material."}]},
  /* 2 · small hole · Guess */
  {p:[{t:"p",x:"Take a tiny round hole in a wide plate under tension."},
      {t:"take",x:"K_t is about 3, however small the hole, as long as it is small next to the plate."}],
   g:{at:1,q:"Does a very small hole have a smaller Kt?",o:[
    ["No: still about 3",1,"Shape sets Kt; a small circle has the same shape as a big one."],
    ["Yes: it's tiny",0,"The disturbance is smaller in area, but the peak ratio at its edge is the same."]]}},
  /* 3 · worked. W=100, d=20, t=10, P=50k: sn = 62.5; Kt = 2+0.8^3 = 2.51; peak 157 */
  {p:[{t:"p",x:"100 × 10 mm plate, 20 mm hole, 50 kN. Fit for a central hole: K_t ≈ 2 + (1 − d/W)^3."},
      {t:"step",f:"σ_{nom} = 50 000 / (80 × 10)",v:"62.5",u:"MPa"},
      {t:"step",f:"K_t = 2 + 0.8^3",v:"2.51"},
      {t:"step",f:"σ_{max} = 2.51 × 62.5",v:"157",u:"MPa",fin:1}]},
  /* 4 · fillets */
  {p:[{t:"p",x:"At a step in a shaft or plate, a generous **fillet** radius lets the load turn gently."},
      {t:"p",x:"A sharper corner gives a [[higher]] $K_t$."}]},
  /* 5 · when it matters */
  {p:[{t:"p",x:"A ductile part under one steady load can yield a little at the peak and carry on. Under repeated loads, or in brittle materials, the peak decides."},
      {t:"take",x:"Fatigue cracks start at notches (see Materials' fatigue lesson)."}]}
 ],
 qs:[
  /* 2.5×60 = 150 */
  {t:"fill",q:"A part has σ_nom = 60 MPa at a hole with Kt = 2.5. What is the peak stress?",a:150,tol:0.02,unit:"MPa",
   why:"σ_max = Kt σ_nom = 2.5 × 60 = 150 MPa."},
  /* net = (80-16)×6 = 384; 24000/384=62.5 */
  {t:"fill",q:"A plate 80 mm wide and 6 mm thick has a 16 mm central hole and carries 24 kN. What is the nominal stress on the net section?",a:62.5,tol:0.02,unit:"MPa",
   why:"Net area = (80 − 16) × 6 = 384 mm², so 62.5 MPa. 50 MPa uses the full width."},
  /* Kt = 2+(1-0.2)^3 = 2.512; ×62.5 = 157 */
  {t:"fill",q:"A plate 80 mm wide and 6 mm thick has a 16 mm central hole and carries 24 kN. With Kt ≈ 2 + (1 − d/W)³ on the net section, what is the peak stress?",a:157,tol:0.02,unit:"MPa",
   why:"Net stress is 24 000/384 = 62.5 MPa and Kt = 2.51, so the peak is 157 MPa."},
  {t:"mc",q:"A very small round hole in a very wide plate in tension has Kt of about…",ans:"3",wrong:["1","1.5","10"],
   why:"Shape, not size, sets it."},
  {t:"mc",q:"How do you lower Kt at a shoulder on a shaft?",ans:"Use a larger fillet radius",wrong:["Make the corner sharper","Use a stronger steel","Add a keyway"],
   why:"A smooth transition spreads the stress flow. A stronger steel doesn't change geometry."},
  {t:"mc",q:"When does a stress concentration matter most?",ans:"Repeated loading and brittle parts",wrong:["One steady load on soft ductile metal","Parts with no load","Only in compression of rubber"],
   why:"Fatigue cracks start at peaks, and brittle materials can't yield to share them."},
  /* d=40, P=30: sn = 30000/600=50; Kt = 2+0.6^3=2.216; 110.8 */
  {t:"fill",q:"For the plate shown (100 mm wide, 10 mm thick, Kt ≈ 2 + (1 − d/W)³), what is the peak stress?",a:110.8,tol:0.02,unit:"MPa",
   why:"σ_nom = 30 000/600 = 50 MPa, Kt = 2 + 0.6³ = 2.22, peak = 111 MPa.",
   fig:{cap:"Plate with a central hole",demo:"mo-kt",v:{q:1,d:40,P:30}}},
  {t:"order",q:"Rank these by Kt on the net section, smallest first.",items:["Hole 60 % of the width","Hole 40 % of the width","Hole 20 % of the width","A tiny hole"],
   why:"2 + (1 − d/W)³: 2.06, 2.22, 2.51 and about 2.94."},
  {t:"match",q:"Match each term.",pairs:[["σ_nom","simple average on the net section"],["Kt","ratio of peak to nominal"],["fillet","rounded inside corner"],["notch","where cracks start under repeated load"]],
   why:"Kt links the simple calculation to the real peak."},
  {t:"spot",q:"A student finds the peak stress at a 20 mm hole in a 100 × 10 plate carrying 50 kN. Which line first goes wrong?",lines:["Gross area is 1000 mm², so σ_nom = 50 MPa.","Kt = 2.51 (net-section value).","Peak = 2.51 × 50 = 126 MPa."],bad:0,
   why:"This Kt goes with the net section: (100 − 20) × 10 = 800 mm², so σ_nom = 62.5 MPa and the peak 157 MPa."}
 ]}
]);
