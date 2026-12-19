/* ===== calc/ui.js (b363): the new Field calc screen, Calculator and Units tabs (docs/FIELD_CALC_BUILD_BRIEF.md) =====
   Behind window.FC2on() (Tol Beta build, or localStorage tol_fc2on = "1"). Loading this file changes nothing by itself:
   v363.js mounts it inside #fc276 when the gate is on, and routes Equations (calc/eqtab.js) and Graph (old tools page).
   window.FC2UI = { on, mount(host), unmount(), mounted(), fit(), tab(), setTab(k), addSolve(o), core(), render(), reset() }
   - One CalcCore instance for the app session (it stores its own draft, history and Ans in tol_fc2).
   - Keys act on finger up inside the key; finger down highlights and gives the one light haptic (HAP266). Keys carry the
     class "k" so v266's delegated click haptic skips them. Hold ⌫ 550 ms clears the line (firm haptic, Undo toast).
   - fit() runs on mount, resize and fold change only (v363 calls it from fcFit276). Listeners live on the root, plus a few
     on window that are removed by unmount(). No MutationObserver, no page scroll (only the history and unit list scroll).
   CSS is injected once as <style id="css-fc2">, every class prefixed fc2-. */
(function () {
"use strict";
const W = window;
const ESC = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const FC2on = W.FC2on = function () { try { return !!W.TOL_BETA || localStorage.getItem("tol_fc2on") === "1" } catch (e) { return !!W.TOL_BETA } };

/* ---------- small helpers ---------- */
const hap = kind => { try { if (W.HAP266 && HAP266.fire) HAP266.fire(kind || "light", 0) } catch (e) {} };
const rmOn = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches } catch (e) { return false } };
/* b364 (Seth): Undo is a temporary row at the bottom of the history list, never a floating toast. It stays until it is
   used, the next stored row, another clear / delete / load, or leaving the screen; typing keeps it (the core's undo swaps). */
function showUndo(msg, undo) {
  S.undoRow = { msg, fn: undo, n: (S.uN = (S.uN || 0) + 1) };
  if (S.root) renderHist(true);
}
function useUndo() {
  const u = S.undoRow; S.undoRow = null;
  if (u) { try { u.fn() } catch (e) {} }
  if (S.root) { renderHist(true); render() }
}
const NAMES = { second: "second functions", sin: "sine", cos: "cosine", tan: "tangent", asin: "inverse sine", acos: "inverse cosine",
  atan: "inverse tangent", del: "backspace, hold to clear", sq: "squared", cube: "cubed", sqrt: "square root", cbrt: "cube root",
  lp: "open bracket", rp: "close bracket", pow: "to the power", div: "divide", mul: "times", sub: "minus", add: "plus",
  ln: "natural log", exp: "e to the power", log: "log base 10", p10: "10 to the power", pi: "pi", e: "Euler's number e",
  ee: "times ten to the power", fact: "factorial", pct: "percent", abs: "absolute value", ans: "answer", inv: "reciprocal",
  dot: "point", eq: "equals", clearUnits: "clear units" };
const nameOf = id => NAMES[id] || (/^d\d$/.test(id) ? id.slice(1) : id);
/* ⌫ (b364): a rounded tag pointing left with an ×, 1.75 px strokes, round joins; 26 × 20; the × sits at the centre of
   the tag's body plus a little toward the point, so the whole glyph reads centred */
const BS = '<svg class="fc2-bs" viewBox="0 0 26 20" aria-hidden="true"><path d="M9.6 2.75H21.75a2.5 2.5 0 0 1 2.5 2.5v9.5a2.5 2.5 0 0 1-2.5 2.5H9.6a1.6 1.6 0 0 1-1.2-.54L2.4 10.9a1.4 1.4 0 0 1 0-1.8l6-5.81a1.6 1.6 0 0 1 1.2-.54z"/><path d="M12.9 7.15l5.7 5.7m0-5.7l-5.7 5.7"/></svg>';

/* ---------- state ---------- */
const S = { calc: null, gcalc: null, host: null, root: null, tab: "calc", ptr: new Map(), off: [], histSig: "", lineW: 300, pop: null,
  word: "", wordT: 0, eatClick: false, eqOn: false, mathAsked: false, gest: null, undoRow: null, histN: -1, gT: 0, gLast: null };
function core() {
  if (!S.calc) { S.calc = CalcCore.create() }
  return S.calc;
}
/* Graph (b364): its own calculator with the x key, its line kept on its own key */
function gcore() {
  if (!S.gcalc) { S.gcalc = CalcCore.create({ key: "tol_fc2g", vars: ["x"] }) }
  return S.gcalc;
}
const cur = () => S.tab === "graph" ? gcore() : core();
/* key labels as HTML: superscripts as <sup>, small glyphs set larger */
const LBL = { "x²": "x<sup>2</sup>", "x³": "x<sup>3</sup>", "x⁻¹": "x<sup>−1</sup>", "eˣ": "e<sup>x</sup>", "10ˣ": "10<sup>x</sup>",
  "s⁻¹": "s<sup>−1</sup>", "c⁻¹": "c<sup>−1</sup>", "t⁻¹": "t<sup>−1</sup>", "√": '<span class="fc2-gl">√</span>', "∛": '<span class="fc2-gl">∛</span>',
  "←": '<span class="fc2-ar">←</span>', "→": '<span class="fc2-ar">→</span>' };
const lbl = s => LBL[s] || ESC(s);

/* ---------- CSS ---------- */
function css() {
  if (document.getElementById("css-fc2")) return;
  const s = document.createElement("style"); s.id = "css-fc2";
  s.textContent = `
.fc276.fc2host{padding-bottom:0}
.fc276.fc2host>.fct276{order:0}
.fc276.emb313 .fc2-root{visibility:hidden}
.fc2-root{order:9;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;width:100%;max-width:528px;margin:0 auto;position:relative;
 --fc2-row:46px;--fc2-disp:96px;--fc2-dig:#2A3240;--fc2-dig-t:#F4F6FA;--fc2-dig-l:transparent;--fc2-op:#16294A;--fc2-op-t:#62A2FF;
 --fc2-fn:#161C27;--fc2-fn-l:#2D353F;--fc2-fn-t:#E9EDF2;--fc2-2nd:#3A2914;--fc2-or:#FF9A3D;--fc2-or-ink:#1E1407;--fc2-eq:#3B8BFF;--fc2-eq-t:#fff;
 --fc2-card:#131B29;--fc2-out:#3B8BFF;--fc2-mu:#8D98A7;--fc2-hair:rgba(255,255,255,.07);--fc2-dn:rgba(255,255,255,.14);
 --fc2-from:#1B3157;--fc2-from-t:#8DBBFF;--fc2-hair2:rgba(255,255,255,.16);font-variant-ligatures:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
[data-theme=light] .fc2-root{--fc2-dig:#FFFFFF;--fc2-dig-t:#121820;--fc2-dig-l:#D9DFE7;--fc2-op:#E2ECFD;--fc2-op-t:#1552B3;
 --fc2-fn:#EDF0F4;--fc2-fn-l:#D3D9E1;--fc2-fn-t:#121820;--fc2-2nd:#FCE8D2;--fc2-or:#A85400;--fc2-or-ink:#FFFFFF;--fc2-eq:#1F6FEB;
 --fc2-card:#FFFFFF;--fc2-out:#1F6FEB;--fc2-mu:#556170;--fc2-hair:rgba(16,24,40,.09);--fc2-dn:rgba(16,24,40,.10);--fc2-from:#DCE8FC;--fc2-from-t:#1552B3;
 --fc2-hair2:rgba(16,24,40,.18)}
.fc2-root .mono,.fc2-key,.fc2-line,.fc2-ans,.fc2-row,.fc2-ucard,.fc2-u{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace}
.fc2-pane{display:none;flex:1 1 auto;min-height:0;flex-direction:column}
.fc2-root[data-tab=calc] .fc2-pc,.fc2-root[data-tab=graph] .fc2-pc,.fc2-root[data-tab=units] .fc2-pu,.fc2-root[data-tab=eq] .fc2-pe{display:flex}
/* history */
.fc2-hist{flex:1 1 0;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;
 display:flex;flex-direction:column;margin-bottom:8px;scrollbar-width:none;
 -webkit-mask-image:linear-gradient(transparent,#000 24px);mask-image:linear-gradient(transparent,#000 24px)}
.fc2-hist::-webkit-scrollbar{display:none}
.fc2-hist>.fc2-sp{flex:1 1 auto}
.fc2-root.fc2-nohist .fc2-hist{display:none}
.fc2-root.fc2-nohist .fc2-pc{justify-content:flex-end}
.fc2-empty{color:var(--fc2-mu);font:500 13px/1.4 Inter,system-ui,sans-serif;text-align:center;padding:10px 0 14px}
.fc2-row{display:flex;align-items:stretch;min-height:44px;border-bottom:1px solid var(--fc2-hair);touch-action:pan-y;position:relative;flex:none}
.fc2-row.fc2-gone{transition:transform .16s ease,opacity .16s ease;transform:translateX(-100%);opacity:0}
.fc2-row.fc2-new{animation:fc2in .16s ease both}
@keyframes fc2in{from{opacity:0;transform:translateY(10px)}}
.fc2-re{flex:1 1 auto;min-width:0;text-align:left;color:var(--fc2-mu);font-size:15px;padding:0 8px 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fc2-ra{flex:0 1 auto;min-width:44px;max-width:62%;display:flex;align-items:center;justify-content:flex-end;gap:6px;color:var(--tx);font-size:16px;font-weight:700;padding:0 2px 0 8px;white-space:nowrap;overflow:hidden}
.fc2-ra>b{overflow:hidden;text-overflow:ellipsis;font-weight:700}
.fc2-re:disabled,.fc2-ra:disabled{opacity:1;cursor:default}
.fc2-tag{flex:none;font:600 11px/1 Inter,system-ui,sans-serif;color:var(--fc2-mu);border:1px solid color-mix(in srgb,var(--fc2-mu) 55%,transparent);border-radius:6px;padding:3px 5px}
.fc2-dg{flex:none;font-size:11px;font-weight:500;color:var(--fc2-mu)}
/* display card */
.fc2-disp{flex:none;height:var(--fc2-disp);border-radius:16px;border:1.5px solid var(--fc2-out);background:var(--fc2-card);position:relative;
 margin-bottom:8px;touch-action:none;overflow:hidden}
.fc2-line{position:absolute;left:0;right:0;top:0;height:46px;padding:8px 14px 0;white-space:pre;overflow-x:auto;overflow-y:hidden;
 font-size:24px;line-height:36px;font-weight:600;color:var(--tx);scrollbar-width:none}
.fc2-line::-webkit-scrollbar{display:none}
.fc2-line.fc2fs20{font-size:20px}.fc2-line.fc2fs17{font-size:17px}
.fc2-root[data-state=result] .fc2-line{color:var(--fc2-mu)}
.fc2-line .fc2k-ans,.fc2-line .fc2k-value{color:var(--fc2-or)}
.fc2-root[data-state=result] .fc2-line .fc2k-ans,.fc2-root[data-state=result] .fc2-line .fc2k-value{color:color-mix(in srgb,var(--fc2-or) 70%,var(--fc2-mu))}
.fc2-line .fc2k-exp{font-size:.66em;vertical-align:.62em;line-height:0}
.fc2-line .fc2k-label{font-weight:600}
.fc2-line .fc2-ph{color:var(--fc2-mu);opacity:.6}
.fc2-caret{display:inline-block;width:2px;height:1.1em;margin:0 -1px;vertical-align:-.16em;background:var(--blue);border-radius:1px;animation:fc2blink 1.06s steps(1) infinite}
@keyframes fc2blink{50%{opacity:0}}
/* b364: ghost closing brackets, equation slots, the y = label, Undo inside the card */
.fc2-line .fc2-g{color:var(--fc2-mu);opacity:.5;font-weight:500}
.fc2-line .fc2k-label,.fc2-line .fc2-yl{color:var(--fc2-mu);font-weight:600;margin-right:.3em}
.fc2-slot{display:inline-block;border:1px solid color-mix(in srgb,var(--fc2-mu) 70%,transparent);border-radius:6px;padding:0 3px;margin:0 2px;line-height:1.25;vertical-align:.04em}
.fc2-slot.fc2-se{color:var(--fc2-mu);border-style:dashed;min-width:1.1em;text-align:center}
.fc2-slot.fc2-sc{border-color:var(--fc2-out)}
.fc2-hint2{position:absolute;right:14px;bottom:14px;left:84px;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
 font:500 13px/24px Inter,system-ui,sans-serif;color:var(--fc2-mu)}
.fc2-hint2[hidden]{display:none}
/* Undo (b364, Seth): a temporary row at the bottom of the history, not a stored row; the whole row is the button */
.fc2-urow{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:44px;flex:none;padding:0 2px;border:0;
 border-bottom:1px solid var(--fc2-hair);background:transparent;font:500 15px Inter,system-ui,sans-serif;color:var(--fc2-mu);text-align:left;animation:fc2fade .16s ease both}
.fc2-urow>b{color:var(--blue);font-weight:700}
@keyframes fc2fade{from{opacity:0}}
/* Graph: the plot takes the history's place */
.fc2-plot{display:none;flex:1 1 0;min-height:0;flex-direction:column;margin-bottom:8px}
.fc2-root[data-tab=graph] .fc2-plot{display:flex}
.fc2-root[data-tab=graph] .fc2-hist{display:none}
.fc2-plot .gz{display:flex;align-items:center;gap:6px;min-width:0}
.fc2-plot .gz #gzr{display:none}
.fc2-plot .gz .fc2-gread{flex:1 1 0;min-width:0;text-align:right;padding:0 2px}
.fc2-gcv{flex:1 1 auto;min-height:0;width:100%;display:block;border-radius:12px;background:var(--fc2-card);border:1px solid var(--fc2-hair);touch-action:none}
.fc2-gread{flex:none;margin:0;padding:4px 2px 0;min-height:22px;font:500 13px/18px "JetBrains Mono",ui-monospace,monospace;color:var(--fc2-mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* DEG/RAD chip (b364): small, neutral, concentric with the card. Card: outer radius 16, 1 px border. The chip sits
   8 px from the card's outer left and bottom edges (7 px inside its 1 px border), so its radius is 16 − 8 = 8. The button
   is the 44 px tap area; the visible chip is its span. */
.fc2-chip{position:absolute;left:0;bottom:0;height:48px;min-width:64px;padding:0 0 7px 7px;display:flex;align-items:flex-end;justify-content:flex-start;z-index:1;background:transparent;border:0}
.fc2-chip>span{display:block;box-sizing:border-box;height:22px;font:600 11px/20px Inter,system-ui,sans-serif;letter-spacing:.04em;color:var(--fc2-mu);background:transparent;
 border:1px solid var(--fc2-hair2);border-radius:8px;padding:0 7px}
.fc2-ans{position:absolute;right:14px;bottom:10px;left:84px;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
 font-size:24px;line-height:32px;color:var(--fc2-mu);font-weight:500}
.fc2-ans .fc2-eqs{margin-right:.35em}
.fc2-root[data-state=result] .fc2-ans{color:var(--tx);font-weight:700}
.fc2-ans.fc2-err{color:var(--fc2-or);font:600 17px/32px Inter,system-ui,sans-serif}
/* keypad */
.fc2-pad{flex:none;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:var(--fc2-row);gap:6px;width:100%;max-width:414px;
 margin:0 auto;touch-action:none}
.fc2-key{position:relative;display:flex;align-items:center;justify-content:center;min-width:0;border-radius:10px;border:1px solid transparent;
 background:var(--fc2-fn);color:var(--fc2-fn-t);font-size:17px;font-weight:600;line-height:1;padding:0;overflow:hidden;
 transition:opacity .14s ease;touch-action:none;-webkit-user-select:none;user-select:none}
.fc2-key>span{pointer-events:none}
.fc2-key.fc2-w2{grid-column:span 2}
.fc2-key.fc2r-fn,.fc2-key.fc2r-del{border-color:var(--fc2-fn-l)}
.fc2-key.fc2r-digit{background:var(--fc2-dig);color:var(--fc2-dig-t);border-color:var(--fc2-dig-l);font-size:22px;font-weight:500}
.fc2-key.fc2r-op{background:var(--fc2-op);color:var(--fc2-op-t);font-size:24px;font-weight:500}
.fc2-key[data-id=sub],.fc2-key[data-id=add]{font-family:Inter,system-ui,sans-serif;font-size:28px}
.fc2-key.fc2r-eq{background:var(--fc2-eq);color:var(--fc2-eq-t);font-size:26px;font-weight:600}
.fc2-key.fc2r-del{color:var(--fc2-or)}
.fc2-key.fc2r-second{background:var(--fc2-2nd);color:var(--fc2-or);font-weight:700;font-size:16px}
.fc2-key::before{content:"";position:absolute;inset:0;background:var(--fc2-dn);opacity:0;pointer-events:none}
.fc2-key.fc2-down::before{opacity:1}
.fc2-bs{display:block;width:26px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linejoin:round;stroke-linecap:round}
.fc2-key .fc2-m,.fc2-key .fc2-s,.fc2-key .fc2-m2{transition:transform .14s ease,opacity .14s ease;white-space:nowrap}
/* labels (b364): superscripts as real <sup> at .7em, raised, so x², eˣ, 10ˣ, s⁻¹ read at the same size;
   root signs and arrows are set larger because their glyphs run small */
.fc2-key sup{font-size:.7em;line-height:0;vertical-align:.62em;margin-left:.04em;letter-spacing:0}
.fc2-key .fc2-gl{font-family:Inter,system-ui,sans-serif;font-size:1.3em;line-height:.8;font-weight:500}
.fc2-key .fc2-ar{font-family:Inter,system-ui,sans-serif;font-size:1.15em;font-weight:600}
.fc2-key.fc2-h2 .fc2-m{position:absolute;right:8px;bottom:6px;font-size:16px;transform-origin:100% 100%}
.fc2-key.fc2-h2 .fc2-s{position:absolute;left:7px;top:5px;font-size:14px;font-weight:600;color:var(--fc2-or);transform-origin:0 0;line-height:1.1}
.fc2-key.fc2r-second .fc2-m2{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--fc2-or-ink);opacity:0}
.fc2-key.fc2r-second::after{content:"";position:absolute;inset:0;background:var(--fc2-or);opacity:0;transition:opacity .14s ease;pointer-events:none;z-index:0}
.fc2-key.fc2r-second>span{position:relative;z-index:1}
.fc2-key.fc2r-second .fc2-m2{position:absolute}
.fc2-armed .fc2-key.fc2r-second::after,.fc2-armed .fc2-key.fc2r-second .fc2-m2{opacity:1}
.fc2-armed .fc2-key.fc2r-second .fc2-m{opacity:0}
.fc2-armed .fc2-key.fc2-h2 .fc2-s{transform:scale(var(--sc,1.25))}
.fc2-armed .fc2-key.fc2-h2 .fc2-m{transform:scale(.78);opacity:.55}
/* units */
.fc2-ucard{flex:none;min-height:64px;border-radius:16px;border:1.5px solid var(--fc2-out);background:var(--fc2-card);display:flex;align-items:center;
 gap:10px;padding:8px 16px;font-size:22px;font-weight:700;color:var(--tx);overflow:hidden;white-space:nowrap}
.fc2-ucard .fc2-uv{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}
.fc2-ucard .fc2-um{flex:1 1 auto;text-align:center;color:var(--fc2-mu);font-weight:500}
.fc2-ucard .fc2-ur{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:right}
.fc2-ucard .fc2-tap{color:var(--fc2-or);font-weight:700}
.fc2-ucard.fc2-done .fc2-uv{color:var(--fc2-mu)}
.fc2-ucard .fc2-pend{color:var(--fc2-mu)}
.fc2-ucard .fc2-uerr{color:var(--fc2-or);font:600 16px Inter,system-ui,sans-serif}
.fc2-hint{flex:none;color:var(--fc2-mu);font:500 13px/1.3 Inter,system-ui,sans-serif;padding:8px 2px 4px;min-height:33px}
.fc2-ulist{flex:1 1 0;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:none}
.fc2-ulist::-webkit-scrollbar{display:none}
.fc2-root.fc2-short .fc2-ulist{-webkit-mask-image:linear-gradient(#000 calc(100% - 28px),transparent);mask-image:linear-gradient(#000 calc(100% - 28px),transparent)}
.fc2-ug{display:flex;align-items:stretch;height:52px;box-shadow:inset 0 -1px 0 var(--fc2-hair)}
.fc2-root.fc2-short .fc2-ug{height:44px}
.fc2-ug>b{flex:0 0 70px;display:flex;align-items:center;font:600 14.5px Inter,system-ui,sans-serif;color:var(--tx)}
.fc2-ug>div{flex:1 1 auto;min-width:0;display:flex;gap:4px;align-items:stretch}
.fc2-u{flex:none;min-width:42px;padding:0;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:600;color:var(--tx)}
.fc2-u>span{display:flex;align-items:center;justify-content:center;height:40px;min-width:42px;padding:0 7px;border-radius:10px;background:var(--fc2-fn);border:1px solid var(--fc2-fn-l)}
.fc2-u:disabled{cursor:default}
.fc2-u:disabled>span,.fc2-u.fc2-pnd>span{background:transparent;color:var(--fc2-mu)}
.fc2-u:disabled>span{opacity:.75}
.fc2-u.fc2-from>span{background:var(--fc2-from);color:var(--fc2-from-t);border-color:color-mix(in srgb,var(--fc2-out) 60%,transparent)}
.fc2-u.fc2-to>span{background:var(--fc2-eq);color:#fff;border-color:var(--fc2-eq)}
.fc2-ubar{flex:none;display:grid;grid-template-columns:1.4fr 1fr 1fr;grid-auto-rows:var(--fc2-row);gap:6px;margin-top:8px;touch-action:none}
.fc2-ubar .fc2-key.fc2r-fn{font-size:16px}
/* equations pane: calc/eqtab.js fills it */
.fc2-pe{position:relative}
/* press-and-hold pop-up */
.fc2-pop{position:absolute;z-index:5;right:0;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border-radius:14px;background:var(--s2);
 border:1px solid var(--line);box-shadow:0 10px 30px rgba(0,0,0,.35);-webkit-user-select:text;user-select:text;max-width:100%}
.fc2-pop>span{font:600 15px "JetBrains Mono",monospace;color:var(--tx);overflow-wrap:anywhere}
.fc2-pop>button{flex:none;min-height:44px;min-width:64px;padding:0 12px;border-radius:10px;background:var(--fc2-eq);color:#fff;font:700 14px Inter,system-ui,sans-serif}
/* rotate to wide while folded (plan finding L1): nothing of the docked tabs shows in the side rail */
@media (min-width:960px){body.fc2on363 .nav .fcs321,body.fc2on363 .nav .cnt254,body.fc2on363 .orb254 .bk321{display:none!important}}
@media (prefers-reduced-motion:reduce){
 .fc2-key,.fc2-key .fc2-m,.fc2-key .fc2-s,.fc2-key .fc2-m2,.fc2-key::after,.fc2-row.fc2-gone{transition:none!important}
 .fc2-row.fc2-new,.fc2-urow{animation:none}.fc2-caret{animation:none}}
`;
  document.head.appendChild(s);
}

/* ---------- markup ---------- */
function keyHTML(k) {
  const cls = `k fc2-key fc2r-${k.role}${k.span > 1 ? " fc2-w2" : ""}${k.second ? " fc2-h2" : ""}`;
  let inner;
  if (k.id === "del") inner = `<span class="fc2-m">${BS}</span>`;
  else if (k.role === "second") inner = `<span class="fc2-m">${ESC(k.label)}</span><span class="fc2-m2">${ESC(k.label)}</span>`;
  else inner = `<span class="fc2-m">${lbl(k.label)}</span>` + (k.second ? `<span class="fc2-s">${lbl(k.secondLabel)}</span>` : "");
  return `<button type="button" class="${cls}" data-id="${k.id}" aria-label="${ESC(nameOf(k.id))}">${inner}</button>`;
}
function rootHTML() {
  const pad = CalcKeys.rows.flat().map(keyHTML).join("");
  const bar = CalcKeys.unitsBar.map(keyHTML).join("");
  const units = CalcCore.UNITS.map(([g, ids], gi) => `<div class="fc2-ug" data-g="${gi}"><b>${ESC(g)}</b><div>${ids.map(id =>
    `<button type="button" class="fc2-u" data-u="${ESC(id)}" aria-label="${ESC(id)}"><span>${ESC(id)}</span></button>`).join("")}</div></div>`).join("");
  return `<div class="fc2-pane fc2-pc">
  <div class="fc2-plot" aria-label="Graph"></div>
  <div class="fc2-hist" role="list" aria-label="History"><div class="fc2-sp"></div><div class="fc2-rows"></div></div>
  <div class="fc2-disp" aria-label="Display">
   <div class="fc2-line" role="textbox" aria-readonly="true" aria-label="Expression, tap to place the cursor"></div>
   <button type="button" class="fc2-chip"><span>RAD</span></button>
   <div class="fc2-ans" aria-live="polite" aria-label="Answer"><span class="fc2-eqs"></span><span class="fc2-ansv"></span></div>
   <div class="fc2-hint2" hidden></div>
  </div>
  <div class="fc2-pad" role="group" aria-label="Keypad">${pad}</div>
 </div>
 <div class="fc2-pane fc2-pu">
  <div class="fc2-ucard" aria-live="polite"></div>
  <p class="fc2-hint"></p>
  <div class="fc2-ulist" role="group" aria-label="Units">${units}</div>
  <div class="fc2-ubar" role="group" aria-label="Units keys">${bar}</div>
 </div>
 <div class="fc2-pane fc2-pe"></div>`;
}

/* ---------- rendering ---------- */
const VALEND = new Set(["num", "exp", "const", "ans", "value", "post", "unit"]);
function tokPre(t, i) {
  const k = t[i].kind, p = t[i - 1];
  if (k === "to") return " ";
  if (k === "unit" && p && p.kind !== "unit" && p.kind !== "to" && !/^[·/²³⁻]/.test(t[i].text)) return " ";
  if ((k === "value" && p && (VALEND.has(p.kind) || p.text === ")")) || (k === "num" && p && p.kind === "value")) return "×";
  return "";
}
/* view tokens carry i (their index in the line); ghosts carry gap. The caret goes before the first token at or past
   the cursor (so before ghosts at the same gap). A slot is a box: dashed with its symbol while empty, solid with its
   value once filled, blue while the cursor is in it. */
const CARET = '<span class="fc2-caret" aria-hidden="true"></span>';
function lineHTML(v, yl) {
  const t = v.tokens, caret = v.state !== "result";
  const real = t.filter(x => x.kind !== "ghost");
  let h = yl ? '<span class="fc2-yl">y =</span>' : "", placed = !caret;
  for (let k = 0; k < t.length; k++) {
    const x = t[k], at = x.kind === "ghost" ? x.gap : x.i;
    if (x.kind === "ghost") {
      if (!placed && at >= v.cursor) { h += CARET; placed = true }
      h += `<span class="fc2-g" data-gap="${x.gap}" aria-hidden="true">)</span>`; continue;
    }
    if (x.kind === "slot") {
      const end = (t.slice(k).find(y => y.kind === "slotend") || {}).i, on = caret && v.cursor > x.i && v.cursor <= end;
      h += `<span class="fc2-slot${x.empty ? " fc2-se" : ""}${on ? " fc2-sc" : ""}" data-o="${x.i}" data-e="${end}">`;
      if (x.empty) { if (on && !placed) { h += CARET; placed = true } h += `<span class="fc2-t fc2k-slot" data-i="${x.i}">${ESC(x.text)}</span>` }
      continue;
    }
    if (x.kind === "slotend") { if (!placed && at >= v.cursor) { h += CARET; placed = true } h += "</span>"; continue }
    if (!placed && at >= v.cursor) { h += CARET; placed = true }
    const ri = real.indexOf(x), pre = tokPre(real, ri), post = x.kind === "to" ? " " : "";
    h += `<span class="fc2-t fc2k-${x.kind}" data-i="${x.i}">${ESC(pre + x.text + post)}</span>`;
  }
  if (!placed) h += CARET;
  return h;
}
function fontFor(text) {
  const n = String(text).length + 1, w = S.lineW;
  return n * 0.6 * 24 <= w ? "" : n * 0.6 * 20 <= w ? "fc2fs20" : "fc2fs17";
}
function renderDisplay(v) {
  const r = S.root, line = r.querySelector(".fc2-line"), ans = r.querySelector(".fc2-ans");
  const graph = S.tab === "graph";
  r.dataset.state = v.state;
  r.classList.toggle("fc2-armed", !!v.armed);
  line.className = "fc2-line " + fontFor((graph ? "y = " : "") + v.text);
  line.innerHTML = lineHTML(v, graph);
  const err = v.state === "error" && v.message;
  const txt = err ? v.message : graph ? "" : v.answer.text || "";
  /* an empty slot's unit, small and grey where the answer goes (b364) */
  const hint = r.querySelector(".fc2-hint2"), hs = !txt && v.slot && v.slot.empty && v.slot.unit ? `${v.slot.sym} in ${v.slot.unit}` : "";
  hint.hidden = !hs; if (hint.textContent !== hs) hint.textContent = hs;
  ans.classList.toggle("fc2-err", !!err);
  ans.dataset.kind = err ? "error" : v.answer.kind;
  const e = ans.firstElementChild, val = ans.lastElementChild;
  e.textContent = !err && txt ? "=" : "";
  if (val.textContent !== txt) val.textContent = txt;
  const chip = r.querySelector(".fc2-chip");
  chip.firstElementChild.textContent = v.deg ? "DEG" : "RAD";
  chip.setAttribute("aria-label", v.deg ? "Angles in degrees. Tap for radians" : "Angles in radians. Tap for degrees");
  /* keep the cursor in view (one read after the write) */
  const c = line.querySelector(".fc2-caret");
  if (c) { const x = c.offsetLeft, w = line.clientWidth; if (x > line.scrollLeft + w - 24) line.scrollLeft = x - w + 28; else if (x < line.scrollLeft + 14) line.scrollLeft = Math.max(0, x - 28) }
  else line.scrollLeft = 0;
  /* the nine keys speak their 2nd function while armed */
  if (S.armedWas !== !!v.armed) {
    S.armedWas = !!v.armed;
    r.querySelectorAll(".fc2-key.fc2-h2").forEach(b => { const k = CalcKeys.byId[b.dataset.id]; b.setAttribute("aria-label", nameOf(v.armed ? k.second : k.id)) });
  }
}
function renderHist(force) {
  const rows = core().history();
  const sig = rows.length + "|" + rows.map(r => r.id + ":" + r.a + ":" + r.deg).join(",");
  /* a new stored row (= or a Solve) ends the Undo row */
  if (S.histN >= 0 && rows.length > S.histN && rows[rows.length - 1] && rows[rows.length - 1].id > S.histTop) S.undoRow = null;
  S.histN = rows.length; S.histTop = rows.length ? rows[rows.length - 1].id : 0;
  const usig = S.undoRow ? "|u:" + S.undoRow.msg + S.undoRow.n : "";
  if (!force && sig + usig === S.histSig) return;
  const grew = S.histSig && rows.length && S.histSig.split("|")[0] < rows.length;
  S.histSig = sig + usig;
  const box = S.root.querySelector(".fc2-rows"), hist = S.root.querySelector(".fc2-hist");
  const urow = S.undoRow ? `<button type="button" class="fc2-urow" aria-label="${ESC(S.undoRow.msg)}. Undo"><span>${ESC(S.undoRow.msg)}</span><b>Undo</b></button>` : "";
  if (!rows.length) { box.innerHTML = (urow ? "" : '<p class="fc2-empty">Your sums show here, newest at the bottom.</p>') + urow; hist.scrollTop = hist.scrollHeight; return }
  box.innerHTML = rows.map((r, i) => {
    const tag = r.k === "units" ? '<span class="fc2-tag">Units</span>' : r.k === "solve" ? '<span class="fc2-tag">Solve</span>' : "";
    const dg = r.deg ? '<span class="fc2-dg">deg</span>' : "";
    return `<div class="fc2-row${grew && i === rows.length - 1 ? " fc2-new" : ""}" role="listitem" data-id="${r.id}">` +
      `<button type="button" class="fc2-re" ${r.canLoad ? "" : "disabled"} aria-label="Edit ${ESC(r.e)}">${ESC(r.e)}</button>` +
      `<button type="button" class="fc2-ra" ${r.canInsert ? "" : "disabled"} aria-label="Insert ${ESC(r.a)}">${tag}${dg}<b>${ESC(r.a)}</b></button></div>`;
  }).join("") + urow;
  hist.scrollTop = hist.scrollHeight;
}
function renderUnits() {
  const c = core(), v = c.view(), lv = c.lineValue(), cv = c.convertible();
  const card = S.root.querySelector(".fc2-ucard"), hint = S.root.querySelector(".fc2-hint");
  const tap = '<span class="fc2-tap">tap a unit</span>';
  let left = "", mid = "", right = "", hn, done = false;
  const val = lv.value != null ? lv.value : v.state === "empty" ? (v.hasAns ? "Ans" : "") : v.text;
  if (v.state === "error") { left = ESC(val || v.text); right = `<span class="fc2-uerr">${ESC(v.message)}</span>`; hn = "Change the line, or clear the units." }
  else if (!val) { left = '<span class="fc2-pend">0</span>'; right = ""; hn = "Type a number on the Calc tab, then tap its unit." }
  else if (!lv.from) { left = ESC(lv.num != null ? lv.value : val); right = tap; hn = "Tap the unit it is in." }
  else if (!lv.to) { left = ESC(lv.value); mid = "→"; right = tap; hn = "Tap a second unit to convert." }
  else {
    done = true; left = ESC(lv.value); mid = "=";
    right = lv.pending || !lv.result ? '<span class="fc2-pend">…</span>' : ESC(lv.result);
    hn = v.state === "result" ? "Saved. Tap another unit to convert again." : "Tap another unit to convert again. = saves it.";
  }
  card.className = "fc2-ucard" + (done ? " fc2-done" : "");
  card.innerHTML = `<span class="fc2-uv">${left}</span><span class="fc2-um">${mid}</span><span class="fc2-ur">${right}</span>`;
  hint.textContent = hn;
  const ok = new Set(cv.ids || []), toId = lv.to;
  S.root.querySelectorAll(".fc2-ug").forEach(g => {
    let on = false;
    g.querySelectorAll(".fc2-u").forEach(b => {
      const id = b.dataset.u, from = id === cv.from, to = !!toId && id === toId, can = cv.pending || ok.has(id);
      if (from || to) on = true;
      b.classList.toggle("fc2-from", from); b.classList.toggle("fc2-to", to); b.classList.toggle("fc2-pnd", !!cv.pending);
      b.disabled = !can;
      b.setAttribute("aria-pressed", String(from || to));
    });
    g.classList.toggle("fc2-on", on);
  });
}
function render() {
  if (!S.root) return;
  const v = cur().view();
  renderDisplay(v);
  renderHist();
  if (S.tab === "units") renderUnits();
}

/* ---------- layout: one fit on mount, resize and fold change ---------- */
function fit() {
  const host = S.host, root = S.root;
  if (!host || !root || !host.isConnected) return;
  const wide = innerWidth >= 960, nav = document.querySelector(".nav");
  let bot = innerHeight - (wide ? 16 : 0);
  if (nav && !wide) { const t = nav.getBoundingClientRect().top; if (t > innerHeight * 0.5 && t < innerHeight) bot = t - 6 }
  const top = host.getBoundingClientRect().top + (W.scrollY || 0);
  host.style.height = Math.max(240, Math.floor(bot - top)) + "px";
  host.style.paddingBottom = "0px";
  const rh = root.clientHeight, rw = root.clientWidth;
  const kw = Math.min(rw, 414), keyW = (kw - 30) / 6;
  let row = Math.max(44, Math.min(52, Math.round(keyW * 0.84)));
  let disp = innerHeight <= 700 ? 88 : 96;
  const hist = () => rh - (8 + disp + 8 + 6 * row + 30);
  if (hist() < 60) disp = 88;
  if (hist() < 60) row = Math.max(44, Math.floor((rh - 8 - disp - 8 - 30 - 60) / 6));
  /* Graph (b364): the plot gets at least 200 px (150 on short screens); keys drop toward 44 px for it */
  if (S.tab === "graph") {
    const want = (innerHeight <= 700 ? 150 : 200) + 44;   /* the canvas, plus the zoom and readout row under it */
    if (hist() < want) row = Math.max(44, Math.min(row, Math.floor((rh - 8 - disp - 8 - 30 - want) / 6)));
    if (hist() < want) disp = 72;   /* one line and the chip: the graph has no answer line */
  }
  root.style.setProperty("--fc2-row", row + "px");
  root.style.setProperty("--fc2-disp", disp + "px");
  root.classList.toggle("fc2-nohist", hist() < 60 && S.tab !== "graph");
  root.classList.toggle("fc2-short", innerHeight <= 700);
  S.lineW = Math.max(120, Math.min(rw, 528) - 30);
  /* the 2nd label grows to about the main size, never past the key's edge */
  root.querySelectorAll(".fc2-pad .fc2-key.fc2-h2").forEach(b => {
    const s = b.querySelector(".fc2-s"), w = s ? s.offsetWidth : 0;
    if (w) b.style.setProperty("--sc", Math.max(1, Math.min(1.32, (b.clientWidth - 14) / w)).toFixed(3));
  });
  render();
  const h = root.querySelector(".fc2-hist"); if (h) h.scrollTop = h.scrollHeight;
  if (S.tab === "graph") plot(true);
}

/* ---------- keys ---------- */
const inside = (el, e) => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom };
function press(id) {
  if (S.tab === "graph") return gpress(id);
  const c = core();
  const changed = c.press(id);
  if (S.tab === "units" && id === "eq") renderHist(true);
  render();
  return changed;
}
/* Graph keys: Ans types x; = plots now; while typing, a line that reads re-plots after 150 ms */
function gpress(id) {
  const c = gcore();
  if (id === "ans" && !c.view().armed) id = "x";
  if (id === "eq") { const was = c.view().armed; if (was) c.disarm(); clearTimeout(S.gT); plot(true); render(); return true }
  const changed = c.press(id);
  render();
  clearTimeout(S.gT); S.gT = setTimeout(() => plot(false), 150);
  return changed;
}
/* the plot is the old Graph code (drawGraph v22/v57 and its wrappers, gWire's pinch and pan, the trace readout),
   fed one expression in plain radians; CALC.deg tells it about DEG (it applies degree trig itself) */
const GHINT = "Type y with the x key, then =";
function plot(force) {
  if (!S.root || S.tab !== "graph") return;
  const box = S.root.querySelector(".fc2-plot");
  let cv = box.querySelector("#gcv");
  if (!cv) {
    box.innerHTML = '<canvas id="gcv" class="fc2-gcv" aria-label="Graph of y"></canvas><p id="gread" class="fc2-gread" aria-live="polite"></p>';
    cv = box.querySelector("#gcv"); S.gLast = null;
    const tr = e => { try { const r = cv.getBoundingClientRect(); CALC.gm = CALC.gx[0] + (e.clientX - r.left) / r.width * (CALC.gx[1] - CALC.gx[0]); drawGraph() } catch (x) {} };
    cv.addEventListener("pointerdown", tr); cv.addEventListener("pointermove", e => { if (e.buttons || e.pointerType !== "mouse") tr(e) });
    try { if (typeof gWire === "function") gWire() } catch (e) {}
  }
  const c = gcore(), ex = c.expr(true), v = c.view();
  try {
    if (!CALC.gx || !(CALC.gx[1] > CALC.gx[0])) CALC.gx = [-10, 10];
    CALC.deg = !!v.deg;
    if (v.state === "empty") { CALC.g = ""; S.gLast = null; CALC.gm = undefined }
    else if (ex == null) { if (!S.gLast) CALC.g = ""; else if (!force) return }   /* unfinished: the last curve stays */
    else if (ex !== S.gLast) { CALC.g = ex; CALC.gy = null; CALC.gm = undefined; CALC.glab = null; S.gLast = ex }
    drawGraph();
    const rd = S.root.querySelector("#gread"), gz = box.querySelector(".gz");
    if (rd && gz && rd.parentNode !== gz) gz.appendChild(rd);   /* the readout shares the zoom row (room for the plot) */
    if (rd && !String(CALC.g).trim()) rd.textContent = GHINT;
    else if (rd && rd.textContent === GHINT) rd.textContent = "";
  } catch (e) {}
}
function keyDown(e, key) {
  e.preventDefault();
  closePop();
  try { key.setPointerCapture(e.pointerId) } catch (x) {}
  const p = { key, id: key.dataset.id, hold: 0, dead: false };
  S.ptr.set(e.pointerId, p);
  key.classList.add("fc2-down");
  hap("light");
  if (p.id === "del") p.hold = setTimeout(() => {
    p.dead = true; key.classList.remove("fc2-down");
    const c = cur();
    if (c.holdClear()) { hap("medium"); if (c === core()) showUndo("Line cleared", () => { core().undo() }) }
    render();
  }, 550);
}
function keyMove(e) {
  const p = S.ptr.get(e.pointerId);
  if (!p || p.dead) return;
  if (!inside(p.key, e)) { p.dead = true; clearTimeout(p.hold); p.key.classList.remove("fc2-down") }
}
function keyUp(e, cancel) {
  const p = S.ptr.get(e.pointerId);
  if (!p) return false;
  S.ptr.delete(e.pointerId);
  clearTimeout(p.hold); p.key.classList.remove("fc2-down");
  if (!cancel && !p.dead && inside(p.key, e)) press(p.id);
  return true;
}

/* ---------- display: tap to place the cursor, swipe left to clear, hold the answer ---------- */
function gapAt(x) {
  const toks = [...S.root.querySelectorAll(".fc2-line .fc2-t")];
  let g = 0;
  for (const t of toks) { const r = t.getBoundingClientRect(); if (x > r.left + r.width / 2) g = +t.dataset.i + 1 }
  return g;
}
function dispDown(e) {
  if (e.target.closest(".fc2-chip")) return;
  closePop();
  const g = { kind: "disp", x: e.clientX, y: e.clientY, moved: false, done: false, id: e.pointerId, lp: 0,
    ghost: !!e.target.closest(".fc2-g"), slot: e.target.closest(".fc2-slot") };
  if (e.target.closest(".fc2-ans")) g.lp = setTimeout(() => {
    g.done = true; const a = cur().view().answer;
    if (a && a.full) { hap("light"); openPop(a.full, S.root.querySelector(".fc2-disp")) }
  }, 500);
  S.gest = g;
  try { e.target.closest(".fc2-disp").setPointerCapture(e.pointerId) } catch (x) {}
}
function dispMove(e, g) {
  const dx = e.clientX - g.x, dy = e.clientY - g.y;
  if (Math.hypot(dx, dy) > 10) { g.moved = true; clearTimeout(g.lp) }
  if (!g.done && dx < -60 && Math.abs(dy) < 40) {
    g.done = true;
    const c = cur();
    if (c.holdClear()) { hap("light"); if (c === core()) showUndo("Line cleared", () => { core().undo() }) }
    render();
  }
}
function dispUp(e, g) {
  clearTimeout(g.lp);
  if (g.done || g.moved) return;
  const line = S.root.querySelector(".fc2-line"), lr = line.getBoundingClientRect();
  if (e.clientY > lr.bottom + 6) return;
  const c = cur();
  /* a ghost bracket: close them all (b364); an empty slot: the cursor goes into it */
  if (g.ghost) { if (c.closeGhosts()) hap("light"); render(); afterEdit(); return }
  if (g.slot && g.slot.classList.contains("fc2-se")) { if (c.setCursor(+g.slot.dataset.o + 1)) hap("light"); render(); return }
  if (c.setCursor(gapAt(e.clientX))) hap("light");
  render();
}
/* Graph: an edit outside the keys re-plots too */
function afterEdit() { if (S.tab === "graph") { clearTimeout(S.gT); S.gT = setTimeout(() => plot(false), 150) } }

/* ---------- history rows: tap the line to load, tap the answer to insert, swipe left to delete, hold for 12 digits ---------- */
function rowDown(e, row) {
  closePop();
  const g = { kind: "row", row, x: e.clientX, y: e.clientY, moved: false, swipe: false, done: false, lp: 0, part: e.target.closest(".fc2-re,.fc2-ra") };
  if (g.part && g.part.classList.contains("fc2-ra")) g.lp = setTimeout(() => {
    g.done = true; const r = core().history().find(h => String(h.id) === row.dataset.id);
    if (r) { hap("light"); openPop(r.full || r.a, row) }
  }, 500);
  S.gest = g;
}
function rowMove(e, g) {
  const dx = e.clientX - g.x, dy = e.clientY - g.y;
  if (!g.moved && Math.hypot(dx, dy) > 10) { g.moved = true; clearTimeout(g.lp); g.swipe = Math.abs(dx) > Math.abs(dy) * 1.2 && dx < 0 }
  if (g.swipe && !g.done) { e.preventDefault(); g.row.style.transform = `translateX(${Math.min(0, dx)}px)` }
}
function rowUp(e, g) {
  clearTimeout(g.lp);
  if (g.done) { S.eatClick = true; return }
  if (g.swipe) {
    S.eatClick = true;
    const dx = e.clientX - g.x;
    if (dx < -70) {
      const id = +g.row.dataset.id; g.row.classList.add("fc2-gone"); hap("light");
      setTimeout(() => { if (core().removeRow(id)) showUndo("Row deleted", () => { core().undoRemove() }); render() }, rmOn() ? 0 : 150);
    } else g.row.style.transform = "";
    return;
  }
  if (g.moved || !g.part || g.part.disabled) return;
  /* the list re-draws under the finger (the Undo row may land there), so the click that follows is dropped and the
     tap's one haptic is given here */
  S.eatClick = true; hap("light");
  rowTap(g.part, +g.row.dataset.id);
}
function rowTap(part, id) {
  const c = core();
  if (part.classList.contains("fc2-re")) { const had = c.view().state !== "empty"; if (c.loadRow(id) && had) showUndo("Line replaced", () => { core().undo() }) }
  else c.insertValue(id);
  render();
}

/* ---------- press-and-hold pop-up: 12 digits and Copy ---------- */
function openPop(text, anchor) {
  closePop();
  const p = document.createElement("div"); p.className = "fc2-pop"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Full answer");
  p.innerHTML = `<span>${ESC(text)}</span><button type="button">Copy</button>`;
  S.root.appendChild(p);
  const rr = S.root.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
  p.style.top = Math.max(0, ar.top - rr.top - p.offsetHeight - 6) + "px";
  p.lastElementChild.addEventListener("click", ev => { ev.stopPropagation(); copy(String(text).replace(/\s+/g, " "), p.lastElementChild) });
  S.pop = p;
}
function closePop() { if (S.pop) { S.pop.remove(); S.pop = null } }
function copy(t, btn) {
  const ok = () => { btn.textContent = "Copied"; setTimeout(closePop, 900) };
  try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(ok, () => fallback()); return } } catch (e) {}
  fallback();
  function fallback() { try { const a = document.createElement("textarea"); a.value = t; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0";
    document.body.appendChild(a); a.select(); document.execCommand("copy"); a.remove(); ok() } catch (e) {} }
}

/* ---------- one set of pointer listeners on the root ---------- */
function onDown(e) {
  if (e.pointerType === "mouse" && e.button) return;
  if (S.pop && S.pop.contains(e.target)) return;
  const key = e.target.closest(".fc2-key");
  if (key) return keyDown(e, key);
  closePop();
  const row = e.target.closest(".fc2-row");
  if (row) return rowDown(e, row);
  if (e.target.closest(".fc2-disp")) return dispDown(e);
}
function onMove(e) {
  if (S.ptr.has(e.pointerId)) return keyMove(e);
  const g = S.gest; if (!g) return;
  if (g.kind === "disp") dispMove(e, g); else rowMove(e, g);
}
function onUp(e) {
  if (keyUp(e, false)) return;
  const g = S.gest; S.gest = null; if (!g) return;
  if (g.kind === "disp") dispUp(e, g); else rowUp(e, g);
}
function onCancel(e) {
  if (keyUp(e, true)) return;
  const g = S.gest; S.gest = null; if (!g) return;
  clearTimeout(g.lp); if (g.row) g.row.style.transform = "";
}
/* clicks: keyboard activation (detail 0) of keys and rows; the chip and the unit buttons */
function onClick(e) {
  const key = e.target.closest(".fc2-key");
  if (key) { if (e.detail === 0) { hap("light"); press(key.dataset.id) } return }
  if (e.target.closest(".fc2-chip")) { toggleDeg(); return }
  if (e.target.closest(".fc2-urow")) { useUndo(); return }
  const u = e.target.closest(".fc2-u");
  if (u) { if (!u.disabled) unitTap(u.dataset.u); return }
  const part = e.target.closest(".fc2-re,.fc2-ra");
  if (part && e.detail === 0 && !part.disabled) rowTap(part, +part.closest(".fc2-row").dataset.id);
}
function toggleDeg() {
  const d = cur().toggleDeg();
  (S.tab === "graph" ? core() : gcore()).setDeg(d);   /* one DEG for the calculator and the graph */
  if (S.tab === "graph") plot(true);
  try { if (typeof CALC === "object" && CALC) CALC.deg = !!d } catch (e) {}
  renderHist(true); render();
}
function unitTap(id) {
  const c = core(), cv = c.convertible();
  if (cv.from && id === cv.from) return;
  if (cv.from) c.convertTo(id); else c.attachUnit(id);
  render();
}
/* a swipe, long press or tap on a row: the click that follows is dropped (the list may have re-drawn under the finger,
   and v266's haptic listens on document capture); the next finger-down clears it */
function onWinClick(e) {
  if (!S.root || !S.root.contains(e.target)) return;
  if (S.eatClick) { S.eatClick = false; e.stopImmediatePropagation(); e.preventDefault() }
}
function onWinDown(e) { S.eatClick = false; if (S.pop && !S.root.contains(e.target)) closePop() }

/* ---------- physical keyboard and paste ---------- */
const FN_WORDS = ["sin", "cos", "tan", "asin", "acos", "atan", "arcsin", "arccos", "arctan", "ln", "log", "log10", "sqrt", "cbrt", "exp", "abs", "pi", "e", "Ans", "ans"];
function typing() {
  if (!S.root || !S.root.isConnected || S.tab === "eq") return false;
  if (document.querySelector("#scrim,#fan321,#coach")) return false;
  const a = document.activeElement, tag = a && a.tagName;
  return !(tag === "INPUT" || tag === "TEXTAREA" || (a && a.isContentEditable));
}
function flushWord() {
  clearTimeout(S.wordT);
  const w = S.word; S.word = "";
  if (!w) return;
  const isUnit = CalcCore.unitIds().includes(w) || /^(deg[CF]|mph|knots|Nm|sec|hr)$/.test(w);
  cur().typeText((isUnit && !FN_WORDS.includes(w) ? " " : "") + w);
  render(); afterEdit();
}
function onKey(e) {
  if (!typing() || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key, c = cur();
  if (k === "Enter" || k === "=") { e.preventDefault(); flushWord(); press("eq"); return }
  if (k === "Backspace") { e.preventDefault(); if (S.word) { S.word = S.word.slice(0, -1); return } press("del"); return }
  if (k === "Escape") { S.word = ""; if (c.disarm()) { e.preventDefault(); render() } closePop(); return }
  if (k === "ArrowLeft" || k === "ArrowRight") { e.preventDefault(); flushWord(); const v = c.view(); c.press(k === "ArrowLeft" ? "left" : "right"); render(); return }
  if (k.length !== 1) return;
  if (/[A-Za-z°µ]/.test(k) || (k === "/" && S.word && CalcCore.unitIds().some(u => u.startsWith(S.word + "/")))) {
    e.preventDefault(); S.word += k; clearTimeout(S.wordT); S.wordT = setTimeout(flushWord, 900); return;
  }
  e.preventDefault(); flushWord();
  if (k === " ") return;
  c.typeText(k); render(); afterEdit();
}
function onPaste(e) {
  if (!typing()) return;
  const t = e.clipboardData && e.clipboardData.getData("text");
  if (!t) return;
  e.preventDefault(); flushWord(); cur().typeText(t); render(); afterEdit();
}

/* ---------- math.js: start loading when the screen mounts ---------- */
function wantMath() {
  try { if (CalcCore.hasMath && CalcCore.hasMath()) return } catch (e) {}
  try { if (W.math && typeof MJ !== "undefined" && MJ) { CalcCore.useMath(W.math); return } } catch (e) {}
  if (S.mathAsked) return; S.mathAsked = true;
  try { loadMath().then(m => { S.mathAsked = false; if (m) { CalcCore.useMath(m); render() } }) } catch (e) { S.mathAsked = false }
}

/* ---------- tabs ---------- */
function setTab(k) {
  k = k === "units" || k === "eq" ? k : k === "graph" ? "graph" : "calc";
  const prev = S.tab; S.tab = k;
  if (!S.root) return;
  S.root.dataset.tab = k;
  if (prev === "eq" && k !== "eq") eqOff();
  if (k === "eq") eqOn();
  try { core().disarm(); gcore().disarm() } catch (e) {}
  graphKeys();
  if ((prev === "graph") !== (k === "graph")) { if (k !== "graph") S.root.querySelector(".fc2-plot").innerHTML = ""; fit() }
  else if (k !== "eq") render();
}
/* Graph: the Ans key becomes x (same place, same size) */
function graphKeys() {
  const b = S.root && S.root.querySelector(".fc2-pad .fc2-key[data-id='ans']"); if (!b) return;
  const g = S.tab === "graph", m = b.querySelector(".fc2-m");
  m.textContent = g ? "x" : "Ans"; b.setAttribute("aria-label", g ? "x" : nameOf("ans")); b.classList.toggle("fc2-xk", g);
}
function eqOn() {
  if (S.eqOn || !W.CalcEqTab) return;
  try { CalcEqTab.mount(S.root.querySelector(".fc2-pe"), { onPick: eqPick, onHold: eqHold }); S.eqOn = true } catch (e) {}
}
/* ---------- Equations -> the calculator line (b364) ----------
   The tap puts the equation into the line: "σ =" then the right side with a box (slot) per variable, the cursor in
   the first. The equation comes from the old solver's data (EQX[f]: {n, l, r, rk, e}). It is checked once against the
   old solver's own evaluator (miniEval) at test values; anything that can't be set as keys, or works out differently,
   keeps the old way (the solver page) and is listed in FC2UI.eqFallbacks(). Press and hold a row: the old solver page. */
const EQOK = new Map();
function unitHints(f, q) {
  const out = {};
  try { const en = typeof EQIDX30 === "object" && EQIDX30[f], d = en && en[2]; if (!d) return out;
    [q.l].concat(q.r).forEach(sym => { const esc = sym.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const m = new RegExp("(?:^|,\\s*)" + esc + "\\s[^,]*\\(([^()]+)\\)\\s*(?=,|$)").exec(d); if (m) out[sym] = m[1].trim() }) } catch (e) {}
  return out;
}
function eqData(f) {
  const q = typeof EQX === "object" && EQX && EQX[f];
  if (!q) return null;
  if (EQOK.has(f)) return EQOK.get(f);
  let ok = null;
  try {
    const d = { n: q.n, l: q.l, r: q.r, rk: q.rk, e: q.e }, t = CalcCore.eqTokens(d);
    if (t && typeof miniEval === "function") {
      let same = true, seen = 0;
      for (let tr = 0; tr < 6 && same && seen < 3; tr++) {
        const sc = {}, vals = q.r.map((s, j) => 0.4 + ((j * 7 + tr * 3) % 11) / 4);
        (q.rk || q.r).forEach((k, j) => sc[k] = vals[j]);
        let ref; try { ref = miniEval(q.e, sc, true) } catch (e) { ref = NaN }
        const by = {}; q.r.forEach((s, j) => by[s] = vals[j]);   /* a symbol used twice gets the same value both times */
        const filled = t.flatMap(x => x.startsWith("s:") ? [x, "v:" + JSON.stringify({ n: by[JSON.parse(x.slice(2)).s], u: null })] : [x]);
        const w = CalcCore._internal.work(filled, { deg: false, M: null }), mine = w.v ? w.v.n : NaN;
        if (!isFinite(ref)) continue;
        seen++;
        same = isFinite(mine) && Math.abs(mine - ref) <= 1e-9 * Math.max(1, Math.abs(ref));
      }
      if (same && seen) ok = d;
    }
  } catch (e) { ok = null }
  EQOK.set(f, ok);
  return ok;
}
function eqPick(eq) {
  const d = eqData(eq.f);
  if (!d) return false;                                   /* the old way for this one */
  const c = core(), had = c.view().state !== "empty";
  if (!c.loadEquation(Object.assign({}, d, { n: eq.n || d.n }), unitHints(eq.f, d))) return false;
  try { if (typeof fcRemember64 === "function") fcRemember64(eq.f) } catch (e) {}
  if (had) S.undoRow = { msg: "Line replaced", fn: () => { core().undo() }, n: (S.uN = (S.uN || 0) + 1) };
  /* to the Calc tab at once; the row's tap already gave the one haptic */
  const G = W.HAP266, fire = G && G.fire; if (fire) G.fire = () => false;
  try { if (typeof fcTab313 === "function" && view === "field") fcTab313("calc"); else setTab("calc") } catch (e) { setTab("calc") } finally { if (fire) G.fire = fire }
  render();
  return true;
}
function eqHold(eq) {
  try { if (typeof EQX === "object" && EQX[eq.f]) { if (!document.querySelector("#scrim .sheet")) fcTool64("calc"); svOpen(eq.f); return true } } catch (e) {}
  return false;
}
function eqOff() { if (!S.eqOn) return; S.eqOn = false; try { CalcEqTab.unmount() } catch (e) {} }

/* ---------- mount / unmount ---------- */
function on(el, n, f, o) { el.addEventListener(n, f, o); S.off.push(() => el.removeEventListener(n, f, o)) }
function mount(host) {
  if (!host) return;
  if (S.root) unmount();
  css();
  S.host = host;
  host.classList.add("fc2host");
  const r = document.createElement("div");
  r.className = "fc2-root" + (rmOn() ? " fc2-rm" : "");
  r.dataset.tab = S.tab;
  r.innerHTML = rootHTML();
  host.appendChild(r);
  S.root = r; S.histSig = ""; S.armedWas = null;
  const c = core();
  try { if (typeof CALC === "object" && CALC && typeof CALC.deg === "boolean" && CALC.deg !== c.view().deg) c.setDeg(CALC.deg) } catch (e) {}
  on(r, "pointerdown", onDown); on(r, "pointermove", onMove); on(r, "pointerup", onUp); on(r, "pointercancel", onCancel);
  on(r, "lostpointercapture", e => { if (S.ptr.has(e.pointerId)) keyUp(e, true) });
  on(r, "click", onClick); on(r, "contextmenu", e => e.preventDefault());
  on(W, "click", onWinClick, true); on(W, "pointerdown", onWinDown, true);
  on(W, "resize", fit); on(W, "keydown", onKey); on(W, "paste", onPaste);
  wantMath();
  try { if (W.CalcEqTab && CalcEqTab.warm) CalcEqTab.warm() } catch (e) {}
  if (S.tab === "eq") eqOn();
  graphKeys();
  fit();
}
function unmount() {
  if (!S.root) return;
  eqOff();
  try { core().disarm(); gcore().disarm() } catch (e) {}
  flushWord();
  S.undoRow = null; clearTimeout(S.gT);
  S.ptr.forEach(p => clearTimeout(p.hold)); S.ptr.clear();
  if (S.gest) clearTimeout(S.gest.lp); S.gest = null;
  closePop();
  S.off.forEach(f => f()); S.off = [];
  if (S.root.isConnected) S.root.remove();
  if (S.host) S.host.classList.remove("fc2host");
  S.root = null; S.host = null;
}

/* ---------- the solver drops a result in (v363 routes v326's solve here) ---------- */
function addSolve(o) {
  const c = core(); let id = c.addSolveRow(o);
  if (id == null && o && o.u != null) id = c.addSolveRow({ e: o.e, n: o.n });
  render();
  return id;
}

W.FC2UI = {
  on: FC2on, mount, unmount, fit, render, setTab, addSolve,
  mounted: () => !!(S.root && S.root.isConnected),
  tab: () => S.tab,
  core, gcore,
  /* every equation in EQB: which go into the line, which keep the old way (b364 report, tools/fc2check.py) */
  eqAudit() {
    const seen = new Set(), out = { total: 0, ok: 0, notSolver: [], fallback: [] };
    try { Object.values(EQB).forEach(g => (g.e || []).forEach(([n, f]) => { if (seen.has(f)) return; seen.add(f); out.total++;
      if (!(typeof EQX === "object" && EQX[f])) out.notSolver.push(f); else if (eqData(f)) out.ok++; else out.fallback.push(f) })) } catch (e) {}
    return out;
  },
  /* test hook (tools/fc2check.py): a fresh calculator, nothing stored */
  reset() {
    try { localStorage.removeItem("tol_fc2"); localStorage.removeItem("tol_fcdeg284") } catch (e) {}
    try { localStorage.removeItem("tol_fc2g") } catch (e) {}
    S.calc = CalcCore.create(); S.gcalc = null; S.histSig = ""; S.undoRow = null; S.gLast = null;
    try { if (typeof CALC === "object" && CALC) CALC.deg = false } catch (e) {}
    render();
  }
};
})();
