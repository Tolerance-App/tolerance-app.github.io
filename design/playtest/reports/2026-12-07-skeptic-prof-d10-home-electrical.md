# Playtest: Dr. Adeyemi (skeptic-prof), home-electrical, determination 10
2026-12-07 · build b184 · iPad mini 744x1133, text 100%
**Outcome:** finished Home plus two lessons (Symbols and diodes; Series, parallel, floating pins). Did not quit.
**Numbers:** 53 actions, 39 screens, 1183 words read (about 5 min at 250 wpm), 0 app errors, friction 2 (running total after delights; peak 4)

## Where each determination would have quit (from log)
| D | quits at |
|---|---|
| 1 | screen 13 (action 14), diode I-V demo: banner says "forward: starting to conduct, 2.51 uA" but Status box says "Blocking" |
| 2-10 | stayed to the end of this run |

## Bugs (real, re-checked)
- Diode I-V demo at 0.5 V: the orange banner says "forward: starting to conduct, 2.51 µA" while the Status box says "Blocking" (current box reads 0.0025 mA). Two labels disagree on the same screen. (Slide the voltage to 0.5; re-checked, same result.)
- Lesson complete, first lesson: "Factor of safety: comfortable." appears in monospace under the title. It reads as leftover mechanical jargon in an EE diode lesson. It did not appear after the second lesson.
- Lesson complete shows "Daily goal met" as both the bar caption and a bonus row, and the XP bar reads "70 / 30" then "95 / 30". Probably intentional, but odd.
- Not a defect: tapping the dimmed area above the calculator sheet closes it. It is not obvious.

## Where they got stuck or confused  (most serious first)
- **Diode demo, 0.5 V, "Blocking" vs "starting to conduct"**: she checks every label. A professor sees an internal contradiction in the one demo meant to teach the forward-bias threshold. It also does not match the card text, which says "barely conducts until about 0.6 V". (medium)
- **Card "Forward: anode more positive than cathode / conducts"**: the row omits the roughly 0.6-0.7 V threshold. The 0.7 V line comes one line later, and "current flows" is unqualified on this card (the question wording later says "conventional current"). She would teach it more carefully, but it is not wrong. (low to medium)
- **iPad mini layout**: the app is a phone-width column with about 75% of the screen empty on the cards. The text is small on a tablet. (low, a persona opinion)
- **"Work it out" chip**: it looks like a label but opens a full-screen calculator over the question. My digit taps went into the calculator, and I had to find that tapping the dark scrim closes it. (low to medium)
- **First-card interactions**: "tap anywhere" screens and the grey "one way" Fill blank show no text change in the tool output, so I needed a screenshot to confirm them. A real user sees the change. (low)
- **Lesson 2 bundles two unrelated topics** (series/parallel and floating pins). The title is fine, but it reads like topic stuffing. "Picks up stray charge" is loose. (low)
- Odd labels: "Poke" button on every question, and "Skip (beta)". (low)

## Would they come back tomorrow?
Maybe. "The numbers I checked were right, and the questions test whether you understand series and parallel and pull-ups, not trivia. The demo label contradiction and the stray 'Factor of safety' line make me hesitate to put it on a syllabus before it is cleaned up. I would try a few more units, especially the later circuits ones, before recommending it."

## What worked
- Every number I checked is correct: 5.0-0.7=4.3 V, 1k||4k=800 Ω, 100||100+50=100 Ω, 54.5 mA split 32.7/21.8 mA, and the diode curve at 60 mV per decade.
- The question explanations address the distractors: "Adding gives 5.7 V... 5.0 V forgets the diode's drop".
- The resistor question's explanation says "US-style" and notes the zigzag convention.
- The question wording says "Conventional current" and the demo states "electrons drift - to +, current + to -".
- The Predict step on the parallel card makes the student commit first. The question set is short, with 3 questions and a "Last one" marker.

## Top 3 suggestions
1. Fix the diode demo status so it follows the banner (for example "Barely conducting" from 0.4 to 0.6 V). Make "Blocking" appear only for reverse bias or negligible current.
2. Remove or EE-ify "Factor of safety: comfortable" on non-mechanical results screens. Add the threshold (about 0.6 V) to the "Forward: conducts" row.
3. Make "Work it out" look like a button, and use the wider iPad screen (larger text or a two-column card) instead of a narrow phone strip.

## Timeline
1. Home: "Today's lesson: Symbols and diodes", tapped Learn it now.
2. Cards: resistor, diode, one-way blank, forward/reverse table, 0.7 V line. Logged the missing threshold in the Forward row.
3. Schematic card, supply to resistor to LED to ground.
4. I-V demo: numbers consistent, but found the 0.5 V banner and status contradiction.
5. Q1 resistor symbol, Q2 diode direction, Q3 5.0-0.7=4.3. I opened the calculator by accident, then closed it by tapping the dark scrim.
6. Results: "Factor of safety: comfortable" looked out of place.
7. Lesson 2: series/parallel cards and Predict (800 Ω), pull-up/pull-down card, circuit demo verified by hand.
8. Questions: 100 Ω and the pull-up. Finished. Next up: LEDs and filters.
