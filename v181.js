/* ===== v181 (2026-12-06): Engineering Basics course =====
   docs/REDESIGN_PLAN.md → S1. A free starting course (sub "basics"; v176 already treats it as always free, not one of
   the 3 picks, and shows it as "free, recommended").
   1. 12 new lessons, ids basics-<units|force|how>-<n>, 3 units × 4 lessons, levels 1–2.
   2. Four small plot demos (rate, graph, weight, pressure); the other eight lessons reuse existing demos.
   3. EQB.basics for Field calc and the calculator.
   Numbers re-derived in comments next to each card and question. */
try{FB.ver="b181"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["New course: Engineering Basics. Twelve short lessons on units, graphs, forces, energy and how things work, free for everyone. Add it from your course list."]})}catch(e){}
try{if(!FIELD_ORDER.includes("Start here"))FIELD_ORDER.unshift("Start here")}catch(e){}

/* ---------- demos ---------- */
try{
reg17("basicsrate",{title:"A rate fills a tank",hint:"A steady rate: every minute adds the same amount, so the graph is a straight line and its steepness is the rate. Amount = rate × time holds only while the rate stays constant.",
 sliders:[sl17("Q","Fill rate",2,20,1,12,"L/min"),sl17("t","Time",0,10,.5,5,"min")],view:[0,10,0,200],xl:"time (min)",yl:"litres",
 layers:[{t:"fn",f:"Q*x"},{t:"vline",x:"t",c:"fa",w:1,dash:true},{t:"pt",x:"t",y:"Q*t",c:"orange"}],
 readouts:[ro17("Rate","Q","L/min"),ro17("Time","t","min"),ro17("In the tank","Q*t","L")]});
reg17("basicsgraph",{title:"Slope and starting value",hint:"Distance against time at a steady speed. The line starts at the distance you had at t = 0, and its slope (rise ÷ run) is the speed, in metres per second. Slope 0 means standing still.",
 sliders:[sl17("d0","Start distance",0,10,1,4,"m"),sl17("v","Slope (speed)",0,5,.5,2,"m/s"),sl17("t","Read at time",0,10,.5,5,"s")],view:[0,10,0,60],xl:"time (s)",yl:"distance (m)",
 layers:[{t:"fn",f:"d0+v*x"},{t:"vline",x:"t",c:"fa",w:1,dash:true},{t:"pt",x:"0",y:"d0",c:"ok"},{t:"pt",x:"t",y:"d0+v*t",c:"orange"}],
 readouts:[ro17("Slope","v","m/s"),ro17("At t = 0","d0","m"),ro17("Reading","d0+v*t","m")]});
reg17("basicsweight",{title:"Same mass, different weight",hint:"Weight is the pull of gravity on a mass: W = m g. The mass stays the same wherever you take it; g changes: about 9.81 m/s² on Earth, 3.72 on Mars, 1.62 on the Moon.",
 choices:[{k:"g",label:"Where",opts:[[9.81,"Earth"],[3.72,"Mars"],[1.62,"Moon"]],value:9.81}],sliders:[sl17("m","Mass",1,100,1,70,"kg")],view:[0,100,0,1000],xl:"mass (kg)",yl:"weight (N)",
 layers:[{t:"fn",f:"9.81*x",c:"fa",w:1,dash:"4 3"},{t:"fn",f:"g*x"},{t:"pt",x:"m",y:"g*m",c:"orange"}],
 readouts:[ro17("Mass","m","kg"),ro17("g","g","m/s²"),ro17("Weight","g*m","N")]});
reg17("basicspress",{title:"Same force, smaller area",hint:"Pressure is force spread over area: p = F / A, for a force pressing evenly and at right angles. 1 Pa = 1 N/m², so kPa (1000 Pa) is the handier unit here.",
 sliders:[sl17("F","Force",100,1000,50,600,"N"),sl17("A","Area",.01,.1,.005,.03,"m²")],view:[0,.1,0,100],xl:"area (m²)",yl:"kPa",
 layers:[{t:"fn",f:"F/max(x,0.001)/1000",n:400},{t:"vline",x:"A",c:"fa",w:1,dash:true},{t:"pt",x:"A",y:"F/A/1000",c:"orange"}],
 readouts:[ro17("Force","F","N"),ro17("Area","A","m²"),ro17("Pressure","F/A/1000","kPa")]});
}catch(e){}

/* ---------- equations ---------- */
try{EQB.basics={t:"Engineering basics",e:[["Rate","rate = amount / time","amount in any unit, time in s, min or h"],["Slope","m = rise / run","slope of a straight line"],
 ["Weight","W = m · g","W weight (N), m mass (kg), g = 9.81 m/s² on Earth"],["Pressure","p = F / A","F force at right angles (N), A area (m²)"],
 ["Work","E = F · d","F force along the motion (N), d distance (m)"],["Lifting energy","E = m · g · h","h height raised (m)"],["Power","P = E / t","P in watts (J/s)"],
 ["Torque","T = F · r","F at right angles to the arm r"],["Stress","σ = F / A","MPa = N/mm²"]]}}catch(e){}

/* ---------- lessons ---------- */
const L181=(id,branch,lv,title,req,plain,demo,cards,qs)=>({id,sub:"basics",subName:"Engineering Basics",field:"Start here",section:"Basics",branch,lv,title,req,plain,cards,eqs:["basics"],demo,qs});
const U181="Units and numbers",F181="Forces and energy",H181="How things work";
const XL181=[
/* ===== units 1: SI units and prefixes ===== */
L181("basics-units-1",U181,1,"SI units and prefixes",[],"Engineers share one set of units, with short prefixes for very big and very small amounts.","ph-units",[
 "SI base units include the metre (m) for length, the kilogram (kg) for mass, the second (s) for time, the ampere (A) for current and the kelvin (K) for temperature.",
 "Prefixes scale a unit: M = 1 000 000, k = 1000, m = 1/1000, µ = 1/1 000 000.",
 "To convert, use how many of one unit make the other: 1 km = 1000 m, so 3.2 km = 3200 m; 1 m = 1000 mm, so 45 mm = 0.045 m."],[
 /* 0 · 2.5 × 1000 */ {t:"fill",q:"How many metres are in 2.5 km?",a:2500,tol:.001,unit:"m",why:"k means 1000, so 2.5 km = 2.5 × 1000 = 2500 m. Using 100 gives 250 m."},
 /* 1 */ {t:"mc",q:"What is the SI base unit of mass?",ans:"Kilogram",wrong:["Gram","Newton","Pound"],why:"The kilogram is the base unit, even though it carries a prefix. The gram is a thousandth of it, the newton is a unit of force, and the pound isn't SI."},
 /* 2 */ {t:"match",q:"Match each prefix to its size.",pairs:[["M (mega)","1 000 000"],["k (kilo)","1000"],["m (milli)","1/1000"],["µ (micro)","1/1 000 000"]],why:"Mega and kilo make a unit bigger, milli and micro make it smaller. Mixing up M and m is a factor of a billion."},
 /* 3 · 350/1000 */ {t:"fill",q:"A bracket is 350 mm long. What is that in metres?",a:.35,tol:.001,unit:"m",why:"1000 mm = 1 m, so 350 mm = 350 / 1000 = 0.35 m. Dividing by 100 gives 3.5 m, which treats mm as cm."},
 /* 4 · 2000 m, 50 m, 0.8 m, 0.007 m, 0.0009 m */ {t:"order",q:"Order these lengths, longest first.",items:["2 km","50 m","80 cm","7 mm","900 µm"],why:"In metres: 2000, 50, 0.8, 0.007, 0.0009. 900 is a big number, but micrometres are tiny: 900 µm = 0.9 mm."},
 /* 5 */ {t:"spot",q:"Which line has the mistake?",lines:["A cable is 1500 mm long","1 m = 1000 mm","Length in metres = 1500 × 1000","Report it with 3 significant figures"],bad:2,why:"Going from mm to the bigger unit m you divide: 1500 / 1000 = 1.50 m. Multiplying would make the cable 1500 km long."}]),
/* ===== units 2: measurement and significant figures ===== */
L181("basics-units-2",U181,1,"Measurements and significant figures",["basics-units-1"],"A measurement is only as exact as the tool that made it, and the digits you write say how exact.","ph-ruler",[
 "A ruler marked in millimetres can't tell you thousandths of a millimetre. Write only the digits the tool supports.",
 "Significant figures count the digits that carry information. Leading zeros don't count; zeros at the end after a decimal point do: 0.00450 has 3.",
 "When you multiply or divide, round the result to the fewest significant figures among the inputs: 4.2 × 3.15 = 13.23, reported as 13."],[
 /* 0 · 4,5,0 */ {t:"mc",q:"How many significant figures does 0.00450 have?",ans:"3",wrong:["2","5","6"],why:"The 4, 5 and final 0 count. The leading zeros only place the decimal point. 2 drops the final zero; 5 or 6 counts leading zeros."},
 /* 1 · 13.5 × 4.2 = 56.7 → 2 s.f. = 57 */ {t:"fill",q:"A plate measures 13.5 mm by 4.2 mm. What area should you report, with the right significant figures?",a:57,tol:.004,unit:"mm²",why:"13.5 × 4.2 = 56.7, and 4.2 has only 2 significant figures, so report 57 mm². Writing 56.7 claims more precision than the 4.2 mm reading has."},
 /* 2 */ {t:"match",q:"Match each number to its count of significant figures.",pairs:[["0.007","1"],["46","2"],["3.50","3"],["120.0","4"]],why:"Leading zeros don't count (0.007 has 1). Trailing zeros after a decimal point do (3.50 has 3, 120.0 has 4)."},
 /* 3 · 3.14159 → 3.14 */ {t:"fill",q:"Round 3.14159 to 3 significant figures.",a:3.14,tol:.0002,unit:"",why:"Count three digits from the first non-zero one: 3.14. Keeping 3 decimal places (3.142) gives four significant figures."},
 /* 4 */ {t:"order",q:"Order these tools by how fine they typically read, finest first.",items:["Micrometer (0.01 mm)","Shop vernier caliper (0.02 mm)","Steel rule (0.5 mm)","Tape measure (1 mm)"],why:"The smaller the smallest step, the finer the tool. These are typical resolutions; resolution alone is not the same as accuracy."},
 /* 5 · 2.4 × 3.15 = 7.56 → 7.6 */ {t:"spot",q:"Which line has the mistake?",lines:["Sides measured as 2.4 m and 3.15 m","2.4 × 3.15 = 7.56","Report the area as 7.560 m²","The fewest significant figures given is 2"],bad:2,why:"With 2 significant figures the area is 7.6 m². Adding a zero claims four figures that were never measured."}]),
/* ===== units 3: rates ===== */
L181("basics-units-3",U181,2,"Rates: per second, per metre",["basics-units-2"],"A rate says how much of one thing there is for each one of another: litres per minute, kilograms per metre.","basicsrate",[
 "Rate = amount ÷ time, or amount ÷ length. The word per means for each one.",
 "At a steady rate, amount = rate × time: 12 L/min for 5 min gives 60 L.",
 "Speed in km/h becomes m/s by dividing by 3.6: 90 km/h = 25 m/s."],[
 /* 0 · 150/6 */ {t:"fill",q:"A pump moves 150 L in 6.0 min at a steady rate. What is the rate?",a:25,tol:.01,unit:"L/min",why:"Rate = 150 / 6.0 = 25 L/min. Multiplying gives 900, which has units of litre-minutes."},
 /* 1 · 4.0 × 2.5 */ {t:"fill",q:"A steel bar has a mass of 4.0 kg per metre. What is the mass of 2.5 m of it?",a:10,tol:.01,unit:"kg",why:"Mass = 4.0 kg/m × 2.5 m = 10 kg. Dividing gives 1.6, and the metres would not cancel."},
 /* 2 · 72/3.6 */ {t:"fill",q:"Convert 72 km/h to m/s.",a:20,tol:.01,unit:"m/s",why:"72 km/h = 72 000 m per 3600 s = 20 m/s. Multiplying by 3.6 (259) goes the wrong way."},
 /* 3 */ {t:"match",q:"Match each unit to what it measures.",pairs:[["m/s","Speed"],["kg/m","Mass per length of a bar"],["L/min","Flow rate"],["J/s","Power"]],why:"Read the unit as a sentence: metres per second is speed, kilograms per metre is how heavy each metre is. A joule per second is a watt, a unit of power."},
 /* 4 · 90/30 = 3 min */ {t:"spot",q:"Which line has the mistake?",lines:["A pump delivers 30 L/min","The tank holds 90 L","Fill time = 30 × 90 = 2700 min","The pump runs at a steady rate"],bad:2,why:"Time = amount ÷ rate = 90 / 30 = 3 min. Multiplying the rate by the amount doesn't give a time."},
 /* 5 */ {t:"mc",q:"What does a mass flow of 2 kg/s mean?",ans:"2 kg passes each second",wrong:["Each kilogram takes 2 s to pass","2 kg passes in total","The flow speeds up by 2 kg every second"],why:"Per second means for each second. 2 s per kg would be 0.5 kg/s; a rate is not a total, and a steady rate isn't speeding up."}]),
/* ===== units 4: graphs ===== */
L181("basics-units-4",U181,2,"Reading a graph",["basics-units-3"],"A graph shows how one quantity changes with another. Its steepness and starting point tell you most of the story.","basicsgraph",[
 "Read the axis labels and units first. The horizontal axis is usually what you chose or time; the vertical axis is what you measured.",
 "Slope = rise ÷ run. On a distance–time graph the slope is the speed.",
 "The intercept is the value where the horizontal axis is zero. A flat line has slope zero."],[
 /* 0 · 150/10 */ {t:"fill",q:"A distance–time line rises from 0 m to 150 m over 10 s. What speed does it show?",a:15,tol:.01,unit:"m/s",why:"Speed = slope = 150 / 10 = 15 m/s. 1500 comes from multiplying rise by run."},
 /* 1 */ {t:"mc",q:"A distance–time graph is a flat horizontal line. What is the object doing?",ans:"Standing still",wrong:["Moving at a steady speed","Speeding up","Moving backward"],why:"The distance doesn't change, so the speed is zero. A steady non-zero speed is a sloped line; speeding up curves upward; moving back slopes down."},
 /* 2 · (17 − 5)/(6 − 2) = 3 */ {t:"fill",q:"A straight line passes through (2 s, 5 m) and (6 s, 17 m). What is its slope?",a:3,tol:.01,unit:"m/s",why:"Rise ÷ run = (17 − 5) / (6 − 2) = 12 / 4 = 3 m/s. Using 17/6 ignores that the line doesn't start at zero."},
 /* 3 · 4 + 2 × 5 */ {t:"fill",q:"A line starts at 4 m when t = 0 and has a slope of 2 m/s. What distance does it show at t = 5 s?",a:14,tol:.01,unit:"m",why:"d = 4 + 2 × 5 = 14 m. 10 m forgets the starting value (the intercept)."},
 /* 4 · 15, 10, 4 m/s */ {t:"order",q:"Order these straight distance–time lines, steepest first.",items:["30 m in 2 s","40 m in 4 s","12 m in 3 s"],why:"Slopes are 15, 10 and 4 m/s. Steepness is distance per time, not the largest distance."},
 /* 5 */ {t:"spot",q:"Which line has the mistake?",lines:["The vertical axis is distance in m","The horizontal axis is time in s","Slope = run ÷ rise","The slope's unit is m/s"],bad:2,why:"Slope is rise ÷ run: change in distance over change in time. Flipped, it would be in s/m."}]),
/* ===== force 1: mass vs weight ===== */
L181("basics-force-1",F181,1,"Mass and weight",[],"Mass is how much stuff there is. Weight is how hard gravity pulls on it.","basicsweight",[
 "Mass is measured in kilograms and doesn't change when you move it. Weight is a force, measured in newtons.",
 "W = m g, with g about 9.81 m/s² near Earth's surface. A 70 kg person weighs about 687 N.",
 "On the Moon g is about 1.62 m/s², so the same 70 kg person weighs about 113 N."],[
 /* 0 · 12 × 9.81 = 117.72 */ {t:"fill",q:"What is the weight of a 12 kg box on Earth (g = 9.81 m/s²)?",a:117.7,tol:.01,unit:"N",why:"W = m g = 12 × 9.81 = 118 N. Writing 12 gives the mass, not the force."},
 /* 1 */ {t:"mc",q:"You carry a wrench to the Moon. What changes?",ans:"Its weight, not its mass",wrong:["Its mass, not its weight","Both its mass and weight","Neither"],why:"Mass is the amount of material and stays put. Weight is m g, and g on the Moon is about a sixth of Earth's."},
 /* 2 · 80 × 1.62 = 129.6 */ {t:"fill",q:"What does an 80 kg astronaut weigh on the Moon (g = 1.62 m/s²)?",a:129.6,tol:.01,unit:"N",why:"W = 80 × 1.62 = 130 N. Using 9.81 gives the Earth weight, 785 N."},
 /* 3 · 49.05/9.81 = 5 */ {t:"fill",q:"A scale shows that a part weighs 49.05 N on Earth (g = 9.81 m/s²). What is its mass?",a:5,tol:.01,unit:"kg",why:"m = W / g = 49.05 / 9.81 = 5.00 kg. Multiplying by g gives 481, the wrong direction."},
 /* 4 */ {t:"match",q:"Match each term to its meaning or unit.",pairs:[["Mass","Amount of material, in kg"],["Weight","Pull of gravity, in N"],["g","About 9.81 m/s² on Earth"],["Newton","Unit of force"]],why:"The usual slip is quoting weight in kg. Kilograms measure mass; weight is a force in newtons."},
 /* 5 · 5 × 9.81 = 49.05 */ {t:"spot",q:"Which line has the mistake?",lines:["A bag of rice has a mass of 5 kg","On Earth g = 9.81 m/s²","So its weight is 5 kg","Weight is a force"],bad:2,why:"Weight = 5 × 9.81 = 49 N. 5 kg is the mass."}]),
/* ===== force 2: pressure ===== */
L181("basics-force-2",F181,1,"Pressure",["basics-force-1"],"Pressure is how concentrated a push is: the same force on a smaller spot presses harder.","basicspress",[
 "p = F / A: force divided by the area it presses on, for a force spread evenly and at right angles. 1 Pa = 1 N/m².",
 "600 N spread over 0.030 m² (two shoe soles) is 20 000 Pa, or 20 kPa.",
 "A thumbtack uses this: your push on the wide head becomes a far higher pressure at the tiny point."],[
 /* 0 · 500/0.25 */ {t:"fill",q:"A 500 N force presses evenly on 0.25 m². What is the pressure?",a:2000,tol:.01,unit:"Pa",why:"p = F / A = 500 / 0.25 = 2000 Pa. Multiplying gives 125, which is not a pressure."},
 /* 1 */ {t:"mc",q:"Why do snowshoes stop you sinking?",ans:"A larger area lowers the pressure on the snow",wrong:["They make you weigh less","They increase the force on the snow","They raise the pressure so the snow packs"],why:"Your weight barely changes; spreading it over more area lowers p = F / A."},
 /* 2 · 220 000 × 0.015 = 3300 */ {t:"fill",q:"A tyre at 220 kPa touches the road over 0.015 m². Treating it as a flat, even contact, what load does the patch carry?",a:3300,tol:.01,unit:"N",why:"F = p A = 220 000 × 0.015 = 3300 N. Forgetting the k in kPa gives 3.3 N."},
 /* 3 · 50 N / 1e-6 m² = 5e7 Pa */ {t:"fill",q:"A 50 N push acts on a point of area 1 mm². What is the pressure in MPa?",a:50,tol:.01,unit:"MPa",why:"1 MPa = 1 N/mm², so 50 N / 1 mm² = 50 MPa. Treating 1 mm² as 0.001 m² gives 0.05 MPa; it is 0.000001 m²."},
 /* 4 · 6 MPa, 40 kPa, 1.2 kPa */ {t:"order",q:"The same 600 N person. Order the pressure on the floor, highest first.",items:["Standing on a 1 cm² heel tip","Standing on 150 cm² of shoe sole","Lying with 0.5 m² touching"],why:"p = F / A: 6 MPa, 40 kPa, 1.2 kPa. The force is the same each time, so the smallest area wins."},
 /* 5 */ {t:"match",q:"Match each quantity to its unit.",pairs:[["Force","N"],["Area","m²"],["Pressure","Pa (N/m²)"]],why:"Pressure is force per area, so its unit is newtons per square metre. Newtons alone is just the force."}]),
/* ===== force 3: work and energy ===== */
L181("basics-force-3",F181,2,"Work and energy",["basics-force-2"],"Work is energy passed on by a force that moves something along its direction.","ph-work",[
 "Work = force along the motion × distance moved. 1 J = 1 N·m.",
 "Lifting at a steady speed takes E = m g h. Raising 10 kg by 2 m takes about 196 J.",
 "Holding a box still takes effort from your muscles, but does no work on the box, because it doesn't move."],[
 /* 0 · 50 × 4 */ {t:"fill",q:"You push a cart with 50 N along its path for 4.0 m. How much work do you do on it?",a:200,tol:.01,unit:"J",why:"E = F d = 50 × 4.0 = 200 J. Dividing gives 12.5, which is not an energy."},
 /* 1 · 15 × 9.81 × 1.2 = 176.58 */ {t:"fill",q:"How much energy does it take to lift a 15 kg box 1.2 m (g = 9.81 m/s²)?",a:176.6,tol:.01,unit:"J",why:"E = m g h = 15 × 9.81 × 1.2 = 177 J. Leaving out g gives 18."},
 /* 2 */ {t:"mc",q:"You hold a heavy box perfectly still for a minute. How much work do you do on the box?",ans:"None",wrong:["Its weight times 60 s","Its weight times its height","It depends how tired you get"],why:"No movement, no work on the box. Your muscles burn energy internally, which is why it tires you. Weight × time isn't work, and weight × height was done when you lifted it."},
 /* 3 · 900/150 */ {t:"fill",q:"A motor does 900 J of work with a steady 150 N pull along the motion. How far does the load move?",a:6,tol:.01,unit:"m",why:"d = E / F = 900 / 150 = 6.00 m."},
 /* 4 */ {t:"match",q:"Match each term to its meaning.",pairs:[["Joule","1 N moved through 1 m"],["Work","Energy passed on by a moving force"],["m g h","Energy to raise a mass"],["Newton","Unit of force"]],why:"A joule is energy (N·m); a newton is only the force."},
 /* 5 · 100 × 3 = 300 */ {t:"spot",q:"Which line has the mistake?",lines:["Push a crate 3 m with 100 N along the floor","Work = force ÷ distance","The unit of work is the joule","1 J = 1 N·m"],bad:1,why:"Work = force × distance = 300 J."}]),
/* ===== force 4: power ===== */
L181("basics-force-4",F181,2,"Power",["basics-force-3"],"Power is how fast energy is used: the same job done quicker takes more power.","ph-power",[
 "P = E / t. One watt is one joule per second.",
 "Heating 1 L of water from 20 °C to 100 °C takes about 335 kJ. A 2 kW kettle needs about 170 s, ignoring losses.",
 "A kilowatt-hour is energy: 1000 W for 3600 s = 3.6 MJ."],[
 /* 0 · 600/3 */ {t:"fill",q:"A motor does 600 J of work in 3.0 s. What is its average power?",a:200,tol:.01,unit:"W",why:"P = E / t = 600 / 3.0 = 200 W. Multiplying gives 1800 J·s, not a power."},
 /* 1 · 2 kW × 180 s = 360 kJ */ {t:"fill",q:"A 2.0 kW kettle runs for 180 s. How much energy does it use?",a:360,tol:.01,unit:"kJ",why:"E = P t = 2.0 kW × 180 s = 360 kJ. Dividing gives 11, the wrong way round."},
 /* 2 · 100 W × 10 h = 1 kWh; 2 kW × 3/60 h = 0.1 kWh */ {t:"mc",q:"Which uses more energy: a 100 W lamp on for 10 hours, or a 2 kW kettle on for 3 minutes?",ans:"The lamp",wrong:["The kettle","They use the same","It can't be told without the voltage"],why:"Lamp: 0.1 kW × 10 h = 1 kWh. Kettle: 2 kW × 0.05 h = 0.1 kWh. Power alone doesn't decide; time matters. Voltage isn't needed when power is given."},
 /* 3 · 60 × 9.81 × 3 / 6 = 294.3 */ {t:"fill",q:"A 60 kg person climbs 3.0 m of stairs in 6.0 s. What average power goes into the climb (g = 9.81 m/s²)?",a:294.3,tol:.01,unit:"W",why:"P = m g h / t = 60 × 9.81 × 3.0 / 6.0 = 294 W. Stopping at m g h gives 1766 J, an energy.",vary:{"vars": {"m": {"def": 60, "min": 50, "max": 90, "step": 5}, "h": {"def": 3, "min": 2, "max": 5, "step": 0.5}, "t": {"def": 6, "min": 4, "max": 10, "step": 0.5}}, "calc": {"E": "m*9.81*h"}, "a": "E/t", "ok": "a>=80&&a<=900", "q": "A {m} kg person climbs {h:.1} m of stairs in {t:.1} s. What average power goes into the climb (g = 9.81 m/s²)?", "why": "P = m g h / t = {m} × 9.81 × {h:.1} / {t:.1} = {a:3} W. Stopping at m g h gives {E} J, an energy."}},
 /* 4 */ {t:"order",q:"Order these by typical power, highest first.",items:["Car engine, about 100 kW","Electric kettle, about 2 kW","Person pedalling, about 150 W","Phone charger, about 20 W"],why:"These are typical sizes, not exact ratings."},
 /* 5 */ {t:"match",q:"Match each unit to what it measures.",pairs:[["W","Power (J/s)"],["J","Energy"],["kWh","Energy, as on a power bill"]],why:"The kilowatt-hour sounds like power but is power × time, so it is an energy."}]),
/* ===== how 1: levers and torque ===== */
L181("basics-how-1",H181,1,"Levers and torque",[],"A turning effect depends on how hard you push and how far from the pivot.","ph-wrench",[
 "Torque T = F r, for a force at right angles to the arm. Its unit is the newton metre (N·m).",
 "40 N at 0.25 m from a bolt gives 10 N·m. Double the handle length and the torque doubles.",
 "A lever balances when the torques on each side match: F_1 r_1 = F_2 r_2."],[
 /* 0 · 80 × 0.30 */ {t:"fill",q:"You push with 80 N, at right angles, 0.30 m from a bolt. What torque do you apply?",a:24,tol:.01,unit:"N·m",why:"T = F r = 80 × 0.30 = 24 N·m. Dividing gives 267, which has units of N/m."},
 /* 1 · 300 × 1.2 / 200 = 1.8 */ {t:"fill",q:"On a seesaw a 300 N child sits 1.2 m from the pivot. How far away must a 200 N child sit to balance?",a:1.8,tol:.01,unit:"m",why:"300 × 1.2 = 200 × r, so r = 1.8 m. The lighter child sits farther out; 0.8 m has the ratio upside down."},
 /* 2 */ {t:"mc",q:"A nut won't budge. What helps most, with the same push?",ans:"A longer wrench",wrong:["A shorter wrench","Pushing closer to the nut","Pushing along the handle"],why:"Torque grows with distance from the pivot. Pushing along the handle gives no torque at all."},
 /* 3 · 18/0.20 */ {t:"fill",q:"A bolt needs 18 N·m. With your hand 0.20 m from the bolt and pushing at right angles, what force is needed?",a:90,tol:.01,unit:"N",why:"F = T / r = 18 / 0.20 = 90 N."},
 /* 4 · 30, 20, 15, 0 N·m */ {t:"order",q:"Order these by torque about the bolt, largest first.",items:["100 N at right angles, 0.3 m out","100 N at right angles, 0.2 m out","50 N at right angles, 0.3 m out","200 N along the handle, 0.3 m out"],why:"30, 20, 15 and 0 N·m. A push along the handle points at the bolt, so it turns nothing."},
 /* 5 */ {t:"spot",q:"Which line has the mistake?",lines:["Force 50 N at right angles","Handle length 0.40 m","Torque = 50 / 0.40 = 125 N·m","Torque is measured in N·m"],bad:2,why:"Torque is force × arm: 50 × 0.40 = 20 N·m."}]),
/* ===== how 2: simple machines and gears ===== */
L181("basics-how-2",H181,1,"Simple machines and gears",["basics-how-1"],"Levers, pulleys, ramps and gears let a small force do a big job by moving farther.","gears180s",[
 "A simple machine trades force for distance. Without losses, work out equals work in.",
 "A pulley block with 2 rope sections holding the load halves the pull, but you draw in twice the rope.",
 "A 3 : 1 gear pair gives about 3 times the torque at a third of the speed. The Gears unit in Mechanical goes further."],[
 /* 0 · 400/2 */ {t:"fill",q:"A pulley with 2 rope sections holding the load lifts a 400 N crate. Ignoring friction and the pulley's weight, what pull is needed?",a:200,tol:.01,unit:"N",why:"Two sections share the load: 400 / 2 = 200 N. 800 N has the advantage backwards."},
 /* 1 · 2 × 1.5 */ {t:"fill",q:"With the same 2-section pulley, how much rope do you pull to raise the crate 1.5 m?",a:3,tol:.01,unit:"m",why:"Both sections shorten by 1.5 m: 3.0 m of rope. Half the force, twice the distance."},
 /* 2 · 5 × 4 */ {t:"fill",q:"A 4 : 1 gear pair is driven with 5.0 N·m. Ignoring losses, what is the output torque?",a:20,tol:.01,unit:"N·m",why:"Torque rises by the ratio: 4 × 5.0 = 20 N·m, while speed falls by 4."},
 /* 3 · 500 × 1 / 5 */ {t:"fill",q:"A frictionless ramp 5.0 m long rises 1.0 m. What force along the ramp moves a 500 N crate up at steady speed?",a:100,tol:.01,unit:"N",why:"Work is the same as lifting straight up: 500 × 1.0 = F × 5.0, so F = 100 N."},
 /* 4 */ {t:"mc",q:"What can a gear set or lever never do?",ans:"Give out more energy than goes in",wrong:["Increase torque or force","Reduce speed","Change the direction of motion"],why:"Machines trade force against distance or speed; energy is not created, and real ones lose some to friction. The other three are everyday jobs for them."},
 /* 5 */ {t:"match",q:"Match each machine to the everyday example.",pairs:[["Lever","Crowbar"],["Ramp","Wheelchair access slope"],["Pulley","Flag rope"],["Gears","Bicycle chainring and sprocket"]],why:"A chainring and sprocket act like a gear pair through a chain; a flag rope runs over a pulley that turns the pull around."}]),
/* ===== how 3: material words ===== */
L181("basics-how-3",H181,2,"Stiff, strong, tough, brittle",["basics-how-2"],"These four words describe different things a material does under load. They aren't interchangeable.","x:mat-basics-2",[
 "Stiff means it deflects little for a given stress. Strong means it takes a high stress before it yields or breaks.",
 "Tough means it absorbs a lot of energy before fracturing. Brittle means it breaks with little permanent stretching first.",
 "Stress is force per area, σ = F / A. Steel (about 200 GPa) is roughly 3 times as stiff as aluminium (about 69 GPa)."],[
 /* 0 */ {t:"match",q:"Match each word to its meaning.",pairs:[["Stiff","Deflects little under load"],["Strong","Takes high stress before failing"],["Tough","Absorbs much energy before breaking"],["Brittle","Breaks with little permanent stretch"]],why:"Stiffness is about how much it moves; strength about how much it can take. A part can be strong and still bendy."},
 /* 1 */ {t:"mc",q:"A dinner plate shatters when dropped, with no bending first. Which word fits best?",ans:"Brittle",wrong:["Tough","Ductile","Flexible"],why:"Breaking without permanent deformation is brittle. Tough materials soak up energy, ductile ones stretch, and flexible ones bend a lot."},
 /* 2 · 2000/100 = 20 */ {t:"fill",q:"A rod of cross-section 100 mm² carries a 2000 N pull. What is the stress in MPa?",a:20,tol:.01,unit:"MPa",why:"σ = F / A = 2000 / 100 = 20 N/mm² = 20 MPa. Stress alone doesn't say whether it is safe; that needs the material and the conditions."},
 /* 3 · 200/69 = 2.899 */ {t:"fill",q:"Same shape, same small load: about how many times more does an aluminium beam (69 GPa) deflect than a steel one (200 GPa)?",a:2.9,tol:.02,unit:"",why:"Elastic deflection goes as 1/E: 200 / 69 = 2.9."},
 /* 4 */ {t:"mc",q:"Which property decides how far a loaded shelf sags, while the material stays elastic?",ans:"Stiffness",wrong:["Strength","Toughness","Hardness"],why:"Sag depends on stiffness (and the shelf's shape). Strength decides when it stays bent or breaks, toughness the energy to fracture, hardness resistance to dents."},
 /* 5 */ {t:"spot",q:"Which line has the mistake?",lines:["Glass is stiff","Glass is brittle","Being stiff means glass must be tough","Cracks and scratches weaken glass"],bad:2,why:"Stiffness and toughness are separate. Glass is stiff yet not tough."}]),
/* ===== how 4: shop and drawing words ===== */
L181("basics-how-4",H181,2,"Shop and drawing words",["basics-how-3"],"Drawings and machinists use a few short words to say what size a part is and how exact it must be.","ospec",[
 "Nominal is the target size. Tolerance is the allowed variation: 20.0 ± 0.1 mm accepts 19.9 to 20.1 mm.",
 "On a drawing, Ø means diameter and R means radius.",
 "A chamfer is a flat, angled cut on an edge. A fillet is a rounded inside corner."],[
 /* 0 · 25.05 */ {t:"fill",q:"A shaft is dimensioned 25.00 ± 0.05 mm. What is the largest acceptable size?",a:25.05,tol:.0005,unit:"mm",why:"Upper limit = nominal + tolerance = 25.00 + 0.05 = 25.05 mm."},
 /* 1 · 11.8 */ {t:"fill",q:"A slot is 12.0 ± 0.2 mm wide. What is the smallest acceptable width?",a:11.8,tol:.001,unit:"mm",why:"Lower limit = 12.0 − 0.2 = 11.8 mm."},
 /* 2 · 30.12 > 30.1 */ {t:"mc",q:"A part is specified 30.0 ± 0.1 mm and measures 30.12 mm. Is it in spec?",ans:"No, it is above the upper limit",wrong:["Yes, it rounds to 30.1","Yes, it is close enough","It depends on the nominal only"],why:"The upper limit is 30.1 mm and 30.12 is past it. Rounding a reading to make it pass isn't allowed, and close doesn't count."},
 /* 3 · 2 × 0.15 */ {t:"fill",q:"A dimension reads 8.00 ± 0.15 mm. How wide is the whole tolerance band?",a:.3,tol:.01,unit:"mm",why:"From 7.85 to 8.15 is 0.30 mm. 0.15 is only one side."},
 /* 4 */ {t:"match",q:"Match each drawing word or symbol.",pairs:[["Ø","Diameter"],["R","Radius"],["Chamfer","Flat angled cut on an edge"],["Fillet","Rounded inside corner"]],why:"Diameter is twice the radius, so reading Ø as R doubles the feature. A chamfer is flat; a fillet is curved."},
 /* 5 */ {t:"mc",q:"What does the nominal size mean?",ans:"The target size the tolerance is applied to",wrong:["The size of the first part made","The largest size allowed","The measured size"],why:"Nominal is the stated target. The largest allowed is nominal plus tolerance, and a measurement is what a real part turned out to be."},
 /* 6 · Ø16 = 8 mm radius */ {t:"fill",q:"A drawing calls out a Ø16 mm hole. What is its radius?",a:8,tol:.01,unit:"mm",why:"Ø is the diameter, so the radius is half: 8 mm. Answering 16 reads Ø as a radius."},
 /* 7 */ {t:"mc",q:"A sharp inside corner needs to be rounded to ease the stress there. What do you call out?",ans:"A fillet",wrong:["A chamfer","A diameter","A tolerance"],why:"A fillet is the rounded inside corner. A chamfer is a flat angled cut, a diameter sizes a circle, and a tolerance says how much a size may vary."}])];
try{XL181.forEach(l=>{if(!BUNDLE.some(b=>b&&b.id==l.id))BUNDLE.push(l)})}catch(e){}

/* ---------- reveal cards (index 0 is the plain card) ---------- */
rc98("basics-units-1",1,{p:[
 {t:"p",x:"SI gives everyone the same base units."},
 {t:"tbl",head:["Quantity","Unit","Symbol"],rows:[["Length","metre","m"],["Mass","kilogram","kg"],["Time","second","s"],["Current","ampere","A"],["Temperature","kelvin","K"]]},
 {t:"take",x:"Other units are built from these. A newton is $kg·m/s^2$."}]});
rc98("basics-units-1",2,{p:[
 {t:"p",x:"A prefix in front of a unit scales it."},
 {t:"tbl",head:["Prefix","Means"],rows:[["M, mega","× 1 000 000"],["k, kilo","× 1000"],["m, milli","÷ 1000"],["µ, micro","÷ 1 000 000"]]},
 {t:"take",x:"Capital M is a billion times [[bigger]] than small m."}]});
/* 3.2 × 1000 = 3200; 45/1000 = 0.045 */
rc98("basics-units-1",3,{p:[
 {t:"p",x:"Convert by asking how many of one unit make the other."},
 {t:"vt",l:"3.2 km, at 1000 m per km",v:"3200",u:"m"},
 {t:"vt",l:"45 mm, at 1000 mm per m",v:"0.045",u:"m"},
 {t:"rel",x:"Bigger unit, smaller number. Smaller unit, bigger number."}],
 g:{at:2,q:"Going from mm to m, does the number get bigger or smaller?",o:[["Smaller",1,"Right: a metre is a bigger unit, so you need fewer of them."],["Bigger",0,"That's the way from m to mm. Fewer big units fit into the same length."]]}});

rc98("basics-units-2",1,{p:[
 {t:"p",x:"Every measuring tool has a smallest step it can show."},
 {t:"vt",l:"Steel rule",v:"47",u:"mm"},
 {t:"vt",l:"Micrometer, same part",v:"47.23",u:"mm"},
 {t:"take",x:"Writing more digits than the tool supports claims precision you don't have."}]});
rc98("basics-units-2",2,{p:[
 {t:"p",x:"**Significant figures** are the digits that carry information."},
 {t:"pc",l:"Leading zeros",c:"0.00450: only place the point",v:"don't count"},
 {t:"pc",l:"Trailing zero after the point",c:"0.00450: it was measured",v:"counts"},
 {t:"take",x:"So $0.00450$ has **3** significant figures."}],
 g:{at:2,q:"Does the last zero in 0.00450 count?",o:[["Yes",1,"Right: you only write it if you measured that digit."],["No",0,"Leading zeros don't count, but a zero written at the end after the point does."]]}});
/* 4.2 × 3.15 = 13.23 → 13 */
rc98("basics-units-2",3,{p:[
 {t:"p",x:"Multiplying or dividing: round to the [[fewest]] significant figures among the inputs."},
 {t:"step",f:"4.2 × 3.15",v:"13.23",u:""},
 {t:"step",f:"4.2 has 2 figures",v:"13",u:"",fin:1}]});

rc98("basics-units-3",1,{p:[
 {t:"p",x:"**Per** means for each one."},
 {t:"eq",eq:"rate = amount / time",cap:"or per length, per area…"},
 {t:"vt",l:"150 L in 6 min",v:"25",u:"L/min"}]});
/* 12 × 5 = 60 */
rc98("basics-units-3",2,{p:[
 {t:"eq",eq:"amount = rate × time",cap:"only while the rate stays constant"},
 {t:"vt",l:"12 L/min for 5 min",v:"60",u:"L"},
 {t:"rel",x:"Twice the time at the same rate: twice the amount."}],
 g:{at:2,q:"Same rate, twice the time. The amount…",o:[["Doubles",1,"Right: amount is proportional to time at a steady rate."],["Stays the same",0,"The rate stays the same; the amount keeps adding up."],["Halves",0,"That's what happens to the time if the rate doubles."]]}});
/* 90/3.6 = 25 */
rc98("basics-units-3",3,{p:[
 {t:"p",x:"1 m/s is [[faster]] than 1 km/h: it covers 3.6 km in an hour."},
 {t:"eq",eq:"v(m/s) = v(km/h) / 3.6"},
 {t:"vt",l:"90 km/h",v:"25",u:"m/s"}]});

rc98("basics-units-4",1,{p:[
 {t:"p",x:"Read the axis labels and units before the line."},
 {t:"pc",l:"Horizontal axis",c:"usually time, or what you chose",v:"input"},
 {t:"pc",l:"Vertical axis",c:"what was measured",v:"output"}]});
rc98("basics-units-4",2,{p:[
 {t:"eq",eq:"slope = rise / run",cap:"for a straight line"},
 {t:"p",x:"On a distance–time graph, a [[steeper]] line means a higher speed."},
 {t:"vt",l:"Rises 150 m over 10 s",v:"15",u:"m/s"}]});
rc98("basics-units-4",3,{p:[
 {t:"term",s:"b",x:"**Intercept**: the value where the horizontal axis is zero."},
 {t:"p",x:"A flat line has a slope of zero."},
 {t:"take",x:"On a distance–time graph, flat means **standing still**."}],
 g:{at:2,q:"A distance–time line is flat. The object is…",o:[["Standing still",1,"Right: its distance isn't changing."],["Moving at a steady speed",0,"A steady speed gives a sloped straight line. Flat means no change in distance."]]}});

rc98("basics-force-1",1,{p:[
 {t:"term",s:"m",x:"**Mass**: how much material there is, in kg. It goes where the object goes, unchanged."},
 {t:"term",s:"W",x:"**Weight**: the pull of gravity on that mass, a force in newtons."},
 {t:"take",x:"Everyday speech mixes them. Engineering doesn't."}]});
/* 70 × 9.81 = 686.7 */
rc98("basics-force-1",2,{p:[
 {t:"eq",eq:"W = m g",cap:"near a planet's surface",vars:[["W","weight (N)"],["m","mass (kg)"],["g","gravity (m/s^2)"]]},
 {t:"p",x:"On Earth $g$ is about $9.81 m/s^2$."},
 {t:"vt",l:"70 kg person",v:"687",u:"N"}]});
/* 70 × 1.62 = 113.4 */
rc98("basics-force-1",3,{p:[
 {t:"p",x:"The Moon's $g$ is about $1.62 m/s^2$."},
 {t:"vt",l:"Same 70 kg person on the Moon",v:"113",u:"N"},
 {t:"rel",x:"Smaller g, smaller weight. The mass is still 70 kg."}],
 g:{at:1,q:"On the Moon, which is smaller than on Earth?",o:[["Weight",1,"Right: W = m g, and g is smaller."],["Mass",0,"Mass is the material itself; moving it doesn't remove any."]]}});

rc98("basics-force-2",1,{p:[
 {t:"eq",eq:"p = F / A",cap:"force spread evenly, at right angles to the area",vars:[["p","pressure (Pa)"],["F","force (N)"],["A","area (m^2)"]]},
 {t:"p",x:"Same force on a smaller area: [[higher]] pressure."},
 {t:"take",x:"1 Pa = $1 N/m^2$, a tiny amount, so kPa and MPa are common."}]});
/* 600/0.030 = 20 000 */
rc98("basics-force-2",2,{p:[
 {t:"giv",lab:"Given",rows:[["F","600","N"],["A","0.030","m^2"]]},
 {t:"step",f:"p = 600 / 0.030",v:"20 000",u:"Pa"},
 {t:"step",f:"in kilopascals",v:"20",u:"kPa",fin:1}]});
rc98("basics-force-2",3,{p:[
 {t:"p",x:"You push a thumbtack's wide head with your thumb."},
 {t:"p",x:"The same force leaves through a tiny point, so the pressure there is [[far higher]]."},
 {t:"take",x:"Wide to spread a load (snowshoes), narrow to cut or pierce (knives, nails)."}]});

/* 10 × 9.81 × 2 = 196.2 */
rc98("basics-force-3",1,{p:[
 {t:"eq",eq:"E = F d",cap:"constant force along the motion",vars:[["E","work, energy passed on (J)"],["F","force (N)"],["d","distance moved (m)"]]},
 {t:"p",x:"1 joule is 1 newton pushing through 1 metre."},
 {t:"vt",l:"50 N for 4 m",v:"200",u:"J"}]});
rc98("basics-force-3",2,{p:[
 {t:"eq",eq:"E = m g h",cap:"lifting at steady speed near Earth"},
 {t:"vt",l:"10 kg raised 2 m",v:"196",u:"J"},
 {t:"rel",x:"Twice the height or twice the mass: twice the energy."}],
 g:{at:2,q:"Lift the same box twice as high. The energy needed…",o:[["Doubles",1,"Right: E = m g h is proportional to h."],["Stays the same",0,"The weight is the same, but it acts over twice the distance."],["Quadruples",0,"Nothing here is squared: E is proportional to h."]]}});
rc98("basics-force-3",3,{p:[
 {t:"p",x:"Holding a box still tires your arms."},
 {t:"p",x:"But the box doesn't move, so you do **no** work on it."},
 {t:"take",x:"Muscles burn energy just to stay tensed; a shelf holds the same box for free."}]});

rc98("basics-force-4",1,{p:[
 {t:"eq",eq:"P = E / t",cap:"average power",vars:[["P","power (W)"],["E","energy (J)"],["t","time (s)"]]},
 {t:"p",x:"Same job in less time takes [[more]] power."},
 {t:"take",x:"1 watt = 1 joule per second."}]});
/* 4186 × 1 × 80 = 334 880 J; / 2000 = 167 s */
rc98("basics-force-4",2,{p:[
 {t:"p",x:"Heating 1 L of water from 20 °C to 100 °C takes about 335 kJ."},
 {t:"step",f:"t = 335 000 J / 2000 W",v:"170",u:"s",fin:1},
 {t:"take",x:"A real kettle is a bit slower: some heat escapes."}]});
/* 1000 × 3600 = 3.6e6 */
rc98("basics-force-4",3,{p:[
 {t:"p",x:"The **kilowatt-hour** on a power bill is **energy**, not power."},
 {t:"step",f:"1000 W × 3600 s",v:"3.6",u:"MJ",fin:1},
 {t:"take",x:"Power × time = energy."}]});

/* 40 × 0.25 = 10 */
rc98("basics-how-1",1,{p:[
 {t:"eq",eq:"T = F r",cap:"force at right angles to the arm",vars:[["T","torque (N·m)"],["F","force (N)"],["r","distance from the pivot (m)"]]},
 {t:"p",x:"Torque is how strongly a force tries to turn something."},
 {t:"vt",l:"40 N at 0.25 m",v:"10",u:"N·m"}]});
rc98("basics-how-1",2,{p:[
 {t:"p",x:"Keep the push at 40 N and double the handle to 0.50 m."},
 {t:"vt",l:"40 N at 0.50 m",v:"20",u:"N·m"},
 {t:"rel",x:"Twice the arm, twice the torque."}],
 g:{at:1,q:"Same push, twice the handle length. The torque…",o:[["Doubles",1,"Right: T = F r."],["Halves",0,"A longer arm helps you; it doesn't hurt."],["Stays the same",0,"The force is the same, but torque also depends on the distance."]]}});
rc98("basics-how-1",3,{p:[
 {t:"p",x:"A lever balances when both sides turn it equally hard."},
 {t:"eq",eq:"F_1 r_1 = F_2 r_2",cap:"light lever, both forces at right angles"},
 {t:"take",x:"So a small force far out can hold a big force close in."}]});

rc98("basics-how-2",1,{p:[
 {t:"p",x:"Levers, ramps, pulleys and gears are **simple machines**."},
 {t:"p",x:"Each lets you use less force by moving [[farther]]."},
 {t:"take",x:"Without losses, work out equals work in. Real ones give back a little less."}]});
rc98("basics-how-2",2,{p:[
 {t:"p",x:"Two rope sections hold the load on this pulley."},
 {t:"pc",l:"Pull",c:"400 N load, no friction",v:"200 N"},
 {t:"pc",l:"Rope drawn",c:"to lift 1.5 m",v:"3.0 m",warn:1},
 {t:"rel",x:"Half the force, twice the distance."}],
 g:{at:2,q:"The pull is halved. How much rope do you draw?",o:[["Twice the lift height",1,"Right: the work stays the same."],["Half the lift height",0,"Then you'd get energy for free: half the force over half the distance."]]}});
/* 3:1 */
rc98("basics-how-2",3,{p:[
 {t:"chain",items:["Small gear (in)","Big gear (out)"],hl:1},
 {t:"p",x:"With 3 times the teeth, the big gear turns [[slower]] and with about 3 times the torque."},
 {t:"take",x:"More on this: Mechanical → Gears."}]});

rc98("basics-how-3",1,{p:[
 {t:"term",s:"E",x:"**Stiff**: deflects little for a given stress."},
 {t:"term",s:"σ",x:"**Strong**: takes a high stress before it yields or breaks."},
 {t:"take",x:"A thin steel spring bends a lot because of its shape, yet is strong."}],
 g:{at:2,q:"True or false: a bendy part must be weak.",o:[["False",1,"Right: bending a lot is about stiffness; failing is about strength."],["True",0,"A spring bends a great deal and survives. Stiffness and strength are separate."]]}});
rc98("basics-how-3",2,{p:[
 {t:"pc",l:"Tough",c:"mild steel",v:"soaks up energy"},
 {t:"pc",l:"Brittle",c:"glass",v:"snaps",warn:1},
 {t:"take",x:"Brittle means little permanent stretching before it breaks."}]});
rc98("basics-how-3",3,{p:[
 {t:"eq",eq:"σ = F / A",cap:"even pull along a bar",vars:[["σ","stress (MPa)"],["F","force (N)"],["A","cross-section (mm^2)"]]},
 {t:"p",x:"Steel, about 200 GPa, is about three times [[stiffer]] than aluminium, about 69 GPa."},
 {t:"take",x:"A stress number alone never says a part is safe."}]});

/* 20.0 ± 0.1 → 19.9 to 20.1 */
rc98("basics-how-4",1,{p:[
 {t:"term",s:"N",x:"**Nominal**: the target size."},
 {t:"term",s:"±",x:"**Tolerance**: how far from it a part may be."},
 {t:"vt",l:"20.0 ± 0.1 mm accepts",v:"19.9 – 20.1",u:"mm"}]});
rc98("basics-how-4",2,{p:[
 {t:"term",s:"Ø",x:"**Diameter**, all the way across a circle."},
 {t:"term",s:"R",x:"**Radius**, from the centre to the edge."},
 {t:"take",x:"Ø10 and R5 describe the same size of circle."}],
 g:{at:2,q:"Which is bigger: a Ø10 hole or an R10 hole?",o:[["R10",1,"Right: R10 is 20 mm across."],["Ø10",0,"Ø10 is 10 mm across; R10 is 10 mm from the centre, so 20 mm across."]]}});
rc98("basics-how-4",3,{p:[
 {t:"pc",l:"Chamfer",c:"on an edge",v:"flat, angled"},
 {t:"pc",l:"Fillet",c:"in an inside corner",v:"rounded"},
 {t:"take",x:"Rounding an inside corner [[lowers]] the stress concentration there."}]});
