
/* ===== v324 (2026-12-10): 3D demo pictures (d3/), for Seth's own testing only =====
   docs/D3.md. Nobody else sees any of it. Two ways in, both off for everyone else:
   1. Website / dev: the inline loader in index.html (flag ?flag=d3, "d3" in tol_f239, or a local dev host). This build adds the
      "3D demo pictures" row to the admin Try new features list (v239 F239, same pattern as v254 / v321). The loader never
      runs inside the iOS app (it checks window.Capacitor).
   2. iOS app, owner only: while own297() is true (server-confirmed owners/{uid} doc AND the v298 switch On; docs/OWNER_ACCESS.md)
      and the "3D demos (preview)" switch below is On (default On), the d3/*.js scripts are injected one after another and the
      converted demos swap in (K3.set). Late is fine: kit.js swaps DEMOS[id] at load, and every demo is looked up by id when a
      screen draws, so the screen is re-rendered once. Owner access lost or the switch Off: K3.set(false) puts the 2D demos back
      at once (the scripts stay in memory until the next launch, but nothing uses them). Not an owner, a lost doc, App Review
      accounts: no d3 request is ever made. The files ship inside the app bundle (tools/build_app.py) but nothing loads them.
   Settings > Developer (app, owner only): "3D demos (preview)" Off / On. Stored in localStorage tol_d3off324 = "1" (this
   device only, never in st, never synced). No st fields. */
try{FB.ver="b324"}catch(e){}
try{if(typeof F239!="undefined"&&!F239.includes("d3"))F239.push("d3")}catch(e){}

/* ---- web: admin Try new features row ---- */
try{const _set324=settings;settings=function(){const r=_set324.apply(this,arguments);
 try{const g=$("#f239");if(g&&!g.querySelector('[data-f="d3"]')){const on=fOn239("d3");
  g.insertAdjacentHTML("beforeend",`<div class="row" style="display:block"><span><b>3D demo pictures</b><small>Lab and lesson demos draw as 3D scenes · takes effect after a reload · only on your devices</small></span><div class="anc175 f239" data-f="d3"><button data-on="0" aria-pressed="${!on}" onclick="fSet239('d3',false)">Off</button><button data-on="1" aria-pressed="${on}" onclick="fSet239('d3',true)">On</button></div></div>`)}}catch(e){}
 return r}}catch(e){}

/* ---- iOS app, owner only ---- */
const D3A324=(()=>{try{return !!(window.APP&&APP.native)}catch(e){return false}})();
const d3Off324=()=>{try{return localStorage.getItem("tol_d3off324")=="1"}catch(e){return false}};
const d3Want324=()=>{try{return D3A324&&typeof own297=="function"&&own297()&&!d3Off324()}catch(e){return false}};
const D3S324={st:0,files:["kit","demos-basics","demos-statics","demos-mom","demos-phys-motion","demos-phys-forces","demos-torque","demos-mech","demos-calc","demos-aero-mfg","demos-statics2","demos-mom2","demos-mech2","demos-phys2","show-collide","show-spin","show-chaos"],on:false};
function d3Redraw324(){try{if(SS&&SS.qs)return;if(view=="lab"||view=="labdemo"||view=="lesson"||view=="settings")rerender()}catch(e){}}
function d3Load324(){if(D3S324.st)return;D3S324.st=1;window.D3APP=1;
 const next=i=>{if(i>=D3S324.files.length){D3S324.st=2;sync324();return}
  if(document.querySelector('script[src="d3/'+D3S324.files[i]+'.js"]'))return next(i+1);   /* b350: already injected by v330 */
  const s=document.createElement("script");s.src="d3/"+D3S324.files[i]+".js";s.async=false;s.onload=()=>next(i+1);
  s.onerror=()=>{D3S324.st=0;try{console.warn("d3 load failed: "+D3S324.files[i])}catch(e){}};document.head.appendChild(s)};next(0)}
function sync324(){try{if(!D3A324)return;const w=d3Want324();
 if(w&&!D3S324.st){d3Load324();return}
 if(D3S324.st==2&&typeof K3=="object"&&K3.set&&w!==D3S324.on){K3.set(w);D3S324.on=w;d3Redraw324()}
 else if(D3S324.st==2&&w&&!D3S324.on&&typeof K3=="object"&&K3.set){K3.set(true);D3S324.on=true;d3Redraw324()}}catch(e){}}
function d3Set324(on){try{if(on)localStorage.removeItem("tol_d3off324");else localStorage.setItem("tol_d3off324","1")}catch(e){}
 sync324();try{if(view=="settings")rerender()}catch(e){}}
if(D3A324){
 try{setInterval(sync324,2500)}catch(e){}
 try{setTimeout(sync324,300)}catch(e){}
 /* Settings > Developer row, only while d3 is allowed for this owner (owner doc + switch On of v298) */
 try{const _setA324=settings;settings=function(){const r=_setA324.apply(this,arguments);try{
  if(view!="settings"||typeof own297!="function"||!own297()||document.getElementById("d3row324"))return r;
  const on=!d3Off324(),w=document.createElement("div");
  w.innerHTML=`<div class="group" id="d3row324"><div class="row" style="display:block"><span><b>3D demos (preview)</b><small>Lab and lesson demos draw as 3D scenes · only on your devices</small></span><div class="anc175"><button data-on="0" aria-pressed="${!on}" onclick="d3Set324(0)">Off</button><button data-on="1" aria-pressed="${on}" onclick="d3Set324(1)">On</button></div></div></div>`;
  const g=w.firstElementChild;
  if(window.SET269&&typeof SET269.add=="function")SET269.add("dev",g,{sec:"a"});
  else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}}catch(e){}return r}}catch(e){}
}
