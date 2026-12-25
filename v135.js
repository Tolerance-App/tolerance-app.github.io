/* ===== v135 (2026-12-03): safety pass before the app goes to TestFlight ===== Seth: "This work session is made to
   protect the app and the user from bugs." Triage of Muse's launch guide against Tolerance (payments, SQL, uploads,
   texting and billing don't apply: Firebase Spark can't bill, Pages is free).
   1. LOAD SAFETY (boot135.js, a new script tag before the base script; early layers save over tol3 before this file
      runs). The base loader reads tol1 and tol3 in one try block, so an unreadable old tol1 skipped tol3 and the app
      started blank: an unreadable tol1 is now moved to tol1_bad first. An unreadable tol3 is kept once in tol3_bad
      before the blank start-up copy saves over it (the cloud copy still wins: FRESH32 treats a blank copy as oldest).
   2. ERROR REPORTS. Uncaught errors and promise rejections become feedback items in fb/{uid} (type "error",
      reason "auto error"), so they show up on flags.html before a tester has to complain. At most 3 a day per
      device, each distinct message once a day, cross-origin "Script error." and ResizeObserver noise ignored.
      Unsent reports wait in localStorage tol_err135 and go on the next start.
   3. FRIEND CARDS (fbnet.js, same build). A friend's streak went into the Friends sheet unescaped and the rules didn't
      force it to be a number, so a friend's card could carry HTML. fbnet.js now cleans every people/ document as it
      arrives, and firestore.rules pins the field types. */
FB.ver="b135";

/* ---------- 1. load safety: boot135.js (loaded before the base script) does the work; its notes become reports ---------- */
try{(window.BOOT135||[]).forEach(m=>(window.ERRQ135=window.ERRQ135||[]).push({m,s:""}))}catch(e){}

/* ---------- 2. error reports ---------- */
const ERR135={k:"tol_err135",max:3,busy:false};
function err135Load(){try{const o=JSON.parse(localStorage.getItem(ERR135.k)||"{}");return{d:o.d||"",n:+o.n||0,seen:o.seen||{},p:Array.isArray(o.p)?o.p:[]}}catch(e){return{d:"",n:0,seen:{},p:[]}}}
function err135Save(o){try{localStorage.setItem(ERR135.k,JSON.stringify(o))}catch(e){}}
function err135Add(m,s){try{m=String(m||"").slice(0,300);if(!m||/^Script error\.?$|ResizeObserver loop/i.test(m))return;
 const o=err135Load(),day=new Date().toISOString().slice(0,10);if(o.d!=day){o.d=day;o.n=0;o.seen={}}
 if(o.seen[m]||o.n>=ERR135.max)return;o.seen[m]=1;o.n++;
 let vw="";try{vw=String(view||"")}catch(e){}
 o.p.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),ts:new Date().toISOString(),ver:FB.ver,app:FB.app||"",
  type:"error",reason:"auto error",text:(m+(s?"\n"+String(s).slice(0,900):"")).slice(0,1500),view:vw,vp:innerWidth+"x"+innerHeight});
 o.p=o.p.slice(-10);err135Save(o);setTimeout(err135Flush,3000)}catch(e){}}
async function err135Flush(){if(ERR135.busy)return;try{if(!NET||!NET.db||!NET.uid||NET.dead136)return}catch(e){return}
 const o=err135Load();if(!o.p.length)return;ERR135.busy=true;
 try{const d=NET.db.doc("fb/"+NET.uid),s=await d.get(),items=(s.exists&&Array.isArray(s.data().items)?s.data().items:[]).slice(-(200-o.p.length));
  o.p.forEach(r=>items.push(r));await d.set({items,n:items.length,last:o.p[o.p.length-1].ts});const o2=err135Load();o2.p=o2.p.filter(r=>!o.p.some(x=>x.id==r.id));err135Save(o2)}
 catch(e){}ERR135.busy=false}
try{addEventListener("error",e=>{try{if(e&&e.filename&&!e.filename.startsWith(location.origin))return;
 err135Add(e&&e.message,e&&e.error&&e.error.stack?e.error.stack:(e.filename||"")+":"+(e.lineno||"")+":"+(e.colno||""))}catch(x){}})}catch(e){}
try{addEventListener("unhandledrejection",e=>{try{const r=e&&e.reason;
 if(r&&r.code&&/^(auth|firestore)\/|unavailable|permission|network/i.test(String(r.code)))return;
 err135Add("Unhandled promise: "+(r&&r.message||r),r&&r.stack)}catch(x){}})}catch(e){}
try{(window.ERRQ135||[]).forEach(x=>err135Add(x.m,x.s));window.ERRQ135=[]}catch(e){}
try{const _ni135=netInit;netInit=function(){const r=_ni135.apply(this,arguments);setTimeout(err135Flush,8000);return r}}catch(e){}
