# design/playtest/

AI persona playtests (dev only). A `playtester` agent plays the real app as one persona, headless at 390 × 844 with
mock Firebase and a fresh empty profile, and writes a report of where that person got stuck, confused or bored, or
would quit. Good for spotting friction before testers do; not a substitute for real testers (`fb/{uid}`): AI personas
are more patient and more knowledgeable than real people, so treat "would quit" as a lower bound.

- `personas/`: one file per persona (background, what they know, reading speed, patience, how they answer, default start).
  Starts are mixed on purpose: some fresh installs, some returning users, some dropped into a lesson that suits them.
- `reports/`: one report per run, `<date>-<persona>-<start>.md`.

**Determination sweep:** each persona also gets a determination D (1-10): how much friction they swallow before
quitting (2 x D points; the tester logs friction per screen with `playtest.py <run> feel`). Run each persona at D 10 so
they get deep into the app; `log` then shows where every lower level would have quit. Re-run a few at low D to check
that prediction. Each persona has a **Device** line (phone, text scale) so the set covers small, large and budget phones.

**Run:** in a Claude chat, "playtest commuter", "playtest Maya on mat-basics-1", or "playtest all" (one playtester
agent per persona, in parallel). Afterwards ask Claude to summarize the reports into what to fix.

**Driver by hand:** `python tools/playtest.py start me --fresh`, then `python tools/playtest.py me see | tap N | …`
(full list at the top of `tools/playtest.py`). Sessions stop after 30 idle minutes; output goes to `tools/playtest_out/`.
