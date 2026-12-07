# Copy the app's own files into app/www for the Capacitor iOS build (LAUNCH_PLAN Phase 7 "Copy step for the bundle").
#   python tools/build_app.py        -> rebuilds app/www, exit 1 if a file the app loads is missing
# Allowlist, never a blanket copy: admin pages (stats.html, flags.html, check.html), codex/, content-export/, design/,
# tools/, docs/ and the rules files must never ship inside the app. Scripts come from index.html's own <script src>
# tags, so a new vNN.js or phys/*.js is picked up without editing this file.
import os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WWW = os.path.join(ROOT, "app", "www")
PAGES = ["index.html", "privacy.html", "terms.html", "about.html", "legal.css"]
STATIC = ["icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest", "version.json"]
NEVER = ("stats.html", "flags.html", "check.html", "codex/", "content-export/", "design/", "tools/", "docs/",
         "firestore", "sw.js")

h = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
scripts = [s.split("?")[0] for s in re.findall(r'<script[^>]*\ssrc="([^"]+)"', h) if not re.match(r"(https?:)?//", s)]
files = PAGES + STATIC + scripts
probs = [f"listed but not allowed: {f}" for f in files if f.startswith(NEVER)]
probs += [f"missing: {f}" for f in files if not os.path.isfile(os.path.join(ROOT, f))]
if probs:
    print("\n".join(probs)); sys.exit(1)

if os.path.isdir(WWW): shutil.rmtree(WWW)
for f in files:
    dst = os.path.join(WWW, f)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy2(os.path.join(ROOT, f), dst)
# ---- bundled fonts and math libraries (app only; the website keeps the CDN) ----
import base64, hashlib, json
NM = os.path.join(ROOT, "app", "node_modules")
VEND = os.path.join(WWW, "vendor")
def need(p):
    if not os.path.isfile(p): print("missing vendor file: " + os.path.relpath(p, ROOT) + "  (run npm ci in app/)"); sys.exit(1)
    return p
def put(src, rel):
    dst = os.path.join(VEND, rel); os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copyfile(need(src), dst); files.append("vendor/" + rel)
css = []
for fam, weights in (("inter", (400, 500, 600, 700, 800)), ("jetbrains-mono", (500, 700)), ("stix-two-text", (400, 500, 600))):
    for w in weights:
        c = open(need(os.path.join(NM, "@fontsource", fam, f"{w}.css")), encoding="utf-8").read()
        c = re.sub(r",\s*url\([^)]*\.woff\)\s*format\('woff'\)", "", c)  # woff2 only
        for f in re.findall(r"url\(\./files/([^)]+)\)", c): put(os.path.join(NM, "@fontsource", fam, "files", f), "fonts/" + f)
        css.append(c.replace("url(./files/", "url(fonts/"))
os.makedirs(VEND, exist_ok=True)
open(os.path.join(VEND, "fonts.css"), "w", encoding="utf-8").write("\n".join(css)); files.append("vendor/fonts.css")
put(os.path.join(NM, "katex", "dist", "katex.min.js"), "katex/katex.min.js")
put(os.path.join(NM, "katex", "dist", "katex.min.css"), "katex/katex.min.css")
kf = os.path.join(NM, "katex", "dist", "fonts")
for f in sorted(os.listdir(kf)):
    if f.endswith(".woff2"): put(os.path.join(kf, f), "katex/fonts/" + f)
put(os.path.join(NM, "mathjs", "lib", "browser", "math.js"), "math.js")
# same bytes as the website's cdnjs files where cdnjs ships npm's file (KaTeX); mathjs is pinned by version + npm's lock
v137 = open(os.path.join(ROOT, "v137.js"), encoding="utf-8").read()
for key, rel in (("kxjs", "katex/katex.min.js"), ("kxcss", "katex/katex.min.css")):
    want = re.search(key + r':\["[^"]+","sha512-([^"]+)"', v137).group(1)
    if base64.b64encode(hashlib.sha512(open(os.path.join(VEND, rel), "rb").read()).digest()).decode() != want:
        print("vendor hash differs from v137.js: " + rel); sys.exit(1)
if json.load(open(os.path.join(NM, "mathjs", "package.json"), encoding="utf-8"))["version"] != "15.2.0":
    print("mathjs must be 15.2.0"); sys.exit(1)
ip = os.path.join(WWW, "index.html")
ih = open(ip, encoding="utf-8", newline="").read()
ih = re.sub(r'<link rel="preconnect" href="https://fonts\.[^>]*>', "", ih)
ih, n = re.subn(r'<link href="https://fonts\.googleapis\.com[^>]*>', '<link href="vendor/fonts.css?has=STIX+Two+Text" rel="stylesheet">', ih)  # the query stops v98.js adding the CDN one
if n != 1: print("Google Fonts <link> not found in index.html"); sys.exit(1)
open(ip, "w", encoding="utf-8", newline="").write(ih)
size = sum(os.path.getsize(os.path.join(WWW, f)) for f in files)
print(f"app/www: {len(files)} files, {size / 1e6:.1f} MB ({len(scripts)} scripts)")
