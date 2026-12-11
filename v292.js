/* ===== v292 (2026-12-08): paywall bypass fixes, docs/PAYWALL_BUILD.md W3 ===== */
try{FB.ver="b292"}catch(e){}
/* Found by `python tools/breakit.py paywall` (the app with purchases on, no premium, a profile that picked 3 courses).
   Every fix here fails closed, is a no-op while FLAG("paywall") is off (website, or the app without purchases), and never
   lowers or removes progress: finished lessons stay open and stay done, no st field is removed.
   1. RESUME CARD. rsTry (v164) rebuilt a saved session straight into SS, past startId / runQs. A saved lesson, review or
      practice spot whose lessons are now locked (premium ended, or the field was edited) is dropped instead of resumed.
   2. TEST OUT. toutGo179 had no gate of its own (only the button's ok179, which looked at the unit's first lesson). A
      lapsed user with lesson 1 of a paid unit finished could test out of the whole unit and mark it done. Both now need
      every lesson in the unit to be open (or premium).
   3. PICKS. picks176 trusted any list in st.picks, so a cloud copy or mirror with 50 courses opened unit 1 of each, and
      mergeP28 let a newer copy swap the 3 courses. picks176 now returns at most 3 known, distinct courses, and a merge keeps
      this device's own picks (a device with no picks yet takes the incoming list, capped at 3).
   4. TESTER CACHE BEFORE THE UID IS KNOWN. v270's mine270 accepted a cached tester grant for ANY uid while NET.uid was
      still empty, so a grant copied from another device counted until sign-in finished. It now needs a known uid.
   5. CLOCK SET BACK. An entitlement or tester grant with an end date kept working if the clock was moved back past it
      (airplane mode keeps it that way, since lessons work offline). The newest time seen is kept (tol_hw292); while the
      clock reads more than 30 min earlier than that, the entitlement and tester grants are treated as off. A successful
      server answer from the tester list (v270's tstCheck270, which every online start makes) resets it, so a clock that was
      wrong and then fixed recovers by itself the next time the phone is online. Finished lessons stay open throughout. */

/* ---------- 3. picks: at most 3, only known courses, never swapped by a merge ---------- */
const picksClean292=a=>{try{const seen=new Set(),out=[];(Array.isArray(a)?a:[]).forEach(x=>{if(typeof x=="string"&&!seen.has(x)&&SUB.some(s=>s.id==x)){seen.add(x);out.push(x)}});return out.slice(0,3)}catch(e){return []}};
try{const _pk292=picks176;picks176=function(){return picksClean292(_pk292.apply(this,arguments))}}catch(e){}
try{const _mp292=mergeP28;mergeP28=function(a,b){const m=_mp292.apply(this,arguments);
 try{if(m&&typeof m=="object"){const own=(typeof st!="undefined"&&st&&Array.isArray(st.picks)&&st.picks.length)?picksClean292(st.picks):null;
  if(own&&own.length)m.picks=own;else if(Array.isArray(m.picks))m.picks=picksClean292(m.picks)}}catch(e){}return m}}catch(e){}

/* ---------- 4. a cached tester grant counts only for a known uid ---------- */
try{mine270=function(c){const u=uid270();return !!c&&typeof c.uid=="string"&&!!u&&c.uid===u}}catch(e){}

/* ---------- 5. clock set back ---------- */
const HW292={K:"tol_hw292",TOL:30*60e3};
const hwGet292=()=>{try{return +localStorage.getItem(HW292.K)||0}catch(e){return 0}};
const hwBump292=()=>{try{const n=Date.now();if(n>hwGet292()+6e4)localStorage.setItem(HW292.K,String(n))}catch(e){}};
const clockBack292=()=>{try{const h=hwGet292();return h>0&&Date.now()<h-HW292.TOL}catch(e){return false}};
try{const _t292=tester270;tester270=function(){if(clockBack292())return false;hwBump292();return _t292.apply(this,arguments)}}catch(e){}
try{const _e292=ent273;ent273=function(){if(clockBack292())return false;hwBump292();return _e292.apply(this,arguments)}}catch(e){}
try{const _c292=tstCheck270;tstCheck270=async function(){const r=await _c292.apply(this,arguments);
 try{if(TST270.last&&Date.now()-TST270.last<15e3)localStorage.setItem(HW292.K,String(Date.now()))}catch(e){}return r}}catch(e){}
try{document.addEventListener("visibilitychange",()=>{if(document.hidden)hwBump292()});addEventListener("pagehide",hwBump292)}catch(e){}

/* ---------- 2. test out: every lesson in the unit must be open ---------- */
const unitOpen292=u=>{try{return !FLAG("paywall")||prem176()||(u&&Array.isArray(u.ls)&&u.ls.every(l=>open176(l)))}catch(e){return false}};
try{const _ok292=ok179;ok179=function(u){return unitOpen292(u)&&_ok292.apply(this,arguments)}}catch(e){}
try{const _tg292=toutGo179;toutGo179=function(ui){try{if(!unitOpen292(UNITS[ui])){paySheet176();return}}catch(e){paySheet176();return}return _tg292.apply(this,arguments)}}catch(e){}

/* ---------- 1. resume: nothing locked is rebuilt into a session ---------- */
function resumeOk292(r){try{if(!r||typeof r!="object")return false;
 const idOf=k=>String(k).slice(0,String(k).lastIndexOf("#"));
 const lessonOpen=id=>{const l=LS.find(x=>x.id==id);return !!l&&open176(l)};
 if(r.kind=="lesson")return lessonOpen(r.lid);
 if(Array.isArray(r.keys)&&r.keys.length)return r.keys.every(k=>typeof k=="string"&&QX[k]&&lessonOpen(idOf(k)));
 if(r.kind=="review"){const sid=String(r.uk||"").split("|")[0];let u=null;tree(sid).forEach(s=>s.units.forEach(x=>{if(x.key==r.uk)u=x}));return !!u&&u.ls.some(l=>open176(l))}
 return true}catch(e){return false}}
try{const _rs292=rsTry;rsTry=function(){try{if(FLAG("paywall")&&!prem176()&&st.resume&&!resumeOk292(st.resume))rsClear()}catch(e){try{rsClear()}catch(x){}}return _rs292.apply(this,arguments)}}catch(e){}
