/* ===== v274 (2026-12-07): the cloud in the iOS app (launch blocker from TestFlight 1.0.0 (8)) =====
   Does nothing on the website: everything below is gated by APP.native (v219).
   Seth's feedback from the app showed the Google Form, and none of it reached fb/{uid}: the app never connected to
   Firebase. fbnet.js now starts auth the app way (initializeAuth, no popup resolver; see its b274 note). This layer:
   1. Reconnects: when the cloud isn't connected, retry on return to the foreground, on "online", and on a backoff
      timer (5 s, 15 s, 45 s, 2 min, then every 5 min), then run netInit once so sync, stats, friends and tester access
      all start the normal way.
   2. Feedback never needs the Google Form in the app: Send always shows. A note is queued in localStorage "tol_fbq"
      first, then sent; if the cloud is down it says "Saved. It will send when you're online." and sends on reconnect.
      The price question (pqSync/pqSend) works the same way.
   3. Settings footer: "Cloud: connected" / "Cloud: connecting" / "Cloud: offline (reason)", plus notes waiting, so a
      failure on a phone is readable without a Mac. */
(()=>{
if(typeof APP=="undefined"||!APP.native)return;
const F=()=>window.TOLFB||{};
const Q274="tol_fbq";

/* ---------- 2a. the feedback queue ---------- */
const qGet=()=>{try{const a=JSON.parse(localStorage.getItem(Q274)||"[]");return Array.isArray(a)?a:[]}catch(e){return []}};
const qPut=a=>{try{if(a.length)localStorage.setItem(Q274,JSON.stringify(a.slice(-50)));else localStorage.removeItem(Q274)}catch(e){}};
const qAdd=r=>{const a=qGet();if(!a.some(x=>x&&x.id==r.id))a.push(r);qPut(a)};
const qDrop=ids=>qPut(qGet().filter(x=>!(x&&ids.includes(x.id))));
const online=()=>!!(NET.db&&NET.uid&&!NET.dead136);
let flushP=null;
/* one send at a time; same document shape as fbSend ({items,n,last}, at most 200 items, rules b137).
   Items already in the document (a send that finished after we stopped waiting) are not added twice. */
function flush274(){if(flushP)return flushP;
 const q=qGet();if(!q.length||!online())return Promise.resolve(!q.length);
 flushP=(async()=>{try{const d=NET.db.doc("fb/"+NET.uid),s=await d.get(),old=(s.exists&&Array.isArray(s.data().items)?s.data().items:[]);
  const have=new Set(old.map(x=>x&&x.id)),add=q.filter(x=>x&&!have.has(x.id)),items=old.concat(add).slice(-200);
  if(add.length)await d.set({items,n:items.length,last:add[add.length-1].ts});
  qDrop(q.map(x=>x.id));return true}catch(e){return false}finally{flushP=null;foot274()}})();
 return flushP}
/* the sheet waits at most 8 s; the send carries on and clears the queue if it lands later */
const flushWait=()=>Promise.race([flush274(),new Promise(r=>setTimeout(()=>r(false),8000))]);
window.flush274=flush274;

/* ---------- 2b. feedback sheet ---------- */
const SAVED="Saved. It will send when you’re online.";
try{const _fby274=fbSync;fbSync=function(){const r=_fby274.apply(this,arguments);try{
 const g=$("#fbgo");if(!g||!FBD)return r;
 if(!g.querySelector("button#fbsend")||g.querySelector(".fine"))g.innerHTML=`<button class="btn" id="fbsend" ${fbReady()?"":"disabled"} onclick="fbSend()">Send</button>`;
 const b=g.querySelector("#fbsend");if(b)b.disabled=!fbReady()||!!FBD.busy}catch(e){}return r}}catch(e){}
try{fbSend=async function(){if(!FBD||FBD.busy||!fbReady())return;FBD.busy=true;const b=$("#fbsend");if(b)b.disabled=true;
 const r=fbRec();qAdd(r);const ok=await flushWait();
 fbDone();if(!ok){try{const sh=document.querySelector(".fbdone");if(sh){const h=sh.querySelector(".sht"),p=sh.querySelector(".body");if(h)h.textContent="Saved";if(p)p.textContent=SAVED}}catch(e){}}}}catch(e){}

/* ---------- 2c. price question ---------- */
try{const _pqy274=pqSync;pqSync=function(){const r=_pqy274.apply(this,arguments);try{const g=$("#pqgo");if(g&&PQ&&!g.querySelector("button#pqsend"))g.innerHTML=`<button class="btn" id="pqsend" onclick="pqSend()">Send</button>`}catch(e){}return r}}catch(e){}
try{pqSend=async function(){if(!PQ||PQ.busy)return;PQ.busy=true;const b=$("#pqsend");if(b)b.disabled=true;
 const r=pqRec();qAdd(r);try{pqKeep(r)}catch(e){}const ok=await flushWait();
 pqDone();if(!ok){try{const p=document.querySelector(".fbdone .body");if(p)p.textContent=SAVED}catch(e){}}}}catch(e){}

/* ---------- 1. reconnect ---------- */
let busy=false,step=0,timer=0,first=false;/* first: the boot line's netInit has finished; nothing here runs before that */const WAIT=[5e3,15e3,45e3,12e4,3e5];
async function reconnect274(why){
 if(busy||!first||NET.dead136)return;/* after account deletion never sign in again by ourselves */if(online()){clearTimeout(timer);flush274();return}
 const T=F();if(typeof T.retry!="function")return;
 busy=true;try{const r=await T.retry();if(r&&!online()&&!NET.dead136)await netInit()}catch(e){}finally{busy=false}
 foot274();
 if(online()){step=0;clearTimeout(timer);flush274()}else plan()}
function plan(){clearTimeout(timer);timer=setTimeout(()=>reconnect274("timer"),WAIT[Math.min(step++,WAIT.length-1)])}
window.reconnect274=reconnect274;
/* after the first start: connected -> send anything queued; not connected -> start the backoff */
try{const _ni274=netInit;netInit=async function(){try{return await _ni274.apply(this,arguments)}finally{first=true;try{foot274();if(online())flush274();else if(!busy&&!NET.dead136)plan()}catch(e){}}}}catch(e){}
document.addEventListener("visibilitychange",()=>{if(!document.hidden){step=0;reconnect274("foreground")}});
addEventListener("online",()=>{step=0;reconnect274("online")});
/* fbnet connected by itself (a slow sign-in that finished after a try gave up): start the app side once */
addEventListener("tolfb",e=>{foot274();if(e.detail=="connected"&&!online()&&!busy)reconnect274("late")});

/* ---------- 3. Settings footer line ---------- */
function cloudText274(){const T=F(),n=qGet().length,wait=n?` · ${n} note${n>1?"s":""} waiting`:"";
 if(online()){const e=T.lastErr;return "Cloud: connected"+(e?` (last save: ${e})`:"")+` · id ${String(NET.uid).slice(0,6)}`+wait}
 if(T.state=="connecting"||busy)return "Cloud: connecting"+(T.tries>1?` (try ${T.tries})`:"")+wait;
 const why=T.err||(T.uid&&!NET.uid?"signed-in-not-started":"")||(navigator.onLine===false?"no-network":"")||(T.state=="idle"?"not-started":"unknown");
 return `Cloud: offline (${String(why).replace(/^auth\//,"").slice(0,40)})`+wait}
function foot274(){try{const f=document.querySelector(".foot269");if(!f)return;let p=document.getElementById("cloud274");
 if(!p){p=document.createElement("p");p.id="cloud274";p.className="ver269";p.setAttribute("role","status");const v=f.querySelector(".ver269");if(v)v.after(p);else f.prepend(p)}
 p.textContent=cloudText274()}catch(e){}}
window.cloudText274=cloudText274;
try{const _set274=settings;settings=function(){const r=_set274.apply(this,arguments);foot274();return r}}catch(e){}
})();
