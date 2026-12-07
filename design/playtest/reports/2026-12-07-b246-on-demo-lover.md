# Playtest: On Demo Lover (on-demo-lover), home Physics 1 (algebra)
2026-12-07 · build b246
**Outcome:** ran out of time (10-min budget) at "Launched horizontally or from a height" idea 6 of 6, a Fill chip. Played 3 Lab models and 1 lesson's cards; no questions graded.
**Numbers:** 47 actions, 42 screens, 2202 words read (about 10 min at 220 wpm), 0 app errors

## Bugs (real, re-checked)
- Course picker sheet ("Your courses"): `back` (browser back) with the sheet open left the app to a blank white page (0 controls). Re-checked once, needed a restart. Likely a driver/history artifact; a real phone back gesture might do the same. Not confirmed as an app bug.
- Otherwise none found.

## Where they got stuck or confused  (most serious first)
- **Home, top-left "Physics 1 (a..." button**: tapped control 1 expecting a lesson; it opens the course picker. Course name is truncated. (low)
- **Lab tab, first open**: two stacked tip bubbles ("Models to play with", "Open a model") each needed a tap, and the screen is dimmed so the model list could not be tapped. Fine once learned. (low)
- **Lab list**: the "Rocket nozzle" card sits above the Physics models under a Physics 1 course; "Start with the rocket nozzle" is a mismatch for a physics student. (medium)
- **Projectile demo, 60 deg with Compare on**: vx/vy labels overlap near the landing marker and the "30 deg" label sits tight on the dashed arc. (low)
- **Sliders in the Lab models** have no accessible name (only "slider"), unlike the nozzle sliders. (low)
- **Lesson cards**: g is 9.8 in the card (t = sqrt(2x20.0/9.8)) but 9.81 in the demo; the range shows 23.0 m where 9.81 gives 22.9 m. (low)
- **Lesson cards**: a large empty lower half on formula cards. (low)

## Would they come back tomorrow?
Yes. The Lab is exactly what I wanted: I dragged speed, angle and time and the numbers matched the physics. I'd come back for more models, not for the card reading.

## What worked
- Rocket nozzle: sliders respond instantly, pressure graph and plume update, over/under-expanded label changes with altitude. Numbers look right.
- Projectile and horizontal-launch models: Launch/Reset, the Compare 90 deg - theta toggle, the dropped-vs-thrown ball. Time of flight 2.16 s, highest 5.74 m and t = 1.01 s all check.
- PREDICT card ("Where is the package..."): instant "Right." feedback, with the demo then explained.
- Previous/Next model arrows and "Open the lesson" link from a model.

## Top 3 suggestions
1. Put the current course's models first in Lab (not the rocket nozzle) and drop the double tip.
2. Keep g consistent (9.81) between cards and demos.
3. Give model sliders labels and tidy the overlapping vx/vy labels at landing.

## Timeline
1. Home loaded; tapped top-left, got the course picker, `back` left the app; restarted.
2. Lab tab: two tip bubbles dismissed with two taps.
3. Rocket nozzle: dragged expansion ratio fast (70, then 8), switched bell, set altitude 25 km, shock diamonds On.
4. Projectile model: Compare On, angle 60, Launch; checked numbers.
5. Next model: dropped/thrown sideways, speed 20 and height 5, Launch.
6. Opened that lesson: PREDICT (right), formula build-up, example, reached a Fill chip at idea 6; budget gone.
