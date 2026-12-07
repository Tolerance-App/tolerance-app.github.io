# Overnight plan (2026-12-06 → 12-07 morning)

Manager: the "Test out freeze" session (Opus, worktree `overnight-testout`). Workers: Sonnet sessions, each in its
own worktree, at most **2 running at once** to stay inside the Max 5-hour window (resets ~03:30 and ~08:30 MT).
Seth is asleep and pre-approved everything below. Each worker ships its own build when checks pass (sanity,
`check.py eval FB.ver`, devices, progress_test when it touches saving, demos for demo work), rebasing on
`origin/main` and taking the next free `vNN` number at push time.

## Seth's answers (asked up front)
- Ship: push each piece when its checks pass.
- Untangle: audit + safe cleanups only, in new layers or tools; no collapsing of old layers in `index.html`.
- Uncommitted files in the main checkout (app/, ios.yml, FLAGS_PLAN, STORE_LISTING, build_app.py): another session's
  work; leave them. "Loose ends" = chats left hanging on a question: finish them (guess his decision).
- Demos: keep each demo's idea, restyle freely; slider haptics on by default (very light); before/after 2× shots in
  `design/demos-overnight/`.
- Pace: low and slow on efficient models; keep going after a usage reset.

## Phases (Status lines updated as they finish)
0. **b233 Test out freeze** — Status: done, shipped.
1. **Loose ends** (Sonnet `loose-ends`): sessions ending on a question to Seth + `C:\Users\sethi\code\loose-ends\FOCUS.md`
   "Claude next". Answer the question with his likely decision and resume, or fix it directly. Status: done — b234–b237, b239, b240; `docs/LOOSE_ENDS_OVERNIGHT.md`.
2. **Untangle audit** (Sonnet `untangle`): `docs/UNTANGLE.md` report (wrap chains, dead code, slow paths, branches/
   worktrees), plus low-risk fixes. Status: done — b238; `docs/UNTANGLE.md`.
3. **Feel lab** (Sonnet `feel-lab`): research haptics/motion quality, build `tools/feel.py` (measures menu close
   timing, scroll smoothness, frame drops, haptic call patterns), add light slider haptics. Status: done — b242; `docs/FEEL.md`, `tools/feel.py`.
4. **Demo upgrades** (Sonnet `demos`): worst ~10 demos by an objective score, restyled, before/after shots. Status: done — 16 demos in b241, b243–b245; `design/demos-overnight/`.
5. **Mock testers** (after 1–4): many personas with varied traits, structured JSONL results in
   `design/playtest/overnight/`, quality analysis, fixes, rerun of checks. Status: done — round 1 on b245 → fixes b246 → rerun → fixes b247; `COMPARISON.md`, `CLUSTERS*.md`.
