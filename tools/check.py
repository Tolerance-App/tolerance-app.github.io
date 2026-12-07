# One-command local check (dev tool). Starts tools/serve.py (mock Firebase), opens the app at phone width in headless
# Chrome, loads the dev checkers and runs one expression, then prints the result as JSON.
#   python tools/check.py lessons mech-beams-1 mech-beams-2   -> lessonRun([...])
#   python tools/check.py course Mechanical                    -> lessonRun(null,{sub:"Mechanical"})
#   python tools/check.py all                                  -> every lesson, issues grouped by kind
#   python tools/check.py demos bear50 fo51                    -> demoCheck: sliders swept (375 px); full report in tools/out/demos.json
#   python tools/check.py demos [--jobs 4] [--shard 0/4]       -> every demo. Lines matching tools/demo_ignore.txt are dropped
#   python tools/check.py demolessons ctrl-feedback-2          -> the same, by lesson id
#   python tools/check.py demosheet all|<ids…> OUTDIR [--states f.json] -> contact sheets: default + worst state per demo
#   python tools/check.py demoba BEFOREDIR AFTERDIR out.png [ids…]     -> 2x before/after sheet from two demosheet runs
#   python tools/check.py eval "LS.length"                     -> any expression
#   python tools/check.py export                             -> rewrite content-export/ from the built app (run after each build)
#   python tools/check.py shot mech1 out.png [1x]                -> screenshot of a lesson's first card (2x; 1x = cheap); add a card index after out.png for another card
#   python tools/check.py demoshot mech1 out.png [1x] [0=3 …]    -> screenshot of a lesson's demo card (optional: slider index=value or key=value)
#   python tools/check.py qshot mech1 2 out.png [1x]            -> screenshot of question 2 (0-based) of a lesson
#   python tools/check.py look mech1 [cardIndex]              -> text view: visible text + overflow/clipping (no image)
#   python tools/check.py cards aero2 | cards course Aerospace | cards all   -> cardCheck (reveal cards, 375 x 812)
#   python tools/check.py cardshot aero2 1 3 out.png [light]   -> reveal card 1 after 3 taps (2x, 375 x 812);
#        taps: a number, "end" (finished), or "g0"/"g1"… (tap to the Guess and answer that option)
#   Any mode: --app runs the built iOS bundle (tools/build_app.py -> app/www) with a fake Capacitor (tools/mockcap.js).
#   Any mode: --extra codex/cards/calc1.js[,more.js] loads staged scripts as the newest layer (before build()).
# Exit code 1 if anything is reported, so it works as a pass/fail gate. Needs: pip install playwright (already here).
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
def _free_port():  # a free port each run, so checks from parallel chats don't collide
    import socket
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
PORT = _free_port()
mode, args = sys.argv[1], sys.argv[2:]
lo = "1x" in args  # 1x screenshot (~440 tokens vs ~1,500 at 2x): for shots only Claude looks at
args = [a for a in args if a != "1x"]
env = dict(os.environ)
APPM = "--app" in args
if APPM:
    args.remove("--app"); env["TOL_APP"] = "1"
    subprocess.run([sys.executable, os.path.join(HERE, "build_app.py")], check=True, stdout=subprocess.DEVNULL)
if "--extra" in args:
    i = args.index("--extra"); env["TOL_EXTRA"] = args[i + 1]; del args[i:i + 2]
OUT = os.path.join(HERE, "out")
def opt(name):
    if name not in args: return None
    i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
shard, jobs, states_f = opt("--shard"), opt("--jobs"), opt("--states")

def ignored():
    p = os.path.join(HERE, "demo_ignore.txt")
    if not os.path.exists(p): return []
    return [l.split("#")[0].strip() for l in open(p, encoding="utf-8") if l.split("#")[0].strip()]

def demo_report(rep, secs, full=False):
    ig = ignored(); out = []
    for r in rep:
        r["issues"] = [i for i in r["issues"] if not any(x in r["id"] + " " + i for x in ig)]
        if r["issues"]: out.append(r)
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "demos.json" if full else "demos_part.json"), "w", encoding="utf-8") as f: json.dump(out, f, indent=1, ensure_ascii=False)
    kinds = {}
    for r in out:
        for i in r["issues"]:
            k = i.split(" ", 1)[1].split(":")[0]; kinds[k] = kinds.get(k, 0) + 1
    print(json.dumps({"flagged": len(out), "kinds": kinds, "seconds": round(secs)}, ensure_ascii=False))
    if len(out) <= 12:
        for r in out:
            print(r["id"])
            for i in r["issues"][:25]: print("   ", i)
            if len(r["issues"]) > 25: print("    … %d more in the report file" % (len(r["issues"]) - 25))
    else:
        t = " ".join("%s:%d" % (r["id"], len(r["issues"])) for r in out)
        print(t[:15000]); print("full report: tools/out/" + ("demos.json" if full else "demos_part.json"))
    # tools/demo_backlog.txt: demos still to be hand-fixed (not exemptions). Only demos outside it fail the run; naming
    # demos on the command line (full=False) always fails on any finding.
    p = os.path.join(HERE, "demo_backlog.txt")
    if full and os.path.exists(p):
        old = {l.split("#")[0].strip() for l in open(p, encoding="utf-8")}
        # a finding seen only on an animation frame depends on the moment caught, so it is listed but never fails the run
        steady = lambda i: "anim=" not in i.split(" ", 1)[0]
        new = [r for r in out if r["id"] not in old and any(map(steady, r["issues"]))]
        moving = [r for r in out if r["id"] not in old and not any(map(steady, r["issues"]))]
        for r in moving[:10]:
            print("warning, animation frame only:", r["id"], "|", " ; ".join(r["issues"][:2]))
        print("new (not in demo_backlog.txt): %d · backlog still flagged: %d" % (len(new), len(out) - len(new)))
        for r in new[:20]:
            print(r["id"], "|", " ; ".join(r["issues"][:4]))
        return 1 if new else 0
    return 1 if out else 0

def sheet_page(b, panels, cols, width, out, dpr=1):
    import base64, html
    pg = b.new_page(viewport={"width": width, "height": 600}, device_scale_factor=dpr)
    cells = "".join('<figure><figcaption>%s</figcaption><img src="data:image/png;base64,%s"></figure>' % (html.escape(c), base64.b64encode(d).decode()) for c, d in panels)
    pg.set_content('<body style="margin:0;background:#444;font:11px monospace;color:#fff;display:grid;grid-template-columns:repeat(%d,1fr);gap:6px;padding:6px;align-items:start">'
                   '<style>figure{margin:0;background:#111;min-width:0}figcaption{padding:2px 4px;background:#000;overflow:hidden;white-space:nowrap}img{width:100%%;display:block}</style>%s</body>' % (cols, cells))
    pg.screenshot(path=out, full_page=True); pg.close()

if mode == "demos" and jobs:  # run the shards side by side and merge
    t0 = time.time(); n = int(jobs); os.makedirs(OUT, exist_ok=True)
    ps = [subprocess.Popen([sys.executable, os.path.abspath(__file__), "demos", *args, "--shard", "%d/%d" % (i, n)],
                           env=dict(env, DEMO_RAW=os.path.join(OUT, "demos.%d.json" % i))) for i in range(n)]
    bad = [p.wait() for p in ps]
    if any(bad): print("shard failed", bad); sys.exit(1)
    rep = [r for i in range(n) for r in json.load(open(os.path.join(OUT, "demos.%d.json" % i), encoding="utf-8"))]
    sys.exit(demo_report(rep, time.time() - t0, not args or args == ["all"]))
srv = subprocess.Popen([sys.executable, os.path.join(HERE, "serve.py"), str(PORT)], env=env)
time.sleep(0.8)
code = 0
try:
    with sync_playwright() as p:
        try: b = p.chromium.launch()
        except Exception: b = p.chromium.launch(channel="chrome")
        cardm = mode in ("cards", "cardshot")
        w = 375 if mode.startswith("demo") or cardm else 390
        pg = b.new_page(viewport={"width": w, "height": 812 if cardm else 844}, device_scale_factor=2 if mode in ("shot", "cardshot", "demoshot") and not lo else 1)
        if APPM: pg.add_init_script(path=os.path.join(HERE, "mockcap.js"))
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"http://127.0.0.1:{PORT}/?b=test", wait_until="load")
        pg.wait_for_function("typeof LS!=='undefined'&&LS.length>0", timeout=30000)
        pg.wait_for_timeout(2500)  # boot-time screens (welcome, resume, sync) can clear SS in the first seconds
        pg.evaluate("()=>{st.subj=st.subj&&st.subj.length?st.subj:[...new Set(LS.map(l=>l.sub))];st.placed=1;st.welcomed=1;save()}")
        for f in ("lesson-run.js", "demo-check.js", "card-check.js"):
            pg.add_script_tag(path=os.path.join(HERE, f))
        j = json.dumps
        expr = {
            "lessons": lambda: f"lessonRun({j(args)})",
            "course": lambda: f"lessonRun(null,{{sub:{j(args[0])}}})",
            "eval": lambda: args[0],
            "cards": lambda: "cardCheck(null)" if args[:1] == ["all"] else (f"cardCheck(null,{{sub:{j(' '.join(args[1:]))}}})" if args[:1] == ["course"] else f"cardCheck({j(args)})"),
            "all": lambda: r"lessonRun().then(r=>{const c={};r.forEach(x=>x.issues.forEach(i=>{const k=i.replace(/^q\d+: /,'').replace(/\d+/g,'N').slice(0,70);(c[k]=c[k]||[]).push(x.id)}));return {summary:r.summary,kinds:Object.fromEntries(Object.entries(c).map(([k,v])=>[k,{n:v.length,ids:v.slice(0,8)}])),issues:r.length?1:0}})",
        }
        dopt = {}
        if shard: dopt["shard"] = [int(x) for x in shard.split("/")]
        if mode in ("demos", "demolessons"):
            t0 = time.time()
            if mode == "demolessons": dopt["lessons"] = args
            if states_f: dopt["states"] = json.load(open(states_f, encoding="utf-8"))
            rep = pg.evaluate("a=>demoCheck(a[0],a[1])", [args if mode == "demos" and args != ["all"] else None, dopt])
            if os.environ.get("DEMO_RAW"):
                with open(os.environ["DEMO_RAW"], "w", encoding="utf-8") as f: json.dump(rep, f)
            else: code = demo_report(rep, time.time() - t0, mode == "demos" and (not args or args == ["all"]))
        elif mode == "demosheet":
            out = args[-1]; os.makedirs(os.path.join(out, "panels"), exist_ok=True)
            ids = pg.evaluate("a=>demoIds(a).filter(i=>{const h=demoHost();mountDemo(h,i);const ok=!!h.querySelector('.dsvg');h.remove();return ok})", None if args[:-1] == ["all"] else args[:-1])
            known = {}
            if states_f: known = json.load(open(states_f, encoding="utf-8"))
            elif os.path.exists(os.path.join(OUT, "demos.json")):
                known = {r["id"]: r["worst"][:1] for r in json.load(open(os.path.join(OUT, "demos.json"), encoding="utf-8"))}
            used, panels, sheet = {}, [], 0
            for n, i in enumerate(ids):
                w = (known.get(i) or [None])[0]
                if not w or w == "default":
                    w = pg.evaluate(r"""id=>{const h=demoHost();mountDemo(h,id);const r=[...h.querySelectorAll('input[type=range][data-k]')].map((i,n)=>i.dataset.k+'='+(+i.min+Math.round((i.max-i.min)*(n%2?.2:.85)/(+i.step||1))*(+i.step||1)).toFixed(4).replace(/\.?0+$/,''));h.remove();return r.join(',')||'default'}""", i)
                used[i] = [w]
                for k, st in enumerate(("default", w)):
                    pg.evaluate("""a=>{window._h&&_h.remove();window._h=demoHost();_h.style.zIndex=99999;_h.style.background=getComputedStyle(document.body).backgroundColor;_h.style.height='100%';mountDemo(_h,a[0]);_h.querySelector('.dsvg').style.padding='8px 0';demoState(_h,a[1])}""", [i, st])
                    el = pg.locator("body > div:last-child .dsvg").first
                    png = el.screenshot(timeout=20000, animations="disabled") if el.count() and el.bounding_box() and el.bounding_box()["height"] > 1 else pg.locator("body > div:last-child").screenshot(timeout=20000, animations="disabled")
                    with open(os.path.join(out, "panels", "%s__%d.png" % (i.replace(":", "_"), k)), "wb") as f: f.write(png)
                    panels.append(("%s · %s" % (i, st), png))
                if len(panels) == 12 or n == len(ids) - 1:
                    sheet += 1; sheet_page(b, panels, 4, 1240, os.path.join(out, "sheet%03d.png" % sheet)); panels = []
            with open(os.path.join(out, "states.json"), "w", encoding="utf-8") as f: json.dump(used, f, indent=1)
            print("sheets:", sheet, "demos:", len(ids), "->", out)
        elif mode == "demoba":
            bd, ad, outp = args[:3]
            used = json.load(open(os.path.join(ad, "states.json"), encoding="utf-8"))
            panels = []
            for i in (args[3:] or list(used)):
                for k, st in enumerate(("default", used[i][0])):
                    for tag, d in (("before", bd), ("after", ad)):
                        with open(os.path.join(d, "panels", "%s__%d.png" % (i.replace(":", "_"), k)), "rb") as f: panels.append(("%s %s · %s" % (tag, i, st), f.read()))
            sheet_page(b, panels, 2, 680, outp, 2); print("saved", outp)
        elif mode == "cardshot":
            lid, ci, taps, out = args[0], int(args[1]), args[2], args[3]
            if len(args) > 4 and args[4] == "light": pg.evaluate("()=>{document.documentElement.dataset.theme='light'}")
            pg.evaluate(f"startId({j(lid)})"); pg.wait_for_timeout(300)
            pg.evaluate(f"()=>{{SS.ci={ci};cardScreen()}}"); pg.wait_for_timeout(300)
            pg.evaluate("t=>{const R=RV98;if(!R)throw new Error('not a reveal card');"
                        "if(t=='end'){for(let i=0;i<40&&!fin98(R);i++){if(blocked98(R))pick98(R.sp.g.o.findIndex(o=>o[1]));else adv98()}return}"
                        "if(/^g[0-9]$/.test(t)){for(let i=0;i<40&&!blocked98(R);i++)adv98();pick98(+t.slice(1));return}"
                        "for(let i=0;i<+t;i++)adv98()}", taps)
            pg.wait_for_timeout(600); pg.screenshot(path=out); print("saved", out)
        elif mode == "look":  # text view of a card: visible text, overflow, offscreen/clipped elements (no image)
            pg.evaluate(f"startId({j(args[0])})"); pg.wait_for_timeout(300)
            if len(args) > 1: pg.evaluate(f"()=>{{SS.ci={int(args[1])};cardScreen()}}"); pg.wait_for_timeout(300)
            r = pg.evaluate(r"""()=>{const W=innerWidth,H=innerHeight,d=document.scrollingElement,bad=[];
              const nm=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className=='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'');
              document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);if(s.display=='none'||s.visibility=='hidden')return;
                const b=e.getBoundingClientRect();if(!b.width||!b.height)return;
                if(b.right>W+1||b.left<-1)bad.push(nm(e)+' x '+Math.round(b.left)+'..'+Math.round(b.right));
                if(e.scrollWidth>e.clientWidth+1&&s.overflowX!='visible'&&!/auto|scroll/.test(s.overflowX))bad.push(nm(e)+' clips text');});
              return {view:W+'x'+H,pageH:d.scrollHeight,hScroll:d.scrollWidth>W,text:document.body.innerText.replace(/\n{2,}/g,'\n').slice(0,2500),problems:[...new Set(bad)].slice(0,20)}}""")
            print(json.dumps(r, indent=1, ensure_ascii=False))
            if r["hScroll"] or r["problems"]: code = 1
        elif mode == "export":  # fresh content-export/ from the built app (LS after every layer, reveal cards included)
            r = pg.evaluate(r"""()=>{const ls=LS.map(l=>JSON.parse(JSON.stringify(l)));
              const subs=[...new Set(LS.map(l=>l.sub))];
              return {meta:{app:"Tolerance",build:FB.ver,exported:new Date().toISOString(),lessons:ls.length,
                questions:ls.reduce((a,l)=>a+(l.qs||[]).length,0),cards:ls.reduce((a,l)=>a+(l.cards||[]).length,0),
                revealCards:ls.reduce((a,l)=>a+(l.rc?Object.keys(l.rc).length:0),0),courses:subs,
                note:"Lessons as the app sees them after build() (LS): every later layer's patches applied. lv is 0-5 here (content files use 1-6). rc = reveal cards keyed by card index (format in v98.js). Question keys are '<id>#<index>' and permanent."},lessons:ls}}""")
            d = os.path.join(HERE, "..", "content-export")
            with open(os.path.join(d, "tolerance-lessons.json"), "w", encoding="utf-8", newline="\n") as f: json.dump(r, f, ensure_ascii=False)
            with open(os.path.join(d, "tolerance-lessons.jsonl"), "w", encoding="utf-8", newline="\n") as f:
                for l in r["lessons"]: f.write(json.dumps(l, ensure_ascii=False) + "\n")
            print(json.dumps({k: v for k, v in r["meta"].items() if k != "courses"}))
        elif mode == "demoshot":  # step a lesson's cards until its demo shows, then screenshot it
            pg.evaluate(f"startId({j(args[0])})"); pg.wait_for_timeout(300)
            pg.evaluate("()=>{for(let i=0;i<30&&!document.querySelector('.lesson .demo')&&!SS.qs;i++)nextCard()}")
            pg.wait_for_timeout(600)
            for kv in ",".join(args[2:]).split(",") if len(args) > 2 else []:  # slider nth=value (0=3) or key=value (fz=0.04), pills too
                k, v = kv.split("=")
                pg.evaluate(r"""a=>{const d=document.querySelector('.lesson .demo');const i=/^\d+$/.test(a[0])?d.querySelectorAll('input[type=range]')[+a[0]]:d.querySelector('input[data-k="'+a[0]+'"]');if(!i)return;i.value=a[1];
                  if(i.type=='hidden'){i.parentNode.querySelectorAll('.pill').forEach(b=>b.classList.toggle('on',(b.getAttribute('onclick')||'').endsWith("'"+a[1]+"')")));demoU(d.dataset.p)}else i.dispatchEvent(new Event('input',{bubbles:true}))}""", [k, v])
                pg.wait_for_timeout(200)
            pg.evaluate("()=>{const d=document.querySelector('.lesson .demo');if(d)d.scrollIntoView({block:'start'})}")
            pg.wait_for_timeout(300); pg.screenshot(path=args[1]); print("saved", args[1])
        elif mode == "qshot":  # qshot <lessonId> <qIndex> out.png [1x]: answer through to question qIndex, screenshot it
            pg.evaluate(f"startId({j(args[0])})"); pg.wait_for_timeout(300)
            pg.evaluate("()=>{for(let i=0;i<30&&!SS.qs;i++)nextCard()}"); pg.wait_for_timeout(300)
            for _ in range(int(args[1])):
                pg.evaluate("()=>{feedback(true,'',2);nextQ()}"); pg.wait_for_timeout(250)
            pg.wait_for_timeout(400); pg.screenshot(path=args[2]); print("saved", args[2])
        elif mode == "shot":
            pg.evaluate(f"startId({j(args[0])})"); pg.wait_for_timeout(500)
            if len(args) > 2 and args[2].isdigit(): pg.evaluate(f"()=>{{SS.ci={int(args[2])};cardScreen()}}"); pg.wait_for_timeout(400)  # optional card index
            pg.screenshot(path=args[1] if len(args) > 1 else "shot.png"); print("saved", args[1] if len(args) > 1 else "shot.png")
        else:
            r = pg.evaluate(f"async()=>{{const r=await ({expr[mode]()});return Array.isArray(r)&&r.summary?{{summary:r.summary,issues:[...r]}}:r}}")
            if os.environ.get("TOL_OUT"):  # full result to a file (stdout is cut at 20,000 chars)
                with open(os.environ["TOL_OUT"], "w", encoding="utf-8") as fo: fo.write(r if isinstance(r, str) else json.dumps(r, indent=1, ensure_ascii=False))
            print(json.dumps(r, indent=1, ensure_ascii=False)[:20000])
            if isinstance(r, dict) and r.get("issues"): code = 1
            if isinstance(r, list) and r: code = 1
        if errs: print("page errors:", errs[:10]); code = 1
        b.close()
finally:
    srv.terminate()
sys.exit(code)
