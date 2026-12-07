# Playtest: Dana (career-changer), fresh, determination 10
2026-12-07 · build b184 · iPhone SE (3rd) 375, text 135%
**Outcome:** finished first-run screens, one full lesson (Mechanical > Gears > Spur gears and their parts) and the first 3 cards of lesson 2. Stopped there (goal met).
**Numbers:** 74 actions, 53 screens, 1,890 words read (about 9.5 min at 200 wpm), 0 app errors, friction 2 (final, after wins offset it; peak 5)

## Where each determination would have quit (from log)
| D | quits at |
|---|---|
| 1 | screen 4, "One question before you start": wrong on the first question, jargon wall (Mach, gamma, kPa, isentropic) plus a dense demo |
| 2 | screen 7, first lesson card: "Tap anywhere" did nothing twice, the grey blank must be tapped |
| 3-10 | stayed to the end of the run |

## Bugs (real, re-checked)
- None found. (Lesson-complete shows "95 / 30 XP" for the daily goal; looks odd but is probably intended overflow.)
- Feedback text reads "Right. Right: at the point where they touch..." (doubled word) on the Predict card.

## Where they got stuck or confused  (most serious first)
- **"One question before you start" (rocket nozzle)**: first real content for an anxious, rusty beginner. The picture and the "river that widens" option made her guess "slows down"; that is wrong. The answer text then uses Mach 1, Mach 3.2, isentropic, gamma, chamber pressure, kPa, plus a demo with four mode buttons and three sliders. Feels like the app is for 19-year-olds who know the subject. It also fires before she has chosen anything. (high)
- **First lesson card, "A gear is a wheel with [blank]."**: footer says "Tap anywhere for the next piece" but tapping does nothing until the grey blank (teeth) is tapped. Two dead taps. The same pattern repeats (Pinion, constant, torque, slower): the blanks need a tap and then tap-anywhere works. The hint is wrong or incomplete. (high)
- **Pinion card**: tapping the term opens a definition; another tap dismisses it, then tap-anywhere needed. Three taps for one idea; unclear which one advances. (medium)
- **"Pick 3 courses"**: 28 courses in a long list, with three pre-ticked suggestions (Mechanical, Physics 1 algebra, Calculus I). Dana would not know whether to change them; Calculus I for someone with rusty algebra is intimidating. It then dropped her into Mechanical, not Engineering Basics (the "Start here" course). (medium)
- **Last question (centre distance)**: formula a = (d1 + d2)/2 was never taught in the cards, so a careful beginner guesses. The explanation was good (named the 120 slip), so it only annoyed. (low)
- **Subscript symbols (N_out / N_in, i, n)**: new notation after 15 years; each is defined in plain words, so tolerable. (low)

## Would they come back tomorrow?
Maybe, leaning yes. "The gear lesson was the first time I felt I could actually do this: I worked out 80 mm and 85 mm myself, and it only took 3 minutes. But that rocket question at the start made me feel I was in the wrong place, and I don't want to hit that again."

## What worked
- Predict card with an everyday-sense question and a plain "why".
- Worked numeric examples (m = 2 mm, N = 20, d = 40 mm) read like a spreadsheet; the "common slips" lines in the whys name her actual mistakes.
- Gear demo with sliders; clear numbers; calm Lesson complete screen with a 3-minute time and a small streak.
- The 135% text scale held up with no clipping in the shots.

## Top 3 suggestions
1. Replace the opening nozzle question with an everyday-level one, or cut the explanation to 2 plain sentences (no Mach/gamma/kPa) and collapse the demo; keep the nozzle for later.
2. Fix the tap-anywhere hint on cards with a blank: say "Tap the blank word to reveal it", or let tap-anywhere reveal it.
3. On Pick 3, add a "new or rusty? start easy" suggestion (Engineering Basics preselected, Calculus I not), and land new users in their first lesson.

## Timeline
1. Role screen: chose "Engineering student". Fine.
2. Pick 3: long list, accepted defaults. Mild overwhelm.
3. Nozzle question: guessed "slows down", wrong, jargon-heavy explanation and demo; felt out of her depth.
4. Landed on Mechanical map, dismissed two tips, tapped the start star.
5. Lesson card 1: two dead taps, found the blank.
6. Pinion/Gear cards, Predict (opposite ways): right, pleased.
7. d = m N worked example, addendum cards, involute card, gear demo with sliders.
8. Questions: pinion (right), pitch diameter 80 (right), tip diameter 85 (right), module match (right), match pairs, involute (right), centre distance (wrong, 120).
9. Lesson complete: +60 XP, 86%, 3:08, 1-day streak.
10. Lesson 2 (Ratio, speed and torque): subscript symbol card; stopped.
