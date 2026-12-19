/* ===== calc/eqfix.js (b363): the old Equations tab opens at once, with one haptic =====
   For everyone (no gate): it only changes timing, never what the old list contains. Loaded after every vNN.js.

   1. Two buzzes on one tap (Seth's iPhone). Cause, measured headless (4x CPU, mock Firebase): the tab's own onclick
      fires a light haptic first thing (v313.js:54 fcTab313 -> HAP266.fire("light",0)), then builds the whole list in
      the same task. v266's delegated click listener (v266.js:65) queues its generic light haptic with setTimeout(...,0),
      so it can only run after that build, 500 to 1400 ms later. Its merge rule (skip if a haptic fired within 80 ms,
      v266.js:30) measures from the start of the handler, so the window has passed and it buzzes again, just as the list
      appears. Fix: for any trusted click whose own handlers fired a haptic, HAP266.last is stamped again right before
      v266's queued timer runs, so it sees "just fired" and is skipped. A click that fired nothing is untouched.
   2. Nothing on screen for 280 to 480 ms, then 852 cards at once (docs/MOTION_FINDINGS.md #11). Cause: eqRender25
      (v55.js:85) builds every card (eqItem25 + eqScaleHTML55 for 852 equations) and parses it in one innerHTML, though
      all but the lesson's own topics sit inside closed <details> ("Browse by topic" groups). Fix: while eqRender25 runs,
      eqItem25 returns an empty placeholder; cards that are visible (outside a closed <details>) are filled at once, the
      rest in small chunks between frames, and any <details> opened first is filled on the spot. Search reads the data
      (eqIndex63), not the DOM, so it works over the full set while chunks load. Cards are byte-for-byte the same
      (the real eqItem25 chain, v55 + v57 + v58, builds them). eqItem30 and eqSearchShow63 rewrite eqItem25's text, so
      inside them the real one runs.
   No st fields, no stored data. */
(function(){
"use strict";
const clock=()=>performance.now();

/* ---------- 1. one haptic per tap ---------- */
/* window capture runs before v266's document capture listener, so this timer is queued just ahead of v266's own and
   runs right before it, after the click's handlers and after any frame drawn in between (a re-render can push a 0 ms
   timer past 80 ms by itself). If the click's own handlers fired a haptic, it re-stamps HAP266.last and v266 skips. */
try{addEventListener("click",e=>{try{const G=window.HAP266;if(!e.isTrusted||!G)return;const n0=G.n;
 setTimeout(()=>{try{if(G.n>n0)G.last=Math.max(G.last||0,clock())}catch(x){}},0)}catch(x){}},true);
}catch(e){}

/* ---------- 3. a tap on the Equations tab moves the highlight first ----------
   Only for a person's tap (a trusted click) on Equations while Field calc shows another tab. The pill and the haptic
   happen in this frame; the old fcTab313 (v313 + v326, unchanged) runs right after that frame is drawn, with its own
   haptic held back (one per tap). Another tab tap before then cancels it. Calls from code run as before. */
try{if(typeof fcTab313==="function"){const _ft=fcTab313;let tok=0;
 const pill=k=>document.querySelectorAll(".nav .fcs321 button,.fc276 .fct276.seg313 button").forEach(b=>{const on=b.dataset.t===k;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false")});
 fcTab313=function(k){const me=++tok,ev=window.event;
  let cur="";try{cur=typeof fcCur313==="function"?fcCur313():""}catch(e){}
  if(k!=="eq"||view!=="field"||cur==="eq"||!ev||ev.type!=="click"||!ev.isTrusted)return _ft.apply(this,arguments);
  try{pill("eq")}catch(e){}
  try{HAP266.fire("light",0)}catch(e){}
  requestAnimationFrame(()=>setTimeout(()=>{if(me!==tok)return;if(view!=="field"){return}
   const G=window.HAP266,f=G&&G.fire;if(f)G.fire=()=>false;
   try{_ft.call(window,k)}catch(e){try{fcSeg313()}catch(x){}}finally{if(f)G.fire=f}},0))};
}}catch(e){}

/* ---------- 2. the list fills in chunks ---------- */
if(typeof eqRender25!=="function"||typeof eqItem25!=="function")return;
const EQZ=window.EQZ363={gen:0,q:[],stats:null};
let raw=0;            /* >0: a caller rewrites eqItem25's html, so the real one runs */
let real=null;        /* the real eqItem25 chain while a render is stubbed */
function wrapRaw(name){try{const f=window[name];if(typeof f!=="function")return;
 window[name]=function(){raw++;const keep=eqItem25;if(real)eqItem25=real;try{return f.apply(this,arguments)}finally{if(real)eqItem25=keep;raw--}}}catch(e){}}
wrapRaw("eqItem30");wrapRaw("eqSearchShow63");

const isPh=e=>!!e&&e.tagName==="I"&&e.classList.contains("eqz363");
/* a run of placeholders next to each other is parsed in one go (a bank's cards are one run) */
function fillRun(ph){if(!ph.isConnected)return;const run=[ph];for(let n=ph.nextElementSibling;isPh(n);n=n.nextElementSibling)run.push(n);
 let h="";for(const p of run){const a=EQZ.q[+p.dataset.z];if(a)try{h+=EQZ.fn.apply(null,a)}catch(e){}}
 ph.insertAdjacentHTML("beforebegin",h);run.forEach(p=>p.remove())}
function closedAbove(el){for(let d=el.parentElement&&el.parentElement.closest("details");d;d=d.parentElement&&d.parentElement.closest("details"))if(!d.open)return true;return false}
/* only what is visible: a bank inside an opened group waits until its turn or until it is opened itself */
function fillIn(root){[...root.querySelectorAll("i.eqz363")].forEach(ph=>{if(ph.isConnected&&!isPh(ph.previousElementSibling)&&!closedAbove(ph))fillRun(ph)})}
let tmr=0,todo=[],at=0;
function pump(gen){tmr=0;if(gen!==EQZ.gen)return;const t=clock();
 /* about 8 ms a slice, then the frame goes back to the page (scrolling, typing in search) */
 while(at<todo.length&&clock()-t<8){const ph=todo[at++];if(ph.isConnected&&!isPh(ph.previousElementSibling))fillRun(ph)}
 if(at<todo.length)tmr=setTimeout(()=>pump(gen),8);else if(EQZ.stats&&!EQZ.stats.done){EQZ.stats.done=clock();todo=[]}}
/* a closed bank opened before its turn: fill it now (toggle does not bubble; capture still sees it) */
document.addEventListener("toggle",e=>{try{const d=e.target;if(d&&d.open&&d.tagName==="DETAILS"&&d.closest("#tbody")&&d.querySelector("i.eqz363")){
 fillIn(d)}}catch(x){}},true);

const _er=eqRender25;
eqRender25=function(){
 if(real)return _er.apply(this,arguments);   /* re-entry: already stubbed */
 const fn=eqItem25,gen=++EQZ.gen,Q=[];EQZ.q=Q;EQZ.fn=fn;EQZ.stats={t0:clock(),done:0,n:0};
 if(tmr){clearTimeout(tmr);tmr=0}
 real=fn;
 eqItem25=function(){if(raw>0)return fn.apply(this,arguments);Q.push([...arguments]);return '<i class="eqz363" data-z="'+(Q.length-1)+'" hidden></i>'};
 let r;
 try{r=_er.apply(this,arguments)}
 finally{eqItem25=fn;real=null}
 try{const b=document.getElementById("tbody");EQZ.stats.n=Q.length;
  if(b){fillIn(b);EQZ.stats.first=clock();
   todo=[...b.querySelectorAll("i.eqz363")];at=0;
   if(todo.length)tmr=setTimeout(()=>pump(gen),32);else EQZ.stats.done=clock()}}catch(e){}
 return r};
})();
