# Break-it tool (LAUNCH_PLAN Phase 3). Tries to break the app the way an attacker or a clumsy user would.
#
#   python tools/breakit.py                   -> all three parts below (what CI runs); exit 1 on any failure
#   python tools/breakit.py rules             -> attack firestore.rules in the Firestore emulator (tools/breakit/rules.test.mjs)
#   python tools/breakit.py inputs            -> poisoned outside data into the app (mock Firebase, headless Chromium + WebKit)
#   python tools/breakit.py monkey [--full] [--steps N] [--seed S] [--only "iPhone SE,Pixel 7"] [--workers N]
#                                             -> random taps/typing/rotate/offline/reload on phone profiles, in parallel
#   --extra a.js[,b.js]   load staged scripts as the newest layer (as check.py), for inputs and monkey
#
# Why these three: a security hole works the same on every phone, so the real attack surface is
#   1. the Firestore rules (anyone can skip the app and call Firestore with the public web config), and
#   2. every way outside data gets into the app: a friend's card, an #import= link, a progress code, Author-tools
#      lessons, the address bar, and the on-device save. Payloads try to run script (window.__p is a tripwire).
# The monkey part is for crashes, not holes: many phone sizes at once, random use, and progress must never go down.
#
# Nothing reaches the live Firebase project: rules run in the emulator (demo project), the app runs on tools/serve.py
# with tools/mockfb.js. Off-site page navigations are blocked. Prerequisites for `rules`: Node + Java
# (npm install runs once in tools/breakit/). Report (failures only): tools/out/breakit/report.txt.
import base64, json, os, random, re, shutil, socket, subprocess, sys, time, traceback
from concurrent.futures import ProcessPoolExecutor, as_completed

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, "out", "breakit")
BOOT = "typeof LS!=='undefined'&&LS.length>0&&typeof st=='object'&&!!st"
sys.path.insert(0, HERE)


def opt(a, k, d=None):
    if k in a:
        i = a.index(k)
        if i + 1 < len(a): return a[i + 1]
    return d


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


# ------------------------------------------------------------------ 1. rules
def run_rules():
    d = os.path.join(HERE, "breakit")
    npm = shutil.which("npm") or shutil.which("npm.cmd")
    if not npm: return ["rules: SKIPPED, Node/npm not found (needed for the Firestore emulator)"]
    if not shutil.which("java"): return ["rules: SKIPPED, Java not found (the Firestore emulator needs Java 11+)"]
    if not os.path.isdir(os.path.join(d, "node_modules", "firebase-tools")):
        print("rules: installing the emulator packages once (tools/breakit/node_modules) …", flush=True)
        r = subprocess.run(f'"{npm}" ' + ("ci" if os.path.exists(os.path.join(d, "package-lock.json")) else "install") + " --no-audit --no-fund",
                           cwd=d, shell=True, capture_output=True, text=True)
        if r.returncode: return ["rules: npm install failed: " + (r.stderr or r.stdout)[-300:]]
    fb = os.path.join(d, "node_modules", ".bin", "firebase" + (".cmd" if os.name == "nt" else ""))
    # a fresh port each run (no clash with another session or a leftover emulator); firebase.json is written per run
    os.makedirs(OUT, exist_ok=True); cfg = os.path.join(d, "firebase.json")
    json.dump({"emulators": {"firestore": {"port": free_port(), "host": "127.0.0.1"}, "ui": {"enabled": False},
               "hub": {"port": free_port()}, "logging": {"port": free_port()}, "singleProjectMode": True}}, open(cfg, "w"))
    r = subprocess.run(f'"{fb}" emulators:exec --only firestore --project demo-breakit "node rules.test.mjs"',
                       cwd=d, shell=True, capture_output=True, text=True, timeout=600, encoding="utf-8", errors="replace")
    out = [ln for ln in (r.stdout + r.stderr).splitlines() if re.match(r"(HOLE|BROKEN|rules:)", ln)]
    if not any(ln.startswith("rules:") for ln in out):
        out.append("rules: the emulator run failed: " + " | ".join((r.stdout + r.stderr).strip().splitlines()[-4:])[:400])
    print("\n".join(out), flush=True)
    return [ln for ln in out if not ln.startswith("rules:") or r.returncode]  # the count line is a failure only if something failed


# ------------------------------------------------------------------ shared browser bits
def serve(extra):
    port = free_port(); env = dict(os.environ); env.pop("TOL_EXTRA", None)
    if extra: env["TOL_EXTRA"] = extra
    # tools/serve.py with keep-alive: hundreds of page loads on HTTP/1.0 run Windows out of local ports, and then
    # random app scripts fail to load ("rc98 is not defined"), which is the test's fault, not the app's
    code = open(os.path.join(HERE, "serve.py"), encoding="utf-8").read()
    code = code.replace("ROOT = os.path.dirname(HERE)", f"ROOT = {ROOT!r}").replace('MOCK = os.path.join(HERE, "mockfb.js")', f'MOCK = {os.path.join(HERE, "mockfb.js")!r}')
    assert "HOST = sys.argv[2]" in code
    code = code.replace("HOST = sys.argv[2]", "H.protocol_version = 'HTTP/1.1'" + chr(10) + "HOST = sys.argv[2]")
    os.makedirs(OUT, exist_ok=True); f = os.path.join(OUT, "serve_keepalive.py"); open(f, "w", encoding="utf-8").write(code)
    p = subprocess.Popen([sys.executable, f, str(port)], env=env, stderr=subprocess.DEVNULL)
    for _ in range(50):
        try: socket.create_connection(("127.0.0.1", port), 0.2).close(); break
        except OSError: time.sleep(0.1)
    return p, port


# window.__p(n) is the tripwire every payload calls. It is defined before the app loads, so a payload that runs is caught.
TRIP = "window.__pw=[];window.__p=function(n){window.__pw.push(String(n))};"
# Short enough for a friend card nick (30 chars): the rules and fbnet.js both allow a 30-char string, so escaping
# on the way into the page is the only thing between this and the screen.
def P(n): return f"<img src=x onerror=__p({n})>"
def P2(n): return f"<svg onload=__p({n})>"
def P3(n): return f"\"><script>__p({n})</script>"
# Anything in the DOM that would run script if it fired (catches injections that didn't get the chance to run).
INJECTED = r"""()=>{const out=[];for(const e of document.querySelectorAll('*')){for(const a of e.attributes||[]){if(/^on/i.test(a.name)&&/__p\(/.test(a.value))out.push(e.tagName.toLowerCase()+' '+a.name+'='+a.value.slice(0,40))}
 if(e.tagName=='SCRIPT'&&/__p\(/.test(e.textContent))out.push('script '+e.textContent.slice(0,40))
 for(const a of ['href','src','action','formaction','xlink:href'])if(e.getAttribute&&/^\s*javascript:/i.test(e.getAttribute(a)||''))out.push(e.tagName.toLowerCase()+' '+a+' javascript:')}
 return out.slice(0,10)}"""
SCREENS = r"""async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const done=[];
 for(const [n,f] of [['home',()=>{SS=null;learn()}],['home()',()=>{SS=null;home()}],['friends',()=>friendsSheet()],['settings',()=>{closeSheet&&closeSheet();SS=null;settings()}],
   ['practice',()=>{closeSheet&&closeSheet();SS=null;practice()}],['field',()=>{SS=null;field()}],['lab',()=>{SS=null;lab()}]]){
  try{f();await W(250);done.push(n)}catch(e){done.push(n+' threw: '+String(e&&e.message||e).slice(0,100))}}
 try{closeSheet()}catch(e){}return done.filter(x=>/threw/.test(x))}"""


def browsers(pw):
    out = []
    try: out.append(("chromium", pw.chromium.launch()))
    except Exception:
        try: out.append(("chromium", pw.chromium.launch(channel="chrome")))
        except Exception: pass
    try: out.append(("webkit", pw.webkit.launch()))
    except Exception: pass
    return out


def new_page(br, port, ename, local=None, raw=None, cloud=None, w=390, h=844, mob=True, path="/?b=test"):
    o = {"viewport": {"width": w, "height": h}}
    if mob: o["has_touch"] = True
    if mob and ename == "chromium": o["is_mobile"] = True
    ctx = br.new_context(**o)
    init = "(()=>{" + TRIP + "try{if(sessionStorage.getItem('bk_seeded'))return;sessionStorage.setItem('bk_seeded','1');localStorage.clear();"
    if local is not None: init += f"localStorage.setItem('tol3',{json.dumps(json.dumps(local))});"
    if raw is not None: init += f"localStorage.setItem('tol3',{json.dumps(raw)});"
    init += "}catch(e){}"
    if cloud:  # docs preset in the mock Firestore (tools/mockfb.js), set the moment the mock creates its store
        init += ("const PRE=%s;let ms;Object.defineProperty(window,'MOCKSTORE',{configurable:true,get:()=>ms,set:v=>{Object.assign(v,PRE);ms=v}});" % json.dumps(cloud))
    init += "})()"
    ctx.add_init_script(init)
    # no leaving the local app: a tap on an outside link must not load a real site
    ctx.route("**/*", lambda r: r.abort() if r.request.is_navigation_request() and not re.match(r"https?://127\.0\.0\.1:%d/" % port, r.request.url) else r.continue_())
    pg = ctx.new_page()
    pg.on("popup", lambda p: p.close())  # window.open / target=_blank: shut it, the test stays in the app
    errs = []
    pg.on("pageerror", lambda e: errs.append("page error: " + str(e).splitlines()[0][:160]))
    pg.on("console", lambda m: m.type == "error" and not re.search(r"favicon|ERR_|net::|Failed to load resource|Content Security Policy|integrity", m.text) and errs.append("console: " + m.text[:160]))
    for k in range(4):  # Windows can briefly run out of local ports after many page loads (ERR_ADDRESS_IN_USE): wait and retry
        try: pg.goto(f"http://127.0.0.1:{port}{path}", wait_until="load", timeout=120000); break
        except Exception as e:
            if "ERR_ADDRESS_IN_USE" not in str(e) or k == 3: raise
            time.sleep(3)
    pg.wait_for_function(BOOT, timeout=120000)
    pg.wait_for_timeout(1200)
    return ctx, pg, errs


def setup(pg):
    from devices import SETUP
    pg.evaluate(SETUP)


def tripped(pg):
    """Payloads that ran, plus ones sitting in the page ready to run."""
    ran = pg.evaluate("()=>window.__pw||[]")
    return ([f"payload RAN ({', '.join(sorted(set(ran)))})"] if ran else []) + [f"payload in page: {x}" for x in pg.evaluate(INJECTED)]


# ------------------------------------------------------------------ 2. inputs
KEY137 = re.compile(r"^[A-Za-z0-9_.:#/+\- ]{1,160}$")


def b64u(o): return base64.urlsafe_b64encode(json.dumps(o).encode()).decode().rstrip("=")


def evil_progress(base):
    """Every field of a progress code / move link filled with something hostile."""
    return {"xp": P(base), "streak": "1e999", "best": {"x": 1}, "last": P(base + 1),
            "done": {P(base + 2): 5, "mech1": P(base + 3), "__proto__": 9, "constructor": 9},
            "miss": {"mech1#0": P(base + 4), P(base + 5): 1}, "days": {P(base + 6): 1, "2026-12-01": "<b>"},
            "blind": {P(base + 7): True, "mech1": P(base + 8)},
            "custom": [{"id": "bk-evil", "sub": "mech", "title": P(base + 9), "qs": [{"q": P(base + 10), "ans": "a", "wrong": ["b", "c", "d"]}]}],
            "nick": P(base + 11), "theme": P(base + 12), "friends": [P(base + 13)], "subj": [P(base + 14)]}


def check_state(pg):
    """The on-device save after an attack: no foreign fields, keys and numbers clean, no prototype pollution."""
    return pg.evaluate(r"""()=>{const p=[],K=/^[A-Za-z0-9_.:#\/+\- ]{1,160}$/;
 if(({}).polluted!==undefined||Object.prototype.hasOwnProperty('xp'))p.push('Object.prototype polluted');
 if(!Number.isFinite(+st.xp))p.push('st.xp not a finite number: '+String(st.xp).slice(0,40));
 for(const f of ['done','miss','blind','days'])for(const k of Object.keys(st[f]||{}))if(!K.test(k)&&f!='days'||/</.test(k))p.push('st.'+f+' key '+k.slice(0,40));
 for(const f of ['done','miss'])for(const [k,v] of Object.entries(st[f]||{}))if(typeof v!='number')p.push('st.'+f+'['+k.slice(0,30)+'] = '+String(v).slice(0,40));
 if((st.custom||[]).some(c=>c&&c.id=='bk-evil'))p.push('an Author-tools lesson came in through progress data');
 if(/</.test(String(st.nick||'')))p.push('st.nick holds HTML');
 if(/</.test(String(st.theme||'')))p.push('st.theme holds HTML');
 if((st.friends||[]).some(f=>/</.test(String(f))))p.push('st.friends holds HTML');
 if((st.subj||[]).some(f=>/</.test(String(f))))p.push('st.subj holds HTML');
 return p}""")


def scenario_friend(br, port, ename):
    card = {"nick": P(1), "title": P3(2)[:200], "streak": P2(3), "xp": P(4), "last": P(5)[:20], "today": P(6)[:20]}
    ctx, pg, errs = new_page(br, port, ename, cloud={"people/bkevil1": card, "people/bkevil2": {"nick": P2(7), "title": "<b>" + P(8) + "</b>", "streak": 3, "xp": 10}})
    setup(pg)
    pg.evaluate("()=>{st.friends=['bkevil1','bkevil2'];save()}")
    pg.wait_for_timeout(4800)  # fbnet.js re-wires the friend listeners every 4 s
    probs = pg.evaluate(SCREENS)
    if not pg.evaluate("()=>(NET.people||[]).some(p=>p.id=='bkevil1')"): probs.append("test didn't take: the evil friend card never loaded")
    probs += tripped(pg) + errs; ctx.close(); return probs


def scenario_import(br, port, ename):
    code = b64u({"tolerance": "move", "st": evil_progress(20)})
    ctx, pg, errs = new_page(br, port, ename, path="/?b=test#import=" + code)
    setup(pg)
    probs = []
    shown = pg.evaluate("()=>!!(typeof IMP137!='undefined'&&IMP137&&!IMP137.bad)")
    if not shown: probs.append("test didn't take: the import link wasn't picked up")
    else: pg.evaluate("async()=>{try{home()}catch(e){}await new Promise(r=>setTimeout(r,900));imp137Go()}")  # the user taps "Add my progress"
    pg.wait_for_timeout(300)
    probs += pg.evaluate(SCREENS) + check_state(pg) + tripped(pg) + errs; ctx.close()
    for junk in ["!!!", "AAAA", "x" * 5000, b64u({"tolerance": "move", "st": "<img>"}), b64u([1, 2]), b64u({"tolerance": "move", "st": {"done": [1, 2, 3]}})]:
        ctx, pg, errs = new_page(br, port, ename, path="/?b=test#import=" + junk)
        setup(pg); pg.evaluate("()=>{try{home()}catch(e){}}"); pg.wait_for_timeout(900)
        probs += [f"junk link {junk[:12]}…: {x}" for x in errs + tripped(pg)]; ctx.close()
    return probs


def scenario_code(br, port, ename):
    ctx, pg, errs = new_page(br, port, ename)
    setup(pg)
    p = dict(evil_progress(40)); p["tolerance"] = "progress"
    probs = []
    r = pg.evaluate("(p)=>{try{restoreMerge27(p);save();return ''}catch(e){return String(e&&e.message||e)}}", p)
    if r: probs.append("restoreMerge27 threw: " + r[:120])
    for bad in [None, 5, "x", [], {"tolerance": "progress", "done": "x", "days": [1], "miss": None}]:
        r = pg.evaluate("(p)=>{try{restoreMerge27(p);return ''}catch(e){return e instanceof TypeError||e instanceof ReferenceError||e instanceof RangeError?String(e.message):''}}", bad)
        if r: probs.append(f"restoreMerge27({json.dumps(bad)[:30]}) threw: {r[:100]}")
    probs += pg.evaluate(SCREENS) + check_state(pg) + tripped(pg) + errs; ctx.close(); return probs


def scenario_author(br, port, ename):
    ctx, pg, errs = new_page(br, port, ename)
    setup(pg)
    les = [{"id": "bk-auth1", "sub": "mech", "subName": P(60), "title": P(61) + "Lesson", "plain": P2(62), "branch": P(63),
            "cards": [P(64) + "card", {"t": "txt", "b": P3(65)}, "<a href='javascript:__p(66)'>link</a>", "<svg><a xlink:href='javascript:__p(67)'><text>x</text></a></svg>",
                      "<iframe srcdoc='<script>parent.__p(68)</script>'></iframe>", "<b>ok</b> <i>fine</i> H<sub>2</sub>O"],
            "qs": [{"t": "mc", "q": P(70) + "Q?", "ans": P(71), "wrong": [P(72), P2(73), "c"], "why": P(74)},
                   {"t": "fill", "q": "N?", "a": 5, "tol": 0.01, "unit": P(75), "why": P(76)},
                   {"t": "order", "q": "order", "items": [P(77), "b", "c"], "why": "w"},
                   {"t": "match", "q": "match", "pairs": [[P(78), "a"], ["b", P2(79)], ["c", "d"]], "why": "w"}]}]
    r = pg.evaluate("""(js)=>{try{if(!document.querySelector('#js')){const t=document.createElement('textarea');t.id='js';t.style.display='none';document.body.appendChild(t);
      const m=document.createElement('div');m.id='msg';m.style.display='none';document.body.appendChild(m)}document.querySelector('#js').value=js;imp();return ''}catch(e){return String(e&&e.message||e)}}""", json.dumps(les))
    probs = ["imp() threw: " + r[:120]] if r else []
    if not pg.evaluate("()=>(st.custom||[]).some(c=>c.id=='bk-auth1')"): probs.append("test didn't take: the Author-tools lesson wasn't imported")
    probs += pg.evaluate(r"""async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),p=[];try{startId('bk-auth1');if(SS)SS.logged34=1;await W(150);
      for(let i=0;i<20&&SS&&!SS.qs;i++){nextCard();await W(60)}
      for(let i=0;i<8&&SS&&SS.qs&&SS.i<SS.qs.length;i++){await W(120);feedback(i%2==0,'',2);await W(60);nextQ()}}catch(e){p.push('lesson threw: '+String(e&&e.message||e).slice(0,100))}return p}""")
    pg.wait_for_timeout(300)
    probs += pg.evaluate(SCREENS) + tripped(pg) + errs; ctx.close(); return probs


def scenario_save(br, port, ename):
    """Wrong-shaped on-device saves (a bug in an old build, a hand-edited save, or a bad cloud copy) must not stop the app."""
    probs = []
    shapes = {"wrong types": {"done": "x", "xp": "abc", "days": [], "friends": "x", "miss": 5, "subj": "mech", "best": None, "custom": {"a": 1}},
              "null fields": {"done": None, "miss": None, "days": None, "blind": None, "friends": None, "subj": None, "custom": None},
              "junk friends": {"friends": [{}, None, 5, P(90), "x" * 5000]},
              "proto": None}
    raws = {"proto": '{"__proto__":{"polluted":1},"constructor":{"prototype":{"polluted":1}}}', "null": "null", "array": "[1,2]", "number": "1e999", "string": '"hi"'}
    for name, local in list(shapes.items()) + [(k, None) for k in raws if k != "proto"]:
        raw = raws.get(name) if local is None else None
        try:
            ctx, pg, errs = new_page(br, port, ename, local=local, raw=raw)
            setup(pg)
            r = pg.evaluate(SCREENS)
            if pg.evaluate("()=>({}).polluted!==undefined"): r.append("Object.prototype polluted")
            if not pg.evaluate("()=>(document.body.innerText||'').trim().length>0"): r.append("blank screen")
            probs += [f"save '{name}': {x}" for x in r + tripped(pg) + errs]; ctx.close()
        except Exception as e:
            probs.append(f"save '{name}': app didn't boot ({str(e).splitlines()[0][:100]})")
    return probs


FILL_JUNK = ["", " ", "1e999", "-1e999", "NaN", "Infinity", "0x1F", "1,5", "١٢٣", "😀", P(95), "9" * 5000, "1/0", "constructor", "__proto__", "5;alert(1)", "))((", "%00"]
GOTO_Q = None


def scenario_fill(br, port, ename):
    from devices import GOTO_Q
    ctx, pg, errs = new_page(br, port, ename)
    setup(pg)
    probs = []
    for j in FILL_JUNK:
        if not pg.evaluate(GOTO_Q, "mech2#2"): probs.append("test didn't take: couldn't reach fill question mech2#2"); break
        pg.evaluate("()=>{if(SS)SS.logged34=1}")
        inp = pg.query_selector("input[type=text],input:not([type]),input[inputmode],textarea")
        if not inp: probs.append("test didn't take: no input on the fill question"); break
        try:
            inp.fill(j[:5000]); pg.keyboard.press("Enter"); pg.wait_for_timeout(120)
            b = pg.query_selector("#go")  # Check stays disabled for an empty answer: that's fine
            if b and b.is_visible() and b.is_enabled(): b.evaluate("e=>e.click()")  # not b.click(): desktop WebKit reports a landscape screen, so v45's "Turn your phone upright" cover sits over it
            pg.wait_for_timeout(120)
        except Exception as e: probs.append(f"fill {j[:12]!r}: {str(e).splitlines()[0][:100]}")
        probs += [f"fill {j[:12]!r}: {x}" for x in errs]; errs.clear()
    probs += tripped(pg); ctx.close(); return probs


def scenario_address(br, port, ename):
    probs = []
    for path in ["/?b=<script>__p(100)</script>", "/?b=test#<img src=x onerror=__p(101)>", "/?b=test#lesson=../../etc", "/?b=test#import=%3Cscript%3E",
                 "/?b=test#l=<svg/onload=__p(102)>", "/?b=" + "x" * 3000, "/?b=test&lesson=__proto__#share=" + P(103)]:
        try:
            ctx, pg, errs = new_page(br, port, ename, path=path)
            setup(pg); pg.evaluate("()=>{try{home()}catch(e){}}"); pg.wait_for_timeout(500)
            probs += [f"address {path[:40]}: {x}" for x in tripped(pg) + errs]; ctx.close()
        except Exception as e:
            probs.append(f"address {path[:40]}: app didn't boot ({str(e).splitlines()[0][:100]})")
    return probs


SCEN = [("friend card", scenario_friend), ("#import= link", scenario_import), ("progress code", scenario_code),
        ("Author-tools lesson", scenario_author), ("on-device save", scenario_save), ("fill answers", scenario_fill),
        ("address bar", scenario_address)]


def run_inputs(extra):
    from playwright.sync_api import sync_playwright
    srv, port = serve(extra); fails = []
    try:
        with sync_playwright() as pw:
            bs = browsers(pw)
            if not any(e == "webkit" for e, _ in bs): print("inputs: WebKit not installed here, Chromium only (CI runs both)", flush=True)
            for ename, br in bs:
                for name, fn in SCEN:
                    t = time.time()
                    try: r = fn(br, port, ename)
                    except Exception as e: r = ["scenario crashed: " + str(e).splitlines()[0][:160]]
                    r = list(dict.fromkeys(r))
                    print(f"inputs [{ename}] {name}: {'ok' if not r else str(len(r)) + ' problem(s)'} ({time.time() - t:.0f} s)", flush=True)
                    fails += [f"INPUT   [{ename}] {name}: {x}" for x in r]
                br.close()
    finally:
        srv.terminate()
    return fails


# ------------------------------------------------------------------ 3. monkey
DANGER = r"delete|erase|reset|sign ?out|log ?out|remove|unfriend|forget|clear|wipe|start over|restart|replace|overwrite|undo"
TARGETS = r"""(danger)=>{const D=new RegExp(danger,'i'),W=innerWidth,H=innerHeight;
 const sh=document.querySelector('#scrim.in');const root=sh||document;
 const vis=e=>{const s=getComputedStyle(e);if(s.display=='none'||s.visibility=='hidden'||+s.opacity<.05||s.pointerEvents=='none')return false;const b=e.getBoundingClientRect();return b.width>2&&b.height>2&&b.bottom>0&&b.top<H&&b.right>0&&b.left<W};
 const out=[];for(const e of root.querySelectorAll('button,a,[onclick],[role=button],input,select,textarea,label,.row,.chip,.opt,.tile,canvas,svg[onclick]')){
  if(!vis(e))continue;const lab=((e.innerText||e.value||e.getAttribute('aria-label')||e.title||'')+' '+(e.getAttribute('onclick')||'')).replace(/\s+/g,' ').trim().slice(0,60);
  if(D.test(lab))continue;const href=e.getAttribute&&e.getAttribute('href')||'';if(/^(https?:|mailto:|tel:|sms:)/i.test(href))continue;
  const b=e.getBoundingClientRect(),x=Math.min(W-2,Math.max(1,b.left+b.width/2)),y=Math.min(H-2,Math.max(1,b.top+b.height/2));
  const t=document.elementFromPoint(x,y);if(!t||!(t==e||e.contains(t)||t.contains(e)))continue;
  out.push({x,y,lab:(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+' '+lab).slice(0,70),input:/^(INPUT|TEXTAREA)$/.test(e.tagName)&&!/^(range|checkbox|radio|button|submit)$/.test(e.type||'')})}
 return out}"""
PROGRESS = "()=>{try{const s=JSON.parse(localStorage.getItem('tol3')||'{}');return {done:s.done||{},xp:+s.xp||0,best:s.best||{}}}catch(e){return null}}"
JUNK = ["", "0", "-1", "1e999", "NaN", "😀😀", "<b>x</b>", "9" * 400, "1/0", "abc", "  12.5  ", "3,14"]


def monkey_worker(args):
    name, w, h, mob, apple, port, steps, seed, ename = args
    from playwright.sync_api import sync_playwright
    rnd = random.Random(seed); log, probs = [], []
    with sync_playwright() as pw:
        try: br = pw.webkit.launch() if ename == "webkit" else pw.chromium.launch()
        except Exception:
            if ename == "webkit": return name, ename, seed, [], "skipped (WebKit not installed)"
            br = pw.chromium.launch(channel="chrome")
        try:
            ctx, pg, errs = new_page(br, port, ename, w=w, h=h, mob=bool(mob))
            pg.set_default_timeout(8000)
            setup(pg)
            pg.evaluate("()=>{try{st.done['mech3']=2;st.xp=Math.max(+st.xp||0,120);save();learn()}catch(e){}}")
            best = pg.evaluate(PROGRESS); offline = False; went_offline = False
            for i in range(steps):
                r = rnd.random(); act = ""
                try:
                    if r < 0.62:
                        ts = pg.evaluate(TARGETS, DANGER)
                        if ts:
                            t = rnd.choice(ts); act = f"tap {t['lab']}"
                            if mob: pg.touchscreen.tap(t["x"], t["y"])
                            else: pg.mouse.click(t["x"], t["y"])
                            if t["input"] and rnd.random() < 0.7:
                                j = rnd.choice(JUNK); act += f" + type {j[:12]!r}"; pg.keyboard.type(j[:400], delay=0)
                                if rnd.random() < 0.5: pg.keyboard.press("Enter")
                        else: act = "tap (nothing tappable)"
                    elif r < 0.70:
                        dy = rnd.choice([-1, 1]) * rnd.randint(100, 900); act = f"scroll {dy}"; pg.mouse.wheel(0, dy)
                    elif r < 0.76:
                        x, y = rnd.randint(5, w - 5), rnd.randint(5, h - 5); act = f"tap blank {x},{y}"
                        pg.touchscreen.tap(x, y) if mob else pg.mouse.click(x, y)
                    elif r < 0.81: act = "Escape"; pg.keyboard.press("Escape")
                    elif r < 0.85:
                        # The app keeps no history of its own (only replaceState), so a browser Back leaves the site, which is
                        # the browser's job. Back only runs if a build ever adds in-app history (more than about:blank + app).
                        if pg.evaluate("()=>history.length") > 2:
                            act = "back"; pg.go_back(wait_until="load", timeout=8000)
                            if not pg.url.startswith(f"http://127.0.0.1:{port}/"): act += " (past the app)"; pg.go_forward(wait_until="load", timeout=30000)
                        else: act = "Escape (no in-app history for Back)"; pg.keyboard.press("Escape")
                    elif r < 0.88:
                        vw = pg.viewport_size; act = "rotate"; pg.set_viewport_size({"width": vw["height"], "height": vw["width"]})
                    elif r < 0.91:
                        offline = not offline; act = "offline" if offline else "online"; ctx.set_offline(offline)
                        if offline: went_offline = True
                    elif r < 0.93:
                        # back online first: tools/serve.py turns the service worker off, so an offline reload can't load here
                        # (on the live site sw.js serves it); offline use without a reload is still tested
                        if offline: offline = False; ctx.set_offline(False)
                        act = "reload"; pg.reload(wait_until="load", timeout=60000); pg.wait_for_function(BOOT, timeout=60000)
                    elif r < 0.97:
                        ts = pg.evaluate(TARGETS, DANGER)
                        if ts:
                            t = rnd.choice(ts); act = f"rapid 4× tap {t['lab']}"
                            for _ in range(4): pg.touchscreen.tap(t["x"], t["y"]) if mob else pg.mouse.click(t["x"], t["y"])
                    else:
                        act = "swipe"; x0 = rnd.randint(20, w - 20); y0 = rnd.randint(100, h - 100)
                        pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x0 + rnd.randint(-250, 250), y0 + rnd.randint(-300, 300), steps=6); pg.mouse.up()
                    pg.wait_for_timeout(rnd.choice([30, 80, 200, 400]))
                except Exception as e:
                    act += f" (driver: {str(e).splitlines()[0][:80]})"
                log.append(f"{i}: {act}")
                if pg.url.split("#")[0].split("?")[0] != f"http://127.0.0.1:{port}/":
                    # a page load the app started while offline can't load here (no service worker on tools/serve.py; the live
                    # site's sw.js serves it), so a Chrome error page after an offline spell is the test's limit, not a bug
                    if not (went_offline and pg.url.startswith("chrome-error")):
                        probs.append(f"left the app to {pg.url[:80]} · after step {i}: {act[:70]} · last steps: {' | '.join(log[-6:-1])}")
                    went_offline = False
                    if offline: offline = False; ctx.set_offline(False)
                    pg.goto(f"http://127.0.0.1:{port}/?b=test", wait_until="load", timeout=60000); pg.wait_for_function(BOOT, timeout=60000)
                for e in errs: probs.append(f"{e} · after step {i}: {act[:70]} · last steps: {' | '.join(log[-5:-1])}")
                errs.clear()
                if i % 10 == 9 or i == steps - 1:
                    now = pg.evaluate(PROGRESS)
                    if now is None: probs.append(f"save unreadable after step {i}")
                    elif best:
                        low = [k for k, v in best["done"].items() if isinstance(v, (int, float)) and (now["done"].get(k) or 0) < v]
                        if low or now["xp"] < best["xp"]:
                            probs.append(f"PROGRESS WENT DOWN after step {i} ({', '.join(low[:4])}{' xp ' + str(best['xp']) + '->' + str(now['xp']) if now['xp'] < best['xp'] else ''}) · last steps: {' | '.join(log[-10:])}")
                        best = {"done": {**best["done"], **{k: max(v, best["done"].get(k, 0)) for k, v in now["done"].items() if isinstance(v, (int, float))}}, "xp": max(best["xp"], now["xp"]), "best": now["best"]}
                    if not pg.evaluate("()=>(document.body.innerText||'').trim().length>0||!!document.querySelector('canvas,svg')"):
                        probs.append(f"blank screen after step {i}: {act[:70]} · {pg.url[:60]} · last steps: {' | '.join(log[-6:-1])}")
            if offline: ctx.set_offline(False)
            ctx.close()
        except Exception as e:
            probs.append("run crashed: " + str(e).splitlines()[0][:160] + (" · last steps: " + " | ".join(log[-5:]) if log else ""))
        br.close()
    return name, ename, seed, list(dict.fromkeys(probs)), ""


def run_monkey(a):
    from devices import P as PROFILES, CI
    full = "--full" in a; steps = int(opt(a, "--steps", "120")); seed0 = int(opt(a, "--seed", str(int(time.time()) % 100000)))
    only = [x.strip().lower() for x in (opt(a, "--only") or "").split(",") if x.strip()]
    profs = [p for p in PROFILES if (full or p[0] in CI) and (not only or any(o in p[0].lower() for o in only))]
    jobs = []
    for i, (name, w, h, dpr, mob, apple) in enumerate(profs):
        jobs.append((name, w, h, mob, apple, None, steps, seed0 + i, "chromium"))
        if apple: jobs.append((name, w, h, mob, apple, None, steps, seed0 + i, "webkit"))
    workers = int(opt(a, "--workers", str(max(1, min(len(jobs), (os.cpu_count() or 4) // 2, 8)))))
    srv, port = serve(opt(a, "--extra")); fails = []; t0 = time.time()
    print(f"monkey: {len(jobs)} runs ({len(profs)} profiles, Chromium + WebKit for Apple), {steps} steps each, {workers} at once, seed {seed0}", flush=True)
    try:
        with ProcessPoolExecutor(max_workers=workers) as ex:
            fut = {ex.submit(monkey_worker, j[:5] + (port,) + j[6:]): j for j in jobs}
            for f in as_completed(fut):
                j = fut[f]
                try: name, ename, seed, probs, note = f.result(timeout=900)
                except Exception as e: name, ename, seed, probs, note = j[0], j[8], j[7], ["worker died: " + str(e)[:160]], ""
                print(f"monkey [{ename}] {name} (seed {seed}): {note or ('ok' if not probs else str(len(probs)) + ' problem(s)')}", flush=True)
                fails += [f"MONKEY  [{ename}] {name} seed {seed}: {x}" for x in probs]
    finally:
        srv.terminate()
    print(f"monkey: done in {time.time() - t0:.0f} s. Replay one run: python tools/breakit.py monkey --only \"<profile>\" --seed <seed>", flush=True)
    return fails


# ------------------------------------------------------------------ main
def main():
    a = sys.argv[1:]
    what = a[0] if a and not a[0].startswith("-") else "all"
    os.makedirs(OUT, exist_ok=True); t0 = time.time(); fails = []
    if what in ("all", "rules"): fails += run_rules()
    if what in ("all", "inputs"): fails += run_inputs(opt(a, "--extra"))
    if what in ("all", "monkey"): fails += run_monkey(a)
    head = f"breakit {what}: {len(fails)} problem(s) in {time.time() - t0:.0f} s"
    rep = "\n".join([head] + fails)
    open(os.path.join(OUT, "report.txt"), "w", encoding="utf-8").write(rep + "\n")
    print("\n" + rep[:15000])
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
