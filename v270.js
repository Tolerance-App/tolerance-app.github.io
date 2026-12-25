/* ===== v270 (2026-12-07): tester access list (TestFlight round P8, docs/TESTER_ACCESS.md) =====
   Seth: "How can we allow for some people to have all app access that I can remove and manage? I also want a constant
   list of everyone who has this tester access, and if anyone finds a backdoor in we need to remove them."
   The paywall (FLAG("paywall"), v176 open176) is still off, so today this changes nothing anyone can see except one
   Settings row. It makes the list real and manageable before v1.1 turns the paywall on.
   1. The server list is the only source of truth: testers/{uid} {name,note,at,by,until?}, written only by admins
      (testers.html). The app reads its own doc on every online start (after netInit) and on reconnect.
   2. The answer is cached on this device in localStorage "tol_tst" ({uid,on,at,until,blk}), NOT in st: it never goes
      into the synced progress doc, a progress code or an import link, so no account can hand a grant to another.
      A cached grant counts only for the same uid, before its `until`, and for at most 7 days after the last
      successful server check (offline grace). A server read that finds no doc (or a passed `until`) ends it at once.
   3. prem176/open176 treat a valid grant as full access. st.prem is never written here. A grant never touches
      progress, and losing one never hides finished work (open176 keeps isDone lessons open).
   4. blocked/{uid} (admin-written, owner-readable): while it exists, prem176 is false and the grant is ignored, so with
      the paywall on that device sees the free model (Basics, unit 1 of its picks, anything already finished). The
      block is cached with no expiry until a server read says it's gone.
   5. Report for the audit on testers.html: st.acc270 {g:"tester"|"paid"|"", b, v, at, lk:[{id,e,t,u}]}. It rides in
      the progress doc admins can already read (no rules change for it). g is how the gate is open right now; lk lists
      locked lessons opened ("open") or finished ("done") without access, recorded only while FLAG("paywall") is on.
      It is a report, never trusted: nothing reads it to decide access.
   6. Settings → "Tester access  On/Off" opens a sheet with this device's ID and Copy.  */

const TST270={K:"tol_tst",GRACE:7*864e5,uid:"",ok:null/* this session's server answer for uid */,blk:null,busy:0,last:0};
function tstGet270(){try{const o=JSON.parse(localStorage.getItem(TST270.K)||"null");return o&&typeof o=="object"&&!Array.isArray(o)?o:null}catch(e){return null}}
function tstPut270(o){try{if(o&&(o.on===1||o.blk===1))localStorage.setItem(TST270.K,JSON.stringify(o));else localStorage.removeItem(TST270.K)}catch(e){}}
function uid270(){try{return (typeof NET!="undefined"&&NET&&NET.uid)||""}catch(e){return ""}}
/* the cache is only about the account it was read for */
function mine270(c){const u=uid270();return !!c&&typeof c.uid=="string"&&(!u||c.uid===u)}
function blocked270(){const u=uid270();if(u&&TST270.uid===u&&TST270.blk!==null)return TST270.blk;const c=tstGet270();return mine270(c)&&c.blk===1}
function tester270(){if(blocked270())return false;const c=tstGet270(),u=uid270(),now=Date.now();
 if(u&&TST270.uid===u&&TST270.ok===false)return false;
 if(!mine270(c)||c.on!==1)return false;
 if(typeof c.until=="number"&&now>c.until)return false;
 if(u&&TST270.uid===u&&TST270.ok===true)return true;
 return typeof c.at=="number"&&c.at<=now+6e4&&now-c.at<=TST270.GRACE}
/* how the gate is open on this device right now (the audit's "acc") */
function acc270(){if(blocked270())return "";if(tester270())return "tester";try{if(st.prem===1)return "paid"}catch(e){}return ""}

/* ---- 1/2. read the server list ---- */
async function tstCheck270(){const u=uid270();if(!u||typeof NET=="undefined"||!NET.db||TST270.busy)return;TST270.busy=1;
 const was=acc270()+"|"+blocked270();let t=null,b=null;
 try{try{const s=await NET.db.doc("testers/"+u).get();t=s&&s.exists?(s.data()||{}):false}
  catch(e){/* permission-denied = not on the list (or rules not published yet). Anything else = offline: keep the cache */
   if(/permission/i.test((e&&e.code)||(e&&e.message)||""))t=false}
  try{const s=await NET.db.doc("blocked/"+u).get();b=!!(s&&s.exists)}
  catch(e){if(/permission/i.test((e&&e.code)||(e&&e.message)||""))b=false}
  if(uid270()!==u)return;/* account switched while reading */
  const now=Date.now(),c=Object.assign({},mine270(tstGet270())?tstGet270():{},{uid:u});
  if(TST270.uid!==u){TST270.uid=u;TST270.ok=null;TST270.blk=null}
  if(t!==null){const until=t&&typeof t.until=="number"?t.until:null;
   if(t&&(until===null||until>now)){TST270.ok=true;c.on=1;c.at=now;if(until!==null)c.until=until;else delete c.until}
   else{TST270.ok=false;delete c.on;delete c.until;c.at=now}TST270.last=now}
  if(b!==null){TST270.blk=b;if(b)c.blk=1;else delete c.blk}
  tstPut270(c)}
 finally{TST270.busy=0}
 try{report270()}catch(e){}
 try{if(was!==acc270()+"|"+blocked270()){if(FLAG("paywall")&&!(SS&&SS.qs)&&view!="lesson"&&view!="calc")rerender();else if(view=="settings")rerender()}}catch(e){}}
try{const _ni270=netInit;netInit=async function(){try{return await _ni270.apply(this,arguments)}finally{try{await tstCheck270()}catch(e){}}}}catch(e){}
try{addEventListener("online",()=>{setTimeout(()=>{try{tstCheck270()}catch(e){}},1500)})}catch(e){}
try{document.addEventListener("visibilitychange",()=>{try{if(document.visibilityState=="visible"&&uid270()&&Date.now()-TST270.last>6*36e5)tstCheck270()}catch(e){}})}catch(e){}

/* ---- 3/4. the gate ---- */
try{const _pr270=prem176;prem176=function(){if(blocked270())return false;if(tester270())return true;return _pr270.apply(this,arguments)}}catch(e){}
try{const _op270=open176;open176=function(l){try{if(l&&FLAG("paywall")&&!blocked270()&&tester270())return true}catch(e){}return _op270.apply(this,arguments)}}catch(e){}

/* ---- 5. audit report (rides in the progress doc; a report only, never read back to decide anything) ---- */
function report270(){try{const g=acc270(),b=blocked270()?1:0,v=(typeof FB!="undefined"&&FB.ver)||"",o=st.acc270&&typeof st.acc270=="object"?st.acc270:{};
 if(o.g===g&&(o.b||0)===b&&o.v===v)return;st.acc270=Object.assign({},o,{g,b,v,at:Date.now()});if(!b)delete st.acc270.b;save()}catch(e){}}
function lk270(e){try{if(!FLAG("paywall")||!SS||SS.kind!="lesson"||!SS.l)return;const k="lk270"+e;if(SS[k])return;SS[k]=1;
 if(open176(SS.l))return;const o=st.acc270&&typeof st.acc270=="object"?st.acc270:{},lk=Array.isArray(o.lk)?o.lk.slice():[];
 lk.push({id:String(SS.l.id).slice(0,120),e,t:Date.now(),u:uid270()});st.acc270=Object.assign({},o,{lk:lk.slice(-20)});save()}catch(x){}}
try{const _cs270=cardScreen;cardScreen=function(){lk270("open");return _cs270.apply(this,arguments)}}catch(e){}
try{const _sq270=showQ;showQ=function(){lk270("open");return _sq270.apply(this,arguments)}}catch(e){}
/* before calling through, isDone(l) is still the state from before this finish, so a lesson that was locked counts */
try{const _fs270=finishSession;finishSession=function(){lk270("done");return _fs270.apply(this,arguments)}}catch(e){}
/* lk can shrink under newer-wins sync, so it merges entry by entry (progress rule 2) */
try{const _mp270=mergeP28;mergeP28=function(a,b){const m=_mp270.apply(this,arguments);try{const A=a&&a.acc270,B=b&&b.acc270;
 const la=A&&Array.isArray(A.lk)?A.lk:[],lb=B&&Array.isArray(B.lk)?B.lk:[];if(m&&(la.length||lb.length)){const seen=new Set(),all=[];
  la.concat(lb).filter(x=>x&&typeof x=="object").sort((x,y)=>(+x.t||0)-(+y.t||0)).forEach(x=>{const k=x.id+"|"+x.e+"|"+x.t;if(!seen.has(k)){seen.add(k);all.push(x)}});
  m.acc270=Object.assign({},m.acc270||A||B,{lk:all.slice(-20)})}}catch(e){}return m}}catch(e){}
/* account deletion: the cache goes with the account */
try{const _dg270=del136Go;del136Go=function(){try{localStorage.removeItem(TST270.K)}catch(e){}return _dg270.apply(this,arguments)}}catch(e){}

/* ---- 6. Settings row + sheet ---- */
function idText270(){const u=uid270(),n=String((st&&st.nick)||"").slice(0,30),where=window.APP&&APP.native?"iOS app":"website";
 return `Tolerance tester ID: ${u}${n?` (${n})`:""} · ${where}`}
function row270(){const on=tester270();return `<button class="row" id="tst270" onclick="tstSheet270()"><span><b>Tester access</b><small>${on?"Every course is open while you test":"Copy your ID to ask for tester access"}</small></span><span class="val">${on?"On":"Off"}</span>${IC.chevR}</button>`}
function tstSheet270(){const u=uid270(),on=tester270(),c=tstGet270(),app=!!(window.APP&&APP.native);
 const until=on&&c&&typeof c.until=="number"?new Date(c.until).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}):"";
 const g=(()=>{try{return !app&&typeof g66Google=="function"&&g66Google()}catch(e){return null}})();
 sheet(`<p class="kick blue">Tester access</p><h2 class="sht">${on?"On":"Off"}</h2>
 <p class="body">${on?`Every course and unit is open on this ${app?"app":"browser"} while you test${until?`, until ${esc(until)}`:""}. Your progress is yours either way.`:`Testers get every course free. To ask for it, copy your ID and send it to the person who invited you, or paste it into ${app?"Report a problem":"Send feedback"}.`}</p>
 ${u?`<div class="fc32"><code id="tsid270" class="mono" style="white-space:normal;word-break:break-all;font-size:13px">${esc(u)}</code><button class="btn ghost sm" onclick="tstCopy270(this)">Copy my ID</button></div>`:`<p class="body">No ID yet: connect to the internet and open this again.</p>`}
 <p class="body" style="color:var(--mu);font-size:13px;margin-top:12px">This ID belongs to this ${app?"app":"browser"}. ${app?"The app and the website have different IDs, so send the one from where you want access.":g?"You're signed in with Google, so this ID follows your Google account on the website.":"The app and the website (and each browser) have different IDs, unless you sign in with Google on the website."}</p>
 <button class="btn" onclick="closeSheet()">Done</button>`,"var(--blue)")}
async function tstCopy270(b){const t=idText270();try{await navigator.clipboard.writeText(t);b.textContent="Copied"}
 catch(e){try{const el=$("#tsid270"),r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="Selected"}catch(x){}}}
/* Placement: at the end of the group holding "Restore progress" (#rsrow27), wherever the Settings hub (v269) puts that
   row; otherwise the end of the first settings group. Idempotent, so a hub page that re-renders can call it again. */
function tstRow270(){try{if(document.getElementById("tst270"))return;const a=document.getElementById("rsrow27")||document.getElementById("gsrow66");
 if(a){(a.closest(".group")||a.parentElement).insertAdjacentHTML("beforeend",row270());return}const g=document.querySelector(".pad .group");if(g&&view=="settings")g.insertAdjacentHTML("beforeend",row270())}catch(e){}}
try{window.SETTINGS_ROWS=(window.SETTINGS_ROWS||[]).concat([{cat:"account",id:"tst270",html:row270,place:tstRow270}])}catch(e){}
try{const _set270=settings;settings=function(){const r=_set270.apply(this,arguments);tstRow270();return r}}catch(e){}
