# Persona playtest driver (dev tool). Keeps one headless phone-size copy of the app open (390 x 844, mock Firebase, a
# fresh empty profile) so an AI tester can play it one action at a time across separate shell calls. Used by the
# playtester agent (.claude/agents/playtester.md); personas and reports live in design/playtest/.
#   python tools/playtest.py start <name> --fresh                       -> first-run screens, like a new install
#   python tools/playtest.py start <name> --home Mechanical [--done 3]  -> past onboarding, that course picked, N lessons done
#   python tools/playtest.py start <name> --lesson civil-struct-2 [--done 1]  -> straight into that lesson
#   (any start: --extra codex/cards/x.js loads staged scripts, as in check.py; --device "iPhone SE (3rd)" picks a phone
#    from tools/devices.py (default iPhone 12, 390 x 844); --text 135 sets the text scale in %; --theme light)
#   python tools/playtest.py <name> see            -> screen text, numbered controls, scroll, word count
#   python tools/playtest.py <name> tap 3          -> tap control 3 (numbers come from the last see/action)
#   python tools/playtest.py <name> tapxy 190 400  -> tap a point (canvas demos; coordinates from the screenshot, 1 px = 1 CSS px)
#   python tools/playtest.py <name> type 2 "0.25"  -> type into control 2 (replaces what is there)
#   python tools/playtest.py <name> key Enter      -> press a key
#   python tools/playtest.py <name> slide 4 12     -> set slider 4 to 12
#   python tools/playtest.py <name> scroll down|up|top
#   python tools/playtest.py <name> back           -> the browser/phone back gesture
#   python tools/playtest.py <name> wait 3         -> let 3 s pass (timers, animations)
#   python tools/playtest.py <name> shot           -> 1x screenshot of the current screen; prints its path
#   python tools/playtest.py <name> feel 2 "why"   -> log friction on this screen: -1 delight, 0 fine, 1 annoyed, 2 frustrated,
#                                                     3 deal-breaker (the determination sweep in log is built from these)
#   python tools/playtest.py <name> log            -> run summary: actions, screens, words read, app errors, friction and
#                                                     where each determination level 1-10 would have quit
#   python tools/playtest.py <name> stop
# Every action prints the new screen (same as see). Output and transcripts: tools/playtest_out/<name>/ (ignored).
# A session stops itself after 30 idle minutes. Nothing here touches real Firebase or anyone's progress.
import difflib, json, os, subprocess, sys, time, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "playtest_out")

def _free_port():
    import socket
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p

def _dir(name): return os.path.join(OUT, name)

def _print(r):
    if "error" in r: print("ERROR:", r["error"])
    if r.get("saved"): print("saved", r["saved"])
    if "eval" in r: print("eval:", json.dumps(r["eval"], ensure_ascii=False)[:3000])
    if "feel_total" in r: print(f"friction so far: {r['feel_total']} (a determination-D persona quits above 2*D)"); return
    if r.get("summary"): print(json.dumps(r["summary"], indent=1, ensure_ascii=False)); return
    s = r.get("screen")
    if not s: return
    if r.get("app_errors"): print("APP ERRORS (the app threw; worth reporting):", *r["app_errors"], sep="\n  ")
    print(f"--- screen {s.get('size', '')} ({s['words']} words, scroll {s['scroll']}) ---")
    print(s["text"])
    print("--- controls ---")
    print("\n".join(s["controls"]) or "(none)")
    if s.get("blank") and "tap anywhere" in s["text"].lower(): print(f"(empty spot for tap-anywhere screens: tapxy {s['blank']})")

# ---------- client side ----------
def client(name, cmd, args):
    sf = os.path.join(_dir(name), "session.json")
    if not os.path.exists(sf): print(f"no session '{name}': start one with  python tools/playtest.py start {name} --fresh"); sys.exit(1)
    port = json.load(open(sf))["port"]
    req = urllib.request.Request(f"http://127.0.0.1:{port}/", data=json.dumps({"cmd": cmd, "args": args}).encode(), method="POST")
    try: r = json.loads(urllib.request.urlopen(req, timeout=90).read())
    except Exception as e:
        if cmd == "stop": print("stopped"); return
        print(f"session '{name}' not answering ({e}); stop it and start again"); sys.exit(1)
    _print(r)
    if cmd == "stop": print("stopped")
    sys.exit(1 if "error" in r else 0)

def start(name, args):
    d = _dir(name); os.makedirs(d, exist_ok=True)
    sf = os.path.join(d, "session.json")
    if os.path.exists(sf):
        try: client_quiet(name, "stop")
        except Exception: pass
        try: os.remove(sf)
        except OSError: pass
    log = open(os.path.join(d, "driver.log"), "w")
    flags = 0
    if os.name == "nt": flags = subprocess.CREATE_NEW_PROCESS_GROUP | subprocess.CREATE_NO_WINDOW  # hidden console its children share (DETACHED_PROCESS popped a window for each)
    subprocess.Popen([sys.executable, os.path.abspath(__file__), "_run", name] + args, stdout=log, stderr=log,
                     stdin=subprocess.DEVNULL, creationflags=flags, close_fds=True)
    for _ in range(120):
        time.sleep(0.5)
        if os.path.exists(sf): client(name, "see", [])
    print("session did not start; see", os.path.join(d, "driver.log")); sys.exit(1)

def client_quiet(name, cmd):
    port = json.load(open(os.path.join(_dir(name), "session.json")))["port"]
    urllib.request.urlopen(urllib.request.Request(f"http://127.0.0.1:{port}/", data=json.dumps({"cmd": cmd, "args": []}).encode(), method="POST"), timeout=5)

# ---------- determination sweep ----------
# A persona with determination D (1-10) puts up with 2*D friction points. Friction is what the tester logs with `feel`
# (1 annoyed, 2 frustrated, 3 deal-breaker); a delight (-1) wins one point back, never below 0. One high-determination
# run that logs friction on every screen therefore shows where each lower level would have quit.
def _total(f):
    t = 0
    for x in f: t = max(0, t + x["v"])
    return t

def sweep(f):
    out, t, q = {}, 0, {}
    for x in f:
        t = max(0, t + x["v"])
        for D in range(1, 11):
            if D not in q and t > 2 * D: q[D] = f"screen {x['screen']} (action {x['action']}): {x['at']} -- {x['why']}"
    return {"friction_total": t, "friction_log": [f"{x['v']:+d} s{x['screen']} {x['at']}: {x['why']}" for x in f if x["v"]],
            "would_quit_by_determination": {D: q.get(D, "stayed to the end of this run") for D in range(1, 11)}}

# ---------- driver side (background process) ----------
def run(name, args):
    import http.server
    from playwright.sync_api import sync_playwright
    d = _dir(name); env = dict(os.environ)
    def opt(k, default=None):
        if k in args:
            i = args.index(k); return args[i + 1] if i + 1 < len(args) and not args[i + 1].startswith("--") else True
        return default
    if opt("--extra"): env["TOL_EXTRA"] = opt("--extra")
    sport, cport = _free_port(), _free_port()
    srv = subprocess.Popen([sys.executable, os.path.join(HERE, "serve.py"), str(sport)], env=env)
    time.sleep(0.8)
    tr = open(os.path.join(d, "transcript.jsonl"), "w", encoding="utf-8")
    state = {"last": time.time(), "prev": "", "actions": 0, "screens": 0, "new_words": 0, "errors": [], "t0": time.time(), "shots": 0, "feel": []}
    p = sync_playwright().start()
    try: b = p.chromium.launch()
    except Exception: b = p.chromium.launch(channel="chrome")
    W, Hh, mob, dev = 390, 844, True, "iPhone 12"
    if opt("--device"):
        sys.path.insert(0, HERE); from devices import P as DEV
        m = [x for x in DEV if opt("--device").lower() in x[0].lower()]
        if not m: raise SystemExit("no device matching " + opt("--device"))
        dev, W, Hh, mob = m[0][0], m[0][1], m[0][2], bool(m[0][4])
    state["device"] = dev if str(W) in dev else f"{dev} {W}x{Hh}"
    text = opt("--text"); text = int(text) if text and text is not True else 100; state["text"] = text
    theme = opt("--theme") if opt("--theme") in ("light", "dark") else "dark"
    pg = b.new_context(viewport={"width": W, "height": Hh}, screen={"width": W, "height": Hh}, device_scale_factor=1, has_touch=mob, is_mobile=mob,
                       color_scheme=theme).new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
    pg.on("dialog", lambda dl: (errs.append("dialog: " + dl.message[:200]), dl.accept()))
    pg.goto(f"http://127.0.0.1:{sport}/?b=test", wait_until="load")
    pg.wait_for_function("typeof LS!=='undefined'&&LS.length>0", timeout=30000)
    pg.wait_for_timeout(2500)
    j = json.dumps
    if not opt("--fresh"):
        course, lesson, done = opt("--home"), opt("--lesson"), int(opt("--done", 0) or 0)
        pg.evaluate("""([course,lesson,done])=>{
          const L=lesson?LS.find(l=>l.id==lesson):null; if(lesson&&!L) throw new Error('no such lesson '+lesson);
          const sub=L?L.sub:(LS.find(l=>l.sub==course||l.subName==course)||{}).sub; if(!sub) throw new Error('no such course '+course);
          try{st.welcomed=typeof WLLOC!='undefined'?WLLOC:1}catch(e){st.welcomed=1}  // past every first-run screen, as tools/devices.py SETUP
          st.placed=1; st.subj=[sub]; st.picks=[sub]; st.cur=sub; st.who='skip'; st.oneday=0; st.ob176='done'; st.splash=today();
          st.seen178={field:1,lab:1,practice:1,friends:1,calc:1}; try{st.seenNews=NEWS[0].d}catch(e){}
          const list=LS.filter(l=>l.sub==sub&&(!L||l.id!=L.id)); list.slice(0,done).forEach(l=>st.done[l.id]=1);
          save(); if(L) startId(L.id); else home();}""", [course if course is not True else None, lesson if lesson is not True else None, done])
        pg.wait_for_timeout(500)

    def settle():  # let sheets, slides and fade-ins finish (finite animations only), so nothing is read half-faded
        for _ in range(10):
            if not pg.evaluate("document.getAnimations().some(a=>a.playState=='running'&&isFinite(a.effect&&a.effect.getComputedTiming().endTime))"): break
            pg.wait_for_timeout(200)

    def see():
        settle()
        if not pg.evaluate("typeof ptSee=='function'"): pg.add_script_tag(path=os.path.join(HERE, "playtest.js"))
        if text != 100: pg.evaluate(f"document.documentElement.style.fontSize='{text}%'")  # same way as tools/devices.py; re-set after any reload
        return pg.evaluate("ptSee()")

    def act(cmd, a):
        sel = lambda n: f'[data-pt="{int(n)}"]'
        if cmd == "tap":  # tap like a finger: at the control's centre, hitting whatever is on top there
            el = pg.query_selector(sel(a[0]))
            if not el: raise ValueError(f"no control {a[0]} on this screen (numbers change each screen: use the latest list)")
            el.scroll_into_view_if_needed(timeout=2000); bb = el.bounding_box()
            if not bb: raise ValueError(f"control {a[0]} is not visible any more")
            pg.mouse.click(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
        elif cmd == "tapxy": pg.mouse.click(float(a[0]), float(a[1]))
        elif cmd == "type": pg.fill(sel(a[0]), a[1], timeout=4000)
        elif cmd == "key": pg.keyboard.press(a[0])
        elif cmd == "slide":
            pg.evaluate("([s,v])=>{const e=document.querySelector(s);if(!e)throw new Error('no such control');e.value=v;"
                        "e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}", [sel(a[0]), a[1]])
        elif cmd == "scroll":
            pg.evaluate({"down": "scrollBy(0,innerHeight*0.8)", "up": "scrollBy(0,-innerHeight*0.8)", "top": "scrollTo(0,0)"}[a[0]])
        elif cmd == "back": pg.go_back(timeout=4000)
        elif cmd == "eval": state["eval"] = pg.evaluate(a[0])  # debugging only (not for personas)
        elif cmd == "wait": pg.wait_for_timeout(min(30, float(a[0])) * 1000)
        elif cmd == "feel":
            v = int(a[0]); assert -1 <= v <= 3, "feel takes -1, 0, 1, 2 or 3"
            state["feel"].append({"screen": state["screens"], "action": state["actions"], "v": v, "why": " ".join(a[1:])[:200],
                                  "at": state["prev"].split("\n")[0][:60]})
        elif cmd not in ("see", "shot", "log"): raise ValueError("unknown command " + cmd)
        if cmd not in ("see", "shot", "log", "wait", "feel"):
            pg.wait_for_timeout(500)
            settle()
            for _ in range(8):  # placeholder buttons ("Wisdom loading…") turn into the real one after a moment
                if not pg.evaluate(r"/loading(…|\.\.\.)/i.test(document.body.innerText)"): break
                pg.wait_for_timeout(500)

    class H(http.server.BaseHTTPRequestHandler):
        def log_message(s, *x): pass
        def do_POST(s):
            q = json.loads(s.rfile.read(int(s.headers["Content-Length"])))
            cmd, a = q["cmd"], q.get("args", [])
            state["last"] = time.time(); r = {}
            if cmd == "stop":
                r = {"ok": 1}; s._send(r); state["stop"] = 1; return
            if cmd == "log":
                el = time.time() - state["t0"]
                r = {"summary": {"build": pg.evaluate("typeof FB!='undefined'&&FB.ver||'?'"), "actions": state["actions"], "screens_seen": state["screens"], "new_words_read": state["new_words"],
                                 "real_minutes": round(el / 60, 1), "screenshots": state["shots"], "app_errors": state["errors"][:20],
                                 "device": state["device"], "text_scale": state["text"], **sweep(state["feel"]),
                                 "transcript": os.path.join(d, "transcript.jsonl")}}
                s._send(r); return
            n0 = len(errs)
            try:
                act(cmd, a)
                if cmd == "shot":
                    state["shots"] += 1; path = os.path.join(d, f"shot{state['shots']:02d}.png"); pg.screenshot(path=path); r["saved"] = path
                if cmd == "eval": r["eval"] = state.pop("eval", None)
                sc = see(); r["screen"] = sc
                if cmd not in ("see", "shot", "feel"): state["actions"] += 1
                if cmd == "feel": r["feel_total"] = _total(state["feel"])
                if sc["text"] != state["prev"]:
                    state["screens"] += 1
                    added = [l for l in difflib.ndiff(state["prev"].split("\n"), sc["text"].split("\n")) if l.startswith("+ ")]
                    state["new_words"] += sum(len(l[2:].split()) for l in added); state["prev"] = sc["text"]
            except Exception as e:
                r["error"] = str(e).split("\n")[0][:300]
                try: r["screen"] = see()
                except Exception: pass
            new = errs[n0:]
            if new: r["app_errors"] = new; state["errors"] += new
            tr.write(json.dumps({"t": round(time.time() - state["t0"], 1), "cmd": cmd, "args": a, "error": r.get("error"),
                                 "app_errors": new, "words": (r.get("screen") or {}).get("words"),
                                 "text": (r.get("screen") or {}).get("text", "")[:600]}, ensure_ascii=False) + "\n"); tr.flush()
            s._send(r)
        def _send(s, r):
            b_ = json.dumps(r, ensure_ascii=False).encode("utf-8")
            s.send_response(200); s.send_header("Content-Type", "application/json"); s.send_header("Content-Length", str(len(b_)))
            s.end_headers(); s.wfile.write(b_)

    hs = http.server.HTTPServer(("127.0.0.1", cport), H); hs.timeout = 5
    json.dump({"port": cport, "pid": os.getpid(), "started": time.ctime()}, open(os.path.join(d, "session.json"), "w"))
    try:
        while not state.get("stop") and time.time() - state["last"] < 1800: hs.handle_request()
    finally:
        tr.close()
        try: b.close(); p.stop()
        except Exception: pass
        srv.terminate()
        try: os.remove(os.path.join(d, "session.json"))
        except OSError: pass

if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 3: print(__doc__ or open(__file__).read().split("import difflib")[0]); sys.exit(1)
    if sys.argv[1] == "_run": run(sys.argv[2], sys.argv[3:])
    elif sys.argv[1] == "start": start(sys.argv[2], sys.argv[3:])
    else: client(sys.argv[1], sys.argv[2], sys.argv[3:])
