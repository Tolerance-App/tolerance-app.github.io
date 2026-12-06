# Device matrix (LAUNCH_PLAN Phase 1). Opens the app on ~40 phone/tablet profiles and checks every main screen.
#
#   python tools/devices.py              -> reduced set (8 profiles), what CI runs on every push
#   python tools/devices.py --full       -> all profiles (run before every "ship"); add --scales to cross each device
#                                           with every text scale (85/100/115/135/150 %) instead of one each
#   python tools/devices.py --only "iPhone SE,Pixel 7"   -> just those (name substrings)
#   python tools/devices.py --screens home,q-fill        -> just those screens
#   --extra a.js[,b.js]   load staged scripts as the newest layer (as check.py)
#   --webkit-only / --chromium-only
#
# Engines: Chromium (Playwright's, else local Chrome) for everything, and WebKit (Safari's engine) for the Apple
# profiles when it is installed (python -m playwright install webkit; CI installs it). Each profile gets one variant:
# text scale, dark/light, reduced motion, cycled so the set covers every combination; slow 3G on two profiles (--full).
#
# Output is for Claude to read cheaply: tools/out/matrix/report.txt lists FAILURES ONLY, grouped ("clipped text ·
# home · .dl-meta → 6 profiles: …" is one line). Screenshots (1x) go to tools/out/matrix/shots/, with a contact
# sheet tools/out/matrix/index.html for Seth. Open a screenshot only for a failure.
# Triaged items go in tools/matrix_ignore.txt (one substring of a report line per line, then "  # why").
# Exit code 1 if any untriaged failure.
import json, os, re, subprocess, sys, time, socket, html
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out", "matrix")

# name, width, height (CSS px), DPR, touch/mobile, apple
P = [
 ("iPhone SE (1st) 320", 320, 568, 2, 1, 1), ("iPhone SE (3rd) 375", 375, 667, 2, 1, 1), ("iPhone 8 Plus", 414, 736, 3, 1, 1),
 ("iPhone 11", 414, 896, 2, 1, 1), ("iPhone 12", 390, 844, 3, 1, 1), ("iPhone 13 mini", 375, 812, 3, 1, 1),
 ("iPhone 15", 393, 852, 3, 1, 1), ("iPhone 16", 393, 852, 3, 1, 1), ("iPhone 16 Plus", 430, 932, 3, 1, 1),
 ("iPhone 16 Pro", 402, 874, 3, 1, 1), ("iPhone 16 Pro Max", 440, 956, 3, 1, 1), ("iPhone 15 landscape", 852, 393, 3, 1, 1),
 ("iPhone SE landscape", 667, 375, 2, 1, 1),
 ("iPad mini", 744, 1133, 2, 1, 1), ("iPad mini landscape", 1133, 744, 2, 1, 1), ("iPad Air", 820, 1180, 2, 1, 1),
 ("iPad Air landscape", 1180, 820, 2, 1, 1), ("iPad Pro 11", 834, 1194, 2, 1, 1), ("iPad Pro 11 landscape", 1194, 834, 2, 1, 1),
 ("iPad Pro 13", 1032, 1376, 2, 1, 1), ("iPad Pro 13 landscape", 1376, 1032, 2, 1, 1),
 ("Pixel 5", 393, 851, 2.75, 1, 0), ("Pixel 7", 412, 915, 2.625, 1, 0), ("Pixel 8 Pro", 448, 998, 2.25, 1, 0),
 ("Pixel 7 landscape", 915, 412, 2.625, 1, 0), ("Galaxy S9+", 320, 658, 4.5, 1, 0), ("Galaxy S23", 360, 780, 3, 1, 0),
 ("Galaxy S24 Ultra", 412, 915, 3.5, 1, 0), ("Galaxy A14", 384, 854, 2.8, 1, 0), ("Galaxy A54", 412, 915, 2.6, 1, 0),
 ("Galaxy A03", 360, 760, 2, 1, 0), ("Galaxy Fold folded 280", 280, 653, 3, 1, 0), ("Galaxy Z Fold5 folded", 344, 882, 3, 1, 0),
 ("Galaxy Z Fold5 open", 690, 838, 2.6, 1, 0), ("Galaxy Tab S8", 800, 1280, 2, 1, 0), ("Galaxy Tab S8 landscape", 1280, 800, 2, 1, 0),
 ("Nexus 5", 360, 640, 3, 1, 0), ("Moto G Power", 412, 892, 1.75, 1, 0), ("OnePlus 12", 412, 919, 3.5, 1, 0),
 ("Desktop 1280", 1280, 800, 1, 0, 0),
]
CI = ["iPhone SE (1st) 320", "iPhone SE (3rd) 375", "iPhone 16", "iPhone 16 Pro Max", "Pixel 7", "Galaxy Fold folded 280", "iPad mini", "iPhone 15 landscape"]
SCALES = [100, 115, 85, 135, 150]
SLOW = ["iPhone SE (3rd) 375", "Galaxy A03"]

def variants(i, name, full_scales):
    sc = SCALES if full_scales else [SCALES[i % 5]]
    return [{"scale": s, "theme": "light" if (i // 5) % 2 else "dark", "motion": "reduce" if i % 3 == 2 else "no-preference",
             "slow": name in SLOW} for s in sc]

# Screens: JS run in the app (async). A screen returns false to skip (e.g. a lesson missing).
GOTO_Q = r"""async(key)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const [id,ix]=key.split('#');if(!LS.find(l=>l.id==id))return false;
 startId(id);await W(150);for(let i=0;i<40&&SS&&!SS.qs;i++)nextCard();await W(100);
 for(let i=0;i<40&&SS&&SS.qs&&SS.qs[SS.i]&&SS.qs[SS.i].key!=key;i++){feedback(true,'',2);nextQ();await W(30)}
 return !!(SS&&SS.qs&&SS.qs[SS.i]&&SS.qs[SS.i].key==key)}"""
SETUP = r"""()=>{try{st.welcomed=typeof WLLOC!='undefined'?WLLOC:1}catch(e){st.welcomed=1}
 st.subj=['mech','elec','aero','calc1','dig'];st.cur='mech';st.who='skip';try{st.seenNews=NEWS[0].d}catch(e){}st.oneday=0;st.placed=1;['mech1','mech2'].forEach(id=>st.done[id]=Math.max(st.done[id]||0,3));save();SS=null;closeSheet&&closeSheet()}"""
SCREENS = [
 ("welcome", None),  # the fresh first-run screen, before SETUP
 ("onboard", "()=>{const s=st.subj;st.subj=[];onboard();st.subj=s;return true}"),
 ("home", "()=>{SS=null;learn();return true}"),
 ("home-resume", "async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));startId('mech1');await W(100);for(let i=0;i<40&&!SS.qs;i++)nextCard();rsSave();if(st.resume)st.resume.ts-=20*60e3;SS=null;view='home';save();learn();await W(100);document.scrollingElement.scrollTop=1e6;return true}"),
 ("field", "()=>{SS=null;field();return true}"),
 ("lab", "()=>{SS=null;lab();return true}"),
 ("practice", "()=>{SS=null;practice();return true}"),
 ("settings", "()=>{SS=null;settings();return true}"),
 ("card-reveal", "async()=>{startId('mech1');return true}"),
 ("card-demo", "async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));startId('mech1');await W(150);for(let i=0;i<30&&!document.querySelector('.lesson .demo')&&!SS.qs;i++)nextCard();await W(300);const d=document.querySelector('.lesson .demo');if(d)d.scrollIntoView({block:'start'});return !!d}"),
 ("q-mc", ("q", "mech1#0")), ("q-match", ("q", "mech1#4")), ("q-fill", ("q", "mech2#2")), ("q-order", ("q", "elec3#2")),
 ("q-decode", ("q", "mech4#1")), ("q-say", ("q", "adc-what#3")), ("q-spot", ("q", "adc-driving#2")),
 ("q-wrong", "async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));startId('mech1');await W(150);for(let i=0;i<40&&!SS.qs;i++)nextCard();await W(100);feedback(false,'',2);await W(200);return true}"),
 ("calc-sheet", "async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));if(typeof tools!='function')return false;try{tools()}catch(e){return false}await W(300);return !!document.querySelector('.sheet,.sh,.calc')}"),
 ("result", "async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));startId('mech1');await W(150);for(let i=0;i<40&&!SS.qs;i++)nextCard();for(let j=0;j<40&&SS&&SS.qs&&SS.i<SS.qs.length;j++){feedback(true,'',2);nextQ();await W(20)}await W(400);return view=='result'||!!document.querySelector('.result,.res')}"),
]

AUDIT = r"""()=>{const W=innerWidth,H=innerHeight,out=[],d=document.scrollingElement;
 if(document.documentElement.classList.contains('side45'))return [];  // phone in landscape: v45's "turn your phone upright" screen, by design
 const nm=e=>{if(!e||!e.tagName)return'?';let s=e.tagName.toLowerCase();if(e.id&&!/^\d/.test(e.id))s+='#'+e.id;const c=typeof e.className=='string'?e.className.trim().split(/\s+/).filter(x=>x&&!/^(on|ok|bad|sel|active)$/.test(x)).slice(0,2):[];if(c.length)s+='.'+c.join('.');return s};
 const vis=e=>{const s=getComputedStyle(e);if(s.display=='none'||s.visibility=='hidden'||+s.opacity==0)return false;const b=e.getBoundingClientRect();return b.width>0&&b.height>0};
 const inScroller=e=>{for(let p=e.parentElement;p&&p!=document.body;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o=='auto'||o=='scroll'||o=='hidden'||o=='clip')return true}return false};
 if(d.scrollWidth>W+1)out.push(['sideways scroll','page',d.scrollWidth+'px']);
 const all=[...document.querySelectorAll('body *')];
 for(const e of all){if(!vis(e))continue;const s=getComputedStyle(e),b=e.getBoundingClientRect();
  if(s.position!='fixed'&&(b.right>W+1||b.left<-1)&&!inScroller(e)&&e.tagName!='svg'&&!e.closest('svg'))out.push(['off the screen edge',nm(e),Math.round(b.left)+'..'+Math.round(b.right)]);
  const own=[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim());
  if(own&&e.scrollWidth>e.clientWidth+1&&/hidden|clip/.test(s.overflowX)&&s.textOverflow!='ellipsis')out.push(['clipped text',nm(e),'']);
  if(own&&e.scrollHeight>e.clientHeight+2&&/hidden|clip/.test(s.overflowY)&&!s.webkitLineClamp&&s.webkitLineClamp!='none'&&e.clientHeight>0)out.push(['clipped text (vertical)',nm(e),'']);
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)&&!/^(range|checkbox|radio|button|submit|hidden)$/.test(e.type||'')&&parseFloat(s.fontSize)<16)out.push(['input under 16px (iOS zooms on focus)',nm(e),s.fontSize]);}
 const sh=document.querySelector('#scrim.in'),inSh=e=>!sh||sh.contains(e);  // an open sheet: only what's in it counts
 const tap=[...document.querySelectorAll('button,a[href],[onclick],[role=button],input:not([type=hidden]),select,textarea')].filter(vis).filter(inSh);
 for(const e of tap){if(e.closest('[aria-hidden=true]'))continue;const b=e.getBoundingClientRect();if(b.bottom<0||b.top>H||b.right<0||b.left>W)continue;
  if(e.parentElement&&e.parentElement.closest('button,[onclick],[role=button],a[href]'))continue;
  // a small box with a bigger invisible hit area (::after, b170) passes only if the taps that reach it span 44 px
  const span=(ax,ay)=>{const y0=scrollY,sy=document.querySelector('.sheet,.sheet #tbody'),s0=sy&&sy.scrollTop;document.querySelectorAll('.coach,.fbtip').forEach(q=>q.style.pointerEvents='none');/* one-time tip bubbles, not part of the layout */e.scrollIntoView({block:'center'});const c=e.getBoundingClientRect(),x=c.left+c.width/2,y=c.top+c.height/2;
   const on=k=>{const px=x+ax*k,py=y+ay*k;if(px<0||py<0||px>=W||py>=H)return false;const t=document.elementFromPoint(px,py);return !!t&&(t==e||e.contains(t))};
   let n=0;if(on(0)){n=1;for(let k=1;k<30&&on(k);k++)n++;for(let k=1;k<30&&on(-k);k++)n++}scrollTo(0,y0);if(sy)sy.scrollTop=s0;return n};
  if((b.width<44&&span(1,0)<43)||(b.height<44&&span(0,1)<43))out.push(['tap target under 44px',nm(e),Math.round(b.width)+'x'+Math.round(b.height)]);}
 const prim=[...document.querySelectorAll('#go,.btn,.fab')].filter(vis).filter(inSh);
 for(const e of prim){const b=e.getBoundingClientRect();if(b.bottom<=0||b.top>=H||b.right<=0||b.left>=W)continue;const x=Math.min(W-1,Math.max(0,b.left+b.width/2)),y=Math.min(H-1,Math.max(0,b.top+b.height/2));
  let t=document.elementFromPoint(x,y);if(!t||t==e||e.contains(t)||t.contains(e))continue;
  const fix=n=>{for(let p=n;p&&p!=document.body;p=p.parentElement){const q=getComputedStyle(p).position;if(q=='fixed'||q=='sticky')return true}return false};
  if(fix(t)&&!fix(e)){e.scrollIntoView({block:'center'});const c=e.getBoundingClientRect();t=document.elementFromPoint(Math.min(W-1,c.left+c.width/2),Math.min(H-1,Math.max(0,c.top+c.height/2)));if(!t||t==e||e.contains(t)||t.contains(e))continue}
  out.push(['button covered',nm(e)+' under '+nm(t),''])}
 const seen=new Set();return out.filter(r=>{const k=r.join('|');if(seen.has(k))return false;seen.add(k);return true}).slice(0,40)}"""

def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p

def main():
    a = sys.argv[1:]
    full = "--full" in a; full_scales = "--scales" in a
    def opt(k):
        if k in a: i = a.index(k); return a[i + 1]
    only = [x.strip().lower() for x in (opt("--only") or "").split(",") if x.strip()]
    scr = [x.strip() for x in (opt("--screens") or "").split(",") if x.strip()]
    extra = opt("--extra")
    profs = [p for p in P if (full or p[0] in CI) and (not only or any(o in p[0].lower() for o in only))]
    screens = [s for s in SCREENS if not scr or s[0] in scr]
    os.makedirs(os.path.join(OUT, "shots"), exist_ok=True)
    for f in os.listdir(os.path.join(OUT, "shots")):
        if f.endswith(".png"): os.unlink(os.path.join(OUT, "shots", f))
    port = free_port(); env = dict(os.environ); env.pop("TOL_EXTRA", None)
    if extra: env["TOL_EXTRA"] = extra
    srv = subprocess.Popen([sys.executable, os.path.join(HERE, "serve.py"), str(port)], env=env); time.sleep(0.8)
    fails, notes, shots, t0 = {}, [], [], time.time(); nonlocal_runs = [0]
    def add(kind, screen, detail, who, meas=""):
        g = fails.setdefault((kind, detail), {"scr": [], "who": [], "m": []})
        for k, x in (("scr", screen), ("who", who), ("m", meas)):
            if x and x not in g[k]: g[k].append(x)
    try:
        with sync_playwright() as pw:
            engines = []
            if "--webkit-only" not in a:
                try: engines.append(("chromium", pw.chromium.launch()))
                except Exception:
                    try: engines.append(("chromium", pw.chromium.launch(channel="chrome")))
                    except Exception as e: notes.append(f"Chromium not available: {str(e)[:80]}")
            if "--chromium-only" not in a:
                try: engines.append(("webkit", pw.webkit.launch()))
                except Exception: notes.append("WebKit skipped: not installed here (python -m playwright install webkit). CI runs it.")
            for ename, br in engines:
                for i, (name, w, h, dpr, mob, apple) in enumerate(profs):
                    if ename == "webkit" and not apple: continue
                    for v in variants(P.index((name, w, h, dpr, mob, apple)), name, full_scales):
                        if v["slow"] and not full: v["slow"] = False
                        tag = f"{name} [{ename} {v['scale']}% {v['theme']}{' rm' if v['motion'] == 'reduce' else ''}{' 3G' if v['slow'] else ''}]"
                        nonlocal_runs[0] += 1
                        try: run_profile(br, ename, port, name, w, h, dpr, mob, v, tag, screens, add, shots)
                        except Exception as e: add("profile crashed", "-", str(e).splitlines()[0][:140], tag)
            for ename, br in engines: br.close()
    finally:
        srv.terminate()
    ign = []
    ip = os.path.join(HERE, "matrix_ignore.txt")
    if os.path.exists(ip):
        for ln in open(ip, encoding="utf-8"):
            s = ln.split("  #")[0].strip()
            if s and not s.startswith("#"): ign.append(s)
    lines, ignored = [], 0
    for (kind, detail), g in sorted(fails.items(), key=lambda kv: (-len(kv[1]["who"]), kv[0])):
        who, scr, m = g["who"], g["scr"], g["m"]
        ms = f" ({', '.join(m[:3])}{' …' if len(m) > 3 else ''})" if m else ""
        ln = (f"{kind} · {detail}{ms} · on {', '.join(scr[:6])}{' …' if len(scr) > 6 else ''}"
              f" → {len(who)} profile{'s' if len(who) > 1 else ''}: {', '.join(who[:3])}{' …' if len(who) > 3 else ''}")
        if any(x in ln for x in ign): ignored += 1; continue
        lines.append(ln)
    head = f"device matrix: {nonlocal_runs[0]} profile runs × {len(screens)} screens in {int(time.time() - t0)} s · {len(lines)} failure groups" + (f" ({ignored} triaged, see matrix_ignore.txt)" if ignored else "")
    rep = "\n".join([head] + notes + lines)
    open(os.path.join(OUT, "report.txt"), "w", encoding="utf-8").write(rep + "\n")
    sheet(shots)
    print(rep[:12000])
    sys.exit(1 if lines else 0)

def run_profile(br, ename, port, name, w, h, dpr, mob, v, tag, screens, add, shots):
    o = {"viewport": {"width": w, "height": h}, "device_scale_factor": 1, "color_scheme": v["theme"], "reduced_motion": v["motion"]}
    if ename == "chromium": o["is_mobile"] = bool(mob)
    if mob: o["has_touch"] = True
    ctx = br.new_context(**o)
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e).splitlines()[0][:140]))
    pg.on("console", lambda m: m.type == "error" and not re.search(r"favicon|ERR_|net::|Failed to load resource", m.text) and errs.append("console: " + m.text[:140]))
    if v["slow"] and ename == "chromium":
        cdp = ctx.new_cdp_session(pg); cdp.send("Network.enable")
        cdp.send("Network.emulateNetworkConditions", {"offline": False, "latency": 400, "downloadThroughput": 50000, "uploadThroughput": 50000})
    t = time.time()
    pg.goto(f"http://127.0.0.1:{port}/?b=test", wait_until="load", timeout=300000)
    pg.wait_for_function("typeof LS!=='undefined'&&LS.length>0&&typeof st=='object'&&!!st", timeout=300000)
    boot = time.time() - t
    # tools/serve.py doesn't gzip (GitHub Pages does: ~4.0 MB raw vs ~1.4 MB sent), so this local number runs ~3x high
    if v["slow"] and boot > 60: add("slow start (3G, uncompressed local server)", "boot", f"{boot:.0f} s to first screen", tag)
    if v["slow"] and ename == "chromium":  # the 3G check is about first load; screens are audited at normal speed
        cdp.send("Network.emulateNetworkConditions", {"offline": False, "latency": 0, "downloadThroughput": -1, "uploadThroughput": -1})
        pg.reload(wait_until="load"); pg.wait_for_function("typeof LS!=='undefined'&&LS.length>0&&typeof st=='object'&&!!st", timeout=60000)
    pg.wait_for_timeout(1500)
    if v["scale"] != 100: pg.evaluate(f"()=>{{document.documentElement.style.fontSize='{v['scale']}%'}}")
    safe = re.sub(r"[^A-Za-z0-9]+", "_", tag).strip("_")
    for sname, go in screens:
        try:
            if go is None: pass
            else:
                if sname == "onboard" or not pg.evaluate("()=>!!window.__mx"):
                    pg.evaluate(SETUP); pg.evaluate("()=>{window.__mx=1;if(document.documentElement.dataset){}}")
                    if v["theme"] == "light": pg.evaluate("()=>{try{st.theme='light';applyTheme()}catch(e){document.documentElement.dataset.theme='light'}}")
                pg.evaluate("()=>{try{closeSheet()}catch(e){}SS=null}")
                ok = pg.evaluate(GOTO_Q, go[1]) if isinstance(go, tuple) else pg.evaluate(go)
                if ok is False: continue
            pg.wait_for_timeout(350)
            f = f"{safe}__{sname}.png"; pg.screenshot(path=os.path.join(OUT, "shots", f)); shots.append((sname, tag, f))
            for kind, sel, meas in pg.evaluate(AUDIT): add(kind, sname, sel, tag, meas)  # after the shot: it may scroll
        except Exception as e:
            add("screen failed", sname, str(e).splitlines()[0][:140], tag)
        for e in errs: add("page error", sname, e, tag)
        errs.clear()
    ctx.close()

def sheet(shots):
    by = {}
    for s, tag, f in shots: by.setdefault(s, []).append((tag, f))
    h = ["<!doctype html><meta charset=utf-8><title>Tolerance device matrix</title><style>body{background:#111;color:#ddd;font:13px system-ui;margin:16px}h2{margin:28px 0 8px}div{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start}figure{margin:0;width:200px}img{width:200px;border:1px solid #333}figcaption{font-size:11px;color:#999}</style><h1>Device matrix</h1>"]
    for s, items in by.items():
        h.append(f"<h2>{html.escape(s)}</h2><div>")
        for tag, f in items: h.append(f"<figure><a href='shots/{f}'><img loading=lazy src='shots/{f}'></a><figcaption>{html.escape(tag)}</figcaption></figure>")
        h.append("</div>")
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write("".join(h))

if __name__ == "__main__":
    main()
