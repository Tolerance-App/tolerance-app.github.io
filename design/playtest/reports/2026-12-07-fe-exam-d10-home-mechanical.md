# Playtest: Luis (fe-exam), home-mechanical --done 8, determination 10
2026-12-07 · build b184 · iPhone 16 393x852, text 100%
**Outcome:** finished one lesson (Heat, work, and energy) and started a second; the Test out path was unusable twice (two runs, d10 and d10b) and was abandoned. Third run (d10c) used the normal lesson path.
**Numbers (d10c):** 50 actions, 37 screens, 1096 words read (about 4 min at 260 wpm), 0 app errors, friction 2. Test-out runs: friction 6 (d10, ended by a frozen screen) and 3 (d10b).

## Where each determination would have quit
Test-out run d10: friction reached 6 on a frozen question screen, so D1 to D2 quit there (above 2xD), D3+ would push on. Run d10b: friction 3, D1 quits (screen 4, ordering question ignores taps), D2+ continue. Normal-lesson run d10c: all D 1-10 stayed to the end (friction 2).
| D | quits at |
|---|---|
| 1 | Test out first question -- taps ignored |
| 2 | Test out first question -- frozen, friction 6 in run 1 |
| 3-10 | stayed (d10c normal lesson path) |

## Bugs (real, re-checked)
- **Test out question screen ignores taps.** Home > Unit 2 "Test out" > "Start the test". The first question (seen as a match question in d10, an ordering question in d10b) draws, but tapping chips, Check, Skip (beta), Quit and Tools did nothing, and no selection highlight showed. Only scroll worked. Reproduced twice with fresh sessions. Normal lessons respond to taps, so it is specific to the test-out flow (maybe an invisible overlay left from the bottom sheet). It might also be a harness artifact, so please check on a real device.
- Test out sheet is described as "8 questions ... mostly typed answers", but the first question was a match/order in both runs. The breadcrumb shows a single lesson ("Fasteners and keys", "Bolt torque and preload"), not "Test out".
- Skip (beta) result says "Nice work: Skipped (beta): counted as right", and the end screen shows Accuracy 100%. The persona's score was inflated by a skipped question.
- First tap on Home sometimes opens the "Add Tolerance to your Home Screen?" install sheet over the path (run 1). It did not reappear in later runs.

## Where they got stuck or confused
- **Test out (Unit 2 Machine elements)**: Luis found this exactly what he wants (skip ahead on topics he knows), then the question froze. He would stop trusting the feature. (high)
- **"Today's lesson: Heat, work, and energy, Level 1 Basics"**: he wanted fluids, thermo or econ practice, and got a level-1 definition lesson. Hard to find "weak topics" from the Mechanical path; Practice > Mixed review exists but he never saw what it covers. (medium)
- **Lesson cards, ~9 tap-anywhere steps for 3 ideas** he already knows, with no skip. Lesson 2 re-explains "closed system" right after lesson 1. (medium)
- **Skip (beta) vs Check**: after picking an answer, Check sat under Skip on screen so he mis-tapped Skip on index shift. Same-position buttons shift when the option list changes. (low)
- **Questions are conceptual** (system types, heat versus work), not FE-style numeric problems, except one fill (dU = Q - W = 60 J). (medium)

## Would they come back tomorrow?
Maybe. "The calculator with the first-law equation was the best part, it's basically the handbook. But I have six weeks, and I can't get to my weak topics fast, and the test-out froze on me. If thermo gets quicker and exam-style, yes."

## What worked
- Calculator panel: First law equation card, givens chips pulled from the question, Solve fills "Answer box: 60". Units shown (J), sign convention (heat in, work out) matched the handbook.
- Test out sheet wording is clear about the rules (7 of 8 correct, retry tomorrow).
- Demo "First law for a closed system" with Q and W sliders: correct numbers, clear caption.
- Explanations were short and unit-correct ("dU = Q - W = 90 - 30 = 60 J"). Good lesson-complete summary (XP, accuracy, streak).

## Top 3 suggestions
1. Fix Test out question input (taps ignored) and make the breadcrumb/progress say "Test out 1 of 8".
2. Give exam-prep users a "weak topics" entry: a topic picker or "start at level 3" for a unit, plus skip for card steps (tap-through collapses).
3. Add FE-style numeric problems with units, and don't count Skip as right or show "Nice work" for it.

## Timeline
1. d10 Home: Today card; went to path, an install sheet popped up (felt 1).
2. Tapped Test out: clear rules sheet (delight). Started.
3. Match question: chip taps show nothing; tried Check, Skip, Tools, Quit; all dead (3, 3). Stopped.
4. d10b: reproduced with an ordering question (3).
5. d10c: Learn it now > 3 ideas, true/false right, demo, 4 questions; used Skip by accident; calculator solved dU = 60 J (delight); lesson complete, 100%, +40 XP.
6. Started next lesson, re-explained closed system, stopped there (action budget).
