/* calc/core.js — Field calc core (b363, b364). No DOM.
   A line is a list of string tokens with a cursor index between them. Keys edit the tokens under fixed guards; a
   recursive-descent parser turns tokens into a tree; the tree is worked out in plain JS numbers (math.js only for
   units) and can be written out as a fully bracketed math.js expression. Nothing the engine says reaches the caller:
   only the MESSAGES list does. API and token format: docs/FIELD_CALC_API.md. Tests: node tools/calcspec.mjs.
   b364: ← → (2nd of ( and )), ghost closing brackets, equation lines with slots, a graph instance with the variable x. */
(function (root) {
"use strict";

/* ---------- fixed text ---------- */
const MSG = { unfinished: "Unfinished", div0: "Divided by zero", noreal: "No real answer", range: "Outside −1 to 1",
  undef: "Not defined", big: "Too big to show", units: "Units don't match", read: "Can't read that", fill: "Fill in every value" };
const MESSAGES = Object.values(MSG);
const KEY = "tol_fc2", DEGKEY = "tol_fcdeg284", OLD276 = "tol_fc276", OLD64 = "tol_fc64";
const HIST_MAX = 500, LINE_MAX = 300;

/* ---------- units ---------- */
const UNITS = [["Length", ["mm", "cm", "m", "km", "in", "ft"]], ["Force", ["N", "kN", "lbf"]],
  ["Pressure", ["Pa", "kPa", "MPa", "bar", "psi"]], ["Energy", ["J", "kJ", "kWh", "BTU"]], ["Power", ["W", "kW", "hp"]],
  ["Speed", ["m/s", "km/h", "mi/h", "kn"]], ["Mass", ["g", "kg", "lb"]], ["Torque", ["N·m", "lbf·ft"]],
  ["Temp.", ["°C", "°F", "K"]]];
// unit id -> math.js unit text (powers as ^n); kn has no math.js unit, so it is m/s times a factor
const UDEF = { mm: "mm", cm: "cm", m: "m", km: "km", in: "inch", ft: "ft", mi: "mi", N: "N", kN: "kN", lbf: "lbf",
  Pa: "Pa", kPa: "kPa", MPa: "MPa", GPa: "GPa", bar: "bar", psi: "psi", J: "J", kJ: "kJ", kWh: "kWh", BTU: "BTU",
  W: "W", kW: "kW", hp: "hp", "m/s": "m s^-1", "km/h": "km h^-1", "mi/h": "mi h^-1", kn: "m s^-1", g: "g", kg: "kg",
  lb: "lb", "N·m": "N m", "lbf·ft": "lbf ft", "°C": "degC", "°F": "degF", K: "K", s: "s", min: "minute", h: "h",
  L: "L", mL: "mL", gal: "gal" };
const UFAC = { kn: 1852 / 3600 };
const UREV = { inch: "in", degC: "°C", degF: "°F", minute: "min" };
const MERGE = { "m|s": "m/s", "km|h": "km/h", "mi|h": "mi/h" }, MERGE_MUL = { "N|m": "N·m", "lbf|ft": "lbf·ft" };
const FAMILIES = [{ base: "Pa", ids: [["GPa", 1e9], ["MPa", 1e6], ["kPa", 1e3], ["Pa", 1]] },
  { base: "N", ids: [["kN", 1e3], ["N", 1]] }, { base: "W", ids: [["kW", 1e3], ["W", 1]] }];

/* ---------- tokens ---------- */
const FN_TEXT = { sin: "sin(", cos: "cos(", tan: "tan(", asin: "sin⁻¹(", acos: "cos⁻¹(", atan: "tan⁻¹(", ln: "ln(",
  log: "log(", sqrt: "√(", cbrt: "∛(", exp: "e^(", p10: "10^(", abs: "abs(" };
const POST_TEXT = { "p:2": "²", "p:3": "³", "p:-1": "⁻¹", "p:!": "!", "p:%": "%", "p:deg": "°" };
const OP_TEXT = { "+": "+", "-": "−", "*": "×", "/": "÷", "^": "^" };
const TRIG = { sin: 1, cos: 1, tan: 1, asin: 1, acos: 1, atan: 1 };
const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };

const isDigit = t => t != null && t.length === 1 && t >= "0" && t <= "9";
const isNumTok = t => isDigit(t) || t === ".";
const isOp = t => t === "+" || t === "-" || t === "*" || t === "/" || t === "^";
const isFn = t => t != null && t.startsWith("f:");
const isUnit = t => t != null && t.startsWith("u:");
const isPost = t => t != null && t.startsWith("p:");
const isVal = t => t != null && t.startsWith("v:");
/* l: a solver row's text; q: an equation line's left side ({l, n}): both shown, never worked out */
const isLbl = t => t != null && (t.startsWith("l:") || t.startsWith("q:"));
const isEqLbl = t => t != null && t.startsWith("q:");
/* an equation line's variable: "s:{s,u}" opens a slot, "/s" closes it; what is typed between them is its value */
const isSlot = t => t != null && t.startsWith("s:");
const SLOT_END = "/s";
const isValueEnd = t => t != null && (isNumTok(t) || t === ")" || t === "pi" || t === "e" || t === "ans" ||
  isVal(t) || isPost(t) || isUnit(t) || t === SLOT_END || t === "x");
const startsFactor = t => t != null && (isNumTok(t) || t === "(" || isFn(t) || t === "pi" || t === "e" ||
  t === "ans" || isVal(t) || isSlot(t) || t === "x");
const unitId = t => t.slice(t[2] === "/" ? 3 : 2);
function jsonOf(t) { try { return JSON.parse(t.slice(2)) } catch (e) { return null } }
const slotOf = t => { const o = jsonOf(t); return o && typeof o.s === "string" ? o : null };
const eqLblOf = t => { const o = jsonOf(t); return o && typeof o.l === "string" ? o : null };
function validTok(t) {
  if (typeof t !== "string") return false;
  if (isNumTok(t) || isOp(t) || ["(", ")", "pi", "e", "ans", "ee", "to", SLOT_END, "x"].includes(t) || t.startsWith("l:")) return true;
  if (isSlot(t)) return !!slotOf(t);
  if (isEqLbl(t)) return !!eqLblOf(t);
  if (isFn(t)) return t.slice(2) in FN_TEXT;
  if (isPost(t)) return t in POST_TEXT;
  if (isUnit(t)) return unitId(t) in UDEF;
  if (isVal(t)) return !!valOfTok(t);
  return false;
}
function valOfTok(t) { try { const o = JSON.parse(t.slice(2)); return validVal(o) ? o : null } catch (e) { return null } }
function validVal(v) {
  return !!v && typeof v.n === "number" && isFinite(v.n) &&
    (v.u == null || (Array.isArray(v.u) && v.u.every(p => Array.isArray(p) && p[0] in UDEF && typeof p[1] === "number")));
}
const valTok = (v, s) => "v:" + JSON.stringify({ n: v.n, u: v.u || null, s });

/* exponent context at cursor c: the tokens before c are ee [−] digits* */
function expCtx(t, c) {
  let j = c; while (j > 0 && isDigit(t[j - 1])) j--;
  const nd = c - j; let sign = false;
  if (j > 0 && t[j - 1] === "-" && t[j - 2] === "ee") { sign = true; j-- }
  return j > 0 && t[j - 1] === "ee" ? { nd, sign } : null;
}
function runBounds(t, c) {
  let s = c, e = c;
  while (s > 0 && isNumTok(t[s - 1])) s--;
  while (e < t.length && isNumTok(t[e])) e++;
  return [s, e];
}
const opensIn = (t, a, b) => t.slice(a, b).reduce((n, x) => n + (x === "(" || isFn(x) ? 1 : x === ")" ? -1 : 0), 0);
const openCount = (t, c) => opensIn(t, 0, c);
/* the slot the gap c is inside: [open index, close index], or null (gaps o+1 … e are inside) */
function slotSpan(t, c) {
  for (let j = c - 1; j >= 0; j--) {
    if (t[j] === SLOT_END) return null;
    if (isSlot(t[j])) { const e = t.indexOf(SLOT_END, j); return e >= c ? [j, e] : null }
  }
  return null;
}
const hasSlots = t => t.some(isSlot);
function slotSpans(t) { const out = []; t.forEach((x, i) => { if (isSlot(x)) out.push([i, t.indexOf(SLOT_END, i)]) }); return out }
/* where the cursor may stand: anywhere on a plain line; only inside slots on an equation line */
function gapsOf(t) {
  if (!hasSlots(t)) return null;
  const g = []; slotSpans(t).forEach(([o, e]) => { for (let i = o + 1; i <= e; i++) g.push(i) });
  return g;
}
function snapGap(t, c) {
  c = Math.max(0, Math.min(t.length, c));
  const g = gapsOf(t);
  if (!g || !g.length) return Math.max(0, Math.min(t.length, c));
  let best = g[0]; for (const x of g) if (Math.abs(x - c) < Math.abs(best - c)) best = x;
  return best;
}
/* brackets still open where the cursor is (inside its slot on an equation line) */
function openHere(t, c) { const sp = slotSpan(t, c); return sp ? opensIn(t, sp[0] + 1, c) : openCount(t, c) }
/* the line with every open bracket closed (each slot on its own) */
function closedLine(t) {
  if (!hasSlots(t)) { const n = openCount(t, t.length); return n > 0 ? t.concat(Array(n).fill(")")) : t.slice() }
  const out = [];
  for (let i = 0; i < t.length; i++) {
    if (t[i] === SLOT_END) { let n = 0; for (let j = out.length - 1; j >= 0 && !isSlot(out[j]); j--) n += out[j] === "(" || isFn(out[j]) ? 1 : out[j] === ")" ? -1 : 0; for (; n > 0; n--) out.push(")") }
    out.push(t[i]);
  }
  return out;
}

/* ---------- number display ---------- */
const sup = n => String(n).split("").map(ch => SUP[ch]).join("");
function roundDigits(d, n) {
  const a = d.slice(0, n).split("").map(Number);
  if (+d[n] >= 5) {
    let i = n - 1; while (i >= 0 && a[i] === 9) { a[i] = 0; i-- }
    if (i < 0) return { d: "1" + "0".repeat(n - 1), carry: 1 };
    a[i]++;
  }
  return { d: a.join(""), carry: 0 };
}
function placePoint(d, e) {
  const int = e >= 0 ? d.slice(0, e + 1).padEnd(e + 1, "0") : "0";
  const frac = (e >= 0 ? d.slice(e + 1) : "0".repeat(-e - 1) + d).replace(/0+$/, "");
  return frac ? int + "." + frac : int;
}
function sciText(d, e) {
  const r = roundDigits(d, 4);
  return (r.d[0] + "." + r.d.slice(1)).replace(/\.?0+$/, "") + " × 10" + sup(e + r.carry);
}
// 4 significant figures (never fewer than the whole-number digits), half up from the 12-digit decimal form;
// whole numbers in full up to 10 digits; beyond that and below 0.001, a × 10ⁿ
function fmtNum(x) {
  if (x === 0) return "0";
  const sign = x < 0 ? "−" : "";
  const [m, ex] = Math.abs(x).toExponential(11).split("e");
  const d = m.replace(".", ""), e = +ex;
  if (e >= 0 && e <= 9 && /^0*$/.test(d.slice(e + 1))) return sign + d.slice(0, e + 1);
  if (e >= 10 || e < -3) return sign + sciText(d, e);
  const r = roundDigits(d, Math.max(4, e + 1));
  if (e + r.carry >= 10) return sign + sciText(d, e);
  return sign + placePoint(r.d, e + r.carry);
}
function fullNum(x) { // 12 significant digits, plain ASCII for Copy
  if (x === 0) return "0";
  const r = Number(x.toPrecision(12)), a = Math.abs(r);
  return (a >= 1e15 || a < 1e-6 ? r.toExponential() : String(r)).replace("e+", "e");
}

/* ---------- unit helpers ---------- */
function mjTerms(parts) { // [[mathjsName, power]]
  const out = [];
  for (const [id, p] of parts) for (const term of UDEF[id].split(" ")) {
    const [name, pw] = term.split("^"); out.push([name, (pw ? +pw : 1) * p]);
  }
  return out;
}
const mjStr = parts => mjTerms(parts).map(([n, p]) => p === 1 ? n : n + "^" + p).join(" ");
const unitFactor = parts => parts.reduce((f, [id, p]) => f * Math.pow(UFAC[id] || 1, p), 1);
function partsText(parts) {
  const word = ([id, p]) => id + (Math.abs(p) === 1 ? "" : sup(Math.abs(p)));
  const num = parts.filter(p => p[1] > 0).map(word), den = parts.filter(p => p[1] < 0).map(word);
  if (!num.length) return parts.map(([id, p]) => id + sup(p)).join("·");
  if (!den.length) return num.join("·");
  return num.join("·") + "/" + (den.length > 1 ? "(" + den.join("·") + ")" : den[0]);
}
function mergeParts(parts) {
  const out = [];
  for (const p of parts) {
    const q = out[out.length - 1], key = q && q[0] + "|" + p[0];
    if (q && q[1] === 1 && p[1] === -1 && MERGE[key]) out[out.length - 1] = [MERGE[key], 1];
    else if (q && q[1] === 1 && p[1] === 1 && MERGE_MUL[key]) out[out.length - 1] = [MERGE_MUL[key], 1];
    else out.push(p.slice());
  }
  return out;
}
const unitOf = (M, parts) => M.unit(mjStr(parts));
function deriveParts(M, r) {
  const parts = r.units.map(x => { const n = x.prefix.name + x.unit.name; return [UREV[n] || n, x.power] });
  if (parts.length > 1) for (const f of FAMILIES) if (r.equalBase(M.unit(f.base))) {
    const si = Math.abs(r.value), pick = f.ids.find(([, s]) => si >= s) || f.ids[f.ids.length - 1];
    return [[pick[0], 1]];
  }
  return parts.every(p => p[0] in UDEF) ? parts : null;
}

/* ---------- parser: tokens -> tree ---------- */
class CalcError { constructor(code) { this.code = code } }
const fail = code => { throw new CalcError(code) };

function parse(tokens) {
  const t = tokens.filter(x => !isLbl(x));
  if (!t.length) return null;
  let p = 0;
  const peek = () => t[p];
  const missing = () => fail(p >= t.length || t[p] === ")" || isOp(t[p]) || t[p] === "to" || t[p] === SLOT_END ? "unfinished" : "read");
  function unitParts() {
    const parts = [];
    while (isUnit(peek())) {
      const tok = t[p++], per = tok[2] === "/";
      let pow = 1;
      if (peek() === "p:2" || peek() === "p:3" || peek() === "p:-1") pow = +t[p++].slice(2);
      parts.push([unitId(tok), per ? -pow : pow]);
    }
    return parts;
  }
  function atom() {
    const tk = peek();
    if (isNumTok(tk)) {
      let s = ""; while (isNumTok(peek())) s += t[p++];
      if (s === "." || s.split(".").length > 2) fail("read");
      return { k: "num", s: (s[0] === "." ? "0" : "") + s.replace(/\.$/, "") };
    }
    if (tk === "(" || isFn(tk)) {
      p++;
      if (peek() === ")" || p >= t.length) fail("unfinished");
      const a = additive();
      if (peek() === ")") p++;
      return tk === "(" ? { k: "par", a } : { k: "fn", f: tk.slice(2), a };
    }
    if (isSlot(tk)) { // a slot is its own bracket; brackets left open inside it close at its end
      p++;
      if (peek() === SLOT_END) fail("fill");
      const a = additive();
      if (peek() !== SLOT_END) fail(p >= t.length ? "unfinished" : "read");
      p++; return { k: "par", a };
    }
    if (tk === "pi" || tk === "e") { p++; return { k: "const", n: tk } }
    if (tk === "x") { p++; return { k: "var" } }
    if (tk === "ans") { p++; return { k: "ans" } }
    if (isVal(tk)) { p++; return { k: "val", v: valOfTok(tk) } }
    return missing();
  }
  function postfixed() {
    let a = atom();
    for (;;) {
      const tk = peek();
      if (isPost(tk)) { p++; a = { k: "post", p: tk.slice(2), a }; continue }
      if (isUnit(tk)) { a = { k: "unit", a, parts: unitParts() }; continue }
      if (tk === "ee") {
        p++; let e = "";
        if (peek() === "-") { e = "-"; p++ }
        while (isDigit(peek())) e += t[p++];
        if (!/\d/.test(e)) fail("unfinished");
        a = a.k === "num" && !a.e ? { k: "num", s: a.s, e } : { k: "ee", a, e };
        continue;
      }
      return a;
    }
  }
  function power() {
    const a = postfixed();
    if (peek() !== "^") return a;
    p++; return { k: "bin", op: "^", a, b: unary() };
  }
  function unary() {
    if (peek() === "-") { p++; return { k: "neg", a: unary() } }
    if (peek() === "+") { p++; return unary() }
    return power();
  }
  function implicit() {
    let a = unary();
    while (startsFactor(peek())) a = { k: "bin", op: "*", a, b: power(), imp: true };
    return a;
  }
  function term() {
    let a = implicit();
    while (peek() === "*" || peek() === "/") { const op = t[p++]; a = { k: "bin", op, a, b: implicit() } }
    return a;
  }
  function additive() {
    let a = term();
    while (peek() === "+" || peek() === "-") {
      const op = t[p++], b = term();
      a = b.k === "post" && b.p === "%" ? { k: "pct", op, a, b: b.a } : { k: "bin", op, a, b };
    }
    return a;
  }
  let node = additive();
  if (peek() === "to") {
    p++; const parts = unitParts();
    if (!parts.length) fail("unfinished");
    node = { k: "to", a: node, parts };
  }
  if (p < t.length) fail("read");
  return node;
}

/* ---------- evaluator: tree -> number or math.js Unit ---------- */
const isUnitVal = x => typeof x === "object" && x !== null;
function num(x) { if (Number.isNaN(x)) fail("noreal"); if (!isFinite(x)) fail("big"); return x }
function needM(C) { if (!C.M) fail("pending"); return C.M }
function viaM(f) { try { return f() } catch (e) { if (e instanceof CalcError) throw e; return fail("units") } }
const snap = r => Math.abs(r) < 1e-12 ? 0 : r;

function attach(a, parts, C) {
  const M = needM(C), str = mjStr(parts), f = unitFactor(parts);
  return viaM(() => isUnitVal(a) ? M.multiply(a, M.multiply(f, M.unit(str))) : M.unit(a * f, str));
}
function fromVal(v, C) { return v.u ? attach(v.n, v.u, C) : v.n }
function bin(op, a, b, C) {
  if (!isUnitVal(a) && !isUnitVal(b)) {
    if (op === "+") return num(a + b);
    if (op === "-") return num(a - b);
    if (op === "*") return num(a * b);
    if (op === "/") return b === 0 ? fail("div0") : num(a / b);
    if (a === 0 && b < 0) fail("div0");
    if (a < 0 && !Number.isInteger(b)) fail("noreal");
    return num(Math.pow(a, b));
  }
  const M = needM(C);
  if (op === "/" && (b === 0 || (isUnitVal(b) && b.value === 0))) fail("div0");
  if (op === "^" && isUnitVal(b)) fail("units");
  const r = viaM(() => ({ "+": M.add, "-": M.subtract, "*": M.multiply, "/": M.divide, "^": M.pow })[op](a, b));
  return isUnitVal(r) ? r : num(r);
}
function fn(f, a, C) {
  if (isUnitVal(a)) {
    const M = needM(C);
    if (f === "abs") return M.abs(a);
    if ((f === "sqrt" || f === "cbrt") && !(f === "sqrt" && a.value < 0)) return viaM(() => M[f](a));
    return fail(f === "sqrt" ? "noreal" : "units");
  }
  const deg = C.deg, rad = deg ? (a * Math.PI) / 180 : a, out = r => deg ? (r * 180) / Math.PI : r;
  switch (f) {
    case "sin": return snap(Math.sin(rad));
    case "cos": return snap(Math.cos(rad));
    case "tan": return Math.abs(Math.cos(rad)) < 1e-12 ? fail("undef") : snap(Math.tan(rad));
    case "asin": case "acos":
      if (Math.abs(a) > 1 + 1e-12) fail("range");
      return out(Math[f](Math.max(-1, Math.min(1, a))));
    case "atan": return out(Math.atan(a));
    case "ln": case "log": return a < 0 ? fail("noreal") : a === 0 ? fail("undef") : f === "ln" ? Math.log(a) : Math.log10(a);
    case "sqrt": return a < 0 ? fail("noreal") : Math.sqrt(a);
    case "cbrt": return Math.cbrt(a);
    case "exp": return num(Math.exp(a));
    case "p10": return num(Math.pow(10, a));
    default: return Math.abs(a);
  }
}
function post(p, a, C) {
  if (p === "2" || p === "3") return bin("^", a, +p, C);
  if (p === "-1") return bin("/", 1, a, C);
  if (p === "%") return bin("/", a, 100, C);
  if (p === "deg") return C.deg ? a : bin("/", bin("*", a, Math.PI, C), 180, C);
  if (isUnitVal(a) || !Number.isInteger(a) || a < 0 || a > 170) fail("undef");
  let r = 1; for (let i = 2; i <= a; i++) r *= i;
  return r;
}
function ev(n, C) {
  switch (n.k) {
    case "num": return num(Number(n.e ? n.s + "e" + n.e : n.s));
    case "const": return n.n === "pi" ? Math.PI : Math.E;
    case "ans": return C.ans ? fromVal(C.ans, C) : fail("read");
    case "var": return C.vars && typeof C.vars.x === "number" ? C.vars.x : fail("read");
    case "val": return fromVal(n.v, C);
    case "par": return ev(n.a, C);
    case "neg": { const a = ev(n.a, C); return isUnitVal(a) ? needM(C).unaryMinus(a) : -a }
    case "bin": return bin(n.op, ev(n.a, C), ev(n.b, C), C);
    case "pct": { const a = ev(n.a, C); return bin(n.op, a, bin("*", a, bin("/", ev(n.b, C), 100, C), C), C) }
    case "post": return post(n.p, ev(n.a, C), C);
    case "ee": return bin("*", ev(n.a, C), Math.pow(10, Number(n.e)), C);
    case "fn": return fn(n.f, ev(n.a, C), C);
    case "unit": return attach(ev(n.a, C), n.parts, C);
    default: { // to
      const a = ev(n.a, C), M = needM(C);
      if (!isUnitVal(a) || !viaM(() => a.equalBase(unitOf(M, n.parts)))) fail("units");
      return a;
    }
  }
}
// the units the answer should be shown in, when the tree says so (attached, converted, or carried through + − )
function prefParts(n) {
  if (n.k === "unit" || n.k === "to") return n.parts;
  if (n.k === "val") return n.v.u;
  if (n.k === "par" || n.k === "neg" || (n.k === "fn" && n.f === "abs") || n.k === "pct" ||
    (n.k === "bin" && (n.op === "+" || n.op === "-"))) return prefParts(n.a);
  return null;
}
const usesTrig = n => !!n && ((n.k === "fn" && !!TRIG[n.f]) || ["a", "b"].some(k => n[k] && usesTrig(n[k])));
const hasAns = n => !!n && (n.k === "ans" || ["a", "b"].some(k => n[k] && hasAns(n[k])));
function finalize(r, node, C) {
  if (!isUnitVal(r)) return { n: num(r) || 0, u: null };
  const M = C.M, pref = prefParts(node);
  const parts = pref && viaM(() => r.equalBase(unitOf(M, pref))) ? pref : deriveParts(M, r);
  if (!parts) fail("read");
  const n = num(viaM(() => r.toNumber(mjStr(parts))) / unitFactor(parts));
  return { n: n || 0, u: parts };
}

/* ---------- serializer: tree -> fully bracketed math.js text ---------- */
function unitExpr(parts) {
  const terms = mjTerms(parts).map(([n, p]) => p === 1 ? n : `(${n} ^ ${p})`), f = unitFactor(parts);
  return "(" + (f === 1 ? "" : `${f} * `) + terms.join(" * ") + ")";
}
const numLit = x => x < 0 ? `(${x})` : String(x);
const valExpr = v => v.u ? `(${numLit(v.n)} * ${unitExpr(v.u)})` : numLit(v.n);
function serialize(n, deg, ans) {
  const s = x => serialize(x, deg, ans);
  switch (n.k) {
    case "num": return n.e ? n.s + "e" + n.e : n.s;
    case "const": return n.n;
    case "var": return "x";
    case "ans": return ans ? valExpr(ans) : "ans";
    case "val": return valExpr(n.v);
    case "par": return `(${s(n.a)})`;
    case "neg": return `(-${s(n.a)})`;
    case "bin": return `(${s(n.a)} ${n.op} ${s(n.b)})`;
    case "pct": return `(${s(n.a)} ${n.op} (${s(n.a)} * (${s(n.b)} / 100)))`;
    case "post": {
      const a = s(n.a);
      if (n.p === "2" || n.p === "3") return `(${a} ^ ${n.p})`;
      if (n.p === "-1") return `(1 / ${a})`;
      if (n.p === "%") return `(${a} / 100)`;
      if (n.p === "deg") return deg ? a : `((${a} * pi) / 180)`;
      return `factorial(${a})`;
    }
    case "ee": return `(${s(n.a)} * (10 ^ ${n.e}))`;
    case "fn": {
      const a = s(n.a);
      if (TRIG[n.f] && n.f.length === 3) return deg ? `${n.f}((${a} * pi) / 180)` : `${n.f}(${a})`;
      if (TRIG[n.f]) return deg ? `((${n.f}(${a}) * 180) / pi)` : `${n.f}(${a})`;
      if (n.f === "ln") return `log(${a})`;
      if (n.f === "log") return `log10(${a})`;
      if (n.f === "p10") return `(10 ^ ${a})`;
      return `${n.f}(${a})`;
    }
    case "unit": return `(${s(n.a)} * ${unitExpr(n.parts)})`;
    default: return `${s(n.a)} to ${unitExpr(n.parts)}`;
  }
}

/* ---------- work a line out ---------- */
let MATH = null;
function engineCode(e) { return /unit/i.test(String(e && e.message)) ? "units" : "read" }
function work(tokens, ctx) {
  const C = { deg: !!ctx.deg, ans: ctx.ans || null, M: ctx.M === undefined ? MATH : ctx.M, vars: ctx.vars || null };
  if (tokens.some((x, i) => isSlot(x) && tokens[i + 1] === SLOT_END)) return { code: "fill" };
  try {
    const node = parse(tokens);
    if (!node) return { code: "empty" };
    const v = finalize(ev(node, C), node, C);
    return { v, trig: usesTrig(node), ser: serialize(node, C.deg, C.ans) };
  } catch (e) { return { code: e instanceof CalcError ? e.code : engineCode(e) } }
}
const fmtVal = v => fmtNum(v.n) + (v.u ? " " + partsText(v.u) : "");
const fullVal = v => fullNum(v.n) + (v.u ? " " + partsText(v.u) : "");
const isBare = t => t.length > 0 && t.some(isDigit) && t.every((x, i) => isNumTok(x) || (i === 0 && x === "-"));

/* ---------- text shown for tokens ---------- */
function tokText(all, i) {
  const t = all[i], prev = all[i - 1];
  if (isDigit(t) || t === ".") return t;
  if (isOp(t)) return OP_TEXT[t];
  if (isFn(t)) return FN_TEXT[t.slice(2)];
  if (isPost(t)) return POST_TEXT[t];
  if (isUnit(t)) return (t[2] === "/" ? "/" : isUnit(prev) || (isPost(prev) && isUnit(all[i - 2])) ? "·" : "") + unitId(t);
  if (isVal(t)) return valOfTok(t).s || fmtVal(valOfTok(t));
  if (isEqLbl(t)) return eqLblOf(t).l + " =";
  if (isLbl(t)) return t.slice(2);
  if (isSlot(t)) return slotOf(t).s;
  return { "(": "(", ")": ")", pi: "π", e: "e", ans: "Ans", ee: "×10^", to: "→", [SLOT_END]: "", x: "x" }[t];
}
function tokKind(t, all, i) {
  if ((isDigit(t) || t === "-") && expCtx(all, i + 1)) return "exp";
  if (isNumTok(t)) return "num";
  if (isOp(t)) return "op";
  if (isFn(t)) return "fn";
  if (isPost(t)) return isUnit(all[i - 1]) ? "unit" : "post";
  if (isUnit(t)) return "unit";
  if (isVal(t)) return "value";
  if (isLbl(t)) return "label";
  if (isSlot(t)) return "slot";
  return { "(": "paren", ")": "paren", pi: "const", e: "const", ans: "ans", ee: "ee", to: "to", [SLOT_END]: "slotend", x: "var" }[t];
}
// a slot's value is shown in brackets when it is more than one term (2+3, −5, 2×10^3)
function needsBr(t) {
  let d = 0;
  for (const x of t) { if (x === "(" || isFn(x)) d++; else if (x === ")") d--; else if (d <= 0 && (isOp(x) || x === "ee")) return true }
  return false;
}
/* b398: a number typed straight after a unit (or its ², ³) or after Ans multiplies it: the × is shown */
function afterUnitOrAns(t, i) { const p = t[i - 1]; return p === "ans" || isUnit(p) || (isPost(p) && isUnit(t[i - 2])) }
function lineText(t) {
  if (hasSlots(t)) { // an equation line: σ = P÷A; a filled slot shows its value, bracketed when it is more than one value
    let out = "", i = 0;
    while (i < t.length) {
      const x = t[i];
      if (isEqLbl(x)) { out += eqLblOf(x).l + " = "; i++; continue }
      if (isSlot(x)) {
        const e = t.indexOf(SLOT_END, i), inner = t.slice(i + 1, e < 0 ? t.length : e);
        const s = inner.length ? lineText(inner) : slotOf(x).s;
        out += inner.length && needsBr(inner) ? "(" + s + ")" : s; i = e < 0 ? t.length : e + 1; continue;
      }
      out += tokText(t, i); i++;
    }
    return out.trim();
  }
  return t.map((x, i) => {
    const s = tokText(t, i);
    const prev = t[i - 1];
    if (x === "to") return " → ";
    if (isUnit(x) && !isUnit(prev) && prev !== "to" && !(isPost(prev) && isUnit(t[i - 2]))) return " " + s;
    if ((isVal(x) && isValueEnd(prev)) || (isNumTok(x) && isVal(prev))) return "×" + s; // 7 next to 0.3333 never reads 70.3333
    if (isNumTok(x) && !isNumTok(prev) && afterUnitOrAns(t, i)) return "×" + s;        // b398: 98.79 N·m×150, Ans×3 (it multiplies)
    if (isEqLbl(x)) return s + " ";
    return s;
  }).join("").trim();
}

/* ---------- text in (keyboard and paste) ---------- */
const FN_WORDS = { arcsin: "asin", arccos: "acos", arctan: "atan", asin: "asin", acos: "acos", atan: "atan",
  sin: "sin", cos: "cos", tan: "tan", ln: "ln", log: "log", log10: "log", sqrt: "sqrt", cbrt: "cbrt", exp: "exp", abs: "abs" };
const UNIT_WORDS = (() => {
  const w = {};
  for (const id of Object.keys(UDEF)) if (!/[/·]/.test(id)) w[id] = [[id, 1]];
  Object.assign(w, { inch: [["in", 1]], degC: [["°C", 1]], degF: [["°F", 1]], mph: [["mi", 1], ["h", -1]],
    kph: [["km", 1], ["h", -1]], knot: [["kn", 1]], knots: [["kn", 1]], kts: [["kn", 1]], Nm: [["N", 1], ["m", 1]],
    lbs: [["lb", 1]], sec: [["s", 1]], hr: [["h", 1]], ml: [["mL", 1]] });
  return w;
})();
const UNIT_KEYS = Object.keys(UNIT_WORDS).sort((a, b) => b.length - a.length);
const KEY_OF_CHAR = { "+": "add", "-": "sub", "*": "mul", "/": "div", "^": "pow", "(": "lp", "[": "lp", "{": "lp",
  ")": "rp", "]": "rp", "}": "rp", ".": "dot", "²": "sq", "³": "cube", "!": "fact", "%": "pct", "π": "pi", "=": "eq",
  "\n": "eq", "\r": "eq", "·": "mul" };

function unitAt(s, i) {
  for (const w of UNIT_KEYS) if (s.startsWith(w, i) && !/[A-Za-zµ]/.test(s[i + w.length] || "")) return w;
  return null;
}
function readPower(s, i) { // after a unit: ², ³, ⁻¹, ^n, ^-n
  const m = /^(²|³|⁻¹|\^\((-?[1-3])\)|\^(-?[1-3]))/.exec(s.slice(i));
  if (!m) return { p: 1, i };
  return { p: m[1] === "²" ? 2 : m[1] === "³" ? 3 : m[1] === "⁻¹" ? -1 : +(m[2] || m[3]), i: i + m[0].length };
}
function readUnits(s, i) { // returns {parts, i} or null
  const parts = []; let per = false;
  for (;;) {
    const w = unitAt(s, i);
    if (!w) return null;
    i += w.length;
    const pw = readPower(s, i); i = pw.i;
    UNIT_WORDS[w].forEach(([id, p], k) => parts.push([id, p * (k === 0 ? pw.p : 1) * (per ? -1 : 1)]));
    per = false;
    const nx = s[i];
    if (nx === "/" && unitAt(s, i + 1)) { per = true; i++; continue }
    if ((nx === "·" || nx === "*") && unitAt(s, i + 1)) { i++; continue }
    if (nx === " " && unitAt(s, i + 1) && !/^(to|in)\b/.test(s.slice(i + 1))) { i++; continue }
    if (/\d/.test(nx || "")) return null; // "5 mm2" is not mm²
    return { parts: mergeParts(parts), i };
  }
}
function normalizeText(str) {
  let s = String(str).replace(/[−–—]/g, "-").replace(/×/g, "*").replace(/÷/g, "/")
    .replace(/ /g, " ").replace(/[$€£]/g, "").replace(/sin⁻¹/g, "asin").replace(/cos⁻¹/g, "acos").replace(/tan⁻¹/g, "atan");
  s = s.replace(/(?<![\d.])\d{1,3}(?:,\d{3})+(?![\d,])/g, m => m.replace(/,/g, ""));
  return s.includes(",") || s.length > 500 ? null : s;
}
// text -> list of actions: {k:keyId} | {unit:[id,p]} | {to:1} | {deg:1}; null when any part can't be read
function textActions(str, afterValue, withX) {
  const s = normalizeText(str);
  if (s == null) return null;
  const out = []; let i = 0, valueBefore = !!afterValue;
  const push = (a, v) => { out.push(a); valueBefore = v };
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\n" || ch === "\r") { push({ k: "eq" }, false); i++; continue }
    if (/\s/.test(ch)) { i++; continue }
    if (/\d/.test(ch)) { push({ k: "d" + ch }, true); i++; continue }
    if ((ch === "e" || ch === "E") && /[\d.]/.test(s[i - 1] || "") && /^[eE][+-]?\d/.test(s.slice(i))) {
      push({ k: "ee" }, false); i++;
      if (s[i] === "+") i++; else if (s[i] === "-") { push({ k: "sub" }, false); i++ }
      continue;
    }
    if (ch === "√" || ch === "∛") { push({ k: ch === "√" ? "sqrt" : "cbrt" }, false); i += s[i + 1] === "(" ? 2 : 1; continue }
    if (s.startsWith("⁻¹", i)) { push({ k: "inv" }, true); i += 2; continue }
    if (ch === "→") { push({ to: 1 }, false); i++; continue }
    if (ch === "°" && !/[CF]/.test(s[i + 1] || "")) { push({ deg: 1 }, true); i++; continue }
    if (ch in KEY_OF_CHAR) { const k = KEY_OF_CHAR[ch]; push({ k }, k === "rp" || k === "dot" || ["sq", "cube", "fact", "pct", "pi"].includes(k)); i++; continue }
    const word = (/^[A-Za-zµ°]+/.exec(s.slice(i)) || [""])[0];
    if (!word) return null;
    if (valueBefore && (word === "to" || (word === "in" && /^in\s+\S/.test(s.slice(i)) && unitAt(s, s.slice(i + 2).search(/\S/) + i + 2)))) {
      push({ to: 1 }, false); i += 2; continue;
    }
    const last = out[out.length - 1];
    if (valueBefore || (last && last.to)) {
      const u = readUnits(s, i);
      if (u) { u.parts.forEach(p => out.push({ unit: p })); valueBefore = true; i = u.i; continue }
    }
    const lw = word.toLowerCase();
    if (lw in FN_WORDS) { push({ k: FN_WORDS[lw] }, false); i += word.length; if (s[i] === "(") i++; continue }
    if (lw === "pi" || lw === "ans" || word === "e") { push({ k: lw === "pi" ? "pi" : lw === "ans" ? "ans" : "e" }, true); i += word.length; continue }
    if (withX && word === "x") { push({ k: "x" }, true); i++; continue }
    return null;
  }
  return out;
}

/* ---------- key data ---------- */
const DIGITS = {}; for (let d = 0; d <= 9; d++) DIGITS["d" + d] = String(d);
const KEYTOK = Object.assign({ add: "+", sub: "-", mul: "*", div: "/", pow: "^", lp: "(", rp: ")", dot: ".", pi: "pi",
  e: "e", ans: "ans", ee: "ee", sq: "p:2", cube: "p:3", inv: "p:-1", fact: "p:!", pct: "p:%", x: "x" }, DIGITS);
for (const f of Object.keys(FN_TEXT)) KEYTOK[f] = "f:" + f;
const SECOND = { sin: "asin", cos: "acos", tan: "atan", sq: "cube", sqrt: "cbrt", ln: "exp", log: "p10", ee: "fact", pct: "abs",
  lp: "left", rp: "right" };
const MOVE = { left: -1, right: 1 };   // ← → move the cursor; as 2nd functions they keep 2nd armed
const KEY_IDS = Object.keys(KEYTOK).concat(["second", "del", "eq", "clearUnits", "left", "right"]);
const RESULT_ANS = new Set(["add", "sub", "mul", "div", "pow", "sq", "cube", "inv", "pct", "fact", "ee"]);
const EMPTY_ANS = new Set(["add", "mul", "div", "pow", "sq", "cube", "inv", "fact", "ee"]);

/* ---------- editing a line {t, c} (pure apart from the line) ---------- */
function insert(L, ...toks) {
  if (L.t.length + toks.length > LINE_MAX) return false;
  L.t.splice(L.c, 0, ...toks); L.c += toks.length; return true;
}
function trimZero(L) {
  const [s, e] = runBounds(L.t, L.c);
  if (e - s > 1 && L.t[s] === "0" && isDigit(L.t[s + 1])) { L.t.splice(s, 1); if (L.c > s) L.c-- }
}
function binOp(L, op) {
  const t = L.t, c = L.c;
  if (isValueEnd(t[c - 1])) {
    if (isOp(t[c])) { t[c] = op; L.c = c + 1; return true }
    return insert(L, op);
  }
  let j = c; while (j > 0 && isOp(t[j - 1])) j--;
  if (j === c || !isValueEnd(t[j - 1])) return false;
  t.splice(j, c - j, op); L.c = j + 1; return true;
}
function minus(L) {
  const t = L.t, c = L.c, prev = t[c - 1], ex = expCtx(t, c);
  if (ex && ex.nd === 0) {
    if (ex.sign) { t.splice(c - 1, 1); L.c-- ; return true }
    return insert(L, "-");
  }
  if (isValueEnd(prev)) {
    if (isOp(t[c])) { t[c] = "-"; L.c = c + 1; return true }
    return insert(L, "-");
  }
  if (prev === "-") {
    if (isValueEnd(t[c - 2])) return insert(L, "-");
    t.splice(c - 1, 1); L.c--; return true;
  }
  if (prev === "+") { t[c - 1] = "-"; return true }
  if (prev === "to" || isLbl(prev)) return false;
  return insert(L, "-");
}
function typeKey(L, k, ans) {
  const t = L.t, c = L.c, prev = t[c - 1], ex = expCtx(t, c), emptyExp = !!ex && ex.nd === 0;
  if (k in DIGITS) { if (!insert(L, DIGITS[k])) return false; trimZero(L); return true }
  switch (k) {
    case "dot": {
      if (ex) return false;
      const [s, e] = runBounds(t, c);
      if (t.slice(s, e).includes(".")) return false;
      return isDigit(prev) ? insert(L, ".") : insert(L, "0", ".");
    }
    case "add": case "mul": case "div": case "pow": return binOp(L, KEYTOK[k]);
    case "sub": return minus(L);
    case "rp": return isValueEnd(prev) && openHere(t, c) > 0 ? insert(L, ")") : false;
    case "ans": return !emptyExp && !!ans && insert(L, "ans");
    case "ee":
      return !ex && (isDigit(prev) || prev === "." || prev === ")" || prev === "pi" || prev === "e" || prev === "ans" || isVal(prev)) &&
        insert(L, "ee");
    case "sq": case "cube": case "inv": case "fact": case "pct": return isValueEnd(prev) && insert(L, KEYTOK[k]);
    default: return !emptyExp && insert(L, KEYTOK[k]); // ( functions π e
  }
}
function needsWrap(n) { return n.k === "pct" || (n.k === "bin" && !n.imp) || (n.k === "neg" && needsWrap(n.a)) }

/* ---------- an equation as a line: EQX-style {n, l, r, rk, e} -> tokens with one slot per variable ----------
   e is the solver's math text (rk names, pi, sqrt exp log(=ln) sin cos tan asin acos atan abs, + - * / ^ ( )).
   null when anything in it can't be set as keys; the caller then keeps the old way for that equation. */
const EQ_FN = { sqrt: "sqrt", exp: "exp", log: "ln", ln: "ln", sin: "sin", cos: "cos", tan: "tan", asin: "asin", acos: "acos",
  atan: "atan", abs: "abs", cbrt: "cbrt" };
function eqTokens(q, hints) {
  if (!q || typeof q.e !== "string" || typeof q.l !== "string" || !Array.isArray(q.r)) return null;
  const rk = Array.isArray(q.rk) && q.rk.length === q.r.length ? q.rk : q.r, src = q.e, out = ["q:" + JSON.stringify(Object.assign({ l: q.l, n: String(q.n || "") }, hints && hints[q.l] ? { u: String(hints[q.l]) } : {}))];
  const slot = i => ["s:" + JSON.stringify({ s: String(q.r[i]), u: hints && hints[q.r[i]] ? String(hints[q.r[i]]) : "" }), SLOT_END];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) { i++; continue }
    const m = /^(\d+\.?\d*|\.\d+)/.exec(src.slice(i));
    if (m) {
      if (/^[eE]/.test(src[i + m[0].length] || "")) return null;
      const d = m[0].replace(/\.$/, ""); for (const c of (d[0] === "." ? "0" : "") + d) out.push(c); i += m[0].length; continue;
    }
    if ("+-*/^()".includes(ch)) { out.push(ch); i++; continue }
    const w = (/^[A-Za-z_]\w*/.exec(src.slice(i)) || [""])[0];
    if (!w) return null;
    if (src[i + w.length] === "(" && EQ_FN[w] && !rk.includes(w)) { out.push("f:" + EQ_FN[w]); i += w.length + 1; continue }
    const k = rk.indexOf(w);
    if (k >= 0) { out.push(...slot(k)); i += w.length; continue }
    if (w === "pi" || w === "e") { out.push(w); i += w.length; continue }
    return null;
  }
  if (out.length > LINE_MAX || !hasSlots(out)) return null;
  // it must read: every slot filled with a number works out
  try { const f = out.flatMap(x => isSlot(x) ? [x, "2"] : [x]); if (!parse(f)) return null } catch (e) { return null }
  return out;
}

/* ---------- storage ---------- */
function safeStore(s) {
  return {
    get(k) { try { return s ? s.getItem(k) : null } catch (e) { return null } },
    set(k, v) { try { if (s) s.setItem(k, v) } catch (e) { /* full or blocked: keep working in memory */ } }
  };
}
function cleanRow(r) {
  if (!r || typeof r.e !== "string" || typeof r.a !== "string") return null;
  const tok = Array.isArray(r.tok) && r.tok.every(validTok) ? r.tok.slice(0, LINE_MAX) : null;
  return { id: +r.id || 0, k: ["calc", "units", "solve"].includes(r.k) ? r.k : "calc", e: r.e.slice(0, 500),
    a: r.a.slice(0, 200), full: typeof r.full === "string" ? r.full.slice(0, 200) : r.a.slice(0, 200),
    v: validVal(r.v) ? { n: r.v.n, u: r.v.u || null } : null, tok, src: tok ? null : typeof r.src === "string" ? r.src : null,
    raw: typeof r.raw === "string" ? r.raw.slice(0, 2000) : null, deg: !!r.deg, t: +r.t || 0,
    un: typeof r.un === "string" ? r.un.slice(0, 24) : "" };
}
function parseOldUnits(str) { // math.js unit text ("m / s", "N m") -> parts, or null
  const parts = []; let sign = 1;
  for (const w of str.replace(/[()]/g, "").split(/\s+/).filter(Boolean)) {
    if (w === "/") { sign = -1; continue }
    const [name, pw] = w.split("^"), id = UREV[name] || name;
    if (!(id in UDEF)) return null;
    parts.push([id, (pw ? +pw : 1) * sign]);
  }
  return parts.length ? mergeParts(parts) : null;
}
function migrate(get, now) {
  const rows = []; let id = 0;
  try {
    const old = JSON.parse(get(OLD276) || "[]");
    if (Array.isArray(old)) for (const r of old) {
      if (!r || typeof r.e !== "string" || typeof r.out !== "string" || !r.e.trim()) continue;
      const m = /^\s*(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)\s*(.*)$/.exec(r.out);
      const u = m && m[2] ? parseOldUnits(m[2]) : null;
      const v = m && (!m[2] || u) ? { n: Number(m[1]), u } : null;
      const e = r.e.replace(/\*/g, "×").replace(/(?<![A-Za-z])\/(?![A-Za-z])/g, "÷").replace(/-/g, "−").replace(/\bpi\b/g, "π")
        .replace(/sqrt/g, "√");
      rows.push({ id: ++id, k: "calc", e, a: v ? fmtVal(v) : r.out.slice(0, 60), full: v ? fullVal(v) : r.out.slice(0, 200),
        v, tok: null, src: r.e, raw: null, deg: r.ang === "deg", t: 0 });
    }
  } catch (e) { /* unreadable old store: start empty */ }
  let eq = [];
  try { const a = JSON.parse(get(OLD64) || "[]"); if (Array.isArray(a)) eq = a.filter(x => typeof x === "string").slice(0, 8) } catch (e) { /* none */ }
  const last = rows.slice().reverse().find(r => r.v);
  return { v: 1, ans: last ? last.v : null, line: null, rows: rows.slice(-HIST_MAX), seq: id, eq, t: now() };
}

/* ---------- one calculator ---------- */
const WAITING = new Set();
function create(opts) {
  opts = opts || {};
  const raw = opts.storage !== undefined ? opts.storage : (root && root.localStorage) || null;
  const store = safeStore(raw), now = opts.now || (() => Date.now());
  // key: where this calculator keeps itself (the Graph line uses its own); vars: ["x"] gives the x key (Graph)
  const SKEY = typeof opts.key === "string" && opts.key ? opts.key : KEY, VARX = Array.isArray(opts.vars) && opts.vars.includes("x");
  const S = { t: [], c: 0, state: "empty", msg: null, deg: false, armed: false, ans: null, hist: [], res: null,
    undo: null, removed: null, waiting: false, seq: 0, eq: [], sel: null };
  let rowsJson = null;
  /* b376 (Work it out): a second draft line. While one is in use (useDraft(key)) the main line is parked: it is still
     what the main document stores under "line", and the draft keeps itself under its own key. History and Ans are the
     calculator's own, so both lines share them. degP is the DEG setting that is stored; a lesson's DEG (setDeg(on, true))
     changes only what this calculator works with until it is set back. */
  let PARK = null, DKEY = null, degP = false;
  // a stored line {t, c, st, res} into the calculator; a Result whose answer is no longer the last one reads as typed
  function readLine(ln, strict) {
    S.t = []; S.c = 0; S.state = "empty"; S.res = null; S.msg = null;
    if (!(ln && Array.isArray(ln.t) && ln.t.every(validTok) && (VARX || !ln.t.includes("x")))) return;
    S.t = ln.t.slice(0, LINE_MAX); S.c = snapGap(S.t, +ln.c || 0);
    let res = ln.res && S.hist.some(r => r.id === ln.res.id) && S.ans ? ln.res : null;
    if (strict && ln.st === "result" && !(res && S.hist.length && S.hist[S.hist.length - 1].id === res.id)) {
      const row = res && S.hist.find(r => r.id === res.id);
      S.t = row && row.tok ? row.tok.slice() : S.t.filter(x => !isLbl(x) || isEqLbl(x)); S.c = S.t.length; res = null;
    }
    S.state = !S.t.length ? "empty" : ln.st === "result" && res ? "result" : "typing";
    S.res = S.state === "result" ? { id: res.id, prev: validVal(res.prev) ? res.prev : null } : null;
  }
  const lineDoc = () => ({ t: S.t.slice(), c: S.c, st: S.state === "error" ? "typing" : S.state, res: S.res });

  /* load */
  (function load() {
    let d = null;
    try { d = JSON.parse(store.get(SKEY) || "null") } catch (e) { d = null }
    const fresh = !d || d.v !== 1;
    if (fresh) d = SKEY === KEY ? migrate(store.get, now) : { v: 1, ans: null, line: null, rows: [], seq: 0, eq: [] };
    S.hist = (Array.isArray(d.rows) ? d.rows : []).map(cleanRow).filter(Boolean).slice(-HIST_MAX);
    S.seq = Math.max(+d.seq || 0, ...S.hist.map(r => r.id));
    S.ans = validVal(d.ans) ? { n: d.ans.n, u: d.ans.u || null } : null;
    S.eq = Array.isArray(d.eq) ? d.eq.filter(x => typeof x === "string") : [];
    const dg = store.get(DEGKEY);
    S.deg = dg === "1" || dg === "0" ? dg === "1" : !!d.deg; degP = S.deg;
    readLine(d.line, false);
    if (fresh) save(true);
  })();

  function save(rowsChanged) {
    if (rowsChanged || rowsJson == null) rowsJson = JSON.stringify(S.hist);
    const line = { t: S.t, c: S.c, st: S.state === "error" ? "typing" : S.state, res: S.res };
    if (DKEY) store.set(DKEY, JSON.stringify({ v: 1, line }));
    store.set(SKEY, '{"v":1,"ans":' + JSON.stringify(S.ans) + ',"deg":' + degP + ',"seq":' + S.seq + ',"eq":' +
      JSON.stringify(S.eq) + ',"line":' + JSON.stringify(DKEY ? PARK : line) + ',"rows":' + rowsJson + "}");
  }
  const L = () => ({ t: S.t, c: S.c });
  const setLine = (t, c) => { S.t = t; S.c = snapGap(t, c); S.state = t.length ? "typing" : "empty" };
  const snapshot = () => ({ t: S.t.slice(), c: S.c, state: S.state, msg: S.msg, res: S.res });
  const rowById = id => S.hist.find(r => r.id === id) || null;
  const ctx = ans => ({ deg: S.deg, ans });

  function setWaiting(on) { S.waiting = on; if (on) WAITING.add(api); else WAITING.delete(api) }
  function pushRow(row) {
    S.hist.push(row); if (S.hist.length > HIST_MAX) S.hist.splice(0, S.hist.length - HIST_MAX);
  }
  // an equation line's name ("Normal stress"), or ""
  const eqName = t => { const q = t.find(isEqLbl); return q ? eqLblOf(q).n || "" : "" };
  // b398: the unit of an equation's left side (from its unit notes), shown after the answer; "" when none
  const eqUnit = t => { const q = t.find(isEqLbl); return q && hasSlots(t) ? String(eqLblOf(q).u || "") : "" };
  /* b398: a tapped box is selected: the next value typed (or ⌫) replaces what it holds. The selection lasts only while
     the line and cursor are exactly as they were when it was tapped; any other edit or move ends it. */
  const sigOf = () => S.t.join("\u0001") + "|" + S.c;
  function selNow() {
    const q = S.sel;
    if (!q || S.state !== "typing" || q.sig !== sigOf()) return null;
    const e = S.t.indexOf(SLOT_END, q.o);
    return isSlot(S.t[q.o]) && e === S.c && e > q.o + 1 ? q.o : null;
  }
  function emptySlot(o) { const e = S.t.indexOf(SLOT_END, o); S.t.splice(o + 1, e - o - 1); S.c = o + 1; S.state = "typing" }
  // keys that start a new value in a selected box (the rest, + × ÷ ^ x² …, carry on from what it holds)
  const REPLACE = k => k in DIGITS || k === "dot" || k === "pi" || k === "e" || k === "ans" || k === "lp" || k === "sub" || k in FN_TEXT;
  function commit(w) {
    const eqn = hasSlots(S.t), nm = eqn ? eqName(S.t) : "";
    const row = { id: ++S.seq, k: eqn ? "solve" : S.t.some(isUnit) ? "units" : "calc", e: (nm ? nm + ": " : "") + lineText(S.t),
      a: fmtVal(w.v), full: fullVal(w.v), v: w.v, tok: S.t.slice(), src: null, raw: w.ser, deg: S.deg && w.trig, t: now(),
      un: eqn ? eqUnit(S.t) : "" };
    pushRow(row);
    S.res = { id: row.id, prev: S.ans }; S.ans = w.v; S.state = "result"; S.c = S.t.length; S.msg = null;
    setWaiting(false);
    save(true);
  }
  function equals() {
    if (VARX && S.t.includes("x")) return false;   // a graph line is plotted, not worked out
    if (!S.t.length || isBare(S.t)) { if (S.state === "error") { S.state = "typing"; S.msg = null } return false }
    /* b398: = on an equation line with an empty box goes to the next empty box (as = does on the solver page); only
       when the box you are in is the last empty one does it say "Fill in every value" */
    if (hasSlots(S.t) && S.state !== "error") {
      const empty = slotSpans(S.t).filter(([o, e]) => e === o + 1), sp = slotSpan(S.t, S.c);
      const next = empty.find(([o]) => sp && o > sp[0]) || empty.find(([o]) => !sp || o !== sp[0]);
      if (next) { S.c = next[0] + 1; return true }
    }
    const closed = closedLine(S.t);                 // = closes every open bracket (they show as ghosts until then)
    const w = work(closed, ctx(S.ans));
    if (w.code === "empty") return false;
    if (w.code === "pending") { S.t = closed; S.c = snapGap(S.t, S.t.length); setWaiting(true); return true }
    if (w.code) { S.state = "error"; S.msg = MSG[w.code] || MSG.read; setWaiting(false); return true }
    S.t = closed; commit(w); return true;
  }
  // ← → : one token back / forward; on an equation line only inside slots, so → at a slot's end goes to the next slot
  function move(k) {
    if (S.state === "result") { recall(Infinity); if (k === "right") return true }
    if (!S.t.length) return false;
    let ch = false;
    if (S.state === "error") { S.msg = null; S.state = "typing"; ch = true }
    const g = gapsOf(S.t), d = MOVE[k];
    if (g) { const i = g.indexOf(S.c) + d; if (i < 0 || i >= g.length) return ch; S.c = g[i]; return true }
    const c = Math.max(0, Math.min(S.t.length, S.c + d));
    if (c === S.c) return ch;
    S.c = c; return true;
  }
  function recall(c) {
    const row = S.res && rowById(S.res.id);
    setLine(row && row.tok ? row.tok.slice() : S.t.filter(x => !isLbl(x) || isEqLbl(x)), c);
    S.res = null;
  }
  // a key that starts a fresh line from the Result state
  function leaveResult(k) {
    if (k === "eq") return S.t.includes("ans") ? equals() : false;
    if (k === "del") { recall(Infinity); return true }
    if (k === "rp") return false;
    const line = { t: RESULT_ANS.has(k) ? ["ans"] : [], c: 0 }; line.c = line.t.length;
    if (!typeKey(line, k, S.ans) && !line.t.length) return false;
    S.res = null; setLine(line.t, line.c); return true;
  }
  function route(k) {
    setWaiting(false);
    const sel = selNow(); S.sel = null;
    if (sel != null && k === "del") { emptySlot(sel); return true }
    if (sel != null && REPLACE(k)) emptySlot(sel);
    if (k in MOVE) return move(k);
    if (S.state === "result") return leaveResult(k);
    if (k === "eq") return equals();
    let changed = false;
    if (S.state === "error") { S.msg = null; S.state = S.t.length ? "typing" : "empty"; changed = true }
    if (k === "del") {
      if (S.c === 0) return changed;
      const sp = slotSpan(S.t, S.c);
      if (sp && S.c === sp[0] + 1) { // at a slot's start: go back to the end of the slot before (nothing is deleted)
        const g = gapsOf(S.t), i = g.indexOf(S.c);
        if (i <= 0) return changed;
        S.c = g[i - 1]; return true;
      }
      if (hasSlots(S.t) && !sp) return changed;
      S.t.splice(S.c - 1, 1); setLine(S.t, S.c - 1); return true;
    }
    const line = L();
    if (!S.t.length && EMPTY_ANS.has(k) && S.ans) { line.t = ["ans"]; line.c = 1 }
    if (!typeKey(line, k, S.ans)) return changed;
    setLine(line.t, line.c); return true;
  }
  // a token typed from text or the Units tab, under the same guards as a key
  function placeTok(tok, needValue) {
    if (S.state === "result") { S.res = null; setLine(["ans"], 1) }
    else if (S.state === "error") { S.msg = null; S.state = S.t.length ? "typing" : "empty" }
    if (!S.t.length && S.ans && needValue) setLine(["ans"], 1);
    const prev = S.t[S.c - 1];
    const ok = tok === "to" ? isValueEnd(prev) && !S.t.includes("to") :
      isUnit(tok) ? isValueEnd(prev) || prev === "to" : isValueEnd(prev);
    if (!ok) return false;
    const line = L(); if (!insert(line, tok)) return false;
    setLine(line.t, line.c); return true;
  }
  // text actions (keyboard, paste, old Recent rows) through the same guards as keys
  function applyActions(acts, withEq) {
    let any = false;
    for (const a of acts) {
      if (a.k) { if (a.k !== "eq" || withEq) any = route(a.k) || any; continue }
      const tok = a.to ? "to" : a.deg ? "p:deg" : "u:" + (a.unit[1] < 0 ? "/" : "") + a.unit[0];
      if (!placeTok(tok, withEq)) continue;
      any = true;
      if (a.unit && Math.abs(a.unit[1]) > 1) { const line = L(); insert(line, "p:" + Math.abs(a.unit[1])); setLine(line.t, line.c) }
    }
    return any;
  }
  function closeBrackets() { const n = openCount(S.t, S.t.length); for (let i = 0; i < n; i++) S.t.push(")") }
  const lineAns = () => S.state === "result" ? S.res && S.res.prev : S.ans;
  // the line's value before any conversion: {n,u}, "pending", or null
  function headValue() {
    const toAt = S.t.indexOf("to"), head = (toAt >= 0 ? S.t.slice(0, toAt) : S.t).filter(x => !isLbl(x));
    if (!head.length) return S.state === "result" ? S.ans : null;
    const w = work(head, ctx(lineAns()));
    return w.code === "pending" ? "pending" : w.v || null;
  }
  /* b398: the line before → as text when it is more than one value with its units (98.79 N·m×150), Ans as its value;
     null for a single value, so the Units card can show what is being converted */
  function headExpr() {
    const toAt = S.t.indexOf("to"), hd = (toAt >= 0 ? S.t.slice(0, toAt) : S.t).filter(x => !isLbl(x));
    let i = 0;
    if (hd[0] === "ans" || isVal(hd[0])) i = 1;
    else while (i < hd.length && (isNumTok(hd[i]) || hd[i] === "ee" || (hd[i] === "-" && hd[i - 1] === "ee"))) i++;
    if (i > 0 && hd.slice(i).every((x, j, r) => isUnit(x) || (isPost(x) && j > 0 && isUnit(r[j - 1])))) return null;
    const A = lineAns();
    return hd.length ? lineText(hd.map(x => x === "ans" && A ? valTok(A, fmtVal(A)) : x)) : null;
  }
  const fromUnit = () => { const u = S.t.slice(0, S.t.includes("to") ? S.t.indexOf("to") : S.t.length).filter(isUnit); return u.length === 1 ? unitId(u[0]) : null };
  const done = (changed, rows) => { save(rows); return !!changed };

  const api = {
    press(k) {
      if (!KEY_IDS.includes(k) || (k === "x" && !VARX)) return false;
      if (S.armed) {
        if (k === "second") { S.armed = false; return done(true) }
        const k2 = SECOND[k];
        if (k2 && k2 in MOVE) return done(route(k2));   // ← → keep 2nd armed for the next step
        S.armed = false;                                                  // a key without a 2nd face runs as itself
        if (k2) k = k2;
      } else if (k === "second") { S.armed = true; return done(true) }
      if (k === "clearUnits") return api.clearUnits();
      return done(route(k));
    },
    typeText(str) {
      S.armed = false;
      { const sel = selNow(); S.sel = null; if (sel != null && /^\s*[-−0-9.(a-zA-Zπ√]/.test(String(str))) emptySlot(sel) }
      const acts = textActions(str, S.state === "result" || isValueEnd(S.t[S.c - 1]), VARX);
      if (!acts) {
        if (S.state === "result") recall(Infinity);
        S.state = "error"; S.msg = MSG.read; return done(true);
      }
      return done(applyActions(acts, true), true);
    },
    view() {
      const toks = [];
      S.t.forEach((x, i) => {
        const tk = { text: tokText(S.t, i), kind: tokKind(x, S.t, i), i };
        if (isSlot(x)) { const o = slotOf(x); tk.empty = S.t[i + 1] === SLOT_END; tk.unit = o.u || "" }
        if (x === SLOT_END && S.state !== "result") { // brackets left open in the slot: ghosts before its end
          let o = i - 1; while (o >= 0 && !isSlot(S.t[o])) o--;
          for (let n = opensIn(S.t, o + 1, i); n > 0; n--) toks.push({ text: ")", kind: "ghost", gap: i });
        }
        toks.push(tk);
      });
      if (!hasSlots(S.t) && S.state !== "result") for (let n = openCount(S.t, S.t.length); n > 0; n--) toks.push({ text: ")", kind: "ghost", gap: S.t.length });
      const sp = hasSlots(S.t) ? slotSpan(S.t, S.c) : null, so = sp && slotOf(S.t[sp[0]]);
      let answer = { text: "", kind: "none" };
      const un = eqUnit(S.t), sl = selNow();
      if (S.state === "result" && S.ans) answer = { text: fmtVal(S.ans), kind: "final", full: fullVal(S.ans) };
      else if (S.state === "typing" && S.waiting) answer = { text: "…", kind: "pending" };
      else if (S.state === "typing" && !isBare(S.t)) {
        const w = work(S.t, ctx(S.ans));
        if (w.v) answer = { text: fmtVal(w.v), kind: "live", full: fullVal(w.v) };
        else if (w.code === "pending") answer = { text: "…", kind: "pending" };
      }
      if (un && answer.kind !== "none" && answer.kind !== "pending") answer.unit = un;
      return { tokens: toks, text: lineText(S.t), cursor: S.c, state: S.state, answer, message: S.msg, deg: S.deg,
        armed: S.armed, hasAns: !!S.ans, ghosts: toks.filter(x => x.kind === "ghost").length,
        equation: hasSlots(S.t) ? eqName(S.t) : null,
        slot: so ? { sym: so.s, unit: so.u || "", empty: S.t[sp[0] + 1] === SLOT_END, sel: sl != null && sl === sp[0], at: sp[0] } : null };
    },
    setCursor(i) {
      S.armed = false; S.sel = null;
      if (S.state === "empty") return false;
      if (S.state === "result") recall(i); else S.c = snapGap(S.t, i | 0);
      return done(true);
    },
    /* b398: a tap on an equation box: the cursor goes to its end and, when it holds something, all of it is selected
       (the next value typed replaces it, ⌫ empties it); an empty box just takes the cursor */
    selectSlot(o) {
      S.armed = false; o = o | 0;
      if (!isSlot(S.t[o])) return false;
      if (S.state === "result") recall(Infinity);
      if (S.state === "error") { S.msg = null; S.state = "typing" }
      const e = S.t.indexOf(SLOT_END, o);
      if (e < 0) return false;
      S.c = e; S.sel = e > o + 1 ? { o, sig: sigOf() } : null;
      return done(true);
    },
    // a tap on a ghost bracket: every open bracket closes, the cursor goes to the end (of the last slot)
    closeGhosts() {
      S.armed = false;
      if (S.state === "result" || S.state === "empty") return false;
      const t = closedLine(S.t);
      if (t.length === S.t.length) return false;
      if (S.state === "error") S.msg = null;
      setLine(t, t.length); setWaiting(false); return done(true);
    },
    // an equation into the line: label, then the right side with a slot per variable; the cursor on the first slot
    loadEquation(q, hints) {
      const t = eqTokens(q, hints);
      if (!t) return false;
      const before = snapshot();
      S.armed = false; S.res = null; S.msg = null; setWaiting(false);
      setLine(t, t.findIndex(isSlot) + 1);
      if (before.t.length) S.undo = before;
      return done(true);
    },
    disarm() { const was = S.armed; S.armed = false; return was },
    holdClear() {
      S.armed = false;
      if (!S.t.length && S.state !== "error") return false;
      S.undo = snapshot(); S.t = []; S.c = 0; S.state = "empty"; S.msg = null; S.res = null; setWaiting(false);
      return done(true);
    },
    // b382: hold ⌫ with the cursor in an equation box that holds something: only that box empties (Undo brings it
    // back); false when there is no such box (the caller then clears the whole line)
    clearSlot() {
      if (S.state === "result" || !hasSlots(S.t)) return false;
      const sp = slotSpan(S.t, S.c);
      if (!sp || sp[1] === sp[0] + 1) return false;
      S.armed = false;
      S.undo = snapshot();
      S.t.splice(sp[0] + 1, sp[1] - sp[0] - 1); S.c = sp[0] + 1;
      if (S.state === "error") S.msg = null;
      S.state = "typing"; setWaiting(false);
      return done(true);
    },
    undo() {
      if (!S.undo) return false;
      const cur = snapshot(), u = S.undo;
      S.t = u.t; S.c = u.c; S.msg = u.msg;
      S.res = u.res && rowById(u.res.id) ? u.res : null;
      S.state = u.state === "result" && !S.res ? "typing" : u.state;
      if (!S.t.length) S.state = "empty";
      S.undo = cur.t.length ? cur : null;
      return done(true);
    },
    // temp (b376): for now only, nothing stored (a lesson's degree question); setDeg(degStored(), true) puts it back
    // quiet: the Result on the line is left as it was worked out (opening or closing Work it out re-works nothing)
    toggleDeg(temp, quiet) {
      S.deg = !S.deg; if (!temp) { degP = S.deg; store.set(DEGKEY, S.deg ? "1" : "0") }
      const row = !quiet && S.state === "result" && S.res && rowById(S.res.id);
      if (row && (row.k !== "solve" || hasSlots(S.t))) {
        const w = work(S.t, ctx(S.res.prev));
        if (w.v) {
          Object.assign(row, { a: fmtVal(w.v), full: fullVal(w.v), v: w.v, raw: w.ser, deg: S.deg && w.trig });
          S.ans = w.v;
        } else if (w.code !== "pending") {
          S.hist.splice(S.hist.indexOf(row), 1); S.ans = S.res.prev; S.res = null;
          S.state = "error"; S.msg = MSG[w.code] || MSG.read;
        }
      }
      done(true, true); return S.deg;
    },
    setDeg(on, temp, quiet) { if (!!on !== S.deg) api.toggleDeg(temp, quiet); else if (!temp && degP !== S.deg) { degP = S.deg; store.set(DEGKEY, S.deg ? "1" : "0"); save() } return S.deg },
    degStored: () => degP,
    /* b376: switch to the draft line kept under `key` (Work it out), or back to the main line with no key. The line you
       leave is kept as it is; history, Ans and the last answer stay shared. */
    useDraft(key) {
      key = typeof key === "string" && key && key !== SKEY ? key : null;
      if (key === DKEY) return false;
      S.armed = false; S.undo = null; setWaiting(false);
      if (DKEY) { store.set(DKEY, JSON.stringify({ v: 1, line: lineDoc() })); const p = PARK; PARK = null; DKEY = null; readLine(p, true) }
      if (key) {
        PARK = lineDoc(); DKEY = key;
        let d = null; try { d = JSON.parse(store.get(key) || "null") } catch (e) { d = null }
        readLine(d && d.v === 1 ? d.line : null, true);
      }
      save(); return true;
    },
    draft: () => DKEY,
    loadRow(id) {
      const row = rowById(id);
      if (!row || (!row.tok && !row.src)) return false;
      const before = snapshot();
      if (row.tok) setLine(row.tok.slice(), row.tok.length);
      else {
        const acts = textActions(row.src);
        if (!acts) return false;
        S.t = []; S.c = 0; S.state = "empty"; S.res = null;
        applyActions(acts, false);
      }
      S.res = null; S.msg = null; S.armed = false; setWaiting(false);
      if (before.t.length) S.undo = before;
      return done(true);
    },
    insertValue(id) {
      const row = rowById(id);
      if (!row || !row.v) return false;
      S.armed = false;
      { const sel = selNow(); S.sel = null; if (sel != null) emptySlot(sel) }   // b398: into a selected box: replaces it
      if (S.state === "result") { S.res = null; setLine([], 0) }
      if (S.state === "error") { S.msg = null; S.state = S.t.length ? "typing" : "empty" }
      const ex = expCtx(S.t, S.c);
      if (ex && ex.nd === 0) return done(false);
      const line = L(); if (!insert(line, valTok(row.v, row.a))) return done(false);
      setLine(line.t, line.c); return done(true);
    },
    history() {
      return S.hist.map(r => ({ id: r.id, k: r.k, e: r.e, a: r.a, full: r.full, deg: r.deg, t: r.t,
        canInsert: !!r.v, canLoad: !!(r.tok || r.src), un: r.un || "", eq: !!(r.tok && hasSlots(r.tok)) }));
    },
    removeRow(id) {
      const i = S.hist.findIndex(r => r.id === id);
      if (i < 0) return false;
      S.removed = { row: S.hist[i], i }; S.hist.splice(i, 1);
      return done(true, true);
    },
    undoRemove() {
      if (!S.removed) return false;
      S.hist.splice(Math.min(S.removed.i, S.hist.length), 0, S.removed.row); S.removed = null;
      if (S.hist.length > HIST_MAX) S.hist.shift();
      return done(true, true);
    },
    addSolveRow(o) {
      const n = o && Number(o.n);
      if (!o || !isFinite(n)) return null;
      const u = typeof o.u === "string" ? (o.u in UDEF ? [[o.u, 1]] : null) : Array.isArray(o.u) ? o.u : null;
      const v = { n, u: u && validVal({ n, u }) ? u : null }, e = String(o.e || "").slice(0, 500);
      if (S.t.length && S.state !== "result") S.undo = snapshot();
      const row = { id: ++S.seq, k: "solve", e, a: fmtVal(v), full: fullVal(v), v, tok: [valTok(v, fmtVal(v))], src: null,
        raw: null, deg: false, t: now() };
      pushRow(row);
      S.res = { id: row.id, prev: S.ans }; S.ans = v; S.t = ["l:" + e]; S.c = 1; S.state = "result"; S.msg = null; S.armed = false;
      setWaiting(false); save(true);
      return row.id;
    },
    attachUnit(id) {
      if (!(id in UDEF) || hasSlots(S.t) || S.t.includes("x")) return false;
      S.armed = false;
      if (S.state === "result" || !S.t.length) {
        if (!S.ans) return false;
        if (S.state === "result" && S.t.some(isUnit)) return api.convertTo(id);
        S.res = null; setLine(["ans", "u:" + id], 2); return done(true);
      }
      if (S.state === "error") { S.msg = null; S.state = "typing" }
      if (S.t.includes("to") || isUnit(S.t[S.t.length - 1]) || (isPost(S.t[S.t.length - 1]) && isUnit(S.t[S.t.length - 2]))) return api.convertTo(id);
      if (S.t.some(isUnit)) { // building a units expression (10 N ÷ 2 → mm): the unit goes on the last value
        if (!isValueEnd(S.t[S.t.length - 1])) return done(false);
        S.t.push("u:" + id); setLine(S.t, S.t.length); return done(true);
      }
      let node; try { node = parse(S.t) } catch (e) { return done(false) }
      if (!node) return done(false);
      closeBrackets();
      if (needsWrap(node)) S.t = ["("].concat(S.t, [")"]);
      S.t.push("u:" + id); setLine(S.t, S.t.length); return done(true);
    },
    convertTo(id) {
      if (!(id in UDEF) || hasSlots(S.t)) return false;
      S.armed = false;
      if (S.state === "result") recall(Infinity);
      if (!S.t.some(isUnit) || fromUnit() === id) return done(false);
      const at = S.t.indexOf("to");
      if (at >= 0 && S.t.slice(at + 1).join() === "u:" + id) return done(false);
      S.t = (at >= 0 ? S.t.slice(0, at) : S.t).concat(["to", "u:" + id]);
      if (S.state === "error") S.msg = null;
      setLine(S.t, S.t.length); setWaiting(false); return done(true);
    },
    clearUnits() {
      S.armed = false;
      if (S.state === "result") recall(Infinity);
      const out = S.t.filter((x, i) => !(isUnit(x) || x === "to" || (isPost(x) && x !== "p:%" && x !== "p:!" && x !== "p:deg" &&
        (isUnit(S.t[i - 1])))));
      if (out.length === S.t.length) return done(false);
      S.msg = null; setLine(out, out.length); setWaiting(false); return done(true);
    },
    convertible() {
      const all = UNITS.flatMap(r => r[1]), v = headValue();
      if (v === "pending") return { from: fromUnit(), ids: [], pending: true };
      if (!v || !v.u) return { from: null, ids: all, pending: false };
      const r = MATH.unit(mjStr(v.u));
      return { from: fromUnit(), ids: all.filter(id => r.equalBase(unitOf(MATH, [[id, 1]]))), pending: false };
    },
    lineValue() {
      const v = headValue(), toAt = S.t.indexOf("to"), target = toAt >= 0 && S.t[toAt + 1];
      const out = { value: null, num: null, from: null, fromId: fromUnit(), to: target ? unitId(target) : null, result: null,
        pending: v === "pending" };
      if (!v || v === "pending") return out;
      Object.assign(out, { value: fmtVal(v), num: fmtNum(v.n), from: v.u ? partsText(v.u) : null, expr: headExpr() });
      if (toAt >= 0) { const r = work(S.t, ctx(lineAns())); if (r.v) out.result = fmtVal(r.v) }
      return out;
    },
    // rawAngles: trig written as plain sin(x) whatever DEG says (the old graph code applies DEG itself);
    // a line with x (Graph) gives its text without working it out; open brackets count as closed
    expr(rawAngles) {
      if (!VARX && !rawAngles) return work(S.t, ctx(lineAns())).ser || null;
      try { const n = parse(closedLine(S.t)), a = lineAns(); return n && (a || !hasAns(n)) ? serialize(n, rawAngles ? false : S.deg, a) : null }
      catch (e) { return null }
    },
    // the line's value at x (Graph), or null
    valueAt(x) { const w = work(closedLine(S.t), Object.assign(ctx(lineAns()), { vars: { x } })); return w.v && !w.v.u ? w.v.n : null },
    ans() { return S.ans ? { n: S.ans.n, u: S.ans.u, unit: S.ans.u ? partsText(S.ans.u) : "", text: fmtVal(S.ans), full: fullVal(S.ans) } : null },
    recentEquations() { return S.eq.slice() },
    _debug() { return { t: S.t.slice(), c: S.c, state: S.state, ans: S.ans, deg: S.deg, res: S.res } },
    _resume() { if (S.waiting) { setWaiting(false); equals(); save() } }
  };
  api.undoClear = api.undo;
  return api;
}

const CalcCore = {
  create, MESSAGES, UNITS, KEY_IDS, SECOND,
  unitIds: () => Object.keys(UDEF),
  useMath(m) { MATH = m || null; if (MATH) for (const c of Array.from(WAITING)) c._resume() },
  hasMath: () => !!MATH,
  format: n => fmtNum(n), formatFull: n => fullNum(n),
  eqTokens,
  // for tools/calcspec.mjs only
  _internal: { parse, serialize, work, textActions, lineText, fmtNum, CalcError, closedLine }
};
if (typeof module !== "undefined") module.exports = CalcCore;
if (root) root.CalcCore = CalcCore;
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : null);
