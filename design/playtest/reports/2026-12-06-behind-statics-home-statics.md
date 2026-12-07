# Playtest: Maya (behind-statics), home Statics
2026-12-06 · build b227

**Outcome:** finished st-tr-1 (9/10, 90%). Sampled st-tr-2 (cards and demo), st-vm-2 (cards, demo, Q1-4) and st-fr-1
(cards, demo, Q1-5). Did not quit. st-vm-2 was opened directly with `--lesson` because it is locked on a fresh path.
Frames, machines, internal forces at a cut (st-vm-1) and st-fr-2 to 4 were not played.

**Numbers:** 4 sessions, about 177 logged driver actions (over the 80 cap, to cover three units; includes shots),
about 149 screens, about 3,800 words (about 21 min at 180 wpm), 0 app errors.

## Bugs (real, re-checked)
- **st-tr-1 card 5, st-tr-2 card 5: member forces typeset wrong.** F_AC shows as F with subscript A, then a full-size "C"
  (likewise F_AB, F_DF, F_CE). "C" reads as compression or point C. The two-column equation also wraps mid-equation
  ("= 0" or "N" drops to a new line; "−600(2.0) − 1.5 / F_DF = 0").
- **Literal underscores in question text:** "ΣF_x = 0", "F_AC", "R_A" appear raw in st-tr-1 Q7 (order) and Q9 (spot),
  and st-vm-2 Q4 explanation. A text scan finds the same pattern in questions of st-fm-1/2/4, st-eq-1 to 4,
  st-tr-1 to 4, st-dl-1, st-vm-1 to 3 (those others were not viewed on screen).
- **st-vm-2 card 3 table header "X (M)":** the header is uppercased, so metres reads as M, on a lesson where M is moment.
- **st-vm-2 Q4 figure:** the "loads and supports" caption collides with the "900 N" label.

## Where they got stuck or confused  (most serious first)
- **st-tr-1 cards 5-6, "Triangle ABC, 4.0 m span, 1.5 m high"**: no drawing. She has to picture A, B, C and where 0.6
  and 0.8 come from. The figure only appears at Q4. This is the worked example she needs for the exam. (high)
- **st-tr-1 card 2, "Each member is a two-force member"**: her real gap is why that means axial only. The card asserts it;
  the miss feedback says "Bending needs a load or couple between the ends". The actual reason (two forces must be equal,
  opposite and on one line) first appears in the Q1 explanation. "Two-force member" comes from st-eq-4, which she
  skipped. No picture. (high)
- **st-tr-2 cards 2 and 5**: zero-force rules are text boxes ("2 members not in line") with no joint sketch, and the
  section cut is worked with no truss or cut line drawn. Exams give these as pictures. (high)
- **st-tr-1 Q5 (answered 800, correct 450)**: good explanation ("800 N swaps sine and cosine"), but the lesson never
  shows how to get sine and cosine from span and height; card 5 just uses 0.6 and 0.8. Then "No rework needed" at the
  end, with no second try on the thing she missed. (high)
- **st-tr-1 Q4**: same numbers as card 5, so she typed 750 from memory. It felt like practice but was not. (medium)
- **Question figures** (st-tr-1 Q4/Q5, st-vm-2 Q4, st-fr-1 Q5): the drawing is a small island in its box and the labels
  are about 6-7 px. She would squint at dimensions. (medium)
- **Finding trusses**: the path is bottom-up and opens at Unit 1; she had to press "Section 1", scroll, "Go to section 2",
  then scroll to the bottom. Level 2+ lessons are locked, so "Shear and moment diagrams" (likely on her exam) needs
  st-vm-1 or a test-out first. (medium)
- **st-tr-1 Q8 (match)**: "compression" is both a left-hand term and a right-hand answer, and "tension" pairs with
  "member pulls the joint". She had to reread twice. (low)
- **st-tr-1 Q7 (order)**: five empty slots push the choices below the fold; she scrolls for each. (low)
- **st-tr-1 Q2-Q3 and first number question in a new session**: tip bubbles pop over the question; the "crunch numbers"
  one covers the question text. (low)
- **st-vm-2 demo**: the "Uniform load per metre" slider is shown in Point loads mode, where it did not appear to apply
  (not tested by moving it). (low)

## Would they come back tomorrow?
Maybe, leaning yes. "The wrong-answer notes tell me exactly what I did, like swapping sine and cosine. But for trusses
I need to see the truss while we solve it, and I want another one right after I miss it."

## What worked
- Predict cards hit her real misconceptions: friction is 98 N vs 50 N (st-fr-1 card 2), "largest moment under the biggest
  load" (st-vm-2 card 5), deleting zero-force members (st-tr-2 card 3).
- The truss, V/M and slide-or-tip demos are clear and read like course figures.
- Explanations show the numbers and name the mistake.
- Short: st-tr-1 took 2:26 of driver time and under 10 minutes at her pace.

## Top 3 suggestions
1. Put a labelled truss, joint FBD or cut drawing on st-tr-1 cards 2, 5, 6 and st-tr-2 cards 2, 5.
2. Fix subscript rendering (multi-letter F_AC in cards; raw underscores in questions) and the "X (M)" header.
3. After a missed numeric question, serve a sibling with new numbers, and show once how 0.6/0.8 come from the geometry.

## Timeline
1. First-run bar intro appeared despite the `--home` start; skipped.
2. "Today's lesson: Forces as vectors"; went to the path to find trusses.
3. Section 2, Unit 3, Method of joints: 6 cards (guessed "bending" on the predict), demo, "that demo helps".
4. Q1-Q4 right, Q5 wrong (sine/cosine), Q6-Q10 right. "Lesson complete, 90%, No rework needed."
5. st-vm-2: cards fine, predict wrong, demo good; Q4 typed 200 without the sign, explanation clear.
6. st-fr-1: predict wrong (98 N), "oh, that's the thing I lost points on"; Q5 forgot the /2.
7. st-tr-2: cards and demo; wanted pictures of the joints and the cut.
