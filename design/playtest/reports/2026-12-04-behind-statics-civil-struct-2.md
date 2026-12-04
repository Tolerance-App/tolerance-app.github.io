# Playtest: Maya, behind in statics (behind-statics), civil-struct-2 (--done 1)
2026-12-04 · build b140
**Outcome:** finished the whole lesson "Trusses and triangles" (4 idea cards, demo, 5 questions, 60% accuracy). Did not quit, but the middle of the lesson came close to her quit rule.
**Numbers:** 49 actions, 41 screens, 911 words read (≈ 5 min at 180 wpm), 0 app errors

## Bugs (real, re-checked)
- None found. Possible cosmetic: wrong-answer button shows "The good part is above" with a half-filled red bar (shot10); the half fill looks like a progress/timer animation caught mid-way. On the next wrong answer the same button said "Wisdom loading…" and became "Continue" after about 2 s. Likely an intentional delay, but the button text reads as broken.

## Where they got stuck or confused  (most serious first)
- **Q2 (force in each member, 10 kN, 30°) and Q3 ("top chord typically in?")**: two misses in a row. Q2: she typed 20 (forgot the 2 in 2F sin 30°, or took F sin 30° = 10). Feedback was just the answer plus the one-line equation she had already seen on card 2; it did not say what she did wrong or why a 20 is too big. Q3: top chord of a bridge with load on the bottom chord. The lesson never taught chords or bridges, only a two-member apex truss, so she guessed Tension. Feedback "Like a beam, the top shortens and the bottom stretches" assumes she knows beam bending, which she doesn't yet. Feels stupid twice in a row with no real help, which is exactly her quit trigger. (high)
- **Card 2, Method of joints**: she waits for the click and gets an equation (2F sin 30° = 10) and no free-body diagram of the apex joint. She doesn't see where 2, sin 30° or "10 kN down" sit on the picture. "Both members in compression" is stated without explaining how she'd know the direction. This is her weak spot (FBDs, vectors) and the card skips it. (high)
- **Card 1 predict ("bends as well")**: her answer was right, but the card doesn't answer the thing she doesn't get, why a member carries only axial force (the pin assumption and "no load between joints"). The line "that's why trusses take their loads at the joints" is close but too quick. (medium)
- **Card 4, m = 2j − 3**: symbols first is good. But "3 of the 2j equations find the support reactions" with no picture of the triangle and then a one-row "j = 3, m = 3" check is thin. She got the later question right only by copying the formula. (medium)
- **Q4 (buckling)**: she picked "can buckle" because it sounds right; the explanation chips (Slender, buckling) are tappable but she wouldn't know to. Not taught earlier. (medium)
- **First question screen, tip bubble "Need to crunch numbers?"**: covers the top of the question text until "Got it" is tapped. She reads the question underneath, finds it cluttered. Then the "See something off?" flag tip lands on question 3 as a second popup. Two interruptions in the first minute. (low)
- **"Work it out" bar with a stray "7" / "10 kN 30 °"**: a dashed bar with numbers on the right; she doesn't know it is a hint or tool, and "Poke" is also unlabelled in purpose. (low)
- **Demo, "Shallow trusses carry big forces"**: this one worked for her (dragged angle to 10°: 28.8 kN). But the demo comes after the idea cards and nothing says what to try; the caption sits below the fold. (low)
- **Q5 ordering**: the numbered chip order is fine. She mixes up which end is "highest first" and checks the question twice. Fine once corrected. (low)

## Would they come back tomorrow?
Maybe. "The first card and the triangle picture were actually clear, and the demo was the first time the angle thing made sense. But I missed two questions that weren't really covered, and the app just told me the answer. If tomorrow's lesson is the same style with a proper joint diagram I'll try one more, but I won't switch from my class notes yet."

## What worked
- Short idea cards with one picture (square racks vs. triangle rigid) were the clearest moment of the lesson.
- Predict card with immediate feedback; symbols defined before the formula (card 4).
- The apex-load demo: seeing 10° give 28.8 kN made "shallow means big force" stick.
- Lesson-complete screen: calm, short, nothing pushy.
- Numeric entry keypad with unit shown, kN, and the answer card showing the working.

## Top 3 suggestions
1. Give the joint-balance card an actual free-body diagram of the apex (arrows, 30°, 10 kN) and put the two components on it. This is where she gets stuck on the exam.
2. Make feedback on a wrong numeric answer say what likely went wrong (e.g. "if you got 20, you used one member; there are two") or link to the card, and don't ask conceptual questions (top chord, buckling) on things the lesson never taught.
3. Reduce first-run tips on the very first question screen (calculator bubble then flag bubble), and make the "Work it out" bar clearer.

## Timeline
1. Cards opened on "An ideal truss...": reads, taps anywhere to continue. Fine.
2. Predict: "bends as well". Right. Thinks: ok, guessed but it makes sense.
3. Card 2: ΣF = 0 then "10 kN, 30°". Where is the picture? Reads the equation twice.
4. Card 3: square racks vs. triangle. Likes it.
5. Card 4: m = 2j − 3. Writes it down mentally.
6. Demo: slides angle to 10°, 28.8 kN. "Oh, that's why it matters."
7. Q1 members for 7 joints: copies formula, 11. Correct.
8. Q2: types 20. Wrong. Gets the answer but not why. A bit annoyed.
9. Q3 top chord: picks Tension, wrong. Thinks: we never covered this. Close to quitting; keeps going because only two more.
10. Q4 buckling: picks buckle, right, mostly a guess.
11. Q5 ordering: gets it, after fixing chip order.
12. Done: 60%, +30 XP, 1 day streak. Next up Column buckling. Stops here.
