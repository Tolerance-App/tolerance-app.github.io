/* ===== v141 (2026-12-04): launch plan Phase 2 — Resume card at 15 min; Today's lesson picks the lowest level =====
   (Ported 2026-12-06 from branch launch-p0-3, where this was v141.)

   1. Return to Home at 15 min (LAUNCH_PLAN Phase 2, Seth 2026-12-04: "Away 15 min or more → open Home, with an
      obvious 'Pick up where you left off' card. Under 15 min → resume the lesson.")
      Before: v44 resumed the lesson silently for up to 1 h (RS44_MS) and after that threw the saved spot away.
      Now:
      - Away < 15 min (app hidden, or reopened): the lesson resumes as before.
      - Away ≥ 15 min: the app opens Home and keeps the saved spot. A Resume card sticks under the top bar
        (the path scrolls to the bottom, so a card at the very top would be off-screen): course,
        lesson title and "question 4 of 8" (or "card 2 of 5"); one tap goes back in exactly where it was.
      - The card goes when the lesson is finished, quit with ✕, or dismissed. The saved spot still expires at
        RS_MAX_H (12 h).
      How: rsTry (wrapped by v44) is wrapped again: a spot ≥ 15 min old is not resumed automatically (and v44's 1 h
      clear is never reached). Tapping the card refreshes the spot's timestamp and calls rsTry, so every older check
      passes. A capture-phase visibilitychange listener handles "away" before v44's listener: it saves the spot, sets
      SS=null (so v44's own branch does nothing) and opens Home. The spot is also stashed when the app hides and put
      back if anything (an older engine running v44's listener first) cleared it.

   2. Today's lesson (Seth: "Why 'Beam calculations and design checks'? I keep landing on it.")
      Cause: dailyPick took the FIRST open, unfinished lesson in path order of the current course. The v25 note
      (FLOW-01) says "path order, lowest level first", but the code never sorted by level. In Mechanical the path
      lists Structures (mech4 L3 → mech-beams-2 L4) before Shear (L2) and Thermal/Fluids (L1), so once placement or
      mech4 opened mech-beams-2, it won every day until it was done (and a skipped pick comes back the next day).
      Now: among open, unfinished lessons of the course, the lowest level wins; ties keep path order. Same course
      logic as before (current course, then the other picked courses). Today's pick is re-made once on upgrade
      unless it was already finished today. The card already shows the course name ("Mechanical · Structures ·
      Level 4"), so that part needed no change.
*/
FB.ver="b164";

/* ---------- 2. Today's lesson: lowest level first ---------- */
const DP141="lv1";
dailyPick=function(){const k=dayKey();st.daily=st.daily||{};
 if(st.daily.d==k&&st.daily.id&&(st.daily.p==DP141||dailyDone())){const h=LS.find(l=>l.id==st.daily.id);if(h)return h}
 const ord=s=>{let best=null;try{tree(s).forEach(sec=>sec.units.forEach(u=>u.ls.forEach(l=>{if(!isDone(l)&&isOpen(l)&&(!best||l.lv<best.lv))best=l})))}catch(e){}return best};
 let l=ord(curSub().id);if(!l)for(const s of st.subj){l=ord(s);if(l)break}
 if(!l)return null;st.daily={...st.daily,d:k,id:l.id,p:DP141};save();return l};

/* ---------- 1. Resume card ---------- */
const RS141_MS=15*60e3;
let RS141_GO=false,RS141_HID=0,RS141_STASH=null;
const rsAge141=r=>Date.now()-((r&&r.ts)||0);
const rsLive141=()=>{const r=st.resume;return !!(r&&!SS&&rsAge141(r)<=RS_MAX_H*36e5&&st.subj&&st.subj.length&&st.placed)};

try{const _rsTry141=rsTry;rsTry=function(){try{const r=st.resume;
  if(r&&!RS141_GO&&rsAge141(r)>=RS141_MS){if(rsAge141(r)>RS_MAX_H*36e5)rsClear();return false}}catch(e){}
  return _rsTry141.apply(this,arguments)}}catch(e){}

function rsGo141(){const r=st.resume;if(!r)return;r.ts=Date.now();save();RS141_GO=true;
 try{if(!rsTry()){rsClear();home()}}finally{RS141_GO=false}}
function rsDismiss141(ev){try{if(ev)ev.stopPropagation()}catch(e){}rsClear();const c=$("#rs141");if(c)c.remove()}

function rsInfo141(){const r=st.resume;if(!r)return null;let title="",sub=null,where="";
 if(r.kind=="lesson"){const l=LS.find(x=>x.id==r.lid);if(!l)return null;title=l.title;sub=SUB.find(s=>s.id==l.sub)}
 else if(r.kind=="review"){const sid=String(r.uk||"").split("|")[0];sub=SUB.find(s=>s.id==sid);title="Unit review"+(String(r.uk||"").split("|")[1]?" · "+String(r.uk).split("|")[1]:"")}
 else title="Practice";
 const n=r.keys&&r.keys.length;
 if(n)where=`Question ${Math.min((r.i||0)+(r.busy?2:1),n)} of ${n}`;
 else if(r.kind=="lesson"){const l=LS.find(x=>x.id==r.lid),nc=l&&l.cards?l.cards.length:0;where=nc?`Card ${Math.min((r.ci||0)+1,nc)} of ${nc}`:"Lesson started"}
 return {title,sub,where}}

function rsCard141(){const i=rsInfo141();if(!i)return"";const c=i.sub?i.sub.c:"var(--blue)";
 return `<div class="rs141" id="rs141" style="--uc:${c}" role="button" tabindex="0" onclick="rsGo141()" onkeydown="if(event.key=='Enter'||event.key==' '){event.preventDefault();rsGo141()}" aria-label="Pick up where you left off: ${esc(i.title)}, ${esc(i.where)}">
<div class="grow"><small>Pick up where you left off</small><b>${esc(i.title)}</b><span class="rs141m">${i.sub?esc(i.sub.n)+" · ":""}<span class="mono">${esc(i.where)}</span></span></div>
<span class="btn sm">Resume</span><button class="rs141x" onclick="rsDismiss141(event)" aria-label="Dismiss">×</button></div>`}

try{const s=document.createElement("style");s.id="v141css";s.textContent=
 `.rs141{position:sticky;top:50px;z-index:19;display:flex;align-items:center;gap:10px;margin:8px 14px 12px;box-shadow:0 6px 18px -6px rgba(0,0,0,.45);padding:11px 8px 11px 12px;border-radius:var(--r);border:1px solid color-mix(in srgb,var(--uc) 55%,var(--line));background:var(--s1);cursor:pointer}
.rs141 .grow{min-width:0;display:flex;flex-direction:column;gap:2px}
.rs141 small{color:var(--uc);font-weight:600;font-size:12px}
.rs141 b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rs141m{color:var(--mu);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rs141 .btn.sm{flex:none;pointer-events:none}
.rs141x{flex:none;width:36px;height:44px;border:0;background:none;color:var(--mu);font-size:22px;line-height:1;cursor:pointer}`;
 document.head.appendChild(s)}catch(e){}

try{const _learn141=learn;learn=function(){const r=_learn141.apply(this,arguments);
  try{if(!SS&&st.resume&&rsAge141(st.resume)>RS_MAX_H*36e5)rsClear();
   if(view=="learn"&&rsLive141()&&!$("#rs141")){const tb=document.querySelector(".screen>header.topbar");const h=rsCard141();
   if(h){if(tb){tb.insertAdjacentHTML("afterend",h);const c=$("#rs141");if(c)c.style.top=Math.round(tb.getBoundingClientRect().height)+"px"}else{const sc=$(".screen");if(sc)sc.insertAdjacentHTML("afterbegin",h)}}}}catch(e){}
  return r}}catch(e){}

/* a saved spot beats the once-a-day "Today's lesson" splash: Home opens with the Resume card on top instead
   (the Today's lesson card is still on Home, right below) */
try{const _daily141=daily;daily=function(){if(rsLive141())return false;return _daily141.apply(this,arguments)}}catch(e){}

/* away ≥ 15 min → Home with the card (capture phase: runs before v44's listener) */
document.addEventListener("visibilitychange",()=>{try{
 if(document.hidden){RS141_HID=Date.now();try{rsSave()}catch(e){}RS141_STASH=st.resume?{...st.resume}:null;return}
 const away=RS141_HID?Date.now()-RS141_HID:0;RS141_HID=0;
 if(away>=RS141_MS&&SS&&/^(lesson|review|practice)$/.test(SS.kind)){
  if(!st.resume&&RS141_STASH)st.resume=RS141_STASH;
  SS=null;try{closeSheet()}catch(e){}view="home";save();home()}
 else if(away>=RS141_MS&&!SS&&!st.resume&&RS141_STASH&&rsAge141(RS141_STASH)<=RS_MAX_H*36e5){st.resume=RS141_STASH;save();if(view=="learn")home()}
 RS141_STASH=null;
}catch(e){}},true);
try{NEWS.unshift({d:"2026-12-06",t:["Away from a lesson for 15 minutes or more? The app now opens Home with a “Pick up where you left off” card instead of dropping you back mid-question. One tap takes you back to the same spot.","Today’s lesson now picks the lowest-level open lesson in your course, so it no longer jumps ahead to an advanced lesson you haven’t reached."]})}catch(e){}

/* ===== v142 (2026-12-04): launch plan Phase 0 + Phase 3 (web parts) — kill switch, network timeouts, crash screen,
   accessibility, pinch zoom =====
   (Part two of v164; this was v142 on branch launch-p0-3.)

   1. Remote kill switch (Phase 0). Big features ship dark and are turned on (or off, in seconds) from Firestore without
      a deploy. Doc cfg/app (admin-write, readable by any signed-in app; rule drafted in firestore.rules, NOT published
      yet — Seth publishes it by hand):
        { paywall:false, notif:false, haptics:false, newHome:false,      // on for everyone when true
          beta:{ newHome:["<uid>", …] } }                                // on only for these devices
      In code: FLAG("newHome") → true/false. Read once per launch after sign-in, cached in localStorage tol_cfg so it
      works offline and on the next cold start before the network answers. Unknown flags and a missing doc are false.
      Seth can also force a flag on his own device with ?flag=newHome (kept in sessionStorage for the visit only).
      Nothing uses a flag yet; Phase 5/6/8/9 features check it.

   2. Network timeouts (Phase 3, round-2 §3.2). No fetch had a timeout. version.json checks (v42, v56) now give up
      after 8 s instead of hanging. Firestore calls are deliberately NOT timed out: a timed-out cloud read followed by
      a successful write could push a stale local copy (pushProgress writes local when the read fails).

   3. "Something went wrong" screen (Phase 3). If the app throws while starting and nothing is on screen, the page
      used to stay blank. Now, 4 s after load, a blank page with a recorded error shows a plain card with Reload and
      "Copy details" (the error text, for a flag). A page that rendered normally is never covered.

   4. Accessibility (Phase 3, items 36–37). Figures and demo drawings are SVG with no text alternative. Every SVG that
      is not inside a button/link gets role="img" and an aria-label (its <title>, the figure caption, or the lesson
      title + "figure"); icons inside buttons/links get aria-hidden, since the button already has a label. Runs on
      each render (MutationObserver, batched once per frame).

   5. Pinch zoom (Phase 3, round-2 §2). The viewport had maximum-scale=1, user-scalable=no, which blocks zoom for
      everyone (an accessibility failure). index.html's meta now allows zoom. To keep iOS from zooming into text boxes
      on focus, any input/textarea/select computing under 16 px is bumped to 16 px when focused (index.html line ~1015
      already forces 16 px on most). touch-action:manipulation keeps double-tap from zooming on buttons.
      Needs a real-iPhone check on staging (no screen should jump on focus).
*/

/* ---------- 1. kill switch ---------- */
let CFG142={};
try{CFG142=JSON.parse(localStorage.getItem("tol_cfg")||"{}")||{}}catch(e){CFG142={}}
try{const q=new URLSearchParams(location.search).get("flag");if(q)sessionStorage.setItem("tol_flag",q)}catch(e){}
function FLAG(name){try{
 const ss=(sessionStorage.getItem("tol_flag")||"").split(",");if(ss.includes(name))return true;
 if(CFG142[name]===true)return true;
 const b=CFG142.beta&&CFG142.beta[name];return Array.isArray(b)&&!!NET.uid&&b.includes(NET.uid)}catch(e){return false}}
async function cfgLoad142(){try{if(!NET||!NET.db)return;const s=await NET.db.doc("cfg/app").get();
 const d=s&&s.exists?(s.data()||{}):{};const keep={};
 Object.keys(d).forEach(k=>{if(typeof d[k]=="boolean")keep[k]=d[k]});
 if(d.beta&&typeof d.beta=="object"){keep.beta={};Object.keys(d.beta).forEach(k=>{if(Array.isArray(d.beta[k]))keep.beta[k]=d.beta[k].filter(x=>typeof x=="string").slice(0,50)})}
 CFG142=keep;localStorage.setItem("tol_cfg",JSON.stringify(keep))}catch(e){/* offline or rule not published yet: keep the cached flags */}}
try{let n142=0;const t142=setInterval(()=>{n142++;if(typeof NET!="undefined"&&NET.db&&NET.uid){clearInterval(t142);cfgLoad142()}else if(n142>60)clearInterval(t142)},1000)}catch(e){}

/* ---------- 2. fetch timeouts for version checks ---------- */
try{const _fetch142=window.fetch;window.fetch=function(u,o){try{
  const url=typeof u=="string"?u:(u&&u.url)||"";
  if(/(^|\/)version\.json(\?|$)/.test(url)&&!(o&&o.signal)&&typeof AbortController!="undefined"){
   const ac=new AbortController(),t=setTimeout(()=>ac.abort(),8000);
   return _fetch142.call(this,u,Object.assign({},o||{},{signal:ac.signal})).finally(()=>clearTimeout(t))}}catch(e){}
  return _fetch142.apply(this,arguments)}}catch(e){}

/* ---------- 3. crash screen ---------- */
const ERR142=[];
window.addEventListener("error",e=>{try{ERR142.push(String(e.message||e.error||"error")+(e.filename?" @ "+e.filename.split("/").pop()+":"+e.lineno:""))}catch(x){}});
window.addEventListener("unhandledrejection",e=>{try{ERR142.push("promise: "+String(e.reason&&e.reason.message||e.reason))}catch(x){}});
function crash142(){try{if(!ERR142.length)return;
 const app=document.querySelector(".screen,.lesson,.onb,#app>*,.shell");const txt=(document.body.innerText||"").trim();
 if(app||txt.length>40)return;
 const d=document.createElement("div");d.id="crash142";d.setAttribute("role","alert");
 d.innerHTML=`<div class="c142"><h2>Something went wrong</h2><p>Tolerance couldn't start. Your progress is still saved on this device. Reloading usually fixes it.</p><button class="btn" onclick="location.reload()">Reload</button><button class="btn ghost" id="c142copy">Copy details</button></div>`;
 document.body.appendChild(d);
 const c=document.getElementById("c142copy");if(c)c.onclick=()=>{try{navigator.clipboard.writeText((FB.ver||"")+"\n"+navigator.userAgent+"\n"+ERR142.slice(0,8).join("\n"));c.textContent="Copied"}catch(e){}}}catch(e){}}
window.addEventListener("load",()=>setTimeout(crash142,4000));

/* ---------- 4. SVG text alternatives ---------- */
function a11y142(root){try{(root||document).querySelectorAll("svg:not([data-a11y])").forEach(s=>{s.setAttribute("data-a11y","1");
  if(s.closest("button,a,[role=button],.btn")){if(!s.hasAttribute("aria-label"))s.setAttribute("aria-hidden","true");return}
  if(s.getAttribute("aria-hidden")=="true"||s.hasAttribute("aria-label"))return;
  const r=s.getBoundingClientRect();if(r.width&&r.width<28&&r.height<28){s.setAttribute("aria-hidden","true");return}
  const t=s.querySelector("title");const fig=s.closest("figure,.fig");const cap=fig&&fig.querySelector("figcaption,.cap,.figcap");
  let lab=(t&&t.textContent.trim())||(cap&&cap.textContent.trim())||"";
  if(!lab){try{lab=(typeof SS!="undefined"&&SS&&SS.l?SS.l.title+": ":"")+"figure"}catch(e){lab="Figure"}}
  s.setAttribute("role","img");s.setAttribute("aria-label",lab.slice(0,200))})}catch(e){}}
try{let raf142=0;new MutationObserver(()=>{if(raf142)return;raf142=requestAnimationFrame(()=>{raf142=0;a11y142()})}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}

/* ---------- 5. inputs ≥ 16 px on focus (zoom is unlocked in index.html's viewport meta) ---------- */
document.addEventListener("focusin",e=>{try{const t=e.target;if(!t||!/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
 if(/^(range|checkbox|radio|button|submit|color|file)$/.test(t.type||""))return;
 if(parseFloat(getComputedStyle(t).fontSize)<16)t.style.fontSize="16px"}catch(x){}},true);

try{const s=document.createElement("style");s.id="v142css";s.textContent=
 `html{touch-action:manipulation}
#crash142{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;background:#0b0e13;color:#e8ecf3;font-family:Inter,system-ui,sans-serif}
#crash142 .c142{max-width:340px;text-align:left}
#crash142 h2{font-size:20px;margin:0 0 8px}
#crash142 p{color:#9aa4b5;font-size:15px;line-height:1.45;margin:0 0 18px}
#crash142 .btn{display:block;width:100%;margin-top:10px;padding:13px;border-radius:11px;border:0;background:#3B8BFF;color:#fff;font-size:16px;font-weight:600}
#crash142 .btn.ghost{background:none;border:1px solid #2a3140;color:#c8d0dc}`;
 document.head.appendChild(s)}catch(e){}

/* ---------- 6. staging badge (Phase 0): on tolerance-staging.github.io only, a small tag so a staging build is never
   mistaken for the real app. Shows the build and branch (staging.json is written by the deploy workflow). ---------- */
try{if(/(^|\.)tolerance-staging\.github\.io$/.test(location.hostname)){
 const tg=document.createElement("div");tg.id="stg142";tg.textContent="STAGING "+FB.ver;
 tg.style.cssText="position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 2px);z-index:99999;padding:1px 8px;border-radius:6px;background:#ff8a3d;color:#111;font:700 10px/16px ui-monospace,monospace;pointer-events:none;opacity:.9";
 document.addEventListener("DOMContentLoaded",()=>document.body.appendChild(tg));
 fetch("staging.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.branch)tg.textContent="STAGING "+FB.ver+" · "+j.branch}).catch(()=>{})}}catch(e){}

try{TF48.unshift({b:"b164",k:"ln164",t:"Launch groundwork: Resume card, Today's lesson, pinch zoom",c:"Leave a lesson 15+ minutes: Home shows a Resume card. Today's lesson picks the lowest level. Pinch zoom works and text boxes don't make the screen jump.",go:["lesson","mech1"]})}catch(e){}
