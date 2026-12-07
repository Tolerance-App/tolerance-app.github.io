# Playtest: Jayden (high-schooler), fresh, determination 10
2026-12-07 · build b184 · Galaxy A14 384x854, text 100%
**Outcome:** finished first-run screens plus lesson 1 (Spur gears and their parts) and half of lesson 2 (Ratio, speed and torque); stopped at the action budget, not by quitting
**Numbers:** 79 actions, 54 screens, ~1,966 words read (≈ 12 min at 170 wpm), 0 app errors, friction 12

## Where each determination would have quit (from log)
| D | quits at |
|---|---|
| 1 | Lesson 1 card 1: "tap anywhere" empty spot did nothing |
| 2 | Lesson 1 idea 4: Addendum/Dedendum jargon, no picture |
| 3 | Lesson 1 idea 4: da = d + 2m formula |
| 4 | Lesson 1 question: tip diameter wrong (partly my keypad mis-tap) |
| 5 | Lesson 1 question: centre distance never taught |
| 6 | Lesson 2 idea 2: "FIRST, THE SYMBOLS" again |
| 7-10 | stayed to the end |

## Bugs (real, re-checked)
- Lesson card 1 "A gear is a wheel with teeth.": the `tapxy 192 769` "empty spot" given for tap-anywhere did nothing; a tap at y=600 advanced it. Tapping at y 400-700 worked on later cards. Seen once, not re-run on a clean lesson. Possibly a dead zone near the bottom (low confidence).
- Match question: no result feedback seen after Check (went straight to the next question); not re-checked, may be my tap sequence.

## Where they got stuck or confused  (most serious first)
- **Default course is Mechanical > Gears > "Spur gears and their parts"** for a high schooler with Algebra II: "FIRST, THE SYMBOLS d, m, N", "module", "pitch circle", "Addendum/Dedendum/clearance", "da = d + 2m", "involute". This hits his quit triggers (all formulas, college-level). The cards don't show a picture until the demo at the end. (high)
- **Centre-distance question** ("pinion 18 teeth, gear 42, module 2 mm"): the formula a = m(N1+N2)/2 was never in the lesson, so the question is a pure guess. Feels like a trick. (high)
- **Lesson 2 repeats the pattern**: opens with "FIRST, THE SYMBOLS i, Nin, Nout, n". He now expects each lesson to start with symbols. (medium)
- **Pick 3 courses**: 30 courses, jargon names (GD&T, CAM, Shop vocab). Preselected defaults are good, but it's not clear he can choose Engineering Basics / "Engineer, translated" as the "what do engineers do" answer, and "Engineering Basics" is listed but he gets Mechanical first. His goal (what do engineers do) isn't addressed. (medium)
- **"Poke" chip** under every question: no idea what it does. (low-medium)
- **"Right. Right:"** doubled word in predict feedback. (low)
- **Rocket-nozzle opener explanation** mentions Mach, isentropic, gamma; fine to play with the demo, text above his level. (low)
- **Skip (beta)** counts as right ("Skipped (beta): counted as right"): a high schooler would use it a lot; tempting, and cheapens scores. (low)

## Would they come back tomorrow?
Maybe. "The rocket thing and the gears I could play with were actually cool, and the streak screen was nice. But the middle of the lessons was just letters and formulas like school. If tomorrow is more demos and less symbols I'll try it."

## What worked
- Rocket nozzle question first: concrete, drawing, a slider demo, instant hook.
- Predict questions (gears turn opposite, slow output = more torque): everyday intuition got them right and felt good.
- Gear demo with sliders and "name a part" chips: the best moment.
- Lesson complete screen: XP, streak, daily goal; clear and rewarding. Tutorial overlays ("Start here") were clear.
- Keypad for numeric answers is easy on a phone; "Not quite" answers show the common slip.

## Top 3 suggestions
1. For "High school" starters, make the first course/lesson concept-first (Engineering Basics or "Engineer, translated"), and put the demo before the symbols and formulas.
2. Never ask a number question whose formula wasn't on a card in that lesson (centre distance); define "module" and "pitch circle" with a picture the first time they appear.
3. Explain or remove the "Poke" chip, fix the doubled "Right. Right:", and check the dead tap zone near the bottom on the first card.

## Timeline
1. Who are you: picked High school. Easy.
2. Pick 3 courses: long list, kept defaults (Engineering Basics, Mechanical, Physics 1 algebra, Aerospace pre-picked).
3. Rocket nozzle question: guessed "slows down"; learned it speeds up; played with sliders, liked it.
4. Home: Mechanical, "Start here" tutorial, tapped the first lesson.
5. Lesson 1 cards: first tap-anywhere spot didn't work; "pinion/gear" ok; predict right (+).
6. Symbols, formulas, addendum/dedendum: bored, "this is homework".
7. Gear demo: fun. Questions: pinion right, 80 mm right, 85 mm wrong, module/pressure angle (skipped), match, involute right, centre distance wrong guess.
8. Lesson complete: 71%, 1 day streak, liked it.
9. Lesson 2: symbols again; predict torque question right; stopped at budget.
