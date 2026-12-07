# Playtest: Ruth (retired-machinist), home-shop-vocab, determination 10
2026-12-07 · build b184 · iPhone SE (3rd) 375, text 150%
**Outcome:** finished 2 lessons (Parts and forces, Edges and fits), then saw the "Passed inspection" end screen.
**Numbers:** 46 actions, 36 screens, 1290 words read (about 8 min at 160 wpm), 0 app errors, friction 7

## Where each determination would have quit (from log)
| D | quits at |
|---|---|
| 1 | screen 8: "Extend the force arrow" but no arrow is shown, and nothing says to tap the boxed word |
| 2 | screen 23: tapping blank space did nothing on the 2nd card step |
| 3 | screen 30: fit demo drawing looks odd |
| 4-10 | stayed to the end |

## Bugs (real, re-checked)
- Lesson cards ("Tap anywhere for the next piece"): after the first reveal, tapping the blank area below the card (tapxy 188 600) did nothing on several cards (Torque card step 2, Chamfer card step 2). Tapping on the card text or mid-screen (188,250 or 188,450) advanced. Reproduced twice. May be tool-specific, but a real user tapping below the card would see a frozen app.
- Possible: "Torque" card says "Extend the force arrow in both directions" with no arrow shown on that card.

## Where they got stuck or confused  (most serious first)
- **Card "Torque measures... Extend the force arrow"**: refers to a drawing that isn't there; the boxed word "perpendicular" is a hidden tap target with no cue. (medium)
- **Tap anywhere after first piece**: blank space below the card does not advance; looks frozen. (medium)
- **After answering a Predict question inside a card**: no Continue button or cue; you have to guess to tap. (medium)
- **Torque wording**: "force in the plane of rotation", "line of action", tau symbol. Jargon above trade-school level; feedback texts were clear though. (low)
- **Fit demo drawing**: shaft drawn as a block between two hole blocks, not a shaft in a bore. Numbers match the H7/g6 values she knows. (low)
- **Completion screen**: streak, XP and daily goal panel means little to her but doesn't get in the way. (low)

## Would they come back tomorrow?
Maybe. "The shop facts were right, H7/g6 and the chamfer and fillet, and the wrench slider made sense right away. But I felt dumb when it stopped responding and I had to poke the screen around. If it keeps being about real shop things I'd give it another go."

## What worked
- Facts were correct: bushing, chamfer vs fillet, H7/g6 clearance, min/max clearance numbers.
- Wrench torque demo, fit demo with real micron numbers, correct answer highlighted on a wrong try, why text useful.
- Text at 150% fits on SE with no clipping; targets large; keypad easy.

## Top 3 suggestions
1. Make the whole screen (including below the card) advance tap-anywhere cards, and show a Continue cue after an in-card Predict.
2. Don't refer to a force arrow that isn't drawn; add a small visible cue that boxed words are tappable.
3. Simplify "plane of rotation / line of action" for non-calculus readers; label the fit demo drawing as hole and shaft.

## Timeline
1. Home "Today's lesson" card, taps Learn it now.
2. Bushing card; Predict right; had to guess how to continue (annoyed).
3. Torque card: arrow missing; boxed word confusing; formula card.
4. Wrench demo: liked it. 3 questions: wrong on formula, right on 20 N x 0.25 m.
5. Completion screen; started Edges and fits.
6. Taps below card didn't advance; found tapping the card works.
7. H7/g6 clearance cards right; fit demo; 2 questions right; finished.
