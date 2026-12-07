# Playtest: Maya (behind-statics), civil-struct-2 --done 1, determination 10
2026-12-07 · build b184 · Galaxy A03 360x760, text 100%
**Outcome:** finished Trusses and triangles, then Column buckling (both lessons complete, 60% and 100% accuracy)
**Numbers:** 90 actions, 69 screens, 1821 words read (about 10 min at 180 wpm), 0 app errors, friction 8

## Where each determination would have quit (from log)
| D | quits at |
|---|---|
| 1 | screen 29 (truss lesson) -- second wrong answer in a row, the buckling why was one line |
| 2 | screen 30 -- ordering chips start below the fold on the small phone |
| 3 | screen 43 (buckling) -- tap-anywhere stalls on a fill blank with no hint |
| 4 | screen 56 -- 987000 accepted as right for a kN question |
| 5-10 | stayed to the end of this run |

## Bugs (real, re-checked)
- Fill question "What is Pcr, in kN?" (Column buckling): typing 987000 (that is N) was marked "Exactly right". Field read "987000" and the feedback said "= 987 kN". Only reproduced once; the grader appears to accept a x1000 unit slip, which teaches the wrong habit.
- "Work it out" strip on that question shows "200 GPa | 8 | 10 | 4 m": the exponent of 8x10^6 mm^4 is split into a separate item, so I reads as 8 and 10 (and the unit mm^4 is missing). Screen-reader/text read is "200 GPa8104 m".
- Column buckling demo chart: y-axis title "buckling load (kN)" overlaps the column drawing, tick labels print "10^3 / 10^4" as raw carets. The K slider sits under the Start questions button until scrolled. Low.

## Where they got stuck or confused  (most serious first)
- **Two chord/buckling MCs in a row ("top chord typically in?", "why compression members thicker")**: she had not been taught either; she guessed Tension and "larger forces", both wrong, and the whys are one line ("Like a beam, the top shortens..."). Two wrong in a row with thin help is exactly her quit rule. Buckling is only taught in the next lesson. (high)
- **Method of joints card**: formula and 2F sin 30 = 10 kN with no free-body diagram, no pin drawn. She is shaky on FBDs and wants the picture that shows where 30 degrees and the two forces come from. (medium)
- **Column buckling card 1**: four new symbols (E, I, K, L) and the Euler formula before any picture; second moment of area is from another course. Feels unrelated to statics. (medium)
- **987000 accepted as right**: she can no longer trust whether units matter, her known weak spot. (medium)
- **Ordering questions on 360x760**: the options start below the fold; had to scroll before she could place anything. (low-medium)
- **Fill blanks in cards ("shorter", "halves")**: tap-anywhere stops advancing until the dashed blank is tapped; no hint. (low-medium)

## Would they come back tomorrow?
Maybe. "The slider showing flatter trusses get bigger forces finally made the 2F sin30 line make sense, and the K pictures were great. But I got two questions in a row on stuff nobody taught me, and buckling isn't even on my exam. Show me joints and sections problems like my midterm and I'll be back."

## What worked
- Predict-then-reveal questions (load between joints, 2x length) with a clear why; got them right and felt earned.
- Square-vs-triangle rigidity drawing and K = 1 / 0.5 / 2 shape drawing: click moments.
- Slider demos tied directly to the next ordering question.
- Lesson-end screen is calm and clear; "Next up" leads straight on.

## Top 3 suggestions
1. Teach before testing: add a card on chords / which members are in compression, or move the chord and "why thicker" questions after buckling content, and give whys that explain rather than reference other topics.
2. Add a free-body diagram of the apex joint to the method-of-joints card (angle, F, F, 10 kN) and a joint-by-joint example on a real truss, closer to statics exam problems.
3. Fix fill grading to reject x1000 unit slips (or say "that is N, convert"), fix the Work it out strip exponent display, and make ordering chips visible without scrolling on 760 px screens.

## Timeline
1. Trusses card 1: read definition, tapped through; predict question (bends as well) right, why clear.
2. Method of joints: no picture, mild confusion; example 10 kN.
3. Rigid triangle drawing: clicked. Symbols card with m = 2j - 3 and a fill blank (tapped blank).
4. Slider demo: loved it. Fill 11 right, 10 kN right.
5. Chord MC wrong (Tension), "thicker" MC wrong (larger forces): frustrated.
6. Ordering by angle right after scrolling; lesson complete 60%.
7. Column buckling: symbol wall, K shapes picture, predict 2x length right, weak axis card, demo.
8. Pcr fill: typed N value, accepted; K questions and I-beam MC right; ordering right; 100%.
