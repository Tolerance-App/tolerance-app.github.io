/* Mechanics of materials · Torsion (unit "to"). Lesson data only; format in docs/PHYSICS.md, course plan in
   docs/MOM_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: mom/demos-torsion.js.
   Torque by the right-hand rule. Round solid or hollow shafts only, linear elastic. Steel G = 77 GPa,
   aluminium G = 26 GPa. N·m × 1000 = N·mm, so T c / J comes out in MPa.
   mo-to-1 demo mo-torsion, mo-to-2 demo mo-twist, mo-to-3 demo mo-power, mo-to-4 demo mo-hollow */
PH.unit({course:"mo",section:"Axial and torsion",branch:"Torsion",ready:true,
 eqb:{"mo-to":["Torsion",[
 ["Shear stress in a shaft","τ = T·ρ/J","τ shear stress (MPa), T torque (N·mm), ρ radius of the point (mm), J polar second moment (mm⁴); round shaft, elastic"],
 ["Polar second moment, solid","J = π·d^4/32","J polar second moment (mm⁴), d diameter (mm)"],
 ["Polar second moment, hollow","J = π·(do^4 − di^4)/32","J polar second moment (mm⁴), do outer diameter (mm), di inner diameter (mm)"],
 ["Max stress, solid shaft","τ = 16·T/(π·d^3)","τ surface shear stress (MPa), T torque (N·mm), d diameter (mm)"],
 ["Angle of twist","φ = T·L/(G·J)","φ angle (rad), T torque (N·mm), L length (mm), G shear modulus (MPa), J (mm⁴)"],
 ["Power in a shaft","P = T·ω","P power (W), T torque (N·m), ω angular speed (rad/s)"],
 ["Angular speed","ω = 2·π·n/60","ω angular speed (rad/s), n speed (rev/min)"]]]}},[

{id:"mo-to-1",lv:1,title:"Shear stress in a round shaft",demo:"mo-torsion",eqs:["mo-to"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Wring a wet towel and you feel the cloth resist the twist. A drive shaft is twisted the same way while it passes rotation from an engine to a wheel."},
      {t:"p",x:"That twisting effect is a **torque**, and it shears the material."}]},
  /* 1 · where · Guess */
  {p:[{t:"p",x:"Each cross-section turns as a rigid disc, so a point's movement grows with its distance $ρ$ from the axis."},
      {t:"take",x:"Shear stress is zero at the centre and rises in a straight line to a maximum at the surface."}],
   g:{at:1,q:"Where is the shear stress largest?",o:[
    ["At the surface",1,"Points farthest from the axis are sheared the most."],
    ["The same everywhere",0,"Pure tension is uniform across a bar. Twisting isn't: the core barely deforms."]]}},
  /* 2 · formula */
  {p:[{t:"vars",vars:[["T","torque","N·mm"],["ρ","radius of the point","mm"],["J","polar second moment","mm^4"]]},
      {t:"eq",eq:"τ = T ρ / J",cap:"round shaft, elastic · away from the ends"},
      {t:"p",x:"Doubling $ρ$ at the same torque [[doubles]] the stress at that point."}]},
  /* 3 · J. d=25: 38 350; τ at c: 200000×12.5/38350 = 65.2 */
  {p:[{t:"eq",eq:"J = π d^4 / 32",cap:"solid round shaft · the surface is at c = d/2"},
      {t:"vt",l:"d = 25 mm",v:"38.3×10^3",u:"mm^4"},
      {t:"p",x:"J grows with $d^4$, so a slightly fatter shaft is [[far]] stiffer in twist."}]},
  /* 4 · max */
  {p:[{t:"p",x:"At the surface, $ρ = c$:"},
      {t:"eq",eq:"τ_{max} = 16 T / (π d^3)",cap:"solid round shaft: T c / J with J = π d^4/32"},
      {t:"vt",l:"200 N·m on d = 25 mm",v:"65.2",u:"MPa"}]},
  /* 5 · compare. J ratio: 16×500000/(π×64000) = 39.8 */
  {p:[{t:"p",x:"Same 500 N·m, two shaft sizes:"},
      [{t:"pc",l:"d = 30 mm",c:"surface stress",v:"94.3 MPa"},{t:"pc",l:"d = 40 mm",c:"surface stress",v:"39.8 MPa"}],
      {t:"take",x:"Compare each stress with what the material is rated for. The stress alone says nothing about whether the shaft holds."}]}
 ],
 qs:[
  /* 16×400000/(π×27000) = 75.45 */
  {t:"fill",q:"A solid 30 mm shaft carries 400 N·m. What is the maximum shear stress?",a:75.45,tol:0.02,unit:"MPa",
   why:"τ = 16T/(πd³) = 16 × 400 000/(π × 30³) = 75.5 MPa. 37.7 MPa uses πd⁴/16 for J, double the real J."},
  /* J=251327; τ=500000×10/251327 = 19.89 */
  {t:"fill",q:"A solid 40 mm shaft carries 500 N·m. What is the shear stress at a radius of 10 mm?",a:19.89,tol:0.02,unit:"MPa",
   why:"J = π(40)⁴/32 = 251 000 mm⁴, τ = 500 000 × 10/251 000 = 19.9 MPa. 39.8 MPa is the value at the surface."},
  {t:"mc",q:"At the centre of a solid shaft in torsion, the shear stress is…",ans:"zero",wrong:["the largest","half the surface value","equal to the surface value"],
   why:"τ = Tρ/J with ρ = 0 at the axis."},
  {t:"mc",q:"A shaft's diameter doubles at the same torque. Its surface shear stress becomes…",ans:"one eighth",wrong:["one quarter","one half","one sixteenth"],
   why:"τ goes as 1/d³. A quarter uses 1/d² (area), a half uses 1/d, and 1/16 is how the twist falls."},
  {t:"mc",q:"Which assumption does τ = Tρ/J rest on?",ans:"A round section that stays plane",wrong:["Any section shape","The shaft is yielding","Uniform stress across the section"],
   why:"It assumes a round solid or hollow section that stays plane, in elastic material. Other shapes warp, yielding breaks the linear law, and the stress grows with radius rather than being uniform."},
  /* 16×120000/(π×8000) = 76.39 */
  {t:"fill",q:"What is the maximum shear stress in the shaft shown?",a:76.39,tol:0.02,unit:"MPa",
   why:"τ = 16 × 120 000/(π × 20³) = 76.4 MPa. 38.2 MPa is half the value, from using J = πd⁴/16.",
   fig:{cap:"Solid shaft",demo:"mo-torsion",v:{q:1,T:120,d:20}}},
  /* (200,30)=37.7, (100,20)=63.7, (400,30)=75.5, (200,20)=127 */
  {t:"order",q:"Rank these solid shafts by maximum shear stress, smallest first.",items:["200 N·m, 30 mm","100 N·m, 20 mm","400 N·m, 30 mm","200 N·m, 20 mm"],
   why:"τ = 16T/(πd³): about 38, 64, 75 and 127 MPa."},
  {t:"match",q:"Match each symbol to its meaning.",pairs:[["T","torque"],["J","polar second moment"],["ρ","distance from the axis"],["c","radius to the surface"]],
   why:"ρ is any radius; c is the particular value at the outside."},
  {t:"spot",q:"A student finds the surface shear stress of a 25 mm shaft under 150 N·m. Which line first goes wrong?",lines:["J = π(25)⁴/32 = 38 300 mm⁴.","The surface is at c = d/2 = 12.5 mm.","τ = 150 × 12.5/38 300 = 0.0490 MPa."],bad:2,
   why:"T must be in N·mm: 150 000. That gives 49 MPa, a thousand times bigger."}
 ]},

{id:"mo-to-2",lv:2,title:"Angle of twist",demo:"mo-twist",eqs:["mo-to"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A long socket extension feels springy when you push hard on a tight bolt. A short one doesn't."},
      {t:"p",x:"The long extension twists a little before it passes the torque on."}]},
  /* 1 · formula */
  {p:[{t:"eq",eq:"φ = T L / (G J)",cap:"φ in radians · uniform round shaft, elastic, constant T"},
      {t:"p",x:"$G$ is the **shear modulus**: steel 77 GPa, aluminium 26 GPa."},
      {t:"p",x:"With the same torque and section, doubling the length [[doubles]] the twist."}]},
  /* 2 · diameter · Guess */
  {p:[{t:"p",x:"Double a solid shaft's diameter, with torque, length and material fixed."},
      {t:"take",x:"$J$ goes as $d^4$, so the twist falls to 1/16."}],
   g:{at:1,q:"What happens to the twist?",o:[
    ["It falls to 1/16",1,"J = πd⁴/32, so doubling d multiplies J by 2⁴ = 16."],
    ["It halves",0,"That would need J to go as d. It goes as d⁴."]]}},
  /* 3 · worked. J(25)=38350; φ = 200000×1500/(77000×38350) = 0.1016 rad = 5.82° */
  {p:[{t:"p",x:"A 1.5 m steel shaft (G = 77 GPa, d = 25 mm) carries 200 N·m."},
      {t:"step",f:"J = π(25)^4 / 32",v:"38 300",u:"mm^4"},
      {t:"step",f:"φ = (200 000 × 1500) / (77 000 × 38 300)",v:"0.102",u:"rad"},
      {t:"step",f:"× 180 / π",v:"5.82",u:"°",fin:1}]},
  /* 4 · stiffness vs strength · Fill */
  {p:[{t:"p",x:"That shaft's surface stress is 65 MPa, and it twists nearly 6°."},
      {t:"p",x:"A shaft can meet its stress limit and still twist [[too much]] for the machine, so designs often set a twist limit as well."}]},
  /* 5 · stepped */
  {p:[{t:"p",x:"For a stepped shaft, find the torque in each part, then add the twists:"},
      {t:"eq",eq:"φ = Σ T L / (G J)",cap:"each part its own torque, length and J"},
      {t:"take",x:"A thin section usually dominates the total."}]}
 ],
 qs:[
  /* 500000×2000/(77000×251327) = 0.05167 rad = 2.961° */
  {t:"fill",q:"A 2.0 m solid steel shaft (G = 77 GPa) of 40 mm diameter carries 500 N·m. What is its angle of twist in degrees?",a:2.961,tol:0.02,unit:"°",
   why:"φ = 500 000 × 2000/(77 000 × 251 000) = 0.0517 rad = 2.96°. 0.052 is the value in radians."},
  {t:"mc",q:"What are the units of φ from φ = TL/(GJ)?",ans:"radians",wrong:["degrees","mm","MPa"],
   why:"The units cancel to a pure number, which is an angle in radians. Multiply by 180/π for degrees."},
  {t:"mc",q:"A steel shaft is swapped for an aluminium one of the same size and torque. Its twist…",ans:"roughly triples",wrong:["stays the same","falls to a third","doubles"],
   why:"G drops from 77 to 26 GPa, about 3×, and the twist goes as 1/G. A third has it upside down; the stress is what stays the same."},
  {t:"mc",q:"Same change, steel to aluminium. What happens to the surface shear stress?",ans:"It stays the same",wrong:["It roughly triples","It falls to a third","It goes to zero"],
   why:"τ = Tc/J has no material property. G affects how far it twists, not the stress."},
  {t:"mc",q:"Which is a stiffness requirement rather than a strength one?",ans:"Twist under 1° per metre",wrong:["Shear stress under 50 MPa","No yielding in service","Surviving a shock load"],
   why:"A limit on twist is about how far it deforms. The others are about the stress the material can take."},
  /* J(30)=79522; φ = 300000×1000/(26000×79522) = 0.1451 rad = 8.314° */
  {t:"fill",q:"The aluminium shaft shown (G = 26 GPa) is twisted by 300 N·m. What is the angle of twist in degrees?",a:8.314,tol:0.02,unit:"°",
   why:"J = π(30)⁴/32 = 79 500 mm⁴, φ = 0.145 rad = 8.31°. 2.8° uses steel's G.",
   fig:{cap:"Aluminium shaft",demo:"mo-twist",v:{q:1,T:300,L:1,d:30,m:2}}},
  /* φ1 = 150000×500/(77000×79522)=0.01225, φ2 = 150000×300/(77000×15708) = 0.03721; total 0.04945 rad = 2.833° */
  {t:"fill",q:"A steel shaft (G = 77 GPa) carries 150 N·m through a 0.50 m part of 30 mm diameter and then a 0.30 m part of 20 mm. What is the total twist in degrees?",a:2.833,tol:0.02,unit:"°",
   why:"0.0122 rad + 0.0372 rad = 0.0495 rad = 2.83°. The thin part gives three quarters of it despite being shorter."},
  /* L/d^4 ∝: (1,30), (1,25), (1,20), (2,20) */
  {t:"order",q:"Same torque and steel. Rank these shafts by twist, smallest first.",items:["1 m long, 30 mm","1 m long, 25 mm","1 m long, 20 mm","2 m long, 20 mm"],
   why:"φ goes as L/d⁴: the 30 mm shaft twists least, and doubling the length doubles the 20 mm result."},
  {t:"match",q:"Match each change to its effect on twist.",pairs:[["double T","×2"],["halve L","×1/2"],["double d","×1/16"],["steel → aluminium","about ×3"]],
   why:"φ = TL/(GJ): T and L on top, G and J underneath."},
  {t:"spot",q:"A student finds the twist of a 1 m shaft. Which line first goes wrong?",lines:["T = 100 N·m = 100 000 N·mm and L = 1000 mm.","J = π(20)⁴/32 = 15 700 mm⁴ with G = 77 000 MPa.","φ = TL/(GJ) = 0.083 degrees."],bad:2,
   why:"The formula gives radians: 0.083 rad, about 4.7°."},
  {t:"mc",q:"A stepped shaft carries one torque through a thick part and a thin part of equal length. Which part gives more twist?",ans:"The thin part",wrong:["The thick part","Both the same","It depends only on the total length"],
   why:"φ = TL/(GJ) with the same T, L and G, so the smaller J twists more. Equal length doesn't give equal twist."}
 ]},

{id:"mo-to-3",lv:2,title:"Power transmission",demo:"mo-power",eqs:["mo-to"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"In a low gear, a bike drives the rear wheel slowly but with a large turning force. In a high gear, the wheel spins fast with little turning force."},
      {t:"p",x:"Power is torque times how fast the shaft turns."}]},
  /* 1 · formula */
  {p:[{t:"eq",eq:"P = T ω",cap:"P in W, T in N·m, ω in rad/s"},
      {t:"eq",eq:"ω = 2 π n / 60",cap:"n in rev/min"},
      {t:"vt",l:"1500 rev/min",v:"157",u:"rad/s"}]},
  /* 2 · speed · Guess */
  {p:[{t:"p",x:"Two solid shafts of the same steel and allowable stress pass the same 15 kW, one at 1500 rev/min and one at 150 rev/min."},
      {t:"take",x:"The slow one carries 10 times the torque, so it needs the thicker shaft."}],
   g:{at:1,q:"Which shaft must be thicker?",o:[
    ["The slow one",1,"T = P/ω: low speed means high torque, and torque sets the stress."],
    ["The fast one",0,"Spinning faster lowers the torque for a given power."]]}},
  /* 3 · worked torques. 15000/157.08 = 95.49; /15.71 = 955 */
  {p:[{t:"p",x:"For 15 kW, at 1500 rev/min (157 rad/s) and then at 150 rev/min (15.7 rad/s):"},
      {t:"step",f:"T = 15 000 / 157",v:"95.5",u:"N·m"},
      {t:"step",f:"T = 15 000 / 15.7",v:"955",u:"N·m",fin:1}]},
  /* 4 · diameter. τ allow 40: d = (16×95493/(π×40))^(1/3) = 22.99; 954930 → 49.5 */
  {p:[{t:"p",x:"Choose the **allowable** shear stress (the most your design permits), then size a solid shaft:"},
      {t:"eq",eq:"d = (16 T / (π τ))^{1/3}",cap:"static torque only · design codes add fatigue and keyway effects"},
      {t:"vt",l:"τ = 40 MPa, T = 95.5 and 955 N·m",v:"23.0 and 49.5",u:"mm"},
      {t:"take",x:"Ten times the torque needs only about 2.2 times the diameter."}]},
  /* 5 · gears */
  {p:[{t:"p",x:"In a gearbox without losses, the power going in equals the power coming out."},
      {t:"p",x:"So when a reduction gear slows the output shaft, its torque [[rises]] by the same factor. That's why the output shaft is usually the thicker one."}]}
 ],
 qs:[
  /* 7500/(2π×15) = 79.58 */
  {t:"fill",q:"A motor delivers 7.5 kW at 900 rev/min. What torque does its shaft carry?",a:79.58,tol:0.02,unit:"N·m",
   why:"ω = 2π × 900/60 = 94.2 rad/s, T = 7500/94.2 = 79.6 N·m. 8.3 N·m divides by 900 instead of ω."},
  /* 250×2π×10 = 15708 W */
  {t:"fill",q:"A shaft carries 250 N·m at 600 rev/min. How much power is that?",a:15.71,tol:0.02,unit:"kW",
   why:"ω = 62.8 rad/s, P = 250 × 62.8 = 15 700 W = 15.7 kW. 150 kW uses rev/min as ω."},
  /* T=210.08; d = (16×210085/(π×50))^(1/3) = 27.76 */
  {t:"fill",q:"A shaft passes 22 kW at 1000 rev/min with an allowable shear stress of 50 MPa. What is the smallest solid diameter?",a:27.76,tol:0.02,unit:"mm",
   why:"T = 210 N·m, d = (16 × 210 000/(π × 50))^(1/3) = 27.8 mm."},
  {t:"mc",q:"At the same power, doubling a shaft's speed…",ans:"halves its torque",wrong:["doubles its torque","leaves its torque unchanged","quarters its torque"],
   why:"T = P/ω, an inverse relation: doubling it would multiply T by ω, and quartering would need ω²."},
  {t:"mc",q:"Why is the low-speed output shaft of a reduction gearbox usually thicker?",ans:"It carries more torque",wrong:["It spins faster","It carries more power","Its steel is weaker"],
   why:"Power is about the same on both sides; the slow side has the higher torque."},
  /* T = 30000/(2π×10) = 477.5; d = (16×477465/(π×40))^(1/3) = 39.32 */
  {t:"fill",q:"What is the smallest solid diameter for the drive shown?",a:39.32,tol:0.02,unit:"mm",
   why:"ω = 62.8 rad/s, T = 477 N·m, d = (16 × 477 000/(π × 40))^(1/3) = 39.3 mm.",
   fig:{cap:"Solid shaft, static torque",demo:"mo-power",v:{q:1,P:30,n:600,ta:40}}},
  {t:"order",q:"Rank these shafts by torque, smallest first.",items:["10 kW at 3000 rev/min","5 kW at 500 rev/min","20 kW at 1500 rev/min","10 kW at 300 rev/min"],
   why:"T = P/ω: about 32, 95, 127 and 318 N·m."},
  {t:"match",q:"Match each quantity to its unit.",pairs:[["power P","watt"],["torque T","N·m"],["angular speed ω","rad/s"],["speed n","rev/min"]],
   why:"P = Tω works only with ω in rad/s."},
  {t:"spot",q:"A student sizes a shaft for 4 kW at 300 rev/min. Which line first goes wrong?",lines:["Torque T = P/n = 4000/300 = 13.3 N·m.","With τ = 40 MPa, d = (16T/(πτ))^(1/3).","Using T in N·mm gives d in mm."],bad:0,
   why:"T = P/ω with ω = 31.4 rad/s, so T = 127 N·m, not 13.3."}
 ]},

{id:"mo-to-4",lv:3,title:"Hollow vs solid shafts",demo:"mo-hollow",eqs:["mo-to"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Bicycle frames and car drive shafts are tubes, not rods. With the same outer size and a moderate bore, they're lighter and lose little torsional strength."},
      {t:"p",x:"In a solid rod, the material near the centre carries little of the torque."}]},
  /* 1 · J */
  {p:[{t:"eq",eq:"J = π (d_o^4 − d_i^4) / 32",cap:"hollow round shaft · c = d_o / 2"},
      {t:"p",x:"The same $τ = T c / J$ applies, now with this smaller J."}]},
  /* 2 · core · Guess. di/do = .5: J ratio 1 − .0625 = .9375; mass .75 */
  {p:[{t:"p",x:"Drill out a core half the outer diameter."},
      {t:"p",x:"That removes a quarter of the material."},
      {t:"take",x:"J only drops by 1/16 (about 6 %), since the core sits near the axis."}],
   g:{at:2,q:"How much torque capacity is lost at the same peak stress?",o:[
    ["About 6 %",1,"J falls by (1/2)⁴ = 1/16."],
    ["About 25 %",0,"Mass falls with the area, (d_i/d_o)². What the core adds to J goes as (d_i/d_o)⁴."]]}},
  /* 3 · worked. do 40 di 30: J=171800; τ=500000×20/171806=58.2; solid 39.8 */
  {p:[{t:"p",x:"500 N·m on a 40 mm shaft with a 30 mm bore:"},
      {t:"step",f:"J = π(40^4 − 30^4) / 32",v:"172 000",u:"mm^4"},
      {t:"step",f:"τ = 500 000 × 20 / 172 000",v:"58.2",u:"MPa",fin:1},
      {t:"take",x:"A solid 40 mm shaft would see 39.8 MPa, but weighs 2.3 times as much."}]},
  /* 4 · same mass. d_s = sqrt(1600−900) = 26.46; Z_h = 8590, Z_s = 3636 → 2.36 */
  {p:[{t:"p",x:"Now spend the same mass both ways: the tube against a solid 26.5 mm rod."},
      [{t:"pc",l:"Solid 26.5 mm",c:"torque at the same τ",v:"1×"},{t:"pc",l:"Tube 40 / 30 mm",c:"torque at the same τ",v:"2.36×"}],
      {t:"take",x:"Moving material away from the axis lets the same mass carry more torque."}]},
  /* 5 · limits · Fill */
  {p:[{t:"p",x:"Very thin walls can crumple or buckle before the material yields, and a keyway or a hole weakens a tube."},
      {t:"p",x:"So a thinner wall is [[not]] always better. Use the τ formulas only while the wall keeps its shape."}]}
 ],
 qs:[
  /* π(50^4−40^4)/32 = 362265 */
  {t:"fill",q:"What is J for a tube with 50 mm outer and 40 mm inner diameter, in mm⁴?",a:362265,tol:0.02,unit:"mm⁴",
   why:"J = π(50⁴ − 40⁴)/32 = 362 000 mm⁴. π(10⁴)/32 subtracts the diameters before the fourth power, which is wrong."},
  /* 800000×25/362265 = 55.21 */
  {t:"fill",q:"The same 50/40 mm tube carries 800 N·m. What is its maximum shear stress?",a:55.21,tol:0.02,unit:"MPa",
   why:"τ = Tc/J = 800 000 × 25/362 000 = 55.2 MPa, using the outer radius."},
  /* 1 − (48/60)^2 = .36 */
  {t:"fill",q:"A tube has 60 mm outer and 48 mm inner diameter. Its mass is what percentage of a solid 60 mm shaft of the same length?",a:36,tol:0.02,unit:"%",
   why:"Mass goes with area: 1 − (48/60)² = 36 %. 20 % uses the diameter ratio without squaring."},
  {t:"mc",q:"Why does removing a shaft's core cost little torsional strength?",ans:"Stress near the axis is small",wrong:["The core has no mass","Steel is stronger outside","Torque only acts on the ends"],
   why:"τ = Tρ/J, so material at small ρ is lightly stressed and contributes little."},
  {t:"mc",q:"For a tube, which radius goes in τ_max = Tc/J?",ans:"The outer radius",wrong:["The inner radius","The average radius","The wall thickness"],
   why:"The largest stress is at the farthest point from the axis. The inner or mean radius gives a smaller stress, and wall thickness isn't a radius."},
  {t:"mc",q:"What limits making the wall extremely thin?",ans:"It can buckle or dent before yielding",wrong:["J becomes negative","The shaft gets heavier","Torque stops being transmitted"],
   why:"The formulas assume the cross-section holds its shape."},
  {t:"order",q:"Same torque and outer diameter. Rank by maximum shear stress, smallest first.",items:["Solid","Bore half the outer diameter","Bore 0.7 of the outer diameter","Bore 0.9 of the outer diameter"],
   why:"J shrinks as the bore grows, so τ rises: 1, 1.07, 1.32 and 2.9 times solid."},
  {t:"match",q:"Match each shaft fact to its reason.",pairs:[["core carries little torque","small radius"],["tube is light","less area"],["thin wall limit","buckling of the wall"],["max stress location","outer surface"]],
   why:"Torsion rewards material far from the axis, until the wall gets too slender."},
  {t:"spot",q:"A student finds J for a 40 mm tube with a 30 mm bore. Which line first goes wrong?",lines:["The outer radius is 20 mm.","J = π(40 − 30)⁴/32.","τ = Tc/J at c = 20 mm."],bad:1,
   why:"Subtract the fourth powers, π(40⁴ − 30⁴)/32, not the diameters first."},
  /* J = π(40^4−32^4)/32 = 148384; τ = 400000×20/148384 = 53.91 */
  {t:"fill",q:"Exam style: what is the maximum shear stress in the tube shown?",a:53.91,tol:0.02,unit:"MPa",
   why:"J = π(40⁴ − 32⁴)/32 = 148 000 mm⁴, τ = 400 000 × 20/148 000 = 53.9 MPa. 31.8 MPa treats it as solid.",
   fig:{cap:"Hollow shaft",demo:"mo-hollow",v:{q:1,r:.8,do:40,T:400}}},
  {t:"mc",q:"A tube and a solid rod have the same mass and length. At the same peak shear stress, which takes more torque?",ans:"The tube",wrong:["The solid rod","They take the same","Whichever has the smaller diameter"],
   why:"The tube's material sits farther from the axis, so J/c is larger. Equal mass doesn't mean equal torque, and a smaller diameter makes it worse."},
  /* Z tube 40/30 = 8590; solid of d = sqrt(1600−900) = 26.46: 3636; ratio 2.362 */
  {t:"fill",q:"A 40/30 mm tube has the same area as a solid 26.46 mm rod. At the same peak stress, the tube's torque is how many times the rod's?",a:2.362,tol:0.02,unit:"×",
   why:"Compare J/c: 8590 for the tube and 3636 for the rod, so 2.36 times. 3.6 compares J alone and forgets the radius."}
 ]}
]);
