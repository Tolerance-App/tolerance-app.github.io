/* Physics 1 · Temperature and heat (unit "th", algebra track only). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-heat.js. Water c = 4186 J/(kg·K), ice melts 334 kJ/kg,
   water boils 2260 kJ/kg, R = 8.314 J/(mol·K), k_B = 1.381 × 10⁻²³ J/K.
   p1-th-1  6 cards (G 1, F 1)  demo ph-expand
   p1-th-2  6 cards (G 1, F 1)  demo ph-gas
   p1-th-3  6 cards (G 1, F 1)  demo ph-calor
   p1-th-4  6 cards (G 1, F 1)  demo ph-phase
   p1-th-5  6 cards (G 1, F 1)  demo ph-conduct */
PH.unit({course:"p1",section:"Fluids and heat",branch:"Temperature and heat",tracks:["a"],ready:true,
 eqb:{"p1-th":["Temperature and heat",[
 ["Kelvin from Celsius","TK = TC + 273.15","TK temperature in kelvin (K), TC temperature in degrees Celsius (°C)"],
 ["Thermal expansion","dL = α·L0·dT","dL change in length (m), α expansion coefficient (1/K), L0 starting length (m), dT temperature change (K or °C)"],
 ["Ideal gas","p = n·R·T/V","p pressure (Pa), n amount (mol), R = 8.314 J/(mol·K), T temperature (K), V volume (m³)"],
 ["Specific heat","Q = m·c·dT","Q heat (J), m mass (kg), c specific heat (J/(kg·K)), dT temperature change (K); no phase change"],
 ["Latent heat","Q = m·L","Q heat (J), m mass (kg), L latent heat (J/kg); at the melting or boiling point"],
 ["Conduction","P = k·A·dT/d","P heat flow (W), k conductivity (W/(m·K)), A area (m²), dT temperature difference (K), d thickness (m)"]]]}},[
{id:"p1-th-1",lv:1,title:"Temperature and expansion",demo:"ph-expand",eqs:["p1-th"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Long bridges have toothed metal joints across the road. Drive over one on a hot afternoon and again on a cold morning, and the gap in it is a different size."},
      {t:"p",x:"Almost everything [[grows]] a little when it warms up."}]},
  /* 1 · scales */
  {p:[{t:"eq",eq:"T(K) = T(°C) + 273.15",cap:"a change of 1 °C is a change of 1 K"},
      {t:"tbl",head:["","°C","K"],rows:[["absolute zero","−273.15","0"],["water freezes","0","273.15"],["body temperature","37","310"],["water boils","100","373.15"]]}]},
  /* 2 · heat vs temperature · Fill "energy" */
  {p:[{t:"p",x:"Temperature says how hot something is: it tracks the average energy of its jiggling molecules."},
      {t:"p",x:"Heat is different. It's energy moving from a hotter thing to a colder one."},
      {t:"take",x:"A warm bath holds far [[more thermal]] energy than a cup of boiling water, at a lower temperature."}]},
  /* 3 · formula. 12e-6 × 60 × 15 = 0.0108 m */
  {p:[{t:"eq",eq:"ΔL = α L_0 ΔT",cap:"α: how much each metre grows per kelvin"},
      {t:"p",x:"Steel has α = 12 × 10⁻⁶ /K. A 60 m steel deck warming from 20 °C to 35 °C:"},
      {t:"step",f:"ΔL = 12 × 10⁻⁶ × 60 × 15",v:"10.8",u:"mm",fin:1}]},
  /* 4 · Guess: hole grows */
  {p:[{t:"p",x:"A steel washer, a flat ring with a hole, is heated evenly."},
      {t:"take",x:"Everything grows in proportion, like a photo enlargement, holes included. That's why hot water loosens a stuck metal jar lid."}],
   g:{at:1,q:"What happens to the hole?",o:[
    ["It gets bigger",1,"Every length in the washer grows by the same fraction, including the hole's diameter."],
    ["It gets smaller, as the metal grows inward",0,"The metal around the hole grows outward too. Every dimension scales up, holes included."]]}},
  /* 5 · gaps. table for 60 m steel */
  {p:[{t:"tbl",head:["60 m steel deck at","Length change from 20 °C"],rows:[["−20 °C","−28.8 mm"],["35 °C","+10.8 mm"],["50 °C","+21.6 mm"]]},
      {t:"take",x:"Expansion joints [[leave room]] for this. Without them, the deck would push hard on its supports."}]}
 ],
 qs:[
  {t:"fill",q:"Convert 25 °C to kelvin.",a:298.15,tol:0.001,unit:"K",
   why:"T(K) = 25 + 273.15 = 298.15 K."},
  {t:"fill",q:"Liquid nitrogen boils at 77 K. What is that in °C?",a:-196.15,tol:0.002,unit:"°C",
   why:"T(°C) = 77 − 273.15 = −196.15 °C."},
  {t:"mc",q:"A room warms up by 10 °C. By how much did its temperature rise in kelvin?",ans:"10 K",wrong:["283 K","283.15 K","It depends on the starting temperature"],
   why:"The kelvin and Celsius degrees are the same size. Only the zero point differs."},
  /* 12e-6 × 100 × 40 = 0.048 */
  {t:"fill",q:"A 100 m steel rail (α = 12 × 10⁻⁶ /K) warms by 40 °C. How much longer does it get, in mm?",a:48,tol:0.02,unit:"mm",
   why:"ΔL = αL₀ΔT = 12 × 10⁻⁶ × 100 × 40 = 0.048 m = 48 mm."},
  /* 23e-6 × 2.0 × 100 = 4.6e-3 */
  {t:"fill",q:"A 2.0 m aluminium rod (α = 23 × 10⁻⁶ /K) is heated from 20 °C to 120 °C. How much longer does it get, in mm?",a:4.6,tol:0.02,unit:"mm",
   why:"ΔL = 23 × 10⁻⁶ × 2.0 × 100 = 4.6 × 10⁻³ m = 4.6 mm."},
  {t:"mc",q:"Which holds more thermal energy: a warm 40 °C bath or a cup of 100 °C water?",ans:"The bath",wrong:["The cup, because it's hotter","They hold the same","Neither holds any thermal energy"],
   why:"Temperature isn't the amount of energy. The bath has about a thousand times as much water, so it holds far more, even though it's cooler."},
  {t:"mc",q:"A metal ring is heated evenly. What happens to the hole in the middle?",ans:"It gets bigger",wrong:["It gets smaller","It stays the same size","It changes shape but not size"],
   why:"Every length grows by the same fraction, the hole's diameter included."},
  /* 0.009/(12e-6 × 50) = 15 */
  {t:"fill",q:"A 50 m concrete slab (α = 12 × 10⁻⁶ /K) grows by 9.0 mm. By how much did its temperature rise?",a:15,tol:0.02,unit:"°C",
   why:"ΔT = ΔL/(αL₀) = 0.0090/(12 × 10⁻⁶ × 50) = 15 °C (15 K)."},
  {t:"order",q:"Each is heated by 50 °C. Rank by how much longer it gets, smallest first.",items:["1.0 m of glass (9 × 10⁻⁶ /K)","1.0 m of steel (12 × 10⁻⁶ /K)","1.0 m of aluminium (23 × 10⁻⁶ /K)","2.0 m of steel"],
   why:"ΔL = αL₀ΔT: 0.45, 0.60, 1.15 and 1.20 mm."},
  {t:"match",q:"Match each term to what it means.",pairs:[["0 K","absolute zero"],["273.15 K","water freezes"],["temperature","how hot: the average molecular energy"],["heat","energy moving because of a temperature difference"]],
   why:"Heat and temperature are linked but not the same: one is energy on the move, the other a measure of hotness."},
  {t:"spot",q:"An engineer checks a 50 m steel bridge (α = 12 × 10⁻⁶ /K) warming from 10 °C to 30 °C. Which line first goes wrong?",lines:["ΔT = 20 °C, which is 20 K.","ΔL = 12 × 10⁻⁶ × 50 × 20 = 0.012 m.","That's 1.2 mm, so no expansion gap is needed."],bad:2,
   why:"0.012 m is 12 mm, not 1.2 mm. That needs an expansion joint."}
 ]},

{id:"p1-th-2",lv:2,title:"The ideal gas",demo:"ph-gas",eqs:["p1-th"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A sealed bag of crisps [[puffs up]] at the top of a mountain. Car tyres read low on a frosty morning."},
      {t:"p",x:"A gas's pressure, volume and temperature are linked by one simple law."}]},
  /* 1 · law */
  {p:[{t:"eq",eq:"p V = n R T",cap:"R = 8.314 J/(mol·K)"},
      {t:"vars",lab:"Units",vars:[["p","pressure, Pa"],["V","volume, m³ (1 L = 0.001 m³)"],["n","amount of gas, mol"],["T","temperature, K"]]}]},
  /* 2 · example. 0.10 × 8.314 × 300/0.0025 = 99 768 Pa */
  {p:[{t:"p",x:"0.10 mol of gas at 300 K in a 2.5 L box, with R = 8.314 J/(mol·K):"},
      {t:"step",f:"p = 0.10 × 8.314 × 300 / 0.0025",v:"99.8",u:"kPa",fin:1},
      {t:"take",x:"That is about atmospheric pressure."}]},
  /* 3 · changes · Fill "kelvin" */
  {p:[{t:"tbl",head:["Change","Pressure"],rows:[["double T (in K), same V","doubles"],["halve V, same T","doubles"],["double n, same V and T","doubles"]]},
      {t:"p",x:"The law counts temperature from absolute zero, so always use [[kelvin]]."}]},
  /* 4 · kinetic picture · Guess */
  {p:[{t:"p",x:"Pressure is molecules drumming on the walls. Heat the gas and they move faster, so they hit harder and more often."},
      {t:"take",x:"Average kinetic energy per molecule: KE = (3/2) k_B T, with k_B = 1.381 × 10⁻²³ J/K."}],
   g:{at:1,q:"So what does a gas's temperature measure?",o:[
    ["The average kinetic energy of its molecules",1,"Double the kelvin temperature, double the average KE."],
    ["How many molecules there are",0,"That's n. Temperature is about how fast they move, on average."]]}},
  /* 5 · numbers. 1.5 × 1.381e-23 × 300 = 6.21e-21; √(3 × 8.314 × 300/0.028) = 517 */
  {p:[{t:"p",x:"For one molecule at 300 K:"},
      {t:"step",f:"KE = 1.5 × 1.381 × 10⁻²³ × 300",v:"6.21 × 10⁻²¹",u:"J",fin:1},
      {t:"take",x:"That is tiny per molecule, but nitrogen molecules in the air around you move at about 500 m/s."}]}
 ],
 qs:[
  /* 8.314 × 273/0.0224 = 101 328 */
  {t:"fill",q:"1.0 mol of gas at 273 K fills 22.4 L. What is its pressure, in kPa?",a:101.3,tol:0.02,unit:"kPa",
   why:"p = nRT/V = 1.0 × 8.314 × 273/0.0224 = 101 300 Pa: one atmosphere."},
  {t:"mc",q:"A sealed rigid tank of gas has its kelvin temperature doubled. What happens to the pressure?",ans:"It doubles",wrong:["It halves","It stays the same","It quadruples"],
   why:"pV = nRT with V and n fixed: p ∝ T."},
  {t:"mc",q:"Why must gas-law temperatures be in kelvin?",ans:"The law measures temperature from absolute zero",wrong:["Kelvin is more precise than Celsius","Celsius only works for liquids","The values are equal, and kelvin is only the SI name"],
   why:"Going from 10 °C to 20 °C isn't doubling the temperature: in kelvin it's 283 K to 293 K, only 3.5% hotter."},
  /* 300 × 273/300 = 273 */
  {t:"fill",q:"Tyre air at 300 kPa (absolute) and 27 °C cools to 0 °C. The volume stays the same. What is the new absolute pressure?",a:273,tol:0.01,unit:"kPa",
   why:"p ∝ T in kelvin: 300 × 273/300 = 273 kPa. (27 °C is 300 K; 0 °C is 273 K.)"},
  /* 1e5/(8.314 × 293) = 41.05 */
  {t:"fill",q:"How many moles of air are in 1.0 m³ at 100 kPa and 293 K?",a:41.05,tol:0.02,unit:"mol",
   why:"n = pV/RT = 100 000 × 1.0/(8.314 × 293) = 41.1 mol."},
  {t:"fill",q:"A gas at 100 kPa is squeezed from 2.0 L to 0.50 L at constant temperature. What is its new pressure?",a:400,tol:0.02,unit:"kPa",
   why:"At constant T, pV stays constant: p = 100 × 2.0/0.50 = 400 kPa."},
  {t:"mc",q:"What does the temperature of a gas measure?",ans:"The average kinetic energy of its molecules",wrong:["The total number of molecules","How much space the molecules take up","The heat stored in each molecule's bonds"],
   why:"KE_avg = (3/2)k_B T: hotter means faster molecules on average."},
  /* 1.5 × 1.381e-23 × 400 = 8.286e-21 */
  {t:"fill",q:"What is the average kinetic energy of a gas molecule at 400 K? Give it in units of 10⁻²¹ J.",a:8.286,tol:0.02,unit:"× 10⁻²¹ J",
   why:"KE = 1.5 × 1.381 × 10⁻²³ × 400 = 8.29 × 10⁻²¹ J."},
  {t:"order",q:"Each box holds 0.10 mol of ideal gas. Rank by pressure, lowest first.",items:["300 K in 5.0 L","300 K in 2.5 L","600 K in 2.5 L","300 K in 1.0 L"],
   why:"p = nRT/V: 49.9, 99.8, 200 and 249 kPa."},
  {t:"match",q:"Match each quantity in pV = nRT to its SI unit.",pairs:[["p","Pa"],["V","m³"],["n","mol"],["T","K"]],
   why:"With these units, R = 8.314 J/(mol·K)."},
  {t:"spot",q:"A sealed rigid can of gas at 100 kPa is heated from 20 °C to 40 °C. Which line first goes wrong?",lines:["At constant volume, pressure is proportional to temperature.","The temperature doubled, from 20 to 40.","So the pressure doubles to 200 kPa."],bad:1,
   why:"In kelvin the temperature went from 293 K to 313 K, only 6.8% more. So the pressure rises to 107 kPa, not 200 kPa."}
 ]},

{id:"p1-th-3",lv:2,title:"Specific heat and calorimetry",demo:"ph-calor",eqs:["p1-th"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"At the beach at noon, the sand scorches your feet but the sea is still cool. Both had the same sunshine all morning."},
      {t:"p",x:"Some materials need far [[more energy]] to warm up than others."}]},
  /* 1 · formula */
  {p:[{t:"eq",eq:"Q = m c ΔT",cap:"c: specific heat, J/(kg·K) · no melting or boiling"},
      {t:"tbl",head:["Material","c (J/(kg·K))"],rows:[["water","4186"],["aluminium","900"],["iron","450"],["copper","385"]]}]},
  /* 2 · kettle. 1.5 × 4186 × 80 = 502 320 */
  {p:[{t:"p",x:"Heating 1.5 kg of water in a kettle from 20 °C to 100 °C:"},
      {t:"step",f:"Q = 1.5 × 4186 × 80",v:"502",u:"kJ",fin:1}]},
  /* 3 · water · Fill "slowly" */
  {p:[{t:"p",x:"Water's specific heat is huge: about 9 times iron's. So water warms up and cools down [[slowly]]."},
      {t:"take",x:"That's why seaside towns have mild winters and cool summers, and why water is used to carry heat in radiators."}]},
  /* 4 · mixing. (0.5 × 900 × 100 + 0.5 × 4186 × 20)/(450 + 2093) = 34.2 */
  {p:[{t:"p",x:"In an insulated cup, heat lost by the hot thing [[equals]] heat gained by the cold thing. Drop 0.50 kg of aluminium at 100 °C into 0.50 kg of water at 20 °C:"},
      {t:"step",f:"T = (450 × 100 + 2093 × 20) / (450 + 2093)",v:"34.2",u:"°C",fin:1}]},
  /* 5 · Guess: benches */
  {p:[{t:"p",x:"On a cold day in the park, a metal bench feels much colder than a wooden one beside it."},
      {t:"take",x:"Both are at the air temperature. Metal conducts heat out of your hand much faster, so your skin cools quicker."}],
   g:{at:1,q:"Which bench is colder?",o:[
    ["Neither: they're the same temperature",1,"Your hand senses how fast it loses heat, not the bench's temperature."],
    ["The metal one",0,"It feels colder because it draws heat from you faster. Its temperature is the same as the wood's."]]}}
 ],
 qs:[
  /* 2.0 × 4186 × 15 = 125 580 */
  {t:"fill",q:"How much heat warms 2.0 kg of water by 15 °C, in kJ?",a:125.6,tol:0.02,unit:"kJ",
   why:"Q = mcΔT = 2.0 × 4186 × 15 = 125 600 J = 126 kJ."},
  /* 0.5 × 385 × 200 = 38 500 */
  {t:"fill",q:"How much heat warms 500 g of copper from 20 °C to 220 °C, in kJ?",a:38.5,tol:0.02,unit:"kJ",
   why:"Q = 0.500 × 385 × 200 = 38 500 J = 38.5 kJ."},
  {t:"mc",q:"The same amount of heat goes into 1 kg of water and 1 kg of iron. Which warms up more?",ans:"The iron, by about 9 times as much",wrong:["The water, by about 9 times as much","They warm up equally","The water, slightly"],
   why:"ΔT = Q/(mc), and iron's c (450) is about 1/9 of water's (4186)."},
  /* 10 000/(0.40 × 900) = 27.78 */
  {t:"fill",q:"10 kJ of heat goes into a 0.40 kg block of aluminium. By how much does its temperature rise?",a:27.78,tol:0.02,unit:"°C",
   why:"ΔT = Q/(mc) = 10 000/(0.40 × 900) = 27.8 °C."},
  {t:"mc",q:"Why does a metal railing feel colder than a wooden fence on the same cold morning?",ans:"Metal conducts heat away from your hand faster",wrong:["Metal is at a lower temperature","Metal has a lower specific heat, so it's colder","Wood produces a little heat of its own"],
   why:"Both sit at the air temperature. What your skin senses is how fast it's losing heat."},
  /* (0.2 × 80 + 0.3 × 20)/0.5 = 44 */
  {t:"fill",q:"0.20 kg of water at 80 °C is mixed with 0.30 kg of water at 20 °C in an insulated jug. What is the final temperature?",a:44,tol:0.02,unit:"°C",
   why:"Same c, so it's a mass-weighted average: (0.20 × 80 + 0.30 × 20)/0.50 = 44 °C."},
  /* (0.1 × 450 × 200 + 0.4 × 4186 × 20)/(45 + 1674.4) = 24.71 */
  {t:"fill",q:"A 0.10 kg iron nail at 200 °C is dropped into 0.40 kg of water at 20 °C in an insulated cup. What is the final temperature?",a:24.71,tol:0.02,unit:"°C",
   why:"With mc = 45 J/K for the nail and 1674 J/K for the water, T = (45 × 200 + 1674 × 20)/(45 + 1674) = 24.7 °C. The water's large heat capacity means the nail warms it only slightly."},
  {t:"mc",q:"Why do coastal towns have milder winters than places far inland?",ans:"The sea's high specific heat lets it store summer heat and release it slowly",wrong:["Sea air is always warmer","Salt water can't freeze","The sea makes its own heat"],
   why:"Water takes a lot of energy to warm and gives a lot back as it cools, which evens out the temperature."},
  {t:"order",q:"1.0 kJ goes into 1.0 kg of each. Rank by temperature rise, smallest first.",items:["water","aluminium","iron","copper"],
   why:"ΔT = Q/(mc): 0.24, 1.11, 2.22 and 2.60 °C. The lowest c warms the most."},
  {t:"match",q:"Match each term to what it means.",pairs:[["specific heat c","energy per kg per degree"],["Q","heat transferred"],["an insulated mix","heat lost equals heat gained"],["water's c","4186 J/(kg·K)"]],
   why:"Calorimetry is energy conservation: what the hot thing loses, the cold thing gains."},
  {t:"spot",q:"0.50 kg of copper at 100 °C is dropped into 0.50 kg of water at 20 °C. Which line first goes wrong?",lines:["Heat lost by the copper equals heat gained by the water.","They have the same mass, so they meet halfway.","So the final temperature is 60 °C."],bad:1,
   why:"Equal masses only meet halfway if c is the same. Water's c is 11 times copper's, so the water barely warms: the final temperature is 26.7 °C."}
 ]},

{id:"p1-th-4",lv:3,title:"Phase changes",demo:"ph-phase",eqs:["p1-th"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A pot of water at a rolling boil sits at 100 °C. Turn the hob up full and it boils harder, but it doesn't get any [[hotter]]."},
      {t:"p",x:"Where does the extra energy go?"}]},
  /* 1 · flat steps · Fill "constant" */
  {p:[{t:"p",x:"While ice melts, or water boils, the heat goes into pulling molecules apart, not into speeding them up. So the temperature stays [[constant]] until the change is done."},
      {t:"take",x:"A heating curve has flat steps at the melting and boiling points."}]},
  /* 2 · formula */
  {p:[{t:"eq",eq:"Q = m L",cap:"L: latent heat, J/kg · at normal air pressure"},
      {t:"tbl",head:["Change (water)","L"],rows:[["melting ice at 0 °C","334 kJ/kg"],["boiling water at 100 °C","2260 kJ/kg"]]}]},
  /* 3 · example. 0.20 × 334 = 66.8; 0.20 × 2260 = 452 */
  {p:[{t:"p",x:"For 0.20 kg of water, as ice at 0 °C and then as liquid at 100 °C:"},
      {t:"step",f:"melt it: 0.20 × 334",v:"66.8",u:"kJ"},
      {t:"step",f:"boil it away: 0.20 × 2260",v:"452",u:"kJ",fin:1}]},
  /* 4 · Guess. 0.20 × 4186 × 100 = 83.7 kJ vs 452 */
  {p:[{t:"p",x:"Compare heating 0.20 kg of water from 0 °C to 100 °C with boiling the same water away."},
      {t:"take",x:"Warming it from 0 °C to 100 °C takes 83.7 kJ, but boiling it all away takes 452 kJ, over 5 times as much. That's why pans take so long to boil dry."}],
   g:{at:1,q:"Which takes more energy?",o:[
    ["Boiling it away",1,"Water's latent heat of boiling is enormous."],
    ["Heating it from 0 to 100 °C",0,"That's 83.7 kJ. Boiling it away takes 452 kJ."]]}},
  /* 5 · steam and sweat */
  {p:[{t:"p",x:"Condensing returns the latent heat. Steam condensing on your skin [[gives up]] 2260 kJ for every kilogram, which is why steam burns are so bad."},
      {t:"take",x:"Sweat cools you for the same reason: evaporating takes energy from your skin."}]}
 ],
 qs:[
  {t:"fill",q:"How much heat melts 0.50 kg of ice at 0 °C, in kJ?",a:167,tol:0.02,unit:"kJ",
   why:"Q = mL = 0.50 × 334 = 167 kJ. The temperature stays at 0 °C throughout."},
  {t:"fill",q:"How much heat boils away 0.30 kg of water already at 100 °C, in kJ?",a:678,tol:0.02,unit:"kJ",
   why:"Q = mL = 0.30 × 2260 = 678 kJ."},
  {t:"mc",q:"While water boils, the heater keeps adding energy but the temperature stays at 100 °C. Where does the energy go?",ans:"Into pulling the molecules apart into a gas",wrong:["It's lost to the room","Into making the water molecules move faster","It's destroyed by the boiling"],
   why:"That's latent heat: it separates the molecules rather than raising the temperature."},
  /* 0.10 × 334 000 + 0.10 × 4186 × 50 = 33 400 + 20 930 = 54 330 */
  {t:"fill",q:"How much heat turns 0.10 kg of ice at 0 °C into water at 50 °C, in kJ?",a:54.33,tol:0.02,unit:"kJ",
   why:"Melt it: 0.10 × 334 = 33.4 kJ. Then warm it: 0.10 × 4186 × 50 = 20.9 kJ. Total 54.3 kJ."},
  {t:"mc",q:"You turn the hob up under a pan of water that's already boiling. What happens?",ans:"It boils away faster, still at 100 °C",wrong:["It gets hotter than 100 °C","It stops boiling","Nothing at all changes"],
   why:"More power means more water turns to steam each second. The temperature stays at the boiling point."},
  /* 0.50 × 2.26e6/1000 = 1130 */
  {t:"fill",q:"A 1000 W kettle has 0.50 kg of water at 100 °C. If all its power goes into boiling, how long until it's all boiled away?",a:1130,tol:0.02,unit:"s",
   why:"Q = 0.50 × 2 260 000 = 1.13 × 10⁶ J. Time = Q/P = 1130 s, about 19 minutes."},
  {t:"mc",q:"Why does steam at 100 °C burn worse than water at 100 °C?",ans:"As it condenses on your skin, it releases its latent heat",wrong:["Steam is actually hotter than 100 °C","Steam moves faster","Steam has a higher specific heat"],
   why:"Each kilogram of steam that condenses gives up 2260 kJ before it even starts to cool."},
  /* 100/334 = 0.2994 */
  {t:"fill",q:"How much ice at 0 °C can 100 kJ of heat melt?",a:0.2994,tol:0.02,unit:"kg",
   why:"m = Q/L = 100/334 = 0.299 kg."},
  {t:"order",q:"For 0.20 kg of water: rank these steps by the heat needed, smallest first.",items:["warming ice from −20 °C to 0 °C","melting the ice","warming water from 0 °C to 100 °C","boiling the water away"],
   why:"8.4 (ice's c is about 2100 J/(kg·K)), 66.8, 83.7 and 452 kJ."},
  {t:"match",q:"Match each term to what it means.",pairs:[["melting","solid to liquid at a fixed temperature"],["boiling","liquid to gas at a fixed temperature"],["latent heat","energy per kg for a change of phase"],["specific heat","energy per kg per degree of warming"]],
   why:"Specific heat changes the temperature; latent heat changes the phase."},
  {t:"spot",q:"A heater warms a bowl of ice and water at 0 °C. Which line first goes wrong?",lines:["The heater adds energy steadily.","Adding heat always raises the temperature.","So the mixture warms above 0 °C straight away."],bad:1,
   why:"While ice is melting, the heat goes into melting it instead of raising the temperature. The mixture stays at 0 °C until all the ice is gone."}
 ]},

{id:"p1-th-5",lv:3,title:"Heat transfer",demo:"ph-conduct",eqs:["p1-th"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"\"Shut the door, you're letting the cold in!\" On a winter day it feels that way."},
      {t:"p",x:"But cold doesn't flow anywhere. Heat is getting [[out]]."}]},
  /* 1 · three ways · Fill "hot" */
  {p:[{t:"tbl",head:["Way","How","Example"],rows:[["conduction","through touching material","a hot pan handle"],["convection","a moving fluid carries it","warm air rising off a radiator"],["radiation","infrared, even through empty space","sunshine, a campfire"]]},
      {t:"p",x:"All three carry heat from hot to cold."}]},
  /* 2 · formula */
  {p:[{t:"eq",eq:"P = k A ΔT / d",cap:"conduction through a slab of thickness d"},
      {t:"tbl",head:["Material","k (W/(m·K))"],rows:[["copper","400"],["glass","0.80"],["brick","0.60"],["wood","0.12"],["fibreglass","0.04"]]}]},
  /* 3 · brick wall. 0.6 × 10 × 20/0.10 = 1200 */
  {p:[{t:"p",x:"A 10 m² brick wall, 10 cm thick, 20 °C inside and 0 °C outside:"},
      {t:"step",f:"P = 0.60 × 10 × 20 / 0.10",v:"1200",u:"W",fin:1}]},
  /* 4 · Guess: insulation */
  {p:[{t:"p",x:"A down jacket keeps you warm on a freezing day."},
      {t:"take",x:"Still air is a very poor conductor. Fibreglass, foam and feathers all trap it. A fibreglass wall of the same size and thickness loses 80 W instead of 1200 W."}],
   g:{at:1,q:"How does it work?",o:[
    ["It traps still air, which conducts heat badly",1,"It slows the heat leaving you."],
    ["It makes heat",0,"A jacket makes no heat. It only slows down the heat leaving your body."]]}},
  /* 5 · flask */
  {p:[{t:"p",x:"A vacuum flask stops all three: the vacuum between its walls blocks conduction and convection, and the shiny walls reflect radiation."},
      {t:"take",x:"Hot drinks [[stay hot]] and cold ones stay cold."}]}
 ],
 qs:[
  /* 0.12 × 2.0 × 20/0.040 = 120 */
  {t:"fill",q:"A wooden door (k = 0.12 W/(m·K)) is 2.0 m² and 4.0 cm thick. It's 20 °C inside and 0 °C outside. How much heat flows through it?",a:120,tol:0.02,unit:"W",
   why:"P = kAΔT/d = 0.12 × 2.0 × 20/0.040 = 120 W."},
  {t:"mc",q:"Someone leaves the door open on a cold day: \"You're letting the cold in!\" What's really happening?",ans:"Heat is flowing out of the warm room",wrong:["Cold is flowing into the room","Heat and cold swap places equally","Nothing moves until the door closes"],
   why:"Heat flows from hot to cold. \"Cold\" is just less thermal energy; it doesn't flow."},
  {t:"mc",q:"How does heat from the Sun reach the Earth?",ans:"Radiation",wrong:["Conduction","Convection","It doesn't: sunlight carries no heat"],
   why:"Space is nearly empty, so there's nothing to conduct or convect. Radiation needs no medium."},
  {t:"fill",q:"A 10 m² brick wall (k = 0.60 W/(m·K)) is 20 cm thick, with a 20 °C difference across it. How much heat flows through?",a:600,tol:0.02,unit:"W",
   why:"P = 0.60 × 10 × 20/0.20 = 600 W: twice the thickness, half the heat flow."},
  {t:"mc",q:"Warm air rises from a radiator and cool air sinks in from the other side of the room. Which kind of heat transfer is this?",ans:"Convection",wrong:["Conduction","Radiation","Evaporation"],
   why:"The air itself moves and carries the heat with it."},
  {t:"fill",q:"The same 10 m² wall is made of fibreglass (k = 0.04 W/(m·K)), 10 cm thick, with a 20 °C difference. How much heat flows through?",a:80,tol:0.02,unit:"W",
   why:"P = 0.04 × 10 × 20/0.10 = 80 W. A brick wall of the same size loses 1200 W, 15 times as much."},
  {t:"mc",q:"Why is there a vacuum between the walls of a vacuum flask?",ans:"With no material there, heat can't conduct or convect across",wrong:["The vacuum makes the drink colder","Vacuum reflects radiation","It makes the flask lighter"],
   why:"Conduction and convection both need matter. The shiny coating deals with radiation."},
  {t:"fill",q:"Heat leaks through a wall at 1200 W, all day. How much energy is lost in 24 hours, in kWh?",a:28.8,tol:0.02,unit:"kWh",
   why:"1.2 kW × 24 h = 28.8 kWh."},
  {t:"order",q:"10 m² walls, 10 cm thick, with a 20 °C difference. Rank by heat flow, lowest first.",items:["fibreglass (0.04)","wood (0.12)","brick (0.60)","glass (0.80)"],
   why:"P = kAΔT/d: 80, 240, 1200 and 1600 W."},
  {t:"match",q:"Match each term to what it means.",pairs:[["conduction","passed particle to particle through a material"],["convection","carried by a moving fluid"],["radiation","infrared that can cross empty space"],["insulation","slows heat flow, often with trapped still air"]],
   why:"Houses lose heat all three ways; good insulation tackles each."},
  {t:"spot",q:"A wall loses 1200 W with 20 °C inside and 0 °C outside. Which line first goes wrong?",lines:["Heat flows from the warm inside to the cold outside.","Doubling the wall's thickness would halve the flow to 600 W.","Doubling the temperature difference would also halve it."],bad:2,
   why:"P ∝ ΔT: twice the temperature difference doubles the flow, to 2400 W."}
 ]}
]);
