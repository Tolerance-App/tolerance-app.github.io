# Playtest: Tom (working-engineer), home-ml (--home "Machine learning"), determination 10
2026-12-07 · build b184 · Pixel 8 Pro 448x998, text 100%
**Outcome:** finished two lessons (Fitting a line, Gradient descent), 100% accuracy on both
**Numbers:** 90 actions, 77 screens, 2015 words read (~8 min at 250 wpm), 0 app errors, friction 3 (net; 5 annoyances, 2 delights)

## Where each determination would have quit (from log)
| D | quits at |
|---|---|
| 1 | screen 64 (action 73): Gradient descent first question repeats the card's worked example |
| 2-10 | stayed to the end of this run |

## Bugs (real, re-checked)
- None found. Spot-checked numbers all correct: LS fit w 1.97 / b 1.09 / MSE 0.0182, 10/3 = 3.33, GD steps 0.6 -> 1.08, 2.68 after 10 steps at eta 0.1.

## Where they got stuck or confused
- **Gradient descent Q1 "w after two steps?"**: identical to the worked example on the last card (1.08). No new thinking, feels like padding. (medium)
- **"Poke" / "Work it out 0.5410" tabs above each question**: unexplained, and the number looks like a stray value. Tom ignored them. (medium)
- **Fitting a line Q "error of 10 vs 1 contribution"**: repeats the in-card PREDICT (-1 to -10 gives 100x). Redundant. (low)
- **Gradient descent PREDICT**: "what happens to the next overshoots on this bowl?" is ungrammatical. (low)
- **Gradient descent PREDICT, "ends farther away"**: it gives away the answer (diverging). (low)
- "Builds on the previous question" tag on Q: unclear purpose. Demo shrink factor shows "-0.6" with a hyphen where text elsewhere uses a true minus. (low)

## Would they come back tomorrow?
Maybe, leaning yes. The cards were short, the math was right and the demos were good, so it didn't feel like a kids' app. I'd want to skip the questions that restate what I just read.

## What worked
- Tap-to-reveal cards are short, no basics padding, and the units and notation are tidy.
- Both demos (fit a line by hand, learning-rate convergence) are accurate and useful. The "best possible" MSE readout is a nice touch.
- Worked solutions in "why" explain the common error (average first, then square).
- Lesson complete is quick (about 2 min per lesson) and the XP numbers add up (90/30).
- No unrevealed Fill words appeared in these lessons, so the [____] behaviour was not exercised.

## Top 3 suggestions
1. Make the first question after a worked example a new case (change the numbers), not the worked example.
2. Explain or hide the Poke / Work it out tabs, and don't show a bare number on the tab.
3. Dedupe PREDICT cards and the matching questions; fix the "next overshoots" grammar.

## Timeline
1. Home: "Fitting a line" lesson card, tapped Learn it now.
2. Four idea cards via tap-anywhere; the first Continue was clear. Answered the PREDICT correctly (100x).
3. Fit-by-hand demo: moved sliders to w 1.95, MSE fell 3.16 to 0.74. Liked it.
4. Five questions (number, mc, mc, order, fill MSE 3.33), all right. Confused by "Poke" tab.
5. Lesson complete: +60 XP, daily goal 90/30. Tapped Start on the next lesson.
6. Gradient descent: cards, PREDICT (bigger), worked example with correct numbers.
7. Demo: eta slider, correct 2.68. Questions: first one repeated the card (annoyed), then three fine; finished with 100%.
