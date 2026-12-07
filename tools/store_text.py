# App Store text check (dev tool, docs/APP_STORE_ASSETS.md → "Store text"). Reads docs/STORE_LISTING.md (read-only)
# and checks name, subtitle, promotional text, keywords and description against Apple's limits, plus a scan for
# things Apple rejects in store text (prices, URLs, other platforms, "#1"/"best" claims).
#   python tools/store_text.py      -> table of counts; keyword duplicates/spaces; tip for keywords already in name/subtitle
# Run after any edit to STORE_LISTING.md (the promotional text changes without review, so check it before pasting).
# Exit code 1 on a field over its limit, a field not found, a banned hit, or duplicate/wasted keyword characters.
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIMITS = {"name": 30, "subtitle": 30, "promo": 170, "keywords": 100, "description": 4000}
BANNED = [  # (label, regex), case-insensitive
    ("$", r"\$"), ("EUR", "€"), ("GBP", "£"), ("% off/save", r"\d+\s*%\s*(off|save)|save\s+\d+\s*%"),
    ("price", r"\bpric(e|es|ed|ing)\b"), ("URL", r"https?:|www\.|\.com\b|\.io\b"),
    ("other platform", r"android|google play|play store|chatgpt|codex|openai"), ("#1", r"#\s?1\b"),
    ("best", r"\bbest\b|\bnumber one\b|\btop[- ]rated\b|\baward")]

def scan(text):
    return sorted({lab for lab, rx in BANNED if re.search(rx, text, re.I)})

def quote(md, heading):  # the "> " block under a "## heading"
    m = re.search(r"^##\s+" + re.escape(heading) + r".*?\n(.*?)(?=^##\s|\Z)", md, re.S | re.M)
    if not m: return None
    q = [l[1:].lstrip(" ") for l in m.group(1).splitlines() if l.startswith(">")]
    return "\n".join(q).strip() or None

def main():
    md = open(os.path.join(ROOT, "docs", "STORE_LISTING.md"), encoding="utf-8").read()
    f = {}
    for k, label in (("name", "Name"), ("subtitle", "Subtitle")):
        m = re.search(r"^\|\s*" + label + r"[^|]*\|\s*`([^`]*)`", md, re.M); f[k] = m.group(1) if m else None
    f["promo"] = quote(md, "Promotional text")
    f["description"] = quote(md, "Description")
    m = re.search(r"^##\s+Keywords.*?\n+`([^`]*)`", md, re.S | re.M); f["keywords"] = m.group(1) if m else None
    code = 0
    print(f"{'field':<12}{'chars':>6}{'limit':>7}  status")
    for k, lim in LIMITS.items():
        v = f[k]
        if v is None:
            print(f"{k:<12}{'-':>6}{lim:>7}  NOT FOUND in STORE_LISTING.md"); code = 1; continue
        n, bad = len(v), scan(v)
        status = " ".join(s for s in ("OVER LIMIT" if n > lim else "", "BANNED: " + ", ".join(bad) if bad else "") if s) or "OK"
        if status != "OK": code = 1
        print(f"{k:<12}{n:>6}{lim:>7}  {status}")
    kw = f["keywords"]
    if kw:
        parts = kw.split(",")
        low = [x.strip().lower() for x in parts]
        dups = sorted({x for x in low if low.count(x) > 1})
        if dups: print("keywords: DUPLICATES", dups); code = 1
        if any(x != x.strip() or not x.strip() for x in parts): print("keywords: spaces or empty entries waste characters"); code = 1
        toks = set(re.findall(r"[a-z0-9]+", f"{f['name'] or ''} {f['subtitle'] or ''}".lower()))
        ov = [x for x in low if x in toks]
        if ov: print("tip: already indexed from name/subtitle, could be dropped from keywords:", ", ".join(ov))
        print(f"keywords: {len(parts)} entries")
    return code

if __name__ == "__main__":
    sys.exit(main())
