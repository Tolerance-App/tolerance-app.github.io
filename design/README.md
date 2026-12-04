# design/

Dev-only design references (not loaded by the app).

- `mockups/`: the approved mockups from Seth's design canvas (2026-12-04), as static HTML at 390×844. Home B (picked),
  Home A (`Main.html`, set aside), Question after Check, Wrong answer, Paywall. The UI judge renders and scores them
  next to the real screens. Copied from the canvas with its runtime line removed; the canvas stays the source.
- `taste/`: Seth's taste. `rules.md` (picks with dates and why), `like/` + `dislike/` screenshots with a line each in
  `notes.md`, `reviews/` (one taste review per judge run that Seth sees).

Run the judge: `python tools/ui_judge.py` (see the top of that file). Output goes to `tools/ui_judge_out/` (ignored).
After a run, ask Claude for the taste review: it compares the shots with `taste/` and the numbers.
