/* ===== v363 (2026-12-18): the new Field calc screen behind a gate; the old Equations tab opens at once with one buzz =====
   docs/FIELD_CALC_BUILD_BRIEF.md (look and behaviour), docs/FIELD_CALC_API.md (calc/core.js + calc/keys.js).
   Everyone: calc/eqfix.js (loaded right after this file) makes the old Equations tab draw at once and buzz once.
   Gate: window.FC2on() (calc/ui.js) is true only in the Tol Beta iOS build (window.TOL_BETA) or with localStorage
   tol_fc2on = "1" (Settings → Developer → New Field calc, owners only). Gate off: every wrapper below calls straight through.
   Gate on, Field calc (view "field"):
   1. field() still draws the old screen first (so v313's tab strip, v321/v341's fold and orb, v284's DEG all run as they
      do), then the old Calculator parts (title row, entry, Recent, keypad) are taken out and calc/ui.js mounts the new
      Calculator / Units screen in #fc276. fcFit276 becomes the new screen's fit (v321's refit and resize reach it).
   2. The island tabs: Calc and Units switch inside the new screen; Equations mounts calc/eqtab.js (CalcEqTab) and
      picking an equation opens the old solver page; Graph opens the old Graph page. fcCur313 answers for the new tabs so
      the island shows the right one. Closing the solver goes back to the Equations list.
   3. A Solve on Field calc's own solver (v326) lands as a Result row tagged Solve and becomes Ans.
   4. Leaving (any other screen) unmounts it; coming back restores the same tab and line (the core keeps the draft).
   5. Rotating to 960 px and wider while folded: the docked tab strip and the orb's back icon are hidden in the side rail
      (plan finding L1).
   6. Settings → Developer: "New Field calc" Off / On (owners only, while own297() is true).
   No st fields, no Firestore paths; the new screen stores tol_fc2 on this device only (old tol_fc276 / tol_fc64 untouched). */
try{FB.ver="b363"}catch(e){}
try{NEWS.unshift({d:"2026-12-18",t:["Field calc: the Equations tab opens straight away and buzzes once."]})}catch(e){}
try{TF48.unshift({b:"b363",k:"fc2363",t:"New Field calc (owner switch)",c:"Settings → Developer → New Field calc: On. Open Field calc from the orb. Check: 6 × 6 keys with sin/cos/tan along the top, ⌫ and = two wide; 2nd turns orange and the nine keys grow their orange label (sin⁻¹, x³, eˣ …), the rest dim; DEG chip bottom left of the display re-works sin(30); = then × starts Ans×; hold ⌫ clears with Undo; tap the line to place the cursor; hold an answer for 12 digits and Copy; swipe a history row left. Units tab: 60, mi/h, m/s, kn, Clear units. Equations and Graph tabs open as before. Leave to Learn and come back: same tab and line.",go:["field"]})}catch(e){}

const fc2Live363=()=>{try{return typeof FC2UI=="object"&&FC2UI.on()}catch(e){return false}};
const fc2Up363=()=>{try{return typeof FC2UI=="object"&&FC2UI.mounted()}catch(e){return false}};
const OLD363=".fch276,.fcent276,.fcrh276,.fcr276,.fckb276,#fcu313";

/* ---- 1. the screen ---- */
function fc2Mount363(){const host=document.getElementById("fc276");if(!host||view!="field")return;
 host.querySelectorAll(":scope>"+OLD363.split(",").join(",:scope>")).forEach(n=>n.remove());
 host.classList.remove("u313","tight276","scroll276","norec313");
 FC2UI.mount(host);
 if(FC2UI.tab()=="graph"){const G=window.HAP266,f=G&&G.fire;if(f)G.fire=()=>false;   /* coming back to Graph: no extra buzz */
  try{fcTab313("graph")}catch(e){}finally{if(f)G.fire=f}}
 try{fcSeg313()}catch(e){}}
try{const _fd363=field;field=function(){
 if(!fc2Live363()){document.body.classList.remove("fc2on363");return _fd363.apply(this,arguments)}
 document.body.classList.add("fc2on363");
 const r=_fd363.apply(this,arguments);
 try{fc2Mount363()}catch(e){try{console.warn("fc2 mount",e)}catch(x){}}
 return r}}catch(e){}
/* the old first-visit tour points at the old entry box */
try{const _tr363=tour178;tour178=function(k){if(k=="field"&&fc2Live363())return;return _tr363.apply(this,arguments)}}catch(e){}
try{const _ff363=fcFit276;fcFit276=function(){if(view=="field"&&fc2Up363()){FC2UI.fit();return}return _ff363.apply(this,arguments)}}catch(e){}
/* any other screen: unmount (field() itself draws through shell, then mounts again) */
try{const _sh363=shell;shell=function(){try{if(fc2Up363())FC2UI.unmount()}catch(e){}return _sh363.apply(this,arguments)}}catch(e){}
try{const _br363=bare;bare=function(){try{if(fc2Up363())FC2UI.unmount()}catch(e){}return _br363.apply(this,arguments)}}catch(e){}

/* ---- 2. tabs ---- */
try{const _fc363=fcCur313;fcCur313=function(){if(fc2Up363()&&!fcEmb313()){const t=FC2UI.tab();return t=="graph"?"calc":t}return _fc363.apply(this,arguments)}}catch(e){}
try{const _ft363=fcTab313;fcTab313=function(k){
 if(view!="field"||!fc2Up363())return _ft363.apply(this,arguments);
 if(k=="graph"||k=="help"||(k=="eq"&&!window.CalcEqTab)){FC2UI.setTab(k=="help"?FC2UI.tab():k);return _ft363.apply(this,arguments)}  /* old pages, old haptic */
 try{HAP266.fire("light",0)}catch(e){}
 try{fcLeave313()}catch(e){}
 FC313.tab=k=="units"?"units":"calc";
 FC2UI.setTab(k);
 try{fcSeg313()}catch(e){}}}catch(e){}
/* the solver closed: back to the Equations list it was opened from */
try{const _sg363=fcSolverGone313;fcSolverGone313=function(){
 if(!fc2Up363())return _sg363.apply(this,arguments);
 try{if(!fcEmb313()||TT!="calc"||CALC.sv)return;fcTab313(FC2UI.tab()=="eq"?"eq":"calc")}catch(e){}}}catch(e){}

/* ---- 3. a Field calc solve lands as a Solve row ---- */
try{const _sd363=fcSend326;fcSend326=function(p){
 if(!fc2Up363())return _sd363.apply(this,arguments);
 try{const sv=CALC.sv;if(!sv||sv.f!=p.f)return;const v=String(sv.vals[p.unk]||"").trim(),n=svNum(v);if(!v||n===null||!isFinite(n))return;
  let u=null;try{u=svUnit71(p.k)}catch(e){}
  let nm=p.f;try{nm=fcName64(p.f)}catch(e){}
  const e=(nm+": "+p.f).length<=30?nm+": "+p.f:nm+": "+p.unk;
  fcTab313("calc");
  FC2UI.addSolve(u?{e,n,u:String(u).trim()}:{e,n})}catch(e){}}}catch(e){}

/* ---- 6. Settings → Developer, owners only ---- */
function fc2Set363(on){try{if(on)localStorage.setItem("tol_fc2on","1");else localStorage.removeItem("tol_fc2on")}catch(e){}
 try{document.querySelectorAll("#fc2row363 button").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.on=="1")==!!on)))}catch(e){}}
try{const _set363=settings;settings=function(){const r=_set363.apply(this,arguments);try{
 if(view!="settings"||typeof own297!="function"||!own297()||document.getElementById("fc2row363"))return r;
 const on=(()=>{try{return localStorage.getItem("tol_fc2on")==="1"}catch(e){return false}})(),w=document.createElement("div");
 w.innerHTML=`<div class="group" id="fc2row363"><div class="row" style="display:block"><span><b>New Field calc</b><small>The rebuilt calculator and Units tab (b363) · only on this device</small></span><div class="anc175"><button data-on="0" aria-pressed="${!on}" onclick="fc2Set363(0)">Off</button><button data-on="1" aria-pressed="${on}" onclick="fc2Set363(1)">On</button></div></div></div>`;
 const g=w.firstElementChild;
 if(window.SET269&&typeof SET269.add=="function")SET269.add("dev",g,{sec:"a"});
 else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}}catch(e){}return r}}catch(e){}
