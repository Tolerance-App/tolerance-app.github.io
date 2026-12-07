# Feel check (dev tool): how motion and haptics behave, measured, at phone size on the mock server. Targets: docs/FEEL.md.
#   python tools/feel.py [--cpu 4] [--only sheet,slider] [--reduced] [--json tools/out/feel.json]
# Scripts real interactions (tab switches, sheets open/close/drag, Learn scroll fling, lesson card advance, answers,
# slider drags in several demos) and prints one line per interaction: response latency, animations that ran
# (name, duration, easing, layout properties), dropped frames, long tasks, layout shift, every navigator.vibrate call.
# Exit code 1 if any FAIL. WARN = worth a look. Headless Chrome frame times are a proxy, not a phone: use --cpu 4
# to approximate a mid phone, and treat the phone as the final judge. Nothing here touches Firebase or anyone's progress.
import json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
args = sys.argv[1:]
def opt(k, d=None):
    if k in args:
        i = args.index(k); return args[i + 1] if i + 1 < len(args) and not args[i + 1].startswith("--") else True
    return d
CPU = float(opt("--cpu", 1)); ONLY = (opt("--only") or "").split(",") if opt("--only") else None; REDUCED = bool(opt("--reduced"))
JSON_OUT = opt("--json", os.path.join(HERE, "out", "feel.json"))
# targets (docs/FEEL.md); latency/frames are scaled by the CPU throttle where noted
T = dict(resp=100, resp_hard=200, long_ok=0, long_hard=100, over20=0.06, frame_hard=100, cls=0.05, anim_min=80, anim_max=500, close_max=300,
         tick_ms=(3, 12), tick_gap=55, ticks_per_s=12, tap_total=40)
s = socket.socket(); s.bind(("127.0.0.1", 0)); PORT = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, os.path.join(HERE, "serve.py"), str(PORT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.9)
results, errs = [], []

def judge(r, kind):
    """kind: tap | scroll | slider | sheetclose. Returns list of (level, text)."""
    f = []; sc = max(1.0, CPU / 2)  # budgets relax a little under CPU throttle
    for i in r["inp"]:
        if kind in ("tap", "sheetclose") and i["type"] == "click" and i["paint"] is not None:
            if i["paint"] > T["resp_hard"] * sc: f.append(("FAIL", f"click to paint {i['paint']} ms (> {T['resp_hard']*sc:.0f})"))
            elif i["paint"] > T["resp"] * sc: f.append(("WARN", f"click to paint {i['paint']} ms (> {T['resp']*sc:.0f})"))
    hard = [l for l in r["long"] if l["d"] > T["long_hard"] * sc]
    if hard: f.append(("FAIL", f"long task {max(l['d'] for l in hard)} ms"))
    elif r["long"] and kind != "slider": f.append(("WARN", f"{len(r['long'])} long task(s), max {max(l['d'] for l in r['long'])} ms"))
    if r["frames"] > 8:
        if r["max"] > T["frame_hard"] * sc: f.append(("FAIL", f"frame gap {r['max']} ms"))
        elif r["over20"] / r["frames"] > T["over20"] * sc: f.append(("WARN", f"{r['over20']}/{r['frames']} frames over 20 ms (p95 {r['p95']})"))
    if r["cls"] > T["cls"]: f.append(("WARN", f"layout shift {r['cls']}"))
    for a in r["anims"]:
        if a["n"] in ("holdfill",): continue  # a timer fill (hold to confirm): linear and long on purpose
        fin = a["iter"] == 1
        if fin and a["dur"] > T["anim_max"] + 60 and a["kind"] != "CSSTransition" or (fin and a["dur"] > 700):
            f.append(("WARN", f"{a['n']} on {a['el']} runs {a['dur']} ms"))
        if a["layout"]: f.append(("WARN", f"{a['n']} on {a['el']} animates layout ({','.join(a['layout'])})"))
        if fin and 0 < a["dur"] < T["anim_min"] and a["dur"] > 1: f.append(("WARN", f"{a['n']} on {a['el']} only {a['dur']} ms"))
    if kind == "sheetclose":
        cl = [a["dur"] for a in r["anims"] if a["iter"] == 1 and a["dur"] > 1]
        if cl and max(cl) > T["close_max"]: f.append(("WARN", f"close animation {max(cl)} ms (> {T['close_max']})"))
    if r["reduced"]:
        mv = [a for a in r["anims"] if a["dur"] > 20 and a["iter"] == 1]
        if mv: f.append(("FAIL", f"reduced motion but {len(mv)} animation(s) ran: {mv[0]['n']}"))
        if r["vib"]: f.append(("FAIL", "reduced motion but vibrate fired"))
    if kind == "scroll" and r["vib"]: f.append(("FAIL", "haptic during scroll"))
    return f

def check_vib(r, kind, st_off=False):
    f = []; v = r["vib"]
    if st_off and v: f.append(("FAIL", "haptics setting off but vibrate fired"))
    for x in v:
        tot = sum(x["p"][::2])  # buzzing time only; odd entries are pauses
        if kind == "slider" and not (T["tick_ms"][0] <= tot <= T["tick_ms"][1]): f.append(("FAIL", f"slider tick {tot} ms (want {T['tick_ms'][0]}-{T['tick_ms'][1]})"))
        if kind == "tap" and tot > T["tap_total"]: f.append(("WARN", f"haptic pattern {x['p']} is long"))
    if kind == "slider" and len(v) > 1:
        gaps = [b["at"] - a["at"] for a, b in zip(v, v[1:])]
        if min(gaps) < T["tick_gap"] * 0.9: f.append(("FAIL", f"slider ticks {min(gaps)} ms apart (want >= {T['tick_gap']})"))
        if r["ms"] > 0 and len(v) / (r["ms"] / 1000) > T["ticks_per_s"] + 2: f.append(("WARN", f"{len(v)/(r['ms']/1000):.0f} ticks/s"))
    return f

try:
    with sync_playwright() as p:
        try: b = p.chromium.launch()
        except Exception: b = p.chromium.launch(channel="chrome")
        ctx = b.new_context(viewport={"width": 390, "height": 844}, screen={"width": 390, "height": 844}, device_scale_factor=2, has_touch=True, is_mobile=True,
                            reduced_motion="reduce" if REDUCED else "no-preference")
        pg = ctx.new_page(); pg.add_init_script(path=os.path.join(HERE, "feel.js"))
        pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        cdp = ctx.new_cdp_session(pg)
        if CPU > 1: cdp.send("Emulation.setCPUThrottlingRate", {"rate": CPU})
        pg.goto(f"http://127.0.0.1:{PORT}/?b=test", wait_until="load")
        pg.wait_for_function("typeof LS!=='undefined'&&LS.length>0", timeout=60000); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{st.subj=[...new Set(LS.map(l=>l.sub))];st.placed=1;st.welcomed=1;st.haptics=true;save();learn()}"); pg.wait_for_timeout(1200)
        def want(n): return ONLY is None or any(o in n for o in ONLY)
        def settle(ms=700):
            pg.wait_for_timeout(ms)
            for _ in range(12):
                if not pg.evaluate("document.getAnimations().some(a=>a.playState=='running'&&isFinite(a.effect.getComputedTiming().endTime))"): break
                pg.wait_for_timeout(150)
        def measure(name, kind, fn, wait=700, maxinp=4, st_off=False):
            if not want(name): return
            pg.evaluate("([n,m])=>FEEL.begin(n,m)", [name, maxinp])
            try: fn()
            except Exception as e: errs.append(f"{name}: {str(e).splitlines()[0][:160]}")
            settle(wait)
            r = pg.evaluate("FEEL.end()")
            if not r: return
            r["kind"] = kind; r["flags"] = judge(r, kind) + check_vib(r, kind, st_off)
            results.append(r)
        def tap_js(js):  # click the centre of the last visible element a JS expression returns (a real pointer click)
            r = pg.evaluate("()=>{const e=(" + js + ");if(!e)return null;const b=e.getBoundingClientRect();return b.width&&b.height?[b.x+b.width/2,b.y+b.height/2]:null}")
            if not r: raise RuntimeError("nothing visible to tap: " + js[:60])
            pg.mouse.click(r[0], r[1])
        def click_text(i): tap_js(f"document.querySelectorAll('.tab')[{i}]")
        # 0. synchronous screen build cost (JS only, forced layout); a build over 50 ms is a dropped frame or three
        if want("render"):
            for fn in ("learn", "lab", "learn", "explore", "settings", "learn"):
                ms = pg.evaluate("(f)=>{const t=performance.now();window[f]();document.body.offsetHeight;return Math.round(performance.now()-t)}", fn)
                lv = "FAIL" if ms > 100 * max(1, CPU / 2) else ("WARN" if ms > 50 * max(1, CPU / 2) else "ok")
                results.append({"label": f"render {fn}()", "kind": "render", "ms": ms, "inp": [], "anims": [], "vib": [], "long": [], "frames": 0, "cls": 0, "reduced": False,
                                "flags": [(lv, f"screen build {ms} ms")] if lv != "ok" else [], "p95": 0, "max": 0, "over20": 0})
                pg.wait_for_timeout(400)
            pg.evaluate("()=>learn()"); settle()
        # 1. tab switches (the three bottom tabs; Settings is reached from the top bar, so it is opened by call)
        pg.wait_for_function("document.querySelectorAll('.tab').length>=3", timeout=20000)
        tabs = pg.evaluate(r"()=>[...document.querySelectorAll('.tab')].map(e=>e.innerText.trim().split(/\s/)[0])")
        order = list(range(len(tabs))) + [min(1, len(tabs) - 1), 2, 1, 2, 1]
        for i in order:
            measure(f"tab to {tabs[i]}", "tap", lambda i=i: click_text(i))
        # 2. sheets: open from Settings > Theme, close by scrim tap, by drag, and by the close path used by flick
        pg.evaluate("()=>settings()"); settle()
        def open_sheet(): pg.evaluate("()=>themeSheet()")
        measure("sheet open (Theme)", "tap", lambda: pg.locator("button.row:has-text('Theme')").first.click())
        def scrim_close():
            pg.mouse.click(195, 30)
        measure("sheet close (tap outside)", "sheetclose", scrim_close, wait=500)
        pg.evaluate("()=>themeSheet()"); settle()
        def drag_close():
            g = pg.locator(".grabzone").first.bounding_box(); x, y = g["x"] + g["width"] / 2, g["y"] + 10
            pg.mouse.move(x, y); pg.mouse.down()
            for i in range(1, 13): pg.mouse.move(x, y + i * 14); pg.wait_for_timeout(16)
            pg.mouse.up()
        measure("sheet close (drag down)", "sheetclose", drag_close, wait=500, maxinp=2)
        pg.evaluate("()=>closeSheet(true)")
        # 3. scroll fling on Learn and Home-like long pages (CDP touch gesture, ~3000 px/s)
        pg.evaluate("()=>learn()"); settle()
        def fling(speed=3000, dist=1400):
            cdp.send("Input.synthesizeScrollGesture", {"x": 195, "y": 600, "yDistance": -dist, "speed": speed, "gestureSourceType": "touch"})
        measure("Learn fling down", "scroll", fling, wait=900, maxinp=1)
        measure("Learn fling up", "scroll", lambda: fling(3000, -1400), wait=900, maxinp=1)
        pg.evaluate("()=>explore()"); settle()
        measure("Explore fling", "scroll", fling, wait=900, maxinp=1)
        # 4. lesson: card advance, answer feedback (right, wrong)
        pg.evaluate("()=>startId('mech-gear-1')"); settle(900)
        for i in range(3):
            def adv():
                pg.mouse.click(195, 520)  # cards advance on a tap anywhere
            measure(f"lesson card advance {i+1}", "tap", adv, wait=600)
        pg.evaluate("()=>{let n=0;while(!SS.qs&&n++<40)nextCard()}"); settle(900)
        def ans(which):
            def f():
                good = pg.evaluate("()=>{const q=SS.qs[SS.i];return q&&q.ans!==undefined?String(q.ans):null}")
                opts = pg.locator("button.opt"); n = opts.count()
                idx = 0
                for k in range(n):
                    tx = opts.nth(k).inner_text()
                    if good and good in tx: idx = k
                if which == "wrong": idx = (idx + 1) % n
                bb = opts.nth(idx).bounding_box(); pg.mouse.click(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
                pg.wait_for_timeout(120)
                try: tap_js("[...document.querySelectorAll('button.btn')].find(e=>/check/i.test(e.innerText))")
                except RuntimeError: pass
            return f
        if pg.evaluate("()=>!!(SS.qs&&SS.qs[SS.i]&&SS.qs[SS.i].t=='mc'||SS.qs&&SS.qs[SS.i]&&SS.qs[SS.i].wrong)"):
            measure("answer: wrong", "tap", ans("wrong"), wait=800, maxinp=3)
        # 5. sliders in demos (mounted in a plain container on Lab so the drag is a real pointer drag on a real range input)
        pg.evaluate("()=>learn()"); settle()
        pg.evaluate("""()=>{const d=document.createElement('div');d.id='feelhost';d.style.cssText='padding:8px 16px 400px';document.body.appendChild(d)}""")
        for demo in ("cantilever", "mohr", "rc", "lift"):
            if not want("slider"): break
            pg.evaluate("([k])=>{const d=document.getElementById('feelhost');d.innerHTML='';mountDemo(d,k);d.scrollIntoView()}", [demo]); settle(500)
            n = pg.evaluate("document.querySelectorAll('#feelhost input[type=range]').length")
            if not n: continue
            def drag(slow):
                def f():
                    rg = pg.locator("#feelhost input[type=range]").first; rg.scroll_into_view_if_needed(); bb = rg.bounding_box()
                    y = bb["y"] + bb["height"] / 2; x0, x1 = bb["x"] + 14, bb["x"] + bb["width"] - 14
                    pg.mouse.move(x0, y); pg.mouse.down()
                    steps = 40
                    for i in range(1, steps + 1): pg.mouse.move(x0 + (x1 - x0) * i / steps, y); pg.wait_for_timeout(16 if not slow else 40)
                    for i in range(steps - 1, -1, -1): pg.mouse.move(x0 + (x1 - x0) * i / steps, y); pg.wait_for_timeout(16 if not slow else 40)
                    pg.mouse.up()
                return f
            measure(f"slider drag: {demo} (fast)", "slider", drag(False), wait=300, maxinp=1)
            measure(f"slider drag: {demo} (slow)", "slider", drag(True), wait=300, maxinp=1)
        # 6. haptic setting off: a slider drag and a wrong answer must be silent
        if want("slider"):
            pg.evaluate("()=>{st.haptics=false}")
            measure("slider drag with haptics off", "slider", drag(False) if 'drag' in dir() else (lambda: None), wait=300, maxinp=1, st_off=True)
            pg.evaluate("()=>{st.haptics=true}")
        b.close()
finally:
    srv.terminate()

fails = warns = 0
print(f"feel check  cpu x{CPU:g}  {'reduced motion  ' if REDUCED else ''}390 px  (targets: docs/FEEL.md)\n")
for r in results:
    lat = [i for i in r["inp"] if i["type"] == "click" and i["paint"] is not None]
    parts = [f"build {r['ms']} ms"] if r["kind"] == "render" else []
    if lat: parts.append(f"paint {lat[0]['paint']} ms" + (f" (dom {lat[0]['dom']})" if lat[0]['dom'] is not None else ""))
    if r["frames"]: parts.append(f"frames {r['frames']} p95 {r['p95']} max {r['max']} >20ms:{r['over20']}")
    if r["long"]: parts.append(f"long {[l['d'] for l in r['long']]}")
    if r["cls"]: parts.append(f"cls {r['cls']}")
    an = [a for a in r["anims"] if a["dur"] > 1 and a["iter"] == 1]
    if an: parts.append("anims " + "; ".join(f"{a['n']} {a['dur']}ms {a['ease'][:22]}" for a in an[:4]) + (f" +{len(an)-4}" if len(an) > 4 else ""))
    if r["vib"]: parts.append(f"vibrate x{len(r['vib'])} " + ",".join(str(v['p']) for v in r['vib'][:6]) + ("..." if len(r['vib']) > 6 else ""))
    lv = "FAIL" if any(l == "FAIL" for l, _ in r["flags"]) else ("WARN" if r["flags"] else "ok  ")
    fails += any(l == "FAIL" for l, _ in r["flags"]); warns += lv == "WARN"
    print(f"[{lv}] {r['label']}: " + " | ".join(parts))
    for l, t in r["flags"]: print(f"        {l}: {t}")
    for x in r.get("loaf", [])[:2]: print(f"        frame >50 ms at +{x['t']} ms: {x['d']} ms (render starts +{x['rs']}) {x['sc']}")
if errs: print("\nscript/app errors:", *errs[:10], sep="\n  ")
os.makedirs(os.path.dirname(JSON_OUT), exist_ok=True)
json.dump({"cpu": CPU, "reduced": REDUCED, "results": results, "errors": errs}, open(JSON_OUT, "w"), indent=1)
print(f"\n{len(results)} interactions, {fails} FAIL, {warns} WARN  ->  {JSON_OUT}")
sys.exit(1 if fails or errs else 0)
