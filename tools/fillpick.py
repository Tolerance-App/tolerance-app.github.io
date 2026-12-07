"""Fill picker for reveal cards: finds the best relation word to blank on each card, or says the card has none.

  python tools/fillpick.py all | course <sub|branch> | <lessonId> …   [--top N]

For every prose sentence a learner reads (p, take, rel, term), candidates are relation words and phrases (REL:
faster/slower, more/less, halves, twice, opposite, one way, linearly…, plus "more X"/"less X") and any existing
[[word]]. Each is scored with a masked language model (RoBERTa) that sees only what is on screen when the blank
opens: the earlier pieces plus the blank's own piece, never later ones.
  p        the model's probability for the word in the blank
  rank     where the word sits among the model's guesses (1 = first)
  rival    another relation word is in the model's top guesses (faster vs slower): the blank is a real decision,
           which is what the design wants (relations, generation effect)
A good blank is recoverable (rank <= 15) but not free (p <= 0.8), has a rival, isn't already on screen before it
(giveaway) and doesn't start its piece. Score = 1 - p, +0.5 for a rival, -0.3 on the first piece.
Actions per card: keep · swap (a candidate beats the current Fill by 0.3+) · drop (current Fill is a giveaway or
unrecoverable, and nothing better) · add (no Fill yet, a candidate passes) · none (no good word: leave it)
· guess (card has a Guess; never both). Also a `letters` hint for partial-word reveal (FLAGS_PLAN B3): 0 when the
word is easy to recover, 1 for short words, more for long ones.
Report: tools/out/fillpick/report.md and report.json (with piece/block/field for each suggestion). Read-only.
"""
import json, math, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cardread as C

T1 = """more less fewer faster slower higher lower larger smaller bigger greater stiffer softer stronger weaker longer
shorter thicker thinner heavier lighter hotter colder warmer cooler wider narrower deeper shallower closer
farther further sooner louder quieter denser rougher smoother tighter looser steeper flatter cheaper costlier safer
most least highest lowest largest smallest fastest slowest
double doubles doubled twice half halves halved quarter quarters quadruples triples triple
rises rise falls fall drops drop grows grow shrinks shrink increases increase decreases decrease climbs
linearly quadratically cubically exponentially inversely proportional cancel cancels""".split()
T2 = """same opposite constant zero parallel series above below inside outside upstream downstream ahead behind
positive negative toward away forward backward clockwise counterclockwise perpendicular
subsonic supersonic laminar turbulent elastic plastic stable unstable open closed""".split()
REL = T1 + T2
PRED = re.compile(r"^\s*($|[.,;:)!?]|(as|to|with|and|or|but|than|in|at|for|when|if|along|across)\b)")  # predicative use
PHRASES = ["one way", "more than twice", "less than half", "at right angles", "in phase", "out of phase",
           "in series", "in parallel", "the same", "speeds up", "slows down", "goes up", "goes down", "builds up"]
CURPH = ["speeds up", "slows down", "goes up", "goes down", "builds up"]
RELSET = set(REL)
MODEL = "roberta-base"
ADD, SWAP = 0.5, 0.65
FREE_NEW, FREE_CUR = 0.6, 0.85  # "too obvious": stricter for new picks; an existing Fill is dropped only when near-certain  # score a candidate needs to be suggested as an add, or to replace a non-relation Fill


class MLM:
    def __init__(self):
        import torch
        from transformers import AutoTokenizer, AutoModelForMaskedLM
        self.t = torch
        self.tok = AutoTokenizer.from_pretrained(MODEL)
        self.m = AutoModelForMaskedLM.from_pretrained(MODEL).eval()
        self.relids = {}
        for w in REL + ["less", "more", "different", "same"]:
            ids = self.tok(" " + w, add_special_tokens=False)["input_ids"]
            if len(ids) == 1:
                self.relids[ids[0]] = w

    def score(self, before, sent_l, word, sent_r, after):
        """Mask `word` (all its tokens). Returns p (product of per-token probs), rank of its first token, rivals."""
        ids = self.tok(" " + word, add_special_tokens=False)["input_ids"]
        mask = " ".join([self.tok.mask_token] * len(ids))
        left = (before + " " + sent_l).strip()
        text = (left + (" " if left else "") + mask + sent_r + " " + after).strip()
        enc = self.tok(text, return_tensors="pt", truncation=True, max_length=512)
        pos = (enc["input_ids"][0] == self.tok.mask_token_id).nonzero().flatten().tolist()
        if len(pos) != len(ids):
            return None
        with self.t.no_grad():
            pr = self.t.softmax(self.m(**enc).logits[0], -1)
        p = math.prod(pr[q, i].item() for q, i in zip(pos, ids))
        first = pr[pos[0]]
        rank = int((first > first[ids[0]]).sum().item()) + 1
        top = first.topk(15).indices.tolist()
        rivals = [self.relids[i] for i in top if i in self.relids and i != ids[0]]
        relmass = sum(first[i].item() for i in self.relids)
        return p, rank, rivals, relmass


NOUNISH = re.compile(r"\b(a|an|the|its|temperature|pressure|voltage|speed|free|head|potential)\s*$", re.I)
VERBNOUN = {"drop", "drops", "fall", "falls", "rise", "rises", "increase", "increases", "decrease", "decreases", "double", "half"}


def tier(w, after, before=""):
    """How much a word is a relation worth blanking: 1 change/compare/scale words, 0.8 fixed phrases, 0.6 state
    words (same, opposite, constant…) only when used as the predicate ("stays constant", not "constant density")."""
    lw = w.lower()
    if lw in VERBNOUN and NOUNISH.search(before):  # "temperature drop", "a free fall": a noun, not the relation
        return 0
    if lw in T1 or re.match(r"(more|less) [a-z]+$", lw):
        return 1.0
    if lw in ("the same", "same") or lw in T2:
        return 0.6 if PRED.match(after) else 0
    if lw in PHRASES:
        return 0.8
    return 0


def cur_tier(w, after, before):
    """An existing Fill: a phrase holding a relation word ("twice the", "higher than", "speeds up") counts as that
    relation, so the picker doesn't swap a good phrase for a single word."""
    t = tier(w, after, before)
    if t:
        return t
    words = w.lower().split()
    if any(x in T1 for x in words) or any(ph in w.lower() for ph in CURPH):
        return 1.0
    if any(x in T2 for x in words):
        return 0.6
    return 0.3


def candidates(raw):
    """(word, start, end, isCurrent, tier) in the plain sentence, outside math chips and bold terms. The existing
    Fill always comes back (tier 0.3 when it isn't a relation word), so it can be kept or swapped."""
    out, txt = [], C.plain(raw)
    fill = C.FILL.search(raw)
    if fill:
        w = fill.group(1)
        i = txt.find(w)
        if i >= 0:
            out.append((w, i, i + len(w), True, cur_tier(w, txt[i + len(w):], txt[:i])))
    banned = []
    for m in re.finditer(r"\$[^$]+\$|\*\*[^*]+\*\*", raw):
        banned.append(C.plain(m.group(0)))
    def ok(a, b):
        return not any(bt and bt in txt and txt.find(bt) <= a < txt.find(bt) + len(bt) for bt in banned)
    found = [m for ph in PHRASES for m in re.finditer(r"\b" + re.escape(ph) + r"\b", txt, re.I)]
    found += [m for m in re.finditer(r"\b(more|less) ([a-z]+)\b", txt)
              if not re.search(r"\b(one|any|once|no)\s*$", txt[:m.start()])]  # "one more thing" isn't a relation
    found += [m for m in re.finditer(r"\b[a-z]+\b", txt) if m.group(0) in RELSET]
    for m in found:
        t = tier(m.group(0), txt[m.end():], txt[:m.start()])
        if t and ok(m.start(), m.end()):
            out.append((m.group(0), m.start(), m.end(), False, t))
    seen, uniq = set(), []
    for c in out:
        if (c[1], c[2]) not in seen:
            seen.add((c[1], c[2])); uniq.append(c)
    return uniq


def letters(word, p):
    if p > 0.3:
        return 0
    return 1 if len(word) <= 6 else min(3, math.ceil(len(word) / 4))


def run(lessons):
    mlm = MLM()
    rows = []
    for l, ci, spec in C.cards(lessons):
        cur = C.fills(spec)
        row = dict(id=l["id"], card=ci, sub=l["sub"], title=l.get("title", ""), current=cur[0][3] if cur else None)
        if spec.get("g"):
            row.update(action="guess"); rows.append(row); continue
        shown, cands = "", []
        pieces = spec.get("p", [])
        for pi, pc in enumerate(pieces):
            bl = C.blocks(pc)
            piece_txt = [C.spoken(b) for b in bl]
            for bi, b in enumerate(bl):
                for f, raw in C.prose(b):
                    if f in ("vars", "cap"):  # Fills go in sentences, not legends or assumption captions
                        continue
                    for s_raw in C.sentences(raw):
                        txt = C.plain(s_raw)
                        others = " ".join(t for j, t in enumerate(piece_txt) if j != bi)
                        rest_of_block = C.plain(raw).replace(txt, " ", 1)
                        for w, a, z, is_cur, tr in candidates(s_raw):
                            give = re.search(r"\b" + re.escape(w.lower()) + r"\b",
                                             (shown + " " + others + " " + rest_of_block + " " + txt[:a] + " " + txt[z:]).lower())
                            starts = pi > 0 and bi == 0 and C.plain(raw).find(txt) == 0 and a == 0
                            r = mlm.score(shown, txt[:a], w, txt[z:], others + " " + rest_of_block)
                            if not r:
                                continue
                            p, rank, rivals, relmass = r
                            free = p > (FREE_CUR if is_cur else FREE_NEW)
                            good = not free and not give and not starts
                            sc = (tr * (0.4 + min(relmass, 0.6)) * (1 - p) + (0.15 if rivals else 0)
                                  - (0.15 if pi == 0 else 0)) if good else -1
                            cands.append(dict(word=w, piece=pi, block=bi, field=f, current=is_cur, p=round(p, 3),
                                              rank=rank, rivals=rivals[:3], giveaway=bool(give), starts=starts,
                                              free=free, tier=tr, relslot=round(relmass, 2),
                                              score=round(sc, 2), letters=letters(w, p),
                                              sent=txt[:a] + "[" + w + "]" + txt[z:]))
            shown += " " + " ".join(piece_txt)
        cands.sort(key=lambda c: -c["score"])
        best = next((c for c in cands if c["score"] > ADD and not c["current"]), None)
        curc = next((c for c in cands if c["current"]), None)
        if row["current"]:  # keep-biased: an existing Fill stays unless it's free, a giveaway, or a non-relation word with a clearly better relation on the card
            weak = curc and curc["tier"] < 0.5 and best and best["score"] >= SWAP
            if curc and not (curc["free"] or curc["giveaway"] or curc["starts"]) and not weak:
                row.update(action="keep", pick=curc)
            elif best and not best["current"]:
                row.update(action="swap", pick=best, was=curc)
            else:
                row.update(action="drop", was=curc)
        else:
            row.update(action="add", pick=best) if best else row.update(action="none")
        row["cands"] = cands[:5]
        rows.append(row)
    return rows


def report(rows, top, scope):
    from collections import Counter
    d = os.path.join(C.HERE, "out", "fillpick")
    os.makedirs(d, exist_ok=True)
    json.dump(rows, open(os.path.join(d, "report.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    n = len(rows)
    a = Counter(r["action"] for r in rows)
    now = sum(1 for r in rows if r["current"])
    after = a["keep"] + a["swap"] + a["add"]
    pct = lambda k: f"{100 * k / n:.0f}%" if n else "0%"
    L = [f"# Fill picker: {scope}", "",
         f"{n} cards. Fill now on {now} ({pct(now)}); with every suggestion taken: {after} ({pct(after)}). "
         f"Target 50–60% (docs/LEARNING_DESIGN.md).", "",
         "Actions: " + ", ".join(f"{k} {v}" for k, v in a.most_common()), "",
         "`p` = model probability of the word in the blank, `rank` = its place among the model's guesses, "
         "`rival` = another relation word the model weighed (a real decision), `letters` = partial-reveal hint.", ""]
    def line(c):
        return (f"“{c['sent']}” · p {c['p']} · rank {c['rank']}" + (f" · rival {', '.join(c['rivals'])}" if c['rivals'] else "")
                + f" · letters {c['letters']}" + (" · GIVEAWAY" if c['giveaway'] else "") + (" · starts piece" if c['starts'] else ""))
    for act in ("drop", "swap", "add", "none", "keep"):
        rs = [r for r in rows if r["action"] == act]
        if not rs:
            continue
        L += [f"## {act} ({len(rs)})", ""]
        for r in rs[:top]:
            head = f"- **{r['id']} card {r['card'] + 1}**"
            if act == "keep":
                L.append(f"{head}: [[{r['current']}]] · {line(r['pick'])}")
            elif act == "swap":
                L.append(f"{head}: [[{r['current']}]] → [[{r['pick']['word']}]] · {line(r['pick'])}" + (f"  (current: {line(r['was'])})" if r.get("was") else ""))
            elif act == "drop":
                w = r.get("was")
                why = ("too easy (the sentence gives it away)" if w["free"] else "already on screen" if w["giveaway"] else "starts the piece") if w else "not in a sentence (caption or legend)"
                L.append(f"{head}: drop [[{r['current']}]], {why}" + (f" · {line(w)}" if w else ""))
            elif act == "add":
                L.append(f"{head}: add [[{r['pick']['word']}]] · {line(r['pick'])}")
            else:
                best = r["cands"][0] if r.get("cands") else None
                L.append(f"{head}: no good word" + (f" (best tried: {line(best)})" if best else ""))
        if len(rs) > top:
            L.append(f"- … {len(rs) - top} more in report.json")
        L.append("")
    p = os.path.join(d, "report.md")
    open(p, "w", encoding="utf-8").write("\n".join(L))
    print(f"{n} cards; Fill now {now} ({pct(now)}), after suggestions {after} ({pct(after)}); "
          + ", ".join(f"{k} {v}" for k, v in a.most_common()) + f" -> {os.path.relpath(p, C.ROOT)}")


if __name__ == "__main__":
    a = sys.argv[1:]
    top = 60
    if "--top" in a:
        i = a.index("--top"); top = int(a[i + 1]); del a[i:i + 2]
    report(run(C.pick(a)), top, " ".join(a) or "all")
