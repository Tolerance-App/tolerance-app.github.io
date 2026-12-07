"""Fluency audit for reveal cards: reads each card in tap order (cardread.py) and ranks the ones that read worst.

  python tools/fluency.py all | course <sub|branch> | <lessonId> …   [--top N] [--no-lt]

Checks, per card (weights in W):
  order    a common word (the, of, is, …) the language model didn't expect, given everything shown before it on the
           card: usually clumsy word order or a missing word. GPT-2 surprisal, in bits; bold terms and math ignored.
  dense    a prose sentence (7+ words) whose average surprisal is 2.5 sd above the scope's (hard to read in one pass).
  grammar  LanguageTool (local, Java), spelling/typography/casing rules off (jargon and math trip them).
  long     a sentence over 25 words (over 35 counts double).
  chips    more than 3 math chips in one sentence.
  cold     the first piece opens on a pronoun (This/It/They…) with nothing before it.
  blank    a Fill whose word is already on screen before the blank opens (giveaway), or a blank that starts a piece.
  guess    a Guess on the first piece, only the right option already on screen before it, or not exactly one right.
Report: tools/out/fluency/report.md (worst first, each with its tap sequence) and report.json (every card).
Read-only. Scores are a triage list for a human or agent to reword, not a verdict.
"""
import json, math, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cardread as C

W = dict(order=3, dense=1, grammar=3, long=1, chips=1, cold=2, blank=3, guess=2)
FUNC = set("""a an the of to in on at by for from with as is are was were be been being has have had do does did
and or but nor so yet if then than that this these those it its they them their there here which who whom whose what
when where why how not no can could will would shall should may might must into onto over under about through
per each every both either neither more most less least very too also just only same such one""".split())
T_ORDER = 14.0   # bits; a function word this surprising is rare in clean prose
LT_OFF = {"MORFOLOGIK_RULE_EN_US", "WHITESPACE_RULE", "EN_QUOTES", "DASH_RULE", "UPPERCASE_SENTENCE_START",
          "COMMA_PARENTHESIS_WHITESPACE", "EN_UNPAIRED_BRACKETS", "PUNCTUATION_PARAGRAPH_END", "SENTENCE_FRAGMENT",
          "CONSECUTIVE_SPACES", "ENGLISH_WORD_REPEAT_BEGINNING_RULE", "PLUS_MINUS", "MULTIPLICATION_SIGN",
          "EN_UNIT_SPACE", "NUMBERS_IN_WORDS", "TOO_LONG_SENTENCE", "EN_UNPAIRED_QUOTES", "EN_COMPOUNDS",
          "COMMA_COMPOUND_SENTENCE", "COMMA_COMPOUND_SENTENCE_2", "EN_A_VS_AN"}
LT_CATS_OFF = {"TYPOS", "CASING", "TYPOGRAPHY", "STYLE", "REDUNDANCY", "PLAIN_ENGLISH"}
PRON = re.compile(r"^(This|It|They|These|Those|That|Its|Their|Both|Such|He|She)\b")


def segs_of(raw):
    """Prose raw text → [(text, kind)] with kind prose | term (bold) | math."""
    out = []
    for i, part in enumerate(C.MATH.split(C.FILL.sub(r"\1", raw))):
        if i % 2:
            out.append((C.math_words(part), "math"))
            continue
        for j, q in enumerate(part.split("**")):
            if q:
                out.append((q, "term" if j % 2 else "prose"))
    return out


class LM:
    def __init__(self):
        import torch
        from transformers import AutoTokenizer, AutoModelForCausalLM
        self.t = torch
        self.tok = AutoTokenizer.from_pretrained("gpt2")
        self.m = AutoModelForCausalLM.from_pretrained("gpt2").eval()

    def words(self, segs):
        """segs [(text, kind, sentId)] joined with spaces → [(word, kind, sentId, bits)] (first word gets None)."""
        text, spans, pos = "", [], 0
        for s, k, sid in segs:
            s = s.strip()
            if not s:
                continue
            if text:
                text += " "
            spans.append((len(text), len(text) + len(s), k, sid))
            text += s
        enc = self.tok(text, return_offsets_mapping=True, return_tensors="pt", truncation=True, max_length=1024)
        ids = enc["input_ids"]
        with self.t.no_grad():
            lp = self.t.log_softmax(self.m(ids).logits[0], -1)
        bits = [None] + [-lp[i - 1, ids[0, i]].item() / math.log(2) for i in range(1, ids.shape[1])]
        out, cur = [], None
        for (a, b), sb in zip(enc["offset_mapping"][0].tolist(), bits):
            ch = text[a:b]
            if cur and not ch.startswith(" ") and re.match(r"\w", ch) and re.match(r"\w", cur[0][-1:] or " "):
                cur[0] += ch; cur[3] = None if cur[3] is None or sb is None else cur[3] + sb
                continue
            if cur:
                out.append(tuple(cur))
            k, sid = next(((k, sid) for x, y, k, sid in spans if x <= a < y), ("other", None))
            cur = [ch.strip(), k, sid, sb]
        if cur:
            out.append(tuple(cur))
        return out


def lt_tool():
    import language_tool_python
    return language_tool_python.LanguageTool("en-US")


def audit(lessons, use_lt=True):
    lm = LM()
    lt = lt_tool() if use_lt else None
    rows, dens = [], []
    for l, ci, spec in C.cards(lessons):
        iss, sents, segs, shown = [], [], [], ""
        g = spec.get("g") or {}
        pieces = spec.get("p", [])
        for pi, pc in enumerate(pieces):
            if g and g.get("at") == pi:
                segs.append((g.get("q", ""), "other", None))
                opts = g.get("o", [])
                seen = lambda o: len(o[0]) > 3 and re.search(r"" + re.escape(o[0].lower()) + r"", shown.lower())
                right = [o for o in opts if o[1]]
                if right and seen(right[0]) and not any(seen(o) for o in opts if not o[1]):
                    iss.append(("guess", f"possible giveaway: the right option '{right[0][0]}' is on screen before the Guess, the others aren't"))
                if sum(1 for o in opts if o[1]) != 1:
                    iss.append(("guess", "not exactly one right option"))
                if pi == 0:
                    iss.append(("guess", "Guess on the first piece"))
            for bi, b in enumerate(C.blocks(pc)):
                pr = C.prose(b)
                if not pr:
                    segs.append((C.spoken(b), "other", None))
                for f, raw in pr:
                    for w in C.FILL.findall(raw):
                        if re.search(r"\b" + re.escape(w.lower()) + r"\b", (shown + " " + C.plain(raw, True)).lower()):
                            iss.append(("blank", f"[[{w}]] is already on screen when the blank opens"))
                        if C.plain(raw, True).lstrip("*").startswith("___"):
                            iss.append(("blank", f"[[{w}]] starts the piece"))
                    for s in C.sentences(raw):
                        sid = len(sents)
                        txt = C.plain(s)
                        sents.append(dict(t=txt, piece=pi + 1, raw=s, field=f))
                        segs += [(x, k, sid) for x, k in segs_of(s)]
                        n = len(re.findall(r"[A-Za-z0-9]+", re.sub(r"\$[^$]+\$", " X ", s)))
                        if n > 25:
                            iss.append(("long", f"{n} words: “{txt[:70]}…”"))
                            if n > 35:
                                iss.append(("long", "over 35 words"))
                        nm = len(C.MATH.findall(s))
                        if nm > 3:
                            iss.append(("chips", f"{nm} math chips in one sentence"))
                        if pi == 0 and bi == 0 and sid == 0 and PRON.match(txt):
                            iss.append(("cold", f"opens on '{PRON.match(txt).group(1)}' with nothing before it"))
                        if lt and f != "vars":
                            for m in lt.check(re.sub(r"\$[^$]+\$", "X", C.FILL.sub(r"\1", s)).replace("**", "")):
                                if m.rule_id in LT_OFF or m.category in LT_CATS_OFF or m.rule_id.startswith("EN_COMPOUNDS"):
                                    continue
                                iss.append(("grammar", f"{m.message} (“{m.context.strip()[:60]}”) [{m.rule_id}]"))
                shown += " " + C.spoken(b)
        words = lm.words(segs) if segs else []
        per = {}
        for w, k, sid, b in words:
            if sid is None or b is None:
                continue
            if k == "prose":
                per.setdefault(sid, []).append(b)
                if w.lower() in FUNC and b > T_ORDER and sents[sid]["field"] not in ("vars", "cap"):  # legends and captions are telegraphic
                    iss.append(("order", f"'{w}' unexpected ({b:.0f} bits) in “{sents[sid]['t'][:80]}”"))
        for sid, bs in per.items():  # dense: full prose sentences only (caps and legends are telegraphic on purpose)
            if len(bs) >= 7 and sents[sid]["field"] == "x":
                d = sum(bs) / len(bs)
                sents[sid]["bits"] = round(d, 2)
                dens.append(d)
        rows.append(dict(id=l["id"], card=ci, sub=l["sub"], title=l.get("title", ""), issues=iss, sents=sents,
                         seq=C.sequence(spec)))
    if dens:  # dense: sentence mean surprisal over mean + 2 sd of this scope
        mu = sum(dens) / len(dens)
        sd = (sum((d - mu) ** 2 for d in dens) / len(dens)) ** 0.5 or 1
        for r in rows:
            for s in r["sents"]:
                if s.get("bits", 0) > mu + 2.5 * sd:
                    r["issues"].append(("dense", f"hard to read in one pass ({s['bits']:.1f} bits/word vs {mu:.1f}): “{s['t'][:80]}”"))
    for r in rows:
        r["score"] = sum(W[k] for k, _ in r["issues"])
    if lt:
        lt.close()
    return sorted(rows, key=lambda r: -r["score"])


def report(rows, top, scope):
    d = os.path.join(C.HERE, "out", "fluency")
    os.makedirs(d, exist_ok=True)
    json.dump(rows, open(os.path.join(d, "report.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    from collections import Counter
    kinds = Counter(k for r in rows for k, _ in r["issues"])
    flagged = [r for r in rows if r["score"]]
    L = [f"# Fluency report: {scope}", "",
         f"{len(rows)} cards, {len(flagged)} flagged. Issues: " + ", ".join(f"{k} {n}" for k, n in kinds.most_common()),
         "", "Worst first. Each card shows its tap sequence (blank = what shows before the Fill opens).", ""]
    for r in flagged[:top]:
        L += [f"## {r['id']} card {r['card'] + 1} · score {r['score']} · {r['title']}", ""]
        L += [f"- **{k}**: {m}" for k, m in r["issues"]]
        L += ["", "<details><summary>tap sequence</summary>", ""] + [f"{i+1}. *{a}*: {t}" for i, (a, t) in enumerate(r["seq"])] + ["", "</details>", ""]
    p = os.path.join(d, "report.md")
    open(p, "w", encoding="utf-8").write("\n".join(L))
    print(f"{len(rows)} cards, {len(flagged)} flagged ({', '.join(f'{k} {n}' for k, n in kinds.most_common())}) -> {os.path.relpath(p, C.ROOT)}")


if __name__ == "__main__":
    a = sys.argv[1:]
    top = 40
    if "--top" in a:
        i = a.index("--top"); top = int(a[i + 1]); del a[i:i + 2]
    use_lt = "--no-lt" not in a
    a = [x for x in a if x != "--no-lt"]
    report(audit(C.pick(a), use_lt), top, " ".join(a) or "all")
