/* ===== v262 (2026-12-07): lesson bar feels "almost done" sooner =====
   Seth: "make your user think they are almost done for more time than they are really there."
   Plan: docs/PERCEIVED_PROGRESS_PLAN.md. Display only: no st fields, no saving, no question keys touched.
   1. One continuous lesson bar: cards, demo and questions are steps on one bar (before, the bar dropped back
      to 0 when the questions started).
   2. Front-loaded curve: drawn width = 1-(1-raw)^k, k=PP262.k (1 = old linear look). Monotonic, 100 only at the end.
   3. Review/practice get the curve too. Placement is untouched (its own never-backward bar).
   4. aria-valuenow keeps the honest raw percent; only the drawn width is curved. */
try{FB.ver="b262"}catch(e){}
const PP262={k:1.6,card:0};
function ppShow262(raw){raw=Math.max(0,Math.min(1,raw));return 1-Math.pow(1-raw,PP262.k)}
function ppRaw262(){
 if(!SS||SS.kind=="place")return null;
 if(SS.kind=="lesson"&&SS.l){const l=SS.l,c=(l.cards||[]).length+(lessonDemo(l)?1:0);
  if(PP262.card){const nq=(l.qs||[]).length;return (SS.ci+1)/(c+nq+1)}
  if(SS.qs)return (c+SS.i+1)/(c+SS.qs.length+1);return null}
 if(SS.qs)return (SS.i+1)/(SS.qs.length+1);
 return null}
try{const _cs262=cardScreen;cardScreen=function(){PP262.card=1;try{return _cs262.apply(this,arguments)}finally{PP262.card=0}}}catch(e){}
try{const _bare262=bare;bare=function(){const r=_bare262.apply(this,arguments);
 try{if(view=="lesson"){const b=document.querySelector(".lesson .lhead .pbar[role=progressbar]"),i=b&&b.querySelector("i"),raw=i&&ppRaw262();
  if(raw!=null&&isFinite(raw)){i.style.width=(ppShow262(raw)*100).toFixed(1)+"%";b.setAttribute("aria-valuenow",Math.round(Math.min(1,raw)*100))}}}catch(e){}
 return r}}catch(e){}
