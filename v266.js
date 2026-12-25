/* ===== v266 (2026-12-07): a haptic on every action, sliders that move freely, shorter slides (docs/FEEL.md) =====
   Seth (TestFlight): "A bunch more haptics... anything that has an action should have haptics", sliders "feel very notchy",
   "the slide animations are just a slight bit too slow... stick to the shorter side".
   1. One haptic gate. In the app it stands between the web code and Capacitor.Plugins.Haptics; on the web it stands in front of
      navigator.vibrate (Android Chrome and Firefox only). Everything is dropped when Settings > Haptics is off or reduced motion is on.
   2. One light haptic per action: a delegated click listener (buttons, tabs, rows, chips, options, toggles, card taps, sheet open
      and close, back). Medium for primary commits (Check, Continue, Start...). Nothing on scroll (a scroll never ends in a click).
      If a specific haptic (right or wrong answer, finish, key, blocked Continue) fired within 80 ms, the light one is skipped.
   3. Sliders: the thumb follows the finger (fine step set on first touch, the model keeps its sensible rounding, and a release near
      an old step lands on it), and the haptics are texture, not notches: a firm tick at either end and at the default value, a
      light tick at the quarter marks (every step for a slider with 12 steps or fewer). At most 8 light ticks a second.
      This layer owns slider haptics: v228's detents (app) and v242's 5 ms ticks (web) are dropped at the gate.
   4. Slides: tokens --sp-sheet (open, k 380 c 35, 0.28 s), --sp-sheet-out (close, k 850 c 54, 0.21 s), --sp-fast (card slides and
      footers, k 600 c 42, 0.27 s). Sheets, screens, lesson card slides and the answer footer use them. Reduced motion is still
      handled by the global kill switch. Numbers: python tools/spring.py 380 35 | 850 54 | 600 42. */
(function(){
const NAT=!!(window.APP&&APP.native);
const clock=()=>performance.now();
const hapOK=()=>{try{return st.haptics!==false&&!(typeof reduced=="function"&&reduced())}catch(e){return false}};

/* ---------- 1. the gate ---------- */
const G=window.HAP266={last:0,n:0,interposed:false};
let real=null,rv=null;
if(NAT){try{real=plug204("Haptics")}catch(e){}}
else if(typeof navigator.vibrate==="function"){try{rv=navigator.vibrate.bind(navigator)}catch(e){}}
const WEB={light:6,medium:10,tick:4,firm:9};
function emit(kind){try{
 if(real){const p=kind==="medium"?real.impact({style:"MEDIUM"}):kind==="tick"?real.selectionChanged():real.impact({style:"LIGHT"});if(p&&p.catch)p.catch(()=>{})}
 else if(rv)rv(WEB[kind])}catch(e){}}
function fire(kind,gap){if(!(real||rv)||!hapOK())return false;const t=clock();if(t-G.last<(gap==null?80:gap))return false;G.last=t;G.n++;emit(kind);return true}
G.fire=fire;
if(real){
 /* v228's detents are dropped here (this layer owns sliders); its taps, success and streak patterns pass and are timestamped */
 const P=new Proxy(real,{get(t,m){const f=t[m];if(typeof f!=="function"||m==="then")return f;
  if(m==="selectionStart"||m==="selectionChanged"||m==="selectionEnd")return ()=>Promise.resolve();
  if(m==="impact"||m==="notification"||m==="vibrate")return function(a){if(!hapOK())return Promise.resolve();G.last=clock();G.n++;return f.call(t,a)};
  return f.bind(t)}});
 try{Capacitor.Plugins.Haptics=P}catch(e){}
 try{G.interposed=plug204("Haptics")===P}catch(e){}
}else if(rv){
 /* v242's 5 ms slider tick is dropped (p === 5 is its signature); everything else is timestamped */
 const mine=function(p){if(!hapOK())return false;if(p===5)return true;G.last=clock();G.n++;return rv(p)};
 try{Object.defineProperty(navigator,"vibrate",{configurable:true,writable:true,value:mine})}catch(e){}
}
if(NAT){/* the app's shim (v228) also becomes a timestamp, for the case where the gate could not be installed */
 try{const sv=navigator.vibrate;if(typeof sv==="function")Object.defineProperty(navigator,"vibrate",{configurable:true,writable:true,value:function(){G.last=clock();return sv.apply(navigator,arguments)}})}catch(e){}
 try{const _fin=finishSession;finishSession=function(){const r=_fin.apply(this,arguments);G.last=Math.max(G.last,clock());return r}}catch(e){}
}
/* calculator keys: v228 taps in the app; the web had none. Fire after the inner layers so a key is never two events. */
try{const _kb=kbKey;kbKey=function(){const r=_kb.apply(this,arguments);if(clock()-G.last>60)fire("light",0);return r}}catch(e){}

/* ---------- 2. one light haptic per action ---------- */
const ACT='button,a[href],summary,[onclick],[role=button],[role=tab],[role=switch],[role=menuitem],[role=option],input[type=checkbox],input[type=radio],select,label[for]';
const SKIP='input[type=range],textarea,input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),.k,[disabled],[aria-disabled=true]';
const PRIMARY=/^\s*(check|continue|start|begin|next|finish|done|let.?s go|submit|got it|resume|yes)\b/i;
function kindOf(el){return el.closest(".btn")&&!el.closest(".btn").classList.contains("ghost")&&PRIMARY.test(el.textContent||"")?"medium":"light"}
function afterDom(){/* a tap on something with no listener of its own (card reveal, scrim): the first DOM change it causes counts */
 let done=false;const mo=new MutationObserver(()=>{if(done)return;done=true;mo.disconnect();fire("light",80)});
 try{mo.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden","open","aria-expanded","aria-pressed","aria-selected"]})}catch(e){return}
 setTimeout(()=>{if(!done){done=true;mo.disconnect()}},60)}
document.addEventListener("click",e=>{try{
 if(!e.isTrusted||!(real||rv)||!hapOK())return;const t=e.target;if(!t||!t.closest)return;
 if(t.closest(SKIP))return;
 const hit=t.closest(ACT);
 if(hit){if(hit.disabled||hit.getAttribute("aria-disabled")==="true")return;const k=kindOf(hit);setTimeout(()=>fire(k,80),0)}
 else afterDom()}catch(x){}},true);
/* a sheet flicked or dragged closed ends on pointerup, not on a click */
document.addEventListener("pointerup",e=>{try{const t=e.target;if(!t||!t.closest||!t.closest(".sheet"))return;
 setTimeout(()=>{const s=document.getElementById("scrim");if(s&&!s.classList.contains("in"))fire("light",80)},0)}catch(x){}},true);

/* ---------- 3. sliders ---------- */
const GEO=new WeakMap();
/* counts and ratings stay stepped; physical quantities and anything with a unit go fine. data-discrete / data-continuous override. */
const DISC=/\b(teeth|tooth|terms?|bits?|stages?|words?|roles?|documents?|links|joints|contacts|items?|entries|elements|slices|pieces|samples|readings|index|degree|harmonics?|cycles|holes|segments|corners|buckets|wraps?|poles|bolts|rivets|rows|cells|severity|occurrence|detection|importance|whys|cylinders|turns|bins|sides|blades|fins|number|count|how many|largest|stored|cavities|errors|machines|attempts|trials|dice|coins|flips|students|wafers|units|steps shown|buffer size|input size|power [nk]|position i|element size|input width)\b|^\s*steps\s*$/i;
const PHYS=/(mass|load|force|torque|diameter|radius|speed|velocity|temperature|temp\b|angle|pressure|depth|width|thickness|area|stress|moment|distance|time|frequency|power|current|voltage|length|height|span|spring|gain|stiffness|rate|flow|capacity|\bpush\b|tilt|offset|position|%|\()/i;
const isR=t=>!!(t&&t.matches&&t.matches("input[type=range]"));
const labelOf=r=>{try{const l=r.closest("label,.sl"),s=l&&l.querySelector("span");return ((s&&s.textContent)||r.getAttribute("aria-label")||"").trim()}catch(e){return""}};
function prep(r){let g=GEO.get(r);if(g)return g;
 const min=+r.min||0,max=r.max===""?100:+r.max,s0=r.step==="any"?0:(+r.step||1),n0=s0?(max-min)/s0:1e9;
 const lab=labelOf(r),int=[min,max,s0].every(x=>Math.abs(x-Math.round(x))<1e-9);
 const disc=r.hasAttribute("data-discrete")?true:r.hasAttribute("data-continuous")?false:DISC.test(lab)?true:(int&&s0>=1&&s0<=2&&n0<=12&&!PHYS.test(lab));
 g={min,max,s0,n0,disc,def:+r.defaultValue,lab};
 if(!disc&&s0&&n0<200){const m=[2,5,10,20,50,100].find(k=>n0*k>=200)||100;r.step=String(+(s0/m).toPrecision(10));g.fine=+r.step}
 GEO.set(r,g);return g}
window.FINE266=prep;
const SL={r:null,v:0,t:0};
const slOn=()=>NAT?G.interposed:!!rv;
function slEmit(kind){if(!hapOK())return;if(G.zip351&&!G.zipNow)return;   /* b351: v351's zipper owns the slider texture and calls back in through G.sl */
 G.last=clock();G.n++;
 if(real){const p=kind==="firm"?real.impact({style:"LIGHT"}):real.selectionChanged();if(p&&p.catch)p.catch(()=>{})}else if(rv)rv(WEB[kind])}
G.sl=function(kind){G.zipNow=1;try{slEmit(kind)}finally{G.zipNow=0}};G.slOn=()=>slOn()&&hapOK();   /* b351 hooks for v351.js (edited in place: slEmit and the plugin are private here) */
document.addEventListener("pointerdown",e=>{try{const r=e.target;if(!isR(r))return;const g=prep(r);SL.r=r;SL.v=+r.value;SL.t=0;
 if(NAT&&G.interposed&&hapOK()){const p=real.selectionStart();if(p&&p.catch)p.catch(()=>{})}}catch(x){}},true);
document.addEventListener("input",e=>{try{const r=e.target;if(SL.r!==r||!slOn())return;const g=prep(r),v=+r.value,span=(g.max-g.min)||1,f=(v-g.min)/span,pf=(SL.v-g.min)/span,z=.015;let k=null;
 if((f<=z&&pf>z)||(f>=1-z&&pf<1-z))k="firm";
 else if(g.def>g.min&&g.def<g.max){const d=(g.def-g.min)/span;if((pf<d&&f>=d)||(pf>d&&f<=d))k="firm"}
 if(!k){if(g.disc&&g.n0<=12){if(Math.round((v-g.min)/g.s0)!==Math.round((SL.v-g.min)/g.s0))k="tick"}
  else if(f>z&&f<1-z&&Math.floor(f*4)!==Math.floor(pf*4))k="tick"}
 SL.v=v;if(!k)return;const t=clock();if(t-SL.t<(k==="firm"?60:125))return;SL.t=t;slEmit(k)}catch(x){}},true);
const slEnd=e=>{try{const r=SL.r;if(!r)return;SL.r=null;
 /* released within 30 % of an old step: land on it, so lesson numbers (500 N, 20 mm) stay easy to hit */
 const g=GEO.get(r);if(g&&g.fine&&e.type==="pointerup"){const v=+r.value,q=g.min+Math.round((v-g.min)/g.s0)*g.s0;
  if(Math.abs(v-q)>1e-9&&Math.abs(v-q)<=.3*g.s0&&q>=g.min&&q<=g.max){r.value=String(+q.toPrecision(12));
   /* a fast-path demo (FAST249) already has its closing full redraw queued, which reads this value; the others redraw now */
   const box=r.closest&&r.closest(".demo");if(!(box&&typeof FAST249!="undefined"&&FAST249.has(box.dataset.id)))r.dispatchEvent(new Event("input",{bubbles:true}))}}
 if(NAT&&G.interposed&&hapOK()){const p=real.selectionEnd();if(p&&p.catch)p.catch(()=>{})}}catch(x){}};
document.addEventListener("pointerup",slEnd,true);document.addEventListener("pointercancel",slEnd,true);

/* a drag on a heavy demo redraws at most as often as a redraw costs (never more than ~50 % of the time); the last value always lands */
try{const _du=demoU,C={};demoU=function(p){
 if(!SL.r)return _du.apply(this,arguments);
 const box=document.querySelector(`.demo[data-p="${p}"]`);if(box&&typeof FAST249!="undefined"&&FAST249.has(box.dataset.id))return _du.apply(this,arguments);
 const c=C[p]||(C[p]={cost:0,end:0,tm:0}),run=()=>{const a=clock();try{_du.call(window,p)}finally{c.end=clock();c.cost=c.end-a}};
 if(c.cost>10&&clock()-c.end<c.cost){clearTimeout(c.tm);c.tm=setTimeout(()=>{c.tm=0;run()},c.cost);return}
 clearTimeout(c.tm);c.tm=0;run()}}catch(e){}

/* ---------- 4. slides ---------- */
try{const s=document.createElement("style");s.id="css266";s.textContent=`
/* tokens (python tools/spring.py 380 35 / 850 54 / 600 42). Browsers without linear() keep the old curve at the new lengths. */
:root{--sp-sheet:cubic-bezier(.2,.8,.2,1);--sp-sheet-t:.28s;--sp-sheet-out:cubic-bezier(.3,.7,.3,1);--sp-sheet-out-t:.21s;--sp-fast:cubic-bezier(.2,.8,.2,1);--sp-fast-t:.27s}
@supports (transition-timing-function:linear(0,1)){:root{
 /* open, 380/35: damping ratio 0.90, overshoot 0.2 %, 0.28 s */
 --sp-sheet:linear(0,0.004 1.8%,0.018 3.8%,0.044 6.0%,0.077 8.2%,0.159 12.8%,0.437 26.0%,0.574 33.2%,0.644 37.5%,0.702 41.5%,0.756 45.8%,0.802 50.0%,0.846 54.8%,0.883 59.8%,0.914 65.0%,0.939 70.5%,0.972 82.0%,0.986 90.2%,0.995 99.8%,1);--sp-sheet-t:.28s;
 /* close, 850/54: damping ratio 0.93, no overshoot, 0.21 s */
 --sp-sheet-out:linear(0,0.004 1.5%,0.017 3.2%,0.037 5.0%,0.068 7.0%,0.109 9.2%,0.166 12.0%,0.454 24.8%,0.578 31.0%,0.647 35.0%,0.708 39.0%,0.763 43.2%,0.810 47.5%,0.853 52.2%,0.889 57.2%,0.919 62.5%,0.943 68.2%,0.975 80.5%,0.987 89.2%,0.995 99.8%,1);--sp-sheet-out-t:.21s;
 /* fast, 600/42: damping ratio 0.86, overshoot 0.5 %, 0.27 s (card slides and the answer footer, which happen many times a lesson) */
 --sp-fast:linear(0,0.006 1.8%,0.023 3.5%,0.052 5.5%,0.095 7.8%,0.189 11.8%,0.404 20.0%,0.497 23.8%,0.589 27.8%,0.665 31.5%,0.723 34.8%,0.777 38.2%,0.823 41.8%,0.865 45.5%,0.904 50.0%,0.938 55.0%,0.963 60.2%,0.982 66.2%,0.995 73.2%,1.003 81.5%,1.005 99.8%,1);--sp-fast-t:.27s}}
/* sheets and full-screen menus: open and close (close is the base .sheet rule, so it is also what a drag-close and a flick use) */
.scrim{transition:background var(--sp-sheet-out-t) ease-out}
.scrim.in{transition-duration:.2s}
.sheet{transition:transform var(--sp-sheet-out-t) var(--sp-sheet-out)}
.scrim.in .sheet{transition:transform var(--sp-sheet-t) var(--sp-sheet),opacity .2s}
/* screens, then the slides inside a lesson */
.screen{animation-duration:var(--sp-sheet-t);animation-timing-function:var(--sp-sheet)}
.lbody.screen.dir171f,.lbody.screen.dir171b,.wl.screen.dir171f,.onb.screen.dir171f,.plan173.screen.dir171f,.foot.ok,.foot.bad,.foot.neutral{animation-duration:var(--sp-fast-t);animation-timing-function:var(--sp-fast)}
@media(min-width:960px){.scrim.in .sheet{transition:transform .22s,opacity .2s}.sheet{transition:transform .2s,opacity .2s}}
`;document.head.appendChild(s)}catch(e){}
})();
