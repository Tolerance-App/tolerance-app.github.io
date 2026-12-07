# Overnight round 2 (b246 testers): what was fixed in b247

Source: the ten mock-tester reports `design/playtest/reports/2026-12-07-b246-*.md` and `ANALYSIS-results-b246.md`
(written in the `overnight-testout` worktree, not committed to main when this was written). AI personas, mock Firebase:
friction hints, not real-user data. Reproduced with `python tools/playtest.py` real taps unless noted.

| item | status | how verified |
|---|---|---|
| A. First-run nozzle: full lab after the answer | **Fixed in b247.** One slider ("How wide the bell opens"), one plain line, button "Open the full model" for shapes, Mach graph, three sliders, footnote. Lab keeps the full demo. | Real taps: fresh start, Pick 3, answer, slide, open full model, Continue; 1x screenshot. |
| B. First lesson `basics-units-1` is static tables | **Fixed in b247.** Prefix slider (µ to M) on idea 3, newton explained as "the push that speeds up 1 kg by 1 m/s every second", 10⁴/10⁶ explained on idea 4 and in the Convert demo hint. Idea 2 is still a table (its card already has a Fill, so no Guess there). | Real taps through ideas 1 to 4, screenshot of the slider; `check.py lessons` and `cards basics-units-1` clean; `check.py demos ph-units` empty. |
| C. Fill blanks look like definitions | **Fixed in b247.** Revealed blanks lose the underline (tinted chip only); a tap on a revealed blank now means "go on". Unrevealed blanks keep the dashed box. | Style and handler reviewed; tap behaviour not exercised on mech-gear-1 itself. `check.py cards` clean on three lessons. |
| D. First tap swallowed under the "Start" bubble | **Partly reproduced.** The "Start" pill is part of the node and a direct tap opened the lesson. The overlay coach swallowed a tap on its highlighted spot on the last step: now one tap dismisses and passes through. The Home Screen install sheet (shows when 1+ lesson is done) can also eat the first tap; left as is (dismissing a sheet by tapping outside is normal). | Real taps: Lab tip, tapped the highlighted flask, the model opened in one tap. |
| E. Predict card has no cue after answering | **Fixed in b247.** "Tap anywhere to go on" shows after the answer while pieces remain. | Real taps on the Predict in `basics-units-1`. |
| F. "Need to crunch numbers?" over the keypad; tips in Test out | **Fixed in b247.** No Tools tip, flag tip or calculator tour in a Test out; the Tools tip is one short line and goes away after 6 s. It sat over the question text at 390 px, not over the keypad. | Real taps and screenshots: Test out (no tip), normal fill question (short tip). |
| G. Test out label and quip | **Fixed in b247.** "Test out · N of 8 · Type your answer", lesson breadcrumb removed, safety-factor quip removed from the result. | Question screen checked with real taps; the result screen is code only (not played to the end). |
| H. Definition card covers Continue | **Fixed in b247 (code only).** After the card is placed, if it overlaps the footer it moves above the word. | Not reproduced with a real tap; logic reviewed. |
| I. Lab tab: two tips, nozzle tip in Physics 1 | **Fixed in b247.** One step, pointing at the first model of the current course. | Real taps and screenshot in Physics 1 (algebra). |
| J. Keypad k / M / ×10ⁿ unexplained | **Fixed in b247.** One-time hint under the keypad (`st.tips.kp247`, new field), not shown in a Test out. | Real taps and screenshot. |
| K. "ζ = how fast oscillation dies out" | **Fixed in b247.** Damping ratio is the damping divided by the critical damping, no units, below 1 overshoots. Also "Many closed loops behave, to a good approximation, like…". | `check.py lessons/cards ctrl-feedback-4` clean. |
| L. Browser back with the course picker open gave a blank page | **Not an app bug.** The app never pushes history entries, so back leaves the page (in headless, to about:blank). Left alone. | Reasoned from code (no `pushState` or `popstate` anywhere). |

Noted, not changed: one-line tap-to-reveal pacing (about 25 taps before the first question in some lessons), Continue
lightly blocked after a wrong answer and its quirky labels (Seth's design), the "Work it out 0.5" chip label, the order
question chips starting below the fold, g = 9.8 vs 9.81 between a card and a demo.
