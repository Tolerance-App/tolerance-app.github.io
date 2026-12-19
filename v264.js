/* ===== v264 (2026-12-07): tools sheet, one way in, clear of the Dynamic Island =====
   docs/TESTFLIGHT_ROUND_PLAN.md → P2. Seth (TestFlight, iPhone with Dynamic Island):
   "On the first calculator question, it should pull you into the Work it out tab. Not the Tools tab at the top…
   Remove the top tools tab, make the progress bar longer maybe?" "The work it out, and probably the tools tab, clip
   out at the top." "Can we move the calculator, graph, equations, and lesson tabs to the bottom of that menu?"
   1. Tabs at the bottom: the sheet's tab row (#rail) becomes a small bottom strip (icon over label, like the main tab
      bar), same tabs and order as before (Lesson only with a lesson; Help kept). It sits under the keypad on every
      tab, so the strip never moves between tabs. Field calc opens the same sheet, so it gets the same strip.
   2. Safe area: the tools sheet was 95dvh tall, so with viewport-fit=cover its top sat about 42 px from the screen
      top, under a 59 px Dynamic Island (and under the app's status-bar strip, v219, z 65 > scrim 60). Its height is
      now capped at 100dvh − safe-area-inset-top − 12 px. Every other sheet gets the same cap (no change today:
      they stop at 88dvh, already clear).
   3. One way in: the lesson header loses its "Tools" button (the progress bar takes the width). "Work it out" shows
      on every typed-number question (fill with a numeric answer), even with 0 or 1 number in the text.
      Quiet route kept: on questions without Work it out (choice, order, match, spot) inside a lesson, a "Notes" pill
      next to Poke opens the Lesson tab. Card screens lose the button (the cards are on screen already).
   4. First number question: the one-time calculator show-around (st.seen178.calc, v178) now points at Work it out,
      and tapping it opens the Work it out sheet. The old "Calculator and equations are here" tip (st.tips.tools)
      had only the header button to point at, so it no longer shows.
   No st fields added or removed. No timing or haptic changes. */

try{const s=document.createElement("style");s.id="css264";s.textContent=`
/* 2. safe area: no sheet reaches under the status bar / Dynamic Island */
.sheet{max-height:min(88dvh,calc(100dvh - env(safe-area-inset-top,0px) - 12px))}
@media(max-width:959px){#scrim .sheet.tools29{height:min(95dvh,calc(100dvh - env(safe-area-inset-top,0px) - 12px));max-height:min(95dvh,calc(100dvh - env(safe-area-inset-top,0px) - 12px))}}
/* 1. bottom tab strip */
#scrim .sheet.tools29{padding-bottom:0}
#scrim .sheet.tools29 .tl{gap:0}
#scrim .sheet.tools29 .tl .tbody{padding-bottom:6px}
#scrim .sheet.tools29 .tl .rail{order:2;flex:none;display:flex;flex-direction:row;gap:0;width:auto;margin:0 -10px;padding:2px 6px max(4px,env(safe-area-inset-bottom,0px));
 border:0;border-top:1px solid var(--line);border-radius:0;background:none}
#scrim .sheet.tools29 .tl .rail button{flex:1 1 0;min-width:0;height:48px;padding:0 2px;flex-direction:column;justify-content:center;gap:3px;border-radius:10px;
 background:none;color:var(--mu);font-size:10.5px;font-weight:600;letter-spacing:.01em}
#scrim .sheet.tools29 .tl .rail button .i{width:22px!important;height:22px!important;flex:none}
#scrim .sheet.tools29 .tl .rail button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#scrim .sheet.tools29 .tl .rail button.on{color:var(--blue);background:none}
#scrim .sheet.tools29 .tl .rail button:hover:not(.on){background:none;color:var(--tx)}
@media (max-height:700px){#scrim .sheet.tools29 .tl .rail button{height:44px}#scrim .sheet.tools29 .tl .rail button .i{width:20px!important;height:20px!important}}
/* 3. quiet Notes pill next to Poke */
#poke:has(>.pokebtn){display:inline-block;margin-right:8px;vertical-align:top}
.nb264{vertical-align:top}`;document.head.appendChild(s)}catch(e){}

/* 1. labels for the bottom strip (same tabs, same order; short enough for 5 across at 320 px) */
const TL264={calc:"Calculator",graph:"Graph",eq:"Equations",lesson:"Lesson",help:"Help"};
try{const _tb264=toolsBody;toolsBody=function(){const r=_tb264.apply(this,arguments);try{
 document.querySelectorAll("#rail button").forEach(b=>{const m=/tools\('(\w+)'\)/.exec(b.getAttribute("onclick")||""),t=m&&TL264[m[1]],s=b.querySelector("span");
  if(t&&s&&s.textContent!=t)s.textContent=t;if(m)b.setAttribute("aria-label",t||m[1])})}catch(e){}return r}}catch(e){}

/* 3. no Tools button in the lesson header (head() is a const, so it is removed after each lesson screen renders) */
try{const _bare264=bare;bare=function(){const r=_bare264.apply(this,arguments);try{document.querySelectorAll(".lhead #tbtn").forEach(b=>b.remove())}catch(e){}return r}}catch(e){}

const num264=x=>!!x&&x.t=="fill"&&typeof x.a=="number";
try{const _sq264=showQ;showQ=function(){const r=_sq264.apply(this,arguments);try{
 const x=SS&&SS.qs&&SS.qs[SS.i],pr=$(".lesson .prompt");if(!x||!pr)return r;
 /* Work it out on every typed-number question */
 if(num264(x)&&!$(".lesson .workbtn")){const ns=qNums(x.q).slice(0,4),at=$("#poke")||pr;
  at.insertAdjacentHTML("afterend",`<button class="workbtn" onclick="tools('calc')">${IC.calc}<span>Work it out</span>${ns.length?`<small>${ns.map(n=>esc(n.v)+(n.u?" "+esc(n.u):"")).join("<i class=wsep></i>")}</small>`:""}</button>`)}
 /* quiet route to the lesson notes where Work it out is not shown */
 const l=srcLesson();
 if(!$(".lesson .workbtn")&&l&&SS.kind!="place"&&!$(".lesson .nb264")){const at=$("#poke")||pr;
  at.insertAdjacentHTML("afterend",`<button class="pokebtn nb264" onclick="tools('lesson')" aria-label="Lesson notes">${IC.book}<span>Notes</span></button>`)}
 /* 4. first typed-number question: the show-around points at Work it out, and the tap opens it */
 if(num264(x)&&$(".lesson .workbtn")&&typeof seen178=="function"&&!seen178("calc")&&!(st.tips&&st.tips.tools)&&st.ob176!="tour"){const q0=x;
  const here=()=>SS&&SS.qs&&SS.qs[SS.i]===q0&&!!$(".lesson .workbtn")&&!$("#scrim")&&!$("#coach")&&!(typeof CO176!="undefined"&&CO176);
  setTimeout(()=>{try{if(seen178("calc")||(st.tips&&st.tips.tools)||!here())return;mark178("calc");
   coach176([{el:".lesson .workbtn",t:"Work it out",p:"The calculator with this question's numbers, its equation, a graph and the lesson notes. Tap to open it.",cta:"Tap to open"}],
    ()=>{try{if(SS&&SS.qs&&SS.qs[SS.i]===q0&&!$("#scrim"))tools("calc")}catch(e){}})}catch(e){}},700)}
}catch(e){}return r}}catch(e){}

try{NEWS.unshift({d:"2026-12-07",t:["Work it out is now the one way into the calculator, on every number question; the lesson bar is longer without the Tools button.","The calculator's tabs (Calculator, Graph, Equations, Lesson) moved to the bottom of the sheet.","The calculator sheet no longer slides under the Dynamic Island."]})}catch(e){}
try{[{b:"b264",k:"tl264",t:"Calculator tabs at the bottom",c:"Open Work it out on a number question: Calculator, Graph, Equations, Lesson and Help sit in a strip under the keypad. Switch tabs: the strip doesn't move. Same in Field calc.",go:["q","aero-aerodynamics-2",0,1]},
 {b:"b264",k:"sa264",t:"Sheet clear of the Dynamic Island",c:"On an iPhone with a Dynamic Island (app and Home Screen app), open Work it out: the grab bar and question sit fully below the island.",go:["q","aero-aerodynamics-2",0,1]},
 {b:"b264",k:"wo264",t:"Work it out is the only way in",c:"No Tools button at the top of a lesson. Every typed-number question has Work it out. Choice questions in a lesson have a Notes pill next to Poke.",go:["q","aero-aerodynamics-2",0,1]}].forEach(e=>TF48.unshift(e))}catch(e){}
