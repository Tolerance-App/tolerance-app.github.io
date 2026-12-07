"""Reads reveal cards the way a learner meets them: piece by piece, Guess before its piece, a Fill first as a
blank and then filled in. Shared by tools/fluency.py and tools/fillpick.py. Reads content-export/ (refresh it with
`python tools/check.py export` after a build; the tools warn when it's older than version.json).

pick(args) -> lessons for:  all | course <sub or branch name> | <lessonId> …
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
FILL = re.compile(r"\[\[([^\[\]]+)\]\]")
MATH = re.compile(r"\$([^$]+)\$")
SENT = re.compile(r"(?<=[.!?])\s+(?=[A-Z$*(\[])")


def load():
    p = os.path.join(ROOT, "content-export", "tolerance-lessons.json")
    d = json.load(open(p, encoding="utf-8"))
    try:
        v = json.load(open(os.path.join(ROOT, "version.json"), encoding="utf-8"))
        cur = str(v.get("v") or v.get("ver") or v.get("build") or "")
        if cur and cur.lstrip("b") != str(d["meta"]["build"]).lstrip("b"):
            print(f"note: content-export is {d['meta']['build']}, app is {cur}; run `python tools/check.py export`")
    except Exception:
        pass
    return d["lessons"]


def pick(args):
    ls = [l for l in load() if l.get("rc")]
    if not args or args[0] == "all":
        return ls
    if args[0] == "course":
        name = " ".join(args[1:]).lower()
        out = [l for l in ls if l["sub"].lower() == name or (l.get("br") or "").lower() == name]
        if not out:
            raise SystemExit(f"no course '{name}'. Courses: " + ", ".join(sorted({l['sub'] for l in ls})))
        return out
    ids = set(args)
    return [l for l in ls if l["id"] in ids]


def math_words(m):
    """A math chip as plain text a reader would say: subscripts and powers flattened, \\ commands dropped."""
    m = re.sub(r"[_^]\{([^}]*)\}", r"\1", m)
    m = re.sub(r"[_^]", "", m)
    m = re.sub(r"√\{([^}]*)\}", r"root \1", m)
    return m.replace("\\", "")


def plain(x, blank=False):
    """Markup → reading text. blank=True shows the Fill as ___ (what the learner sees before the tap)."""
    x = FILL.sub("___" if blank else r"\1", x)
    x = MATH.sub(lambda g: math_words(g.group(1)), x)
    return x.replace("**", "")


def blocks(piece):
    return piece if isinstance(piece, list) else [piece]


def prose(b):
    """The sentences in a block that are read as prose (what fluency/fill checks look at). (field, raw text)."""
    t = b.get("t")
    if t in ("p", "take", "rel", "term"):
        return [("x", b.get("x", ""))]
    if t == "eq":
        return [("cap", b["cap"])] if b.get("cap") else []
    if t == "pc":
        return [("c", b.get("c", ""))]
    if t == "vars":
        return [("vars", f"{s} is the {d}") for s, d in b.get("vars", [])]
    return []


def spoken(b, blank=False):
    """Everything a block shows, as one line of reading text (math included)."""
    t = b.get("t")
    P = lambda s: plain(str(s), blank)
    if t in ("p", "take", "rel"):
        return P(b.get("x", ""))
    if t == "term":
        return f"{math_words(b.get('s',''))}: {P(b.get('x',''))}"
    if t == "eq":
        return (P(b.get("lab", "")) + " " if b.get("lab") else "") + math_words(b.get("eq", "")) + (". " + P(b["cap"]) if b.get("cap") else "")
    if t == "vars":
        return "; ".join(f"{math_words(s)}: {P(d)}" for s, d in b.get("vars", []))
    if t == "giv":
        return "; ".join(" ".join(P(c) for c in r[:3] if c) for r in b.get("rows", []))
    if t == "step":
        return f"{math_words(b.get('f',''))} = {b.get('v','')} {b.get('u','')}".strip()
    if t == "vt":
        return f"{P(b.get('l',''))}: {math_words(str(b.get('v','')))} {b.get('u','')}".strip()
    if t == "pc":
        return f"{P(b.get('l',''))}, {P(b.get('c',''))}: {P(b.get('v',''))}"
    if t == "chain":
        return " → ".join(P(i) for i in b.get("items", []))
    if t == "tbl":
        return " | ".join(P(h) for h in b.get("head", [])) + " / " + " / ".join(" | ".join(P(c) for c in r) for r in b.get("rows", []))
    if t == "code":
        return " ⏎ ".join(b.get("l", []))
    return ""


def cards(lessons):
    """Yield (lesson, cardIndex, spec) for every reveal card."""
    for l in lessons:
        for k in sorted(l["rc"], key=int):
            yield l, int(k), l["rc"][k]


def fills(spec):
    """[(pieceIndex, blockIndex, field, word)] for every [[word]] in the card's prose."""
    out = []
    for pi, pc in enumerate(spec.get("p", [])):
        for bi, b in enumerate(blocks(pc)):
            for f, x in prose(b):
                out += [(pi, bi, f, w) for w in FILL.findall(x)]
    return out


def sequence(spec):
    """The card as tapped through: list of (step label, text). Guess shows before piece `at`; a Fill piece shows
    blank first, then filled."""
    g = spec.get("g")
    seq = []
    for pi, pc in enumerate(spec.get("p", [])):
        if g and g.get("at") == pi:
            seq.append((f"guess", g.get("q", "") + "  [" + " / ".join(o[0] for o in g.get("o", [])) + "]"))
        txt = "  ".join(spoken(b) for b in blocks(pc))
        if any(FILL.search(x) for b in blocks(pc) for _, x in prose(b)):
            seq.append((f"piece {pi+1} (blank)", "  ".join(spoken(b, True) for b in blocks(pc))))
        seq.append((f"piece {pi+1}", txt))
    return seq


def sentences(x):
    return [s for s in SENT.split(x.strip()) if s]
