# UI judge (dev tool, LAUNCH_PLAN Phase 4/5). Screenshots the app's main screens on the mock server (tools/serve.py,
# no Firebase traffic) at 390x844 and grades them in three layers:
#   1. hard checks from the DOM (tools/ui-judge.js): tap targets < 44 px, WCAG AA contrast, off-token colours/radii/
#      font sizes, and tells (glows, card gradients, emoji icons, nested bordered boxes, rows of 4+ pills);
#   2. UIClip score per screen (biglab/uiclip ... humanpairs, CLIP fine-tuned on design ratings): RELATIVE only, read
#      it as "A vs B", never as a grade. Pairs each app screen with its mockup in design/mockups/;
#   3. taste: design/taste/ (rules.md, like/, dislike/, notes.md). Claude reviews the shots against it in-session and
#      saves the review in design/taste/reviews/<date>.md.
# The approved mockups (design/mockups/*.html) are judged too, so app and mockup numbers sit side by side.
#
#   python tools/ui_judge.py                    -> every screen + mockups, all layers (UIClip if torch is installed)
#   python tools/ui_judge.py home question      -> only those screens (names below; mockups still included)
#   python tools/ui_judge.py --no-clip          -> skip UIClip (fast)
#   python tools/ui_judge.py --no-mock          -> skip the mockups
#   python tools/ui_judge.py clip A.png B.png "lesson path"   -> UIClip A vs B (two screenshots, any source)
# Writes tools/ui_judge_out/<stamp>/: shots/*.png (2x), report.json, summary.md (also copied to ui_judge_out/latest.md).
# UIClip needs: pip install torch --index-url https://download.pytorch.org/whl/cpu ; pip install transformers pillow
# (model ~605 MB, cached by Hugging Face on first use). Exit code 0 always: this grades, it doesn't gate.
import datetime, glob, json, os, shutil, subprocess, sys, time
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, "ui_judge_out")
MOCKS = os.path.join(ROOT, "design", "mockups")
LESSON = "mech1"  # first Mechanical lesson: a plain lesson with a card and mc questions; change with --lesson <id>

# name -> (description for UIClip, mockup file to compare against or None)
SCREENS = {
    "home":     ("mobile learning app lesson path, dark theme", "HomeB"),
    "card":     ("mobile learning app lesson card explaining an engineering idea, dark theme", None),
    "question": ("mobile learning app quiz question, dark theme", None),
    "right":    ("mobile learning app quiz question after a correct answer, dark theme", "Question"),
    "wrong":    ("mobile learning app quiz question after a wrong answer, dark theme", "Wrong"),
    "field":    ("mobile engineering calculator with equation solver, dark theme", None),
    "lab":      ("mobile app list of interactive physics demos, dark theme", None),
    "settings": ("mobile app settings screen, dark theme", None),
    "paywall":  ("mobile app subscription paywall, dark theme", "Paywall"),
}
MOCKDESC = {"HomeB": SCREENS["home"][0], "Main": "mobile learning app home dashboard, dark theme",
            "Question": SCREENS["right"][0], "Wrong": SCREENS["wrong"][0], "Paywall": SCREENS["paywall"][0]}

# Fills a design-canvas artboard's {{holes}} from its own renderVals(), so the static mockup renders as drawn.
DC_SHIM = r"""()=>{const s=document.querySelector('script[type="text/x-dc"]');if(!s)return;
 window.DCLogic=class{constructor(){this.props={};this.state={}}setState(){}};
 const C=new Function(s.textContent+';return Component')();const v=new C().renderVals()||{};
 const sub=t=>t.replace(/\{\{\s*([\w.]+)\s*\}\}/g,(m,k)=>typeof v[k]=='string'?v[k]:'');
 document.querySelectorAll('*').forEach(e=>{[...e.attributes].forEach(a=>{if(a.value.includes('{{')){
   if(/^on/i.test(a.name))e.removeAttribute(a.name);else e.setAttribute(a.name,sub(a.value))}})});
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.textContent.includes('{{'))n.textContent=sub(n.textContent)}"""


def free_port():
    import socket
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


def capture(names, lesson, mocks, outdir):
    """Screenshots + layer-1 results for each screen. Returns {name: {...}} and notes on what couldn't be reached."""
    from playwright.sync_api import sync_playwright
    port = free_port()
    srv = subprocess.Popen([sys.executable, os.path.join(HERE, "serve.py"), str(port)])
    time.sleep(0.8)
    res, notes = {}, []
    judge_js = os.path.join(HERE, "ui-judge.js")
    try:
        with sync_playwright() as p:
            try: b = p.chromium.launch()
            except Exception: b = p.chromium.launch(channel="chrome")
            pg = b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))

            def grab(name, kind, desc, cmp=None):
                pg.wait_for_timeout(1200)  # scrolls/animations settle (Home scrolls to the current lesson)
                path = os.path.join(outdir, "shots", name + ".png")
                pg.screenshot(path=path)
                if not pg.evaluate("typeof uiJudge=='function'"): pg.add_script_tag(path=judge_js)
                r = pg.evaluate("uiJudge()")
                res[name] = {"kind": kind, "desc": desc, "compare": cmp, "shot": os.path.relpath(path, outdir), "judge": r}

            pg.goto(f"http://127.0.0.1:{port}/?b=test", wait_until="load")
            pg.wait_for_function("typeof LS!=='undefined'&&LS.length>0", timeout=30000)
            pg.wait_for_timeout(2500)  # boot screens (welcome, resume, sync) settle first
            # First run -> Home. st.seen must stay an array (warmKeys/dailyCard use it).
            # FB.asked=1 (session only) stops the who-are-you / news sheets that pop up 0.7 s after Learn opens.
            pg.evaluate("()=>{try{wlGo(1);wlDone()}catch(e){};FB.asked=1;st.subj=[...new Set(LS.map(l=>l.sub))].slice(0,3);"
                        "st.placed=1;st.welcomed=st.welcomed||1;if(!Array.isArray(st.seen))st.seen=[];save();home()}")
            steps = {
                "home": "()=>{home();if(view!='learn')home()}",  # first call can show the Today's lesson screen
                "card": f"()=>{{startId({json.dumps(lesson)});SS.logged34=1}}",
                "question": "()=>{for(let i=0;i<30&&!SS.qs;i++){nextCard();SS.logged34=1}}",
                "right": "()=>{feedback(true,'',2)}",
                "wrong": "()=>{nextQ();SS.logged34=1;feedback(false,'',2)}",
                "field": "()=>{SS=null;field()}",
                "lab": "()=>lab()",
                "settings": "()=>settings()",
            }
            order = ["home", "card", "question", "right", "wrong", "field", "lab", "settings", "paywall"]
            need = set(names)
            if need & {"question", "right", "wrong"}: need.add("card")
            if need & {"right", "wrong"}: need.add("question")
            if "wrong" in need: need.add("right")
            for n in order:
                if n not in need: continue
                if n == "paywall":
                    ok = pg.evaluate("()=>{for(const k of ['paywall','showPaywall','pw']){if(typeof window[k]=='function'){window[k]();return k}}return null}")
                    if not ok: notes.append("paywall: not in the app yet (no paywall function); only the mockup was judged"); continue
                else:
                    try: pg.evaluate(steps[n])
                    except Exception as e: notes.append(f"{n}: could not open ({str(e)[:120]})"); continue
                if n in names: grab(n, "app", SCREENS[n][0], SCREENS[n][1])
            if errs: notes.append("page errors: " + "; ".join(errs[:5]))
            if mocks:
                for f in sorted(glob.glob(os.path.join(MOCKS, "*.html"))):
                    m = os.path.splitext(os.path.basename(f))[0]
                    pg.goto(f"http://127.0.0.1:{port}/design/mockups/{m}.html", wait_until="load")
                    try: pg.wait_for_function("document.fonts.status=='loaded'", timeout=5000)
                    except Exception: notes.append(f"mock {m}: web fonts not loaded (offline?), drawn in fallback fonts")
                    pg.evaluate(DC_SHIM)
                    grab("mock_" + m, "mockup", MOCKDESC.get(m, "mobile app screen, dark theme"))
            b.close()
    finally:
        srv.terminate()
    return res, notes


_clip = {}
def clip_load():
    if not _clip:
        import torch
        from transformers import CLIPModel, CLIPProcessor
        # Same setup as the UIClip authors' demo (huggingface.co/spaces/biglab/uiclip-comparisondemo): the stock CLIP
        # processor, the fine-tuned weights, and the prompt "ui screenshot. well-designed. <description>".
        _clip["proc"] = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
        _clip["model"] = CLIPModel.from_pretrained("biglab/uiclip_jitteredwebsites-2-224-paraphrased_webpairs_humanpairs").eval()
        _clip["torch"] = torch
    return _clip


def clip_score(path, desc):
    """UIClip logit for one screenshot (higher = judged better designed). Only meaningful next to another score."""
    from PIL import Image
    c = clip_load()
    img = Image.open(path).convert("RGB")
    inp = c["proc"](text=["ui screenshot. well-designed. " + desc], images=img, return_tensors="pt")
    with c["torch"].no_grad():
        return float(c["model"](**inp).logits_per_image.item())


def pair(a, b):  # softmax of two logits -> chance A is better designed than B
    import math
    return 1 / (1 + math.exp(b - a))


def summary_md(res, notes, clip_note, stamp):
    L = [f"# UI judge — {stamp}", "", "Mock server (tools/serve.py + mockfb.js), headless Chromium 390x844 @2x. "
         "Layer 1 = DOM checks against the mockup tokens; UIClip = relative only.", ""]
    if notes: L += ["**Not covered:** " + " · ".join(notes), ""]
    L += ["| screen | taps <44 | contrast fails | off colours (values) | off radii | off font sizes | tells | UIClip |",
          "|---|---|---|---|---|---|---|---|"]
    for n, r in res.items():
        c = r["judge"]["counts"]
        cl = f'{r["clip"]:.2f}' if "clip" in r else "–"
        L.append(f'| {n} | {c["smallTaps"]}/{c["tapTargets"]} | {c["contrastFails"]}/{c["textElements"]} | '
                 f'{c["offColors"]} ({c["offColorValues"]}) | {c["offRadii"]} | {c["offSizes"]} | {c["tells"]} | {cl} |')
    L.append("")
    pairs = [(n, r) for n, r in res.items() if r.get("compare") and "clip" in r and ("mock_" + r["compare"]) in res and "clip" in res["mock_" + r["compare"]]]
    if pairs:
        L += ["## UIClip: app vs mockup", ""]
        for n, r in pairs:
            m = res["mock_" + r["compare"]]
            L.append(f'- **{n}** vs mockup {r["compare"]}: app {pair(r["clip"], m["clip"]):.0%} / mockup {pair(m["clip"], r["clip"]):.0%} '
                     f'(chance each is the better design, per UIClip)')
        L.append("")
    if clip_note: L += [f"UIClip: {clip_note}", ""]
    for n, r in res.items():
        j = r["judge"]
        L += [f"## {n}" + (" (mockup)" if r["kind"] == "mockup" else ""), "", f'Shot: `{r["shot"]}`' + (f' · overlay open: `{j["overlay"]}`' if j["overlay"] else ""), ""]
        if j["tap"]:
            g = {}
            for x in j["tap"]: g.setdefault(x["el"], []).append(x)
            t = sorted(g.items(), key=lambda kv: min(kv[1][0]["w"], kv[1][0]["h"]))[:8]
            L.append("- Small taps: " + "; ".join(f'`{el}` {v[0]["w"]}×{v[0]["h"]}' + (f" ×{len(v)}" if len(v) > 1 else "") + (f' "{v[0]["text"]}"' if v[0]["text"] else "") for el, v in t))
        if j["contrast"]:  # grouped by colour pair, worst first
            g = {}
            for x in j["contrast"]: g.setdefault((x["fg"], x["bg"], x["need"]), []).append(x)
            t = sorted(g.items(), key=lambda kv: kv[1][0]["ratio"])[:6]
            L.append("- Contrast: " + "; ".join(f'{fg} on {bg} {v[0]["ratio"]}:1 (needs {need}) ×{len(v)}, e.g. "{v[0]["text"] or v[0]["el"]}"' for (fg, bg, need), v in t))
        oc = sorted(j["offToken"]["colors"].items(), key=lambda kv: -kv[1]["n"])[:6]
        if oc: L.append("- Off-token colours: " + ", ".join(f'{k} ×{v["n"]} ({"/".join(v["props"])})' for k, v in oc))
        orr = sorted(j["offToken"]["radii"].items(), key=lambda kv: -len(kv[1]))[:5]
        if orr: L.append("- Off-token radii: " + ", ".join(f"{k} ×{len(v)}" for k, v in orr))
        osz = sorted(j["offToken"]["sizes"].items(), key=lambda kv: -len(kv[1]))[:5]
        if osz: L.append("- Off-token font sizes: " + ", ".join(f"{k} ×{len(v)}" for k, v in osz))
        if j["tells"]:
            kinds = {}
            for t in j["tells"]: kinds.setdefault(t["kind"], []).append(t)
            L.append("- Tells: " + "; ".join(f'{k} ×{len(v)} (e.g. `{v[0]["el"]}`' + (f' "{v[0]["text"]}"' if v[0].get("text") else "") + ")" for k, v in kinds.items()))
        L.append("")
    L += ["## Taste review", "", "Claude: compare `shots/` with design/taste/rules.md, like/, dislike/ and the numbers above; save the review as design/taste/reviews/<date>.md.", ""]
    return "\n".join(L)


def main():
    args = sys.argv[1:]
    if args[:1] == ["clip"]:
        a, b2, desc = args[1], args[2], args[3] if len(args) > 3 else "mobile app screen, dark theme"
        sa, sb = clip_score(a, desc), clip_score(b2, desc)
        print(json.dumps({"A": a, "B": b2, "logitA": round(sa, 3), "logitB": round(sb, 3), "A_better": round(pair(sa, sb), 3)}, indent=1))
        return
    lesson = LESSON
    if "--lesson" in args: i = args.index("--lesson"); lesson = args[i + 1]; del args[i:i + 2]
    use_clip, mocks = "--no-clip" not in args, "--no-mock" not in args
    names = [a for a in args if not a.startswith("--")] or list(SCREENS)
    bad = [n for n in names if n not in SCREENS]
    if bad: sys.exit(f"unknown screen(s): {bad}; choose from {list(SCREENS)}")
    stamp = datetime.datetime.now().strftime("%Y-%m-%d_%H%M%S")
    outdir = os.path.join(OUT, stamp); os.makedirs(os.path.join(outdir, "shots"), exist_ok=True)
    res, notes = capture(names, lesson, mocks, outdir)
    clip_note = ""
    if use_clip:
        try:
            for n, r in res.items(): r["clip"] = clip_score(os.path.join(outdir, r["shot"]), r["desc"])
            clip_note = "biglab/uiclip_jitteredwebsites-2-224-paraphrased_webpairs_humanpairs; logits shown, compare within a pair only."
        except ImportError as e:
            clip_note = f"not run ({e}); install torch (CPU) + transformers to enable."
        except Exception as e:
            clip_note = f"not run ({type(e).__name__}: {str(e)[:200]})"
    else:
        clip_note = "skipped (--no-clip)."
    with open(os.path.join(outdir, "report.json"), "w", encoding="utf-8") as f:
        json.dump({"stamp": stamp, "lesson": lesson, "notes": notes, "clip": clip_note, "screens": res}, f, indent=1, ensure_ascii=False)
    md = summary_md(res, notes, clip_note, stamp)
    with open(os.path.join(outdir, "summary.md"), "w", encoding="utf-8") as f: f.write(md)
    shutil.copy(os.path.join(outdir, "summary.md"), os.path.join(OUT, "latest.md"))
    print(md[:6000])
    print(f"\nwrote {os.path.relpath(outdir, ROOT)}")


if __name__ == "__main__":
    main()
