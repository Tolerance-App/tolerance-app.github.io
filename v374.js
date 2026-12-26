/* ===== v374 (2026-12-20): gear arrows turn the right way; 3D Lab lists showpieces only; Developer tidy; Open buttons; free lessons =====
   Seth, 2026-12-20:
   1. "The arrows on [the] gear ratio [lab] are backwards. They spin the other way." The blue and orange spin arrows
      in gears180s (Gear ratio) and gears pointed against the wheels and against their own ↻ ↺ labels at every tooth
      count. Fixed in place in d3/demos-mech.js and d3/demos-draw.js (the arc's sweep). tools/arrowdir.py now compares
      every curved arrow with the way its picture really turns.
   2. "A bunch of the test recent fixes don't have an open button." An entry gets Open only when it has a `go` target
      (REFERENCE → Test recent fixes). b360 and b365 to b373 were written without one; they get one here.
   3. "Can you remove the new field calc box in dev settings. I don't think it applies anymore." The row is taken off
      Settings → Developer and the stored switch (localStorage tol_fc2on) is cleared, so the new Field calc is on in
      Tol Beta (window.TOL_BETA, set by the beta build) and nowhere else until it is turned on for everyone.
   4. "Let's remove the non showpiece labs from the 3d lab group. That tab is really only for our showpiece labs."
      3D Lab now lists the eight showpieces (D3SHOW325) and no course groups.
   5. Free lessons per picked course. Seth: "I think aero only has 1? That's not acceptable when we are giving out 3
      free topics. Make sure each one has maybe 5? … Don't, if it'll cut the content up where it shouldn't", then
      "Sure but let's try to build out 5 for each." Free used to be unit 1 only, and a few first units are short
      (Aerospace and Computer science 1 lesson, Engineering math, Numerical methods and Measurement 2; most courses 4).
      Now free = whole units from the start until at least FREEMIN374 lessons, so no unit is cut. Courses whose first
      unit already has 4 or more are unchanged. The target of 5 is content work (a fifth lesson in each 4-lesson
      first unit, docs/TODO.md); raise FREEMIN374 to 5 only once that exists, or 4-lesson units would jump to 8.
      It only ever opens more: nothing that was free becomes locked.
   The showpiece pictures themselves (x-brach tables, Same-time bowl sliders) are edited in place in d3/show-*.js.
   No st fields, no Firestore paths, no lesson or question change. */
try{FB.ver="b374"}catch(e){}
/* 2. Open targets for entries that had none */
try{const G={tq373:["lab","mo-power"],st372:["q","numm-fin-2",4],wd370:["lesson","mech-heat-transfer-1"],wd369:["learn"],wd368:["learn"],wd367:["learn"],wd366:["learn"],wd365:["lesson","aero1"],pwx360:["settings"]};
 TF48.forEach(e=>{if(e&&!e.go&&G[e.k])e.go=G[e.k]})}catch(e){}
try{TF48.unshift(
 {b:"b374",k:"ga374",t:"Gear arrows turn with the gears",c:"Gear ratio lab: watch a tooth on the blue driver and compare with its curved arrow, then the orange driven gear. Each arrow points the way its gear turns, and matches the ↻ ↺ in the labels. Turn the idler on: the driven gear and its arrow both flip.",go:["lab","gears180s"]},
 {b:"b374",k:"bw374",t:"Same-time bowl: the sliders do something",c:"3D Lab → The fastest slide isn't the straight line → Show: Same-time bowl. Move each slider: the picture and the times change. Race mode has a table of times per track.",go:["lab","x-brach"]},
 {b:"b374",k:"d3l374",t:"3D Lab lists showpieces only",c:"Lab → course menu → 3D Lab: eight showpieces, no course groups under them. Settings → Developer no longer has a New Field calc row.",go:["lab"]},
 {b:"b374",k:"fr374",t:"More free lessons in short first units",c:"On a free account that picked Aerospace or Computer science: the first 6 lessons open (was 1). Numerical methods and Engineering math: 4 (was 2). Courses with 4 or more in unit 1 are unchanged.",go:["learn"]},
 {b:"b374",k:"pr374",t:"Practice has no calculator row",c:"Practice tab: Quick warm-up, Fix mistakes and Mixed review only. The calculator lives in the Field calc tab.",go:["practice"]},
 {b:"b373",k:"tq373b",t:"Torque arrows: Hollow vs solid shafts",c:"One orange arrow round each shaft; drag Torque up and both get longer and heavier.",go:["lab","mo-hollow"]})}catch(e){}
/* 3. Settings → Developer: no New Field calc row; the stored switch is cleared on every load */
try{localStorage.removeItem("tol_fc2on")}catch(e){}
try{const _set374=settings;settings=function(){const r=_set374.apply(this,arguments);try{const g=document.getElementById("fc2row363");if(g)g.remove()}catch(e){}return r}}catch(e){}
/* 4. 3D Lab: showpieces only */
try{const _it374=d3Items325;d3Items325=function(){const D=_it374.apply(this,arguments);return {show:D.show,groups:[]}}}catch(e){}
/* 5. Free = whole units from the start until at least FREEMIN374 lessons (open176 and v273 call unit1of176) */
const FREEMIN374=4;
try{const _u1_374=unit1of176;unit1of176=function(l){try{if(_u1_374.apply(this,arguments))return true;
  const T=tree(l.sub);let n=0;for(const sec of T)for(const u of sec.units){if(n>=FREEMIN374)return false;if(u.ls.some(x=>x.id==l.id))return true;n+=u.ls.length}
  return false}catch(e){return false}}}catch(e){}
/* 6. Practice: no calculator row. Seth, 2026-12-20: "Remove the calculator and graph from the practice tab. It doesn't
   take you to the right field calc. And it doesn't belong in that menue." The row opened the old tools sheet
   (tools('calc')); the Field calc tab is the one way in. If its group is left empty, the group goes too. */
try{const _pr374=practice;practice=function(){const r=_pr374.apply(this,arguments);try{document.querySelectorAll('.prow47[onclick*="tools("]').forEach(b=>{const g=b.parentElement;b.remove();if(g&&!g.querySelector(".prow47,button"))g.remove()})}catch(e){}return r}}catch(e){}
