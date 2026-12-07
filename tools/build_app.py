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
size = sum(os.path.getsize(os.path.join(WWW, f)) for f in files)
print(f"app/www: {len(files)} files, {size / 1e6:.1f} MB ({len(scripts)} scripts)")
