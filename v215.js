/* ===== v215 (2026-12-06): Statics unit 2 "Rigid-body equilibrium" =====
   docs/STATICS_PLAN.md → chunk 2. Content in statics/ (edited in place): demos-supports.js, demos-beam.js, st-eq.js. */
try{FB.ver="b215"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Statics: new unit, Rigid-body equilibrium. Supports, free-body diagrams, beam reactions and two-force members, with interactive models."]})}catch(e){}
try{[
 {b:"b215",k:"st1_215",t:"Statics: supports",c:"Tap each support type; the unknown count and arrows change.",go:["lab","st-eq-1"]},
 {b:"b215",k:"st2_215",t:"Statics: build a free-body diagram",c:"Switch arrows on; wrong ones turn red.",go:["lab","st-eq-2"]},
 {b:"b215",k:"st3_215",t:"Statics: beam reactions",c:"Slide the load and change the moment point.",go:["lab","st-eq-3"]},
 {b:"b215",k:"st4_215",t:"Statics: two-force member",c:"Bend the link; the pin forces stay on the dashed line.",go:["lab","st-eq-4"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
