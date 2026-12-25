/* ===== v298 (2026-12-08): owner access On/Off switch (docs/OWNER_ACCESS.md) =====
   Seth: "Can I turn it on and off on my phone to see what others see? and then everything?"
   1. The Settings row "Owner access" (v297) becomes a switch. Off = this device behaves like everyone else: paywall,
      lesson order, locked labs and reviews. On = full owner access again.
   2. The row still shows only when the server says this device is an owner (ownReal298 = v297's own297, unchanged).
      Off is stored in localStorage "tol_own298off" keyed by uid, never in st (not synced, exported or imported).
      Off can only remove access; turning it back On still needs the owners/{uid} doc, so it opens no new way in.
   3. Switching never touches progress: lessons finished while On stay done and open (open176 keeps isDone open). */
try{FB.ver="b298"}catch(e){}

const OFF298={K:"tol_own298off"};
const ownReal298=own297;
function off298(){try{const u=uid270();return !!u&&localStorage.getItem(OFF298.K)===u}catch(e){return false}}
try{own297=function(){return ownReal298.apply(this,arguments)&&!off298()}}catch(e){}

function ownSet298(on){try{if(!ownReal298())return;const u=uid270();if(!u)return;
 if(on)localStorage.removeItem(OFF298.K);else localStorage.setItem(OFF298.K,u)}catch(e){}
 try{toast48(on?"Everything is open again.":"Now you see what everyone else sees.")}catch(e){}
 try{if(typeof report270=="function")report270()}catch(e){}
 try{rerender()}catch(e){}}

/* the row: shown only to a server-confirmed owner, with an On/Off pill (two-state setting = toggle) */
try{row297=function(){if(!ownReal298())return "";const on=!off298();
 return `<button type="button" class="row" id="own297" onclick="ownSet298(${on?0:1})" aria-label="Owner access, ${on?"on":"off"}. Tap to turn ${on?"off":"on"}."><span><b>Owner access</b><small style="display:block;color:var(--mu)">${on?"Everything open":"Seeing what everyone else sees"}</small></span><span class="val">${on?"On":"Off"}</span></button>`}}catch(e){}
try{ownRow297=function(){try{if(!ownReal298()||document.getElementById("own297")||view!="settings")return;
 const a=document.getElementById("tst270")||document.getElementById("rsrow27")||document.getElementById("gsrow66");
 if(a){(a.closest(".group")||a.parentElement).insertAdjacentHTML("beforeend",row297());return}
 const g=document.querySelector(".pad .group");if(g)g.insertAdjacentHTML("beforeend",row297())}catch(e){}}}catch(e){}
try{(window.SETTINGS_ROWS||[]).forEach(r=>{if(r&&r.id=="own297"){r.html=row297;r.place=ownRow297}})}catch(e){}
