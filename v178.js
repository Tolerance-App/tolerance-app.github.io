/* ===== v178 (2026-12-06): show-arounds on first use, and a dot for tabs never opened =====
   docs/REDESIGN_PLAN.md → O5. Seth: "Only when they click on them do we show them around. If they don't click on
   them for maybe 5 app opens or something we put a little thing next to it to show them it's there." "whichever
   intro lesson it is, you should probably show them the calculator at some point."
   1. First visit of Field calc, Lab, Practice and Friends: a short tour (coach176 from v176). Never repeats:
      st.seen178 = {field, lab, practice, friends, calc} (new field; 1 = seen).
   2. Calculator: the first typed-number question anyone meets points at the calculator button, then a second mark
      once it is open (type there, tap the entry box = Enter, as the calculator already works).
   3. Opens: st.opens178 counts cold starts plus returns after 15+ minutes away. From 5 opens on, a tab or Today-card
      button never visited gets a small orange dot; the visit clears it.
   Nothing here runs during the first-run tour (st.ob176 "tour") or over an open sheet. */
try{FB.ver="b178"}catch(e){}

try{const s=document.createElement("style");s.id="css178";s.textContent=`
.dot178{position:absolute;top:6px;left:calc(50% + 10px);width:9px;height:9px;border-radius:50%;background:var(--orange);box-shadow:0 0 0 2px var(--s1);pointer-events:none}
.db174 .dot178{top:6px;left:auto;right:8px}
.pl174 .dot178{position:relative;top:-6px;left:0;width:7px;height:7px;margin-left:-2px}
@media(min-width:960px){.nav .dot178{position:static;margin-left:auto}}`;document.head.appendChild(s)}catch(e){}

function seen178(k){try{return !!(st.seen178&&st.seen178[k])}catch(e){return true}}
function mark178(k){try{if(!st.seen178||typeof st.seen178!="object")st.seen178={};if(!st.seen178[k]){st.seen178[k]=1;save()}}catch(e){}}
function quiet178(){try{return st.ob176=="tour"||(typeof CO176!="undefined"&&CO176)||!!$("#scrim")||!!SS}catch(e){return true}}
function tour178(k,steps,delay,still){if(seen178(k))return;setTimeout(()=>{if(seen178(k)||quiet178()&&k!="calc"&&k!="friends")return;if(still&&!still())return;
 mark178(k);try{dots178()}catch(e){}try{coach176(steps)}catch(e){}},delay||450)}

/* ---- 1. first visits ---- */
try{const _f178=field;field=function(){const r=_f178.apply(this,arguments);
 tour178("field",[{el:".fcs64",t:"Every equation in the app",p:"Search by name, symbol or topic. Fill in what you know, leave one box empty, and it solves for that one."},
  {el:".fcg64",t:"Tools",p:"Browse equations by subject, open the calculator (it does units and matrices), or graph any function."}]);return r}}catch(e){}
try{const _lb178=lab;lab=function(){const r=_lb178.apply(this,arguments);
 tour178("lab",[{el:".nzfeat177",t:"Models to play with",p:"Start with the rocket nozzle. Every lesson with a model is listed below it."},
  {el:".labflask",t:"Open a model",p:"The flask opens a lesson's model on its own, without the questions."}]);return r}}catch(e){}
try{const _pr178=practice;practice=function(){const r=_pr178.apply(this,arguments);
 tour178("practice",[{el:".pad .prow47",t:"Practice",p:"Questions you miss come back here until you get them right. Mixed review keeps older lessons fresh."}]);return r}}catch(e){}
try{const _fs178=friendsSheet;friendsSheet=function(){const r=_fs178.apply(this,arguments);
 tour178("friends",[{el:"#sheet input, .sheet input",scroll:false,t:"Add friends one at a time",p:"Share your code, or paste theirs. You only see the people you add: there's no public leaderboard."}],600);return r}}catch(e){}

/* ---- 2. calculator, on the first typed-number question ---- */
try{const _sq178=showQ;showQ=function(){const r=_sq178.apply(this,arguments);
 try{const x=SS&&SS.qs&&SS.qs[SS.i];if(!seen178("calc")&&!(st.tips&&st.tips.tools)&&x&&x.t=="fill"&&typeof x.a=="number"&&$("#tbtn")&&st.ob176!="tour")
  {const q0=x;tour178("calc",[{el:"#tbtn",t:"Your calculator",p:"Numbers to work out? Tap here for the calculator, the equations for this lesson and its cards.",cta:"Tap to continue"}],700,
   ()=>{try{const ok=SS&&SS.qs&&SS.qs[SS.i]===q0&&!!$("#tbtn")&&!(st.tips&&st.tips.tools)&&!$("#coach");if(ok){st.tips=st.tips||{};st.tips.tools=1}return ok}catch(e){return false}})}}catch(e){}return r}}catch(e){}

/* ---- 3. opens and nudge dots ---- */
let HID178=0;
function open178(){try{st.opens178=(+st.opens178||0)+1;save()}catch(e){}}
try{open178()}catch(e){}
document.addEventListener("visibilitychange",()=>{try{if(document.hidden){HID178=Date.now();return}if(HID178&&Date.now()-HID178>15*60e3){open178();dots178()}}catch(e){}});
function dots178(){try{if((+st.opens178||0)<5||st.ob176=="tour")return;
 const want=[[".nav .tab[data-tab=field]","field"],[".nav .tab[data-tab=lab]","lab"],[".db174[onclick^=\"practice\"]","practice"],[".db174[onclick^=\"friendsSheet\"]","friends"]];
 want.forEach(([sel,k])=>{const b=document.querySelector(sel);if(!b)return;const has=b.querySelector(".dot178");if(seen178(k)){if(has)has.remove();return}if(!has)b.insertAdjacentHTML("beforeend",`<i class="dot178" aria-hidden="true"></i>`)});
 const pl=$(".pl174 span");if(pl&&(!seen178("practice")||!seen178("friends"))&&!pl.querySelector(".dot178"))pl.insertAdjacentHTML("beforeend",`<i class="dot178" aria-hidden="true"></i>`)}catch(e){}}
try{const _sh178=shell;shell=function(){const r=_sh178.apply(this,arguments);try{dots178()}catch(e){}return r}}catch(e){}
try{const _le178=learn;learn=function(){const r=_le178.apply(this,arguments);try{dots178()}catch(e){}return r}}catch(e){}

/* ---- 4. a show-around never outlives its screen (device matrix b178: the Lab tour's overlay stayed over a lesson
   opened by code). Ends quietly when the view changes; the first-run tour moves on through its own buttons. ---- */
let CV178=null;
function cv178(){try{if(typeof CO176=="undefined"||!CO176){CV178=null;return}if(CV178===null){CV178=view;return}if(view!==CV178){CV178=null;coachEnd176(true)}}catch(e){}}
try{const _sh178b=shell;shell=function(){const r=_sh178b.apply(this,arguments);cv178();return r}}catch(e){}
try{const _ba178=bare;bare=function(){const r=_ba178.apply(this,arguments);cv178();return r}}catch(e){}
try{const _c178=coach176;coach176=function(){const r=_c178.apply(this,arguments);try{CV178=view}catch(e){}return r}}catch(e){}
