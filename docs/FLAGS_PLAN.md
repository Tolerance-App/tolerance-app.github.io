# Flags round (pulled 2026-12-06 from flags.html)

**Status (2026-12-06):** built and pushed: A1–A9, B2, B4, D1, D2, D4 (build numbers in docs/SCROLL_PLAN.md). D6 done by
the day card; D7 replaced by b199. D3 shipped b235 (option A) and D5 b237 (option B): overnight guesses, not Seth's pick. B1 and B3 shipped dark in b239 (flags `chipfb`, `partial`; admin toggles in Settings), waiting for Seth to try
and switch on. b256 (nav2 island): D2 sizes carry over to the floating bar; D6 unaffected (Today card retired in b252). Left: Track C (needs Seth's mockup pick), content items. "Fixed in bNN" is set on flags.html for the shipped flags.

B4 leftovers (not changed): other Numerical methods cards whose variable list order differs from the equation:
numm-opt-1 card 2, numm-opt-3 card 3, numm-opt-4 card 4, numm-reg-1 cards 2 and 3, numm-fin-3 card 2.

## Context
flags.html had 25 open items: 23 of Seth's flags (b134–b177) and 2 old price-survey replies (ignored). About a third are
heavy UI changes to home, the tab bar and the Lab tab, which the running **Paywall and placement test redesign** session
owns (O1–O8 in REDESIGN_PLAN, then its own Sonnet builds S1–S5). Seth's priorities: launch as soon as possible, and
fewer bugs over faster changes. So this round:
- does the isolated fixes now, in files the redesign never touches (`phys/`, one Numerical methods lesson);
- builds the calculator-chip feature behind a flag, away from home/tab code;
- does Field calc research and mockups now, but no app code;
- queues every home/tab/Lab UI flag until the redesign has pushed.

**Seth's decisions (2026-12-06):** UI flags wait for the redesign · Field calc: mockups now, build before launch ·
chip feedback: build it behind a flag, plus an audit of old multi-step questions.

## Rules for every track (no collisions with the redesign session)
1. **Never work in the main checkout** while the redesign session is running. It has uncommitted `v178.js`/`v179.js` and
   edits to `index.html` there. Each track uses its own git worktree on a `flags-<track>` branch from `main`.
2. **Don't touch** `index.html`, `version.json`, the boot line or `vNN.js` numbers inside a worktree, except for Track B's
   one new layer file, written as `vFLAGS-B.js` and only renamed at merge time.
3. **Merging (Opus only, after the redesign has pushed):** rebase the branch on `main`, take the next free build number
   (`ls v*.js`), add the script tag, then do the `new-build` checklist (FB.ver, version.json, NEWS, TF48, codemap).
   Then sanity + progress_test + `check.py` on the affected parts + devices, a 2× screenshot for anything visual, push.
   One merge = one build. Don't stack two branches into one build.
4. Lesson ids and question positions are permanent. "Make it harder" means appending at the end, never rewriting `#0`.
5. `tools/check.py` already picks a free port, so parallel checks are fine. Don't use the browser pane.

## Track A: Sonnet, physics demo fixes (start now)
Files: `phys/demos-*.js` (edited in place) and only `phys/p1-*.js` for label/option text. Use the demo-visual skill.
Every demo ends with an empty `check.py demos <id>` and a 2× `demoshot`.

| # | Lesson → demo (file) | Flag | Size |
|---|---|---|---|
| A1 | p1-app-3 → `ph-atwood` (demos-friction) | "Arrows are wrong direction". **Bug: do first.** Re-derive the direction of each force and acceleration arrow. | S |
| A2 | p1-2d-4 → `ph-river` (demos-2d) | Rename "current speed" to "water speed". | S |
| A3 | p1-nl-4 → `ph-pair` (demos-forces) | The two people must visibly touch at the contact point. | S |
| A4 | p1-app-2 → `ph-incline` (demos-friction) | Add a friction slider with 0 at one end; remove the old surface options. | M |
| A5 | p1-2d-1 → `ph-shadows` (demos-2d) | Mark θ on the drawing. Keep the graph axes fixed so a change in θ is visible. | M |
| A6 | p1-1d-5 → `ph-fall` (demos-motion) | The right-hand graph reads oddly: draw a dotted line that traces as the object moves. | M |
| A7 | p1-nl-3 → `ph-fbd` (demos-forces) | Make it clearer: a scale under the object that shows apparent weight change (lift-off when it reaches 0). | M |
| A8 | p1-1d-1 `ph-pos` + p1-1d-2 `ph-vel` (demos-motion) | Plot x(t) and v(t) on one graph (two y-axes or a shared scale, labelled). Show the tangent on the x(t) curve whose slope equals the v(t) value. | M |
| A9 | p1-1d-1 and every demo where an object moves from its inputs | Add a **Launch** button: inputs set, Launch runs the motion, then Reset. Build it once in `phys/kit.js` and reuse it. List the demos it applies to before wiring them. | L |

Hand back to Opus: branch name, what changed per demo, the check output, and the screenshots. Don't merge.

## Track B: Opus, chip feedback and reveal improvements (start now, in a worktree)
B1. **Calculator chips on equation questions** (flag `chipfb`, off by default; turn on with `?flag=chipfb`):
- Wrong answer on a question solved with the calculator/solver: chips that were placed in the wrong slot (or are
  unused when they're needed) flash red and shake once. Correct ones stay still.
- Two misses in a row turn the question into a reveal: the next tap shows the correct chips in their slots (same
  reveal feel as lesson cards). Normal scoring rules: it counts as a miss.
- Multi-equation questions: step 1's equation shows first, then step 2 once step 1 is solved.
- First read REFERENCE (solver b58–b97, chips b97, `QD30`) and CODEMAP for which layer owns `showQ`/`feedback`/solver.
- Then 2× screenshots, a TF48 entry, and run `check.py course` on 2 courses that use the solver.
B2. **Audit (Sonnet, read-only, after B1 starts):** list every fill question whose answer needs more than one
equation (QD30 has 2+ equations, or a `why` that chains results). For each: does it already go step 1 → step 2? Write
the list to `docs/MULTISTEP_AUDIT.md`. Opus fixes the ones it can by data, not by reordering questions.
B3. **Partial-word reveal chips** ("want soon"): blanks show some letters first, based on how easy the word is to guess
and how obvious it is in the sentence (short or common words: first letter only; long or technical words: a few
letters). This touches card reveal (redesign O2, v175), so build it last in Track B and merge only after the redesign
pushes. Check it against LEARNING_DESIGN.md (generation effect: show as little as still lets people produce the word).
B4. **numm-opt-2 content** (defined in v40/v45, patched in v108): gradient symbol ∇f if that's correct (Seth: "if not
leave it"). Equations and their words read in the same variable order, the way someone would write the math down.
Content-checker first. Then grep the other Numerical methods lessons for the same order mismatch and list them.

## Track C: Field calc rewrite (research + mockups now; build after the redesign pushes)
- Research how quick calculators and graphing apps handle "just calculate fast" plus recents plus graphing (Apple
  Calculator, Desmos, GeoGebra, PCalc, Soulver, Numi). Primary sources, labelled as vendor pages.
- Seth's direction: keep eyes near the top. Put the entry line and the context/answer at the top, like the Learn tab
  topics and the Lab topics.
- Make 2–3 screenshot mockups (design-mockups-first rule) and send them to Seth. He picks one, and then the build goes
  through the normal merge rules. Keep what works today: swipe left to delete, tapping the entry box is Enter,
  `tol_fc64` recents, the solver, KaTeX, chips, paste prefixes.

## Track D: home / tab / Lab UI polish (queued: starts only after the redesign session pushes O8)
Mockups first for D1, D3 and D5. One build per row. Order is lowest risk first.

| # | Flag | Notes |
|---|---|---|
| D1 | "Every lesson" in the Lab should open every lesson, not a course tab like Computational methods. | Bug: smallest. Do first. |
| D2 | Tab bar icons: Field calc is too cramped; Lab beaker maybe a bit bigger; Learn icon maybe resized. | Size and spacing only. Keep the icon style. |
| D3 | Unit tub gradient is too symmetric and neon. | Less saturated, asymmetric light. Show 2 options. |
| D4 | Lab menu: "Model sets" and "Not on your path" should sit under the other labs. Show **all** labs even when locked by the pick-3 model, so people see how many there are. The topic filter still shows only that topic's labs. | Lock state only under `FLAG.paywall`. |
| D5 | Lab completion: replace the green check with something more rewarding (fill the lab or the beaker with colour). | Mockups first. |
| D6 | Keep focus near the top on Learn (friends and practice up top, not the bottom) so switching to Lab feels continuous. | Check against the redesign's day card first. Some may already be done. |
| D7 | Day card motion: when open, scrolling toward the current lesson scales it uniformly about its centre; near fully collapsed it slides up into the top bar. | Refines redesign decision 3 (snap + pull-down). Reduced-motion fallback. Device matrix plus a real phone. |

## Content left for after launch (or for Sonnet when free)
- Aerospike nozzle (Seth, 2026-12-06): for a later propulsion lesson, not the intro nozzle demo.
- mech1#0 "make this harder, maybe a carriage nut": append a harder question at the end of `mech1`. Wait until the
  redesign's gears unit (O7, which inserts before `mech1`) has pushed.
- gdt-datums-1 "show a photo of one with some things": a drawn figure of a part with datum features A/B/C and a
  datum target, not a real photo (copyright).

## After each merge
On flags.html, set "Fixed in bNN" for each flag that shipped (through `window.FLAGS.set`, Claude in Chrome).
Update this file's Status line.

## Verification
- Per merge: `python tools/sanity.py`, `python tools/progress_test.py`, `python tools/check.py` on the affected lessons,
  demos or courses (`all` before the last merge of the round), `python tools/devices.py`. Exit code 0.
- Visual changes: 2× screenshots sent to Seth before pushing.
- Chip feedback: tested with `?flag=chipfb` on at least one single-step and one two-step question; flag off = unchanged.
- Report what ran: mock Firebase unless tested on Seth's phone.
