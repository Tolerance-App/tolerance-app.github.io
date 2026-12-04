/* UI judge, layer 1: hard checks on the screen as it is right now (dev tool, loaded by tools/ui_judge.py).
   uiJudge() -> {tap, contrast, offToken, tells, counts}. Reads the DOM only; changes nothing.
   Tokens come from the approved mockups (design/taste/rules.md, LAUNCH_PLAN Phase 4). */
(function () {
  const TOK = {
    colors: ["#0B0E13", "#11151D", "#121820", "#1A1F29", "#1E2430", "#2A3344", "#E9EDF3", "#A3ACB9", "#8A94A3",
      "#3B8BFF", "#FF8A3D", "#2FBF71", "#F0524F"],
    radii: [0, 8, 10, 12, 14, 20],          // plus full-round pills
    sizes: [11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 28],
  };
  const TOKSET = new Set(TOK.colors.map(c => c.toUpperCase()));
  const MIN_TAP = 44;

  const parse = s => {  // "rgb(a)" -> [r,g,b,a]
    const m = s && s.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  };
  const hex = c => "#" + c.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]) };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) };
  const over = (top, bot) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + bot[i] * (1 - a)).concat(1) };
  const nm = e => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") +
    (typeof e.className == "string" && e.className.trim() ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : "");
  const txt = e => (e.innerText || e.getAttribute("aria-label") || e.value || "").replace(/\s+/g, " ").trim().slice(0, 40);
  const vis = e => { for (let x = e; x && x.nodeType == 1; x = x.parentElement) { const s = getComputedStyle(x);
    if (s.display == "none" || s.visibility == "hidden" || +s.opacity == 0) return false } return true };
  const opac = e => { let o = 1; for (let x = e; x && x.nodeType == 1; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o };
  // Only what is on screen counts (same as the screenshot), and an element under a sheet or modal doesn't count.
  const W = innerWidth, H = innerHeight;
  const onTop = (e, b) => {
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    if (x < 0 || y < 0 || x >= W || y >= H) return null;  // unknown (off-screen)
    const t = document.elementFromPoint(x, y); return !!t && (t == e || e.contains(t) || t.contains(e));
  };
  const overlay = (() => { let best = null;
    document.querySelectorAll("body *").forEach(e => { const s = getComputedStyle(e);
      if (s.position != "fixed" || !vis(e)) return; const b = e.getBoundingClientRect();
      if (b.width * b.height > W * H * 0.5 && +s.zIndex > 0 && (!best || +s.zIndex >= +getComputedStyle(best).zIndex)) best = e; });
    return best })();
  const judged = e => { const b = e.getBoundingClientRect(); if (!b.width || !b.height || !vis(e)) return false;
    if (b.bottom <= 0 || b.top >= H || b.right <= 0 || b.left >= W) return false;  // judge what is on screen (= the shot)
    return onTop(e, b) !== false };

  // Background actually behind an element: composite ancestor backgrounds; note gradients/images on the way.
  const bgOf = e => {
    const layers = []; let img = false;
    for (let x = e; x && x.nodeType == 1; x = x.parentElement) { const s = getComputedStyle(x);
      if (s.backgroundImage && s.backgroundImage != "none") img = true;
      const c = parse(s.backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break } }
    let bg = [255, 255, 255, 1]; if (!layers.length || layers[layers.length - 1][3] < 1) {
      const r = parse(getComputedStyle(document.documentElement).backgroundColor); if (r && r[3] > 0) bg = r }
    for (let i = layers.length - 1; i >= 0; i--) bg = over(layers[i], bg);
    return { bg, img };
  };

  window.uiJudge = function () {
    const out = { view: W + "x" + H, overlay: overlay ? nm(overlay) : null, tap: [], contrast: [],
      offToken: { colors: {}, radii: {}, sizes: {} }, tells: [], counts: {} };
    const all = [...document.querySelectorAll("body *")].filter(e => !e.closest("svg") || e.tagName.toLowerCase() == "svg");

    // Tap targets
    const isTap = e => { const t = e.tagName.toLowerCase();
      if (t == "button" || (t == "a" && e.hasAttribute("href")) || t == "select" || t == "textarea") return true;
      if (t == "input") return e.type != "hidden";
      if (e.getAttribute("role") == "button" || e.hasAttribute("onclick")) return true;
      return getComputedStyle(e).cursor == "pointer" && (!e.parentElement || getComputedStyle(e.parentElement).cursor != "pointer") };
    const seenTap = new Set();
    all.forEach(e => { if (!isTap(e) || !judged(e)) return; if (e.parentElement && e.parentElement.closest("button,a[href],[role=button]")) return;
      const b = e.getBoundingClientRect(); seenTap.add(e);
      if (b.width < MIN_TAP || b.height < MIN_TAP) out.tap.push({ el: nm(e), text: txt(e), w: Math.round(b.width), h: Math.round(b.height) }) });
    out.counts.tapTargets = seenTap.size;

    // Contrast (elements with their own text), and font sizes on text
    const LARGE = (px, wt) => px >= 24 || (px >= 18.66 && wt >= 700);
    let textEls = 0;
    all.forEach(e => {
      const own = [...e.childNodes].some(n => n.nodeType == 3 && n.textContent.trim()); if (!own || !judged(e)) return;
      textEls++; const s = getComputedStyle(e), px = parseFloat(s.fontSize), wt = +s.fontWeight || 400;
      if (!TOK.sizes.includes(Math.round(px * 100) / 100)) { const k = (Math.round(px * 10) / 10) + "px";
        (out.offToken.sizes[k] = out.offToken.sizes[k] || []).push(nm(e)) }
      const fg = parse(s.color); if (!fg) return; const { bg, img } = bgOf(e);
      const o = opac(e); if (e.closest('[disabled],[aria-disabled="true"]') || o < 0.5) { out.counts.inactiveText = (out.counts.inactiveText || 0) + 1; return }  // WCAG: inactive UI is exempt
      const col = over([fg[0], fg[1], fg[2], fg[3] * o], bg), r = ratio(col, bg), need = LARGE(px, wt) ? 3 : 4.5;
      if (r < need) out.contrast.push({ el: nm(e), text: txt(e), ratio: +r.toFixed(2), need, fg: hex(col), bg: hex(bg),
        px: Math.round(px * 10) / 10, onImage: img || undefined });
    });
    out.counts.textElements = textEls;

    // Off-system colours and radii, plus the visual tells
    const addC = (c, e, prop) => { if (!c || c[3] == 0) return; const h = hex(c); if (TOKSET.has(h)) return;
      const k = h + (c[3] < 1 ? "@" + (+c[3].toFixed(2)) : ""); const o = out.offToken.colors[k] = out.offToken.colors[k] || { n: 0, props: {}, eg: [] };
      o.n++; o.props[prop] = 1; if (o.eg.length < 3) o.eg.push(nm(e)) };
    const fullBorder = s => ["Top", "Right", "Bottom", "Left"].every(d => parseFloat(s["border" + d + "Width"]) > 0 && s["border" + d + "Style"] != "none");
    const EMOJI = /\p{Extended_Pictographic}/u;
    all.forEach(e => { if (!judged(e)) return; const s = getComputedStyle(e), b = e.getBoundingClientRect();
      if ([...e.childNodes].some(n => n.nodeType == 3 && n.textContent.trim())) addC(parse(s.color), e, "color");
      addC(parse(s.backgroundColor), e, "background");
      ["Top", "Right", "Bottom", "Left"].forEach(d => { if (parseFloat(s["border" + d + "Width"]) > 0 && s["border" + d + "Style"] != "none") addC(parse(s["border" + d + "Color"]), e, "border") });
      const rads = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"].map(k => s[k]);
      rads.forEach(rv => { if (rv == "0px") return; const v = rv.includes("%") ? parseFloat(rv) / 100 * Math.min(b.width, b.height) : parseFloat(rv);
        const full = v >= Math.min(b.width, b.height) / 2 - 0.5; if (full || TOK.radii.includes(Math.round(v))) return;
        const k = Math.round(v * 10) / 10 + "px"; (out.offToken.radii[k] = out.offToken.radii[k] || []).push(nm(e)) });
      // tells
      if (s.boxShadow && s.boxShadow != "none") { const m = s.boxShadow.match(/rgba?\([^)]+\)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/g) || [];
        m.forEach(sh => { const c = parse(sh), blur = parseFloat(sh.split(/\)\s+/)[1].split(/\s+/)[2]);
          if (c && blur >= 6 && Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) > 40) out.tells.push({ kind: "glow", el: nm(e), shadow: sh }) }) }
      if (/gradient/.test(s.backgroundImage) && b.width > 120 && b.height > 40) out.tells.push({ kind: "gradient", el: nm(e), w: Math.round(b.width), h: Math.round(b.height) });
      if (fullBorder(s)) { let a = e.parentElement;
        for (let i = 0; a && i < 6; i++, a = a.parentElement) if (fullBorder(getComputedStyle(a)) && a.tagName.toLowerCase() != "body") {
          out.tells.push({ kind: "nested-border", el: nm(e), inside: nm(a) }); break } }
      [...e.childNodes].forEach(n => { if (n.nodeType == 3 && EMOJI.test(n.textContent.replace(/[©®™↔↩↪⌚⌛▪▫◻◼☑✔✖➡⬅⬆⬇]/g, "")))
        out.tells.push({ kind: "emoji", el: nm(e), text: n.textContent.trim().slice(0, 30) }) });
      // pill rows: 4+ round, short siblings on the same line
      const kids = [...e.children].filter(k => { if (!vis(k)) return false; const kb = k.getBoundingClientRect(), ks = getComputedStyle(k);
        return kb.height > 0 && kb.height < 40 && parseFloat(ks.borderTopLeftRadius) >= kb.height / 2 - 0.5 && (ks.backgroundColor != "rgba(0, 0, 0, 0)" || parseFloat(ks.borderTopWidth) > 0) });
      const rows = {}; kids.forEach(k => { const y = Math.round(k.getBoundingClientRect().top / 4); rows[y] = (rows[y] || 0) + 1 });
      Object.values(rows).forEach(n => { if (n > 3) out.tells.push({ kind: "pill-row", el: nm(e), pills: n }) });
    });
    // dedupe tells
    const seen = new Set(); out.tells = out.tells.filter(t => { const k = JSON.stringify(t); if (seen.has(k)) return false; seen.add(k); return true });
    out.counts.offColors = Object.values(out.offToken.colors).reduce((a, o) => a + o.n, 0);
    out.counts.offColorValues = Object.keys(out.offToken.colors).length;
    out.counts.offRadii = Object.values(out.offToken.radii).reduce((a, v) => a + v.length, 0);
    out.counts.offSizes = Object.values(out.offToken.sizes).reduce((a, v) => a + v.length, 0);
    out.counts.smallTaps = out.tap.length; out.counts.contrastFails = out.contrast.length; out.counts.tells = out.tells.length;
    return out;
  };
})();
