/* ===== v242 (2026-12-06): slider haptics on the web, and the feel check (tools/feel.py, docs/FEEL.md) =====
   Seth: "Sliders should have very minor haptics while sliding."
   1. Dragging any input[type=range] gives one ~5 ms tick per step change, at most one per 60 ms.
      Web only (navigator.vibrate: Android Chrome and Firefox; iOS Safari has none).
      In the iOS app v228 already does the same through the Taptic Engine, so this layer does nothing there.
   2. Silent when st.haptics is false or reduced motion is on, and never for values set by code (only trusted input events). */
try{FB.ver="b242"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Sliders give a very light tick as they move (phones that support vibration)."]})}catch(e){}
(function(){
 if(window.APP&&APP.native)return;
 const S={at:0,last:new WeakMap()};
 const on=()=>{try{return navigator.vibrate&&st.haptics!==false&&!(typeof reduced=="function"&&reduced())}catch(e){return false}};
 const isR=t=>!!(t&&t.matches&&t.matches("input[type=range]"));
 document.addEventListener("pointerdown",e=>{if(isR(e.target))S.last.set(e.target,e.target.value)},true);
 document.addEventListener("input",e=>{try{const r=e.target;if(!isR(r))return;const v=r.value,p=S.last.get(r);S.last.set(r,v);
  if(p===undefined||v===p||!e.isTrusted||!on())return;
  const n=performance.now();if(n-S.at<60)return;S.at=n;navigator.vibrate(5)}catch(x){}},true);
})();
