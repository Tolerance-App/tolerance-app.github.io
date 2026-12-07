# Overnight mock-tester round: manager's clustering

Hand-merged from `ANALYSIS.md` (its "where" grouping is free text, so duplicates split). AI personas, mock Firebase,
b245, n = 10: treat as friction hints, not real-user data.

**Headline:** NPS mean 6.2 (0 promoters, 5 detractors), quit 5/10, 0 app errors. Accuracy (+0.72) and knowledge
(+0.60) track NPS; patience (−0.64) and budget (−0.56) track not quitting. Low-patience novices are lost in the
first 5 minutes (clusters 1, 3, 9).

| # | cluster | personas | action | Fixed in b246 |
|---|---|---|---|---|
| 1 | First-run rocket-nozzle teaser: feedback is a 60–230-word jargon wall (Mach, isentropic, γ), 3-slider lab, idiom option, intuitive answer marked wrong | 4 | fix: short plain feedback, jargon behind "more" | b246: fixed (feedback 47 words, More tap, idiom option now "Slows down") |
| 2 | Course picker: "Pick 3 / 3 of 3" while 4 rows ticked (Basics is a free extra) | 3 | fix label | b246: fixed (row reads "Free · not counted") |
| 3 | Overlays: Home Screen install sheet swallows a tap, stacks over coach tips / Lab tip before the first model; Learn opens scrolled to the bottom | 3 | fix: no install prompt in the first session or over another sheet/coach | b246: install sheet fixed (needs 1+ lesson, no overlay or recent tap); Learn scroll is by design (current lesson in view), unchanged |
| 4 | Playtest tool: `--home`/`--done` starts still show the first-run teaser | 3 | tool fix (not an app bug) | b246: fixed (tools/playtest.py) |
| 5 | Underlined phrase ("built from") shows no definition when tapped | 2 | fix | b246: fixed (it was a Fill blank on "built from"; blank is now "newton") |
| 6 | Tap-anywhere silently ignored while a PREDICT card is open; idea cards take 4–5 taps | 2 | fix: hint on ignored tap | b246: fixed (options pulse + "Pick an answer to go on") |
| 7 | Test out pass → "Practice done / No mistakes left to fix", Continue lands on the Practice hub | 1 | fix: say Test out, return to the path | b246: fixed ("Test out passed / not this time", Continue goes to Learn) |
| 8 | Lab sliders clipped by the bottom nav | 1 | fix | b246: not reproduced (last control clears the nav); +24px bottom room on the nozzle lab |
| 9 | First lesson for fresh users (SI units) is dry tables; its Convert demo has no control | 3 | add a slider to Convert; deeper rework is Seth's call | b246: slider for L added; deeper lesson rework still Seth's call |
| 10 | MoM shear lesson slow for someone who took the course; Controls chip "1, 5" ambiguous; "more gain → oscillations grow" overgeneral | 2 | content nits | b246: fixed (poles 0, -1, -5; "for the loop on the next card"); MoM pacing only noted |

Left alone on purpose: Continue lightly blocked after a wrong answer (Seth's design decision).
