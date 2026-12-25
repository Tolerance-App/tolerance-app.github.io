/* ===== calc/edit.js (b371): the customisable keypad (docs/FIELD_CALC_BUILD_BRIEF.md "Round 7" A) =====
   Seth: "think of widgets on your iPhone": keys can be moved, resized, given another 2nd function, removed and added
   back, with guard rails and a reset. Loads after calc/ui.js; ui.js asks window.CalcLayout for the pad and opens
   window.FC2Edit on a long press. The core is untouched: a key only ever calls press(id).
   CalcLayout (no DOM):
   - saved in localStorage tol_fc2keys as {v:1, keys:[{id, second|null, c, r, w, h}]} on the 6 x 6 grid (c, r from 0);
     nothing saved = the default, which is CalcKeys.rows. Anything invalid falls back to the default without throwing.
   - catalogue: every press id the core takes (CalcCore.KEY_IDS) but x (Graph types x on the Ans key). An action is a
     main key at most once; any action but 2nd can be any key's 2nd function.
   - required (move and resize, never remove): 0-9, ., =, ⌫, Ans (in Graph it is the x key, so x is always on the pad),
     and 2nd while any key has a 2nd function.
   - b382 (Seth's phone pass): every key moves and resizes on a full pad. A key dropped on one of another size swaps
     places with the block it covers (block()); Wide/Tall/Big sends the nearest removable key to More keys when a
     key that must stay has nowhere else to go; Remove is a red minus badge on the selected key that asks once.
   FC2Edit: the edit panel in place of the history and display; tap and drag on the pad. CSS injected once (css-fc2e). */
(function () {
"use strict";
const W = window;
const KEY = "tol_fc2keys", HINTK = "tol_fc2kh", N = 6;

/* ---------- labels and roles for every action ---------- */
const MAIN = { asin: "sin⁻¹", acos: "cos⁻¹", atan: "tan⁻¹", cube: "x³", cbrt: "∛", left: "←", right: "→", exp: "eˣ",
  p10: "10ˣ", fact: "x!", abs: "|x|", clearUnits: "Clear units", x: "x" };
const SHORT = { asin: "s⁻¹", acos: "c⁻¹", atan: "t⁻¹", del: "⌫", clearUnits: "clr u" };
const OPS = new Set(["add", "sub", "mul", "div", "pow"]);
function byId() { return (W.CalcKeys && CalcKeys.byId) || {} }
function label(id) { const k = byId()[id]; return k && k.label ? k.label : MAIN[id] || (/^d\d$/.test(id) ? id.slice(1) : id) }
function short(id) { return SHORT[id] || label(id) }
function role(id) {
  if (/^d\d$/.test(id) || id === "dot") return "digit";
  if (OPS.has(id)) return "op";
  if (id === "eq" || id === "del" || id === "second") return id === "eq" ? "eq" : id === "del" ? "del" : "second";
  return "fn";
}
function catalogue() {
  const ids = (W.CalcCore && CalcCore.KEY_IDS) || [];
  const first = W.CalcKeys ? CalcKeys.all.map(k => k.id) : [];
  const out = [...first];
  W.CalcKeys && CalcKeys.all.forEach(k => { if (k.second && !out.includes(k.second)) out.push(k.second) });
  ids.forEach(id => { if (id !== "x" && !out.includes(id)) out.push(id) });
  return out;
}
const REQ = new Set(["d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "dot", "eq", "del", "ans"]);

/* ---------- the model ---------- */
function deflt() {
  const keys = [];
  (W.CalcKeys ? CalcKeys.rows : []).forEach((row, r) => { let c = 0; row.forEach(k => { const w = k.span || 1; keys.push({ id: k.id, second: k.second || null, c, r, w, h: 1 }); c += w }) });
  return keys;
}
const clone = keys => keys.map(k => Object.assign({}, k));
const inGrid = k => k.c >= 0 && k.r >= 0 && k.c + k.w <= N && k.r + k.h <= N;
const over = (a, b) => a.c < b.c + b.w && b.c < a.c + a.w && a.r < b.r + b.h && b.r < a.r + a.h;
const needs2nd = keys => keys.some(k => k.second);
function required(keys, id) { return REQ.has(id) || (id === "second" && needs2nd(keys)) }
function problems(keys) {
  const cat = new Set(catalogue()), seen = new Set(), bad = [];
  if (!Array.isArray(keys) || !keys.length) return ["no keys"];
  for (const k of keys) {
    if (!k || typeof k !== "object") { bad.push("not a key"); continue }
    if (!cat.has(k.id)) bad.push("unknown " + k.id);
    if (seen.has(k.id)) bad.push("twice " + k.id); seen.add(k.id);
    if (k.second != null && (!cat.has(k.second) || k.second === "second" || k.second === k.id)) bad.push("bad 2nd " + k.second);
    if (![1, 2].includes(k.w) || ![1, 2].includes(k.h) || ![k.c, k.r].every(Number.isInteger) || !inGrid(k)) bad.push("outside " + k.id);
  }
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) if (keys[i] && keys[j] && over(keys[i], keys[j])) bad.push("overlap " + keys[i].id + " " + keys[j].id);
  REQ.forEach(id => { if (!seen.has(id)) bad.push("missing " + id) });
  if (keys.some(k => k && k.second) && !seen.has("second")) bad.push("missing second");
  return bad;
}
function sameAsDefault(keys) { const d = deflt(); return JSON.stringify(sorted(d)) === JSON.stringify(sorted(keys)) }
function sorted(keys) { return clone(keys).map(k => ({ id: k.id, second: k.second || null, c: k.c, r: k.r, w: k.w, h: k.h })).sort((a, b) => a.r - b.r || a.c - b.c) }
let CUR = null;
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || "null");
    if (d && d.v === 1 && Array.isArray(d.keys)) {
      const keys = d.keys.map(k => k && typeof k === "object" ? { id: k.id, second: k.second == null ? null : k.second, c: k.c, r: k.r, w: k.w, h: k.h } : k);
      if (!problems(keys).length) return keys;
    }
  } catch (e) {}
  return deflt();
}
function current() { if (!CUR) CUR = load(); return CUR }
function save(keys) {
  CUR = sorted(keys);
  try { if (sameAsDefault(CUR)) localStorage.removeItem(KEY); else localStorage.setItem(KEY, JSON.stringify({ v: 1, keys: CUR })) } catch (e) {}
}
function reset() { CUR = null; try { localStorage.removeItem(KEY) } catch (e) {} CUR = deflt() }
/* what ui.js draws: one entry per key, in reading order */
function defs(keys) {
  return sorted(keys || current()).map(k => ({ id: k.id, label: label(k.id), role: role(k.id), span: k.w, c: k.c, r: k.r, w: k.w, h: k.h,
    second: k.second || null, secondLabel: k.second ? short(k.second) : null }));
}
function secondOf(id) { const k = current().find(x => x.id === id); return k ? k.second || null : null }

/* ---------- edits: each returns {ok, keys, msg} and never changes its input ---------- */
const NAME = id => label(id).replace(/\s+/g, " ");
function freeSpot(keys, w, h) {
  for (let r = 0; r + h <= N; r++) for (let c = 0; c + w <= N; c++) { const t = { c, r, w, h }; if (!keys.some(k => over(k, t))) return t }
  return null;
}
function fitsAll(keys) { return keys.every(inGrid) && keys.every((a, i) => keys.every((b, j) => j <= i || !over(a, b))) }
const NOFIT = "That doesn't fit there.";
function move(keys, id, c, r) {
  const K = clone(keys), a = K.find(k => k.id === id);
  if (!a) return { ok: false, keys };
  a.c = c; a.r = r;
  return fitsAll(K) ? { ok: true, keys: K } : { ok: false, keys, msg: NOFIT };
}
function swap(keys, idA, idB) {
  const K = clone(keys), a = K.find(k => k.id === idA), b = K.find(k => k.id === idB);
  if (!a || !b) return { ok: false, keys };
  const ac = a.c, ar = a.r; a.c = b.c; a.r = b.r; b.c = ac; b.r = ar;
  if (fitsAll(K)) return { ok: true, keys: K };
  /* different sizes: keep the bigger key's corner on the smaller one's when that fits */
  return { ok: false, keys, msg: NOFIT };
}
/* b382: a key moved onto keys of another size (Seth: "= cannot be moved"). The key goes to (nc, nr); the keys it now
   covers must lie wholly inside its new place and move into its old place, keeping their layout; when the old and
   new places overlap they fill the freed cells in reading order. Anything else does not fit. */
function freeIn(keys, w, h, A) {
  for (let r = A.r; r + h <= A.r + A.h; r++) for (let c = A.c; c + w <= A.c + A.w; c++) { const t = { c, r, w, h }; if (!keys.some(k => over(k, t))) return t }
  return null;
}
function block(keys, id, nc, nr) {
  const K = clone(keys), a = K.find(k => k.id === id);
  if (!a) return { ok: false, keys };
  nc = Math.max(0, Math.min(N - a.w, nc)); nr = Math.max(0, Math.min(N - a.h, nr));
  if (nc === a.c && nr === a.r) return { ok: false, keys };
  const A = { c: a.c, r: a.r, w: a.w, h: a.h }, T = { c: nc, r: nr, w: a.w, h: a.h };
  const hit = K.filter(k => k !== a && over(k, T));
  if (!hit.length || hit.some(k => k.c < T.c || k.r < T.r || k.c + k.w > T.c + T.w || k.r + k.h > T.r + T.h)) return { ok: false, keys, msg: NOFIT };
  a.c = nc; a.r = nr;
  hit.forEach(k => { k.c += A.c - T.c; k.r += A.r - T.r });
  if (fitsAll(K)) return { ok: true, keys: K };
  const rest = K.filter(k => !hit.includes(k));
  for (const k of hit.sort((p, q) => p.r - q.r || p.c - q.c)) {
    const t = freeIn(rest, k.w, k.h, A); if (!t) return { ok: false, keys, msg: NOFIT };
    Object.assign(k, t); rest.push(k);
  }
  return fitsAll(K) ? { ok: true, keys: K } : { ok: false, keys, msg: NOFIT };
}
/* a key dropped with the finger on cell (c, r), grabbed at (gc, gr) inside itself */
function drop(keys, id, c, r, gc, gr) {
  const a = keys.find(k => k.id === id); if (!a) return { ok: false, keys };
  const under = keys.find(k => k.id !== id && over(k, { c, r, w: 1, h: 1 }));
  const nc = c - (gc || 0), nr = r - (gr || 0);
  if (under) {
    const s = swap(keys, id, under.id); if (s.ok) return s;
    /* b382: sizes differ. The bigger key takes the other's place and the keys there move into its own */
    const b = under.w * under.h > a.w * a.h ? block(keys, under.id, a.c, a.r) : block(keys, id, nc, nr);
    return b.ok ? b : s;
  }
  if (nc === a.c && nr === a.r) return { ok: false, keys };
  const m = move(keys, id, nc, nr); if (m.ok) return m;
  const b = block(keys, id, nc, nr);
  return b.ok ? b : m;
}
const SIZE = { "1,1": "1×1", "2,1": "Wide", "1,2": "Tall", "2,2": "Big" };
function resize(keys, id, w, h) {
  const K = clone(keys), a = K.find(k => k.id === id);
  if (!a) return { ok: false, keys };
  if (a.w === w && a.h === h) return { ok: false, keys, msg: NAME(id) + " is already " + (SIZE[w + "," + h] || "that size") + "." };
  a.w = w; a.h = h; a.c = Math.min(a.c, N - w); a.r = Math.min(a.r, N - h);
  const hit = K.filter(k => k !== a && over(k, a));
  let rest = K.filter(k => !hit.includes(k));
  const gone = [], moved = [], took = [];
  for (const k of hit.filter(k => !required(K, k.id))) gone.push(k.id);
  for (const k of hit.filter(k => required(K, k.id))) {
    let t = freeSpot(rest, k.w, k.h) || freeSpot(rest, 1, 1);
    if (!t) {
      /* b382: a full pad (the default is full) had no room for any key that must stay, so Wide/Tall/Big on =, ⌫ or a
         digit never worked. A key that can go to More keys makes the room: the nearest one to where this key was */
      const d = q => Math.abs(q.c - k.c) + Math.abs(q.r - k.r) + (q.r === k.r ? 0 : 0.5);
      const v = rest.filter(q => q !== a && !required(K, q.id)).sort((p, q) => d(p) - d(q) || p.r - q.r || p.c - q.c)[0];
      if (!v) return { ok: false, keys, msg: "No room. Remove a key first." };
      rest = rest.filter(q => q !== v); gone.push(v.id); took.push(NAME(k.id) + " took " + NAME(v.id) + "'s place.");
      const own = { c: v.c, r: v.r, w: k.w, h: k.h };
      t = inGrid(own) && !rest.some(q => over(q, own)) ? { c: v.c, r: v.r } : { c: v.c, r: v.r, w: 1, h: 1 };
    }
    rest.push(Object.assign({}, k, t)); if (!took.some(m => m.startsWith(NAME(k.id) + " took "))) moved.push(k.id);
  }
  rest = rest.filter(k => !gone.includes(k.id));
  const msg = [gone.length ? gone.map(NAME).join(", ") + " went to More keys." : "", moved.length ? moved.map(NAME).join(", ") + " moved to a free spot." : "", ...took].filter(Boolean).join(" ");
  return { ok: true, keys: rest, msg };
}
function remove(keys, id) {
  if (REQ.has(id)) return { ok: false, keys, msg: NAME(id) + " is needed. You can move it or change its size." };
  if (id === "second" && needs2nd(keys)) return { ok: false, keys, msg: "2nd is needed while a key has a 2nd function." };
  return { ok: true, keys: clone(keys).filter(k => k.id !== id) };
}
function setSecond(keys, id, s2) {
  if (s2 === "second" || s2 === id) return { ok: false, keys };
  const K = clone(keys), a = K.find(k => k.id === id);
  if (!a) return { ok: false, keys };
  a.second = s2 || null;
  let msg = "";
  if (a.second && !K.some(k => k.id === "second")) {
    const t = freeSpot(K, 1, 1);
    if (!t) return { ok: false, keys, msg: "No room for the 2nd key. Remove a key first." };
    K.push(Object.assign({ id: "second", second: null }, t)); msg = "Added the 2nd key.";
  }
  return { ok: true, keys: K, msg };
}
/* a tray action onto an empty cell (1 x 1) or onto a key (takes its place and size; the key goes to the tray) */
function place(keys, act, c, r) {
  if (keys.some(k => k.id === act)) return { ok: false, keys };
  const under = keys.find(k => over(k, { c, r, w: 1, h: 1 }));
  if (under) {
    if (required(keys, under.id)) return { ok: false, keys, msg: NAME(under.id) + " can't go to More keys. Move it first." };
    const K = clone(keys).filter(k => k.id !== under.id);
    K.push({ id: act, second: null, c: under.c, r: under.r, w: under.w, h: under.h });
    return { ok: true, keys: K, msg: NAME(under.id) + " went to More keys." };
  }
  const K = clone(keys); K.push({ id: act, second: null, c, r, w: 1, h: 1 });
  return fitsAll(K) ? { ok: true, keys: K } : { ok: false, keys, msg: NOFIT };
}
function tray(keys) { const on = new Set(keys.map(k => k.id)); return catalogue().filter(id => !on.has(id)) }

W.CalcLayout = { KEY, catalogue, deflt, load, current, save, reset, defs, secondOf, problems, required: id => required(current(), id),
  label, short, role, ops: { move, swap, block, drop, resize, remove, setSecond, place, tray, required, freeSpot } };

/* ======================= the edit panel ======================= */
const ESC = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const E = { on: false, b: null, keys: null, sel: null, chip: null, picker: false, msg: "", warn: false, ask: null, rst: 0, rstT: 0, d: null, dirty: false };
const X = () => W.FC2UI && FC2UI._x;
const hap = k => { try { X().hap(k) } catch (e) {} };
const HELP = "Drag a key to move it. Tap a key for its size and 2nd function.";

function css() {
  if (document.getElementById("css-fc2e")) return;
  const s = document.createElement("style"); s.id = "css-fc2e";
  s.textContent = `
.fc2-edit{display:none;flex:1 1 0;min-height:0;flex-direction:column;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:none;margin-bottom:8px;padding-bottom:14px;font-family:Inter,system-ui,sans-serif;
 -webkit-mask-image:linear-gradient(#000 calc(100% - 18px),transparent);mask-image:linear-gradient(#000 calc(100% - 18px),transparent)}
.fc2-edit::-webkit-scrollbar{display:none}
.fc2-root.fc2-editing .fc2-edit{display:flex}
.fc2-root.fc2-editing .fc2-hist,.fc2-root.fc2-editing .fc2-disp,.fc2-root.fc2-editing .fc2-plot{display:none!important}
.fc2-root.fc2-editing .fc2-pc{justify-content:flex-end}
.fc2-eh{flex:none;display:flex;align-items:center;gap:8px;min-height:44px;position:sticky;top:0;z-index:2;background:var(--bg)}
.fc2-eh>b{flex:1 1 auto;font:700 17px Inter,system-ui,sans-serif;color:var(--tx)}
.fc2-eh>button{min-height:44px;min-width:64px;padding:0 14px;border-radius:12px;font:600 15px Inter,system-ui,sans-serif;border:1px solid var(--fc2-hair2);background:transparent;color:var(--tx)}
.fc2-eh>button.fc2-edone{background:var(--fc2-eq);border-color:var(--fc2-eq);color:#fff;font-weight:700}
.fc2-eh>button.fc2-erst.fc2-arm{border-color:var(--fc2-or);color:var(--fc2-or)}
.fc2-emsg{flex:none;margin:0;padding:2px 0 6px;min-height:20px;font:500 13px/1.4 Inter,system-ui,sans-serif;color:var(--fc2-mu);position:sticky;top:44px;z-index:2;background:var(--bg)}
.fc2-emsg.fc2-ewarn{color:var(--fc2-or);font-weight:600}
/* b382: remove = a red minus badge on the selected key's top-right corner; a tap asks once (Keep / Remove) */
.fc2-rmb{justify-self:end;align-self:start;width:36px;height:36px;margin:-15px -15px 0 0;padding:0;border:0;background:none;z-index:4;position:relative;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}
.fc2-pad:has(.fc2-drag) .fc2-rmb{display:none}
.fc2-rmb>i{width:22px;height:22px;border-radius:50%;background:#E5484D;box-shadow:0 0 0 2px var(--bg),0 2px 6px rgba(0,0,0,.3);position:relative}
.fc2-rmb>i::before{content:"";position:absolute;left:6px;right:6px;top:10px;height:2px;border-radius:1px;background:#fff}
.fc2-rmq{position:absolute;z-index:6;display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;border-radius:14px;background:var(--s2);border:1px solid var(--line);box-shadow:0 10px 30px rgba(0,0,0,.35);font:600 15px Inter,system-ui,sans-serif;color:var(--tx);white-space:nowrap}
.fc2-rmq>button{min-height:44px;min-width:72px;padding:0 14px;border-radius:12px;font:600 15px Inter,system-ui,sans-serif;border:1px solid var(--fc2-hair2);background:transparent;color:var(--tx)}
.fc2-rmq>button.fc2-rmy{background:#E5484D;border-color:#E5484D;color:#fff;font-weight:700}
.fc2-ectl{flex:none;display:flex;flex-direction:column;gap:6px;margin-bottom:8px}
.fc2-erow{display:flex;align-items:center;gap:8px;min-height:44px}
.fc2-erow>span{flex:0 0 40px;font:600 13px Inter,system-ui,sans-serif;color:var(--fc2-mu)}
.fc2-seg{flex:1 1 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.fc2-seg>button,.fc2-e2,.fc2-erm{text-align:center;justify-content:center;min-height:44px;min-width:44px;padding:0 6px;border-radius:10px;border:1px solid var(--fc2-fn-l);background:var(--fc2-fn);color:var(--tx);font:600 13px Inter,system-ui,sans-serif;white-space:nowrap}
.fc2-seg>button[aria-pressed=true]{background:var(--fc2-from);color:var(--fc2-from-t);border-color:var(--fc2-out)}
.fc2-e2{flex:1 1 auto;display:flex;align-items:center;justify-content:space-between;text-align:left;padding:0 12px}
.fc2-e2>i{font-style:normal;color:var(--fc2-mu)}
.fc2-erm{flex:0 0 auto;padding:0 14px;color:var(--fc2-or)}
.fc2-elab{flex:none;margin:4px 0 6px;font:600 13px Inter,system-ui,sans-serif;color:var(--fc2-mu)}
.fc2-chips{flex:none;display:flex;flex-wrap:wrap;gap:6px;padding-bottom:4px}
.fc2-chip2{min-width:48px;height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--fc2-fn-l);background:var(--fc2-fn);color:var(--fc2-fn-t);
 font:600 15px "JetBrains Mono",ui-monospace,monospace;display:flex;align-items:center;justify-content:center;white-space:nowrap}
.fc2-chip2 sup{font-size:.7em;line-height:0;vertical-align:.62em}
.fc2-chip2[aria-pressed=true]{border-color:var(--fc2-out);box-shadow:0 0 0 1px var(--fc2-out) inset;background:var(--fc2-from);color:var(--fc2-from-t)}
.fc2-chip2.fc2-none{font-family:Inter,system-ui,sans-serif;font-size:14px}
.fc2-root.fc2-editing .fc2-pad .fc2-key{transition:none}
.fc2-root.fc2-editing .fc2-pad .fc2-key.fc2-sel{outline:1.5px solid var(--fc2-out);outline-offset:1px}
.fc2-root.fc2-editing .fc2-pad .fc2-key.fc2-drag{z-index:3;opacity:.9;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.fc2-cell{border-radius:10px;border:1px dashed var(--fc2-hair2);background:transparent;padding:0;min-width:0}
.fc2-cell.fc2-tgt{border-color:var(--fc2-out)}
`;
  document.head.appendChild(s);
}
function root() { const x = X(); return x && x.S.root }
function panel() { const r = root(); return r && r.querySelector(".fc2-edit") }
function open(why) {
  const x = X(), r = root();
  if (!x || !r || E.on) return false;
  css();
  E.on = true; E.keys = clone(current()); E.sel = null; E.chip = null; E.picker = false; E.msg = ""; E.warn = false; E.ask = null; E.rst = 0; E.dirty = false;
  try { localStorage.setItem(HINTK, "1") } catch (e) {}
  x.S.editing = true;
  try { FC2UI.core().disarm(); FC2UI.gcore().disarm() } catch (e) {}
  let p = r.querySelector(".fc2-edit");
  if (!p) { p = document.createElement("div"); p.className = "fc2-edit"; p.setAttribute("role", "region"); p.setAttribute("aria-label", "Edit keys"); const pad = r.querySelector(".fc2-pc .fc2-pad"); pad.parentNode.insertBefore(p, pad) }
  r.classList.add("fc2-editing");
  draw();
  x.fit();
  return true;
}
function close(keep) {
  const x = X(), r = root();
  if (!E.on) return false;
  E.on = false; clearTimeout(E.rstT);
  if (keep !== false && E.dirty) save(E.keys);
  if (x) x.S.editing = false;
  if (r) { r.classList.remove("fc2-editing"); const p = r.querySelector(".fc2-edit"); if (p) p.remove(); const q = r.querySelector(".fc2-rmq"); if (q) q.remove() }
  E.ask = null;
  E.keys = null; E.d = null;
  if (x && r) { x.renderPad(); x.renderHist(true); x.fit() }
  return true;
}
function setKeys(res, okMsg) {
  if (res.msg != null) E.msg = res.msg;
  if (!res.ok) { if (res.msg) { hap("light"); E.warn = true } draw(); return false }
  E.keys = res.keys; E.dirty = true;
  if (!res.msg && okMsg != null) E.msg = okMsg;
  draw(); return true;
}
function lblHTML(id) { const x = X(); const t = label(id); if (id === "del") return x ? x.BS : "⌫"; if (id === "clearUnits") return "Clear<br>units"; return x ? x.lbl(t) : ESC(t) }
function chipHTML(id, on, extra) {
  const t = id === "clearUnits" ? "Clear units" : null;
  return `<button type="button" class="fc2-chip2${extra || ""}" data-act="${ESC(id)}" aria-pressed="${!!on}" aria-label="${ESC(X() ? X().nameOf(id) : id)}"><span>${t ? ESC(t) : lblHTML(id)}</span></button>`;
}
function draw() {
  const p = panel(), x = X(); if (!p || !x) return;
  const sel = E.sel && E.keys.find(k => k.id === E.sel);
  if (E.sel && !sel) E.sel = null;
  const sizes = [[1, 1, "1×1"], [2, 1, "Wide"], [1, 2, "Tall"], [2, 2, "Big"]];
  let msg = E.msg;
  if (!msg) msg = E.chip ? `Tap an empty spot or a key to put ${label(E.chip)} there.` : sel ? (E.sel === "ans" ? "In Graph this key types x. Drag it, or tap an empty spot to move it." : "Drag it, or tap an empty spot to move it there.") : HELP;
  let h = `<div class="fc2-eh"><b>Edit keys</b><button type="button" class="fc2-erst${E.rst ? " fc2-arm" : ""}">${E.rst ? "Reset all?" : "Reset"}</button><button type="button" class="fc2-edone">Done</button></div>
<p class="fc2-emsg${E.warn ? " fc2-ewarn" : ""}" aria-live="polite">${ESC(msg)}</p>`;
  if (sel) {
    h += `<div class="fc2-ectl"><div class="fc2-erow"><span>Size</span><div class="fc2-seg" role="group" aria-label="Size of ${ESC(x.nameOf(sel.id))}">${sizes.map(([w, hh, t]) =>
      `<button type="button" data-w="${w}" data-h="${hh}" aria-pressed="${sel.w === w && sel.h === hh}">${t}</button>`).join("")}</div></div>
<div class="fc2-erow"><span>2nd</span><button type="button" class="fc2-e2" aria-expanded="${E.picker}"><b>${sel.second ? lblHTML(sel.second) : "None"}</b><i>${E.picker ? "Close" : "Change"}</i></button></div></div>`;
  }
  if (sel && E.picker) {
    h += `<p class="fc2-elab">2nd function for ${ESC(label(sel.id))}</p><div class="fc2-chips"><button type="button" class="fc2-chip2 fc2-none" data-act="" aria-pressed="${!sel.second}">None</button>${catalogue().filter(a => a !== "second" && a !== sel.id).map(a => chipHTML(a, sel.second === a)).join("")}</div>`;
  } else {
    const t = tray(E.keys);
    h += `<p class="fc2-elab">More keys${t.length ? "" : ": every key is on the pad"}</p><div class="fc2-chips">${t.map(a => chipHTML(a, E.chip === a)).join("")}</div>`;
  }
  p.innerHTML = h;
  /* b382: a newly picked key shows its Size and 2nd rows (the message line is sticky now and would cover them) */
  if (E.sel && E.sel !== E.shown) p.scrollTop = 0;
  E.shown = E.sel;
  E.msg = ""; E.warn = false;
  x.renderPad(E.keys);
  const pad = root().querySelector(".fc2-pc .fc2-pad");
  pad.querySelectorAll(".fc2-key").forEach(b => b.classList.toggle("fc2-sel", b.dataset.id === E.sel));
  /* empty cells, dashed */
  const used = new Set(); E.keys.forEach(k => { for (let i = 0; i < k.w; i++) for (let j = 0; j < k.h; j++) used.add((k.c + i) + "," + (k.r + j)) });
  let cells = "";
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!used.has(c + "," + r))
    cells += `<button type="button" class="k fc2-cell${E.chip || E.sel ? " fc2-tgt" : ""}" data-c="${c}" data-r="${r}" style="grid-area:${r + 1}/${c + 1}/span 1/span 1" aria-label="Empty spot, row ${r + 1}, column ${c + 1}"></button>`;
  if (cells) pad.insertAdjacentHTML("beforeend", cells);
  /* b382: the minus badge on a selected key that can go to More keys, and the one question before it goes */
  if (E.ask && !(sel && sel.id === E.ask)) E.ask = null;
  if (sel && !required(E.keys, sel.id))
    pad.insertAdjacentHTML("beforeend", `<button type="button" class="fc2-rmb" style="grid-area:${sel.r + 1}/${sel.c + sel.w}/span 1/span 1" aria-label="Remove ${ESC(x.nameOf(sel.id))}" aria-expanded="${E.ask === sel.id}"><i></i></button>`);
  const rt = root(), old = rt.querySelector(".fc2-rmq"); if (old) old.remove();
  if (E.ask) {
    const q = document.createElement("div"); q.className = "fc2-rmq"; q.setAttribute("role", "alertdialog"); q.setAttribute("aria-label", "Remove this key?");
    q.innerHTML = `<span>Remove this key?</span><button type="button" class="fc2-rmk">Keep</button><button type="button" class="fc2-rmy">Remove</button>`;
    rt.appendChild(q);
    const kb = pad.querySelector(`.fc2-key[data-id="${E.ask}"]`), rr = rt.getBoundingClientRect();
    if (kb) { const b = kb.getBoundingClientRect(), qw = q.offsetWidth, qh = q.offsetHeight;
      q.style.left = Math.max(0, Math.min(rr.width - qw, b.left + b.width / 2 - rr.left - qw / 2)) + "px";
      q.style.top = Math.max(0, b.top - rr.top - qh - 10) + "px" }
  }
}

/* ---------- pointer on the pad (ui.js routes here while editing) ---------- */
function cellAt(pad, x, y) {
  const b = pad.getBoundingClientRect(), cs = getComputedStyle(pad), gap = parseFloat(cs.columnGap) || 6, rg = parseFloat(cs.rowGap) || 6;
  const cw = (b.width - gap * (N - 1)) / N, rh = (b.height - rg * (N - 1)) / N;
  if (x < b.left - 4 || x > b.right + 4 || y < b.top - 4 || y > b.bottom + 4) return null;
  return { c: Math.max(0, Math.min(N - 1, Math.floor((x - b.left + gap / 2) / (cw + gap)))), r: Math.max(0, Math.min(N - 1, Math.floor((y - b.top + rg / 2) / (rh + rg)))) };
}
function down(e) {
  if (!E.on) return false;
  /* panel buttons act on finger up (like the keys), so a tap always counts; the click after it is dropped */
  const btn = e.target.closest(".fc2-edit button,.fc2-rmb,.fc2-rmq button");
  if (E.ask && !e.target.closest(".fc2-rmq,.fc2-rmb")) { E.ask = null; const q = root().querySelector(".fc2-rmq"); if (q) q.remove() }
  if (btn) { E.b = { btn, x: e.clientX, y: e.clientY, pid: e.pointerId }; return true }
  const key = e.target.closest(".fc2-pad .fc2-key"), cell = e.target.closest(".fc2-pad .fc2-cell");
  if (!key && !cell) return false;
  e.preventDefault();
  const pad = root().querySelector(".fc2-pc .fc2-pad");
  const d = { key, cell, id: key && key.dataset.id, x: e.clientX, y: e.clientY, moved: false, pid: e.pointerId };
  if (key) { const k = E.keys.find(q => q.id === d.id), at = cellAt(pad, e.clientX, e.clientY); d.gc = at && k ? Math.max(0, Math.min(k.w - 1, at.c - k.c)) : 0; d.gr = at && k ? Math.max(0, Math.min(k.h - 1, at.r - k.r)) : 0 }
  try { (key || cell).setPointerCapture(e.pointerId) } catch (x) {}
  E.d = d;
  return true;
}
function move2(e) {
  if (E.b && E.b.pid === e.pointerId) { if (Math.hypot(e.clientX - E.b.x, e.clientY - E.b.y) > 10) E.b = null; return true }
  const d = E.d; if (!E.on || !d || d.pid !== e.pointerId) return false;
  const dx = e.clientX - d.x, dy = e.clientY - d.y;
  if (!d.moved && Math.hypot(dx, dy) > 8 && d.key) { d.moved = true; d.key.classList.add("fc2-drag"); hap("light") }
  if (d.moved) d.key.style.transform = `translate(${dx}px,${dy}px)`;
  return true;
}
function up(e, cancel) {
  if (E.b && E.b.pid === e.pointerId) {
    const b = E.b.btn; E.b = null;
    if (!cancel && b.isConnected) { const r = b.getBoundingClientRect(); if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { const x = X(); if (x) x.S.eatClick = true; hap("light"); act(b) } }
    return true;
  }
  const d = E.d; if (!E.on || !d || d.pid !== e.pointerId) return false;
  E.d = null;
  const pad = root().querySelector(".fc2-pc .fc2-pad");
  if (cancel) { if (d.key) { d.key.style.transform = ""; d.key.classList.remove("fc2-drag") } return true }
  if (d.moved) {
    const at = cellAt(pad, e.clientX, e.clientY);
    d.key.style.transform = ""; d.key.classList.remove("fc2-drag");
    if (!at) { E.msg = "Drop it on the keypad."; draw(); return true }
    E.sel = d.id;
    if (setKeys(drop(E.keys, d.id, at.c, at.r, d.gc, d.gr), "")) hap("light");
    return true;
  }
  /* a tap */
  const k = d.key ? E.keys.find(q => q.id === d.id) : null, c = d.cell ? +d.cell.dataset.c : k.c, r = d.cell ? +d.cell.dataset.r : k.r;
  if (E.chip) {
    const act = E.chip; E.chip = null;
    if (setKeys(place(E.keys, act, d.cell ? c : k.c, d.cell ? r : k.r), "")) { E.sel = act; hap("light"); draw() }
    return true;
  }
  if (d.cell) {
    if (E.sel) { if (setKeys(move(E.keys, E.sel, c, r), "")) hap("light"); }
    else { E.msg = "Pick a key or a chip first."; draw() }
    return true;
  }
  hap("light");
  E.sel = E.sel === d.id ? null : d.id; E.picker = false; draw();
  return true;
}
/* clicks inside the panel (buttons): v266 gives their one haptic */
function click(e) {
  if (!E.on) return false;
  const t = e.target;
  if (t.closest(".fc2-pad .fc2-key,.fc2-pad .fc2-cell")) {
    if (e.detail === 0) { /* keyboard: Enter on a key selects it, on a cell moves the selected key there */
      const k = t.closest(".fc2-key"), c = t.closest(".fc2-cell");
      if (k) { E.sel = E.sel === k.dataset.id ? null : k.dataset.id; draw() } else if (c && E.sel) setKeys(move(E.keys, E.sel, +c.dataset.c, +c.dataset.r), "");
    }
    return true;
  }
  const rm = t.closest(".fc2-rmb,.fc2-rmq button");
  if (rm) { if (e.detail === 0) act(rm); return true }
  const p = panel(); if (!p || !p.contains(t)) return false;
  if (e.detail === 0 && t.closest("button")) act(t.closest("button"));   /* keyboard; taps act on finger up */
  return true;
}
function act(t) {
  if (!E.on) return false;
  if (t.closest(".fc2-edone")) { close(true); return true }
  if (t.closest(".fc2-erst")) {
    if (!E.rst) { E.rst = 1; E.msg = "Tap Reset all? to put every key back."; clearTimeout(E.rstT); E.rstT = setTimeout(() => { E.rst = 0; if (E.on) draw() }, 4000); draw(); return true }
    E.rst = 0; clearTimeout(E.rstT); E.keys = deflt(); E.dirty = true; E.sel = null; E.chip = null; E.picker = false; E.msg = "Every key is back in its place."; draw(); return true;
  }
  const sz = t.closest(".fc2-seg>button");
  if (sz && E.sel) { setKeys(resize(E.keys, E.sel, +sz.dataset.w, +sz.dataset.h), ""); return true }
  if (t.closest(".fc2-e2")) { E.picker = !E.picker; E.chip = null; draw(); return true }
  if (t.closest(".fc2-rmb") && E.sel) { E.ask = E.ask === E.sel ? null : E.sel; E.picker = false; draw(); return true }
  if (t.closest(".fc2-rmk")) { E.ask = null; draw(); return true }
  if (t.closest(".fc2-rmy") && E.ask) { const id = E.ask; E.ask = null; if (setKeys(remove(E.keys, id), label(id) + " went to More keys.")) E.sel = null; draw(); return true }
  const ch = t.closest(".fc2-chip2");
  if (ch) {
    const a = ch.dataset.act;
    if (E.picker && E.sel) { if (setKeys(setSecond(E.keys, E.sel, a || null), "")) { E.picker = false; draw() } return true }
    E.chip = E.chip === a ? null : a; E.sel = null; draw(); return true;
  }
  return true;
}
W.FC2Edit = { open, close, on: () => E.on, down, move: move2, up, click, hintSeen() { try { return localStorage.getItem(HINTK) === "1" } catch (e) { return true } },
  _E: E };
})();
