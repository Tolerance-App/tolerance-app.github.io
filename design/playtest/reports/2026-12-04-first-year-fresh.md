# Playtest: Priya (first-year), fresh
2026-12-04 · build b140
**Outcome:** finished the first-run screens (opening hook, field picker, placement choice) and one full lesson (Fasteners and keys), landed on Home.
**Numbers:** 59 actions, 46 screens, 1755 words read (≈ 8 min at 220 wpm), 0 app errors

## Bugs (real, re-checked)
- Lesson complete, Continue: the "What would you pay for Tolerance?" sheet opens over the results screen, and its Continue tap reported a 4 s click timeout (probably the sheet intercepting the click). The Continue tap itself did work. Reproduce: finish the first lesson on a fresh install, tap Continue.
- Poke on "Which fastener is this?": the recap text lists screw heads and nuts only. It never mentions hex bolt, carriage bolt or lag screw, the three answers the question is about. Poke is the hint, and here it doesn't help. (content mismatch, not a crash)
- Field picker counts: "Physics 2 courses · 1 lessons", "Aerospace, all 1 courses", "1 courses" (aria). Plural grammar is wrong and the Physics number looks like a mistake.

## Where they got stuck or confused  (most serious first)
- **Two bottom sheets stacked after the first lesson** ("What would you pay for Tolerance?", then on Home "Welcome to the beta: Which describes you?"): the moment right after her first win, she hits a price survey and a demographics form, with no screen between. She'd feel sold to before she's seen Home. (high)
- **Cards of idea 2 and 3 ("hex bolt … carriage bolt … lag screw … nyloc nut")**: five or six new part names in a few sentences with no picture. The drawing only appears later, in question 1. Priya can't picture any of them, so she guesses. Underlined words (domed, counterbore) help, but the plain text wall is what makes her quit when it repeats. (high)
- **Key shear stress demo**: four sliders (torque, diameter, width, length) plus a stress-vs-length curve. "Shear stress", "MPa" and "N·m" are never explained in the demo, and she hasn't taken statics. She slid width once, saw the number fall, and moved on without understanding why it matters. (medium)
- **Idea 1 predict question**: it asks "What motion does the key in matching slots mainly stop?" before the key has been explained (the next card does that). She got it right by guessing from the title. The tap-"key" definition is also there, but she didn't know to use it. (medium)
- **Tapping "hub" opens a popover** that covers the sentence she is reading. A tap anywhere dismisses it but does not advance, so it costs an extra tap. (low)
- **Opening hook**: great, but "Tap anywhere" with a bare sentence is a quiet start, and Skip is small at the top right. (low)
- **Placement test screen**: "21 questions at most, 5 minutes" for 7 courses. She skipped. The label "Skip the test and start at the basics" sounds like a downgrade. (low)
- **"Poke" button** is never explained on first sight. (low)
- **"Can't solve this? Skip (beta)"** is unclear. Does it count as wrong? (low)
- **Wing nut** appears as an option and is never defined anywhere in the lesson. (low)

## Would they come back tomorrow?
Maybe. "The opening bar demo was the best thing: I guessed 3 mm, it was 12 mm, and flipping the bar on edge made it 16 times stiffer. I want more of that. But the bolt names were a list to memorise, and then I got hit with a price survey. If tomorrow's lesson starts with a bar-style surprise I'll open it."

## What worked
- The first-run hook (steel bar, guess, reveal, flat vs on edge) is concrete, uses everyday scale (a 10 kg bag of rice) and is genuinely fun. This is the strongest minute of the run.
- Each reveal says what you guessed versus the truth ("You said about 3 mm").
- Immediate feedback with short, plain "why" text, and the colour for right and wrong is clear.
- Level and course counts, streak, XP and daily goal on the complete screen are clear. Home path with a "Start" bubble is easy to read.
- Everyday definitions on tap ("The middle of a bike wheel") fit her level.
- The questions are fair for a first-year (match pairs, picture identification).

## Top 3 suggestions
1. Delay or merge the post-lesson price survey and the "Which describes you?" sheet. Show Home first, and ask once after lesson 2 or 3. Never stack two.
2. Put a picture (the bolt/nut drawing used in the questions) on the bolt/nut cards, or cap new part names at about 3 per card.
3. Give the key demo a one-line plain intro ("shear stress = how hard the metal is being squeezed sideways") and make Poke recaps cover every answer option.

## Timeline
1. Opening card: steel bar, 100 N, "how far does the tip drop?" Tapped anywhere. Thinks: ok, neat, I'll bite.
2. Guess screen: picked "about 3 mm". Revealed 12.5 mm. Thinks: really? That much?
3. Played the flat/on-edge toggle: 3.13 mm on edge. Thinks: oh, that's why beams are tall. Expanded "See it at real size".
4. "One to chew on": bolt torque. She guessed "stretching the bolt" and was wrong (about 10%). Thinks: huh, friction eats it. Interesting.
5. Field picker: opened Mechanical, ticked all 7 courses. Counts such as "1 lessons" looked off.
6. Placement test offer: skipped. "Today's lesson" is Fasteners and keys; tapped "Learn it now".
7. Idea 1: tapped "hub", saw a bike-wheel analogy, popover covered the text. Predict question on key: guessed turning, correct.
8. Idea 2 and 3: many bolt and nut names, no picture, taps felt tedious. Tapped "domed".
9. Demo (key shear stress): moved the key width slider, number fell. "Shear stress" not explained.
10. Q1 hex bolt (drawing finally shown), Q2 key purpose, Q3 flat head, Q4 nyloc nut, Q5 match pairs: all correct. Red-flag coach tooltip appeared once.
11. Lesson complete: +50 XP, 100%, 1:41, streak 1.
12. Price survey sheet opened. Dismissed with "Let me explore more first".
13. Home: second sheet ("Which describes you?") opened. Chose "Engineering student", Done. Home shows path with "Fits and gears" next. Stopped here (goal met).
