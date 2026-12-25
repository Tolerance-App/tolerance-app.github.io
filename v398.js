/* ===== v398 (2026-12-22): the lesson's Work it out calculator, from two playtests of release b389 =====
   (The rest of b398 is in calc/ itself: carried values with a visible ×, equation boxes you tap to replace, units on
   equation answers, the Graph's first window. See docs/REFERENCE.md "b398 decisions".)
   1. A Close button (X, 44 px) at the top right of the Work it out sheet (new calculator only: the grab row grows 19 → 30 px
      and the button's 44 px reaches up to the sheet's top edge, so the sheet's content loses only 11 px). Before, the sheet had only its grab bar
      (pull down) and a tap above it; a first-year on a phone saw no way out, and the lesson's own X behind the scrim
      ends the lesson.
   2. Given chips go in as the number a learner expects: in the unit the question's answer uses, as a plain decimal
      ("0.35", not "350×10^−3"), when the chip's unit and the answer's unit are the same kind (both lengths, say) and
      every Given chip with a unit is that kind too, and the plain number has 6 or fewer significant characters.
      Nothing else changes: the result then is already in the answer's unit, so v97's SI step has nothing to undo.
      A chip that still goes in as SI (other kinds mixed in) is written plain too when it is that short ("2000" for
      2 kN), and that plain text joins v97's SI list so the answer still comes back in the answer's unit.
   3. A Yours chip tapped onto an empty line (or after a result) is a pick: the answer box takes that value at once, the
      way = on a bare number already does (v378 bare378). Before, the box kept the last sum (9.90454) while the line
      showed the picked 0.35. Ans off still keeps it out (ansCarry's own rule). Given chips never fill the box by
      themselves (that would hand over a conversion question's answer).
   Question keys, answers, tolerances and scoring are untouched. No st fields, no storage keys. */
(function(){
const up=()=>{try{return typeof wioUp376=="function"&&wioUp376()}catch(e){return false}};

/* ---- 1. Close ---- */
try{document.head.insertAdjacentHTML("beforeend",`<style id="css398">
#scrim .sheet.tools29>.grabzone.g398{position:relative;min-height:30px;padding-top:0;padding-bottom:0;display:flex;align-items:center;justify-content:center}
#scrim .sheet.tools29>.grabzone .x398{position:absolute;right:0;top:-7px;width:44px;height:44px;z-index:2;padding:0;border:0;border-radius:50%;background:transparent;
 color:var(--mu);display:grid;place-items:center;cursor:pointer;touch-action:manipulation}
#scrim .sheet.tools29>.grabzone .x398 svg{display:block;width:18px;height:18px}
#scrim .sheet.tools29>.grabzone .x398:active{background:var(--s3)}
</style>`)}catch(e){}
const XI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function closeBtn398(){try{const g=document.querySelector("#scrim .sheet.tools29>.grabzone");if(!g||g.querySelector(".x398")||!up())return;g.classList.add("g398");
 const b=document.createElement("button");b.type="button";b.className="x398";b.setAttribute("aria-label","Close");b.innerHTML=XI;
 b.addEventListener("pointerdown",e=>e.stopPropagation());b.addEventListener("click",e=>{e.stopPropagation();closeSheet()});g.appendChild(b)}catch(e){}}
try{const _t=tools;tools=function(){const r=_t.apply(this,arguments);closeBtn398();return r}}catch(e){}
try{const _tb=toolsBody;toolsBody=function(){const r=_tb.apply(this,arguments);closeBtn398();return r}}catch(e){}
window.closeBtn398=closeBtn398;

/* ---- 2. Given chips in the answer's unit ---- */
/* significant characters: from the first non-zero digit on ("0.35" → 2, "2000" → 4, "12.5" → 4) */
const sig=s=>{s=String(s).replace(/^-/,"");const m=/[1-9]/.exec(s);return m?s.length-m.index:1};
function plain398(n){if(!isFinite(n))return null;const p=String(Number(n.toPrecision(10)));return /e/i.test(p)||sig(p)>6||p.length>9?null:p}
const unitOf=c=>{const em=c.querySelector("em");return em?em.textContent.trim():""};
function inAnswerUnit398(c){try{
 if(!up()||(typeof CALC=="object"&&CALC.sv)||(typeof svIdx97=="function"&&svIdx97()>=0))return null;
 const x=trayQ(),U=typeof U97=="object"?U97:null;if(!x||x.t!="fill"||typeof x.a!="number"||!U)return null;
 const au=String(x.unit||"").trim(),u=unitOf(c),A=U[au],B=U[u];if(!A||!B||A[0]!=B[0])return null;
 const kinds=[...document.querySelectorAll("#tray .qchip:not(.res)")].map(unitOf).filter(Boolean);
 if(kinds.some(k=>!U[k]||U[k][0]!=A[0]))return null;
 const raw=Number(String(c.dataset.v).replace(/,/g,"").replace(/[−–]/g,"-"));if(!isFinite(raw))return null;
 return plain398(raw*B[1]/A[1])}catch(e){return null}}
window.inAnswerUnit398=inAnswerUnit398;
/* an SI paste in e-notation ("2e3"): plain when short, and still counted as SI */
try{const _qi=qIns;qIns=function(v){try{if(up()&&/^-?(\d+\.?\d*|\.\d+)e-?\d+$/i.test(String(v))){const T=siSet97(),p=plain398(Number(v));
 if(p&&T.has(String(v))){T.add(p);arguments[0]=p}}}catch(e){}return _qi.apply(this,arguments)}}catch(e){}

/* ---- 3. a Yours chip picked onto a fresh line goes to the answer box ---- */
function pick398(){try{if(!up())return;const v=FC2UI.core().view();if(typeof bare378=="function")bare378(v)}catch(e){}}
try{const _td=trayDraw;trayDraw=function(){const r=_td.apply(this,arguments);try{
 document.querySelectorAll("#tray .qchip").forEach(c=>{if(c.dataset.c398||c.dataset.v==null)return;c.dataset.c398=1;const prev=c.onclick,res=c.classList.contains("res");
  c.onclick=function(ev){
   if(!res){const p=inAnswerUnit398(c);if(p!=null){qIns(p);return}return prev?prev.call(this,ev):qIns(c.dataset.v)}
   let fresh=false;try{const s=up()&&FC2UI.core().view();fresh=!!s&&(s.state=="empty"||s.state=="result")}catch(e){}
   const out=prev?prev.call(this,ev):qIns(c.dataset.v);
   if(fresh)pick398();
   return out}})}catch(e){}return r}}catch(e){}
})();

/* ---------- release b398: the release line (moved from v396.js). Last layer of the release: FB.ver here, then
   rel389() (v389.js) makes one NEWS entry and one Test recent fixes list. */
try{FB.ver="b398"}catch(e){}try{rel389()}catch(e){}
