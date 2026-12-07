# Gears made gentler + nozzle intro without shocks (planned 2026-12-06 by Opus, built by Sonnet)

**Status:** G1 built (b205). G2 built (b212), N1 built (b216). All three done. Worktree `C:\Users\sethi\code\tol-gears`, branch `gears-easy` (from origin/main b201).

## Seth's request (2026-12-06)
"I feel like the gears card reads super hard, especially for the first intro [lesson]. Do all the cards now read at this
difficulty? I think it should be toned down a bit if they do. If it's just the gears, just tone that one down. Pull the
flags from the html, and fix any of the issues I pointed out about that."

Flags pulled from flags.html (2026-12-06, all Seth's, build b198/b194):
1. "The first lesson has really hard lesson cards." (screen learn)
2. mech-gear-1 card 4 (rc index 3, addendum/dedendum/backlash): "Need a visual or better explanation."
3. mech-gear-1 card 5 (rc index 4, involute): "Is involute circles supposed to be defined? Why's it bold?"
4. Nozzle lab (b194, labdemo): "We should probably not show the shock in the exhaust after the nozzle; we can show this in
   a later lab, but for the intro it's too much information. I'd rather show how the pressure changes through the nozzle,
   and then over- and under-expanded at the edge of the nozzle, where it starts to separate and where it starts to expand
   past. An aerospike nozzle would be cool, but that might be for a lesson, not the intro demo."

The other 23 open flags are already planned in docs/FLAGS_PLAN.md and docs/SCROLL_PLAN.md (another Sonnet session, worktree
`tol-scroll`). Don't touch those.

## Answer to "do all cards read this hard?" (measured by Opus, content-export b183 + b185/b192 patches)
No. It's the Gears unit, mostly lesson 1. Per lesson, counting bold terms + term/pc tiles, equation boxes and symbol rows
over the reveal cards, among the 183 level-1/2 lessons:
- Average beginner lesson: 3.8 new terms, 1.2 equations, 0.8 symbols, 14 pieces.
- **mech-gear-1: 10 terms, 2 equations (3 after b192 added centre distance), 3 symbols, 17 pieces in 5 cards. 3rd
  densest of 183**, and it's the first lesson of Mechanical, so many people meet it first.
- mech-gear-4: 10 terms, 3 equations, 20 pieces (5th densest). mech-gear-2: 3 equations + 4 symbols. mech-gear-3: 8 terms.
- Reading level (Flesch-Kincaid) is fine (grade 2–6). The problem is **too many new words and equations per card**,
  plus terms used before they're defined (pitch diameter before pitch circle, pressure angle never defined).
- Other dense beginner lessons, **not in this round**: cad-modeling-2 (16 terms), logic-fpga-flow (15), mech1 (13),
  daq-chain (13).

## Rules (decisions made, don't re-ask)
- Work only in `C:\Users\sethi\code\tol-gears`. Never edit, pull or commit in `C:\Users\sethi\code\tolerance-app.github.io`.
- One new layer per build. Don't edit `v180.js`/`v185.js`/`v192.js`; override with `rc98` and BUNDLE patches in the new layer
  (`rc98` is last-wins; check CODEMAP for how b192 appended the centre-distance piece to `rc[2]` at build time and remove or
  replace that piece so it doesn't double up).
- Lesson ids and question positions are permanent. **Don't change, reorder or remove any question.** Cards are not
  progress-keyed, so cards may be split, added or reworded (verify in REFERENCE/CODEMAP that nothing keys on card index
  before inserting; if something does, append instead). Keep `cards` (text) and `rc` in step.
- Read first: `docs/LEARNING_DESIGN.md` (layout, Guess/Fill rules, "Lessons from the first round"), the `lesson-cards`
  skill, REFERENCE → "b180 Gears", "Tap-to-define", "Picture registry". Use the `demo-visual` skill for figures.
- Card targets for Gears: **at most 2 new terms per card, at most 1 equation box per card, 2–4 pieces, a term is defined
  before (or where) it's first used, plain words before symbols.** Every term a question tests stays taught somewhere.
  Fill/Guess per LEARNING_DESIGN (relation words only, ≤1 per card, never on the first piece).
- Bold = a defined term (that's the answer to flag 3). Every bold word gets a plain definition on the same piece, and a
  tap-to-define entry in `gl89("mech",…)` per the definition-style memory (plain def, no formulas, an everyday link).

## Build G1: Gears lesson 1 gentler (do first)
mech-gear-1 today: plain card → pinion/gear (Guess) → symbols + d = mN + centre distance → addendum/dedendum/tip
diameter/backlash → involute/pressure angle. Rebuild as about 6–7 short cards, for example:
1. Plain card (keep).
2. Pinion and gear, opposite directions (keep, with its Guess).
3. **Pitch circle and module, no equation:** the pitch circle is the imaginary circle where two meshing gears roll on
   each other; its diameter is the pitch diameter; the module sets tooth size (bigger module, [[bigger]] teeth); meshing
   gears share a module.
4. **d = m·N** (symbols, equation, m = 2 mm, N = 20 → 40 mm).
5. **Centre distance** on its own card: the pitch circles touch, so a = (d₁ + d₂)/2; 18 and 42 teeth, m = 2 → 60 mm.
   (q#6 tests it.) Re-derive every number.
6. **Tooth size, with a figure (flag 2):** a static labelled close-up of two meshing teeth (draw with `gp180`, the real
   involute profile): pitch circle dashed, tip circle, root circle, an addendum arrow (m), a dedendum arrow (1.25 m) and
   the backlash gap. Pieces: figure → addendum (sticks out past the pitch circle by one module) → dedendum (1.25 m below;
   the extra 0.25 m is clearance for the other gear's tip) → d_a = d + 2m with 40 → 44 mm. Backlash may go here or on
   card 7, whichever fits one screen at 375 × 667 with the figure.
7. **Tooth shape (flag 3):** tooth sides are curved, not straight → the curve is an **involute**: the path the end of a
   string traces as you unwind it from a spool (a small figure or a short animation of the unwinding string, reduced-motion
   = static) → it keeps the speed ratio [[steady]] as the teeth roll through contact → **pressure angle**: the angle the
   teeth push along, standard 20°; gears mesh only when module and pressure angle match.
These are a starting point; adjust to the targets above, not to this exact split.

Checks: `python tools/check.py lessons mech-gear-1` exit 0; `python tools/check.py look mech-gear-1 <i>` per card (nothing
needs scrolling at 390 × 844); `python tools/fluency.py mech-gear-1` and `python tools/fillpick.py mech-gear-1` after
`python tools/check.py export`, fix what they flag; `content-checker` agent on the new numbers; a **2× shot of the figure
cards** (`check.py shot`). Then the new-build checklist (new-build skill): TF48 entry going to mech-gear-1, NEWS line
("Gears lesson 1 is gentler: shorter cards and a tooth diagram"), codemap, sanity, progress_test, devices. Push.

## Build G2: Gears lessons 2–4 to the same targets
- **mech-gear-4** (biggest): one card per gear type (bevel, worm, rack, planetary) instead of packing two or three per
  card. Drop the planetary tooth-fit rule (Z_r = Z_s + 2Z_p and the divisibility condition) from the cards; no question
  tests it. Keep self-locking (q#4) in plain words.
- **mech-gear-2**: split the speed and torque equations so each card has one equation box; keep the 3 : 1 table card.
- **mech-gear-3**: light pass; define helix angle ψ before using it, thrust equation on its own card.
- Same checks as G1 on `course` Gears (`python tools/check.py lessons mech-gear-2 mech-gear-3 mech-gear-4`). One build, push.

## Build N1: nozzle intro without shocks (flag 4)
Code: `v177.js` (`nzMount177`, `disk177` brightness at shock cells, the Mach disk / shock diamond glows around line 183,
`intro177` first run, the Lab featured card).
1. **No shock diamonds or Mach disks by default**, in the first run and in the Lab. In the Lab only, add an Off/On pill
   "Shock diamonds" (demo on/off = toggle pills, never a 0–1 slider), default Off. The first run never shows it.
2. **Make the pressure story the main thing:** pressure falling along the nozzle from chamber to exit (the existing graph
   or a colour gradient inside the nozzle, labelled), and at the exit lip: over-expanded = the plume pinches in, strongly
   over-expanded = the flow separates from the wall inside the bell (Summerfield, pe/pa < 0.4, already modelled);
   under-expanded = the plume balloons out past the lip. Label each state at the lip in plain words.
3. Keep every idea the demo has today (bell shapes, altitude, regimes); only the shocks move behind the toggle.
4. Aerospike: not now. Add one line to docs/FLAGS_PLAN.md "Content left for after launch": an aerospike nozzle for a later
   propulsion lesson, not the intro.
Checks: a 2× shot of the first-run nozzle and of the Lab nozzle at sea level (over-expanded) and high altitude
(under-expanded); `python tools/check.py eval` whatever proves the toggle defaults Off; sanity, progress_test, devices.
TF48 entry, NEWS line. Push.

## Shipping (every build)
`git fetch origin && git rebase origin/main`, next free number (`git ls-tree --name-only origin/main | grep -E
'^v[0-9]+\.js$'`), new-build checklist, checks, send Seth the 2× screenshots with SendUserFile, then `git push origin
HEAD:main` (Seth was direct: push once checks pass; hold only if a check fails). Rejected push → fetch, rebase, renumber,
re-run sanity, push. Update this file's Status line after each build.

## Hand back
Per build: number, what changed per card/demo, check output (say mock Firebase), screenshot paths. Opus marks flags 1–4
"Fixed in bNN" on flags.html afterwards (Claude in Chrome); don't do that yourself.
