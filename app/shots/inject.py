#!/usr/bin/env python3
# Turns a copy of the app's web folder into the screenshots build (deploy/ios.yml job "shots"). NEVER run on app/www
# or on anything that ships: the runner calls it on its own copy (app/ios/App/App/public after `cap sync`), and
# tools/iosshots_local.py calls it on a temp copy of app/www. Same code in both places, so the local proof tests the
# exact page the simulator loads.
#   python3 app/shots/inject.py PAGE_DIR [CAP_CONFIG_JSON]
# PAGE_DIR: folder holding index.html. Copies driver.js and fbstub.js into PAGE_DIR/shots/ and patches index.html:
#   1. <head> gets window.TOL_BETA=1 (same marker as the Beta step) and window.TOL_SHOTS=1 (the driver runs only then)
#   2. <script src="fbsdk.js"> becomes <script src="shots/fbstub.js">: the Firebase stand-in, no network
#   3. <script src="shots/driver.js"> goes right before the boot line, after every app script
# CAP_CONFIG_JSON (optional): the runner's copy of capacitor.config.json; sets loggingBehavior "production" so Capacitor
# copies console lines to the app's stdout whether or not its framework was compiled with DEBUG.
# Exit 1 (and nothing half-written) if any anchor is missing or a patch did not land.
import json, os, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = ("driver.js", "fbstub.js")
HEAD = "<head>"
MARK = "<script>window.TOL_BETA=1;window.TOL_SHOTS=1</script>"
FB = '<script src="fbsdk.js"></script>'
STUB = '<script src="shots/fbstub.js"></script>'
BOOT = "<script>applyTheme();build();"
DRV = '<script src="shots/driver.js"></script>'


def fail(msg):
    print("inject: " + msg)
    sys.exit(1)


def main():
    if len(sys.argv) not in (2, 3): fail("usage: inject.py PAGE_DIR [CAP_CONFIG_JSON]")
    page = os.path.abspath(sys.argv[1])
    ip = os.path.join(page, "index.html")
    if not os.path.isfile(ip): fail("no index.html in " + page)
    h = open(ip, encoding="utf-8", newline="").read()
    if "shots/driver.js" in h: fail("already patched: " + ip)
    for name, anchor in (("<head>", HEAD), ("fbsdk.js tag", FB), ("boot line", BOOT)):
        if h.count(anchor) != 1: fail(f"{name} found {h.count(anchor)} times in {ip} (want 1)")
    h = h.replace(HEAD, HEAD + MARK, 1).replace(FB, STUB, 1).replace(BOOT, DRV + BOOT, 1)
    if 'src="fbsdk.js"' in h or h.count(DRV) != 1 or h.count(STUB) != 1 or "window.TOL_SHOTS=1" not in h:
        fail("patch did not land")
    cfg = None
    if len(sys.argv) == 3:
        cp = os.path.abspath(sys.argv[2])
        if not os.path.isfile(cp): fail("no capacitor config at " + cp)
        cfg = json.load(open(cp, encoding="utf-8"))
        cfg["loggingBehavior"] = "production"
        cfg.setdefault("ios", {})["loggingBehavior"] = "production"
    os.makedirs(os.path.join(page, "shots"), exist_ok=True)
    for f in FILES: shutil.copyfile(os.path.join(HERE, f), os.path.join(page, "shots", f))
    open(ip, "w", encoding="utf-8", newline="").write(h)
    if cfg is not None:
        open(cp, "w", encoding="utf-8", newline="\n").write(json.dumps(cfg, indent=2) + "\n")
    print(f"inject: patched {ip} (beta + shots marker, fbsdk.js -> shots/fbstub.js, driver before the boot line)"
          + (f"; loggingBehavior=production in {cp}" if cfg is not None else ""))


if __name__ == "__main__":
    main()
