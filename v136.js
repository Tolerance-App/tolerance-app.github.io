/* ===== v136 (2026-12-03): privacy policy, terms, "learning only" line, and Delete my account and data =====
   Seth: "Cannot be sued or anything like that from this app." Also needed for TestFlight / the App Store (Apple wants a
   privacy policy URL and in-app account deletion). Seth's answers: contact = a new app email (until it exists the pages
   point to Send feedback; fill in #contact on both pages), minimum age 13, delete removes ev/ stats records too.
   1. privacy.html and terms.html (style legal.css): drafts for a lawyer's review (CU Student Legal Services). The terms'
      "For learning only, not engineering advice" box is the important part.
   2. Settings gets a "Privacy and account" group before the copyright line: Privacy policy, Terms of use, Delete my
      account and data. The copyright line gains "For learning only, not engineering advice."
   3. Delete my account and data: type DELETE to confirm; needs a connection. Order matters, because sync re-uploads
      progress while the app runs: sync is stopped first (NET.dead136), then ev/ records (found with a Firestore REST
      query on u == own uid, since fbsdk.js has no query export; rules b136 allow owners to list and delete their own),
      then fb/, people/, progress_bak, progress, then the Firebase account itself (sign out if Google wants a recent
      sign-in), then this origin's localStorage, then a reload into a fresh start. If the stats step fails (offline,
      rules not published yet) nothing else is touched and the app keeps working. Progress rule note: this is the one
      place the app deletes progress, only after the user types DELETE. */
FB.ver="b136";
const PROJ136="tolerance-fe244";

/* ---------- 1. sync stays off while an account is being deleted ---------- */
try{const _pp136=pushProgress;pushProgress=async function(){if(NET.dead136)return;return _pp136.apply(this,arguments)}}catch(e){}
try{const _pe136=pushPeople;pushPeople=async function(){if(NET.dead136)return;return _pe136.apply(this,arguments)}}catch(e){}
try{const _ef136=evFlush34;evFlush34=async function(){if(NET.dead136)return;return _ef136.apply(this,arguments)}}catch(e){}

/* ---------- 2. Settings: privacy, terms, delete ---------- */
try{const _set136=settings;settings=function(){const r=_set136.apply(this,arguments);try{const cl=$("#copyline");if(cl&&!$("#priv136")){
 cl.insertAdjacentHTML("beforebegin",`<p class="gl">Privacy and account</p><div class="group" id="priv136">
<button class="row" onclick="location.href='privacy.html'"><span><b>Privacy policy</b><small>What the app keeps, where it goes, how to delete it</small></span>${IC.chevR}</button>
<button class="row" onclick="location.href='terms.html'"><span><b>Terms of use</b><small>For learning only, not engineering advice</small></span>${IC.chevR}</button>
<button class="row" id="del136" onclick="del136Sheet()"><span><b>Delete my account and data</b><small>Removes your progress, stats, feedback and account for good</small></span>${IC.chevR}</button></div>`);
 if(!cl.dataset.t136){cl.dataset.t136=1;cl.insertAdjacentHTML("beforeend","<br>For learning only, not engineering advice: don’t use it to design or check anything real.")}}}catch(e){}return r}}catch(e){}

/* ---------- 3. delete my account and data ---------- */
let DEL136={busy:false};
function del136Sheet(){if(DEL136.busy)return;
 sheet(`<p class="kick">Delete account</p><h2 class="sht">Delete everything?</h2>
<p class="body">This removes your progress and its backup, lesson stats, feedback and error reports, your friend card and your account, then starts the app fresh on this device. <b>It can’t be undone.</b></p>
<p class="body">Copies on other phones or browsers stay there until you delete them there too.</p>
<p class="body">Type <b>DELETE</b> to confirm.</p>
<input id="del136in" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Type DELETE to confirm" style="width:100%;font:inherit;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#333);background:transparent;color:inherit;margin:4px 0 12px" oninput="del136Arm()">
<p class="body" id="del136msg" role="status"></p>
<button class="btn" id="del136go" style="background:var(--bad);border-color:var(--bad)" disabled onclick="del136Go()">Delete my account and data</button>
<button class="btn ghost" onclick="closeSheet()">Cancel</button>`,"var(--orange,#ff9f43)")}
function del136Arm(){const i=$("#del136in"),b=$("#del136go");if(i&&b)b.disabled=DEL136.busy||i.value.trim().toUpperCase()!="DELETE"}
function del136Msg(t){const m=$("#del136msg");if(m)m.textContent=t}
async function del136Ev(uid,user){
 if(!user||typeof user.getIdToken!="function")throw new Error("no token");
 const url=`https://firestore.googleapis.com/v1/projects/${PROJ136}/databases/(default)/documents:runQuery`;
 for(let round=0;round<60;round++){const tok=await user.getIdToken();
  const res=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+tok},
   body:JSON.stringify({structuredQuery:{from:[{collectionId:"ev"}],select:{fields:[{fieldPath:"u"}]},
    where:{fieldFilter:{field:{fieldPath:"u"},op:"EQUAL",value:{stringValue:uid}}},limit:300}})});
  if(!res.ok)throw new Error("stats query "+res.status);
  const ids=(await res.json()).map(x=>x&&x.document&&x.document.name).filter(Boolean).map(n=>n.split("/").pop());
  if(!ids.length)return;
  for(let i=0;i<ids.length;i+=25)await Promise.all(ids.slice(i,i+25).map(id=>NET.db.doc("ev/"+id).delete()));
  del136Msg("Deleting lesson stats…")}
 throw new Error("too many stats records")}
function del136Fail(e){del136Msg("Your progress, stats, feedback and friend card were deleted, but the sign-in record couldn’t be removed ("+String(e&&(e.code||e.message)||e).slice(0,50)+"). Tap Retry. If it keeps failing, email tolerance.app.help@gmail.com and we’ll remove it.");
 const b=$("#del136go"),i=$("#del136in");if(i)i.style.display="none";if(b){b.disabled=false;b.textContent="Retry";b.setAttribute("onclick","del136Retry()")}}
async function del136Retry(){const b=$("#del136go");if(b)b.disabled=true;let user=null;
 try{user=window.FBSDK&&FBSDK.getAuth?FBSDK.getAuth().currentUser:null}catch(e){}
 try{if(user&&typeof user.delete=="function")await user.delete();try{await FBSDK.getAuth().signOut()}catch(x){}}catch(e){del136Fail(e);return}
 try{localStorage.clear()}catch(e){}try{sessionStorage.clear()}catch(e){}
 del136Msg("Done. Starting fresh…");setTimeout(()=>location.replace(location.pathname),900)}
async function del136Go(){const i=$("#del136in");if(DEL136.busy||!i||i.value.trim().toUpperCase()!="DELETE")return;
 if(!NET.db||!NET.uid||navigator.onLine===false){del136Msg("This needs an internet connection. Nothing was deleted.");return}
 DEL136.busy=true;del136Arm();const uid=NET.uid;let user=null;
 try{user=window.FBSDK&&FBSDK.getAuth?FBSDK.getAuth().currentUser:null}catch(e){}
 NET.dead136=1;
 try{del136Msg("Deleting lesson stats…");await del136Ev(uid,user)}
 catch(e){NET.dead136=0;DEL136.busy=false;del136Arm();
  del136Msg("Couldn’t reach the server to delete your lesson stats, so nothing was deleted. Try again in a minute. ("+String(e&&(e.code||e.message)||e).slice(0,60)+")");return}
 try{del136Msg("Deleting progress, feedback and friend card…");
  for(const p of ["fb/"+uid,"people/"+uid,"data/users/"+uid+"/progress_bak","data/users/"+uid+"/progress"])await NET.db.doc(p).delete();
 }catch(e){NET.dead136=0;DEL136.busy=false;del136Arm();
  del136Msg("Something failed partway, so some data may remain. Try again. ("+String(e&&(e.code||e.message)||e).slice(0,60)+")");return}
 del136Msg("Deleting your account…");
 let derr136=null;
 try{if(user&&typeof user.delete=="function")await user.delete()}catch(e){derr136=e}
 /* b289: if the sign-in record itself couldn't be removed, say so (stay signed in so Retry can finish it) instead of "Done" */
 if(!derr136){}else{try{localStorage.clear()}catch(e){}try{sessionStorage.clear()}catch(e){}DEL136.busy=false;del136Fail(derr136);return}
 try{localStorage.clear()}catch(e){}try{sessionStorage.clear()}catch(e){}
 del136Msg("Done. Starting fresh…");setTimeout(()=>location.replace(location.pathname),900)}

try{NEWS.unshift({d:"2026-12-03",t:["Settings has a privacy policy, terms of use, and Delete my account and data."]})}catch(e){}
