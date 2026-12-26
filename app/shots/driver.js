/* Screenshots driver for the iOS simulator run (deploy/ios.yml job "shots"). NEVER part of the shipped app.
   Loaded only when app/shots/inject.py has patched the runner's copy of the page (it also sets window.TOL_SHOTS=1);
   tools/iosshots_local.py runs the same patched page in headless Chrome on Windows.

   What it does: seeds a believable saved state if the profile is fresh (the uitour seed: Mechanical partway, 5 lessons
   done, 5-day streak, a few mistakes), waits until the app is idle, then walks STATES below, one at a time:
     run the state's action -> wait until the page is quiet -> announce "settled" -> hold for the dwell -> next.
   Announcements (one console line each, easy to grep; Capacitor copies console lines to the app's stdout):
     TOLSHOTPLAN|name,name,...          once, at the start (the watcher reports which states it never saw)
     TOLSHOT|NN|name|begin              the action is about to run
     TOLSHOT|NN|name|settled            the screen is ready: the watcher takes this state's screenshot now
     TOLSHOT|NN|name|skipped            (not used by the current list; kept for guarded states)
     TOLSHOT-ERR|NN|name|message        the action threw or its check failed (the state is still announced)
     TOLSHOT-NOTE|text                  anything worth knowing in the log
     TOLSHOT|99|done|settled            finished; the watcher stops
   The latest TOLSHOT line is also stored in native Preferences (UserDefaults key CapacitorStorage.tol_shot) as a second
   route the runner can read from the app's container if stdout carries nothing.
   Add a state by adding an entry to STATES: {name, run, dwell?, quiet?, max?, check?}. name: lowercase letters, digits
   and "-". run(): may return a Promise. check(): true when the screen shows what the state is for (else TOLSHOT-ERR).
   Storage it touches: localStorage tol3 (seed, theme back to what it was), tol_glass (only if glassb405.js is loaded,
   put back at the end), sessionStorage tol_shots_* (its own place in the list across a reload). Nothing else. */
(function () {
  "use strict";
  if (!window.TOL_SHOTS || window.TOL_SHOTS_DRIVER) return;
  window.TOL_SHOTS_DRIVER = 1;
  /* Purchases off before the app boots (this file loads after every layer, before the boot line): v291 configures
     RevenueCat natively with the account id, which would create a customer in the live RevenueCat project from the
     simulator. RC291.key = "" is v291's own "purchases off". The paywall still draws, with blank prices. */
  var RC_OFF = false;
  try { if (typeof RC291 !== "undefined" && RC291) { RC291.key = ""; RC_OFF = true } } catch (e) {}

  var DWELL = 3000;   /* ms held after "settled" (the watcher polls twice a second and a simulator shot takes ~1 s) */
  var TAB_DWELL = 1800;
  var TOAST = "Saved. Your streak is safe.";   /* toast48 (v172 draws its own toast; found by its text) */

  var STATES = [
    { name: "learn-open",    run: function () { tab("learn") }, check: function () { return isView("learn") } },
    { name: "learn-top",     run: function () { tab("learn"); return later(300, function () { scrollFrac(0) }) }, check: function () { return isView("learn") } },
    { name: "learn-third",   run: function () { scrollFrac(1 / 3) }, check: function () { return isView("learn") } },
    { name: "practice",      run: function () { tab("practice") }, check: function () { return isView("practice") } },
    { name: "lab-list",      run: function () { tab("lab") }, check: function () { return isView("lab") } },
    { name: "toast",         run: function () { tab("learn"); return later(500, function () { call("toast48", TOAST) }) },
                             dwell: 1200, quiet: 250, max: 900, check: function () { return document.body.innerText.indexOf(TOAST) >= 0 } },
    { name: "sheet-open",    run: openLessonSheet, check: sheetOpen },
    { name: "sheet-closed",  run: function () { call("closeSheet") }, check: function () { return !sheetOpen() } },
    { name: "light-learn",   run: function () { theme("light"); tab("learn") }, check: function () { return document.documentElement.dataset.theme === "light" } },
    { name: "dark-learn",    run: function () { theme("dark"); tab("learn") }, check: function () { return document.documentElement.dataset.theme === "dark" } },
    { name: "tab-practice-1", run: function () { tab("practice") }, dwell: TAB_DWELL, check: function () { return isView("practice") } },
    { name: "tab-lab-1",      run: function () { tab("lab") }, dwell: TAB_DWELL, check: function () { return isView("lab") } },
    { name: "tab-learn-1",    run: function () { tab("learn") }, dwell: TAB_DWELL, check: function () { return isView("learn") } },
    { name: "tab-practice-2", run: function () { tab("practice") }, dwell: TAB_DWELL, check: function () { return isView("practice") } },
    { name: "tab-lab-2",      run: function () { tab("lab") }, dwell: TAB_DWELL, check: function () { return isView("lab") } },
    { name: "tab-learn-2",    run: function () { tab("learn") }, dwell: TAB_DWELL, check: function () { return isView("learn") } },
    /* glassb405.js (another branch): Developer switch in localStorage tol_glass, "1" on / "0" off. Without that file
       these two are plain Learn shots and tol_glass is not touched. */
    { name: "glass-off",     run: function () { return glass("0") }, check: function () { return isView("learn") } },
    { name: "glass-on",      run: function () { return glass("1") }, check: function () { return isView("learn") } },
    { name: "learn-end",     run: function () { tab("learn") }, check: function () { return isView("learn") } }
  ];

  /* ---------- announcements ---------- */
  var PREF = null;
  try { var P0 = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Preferences; if (P0 && typeof P0.set === "function") PREF = { o: P0, set: P0.set } } catch (e) {}
  function pad(i) { return (i < 10 ? "0" : "") + i }
  function out(line, mirror) {
    try { console.log(line) } catch (e) {}
    if (mirror && PREF) { try { PREF.set.call(PREF.o, { key: "tol_shot", value: line }) } catch (e) {} }
  }
  function say(i, name, phase) { out("TOLSHOT|" + pad(i) + "|" + name + "|" + phase, true) }
  function err(i, name, msg) { out("TOLSHOT-ERR|" + pad(i) + "|" + name + "|" + String(msg).replace(/\s+/g, " ").slice(0, 200)) }
  function note(t) { out("TOLSHOT-NOTE|" + t) }

  /* ---------- small helpers (bare names, typeof-guarded: the app's CSP has no unsafe-eval, and many of its
     functions are script-scope bindings that are not properties of window) ---------- */
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms) }) }
  function later(ms, f) { return wait(ms).then(f) }
  function frames() { return new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(function () { r() }) }) }) }
  function fn(name) {
    switch (name) {
      case "learn": return typeof learn === "function" ? learn : null;
      case "practice": return typeof practice === "function" ? practice : null;
      case "lab": return typeof lab === "function" ? lab : null;
      case "field": return typeof field === "function" ? field : null;
      case "toast48": return typeof toast48 === "function" ? toast48 : null;
      case "openNode": return typeof openNode === "function" ? openNode : null;
      case "closeSheet": return typeof closeSheet === "function" ? closeSheet : null;
      case "applyTheme": return typeof applyTheme === "function" ? applyTheme : null;
      case "save": return typeof save === "function" ? save : null;
      case "hideCoach": return typeof hideCoach === "function" ? hideCoach : null;
    }
    return null;
  }
  function call(name) {
    var f = fn(name);
    if (!f) throw new Error("no function " + name);
    return f.apply(null, Array.prototype.slice.call(arguments, 1));
  }
  function curView() { try { return typeof view !== "undefined" ? view : "" } catch (e) { return "" } }
  function isView(v) { return curView() === v }
  function visible(e) { return !!(e && (e.offsetParent || e.getClientRects().length)) }
  /* a real tap where there is a tab for it (same handler a finger runs), else the function */
  function tab(name) {
    var b = Array.prototype.slice.call(document.querySelectorAll("nav .tab, .tab[data-tab]")).filter(function (e) {
      return visible(e) && ((e.getAttribute("onclick") || "").indexOf(name + "(") === 0 || e.getAttribute("data-tab") === name);
    })[0];
    if (b) { b.click(); return }
    call(name);
  }
  function scrollFrac(f) {
    var d = document.scrollingElement || document.documentElement;
    var y = Math.max(0, Math.round((d.scrollHeight - innerHeight) * f));
    try { window.scrollTo({ top: y, left: 0, behavior: "instant" }) } catch (e) { window.scrollTo(0, y) }
  }
  function sheetOpen() { return !!document.querySelector("#scrim.in") }
  function openLessonSheet() {
    tab("learn");
    return later(500, function () {
      var n = document.querySelector("button.node.avail[onclick^='openNode'], #curnode[onclick^='openNode']");
      if (n) { try { n.scrollIntoView({ block: "center" }) } catch (e) {} n.click() } else call("openNode", 6);
    });
  }
  var THEME0 = null;
  function theme(t) {
    if (THEME0 === null) { try { THEME0 = st.theme || "dark" } catch (e) { THEME0 = "dark" } }
    st.theme = t; call("save"); call("applyTheme");
  }
  function glassLoaded() { return !!document.querySelector("script[src*='glassb405']") }

  /* ---------- waiting for the app ---------- */
  function until(test, maxMs) {
    var t0 = Date.now();
    return new Promise(function (res) {
      (function poll() {
        var ok = false; try { ok = !!test() } catch (e) {}
        if (ok || Date.now() - t0 > maxMs) return res(ok);
        setTimeout(poll, 100);
      })();
    });
  }
  /* quiet = no DOM change for quietMs (gives up after maxMs), then two frames */
  function quiet(quietMs, maxMs) {
    return new Promise(function (res) {
      var last = Date.now(), t0 = last, mo = null;
      try { mo = new MutationObserver(function () { last = Date.now() }); mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }) } catch (e) {}
      (function poll() {
        var now = Date.now();
        if (now - last >= quietMs || now - t0 >= maxMs) { try { mo && mo.disconnect() } catch (e) {} return frames().then(res) }
        setTimeout(poll, 50);
      })();
    });
  }

  /* ---------- seed (same values as tools/uitour.py SEED; only when nothing is saved yet) ---------- */
  function fresh() { try { return !st.done || Object.keys(st.done).length === 0 } catch (e) { return false } }
  function seed() {
    try { st.welcomed = typeof WLLOC != "undefined" ? WLLOC : 1 } catch (e) { st.welcomed = 1 }
    var subs = ["mech", "elec", "aero", "calc1", "dig"].filter(function (s) { return LS.some(function (l) { return l.sub == s }) });
    st.subj = subs; st.picks = subs.slice(0, 3); st.cur = subs[0]; st.focus = subs[0]; st.who = "skip";
    try { st.seenNews = NEWS[0].d } catch (e) {}
    st.oneday = 0; st.placed = 1; st.ob176 = "done"; st.fr302 = 1; st.seen178 = { field: 1, lab: 1, practice: 1, friends: 1, calc: 1 };
    st.hs = "done";   /* not in uitour's seed: the website's "Add to Home Screen" ask (v219 turns it off in the app anyway) */
    var ls = LS.filter(function (l) { return l.sub == subs[0] }).slice(0, 5);
    ls.forEach(function (l, i) { st.done[l.id] = 3 - (i % 2) });
    st.xp = 640; st.streak = 5; st.best = 9; st.goal = 30;
    st.last = today(); st.frz = 1; st.days = {};
    for (var i = 0; i < 5; i++) st.days[dayKey(Date.now() - i * 864e5)] = 1;
    st.gx = { k: dayKey(), xp: 20, n: 1 };
    st.miss = st.miss || {};
    ls.slice(0, 3).forEach(function (l) { st.miss[l.id + "#0"] = 1; st.miss[l.id + "#1"] = 2 });
    try { localStorage.setItem("tol_fc64", JSON.stringify(["F=ma", "sigma=F/A"])) } catch (e) {}
    call("save");
    return subs;
  }
  /* closes the first-run pager, coach marks, stray sheets and notes (tools/uitour.py RESET) */
  function reset() {
    try { FR302.close() } catch (e) {}
    try { document.querySelectorAll("#fr302").forEach(function (e) { e.remove() }) } catch (e) {}
    try { PM301.on = false; PM301.busy = 0 } catch (e) {}
    try { call("closeSheet") } catch (e) {}
    try { SS = null } catch (e) {}
    try { document.querySelectorAll(".rsnote,.coach,.fbtip,[class*=coach],.toast").forEach(function (e) { e.remove() }) } catch (e) {}
    try { call("hideCoach") } catch (e) {}
  }

  /* glass switch: set, then reload so the native panes and glassb405.js read it on start (resumed after the reload) */
  function glass(v) {
    if (!glassLoaded()) { note("glassb405.js not loaded; tol_glass untouched"); tab("learn"); return }
    var S = sessionStorage;
    if (S.getItem("tol_shots_glass0") === null) { var g0 = localStorage.getItem("tol_glass"); S.setItem("tol_shots_glass0", g0 === null ? "<unset>" : g0) }
    localStorage.setItem("tol_glass", v);
    try { window.dispatchEvent(new CustomEvent("tol_glass", { detail: v })) } catch (e) {}
    S.setItem("tol_shots_reload", String(CUR));
    note("tol_glass=" + v + "; reloading the page");
    setTimeout(function () { location.reload() }, 50);
    return new Promise(function () {});   /* never resolves: the page goes away */
  }
  function restore() {
    try {
      var g0 = sessionStorage.getItem("tol_shots_glass0");
      if (g0 !== null) { if (g0 === "<unset>") localStorage.removeItem("tol_glass"); else localStorage.setItem("tol_glass", g0) }
      var t0 = sessionStorage.getItem("tol_shots_theme0") || THEME0;
      if (t0 && st.theme !== t0) { st.theme = t0; call("save"); call("applyTheme") }
      ["tol_shots_i", "tol_shots_reload", "tol_shots_glass0", "tol_shots_theme0"].forEach(function (k) { sessionStorage.removeItem(k) });
    } catch (e) { note("restore: " + e.message) }
  }

  /* ---------- the walk ---------- */
  var CUR = 0;
  async function settle(i, s) {
    await quiet(s.quiet || 600, s.max || 4000);
    var ok = true;
    if (s.check) { try { ok = !!s.check() } catch (e) { ok = false } }
    if (!ok) err(i, s.name, "check failed (view=" + curView() + ")");
    say(i, s.name, "settled");
    await wait(s.dwell || DWELL);
  }
  async function main() {
    var only = Array.isArray(window.TOL_SHOTS_ONLY) ? window.TOL_SHOTS_ONLY : null;   /* local proof: run a subset */
    var resumed = sessionStorage.getItem("tol_shots_reload");
    note("purchases " + (RC_OFF ? "off (RC291.key blank)" : "not found (RC291 missing)"));
    out("TOLSHOTPLAN|" + STATES.filter(function (s) { return !only || only.indexOf(s.name) >= 0 }).map(function (s) { return s.name }).join(","));
    /* a fresh install opens on the first-run pager (no tab bar yet), so "booted" = lessons built and the page loaded */
    var booted = await until(function () { return document.readyState === "complete" && typeof LS !== "undefined" && LS.length > 0 && typeof st !== "undefined" && st }, 90000);
    if (!booted) note("app did not finish booting in 90 s; walking anyway");
    await quiet(1000, 10000);
    if (fresh()) { try { note("seeded: " + seed().join(",")) } catch (e) { err(0, "seed", e.message) } }
    else note("saved state found; not seeded");
    try { if (sessionStorage.getItem("tol_shots_theme0") === null) sessionStorage.setItem("tol_shots_theme0", st.theme || "dark") } catch (e) {}
    reset();
    try { tab("learn") } catch (e) { err(0, "start", e.message) }
    await quiet(800, 5000);
    var from = 0;
    if (resumed !== null) {
      from = +resumed;
      sessionStorage.removeItem("tol_shots_reload");
      var s0 = STATES[from];
      note("resumed after reload at " + s0.name + "; tol_glass=" + localStorage.getItem("tol_glass"));
      try { tab("learn") } catch (e) { err(from, s0.name, e.message) }
      await settle(from, s0);
      from++;
    }
    for (var i = from; i < STATES.length; i++) {
      var s = STATES[i];
      if (only && only.indexOf(s.name) < 0) continue;
      CUR = i;
      say(i, s.name, "begin");
      try { await s.run() } catch (e) { err(i, s.name, e && e.message || e) }
      await settle(i, s);
    }
    restore();
    say(99, "done", "settled");
  }
  function go() { main().catch(function (e) { err(98, "driver", e && e.message || e); say(99, "done", "settled") }) }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
