/* ===== v372 (2026-12-19): fill questions that leaned on the question before now stand alone; no late shift on Home =====
   docs/TODO.md (wording pass, open): "four fill stems lean on the previous question ('Same problem…', 'For that fit…')
   and can't stand alone without adding numbers", and "p1-tq-2 Q#3 uses g = 9.8 without saying so". A question can come
   up alone (mistakes review, practice), so each stem below now carries its own numbers. A scan of every question stem
   for the same lean found two more (numm-fin-8 Q#2, numm-fin-11 Q#5); the other "Same …" stems already restate
   their numbers. Same method as v365: wtx365() whole-string swaps (WTXMISS365 lists any that no longer match).
   p1-tq-2 is edited in place in phys/p1-tq.js ("Use g = 9.8 m/s²."). No st fields, no Firestore paths; no question
   added, removed or reordered; answers, tolerances, units and question types unchanged. */
try{FB.ver="b372"}catch(e){}
try{TF48.unshift({b:"b372",k:"st372",t:"Questions that said \"Same problem\" now give their numbers",c:"Open Numerical methods → Code: the shooting method and go to the questions. The launch-speed question should give g, T and the target itself, not say \"Same problem\". Same check in Backpropagation by hand (the ∂l/∂w questions list x, y, w and b)."})}catch(e){}
/* WTX-BEGIN */
wtx365("numm-fin-2",[["Same problem. What launch speed makes the residual zero?", "No drag, x(T) = vT − gT²/2 with g = 9.81 m/s², T = 2 s, target 10 m. What launch speed v makes the residual zero?"]]);
wtx365("numm-fin-6",[["For that fit (a₀ = 1.167, a₁ = 1.5), what is r²?", "The least-squares line through (0, 1), (1, 3), (2, 4) is y = 1.167 + 1.5x. What is r²?"]]);
wtx365("numm-fin-7",[["Same model at x = 2, a₀ = 3, a₁ = 0.5: compute ∂ŷ/∂a₁.", "Gauss-Newton for ŷ = a₀(1 − e^(−a₁x)): compute Z entry ∂ŷ/∂a₁ at x = 2, a₀ = 3, a₁ = 0.5."]]);
wtx365("numm-fin-8",[["Same values. What is ∂l/∂w?", "m = tanh(wx + b), l = (m − y)², x = 0.1, y = 0.4, w = 0.2, b = 0.3. What is ∂l/∂w?"], ["Same tanh neuron and squared loss, new point: x = 0.5, y = 0, w = 1, b = 0. What is ∂l/∂w?", "m = tanh(wx + b), l = (m − y)², x = 0.5, y = 0, w = 1, b = 0. What is ∂l/∂w?"]]);
wtx365("numm-fin-9",[["Continue the secant method on the same function: find the next point from 2 and 0.5 (f(0.5) = −1.5).", "Secant on f(x) = 2x² − 2: the last two points are 2 and 0.5, with f(2) = 6 and f(0.5) = −1.5. What is the next point?"]]);
wtx365("numm-fin-11",[["Same run. What is the approximate percent relative error εa after the second iteration?", "Newton on f(x) = x³ − 2 from x0 = 2 gives x1 = 1.5 and x2 = 1.296. What is the approximate percent relative error εa after the second iteration?"]]);
/* WTX-END */
/* 2. An in-place redraw has no entrance motion. Seth (PHONE_TESTS, build 48): "Home shows, then the lesson chips shift
   up a beat later; want them to start and stay up". b350 and b353 fixed the return-to-Home paint itself. What was left:
   coming back to the app also runs pull28 (index.html), and when the cloud copy differs it calls rerender(), which
   builds a new .screen that replays the 280 ms "rise" (8 px up, fade from 0). Measured headless: chips at 539 px, then
   547 px at opacity 0 about 50 ms later, easing back. rerender() redraws the screen you are already on (also after an
   entitlement or tester-access change: v291, v270), so the same view before and after gets no entrance. Tab taps call
   learn()/lab() directly and keep their rise. Same technique as v350's goHome347. No st fields, nothing saved. */
try{const _rr372=rerender;rerender=function(){
 const had=!!document.querySelector(".screen"),v=view;
 const r=_rr372.apply(this,arguments);
 try{if(had&&view==v)document.querySelectorAll(".screen").forEach(e=>{e.style.animation="none"})}catch(e){}
 return r}}catch(e){}
