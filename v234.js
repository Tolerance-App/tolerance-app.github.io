/* ===== v234 (2026-12-07): one spring for UI motion (docs/MOTION_PLAN.md) =====
   Seth: "same app, same screens, only the motion changed" (premium UI motion doc, 2026-12-06).
   1. Spring tokens: the reel's spring (stiffness 170, damping 21, mass 1) and two variants, as CSS linear() curves
      made by tools/spring.py. Browsers without linear() (iOS < 17.2) keep today's curve and durations.
   2. Retimed moments (timing only; what moves and how far is unchanged): screen entry, lesson card slide, answer
      footer, sheet open, toasts, definition bubble, Home chip roll, Today card and pill, results medal and streak.
   3. Presses: going down is instant (it follows the finger), coming back is the snap spring.
   4. Stagger helper stag234(): i x 70 ms, capped at 7, once per screen per app run. Results now use it (was 50 ms).
   Reduced motion: the global kill switch (index.html, prefers-reduced-motion) still turns all of this off, and
   stag234 does nothing. Animates transform and opacity only. */
try{FB.ver="b234"}catch(e){}

try{const s=document.createElement("style");s.id="css234";s.textContent=`
/* 1. tokens: name, stiffness/damping, overshoot, duration (python tools/spring.py) */
:root{--sp:cubic-bezier(.2,.8,.2,1);--sp-t:.28s;--sp-snap:cubic-bezier(.2,.8,.2,1);--sp-snap-t:.24s;--sp-soft:cubic-bezier(.2,.8,.2,1);--sp-soft-t:.28s}
@supports (transition-timing-function:linear(0,1)){:root{
 /* default, 170/21: damping ratio 0.81, overshoot 1.4 %, 0.55 s (visibly settled by ~0.3 s) */
 --sp:linear(0,0.006 1.5%,0.024 3.2%,0.058 5.2%,0.103 7.2%,0.197 10.8%,0.422 18.2%,0.522 21.8%,0.620 25.5%,0.701 29.0%,0.765 32.2%,0.820 35.5%,0.869 39.0%,0.909 42.5%,0.945 46.8%,0.973 51.2%,0.993 56.2%,1.006 62.0%,1.013 68.2%,1.014 76.2%,1.005 99.8%,1);--sp-t:.55s;
 /* snap, 300/25, small and frequent things: damping ratio 0.72, overshoot 3.8 %, 0.41 s */
 --sp-snap:linear(0,0.007 1.8%,0.027 3.5%,0.063 5.5%,0.109 7.5%,0.213 11.2%,0.465 19.2%,0.570 22.8%,0.665 26.2%,0.749 29.8%,0.811 32.8%,0.868 36.0%,0.915 39.2%,0.955 42.8%,0.987 46.5%,1.012 50.7%,1.028 55.2%,1.036 60.5%,1.034 71.2%,1.005 99.8%,1);--sp-snap-t:.41s;
 /* soft, 140/21, large movements (sheets): damping ratio 0.89, overshoot 0.2 %, 0.44 s */
 --sp-soft:linear(0,0.005 2.0%,0.019 4.0%,0.044 6.2%,0.076 8.5%,0.160 13.2%,0.436 26.8%,0.574 34.2%,0.643 38.5%,0.700 42.5%,0.754 46.8%,0.800 51.0%,0.843 55.8%,0.879 60.5%,0.910 65.8%,0.936 71.2%,0.972 82.8%,0.986 90.8%,0.995 99.8%,1);--sp-soft-t:.44s}}

/* 2. moments. Screens and Home: default. Things that happen many times a lesson: snap. Sheets: soft. */
.screen{animation-duration:var(--sp-t);animation-timing-function:var(--sp)}
.lbody.screen.dir171f,.lbody.screen.dir171b,.wl.screen.dir171f,.onb.screen.dir171f,.plan173.screen.dir171f{animation-duration:var(--sp-snap-t);animation-timing-function:var(--sp-snap)}
.foot.ok,.foot.bad,.foot.neutral{animation-duration:var(--sp-snap-t);animation-timing-function:var(--sp-snap)}
.scrim.in .sheet{transition:transform var(--sp-soft-t) var(--sp-soft),opacity .22s}
.t172{animation-duration:var(--sp-snap-t);animation-timing-function:var(--sp-snap)}
.pop67.in172{animation-duration:var(--sp-snap-t);animation-timing-function:var(--sp-snap)}
.topbar .stat .roll171{animation-duration:var(--sp-snap-t);animation-timing-function:var(--sp-snap)}
.day174.open .dc174{transition:transform var(--sp-t) var(--sp),opacity .2s,visibility 0s}
.pl174{transition:opacity .2s,transform var(--sp-snap-t) var(--sp-snap)}
.medal,.hb-streak.up b{animation-duration:var(--sp-snap-t);animation-timing-function:var(--sp-snap)}
.result .st171,.st234{animation:rise var(--sp-t) var(--sp) backwards}

/* 3. presses: down instantly, back with the snap spring */
.btn{transition:transform var(--sp-snap-t) var(--sp-snap),box-shadow .12s ease-out,filter .15s}
.node{transition:transform var(--sp-snap-t) var(--sp-snap),box-shadow .12s ease-out}
.opt{transition:transform var(--sp-snap-t) var(--sp-snap),border-color .12s,background .12s}
.btn:active:not(:disabled),.node:active,.opt:active{transition-duration:0s}
.row,.pickr,.subrow,.nav .tab,.fcb64,.fcs64,.pill,.xbtn,.gear64,.fbflag,.tbtn,.pokebtn,.workbtn,.labsel,.labflask,button.stat,.subpill,.dl-ppl,.fbch button{transition:transform var(--sp-snap-t) var(--sp-snap)}
`;document.head.appendChild(s)}catch(e){}
/* Rows and chips keep v172's 0.15 s press-in on purpose: an instant scale flickers rows while a list is scrolled. */

/* ---- 4. stagger: elements arrive one beat apart, the first time a screen shows in this app run ---- */
const SEEN234=new Set();
function stag234(els,key){try{
 if(!els||reduced())return;if(key){if(SEEN234.has(key))return;SEEN234.add(key)}
 Array.from(els).forEach((el,i)=>{el.classList.add("st234");el.style.animationDelay=Math.min(i,7)*70+"ms"})}catch(e){}}

/* Results: v171 staggered at 50 ms with no cap; re-time to the shared rule (every results screen is a first showing). */
try{const _fin234=finishSession;finishSession=function(){const r=_fin234.apply(this,arguments);
 try{const R=$(".result");if(R)stag234(R.querySelectorAll(".st171"))}catch(e){}
 return r}}catch(e){}
