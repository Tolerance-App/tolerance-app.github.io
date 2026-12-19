/* ===== v303 (2026-12-08): one locked-lesson sheet (Seth picked mockup A) =====
   Before: a Premium lesson later in unit 2 showed "Finish 'X' to unlock" + v72's "Go to X", then a Start sheet, then the
   paywall (three deep), and its path node had the grey order lock plus v176's orange corner badge (two locks).
   1. openNode: when FLAG("paywall") and the node is a lesson that open176() says is closed, show ONE sheet and return
      without calling earlier layers (so no Start, no "Finish X", no v72 "Go to X"): the open-lesson sheet's head with
      "+XP" right of the unit line, one orange "Part of Premium" line, a full-width "Unlock with Premium" button
      (paySheet176(), which v271 sends to paywall271("unit")) and a quiet "Not now" that closes.
      Who can open what is unchanged: open176 / prem176 / own297 decide. Premium users, testers and owner access On get
      open176 true and fall through to the old sheet; owner Off is a free user. Order-locked lessons that Premium
      opens keep the old "Finish X" flow.
   2. Path nodes v176 marked pw176: the lock glyph sits inside the node in orange, the corner badge is hidden (one lock
      per node), and the aria-label says ", Premium". Done lessons are never pw176 (open176 keeps isDone open). */

function lk303(ix){const n=NODES[ix];lkL303(n.l,n.u)}
function unitOf303(l){let r=null;try{tree(l.sub).forEach(s=>s.units.forEach(u=>{if(!r&&u.ls.some(x=>x.id==l.id))r=u}))}catch(e){}return r}
function lkL303(l,u){u=u||unitOf303(l)||{n:"",br:"",c:"var(--blue)"};const dm=lessonDemo(l),xp=l.qs.length*10;
 sheet(`<div class="kr303"><p class="kick">${u.n!==""?`Unit ${u.n} · `:""}${esc(u.br)}</p><span class="xp303 mono">+${xp} XP</span></div><h2 class="sht">${esc(l.title)}</h2><div class="chiprow"><span class="lvchip">Level ${l.lv+1} · ${LV[l.lv]}</span><span class="meta">${l.cards.length} ideas${dm?" · demo":""} · ${l.qs.length} questions</span></div>${alsoIn(l)}
 <p class="pm303">${IC.lock}<span>Part of Premium</span></p>
 <button class="btn" onclick="paySheet176()">Unlock with Premium</button>
 <button class="btn q303" onclick="closeSheet()">Not now</button>`,u.c,"lk303")}
function lsLocked303(l){try{return !!(l&&FLAG("paywall")&&!open176(l))}catch(e){return false}}

function pwLocked303(n){try{return !!(n&&n.k=="l"&&n.l&&FLAG("paywall")&&!open176(n.l))}catch(e){return false}}

try{const _on303=openNode;openNode=function(ix){try{const n=NODES[ix];if(pwLocked303(n)){lk303(ix);return}}catch(e){}
 return _on303.apply(this,arguments)}}catch(e){}

/* path nodes: one orange lock inside the node, no badge */
function nodes303(){try{if(!FLAG("paywall"))return;
 document.querySelectorAll(".path .node.pw176[data-ix]").forEach(b=>{if(b.dataset.lk303)return;const n=NODES[+b.dataset.ix];if(!pwLocked303(n))return;
  b.dataset.lk303="1";const v=b.querySelector(":scope > svg.i");if(v)v.outerHTML=IC.lock;else b.insertAdjacentHTML("afterbegin",IC.lock);
  const a=String(b.getAttribute("aria-label")||"").replace(/, (open|locked)$/,"");b.setAttribute("aria-label",a+", locked, Premium");
  /* today's node: the bubble says Premium (orange), not Start, and opens the same sheet */
  const w=b.closest(".nw"),bb=w&&w.querySelector(":scope > .bubble");
  if(bb){bb.textContent="Premium";bb.classList.add("bz303");bb.setAttribute("aria-hidden","true");bb.setAttribute("onclick",`openNode(${+b.dataset.ix})`)}})}catch(e){}}
try{const _le303=learn;learn=function(){const r=_le303.apply(this,arguments);nodes303();return r}}catch(e){}

/* the floating "Continue · <lesson>" pill (v254): today's lesson is Premium-locked → "Premium", tap opens the sheet */
try{const _w303=wire254;wire254=function(){const r=_w303.apply(this,arguments);try{const p=$("#cnt254"),c=$("#curnode"),nb=c&&c.querySelector(".node[data-ix]");
 if(p&&nb){const ix=+nb.dataset.ix,lk=pwLocked303(NODES[ix]),sm=p.querySelector("small");
  if(sm)sm.textContent=lk?"Premium":"Continue";p.classList.toggle("pz303",lk);
  p.setAttribute("onclick",lk?`openNode(${ix})`:"toCur()");p.setAttribute("aria-label",lk?"Next lesson, part of Premium":"Back to your next lesson")}}catch(e){}return r}}catch(e){}

/* "Pick up where you left off" card (v164): a lesson that is now Premium-locked shows Premium, tap opens the sheet
   (v292 already refuses the resume itself; this only stops it looking free) */
function rsLesson303(){try{const r=st.resume;if(!r||r.kind!="lesson")return null;const l=LS.find(x=>x.id==r.lid);return lsLocked303(l)?l:null}catch(e){return null}}
try{const _rc303=rsCard141;rsCard141=function(){const h=_rc303.apply(this,arguments);try{if(h&&rsLesson303())
 return h.replace('<span class="btn sm">Resume</span>','<span class="btn sm pz303">Premium</span>').replace('aria-label="Pick up where you left off: ','aria-label="Part of Premium: ')}catch(e){}return h}}catch(e){}
try{const _rg303=rsGo141;rsGo141=function(){try{const l=rsLesson303();if(l){lkL303(l);return}}catch(e){}return _rg303.apply(this,arguments)}}catch(e){}

try{const s=document.createElement("style");s.id="css303";s.textContent=`
.path .nw .pwb176{display:none}
.path .node.pw176{color:var(--orange)!important}
.path .node.pw176 .i{opacity:.9}
.lk303 .kr303{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.lk303 .xp303{font-weight:600;font-size:12px;line-height:17.4px;color:var(--mu);white-space:nowrap}
.lk303 .pm303{display:flex;align-items:center;gap:8px;margin:2px 0 14px;font-weight:700;font-size:14px;line-height:20px;color:#FFB070}
.lk303 .pm303 .i{width:16px;height:16px;color:var(--orange);flex:none}
.lk303 .btn.q303{background:none;box-shadow:none;color:var(--mu);min-height:44px;margin-top:4px}
.lk303 .btn.q303:active{transform:none;color:var(--tx)}
[data-theme=light] .lk303 .pm303{color:var(--orangeD)}
.path .nw .bubble.bz303{color:#FFB070;border-color:var(--orange);pointer-events:auto;cursor:pointer}
.path .nw .bubble.bz303::after{border-color:var(--orange)}
[data-theme=light] .path .nw .bubble.bz303{color:var(--orangeD)}
.cnt254.pz303 small{color:#FFB070}
[data-theme=light] .cnt254.pz303 small{color:var(--orangeD)}
.rs141 .btn.sm.pz303{background:none;box-shadow:none;color:#FFB070;border:2px solid var(--orange)}
[data-theme=light] .rs141 .btn.sm.pz303{color:var(--orangeD)}
`;document.head.appendChild(s)}catch(e){}
