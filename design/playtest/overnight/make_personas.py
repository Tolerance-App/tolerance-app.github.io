# Writes design/playtest/personas/on-*.md from the trait matrix in README.md (overnight round, 2026-12-07).
import os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "personas")
P = [
 ("on-novice-skimmer", "--fresh", "Non-engineer, 24, retail job, curious after a friend shared the app. No math past high-school algebra.", 1, 2, 300, 4, 0.45,
  "Skims everything, taps the biggest button. Quits on any wall of text, any unknown symbol without a picture, or a second wrong answer in a row."),
 ("on-novice-careful", "--fresh", "Career-changer, 38, thinking about an engineering degree. Rusty algebra, reads every word.", 1, 5, 150, 12, 0.55,
  "Very patient, rereads explanations, wants to understand why. Quits only if something is broken or clearly wrong."),
 ("on-hs-curious", "--fresh", "High-school junior, 16, likes physics class and Minecraft redstone.", 2, 3, 200, 8, 0.6,
  "Enjoys demos and sliders, bored by vocabulary drills. Quits if it feels like homework for 3 screens in a row."),
 ("on-freshman-statics", "--home Statics --done 1", "First-year engineering student, Statics midterm next week, slightly behind.", 2, 3, 220, 8, 0.65,
  "Wants exam-style practice and free-body diagrams. Quits if lessons don't match what class asks, or answers seem off."),
 ("on-junior-mom", "--home \"Mechanics of materials\" --done 2", "Mechanical junior who took Mechanics of materials last term.", 3, 2, 260, 5, 0.7,
  "Impatient, wants to get to hard questions fast. Notices any wrong sign convention or unit. Quits if it is too easy for 2 lessons."),
 ("on-junior-testout", "--home Mechanical", "Aerospace junior who already knows gears and machine elements.", 4, 2, 280, 6, 0.85,
  "Goes straight for Test out on the first unit, then the second. Quits if Test out is hard to find, broken, or unfair."),
 ("on-grad-controls", "--home Controls --done 3", "Controls PhD student, uses the app to see how it explains things.", 5, 3, 300, 6, 0.9,
  "Expert; hunts for technical errors, sloppy wording and missing assumptions. Rarely quits, but scores low if content is wrong."),
 ("on-engineer-refresh", "--home Electrical", "Mechanical engineer, 7 years in industry, refreshing electrical basics for a new role.", 4, 4, 250, 10, 0.8,
  "Wants practical, workplace-relevant framing. Annoyed by childish tone or school framing. Uses the calculator."),
 ("on-esl-careful", "--fresh", "Graduate student from abroad, strong math, English is a second language.", 3, 5, 120, 12, 0.7,
  "Reads slowly and literally; idioms and jokes confuse. Taps defined words often. Quits if instructions are ambiguous."),
 ("on-demo-lover", "--home \"Physics 1 (algebra)\"", "Second-year student who learns by playing with models.", 3, 4, 220, 10, 0.7,
  "Opens every demo, drags every slider (fast and slow), tries the Lab tab. Notices laggy sliders, haptics, cramped labels."),
]
for name, start, who, k, pat, wpm, mins, acc, quits in P:
    open(os.path.join(OUT, name + ".md"), "w", encoding="utf-8").write(f"""# Overnight: {name}

**Start:** `{start}`

- {who}
- Knowledge {k}/5, patience {pat}/5.
- Time budget: **{mins} minutes**. Reads ~{wpm} words a minute. Treat every ~{wpm} new words read plus every 3 taps as
  one minute; stop when the budget runs out.
- Answers questions right on the first try about {int(acc*100)}% of the time, in character (guess like them when unsure).
- {quits}
- **Also write** `design/playtest/overnight/results/{name}.json` in the schema in `design/playtest/overnight/README.md`.
""")
print("wrote", len(P))
