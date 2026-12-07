# Perceived progress ("almost done" for longer) — plan, 2026-12-07 · ✅ built in v262

## Seth's ask
"Make your user think they are almost done for more time than they are really there."

## What the bar did before (b261)
- Cards: `head((ci+1)/tot*100)` (IX `cardScreen`), linear, never reaches 100.
- Questions: `qProgress()` = `SS.i/SS.qs.length`, linear, **restarts at 0** when the questions begin.
  So a lesson's bar went 0 → ~80 % over the cards, then dropped back to 0. That reset is the opposite of
  "almost done".

## The change (v262, one layer, display only)
1. **One continuous lesson bar.** Cards and questions are steps on one bar:
   raw = (steps done) / (cards + demo + questions). No reset when questions start.
2. **Front-loaded curve.** Shown width = 1 − (1 − raw)^k with k = 1.6 (`PP262.k`; 1 = old linear look).
   - Monotonic: never moves backward; 0 → 0 and only the finished lesson is 100.
   - Steps are counted as (done+1)/(total+1), so the first card already shows a sliver (endowed progress).
   - Measured on `mech-gear-1` (8 cards + demo + 7 questions, 16 screens): first card 9 %, last card 64 %, first
     question 76 % (was 0 %), last question 99 % (was 86 %). The bar reads ≥ 75 % on 7 of 16 screens (was 3).
3. Review / practice sessions get the same curve on their question bar. **Placement is untouched** (its
   "never moves backward" bar has its own logic).
4. Screen readers keep the honest number: `aria-valuenow` = raw %, only the drawn width is curved.

## Not changed (safety)
No `st` fields, no saving, no question keys, no timing, no extra screens. Calm rule holds: nothing fake waits,
nothing pressures; the bar just fills sooner. Done by a `bare` wrapper that edits the bar after render.

## Checks
`check.py eval` (FB.ver + bar widths through a lesson), `check.py lessons` on a sample, `sanity.py`, `devices.py`.
