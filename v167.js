/* ===== v167 (2026-12-06): playtest bug batch =====
   1. The price question and "Which describes you?" open on Home only (never over the lesson result), one per
      visit, and not until 2 lessons are finished.
   2. The held Continue button no longer reads "Wisdom loading…".
   3. √{…} with a braced subscript or power inside renders instead of showing raw braces.
   4. Poke still works after you look back at an earlier question and return.
   5. "Which fastener is this?" has its own Poke recap that covers bolts and the lag screw.
   6. "1 lesson" / "1 course" in the field picker and Settings.
   7. desys4 lab: the decay-rate readout was wrong when overdamped. */
try{FB.ver="b167"}catch(e){}

/* ---------- 1. one survey sheet, on Home, after 2 lessons ---------- */
let SHEET167=false,ASK167=false;
const done167=()=>Object.keys((st&&st.done)||{}).length>=2;
try{const _who167=whoSheet;whoSheet=function(first){if(first){if(!ASK167)return;SHEET167=true}return _who167.apply(this,arguments)}}catch(e){}
try{const _pq167=pqAsk;pqAsk=function(){if(!ASK167)return;SHEET167=true;return _pq167.apply(this,arguments)}}catch(e){}
try{const _hs167=hsAsk;hsAsk=function(){if(SHEET167)return;return _hs167.apply(this,arguments)}}catch(e){}
function ask167(){if(SHEET167||view!="learn"||st.resume||$("#scrim")||$(".fbtip")||!done167())return;
 ASK167=true;try{if(!st.who)whoSheet(true);else if(pqDue())pqAsk(null)}finally{ASK167=false}}
try{const _learn167=learn;learn=function(){const r=_learn167.apply(this,arguments);try{if(st.subj&&st.placed)setTimeout(ask167,900)}catch(e){}return r}}catch(e){}

/* ---------- 2. held button never reads as loading ---------- */
try{const i=HOLDL25.indexOf("Wisdom loading…");if(i>=0)HOLDL25.splice(i,1)}catch(e){}

/* ---------- 3. sub/sup before radicals, so √{x_{ab}} has no nested braces left ---------- */
try{ss98=function(h){
 h=h.replace(/_\{([^{}]*)\}/g,"<sub>$1</sub>").replace(/\^\{([^{}]*)\}/g,"<sup>$1</sup>");
 h=h.replace(/√\{([^{}]*)\}/g,(m,x)=>`<span class="rad98">√<span>${x}</span></span>`);
 h=h.replace(/_(\d+|[A-Za-zα-ωΑ-Ω])/g,"<sub>$1</sub>").replace(/\^(\d+|[A-Za-zα-ωΑ-Ω])/g,"<sup>$1</sup>");
 return h}}catch(e){}

/* ---------- 4. Poke after looking back: put the real answered screen back, not the read-only copy ---------- */
let LIVE167=null;
try{const _lb167=lBack;lBack=function(){try{if(SS&&SS.rw==null&&SS.busy){const el=$(".lesson");if(el&&$(".prompt"))LIVE167={ss:SS,i:SS.i,el}}}catch(e){}return _lb167.apply(this,arguments)}}catch(e){}
try{const _rw167=rwReturn;rwReturn=function(){const r=_rw167.apply(this,arguments);
 try{const v=LIVE167;LIVE167=null;if(v&&v.ss===SS&&v.i===SS.i&&SS.busy){const now=$(".lesson");if(now)now.replaceWith(v.el)}}catch(e){}return r}}catch(e){}

/* ---------- 5. fastener Poke recap (the lesson card that covers it names the answer, so it was skipped) ---------- */
try{qfix("mech1",0,/^Which fastener is this\?$/,q=>{q.hint="Check the head and the end of the shank. A carriage bolt has a smooth domed head with a square neck under it. A lag screw tapers to a point and cuts its own thread into wood. A bolt made for a nut has a straight shank with a blunt end. A nut has a threaded hole and no shank. A head with flat sides is made for a wrench."})}catch(e){}

/* ---------- 6. plurals ---------- */
const pl167=s=>String(s).replace(/(^|[^\d.,])1 (lesson|course)s\b/g,"$11 $2");
function plFix167(sel){document.querySelectorAll(sel).forEach(e=>{e.childNodes.forEach(n=>{if(n.nodeType==3)n.nodeValue=pl167(n.nodeValue)});
 const a=e.getAttribute("aria-label");if(a)e.setAttribute("aria-label",pl167(a))})}
/* on bare, not onboard: a first run can draw the picker later, from inside an older layer */
try{const _bare167=bare;bare=function(){const r=_bare167.apply(this,arguments);try{if(view=="onboard")plFix167(".obn small, .obc")}catch(e){}return r}}catch(e){}
try{const _set167=settings;settings=function(){const r=_set167.apply(this,arguments);try{plFix167(".row small")}catch(e){}return r}}catch(e){}

/* ---------- 7. desys4: c/2 is only the decay rate while it oscillates; show the slowest rate ---------- */
try{reg17("desys4",{lessons:["diffeq-systems-4"],title:"Forced system settles at −A⁻¹b",hint:"x′ = Ax + b with a constant input b. If A is stable the state settles where Ax + b = 0, at −A⁻¹b; e^(At) describes the transient on the way there.",
 sliders:[sl17("k","Spring k",.2,4,.1,1),sl17("c","Damping c",.1,3,.05,.8),sl17("F","Constant force F",-2,2,.1,1)],view:[0,15,-1.5,2.5],xl:"t",
 layers:[{t:"hline",y:"F/k",c:"fa",w:1,dash:true,l:"−A⁻¹b"},{t:"ode",eqs:["y2","F-k*y1-c*y2"],y0:["0","0"],t1:"15",n:1200},{t:"ode",eqs:["y2","F-k*y1-c*y2"],y0:["0","0"],t1:"15",n:1200,p:1,c:"orange"}],note:"blue position · orange velocity",
 readouts:[ro17("Settles at F/k","F/k"),ro17("Slowest decay rate","(c-sqrt(max(0,c^2-4*k)))/2")]})}catch(e){}

try{NEWS.unshift({d:"2026-12-06",t:["Fixed: Poke works again after you look back at an earlier question.","Quick beta questions now wait until you're on Home and have finished a couple of lessons.","Small fixes to square roots, the fastener Poke, plurals and a differential equations lab."]})}catch(e){}
try{TF48.unshift({b:"b167",k:"poke167",t:"Poke after looking back",c:"Answer a question, tap Back to look at the one before, return, then tap Poke. It should open.",go:["lesson","mech-machine-2"]})}catch(e){}
