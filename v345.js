/* ===== v345 (2026-12-13): line pictures, wave 5 batch 1 (docs/LINE_WAVE5.md) =====
   Week plan 2026-12-14 §2 and §6: "unconverted demos a free user can see (Basics + unit 1 of each course)", plus the
   wave-4 leftovers that were ready. 27 more labs show their line picture for everyone. Each one passes
   `check.py line <id>@3d` (rules 1 to 12, dark and light) and `check.py demos <id>@3d` (sliders swept), and its 2x sheet
   was looked at. Same idea, sliders and numbers as the 2D lab; kept graphs sit under the picture.
   1. LINE330 (v330.js) gets the 27 ids; LINE330F gets the five d3 files that hold them. Nothing else changes: the
      files load lazily after boot, and the old 2D picture shows until they are in (or if one fails to load).
   Skipped on purpose (no physical object to draw): ph-fermi, power208r, and the graph/table/flow labs listed in
   docs/LINE_WAVE5.md.
   No st fields, no storage. */
try{LINE330.push(
 /* drawings and GD&T */ "gears","mmc","read210v","read210s","read210t","read210h",
 /* controls */ "cruise51","fo51","pt51","osc50",
 /* battery */ "power208p","power208v","power208c",
 /* basics and physics */ "ph-ruler","ph-power","rate278","graph278","spec278",
 /* shop talk and aero unit 1 */ "torque","fits","lift",
 /* wave-4 leftovers */ "slab","msd","unbal","firstlaw","venturi","nozzle");
 LINE330F.push("mech3","draw","ctrl","elec","basics2")}catch(e){}
try{FB.ver="b345"}catch(e){}
try{NEWS.unshift({d:"2026-12-13",t:["27 more labs use the shaded line drawings: gears, drawings and hole callouts, cruise control, battery packs, lift, heat and vibration."]})}catch(e){}
try{TF48.unshift({b:"b345",k:"ln345",t:"Line pictures wave 5: 27 more labs",c:"Lab: Shop talk (Torque and angle, Hole and shaft fit, Bonus tolerance at MMC), Reading drawings (Views of one part, Slide the cutting plane, Is the hole in tolerance?, Read a hole callout), Controls (Cruise control on a hill, Heating up, Why P control leaves an offset, Positioning stage), Electrical (Build a pack, One cell full to empty, Load runtime and heat), Mechanical (Gear train, Conduction through a wall, Forced mass-spring, Unbalance, First law, Nozzle), Aerospace (Lift and speed, Venturi), Basics (A tap fills a barrel, A walk and its graph, In spec or out of spec), Physics (How many digits can you read?, Climbing stairs). Each opens as a shaded line drawing; drag every slider end to end: labels stay clear and nothing jumps.",go:["demo","gears"]})}catch(e){}
