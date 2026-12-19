/* ===== v289 (2026-12-07): App Store review fixes (docs/APPSTORE_REVIEW_PLAN.md rows 1-8, 13) =====
   Everything is gated by APP.native (v219) except section 7, so the website behaves as before.
   1. What's new in the app: only "Version 1.0" and entries marked app:1. The sheet filters NEWS while it renders and
      puts the list back, so later layers that NEWS.unshift cannot push dev notes into the app (Guideline 2.2).
   2. Author tools (paste lesson JSON) are removed from Settings in the app (2.3.1 / 2.5.2). st.custom is never touched.
   3. FLAG() is baked in the app: nav2, chipfb, partial on; paywall only when APP.iap; everything else off. cfg/app,
      ?flag= and tol_f239 are ignored, so nothing can be switched on after review (2.3.1).
   4. Feedback never shows the Google Form link in the app (FB.form emptied; v274 queues in tol_fbq and sends).
   5. Friends: a "Report" button per friend (queued like feedback, type "report", reaches fb/{uid}) and a small word
      filter on the nickname (Guideline 1.2, user-generated content). Works on the web too.
   6. Friends row text "Off here: open the published page..." becomes "Needs a connection" in the app.
   7. Account deletion's honest failure message lives in v136.js (del136Fail / del136Retry); web and app.
      esc() was left alone: escaping ' would show &#39; anywhere esc() output lands in text, and no injection path
      through ' was found. */

try{FB.ver="b289"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:["Friends: a Report button next to each friend, and names friends see are checked for slurs.","Deleting your account now says so plainly if one step couldn't finish, with a Retry button."]})}catch(e){}

/* ---------- 5. nickname filter + friend report (web and app) ---------- */
const BAD289=["fuck","fucker","fucking","motherfucker","shit","bullshit","bitch","bastard","asshole","cunt","pussy","slut","whore",
 "nigger","nigga","faggot","fag","dyke","tranny","retard","retarded","kike","spic","chink","gook","wetback","coon","rapist","nazi","hitler","porn","twat","wank"];
function badNick289(t){try{
 const m={"0":"o","1":"i","3":"e","4":"a","5":"s","7":"t","@":"a","$":"s","!":"i","+":"t"};
 const n=String(t||"").toLowerCase().replace(/[013457@$!+]/g,c=>m[c]);
 const words=n.split(/[^a-z]+/).filter(Boolean);
 return words.some(w=>BAD289.includes(w)||BAD289.includes(w.replace(/(.)\1+/g,"$1"))||BAD289.includes(w.replace(/(.)\1{2,}/g,"$1$1")))}catch(e){return false}}
try{const _nk289=nick32;nick32=function(){const i=$("#nk32"),v=(i&&i.value)||"";
 if(badNick289(v)){const m=$("#fm32");const t="Please pick a different name. Friends will see this one.";
  if(m){m.style.color="var(--bad)";m.textContent=t}else try{toast48(t)}catch(e){}return}
 return _nk289.apply(this,arguments)}}catch(e){}

/* one queue for reports: in the app the v274 queue (tol_fbq, flushed to fb/{uid}); on the web a direct write */
async function send289(r){
 if(window.APP&&APP.native){try{let a=[];try{a=JSON.parse(localStorage.getItem("tol_fbq")||"[]")}catch(e){}if(!Array.isArray(a))a=[];
   if(!a.some(x=>x&&x.id==r.id))a.push(r);localStorage.setItem("tol_fbq",JSON.stringify(a.slice(-50)));
   try{if(typeof window.flush274=="function")window.flush274()}catch(e){}return true}catch(e){return false}}
 try{const d=NET.db.doc("fb/"+NET.uid),s=await d.get(),items=(s.exists&&Array.isArray(s.data().items)?s.data().items:[]).slice(-199);
  items.push(r);await d.set({items,n:items.length,last:r.ts});return true}catch(e){return false}}
function report289(id){try{
 const nick=(NET.names&&NET.names[id])||((NET.people||[]).find(p=>p.id==id)||{}).nick||"";
 const r={id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),ts:new Date().toISOString(),ver:FB.ver,who:st.who||"",app:FB.app,type:"report",
  reason:"Friend report",text:("Friend code "+id+(nick?", name "+nick:"")).slice(0,300),view:"friends",friend:id,fnick:String(nick).slice(0,40),
  vp:innerWidth+"x"+innerHeight,theme:document.documentElement.dataset.theme||""};
 send289(r).then(ok=>{try{toast48(ok?"Thanks. We’ll look at it.":"Couldn’t send that. Try again when you’re online.")}catch(e){}})}catch(e){}}
try{document.head.insertAdjacentHTML("beforeend",`<style id="css289">.rp289{flex:none;margin-right:6px;padding:4px 8px;border:1px solid var(--line);border-radius:999px;background:none;color:var(--mu);font:inherit;font-size:12px;cursor:pointer}</style>`)}catch(e){}
try{const _fs289=friendsSheet;friendsSheet=function(){const r=_fs289.apply(this,arguments);try{
 document.querySelectorAll("#scrim .brow:not(.me) .fx32").forEach(x=>{if(x.previousElementSibling&&x.previousElementSibling.classList.contains("rp289"))return;
  const m=/unfriend32\('([^']+)'\)/.exec(x.getAttribute("onclick")||"");if(!m)return;
  const b=document.createElement("button");b.type="button";b.className="rp289";b.textContent="Report";b.setAttribute("aria-label","Report this friend");
  b.onclick=()=>{report289(m[1]);b.disabled=true;b.textContent="Reported"};x.before(b)})}catch(e){}return r}}catch(e){}

if(window.APP&&APP.native){
/* ---------- 1. What's new: only the 1.0 entry and app:1 entries ---------- */
try{const _ns289=newsSheet;newsSheet=function(){const all=NEWS.slice();
 const keep=all.filter(n=>n&&(n.app||n.d=="Version 1.0"));all.forEach(n=>{if(n&&n.d=="Version 1.0")n.app=1});
 const first=all[0]&&all[0].d;
 try{NEWS.splice(0,NEWS.length,...(keep.length?keep:all.slice(0,1)));return _ns289.apply(this,arguments)}
 finally{NEWS.splice(0,NEWS.length,...all);try{st.seenNews=first;save()}catch(e){}}}}catch(e){}

/* ---------- 2. no Author tools ---------- */
try{imp=function(){}}catch(e){}
try{const _set289=settings;settings=function(){const r=_set289.apply(this,arguments);try{
 document.querySelectorAll("#js,.pad [onclick^='st.dev=']").forEach(x=>{const g=x.closest(".group");if(!g||g.dataset.x289)return;g.dataset.x289=1;
  const h=g.previousElementSibling;if(h&&h.classList.contains("gl"))h.remove();g.remove()});
 /* 6. friends row wording */
 document.querySelectorAll('button.row[onclick="friendsSheet()"] small').forEach(s=>{if(/^(Off here|Friends need the online backup)/.test(s.textContent))s.textContent="Needs a connection"})
}catch(e){}return r}}catch(e){}

/* ---------- 3. flags baked ---------- */
try{const _fl289=FLAG;FLAG=function(name){
 if(name=="nav2"||name=="chipfb"||name=="partial")return true;
 if(name=="paywall")return !!APP.iap&&!!_fl289.apply(this,arguments);
 return false}}catch(e){}

/* ---------- 4. no Google Form link ---------- */
try{FB.form=""}catch(e){}
}
