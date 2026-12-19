/* ===== v297 (2026-12-08): owner access (docs/OWNER_ACCESS.md) =====
   Seth's own access to every lesson and review, for testing. Only the server decides: owners/{uid} {name, at}, written
   only in the Firebase console by hand (never by any client, not even admin devices). A device reads its own doc.
   No secret code, tap pattern or key is in the app. Mirrors v270 (testers) and v292 (clock) exactly:
   1. own297() reads owners/{NET.uid} on every online start, on reconnect, on coming back to the app (through
      tstCheck270) and on a uid change. Cached in localStorage "tol_own297" {uid,on,at}, never in st (so never synced,
      exported or imported). A cache counts only for the same non-empty uid, within 7 days of the last server
      confirmation, and not while the clock reads >30 min behind v292's high-water mark. Once any Firestore read has
      succeeded this session (RD273.ok), only this session's server answer counts. "No doc" clears it at once.
      blocked270() turns it off.
   2. On: prem176() is true; openNode opens any lesson (order skipped) and any unit review (unit not complete).
      Never marks anything done, never changes progress.
   3. Audit: st.acc270.g is "owner" (outranks tester and paid). Settings shows "Owner access · On" only while on. */
try{FB.ver="b297"}catch(e){}
const OWN297={K:"tol_own297",GRACE:7*864e5,uid:"",ok:null,busy:0};
function ownGet297(){try{const o=JSON.parse(localStorage.getItem(OWN297.K)||"null");return o&&typeof o=="object"&&!Array.isArray(o)?o:null}catch(e){return null}}
function ownPut297(o){try{if(o&&o.on===1)localStorage.setItem(OWN297.K,JSON.stringify(o));else localStorage.removeItem(OWN297.K)}catch(e){}}
function own297(){try{if(blocked270()||clockBack292())return false;const u=uid270();if(!u)return false;
 if(OWN297.uid===u&&OWN297.ok===false)return false;
 if(OWN297.uid===u&&OWN297.ok===true)return true;
 if(RD273.ok)return false;/* online and no answer yet for this uid: only the server counts */
 const c=ownGet297(),now=Date.now();
 return !!c&&c.on===1&&typeof c.uid=="string"&&c.uid===u&&typeof c.at=="number"&&c.at<=now+6e4&&now-c.at<=OWN297.GRACE}catch(e){return false}}
async function ownCheck297(){const u=uid270();if(!u||typeof NET=="undefined"||!NET.db||OWN297.busy)return;OWN297.busy=1;
 const was=own297();let t=null;
 try{try{const s=await NET.db.doc("owners/"+u).get();t=!!(s&&s.exists)}
  catch(e){/* permission-denied = not an owner. Anything else = offline: keep the cache */
   if(/permission/i.test((e&&e.code)||(e&&e.message)||""))t=false}
  if(uid270()!==u)return;/* account switched while reading */
  if(OWN297.uid!==u){OWN297.uid=u;OWN297.ok=null}
  if(t!==null){OWN297.ok=t;ownPut297(t?{uid:u,on:1,at:Date.now()}:null)}}
 finally{OWN297.busy=0}
 try{report270()}catch(e){}
 try{if(was!==own297()){if(FLAG("paywall")&&!(SS&&SS.qs)&&view!="lesson"&&view!="calc")rerender();else if(view=="settings")rerender()}}catch(e){}}
try{const _c297=tstCheck270;tstCheck270=async function(){let r;try{r=await _c297.apply(this,arguments)}finally{try{await ownCheck297()}catch(e){}}return r}}catch(e){}
/* a uid that changes without a netInit (sign-in with Google, account switch) */
try{let last=uid270();setInterval(()=>{try{const u=uid270();if(u&&u!==last){last=u;ownCheck297()}else if(u)last=u}catch(e){}},5000)}catch(e){}
try{const _dg297=del136Go;del136Go=function(){try{localStorage.removeItem(OWN297.K)}catch(e){}return _dg297.apply(this,arguments)}}catch(e){}

/* ---- 2. the gate ---- */
try{const _pr297=prem176;prem176=function(){if(blocked270())return false;if(own297())return true;return _pr297.apply(this,arguments)}}catch(e){}
try{const _on297=openNode;openNode=function(ix){try{const n=NODES[ix];if(n&&own297()){
 if(n.k=="l"&&n.l&&!isOpen(n.l)){startId(n.l.id);return}
 if(n.k!="l"&&n.u&&Array.isArray(n.u.ls)&&n.u.ls.length&&!n.u.complete){startReview(ix);return}}}catch(e){}
 return _on297.apply(this,arguments)}}catch(e){}

/* ---- 3. audit: "owner" outranks tester and paid ---- */
try{const _a297=acc270;acc270=function(){if(blocked270())return "";if(own297())return "owner";return _a297.apply(this,arguments)}}catch(e){}

/* ---- 4. Settings: nothing at all unless on ---- */
function row297(){return own297()?`<div class="row" id="own297"><span><b>Owner access</b></span><span class="val">On</span></div>`:""}
function ownRow297(){try{if(!own297()||document.getElementById("own297")||view!="settings")return;
 const a=document.getElementById("tst270")||document.getElementById("rsrow27")||document.getElementById("gsrow66");
 if(a){(a.closest(".group")||a.parentElement).insertAdjacentHTML("beforeend",row297());return}
 const g=document.querySelector(".pad .group");if(g)g.insertAdjacentHTML("beforeend",row297())}catch(e){}}
try{window.SETTINGS_ROWS=(window.SETTINGS_ROWS||[]).concat([{cat:"account",id:"own297",html:row297,place:ownRow297}])}catch(e){}
try{const _set297=settings;settings=function(){const r=_set297.apply(this,arguments);ownRow297();return r}}catch(e){}
