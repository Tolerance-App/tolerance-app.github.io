/* ===== v349 (2026-12-14): line pictures, wave 6 (docs/LINE_WAVE6.md) =====
   Seth: "How many more demos need converting? Get cheap agents on that after." The map in LINE_WAVE6.md found 22
   labs with a physical object left (the rest are graphs, tables, code, flow labs and inline pictures). 14 ship here:
   each passes `check.py line <id>@3d` and `check.py demos <id>@3d` (sliders swept) and its sheet was looked at by
   the lead. Same idea, sliders, numbers and wording as the 2D lab; kept graphs sit under the picture.
   Held back, still 2D (drawn in the d3 files but not listed, so nobody sees them): ph-doppler (siren small in an
   empty frame), ph-gravity and ph-orbit (Earth's facets look blotchy), st-inertia (plain). Not drawn: mohr32 (weak),
   rocket (depth gate fails, plot label collides).
   No st fields, no storage. */
try{LINE330.push(
 /* mechanical: heat transfer */ "resnet","lumped","bottleneck",
 /* physics: heat, gases, waves */ "ph-conduct","ph-calor","ph-engine","ph-gas","ph-resonance","ph-standing",
 /* statics, mechanics of materials */ "st-centroid","mo-mohr",
 /* design review */ "obracket","cast","trace");
 LINE330F.push("mech4","phys5","statics4","design")}catch(e){}
try{FB.ver="b349"}catch(e){}
try{NEWS.unshift({d:"2026-12-14",t:["14 more labs use the shaded line drawings: heat through a wall, a cooling block, a chip’s heat paths, a calorimeter, a heat engine, gas in a box, a driven spring, a standing wave, an L-plate’s centroid, a turned stress element, a bracket corner, a casting boss and a circuit trace."]})}catch(e){}
try{TF48.unshift({b:"b349",k:"ln349",t:"Line pictures wave 6: 14 more labs",c:"Lab: Mechanical heat transfer (two-layer wall, cooling block, chip and two heat paths); Physics (Heat through a wall, Calorimeter, Heat engine, Gas in a box, Driven mass on a spring, Standing wave); Statics centroid of an L plate; Mechanics of materials stress element; Design review (bracket corner, casting boss, PCB trace). Each is a shaded line drawing; drag every slider end to end and no label lands on the part.",go:["demo","resnet"]})}catch(e){}
