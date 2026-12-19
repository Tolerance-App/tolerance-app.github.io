/* ===== v305 (2026-12-08): batch cloud saves, so the free Firestore plan carries far more daily users =====
   Why: every answered question called save() -> netSaved() -> 2.5 s later pushProgress() = 1 read (cloudGet28) + 1 write
   of the whole progress doc, plus pushPeople(). One lesson was about 10 reads + 10 writes. The Spark plan allows 20,000
   writes and 50,000 reads a day. Plan and numbers: docs/CAPACITY.md (measured with tools/capacity_ops.py).

   What changes (local saves are untouched: save() still writes tol3 on every answer, and the iOS mirror still runs):
   1. netSaved no longer pushes 2.5 s after every save. The inner chain (v219 mirror, v302, original) runs exactly as
      before, then its 2.5 s push timer is replaced by ONE timer GAP305 (5 min) after the first unsynced change.
   2. Flush at once (no waiting) when: a lesson/review/practice ends (finishSession, 1.2 s later so the end-of-session
      saves are included), the page is hidden (visibilitychange -> hidden, pagehide), Restore progress / #import= code
      (restoreMerge27), or the device comes back online with unsynced changes. Start-up is unchanged: netInit still calls
      pushProgress directly. Callers that call pushProgress themselves (Google sign-in link/switch in v66) are not
      throttled either, because only netSaved is throttled.
   3. A timer or flush with nothing changed since the last write does nothing (0 reads, 0 writes). "Nothing changed" is a
      recursively sorted compare of the exact body last written (sig28 is not usable: its key list also filters nested
      keys such as done{}).
   4. If the merged copy equals the cloud copy the write is skipped (start-up on a phone that only reads).
   5. Reads of the progress doc made within READ_TTL305 (4 s) of each other share one result. Start-up read the same doc
      three times (netInit, pull28, pushProgress); now once. Any write from this device clears the share.
   6. Coming back to the app re-reads progress at most every PULL305 (2 min) (pull28 on visibilitychange).
   6b. Start-up extras: the once-a-day progress_bak check is remembered across opens (localStorage tol_bak305, was one
      read per open); an identical friend card (people/{uid}) is not rewritten within 24 h (localStorage tol_pp305, was
      one write per open); st.opens178 (changes on every open) no longer counts as a change by itself.
   7. Settings: "Backed up online" says "Saved on this device · backing up shortly" while changes wait for the batched
      push (backed282 returns false then; prof282 and #syn28 word it).
   Not changed: mergeP28 and all sync-only-adds rules, every Firestore path and field, pushPeople's own unchanged check.
   Kill switch / test override: localStorage.tol_gap = milliseconds. "0" turns all of v305 off (the b304 behaviour);
   e.g. "20000" for a 20 s gap while testing. Read once at load; reload after changing. The remote FLAG() system is not
   used because the iOS build bakes its flags (v289). */
try{FB.ver="b305"}catch(e){}
var GAP305=300000;
try{const _g=localStorage.getItem("tol_gap");if(_g!==null&&_g!==""&&isFinite(+_g)&&+_g>=0)GAP305=+_g}catch(e){}
var NET305={t:null,ft:null,rt:null,sig:null,dirty:false,last:0,pushing:0,pstart:0,cloud:null,rd:null,rdP:"",rdAt:0,lastRd:0,done:0,skipped:0,pushes:0};
if(GAP305>0)(function(){
const S=NET305,READ_TTL305=4000,PULL305=120000,PROG=/^data\/users\/[^/]+\/progress$/,BAK=/^data\/users\/[^/]+\/progress_bak$/,PEOPLE=/^people\/[^/]+$/;
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
try{if(localStorage.getItem("tol_bak305")==dayKey())NET.bakK=dayKey()}catch(e){}
function canon(o){if(o===undefined||typeof o=="function")return "null";if(o===null||typeof o!="object")return JSON.stringify(o);
 if(Array.isArray(o))return "["+o.map(canon).join(",")+"]";
 return "{"+Object.keys(o).sort().filter(k=>o[k]!==undefined&&typeof o[k]!="function").map(k=>JSON.stringify(k)+":"+canon(o[k])).join(",")+"}"}
const VOL305=["ts","opens178"];   // counters that change on every open and need no cloud write of their own
function bodySig(b){const c=Object.assign({},b);VOL305.forEach(k=>delete c[k]);return canon(c)}
function stSig(){const c=Object.assign({},st);VOL305.forEach(k=>delete c[k]);c.custom=(st.custom||[]).length>40?[]:st.custom;return canon(c)}
function realDirty(){try{return S.sig===null||stSig()!==S.sig}catch(e){return true}}
function dirty305(){try{if(!S.dirty||S.sig===null)return false;if(stSig()===S.sig){S.dirty=false;return false}return true}catch(e){return false}}
window.dirty305=dirty305;

/* ---- the progress doc: shared reads, skip-equal writes, remember what was written ---- */
function done(sg){S.sig=sg;S.last=Date.now();S.dirty=false;try{S.dirty=stSig()!==sg}catch(e){}}
function hook(v){if(!v||v.__h305||typeof v.doc!="function")return v;v.__h305=1;const d0=v.doc;
 v.doc=function(p){const r=d0.apply(this,arguments);try{p=String(p);
  if(BAK.test(p)){   // the once-a-day backup copy: remember across opens that today's is done (was: re-read on every open)
   const g=r.get,s=r.set,k=dayKey();
   r.get=function(){return g.apply(this,arguments).then(x=>{try{if(x&&x.exists&&(x.data()||{}).day==k)lsSet("tol_bak305",k)}catch(e){}return x})};
   r.set=function(){return s.apply(this,arguments).then(x=>{lsSet("tol_bak305",k);return x})};return r}
  if(PEOPLE.test(p)){   // friend card: skip a write that is identical to the one made in the last 24 h (any open, not only this page)
   const s=r.set;r.set=function(o){let sg="";try{sg=p+"|"+JSON.stringify(o)}catch(e){}
    try{const m=JSON.parse(localStorage.getItem("tol_pp305")||"null");if(sg&&m&&m.s===sg&&Date.now()-m.t<864e5){S.skipped++;return Promise.resolve()}}catch(e){}
    return s.apply(this,arguments).then(x=>{lsSet("tol_pp305",JSON.stringify({s:sg,t:Date.now()}));return x})};return r}
  if(!PROG.test(p))return r;
  const g0=r.get,s0=r.set;
  r.get=function(){const n=Date.now();if(S.rd&&S.rdP==p&&n-S.rdAt<READ_TTL305)return Promise.resolve(S.rd);
   return g0.apply(this,arguments).then(x=>{S.rd=x;S.rdP=p;S.rdAt=S.lastRd=Date.now();return x})};
  r.set=function(o){if(NET.dead136)return Promise.resolve();   /* b319: account deletion started while this push was in flight */
   S.rd=null;let sg=null;try{sg=bodySig(JSON.parse(o.st))}catch(e){}
   if(S.pushing&&sg!==null&&S.cloud!==null&&sg===S.cloud){S.skipped++;done(sg);return Promise.resolve()}
   return s0.apply(this,arguments).then(x=>{S.pushes++;if(sg!==null)done(sg);return x})};
 }catch(e){}return r};return v}
try{let _db=NET.db;Object.defineProperty(NET,"db",{configurable:true,enumerable:true,get(){return _db},set(v){_db=hook(v)}});if(_db)hook(_db)}catch(e){}

try{const _cg=cloudGet28;cloudGet28=async function(){const r=await _cg.apply(this,arguments);
 if(S.pushing){try{if(r&&r.st)S.cloud=bodySig(r.st);else S.cloud=null}catch(e){S.cloud=null}}return r}}catch(e){}

/* top of the pushProgress chain: only bookkeeping, the inner layers run as before */
try{const _pp=pushProgress;pushProgress=async function(){const mine=!S.pushing;if(mine){S.pushing=1;S.pstart=Date.now();S.cloud=null}
 try{return await _pp.apply(this,arguments)}finally{if(mine){S.pushing=0;S.cloud=null}}}}catch(e){}

/* ---- the batching timer ---- */
function arm(){if(S.t)return;S.t=setTimeout(()=>{S.t=null;run()},GAP305)}
function run(){try{if(!NET.ready||!NET.db||!NET.uid||NET.dead136)return;
 if(!realDirty()){S.dirty=false;return}
 if(S.pushing&&Date.now()-S.pstart<30000){arm();return}   // a write is already in flight (or hanging offline)
 try{pushProgress()}catch(e){}try{pushPeople()}catch(e){}
 clearTimeout(S.rt);S.rt=setTimeout(()=>{S.rt=null;if(realDirty()&&!NET.dead136)arm()},45000)}catch(e){}}
function flush(ms){clearTimeout(S.ft);S.ft=null;
 if(ms>0){S.ft=setTimeout(()=>{S.ft=null;flush(0)},ms);return}
 clearTimeout(S.t);S.t=null;clearTimeout(NET.pushT);NET.pushT=null;run()}
S.flush=flush;
try{const _ns=netSaved;netSaved=function(){const r=_ns.apply(this,arguments);
 try{if(NET.ready&&!NET.dead136){clearTimeout(NET.pushT);NET.pushT=null;S.dirty=true;arm()}}catch(e){}return r}}catch(e){}

/* ---- flush points ---- */
try{const _fs=finishSession;finishSession=function(){const r=_fs.apply(this,arguments);try{flush(1200)}catch(e){}return r}}catch(e){}
try{const _rm=restoreMerge27;restoreMerge27=function(){const r=_rm.apply(this,arguments);try{flush(1500)}catch(e){}return r}}catch(e){}
document.addEventListener("visibilitychange",()=>{if(document.hidden)flush(0)});
addEventListener("pagehide",()=>flush(0));
addEventListener("online",()=>{try{if(dirty305())flush(1500)}catch(e){}});
try{const _ni=netInit;netInit=async function(){try{return await _ni.apply(this,arguments)}finally{S.done=1}}}catch(e){}

/* coming back to the app: re-read progress at most every PULL305 */
try{const _pl=pull28;pull28=async function(){if(S.done&&S.lastRd&&Date.now()-S.lastRd<PULL305)return;return _pl.apply(this,arguments)}}catch(e){}

/* ---- Settings wording stays true while changes wait for the batched push ---- */
try{const _b=backed282;backed282=function(){const r=_b.apply(this,arguments);return r&&dirty305()?false:r}}catch(e){}
try{const _p=prof282;prof282=function(){const SOON="Saved on this device · backing up shortly",OFF="Saved on this device · will back up when online";
 try{const sp=document.querySelector(".prof269 small span");if(sp&&sp.textContent.indexOf(SOON)==0&&!dirty305())sp.textContent=OFF}catch(e){}
 const r=_p.apply(this,arguments);
 try{const p=document.querySelector(".prof269"),sp=p&&p.querySelector("small span");
  if(sp&&sp.textContent.indexOf(OFF)==0&&navigator.onLine!==false&&dirty305()){const t=sp.textContent;sp.textContent=SOON;const a=p.getAttribute("aria-label");if(a)p.setAttribute("aria-label",a.replace(t,SOON))}}catch(e){}
 return r}}catch(e){}
try{const _st=settings;settings=function(){const r=_st.apply(this,arguments);
 try{const s=document.querySelector("#syn28");if(s&&dirty305()&&/backed up online/.test(s.textContent))s.textContent="Saved on this device. Your latest changes back up online within a few minutes. New versions of the app keep it."}catch(e){}return r}}catch(e){}
})();
