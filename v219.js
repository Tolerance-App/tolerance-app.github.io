/* ===== v219 (2026-12-06): iOS app shell (docs/APP_LAYER_PLAN.md, Build A). Does nothing on the website. =====
   Everything here is gated by APP.native, true only inside the Capacitor wrapper in app/.
   1. APP object.           2. Paywall can never turn on remotely in the app.
   3. Store cleanup: no beta wording, admin unlocks, Home Screen guide, update checks, service worker, Google button.
   4. External links open in the in-app browser.   5. Fonts and math libraries come from vendor/ (tools/build_app.py).
   6. tol3 is mirrored to native Preferences, and restored if iOS purges the web view's storage.
   7. First open asks "Played Tolerance before?" (paste a progress code).   8. Status-bar strip.  */
try{FB.ver="b219"}catch(e){}

/* ---------- 1. APP ---------- */
window.APP=(()=>{let native=false,platform="web";try{const C=window.Capacitor;native=!!(C&&C.isNativePlatform&&C.isNativePlatform());if(native)platform=(C.getPlatform&&C.getPlatform())||"ios"}catch(e){}
 return {native,platform,iap:false/* v1.1 turns purchases on in a reviewed build, never remotely */}})();
const plug204=n=>{try{return (window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins[n])||null}catch(e){return null}};

if(APP.native){
try{document.documentElement.classList.add("app-native");document.body.classList.add("app-native")}catch(e){}

/* ---------- 2. paywall hard-off, no ?flag= ---------- */
try{const _flag204=FLAG;FLAG=function(name){if(name=="paywall"&&!APP.iap)return false;try{sessionStorage.removeItem("tol_flag")}catch(e){}return _flag204.apply(this,arguments)}}catch(e){}

/* ---------- 3. store cleanup ---------- */
try{document.head.insertAdjacentHTML("beforeend",`<style id="app204css">
.app-native #tf48row,.app-native #anc175,.app-native #uprow56,.app-native .hsgroup,.app-native #gsrow66,.app-native .fbskip{display:none!important}
.app-native body::before,body.app-native::before{content:"";position:fixed;left:0;right:0;top:0;height:env(safe-area-inset-top);background:var(--bg);z-index:65;pointer-events:none}
.app-native .topbar{background:var(--bg);-webkit-backdrop-filter:none;backdrop-filter:none}
</style>`)}catch(e){}
/* admin shortcuts (#fixes, 7 taps), Home Screen guide, Google sign-in, web updates: all off */
try{tap49=function(){}}catch(e){}
try{tfSheet48=function(){}}catch(e){}
try{hsDue=function(){return false};hsAsk=function(){};hsSheet=function(){}}catch(e){}
try{g66Sheet=function(){};g66Go=function(){}}catch(e){}
try{check42=async function(){}}catch(e){}
try{upFetch56=async function(){return null};upTap56=function(){}}catch(e){}
try{if(navigator.serviceWorker)navigator.serviceWorker.register=()=>Promise.resolve()}catch(e){}
/* no skipping: it was a tester tool */
try{fbSkip=function(){}}catch(e){}
/* beta question and beta news never pop up; the app's What's new starts clean */
try{FB.asked=1}catch(e){}
try{NEWS.splice(0,NEWS.length,{d:"Version 1.0",t:["Welcome to Tolerance: short daily lessons for engineers.","Lessons work offline."]})}catch(e){}
const kick204=t=>{const k=document.querySelector("#scrim .sheet .kick");if(k)k.textContent=t};
try{const _ns204=newsSheet;newsSheet=function(){const r=_ns204.apply(this,arguments);kick204("Tolerance");return r}}catch(e){}
try{const _fbs204=fbSheet;fbSheet=function(){const r=_fbs204.apply(this,arguments);kick204("Report a problem");return r}}catch(e){}
try{const _fby204=fbSync;fbSync=function(){const r=_fby204.apply(this,arguments);const p=document.querySelector("#fbgo .fine");if(p&&/beta/i.test(p.textContent))p.textContent="Couldn’t send it from here. Copy it and send it when you’re back online.";return r}}catch(e){}
try{const _fbd204=fbDone;fbDone=function(viaForm){const r=_fbd204.apply(this,arguments);try{const p=document.querySelector(".fbdone .body");if(p&&!viaForm)p.textContent="Your note was sent."}catch(e){}return r}}catch(e){}
try{const _wd204=whoDraw;whoDraw=function(first){const r=_wd204.apply(this,arguments);kick204("About you");const p=document.querySelector("#scrim .sheet .body");if(p)p.textContent="Pick all that fit. It helps us read your reports.";return r}}catch(e){}
try{const _set204=settings;settings=function(){const r=_set204.apply(this,arguments);try{
 document.querySelectorAll("#tf48row,#anc175,#uprow56,.hsgroup,#gsrow66").forEach(x=>x.remove());
 const fb=document.querySelector('.pad button.row[onclick="fbSheet()"]'),nw=document.querySelector('.pad button.row[onclick="newsSheet()"]');
 if(fb){const g=fb.closest(".group"),h=g&&g.previousElementSibling;if(h&&h.classList.contains("gl"))h.textContent="Help";fb.querySelector("b").textContent="Report a problem";fb.querySelector("small").textContent="A wrong answer, a confusing line, a bug or an idea. The flag on every screen does the same."}
 if(nw){nw.querySelector("small").textContent="Recent changes";const v=nw.querySelector(".val");if(v)v.textContent="1.0"}
}catch(e){}return r}}catch(e){}

/* ---------- 4. external links ---------- */
function open204(url){const B=plug204("Browser");try{if(B){B.open({url});return true}}catch(e){}return false}
document.addEventListener("click",e=>{try{const a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a||!/^https?:/i.test(a.getAttribute("href")))return;
 if(e.defaultPrevented)return;if(open204(a.href))e.preventDefault()}catch(x){}});

/* ---------- 5. bundled fonts and libraries ---------- */
try{document.querySelectorAll('link[href*="fonts.googleapis"],link[href*="fonts.gstatic"]').forEach(x=>x.remove())}catch(e){}
try{SRI137.math[0]="vendor/math.js";SRI137.kxjs[0]="vendor/katex/katex.min.js";SRI137.kxcss[0]="vendor/katex/katex.min.css";
 /* local files: tools/build_app.py checks them, and an integrity/CORS check can fail on the app's own scheme */
 sri137=function(){}}catch(e){}

/* ---------- 6. progress mirror ---------- */
const MIRKEY204="tol3_mirror";
const has204=o=>!!(o&&(o.placed||+o.xp>0||Object.keys(o.done||{}).length));
const MIR204={ready:false,t:0};
function mirror204(){try{if(!MIR204.ready||(typeof NET!="undefined"&&NET.dead136))return;const P=plug204("Preferences");if(!P)return;
 const raw=localStorage.getItem("tol3");if(!raw||!has204(JSON.parse(raw)))return;/* a blank copy never replaces the mirror */
 P.set({key:MIRKEY204,value:raw}).catch(()=>{})}catch(e){}}
const mirSoon204=()=>{clearTimeout(MIR204.t);MIR204.t=setTimeout(mirror204,300)};
try{const _nsv204=netSaved;netSaved=function(){mirSoon204();return _nsv204.apply(this,arguments)}}catch(e){}
try{const _al204=applyLocal28;applyLocal28=function(){const r=_al204.apply(this,arguments);mirSoon204();return r}}catch(e){}
document.addEventListener("visibilitychange",()=>{if(document.hidden)mirror204()});
/* deleting the account removes the mirror too, or the deleted progress would come back on the next start */
try{const _del204=del136Go;del136Go=async function(){await _del204.apply(this,arguments);
 try{if(!localStorage.getItem("tol3")||(typeof NET!="undefined"&&NET.dead136)){clearTimeout(MIR204.t);const P=plug204("Preferences");if(P)await P.remove({key:MIRKEY204})}}catch(e){}}}catch(e){}

const BLANK204=!has204(st);/* judged now, before the cloud copy can arrive */
window.MIRDONE204=(async function(){let restoring=false;try{
 const P=plug204("Preferences");if(!P||!BLANK204)return;
 const r=await P.get({key:MIRKEY204});const raw=r&&r.value;if(!raw)return;
 const o=JSON.parse(raw);if(!has204(o))return;
 if(sessionStorage.getItem("tol_mir204"))return;sessionStorage.setItem("tol_mir204","1");
 /* merged, never replaced: the cloud copy may already have landed in st, and both only add (mergeP28).
    A blank st counts as oldest, and the mirror keeps its saved ts, so it is no newer than it was. */
 const m=mergeP28(o,has204(st)?st:Object.assign({},st,{ts:0}));
 Object.assign(st,m);/* so anything that saves before the reload writes the restored copy */
 localStorage.setItem("tol3",JSON.stringify(st));
 restoring=true;location.reload()
}catch(e){}finally{if(!restoring){MIR204.ready=true;mirror204()}}})();

/* ---------- 7. first open: played before? ---------- */
function ask204(){try{
 if(localStorage.getItem("tol_hs35")||has204(st)||SS||document.getElementById("scrim"))return;
 localStorage.setItem("tol_hs35","1");
 sheet(`<p class="kick blue">Welcome</p><h2 class="sht">Played Tolerance before?</h2><p class="body">If you played on the website, your progress isn’t here yet.</p><p class="body">To bring it over: open Tolerance where you played before, go to <b>Settings → Progress → Copy progress code</b>, then come back and paste your progress code here.</p><button class="btn" onclick="closeSheet();restoreSheet27()">Paste my progress code</button><button class="btn ghost" onclick="closeSheet()">I’m new here</button>`,"var(--blue)")}catch(e){}}
{let n=0;const t=setInterval(()=>{n++;const ready=(typeof NET!="undefined"&&(NET.cg32||NET.done32))||n>=16;if(!ready||!MIR204.ready)return;clearInterval(t);ask204()},500)}
}
