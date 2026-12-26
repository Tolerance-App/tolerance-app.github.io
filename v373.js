/* ===== v373 (2026-12-20): torque arcs wrap their shaft in two Mechanics of materials labs =====
   docs/LAB_ARROW_AUDIT.md: mo-power's torque arc was hidden inside the load disc (its "T = …" label pointed at
   nothing) and mo-hollow's one arc sat between the two shafts and painted across the solid one. The drawing is in
   d3/demos-mom2.js arc() (edited in place, like every d3 picture): an arc wrapped round the shaft, arrowhead on the
   near side, the far part left out where the shaft covers it (LINE_STYLE rule 13). mo-hollow gets one arc per shaft.
   Nothing here but the version: no st fields, no Firestore paths, no lesson or question change. */
try{FB.ver="b373"}catch(e){}
try{TF48.unshift({b:"b373",k:"tq373",t:"Torque arrows wrap the shaft (two labs)",c:"Mechanics of materials → Axial and torsion → \"Power transmission\" lab: an orange arrow curls round the blue shaft between motor and load, and \"T = …\" sits above the load. \"Hollow vs solid shafts\" lab: one orange arrow round each shaft; drag Torque up and both get longer and heavier. Nothing orange paints across a shaft."})}catch(e){}
