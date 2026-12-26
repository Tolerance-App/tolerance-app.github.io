/* ===== ubar405 (2026-12-25): the unit banner as an island at the top, and "carry on forward" for the next lesson =====
Seth (round 1): move the unit banner to the top, glass not shelf, smooth switch between units, always right about the next
lesson. Round 2 picks: "A is the right direction"; "maybe not full round edges", "round the top bar corners maybe half";
next lesson after a skip: "Carry on forward". Study and pictures: tol-session-shots/day1225/unitbar.

GATE: G404() (Tol Beta and owners). Everyone else: nothing here runs (no class, no style, no element, no rule change;
checked by tools/ubaraudit.py against the branch parent). Owner override, localStorage "tol_ubar_top":
   unset = follow the gate (A) | off = off even with the gate | A | B | B1 | C = force that variant on this device
   A  unit island under the header (the pick)   B  header and island as two islands   B1  one island, two rows   C  one row
 "tol_ubar_shape" = sq (default) | half | bar     island and header corners (see SHAPE below)
 "tol_ubar_tx"    = roll (default) | slide | fade the unit-change transition
 "tol_ubar_rule"  = scroll (default) | next      island shows the unit on screen (Seth) or always the next lesson's unit
Settings → Developer → Unit banner sets the first one (owners).

NEXT LESSON ("carry on forward"), ONE function next405(sid), used by the ring (#curnode), and through the ring by the
Continue pill (#cnt254 / toCur / glide280), the scroll on open (learn's scrollIntoView) and the island's unit on open; and
by the reminders (v404 section G's truth404 asks next405 instead of "the first unfinished on the path").
  rule: from = the lesson last finished for the FIRST time in this course (st.first405[sid] = {id, t}: the one new field,
  added only with the gate on, written when a lesson goes from not done to done, never by a re-do; st.doneAt cannot be
  used because every scoring re-do overwrites it). No pointer yet (saves from before it): the latest doneAt, ties to the
  furthest along. Walk forward from `from`: the first lesson that is unfinished and open by order (isOpen) is next; on the
  way, a complete unit whose review is not done and that was not tested out (st.tout179[u.key]) gives its review. Nothing
  left ahead: the earliest unfinished open lesson (or due review). Nothing at all: null (course finished). Premium locks
  are ignored on purpose (the ring keeps its "Premium" bubble). Sync: mergeP28 keeps, per course, the later pointer. */
(function(){
const K=k=>{try{return localStorage.getItem(k)||""}catch(e){return ""}};
const OV=()=>K("tol_ubar_top").toUpperCase();
const VARS=["A","B","B1","C"];
function on405(){const o=OV();if(o=="OFF")return false;if(VARS.includes(o))return true;try{return typeof G404=="function"&&!!G404()}catch(e){return false}}
const V405=()=>{if(!on405())return "";const o=OV();return VARS.includes(o)?o:"A"};
const SH405=()=>{const s=K("tol_ubar_shape");return ["sq","half","bar"].includes(s)?s:"sq"};
/* layers (Seth: "an upper layer and lower layer"): 0 = as round 2, 1 subtle, 2 medium, 3 strong. "tol_ubar_layer" overrides */
const LY_PICK=2;const LY405=()=>{const s=K("tol_ubar_layer");return /^[0-3]$/.test(s)?+s:LY_PICK};
const LYV={0:{gap:8,tuck:0},1:{gap:8,tuck:0},2:{gap:0,tuck:4},3:{gap:0,tuck:8}};
window.on405=on405;window.V405=V405;

/* ---------------- 1. the next lesson ---------------- */
function tout405(u){try{return !!(st.tout179&&st.tout179[u.key])}catch(e){return false}}
function revDue405(u){return u.complete&&!u.revDone&&!tout405(u)}
/* {k:"l",l,u} | {k:"r",u} | null */
/* where "carry on forward" starts: the pointer (st.first405[sid], the lesson most recently finished for the FIRST time,
   gate on only); with no pointer (every save from before it), the finished lesson with the latest doneAt, ties (or no times
   at all) to the one furthest along the path. -1 = nothing finished. */
function from405(sid,P){let pi=-1;
 try{const p=on405()&&st.first405&&st.first405[sid];if(p&&p.id)pi=P.findIndex(o=>o.l.id==p.id&&isDone(o.l))}catch(e){}
 if(pi>=0)return pi;let bt=-1;const da=st.doneAt||{};
 P.forEach((o,i)=>{if(!isDone(o.l))return;const t=+da[o.l.id]||0;if(t>=bt){bt=t;pi=i}});return pi}
function next405(sid){let P=[];try{tree(sid).forEach(s=>s.units.forEach(u=>u.ls.forEach(l=>P.push({l,u}))))}catch(e){return null}
 if(!P.length)return null;const far=from405(sid,P);
 const walk=(from)=>{let cu=from>=0?P[from].u:null;for(let i=from+1;i<P.length;i++){const o=P[i];
   if(o.u!==cu){if(cu&&revDue405(cu))return {k:"r",u:cu};cu=o.u}
   if(!isDone(o.l)&&isOpen(o.l))return {k:"l",l:o.l,u:o.u}}
  if(cu&&revDue405(cu))return {k:"r",u:cu};return null};
 return (far>=0&&walk(far))||walk(-1)}
/* the pointer: written when lessons go from not done to done (finishSession: a lesson, a test-out, a placement), gate on
   only; several at once (test-out) point at the furthest along the path of each course. A re-do changes nothing. */
function ptr405(ids,t){if(!on405()||!ids||!ids.length)return;t=t||Date.now();const by={};
 ids.forEach(id=>{const l=LS.find(x=>x.id==id);if(l)(by[l.sub]=by[l.sub]||[]).push(id)});
 Object.keys(by).forEach(sid=>{let P=[];try{tree(sid).forEach(s=>s.units.forEach(u=>u.ls.forEach(l=>P.push(l.id))))}catch(e){}
  const best=by[sid].map(id=>[P.indexOf(id),id]).sort((a,b)=>b[0]-a[0])[0];if(!best)return;
  st.first405=st.first405&&typeof st.first405=="object"?st.first405:{};st.first405[sid]={id:best[1],t}})}
window.first405Note=ptr405;
try{const _fs405=finishSession;finishSession=function(){if(!on405())return _fs405.apply(this,arguments);
 const pre=Object.assign({},st.done||{});const r=_fs405.apply(this,arguments);
 try{const nw=Object.keys(st.done||{}).filter(id=>pre[id]===undefined&&!/^rv:/.test(id));if(nw.length){ptr405(nw);save()}}catch(e){}return r}}catch(e){}
/* sync: per course, the pointer with the later time wins; a copy without one never wins (a blank start-up copy included).
   Only acts when a copy has the field, so a gate-off save is unchanged. */
try{const _mp405=mergeP28;mergeP28=function(a,b){const m=_mp405.apply(this,arguments);
 try{const A=a&&a.first405,B=b&&b.first405;if(m&&(A||B)){const o={};[A,B].forEach(X=>{if(X&&typeof X=="object")Object.keys(X).forEach(k=>{const v=X[k];
   if(v&&v.id&&(!o[k]||(+v.t||0)>(+o[k].t||0)))o[k]={id:v.id,t:+v.t||0}})});m.first405=o}}catch(e){}return m}}catch(e){}
/* the next LESSON (a due review is skipped): what a reminder can name */
function nextLesson405(sid){const n=next405(sid);if(!n)return null;if(n.k=="l")return n.l;
 let P=[];try{tree(sid).forEach(s=>s.units.forEach(u=>u.ls.forEach(l=>P.push(l))))}catch(e){}
 const i=P.findIndex(l=>n.u.ls.includes(l)&&l===n.u.ls[n.u.ls.length-1]);
 return P.slice(i+1).find(l=>!isDone(l)&&isOpen(l))||P.find(l=>!isDone(l)&&isOpen(l))||null}
window.next405=next405;window.nextLesson405=nextLesson405;

/* learn() picks its ring (index.html:1771) and then calls drawLinks() before it scrolls to #curnode and before any later
   layer's learn wrapper runs (v303 Premium bubble, v254 Continue pill, v280 glide). Moving the ring there means every
   one of them sees the new #curnode. Same markup learn() writes. */
let IN405=0;
function ring405(){try{if(!on405())return;const sub=curSub(),n=next405(sub.id);if(!n)return;
 const ix=NODES.findIndex(x=>n.k=="l"?x.k=="l"&&x.l===n.l:x.k=="r"&&x.u&&x.u.rk==n.u.rk);if(ix<0)return;
 const btn=document.querySelector(`.path .node[data-ix="${ix}"]`);if(!btn)return;const nw=btn.closest(".nw");
 const old=document.getElementById("curnode");if(old===nw)return;
 if(old){const ob=old.querySelector(".node"),on=ob?NODES[+ob.dataset.ix]:null;old.classList.remove("cur");old.removeAttribute("id");
  const bu=old.querySelector(".bubble");if(bu)bu.remove();
  if(ob&&on){let s;if(on.k=="l"){s=isDone(on.l)?"done":isOpen(on.l)?"avail":"lock";ob.className="node "+s}
   else{s=on.u.revDone?"done":on.u.complete?"avail":"lock";ob.className="node rev "+s}
   ob.dataset.st=s;const lb=old.querySelector(".nlab");if(lb)lb.className=lb.className.replace(/\b(cur|done|avail|lock)\b/,s)}}
 nw.classList.add("cur");nw.id="curnode";nw.insertAdjacentHTML("afterbegin",`<div class="bubble">${n.k=="r"?"Review":"Start"}</div>`);
 btn.className=n.k=="r"?"node rev cur":"node cur";btn.dataset.st="cur";const lb=nw.querySelector(".nlab");if(lb)lb.className=lb.className.replace(/\b(cur|done|avail|lock)\b/,"cur")}catch(e){}}
try{const _dl405=drawLinks;drawLinks=function(){if(IN405&&view=="learn"){IN405=0;ring405()}return _dl405.apply(this,arguments)}}catch(e){}
/* the section Learn opens on: with no section picked, the one holding the next lesson (today: the first with work left) */
try{const _si405=secIndex;secIndex=function(T,sid){try{if(on405()&&!(st.sec&&T.some(s=>s.name==st.sec[sid]))){const n=next405(sid);
  if(n){const k=T.findIndex(s=>s.units.includes(n.u));if(k>=0)return k}}}catch(e){}return _si405.apply(this,arguments)}}catch(e){}
/* reminders: v404's truth404 lets facts384 see only "the path-next lesson" as open; with the gate it is next405's lesson */
try{if(typeof truth404=="function"){const _tr405=truth404;truth404=function(fn){if(!on405()||TRUTH404)return _tr405.apply(this,arguments);const keep=[];
 try{const ok=new Set();(typeof SUB!="undefined"?SUB:[]).forEach(s=>{try{const l=nextLesson405(s.id);if(l)ok.add(l)}catch(e){}});
  LS.forEach(l=>{if(!ok.has(l)&&!isDone(l)){keep.push([l,l.req]);l.req=[l.id]}})}catch(e){}
 TRUTH404=1;try{return fn()}finally{TRUTH404=0;keep.forEach(([l,r])=>{l.req=r})}}}}catch(e){}

/* ---------------- 2. which unit the island shows: ONE place ---------------- */
function nextUnit405(){const c=document.getElementById("curnode"),u=c&&c.closest(".unit");if(u)return +u.id.slice(1);
 const all=[...document.querySelectorAll(".screen .unit")];return all.length?Math.max(...all.map(e=>+e.id.slice(1))):0}
function shownUnit405(){if(K("tol_ubar_rule")=="next")return nextUnit405();
 const isl=document.getElementById("uis405"),nav=document.querySelector(".isl254")||document.querySelector(".nav");
 const top=isl?isl.getBoundingClientRect().bottom:0,bot=nav?nav.getBoundingClientRect().top:innerHeight,y=(top+bot)/2;
 let best=null,bd=1e9;document.querySelectorAll(".screen .unit").forEach(e=>{const r=e.getBoundingClientRect();
  const d=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0;if(d<bd){bd=d;best=+e.id.slice(1)}});return best==null?nextUnit405():best}
window.shownUnit405=shownUnit405;window.nextUnit405=nextUnit405;

/* ---------------- 3. look ----------------
SHAPE (Seth: "maybe not full round edges", "round the top bar corners maybe half", "whatever looks right"):
  sq   island radius = --r-card (16, the unit card's token; v253's continuous corner where corner-shape works), header's
       two bottom corners the same; Guide/chevron 16 - 6 = 10 (concentric)
  half island radius 14 (half the 28 capsule), header bottom corners 14; buttons 14 - 6 = 8
  bar  header as an inset rounded bar (16 from the edges, radius 16, not a capsule) with the island below; buttons 10
Under the header's rounded corners the path would show in the notches: a scroll edge (HIG Layout: "use a scroll edge
effect to visually elevate controls above content") fades the content out from the header's bottom edge instead. */
const css=`
:root body.ut405 .unit.unit .ubar{position:static!important;background:none!important;border:0!important;box-shadow:none!important;padding:14px 20px!important;min-height:44px;box-sizing:border-box;margin:0;gap:12px;border-radius:0!important;cursor:pointer;color:var(--mu)}
:root body.ut405 .unit.unit .ubar::before,:root body.ut405 .unit.unit .ubar::after{content:"";flex:1 1 0;height:1px;background:var(--line)}
:root body.ut405 .unit.unit .ubar .grow{flex:0 1 auto;display:block;text-align:center;max-width:80%;min-width:0;text-wrap:balance}
:root body.ut405 .unit.unit .ubar small{display:inline;white-space:nowrap;font-size:13px;line-height:16px;font-weight:600;color:var(--mu)!important;opacity:1}
:root body.ut405 .unit.unit .ubar h2{display:inline;font-size:13px;line-height:16px;font-weight:600;color:var(--mu);white-space:normal;margin:0}
:root body.ut405 .unit.unit .ubar small::after{content:" \\00B7\\00A0"}
:root body.ut405 .unit.unit .ubar p,:root body.ut405 .unit.unit .ubar .gbk,:root body.ut405 .unit.unit .ubar .ufold,:root body.ut405 .unit.unit .ubar .tout179{display:none!important}
:root body.ut405 .unit.folded .ubar{opacity:1}
body.ut405 .hi391{position:static!important}
/* round 4: things that lived in the band under the header move below the island (lower layer, 8 pt under it).
   The resume card stays sticky (it must stay in reach on a bottom-up path), now under the island, not behind it. */
body.ut405 .screen>#rs141.rs141{top:calc(var(--ut405) + var(--tk405,0px) + var(--uh405) + 8px)!important;margin-top:0;z-index:24}
body.ut405 #toasts172{top:calc(var(--ut405) + var(--tk405,0px) + var(--uh405) + 8px)!important}   /* v253 sets an inline top under the header */
body.ut405 .screen>#bn32{margin-top:0}
body.ut405 .rsnote{top:calc(var(--ut405) + var(--tk405,0px) + var(--uh405) + 8px)!important}
body.ut405 .hi391 + *{margin-top:0!important}
body.ut405 .sp405{height:calc(var(--uh405) + 8px + var(--gp405,8px));flex:none}
#uis405{position:fixed;z-index:25;left:16px;right:16px;top:var(--ut405);height:calc(var(--uh405) + var(--tk405,0px));box-sizing:border-box;display:flex;align-items:center;gap:4px;
 padding:var(--tk405,0px) var(--ui405) 0 16px;border-radius:var(--ur405);
 background:color-mix(in srgb,var(--s1) 66%,transparent);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);
 border:1px solid color-mix(in srgb,var(--tx) 12%,transparent);box-shadow:0 8px 28px rgba(0,0,0,.38),inset 0 1px 0 color-mix(in srgb,#fff 9%,transparent);
 max-width:528px;margin:0 auto;cursor:pointer;-webkit-tap-highlight-color:transparent}
:root[data-theme="light"] #uis405{box-shadow:0 8px 28px rgba(16,24,40,.14),inset 0 1px 0 rgba(255,255,255,.6)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){#uis405{background:var(--s1)}}
@media (prefers-reduced-transparency:reduce){#uis405{background:var(--s1);backdrop-filter:none;-webkit-backdrop-filter:none}}
#uis405 .tx405{position:relative;flex:1 1 auto;min-width:0;align-self:stretch;overflow:hidden}
#uis405 .row405{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;min-width:0}
#uis405 .k405{font-size:13px;line-height:16px;font-weight:700;color:var(--uc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:4px}
#uis405 .k405 .m405{color:var(--mu);font-weight:600}
#uis405 .n405{font-size:17px;line-height:22px;font-weight:800;letter-spacing:-.01em;color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#uis405 .lk405{width:14px;height:14px;color:var(--orange);flex:none;display:inline-flex}
#uis405 .lk405 .i{width:14px;height:14px}
body.ut405c #uis405 .lk405{margin-right:-4px}
:root[data-theme="light"] #uis405 .k405{color:color-mix(in srgb,var(--uc) 50%,#000)}
#uis405 .gb405,#uis405 .cv405{flex:none;height:44px;min-width:44px;border:0;background:none;color:var(--uc);display:flex;align-items:center;justify-content:center;gap:6px;
 border-radius:var(--ub405);font-family:inherit;font-weight:700;font-size:14px;line-height:20px;padding:0 12px;cursor:pointer}
#uis405 .gb405{transition:color 240ms linear}
:root:not([data-theme="light"]) #uis405 .k405,:root:not([data-theme="light"]) #uis405 .gb405,:root:not([data-theme="light"]) #ul405 .ux{color:color-mix(in srgb,var(--uc) 78%,#fff)}
:root[data-theme="light"] #uis405 .gb405,:root[data-theme="light"] #ul405 .ux{color:color-mix(in srgb,var(--uc) 50%,#000)}
#uis405 .gb405:active,#uis405 .cv405:active{background:color-mix(in srgb,var(--tx) 10%,transparent)}
#uis405 .gb405 .i{width:20px;height:20px}
#uis405.gi405 .gb405{padding:0;width:44px}
#uis405.gi405 .gb405 span{display:none}
#uis405 .cv405{padding:0;width:44px;color:var(--mu)}
#uis405 .cv405 .i{width:20px;height:20px;transition:transform var(--sp-snap-t) var(--sp-snap)}
#uis405.open .cv405 .i{transform:rotate(180deg)}
body.ut405c #uis405{padding-left:var(--ui405)}
body.ut405c #uis405 .row405{flex-direction:row;align-items:center;gap:10px}
body.ut405c #uis405 .rg405{flex:none;width:36px;height:36px;position:relative;display:grid;place-items:center;font:700 15px/1 "JetBrains Mono",ui-monospace,Menlo,monospace;color:var(--tx)}
body.ut405c #uis405 .rg405 svg{position:absolute;inset:0;transform:rotate(-90deg)}
body.ut405c #uis405 .n405{flex:1 1 auto;min-width:0}
body.ut405c #uis405 .c405{flex:none;font:600 13px/16px "JetBrains Mono",ui-monospace,Menlo,monospace;color:var(--mu)}
#ul405{position:fixed;z-index:24;left:16px;right:16px;max-width:528px;margin:0 auto;top:calc(var(--ut405) + var(--tk405,0px) + var(--uh405) + 8px);box-sizing:border-box;padding:8px;
 border-radius:var(--ur405);background:color-mix(in srgb,var(--s1) 80%,transparent);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);
 border:1px solid color-mix(in srgb,var(--tx) 12%,transparent);box-shadow:0 8px 28px rgba(0,0,0,.38);max-height:calc(100dvh - var(--ut405) - var(--uh405) - 140px);overflow:auto;
 transform-origin:top center;animation:ul405 var(--sp-snap-t) var(--sp-snap) both}
@keyframes ul405{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}
#ul405 button{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:6px 12px;border:0;background:none;border-radius:max(8px,calc(var(--ur405) - 8px));text-align:left;color:var(--tx);font:inherit;cursor:pointer}
#ul405 button.on{background:color-mix(in srgb,var(--blue) 16%,transparent)}
#ul405 .ux{flex:none;width:28px;font:700 15px/20px "JetBrains Mono",ui-monospace,Menlo,monospace;color:var(--uc);text-align:center}
#ul405 .un{flex:1 1 auto;min-width:0;font-size:15px;line-height:20px;font-weight:700;white-space:normal;overflow-wrap:anywhere;padding:4px 0}
#ul405 .uc{flex:none;font:600 13px/16px "JetBrains Mono",ui-monospace,Menlo,monospace;color:var(--mu)}
#ul405 .i{width:16px;height:16px;color:var(--orange);flex:none}
/* header shapes (A and C) */
body.ush405 header.topbar{border-radius:0 0 var(--ur405) var(--ur405);border-bottom:1px solid var(--line);box-shadow:0 6px 20px rgba(0,0,0,.28)}
:root[data-theme="light"] body.ush405 header.topbar{box-shadow:0 6px 20px rgba(16,24,40,.08)}
/* LAYERS. Upper layer = the header: solid (no glass), the lighter surface on dark (--s1 over the --bg page), white (--s1)
   on light, above the island (z 26), casting the larger shadow; stronger once content is under it (body.hs405, toggled on
   scroll only when it changes). Lower layer = the island: a step darker on dark (--s1 mixed into --bg), recessed on light,
   glassier (more see-through), a small tight shadow of its own, and a faint shade along its top edge as cast by the header.
   Its top is tucked --tk405 under the header (hidden part only: visible height, text and 44 pt targets unchanged).
   Values per strength (dark | light):
     1 subtle  header 0 4 12 .30 / scrolled 0 6 16 .38 | .06/.09   island glass 66%, own shadow as round 2, gap 8, no tuck
     2 medium  header 0 6 18 .40 / scrolled 0 10 28 .50 | .08/.12  island 60% of (s1 50% bg), shadow 0 2 6 .32 | .08,
               top shade 6 px .35 | .07, gap 0, tuck 4
     3 strong  header 0 10 26 .50 / scrolled 0 14 36 .60 | .10/.16 island 52% of (s1 35% bg), shadow 0 2 6 .40 | .10,
               top shade 10 px .45 | .10, gap 0, tuck 8 */
body.ly405.app-native::before{background:var(--s1)}   /* the status strip is part of the upper layer */
body.ly405 header.topbar{z-index:26;background:var(--s1)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;transition:box-shadow var(--sp-soft-t,240ms) var(--sp-soft,ease)}
body.ly405.lyv1 header.topbar{box-shadow:0 4px 12px rgba(0,0,0,.30)}body.ly405.lyv1.hs405 header.topbar{box-shadow:0 6px 16px rgba(0,0,0,.38)}
body.ly405.lyv2 header.topbar{box-shadow:0 6px 18px rgba(0,0,0,.40)}body.ly405.lyv2.hs405 header.topbar{box-shadow:0 10px 28px rgba(0,0,0,.50)}
body.ly405.lyv3 header.topbar{box-shadow:0 10px 26px rgba(0,0,0,.50)}body.ly405.lyv3.hs405 header.topbar{box-shadow:0 14px 36px rgba(0,0,0,.60)}
:root[data-theme="light"] body.ly405.lyv1 header.topbar{box-shadow:0 4px 12px rgba(16,24,40,.06)}:root[data-theme="light"] body.ly405.lyv1.hs405 header.topbar{box-shadow:0 6px 16px rgba(16,24,40,.09)}
:root[data-theme="light"] body.ly405.lyv2 header.topbar{box-shadow:0 6px 18px rgba(16,24,40,.08)}:root[data-theme="light"] body.ly405.lyv2.hs405 header.topbar{box-shadow:0 10px 28px rgba(16,24,40,.12)}
:root[data-theme="light"] body.ly405.lyv3 header.topbar{box-shadow:0 10px 26px rgba(16,24,40,.10)}:root[data-theme="light"] body.ly405.lyv3.hs405 header.topbar{box-shadow:0 14px 36px rgba(16,24,40,.16)}
body.ly405.lyv2 #uis405{background:color-mix(in srgb,color-mix(in srgb,var(--s1) 50%,var(--bg)) 60%,transparent);box-shadow:0 2px 6px rgba(0,0,0,.32),inset 0 1px 0 color-mix(in srgb,#fff 6%,transparent)}
body.ly405.lyv3 #uis405{background:color-mix(in srgb,color-mix(in srgb,var(--s1) 35%,var(--bg)) 52%,transparent);box-shadow:0 2px 6px rgba(0,0,0,.40),inset 0 1px 0 color-mix(in srgb,#fff 5%,transparent)}
:root[data-theme="light"] body.ly405.lyv2 #uis405{background:color-mix(in srgb,var(--bg) 62%,transparent);box-shadow:0 2px 6px rgba(16,24,40,.08)}
:root[data-theme="light"] body.ly405.lyv3 #uis405{background:color-mix(in srgb,var(--bg) 54%,transparent);box-shadow:0 2px 6px rgba(16,24,40,.10)}
body.ly405.lyv2 #uis405,body.ly405.lyv3 #uis405{border-top-color:transparent}
body.ly405 #uis405::before{content:"";position:absolute;left:0;right:0;top:var(--tk405,0px);height:var(--sh405,0px);pointer-events:none;border-radius:0;
 background:linear-gradient(rgba(0,0,0,var(--sa405,0)),transparent)}
:root[data-theme="light"] body.ly405 #uis405::before{background:linear-gradient(rgba(16,24,40,var(--sl405,0)),transparent)}
body.ly405.lyv2 #uis405{--sh405:6px;--sa405:.35;--sl405:.07}body.ly405.lyv3 #uis405{--sh405:10px;--sa405:.45;--sl405:.10}
@media (prefers-reduced-transparency:reduce){body.ly405 #uis405{background:color-mix(in srgb,var(--s1) 50%,var(--bg))!important}:root[data-theme="light"] body.ly405 #uis405{background:var(--bg)!important}}
@media (prefers-reduced-motion:reduce){body.ly405 header.topbar{transition:none}}
body.usb405 header.topbar{position:sticky;top:calc(env(safe-area-inset-top,0px) + 4px)!important;height:52px!important;margin:calc(env(safe-area-inset-top,0px) + 4px) 16px 0!important;padding:0 4px 0 8px!important;
 border-radius:var(--ur405);border:1px solid var(--line)!important;box-shadow:0 6px 20px rgba(0,0,0,.28)}
body.usb405 header.topbar .subpill .sico{width:32px;height:32px}
body.usb405 header.topbar .subpill{font-size:15px}
@supports (corner-shape:squircle){body.usq405 #uis405,body.usq405 #ul405,body.usq405 header.topbar{corner-shape:superellipse(1.6)}}
/* scroll edge under the header (and under the status strip in B/bar): content fades out instead of showing in the corner notches */
#se405{position:fixed;z-index:19;left:0;right:0;top:0;height:var(--se405);pointer-events:none;
 background:linear-gradient(var(--bg) 0,var(--bg) calc(var(--se405) - var(--sf405,24px)),color-mix(in srgb,var(--bg) 0%,transparent) 100%)}
/* B: the header as a capsule island; B1: one island, two rows */
body.ut405b header.topbar{position:sticky;top:calc(env(safe-area-inset-top,0px) + 4px)!important;height:52px!important;margin:calc(env(safe-area-inset-top,0px) + 4px) 16px 0!important;padding:0 4px 0 8px!important;
 border-radius:26px;border:1px solid color-mix(in srgb,var(--tx) 12%,transparent)!important;
 background:color-mix(in srgb,var(--s1) 66%,transparent)!important;-webkit-backdrop-filter:blur(18px) saturate(1.6)!important;backdrop-filter:blur(18px) saturate(1.6)!important;
 box-shadow:0 8px 28px rgba(0,0,0,.38),inset 0 1px 0 color-mix(in srgb,#fff 9%,transparent)}
body.ut405b header.topbar .subpill .sico{width:32px;height:32px}
body.ut405b header.topbar .subpill{font-size:15px}
body.ut405b1 header.topbar{height:calc(52px + var(--uh405))!important;align-items:flex-start;padding-top:4px!important}
body.ut405b1 #uis405{left:17px;right:17px;border-radius:0 0 25px 25px;background:none;border:0;border-top:1px solid var(--line);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
@media (prefers-reduced-motion:reduce){#ul405{animation:none}#uis405 .cv405 .i{transition:none}}
`;
let styled=0;
function style405(){if(styled)return;styled=1;const s=document.createElement("style");s.id="css405";s.textContent=css;document.head.appendChild(s)}
const UH={A:56,B:56,B1:56,C:52};   /* island heights: 56 = 44 tap target + 2 x 6 inset; C 52 = 44 + 2 x 4 */
const UI={A:6,B:6,B1:6,C:4};       /* inset from the island edge to the 44 pt buttons */
const UR={sq:16,half:14,bar:16};   /* corner radius per shape (A, C); B keeps the capsule */
let cur405=null,tgt405=null,raf405=0,anims405=[];
const units405=()=>{try{return UNITS}catch(e){return []}};
const prog405=u=>`${u.done} of ${u.ls.length} lesson${u.ls.length==1?"":"s"}`;
function locked405(u){try{return FLAG("paywall")&&typeof open176=="function"&&!u.ls.some(l=>open176(l))}catch(e){return false}}
function rowHTML(ui){const u=units405()[ui];if(!u)return "";const v=V405(),lk=locked405(u)?`<span class="lk405">${IC.lock}</span>`:"";
 if(v=="C"){const f=u.ls.length?u.done/u.ls.length:0,C=2*Math.PI*16;
  return `<div class="row405" style="--uc:${u.c}" aria-label="Unit ${u.n}, ${esc(u.br)}, ${prog405(u)}"><span class="rg405"><svg viewBox="0 0 36 36" width="36" height="36"><circle cx="18" cy="18" r="16" fill="none" stroke="color-mix(in srgb,var(--tx) 14%,transparent)" stroke-width="3"/>${f>0?`<circle cx="18" cy="18" r="16" fill="none" stroke="${u.c}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}"/>`:""}</svg>${u.n}</span>${lk}<span class="n405">${esc(u.br)}</span><span class="c405">${u.done}/${u.ls.length}</span></div>`}
 return `<div class="row405" style="--uc:${u.c}"><span class="k405">${lk}Unit ${u.n}<span class="m405"> · ${prog405(u)}</span></span><span class="n405">${esc(u.br)}</span></div>`}
/* long names: Guide folds to its icon (still 44 x 44) before the name is cut; the name is cut only if it still does not fit */
function fit405(){const isl=document.getElementById("uis405");if(!isl||V405()=="C")return;const rows=isl.querySelectorAll(".row405:not(.out) .n405");const n=rows[rows.length-1];if(!n)return;
 isl.classList.remove("gi405");if(n.scrollWidth>n.clientWidth+.5)isl.classList.add("gi405")}
function place405(){const tb=document.querySelector(".screen header.topbar"),v=V405();if(!tb)return;
 /* from layout, not the box: the screen enters with a translateY, so a box read during it is off by up to 8 px */
 const L=(v=="A"||v=="C")&&SH405()=="sq"?LYV[LY405()]:LYV[0];document.body.style.setProperty("--gp405",L.gap+"px");document.body.style.setProperty("--tk405",L.tuck+"px");
 let t=(parseFloat(getComputedStyle(tb).top)||0)+tb.offsetHeight;if(v=="B1")t-=UH.B1;else t+=L.gap-L.tuck;   /* t = the island box top (its hidden tuck included) */
 document.body.style.setProperty("--ut405",Math.round(t)+"px");
 /* solid down to 8 pt inside the island (the gap between header and island never shows content), then 24 pt of fade under the glass */
 document.body.style.setProperty("--se405",(v=="B1"?Math.round(t)+UH.B1:Math.round(t)+L.tuck+(L.tuck?12:32))+"px");
 /* tucked: no gap to hide, so the edge only covers the header's corner notches (12 pt fade) and the glassy island shows what passes under it */
 document.body.style.setProperty("--sf405",(L.tuck?12:24)+"px")}
const BODYC=["ut405","ut405b","ut405b1","ut405c","ush405","usb405","usq405","ly405","lyv1","lyv2","lyv3","hs405"];
function hs405(){const on=scrollY>4;if(document.body.classList.contains("hs405")!==on)document.body.classList.toggle("hs405",on)}
function draw405(){const v=V405(),b=document.body;b.classList.remove(...BODYC);
 ["uis405","ul405","se405"].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()});anims405=[];
 if(!v||view!="learn"||!document.querySelector(".screen .unit"))return;
 style405();const sh=SH405();b.classList.add("ut405");
 if((v=="A"||v=="C")&&sh=="sq"&&LY405()>0){b.classList.add("ly405","lyv"+LY405())}
 if(v=="B"||v=="B1")b.classList.add("ut405b");if(v=="B1")b.classList.add("ut405b1");if(v=="C")b.classList.add("ut405c");
 if(v=="A"||v=="C"){b.classList.add(sh=="bar"?"usb405":"ush405");if(sh=="sq"||sh=="bar")b.classList.add("usq405")}
 const R=v=="B"||v=="B1"?UH[v]/2:UR[sh];
 b.style.setProperty("--uh405",UH[v]+"px");b.style.setProperty("--ui405",UI[v]+"px");
 /* concentric: inner = outer - inset, never under 8. sq uses the tokens themselves: --r-card 16 for the island and header,
    --r-ctl 10 (= 16 - 6) for Guide and the chevron, both times v253's --k253 so they follow the unit card's squircle */
 if((v=="A"||v=="C")&&sh=="sq"&&UI[v]==6){b.style.setProperty("--ur405","calc(var(--r-card,16px)*var(--k253,1))");b.style.setProperty("--ub405","calc(var(--r-ctl,10px)*var(--k253,1))")}
 else{b.style.setProperty("--ur405",R+"px");b.style.setProperty("--ub405",Math.max(8,R-UI[v])+"px")}
 const tb=document.querySelector(".screen header.topbar");
 if(tb&&v!="B1"&&!document.querySelector(".screen .sp405"))tb.insertAdjacentHTML("afterend",`<div class="sp405" aria-hidden="true"></div>`);
 /* the resume card (v164 puts it straight after the header): after the island's spacer, so it starts 8 pt under the island */
 try{const sp=document.querySelector(".screen>.sp405"),rs=document.querySelector(".screen>#rs141");if(sp&&rs&&(sp.compareDocumentPosition(rs)&Node.DOCUMENT_POSITION_PRECEDING))sp.after(rs)}catch(e){}
 bn405();
 b.insertAdjacentHTML("beforeend",`<div id="se405" aria-hidden="true"></div>`);
 const ui=nextUnit405();cur405=tgt405=ui;
 b.insertAdjacentHTML("beforeend",`<div id="uis405" style="--uc:${(units405()[ui]||{}).c||"var(--blue)"}" role="group" aria-label="Unit" onclick="tog405(event)"><div class="tx405">${rowHTML(ui)}</div><button class="gb405" onclick="event.stopPropagation();guide(cur405v())" aria-label="Guidebook">${IC.book}<span>Guide</span></button><button class="cv405" aria-label="All units" aria-expanded="false">${IC.chevD}</button></div>`);
 if(v=="C"){const g=document.querySelector("#uis405 .gb405 span");if(g)g.remove();document.querySelector("#uis405 .gb405").style.padding="0"}
 place405();fit405();hs405();requestAnimationFrame(()=>{place405();upd405(true);fit405();hs405()})}
window.cur405v=()=>cur405;
/* cur405 = the unit shown, tgt405 = the unit the rule asks for. A change never interrupts a running one: when it lands,
   the island rolls once more straight to the latest target (a fast flick across 4 units = 2 rolls, no snap). */
function upd405(instant){if(!document.getElementById("uis405"))return;const ui=shownUnit405();if(ui==null)return;tgt405=ui;
 if(anims405.length&&!instant)return;if(ui===cur405)return;const from=cur405;cur405=ui;swap405(from,ui,instant)}
const RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function swap405(from,to,instant){const box=document.querySelector("#uis405 .tx405");if(!box)return;
 anims405.forEach(a=>{try{a.finish()}catch(e){}});anims405=[];box.querySelectorAll(".row405.out").forEach(e=>e.remove());
 const isl=box.parentNode,uu=units405()[to];if(uu)isl.style.setProperty("--uc",uu.c);
 const old=box.querySelector(".row405");box.insertAdjacentHTML("beforeend",rowHTML(to));const nw=box.lastElementChild;
 if(instant||RM()||!old||!nw.animate){if(old)old.remove();fit405();return}
 old.classList.add("out");old.setAttribute("aria-hidden","true");fit405();
 /* direction: a higher unit arrives the way the path moves: from above on the bottom-up path, from below top-down */
 const bu=(()=>{try{return BU()}catch(e){return true}})(),up=(to>from?1:-1)*(bu?1:-1),cs=getComputedStyle(document.documentElement);
 /* --sp-soft never overshoots (a roll that overshoots shows a sliver of the next row); 240 ms = FEEL "small" move */
 const ease=(cs.getPropertyValue("--sp-soft")||"").trim()||"cubic-bezier(.2,.8,.2,1)",dur=240;
 const tx=K("tol_ubar_tx")||"roll",H=box.clientHeight;let a1,a2;
 if(tx=="slide"){a1=old.animate([{transform:"none",opacity:1},{transform:`translateY(${12*up}px)`,opacity:0}],{duration:90,easing:"cubic-bezier(.4,0,1,1)",fill:"forwards"});
  a2=nw.animate([{transform:`translateY(${-12*up}px)`,opacity:0},{transform:"none",opacity:1}],{duration:160,delay:90,easing:ease,fill:"backwards"})}
 else if(tx=="fade"){a1=old.animate([{opacity:1},{opacity:0}],{duration:80,easing:"linear",fill:"forwards"});
  a2=nw.animate([{opacity:0},{opacity:1}],{duration:140,delay:80,easing:"cubic-bezier(0,0,.2,1)",fill:"backwards"})}
 else{a1=old.animate([{transform:"none"},{transform:`translateY(${H*up}px)`}],{duration:dur,easing:ease,fill:"forwards"});
  a2=nw.animate([{transform:`translateY(${-H*up}px)`},{transform:"none"}],{duration:dur,easing:ease})}
 anims405=[a1,a2];a1.onfinish=()=>{old.remove()};
 a2.onfinish=()=>{anims405=[];if(tgt405!=null&&tgt405!==cur405){const f=cur405;cur405=tgt405;swap405(f,tgt405,false)}}}
window.tog405=function(e){if(e&&e.target.closest(".gb405"))return;const isl=document.getElementById("uis405");if(!isl)return;const ol=document.getElementById("ul405");
 const cv=isl.querySelector(".cv405");if(ol){ol.remove();isl.classList.remove("open");cv&&cv.setAttribute("aria-expanded","false");return}
 const us=units405();
 isl.insertAdjacentHTML("afterend",`<div id="ul405" role="menu">${us.map((u,i)=>`<button role="menuitem" class="${i==cur405?"on":""}" style="--uc:${u.c}" onclick="go405(${i})"><span class="ux">${u.n}</span><span class="un">${esc(u.br)}</span>${locked405(u)?IC.lock:""}<span class="uc">${u.done}/${u.ls.length}</span></button>`).join("")}</div>`);
 isl.classList.add("open");cv&&cv.setAttribute("aria-expanded","true")};
window.go405=function(i){const ol=document.getElementById("ul405");if(ol)ol.remove();const isl=document.getElementById("uis405");if(isl)isl.classList.remove("open");
 const u=document.getElementById("u"+i);if(!u)return;const f=u.querySelector(".nw.cur")||u.querySelector(".path .nw");(f||u).scrollIntoView({block:"center",behavior:RM()?"instant":"smooth"})};
addEventListener("scroll",()=>{if(!document.getElementById("uis405")||raf405)return;raf405=requestAnimationFrame(()=>{raf405=0;hs405();upd405(false)})},{passive:true});
addEventListener("resize",()=>{if(document.getElementById("uis405")){place405();fit405()}});

/* v280's Continue / Learn re-tap centres #curnode between the header and the tab island: with the island, between the
   island and the tab island (else the lesson lands about 32 pt high, its bubble under the island) */
try{if(typeof curTop280=="function"){const _ct405=curTop280;curTop280=function(){const isl=document.getElementById("uis405"),c=$("#curnode");if(!isl||!c)return _ct405.apply(this,arguments);
 const n=c.querySelector(".node")||c,r=n.getBoundingClientRect(),b=c.querySelector(".bubble");
 const vt=b?Math.min(r.top,b.getBoundingClientRect().top):r.top-12,vb=r.bottom+16,top=isl.getBoundingClientRect().bottom;
 let bot=innerHeight;const bar=document.querySelector(".isl254")||document.querySelector(".nav .tab.on");
 if(bar){const q=bar.getBoundingClientRect();if(q.top>innerHeight/2)bot=q.top}
 const max=document.documentElement.scrollHeight-innerHeight;
 return Math.max(0,Math.min(max,Math.round(scrollY+(vt+vb)/2-(top+bot)/2)))}}}catch(e){}

/* learn(): the ring first (inside, via drawLinks), the island last. Then on open, the path is centred between the island
   and the tab island (learn's own scrollIntoView centres in the whole screen). */
try{const _l405=learn;learn=function(jump){IN405=on405()?1:0;let r;try{r=_l405.apply(this,arguments)}finally{IN405=0}
 try{if(V405()){draw405();if(jump!==false&&document.getElementById("curnode"))setTimeout(()=>{try{const t=curTop280();if(t!=null)scrollTo({top:t,behavior:"instant"});upd405(true)}catch(e){}},0)}
  else if(document.body.classList.contains("ut405"))draw405()}catch(e){}return r}}catch(e){}
/* the "Progress not backed up" banner (v32/v33 banner32) goes first in the screen, above the header: with the island it moves
   below the island (after the spacer, and after the resume card if there is one), so it is never under the island at the top */
function bn405(){try{if(!document.body.classList.contains("ut405"))return;const bn=document.querySelector(".screen>#bn32"),sp=document.querySelector(".screen>.sp405");if(!bn||!sp)return;
 const rs=document.querySelector(".screen>#rs141"),after=rs&&(sp.compareDocumentPosition(rs)&Node.DOCUMENT_POSITION_FOLLOWING)?rs:sp;if(after.nextElementSibling!==bn)after.after(bn)}catch(e){}}
try{const _bn405=banner32;banner32=function(){const r=_bn405.apply(this,arguments);bn405();return r}}catch(e){}
/* any other screen change that skips shell() (first run, welcome): when #app's screen is swapped and Learn is gone, take the
   island and its body classes away (one childList observer on #app, no subtree, no per-frame work) */
try{const go=()=>{const app=document.getElementById("app");if(!app)return setTimeout(go,300);
 new MutationObserver(()=>{try{if(document.body.classList.contains("ut405")&&(view!="learn"||!document.querySelector(".screen .unit")))draw405()}catch(e){}}).observe(app,{childList:true})};go()}catch(e){}
try{const _s405=shell;shell=function(){const r=_s405.apply(this,arguments);try{if(view!="learn"&&document.body.classList.contains("ut405"))draw405()}catch(e){}return r}}catch(e){}

/* Settings → Developer → Unit banner (owners; the same place as v404's rows) */
window.dev405Set=function(v){try{if(v)localStorage.setItem("tol_ubar_top",v);else localStorage.removeItem("tol_ubar_top")}catch(e){}
 try{document.querySelectorAll('#dev405 button').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v==(K("tol_ubar_top")||""))))}catch(e){}
 try{const n=document.getElementById("dev405n");if(n)n.textContent=note405()}catch(e){}};
function note405(){const o=OV();return o=="OFF"?"Off on this device":VARS.includes(o)?"Forced here: "+o:"Automatic: "+(on405()?"on (Tol Beta or owner)":"off")}
try{const _st405=settings;settings=function(){const r=_st405.apply(this,arguments);
 try{if(view!="settings"||typeof own297!="function"||!own297()||document.getElementById("dev405"))return r;
  const now=K("tol_ubar_top")||"",opts=[["","Auto"],["off","Off"],["A","A"],["B","B"],["C","C"]];
  const w=document.createElement("div");
  w.innerHTML=`<div class="group" id="dev405"><div class="row" style="display:block"><span><b>Unit banner</b><small id="dev405n">${esc(note405())}</small></span><div class="anc175">${opts.map(([v,t])=>`<button data-v="${v}" aria-pressed="${v==now}" onclick="dev405Set(this.dataset.v)">${t}</button>`).join("")}</div></div></div>`;
  const g=w.firstElementChild,host=document.getElementById("dev404");
  /* inside v404's Developer group when it is there (so it gets that group's row layout), else a group of its own */
  if(host){const r=g.firstElementChild;r.id="dev405";g.removeAttribute("id");host.appendChild(r)}
  else if(window.SET269&&typeof SET269.add=="function")SET269.add("dev",g,{sec:"a"});else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}}catch(e){}
 return r}}catch(e){}
})();
