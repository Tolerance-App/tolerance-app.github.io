# Overlap plan: find and fix every text overlap in labs and demos (Dec 2026)

**Status:** 2026-12-07: steps 1, 2, 3 and 5 done (b257, b258); step 4 partly (b259): about 75 demos still flagged, listed in tools/demo_backlog.txt (not exemptions).

Seth: overlapping text "makes the app look really cheap". Fix them all, and make sure new labs can't ship with them.

## What we know (measured 2026-12-07 on b253, origin/main c94f638)
- `python tools/check.py demos` (the b52 checker, `tools/demo-check.js`) reports **0 issues on all 464 demos**. Yet
  overlaps are visible. So the checker is blind, not the demos clean. Its gaps:
  1. Only `text-text`, `text-line` (straight lines only) and `clipped`. **It ignores curves, circles, arrows,
     rectangles and filled shapes.**
  2. **Sliders:** each slider only at its min and max, one at a time, others at default. No middle values, no
     combinations, no animation frames. (Seth asked for exactly this: "test all labs with sliders moved around, not
     just static at one point.")
  3. No near-miss check: labels touching (0 to 2 px gap) read as overlapping on a phone.
  4. It can't see canvas (`nzMount177` nozzle lab in v177.js, v57.js canvas) or HTML text outside the svg.
- A prototype probe (text vs any painted geometry via `isPointInStroke`/`isPointInFill`, default + slider
  min/max only) flags **125 of 464 demos**. Spot checks at 2× confirmed real ones: `mohr` (σ1/σ2 on the circle,
  "y face" on the dot), `ph-incline` (the "5" on the block under the force arrows), `x:cam-feeds-4` (Seth's
  example, below). Precision is not yet measured: some flags will be false (step 2 tunes it).
  - Prototype files (gitignored, in this worktree): `tools/out/probe.js` (run with
    `python tools/check.py eval "ovProbe()" --extra tools/out/probe.js`) and `tools/out/dshot.py OUTDIR id…`
    (screenshot demo ids mounted bare at 375 px; its right edge clips because the bare host has no card padding:
    that clipping is a harness artefact, **use `check.py demoshot <lessonId>` to judge clipping**).
- **Seth's examples (must be flagged after step 1, or the checker is wrong):** chip thinning and stickout,
  lesson `cam-feeds-4` (demo `x:cam-feeds-4`, v132.js + v162.js). At default: "ae/D 0.1" jammed against the stock
  rectangle and "programmed 0.06 mm"; "programmed fz" sitting on the curve and dashed line; legend swatches sit
  under their labels, not beside. Find the stickout demo too (grep "stickout" in v162.js and later layers) and sweep
  its sliders.

## Rules for this job
- Work in this worktree: `C:\Users\sethi\code\tolerance-app.github.io\.claude\worktrees\overlap-audit`
  (branch `worktree-overlap-audit`). Other sessions push to `main`: before each push,
  `git fetch origin main` then `git rebase origin/main`, then `git push origin HEAD:main`.
- **Shipping (Seth's answer):** commit and push per course batch once the batch's checks are clean and you've
  looked at its screenshots. After each push, send Seth a before/after contact sheet (SendUserFile, 2×).
- Fixes follow the build rules (`new-build` skill): demos in old `vNN.js` layers are fixed **in a new layer**
  (re-register the demo's `run`, or patch label positions after it draws). Don't edit old layers. `phys/`,
  `statics/` and `mom/` are modules edited in place. One build per batch; take the next free build number at
  commit time (others may have shipped meanwhile). Follow the `demo-visual` skill's layout rules.
- **Keep the idea and look of every demo.** Move labels; don't delete them, shrink them under 11 px or restyle the
  demo. No physics or number changes. If a fix needs a real redesign, list it for Seth instead.
- A build never resets progress: this job touches no lesson ids, question positions or storage.
- Post a one-line status at least every ~10 min. Never sit on a hanging tool.

## Step 1: upgrade the checker (`tools/demo-check.js`, keep its API and existing kinds)
1. **New kinds** (fold in the prototype):
   - `text-stroke`: a label crosses any stroked shape (curve, circle, arc, arrow, rect outline, dashed or not).
   - `text-fill-edge`: a label sits half on, half off a filled shape. A label fully inside a filled box, pill
     or circle is fine.
   - `text-crowd`: two labels closer than 2 px (Seth's "ae/D 0.1" case). Separate kind so it can be ranked lower.
   - `overflow`: the demo (svg or HTML) is wider than its card at 375 **and** 360 px.
   - `html-text`: HTML text inside `.demo` (readouts, notes, keys) overlapping other HTML text or the svg's labels.
2. **Exemptions** (each must be justified by a screenshot, and listed in the file header): `h52` halo labels
   (the line breaks around them), legend labels right after a key swatch (KEY115), shapes in
   `defs/marker/clipPath/mask/pattern`, a label's own background pill. Nothing broader.
3. **Slider sweep:** every slider at 5 points (min, 25, 50, 75 %, max) one at a time, plus **16 seeded random
   combinations of all sliders and pills together** (fixed seed, so runs repeat), plus every pill option. Animated
   demos (`D.rate`, raf loops, `kit.js` timeline): also sample 6 frames across one cycle at default and at 2 random
   combos (read how `demoU`/the kit clock advances; drive it directly, don't wait real time).
4. **Every issue carries its exact state**, e.g. `fz=0.04,ae=0.3,frame=3 text-stroke: "programmed fz" × path`,
   so it can be reproduced. Add `check.py demoshot`-style support for setting that state by slider name
   (it already takes `index=value`; add `key=value`).
5. Write the full report to `tools/out/demos.json`; print only a summary (counts per kind, flagged ids). The console
   cuts long output at ~20 KB.
6. **Speed:** measure. If a full run is over ~10 min, add `--shard i/n` and run shards in parallel.
7. **Done when:** `x:cam-feeds-4`, `mohr` and `ph-incline` are flagged for the problems above, and the stickout demo
   is flagged at whatever slider state looks bad.

## Step 2: calibrate (precision and recall)
- Pick 30 demos: 15 flagged, 15 clean, including Seth's examples. For each, take 2× `demoshot`s at default plus the
  2 worst flagged states, look at every one, and label each finding real or false.
- Tune thresholds/exemptions until **every overlap you can see is flagged** and false flags are under ~15 %.
  Missing a real overlap is worse than a false flag.
- Record the result (n real, n false, what you tuned) in REFERENCE under the demo-check notes.

## Step 3: visual sweep for what geometry can't see
- Add `python tools/check.py demosheet <ids…|all> OUTDIR`: contact sheets at 1×, 6 demos per sheet, each demo shown
  at default and at its worst flagged state (or one random combo if unflagged).
- Review **all** sheets once (about 80): fan out to subagents in batches of ~10 sheets; each returns only
  `id · state · problem` lines (crowding, labels on drawings, unreadable colour on colour, canvas labs).
  Canvas labs (`nzMount177`, the v57 canvas) get their own 2× shots across their controls.
- Merge with the checker's report into `tools/out/overlap_todo.md`: one line per demo, grouped by course, with the
  file that defines the demo (CODEMAP, or grep the id; `x:<lessonId>` demos map through their lesson) and severity:
  1. text on text, text cut off, overflow;  2. text on a drawing;  3. crowding.

## Step 4: fix in course batches
- Order: courses with the most severity-1 items first. Physics (`ph-*`, ~25 demos) is one batch in `phys/`.
- Per demo: move labels beside what they name (above/below a curve's end, outside a circle, off the arrow), use
  the strip above the plot for keys (v53), check at default + the flagged states + 3 random combos.
- Batch done when: `python tools/check.py demos <batch ids>` is empty (or each remaining line is a justified
  exemption), you've looked at the 2× sheet, `python tools/check.py demolessons <their lessons>` passes,
  `python tools/sanity.py` passes. Then build bookkeeping (`new-build` skill), commit, rebase, push, send Seth
  the before/after sheet.
- Anything you can't fix without redesigning the demo: list it at the end of `overlap_todo.md` for Seth with a 2×
  shot. Don't redesign.

## Step 5: guard new labs
1. **CI:** add a `demos` part to `.github/workflows/check.yml` (its own matrix job, sharded if slow) that runs the
   full sweep. It fails on any finding not in `tools/demo_ignore.txt` (same format as `tools/matrix_ignore.txt`:
   substring + `# why`). At the end of this job the ignore file holds only Seth-approved exemptions.
2. **Skills:** update `demo-visual` (Checks) and `new-build` so every new or changed demo runs
   `check.py demos <ids>` with the sweep and gets a 2× `demosheet` look before commit. Say plainly that the
   checker can't see canvas.
3. **Docs:** REFERENCE (demo-check notes: new kinds, sweep, exemptions, calibration), CODEMAP regenerate,
   CLAUDE.md's testing line if the command changes.

## Finish
- Final full run: `check.py demos` empty except `demo_ignore.txt`; CI green; `overlap_todo.md` has only the
  redesign list. Send Seth a short report: demos fixed per course, what's left for him, false-flag rate, run time.
