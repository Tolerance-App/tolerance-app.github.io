/* ===== v142 (2026-12-04): launch plan Phase 0 + Phase 3 (web parts) — kill switch, network timeouts, crash screen,
   accessibility, pinch zoom =====
   (Branch launch-p0-3. Renumber to the next free vNN when it merges to main.)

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
FB.ver="b142";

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
