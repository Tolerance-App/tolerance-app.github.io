/* ===== calc/geval.js: Graph Analyze (the graph almost full screen, with evaluate tools) =====
   Seth: "An expand button top right in the graph. It opens the graph to almost full screen and pulls up evaluate tools
   to help you. Like the ti84 has intersect and minimum and stuff." Notes: docs/REFERENCE.md "Graph Analyze".
   Test: python tools/grapheval.py.

   One module for every place the typed-function graph is drawn (they all draw into #gcv with drawGraph and CALC.g):
   the new Field calc Graph (calc/ui.js .fc2-plot), the old Field calc Graph and the lesson "Work it out" sheet
   (#tbody). Nothing in the old layers is edited: drawGraph is wrapped once more (outermost), and after each draw a small
   "Analyze" button is kept at the plot's top right while a curve is there.

   Open: the same #gcv canvas moves into a full-screen layer on <body> (so pan, pinch and trace are the old code,
   untouched) and a second canvas on top of it takes the marks (rings, dots, tangent, shaded area, handles). A still
   copy of the canvas keeps its place in the page; Close puts the real one back. While the layer is open calc/ui.js does not rebuild its plot.

   Tools: Value, Zero, Min, Max, Intersect, Slope (with the tangent line), Integral, Inflection. Numbers come from
   GEval.num (no DOM): bracket + bisection for zeros and crossings, with a check that throws out a sign change across
   an asymptote or a jump; golden section + one parabolic step for turning points; Ridders' extrapolated central
   difference for the slope; adaptive Simpson with an error budget for the area. Every one reads the same compiled
   function drawGraph draws (norm, math.js or miniEval, degFns in DEG), so DEG/RAD is respected.

   No st fields, no storage: results live in memory for the current set of curves. This file must load after every
   vNN.js that wraps drawGraph. */
(function () {
const W = window, D = document;
const fin = v => typeof v === "number" && isFinite(v);

/* =================================================================== numbers (no DOM) */
const num = (() => {
  const wrap = f => x => { let y; try { y = f(x) } catch (e) { return NaN } return fin(y) ? y : NaN };
  function scan(f, a, b, n) {
    const xs = new Float64Array(n + 1), ys = new Float64Array(n + 1);
    for (let i = 0; i <= n; i++) { xs[i] = a + (b - a) * i / n; ys[i] = f(xs[i]) }
    return { xs, ys };
  }
  /* a sign change between lo and hi: bisect to machine precision, then ask whether the function really goes to
     zero there. At a root |f| at the last bracket is a tiny part of what it was at the first; at a jump it stays
     about the same; at an asymptote it grows. Returns {x} or {bad: "pole" | "jump" | "gap"}. */
  function bis(f, lo, hi, flo, fhi) {
    const f0 = Math.abs(flo) + Math.abs(fhi);
    let a = lo, b = hi, fa = flo, fb = fhi;
    for (let k = 0; k < 140; k++) {
      const m = a + (b - a) / 2;
      if (!(m > a && m < b)) break;
      const fm = f(m);
      if (fm !== fm) return { bad: "gap" };
      if (fm === 0) return { x: m };
      if ((fm < 0) === (fa < 0)) { a = m; fa = fm } else { b = m; fb = fm }
      if (b - a <= 4e-16 * Math.max(Math.abs(a), Math.abs(b))) break;
    }
    const f1 = Math.abs(fa) + Math.abs(fb);
    if (!(f1 <= 0.05 * f0)) return { bad: f1 > 2 * f0 ? "pole" : "jump" };
    return { x: Math.abs(fa) < Math.abs(fb) ? a : b };
  }
  /* golden section for a minimum of g on [a, b]; anything undefined counts as very high */
  function gold(g, a, b) {
    const R = 0.6180339887498949, G = x => { const v = g(x); return v === v ? v : Infinity };
    let c = b - R * (b - a), d = a + R * (b - a), fc = G(c), fd = G(d);
    for (let k = 0; k < 100; k++) {
      if (fc < fd) { b = d; d = c; fd = fc; c = b - R * (b - a); fc = G(c) }
      else { a = c; c = d; fc = fd; d = a + R * (b - a); fd = G(d) }
      if (b - a <= 1e-12 * (Math.abs(a) + Math.abs(b))) break;
    }
    return (a + b) / 2;
  }
  /* golden section stops near sqrt(machine precision); one parabola through three close points takes it further */
  function polish(g, x, span) {
    const h = span * 1e-4, f0 = g(x), fp = g(x + h), fm = g(x - h), den = fp - 2 * f0 + fm;
    if (!(fin(f0) && fin(fp) && fin(fm)) || !(den > 0)) return x;
    const s = -h / 2 * (fp - fm) / den;
    return Math.abs(s) <= h ? x + s : x;
  }
  function uniq(list, tol) {
    const out = [];
    list.sort((p, q) => p.x - q.x).forEach(p => { if (!out.length || p.x - out[out.length - 1].x > tol) out.push(p) });
    return out;
  }
  const tidy = (x, span) => Math.abs(x) < 1e-11 * span ? 0 : x;

  /* zeros in [a, b]: crossings, exact hits, and places where the curve only touches zero (x²) */
  function zeros(f0, a, b, n) {
    const f = wrap(f0); n = n || 800;
    const { xs, ys } = scan(f, a, b, n), out = [], span = b - a;
    let pole = false;
    /* b380: y = 0 (or two identical curves) is zero at every sample: say so, no ring at each of the 801 samples */
    if (ys.every(y => y === 0)) return { pts: [], pole, all: true };
    for (let i = 0; i <= n; i++) {
      const y = ys[i];
      if (y === 0) { out.push({ x: xs[i] }); continue }
      if (i < n && y === y && ys[i + 1] === ys[i + 1] && ys[i + 1] !== 0 && (y < 0) !== (ys[i + 1] < 0)) {
        const r = bis(f, xs[i], xs[i + 1], y, ys[i + 1]);
        if (r.x !== undefined) out.push({ x: r.x }); else if (r.bad === "pole") pole = true;
      }
      if (i > 0 && i < n) {
        const l = ys[i - 1], r = ys[i + 1];
        if (l === l && r === r && y === y && l !== 0 && r !== 0 && (l < 0) === (y < 0) && (r < 0) === (y < 0)) {
          const ay = Math.abs(y), al = Math.abs(l), ar = Math.abs(r);
          if (ay <= al && ay <= ar && (ay < al || ay < ar)) {
            const g = x => Math.abs(f(x)), xm = polish(g, gold(g, xs[i - 1], xs[i + 1]), xs[i + 1] - xs[i - 1]), v = g(xm);
            if (v === v && v <= 1e-7 * Math.max(al, ar)) out.push({ x: xm });
          }
        }
      }
    }
    return { pts: uniq(out, span * 1e-7).map(p => ({ x: tidy(p.x, span) })), pole };
  }
  /* turning points inside [a, b]; when there is none, the lowest (highest) end of the window, marked edge */
  function extrema(f0, a, b, kind, n) {
    const f = wrap(f0); n = n || 800;
    const s = kind === "max" ? -1 : 1, g = x => s * f(x);
    const { xs, ys } = scan(f, a, b, n), out = [], span = b - a, dx = span / n;
    for (let i = 1; i < n; i++) {
      const gi = s * ys[i], gl = s * ys[i - 1], gr = s * ys[i + 1];
      if (!(gi === gi && gl === gl && gr === gr)) continue;
      if (!(gi <= gl && gi <= gr && (gi < gl || gi < gr))) continue;
      const xm = polish(g, gold(g, xs[i - 1], xs[i + 1]), 2 * dx), gm = g(xm);
      if (gm !== gm) continue;
      /* next to an asymptote the "minimum" keeps falling as the search closes in: not a turning point */
      if (gi - gm > 2 * (Math.max(gl, gr) - gi) + 1e-12 * Math.abs(gi)) continue;
      /* a flat step is not one either: the curve must rise on both sides */
      const a1 = g(xm - dx), b1 = g(xm + dx);
      if (!(a1 > gm && b1 > gm)) continue;
      out.push({ x: xm, y: s * gm });
    }
    const pts = uniq(out, span * 1e-7).map(p => ({ x: tidy(p.x, span), y: p.y }));
    let edge = null;
    if (!pts.length) {
      const c = [];
      if (ys[0] === ys[0] && ys[1] === ys[1] && s * ys[0] < s * ys[1]) c.push({ x: a, y: ys[0], edge: "left" });
      if (ys[n] === ys[n] && ys[n - 1] === ys[n - 1] && s * ys[n] < s * ys[n - 1]) c.push({ x: b, y: ys[n], edge: "right" });
      c.sort((p, q) => s * p.y - s * q.y); edge = c[0] || null;
    }
    return { pts, edge };
  }
  function intersections(f0, g0, a, b, n) {
    const f = wrap(f0), g = wrap(g0), r = zeros(x => f(x) - g(x), a, b, n);
    return { pts: r.pts.map(p => ({ x: p.x, y: f(p.x) })).filter(p => p.y === p.y), pole: r.pole, all: !!r.all };
  }
  /* slope by Ridders' method (central differences at shrinking steps, extrapolated, with an error estimate) */
  function ridders(f, x, h) {
    const CON = 1.4, CON2 = CON * CON, NT = 10, a = [];
    const cd = hh => (f(x + hh) - f(x - hh)) / (2 * hh);
    let err = Infinity, ans = NaN, hh = h;
    for (let i = 0; i < NT; i++) a.push(new Array(NT));
    a[0][0] = cd(hh); if (a[0][0] !== a[0][0]) return null;
    for (let i = 1; i < NT; i++) {
      hh /= CON; a[0][i] = cd(hh); if (a[0][i] !== a[0][i]) return null;
      let fac = CON2;
      for (let j = 1; j <= i; j++) {
        a[j][i] = (a[j - 1][i] * fac - a[j - 1][i - 1]) / (fac - 1); fac *= CON2;
        const e = Math.max(Math.abs(a[j][i] - a[j - 1][i]), Math.abs(a[j][i] - a[j - 1][i - 1]));
        if (e <= err) { err = e; ans = a[j][i] }
      }
      if (Math.abs(a[i][i] - a[i - 1][i - 1]) >= 2 * err) break;
    }
    return { d: ans, err };
  }
  /* {d, y} or {bad: "undef" | "corner" | "wild"}; span = the width of the window (sets the first step) */
  function slope(f0, x, span) {
    const f = wrap(f0), y = f(x);
    if (y !== y) return { bad: "undef" };
    let r = null, h = (span || Math.max(1, Math.abs(x))) / 100;
    for (let t = 0; t < 4 && !r; t++, h /= 10) r = ridders(f, x, h);
    if (!r || !fin(r.d)) return { bad: "undef" };
    /* a corner (|x| at 0) fools a central difference: compare the left and right slopes at two step sizes. On a
       smooth curve their gap shrinks with the step; at a corner it stays. */
    const hs = (span || 1) * 1e-5, gap = k => (f(x + k) - 2 * y + f(x - k)) / k, k1 = gap(hs), k2 = gap(hs / 4);
    if (k1 === k1 && k2 === k2) {
      const noise = 400 * 2.3e-16 * (Math.abs(y) + 1) / hs;
      if (Math.abs(k1) > noise + 1e-7 * (1 + Math.abs(r.d)) && Math.abs(k2) > 0.6 * Math.abs(k1)) return { bad: "corner" };
    }
    if (r.err > 1e-4 * Math.max(1, Math.abs(r.d))) return { bad: "wild" };
    return { d: r.d, y, err: r.err };
  }
  /* b380: is there a jump (floor, sign, a step) between lo and hi? Halve towards the bigger change; at a jump the
     change stays the size it was, on a smooth curve it shrinks with the step, at an asymptote it grows.
     Returns {x0, x1} (the jump sits between, x1 - x0 at rounding size), {bad: "pole" | "gap"} or null. */
  function jump(f, lo, hi, flo, fhi) {
    const d0 = Math.abs(fhi - flo);
    let a = lo, b = hi, fa = flo, fb = fhi;
    for (let k = 0; k < 140; k++) {
      const m = a + (b - a) / 2;
      if (!(m > a && m < b)) break;
      const fm = f(m);
      if (fm !== fm) return { bad: "gap" };
      if (Math.abs(fm - fa) >= Math.abs(fb - fm)) { b = m; fb = fm } else { a = m; fa = fm }
      /* a smooth stretch: after a few halvings the change is clearly smaller than at the start */
      if (k >= 3 && Math.abs(fb - fa) < 0.3 * d0) return null;
      if (b - a <= 4e-16 * Math.max(Math.abs(a), Math.abs(b), 1e-300)) break;
    }
    const d1 = Math.abs(fb - fa);
    if (d1 > 3 * d0 || Math.max(Math.abs(fa), Math.abs(fb)) > 4 * Math.max(Math.abs(flo), Math.abs(fhi)) + d0) return { bad: "pole" };
    return d1 >= 0.3 * d0 ? { x0: a, x1: b } : null;
  }
  /* area from a to b: adaptive Simpson, split at every jump found. {v, err} or {bad: "gap" | "pole" | "wild"};
     cap = the most function calls (b380: a cheap pass while a handle is dragged, the full one when it is let go) */
  function integral(f0, a, b, cap) {
    const f1 = wrap(f0), CAP = cap > 0 ? cap : 400000;
    let evals = 0;
    const f = x => { evals++; return f1(x) };
    if (!(fin(a) && fin(b))) return { bad: "gap" };
    if (a === b) return { v: 0, err: 0 };
    const sg = b < a ? -1 : 1, lo = Math.min(a, b), hi = Math.max(a, b), N = 240;
    const { xs, ys } = scan(f, lo, hi, N);
    let abs = 0;
    for (let i = 0; i <= N; i++) {
      if (ys[i] !== ys[i]) return { bad: "gap" };
      abs += Math.abs(ys[i]) * (i === 0 || i === N ? 0.5 : 1);
      if (i < N && ys[i] !== 0 && ys[i + 1] === ys[i + 1] && ys[i + 1] !== 0 && (ys[i] < 0) !== (ys[i + 1] < 0)) {
        const r = bis(f, xs[i], xs[i + 1], ys[i], ys[i + 1]);
        if (r.bad === "pole" || r.bad === "gap") return { bad: "pole" };
      }
    }
    abs *= (hi - lo) / N;
    /* b380: an asymptote with no sign change (1/x²): a sharp peak of |f| that keeps growing as the search closes in
       (it ran into the call cap before, which cost half a second on every drag) */
    for (let i = 1; i < N; i++) {
      const m = Math.abs(ys[i]), l = Math.abs(ys[i - 1]), r = Math.abs(ys[i + 1]);
      if (!(m > 4 * Math.max(l, r))) continue;
      const xm = gold(x => -Math.abs(f(x)), xs[i - 1], xs[i + 1]), d = 1e-6 * (hi - lo), v = Math.abs(f(xm));
      if (v > 1e3 * Math.max(Math.abs(f(xm - d)), Math.abs(f(xm + d)), m)) return { bad: "pole" };
    }
    /* b380: jumps between neighbouring samples (adaptive Simpson accepts a panel whose samples agree, so floor(x) came
       out wrong with a tiny error). Every step between samples is halved a few times; a smooth one gives up quickly. */
    const cuts = [];
    for (let i = 0; i < N; i++) {
      const d = Math.abs(ys[i + 1] - ys[i]);
      if (!(d > 1e-12 * (Math.abs(ys[i]) + Math.abs(ys[i + 1])))) continue;
      const j = jump(f, xs[i], xs[i + 1], ys[i], ys[i + 1]);
      if (evals > CAP) return { bad: "wild", capped: true };
      if (!j) continue;
      if (j.bad) return { bad: j.bad === "gap" ? "gap" : "pole" };
      cuts.push(j);
      if (cuts.length > 400) return { bad: "wild" };
    }
    /* the size the answer is judged against: the area of |f|, but never far above the typical height (a sample that
       lands next to an asymptote would otherwise make any error look small) */
    const med = Array.from(ys, Math.abs).sort((p, q) => p - q)[N >> 1] * (hi - lo), size = med > 0 ? Math.min(abs, 50 * med) : abs;
    const tol = 1e-11 * size + 1e-300;
    let left = 0, gap = false;
    const simp = (x0, x2, f0v, f1v, f2v, whole, eps, depth) => {
      const x1 = (x0 + x2) / 2, xa = (x0 + x1) / 2, xb = (x1 + x2) / 2, fa = f(xa), fb = f(xb);
      if (fa !== fa || fb !== fb) { gap = true; return 0 }
      const l = (x1 - x0) / 6 * (f0v + 4 * fa + f1v), r = (x2 - x1) / 6 * (f1v + 4 * fb + f2v), dl = l + r - whole;
      if (Math.abs(dl) <= 15 * eps) return l + r + dl / 15;
      if (depth <= 0 || evals > CAP) { left += Math.abs(dl); return l + r + dl / 15 }
      return simp(x0, x1, f0v, fa, f1v, l, eps / 2, depth - 1) + simp(x1, x2, f1v, fb, f2v, r, eps / 2, depth - 1);
    };
    /* the smooth pieces between the jumps (one piece when there is none), 16 panels shared out by length */
    const pcs = []; let x = lo;
    cuts.forEach(c => { if (c.x0 > x) pcs.push([x, c.x0]); x = Math.max(x, c.x1) });
    if (hi > x) pcs.push([x, hi]);
    const np = pcs.map(q => Math.max(1, Math.round(16 * (q[1] - q[0]) / (hi - lo)))), P = np.reduce((s, n) => s + n, 0);
    let v = 0;
    pcs.forEach((q, k) => {
      for (let p = 0; p < np[k] && !gap; p++) {
        const x0 = q[0] + (q[1] - q[0]) * p / np[k], x2 = p === np[k] - 1 ? q[1] : q[0] + (q[1] - q[0]) * (p + 1) / np[k], x1 = (x0 + x2) / 2;
        const y0 = f(x0), y1 = f(x1), y2 = f(x2);
        if (y0 !== y0 || y1 !== y1 || y2 !== y2) { gap = true; break }
        v += simp(x0, x2, y0, y1, y2, (x2 - x0) / 6 * (y0 + 4 * y1 + y2), tol / P, 34);
      }
    });
    if (gap) return { bad: "gap" };
    if (!fin(v) || left > 1e-7 * (size + Math.abs(v)) + 1e-300) return evals > CAP ? { bad: "wild", capped: true } : { bad: "wild" };
    return { v: sg * (Math.abs(v) < 1e-13 * size ? 0 : v), err: left };
  }
  /* inflections: sign changes of the second derivative (second difference, one Richardson step), only where it is
     clearly above rounding noise on both sides, and never across an asymptote */
  function inflections(f0, a, b, n) {
    const f = wrap(f0); n = n || 400;
    const span = b - a, h = span / 1000;
    const D2 = (x, k) => (f(x + k) - 2 * f(x) + f(x - k)) / (k * k), d2 = x => (4 * D2(x, h / 2) - D2(x, h)) / 3;
    const xs = [], ys = [];
    let big = 0;
    /* the grid sits off the round numbers, so a sample never lands exactly on an inflection at 0 or 1 */
    for (let i = 0; i < n; i++) { const x = a + span * (i + 0.37) / n, y = f(x); xs.push(x); ys.push(d2(x)); if (y === y) big = Math.max(big, Math.abs(y)) }
    const nf = 2000 * 2.3e-16 * (big + 1e-300) / (h * h), out = [];
    for (let i = 2; i < n - 3; i++) {
      const p = ys[i], q = ys[i + 1], pp = ys[i - 2], qq = ys[i + 3];
      if (!(p === p && q === q && pp === pp && qq === qq)) continue;
      if (p === 0 || q === 0 || (p < 0) === (q < 0)) continue;
      if (!(Math.abs(pp) > nf && Math.abs(qq) > nf && (pp < 0) === (p < 0) && (qq < 0) === (q < 0))) continue;
      const r = bis(d2, xs[i], xs[i + 1], p, q);
      if (r.x === undefined) continue;
      const y = f(r.x); if (y !== y) continue;
      /* beside an asymptote the wide difference changes sign too; a much finer one still reads far from zero there */
      const fine = D2(r.x, h / 20);
      if (!(Math.abs(fine) <= Math.max(0.2 * Math.max(Math.abs(pp), Math.abs(qq)), 2 * nf))) continue;
      out.push({ x: r.x, y });
    }
    return { pts: uniq(out, span * 1e-6).map(p => ({ x: tidy(p.x, span), y: p.y })) };
  }
  const value = (f0, x) => { const y = wrap(f0)(x); return y === y ? y : null };
  return { zeros, extrema, intersections, slope, integral, inflections, value };
})();

/* =================================================================== formatting */
const SUBD = "₀₁₂₃₄₅₆₇₈₉", SUPD = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
const ysub = n => "y" + String(n).replace(/\d/g, d => SUBD[d]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* 7 significant figures, no trailing zeros; scale = the size of the things it is compared with (so 1e-17 reads 0) */
function fmt(v, scale) {
  if (!fin(v)) return "undefined";
  if (scale && Math.abs(v) < 1e-10 * scale) v = 0;
  if (v === 0) return "0";
  const a = Math.abs(v);
  let s;
  if (a >= 1e7 || a < 1e-4) {
    const [m, e] = v.toExponential(5).split("e");
    s = parseFloat(m) + "×10" + String(parseInt(e, 10)).replace(/[-\d]/g, c => SUPD[c]);
  } else s = String(parseFloat(v.toPrecision(7)));
  return s.replace(/^-/, "−");
}
/* a plain decimal the calculator line can take (no exponent form) */
function plainNum(v) {
  if (!fin(v)) return null;
  const r = parseFloat(v.toPrecision(10));
  if (r === 0) return "0";
  let s = String(r);
  if (/e/i.test(s)) s = Math.abs(r) < 1 ? r.toFixed(18).replace(/0+$/, "") : r.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 0 });
  if (/^-?\d*\.?\d+$/.test(s)) return s;
  /* b380: too small (or large) for plain digits (under about 5e-19 the decimal ran out): the calculator line takes the
     EE form 1.5e-20 */
  const x = r.toExponential(9).replace(/\.?0+e/, "e").replace("e+", "e");
  return /^-?\d(\.\d+)?e-?\d+$/.test(x) ? x : null;
}
/* b380: a number copied onto a line that ends in a value (7, a closing bracket, Ans) is multiplied, as Ans and a
   history value are there (7 then 1.5 read 71.5 before); a line that shows a result starts again as before */
function glue(c, s) {
  try {
    const v = c.view(); if (v.state !== "typing") return s;
    const p = c._debug().t[v.cursor - 1];
    if (p == null) return s;
    return /^[0-9.]$/.test(p) || p === ")" || p === "pi" || p === "e" || p === "ans" || p === "x" || p === "/s" || /^[vpu]:/.test(p) ? "*" + s : s;
  } catch (e) { return s }
}
function niceStep(r) { const s = Math.pow(10, Math.floor(Math.log10(r))), m = r / s; return s * (m > 5 ? 10 : m > 2 ? 5 : m > 1 ? 2 : 1) }

/* =================================================================== curves (what drawGraph draws) */
const FN = new Map();
function compile(e, deg) {
  const hasMJ = typeof MJ !== "undefined" && !!MJ, key = (hasMJ ? "m" : "n") + (deg ? "d" : "r") + e;
  if (FN.has(key)) return FN.get(key);
  let f = null;
  try {
    const n = norm(e);
    if (hasMJ) { const cc = MJ.compile(n), sc = deg ? degFns() : {}; f = x => { const r = cc.evaluate(Object.assign({ x }, sc)); return typeof r === "number" ? r : NaN } }
    else { miniEval(n, { x: 1 }); f = x => miniEval(n, { x }) }
  } catch (err) { f = null }
  if (FN.size > 60) FN.clear();
  FN.set(key, f);
  return f;
}
function curves() {
  let g = ""; try { g = String(CALC.g || "") } catch (e) {}
  const ex = g.replace(/\bln\s*\(/g, "log(").split(";").map(s => s.trim().replace(/^y\s*=\s*/, "")).filter(Boolean);
  let P = null; try { P = typeof FC2UI === "object" && FC2UI.graphPaint ? FC2UI.graphPaint() : null } catch (e) { P = null }
  const cs = getComputedStyle(D.documentElement), col = n => cs.getPropertyValue(n).trim();
  const old = [col("--blue") || "#3B8BFF", col("--orange") || "#FF9A3D", "#2DD4BF", "#A78BFA", "#FB7185"];
  let deg = false; try { deg = !!CALC.deg } catch (e) {}
  return ex.map((e, k) => ({ k, text: e, f: compile(e, deg), name: P && P.names[k] ? P.names[k] : ysub(k + 1), col: P && P.cols[k] ? P.cols[k] : old[k % old.length] })).filter(c => c.f);
}

/* =================================================================== b398: the first window for a new curve
   Seth's playtest: y = x³ − 6x opened at x ±10, y ±1000 and its three zeros sat within a few pixels. The window for a
   new set of curves is fitted to their zeros and turning points (the same GEval.num as Analyze) found in −10…10, or
   in −1000…1000 when there are none there, with room on both sides. null = keep the window as it is (nothing found,
   or the default −10…10 already shows them). The y range is then drawGraph's own fit to the curve in that window. */
function fitWindow(exprs, deg) {
  const fs = (exprs || []).map(e => compile(String(e).replace(/\bln\s*\(/g, "log(").replace(/^y\s*=\s*/, ""), !!deg)).filter(Boolean);
  if (!fs.length) return null;
  const live = (f, x, h) => { const l = f(x - h), r = f(x + h); return fin(l) && l !== 0 && fin(r) && r !== 0 };
  const feats = (a, b, n) => {
    const xs = [], h = (b - a) / n;
    for (const f0 of fs) {
      const f = x => { try { return f0(x) } catch (e) { return NaN } }, z = num.zeros(f0, a, b, n);
      if (!z.all) z.pts.forEach(p => { if (live(f, p.x, h)) xs.push(p.x) });   /* not where it underflows to 0 (e^x far left) */
      num.extrema(f0, a, b, "min", n).pts.forEach(p => xs.push(p.x));
      num.extrema(f0, a, b, "max", n).pts.forEach(p => xs.push(p.x));
    }
    return xs.filter(fin);
  };
  /* −1000…1000 first, so zeros far out (x² − 400) count; a curve with many features there (sin x) keeps to −10…10 */
  let xs = feats(-1000, 1000, 1000), wide = true;
  if (!xs.length || xs.length > 12) { xs = feats(-10, 10, 800); wide = false }
  if (!xs.length) return null;
  const lo = Math.min(...xs), hi = Math.max(...xs), span = hi - lo;
  const pad = Math.max(0.3 * span, 0.15 * Math.max(Math.abs(lo), Math.abs(hi)), 1);
  let a = lo - pad, b = hi + pad;
  if (b - a < 4) { const m = (a + b) / 2; a = m - 2; b = m + 2 }
  if (!wide && b - a >= 18) return null;
  const st = niceStep((b - a) / 8);
  return [Math.floor(a / st) * st, Math.ceil(b / st) * st];
}

/* =================================================================== the Analyze button on the plot */
const ICON = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V184a8,8,0,0,0-16,0v31.63A88.13,88.13,0,0,1,40.37,136H72a8,8,0,0,0,0-16H40.37A88.13,88.13,0,0,1,120,40.37V72a8,8,0,0,0,16,0V40.37A88.13,88.13,0,0,1,215.63,120H184a8,8,0,0,0,0,16h31.63A88.13,88.13,0,0,1,136,215.63Z"/></svg>';
const COPY = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"/></svg>';
const G = { open: false, closing: 0, dead: null, tool: null, sel: 0, sel2: 1, x: null, a: null, b: null, live: null, pick: null, list: [], cur: null, sess: null, seq: 0, key: "", pad: null, off: [], note: "", noteT: 0, drag: null, back: false, wantPush: false };

/* b375: Tol Beta only until it has been tried on a phone (FC2on), or localStorage tol_geval = "1" for the checks on the old pages */
/* b378: the graph is the lesson sheet's (Work it out, not Field calc's embedded tools) and the sheet's line is the new calculator */
function lessonLine() { try { return G.host === "old" && !!(W.FC2on && W.FC2on()) && typeof view !== "undefined" && view !== "field" && !D.querySelector("#scrim.fc313e") && !!W.wioType378 } catch (e) { return false } }
function gateOn() { try { return !!(W.FC2on && W.FC2on()) || localStorage.getItem("tol_geval") === "1" } catch (e) { return false } }
function where(cv) { if (!gateOn()) return null; return cv.closest(".fc2-plot") ? "fc2" : cv.closest("#tbody") ? "old" : null }
function ensureBtn() {
  const cv = D.getElementById("gcv"); if (!cv || G.open) return;
  const host = where(cv);
  let anc = cv.previousElementSibling;
  if (!host) { if (anc && anc.classList.contains("ge-anc")) anc.remove(); return }
  if (!(anc && anc.classList.contains("ge-anc"))) {
    D.querySelectorAll(".ge-anc").forEach(e => e.remove());
    anc = D.createElement("div"); anc.className = "ge-anc";
    anc.innerHTML = `<button type="button" class="ge-btn" aria-label="Analyze graph: zero, minimum, intersect and more"><span class="ge-pill">${ICON}<span>Analyze</span></span></button>`;
    cv.parentNode.insertBefore(anc, cv);
    anc.firstChild.addEventListener("click", ev => { ev.preventDefault(); ev.stopPropagation(); open() });
  }
  let has = false; try { has = curves().length > 0 } catch (e) {}
  if (anc.hidden === has) anc.hidden = !has;
  let low = false; try { low = !!CALC.glab } catch (e) {}
  anc.classList.toggle("ge-low", low);
  if (host === "old") { const rd = D.getElementById("gread"); if (rd) rd.classList.toggle("ge-rd", has) }
}

/* =================================================================== the layer */
const TOOLS = [["value", "Value"], ["zero", "Zero"], ["min", "Min"], ["max", "Max"], ["isect", "Intersect"], ["slope", "Slope"], ["int", "Integral"], ["infl", "Inflection"]];
const TNAME = { value: "Value", zero: "Zero", min: "Min", max: "Max", isect: "Intersect", slope: "Slope", int: "Integral", infl: "Inflection" };
const SNAP = { zero: 1, min: 1, max: 1, isect: 1, infl: 1 };
const WORD = { zero: ["zero", "zeros"], min: ["minimum", "minimums"], max: ["maximum", "maximums"], isect: ["crossing", "crossings"], infl: ["inflection", "inflections"] };
const HINT0 = "Pick a tool. Drag on the graph to read it, pinch to zoom.";
const $ = s => G.ov ? G.ov.querySelector(s) : null;
const hap = () => { try { if (W.HAP266 && HAP266.fire) HAP266.fire("light", 0) } catch (e) {} };
const view = () => { const gx = CALC.gx || [-10, 10], gy = CALC.gya || [-1, 1]; return { x0: gx[0], x1: gx[1], y0: gy[0], y1: gy[1] } };
const curveBy = k => G.cs.find(c => c.k === k) || null;
const nm = c => `<b style="color:${c.col}">${c.name}</b>`;

function open() {
  dropLayer();
  if (G.open) return;
  const cv = D.getElementById("gcv"); if (!cv || !where(cv)) return;
  let cs = []; try { cs = curves() } catch (e) {}
  if (!cs.length) return;
  G.cv = cv; G.host = where(cv); G.cs = cs;
  G.from = D.activeElement && D.activeElement.classList && D.activeElement.classList.contains("ge-btn") ? D.activeElement : cv.parentNode.querySelector(".ge-btn");
  /* results belong to one set of curves (and one angle mode) */
  let key = ""; try { key = String(CALC.g) + "|" + (CALC.deg ? "d" : "r") } catch (e) {}
  if (key !== G.key) { G.key = key; G.list = []; G.cur = null; G.seq = 0 }
  G.tool = null; G.live = null; G.pick = null; G.sess = null; G.pad = null; G.drag = null; G.note = ""; G.cands = null; G.ck = "";
  G.sel = cs[0].k; G.sel2 = cs[1] ? cs[1].k : cs[0].k; fingers.clear();
  G.x = null; G.a = null; G.b = null;
  try { CALC.gm = undefined } catch (e) {}

  const ov = G.ov = D.createElement("div");
  ov.className = "ge-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Analyze graph"); ov.tabIndex = -1;
  let deg = false; try { deg = !!CALC.deg } catch (e) {}
  ov.innerHTML = `<div class="ge-top"><h2 class="ge-h">Analyze</h2><span class="ge-ang">${deg ? "DEG" : "RAD"}</span><span class="ge-sp"></span>
<button type="button" class="ge-z" data-a="zout" aria-label="Zoom out">−</button><button type="button" class="ge-z" data-a="zin" aria-label="Zoom in">+</button><button type="button" class="ge-z ge-zr" data-a="reset">Reset</button>
<button type="button" class="ge-close" data-a="close">Close</button></div>
<div class="ge-plot"><canvas class="ge-mk" aria-hidden="true"></canvas></div>
<div class="ge-read"><div class="ge-m" aria-live="polite"></div><div class="ge-s"></div></div>
<div class="ge-lowr"><div class="ge-chips" role="group" aria-label="Curve"${cs.length > 1 ? "" : " hidden"}></div>
<div class="ge-tools" role="group" aria-label="Tools"></div>
<div class="ge-res"><div class="ge-rh"><span>Results</span><button type="button" data-a="clear" hidden>Clear</button></div><div class="ge-list" role="list"></div></div>
<div class="ge-pad" hidden></div></div>`;
  G.mk = ov.querySelector(".ge-mk");
  /* the canvas comes back on Close. Until then a still copy of it (same classes, so the same size) holds its place:
     the page under the layer does not move or go blank while the layer fades in and out */
  G.cvStyle = cv.getAttribute("style");
  const ph = G.ph = D.createElement("canvas"); ph.className = cv.className + " ge-ph"; ph.setAttribute("aria-hidden", "true");
  if (G.cvStyle != null) ph.setAttribute("style", G.cvStyle);
  try { ph.width = cv.width; ph.height = cv.height; ph.getContext("2d").drawImage(cv, 0, 0) } catch (e) {}
  cv.parentNode.insertBefore(ph, cv);
  ov.querySelector(".ge-plot").insertBefore(cv, G.mk);
  cv.classList.add("ge-cv");
  /* everything under the layer is out of reach (no stray focus, no keypad) */
  G.inert = [];
  [...D.body.children].forEach(el => { if (el.tagName !== "SCRIPT" && el.tagName !== "STYLE" && !el.inert && !/toast/i.test(el.id || "")) { el.inert = true; G.inert.push(el) } });
  D.body.appendChild(ov);
  D.documentElement.classList.add("ge-on");
  G.open = true;

  const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); G.off.push(() => t.removeEventListener(ev, fn, o)) };
  on(ov, "click", onClick);
  on(cv, "pointerdown", onDown); on(cv, "pointermove", onMove); on(cv, "pointerup", onUp); on(cv, "pointercancel", onUp);
  on(W, "keydown", onKey, true); on(W, "paste", stopEv, true); on(W, "resize", onResize);
  on(W, "popstate", onPop); on(D, "visibilitychange", alive);
  try { history.pushState(Object.assign({}, history.state || {}, { ge: 1 }), ""); } catch (e) {}
  if (G.back) G.wantPush = true;
  renderAll();
  redraw();
  try { ov.focus({ preventScroll: true }) } catch (e) {}
}
function stopEv(e) { e.stopPropagation() }
function alive() {
  if (!G.open) return false;
  if (!G.ph || !G.ph.isConnected || D.getElementById("gcv") !== G.cv) { finishClose(true); return false }
  return true;
}
/* The layer cross-fades (in 200 ms, out 160 ms; nothing slides). Close: the real canvas goes back into the page at
   once (redrawn there, live again) and the layer fades out over it holding a still copy of the big plot, so nothing
   under the layer changes when the fade ends. */
function close(fromPop) {
  if (!G.open) return;
  finishClose(false, false, fromPop);
}
function dropLayer() { clearTimeout(G.closing); G.closing = 0; if (G.dead) { try { G.dead.remove() } catch (e) {} G.dead = null } }
function finishClose(lost, now, fromPop) {
  if (!G.open) return;
  G.open = false;
  /* b380: every close path takes its own history step off, once (a layer closed because the canvas was lost left it,
     so the next Back did nothing); not when the close came from Back itself */
  if (!fromPop) { try { if (history.state && history.state.ge) { G.back = true; history.back() } } catch (e) {} }
  G.off.forEach(f => { try { f() } catch (e) {} }); G.off = [];
  clearTimeout(G.noteT);
  const cv = G.cv, ph = G.ph, ov = G.ov;
  let quick = !!lost || !!now; try { quick = quick || matchMedia("(prefers-reduced-motion: reduce)").matches } catch (e) {}
  try {
    if (!quick) { const still = D.createElement("canvas"); still.className = "ge-cv"; still.width = cv.width; still.height = cv.height; still.getContext("2d").drawImage(cv, 0, 0); cv.parentNode.insertBefore(still, cv) }
  } catch (e) {}
  try {
    cv.classList.remove("ge-cv");
    if (G.cvStyle == null) cv.removeAttribute("style"); else cv.setAttribute("style", G.cvStyle);
    if (!lost && ph && ph.isConnected && !ph.parentNode.querySelector("#gcv")) ph.parentNode.insertBefore(cv, ph);
    else cv.remove();
  } catch (e) {}
  try { if (ph) ph.remove() } catch (e) {}
  (G.inert || []).forEach(el => { try { el.inert = false } catch (e) {} }); G.inert = [];
  D.documentElement.classList.remove("ge-on");
  G.ov = G.mk = G.cv = G.ph = null; G.tool = null; G.live = null; G.pad = null; G.drag = null;
  dropLayer();
  if (quick) { try { ov.remove() } catch (e) {} }
  else { G.dead = ov; ov.classList.add("ge-out"); ov.inert = true; G.closing = setTimeout(dropLayer, 180) }
  try { CALC.gm = undefined } catch (e) {}
  try { if (typeof FC2UI === "object" && FC2UI.mounted && FC2UI.mounted() && FC2UI.tab() === "graph") FC2UI.fit(); else { try { if (_fit) _fit.call(W) } catch (e) {} if (typeof gSync === "function") gSync(); else drawGraph() } } catch (e) {}
  try { const b = D.querySelector(".ge-anc .ge-btn"); if (b && !b.closest("[hidden]")) b.focus({ preventScroll: true }) } catch (e) {}
}
function onPop() {
  if (G.back) { G.back = false; if (G.wantPush && G.open) { G.wantPush = false; try { history.pushState(Object.assign({}, history.state || {}, { ge: 1 }), "") } catch (e) {} } return }
  if (G.open) close(true);
}
/* a Close whose history step has not come back yet, when the layer is long gone */
W.addEventListener("popstate", () => { if (!G.open && G.back) { G.back = false; G.wantPush = false } });
function onResize() { if (alive()) { try { drawGraph() } catch (e) {} } }
function redraw() { try { if (typeof gSync === "function") gSync(); else drawGraph() } catch (e) { try { drawGraph() } catch (x) {} } }

/* ---------- keys: Escape closes; a hardware keyboard types into the number pad only ---------- */
function onKey(e) {
  e.stopPropagation();
  const k = e.key;
  if (k === "Escape") { e.preventDefault(); if (G.pad) padClose(); else close(); return }
  if (G.pad) {
    if (/^[0-9]$/.test(k)) { e.preventDefault(); padKey(k) }
    else if (k === "." || k === ",") { e.preventDefault(); padKey(".") }
    else if (k === "-") { e.preventDefault(); padKey("neg") }
    else if (k === "Backspace") { e.preventDefault(); padKey("del") }
    else if (k === "Enter") { e.preventDefault(); padKey("ok") }
  }
}

/* ---------- taps on the layer's own controls ---------- */
function onClick(e) {
  const t = e.target.closest("[data-a],[data-tool],[data-k],[data-f],[data-p],[data-r],[data-cp]");
  if (!t || !G.open || !alive()) return;
  if (t.getAttribute("aria-disabled") === "true") { if (t.dataset.tool === "isect") say("Intersect needs two curves on the graph.") ; return }
  const d = t.dataset;
  if (d.a === "close") return close();
  if (d.a === "zin" || d.a === "zout") { try { gZoom(d.a === "zin" ? 1 / 1.4 : 1.4, (G.cv.clientWidth || 2) / 2) } catch (x) {} return }
  if (d.a === "reset") { try { gReset() } catch (x) {} return }
  if (d.a === "clear") { G.list = []; G.cur = null; G.sess = null; renderList(); paint(); return }
  if (d.tool) return setTool(G.tool === d.tool ? null : d.tool);
  if (d.k !== undefined) return pickCurve(+d.k);
  if (d.f) return padOpen(d.f);
  if (d.p) return padKey(d.p);
  if (d.cp !== undefined) return send(+d.cp);
  if (d.r !== undefined) return recall(+d.r);
}
function say(t) { G.note = t; clearTimeout(G.noteT); G.noteT = setTimeout(() => { G.note = ""; if (G.open) renderRead() }, 2600); renderRead() }

function setTool(t) {
  G.tool = t; G.live = null; G.pick = null; G.sess = null; G.pad = null; G.note = ""; G.cands = null; G.ck = "";
  try { CALC.gm = undefined } catch (e) {}
  const v = view(), w = v.x1 - v.x0, st = niceStep(w / 10);
  const rd = x => parseFloat((Math.round(x / st) * st).toPrecision(12));
  if (t === "value" || t === "slope") { if (!(G.x >= v.x0 && G.x <= v.x1)) G.x = rd(v.x0 + w * 0.6); measure() }
  if (t === "int") { if (!(G.a >= v.x0 && G.b <= v.x1 && G.b > G.a)) { G.a = rd(v.x0 + w * 0.3); G.b = rd(v.x0 + w * 0.7); if (!(G.b > G.a)) { G.a = v.x0 + w * 0.3; G.b = v.x0 + w * 0.7 } } measure() }
  if (SNAP[t]) { const c = cands(); if (c.pts.length === 1) { G.pick = 0; G.live = reading(c.pts[0]); keep(G.live) } }
  renderAll(); redraw();
}
function pickCurve(k) {
  if (!curveBy(k)) return;
  if (G.tool === "isect") { if (k === G.sel || k === G.sel2) return; G.sel2 = G.sel; G.sel = k }
  else { if (k === G.sel) return; if (k === G.sel2) G.sel2 = G.sel; G.sel = k }
  G.live = null; G.pick = null; G.sess = null; G.cands = null; G.ck = "";
  if (G.tool === "slope" || G.tool === "int") measure();
  if (SNAP[G.tool]) { const c = cands(); if (c.pts.length === 1) { G.pick = 0; G.live = reading(c.pts[0]); keep(G.live) } }
  renderAll(); paint();
}

/* ---------- what the tool finds in the window ---------- */
function cands() {
  const v = view(), t = G.tool;
  const key = [t, G.sel, G.sel2, v.x0, v.x1, G.key].join("|");
  if (G.cands && G.ck === key) return G.cands;
  const c = curveBy(G.sel), c2 = curveBy(G.sel2);
  let r = { pts: [] };
  try {
    if (!c) r = { pts: [] };
    else if (t === "zero") r = num.zeros(c.f, v.x0, v.x1);
    else if (t === "min" || t === "max") { r = num.extrema(c.f, v.x0, v.x1, t); if (!r.pts.length && r.edge) r = { pts: [r.edge], edgeOnly: true } }
    else if (t === "isect") r = c2 && c2 !== c ? num.intersections(c.f, c2.f, v.x0, v.x1) : { pts: [] };
    else if (t === "infl") r = num.inflections(c.f, v.x0, v.x1);
  } catch (e) { r = { pts: [] } }
  r.pts.forEach(p => { if (p.y === undefined) p.y = 0 });
  G.cands = r; G.ck = key;
  if (G.pick != null && !r.pts[G.pick]) G.pick = null;
  return r;
}
function reading(p) {
  const t = G.tool, r = { tool: t, k: G.sel, x: p.x, y: p.y };
  if (t === "isect") r.k2 = G.sel2;
  if (p.edge) r.edge = p.edge;
  return r;
}
/* Value, Slope and Integral read at G.x or between G.a and G.b. quick (b380, while a finger drags): the area gets at
   most QUICK function calls; when that is not enough the reading says so and the full pass runs when the finger lifts */
const QUICK = 25000;
function measure(quick) {
  const t = G.tool, v = view(), c = curveBy(G.sel);
  if (t === "value") G.live = { tool: t, x: G.x, ys: G.cs.map(q => ({ k: q.k, y: num.value(q.f, G.x) })) };
  else if (t === "slope" && c) {
    const s = num.slope(c.f, G.x, v.x1 - v.x0);
    G.live = s.bad ? { tool: t, k: c.k, x: G.x, bad: s.bad } : { tool: t, k: c.k, x: G.x, y: s.y, d: s.d };
  } else if (t === "int" && c) {
    const s = num.integral(c.f, G.a, G.b, quick ? QUICK : 0);
    G.live = s.capped && quick ? { tool: t, k: c.k, a: G.a, b: G.b, busy: true } : s.bad ? { tool: t, k: c.k, a: G.a, b: G.b, bad: s.bad } : { tool: t, k: c.k, a: G.a, b: G.b, v: s.v };
  }
}
const BAD = { undef: "The curve is not defined there.", corner: "No single slope here: the curve has a corner.", wild: "No slope here: the curve jumps or runs off.",
  gap: "Not defined everywhere between the bounds.", pole: "No finite area: the curve runs off between the bounds." };
function badText(r) { return r.tool === "int" ? (r.bad === "gap" ? BAD.gap : BAD.pole) : BAD[r.bad] || BAD.undef }

/* ---------- the results list ---------- */
function same(p, q) {
  if (p.tool !== q.tool || p.k !== q.k || p.k2 !== q.k2) return false;
  const v = view(), tol = 1e-7 * (v.x1 - v.x0);
  if (p.tool === "int") return Math.abs(p.a - q.a) < tol && Math.abs(p.b - q.b) < tol;
  return Math.abs(p.x - q.x) < tol;
}
function keep(r, fresh) {
  if (!r || r.bad || r.busy) return;
  if (r.tool === "value" && !r.ys.some(q => q.y != null)) return;
  const cont = !SNAP[r.tool];
  let it = null;
  if (cont && !fresh && G.sess != null) it = G.list.find(q => q.id === G.sess) || null;
  if (!it) it = G.list.find(q => same(q.r, r)) || null;
  if (it) it.r = r;
  else { it = { id: ++G.seq, r }; G.list.push(it); if (G.list.length > 24) G.list.shift() }
  if (cont) G.sess = it.id;
  G.cur = it.id;
  renderList(true);
}
function primary(r) {
  if (r.tool === "zero" || r.tool === "isect" || r.tool === "infl") return ["x", r.x];
  if (r.tool === "min" || r.tool === "max") return ["y", r.y];
  if (r.tool === "slope") return ["dy/dx", r.d];
  if (r.tool === "int") return ["area", r.v];
  const q = r.ys.find(q => q.y != null); return ["y", q ? q.y : NaN];
}
function send(id) {
  const it = G.list.find(q => q.id === id); if (!it) return;
  const [lab, v] = primary(it.r), s = plainNum(v);
  if (s == null) return say("That number can't be copied.");
  const shown = fmt(v);
  let done = false;
  if (G.host === "fc2") {
    try { const c = FC2UI.core(); if (c.typeText(glue(c, s))) { done = true; try { FC2UI.render() } catch (e) {} say(`${lab} = ${shown} is on the Calc line.`) } } catch (e) {}
  } else if (lessonLine()) {
    /* b378: opened from a lesson's Work it out: onto that sheet's own line (its draft), not the Field calc line */
    try { if (W.wioType378 && wioType378(s)) { done = true; say(`${lab} = ${shown} is on the Calculator line.`) } } catch (e) {}
  }
  if (!done) copyText(s, ok => say(ok ? `${lab} = ${shown} copied.` : "Couldn't copy."));
}
function copyText(t, cb) {
  const fb = () => { try { const ta = D.createElement("textarea"); ta.value = t; ta.readOnly = true; ta.style.cssText = "position:fixed;left:-99px;top:0;opacity:0"; G.ov.appendChild(ta); ta.select(); const ok = D.execCommand("copy"); ta.remove(); cb(!!ok) } catch (e) { cb(false) } };
  try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(() => cb(true), fb); return } } catch (e) {}
  fb();
}
/* tap a result: its tool and curve come back and the window centres on it */
function recall(id) {
  const it = G.list.find(q => q.id === id); if (!it) return;
  const r = it.r, v = view();
  let w = v.x1 - v.x0, cx = r.x;
  G.tool = r.tool; G.pad = null; G.note = "";
  if (r.k !== undefined && curveBy(r.k)) { if (r.k2 !== undefined && curveBy(r.k2)) G.sel2 = r.k2; else if (G.sel2 === r.k) G.sel2 = G.sel; G.sel = r.k }
  if (r.tool === "int") { G.a = r.a; G.b = r.b; cx = (r.a + r.b) / 2; w = Math.max(w, Math.abs(r.b - r.a) * 1.5) }
  if (r.tool === "value" || r.tool === "slope") G.x = r.x;
  G.live = r; G.cur = id; G.sess = SNAP[r.tool] ? null : id; G.pick = null; G.cands = null; G.ck = "";
  try {
    CALC.gx = [cx - w / 2, cx + w / 2];
    const yc = r.tool === "int" || r.tool === "value" ? null : r.y;
    if (CALC.gy && fin(yc)) { const h = CALC.gy[1] - CALC.gy[0]; CALC.gy = [yc - h / 2, yc + h / 2] }
  } catch (e) {}
  if (SNAP[r.tool]) { const c = cands(), tol = 1e-6 * w; const i = c.pts.findIndex(p => Math.abs(p.x - r.x) < tol); G.pick = i >= 0 ? i : null }
  renderAll(); redraw();
}

/* ---------- one finger on the plot works the tool (two fingers stay pan and pinch, the old code) ---------- */
const fingers = new Set();
function xAt(e) { const r = G.cv.getBoundingClientRect(), v = view(), w = G.cv.clientWidth || 1; return v.x0 + (e.clientX - r.left - G.cv.clientLeft) / w * (v.x1 - v.x0) }
function onDown(e) {
  if (e.pointerType !== "mouse") fingers.add(e.pointerId);
  if (!G.tool || G.pad) return;
  if (fingers.size > 1) { if (G.drag) { G.drag = null } return }
  if (e.pointerType === "mouse" && e.button !== 0) return;
  G.drag = { id: e.pointerId, h: null };
  if (G.tool === "int") { const v = view(), w = G.cv.clientWidth || 1, px = x => (x - v.x0) / (v.x1 - v.x0) * w, r = G.cv.getBoundingClientRect(), p = e.clientX - r.left; G.drag.h = Math.abs(p - px(G.a)) <= Math.abs(p - px(G.b)) ? "a" : "b" }
  track(e);
}
function onMove(e) { if (G.drag && G.drag.id === e.pointerId && fingers.size < 2) track(e) }
/* b380: a drag measures at most once a frame (the area reran on every pointermove) */
let rafM = 0;
function measureSoon() {
  if (rafM) return;
  rafM = requestAnimationFrame(() => { rafM = 0; if (!G.open || !G.tool || SNAP[G.tool]) return; measure(true); renderRead(); paint() });
}
function onUp(e) {
  fingers.delete(e.pointerId);
  if (!G.drag || G.drag.id !== e.pointerId) return;
  G.drag = null;
  /* the last position, in full (a pending frame, or a quick area that ran out of calls) */
  if (rafM || (G.live && G.live.busy)) { if (rafM) { cancelAnimationFrame(rafM); rafM = 0 } measure(); renderRead(); paint() }
  if (e.type === "pointercancel") return;
  if (G.live && !G.live.bad) keep(G.live);
  renderRead(); paint();
}
function track(e) {
  const t = G.tool, v = view(), w = v.x1 - v.x0, x = xAt(e);
  if (SNAP[t]) {
    const c = cands(); if (!c.pts.length) return;
    let best = 0; c.pts.forEach((p, i) => { if (Math.abs(p.x - x) < Math.abs(c.pts[best].x - x)) best = i });
    if (best !== G.pick) { G.pick = best; G.live = reading(c.pts[best]); hap(); renderRead(); paint() }
    return;
  }
  const st = niceStep(w / (G.cv.clientWidth || 300)), xs = parseFloat((Math.round(Math.min(v.x1, Math.max(v.x0, x)) / st) * st).toPrecision(12));
  if (t === "int") {
    const h = G.drag.h;
    if (xs === G[h]) return;
    G[h] = xs;
    if (G.a > G.b) { const s = G.a; G.a = G.b; G.b = s; G.drag.h = h === "a" ? "b" : "a" }
  } else { if (xs === G.x) return; G.x = xs }
  measureSoon();
}

/* ---------- the number pad (typed x and bounds; the system keyboard is never used) ---------- */
function padOpen(f) { G.pad = { f, s: "" }; G.drag = null; renderAll() }
function padClose() { G.pad = null; renderAll() }
function padVal(s) { const m = /^(-?)(\d*\.?\d*)(π?)$/.exec(s); if (!m || (!m[2] && !m[3]) || m[2] === ".") return null; const v = (m[2] ? parseFloat(m[2]) : 1) * (m[3] ? Math.PI : 1) * (m[1] ? -1 : 1); return fin(v) ? v : null }
function padKey(k) {
  const P = G.pad; if (!P) return;
  let s = P.s;
  if (k === "x") return padClose();
  if (k === "ok") {
    const v = padVal(s); if (v == null) return say("Type a number first.");
    if (P.f === "x") G.x = v;
    else { G[P.f] = v; if (G.a > G.b) { const t = G.a; G.a = G.b; G.b = t } if (G.a === G.b) return say("The two bounds are the same.") }
    G.pad = null; measure();
    /* bring a typed point into the window */
    try { const vw = view(), w = vw.x1 - vw.x0, lo = P.f === "x" ? G.x : G.a, hi = P.f === "x" ? G.x : G.b;
      if (lo < vw.x0 || hi > vw.x1) { const cx = (lo + hi) / 2, nw = Math.max(w, (hi - lo) * 1.5); CALC.gx = [cx - nw / 2, cx + nw / 2] } } catch (e) {}
    if (G.live && !G.live.bad) keep(G.live, P.f === "x");
    renderAll(); redraw(); return;
  }
  if (k === "del") s = s.slice(0, -1);
  else if (k === "neg") s = s[0] === "-" ? s.slice(1) : "-" + s;
  else if (k === "pi") { if (!/π/.test(s)) s += "π" }
  else if (k === ".") { if (!/[.π]/.test(s)) s += "." }
  else if (/^\d$/.test(k)) { if (!/π/.test(s) && s.replace(/\D/g, "").length < 12) s += k }
  P.s = s; renderRead();
}

/* ---------- drawing the layer's text ---------- */
function renderAll() { renderChips(); renderTools(); renderRead(); renderList(); renderPad() }
function renderChips() {
  const box = $(".ge-chips"); if (!box || G.cs.length < 2) return;
  const t = G.tool, all = t === "value";
  box.classList.toggle("ge-all", all);
  box.innerHTML = G.cs.map(c => {
    const on = !all && (c.k === G.sel || (t === "isect" && c.k === G.sel2));
    return `<button type="button" class="ge-c${on ? " on" : ""}" data-k="${c.k}" aria-pressed="${on}" style="--c:${c.col}" title="${esc(c.text)}"><i></i><span>${c.name}</span></button>`;
  }).join("");
  const on = box.querySelector(".ge-c.on"); if (on) { try { const l = on.offsetLeft, r = l + on.offsetWidth; if (l < box.scrollLeft || r > box.scrollLeft + box.clientWidth) box.scrollLeft = Math.max(0, l - 24) } catch (e) {} }
}
function renderTools() {
  const box = $(".ge-tools"); if (!box) return;
  box.innerHTML = TOOLS.map(([id, lab]) => {
    const off = id === "isect" && G.cs.length < 2;
    return `<button type="button" class="ge-t${G.tool === id ? " on" : ""}" data-tool="${id}" aria-pressed="${G.tool === id}"${off ? ' aria-disabled="true"' : ""}>${lab}</button>`;
  }).join("");
}
function val(l, v, scale) { return `<span class="ge-v"><span class="ge-l">${l} = </span>${fmt(v, scale)}</span>` }
function lineOf(r) {
  const v = view(), sx = Math.max(Math.abs(v.x0), Math.abs(v.x1), v.x1 - v.x0), sy = Math.max(Math.abs(v.y0), Math.abs(v.y1), v.y1 - v.y0);
  const c = r.k !== undefined ? curveBy(r.k) : null, n = c ? nm(c) : "";
  if (r.tool === "value") return `${val("x", r.x, sx)} ` + r.ys.map(q => { const cc = curveBy(q.k); return cc ? `<span class="ge-v">${nm(cc)}<span class="ge-l"> = </span>${q.y == null ? "undefined" : fmt(q.y, sy)}</span>` : "" }).join(" ");
  if (r.tool === "zero") return `${n} <span class="ge-w">zero</span> ${val("x", r.x, sx)}`;
  if (r.tool === "min" || r.tool === "max") return `${n} <span class="ge-w">${r.edge ? (r.tool === "min" ? "lowest in view" : "highest in view") : r.tool}</span> ${val("x", r.x, sx)} ${val("y", r.y, sy)}`;
  if (r.tool === "isect") { const c2 = curveBy(r.k2); return `${n} <span class="ge-w">and</span> ${c2 ? nm(c2) : ""} ${val("x", r.x, sx)} ${val("y", r.y, sy)}` }
  if (r.tool === "infl") return `${n} <span class="ge-w">inflection</span> ${val("x", r.x, sx)} ${val("y", r.y, sy)}`;
  if (r.tool === "slope") return r.bad ? `${n} <span class="ge-w">at</span> ${val("x", r.x, sx)}` : `${n} ${val("dy/dx", r.d)} <span class="ge-w">at</span> ${val("x", r.x, sx)}`;
  if (r.tool === "int") return r.bad || r.busy ? `${n} <span class="ge-w">area${r.busy ? " …" : ""}</span>` : `${n} ${val("area", r.v)}`;
  return "";
}
function tangentText(r) {
  const c0 = r.y - r.d * r.x, m = fmt(r.d), k = fmt(Math.abs(c0), Math.max(1, Math.abs(r.y), Math.abs(r.d * r.x)));
  return "tangent y = " + (m === "0" ? fmt(r.y) : (m === "1" ? "x" : m === "−1" ? "−x" : m + "x") + (k === "0" ? "" : (c0 < 0 ? " − " : " + ") + k));
}
function fld(f, lab, v) { const vw = view(); return `<button type="button" class="ge-f" data-f="${f}"><span>${lab}</span><b>${fmt(v, vw.x1 - vw.x0)}</b></button>` }
function renderRead() {
  const m = $(".ge-m"), s = $(".ge-s"); if (!m) return;
  const t = G.tool, r = G.live;
  let main = "", sub = "", cls = "";
  if (G.pad) {
    const lab = G.pad.f === "x" ? "x" : G.pad.f === "a" ? "from x" : "to x";
    main = `<span class="ge-typing"><span class="ge-w">${lab} =</span> <span class="ge-v">${esc(G.pad.s.replace(/^-/, "−")) || ""}</span><i class="ge-caret"></i></span>`;
    sub = `<span class="ge-hint">${G.note ? esc(G.note) : "Type a number, then OK."}</span>`;
  } else if (!t) {
    let tr = ""; try { if (CALC.gm !== undefined) { const g = D.getElementById("gread"); tr = g ? g.textContent.trim() : "" } } catch (e) {}
    main = tr ? `<span class="ge-v">${esc(tr)}</span>` : "";
    sub = `<span class="ge-hint">${esc(G.note || HINT0)}</span>`;
    if (!tr) { main = sub; sub = ""; cls = "ge-solo" }
  } else if (SNAP[t]) {
    const c = cands(), n = c.pts.length, wd = WORD[t];
    const c1 = curveBy(G.sel), c2 = curveBy(G.sel2);
    if (r) main = lineOf(r);
    else if (c.all) main = t === "isect" && c1 && c2 ? `${nm(c1)} <span class="ge-w">and</span> ${nm(c2)} <span class="ge-w">are the same curve in view</span>` : `${c1 ? nm(c1) + " " : ""}<span class="ge-w">${c1 ? "is zero" : "Zero"} everywhere in view</span>`;
    else if (!n) main = `<span class="ge-w">No ${wd[0]} found in view</span>`;
    else main = `<span class="ge-w">${n} ${wd[n === 1 ? 0 : 1]} in view</span>`;
    let h;
    if (t === "isect" && G.cs.length < 2) h = "Intersect needs two curves on the graph.";
    else if (c.all) h = t === "isect" ? "Every point in view is on both curves. Pan or zoom to look elsewhere." : "Every x in view is a zero. Pan or zoom to look elsewhere.";
    else if (!n) h = c.pole && t !== "infl" ? "A jump across an asymptote is not a " + wd[0] + ". Pan or zoom to look elsewhere." : "Pan or zoom to look elsewhere.";
    else if (c.edgeOnly) h = "No turning point in view. This is the edge of the window.";
    else if (n === 1) h = "The only one in view. Pan or zoom to look elsewhere.";
    else h = r ? `${n} in view. Tap near another ring.` : "Tap near a ring on the graph.";
    sub = `<span class="ge-hint">${esc(G.note || h)}</span>`;
  } else if (t === "value") {
    main = r ? lineOf(r) : "";
    sub = fld("x", "x =", G.x) + `<span class="ge-hint">${esc(G.note || "Drag on the graph, or tap x to type.")}</span>`;
  } else if (t === "slope") {
    main = r ? lineOf(r) : "";
    sub = fld("x", "x =", G.x) + `<span class="ge-hint">${esc(G.note || (r && r.bad ? badText(r) : r ? tangentText(r) : ""))}</span>`;
  } else if (t === "int") {
    main = r ? lineOf(r) : "";
    sub = fld("a", "from", G.a) + fld("b", "to", G.b) + `<span class="ge-hint">${esc(G.note || (r && r.bad ? badText(r) : r && r.busy ? "Let go to work out the area." : "Drag the handles."))}</span>`;
  }
  m.className = "ge-m" + (cls ? " " + cls : "");
  if (m.innerHTML !== main) m.innerHTML = main;
  if (s.innerHTML !== sub) s.innerHTML = sub;
}
function rowText(r) {
  const c = r.k !== undefined ? curveBy(r.k) : null;
  if (r.tool === "isect") { const c2 = curveBy(r.k2); return `${TNAME[r.tool]} ${c ? c.name : ""}, ${c2 ? c2.name : ""}` }
  if (r.tool === "value") return "Value";
  return `${r.edge ? (r.tool === "min" ? "Lowest" : "Highest") : TNAME[r.tool]} ${c ? c.name : ""}`;
}
function rowVals(r) {
  const v = view(), sx = Math.max(Math.abs(v.x0), Math.abs(v.x1), v.x1 - v.x0), sy = Math.max(Math.abs(v.y0), Math.abs(v.y1), v.y1 - v.y0);
  const kv = (l, t) => `<span class="ge-l">${l} = </span>${t}`, sep = `<span class="ge-l">, </span>`;
  if (r.tool === "zero") return kv("x", fmt(r.x, sx));
  if (r.tool === "slope") return kv("dy/dx", fmt(r.d)) + `<span class="ge-l"> at </span>` + kv("x", fmt(r.x, sx));
  if (r.tool === "int") return kv("area", fmt(r.v)) + sep + kv("x", fmt(r.a, sx)) + `<span class="ge-l"> to </span>` + fmt(r.b, sx);
  if (r.tool === "value") {
    /* as many curves as fit on the line; the rest are one tap away (the row brings the full reading back) */
    const ys = r.ys.filter(q => curveBy(q.k)), one = G.cs.length < 2;
    let out = kv("x", fmt(r.x, sx)), len = 4 + fmt(r.x, sx).length, n = 0;
    for (const q of ys) { const t = q.y == null ? "undefined" : fmt(q.y, sy), nmq = one ? "y" : curveBy(q.k).name; if (n && len + nmq.length + t.length + 5 > 34) break; out += sep + kv(nmq, t); len += nmq.length + t.length + 5; n++ }
    if (n < ys.length) out += `<span class="ge-l">, +${ys.length - n} more</span>`;
    return out;
  }
  return kv("x", fmt(r.x, sx)) + sep + kv("y", fmt(r.y, sy));
}
const plain = h => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
function renderList(toEnd) {
  const box = $(".ge-list"), cl = $(".ge-rh button"); if (!box) return;
  cl.hidden = !G.list.length;
  if (!G.list.length) { box.innerHTML = `<p class="ge-none">What you find is kept here.</p>`; return }
  const fc2 = G.host === "fc2" || lessonLine();
  box.innerHTML = G.list.map(it => {
    const r = it.r, c = r.k !== undefined ? curveBy(r.k) : null, lab = primary(r)[0];
    return `<div class="ge-row${it.id === G.cur ? " on" : ""}" role="listitem"><button type="button" class="ge-rb" data-r="${it.id}" aria-label="${esc(rowText(r) + ": " + plain(rowVals(r)))}. Show on the graph"><i style="background:${c ? c.col : "var(--mu)"}"></i><span class="ge-rx"><span class="ge-rt">${esc(rowText(r))}</span><span class="ge-rv">${rowVals(r)}</span></span></button><button type="button" class="ge-cp" data-cp="${it.id}" aria-label="${fc2 ? "Put " + lab + " on the Calc line" : "Copy " + lab}">${COPY}</button></div>`;
  }).join("");
  const on = box.querySelector(".ge-row.on");
  if (toEnd && on) { try { const t = on.offsetTop - box.offsetTop; if (t < box.scrollTop || t + on.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = t - (box.clientHeight - on.offsetHeight) } catch (e) {} }
}
function renderPad() {
  const pad = $(".ge-pad"), low = $(".ge-lowr"); if (!pad) return;
  pad.hidden = !G.pad; low.classList.toggle("ge-padon", !!G.pad);
  if (!G.pad) { pad.innerHTML = ""; return }
  if (pad.firstChild) return;
  const K = [["7"], ["8"], ["9"], ["del", "⌫", "Delete"], ["4"], ["5"], ["6"], ["neg", "±", "Plus or minus"], ["1"], ["2"], ["3"], ["pi", "π", "times pi"], ["0"], ["."], ["x", "Cancel"], ["ok", "OK"]];
  pad.innerHTML = K.map(([id, lab, al]) => `<button type="button" class="ge-k${id === "ok" ? " ok" : /^\d$|^\.$/.test(id) ? " dg" : ""}" data-p="${id}"${al ? ` aria-label="${al}"` : ""}>${lab || id}</button>`).join("");
}

/* ---------- drawing the marks over the plot ---------- */
function paint() {
  if (!G.open || !G.mk || !G.cv) return;
  const cv = G.cv, mk = G.mk, w = cv.clientWidth, h = cv.clientHeight, dpr = W.devicePixelRatio || 1;
  if (!w || !h) return;
  if (mk.width !== Math.round(w * dpr) || mk.height !== Math.round(h * dpr)) { mk.width = Math.round(w * dpr); mk.height = Math.round(h * dpr) }
  const c = mk.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  const v = view(), X = x => (x - v.x0) / (v.x1 - v.x0) * w, Y = y => h - (y - v.y0) / (v.y1 - v.y0) * h;
  const cs = getComputedStyle(D.documentElement), col = n => cs.getPropertyValue(n).trim();
  const bg = col("--s1") || "#171B21", tx = col("--tx") || "#E9EDF2", mu = col("--mu") || "#8D98A7";
  const inY = y => y > -12 && y < h + 12, inX = x => x > -12 && x < w + 12;
  const dot = (x, y, color, big) => { if (!inX(x) || !inY(y)) return; c.beginPath(); c.arc(x, y, big ? 7.5 : 5.5, 0, 6.3); c.fillStyle = bg; c.fill(); c.beginPath(); c.arc(x, y, big ? 5 : 3.5, 0, 6.3); c.fillStyle = color; c.fill() };
  const ring = (x, y, color) => { if (!inX(x) || !inY(y)) return; c.beginPath(); c.arc(x, y, 5, 0, 6.3); c.fillStyle = bg; c.fill(); c.lineWidth = 2; c.strokeStyle = color; c.stroke() };
  const guide = (x, color) => { if (!inX(x)) return; c.save(); c.strokeStyle = color; c.lineWidth = 1; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); c.restore() };
  const t = G.tool, r = G.live, cur = curveBy(G.sel);
  /* 1. the shaded area and its two handles */
  if (t === "int" && cur && fin(G.a) && fin(G.b)) {
    const pa = Math.max(0, X(G.a)), pb = Math.min(w, X(G.b)), z = Math.min(h, Math.max(0, Y(0)));
    if (pb > pa && !(r && r.bad)) {
      c.save(); c.globalAlpha = 0.24; c.fillStyle = cur.col;
      for (let p = pa; p < pb; p += 1) { const x = v.x0 + (p + 0.5) / w * (v.x1 - v.x0); let y; try { y = cur.f(x) } catch (e) { y = NaN } if (!fin(y)) continue; const py = Math.min(h, Math.max(0, Y(y))); c.fillRect(p, Math.min(py, z), Math.min(1, pb - p) + 0.3, Math.abs(py - z)) }
      c.restore();
    }
    [["a", G.a], ["b", G.b]].forEach(([id, xv]) => { const x = X(xv); if (!inX(x)) return;
      c.strokeStyle = cur.col; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      const gy = h / 2, on = G.drag && G.drag.h === id; c.beginPath(); if (c.roundRect) c.roundRect(x - 7, gy - 18, 14, 36, 7); else c.rect(x - 7, gy - 18, 14, 36); c.fillStyle = on ? cur.col : bg; c.fill(); c.lineWidth = 1.5; c.stroke();
      c.strokeStyle = on ? bg : cur.col; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 2, gy - 6); c.lineTo(x - 2, gy + 6); c.moveTo(x + 2, gy - 6); c.lineTo(x + 2, gy + 6); c.stroke() });
  }
  /* 2. kept results: small dots */
  G.list.forEach(it => { const q = it.r; if (it.id === G.cur || q.tool === "int" || q.tool === "value" || q.tool === "slope" || (t && q.tool !== t)) return; const cc = curveBy(q.k); if (!cc || !fin(q.y === undefined ? 0 : q.y)) return; dot(X(q.x), Y(q.tool === "zero" ? 0 : q.y), cc.col, false) });
  /* 3. what the tool can snap to: rings */
  if (SNAP[t] && cur) { const cd = cands(); cd.pts.forEach((p, i) => { if (i !== G.pick) ring(X(p.x), Y(p.y), cur.col) }) }
  /* 4. the current reading */
  if (r && !r.bad) {
    if (r.tool === "value") { guide(X(r.x), tx); r.ys.forEach(q => { const cc = curveBy(q.k); if (cc && q.y != null) dot(X(r.x), Y(q.y), cc.col, true) }) }
    else if (r.tool === "slope" && cur) {
      const y0 = r.y + r.d * (v.x0 - r.x), y1 = r.y + r.d * (v.x1 - r.x);
      c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.strokeStyle = tx; c.lineWidth = 1.5; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(0, Y(y0)); c.lineTo(w, Y(y1)); c.stroke(); c.restore();
      dot(X(r.x), Y(r.y), cur.col, true);
    } else if (SNAP[r.tool]) { const cc = curveBy(r.k); if (cc) { guide(X(r.x), mu); dot(X(r.x), Y(r.tool === "zero" ? 0 : r.y), cc.col, true) } }
  } else if (r && r.bad && r.tool === "slope") guide(X(r.x), mu);
}
function afterDraw() {
  if (!alive()) return;
  if (G.tool && SNAP[G.tool]) { const k = G.ck; cands(); if (G.ck !== k) renderRead() }
  else if (!G.tool) renderRead();
  paint();
}

/* the old tools page sizes its keys around #gcv (fit29, v288): while the layer holds the canvas that sum would be
   wrong and the page under the layer would shift, so it waits; Close runs it once */
let _fit = null;
try { _fit = fit29; fit29 = function () { if (G.open) return; return _fit.apply(this, arguments) } } catch (e) { _fit = null }

/* =================================================================== drawGraph, wrapped once more (outermost) */
try {
  const _dg = drawGraph;
  drawGraph = function () {
    if (G.open && G.tool) { try { CALC.gm = undefined } catch (e) {} }
    const r = _dg.apply(this, arguments);
    try { if (G.open) afterDraw(); else ensureBtn() } catch (e) {}
    return r;
  };
} catch (e) {}

/* =================================================================== CSS */
try {
  const s = D.createElement("style"); s.id = "css-geval";
  s.textContent = `
.ge-anc{position:relative;height:0;flex:none;margin:0;padding:0;z-index:3;pointer-events:none}
.ge-anc[hidden]{display:none}
.ge-btn{position:absolute;top:0;right:0;height:44px;min-width:44px;padding:7px 7px 0 12px;margin:0;border:0;background:none;display:flex;align-items:flex-start;pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.ge-anc.ge-low .ge-btn{top:20px}
.ge-pill{display:flex;align-items:center;gap:5px;height:30px;padding:0 11px 0 8px;border-radius:15px;background:var(--s2);border:1px solid var(--line);color:var(--tx);font:600 13px/1 Inter,system-ui,sans-serif;white-space:nowrap}
.ge-pill svg{width:16px;height:16px;flex:none;color:var(--blue)}
.ge-btn:active .ge-pill{background:var(--s3)}
[data-theme=light] .ge-pill{background:var(--s1)}
#scrim .sheet.tools29 #tbody.g288 #gread.ge-rd{padding:0 104px 0 8px}
.ge-ov{position:fixed;inset:0;z-index:500;display:flex;flex-direction:column;box-sizing:border-box;background:var(--bg);color:var(--tx);
 padding:max(6px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));
 font:500 14px/1.3 Inter,system-ui,sans-serif;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;overscroll-behavior:contain;outline:none;
 animation:ge-in .2s ease-out both}
.ge-ov.ge-out{animation:ge-out .16s ease-in both;pointer-events:none}
@keyframes ge-in{from{opacity:0}to{opacity:1}}
@keyframes ge-out{from{opacity:1}to{opacity:0}}
@media (prefers-reduced-motion:reduce){.ge-ov,.ge-ov.ge-out{animation:none}.ge-caret{animation:none!important}}
.ge-ov *{box-sizing:border-box}
.ge-ov button{font:inherit;color:inherit;margin:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation;cursor:pointer}
.ge-top{flex:none;display:flex;align-items:center;gap:6px;height:48px;min-width:0}
.ge-h{margin:0;font:700 18px/1 Inter,system-ui,sans-serif;letter-spacing:-.01em;white-space:nowrap}
.ge-ang{flex:none;font:600 11px/1 "JetBrains Mono",ui-monospace,monospace;color:var(--mu);border:1px solid var(--line);border-radius:7px;padding:4px 5px}
.ge-sp{flex:1 1 0;min-width:0}
.ge-z{flex:none;height:44px;min-width:44px;padding:0 6px;border:0;background:none;display:grid;place-items:center;font:500 22px/1 Inter,system-ui,sans-serif!important;color:var(--tx)!important;position:relative;text-align:center}
.ge-z::before{content:"";position:absolute;inset:5px 2px;border-radius:10px;background:var(--s2);border:1px solid var(--line);z-index:-1}
.ge-top{position:relative;z-index:0}
.ge-z.ge-zr{font:600 13px/1 Inter,system-ui,sans-serif!important;padding:0 12px}
.ge-z:active::before{background:var(--s3)}
.ge-close{flex:none;height:44px;min-width:60px;margin-left:4px!important;padding:0 4px 0 10px;border:0;background:none;font:600 15px/1 Inter,system-ui,sans-serif!important;color:var(--blue)!important;text-align:right}
/* b381: the header on narrow phones. 360-379 px: tighter gaps so Close stays on screen (it ended at 362 px on a 360 px
   Galaxy S8). Under 360 px: zoom and Reset wrap to a second row under the title, Close stays on the first. 44 px targets. */
@media (max-width:379px){.ge-m.ge-solo .ge-hint{font-size:12px;line-height:13px}.ge-top{gap:4px}.ge-z.ge-zr{padding:0 8px}.ge-close{min-width:52px;padding:0 4px 0 6px}}
@media (max-width:359px){.ge-top{flex-wrap:wrap;height:auto;row-gap:0}.ge-top>*{height:44px}.ge-top .ge-ang{height:auto}.ge-sp{order:0}.ge-close{order:1}
 .ge-top::after{content:"";order:1;flex:0 0 100%;height:0}.ge-z{order:2}.ge-z[data-a=zout]{margin-left:auto!important}.ge-top .ge-h{display:flex;align-items:center}
 .ge-tools .ge-t{font-size:12px!important;padding:0 1px}}
@media (max-width:319px){.ge-tools .ge-t{font-size:11.5px!important}}
.ge-plot{flex:1 1 0;min-height:120px;position:relative;margin-top:2px}
.ge-ov canvas.ge-cv{position:absolute;left:0;top:0;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;margin:0!important;flex:none!important;display:block;box-sizing:border-box;
 border-radius:12px;background:var(--s1);border:1px solid var(--line);touch-action:none}
.ge-mk{position:absolute;left:1px;top:1px;width:calc(100% - 2px);height:calc(100% - 2px);border-radius:11px;pointer-events:none}
.ge-read{flex:none;padding:8px 2px 4px;min-width:0}
.ge-m{height:26px;display:flex;align-items:center;gap:0;white-space:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:pan-x;font:500 15px/26px "JetBrains Mono",ui-monospace,monospace;color:var(--tx)}
.ge-m::-webkit-scrollbar,.ge-chips::-webkit-scrollbar{display:none}
.ge-m>*{flex:none}
.ge-m b{font-weight:700}
.ge-m .ge-w{color:var(--mu);font:500 14px/26px Inter,system-ui,sans-serif;margin:0 8px 0 6px}
.ge-m>.ge-w:first-child,.ge-m .ge-typing .ge-w{margin-left:0}
.ge-m .ge-v{margin-right:12px}
.ge-l{font:500 14px/1 Inter,system-ui,sans-serif;color:var(--mu);margin-right:2px;white-space:pre}
.ge-m b+.ge-v,.ge-m b+.ge-w{margin-left:8px}
.ge-m.ge-solo{white-space:normal;height:26px}
.ge-typing{display:flex;align-items:center}
.ge-typing .ge-v{margin-right:0}
.ge-caret{display:inline-block;width:2px;height:18px;margin-left:1px;background:var(--blue);animation:ge-blink 1.1s steps(2,start) infinite}
@keyframes ge-blink{to{visibility:hidden}}
.ge-s{height:44px;display:flex;align-items:center;gap:8px;min-width:0}
.ge-hint{flex:1 1 0;min-width:0;color:var(--mu);font:500 13px/1.3 Inter,system-ui,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ge-f{flex:none;height:44px;padding:0;border:0;background:none;display:flex;align-items:center;gap:6px}
.ge-f span{color:var(--mu);font:500 13px/1 Inter,system-ui,sans-serif}
.ge-f b{display:block;min-width:48px;height:34px;padding:0 10px;border-radius:9px;border:1px solid var(--line);background:var(--s1);font:500 15px/32px "JetBrains Mono",ui-monospace,monospace;text-align:center;white-space:nowrap}
.ge-f:active b{background:var(--s3)}
.ge-lowr{flex:none;position:relative;display:flex;flex-direction:column;min-width:0}
.ge-chips{flex:none;display:flex;gap:6px;height:44px;margin:0 -12px 4px;padding:0 12px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:pan-x}
.ge-chips[hidden]{display:none}
.ge-c{flex:none;height:44px;min-width:50px;padding:0;border:0;background:none;display:flex;align-items:center;justify-content:center;position:relative;z-index:0;gap:6px;font:600 14px/1 "JetBrains Mono",ui-monospace,monospace!important}
.ge-c::before{content:"";position:absolute;inset:5px 0;border-radius:10px;border:1px solid var(--line);background:var(--s1);z-index:-1}
.ge-c i{width:9px;height:9px;border-radius:50%;background:var(--c);flex:none}
.ge-c.on::before{border-color:var(--c);background:color-mix(in srgb,var(--c) 16%,var(--s1))}
.ge-chips.ge-all .ge-c{opacity:.55}
.ge-tools{flex:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.ge-t{height:44px;padding:0 2px;display:block;text-align:center;border-radius:10px;border:1px solid var(--line);background:var(--s2);font:600 13.5px/1 Inter,system-ui,sans-serif!important;color:var(--tx)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ge-t:active{background:var(--s3)}
.ge-t.on{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 18%,var(--s2));color:var(--tx)!important}
.ge-t[aria-disabled=true]{opacity:.4}
[data-theme=light] .ge-t{background:var(--s1)}
[data-theme=light] .ge-t.on{background:color-mix(in srgb,var(--blue) 12%,var(--s1))}
.ge-res{flex:none;height:176px;display:flex;flex-direction:column;margin-top:8px;min-height:0}
.ge-rh{flex:none;height:30px;display:flex;align-items:center;justify-content:space-between;color:var(--mu);font:600 12px/1 Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase}
.ge-rh button{height:44px;margin:-7px -4px -7px 0;padding:0 4px 0 16px;border:0;background:none;font:600 13px/1 Inter,system-ui,sans-serif!important;letter-spacing:0;text-transform:none;color:var(--mu)!important}
.ge-rh button[hidden]{display:none}
.ge-list{flex:1 1 0;min-height:0;overflow-y:auto;overflow-x:hidden;touch-action:pan-y;overscroll-behavior:contain;border-radius:12px;border:1px solid var(--line);background:var(--s1)}
.ge-none{margin:0;height:100%;display:grid;place-items:center;color:var(--fa);font:500 13px/1.3 Inter,system-ui,sans-serif;text-align:center;padding:0 12px}
.ge-row{display:flex;align-items:stretch;height:48px;border-bottom:1px solid var(--line)}
.ge-row:last-child{border-bottom:0}
.ge-row.on{background:var(--s2)}
.ge-rb{flex:1 1 0;min-width:0;height:48px;padding:0 0 0 12px;border:0;background:none;display:flex;align-items:center;gap:10px;text-align:left}
.ge-rb i{width:8px;height:8px;border-radius:50%;flex:none}
.ge-rx{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:3px}
.ge-rt{font:600 11.5px/14px Inter,system-ui,sans-serif;color:var(--mu)}
.ge-rv{font:500 13.5px/17px "JetBrains Mono",ui-monospace,monospace;color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ge-rv .ge-l{font-size:13px;margin-right:1px}
.ge-cp{flex:none;width:44px;height:48px;padding:0;border:0;background:none;display:grid;place-items:center;color:var(--mu)!important}
.ge-cp svg{width:18px;height:18px}
.ge-cp:active{color:var(--tx)!important}
.ge-pad{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(44px,1fr);gap:6px;background:var(--bg);padding-top:2px}
.ge-pad[hidden]{display:none}
.ge-lowr.ge-padon>:not(.ge-pad){visibility:hidden}
.ge-k{display:block;text-align:center;border-radius:10px;border:1px solid var(--line);background:var(--s2);font:600 15px/1 Inter,system-ui,sans-serif!important;color:var(--tx)!important;padding:0}
.ge-k[data-p=del],.ge-k[data-p=neg],.ge-k[data-p=pi]{font-size:20px!important}
.ge-k.dg{font:500 20px/1 "JetBrains Mono",ui-monospace,monospace!important}
[data-theme=light] .ge-k{background:var(--s1)}
.ge-k:active{background:var(--s3)}
.ge-k.ok{background:var(--blue);border-color:var(--blue);color:#fff!important}
@media (max-height:700px){.ge-res{height:128px}.ge-read{padding-top:6px}}
@media (min-width:700px){.ge-ov{padding-left:max(24px,calc(50vw - 420px));padding-right:max(24px,calc(50vw - 420px))}.ge-chips{margin-left:0;margin-right:0;padding:0}}
@media (orientation:landscape) and (max-height:520px){.ge-res{display:none}.ge-read{padding:4px 2px 0}.ge-s{height:44px}.ge-tools{grid-template-columns:repeat(8,minmax(0,1fr))}.ge-plot{min-height:80px}.ge-top{height:44px}}
`;
  D.head.appendChild(s);
} catch (e) {}

W.GEval = {
  num, open, close, glue, plainNum, fit: fitWindow,
  isOpen: () => G.open,
  owns: cv => !!(G.open && cv && cv === G.cv),
  /* test hooks (tools/grapheval.py) */
  _t: {
    G, fmt, curves, setTool, pickCurve, recall, send, cands, measure, keep, paint,
    finish: () => { finishClose(false, true); dropLayer() },
    setX(x) { G.x = x; measure(); if (G.live && !G.live.bad) keep(G.live, true); renderAll(); paint() },
    setBounds(a, b) { G.a = Math.min(a, b); G.b = Math.max(a, b); measure(); if (G.live && !G.live.bad) keep(G.live, true); renderAll(); paint() },
    state() { return { open: G.open, tool: G.tool, sel: G.sel, sel2: G.sel2, live: G.live, n: SNAP[G.tool] ? cands().pts.length : null, list: G.list.map(i => i.r), main: G.ov ? G.ov.querySelector(".ge-m").textContent.replace(/\s+/g, " ").trim() : null, sub: G.ov ? G.ov.querySelector(".ge-s").textContent.replace(/\s+/g, " ").trim() : null, listeners: G.off.length } }
  }
};
})();
