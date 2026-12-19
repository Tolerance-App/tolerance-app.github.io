/* ===== v364 (2026-12-18): new Field calc round 6, from Seth's phone (owner gate only) =====
   docs/FIELD_CALC_BUILD_BRIEF.md "Round 6" is the full list; the work is in calc/core.js, calc/keys.js, calc/ui.js and
   calc/eqtab.js (edited in place). This file holds the version and the glue that has to wrap older layers.
   Gate: everything below calls straight through unless the new screen (FC2on(), v363/calc/ui.js) is mounted.
   1. Graph opens inside the new screen: "Graph no longer opens the old page" (Seth). fcTab313("graph") switches the
      new screen to its Graph view (plot on top, the y = line and the same keys; old drawGraph code draws it), with one
      light haptic. fcCur313 answers "graph" so the island highlights Graph.
   2. Equations -> Calc (calc/ui.js eqPick) switches tabs through fcTab313("calc") with its haptic held back: the row's
      own tap already gave the one haptic.
   Load order: after v363.js and before calc/eqfix.js (eqfix must wrap fcTab313 after every vNN.js does).
   No st fields, no Firestore paths; the Graph line is kept in localStorage tol_fc2g on this device only. */
try{FB.ver="b364"}catch(e){}
try{TF48.unshift({b:"b364",k:"fc2364",t:"New Field calc, round 6 (owner switch)",c:"Settings → Developer → New Field calc: On, then open Field calc from the orb. Keys: rows 4 and 5 are now EE % 4 5 6 − and π e 1 2 3 +. Tap 2nd: only the 2nd key turns orange and the eleven keys with a 2nd face swap labels (s⁻¹ c⁻¹ t⁻¹, x³, ∛, ← →, eˣ, 10ˣ, x!, |x|); nothing else dims, and 7 pressed while armed types 7. 2nd then ( ( moves the cursor back twice and 2nd stays on. Type sin(30: a grey ) shows at the end; tap it to close, or press =. Hold ⌫: a Line cleared · Undo row appears at the bottom of the history; type a few keys, tap it, the line comes back. DEG chip: small and grey. Equations: tap Normal stress, it lands on Calc as σ = [P] ÷ [A]; type 5000, 2nd ), 25, =: a Solve row. Hold an equation row for the old solver. Graph: x key in place of Ans, type x then x², =.",go:["field"]})}catch(e){}

const fc2Up364=()=>{try{return typeof FC2UI=="object"&&FC2UI.mounted()}catch(e){return false}};
function fc2Pill364(k){try{document.querySelectorAll(".nav .fcs321 button,.fc276 .fct276.seg313 button").forEach(b=>{const on=b.dataset.t===k;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false")})}catch(e){}}

/* ---- 1. Graph inside the new screen ---- */
try{const _fc364=fcCur313;fcCur313=function(){if(fc2Up364()&&!fcEmb313()&&FC2UI.tab()=="graph")return "graph";return _fc364.apply(this,arguments)}}catch(e){}
try{const _ft364=fcTab313;fcTab313=function(k){
 if(k!="graph"||view!="field"||!fc2Up364())return _ft364.apply(this,arguments);
 try{HAP266.fire("light",0)}catch(e){}
 try{fcLeave313()}catch(e){}
 try{FC313.tab="calc"}catch(e){}
 FC2UI.setTab("graph");
 try{fcSeg313()}catch(e){}
 fc2Pill364("graph")}}catch(e){}
