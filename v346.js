/* ===== v346 (2026-12-13): line pictures, wave 5 batch 2 (docs/LINE_WAVE5.md) =====
   Week plan 2026-12-14 §2 and §6: the wave-4 leftovers (torque file, statics, MoM, mechanical, physics). 33 more labs
   show their line picture for everyone. Each one passes `check.py line <id>@3d` (rules 1 to 12, dark and light) and
   `check.py demos <id>@3d` (sliders swept), and its 2x sheet was looked at. Same idea, sliders and numbers as the 2D
   lab; kept graphs sit under the picture.
   1. LINE330 (v330.js) gets the 33 ids; LINE330F gets the four d3 files that were not listed yet (the torque,
      phys-forces, phys-motion and mech files already load). Nothing else changes: the files load lazily after boot,
      and the old 2D picture shows until they are in (or if one fails to load).
   2. Five pictures that were already public were repaired in their d3 files so they pass rules 11 and 12 (depth and
      hidden lines): ph-river, st-supports, ph-circle, st-resultant, ph-fall.
   Left out: ph-pipe (its redrawn picture still fails the depth check with the pipe raised 3 m), so it keeps its 2D
   picture.
   No st fields, no storage. */
try{LINE330.push(
 /* physics: turning and swinging */ "ph-seesaw","ph-pulley","ph-skater","ph-spring","ph-pendulum","ph-race",
 /* statics */ "st-tip","st-wedge","st-capstan","st-vm-c","st-vm","st-vm-u",
 /* mechanics of materials */ "mo-superpose","mo-limits","mo-buckle","mo-vessel","mo-combined","mo-kt",
 /* physics: forces and motion, mechanical */ "ph-loop","ph-carts","ph-shadows","bear50",
 /* physics: energy and momentum */ "ph-drag","ph-brake","ph-skate","ph-impulse","ph-com","ph-wheel",
 /* physics: rotation, fluids and heat */ "ph-inertia","ph-tank","ph-buoy","ph-expand","ph-piston");
 LINE330F.push("statics3","mom3","phys3","phys4")}catch(e){}
try{FB.ver="b346"}catch(e){}
try{NEWS.unshift({d:"2026-12-13",t:["33 more labs use the shaded line drawings: seesaw, pulley, pendulum, shear and moment diagrams, buckling, pressure vessels, collisions, buoyancy and more."]})}catch(e){}
try{TF48.unshift({b:"b346",k:"ln346",t:"Line pictures wave 5: 33 more labs",c:"Lab: Physics (Balancing a seesaw, A pulley with mass, A spinning skater, Mass on a spring, The pendulum, The rolling race, A roller-coaster loop, Colliding carts, Two motions at once, Springs and drag, Braking distance, Energy on a skate track, Impulse and stopping time, Glancing collisions, A spinning wheel, Moment of inertia, Pressure at depth, Floating and sinking, Thermal expansion, The first law), Statics (Slide or tip?, Wedge, Rope round a post, Shear and moment diagrams, Uniform load, Cantilevers and overhangs), Mechanics of materials (Adding deflections, Which limit comes first?, Column buckling, Pressure vessel wall, Off-centre load, Stress around a hole), Mechanical (Bearing loads and life). Each opens as a shaded line drawing; drag every slider end to end and press play where there is one: labels stay clear, arrows stay in the frame and nothing jumps.",go:["demo","ph-seesaw"]})}catch(e){}
