/* ===== v224 (2026-12-06): Statics unit 5 "Internal forces and beam diagrams" =====
   docs/STATICS_PLAN.md → chunk 5. Content in statics/ (edited in place): demos-beam.js (STB.vm), st-vm.js. */
try{FB.ver="b224"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Statics: new unit, Internal forces and beam diagrams. Slide a cut along a beam and watch the shear and moment diagrams."]})}catch(e){}
try{[
 {b:"b224",k:"st1_224",t:"Statics: cut a beam",c:"Slide the cut; V and M on the left piece change.",go:["lab","st-vm-1"]},
 {b:"b224",k:"st2_224",t:"Statics: shear and moment diagrams",c:"Move the load; the moment peaks where shear changes sign.",go:["lab","st-vm-2"]},
 {b:"b224",k:"st3_224",t:"Statics: cantilever and overhang",c:"The moment goes negative over the support.",go:["lab","st-vm-4"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
