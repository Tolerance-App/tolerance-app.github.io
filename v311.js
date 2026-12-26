/* ===== v311 (2026-12-09): progress bars that start empty get a head start (display only) =====
   Seth (2026-12-08): change bars that start empty "pretty soon" (endowed progress: a head start makes people feel
   under way). Covers the section-list bars (sections()), the section header bar on the path (learn()) and the daily
   goal bar (goalBar). The lesson/review bar (v262/v300) already has a head start and is not touched. The placement bar
   is not touched either (its CSS min-width already draws a nub at 0).
   Drawn width = HS311 + (1-HS311)*raw, raw in 0..1: 0 shows 6 %, 100 % shows exactly 100 %, monotonic, never full
   before it is full. Text ("40% done", "30 / 50 XP") keeps the true number. Nothing is written to st. A section with
   no lessons to count (total 0) and anything inside a locked item stays empty. */
try{FB.ver="b311"}catch(e){}
const HS311=.06;
function hsShow311(raw){raw=+raw;if(!isFinite(raw))raw=0;raw=Math.max(0,Math.min(1,raw));return raw>=1?1:HS311+(1-HS311)*raw}
function hsPct311(raw){return (hsShow311(raw)*100).toFixed(1)}
/* daily goal bar: recompute from the true xp so a rounded 100 never shows full early */
try{const _gb311=goalBar;goalBar=function(){const h=_gb311.apply(this,arguments);
 try{const x=+st.gx.xp,g=+st.goal;if(!isFinite(x)||!(g>0))return h;
  return h.replace(/(<div class="meter"><i style="width:)[\d.]+(%"><\/i>)/,"$1"+hsPct311(x>=g?1:x/g)+"$2")}catch(e){}
 return h}}catch(e){}
/* section bars: after a screen is drawn, set each bar from the true done/total */
function hsDom311(){try{
 if(typeof tree!="function"||typeof curSub!="function")return;
 const sub=curSub(),sc=document.querySelectorAll(".seccard .meter i,.sechead .meter i");if(!sub||!sc.length)return;
 const T=tree(sub.id);
 const set=(el,s)=>{if(!el||!s||!s.total||el.closest(".lock,.locked,[data-locked]"))return;
  el.style.width=hsPct311(s.doneN>=s.total?1:s.doneN/s.total)+"%"};
 document.querySelectorAll(".seccard").forEach((c,i)=>set(c.querySelector(".meter i"),T[i]));
 const h=document.querySelector(".sechead .meter i");if(h)set(h,T[secIndex(T,sub.id)])}catch(e){}}
try{const _sh311=shell;shell=function(){const r=_sh311.apply(this,arguments);hsDom311();return r}}catch(e){}
try{TF48.unshift({b:"b311",k:"hs311",t:"Empty progress bars start with a head start",c:"Fresh profile: open the streak sheet (or the Home day card). The daily-goal bar shows a small sliver (about 6 %) at 0 XP, and the text still says 0. Do a lesson: the bar grows; a met goal shows full."})}catch(e){}
