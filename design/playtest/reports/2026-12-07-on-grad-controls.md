# Playtest: Controls PhD (on-grad-controls), home-controls-done-3
2026-12-07 · build b245
**Outcome:** ran out of time at Routh and gain limits, idea 3 of 6 (after the first Predict question)
**Numbers:** 20 actions, 17 screens, 670 words read (≈ 2.2 min reading plus taps, about 6 min budget used), 0 app errors

## Bugs (real, re-checked)
- None found beyond minor: the first tap-anywhere on Routh idea 1 did nothing (screen unchanged), the second tap advanced.

## Where they got stuck or confused  (most serious first)
- **First screen**: I asked for Controls home but got the steel-bar teaser, 3 questions and a "Choose what to learn" step before the Controls lesson. For a returning user that is about 5 taps. (major in this harness; may be start-flag behaviour)
- **Routh idea 2 chips, "1, 5 / the plant's rates, s−1"**: ambiguous. Poles are 0, −1, −5; the origin pole is not mentioned. (low)
- **Routh idea 1, "raising the feedback gain makes oscillations grow"**: overgeneral without "for this loop". (low)
- **Predict, "every first-column entry is positive"**: sign-change rule and K=30 marginal case (jω crossing) missing; fine for intro. (low)
- **Teaser count-up**: 12.9 mm then settles to 12.5 mm, briefly looks wrong. (polish)

## Would they come back tomorrow?
Maybe. The numbers are correct and assumptions are stated, which is rare. For my own field it is too basic, so I would only return to see how it handles other topics.

## What worked
- Cantilever 12.5 mm, 3.13 mm, 16x on edge all correct; model line lists E, L and own-weight assumption.
- Routh table s³+6s²+5s+K and (30−K)/6 correct; predict-before-reveal fits.
- Bolt torque answer includes the lubrication caveat.

## Top 3 suggestions
1. Honour returning-user start: skip the first-run teaser once progress exists.
2. Fix the plant chip label (poles at 0, −1, −5 rad/s) and scope the "oscillations grow" sentence.
3. Mention marginal stability at K=30 (ω=√5 rad/s) in the Routh card.

## Timeline
1. Teaser steel bar; guessed 12 mm (computed 12.5). 2. Slider and shape pills, tried on-edge: 3.13 mm, correct. 3. Bolt torque question, answered friction, right. 4. Day card: Routh and gain limits. 5. Cards 1-3: plant, closed-loop polynomial, Routh table, all correct. 6. Predict 0<K<30, right. Budget out.
