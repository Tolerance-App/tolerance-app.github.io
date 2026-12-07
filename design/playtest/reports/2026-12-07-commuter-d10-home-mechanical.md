# Playtest: 5-minute commuter (commuter), home-mechanical --done 4, determination 10
2026-12-07 · build b184 · iPhone 13 mini 375x812, text 100%
**Outcome:** finished two lessons (Fasteners and keys, Fits and gears) from Home; both inside the 5-minute budget (2:58 and 1:07 in-app)
**Numbers:** 64 actions, 45 screens, 1413 words read (about 5.7 min at 250 wpm, ~3.4 real min), 0 app errors, friction 7

## Where each determination would have quit (from log)
| D | quits at |
|---|---|
| 1 | screen 9 (action 12) -- card 2 of Fasteners: no tap hint, bottom tap ignored twice |
| 2 | screen 29 (action 44) -- Fits and gears card 1: fill-word card ignored the bottom tap again |
| 3 | screen 41 (action 58) -- cryptic "Work it out" strip in a Fits and gears question |
| 4-10 | stayed to the end |

## Bugs (real, re-checked)
- Lesson cards with a blank/fill word ("domed" in Fasteners card 2, "smaller" in Fits card 1): after the new line appears, a tap at the bottom empty spot (188,731) is ignored once. It reproduced on two cards (not on the card with no blank). A tap mid-screen (188,500) worked. No "Tap anywhere" hint is shown on these lines, so it reads as a dead screen. Possibly a timing or animation gate. Not an APP ERRORS line.

## Where they got stuck or confused  (most serious first)
- **Fill-word cards (Fasteners "domed", Fits "smaller")**: tapped the bottom, nothing happened, no hint. Tapping the highlighted word also did nothing visible. One thumb on a bus, he would think the app froze. (medium-high)
- **Fits and gears "idea 2 of 2"**: card jumps from shaft fits straight to a symbol table (N, r, omega, T) and gear ratio with no bridge; the "fits" topic never comes back in the cards. Lesson title and content mismatch. (medium)
- **"Work it out" strip on questions**: shows "1 | 20 | 1200 rpm | 2", looks like garbage to a skimmer. (low-medium)
- **Predict question after answering**: no cue what to tap next; he guessed tap-anywhere. (low)
- **Wrong-answer "why"** (countersink) is a long paragraph; skimmed. (low)

## Would they come back tomorrow?
Yes. "Two lessons in under 5 minutes and the streak card is satisfying. The couple of dead taps were annoying but I got through it. Next up is shown so I don't have to think."

## What worked
- Home "Today's lesson" with one big Learn it now button; no setup.
- Lesson complete card: XP, accuracy, time, streak, daily goal, "Next up ... Start" in one screen.
- Short lessons (2 and 1 min), clear picture questions, auto-check on match, numeric keypad for fill.
- One-time tip bubbles were dismissable and didn't block.

## Top 3 suggestions
1. Make a tap anywhere advance reliably on fill-word cards, and show the "Tap anywhere" hint (or make the blank tappable with a visible response).
2. Add a bridging line or split "Fits and gears" so the second card matches the title and the quiz.
3. Label the "Work it out" strip's contents (e.g. "Given: N1 = 20, 1200 rpm, N2 = 60") or hide the raw values.

## Timeline
1. Home: Learn it now (clear).
2. Fasteners card 1: tap through, predict question, answered right.
3. Card 2: tapped bottom twice, dead; tapped mid-screen, worked (friction).
4. Card 3 and shear-stress demo: skipped sliders, Start questions.
5. Four questions: got countersink wrong (misread), long why; match auto-finished.
6. Lesson complete: delight; Start next.
7. Fits and gears: dead tap again; symbol table jump; predict right.
8. Questions: fit type, gear ratio, typed 600; Finish. Done.
