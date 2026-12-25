/* ===== v387 (2026-12-22): one rule when a lab control changes during Play =====
   Seth: "it kind of glitches out if you hit play then change some variables or settings. We need to define something
   for all labs that when you change a slider, it either resets the visual and auto starts the play again or it
   switches cleanly." Every lab with Play (46: the phys kit labs and the ten showpieces) runs on PH.play / PH.reset
   (phys/kit.js): one shared rAF loop drives each lab's hidden time slider. Before this layer a change mid-run drew the
   new numbers at the old time (the projectile jumped to a new place in the air), Launch labs stopped without a word,
   and a paused run kept its old time. The rule (docs/REFERENCE.md "b387 decisions"):
   - restart: a control that changes the run (mass, length, angle, speed, setup pickers) puts the lab back at t = 0
     and plays again. While the finger is still on a slider the picture holds the start state and follows the drag;
     Play starts again once, on release or after 150 ms without movement. A picker restarts at once.
   - live: a view-only control (graph, view, shadows, compare, count base, playback speed) and the few controls that are
     meant to be moved during the run (skater's arms) apply at once and the run keeps going.
   - paused: a restart control just redraws the start state (no Play). Reduce Motion: never starts Play by itself.
   No timers or loops of its own besides the 150 ms debounce; PH's single loop stays the only animation loop.
   Opt-out for a lab that does it itself: DEMOS[id].play387="self" (left alone), or per control
   DEMOS[id].ctl387={key:"restart"|"live"|"view"} or data-play387="…" on the input. A lab whose own input handler
   already restarted the run (time went back while still playing) is detected and left alone too.
   No st fields, no Firestore paths, no lesson or question change. */
var PLAY387=(function(){
 const TABLE={"ph-skater":{arm:"live"}};/* "Play it, then pull the arms in": the arms are moved during the run */
 const VIEW=/^(graph|view|camera|shadows?|compare|count in base|slow motion|labels?|show (labels|forces|vectors|arrows|grid|graph))/i;
 const S={};
 const off=()=>!!window.PLAY387_OFF;
 const rm=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
 function boxOf(el){const b=el&&el.closest&&el.closest(".demo[data-p]");if(!b)return null;const p=b.dataset.p;
  return document.getElementById(p+"play")&&document.getElementById(p+"t")?b:null}
 function keyOf(el){if(el.matches&&el.matches("input[data-k]"))return el.dataset.k;
  const m=/demoPick\(this,'[^']*','([^']*)'/.exec(el.getAttribute&&el.getAttribute("onclick")||"");return m?m[1]:null}
 function labelOf(el){const s=el.closest(".sl")||el.closest("label");const sp=s&&s.querySelector("span");return ((sp||s||{}).textContent||"").trim()}
 /* kind of a control: "time" (the hidden time slider), "view" / "live" (apply now, keep playing), "restart" */
 function kind(el){try{const box=boxOf(el);if(!box)return null;const k=keyOf(el);if(!k)return null;if(k=="t")return "time";
  const D=DEMOS[box.dataset.id]||{},inp=document.getElementById(box.dataset.p+k);
  const o=(inp&&inp.dataset.play387)||(el.dataset&&el.dataset.play387)||(D.ctl387||{})[k]||(TABLE[box.dataset.id]||{})[k]||((D.view385||[]).includes(k)?"view":"");if(o)return o;/* release b389: the showpieces' view-only keys (v385) */
  if(VIEW.test(labelOf(el)))return "view";
  const grp=el.closest(".chipsel");/* a picker whose options are all playback speeds (real time, ½ ×) */
  if(grp){const t=[...grp.querySelectorAll(".pill")].map(b=>b.textContent.trim());if(t.length&&t.every(x=>/×|real time/i.test(x)))return "view"}
  return "restart"}catch(e){return "restart"}}
 const tIn=p=>document.getElementById(p+"t");
 const playing=p=>{const b=document.getElementById(p+"play");return !!(b&&b.classList.contains("on"))};
 function speed(p){const b=document.getElementById(p+"play"),m=/PH\.play\('[^']*',\s*([\d.]+)\)/.exec(b&&b.getAttribute("onclick")||"");return m?+m[1]:1}
 function self(box){const D=DEMOS[box.dataset.id]||{};return D.play387=="self"||box.dataset.play387=="self"}
 function go(p){const s=S[p];if(!s)return;clearTimeout(s.tm);s.tm=0;if(!s.held)return;s.held=false;
  const i=tIn(p);if(!i||!i.isConnected||playing(p)||rm())return;try{PH.play(p,speed(p))}catch(e){}}
 /* capture (before any handler): what the run looked like when the control was touched */
 function before(e){if(off())return;const el=e.target;const box=boxOf(el);if(!box||self(box))return;const p=box.dataset.p,i=tIn(p);
  const s=S[p]||(S[p]={});s.el=el;s.was=playing(p);s.t=+i.value}
 /* bubble (after the control's own handler, demoPick and the kit's Launch rewind): apply the rule */
 function after(e,pick){if(off())return;const el=e.target;const box=boxOf(el);if(!box||self(box))return;
  const p=box.dataset.p,s=S[p];if(!s||s.el!==el)return;s.el=null;const k=kind(el);if(!k||k=="time")return;
  const i=tIn(p),now=playing(p),t=+i.value,t0=+i.min||0;
  if(s.was&&now&&t<s.t-1e-9){box.dataset.play387="self";return}/* the lab restarted itself: leave it alone from now on */
  if(k=="view"||k=="live"){if(s.was&&!now&&!s.held){i.value=s.t;try{PH.play(p,speed(p))}catch(x){}}return}
  if(rm()){s.held=false;clearTimeout(s.tm);if(now||t>t0)try{PH.reset(p)}catch(x){}return}
  if(s.was||s.held){if(now||t>t0)try{PH.reset(p)}catch(x){}
   /* "still" = no input for 150 ms, or 1.5x the gap between the last two inputs when the picture is slow to draw
      (a heavy showpiece on a slow phone sends inputs > 150 ms apart while the finger is still moving) */
   const n=performance.now(),gap=s.last?n-s.last:0;s.last=n;const still=Math.min(500,Math.max(150,gap<600?1.5*gap:0));
   s.held=true;clearTimeout(s.tm);if(pick)go(p);else s.tm=setTimeout(()=>go(p),still);return}
  if(t>t0)try{PH.reset(p)}catch(x){}/* paused mid-run or at the end: show the start state */}
 function release(e){if(off())return;const box=boxOf(e.target);if(!box||self(box))return;const s=S[box.dataset.p];if(s&&s.held)go(box.dataset.p)}
 const isPick=e=>{const b=e.target.closest&&e.target.closest(".pill[onclick^='demoPick']");return b};
 try{
  addEventListener("input",e=>{if(e.target.matches&&e.target.matches("input[type=range][data-k]"))before(e)},true);
  addEventListener("input",e=>{if(e.target.matches&&e.target.matches("input[type=range][data-k]"))after(e,false)});
  addEventListener("change",e=>{if(e.target.matches&&e.target.matches("input[type=range][data-k]"))release(e)});
  addEventListener("click",e=>{const b=isPick(e);if(b)before({target:b})},true);
  addEventListener("click",e=>{const b=isPick(e);if(b)after({target:b},true)});
 }catch(e){}
 return {kind,S,TABLE,VIEW}})();
