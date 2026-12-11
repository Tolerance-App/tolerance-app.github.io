/* ===== v273 (2026-12-07): paywall holes closed before the paywall exists (security round, LAUNCH_PLAN) =====
   The paywall is OFF in v1.0 (FLAG("paywall") false; APP.iap false, v219). Everything here is a no-op while it is off,
   except that st.imp/st.impOk start being recorded. Nothing here lowers or removes progress: done, xp, days stay as they are.
   1. PREMIUM WAS A SYNCED FIELD. v176 prem176 read st.prem===1, which anyone can type into a progress doc.
      (a) mergeP28: a `prem` arriving from another copy (cloud doc, Home Screen mirror) never sets premium here; the
          merged copy keeps this device's own value. Progress codes and #import= links already drop it (v137).
      (b) prem176 = tester grant (v270, unchanged) or ENT273, an entitlement cache in localStorage "tol_ent273"
          ({uid,on,at,until?}) bound to NET.uid. Never in st, so never synced, mirrored, or put in a progress code.
          Only counts when the build has purchases (APP.iap). ent273Set(active,until) is the one setter; v1.1's
          RevenueCat code calls it after each customerInfo answer. st.prem is no longer read by the gate.
   2. IMPORTED "DONE" UNLOCKED UNITS. open176 opens any isDone lesson, and a restore code / #import= link can add any
      lesson id to done. restoreMerge27 (used by Restore progress, #import= imp137Go and the app's first-open paste)
      now records lesson ids it newly added in st.imp (add-only list, merged as a union). With the paywall on and no
      premium/tester access, an id in st.imp is not opened by isDone; the free rules (Basics, unit 1 of picks) still
      apply. The lesson still shows as done and its XP stays. Finishing it for real while it is open (paywall off,
      premium, tester, free unit) adds it to st.impOk (also add-only), which lifts the hold for good.
   3. REVIEW AND PRACTICE WERE NOT GATED. With the paywall on and no access: a unit review where no lesson is open shows
      the pay sheet like startId; review/practice question lists (runQs, so "again" too) drop questions from locked
      lessons. Test out (v179) has its own gate and is left alone.
   4. FORGED TESTER CACHE. Once any Firestore read has succeeded this session (the device is online), a cached tol_tst
      grant counts only if this session's server answer says so (TST270.ok===true). Before that, offline grace as before.
   5/6/7 live outside this file: stats.html CSV cells, .gitignore, firestore.rules progress shape caps.  */

/* ---- 4. note when a Firestore read succeeds (wraps the db that netInit gets from claude.use) ---- */
const RD273={ok:0};
try{const _use273=window.claude&&claude.use;if(typeof _use273=="function"){claude.use=function(name){const p=_use273.apply(this,arguments);if(name!="db")return p;
 return Promise.resolve(p).then(db=>{try{if(db&&typeof db.doc=="function"&&!db.rd273){const _d=db.doc;db.doc=function(){const r=_d.apply(this,arguments);
  try{if(r&&typeof r.get=="function"){const g=r.get;r.get=async function(){const s=await g.apply(this,arguments);RD273.ok=Date.now();return s}}}catch(e){}return r};db.rd273=1}}catch(e){}return db})}}}catch(e){}
try{const _t273=tester270;tester270=function(){const r=_t273.apply(this,arguments);
 try{if(r&&RD273.ok){const u=uid270();if(u&&!(TST270.uid===u&&TST270.ok===true))return false}}catch(e){}return r}}catch(e){}

/* ---- 1b. entitlement cache (v1.1 RevenueCat writes it through ent273Set) ---- */
const ENT273={K:"tol_ent273"};
function ent273(){try{if(!(window.APP&&APP.iap))return false;const u=uid270();if(!u)return false;
 const o=JSON.parse(localStorage.getItem(ENT273.K)||"null");if(!o||typeof o!="object"||o.uid!==u||o.on!==1)return false;
 return !(typeof o.until=="number"&&Date.now()>o.until)}catch(e){return false}}
function ent273Set(active,until){try{const u=uid270();
 if(active&&u){const o={uid:u,on:1,at:Date.now()};if(typeof until=="number"&&isFinite(until))o.until=until;localStorage.setItem(ENT273.K,JSON.stringify(o))}
 else localStorage.removeItem(ENT273.K)}catch(e){}}
/* v270's wrapper still decides blocked/tester (r is true for a tester); everyone else needs the entitlement */
try{const _pr273=prem176;prem176=function(){const r=_pr273.apply(this,arguments);
 try{if(blocked270())return false;if(tester270())return r}catch(e){}return ent273()}}catch(e){}
try{const _dg273=del136Go;del136Go=function(){try{localStorage.removeItem(ENT273.K)}catch(e){}return _dg273.apply(this,arguments)}}catch(e){}

/* ---- 2. imported lessons: record, and hold them out of isDone's unlock ---- */
const IMP273={MAX:20000};
function impHeld273(l){try{return !!l&&Array.isArray(st.imp)&&st.imp.includes(l.id)&&!(Array.isArray(st.impOk)&&st.impOk.includes(l.id))}catch(e){return false}}
function impAdd273(k,ids){try{const have=new Set(Array.isArray(st[k])?st[k]:[]),add=ids.filter(id=>typeof id=="string"&&id.length<=160&&!have.has(id));
 if(!add.length)return;st[k]=(Array.isArray(st[k])?st[k]:[]).concat(add).slice(0,IMP273.MAX);save()}catch(e){}}
try{const _rm273=restoreMerge27;restoreMerge27=function(){const pre=new Set(Object.keys((st&&st.done)||{}));const r=_rm273.apply(this,arguments);
 try{impAdd273("imp",Object.keys(st.done||{}).filter(id=>{if(pre.has(id))return false;const l=LS.find(x=>x.id==id);return !(l&&l.sub==BASICS176)}))}catch(e){}return r}}catch(e){}
try{const _op273=open176;open176=function(l){try{if(l&&FLAG("paywall")&&impHeld273(l)&&!prem176())return l.sub==BASICS176||(picks176().includes(l.sub)&&unit1of176(l))}catch(e){}
 return _op273.apply(this,arguments)}}catch(e){}
/* finished for real while open: the hold lifts (checked before calling through, while the lesson is still the open one) */
try{const _fs273=finishSession;finishSession=function(){let l=null;try{if(SS&&SS.kind=="lesson"&&SS.l&&impHeld273(SS.l)&&open176(SS.l))l=SS.l}catch(e){}
 const r=_fs273.apply(this,arguments);try{if(l&&isDone(l))impAdd273("impOk",[l.id])}catch(e){}return r}}catch(e){}

/* ---- 1a + 2. merge: no premium from another copy; imp/impOk are unions (add-only) ---- */
try{const _mp273=mergeP28;mergeP28=function(a,b){const m=_mp273.apply(this,arguments);try{if(m&&typeof m=="object"){
 const mine=(typeof st!="undefined"&&st)?st.prem:undefined;
 if(m.prem!==mine){if(mine===undefined)delete m.prem;else m.prem=mine}
 ["imp","impOk"].forEach(k=>{const A=a&&Array.isArray(a[k])?a[k]:[],B=b&&Array.isArray(b[k])?b[k]:[];
  if(A.length||B.length)m[k]=[...new Set(A.concat(B).filter(x=>typeof x=="string"&&x.length<=160))].slice(0,IMP273.MAX)})}}catch(e){}return m}}catch(e){}

/* ---- 3. review and practice ---- */
try{const _srv273=startReview;startReview=function(ix){try{if(FLAG("paywall")&&!prem176()){const u=NODES[ix]&&NODES[ix].u;
 if(u&&Array.isArray(u.ls)&&u.ls.length&&!u.ls.some(l=>open176(l))){paySheet176();return}}}catch(e){}return _srv273.apply(this,arguments)}}catch(e){}
try{const _rq273=runQs;runQs=function(qs){try{if(Array.isArray(qs)&&SS&&(SS.kind=="review"||(SS.kind=="practice"&&SS.mode!="tout"))&&FLAG("paywall")&&!prem176()){
 const f=qs.filter(q=>{const x=q&&q.key&&QX[q.key];return !x||!x.l||open176(x.l)});
 if(f.length!=qs.length){if(!f.length){const k=SS.kind;SS=null;if(k=="review"){try{learn()}catch(e){}paySheet176()}else{try{practice()}catch(e){}}return}qs=f}}}catch(e){}
 return _rq273.call(this,qs)}}catch(e){}
