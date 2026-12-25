/* ===== v332 (2026-12-10): the top header, a little bigger, and the Lab course control redone =====
   Seth: "The top header just feels a little too small overall ... beef it up a tiny bit. The Lab feels especially squished
   and I think it's the way that topic drop-down sits ... needs to be redone ... make sure the proportions look right."
   Before (390 px, measured): bar 50 px (+ safe area), side inset 10 px (pill 16 to its tile), course tile 30-32 px, name 15 px,
   flame icon 26, flag 34, avatar 32 in a 44 hit box. Learn pill 44 px tall, no box. The Lab pill (v320) was 46 px tall with a
   box and TWO text lines (LAB kicker over the name) inside a 50 px bar: 2 px of air above and below, its tile 4 px off
   Learn's tile, and a different height from Learn's pill.
   Now (CSS first; one wrapper on lpPill320 for variant c). Three variants, localStorage tol_var332 = a | b | c (default b, panel vote):
   a  bar 56 (+6). Course pill is a 44 px box (1 px var(--line), s1) on every screen (Learn, Practice, Settings, Lab, an
      open lab): 34 px tile, name 17 px, chevron 20 px. In the Lab it is the same pill on one line (the tab bar already
      says Lab; the sheet is titled for the Lab and the aria-label says "Lab course"). Same height, same left edge.
   b  bar 58 (+8). Unboxed pill with a bigger title (name 18 px, tile 36 px). In the Lab it keeps the small LAB kicker
      above the name but has the room for it: 48 px pill, 36 px tile, chevron in a round chip.
   c  bar 54 (+4). Learn etc.: unboxed pill, name 17 px. Lab: the bar says "Lab" as a title and the course is its own
      full-width row under the bar (tile, "Course" label, full name, chevron), then the search field. In an open lab
      the bar keeps a one-line pill (the row is not there).
   Everywhere: 16 px side inset, 44 px tap targets, 1 px var(--line) bottom edge, controls on one centre line, flame 28 px,
   flag 44 px hit box with a 24 px glyph, avatar 36 px (its edge on the 16 px inset). The orange "away" edge stays off
   (v328, Seth's later word). Nothing stored; no st fields. */
try{FB.ver="b332"}catch(e){}

const V332=(()=>{try{const v=localStorage.getItem("tol_var332");return v=="a"||v=="c"?v:"b"}catch(e){return "a"}})();
try{document.documentElement.classList.add("v332","v332"+V332)}catch(e){}

/* variant c: Lab bar title + full-width course row (the pill in the bar is hidden by CSS) */
try{const _pl332=lpPill320;lpPill320=function(){const r=_pl332.apply(this,arguments);
 try{if(V332!="c")return r;
  const tb=document.querySelector(".screen>header.topbar")||document.querySelector("header.topbar");if(!tb)return r;
  const row=document.querySelector(".lsel332");if(row)row.remove();
  const tt=tb.querySelector(".ttl332");if(tt)tt.remove();
  tb.classList.remove("c332lab");
  if(view!="lab")return r;
  const c=labCur(),nm=lpName320(c),L=curSub(),away=LABSUB!=null&&c!=L.id;
  tb.classList.add("c332lab");
  const pill=tb.querySelector(".subpill");
  if(pill)pill.insertAdjacentHTML("beforebegin",'<span class="ttl332">Lab</span>');
  const pad=document.querySelector(".screen>.pad")||document.querySelector(".pad");
  if(pad)pad.insertAdjacentHTML("afterbegin",`<button class="lsel332" style="--sc:${(SUB.find(x=>x.id==c)||{}).c||"var(--blue)"}" onclick="labPick()" aria-haspopup="dialog" aria-label="Lab course: ${esc(nm)}${away?", not the same as Learn":""}. Change course">${lpIco320(c)}<span class="lst332"><small>${away?"Course (not your Learn course)":"Course"}</small><b>${esc(nm)}</b></span>${IC.chevD}</button>`);
 }catch(e){}return r}}catch(e){}

try{const s=document.createElement("style");s.id="css332";s.textContent=`
html.v332{--h332:56px}
html.v332b{--h332:58px}
html.v332c{--h332:54px}
/* ---- the bar, every screen ---- */
html.v332 .topbar{height:calc(var(--h332) + env(safe-area-inset-top,0px));padding:env(safe-area-inset-top,0px) 16px 0;gap:6px;border-bottom:1px solid var(--line)}
html.v332 .subpill{gap:10px;min-height:44px;font-size:17px;line-height:1.2;letter-spacing:-.005em}
html.v332 .subpill>.i{width:20px;height:20px;flex:none}
html.v332 .subpill .sico{width:36px;height:36px}
html.v332 .topbar .stat.flame64{min-height:44px;padding:4px 8px;font-size:15px}
html.v332 .topbar .stat.flame64 .i{width:28px;height:28px}
html.v332 .topbar .fbflag{width:44px;height:44px;margin-left:0;border-radius:12px}
html.v332 .topbar .fbflag .i{width:24px;height:24px}
html.v332 .topbar .you255{margin-right:-4px}
html.v332 .topbar .av255{width:36px;height:36px;font-size:14px}
html.v332 .topbar .av255 .i{width:21px;height:21px}
#toasts172{top:calc(var(--h332,56px) + 14px + env(safe-area-inset-top,0px))}
/* ---- narrow phones (320 to 340 px): give the course name the room ---- */
@media(max-width:340px){html.v332 .topbar{gap:2px}html.v332 .subpill{font-size:16px;gap:7px}html.v332 .subpill .sico,html.v332a .lp320p .sico{width:30px;height:30px}html.v332 .lp320p .lpt b{font-size:16px}html.v332 .topbar .stat.flame64{padding:4px 3px}html.v332 .subpill>.i{width:18px;height:18px}}
/* ---- a: boxed pill, same on every screen ---- */
html.v332a .subpill{padding:4px 12px 4px 4px;border:1px solid var(--line);background:var(--s1);border-radius:14px;gap:9px}
html.v332a .subpill .sico{width:34px;height:34px}
html.v332a .subpill.lp320p{min-height:44px;padding:4px 12px 4px 4px;gap:9px}
html.v332a .lp320p .sico{width:34px;height:34px;border-radius:10px}
html.v332a .lp320p .lpt small{display:none}
html.v332a .lp320p .lpt b{font-size:17px}
/* ---- b: unboxed, larger title; Lab keeps its kicker with room ---- */
html.v332b .subpill{padding:0 8px 0 0;font-size:18px;border-radius:12px;gap:10px;margin-right:12px}
html.v332b .subpill.lp320p{min-height:48px;padding:0 8px 0 0;border:0;background:none;gap:10px}
html.v332b .lp320p .sico{width:36px;height:36px;border-radius:10px}
html.v332b .lp320p .lpt{gap:5px;line-height:1.1}
html.v332b .lp320p .lpt small{font-size:10.5px;letter-spacing:.12em}
html.v332b .lp320p .lpt b{font-size:18px;line-height:1.15}
html.v332b .lp320p>.i,html.v332b .subpill:not(.lp320p)>.i{flex:none;width:24px;height:24px;padding:3px;border-radius:50%;background:var(--s3);border:1px solid var(--line);box-sizing:border-box}
html.v332b .subpill:active{background:var(--s2)}
html.v332b .subpill{flex:0 1 auto;min-width:0;margin-right:12px}
html.v332b .topbar .subpill+.stat{margin-left:auto}
html.v332 .subpill.sm332 b,html.v332 .subpill.sm332>span:not(.sico){font-size:16px}
/* ---- c: unboxed pill; Lab = title in the bar + full-width course row ---- */
html.v332c .subpill{padding:0 8px 0 0;border-radius:12px;gap:10px}
html.v332c .subpill.lp320p{min-height:44px;padding:0 8px 0 0;border:0;background:none;gap:10px}
html.v332c .lp320p .sico{width:36px;height:36px;border-radius:10px}
html.v332c .lp320p .lpt small{display:none}
html.v332c .lp320p .lpt b{font-size:17px}
html.v332c .topbar.c332lab .subpill{display:none}
html.v332c .ttl332{margin-right:auto;font-size:24px;font-weight:800;letter-spacing:-.015em;line-height:1.1}
.lsel332{display:none}
html.v332c .lsel332{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;box-sizing:border-box;margin:0 0 12px;padding:10px 14px 10px 10px;border:1px solid var(--line);border-radius:var(--r-card,16px);background:var(--s1);color:var(--tx);text-align:left;font:inherit}
html.v332c .lsel332 .sico{flex:none;width:36px;height:36px;border-radius:10px;background:color-mix(in srgb,var(--sc,var(--blue)) 16%,transparent);color:color-mix(in srgb,var(--sc,var(--blue)) 80%,var(--tx));box-shadow:none}
html.v332c .lsel332 .sico .i{width:20px;height:20px;color:inherit}
html.v332c .lsel332 .sico.lp-neutral{background:var(--s3);color:var(--tx)}
html.v332c .lst332{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
html.v332c .lst332 small{font-size:11px;font-weight:700;letter-spacing:.04em;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.v332c .lst332 b{font-size:17px;font-weight:800;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.v332c .lsel332>.i{flex:none;width:20px;height:20px;color:var(--mu)}
html.v332c .lsel332:active{transform:scale(.99)}
/* QA: names that still do not fit on one line (Mechanics of materials) wrap to two smaller lines instead of "Mechanic..." */
html.v332 .subpill.two332 .lpt b,html.v332 .subpill.two332>span:not(.sico):not(.lpt){white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;font-size:15px;line-height:1.1;overflow:hidden;text-overflow:clip;text-align:left}
@media(max-width:340px){html.v332 .subpill.two332 .lpt b,html.v332 .subpill.two332>span:not(.sico):not(.lpt){font-size:14px}}
@media(max-width:340px){html.v332b .lp320p .sico,html.v332b .subpill .sico{width:30px;height:30px}html.v332b .lp320p>.i,html.v332b .subpill:not(.lp320p)>.i{display:none}html.v332b .subpill{margin-right:6px;gap:8px;padding-right:2px}html.v332b .lp320p .lpt b{font-size:16px}}
`;document.head.appendChild(s)}catch(e){}

/* b: the name uses the room up to the flame; if it would be cut, drop one step (18 to 16 px) first */
function fit332(){try{const tb=document.querySelector("header.topbar"),p=tb&&tb.querySelector(".subpill");if(!p)return;
 p.classList.remove("sm332","two332");const n=p.querySelector(".lpt b")||p.querySelector(":scope>span:not(.sico):not(.lpt)");
 if(n&&n.scrollWidth>n.clientWidth+1){p.classList.add("sm332");if(n.scrollWidth>n.clientWidth+1){p.classList.remove("sm332");p.classList.add("two332")}}}catch(e){}}
try{const _lp2=lpPill320;lpPill320=function(){const r=_lp2.apply(this,arguments);fit332();return r}}catch(e){}
try{const _sh332=shell;shell=function(){const r=_sh332.apply(this,arguments);fit332();return r}}catch(e){}
