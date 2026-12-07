# Overnight mock-tester round (2026-12-07)

10 personas from a trait matrix (`../personas/on-*.md`), one `playtester` agent each, run after the overnight builds
(b233–b24x). Each run writes its usual Markdown report to `../reports/` **and** one JSON record to
`results/<persona>.json` in the schema below, so `analyze.py` can compare across personas.

## Trait matrix (what varies)
| persona | knowledge (1–5) | patience (1–5) | reading wpm | budget min | accuracy | start |
|---|---|---|---|---|---|---|
| on-novice-skimmer | 1 | 2 | 300 | 4 | 0.45 | --fresh |
| on-novice-careful | 1 | 5 | 150 | 12 | 0.55 | --fresh |
| on-hs-curious | 2 | 3 | 200 | 8 | 0.6 | --fresh |
| on-freshman-statics | 2 | 3 | 220 | 8 | 0.65 | --home Statics --done 1 |
| on-junior-mom | 3 | 2 | 260 | 5 | 0.7 | --home "Mechanics of materials" --done 2 |
| on-junior-testout | 4 | 2 | 280 | 6 | 0.85 | --home Mechanical (uses Test out) |
| on-grad-controls | 5 | 3 | 300 | 6 | 0.9 | --home Controls --done 3 |
| on-engineer-refresh | 4 | 4 | 250 | 10 | 0.8 | --home Electrical |
| on-esl-careful | 3 | 5 | 120 | 12 | 0.7 | --fresh (English second language) |
| on-demo-lover | 3 | 4 | 220 | 10 | 0.7 | --home Physics (plays every demo/slider) |

## Result schema (`results/<persona>.json`)
```json
{"persona":"on-…","build":"b24x","start":"…","minutes_used":0,"actions":0,"words_read":0,
 "lessons_started":0,"lessons_finished":0,"questions":0,"correct_first_try":0,
 "quit":{"did":false,"where":"screen/lesson id","why":"…"},
 "issues":[{"sev":"blocker|major|minor|polish","kind":"bug|confusing|boring|slow|layout|content|feel",
            "where":"screen or lesson id + card/question","what":"…","evidence":"shot path or quoted text"}],
 "delights":["…"],"app_errors":[],"nps":0}
```
`nps` is 0–10, "would you recommend it", in character.
