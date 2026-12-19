/* Physics 1 · Fluids (unit "fl"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-fluids.js. g = 9.8 m/s², water 1000 kg/m³, p₀ = 101.3 kPa.
   p1-fl-1  6 cards (G 1, F 1)  demo ph-tank
   p1-fl-2  6 cards (G 1, F 1)  demo ph-buoy
   p1-fl-3  6 cards (G 1, F 1)  demo ph-pipe
   p1-fl-4  6 cards (G 1, F 1)  demo ph-pipe */
PH.unit({course:"p1",section:"Fluids and heat",branch:"Fluids",ready:true,
 eqb:{"p1-fl":["Fluids",[
 ["Density","ρ = m/V","ρ density (kg/m³), m mass (kg), V volume (m³)"],
 ["Pressure","p = F/A","p pressure (Pa = N/m²), F force pushing straight on the surface (N), A area (m²)"],
 ["Pressure at depth","p = p0 + ρ·g·h","p pressure (Pa), p0 pressure at the surface (Pa), ρ liquid density (kg/m³), g = 9.8 m/s², h depth (m); still liquid"],
 ["Buoyant force","B = ρ·g·V","B buoyant force (N), ρ density of the fluid (kg/m³), V volume of fluid pushed aside (m³)"],
 ["Flow rate","Q = A·v","Q volume flow rate (m³/s), A pipe area (m²), v flow speed (m/s)"],
 ["Continuity","v2 = A1·v1/A2","v1, v2 speeds (m/s) where the pipe areas are A1, A2 (m²); steady flow of a liquid"],
 ["Bernoulli, level pipe","p2 = p1 + ½·ρ·(v1² - v2²)","p1, p2 pressures (Pa) where the speeds are v1, v2 (m/s); ρ density (kg/m³); steady, no friction"],
 ["Draining tank","v = √(2·g·h)","v speed out of the hole (m/s), h depth of the hole below the surface (m); large open tank, small hole, no friction"]]]}},[
{id:"p1-fl-1",lv:1,title:"Density and pressure",demo:"ph-tank",eqs:["p1-fl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Swim to the bottom of a deep pool and your ears start to hurt. The water above is pressing on you, harder the [[deeper]] you go."},
      {t:"p",x:"Two ideas explain it: density and pressure."}]},
  /* 1 · density */
  {p:[{t:"eq",eq:"ρ = m / V",cap:"density, in kg/m³"},
      {t:"tbl",head:["Material","Density (kg/m³)"],rows:[["air","1.20"],["ice","917"],["water","1000"],["steel","7850"]]}]},
  /* 2 · pressure · Fill "pressure". 600/0.040 = 15 000 Pa */
  {p:[{t:"eq",eq:"p = F / A",cap:"pascal: 1 Pa = 1 N/m²"},
      {t:"step",f:"600 N person on 0.040 m² of shoe: p = 600/0.040",v:"15",u:"kPa",fin:1},
      {t:"p",x:"The same force on a smaller area gives [[more pressure]]. That's why knives are sharp and snowshoes are wide."}]},
  /* 3 · depth. 1000 × 9.8 × 10 = 98 kPa; + 101.3 = 199.3 */
  {p:[{t:"eq",eq:"p = p_0 + ρ g h",cap:"still liquid · h below the surface"},
      {t:"p",x:"Each layer carries the weight of the liquid above it. 10 m down in water:"},
      {t:"step",f:"p = 101.3 + 1000 × 9.8 × 10 / 1000",v:"199",u:"kPa",fin:1}]},
  /* 4 · Guess: shape doesn't matter */
  {p:[{t:"p",x:"A wide tank and a narrow tube are both filled with water to 2.0 m."},
      {t:"take",x:"Pressure depends only on depth and density. The wide tank holds more water, but it spreads that weight over a bigger floor."}],
   g:{at:1,q:"Where is the pressure at the bottom bigger?",o:[
    ["Neither: it's the same",1,"Both are 2.0 m deep: ρgh = 19.6 kPa above atmospheric in each."],
    ["In the wide tank",0,"More water, but over more floor area. Pressure is force per area, and it comes out the same."]]}},
  /* 5 · gauge vs absolute. 220 + 101.3 = 321 */
  {p:[{t:"p",x:"Most gauges read how far the pressure is above atmospheric. That is the **gauge pressure**. Add p₀ to get the **absolute** pressure."},
      {t:"vt",l:"a tyre gauge reads 220 kPa: absolute",v:"321",u:"kPa"}]}
 ],
 qs:[
  {t:"fill",q:"A block of metal has a mass of 2.70 kg and a volume of 0.0010 m³. What is its density?",a:2700,tol:0.02,unit:"kg/m³",
   why:"ρ = m/V = 2.70/0.0010 = 2700 kg/m³: that's aluminium."},
  {t:"fill",q:"A force of 500 N pushes straight down on an area of 0.025 m². What is the pressure, in kPa?",a:20,tol:0.02,unit:"kPa",
   why:"p = F/A = 500/0.025 = 20 000 Pa = 20 kPa."},
  /* 1000 × 9.8 × 3 = 29 400 */
  {t:"fill",q:"What is the gauge pressure 3.0 m below the surface of a swimming pool, in kPa?",a:29.4,tol:0.02,unit:"kPa",
   why:"Gauge pressure = ρgh = 1000 × 9.8 × 3.0 = 29 400 Pa = 29.4 kPa."},
  {t:"mc",q:"A wide tank and a narrow tube are both filled with water to the same depth. How do the pressures at their bottoms compare?",ans:"They're the same",wrong:["The wide tank's is bigger","The narrow tube's is bigger","It depends on how much water each holds"],
   why:"p = p₀ + ρgh depends only on depth and density, not on the container's shape or how much liquid it holds."},
  /* 101.3 + 1025 × 9.8 × 25/1000 = 352.4 */
  {t:"fill",q:"A diver is 25 m down in seawater (1025 kg/m³). What is the absolute pressure on them, in kPa?",a:352.4,tol:0.02,unit:"kPa",
   why:"p = p₀ + ρgh = 101.3 + 1025 × 9.8 × 25/1000 = 101.3 + 251.1 = 352 kPa, about 3.5 atmospheres."},
  {t:"mc",q:"Why does a sharp knife cut better than a blunt one?",ans:"The same force acts on a smaller area, so the pressure is bigger",wrong:["A sharp knife pushes with more force","A sharp knife is denser","A blunt knife spreads the pressure deeper into the food"],
   why:"p = F/A: a thin edge has a tiny area, so even a modest force gives a huge pressure."},
  /* 101 300/9800 = 10.34 */
  {t:"fill",q:"How deep in water do you need to go for the gauge pressure to equal one atmosphere (101.3 kPa)?",a:10.34,tol:0.02,unit:"m",
   why:"ρgh = 101 300 Pa gives h = 101 300/(1000 × 9.8) = 10.3 m. Every 10 m or so of water adds another atmosphere."},
  {t:"mc",q:"A tyre gauge on a flat tyre reads 0. What is the pressure of the air inside?",ans:"About 101 kPa, the same as the atmosphere",wrong:["Zero: a vacuum","Slightly below zero","Impossible to say from a gauge"],
   why:"Gauge pressure is pressure above atmospheric. Zero gauge means the inside is at atmospheric pressure, 101 kPa absolute."},
  {t:"order",q:"Rank by gauge pressure at the bottom, lowest first.",items:["2.0 m of oil (900 kg/m³)","2.0 m of water","2.0 m of seawater (1025 kg/m³)","0.20 m of mercury (13 600 kg/m³)"],
   why:"ρgh gives 17.6, 19.6, 20.1 and 26.7 kPa. Mercury is so dense that 20 cm of it gives more pressure than 2 m of water."},
  {t:"match",q:"Match each term to what it means.",pairs:[["density","mass per volume, in kg/m³"],["pressure","force per area, in Pa"],["gauge pressure","pressure above atmospheric"],["absolute pressure","gauge pressure plus atmospheric"]],
   why:"Tyre and blood-pressure gauges read gauge pressure; weather reports give absolute pressure."},
  {t:"spot",q:"An engineer checks a dam holding back a lake 30 m deep and 5.0 km long. Which line first goes wrong?",lines:["At the base, the gauge pressure is ρgh = 1000 × 9.8 × 30 = 294 kPa.","A longer lake holds more water.","So a 10 km lake of the same depth would push harder at the base."],bad:2,
   why:"Pressure depends only on depth, not on how far the lake stretches back. The same 30 m depth gives the same 294 kPa."}
 ]},

{id:"p1-fl-2",lv:2,title:"Buoyancy",demo:"ph-buoy",eqs:["p1-fl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A steel nail sinks in a bucket of water. A steel ship weighing 100 000 tonnes [[floats]]."},
      {t:"p",x:"The water pushes up on anything in it. The question is whether that push is enough."}]},
  /* 1 · why · 20 cm cube: 1000 × 9.8 × 0.0080 = 78.4 */
  {p:[{t:"p",x:"Pressure [[grows]] with depth, so water pushes up on the bottom of an object harder than it pushes down on the top. The difference is the **buoyant force**."},
      {t:"step",f:"20 cm cube (0.0080 m³) under water: B = 1000 × 9.8 × 0.0080",v:"78.4",u:"N",fin:1}]},
  /* 2 · Archimedes · Fill "displaced" */
  {p:[{t:"eq",eq:"B = ρ_{fluid} g V",cap:"V: volume of fluid pushed aside"},
      {t:"p",x:"Archimedes' principle: the buoyant force equals the weight of the fluid [[displaced]]."}]},
  /* 3 · floating fraction. 600/1000 = 60%; 917/1025 = 89.5% */
  {p:[{t:"p",x:"A floating object sinks until the buoyant force [[equals]] its weight. The fraction under the surface is $ρ_{object} / ρ_{fluid}$."},
      {t:"tbl",head:["Object","Fraction under"],rows:[["pine (600 kg/m³) in water","60%"],["ice (917) in seawater (1025)","89.5%"]]},
      {t:"take",x:"Only about a tenth of an iceberg shows."}]},
  /* 4 · Guess: density not weight */
  {p:[{t:"p",x:"A 10 kg log and a 10 g pebble are dropped into a lake."},
      {t:"take",x:"Density decides, not weight. The ship floats because its hull holds a lot of air, so its average density is below water's."}],
   g:{at:1,q:"Which one floats?",o:[
    ["The log",1,"Wood is less dense than water; stone is denser. Size doesn't come into it."],
    ["The pebble, it's lighter",0,"Light things don't automatically float. The pebble is denser than water, so it sinks."]]}},
  /* 5 · balloon. (1.20 − 0.95) × 9.8 × 2500 = 6125 */
  {p:[{t:"p",x:"Air gives buoyancy too. A 2500 m³ hot-air balloon displaces outside air of density 1.20 kg/m³. The hot air inside has a density of 0.95 kg/m³:"},
      {t:"step",f:"net lift = (1.20 − 0.95) × 9.8 × 2500",v:"6.1",u:"kN",fin:1},
      {t:"take",x:"Enough to carry the envelope, the basket and a few passengers."}]}
 ],
 qs:[
  {t:"fill",q:"A rock with a volume of 0.0020 m³ is fully under water. What is the buoyant force on it?",a:19.6,tol:0.02,unit:"N",
   why:"B = ρgV = 1000 × 9.8 × 0.0020 = 19.6 N: the weight of the water it pushes aside."},
  {t:"fill",q:"A block of wood with density 700 kg/m³ floats in water. What percentage of it is under the surface?",a:70,tol:0.02,unit:"%",
   why:"Fraction under = ρ_wood/ρ_water = 700/1000 = 70%."},
  {t:"mc",q:"Why does a large log float while a tiny pebble sinks?",ans:"The log is less dense than water; the pebble is denser",wrong:["Large objects always float","The pebble is too small for water to push on","The log traps air underneath it"],
   why:"Floating depends on density compared with the fluid, not on size or weight."},
  /* 917/1025 = 89.46% */
  {t:"fill",q:"Ice (917 kg/m³) floats in seawater (1025 kg/m³). What percentage of it is under the surface?",a:89.46,tol:0.02,unit:"%",
   why:"917/1025 = 0.895, so 89.5% is hidden: the tip of the iceberg is just over a tenth."},
  {t:"mc",q:"A stone, fully under water, sinks from 1 m deep to 5 m deep. What happens to the buoyant force on it?",ans:"It stays the same",wrong:["It gets 5 times bigger","It gets smaller","It grows a little with each metre"],
   why:"B = ρgV depends on the volume displaced, not the depth. The pressure difference between top and bottom stays the same."},
  /* 5.0 × 9.8 − 19.6 = 29.4 */
  {t:"fill",q:"A 5.0 kg rock with a volume of 0.0020 m³ hangs from a spring scale, fully under water. What does the scale read?",a:29.4,tol:0.02,unit:"N",
   why:"Weight 5.0 × 9.8 = 49.0 N, buoyant force 19.6 N. The scale holds the rest: 49.0 − 19.6 = 29.4 N."},
  /* ρ = 1000 × 25.0/(25.0 − 23.0) = 12 500 */
  {t:"fill",q:"A crown weighs 25.0 N in air and 23.0 N fully under water. What is its density?",a:12500,tol:0.02,unit:"kg/m³",
   why:"B = 2.0 N, so its volume is 2.0/(1000 × 9.8) = 2.04 × 10⁻⁴ m³. Mass 25.0/9.8 = 2.55 kg, so ρ = 12 500 kg/m³. Gold is 19 300 kg/m³, so the crown is not pure gold."},
  {t:"mc",q:"A ship sails from a river (fresh water) out into the sea. What happens?",ans:"It rises slightly in the water",wrong:["It sinks slightly lower","It stays at exactly the same level","It sinks lower and lower"],
   why:"Seawater is denser, so less of it needs to be displaced to hold up the same weight. The ship rides a little higher."},
  {t:"order",q:"Rank by the fraction under the surface, smallest first.",items:["cork (240 kg/m³) in water","pine (550 kg/m³) in water","ice (917 kg/m³) in seawater","ice (917 kg/m³) in fresh water"],
   why:"ρ_obj/ρ_fluid: 24%, 55%, 89.5% and 91.7%."},
  {t:"match",q:"Match each case to what's true.",pairs:[["it floats","it's less dense than the fluid"],["it sinks","it's denser than the fluid"],["it hovers anywhere","it has the same density as the fluid"],["the fraction under the surface","ρ_object/ρ_fluid"]],
   why:"A submarine hovers by adjusting its average density to match the water's."},
  {t:"spot",q:"A 2.0 kg steel bolt (7850 kg/m³) is dropped into a lake. Which line first goes wrong?",lines:["Its volume is 2.0/7850 = 2.55 × 10⁻⁴ m³.","The buoyant force is 1000 × 9.8 × 2.55 × 10⁻⁴ = 2.50 N.","There's a buoyant force on it, so the bolt floats."],bad:2,
   why:"It weighs 19.6 N, far more than the 2.50 N buoyant force, so it sinks. Everything in water feels some buoyancy; it floats only if B can match W."}
 ]},

{id:"p1-fl-3",lv:2,title:"Flow and continuity",demo:"ph-pipe",eqs:["p1-fl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Put your thumb over the end of a garden hose and the water shoots out much faster. You didn't add any water."},
      {t:"p",x:"The same water just had to squeeze through a [[smaller]] gap."}]},
  /* 1 · Q. π × 0.010² × 1.5 = 4.71e-4 m³/s = 0.471 L/s */
  {p:[{t:"eq",eq:"Q = A v",cap:"volume flow rate, in m³/s · 1 L = 0.001 m³"},
      {t:"step",f:"2.0 cm diameter hose, water at 1.5 m/s: Q = π × 0.010² × 1.5",v:"0.471",u:"L/s",fin:1}]},
  /* 2 · continuity · Fill "faster" */
  {p:[{t:"eq",eq:"A_1 v_1 = A_2 v_2",cap:"continuity · a liquid can't bunch up"},
      {t:"p",x:"Whatever volume goes in each second must come out. So where the pipe is narrower, the flow is [[faster]]."}]},
  /* 3 · Guess: half diameter ×4 */
  {p:[{t:"p",x:"A pipe narrows to half its diameter."},
      {t:"take",x:"Area goes as diameter squared: half the diameter is a quarter of the area, so 4 times the speed."}],
   g:{at:1,q:"How much faster does the water go?",o:[
    ["4 times faster",1,"A ∝ d², so A drops to ¼ and v rises 4 times."],
    ["Twice as fast",0,"Speed depends on the area, and half the diameter means a quarter of the area."]]}},
  /* 4 · thumb. 4.71e-4/5.0e-5 = 9.42 */
  {p:[{t:"p",x:"Put your thumb over the hose end, leaving a gap of 0.50 cm² (5.0 × 10⁻⁵ m²) for the same 0.471 L/s:"},
      {t:"step",f:"v = 4.71 × 10⁻⁴ / 5.0 × 10⁻⁵",v:"9.4",u:"m/s",fin:1}]},
  /* 5 · world */
  {p:[{t:"p",x:"Rivers race through narrow gorges and slow down where they widen. Blood speeds up through a narrowed artery."},
      {t:"take",x:"Same flow rate, smaller area, [[faster]] flow."}]}
 ],
 qs:[
  {t:"fill",q:"Water flows at 2.0 m/s through a pipe with an area of 0.0050 m². What is the flow rate, in litres per second?",a:10,tol:0.02,unit:"L/s",
   why:"Q = Av = 0.0050 × 2.0 = 0.010 m³/s = 10 L/s."},
  {t:"fill",q:"A pipe of area 0.0050 m² carries water at 2.0 m/s and narrows to 0.0020 m². How fast is the water in the narrow part?",a:5,tol:0.02,unit:"m/s",
   why:"A₁v₁ = A₂v₂: v₂ = 0.0050 × 2.0/0.0020 = 5.0 m/s."},
  {t:"mc",q:"A pipe narrows to half its diameter. How does the water's speed change?",ans:"It becomes 4 times faster",wrong:["It doubles","It halves","It stays the same"],
   why:"Area goes as diameter squared, so the area drops to a quarter and the speed rises 4 times."},
  {t:"fill",q:"A tap fills a 10 L bucket in 25 s. What is the flow rate?",a:0.4,tol:0.02,unit:"L/s",
   why:"Q = volume/time = 10/25 = 0.40 L/s."},
  /* 3.0e-4/(π × 0.005²) = 3.82 */
  {t:"fill",q:"Water leaves a nozzle 1.0 cm in diameter at 0.30 L/s. How fast is it moving?",a:3.82,tol:0.02,unit:"m/s",
   why:"A = π × 0.0050² = 7.85 × 10⁻⁵ m², and Q = 3.0 × 10⁻⁴ m³/s, so v = Q/A = 3.82 m/s."},
  {t:"mc",q:"A river flows from a narrow channel into a wide, equally deep stretch. What happens to its speed?",ans:"It slows down",wrong:["It speeds up","It stays the same","It stops"],
   why:"Same flow rate through a bigger cross-section means a lower speed."},
  {t:"fill",q:"Blood flows at 0.30 m/s through an artery with an area of 0.50 cm². How fast does it flow where a narrowing leaves only 0.20 cm²?",a:0.75,tol:0.02,unit:"m/s",
   why:"v₂ = A₁v₁/A₂ = 0.50 × 0.30/0.20 = 0.75 m/s. The units of area cancel, so cm² is fine."},
  {t:"order",q:"1.0 L/s flows through pipes of these areas. Rank by speed, slowest first.",items:["10 cm²","5.0 cm²","2.0 cm²","1.0 cm²"],
   why:"v = Q/A: 1.0, 2.0, 5.0 and 10 m/s. The smallest area is fastest."},
  {t:"match",q:"Match each idea to what it means.",pairs:[["flow rate Q","volume passing per second"],["A₁v₁ = A₂v₂","what goes in must come out"],["a narrower section","faster flow"],["1 litre","0.001 m³"]],
   why:"Continuity holds because a liquid can't be squashed into a smaller volume."},
  {t:"spot",q:"Water flows at 1.5 m/s in a pipe that narrows from 8.0 cm² to 2.0 cm². Which line first goes wrong?",lines:["The same volume per second passes through both parts.","The narrow part has a quarter of the area.","So the water slows to 0.375 m/s in the narrow part."],bad:2,
   why:"A quarter of the area means 4 times the speed: 6.0 m/s, not a quarter of it."}
 ]},

{id:"p1-fl-4",lv:3,title:"Bernoulli's equation",demo:"ph-pipe",eqs:["p1-fl"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Hold two sheets of paper a few centimetres apart and blow between them. They don't fly apart. They swing together."},
      {t:"p",x:"Along a flow, faster air has [[lower]] pressure."}]},
  /* 1 · equation */
  {p:[{t:"eq",eq:"p + ½ρv^2 + ρgh = const",cap:"the same all along the flow"},
      {t:"p",x:"For steady flow with no friction, of a fluid that isn't squashed."},
      {t:"p",x:"It's energy conservation per cubic metre: pressure, kinetic and height energy share a fixed total."}]},
  /* 2 · Guess: narrow = lower */
  {p:[{t:"p",x:"Water flows through a level pipe that narrows. It speeds up in the narrow part."},
      {t:"take",x:"More kinetic energy per cubic metre means less pressure. The water speeds up because the higher pressure behind it pushes it forward."}],
   g:{at:1,q:"Where is the pressure lower?",o:[
    ["In the narrow, fast part",1,"In a level pipe, faster flow means lower pressure."],
    ["In the narrow part, it's higher",0,"It feels like squeezing should raise the pressure, but the water speeds up, and that kinetic energy comes from the pressure."]]}},
  /* 3 · example. 150 + ½ × 1000 × (2² − 6²)/1000 = 134 */
  {p:[{t:"p",x:"Water at 2.0 m/s and 150 kPa speeds up to 6.0 m/s in a level pipe:"},
      {t:"step",f:"p₂ = 150 + ½ × 1000 × (2.0² − 6.0²) / 1000",v:"134",u:"kPa",fin:1}]},
  /* 4 · Torricelli · Fill "dropped". √(2 × 9.8 × 1.8) = 5.94 */
  {p:[{t:"eq",eq:"v = √{2 g h}",cap:"large open tank, small hole h below the surface"},
      {t:"p",x:"The water leaves at the same speed as an object [[dropped]] from the surface level down to the hole."},
      {t:"vt",l:"hole 1.8 m down",v:"v = 5.94",u:"m/s"}]},
  /* 5 · uses */
  {p:[{t:"p",x:"Perfume atomisers, Venturi flow meters and the shower curtain that drifts in toward the spray all use the same effect."},
      {t:"take",x:"Faster flow, [[lower]] pressure, as long as friction is small."}]}
 ],
 qs:[
  {t:"mc",q:"Water speeds up through a narrow section of a level pipe. What happens to its pressure there?",ans:"It's lower than in the wide part",wrong:["It's higher than in the wide part","It's the same as in the wide part","It drops to zero"],
   why:"p + ½ρv² stays constant on a level pipe: more speed, less pressure."},
  /* 200 + ½ × 1000 × (1 − 16)/1000 = 192.5 */
  {t:"fill",q:"In a level pipe, water at 1.0 m/s has a pressure of 200 kPa. It speeds up to 4.0 m/s. What is the pressure there, in kPa?",a:192.5,tol:0.01,unit:"kPa",
   why:"p₂ = p₁ + ½ρ(v₁² − v₂²) = 200 + ½ × 1000 × (1 − 16)/1000 = 200 − 7.5 = 192.5 kPa."},
  /* √(2 × 9.8 × 5) = 9.90 */
  {t:"fill",q:"Water leaks from a hole 5.0 m below the surface of a big tank. How fast does it come out?",a:9.9,tol:0.02,unit:"m/s",
   why:"v = √(2gh) = √(2 × 9.8 × 5.0) = √98 = 9.90 m/s."},
  {t:"mc",q:"You blow between two hanging sheets of paper. Why do they move together?",ans:"The fast air between them has lower pressure than the still air outside",wrong:["Your breath pulls them in","The air between them gets denser","The sheets become electrically charged"],
   why:"Still air outside is at higher pressure than the moving air between, so it pushes the sheets together."},
  /* 250 − 1000 × 9.8 × 4/1000 = 210.8 */
  {t:"fill",q:"Water flows up a pipe of constant width that rises 4.0 m. The pressure at the bottom is 250 kPa. What is it at the top?",a:210.8,tol:0.01,unit:"kPa",
   why:"The same width means the same speed, so p drops by ρgh = 1000 × 9.8 × 4.0 = 39.2 kPa: 250 − 39.2 = 211 kPa."},
  /* ½ × 1.20 × 30² = 540 */
  {t:"fill",q:"A simple model: wind blows at 30 m/s across a flat roof, with still air underneath. Treat the air as frictionless; it's 1.20 kg/m³. By how much is the pressure above lower than below?",a:540,tol:0.02,unit:"Pa",
   why:"In this model the pressure drop is ½ρv² = ½ × 1.20 × 30² = 540 Pa."},
  {t:"fill",q:"A pressure difference of 540 Pa, lower above than below, acts on a 100 m² roof. What is the upward force, in kN?",a:54,tol:0.02,unit:"kN",
   why:"F = Δp × A = 540 × 100 = 54 000 N = 54 kN. That's why storms can lift roofs off."},
  {t:"mc",q:"When does Bernoulli's equation work well?",ans:"Steady, nearly frictionless flow of a fluid that isn't squashed much",wrong:["Only for gases","Only for fluids at rest","For any flow, including churning, turbulent flow"],
   why:"It's energy conservation, so friction and turbulence (which waste energy) break it."},
  {t:"order",q:"Rank by the speed of water out of a hole, slowest first, for holes this far below the surface.",items:["0.20 m","0.80 m","1.8 m","5.0 m"],
   why:"v = √(2gh): 1.98, 3.96, 5.94 and 9.90 m/s. 4 times deeper, twice as fast."},
  {t:"match",q:"Match each term in Bernoulli's equation to what it is, per cubic metre of fluid.",pairs:[["p","pressure energy"],["½ρv²","kinetic energy"],["ρgh","energy from height"],["their sum","stays constant along the flow"]],
   why:"Each term is in J/m³, which is the same unit as Pa."},
  {t:"spot",q:"Water flows through a level pipe that narrows. Which line first goes wrong?",lines:["By continuity, the water speeds up in the narrow part.","So it has more kinetic energy per cubic metre there.","So the pressure is higher in the narrow part."],bad:2,
   why:"The total stays constant, so more kinetic energy means less pressure. The pressure is lower in the narrow part."}
 ]}
]);
