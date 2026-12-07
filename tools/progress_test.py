# Progress-safety test (LAUNCH_PLAN Phase 0). Seth's top rule as a test: a new build never lowers anyone's progress.
#
#   python tools/progress_test.py                 -> run every scenario against the working tree (exit 1 on any failure)
#   python tools/progress_test.py --extra bad.js   -> same, with a staged script loaded as the newest layer
#   python tools/progress_test.py make <ref> <name> [lessonIds…] -> play those lessons (default mech1 elec1 aero1) on an old build (git ref, e.g. b100's commit)
#                                                   and save its localStorage tol3 to tools/fixtures/progress/<name>.json
#
# Fixtures are real saves made by old builds (b100, b120, b139) plus a fresh one, so the test sees the shapes old
# builds actually wrote. Scenarios, for every fixture F (mock Firebase, headless Chrome, nothing leaves the PC):
#   local      tol3 = F, empty cloud                       -> after boot nothing in F is lower
#   blankcloud tol3 = F, cloud holds a blank copy, newer   -> F survives (FR32: a blank copy never counts as newer)
#   restore    tol3 empty, cloud holds F                   -> F comes back (new device / reinstall)
#   merge      tol3 = F, cloud holds another fixture G     -> nothing in F or G is lower (sync only adds)
#   play       tol3 = F, finish one more lesson, reload    -> still nothing lower, and the new lesson is kept
#   corrupt    tol3 = unreadable text                      -> app boots, the bad copy is kept in tol3_bad
#   appmirror  iOS app (tools/mockcap.js): tol3 purged, native Preferences mirror holds F -> F comes back, with or
#              without a cloud copy; deleting the account also removes the mirror, so it stays deleted
# Both the local save and the cloud copy the app pushes afterwards are checked.
# "Lower" = any key of done/best/blind lower or missing, xp lower, a day in days missing, a key of doneAt or miss missing.
import json, os, shutil, subprocess, sys, tempfile, time, socket
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
FIX = os.path.join(HERE, "fixtures", "progress")
UID = "mockuid123"  # tools/mockfb.js's anonymous user
EXTRA = None  # --extra a.js[,b.js]: load staged scripts as the newest layer (also used to prove the test catches a bad build)

def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p

def serve(root):
    port = free_port()
    env = dict(os.environ); env.pop("TOL_EXTRA", None)
    if EXTRA: env["TOL_EXTRA"] = EXTRA
    # run the current serve.py, pointed at `root` (old builds may predate it)
    code = open(os.path.join(HERE, "serve.py"), encoding="utf-8").read()
    code = code.replace('ROOT = os.path.dirname(HERE)', f'ROOT = {root!r}').replace('MOCK = os.path.join(HERE, "mockfb.js")', f'MOCK = {os.path.join(HERE, "mockfb.js")!r}')
    tmp = tempfile.NamedTemporaryFile("w", suffix=".py", delete=False, encoding="utf-8"); tmp.write(code); tmp.close()
    p = subprocess.Popen([sys.executable, tmp.name, str(port)], env=env)
    time.sleep(0.8)
    return p, port, tmp.name

def browser(p):
    try: return p.chromium.launch()
    except Exception: return p.chromium.launch(channel="chrome")

BOOT_WAIT = "typeof LS!=='undefined'&&LS.length>0&&typeof st!=='undefined'"

def page(b, port, local=None, cloud=None, raw=None, app=False, mirror=None):
    """New page with localStorage tol3 = local (dict) or raw (string), and the mock cloud progress doc = cloud."""
    ctx = b.new_context(viewport={"width": 390, "height": 844})
    init = "(()=>{try{if(location.protocol!='about:'&&!window.name.includes('pt_seeded')){window.name+=' pt_seeded';localStorage.clear();"
    if local is not None: init += f"localStorage.setItem('tol3',{json.dumps(json.dumps(local))});"
    if raw is not None: init += f"localStorage.setItem('tol3',{json.dumps(raw)});"
    if mirror is not None: init += f"localStorage.setItem('mockprefs',{json.dumps(json.dumps({'tol3_mirror': json.dumps(mirror)}))});"
    init += "}}catch(e){}"  # seed once; the mock cloud below is set again after every reload, like a real one
    if cloud is not None:
        doc = {"st": json.dumps(cloud), "ts": cloud.get("ts", int(time.time() * 1000))}  # the app stores st as a JSON string (v32)
        init += ("const PRE={%s:%s};let ms;Object.defineProperty(window,'MOCKSTORE',{configurable:true,get:()=>ms,set:v=>{Object.assign(v,PRE);ms=v}});"
                 % (json.dumps(f"data/users/{UID}/progress"), json.dumps(doc)))
    init += "})()"
    ctx.add_init_script(init)
    if app: ctx.add_init_script(path=os.path.join(HERE, "mockcap.js"))
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(f"http://127.0.0.1:{port}/?b=test", wait_until="load")
    pg.wait_for_function(BOOT_WAIT, timeout=30000)
    pg.wait_for_timeout(3500)  # netInit + cloud merge
    return ctx, pg, errs

def state(pg):
    return pg.evaluate("()=>JSON.parse(localStorage.getItem('tol3')||'{}')")

def lower(before, after, tag):
    """List what got lower from before -> after."""
    out = []
    for f in ("done", "best", "blind"):
        a, b = before.get(f) or {}, after.get(f) or {}
        if isinstance(a, dict):
            for k, v in a.items():
                if isinstance(v, (int, float)) and not isinstance(v, bool):
                    if not isinstance(b, dict) or k not in b or (b[k] or 0) < v: out.append(f"{tag}: {f}[{k}] {v} -> {b.get(k) if isinstance(b, dict) else b}")
                elif v and (not isinstance(b, dict) or not b.get(k)): out.append(f"{tag}: {f}[{k}] lost")
    for f in ("xp", "best"):  # best is the best streak (a number)
        a, b = before.get(f), after.get(f)
        if isinstance(a, (int, float)) and not isinstance(a, bool) and (b if isinstance(b, (int, float)) else 0) < a: out.append(f"{tag}: {f} {a} -> {b}")
    a, b = before.get("days"), after.get("days")
    if a:
        ak = set(a if isinstance(a, list) else a.keys()); bk = set((b or []) if isinstance(b or [], list) else b.keys())
        miss = sorted(ak - bk)
        if miss: out.append(f"{tag}: days lost {miss[:5]}")
    for f in ("doneAt", "miss"):
        a, b = before.get(f) or {}, after.get(f) or {}
        if isinstance(a, dict):
            miss = [k for k in a if not isinstance(b, dict) or k not in b]
            if miss: out.append(f"{tag}: {f} lost {miss[:5]}")
        elif isinstance(a, list):
            miss = [k for k in a if k not in (b or [])]
            if miss: out.append(f"{tag}: {f} lost {miss[:5]}")
    return out

def union(a, c):
    """What a correct merge of a and c must at least contain (max per key)."""
    u = json.loads(json.dumps(a))
    for f in ("done", "best", "blind"):
        x, y = u.get(f) or {}, c.get(f) or {}
        if isinstance(x, dict) and isinstance(y, dict):
            for k, v in y.items():
                if isinstance(v, (int, float)) and not isinstance(v, bool) and isinstance(x.get(k, 0), (int, float)): x[k] = max(x.get(k) or 0, v)
                elif k not in x: x[k] = v
            u[f] = x
    for f in ("xp", "best"):
        if all(isinstance(z.get(f, 0), (int, float)) for z in (a, c)): u[f] = max(a.get(f) or 0, c.get(f) or 0)
    da, dc = a.get("days"), c.get("days")
    if isinstance(da, list) or isinstance(dc, list): u["days"] = sorted(set((da or []) + (dc or [])))
    elif isinstance(da, dict) or isinstance(dc, dict): u["days"] = {**(dc or {}), **(da or {})}
    da, dc = a.get("doneAt") or {}, c.get("doneAt") or {}
    if isinstance(da, dict) and isinstance(dc, dict): u["doneAt"] = {**dc, **da}
    u.pop("miss", None)  # mistakes merge key by key but may legitimately be resolved on either side; checked per side in 'local'
    return u

PLAY = r"""async(ids)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));
 try{if(typeof WLLOC!=='undefined')st.welcomed=WLLOC;else st.welcomed=1}catch(e){st.welcomed=1}
 if(!st.subj||!st.subj.length)st.subj=['mech','elec','aero','calc1'];st.placed=1;save();
 for(const id of ids){if(!LS.find(l=>l.id==id))continue;startId(id);await W(80);
  for(let i=0;i<40&&SS&&!SS.qs;i++){nextCard();await W(10)}
  let j=0;while(SS&&SS.qs&&SS.i<SS.qs.length&&j<40){feedback(j!=1,'',2);await W(10);nextQ();await W(10);j++}
  await W(200);try{SS=null;home()}catch(e){}}
 save();return localStorage.getItem('tol3')}"""

def make(ref, name, ids):
    wt = tempfile.mkdtemp(prefix="tolpt_")
    shutil.rmtree(wt)
    subprocess.check_call(["git", "-C", ROOT, "worktree", "add", "--detach", wt, ref], stdout=subprocess.DEVNULL)
    srv = None
    try:
        srv, port, tmp = serve(wt)
        with sync_playwright() as p:
            b = browser(p)
            ctx, pg, errs = page(b, port)
            raw = pg.evaluate(PLAY, ids)
            b.close()
        d = json.loads(raw)
        d.pop("resume", None)
        os.makedirs(FIX, exist_ok=True)
        json.dump(d, open(os.path.join(FIX, name + ".json"), "w", encoding="utf-8"), indent=1, sort_keys=True)
        print(f"saved {name}.json: done={len(d.get('done') or {})} xp={d.get('xp')} miss={len(d.get('miss') or {})} errors={len(errs)}")
    finally:
        if srv: srv.terminate()
        subprocess.call(["git", "-C", ROOT, "worktree", "remove", "--force", wt])

def run():
    names = sorted(f[:-5] for f in os.listdir(FIX) if f.endswith(".json"))
    fx = {n: json.load(open(os.path.join(FIX, n + ".json"), encoding="utf-8")) for n in names}
    fails, runs = [], 0
    srv, port, tmp = serve(ROOT)
    try:
        with sync_playwright() as p:
            b = browser(p)
            def check(tag, before, pg, errs):
                nonlocal runs; runs += 1
                after = state(pg)
                fails.extend(lower(before, after, tag))
                cl = pg.evaluate("u=>{const d=(window.MOCKSTORE||{})['data/users/'+u+'/progress'];try{return d?JSON.parse(d.st):null}catch(e){return 'bad'}}", UID)
                if cl == "bad": fails.append(f"{tag}: cloud copy unreadable")
                elif cl is not None: fails.extend(lower(before, cl, tag + " (cloud)"))
                fails.extend(f"{tag}: page error: {e[:160]}" for e in errs)
                return after
            for n, F in fx.items():
                ctx, pg, errs = page(b, port, local=F); check(f"{n}/local", F, pg, errs); ctx.close()
                blank = {"ts": int(time.time() * 1000) + 60000, "done": {}, "xp": 0}
                ctx, pg, errs = page(b, port, local=F, cloud=blank); check(f"{n}/blankcloud", F, pg, errs); ctx.close()
                old = dict(F); old["ts"] = int(time.time() * 1000) - 3600e3
                ctx, pg, errs = page(b, port, cloud=old); check(f"{n}/restore", {k: v for k, v in F.items() if k != "miss"}, pg, errs); ctx.close()
                others = [m for m in names if m != n]
                if others:
                    G = dict(fx[others[0]]); G["ts"] = int(time.time() * 1000) + 30000
                    ctx, pg, errs = page(b, port, local=F, cloud=G); check(f"{n}/merge+{others[0]}", union(F, G), pg, errs); ctx.close()
                # st.focus (b173): a newer copy without it must not drop it
                has = dict(F); has["focus"] = "elec"; has["ts"] = int(time.time() * 1000) - 3600e3
                nofocus = {k: v for k, v in F.items() if k != "focus"}; nofocus["ts"] = int(time.time() * 1000) + 30000
                ctx, pg, errs = page(b, port, local=has, cloud=nofocus); after = check(f"{n}/focus", F, pg, errs)
                if after.get("focus") != "elec": fails.append(f"{n}/focus: st.focus lost in merge ({after.get('focus')})")
                ctx.close()
                ctx, pg, errs = page(b, port, local=F)
                pg.evaluate(PLAY, ["mech-shear-1"])
                mid = state(pg)
                if not (mid.get("done") or {}).get("mech-shear-1"): fails.append(f"{n}/play: finished lesson not recorded")
                pg.reload(wait_until="load"); pg.wait_for_function(BOOT_WAIT, timeout=30000); pg.wait_for_timeout(2500)
                check(f"{n}/play", {**F, "done": {**(F.get("done") or {}), **(mid.get("done") or {})}}, pg, errs); ctx.close()
            # iOS app mirror (v204)
            n, F = max(fx.items(), key=lambda kv: kv[1].get("xp") or 0)
            noMiss = {k: v for k, v in F.items() if k != "miss"}
            ctx, pg, errs = page(b, port, app=True, mirror=F); pg.wait_for_function(BOOT_WAIT); check(f"{n}/appmirror", noMiss, pg, errs); ctx.close()
            others = [m for m in names if m != n]
            G = dict(fx[others[0]]); G["ts"] = int(time.time() * 1000) + 30000
            ctx, pg, errs = page(b, port, app=True, mirror=F, cloud=G); check(f"{n}/appmirror+cloud", union(noMiss, G), pg, errs); ctx.close()
            ctx, pg, errs = page(b, port, app=True, local=F)
            runs += 1
            has_mirror = "()=>!!JSON.parse(localStorage.getItem('mockprefs')||'{}').tol3_mirror"
            if not pg.evaluate(has_mirror): fails.append(f"{n}/appmirror: no mirror written for an existing save")
            pg.evaluate("()=>{del136Ev=async()=>{};const P=Capacitor.Plugins.Preferences,r=P.remove;P.remove=a=>{window.name+=' mirror-removed';return r(a)};del136Sheet();document.querySelector('#del136in').value='DELETE';return del136Go()}")
            pg.wait_for_timeout(4000)
            if "mirror-removed" not in pg.evaluate("()=>window.name"): fails.append(f"{n}/appdelete: mirror not removed")
            if (state(pg).get("xp") or 0) > 0: fails.append(f"{n}/appdelete: deleted progress came back")
            fails.extend(f"{n}/appdelete: page error: {e[:160]}" for e in errs)
            ctx.close()
            ctx, pg, errs = page(b, port, raw='{"done":{"mech1":3},"xp":40,')
            runs += 1
            if pg.evaluate("()=>localStorage.getItem('tol3_bad')") is None: fails.append("corrupt: unreadable tol3 not kept in tol3_bad")
            if not pg.evaluate("()=>typeof st=='object'&&!!st"): fails.append("corrupt: app did not boot")
            fails.extend(f"corrupt: page error: {e[:160]}" for e in errs)
            ctx.close(); b.close()
    finally:
        srv.terminate()
        try: os.unlink(tmp)
        except Exception: pass
    print(json.dumps({"summary": f"{runs} scenarios on {len(names)} fixtures, {len(fails)} problems", "problems": fails[:60]}, indent=1))
    return 1 if fails else 0

if __name__ == "__main__":
    if "--extra" in sys.argv:
        i = sys.argv.index("--extra"); EXTRA = sys.argv[i + 1]; del sys.argv[i:i + 2]
    if sys.argv[1:2] == ["make"]: make(sys.argv[2], sys.argv[3], sys.argv[4:] or ["mech1", "elec1", "aero1"])
    else: sys.exit(run())
