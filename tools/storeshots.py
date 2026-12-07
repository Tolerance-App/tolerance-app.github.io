# App Store screenshots of the real UI in app mode (docs/APP_STORE_ASSETS.md). Dev tool.
#   python tools/storeshots.py            -> design/store/shots/NN-name.png at 1320x2868 (440x956 at 3x)
#   python tools/storeshots.py 6.3        -> design/store/shots/6.3/ at 1206x2622 (402x874 at 3x), same frame scaled
# Builds app/www, serves it with the mock Firebase and the fake Capacitor, seeds a demo learner, captures each screen,
# then puts a short caption band above it. No prices, no paywall, no other platforms in any shot.
import base64, os, re, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "design", "store", "shots")
W, H = 440, 956
if sys.argv[1:] == ["6.3"]:
    W, H, OUT = 402, 874, os.path.join(OUT, "6.3")

SEED = r"""()=>{closeSheet(true);const now=Date.now(),day=864e5;
 st.subj=['mech','aero','elec','calc1'];st.cur=st.focus='mech';st.placed=1;st.welcomed=WLLOC;st.ob176='done';st.who='stu';
 st.rem={asks:2,n:9};st.tips=Object.assign(st.tips||{},{flag:1});st.goal=30;
 const ids=[];tree('mech').forEach(s=>s.units.forEach(u=>u.ls.forEach(l=>ids.push(l.id))));
 ids.slice(0,6).forEach((id,i)=>{st.done[id]=4;(st.doneAt=st.doneAt||{})[id]=now-(6-i)*day});
 st.xp=640;st.streak=12;st.best=12;st.last=new Date().toDateString();st.days={};for(let i=0;i<12;i++)st.days[dayKey(now-i*day)]=1;
 [0,2,3].forEach(i=>{const l=LS.find(x=>x.id==ids[i]);if(l)st.miss[l.id+'#1']=1});save()}"""

def hints(pg):
    """tap away first-visit hint bubbles"""
    for _ in range(6):
        h = pg.get_by_text(re.compile(r"^(Tap to (continue|finish|close)|Got it)$"))
        if not h.count() or not h.first.is_visible(): break
        h.first.click(); pg.wait_for_timeout(500)

def demo(lid, sliders=()):
    def f(pg):
        pg.evaluate(f"()=>startId('{lid}')"); pg.wait_for_timeout(300)
        pg.evaluate("()=>{for(let i=0;i<30&&!document.querySelector('.lesson .demo')&&!SS.qs;i++)nextCard()}"); pg.wait_for_timeout(700)
        for i, frac in sliders:
            pg.evaluate("([i,f])=>{const r=document.querySelectorAll('.lesson .demo input[type=range]')[i];if(r){r.value=+r.min+f*(r.max-r.min);r.dispatchEvent(new Event('input',{bubbles:true}))}}", [i, frac])
        pg.wait_for_timeout(500)
    return f

def card(lid, ci, taps):
    def f(pg):
        pg.evaluate(f"()=>startId('{lid}')"); pg.wait_for_timeout(300)
        pg.evaluate(f"()=>{{SS.ci={ci};cardScreen()}}"); pg.wait_for_timeout(400)
        pg.evaluate("n=>{const R=RV98;if(!R)return;for(let i=0;i<n&&!blocked98(R)&&!fin98(R);i++)adv98()}", taps)
        pg.wait_for_timeout(900)
    return f

def question_tools(pg):
    pg.evaluate("()=>startId('mo-be-1')"); pg.wait_for_timeout(300)
    pg.evaluate("()=>{for(let i=0;i<30&&!SS.qs;i++)nextCard()}"); pg.wait_for_timeout(300)
    pg.evaluate("()=>{for(let i=0;i<12&&SS.qs[SS.i].t!='fill';i++){feedback(true,'',2);nextQ()}}"); pg.wait_for_timeout(500)
    pg.get_by_text("Tools", exact=True).first.click(); pg.wait_for_timeout(900); hints(pg)
    for k in ["6", "×", "1", ".", "5", "×10ⁿ", "6", "÷", "(", "4", "0", "×", "8", "0", "^", "2", ")", "="]:
        pg.locator("#scrim button").get_by_text(k, exact=True).last.click(); pg.wait_for_timeout(60)
    pg.wait_for_timeout(600)

def screen(js):
    def f(pg):
        pg.evaluate("()=>{SS=null;" + js + "}"); pg.wait_for_timeout(1500); hints(pg)
        if "learn" not in js: pg.evaluate("()=>scrollTo(0,0)"); pg.wait_for_timeout(300)
    return f

# (file, caption, steps)
SHOTS = [
    ("01-demo", "Pull on it.\nWatch the stress move.", demo("mo-be-1", [(0, .7)])),
    ("02-card", "One idea\nat a time.", card("mo-be-1", 1, 8)),
    ("03-tools", "Check your numbers\nlike you would on the job.", question_tools),
    ("04-path", "From first steps\nto real engineering.", screen("learn()")),
    ("05-courses", "Mechanical, aerospace,\nelectrical and more.", screen("learn();const b=document.querySelector('.topbar button');if(b)b.click()")),
    ("06-practice", "Your mistakes come back\nuntil they stick.", screen("practice()")),
    ("07-calc", "An engineering calculator,\nalways with you.", screen("field()")),
    ("08-lab", "A lab full of models\nyou can play with.", screen("lab()")),
]

FRAME = """<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="BASE/vendor/fonts.css">
<style>html,body{margin:0;width:440px;height:956px;overflow:hidden;background:#0B0E13}
h1{margin:0;height:164px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-line;
 font:800 29px/1.22 Inter,sans-serif;letter-spacing:-.4px;color:#F2F5F9}
div{width:360px;height:782px;margin:0 auto;border-radius:40px;overflow:hidden;border:3px solid #2A3240;box-shadow:0 0 70px rgba(59,139,255,.22)}
img{width:100%;height:100%;display:block}</style><h1>CAP</h1><div><img src="data:image/png;base64,IMG"></div>"""

def main():
    subprocess.run([sys.executable, os.path.join(HERE, "build_app.py")], check=True, stdout=subprocess.DEVNULL)
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    srv = subprocess.Popen([sys.executable, os.path.join(HERE, "serve.py"), str(port)], env=dict(os.environ, TOL_APP="1"))
    time.sleep(0.8)
    base = f"http://127.0.0.1:{port}"
    os.makedirs(OUT, exist_ok=True)
    try:
        with sync_playwright() as p:
            try: b = p.chromium.launch()
            except Exception: b = p.chromium.launch(channel="chrome")
            for name, cap, steps in SHOTS:
                ctx = b.new_context(viewport={"width": W, "height": H}, device_scale_factor=3)
                ctx.add_init_script(path=os.path.join(HERE, "mockcap.js"))
                pg = ctx.new_page(); errs = []
                pg.on("pageerror", lambda e: errs.append(str(e)))
                ctx.new_cdp_session(pg).send("Emulation.setSafeAreaInsetsOverride", {"insets": {"top": 50, "bottom": 30}})
                pg.goto(base + "/", wait_until="load")
                pg.wait_for_function("typeof LS!=='undefined'&&LS.length>0", timeout=30000)
                pg.wait_for_timeout(3000)
                pg.evaluate(SEED); steps(pg)
                pg.evaluate("()=>document.querySelectorAll('.toast,.fbtip,#coach,#bn32').forEach(x=>x.remove())")
                raw = pg.screenshot()
                fr = ctx.new_page(); fr.set_viewport_size({"width": W, "height": H}); fr.goto(base + "/privacy.html")  # same origin, so the bundled fonts load
                fr.set_content(FRAME.replace("height:956px;overflow:hidden", f"height:956px;overflow:hidden;zoom:{W / 440}").replace("BASE", base).replace("CAP", cap).replace("IMG", base64.b64encode(raw).decode()), wait_until="load")
                fr.evaluate("()=>document.fonts.ready"); fr.wait_for_timeout(300)
                fr.screenshot(path=os.path.join(OUT, name + ".png"))
                print(name, "errors:" if errs else "ok", errs[:3] if errs else "")
                ctx.close()
            b.close()
    finally:
        srv.terminate()
    try:  # the store rejects an alpha channel
        from PIL import Image
        for name, _, _ in SHOTS:
            f = os.path.join(OUT, name + ".png"); Image.open(f).convert("RGB").save(f)
        sizes = {Image.open(os.path.join(OUT, n + ".png")).size for n, _, _ in SHOTS}
        print("size", sizes, "RGB")
    except ImportError:
        print("PIL not installed: alpha channel not checked")

main()
