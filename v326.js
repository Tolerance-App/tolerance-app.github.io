/* ===== v326 (2026-12-10): Field calc solves land in the calculator, Field calc opens at full size, a round Learn bubble =====
   Three bugs Seth reported on his iPhone.
   1. "When I tap Solve the answer goes into the box, not into the Field calculator." Field calc → Equations → an equation →
      Use in calculator → Solve wrote the result only into the solver's empty box and a "Yours" chip; the Field calculator
      (its entry line and Recent) never saw it. Now, when the solve happens on Field calc's own Equations page (v313 one
      screen, v321 fold, and the desktop window), a successful Solve switches to the Calculator tab with the answer in the
      entry line (with its unit when the calculator understands it, e.g. 12.5 m/s; otherwise the plain number) and adds it
      to Recent, labelled with the equation and the variable for this session, so you can keep calculating with it.
      The solver keeps the answer: tapping Equations straight after brings back the same solver with the answer in its
      box (Close there goes to the equation list). A failed solve ("Leave exactly one box empty", "No value fits") stays
      in the solver as before. Work it out inside a lesson question is untouched (view is not Field calc there).
   2. "Field calc appears small, then after half a second expands to fill the screen." Cause: every screen enters with
      the `rise` animation (index.html: opacity 0 + translateY(8px), 280 ms). fcFit276 sizes the calculator at the first
      animation frame from getBoundingClientRect().top, which includes that 8 px slide, so the calculator was fitted 8 px
      too short; the second fit (setTimeout 350 ms in v276) then grew Recent and dropped the keypad by 8 px after the
      screen had settled. Measured headless at 390 x 844 (also at 4x CPU throttle): height 748 → 756 px at 400-460 ms.
      The Field calc screen now enters with a fade only (same 280 ms), so the first fit is the final one.
   3. Learn: scrolled away from your lesson, the tab island shrinks to the active Learn tab (v254 nmin254). It was 46 px
      wide and 52 px tall (a squeezed upright capsule) in a 60 x 62 island. It is now a round 52 px bubble in a round
      62 px island (the zero-width hidden tabs no longer add their gaps), icon 26 x 28 as everywhere, colours unchanged.
      The Continue pill beside it: a long lesson name ran past the pill's right edge at 375 px (its text box did not
      shrink, so v254's ellipsis never applied); it now ends in "…" inside the pill.
   No st fields, nothing stored. */
try{FB.ver="b326"}catch(e){}
try{NEWS.unshift({d:"2026-12-10",t:[
 "Field calc: Solve on an equation puts the answer on the Calculator tab, in the entry line and in Recent, so you can keep calculating with it. Tap Equations to go back to the solver.",
 "Field calc opens at its full size straight away.",
 "The Learn button that stays when you scroll away from your lesson is round again."]})}catch(e){}
try{[{b:"b326",k:"fs326",t:"Solve sends the answer to the calculator",c:"Field calc → Equations → Ohm's law → Use in calculator. I = 2, R = 5, Solve: the Calculator tab opens with 10 in the entry line and in Recent. Type × 3 = gives 30. Tap Equations: the solver is back with V = 10."},
 {b:"b326",k:"fo326",t:"Field calc opens at full size",c:"From Learn tap the round calculator button: the keypad and Recent appear in their final place, nothing grows after the screen appears."},
 {b:"b326",k:"lb326",t:"Round Learn bubble",c:"On Learn, scroll up away from your current lesson: the Learn button on the left is a round bubble (icon not squashed) next to the Continue pill."}].forEach(e=>TF48.unshift(e))}catch(e){}

/* ---- 1. a Field calc solve lands on the Calculator tab ---- */
const FC326={sv:null};
/* the solve is Field calc's own: the tools page/window on the Field calc screen, its solver tab, no lesson question */
function fcSolveHere326(){try{return view=="field"&&TT=="calc"&&!!CALC.sv&&!trayQ()&&!!document.querySelector("#scrim #tbody")}catch(e){return false}}
/* "12.5 m/s" when the calculator reads the unit as written, else the plain number */
function fcAnsExpr326(v,u){try{u=String(u||"").trim();if(!u||/[%,=]/.test(u)||!/^[A-Za-zµμΩ°²³⁴\/^ ·]+$/.test(u))return v;
 const ex=v+" "+u,o=String(calcEval(ex));return /[A-Za-z]/.test(o)&&o.indexOf(v+" ")==0?ex:v}catch(e){return v}}
function fcSend326(p){const sv=CALC.sv;if(!sv||sv.f!=p.f)return;const v=String(sv.vals[p.unk]||"").trim(),n=svNum(v);
 if(!v||n===null||!isFinite(n))return;
 let u=null;try{u=svUnit71(p.k)}catch(e){}
 try{fcMath276(true)}catch(e){}
 const ex=fcAnsExpr326(v,u);
 FC326.sv=sv;
 try{if(!fcEmb313())closeSheet(true)}catch(e){}           /* desktop: the tools window closes over the calculator */
 fcTab313("calc");
 if(!fcIn276())return;
 const before=CALC.hist[CALC.hist.length-1];
 fcPut276(ex,true);calcRun();
 try{const h=CALC.hist[CALC.hist.length-1];if(h&&h!==before&&!h.err){let nm=p.f;try{nm=fcName64(p.f)}catch(e){}h.lab326=nm+": "+p.unk;fcList276(true)}}catch(e){}}
try{const _ss326=svSolve;svSolve=function(){let pre=null;
 try{if(fcSolveHere326()){const sv=CALC.sv,syms=svSyms(EQX[sv.f]),e=syms.filter(s=>!String(sv.vals[s]||"").trim());
   if(e.length==1)pre={f:sv.f,unk:e[0],k:syms.indexOf(e[0])}}}catch(e){}
 const r=_ss326.apply(this,arguments);
 try{if(pre)fcSend326(pre)}catch(e){}return r}}catch(e){}
/* Recent names the solved variable (this session; the saved row is the plain number) */
try{const _fr326=fcRows276;fcRows276=function(){let h=_fr326.apply(this,arguments);try{CALC.hist.forEach((r,k)=>{if(!r||!r.lab326)return;
  const a=`data-k="${k}"><button class="fce276" onclick="fcUseE276(${k})" aria-label="Edit ${esc(r.e)}">`,i=h.indexOf(a);if(i<0)return;
  const j=i+a.length,t=esc(r.e)+"</button>";if(h.slice(j,j+t.length)===t)h=h.slice(0,j)+esc(r.lab326)+"</button>"+h.slice(j+t.length)})}catch(e){}return h}}catch(e){}
/* Equations right after a solve: the same solver, answer in its box */
try{const _ft326=fcTab313;fcTab313=function(k){try{if(k=="eq"&&view=="field"&&CALC.sv&&FC326.sv===CALC.sv&&EQX[CALC.sv.f]&&!fcEmb313()){
   try{HAP266.fire("light",0)}catch(e){}FC313.back="eq";fcTool276("calc");if(fcEmb313()||document.querySelector("#scrim #tbody"))return}}catch(e){}
 return _ft326.apply(this,arguments)}}catch(e){}

/* ---- 2 and 3: CSS ---- */
try{const s=document.createElement("style");s.id="css326";s.textContent=`
@keyframes fade326{from{opacity:0}}
.screen:has(#fc276){animation-name:fade326}
@media (max-width:959px){
body.n254.nmin254 .isl254{gap:0;border-radius:999px}
body.n254.nmin254 .isl254 .tab.on{width:52px;height:52px;min-width:52px;max-width:52px;padding:0;border-radius:50%;justify-content:center;align-items:center;flex:none}
body.n254.nmin254 .isl254 .tab.on>svg{flex:none}
.cnt254>span{flex:1 1 auto;min-width:0;overflow:hidden}
.cnt254>span>b{display:block}
}`;document.head.appendChild(s)}catch(e){}
