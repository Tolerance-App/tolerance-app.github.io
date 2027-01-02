#!/usr/bin/env python3
"""Ship an iOS build to TestFlight, retrying when GitHub can't hand out a hosted macOS runner.

Usage: python tools/ios_ship.py [version] [--app store|beta] [--repo OWNER/REPO] [--dry-run] [--attempts N] [--queue-min M]
--app beta ships "Tol Beta" (io.github.toleranceapp.dev), the test app that installs next to the App Store app.

Dispatches the `ios` workflow (deploy/ios.yml) with each runner label in turn. A run whose job is never acquired
(still queued after --queue-min minutes, or ended with no steps) is cancelled and the next label is tried. A run that
actually started steps is waited for and its real result is reported: real build failures are NOT retried.
Build number = the ios run's run_number. A run cancelled before it starts uploads nothing, so a retry only skips a
number (numbers just have to increase). Needs the gh CLI logged in (locally) or GH_TOKEN with actions: write (CI).
The same file ships to the public repo as .github/ios_ship.py and is run by .github/workflows/ios-ship.yml.
Exit: 0 uploaded, 1 real build failure, 2 no runner in any attempt, 3 built but no upload step.
"""
import argparse, json, subprocess, sys, time

PUBLIC = "Tolerance-App/tolerance-app.github.io"
LABELS = ["macos-15", "macos-26", "macos-15-intel", "macos-15", "macos-26", "macos-15-intel"]
UPLOAD_STEP = "Archive and upload to TestFlight"


def gh(*a, check=True):
    r = subprocess.run(["gh", *a], capture_output=True, text=True, encoding="utf-8")
    if check and r.returncode:
        raise RuntimeError(f"gh {' '.join(a)}: {r.stderr.strip() or r.stdout.strip()}")
    return r.stdout


def run_ids(repo):
    out = gh("run", "list", "-R", repo, "-w", "ios.yml", "-e", "workflow_dispatch", "-L", "30", "--json", "databaseId")
    return {x["databaseId"] for x in json.loads(out)}


def view(repo, rid):
    return json.loads(gh("run", "view", str(rid), "-R", repo, "--json", "status,conclusion,number,url,jobs"))


def started(v):
    """True once any job has begun running steps (so a runner was acquired)."""
    return any(j.get("steps") or j.get("status") == "in_progress" for j in v["jobs"])


def log(n, label, msg):
    print(f"[{time.strftime('%H:%M:%S')}] attempt {n} ({label}): {msg}", flush=True)


def wait_started(repo, rid, n, label, queue_min):
    """Poll until the run starts steps (True) or is never acquired / cancelled by us (False)."""
    t0 = time.time()
    while True:
        v = view(repo, rid)
        if started(v):
            return True
        if v["status"] == "completed":
            log(n, label, f"ended {v['conclusion']} without starting (runner not acquired)")
            return False
        if time.time() - t0 > queue_min * 60:
            log(n, label, f"still queued after {queue_min:g} min; cancelling")
            gh("run", "cancel", str(rid), "-R", repo, check=False)
            for _ in range(24):
                time.sleep(5)
                if view(repo, rid)["status"] == "completed":
                    break
            if started(view(repo, rid)):
                log(n, label, "it had just started when cancelled; it counts as a real run")
                return True
            return False
        time.sleep(30)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("version", nargs="?", default="1.0.0")
    ap.add_argument("--app", choices=["store", "beta"], default="store")
    ap.add_argument("--apple", choices=["off", "on"], default="off")  # b413: Sign in with Apple entitlement (deploy/ios.yml input apple)
    ap.add_argument("--repo", default=PUBLIC)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--attempts", type=int, default=6)
    ap.add_argument("--queue-min", type=float, default=12, help="cancel a run still queued after this many minutes")
    a = ap.parse_args()
    labels = (LABELS * 3)[:a.attempts]
    app = ["-f", "app=beta"] if a.app == "beta" else []  # store: dispatched exactly as before the beta app existed
    if a.apple == "on": app += ["-f", "apple=on"]  # b413: off = dispatched exactly as before
    if a.dry_run:
        print(f"dry run: ship {a.app} version {a.version} from {a.repo}; nothing dispatched")
        for i, l in enumerate(labels, 1):
            print(f"  attempt {i}: gh workflow run ios -R {a.repo} -f version={a.version} -f runner={l}{''.join(' '+x for x in app)}; "
                  f"cancel and move on if no step starts within {a.queue_min:g} min")
        print("  once a run starts: wait for it, report its result, no retry on a real build failure")
        return 0
    for n, label in enumerate(labels, 1):
        before = run_ids(a.repo)
        gh("workflow", "run", "ios", "-R", a.repo, "-f", f"version={a.version}", "-f", f"runner={label}", *app)
        rid = None
        for _ in range(30):
            time.sleep(5)
            new = run_ids(a.repo) - before
            if new:
                rid = max(new)
                break
        if rid is None:
            log(n, label, "dispatched but no new run appeared in 150 s; trying next label")
            continue
        log(n, label, f"run {rid} dispatched")
        if not wait_started(a.repo, rid, n, label, a.queue_min):
            continue
        log(n, label, "runner acquired, building; waiting for the result")
        v = view(a.repo, rid)
        while v["status"] != "completed":
            time.sleep(30)
            v = view(a.repo, rid)
        up = [s for j in v["jobs"] for s in j.get("steps", []) if s["name"] == UPLOAD_STEP]
        uploaded = bool(up) and up[0].get("conclusion") == "success"
        if v["conclusion"] == "success":
            log(n, label, f"SUCCESS {v['url']}")
            if uploaded:
                print(f"TestFlight build number {v['number']} (version {a.version}, {a.app} app)")
                return 0
            print(f"built OK but the upload step did not run (ASC secrets missing?): {v['url']}")
            return 3
        log(n, label, f"build FAILED ({v['conclusion']}): {v['url']} (real failure, not retrying)")
        return 1
    print("no macOS runner was acquired in any attempt; try again later")
    return 2


if __name__ == "__main__":
    sys.exit(main())
