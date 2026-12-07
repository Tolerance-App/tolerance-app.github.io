# Playtest: Marcus (adhd-skimmer), fresh, determination 10
2026-12-07 · build b184 · Pixel 7 412x915, text 100%
**Outcome:** finished lesson 1 (Spur gears and their parts) and stopped mid lesson 2 (Ratio, speed and torque, idea 5 of 5, action cap reached; he was still going).
**Numbers:** 88 actions, 62 screens, 2071 words read (about 7 min at 300 wpm, 5.2 min real), 0 app errors, friction 5

## Where each determination would have quit (from log)
| D | quits at |
|---|---|
| 1 | screen 22 (action 23): idea 4 of lesson 1, three more reveal taps in a row, no interaction |
| 2 | screen 62 (action 88): lesson 2 worked-example card, GIVEN dump of 5 values |
| 3-10 | stayed to the end of this run |

## Bugs (real, re-checked)
- None found. (Possible: the first tap-anywhere after a reveal is sometimes ignored. Seen on lesson 1 idea 1 and idea 5, and on lesson 2. A second tap or a short wait worked. Could be my 1 s timing or a debounce. Not confirmed.)

## Where they got stuck or confused (most serious first)
- **Lesson cards "Tap anywhere for the next piece"**: each idea is revealed in 2-5 taps (lesson 1 idea 3: symbols, then formula, then worked numbers, then summary; idea 4: three more). Nothing to do between taps, so he feels like he's grinding. Only the Predict cards and the demo give anything to tap. Idea 4 of lesson 1 would make a D1 persona quit. (medium)
- **Tap-anywhere being ignored** right after a reveal: he thinks it froze, taps again. (low-medium)
- **Symbols/GIVEN cards** ("FIRST, THE SYMBOLS" with i, Nin, Nout, n; "GIVEN Nin 18 ... Tin 9.0"): variable dumps with no action are what he skips or bails on. Lesson 2 opens with one. (medium)
- **Pick 3 courses**: about 30 courses in a long scroll; he just hit Continue because it was preselected. Fine for him, but the screen is a wall. (low)
- **Two coach overlays** ("Your day", "Start here") before the first lesson, both tap-to-continue. (low)
- **Tap-anywhere cards leave 70% of the screen empty** (one line of text at the top). Reads as unfinished. (low)
- **Wrong answers**: the "why" text was short and clear; no confusion there.

## Would they come back tomorrow?
Maybe. "The sliders and the gear demo were actually fun, and +50 XP and a streak is a quick win. But half the time I'm just tapping to reveal text I could have read in one go. If the next lesson opens with another symbols list, I'll drift off."

## What worked
- Nozzle pre-question: shapes and sliders give something to poke within seconds of the answer.
- Predict cards: instant coloured right/wrong plus a one-line why.
- Gear demo: live redraw of meshing gears on the teeth slider.
- Numeric questions had clear feedback. The common slips (85 and 120) were named in the why.
- Lesson complete screen: XP, streak and daily goal were readable in about 2 seconds.
- Lesson 1 took 3:07 and wasn't long.

## Top 3 suggestions
1. Merge reveal steps: show symbol + formula + example in one tap, or let the symbols list appear all at once.
2. Put an interaction (predict, drag, tap-the-part) in every idea, not only some. Lesson 2's symbols and GIVEN cards are the worst.
3. Make tap-anywhere reliably respond (with a visible tick or dot change), and use the empty lower screen for the visual.

## Timeline
1. Role screen: tapped Engineering student, Continue.
2. Pick 3 courses: long list, preselected, Continue.
3. Nozzle pre-question: guessed wrong. Played with shape and sliders (fun).
4. Home: two overlays, tapped through to lesson 1.
5. Lesson 1 ideas 1-5: tap-tap-tap. Predict card wrong. Symbols and addendum cards slow.
6. Gear demo: slid the teeth count. Liked it.
7. Questions: 3 of 7 wrong or missed (71%). Lesson complete: +50 XP, 1-day streak.
8. Lesson 2 ideas 1-5: symbols dump, predict wrong, idler card, worked example. Stopped at action cap.
