# Fast static checks for CI (LAUNCH_PLAN Phase 0 + Phase 3 "secrets sweep"). No browser; runs in a second.
#   python tools/sanity.py     -> exit 1 if anything is wrong
# 1. Secrets sweep: nothing that looks like a private key or secret token is committed. The Firebase web config
#    (apiKey "AIza…") is public by design and allowed; RevenueCat's public SDK key ("appl_…") is fine; secret keys
#    (sk_…, private keys, service accounts, GitHub/AWS tokens) are not.
# 2. Build wiring: every <script src> in index.html exists; the boot line is last; the newest layer sets FB.ver and
#    version.json matches it (otherwise Home Screen apps keep the old build).
# 3. Sizes: index.html and each layer stay under a sane cap (a runaway paste or a committed bundle shows up here).
# 4. CSP: the meta CSP is present and keeps object-src 'none' and base-uri 'self'; external scripts in index.html carry
#    integrity (CDN libraries are loaded with SRI from v137).
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
probs = []

SECRET = [
    (r"-----BEGIN (RSA |EC |OPENSSH |DSA |)PRIVATE KEY-----", "private key"),
    (r'"private_key"\s*:\s*"-----BEGIN', "service-account private key"),
    (r"\bghp_[A-Za-z0-9]{36}\b|\bgithub_pat_[A-Za-z0-9_]{60,}\b|\bgho_[A-Za-z0-9]{36}\b", "GitHub token"),
    (r"\bAKIA[0-9A-Z]{16}\b", "AWS access key"),
    (r"\bsk_(live|test)_[A-Za-z0-9]{16,}\b", "Stripe/RevenueCat-style secret key"),
    (r"\bsk_[A-Za-z0-9]{24,}\b", "secret key (sk_…)"),
    (r"\bxox[abpr]-[A-Za-z0-9-]{10,}\b", "Slack token"),
    (r"\bAIza[0-9A-Za-z_\-]{35}\b(?![\s\S]{0,0})", None),  # Firebase web key: public, listed only to document it
    (r"\bya29\.[0-9A-Za-z_\-]{20,}", "Google OAuth access token"),
    (r"(?i)\b(password|passwd|secret|api[_-]?secret)\s*[:=]\s*['\"][^'\"\s]{8,}['\"]", "hard-coded password/secret"),
]
SKIP_DIR = {".git", "node_modules", "out", "__pycache__", "content-export", "worktrees"}
SKIP_EXT = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".woff", ".woff2", ".ttf", ".zip", ".pdf"}

def tracked():
    try:
        out = subprocess.check_output(["git", "-C", ROOT, "ls-files"], text=True, encoding="utf-8")
        return [f for f in out.splitlines() if f]
    except Exception:
        fs = []
        for d, ds, names in os.walk(ROOT):
            ds[:] = [x for x in ds if x not in SKIP_DIR]
            fs += [os.path.relpath(os.path.join(d, n), ROOT).replace("\\", "/") for n in names]
        return fs

for f in tracked():
    if any(part in SKIP_DIR for part in f.split("/")) or os.path.splitext(f)[1].lower() in SKIP_EXT: continue
    if f == "tools/sanity.py": continue
    p = os.path.join(ROOT, f)
    try: t = open(p, encoding="utf-8", errors="ignore").read()
    except Exception: continue
    for rx, what in SECRET:
        if not what: continue
        for m in re.finditer(rx, t):
            line = t.count("\n", 0, m.start()) + 1
            probs.append(f"secret? {what} in {f}:{line}")

h = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
srcs = re.findall(r'<script src="([^"]+)"', h)
for s in srcs:
    if not re.match(r"https?:", s) and not os.path.exists(os.path.join(ROOT, s.split("?")[0])): probs.append(f"missing script file: {s}")
boot = "<script>applyTheme();build();home();netInit();</script>"
if boot not in h: probs.append("boot line missing from index.html")
elif h.rfind("<script src=") > h.find(boot): probs.append("a <script src> comes after the boot line")
layers = [s for s in srcs if re.fullmatch(r"v\d+\.js", s)]
if layers:
    last = layers[-1]; lt = open(os.path.join(ROOT, last), encoding="utf-8").read()
    m = re.search(r'FB\.ver\s*=\s*"(b\d+)"', lt)
    try: vj = json.load(open(os.path.join(ROOT, "version.json"), encoding="utf-8")).get("v")
    except Exception as e: vj = None; probs.append(f"version.json unreadable: {e}")
    if not m: probs.append(f"{last} does not set FB.ver")
    elif vj != m.group(1): probs.append(f"version.json says {vj} but {last} sets FB.ver={m.group(1)}")
    nums = [int(x[1:-3]) for x in layers]
    if nums != sorted(nums): probs.append("layer script tags are out of order")

CAP = {"index.html": 2_500_000}
for f in ["index.html"] + layers:
    n = os.path.getsize(os.path.join(ROOT, f)); cap = CAP.get(f, 400_000)
    if n > cap: probs.append(f"{f} is {n:,} bytes (cap {cap:,})")

csp = re.search(r'<meta http-equiv="Content-Security-Policy" content="([^"]*)"', h)
if not csp: probs.append("index.html has no CSP meta")
else:
    for need in ("object-src 'none'", "base-uri 'self'"):
        if need not in csp.group(1): probs.append(f"CSP lost {need}")
for tag in re.findall(r"<script[^>]+src=\"https?:[^>]*>", h):
    if "integrity=" not in tag: probs.append(f"external script without integrity: {tag[:100]}")

print(json.dumps({"summary": f"{len(probs)} problems", "problems": probs[:50]}, indent=1))
sys.exit(1 if probs else 0)
