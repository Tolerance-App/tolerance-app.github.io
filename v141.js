/* ===== v141 (2026-12-04): launch plan Phase 2 — Resume card at 15 min; Today's lesson picks the lowest level =====
   (Branch launch-p0-3. Renumber to the next free vNN when it merges to main.)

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
FB.ver="b141";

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
try{NEWS.unshift({d:"2026-12-04",t:["Away from a lesson for 15 minutes or more? The app now opens Home with a “Pick up where you left off” card instead of dropping you back mid-question. One tap takes you back to the same spot.","Today’s lesson now picks the lowest-level open lesson in your course, so it no longer jumps ahead to an advanced lesson you haven’t reached."]})}catch(e){}
