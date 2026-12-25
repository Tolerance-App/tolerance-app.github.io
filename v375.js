/* ===== v375 (2026-12-20): Graph Analyze (Tol Beta) =====
   Seth, 2026-12-20: "An expand button top right in the graph. It opens the graph to almost full screen and pulls up
   evaluate tools to help you. Like the ti84 has intersect and minimum and stuff. ... maybe it should be a different
   button to show you you can evaluate stuff instead of just saying expand. Also the evaluate screen needs to be clean
   and polished. Don't let stuff glitch through and make sure it works in other places?"
   The feature is calc/geval.js (loaded after calc/eqtab.js; it must stay the last wrapper of drawGraph): an "Analyze"
   pill on the plot, a near-full-screen layer, and Value, Zero, Min, Max, Intersect, Slope, Integral, Inflection.
   It works on the new Field calc Graph and on the Graph tab of the Work it out sheet. Gate: FC2on() (Tol Beta) until
   Seth has tried it on a phone; then open it by dropping gateOn() in calc/geval.js. Checks: tools/grapheval.py.
   This layer only carries the version and the test entries. No st fields, no Firestore paths. */
try{FB.ver="b375"}catch(e){}
try{TF48.unshift(
 {b:"b375",k:"ga375",t:"Graph: Analyze",c:"Field calc → Graph: type y = x^2-2 and a second line sin(x)×3, then tap Analyze (top right of the plot). Try Zero, Min, Intersect, Slope and Integral (drag the two handles). Nothing from the calculator should show through; Close and the back swipe return to the graph. Also in a lesson: Work it out → Graph.",go:["field"]})}catch(e){}
