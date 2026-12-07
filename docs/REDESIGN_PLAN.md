# Redesign round: home, tabs, first run, paywall model, placement, card reveal, gears, nozzle lab

**Status:** O1–O8 done (b174–b180), 2026-12-06. S1–S5 done (b181–b184, b192), 2026-12-06. S5 playtest findings left for Seth: first lesson ignores a ticked Basics; nozzle drawing scrolls out of view; Pick 3 pre-ticks make swapping awkward.

## Context
Seth sent a large batch of design changes (2026-12-06). The aims:
- A calmer home screen built around the path.
- A 3-tab bar.
- A first run that asks two quick questions, gives a payoff, then a guided first lesson.
- A paywall model that never mentions money in the first lessons.
- A placement method that can't be faked. Anya passed 3 Aerospace units without knowing aerospace: one right "think so" answer marks a whole level done.
- Lesson-card reveals that land in a predictable spot.
- A showcase gears unit, plus a showcase nozzle intro lab.

Opus does the hard, risky builds and re-checks them. Sonnet then takes the well-defined remainder from a paste-ready prompt.

**Decisions Seth made in this session (final):**
1. **Paywall model:** pick exactly 3 courses at the start, and unit 1 of each is free.
   - The new Basics course is always free and doesn't count as a pick.
   - Anything already finished stays open.
   - No whole course is free. This replaces LAUNCH_PLAN's "main focus fully free".
   - Everything is built behind `FLAG.paywall` (still false), so testers see nothing locked.
2. **Placement:** remove the test from onboarding, so everyone starts at lesson 1. Add a per-unit **Test out**, like Duolingo's "Jump here": about 8 mixed questions, mostly typed, ordered or matched, passed with ≤1 mistake. Existing done marks are never removed.
3. **Home day card:** "Snap + pull-down".
   - Scrolling down stops softly at today's lesson, and the card slides down from the top.
   - Scrolling up into future lessons shrinks it to a pill. Tapping the pill opens it.
   - Scrolling past the stop shows lessons already done.
4. **Card reveal:** a new piece lands at a fixed line near the **bottom** of the screen, only when it would overflow.
   - If you scrolled up, the first tap brings you back to the newest piece and the next tap reveals more.
   - Add an admin-only toggle for a **top** anchor (the first sentence of each new piece lands at the same line) so Seth can try it later.
5. **First run:** Who are you → Pick 3 → nozzle lab (the payoff) → home with a short guided tour → first lesson, which shows how the calculator works → daily goal after that lesson. The steel-bar lab stays in the Lab tab and in Settings replay.
6. **Contextual tours (Seth's separate idea, logged as its own item):**
   - Each tab (Field calc, Lab, plus Practice and Friends in the day card) gets a short show-around the first time it is opened, never sooner.
   - If a tab hasn't been opened after 5 app opens, a small dot appears next to it.
7. **Nozzle intro lab:** a converging-diverging rocket nozzle with several bell shapes you can tap through.
   - The graph shows all nozzles: the selected one bright, the others dimmed but visible.
   - The throat and expansion controls change every nozzle at once.
   - Particle flow should be excellent.
   - Under- and over-expansion are shown in the plume.

Research (vendor blogs, not studies; label as such to Seth):
- Short questions that feed directly into a payoff beat both questions-as-a-gate and payoff-first: one reported A/B gave +25% trial starts.
- Setup and permissions belong after the first win.
- Tips should come when a feature is first used, not as an up-front tour.
- No source gives an ideal number of topics; 3 is our choice.
- Duolingo's placement is adaptive, and you can skip ahead per unit with "Jump here".

## Ground rules for every build (both models)
- One `vNN.js` per build, with a script tag before the boot line. Follow the `new-build` skill: FB.ver, version.json, NEWS, TF48, `python tools/codemap.py`.
- Progress rules from CLAUDE.md:
  - New `st` fields are added only, never removed.
  - Old placement functions stay in `index.html` but become unreachable; never edit old layers.
  - Lesson ids and question positions are permanent.
- Checks before each push:
  - `tools/sanity.py`, `tools/progress_test.py`, `tools/check.py all` (or the affected course), and `devices.py`.
  - Visual work also needs a real 2× screenshot.
- Commit and push at the end of each build once checks pass. Seth was direct.

## Opus builds (in order)

### O1: v174, home and tab bar
Files: new `v174.js`. Read `learn()` `index.html:1765-1784`, `nav()` `v64.js:19-20`, `dailyCard` `index.html:2172/2225`, `friendsRow` `:2179`, the resume card `v164.js:78-82`, and `buPath` `:3914` (bottom-up is the default, `BU()=st.pathDown!==true`).

1. **Lab "brighter" bug (fix first).**
   - Cause: `.tab:hover{color:var(--tx)}` (`index.html:136`) sticks on touch screens after a Continue tap lands where the Lab tab is.
   - Fix: neutralise it under `@media (hover:none)`, and keep hover for `(hover:hover) and (pointer:fine)`.
2. **Tabs become 3: Field calc | Learn (centre) | Lab.**
   - Replace `nav()` with a new version. Keep the `on(k)` logic.
   - Learn's active state also covers `practice` and `sections`, because they open from Learn.
3. **Remove the top clutter from `learn()` output:**
   - the `.sechead` section header, the `.daily` Today's-lesson card, the friends row, and the old `#bn32` placement.
   - Do this by post-processing in the `learn` wrapper, not by editing old code.
   - Section access moves to the unit banners on the path: tapping a unit header opens `sections()`.
4. **Day card `#day174`, a sticky element under the top bar.**
   - Contents: streak and week strip, goal ring (reuse the `dailyCard` v6 pieces), **Practice** (mistake count badge, opens `practice()`), **Friends** (opens `friendsSheet()`), and the resume row (folded in from `rs141`).
   - States:
     - **open:** full card, slides down with a spring (translateY plus opacity, about 0.35 s).
     - **pill:** small capsule showing streak, goal ring and a mistakes dot. Tap it to open.
   - Rules:
     - It opens when `#curnode` scrolls into view (IntersectionObserver).
     - It shrinks to a pill when the user scrolls above today's lesson (into future lessons) or below it (into history).
   - **Soft stop:** use `scroll-snap-type:y proximity` on the scrolling root, with `scroll-snap-align:center` on `#curnode` only, so the stop is native and iOS-safe. Turn off `scroll-snap-stop` so a hard swipe passes through into history.
   - If proximity snap misbehaves in the iOS Home Screen app, fall back to slowing the scroll in a scroll-end handler. Never use `body{position:fixed}`.
   - For `st.pathDown` users the same card shows, but the snap points the other way. The card's behaviour is identical.
5. **Bigger path nodes and more spacing.**
   - Nodes 72×66 (from 58×52). Path gap about 40 px (from 24). Zig-zag `OFF` scaled about 1.2×.
   - Keep the current-node ring and the "Start" bubble.
   - `drawLinks()` must still line up: re-check with a screenshot.
6. The `#fab` jump-to-current button stays.
7. Practice is no longer a tab. Every entry point (one-a-day sheet, v121 return-after-quit) must still work, and Back from practice goes to Learn.

Verify:
- 2× screenshots at 390 px of: a fresh user, a mid-course user, card open, card as pill, and pathDown.
- `devices.py`; `check.py eval` driving `learn()` → `practice()` → back.
- Confirm the Lab tab colour after a lesson's Continue tap (computed style under hover:none emulation).

### O2: v175, card reveal anchor
Files: new `v175.js`, wrapping `adv98`/`upd98` (`v98.js:186-214`). Check how `v121.js:47-57` re-calls `upd98`.

1. Replace the `scrollIntoView({block:"nearest"})` scroll with an anchor scroll, only when the new piece's bottom is past `innerHeight − A`:
   - **Bottom mode** (default): put the new piece's bottom at `innerHeight − A`, where A ≈ 132 px (clears the thumb zone and the footer that appears later).
   - **Top mode** (admin toggle `st.anchor175='top'`, behind Seth's existing hidden admin settings): put the new piece's top at a fixed Y, about 28% of the height.
   - Use smooth scrolling and measure after the `in98` animation's transform. Use the layout box, which ignores the translate.
2. **Refocus rule** (wrapping `adv98`): if the newest visible `.it98` is not on screen within 8 px of where the anchor would put it, scroll there and return without `pos++`.
   - Exceptions: an open Guess, and `R.all` (a card already finished this session).
3. Spacer: a temporary bottom padding on `.lbody`, only while the reveal needs it (top mode). Remove it when the card finishes, so `fit121` and `tools/card-check.js` (a finished card fits 375×812) still pass.
4. Run v121's 3× `upd98` calls with the scroll suppressed (a flag), and scroll once at the end.

Verify:
- `check.py lessons` on 5 long-card lessons (pick those with folds).
- `check.py eval` that scrolls up, taps, and asserts that `pos` didn't change and the scroll did.
- `card-check` passes.

### O3: v176, first run, picks and unlock model
Files: new `v176.js`, wrapping `onboard`, `obGo` (`index.html:1453-1462`), the v173 flow (`v173.js:31-85`), `wlPage`/`wlDone` (`:4091-4118`) and `home` (`:1449`).

1. **Who screen** (step 1):
   - Options: High school, Engineering student, Working engineer, Not an engineer.
   - Sets `st.who` (the existing field). Add a `hs` value to `FB.who` so feedback context still works.
   - Mark the old beta who-sheet as answered so it never shows twice.
2. **Pick 3** (step 2): reuse the `onboard()` course grid, pre-ticked by `who`:

   | Who | Pre-ticked courses |
   |---|---|
   | High school | Basics, Physics 1, Mechanical |
   | Not an engineer | Basics, Shop vocab, Engineer translated |
   | Student | Physics 1, Calculus I, Mechanical |
   | Engineer | Mechanical, Design review, Drawings and GD&T |

   - Basics is shown as "free, recommended" and doesn't count toward the 3.
   - Exactly 3 must be picked (Basics on top of that).
   - Sets `st.subj` and the new `st.picks=[sub,sub,sub]` (set once, never overwritten by later course changes). `st.cur` is set to the first pick.
3. **Nozzle lab** (step 3): the O4 demo in intro mode (guess, see, short reveal), then "Continue".
4. **Home tour** (step 4): 2 coach marks (today's circle "Start here", day card "streak, practice, friends"). Uses the O5 coach-mark helper. Then it opens lesson 1 of `st.picks[0]`.
5. **After the first lesson's results:** daily goal sheet (reuse `goal173`). Then `st.placed=1`, so old code never routes to `placeOffer`.
6. **Unlock model** `open176(lesson)`:
   - Returns true if any of these hold: `!FLAG.paywall`, a Basics lesson, a lesson in unit 1 of a picked course, a lesson already done (`st.done`), or `prem()` (a stub returning `st.prem===1`; RevenueCat comes later).
   - Locked nodes get a lock style, and tapping one shows a "Premium soon" sheet. Only reachable with the flag on.
   - Existing users with no `st.picks`: derive it on load from the first 3 of `st.subj` ordered by progress. Never lock anything already done.
7. Settings "Retake placement" is replaced by nothing; Test out (O6) supersedes it.

Verify:
- `check.py eval` runs a full fresh first run (who → picks → lab → tour → lesson → goal).
- `progress_test.py` (old saves are unchanged).
- A save with `placed=1` skips the whole thing.
- Flip `FLAG.paywall` in eval and assert that the locks match the model.

### O4: v177, nozzle intro lab (demo-visual skill first)
Files: new `v177.js`, registered as a `DEMOS` entry (`nozzle177`) so it lives in the Lab tab too. The steel-bar lab is untouched.

- **Physics** (state it in the demo's footnote):
  - Quasi-1D isentropic flow, γ = 1.20 (hot combustion gas), Tc ≈ 3300 K, M ≈ 22 g/mol → R ≈ 378 J/(kg·K).
  - Area–Mach relation solved by Newton iteration, subsonic before the throat and supersonic after.
  - pe/pc from the exit Mach number. Ambient pa from an altitude slider (0–30 km, standard atmosphere).
  - Over-expanded when pe < pa: shock diamonds, with the plume pinched inward. If pe/pa < 0.4 (Summerfield criterion), the flow separates inside the bell.
  - Under-expanded when pe > pa: the plume balloons outward.
  - Ideally expanded: a straight plume.
- **Nozzles to tap through:**
  - 15° conical
  - 80% bell (Rao, parabolic approximation)
  - truncated ideal contour
  - dual-bell (switches altitude regime)

  Each has its own length and divergence factor (conical λ = (1+cos15°)/2 = 0.9830). Exit velocity and thrust coefficient C_F are shown per nozzle.
- **Shared controls:** throat radius and expansion ratio ε (5–80) change all 4 nozzle shapes and their curves at once, plus the altitude slider.
- **Graph:** Mach number (or p/pc) against axial position for all 4 nozzles. The selected one is bright blue, the others dimmed to about 25% but visible.
- **Particles:** a GPU-friendly 2D canvas, about 800–1500 particles.
  - Speed follows the local Mach number, colour runs from hot to cool along the axis, with motion-blur trails.
  - Shock diamonds are drawn as bright Mach-disk bands in over-expansion.
  - Must hold 60 fps on a mid phone. If it doesn't, use fewer particles.
- **Intro mode:**
  - Question: "After the throat the nozzle gets wider. Does the gas slow down or speed up?"
  - Tap to guess, then the reveal (it speeds up past Mach 1) with real numbers.
  - Then "Try the shapes", then Continue.
- Every number is re-derived and run through the content-checker agent.

Verify: `check.py demos nozzle177` (empty report), a 2× screenshot in each regime, and a frame-time probe in eval.

### O5: v178, coach marks and contextual tours
Files: new `v178.js`.

- `coach178(steps)`: a spotlight cut-out around the target, a short bubble, and a tap anywhere to go on. It honours reduced motion and never locks scrolling.
- **First-visit tours, stored in `st.seen178={field,lab,practice,friends,calc}`:**
  - Field calc (2 steps), Lab (2), Practice (1), Friends (1).
  - **Calculator:** on the first numeric `fill` question the user meets, point to the calculator button and run a 3-step mini-walkthrough (open it, type, tap entry = Enter).
  - Since that fires on the first fill question anywhere, every course's lesson 1 should contain one. Sonnet audits this in S3.
- **Nudge dots:**
  - Count opens in `st.opens178`: one per cold start or per return after more than 15 minutes.
  - After 5 opens, a tab or day-card button never visited gets a small orange dot. It disappears on first visit.

Verify: eval walks each tour once and asserts it doesn't repeat; screenshots of the spotlight.

### O6: v179, per-unit Test out
Files: new `v179.js`, using `tree(sid)` (`index.html:1367`) for units and `QX` for questions.

- A "Test out" button on each unit banner that isn't done yet, and only on units the user can open.
- 8 questions drawn from the unit's lessons:
  - Prefer `fill`, `order`, `match` and `spot`; at most 2 `mc`.
  - Questions are spread across the unit's lessons and include its highest level.
  - No confidence buttons, and no Poke.
- Pass with ≤1 mistake: mark every lesson in the unit done (`st.done`) and record `st.tout179[unitKey]=date`.
- Fail: show "Start at lesson 1", with no penalty. You can retry after 24 hours.
- **Not logged as normal lesson stats.** Log it as an `ev` record with `k:'tout'`. Check the `hasOnly` field list in `firestore.rules` first. If a new field is needed, ask Seth; don't open the rules.

Verify: eval passes and fails a test-out, and `progress_test.py`.

### O7: v180, gears unit (lesson-cards and demo-visual skills, LEARNING_DESIGN.md first)
- A new first unit of Mechanical, "Gears", with 4 new lessons (new ids `mech-gear-1`…`4`).
- It goes ahead of "Machine elements" by inserting the lessons before `mech1` in `BUNDLE` order. `tree()` orders units by first appearance; verify that.
- Existing lessons and ids are untouched.

| Lesson | Content |
|---|---|
| 1. Spur gears and their parts | Tooth, pitch circle, module, pinion vs gear, mesh, backlash, addendum/dedendum. Visual vocab: tap a part to name it. |
| 2. Ratio, speed and torque | Gear ratio, speed vs torque trade-off, idler gears, direction. Fill questions use the calculator. |
| 3. Helical and herringbone | Helix angle, smoother and quieter, axial thrust, why herringbone cancels the thrust. |
| 4. Bevel, worm, rack-and-pinion, planetary | Changing axis direction, worm self-locking (condition stated), rack = linear motion. |

- **Demo `gears180`:** meshing gears drawn as true involute profiles that turn together.
  - Tap through types: spur, helical, herringbone, bevel, worm, rack.
  - A speed/torque readout.
  - Labelled-part mode for the vocab.
- Content-checker on every number; `check.py lessons` and `demolessons` empty.

### O8: Opus double-check before handing off
- Run the full checks: sanity, progress_test, `check.py all`, `devices.py --full`.
- Run playtests with 2 personas, one high-school/non-engineer and one engineering student, both with `--fresh`.
- Fix anything found.
- Write this plan to `docs/REDESIGN_PLAN.md` with status lines, update LAUNCH_PLAN (paywall model, placement and onboarding sections) and REFERENCE (feature notes), and save a memory entry for the new decisions.
- Then give Seth the Sonnet prompt below.

## Sonnet builds (after O8; paste-ready prompt delivered by Opus)

- **S1: Engineering Basics course** (new `sub:'basics'`, field "Start here", levels 1–2, free).
  - Write it with the lesson-cards skill. Run content-checker on all of it.
  - Every lesson gets a demo built from existing demos or the v17 engine, and at least one numeric fill question.
  - 3 units × 4 lessons:

    | Unit | Lessons |
    |---|---|
    | Units and numbers | SI units and prefixes; reading a measurement and significant figures; rates (per second, per metre); reading a graph |
    | Forces and energy in everyday things | mass vs weight; pressure; work and energy; power (a kettle, a bike) |
    | How things work | levers and torque; simple machines and gears (link to the gears unit); materials words (stiff, strong, tough, brittle); shop and drawing words |
- **S2: hover-guard sweep.** Apply the O1 `(hover:hover)` guard to `.sechead:hover`, `.gbk:hover`, `.labflask:hover` and any other `:hover` on tappable elements (grep `:hover{`).
- **S3: First-lesson audit.**
  - For lesson 1 of each of the 26 courses, list whether it has a demo, whether it has a numeric fill question (needed for the calculator tour), and a 1–10 "hook" score with one line on why.
  - Write it to `docs/FIRST_LESSONS_AUDIT.md`.
  - Append a fill question at the end only where one is missing (never insert mid-lesson). Hand everything else to Seth as a list.
- **S4: docs and housekeeping.**
  - Regenerate CODEMAP, check NEWS wording for the round, update the LAUNCH_PLAN status lines, and remove the price survey (`pqAsk`) entry point.
  - LAUNCH_PLAN:344 already lists the price survey for removal. Confirm with Seth first, since that's a beta feature.
- **S5: device matrix and playtests.** Run `devices.py --full` and the 4 playtest personas on the new first run. Report the findings to Seth without fixing anything big.

## Paste-ready prompt for Sonnet (S1–S5)

```
Read CLAUDE.md, then docs/REDESIGN_PLAN.md ("Sonnet builds" and the Status line). Opus shipped O1–O7 (b174–b180).
Do S1–S5 in order, one build file per shipped change (new-build skill), and commit+push each once its checks pass.

S1 Engineering Basics course. New lessons with sub:"basics", subName "Engineering Basics", field "Start here",
   levels 1–2, ids basics-<unit>-<n>. v176 already treats sub "basics" as always free, not a pick, and shows it as
   "free, recommended" on the Pick 3 screen once it exists (BASICS176, REC176 in v176.js): check that it appears.
   3 units x 4 lessons as listed in the plan. Use the lesson-cards skill and read docs/LEARNING_DESIGN.md first
   (follow its current Guess/Fill ratios). Every lesson: a demo (reuse DEMOS or the v17 engine; demo-visual skill)
   and at least one numeric fill question (the calculator show-around fires on the first one). Re-derive every
   number in a comment. Run the content-checker agent on the whole course, then
   python tools/check.py course "Engineering Basics", cards course "Engineering Basics", demolessons <ids>.
   The "simple machines and gears" lesson links to Mechanical → Gears (mech-gear-1…4, v180.js).
S2 Hover-guard sweep: wrap every :hover on a tappable element in @media (hover:hover) and (pointer:fine), the way
   v174.js fixed .nav .tab (grep ':hover{' in index.html and v*.js). New build file; no other changes.
S3 First-lesson audit → docs/FIRST_LESSONS_AUDIT.md: lesson 1 of each course (tree(sid)[0].units[0].ls[0]):
   has a demo? has a numeric fill? hook score 1–10 with one line why. Append a numeric fill question at the END
   of a lesson only where none exists (never insert mid-lesson). List everything else for Seth.
S4 Docs: python tools/codemap.py; check this round's NEWS wording (v174–v180) reads well for testers; update the
   LAUNCH_PLAN Status lines. Do NOT remove the price survey (pqAsk) until Seth says yes: ask him.
S5 python tools/devices.py --full, then the playtester agent for all personas with --fresh. Report findings to
   Seth; fix only small, clear bugs.

Rules: never reset progress (CLAUDE.md "Progress"), never reorder questions, new ids only. Report exactly what ran.
```

## Verification (end to end)
- After each build: `python tools/sanity.py`, `python tools/progress_test.py`, `python tools/check.py all`, and `python tools/devices.py`.
- Visual builds (O1, O2, O4, O5, O7) get 2× screenshots sent to Seth.
- Fresh-user run in eval: who → picks → nozzle → tour → lesson 1 with the calculator tour → goal → home with the day card.
- An old save (with `placed=1` and Practice used) opens to the new home with its progress intact and Practice reachable.
- Report what ran: mock Firebase only, unless it was tested on Seth's phone.
