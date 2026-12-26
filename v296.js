/* ===== v296 (2026-12-08): the save status tells the truth in airplane mode =====
   Seth (phone test): airplane mode on, Settings "still says saved online". The footer (v290) followed cloudText274,
   which stays "connected" once signed in, and navigator.onLine alone is not something to rely on in the app.
   1. Offline = navigator.onLine false, or a tiny request to Firestore's host fails. Checked when Settings opens, on
      online/offline and on coming back to the app; the profile line and the app footer both follow it. */
try{FB.ver="b296"}catch(e){}
const NET296={down:false,n:0};
const off296=()=>navigator.onLine===false||NET296.down;
/* v282's functions are private to its file, so the profile line is repainted here */
function paint296(){try{const sp=document.querySelector(".prof269 small span"),dot=document.querySelector(".prof269 .dot269");
  if(sp){const t=sp.textContent,local="Saved on this device · offline";/* v282 leaves this wording alone */
   if(off296()&&/^(Backed up online|Saved on this device · will)/.test(t)){sp.textContent=local;if(dot)dot.classList.remove("on");sp.parentNode.classList.add("off282")}
   else if(!off296()&&t===local&&window.backed282&&window.backed282()){sp.textContent="Backed up online"+(!(window.APP&&APP.native)&&typeof g66Sheet=="function"?" · not signed in":"");sp.parentNode.classList.remove("off282");if(dot)dot.classList.add("on")}}}catch(e){}
 try{const p=document.getElementById("cloud274");if(p&&p.dataset.o290)p.textContent=""}catch(e){}}
async function probe296(){const n=++NET296.n;let down=navigator.onLine===false;
 if(!down){paint296();const c=new AbortController(),t=setTimeout(()=>c.abort(),4000);
  try{await fetch("https://firestore.googleapis.com/",{mode:"no-cors",cache:"no-store",signal:c.signal})}catch(e){down=true}finally{clearTimeout(t)}}
 if(n!==NET296.n)return;NET296.down=down;paint296()}
try{const _ct296=window.cloudText274;if(_ct296)window.cloudText274=function(){return off296()?"Cloud: offline (no-network)":_ct296.apply(this,arguments)}}catch(e){}
try{const _set296=settings;settings=function(){const r=_set296.apply(this,arguments);probe296();return r}}catch(e){}
addEventListener("online",()=>probe296());
addEventListener("offline",()=>probe296());
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&typeof view!="undefined"&&view=="settings")probe296()});
try{NEWS.unshift({d:"2026-12-08",t:["Settings no longer says backed up while you’re offline."]})}catch(e){}
try{TF48.unshift({b:"b296",k:"offline296",t:"Offline shows as saved on this device",c:"Airplane mode on, open Settings: top line and bottom line say saved on this device. Off: backed up online.",go:["settings"]})}catch(e){}
