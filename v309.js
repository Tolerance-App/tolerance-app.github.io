/* ===== v309 (2026-12-09): Field calc Recent runs oldest at the top, newest just above the keypad =====
   Seth (2026-12-08, docs/PHONE_TESTS.md "Saved for later"): "Calculator Recent runs the other way: newest entry sits
   just above the keypad, and you scroll up for older ones (like a TI-84)."
   1. Display only. CALC.hist (tol_fc276) and the recent equations (tol_fc64) keep their stored order and format. After
      v276's fcList276 draws the rows (newest first), the rows are reversed in the DOM, so each row keeps its own data-k /
      fcUseE276(k) / fcUseO276(k) / fcOpen64(i) index: tap-to-reuse and swipe-left-to-delete still hit the right entry.
   2. The list starts scrolled to the newest. A few rows sit at the bottom, against the keypad (margin-top:auto on the
      first row; the scroll area stays a normal scrolling box). When a row is swiped away the view keeps its distance
      from the bottom instead of jumping. fcFit276 (which resizes the list) keeps a list that was at the bottom there.
   Work it out "converted" banner (same request): already gone since b300 (v300 section 2 drops every
   "<n> <unit> -> <n> <unit>" toast from toast48/toast172; the conversion itself is untouched). Nothing changed here;
   re-checked in b309. */
try{FB.ver="b309"}catch(e){}
try{NEWS.unshift({d:"2026-12-09",t:["Field calc: Recent now lists the newest calculation just above the keypad, and you scroll up for older ones."]})}catch(e){}
try{TF48.unshift(
 {b:"b309",k:"rec309",t:"Calculator Recent: newest at the bottom",c:"Field calc: do 1+1 =, 2+2 =, 3+3 =, 4+4 =, 5+5 =. Recent lists 5+5 just above the keypad, with older ones above it (scroll up). Tap an older line: that exact line comes back in the entry. Swipe one left: that line goes away and Undo brings it back in place.",go:["field"]})}catch(e){}

(function(){
const css=document.createElement("style");css.id="css309";
css.textContent=`.fc276 .fcr276>.fcrow276:first-child,.fc276 .fcr276>.fceq276:first-child{margin-top:auto}
.fc276 .fcr276:has(>.fcrow276),.fc276 .fcr276:has(>.fceq276){display:flex;flex-direction:column}
.fc276 .fcr276>.fcrow276,.fc276 .fcr276>.fceq276{flex:none}`;
document.head.appendChild(css);
const atEnd=r=>r.scrollHeight-r.scrollTop-r.clientHeight<4;
try{const _fl309=fcList276;fcList276=function(){
 const r=document.getElementById("fcr276");let keep=null;
 try{if(r&&Date.now()-(FC276.swt||0)<400)keep=r.scrollHeight-r.scrollTop}catch(e){}
 const x=_fl309.apply(this,arguments);
 try{const r2=document.getElementById("fcr276");if(r2&&!FC276.parked&&r2.firstElementChild&&(r2.firstElementChild.classList.contains("fcrow276")||r2.firstElementChild.classList.contains("fceq276"))){
  const k=[...r2.children].reverse();k.forEach(c=>r2.appendChild(c));
  r2.scrollTop=keep!=null?Math.max(0,r2.scrollHeight-keep):r2.scrollHeight}}catch(e){}
 return x}}catch(e){}
try{const _ff309=fcFit276;fcFit276=function(){
 const r=document.getElementById("fcr276");let end=false;try{end=!!r&&atEnd(r)}catch(e){}
 const x=_ff309.apply(this,arguments);
 try{if(end&&r&&r.isConnected)r.scrollTop=r.scrollHeight}catch(e){}
 return x}}catch(e){}
})();
