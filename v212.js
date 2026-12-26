/* ===== v212 (2026-12-06): Gears lessons 2–4 to the same card targets (docs/GEARS_PLAN.md → G2) =====
   At most 2 new terms and 1 equation per card, a term defined where it's first used. Questions are untouched.
   mech-gear-2: ratio, speed and torque each get their own card; the 3 : 1 table stays.
   mech-gear-3: helix angle is defined before it's used; the thrust equation has its own card.
   mech-gear-4: one card per gear type; the planetary tooth-fit rule is gone (no question tests it).
   Numbers: i = 54/18 = 3; 1500/3 = 500 rpm; 3 × 0.98 × 9.0 = 26.46 N·m; P_in = 9.0 × 157.08 = 1414 W,
   P_out = 26.46 × 52.36 = 1385 W; tan 20° = 0.3640, tan 30° = 0.5774; worm 40/1 = 40; π × 40 = 125.66 mm;
   planetary 1 + 72/24 = 4. */
try{FB.ver="b212"}catch(e){}

try{const set=(id,c)=>{const l=BUNDLE.find(b=>b&&b.id==id);if(l)l.cards=c};
set("mech-gear-2",[
 "The gear ratio is i = N_out / N_in: the driven gear's tooth count over the driving gear's.",
 "Meshing teeth move together where they touch, so a bigger driven gear turns slower: n_out = n_in / i. 1500 rpm with i = 3 gives 500 rpm.",
 "Torque goes the other way: T_out = i·η·T_in, where η is the mesh efficiency, about 0.98 for a good spur pair.",
 "A 3 : 1 pair: 1500 rpm and 9.0 N·m in, 500 rpm and 26.5 N·m out. Power in 1414 W, power out 1385 W.",
 "Each mesh reverses the direction. An idler between two gears makes the output turn the same way as the input; the ratio is still N_out / N_in, with one more mesh and its loss.",
 "Example: 18 → 54 teeth, 1500 rpm, 9.0 N·m, η = 0.98. i = 3, n_out = 500 rpm, T_out = 26.5 N·m."]);
set("mech-gear-3",[
 "Spur teeth run parallel to the shaft, with no axial thrust. Helical teeth slant at the helix angle ψ, measured from the shaft's direction, so each tooth engages gradually: quieter.",
 "The slant pushes the gear along its shaft. This axial thrust is F_a = F_t·tan ψ, where F_t is the tooth force that turns the gear (friction ignored).",
 "At ψ = 20°, F_a = 0.364 F_t; at 30°, 0.577 F_t. The bearings must carry it.",
 "Herringbone (double helical) gears put two helical halves of opposite hand side by side, so their thrusts cancel. They cost more to make.",
 "On parallel shafts, two helical gears mesh with the same helix angle and opposite hands: one left-hand, one right-hand."]);
set("mech-gear-4",[
 "Bevel gears are cone-shaped and join shafts that meet, usually at 90°. Spiral bevel teeth curve and run quieter.",
 "A worm is a screw meshing with a wheel. i = N_w / z, where z is the number of starts (threads): 1 start and 40 teeth give 40 : 1 in one stage.",
 "The lead angle is how steep the worm's thread is. If it is small enough that friction wins, the wheel can't turn the worm back: self-locking.",
 "A rack is a straight toothed bar. It moves s = πd per pinion turn: d = 40 mm gives 125.7 mm.",
 "A planetary set has a sun gear in the middle, planet gears around it and a ring gear outside. A carrier holds the planets. Input and output share one axis.",
 "With the ring held, sun in and carrier out: i = 1 + Z_r / Z_s. Sun 24, ring 72 gives 4 : 1."])}catch(e){}

/* ---------- mech-gear-2 ---------- */
rc98("mech-gear-2",1,{p:[
 {t:"p",x:"The **gear ratio** compares the two tooth counts."},
 {t:"eq",eq:"i = N_{out} / N_{in}",vars:[["N_{in}","teeth on the driving gear"],["N_{out}","teeth on the driven gear"]]},
 {t:"vt",l:"18 teeth driving 54",v:"3 : 1",u:""}]});
rc98("mech-gear-2",2,{p:[
 {t:"p",x:"Teeth move together where they touch, so the bigger gear turns [[slower]]."},
 {t:"eq",eq:"n_{out} = n_{in} / i",vars:[["n","speed (rpm)"]]},
 {t:"vt",l:"1500 rpm in, i = 3",v:"500",u:"rpm out"}]});
rc98("mech-gear-2",3,{p:[
 {t:"p",x:"Torque is the twisting force on a shaft."},
 {t:"eq",eq:"T_{out} = i η T_{in}",vars:[["η","**mesh efficiency**: the share that gets through, about 0.98"]]},
 {t:"take",x:"Torque goes up by about the same factor that speed goes down."}],
 g:{at:1,q:"Output speed drops to a third. What does the torque do?",o:[["Goes up about 3×",1,"Right: power = torque × speed, so a third of the speed means about three times the torque (minus a small loss)."],["Drops to a third",0,"That would lose most of the power. Torque goes the opposite way to speed."],["Stays the same",0,"Then power would fall to a third. Gears trade speed for torque."]]}});
rc98("mech-gear-2",4,{p:[
 {t:"p",x:"A 3 : 1 pair, losing 2 % in the mesh."},
 {t:"tbl",head:["","Speed","Torque","Power"],rows:[["In","1500 rpm","9.0 N·m","1414 W"],["Out","500 rpm","26.5 N·m","1385 W"]],hi:[1,3]},
 {t:"take",x:"Gears can't make power: it passes through, [[minus]] small losses."}]});
rc98("mech-gear-2",5,{p:[
 {t:"p",x:"Each mesh reverses the direction of rotation."},
 {t:"p",x:"An **idler**, a gear in between, makes the output turn the [[same way]] as the input."},
 {t:"chain",items:["Driver ↻","Idler ↺","Driven ↻"],hl:1},
 {t:"take",x:"The idler's teeth cancel out: the ratio is still $N_{out} / N_{in}$. It adds one more mesh, and its loss."}]});
rc98("mech-gear-2",6,{p:[
 {t:"giv",lab:"Given",rows:[["N_{in}","18","teeth"],["N_{out}","54","teeth"],["n_{in}","1500","rpm"],["T_{in}","9.0","N·m"],["η","0.98",""]]},
 {t:"step",f:"i = 54 / 18",v:"3",u:""},
 {t:"step",f:"n_{out} = 1500 / 3",v:"500",u:"rpm"},
 {t:"step",f:"T_{out} = 3 × 0.98 × 9.0",v:"26.5",u:"N·m",fin:1}]});

/* ---------- mech-gear-3 ---------- */
rc98("mech-gear-3",1,{p:[
 {t:"p",x:"Spur teeth run parallel to the shaft, take load all at once and push nothing along it. Helical teeth are slanted."},
 {t:"p",x:"**Helix angle** $ψ$: how far a tooth tilts from the shaft's direction."},
 {t:"take",x:"A slanted tooth enters the mesh gradually, so it runs [[quieter]]."}]});
rc98("mech-gear-3",2,{p:[
 {t:"p",x:"The slant also pushes the gear along its shaft. That push is the **axial thrust**."},
 {t:"eq",eq:"F_a = F_t tan ψ",cap:"friction ignored",vars:[["F_a","axial thrust"],["F_t","tooth force that turns the gear"],["ψ","helix angle"]]}]});
rc98("mech-gear-3",3,{p:[
 {t:"vt",l:"ψ = 20°",v:"0.364",u:"× F_t"},
 {t:"vt",l:"ψ = 30°",v:"0.577",u:"× F_t"},
 {t:"rel",x:"Same turning force, bigger helix angle: more push along the shaft, which the bearings carry."}],
 g:{at:1,q:"At ψ = 30°, is the thrust more or less than at 20°?",o:[["More",1,"Right: tan 30° = 0.577, up from 0.364 at 20°."],["Less",0,"tan ψ grows with the angle, so a steeper helix pushes harder along the shaft."]]}});
rc98("mech-gear-3",4,{p:[
 {t:"p",x:"**Herringbone** (double helical): two helical halves with opposite slants, side by side."},
 {t:"p",x:"Their thrusts point opposite ways and [[cancel]]."},
 {t:"take",x:"No net thrust on the shaft, at a higher cost to make."}]});
rc98("mech-gear-3",5,{p:[
 {t:"p",x:"A helical gear's **hand** is which way its teeth lean: left or right."},
 {t:"pc",l:"Helix angle",c:"both gears, parallel shafts",v:"the same"},
 {t:"pc",l:"Hand",c:"one left, one right",v:"opposite",warn:1},
 {t:"take",x:"Where they touch, a left-hand tooth lies along a right-hand one."}]});

/* ---------- mech-gear-4 ---------- */
rc98("mech-gear-4",0,{p:[
 {t:"p",x:"Other gear types change what the motion does."},
 {t:"take",x:"Some turn a corner, some give a big [[slow-down]], and one makes a straight line."}]});
rc98("mech-gear-4",1,{p:[
 {t:"p",x:"**Bevel** gears are cone-shaped. They join shafts that meet, usually at 90°."},
 {t:"p",x:"A hand drill and a car's rear axle use them."},
 {t:"take",x:"**Spiral bevel** teeth are curved, so they run [[quieter]]."}]});
rc98("mech-gear-4",2,{p:[
 {t:"p",x:"A **worm** is a screw that turns a toothed wheel. Its **starts** are the separate threads on it."},
 {t:"eq",eq:"i = N_w / z",vars:[["N_w","wheel teeth"],["z","worm starts"]]},
 {t:"vt",l:"1 start, 40 teeth, one stage",v:"40 : 1",u:""}]});
rc98("mech-gear-4",3,{p:[
 {t:"p",x:"The **lead angle** is how steep the worm's thread is."},
 {t:"p",x:"If it is small enough that friction wins, the wheel can't turn the worm back: the drive is **self-locking**."},
 {t:"take",x:"So it can [[hold]] a load, but it wastes more to rubbing than spur gears do."}]});
rc98("mech-gear-4",4,{p:[
 {t:"p",x:"A **rack** is a straight toothed bar. The pinion's pitch circle rolls along it."},
 {t:"eq",eq:"s = π d",cap:"rack travel per pinion turn, no slip"},
 {t:"vt",l:"d = 40 mm",v:"125.7",u:"mm per turn"},
 {t:"rel",x:"Twice the pitch diameter: twice the travel per turn."}],
 g:{at:3,q:"Double the pinion's teeth, same module. The travel per turn…",o:[["Doubles",1,"Right: d = mN doubles, and s = πd."],["Halves",0,"That mixes it up with speed: the bigger pinion's circumference is twice as long."],["Stays the same",0,"Travel follows the pitch circumference, which grows with the tooth count."]]}});
rc98("mech-gear-4",5,{p:[
 {t:"p",x:"A **planetary** set has a sun gear in the middle, planet gears around it and a ring gear outside."},
 {t:"p",x:"A **carrier** holds the planets. Input and output share one axis."},
 {t:"take",x:"Several planets share the load, so a big ratio fits in a [[small]] space."}]});
rc98("mech-gear-4",6,{p:[
 {t:"chain",items:["Sun (in)","Planets","Carrier (out)"],hl:2},
 {t:"eq",eq:"i = 1 + Z_r / Z_s",cap:"ring held still",vars:[["Z_r","ring teeth"],["Z_s","sun teeth"]]},
 {t:"vt",l:"Sun 24, ring 72",v:"4 : 1",u:""}]});

/* ---------- tap-to-define ---------- */
try{const o={only:["mech-gear-2","mech-gear-3","mech-gear-4"]};gl89("mech",[
 ["mesh efficiency","The share of the power that gets through a pair of gears; the rest turns into a little heat.","A gearbox feels warm after a long run.",o],
 ["idlers?","A gear placed between two others to pass motion along and flip the turning direction.","The extra gear a car’s gearbox slips in for reverse.",o],
 ["helix angle","How far a slanted tooth tilts away from the direction of the shaft.","The tilt of the stripes on a barber pole.",o],
 ["axial thrust","A push along the shaft, trying to slide the gear sideways.","The way a screw is driven along itself as you turn it.",o],
 ["herringbone","Teeth in a V shape: two slants that lean opposite ways, side by side.","The zigzag weave on a tweed coat.",o],
 ["hand","Which way a slanted tooth or thread leans: left or right.","Like the thread on a bottle cap, which only tightens one way.",{only:["mech-gear-3"]}],
 ["bevel","A cone-shaped gear that passes turning around a corner.","The gears in a hand-cranked drill.",o],
 ["spiral bevel","A bevel gear with curved teeth, which run more smoothly.","",o],
 ["worm","A gear shaped like a screw that slowly turns a toothed wheel.","The tuning pegs on a guitar.",o],
 ["starts","How many separate threads wind around a worm or screw.","Some bottle caps have several threads, so a quarter turn closes them.",o],
 ["lead angle","How steeply a thread climbs as it winds around.","A gentle ramp against a steep one.",o],
 ["self-locking","The output can’t turn the input backwards, so the load stays put.","A guitar string doesn’t unwind its own tuning peg.",o],
 ["racks?","A straight bar with teeth that a gear rolls along.","The toothed bar that moves a car’s front wheels when you steer.",o],
 ["planetary","Gears that circle a middle gear inside an outer ring, like planets around the sun.","The gears inside many cordless drills.",o],
 ["carrier","The frame that holds the planet gears and turns as they circle.","",o]
])}catch(e){}

try{TF48.unshift({b:"b212",k:"gear212",t:"Gears lessons 2–4, gentler",c:"Mechanical → Gears, lessons 2 to 4: one equation per card, one card per gear type. Tap the bold words.",go:["lesson","mech-gear-4"]})}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["The rest of the Gears unit is gentler too: one idea per card."]})}catch(e){}
