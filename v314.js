/* ===== v314 (2026-12-09): "Test recent fixes" in the iOS app, for owner access only =====
   Seth: "If it's something that shows up when I give you my device ID for free access, let me know, and I think
   that's what I would like." v219 (App Store cleanup) hides the v48 checklist in the app: CSS hides #tf48row, its
   settings wrapper removes the row, and tfSheet48 / tap49 are empty functions.
   In the app only (APP.native), and only while own297() is true (server-confirmed owners/{uid} doc AND the v298
   owner switch On):
   1. Settings > Developer shows the same "Test recent fixes" row as the website (same text, same place: section "a"
      of v269's Developer page). Its id is tf314row, not tf48row, so v219's hide/remove rules stay as they are.
   2. tfSheet48 opens the real checklist again. v219 replaced it and no layer kept the original, so its body is
      re-created here from v48 (same markup) on top of v48's helpers that are still intact (TF48, tfDone48,
      tfTick48, tfGo48 with v56's wrapper). tfGo48 still sets SS.logged34, so test sessions write no lesson stats.
      For anyone else in the app it does nothing, exactly like v219.
   3. Live: ownCheck297 re-renders Settings when the server answer changes access, and ownSet298 re-renders on the
      switch, so the row appears or goes away while Settings is open. No row is ever drawn while own297() is false.
   Unchanged: the 7-tap unlock (tap49) and #fixes / tol_tf48on stay off in the app for everyone, owner included.
   The website is untouched (nothing below runs unless APP.native). Nothing is written to st. */
try{FB.ver="b314"}catch(e){}

const tfApp314=()=>{try{return !!(window.APP&&APP.native)&&typeof own297=="function"&&own297()}catch(e){return false}};

if(window.APP&&APP.native){
/* ---- 2. the sheet: v48's tfSheet48, gated on owner access ---- */
try{tfSheet48=function(){if(!tfApp314())return;const d=tfDone48(),left=TF48.filter(x=>!d[x.k]).length;let h="",lastB="";
 TF48.forEach((it,i)=>{if(it.b!==lastB){h+=`${lastB?"</div>":""}<p class="gl">${esc(it.b)}</p><div class="group">`;lastB=it.b}
  const ok=!!d[it.k];
  h+=`<div class="row tf48${ok?" ok48":""}"><button class="tk48" onclick="tfTick48('${it.k}',this)" aria-pressed="${ok}" aria-label="${ok?"Mark not checked":"Mark checked"}: ${esc(it.t)}">${ok?IC.check:""}</button><span class="grow"><b>${esc(it.t)}</b><small>${esc(it.c)}</small></span><button class="op48" onclick="tfGo48(${i})">Open</button></div>`});
 const html=`<p class="kick blue">Only on your devices</p><h2 class="sht">Test recent fixes</h2><p class="body"><span id="tf48left">${left?left+" of "+TF48.length+" still to check.":"All checked."}</span> Ticks are saved on this device.</p>${h}</div>`;
 sheet(html,"var(--blue)")}}catch(e){}

/* ---- 1. the Settings row ---- */
try{const _set314=settings;settings=function(){const r=_set314.apply(this,arguments);try{
 if(view!="settings"||!tfApp314()||document.getElementById("tf314row"))return r;
 const d=tfDone48(),left=TF48.filter(x=>!d[x.k]).length,w=document.createElement("div");
 w.innerHTML=`<div class="group" id="tf314row"><button class="row" onclick="tfSheet48()"><span><b>Test recent fixes</b><small>${left?left+" lesson and model fixes to check":"All checked"} · only on your devices</small></span>${IC.chevR}</button></div>`;
 const g=w.firstElementChild;
 if(window.SET269&&typeof SET269.add=="function")SET269.add("dev",g,{sec:"a"});
 else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}}catch(e){}return r}}catch(e){}
}

try{TF48.unshift({b:"b314",k:"tfapp314",t:"Test recent fixes in the iOS app",c:"In the app with owner access On: Settings › Developer shows this list. Settings › Account › Owner access Off: it disappears. On again: it's back.",go:["settings"]})}catch(e){}
