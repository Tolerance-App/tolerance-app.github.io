# Tolerance — full reference

The complete project notes (moved out of CLAUDE.md on 2026-11-25 so they don't load on every message).
CLAUDE.md keeps the rules that apply to every task; grep this file by heading when a task touches that feature.
Keep adding feature notes here, not to CLAUDE.md.

Duolingo-style app for engineers: short daily lessons across many engineering subjects (vocab, variables,
equations, component design, design review, "how it sounds at work"). Owner: Seth (CU Boulder mechanical and
aerospace student). Testers: engineers, engineering students and non-engineers, mostly on phones.

The working name is **Tolerance**. A rename is undecided (Shim, Nominal and Epsilon were all set aside), so
don't rename anything in code or UI unless Seth asks.

## Where things live

- **Live site:** https://tolerance-app.github.io/ — GitHub Pages from `main`, repo root (`.nojekyll` present).
  Repo: `Tolerance-App/tolerance-app.github.io` (public). Pushing to `main` deploys in about 1–2 minutes.
- **Old addresses:**
  - `sethijacob.github.io/tolerance` was a 404 after the repo moved to the Tolerance-App org on 2026-11-16.
    Since 2026-11-21 it is a forwarding page that carries progress over (see "Open items").
  - The old claude.ai artifact (`cdd7542b-…`) shows a "Tolerance has moved" card whose button points at that
    address, so it reaches the new site again through the forwarding page.
- **iOS app (2026-12-06, LAUNCH_PLAN Phase 7):** Capacitor 9 project in `app/`, bundle id `io.github.toleranceapp`
  (permanent once registered). `python tools/build_app.py` copies the app's files into `app/www` (gitignored), using
  an allowlist built from index.html's `<script src>` tags plus the legal pages and icons. Admin pages, docs, tools,
  rules and `sw.js` never ship. Build and TestFlight upload run in `.github/workflows/ios.yml` (run by hand; it uploads
  only when the `ASC_*` + `APPLE_TEAM_ID` secrets exist). A push to `main` updates the website only: app users get
  changes through a new build plus review. Store text draft: `docs/STORE_LISTING.md`.
- **Backend:** Firebase project `tolerance-fe244` (free Spark plan). Anonymous auth only, plus Firestore.
- **Security rules:** `firestore.rules` in the repo is the source of truth, but it is **published by hand** in
  Firebase console → Firestore → Rules. There's no `firebase.json` yet. If the Firebase CLI is set up, deploy
  with `firebase deploy --only firestore:rules` and check them in the emulator first.
- **Project docs:** decision and build logs live in the claude.ai Project "Engineering Duolingo App"
  (files like `PROGRESS_SYNC_…`, `MOVE_TO_OWN_SITE_B33_…`, `LESSON_STATS_B34_…`). `README.md` is out of date:
  it still gives the old URL.

## How the code is built (read this before editing)

- `index.html` (~1.6 MB) is the whole app: CSS, one big script, and the lesson content. Inside it, builds are
  **stacked layers** marked `/* ===== vNN … ===== */` (v4 through v30, plus b31). Each layer changes earlier
  behavior by wrapping functions:
  ```js
  const _fin34 = finishSession;
  finishSession = function () { /* before */ const r = _fin34.apply(this, arguments); /* after */ return r };
  ```
  The same function is often wrapped 5–9 times (`finishSession`, `home`, `showQ`, `settings`, `feedback`…).
  The last wrapper loaded wins, and every wrapper must call through to the one before it.
- **A new build is a new file:** `vNN.js`, plus one `<script src="vNN.js">` tag placed after the previous one
  and before the boot line `<script>applyTheme();build();home();netInit();</script>`. Current order:
  `fbsdk.js → fbnet.js → v32.js → v33.js → v34.js → v35.js → v36.js → v37.js → v38.js → v39.js → v40.js → v41.js → v42.js → v43.js → v44.js → v45.js → v46.js → v47.js → v48.js → v49.js → v50.js → v51.js → v52.js → v53.js → v54.js → v55.js → v56.js → v57.js → v58.js → v59.js → v60.js → v61.js → v62.js → v63.js → v64.js → v65.js → v66.js → v67.js → v68.js → v69.js → v70.js → v71.js → v72.js → v73.js → v74.js → v75.js → v76.js → v77.js → v78.js → v79.js → v80.js → v81.js → v82.js → v83.js → v84.js → v85.js → v86.js → v87.js → v88.js → v89.js → v90.js → v91.js → v92.js → v93.js → v94.js → v95.js → v96.js → v97.js → v98.js → v99.js → v100.js → v101.js → v102.js → v103.js → v104.js → v105.js → v106.js → v107.js → v108.js → v109.js → v110.js → v111.js → v112.js → v113.js → v114.js → v115.js → v116.js → v117.js → v118.js → v119.js → phys/kit.js → phys/demos-motion.js → phys/p1-1d.js → v120.js → v121.js → v122.js → v123.js → v124.js → v125.js → v126.js → v127.js → v128.js → v129.js → v130.js → v131.js → v132.js → v133.js → v134.js → v135.js → v136.js → v137.js → v138.js → v139.js → v140.js → v141.js → v142.js → boot`. `boot135.js`, `boot137.js` and `boot222.js` load before the base script (see Launch safety).
  - Don't rewrite or reformat old layers inside `index.html`. Prefer small, targeted wrappers in the new file.
  - Set `FB.ver="bNN"`, and add a "What's new" entry with `NEWS.unshift({d, t:[…]})` when testers would notice the change.
  - **Bump `version.json` to `{"v":"bNN"}`** with every build. Since v42 the app fetches it (no-store) on open
    and on returning to the foreground, and reloads at `./?b=bNN` once the user is on a calm screen.
    Without the bump, Home Screen apps keep running the old build.
    b56 adds Settings → Beta → Updates ("Running bNN · latest bMM", tap to force a fresh reload) and lets the
    daily screen count as calm.
- Because they're wrapped, functions declared with `function x(){}` get **reassigned** later (`x=function…`).
  Grep for `x=function` before assuming which version runs.
- **Key globals:**
  - `st`: user state, saved to localStorage `tol3`.
  - `SS`: the current session (`kind`: lesson, review, practice or place; `qs`, `i`, `score`, `t0`, `l`, `u`).
  - `LS`: all lessons after `build()`. `QX`: question lookup by key. `NODES` / `UNITS`: the path.
  - `view`: the current screen. `NET`: db, uid, save status.
  - `DEMOS`: lab registry. `QD30`: per-question equation map. `PASS={lo:.5,hi:.8}`.
- `fbnet.js` makes the claude.ai artifact API (`claude.use("db")` / `claude.use("user")`, `db.doc(p).get/.set`,
  `db.collection("people").onSnapshot`) work on top of Firebase. The app code still talks to that interface, so
  keep new storage code on it (`NET.db.doc(path).set(...)`). That's what lets the app move backends without rewrites.
- `fbsdk.js` is Firebase JS SDK 13.4.0 bundled with esbuild from `tools/sdkentry.js`. It exports only
  initializeApp, getAuth, signInAnonymously, onAuthStateChanged, the persistence helpers, getFirestore, doc,
  getDoc, setDoc, deleteDoc and onSnapshot. To use anything else, add it to `sdkentry.js` and rebuild with
  esbuild. `stats.html` gets Firestore from the gstatic CDN instead.

## Progress: rules that must not break

Seth's top rule: **a new build must never reset anyone's progress.**

1. Never rename the localStorage key `tol3` or the Firestore paths `data/users/{uid}/progress`, `progress_bak`,
   `people/{uid}`, `fb/{uid}` or `ev/{id}`. You may add fields but never remove them. If a field's shape has
   to change, migrate it when the app loads.
2. **Sync only adds.** `mergeP28` (wrapped in v32) never lowers `done`, `xp`, `best`, `days`, `blind` or
   `doneAt`. Streak and last-day come from the copy with the later day; everything else comes from the newer
   copy. A blank start-up copy never counts as newer (`FR32`). Keep this behavior.
   Mistakes merge key by key (v96): `st.miss[key]` = time missed (old entries 1), `st.missOff[key]` = time fixed; a
   key stays if it was missed after its last fix on either copy. Before b96 `miss` came whole from the newer copy, so
   a re-added Home Screen app (which saves during onboarding) wiped mistakes on Google sign-in. Any new per-key
   collection in `st` that can shrink needs the same treatment, not newer-wins.
3. Before the first push each day, the previous cloud copy is saved to `progress_bak`.
4. **An anonymous account belongs to one origin.** Moving to a new domain or path gives every user a new,
   empty account. Never change where the site is hosted without a move path. The existing move path is
   `#import=<base64url JSON {tolerance:"move", st}>`, which the new site merges with `mergeP28` (see `v33.js`).
5. **A Home Screen app on iPhone is a separate device** with its own empty storage and account. v35 asks
   on its first open, "Played Tolerance before?", and offers to paste a progress code. Restoring onto a
   blank copy fills in courses, placement and the welcome (a progress code carries only xp, streak, best,
   last, done, miss, days and blind).
6. Settings → Progress also has "Copy progress code" and "Restore progress", which work by hand.

## Lesson content

- **Learning design: read `docs/LEARNING_DESIGN.md` first** whenever you build or change lesson cards,
  write card content, or add any new way to learn. It has the research summary and Seth's decisions:
  A + B card layout, tap anywhere to reveal the next piece, upright serif math, **Guess** for answers
  with few options (numbers, higher/lower, true/false) and **Fill** for words.
- **Where it lives:**
  - Lessons are in `const BUNDLE=[…]` inside `index.html`, in "v8 format":
    `{id, sub, subName, field, section, branch, lv, title, req, plain, cards, eqs, talk?, demoNeeded?, figNeeded?, qs}`.
  - Older lessons come from `BASE` (array rows plus `NQ`).
  - Later builds patch or add lessons by changing `BUNDLE` before `build()` runs. v32 uses `BUNDLE.push`
    guarded by `bq32(id)`.
- **Levels:** `lv` is 1–6 in content (Basics, Applied, Advanced, Expert, Professional, Specialist).
  `build()` stores it as 0–5.
- **Question types:**
  - `mc`, `say`, `decode` (with `who`): exactly 3 wrong options.
  - `fill`: a numeric `a` with relative `tol` and `unit`, or a text `a` given as a list.
  - `order`: items listed in the correct order. `match`: 3–5 pairs. `spot`: `lines` plus a 0-based `bad`.
- **Ids are permanent.** Progress (`st.done[id]`) uses the lesson id. Mistakes (`st.miss`), the equation map
  (`QD30`) and stats use question keys `"<lessonId>#<index>"`, where index is the question's position. So
  **never reorder or insert questions in the middle of an existing lesson.** Add new ones at the end. If you
  really must restructure, migrate the old keys.
- **Content rules** (from the handoff to ChatGPT, which writes most of the content):
  - Re-derive every number yourself.
  - Every card with a formula says what is held constant and what the model assumes.
  - No "always", "much" or "exponentially" without stated conditions.
  - Each objective is tested by at least 2 questions in different forms. The mistake queue asks a sibling
    question after a correction.
  - Each `why` names the specific mistake behind each wrong option.
  - Use SI units with explicit `tol`, and 3–4 significant figures.
  - Stress is never a safety verdict.
- **Demos and figures:**
  - The labs are in `DEMOS`, and v17 is the data-driven 2D demo engine.
  - The Lab lists lessons; a model shows there only through its lesson (`DEMO_OVR`). v39 adds standalone
    "model sets" (Computational Methods, Dynamics and Control) for demos without lessons: `XD39` holds the
    pasted spec JSON, `XS39` the sets. The top-right plot `note` fits about 36 characters on a phone.
  - Seth wants every lesson to have a demo or visual. Any question that refers to a graph should show one.
  - The **ideas in the existing demos must be kept** even when their visual style is redone.
- Seth wants as much content as possible and will cut it back later. "Nothing is too specialized." Lessons
  may appear in more than one place.

## Lesson stats (b34)

- `v34.js` writes one record per finished or quit lesson, review or practice session to `ev/{uid}_{rand}`.
  - Fields: `u k id t sub br lv n sc pass sec ok miss end at v d ts`. `ok` and `miss` hold first-answer question keys.
  - Records are queued in localStorage `tol_ev` while offline. Placement tests aren't logged.
- `stats.html` is a private dashboard. Rules allow reading `ev` and progress docs only for the IDs listed in
  `isAdmin()`: Seth's phone `WHBKG7KuQRSLpzV30OufPId1VRb2` (older phone ID; one browser or the Home Screen app), his phone's
  stats.html ID `2XLhCOa10YY7DrCgB9CyG3a6Awn2` (added 2026-11-17), computer `P2jBBhX9biR9oE6z9bZtLtGGnUf2`, new phone ID `Qpuv5OLWVcSYxi6055NJi3TyfgI2` (added 2026-11-18), and the Chrome
  profile Claude in Chrome uses `u0izSBG81pVQ2pqO1EGF8RDzB3m2` (added 2026-11-17 so Claude can read stats.html).
- If you add a field to an `ev` record, add it to the `hasOnly([...])` list in the rules too.
- Until 2026-11-17 the published rules refused `ev` writes, and v34 drops a record on a permission error, so
  there are no lesson stats from before that date. A `diag-test` record (k "test") from the Chrome admin is in `ev`.
- If you add an admin ID to `isAdmin()`, add it to `SETH` in `flags.html` too.

## Tester flags (flags.html)

- `flags.html` is the admin flags page (link at the top of stats.html). It lists every item in every `fb/{uid}`
  doc, newest first, with its context (lesson, part, question key, screen, build, viewport).
- Triage lives in `fbtri/{uid}_{itemId}`: `s` status (open, fixed, wontfix, dup), `c` category (bug, content, ui,
  idea, question, other), `fix` build (typing one marks the flag fixed), `note`, `at`, `by`. Admin-only in the rules.
- Price-survey answers (`type:"price"`) are hidden unless ticked. "Copy list as text" copies the filtered list.
- **Test recent fixes** (`v48.js`, `TF48`): a Settings checklist shown only on admin IDs (or a device that
  opened the site with `#fixes`, or tapped the copyright line at the bottom of Settings 7 times: v49, for
  the Home Screen app). Each entry jumps to a lesson, an exact question (by key) or a Lab model.
  **Every build that fixes a lesson, question or model adds an entry to the top of `TF48`** so Seth can
  check it on his phone. Sessions opened from it skip lesson stats (`SS.logged34`).
- Old flags: the 98 flags from the old claude.ai artifacts (all Seth's, b1–b30) were imported on 2026-11-19 into
  `fb/i0Uu2YU1ZTbicAyENHoPmaRfqG13`, an import-only anonymous account nothing else writes to (`OLD_APP` in flags.html,
  shown as "Seth · old app"). Seth's Google-account uid on the app is `ke1WMzWdqOV1J1fRo3wGLK85Osf1` (`SETH_ALSO`,
  display only; it is not in `isAdmin()`).
- Bulk triage hook: flags.html sets `window.FLAGS` (`list(all)`, `set([[key,{s,c,fix,note}],…])`, `reload()`). Claude in
  Chrome's JS runs in an isolated world, so call it by injecting a `<script>` that writes results to `document.body.dataset`.
- Claude works the flags through Claude in Chrome on the admin Chrome profile: open flags.html, read the list,
  suggest categories, and set "Fixed in bNN" after a fix ships. Ask Seth before marking another tester's flag
  won't-fix.

## App layer (iOS wrapper, b219+; docs/APP_LAYER_PLAN.md)
- Everything app-only is gated by `APP.native` (v219.js). The website must behave the same with or without these layers.
- `APP.iap` is a build constant (false): `FLAG("paywall")` can't be turned on remotely in the app. `?flag=` ignored.
- Hidden in the app: beta wording, `#fixes`/7-tap checklist, Home Screen guide, Google sign-in (4.8), Updates row,
  version.json checks, service worker, question Skip. What's new restarts at "Version 1.0".
- Fonts, KaTeX and mathjs come from `app/www/vendor/` (tools/build_app.py; needs `npm ci` in `app/`).
- `tol3` is mirrored to Capacitor Preferences (`tol3_mirror`). A blank start merges the mirror back (mergeP28) and
  reloads once. A blank copy never overwrites the mirror, and **account deletion must remove the mirror**.
- Haptics and reminder (v228.js): `st.haptics` (on unless false), `st.rem` {on,time,from,n,asks,next}. The reminder is
  asked after the first finished lesson (once more 3 lessons later at most), local only, days 1,2,3,5 then a pausing
  note on day 7. Notification ids 7001–7007. Account deletion cancels them. `navigator.vibrate` is a light tap in the app.
- Slider haptics, web (v242.js): one 5 ms `navigator.vibrate` per step change, >= 60 ms apart, trusted input only, off when
  `st.haptics===false` or reduced motion; does nothing when `APP.native` (v228 does the Taptic version). Feel targets and the
  measuring tool: `docs/FEEL.md`, `python tools/feel.py`.
- Test with `python tools/check.py <mode> … --app` (fake Capacitor in tools/mockcap.js, serves app/www).

## Design decisions (don't undo without asking)

- **Overnight tester round (b246, `v246.js`):** first-run nozzle feedback is under 60 words with Mach detail behind
  "More"; Pick 3 says Basics is "Free · not counted"; the Home Screen sheet needs 1+ lesson done and never shows over a
  sheet, coach or within 1.5 s of a tap; a tap on a PREDICT card with no answer pulses the options and toasts; Test out
  results say "Test out" and Continue goes to Learn; the Units figure has an L slider (`fs246`). Learn opening scrolled
  to the current lesson on the bottom-up path is by design. `tools/playtest.py --home/--lesson` now mark first run done.
- **Round 2 (b247, `v247.js`):** after the first-run nozzle answer only one slider ("How wide the bell opens") and a
  plain line show; "Open the full model" reveals the rest (`mini247`/`full247`); the Lab keeps the full demo. Basics
  "SI units and prefixes": prefix slider on idea 3 (`pf247`), newton in plain words, 10⁴/10⁶ explained. Revealed Fill
  blanks lose the underline (it looked like a definition) and a tap on one means "go on". A Predict card says "Tap
  anywhere to go on" after the answer. No app tips in a Test out; the Tools tip is one short line that leaves by
  itself; a one-time keypad hint (`st.tips.kp247`). Test out questions read "Test out · N of 8" and the result drops the
  safety-factor quip. A definition card moves off Continue. Lab first-visit tip is one step, on the first model of the
  user's course. Not changed: browser back leaves the page (the app has no history entries; blank page is the browser's).
- **Lift slider smoothness and demo upgrades (b249, `v249.js`):** `demoU` for ids in `FAST249` (`lift`): a trusted slider input is batched
  to one redraw per animation frame and patches the live svg in place (animated dots and their `<style>` are left running;
  TIDY53 nudges are re-applied by label text). A full redraw runs at most every 450 ms during a drag and 110 ms after the last
  input. Synthetic inputs (check.py) stay synchronous. feel.py --cpu 4 slider drag: frames over 20 ms 98/318 -> 26/329. Also
  POSTDX redraws: ph-pair, ph-standing, ph-proj (and ph-proj-h), ph-inertia, piston.
- **CI fixes (b248, `v248.js`, run 47775588481):** v42's 3 s `check42` can fire mid-load on a slow start (FB.ver still old), so a
  stale `UPD42.pend` later reloaded the app onto the same build (the 'Execution context was destroyed' breakit failures);
  `apply42` now drops a pending version that is not newer than the running `FB.ver`. The b247 'Tap anywhere to go on' cue
  hides itself when it would run under Continue. Units figure slider on one row with a one-line caption; two-character
  term chips (`Ah`, `Wh`) use `.w248` (19 px). breakit harness: reload/goto timeouts 60 s, fill scenario clicks Continue
  with `el.click()` (desktop WebKit reports a landscape screen, so v45's upright cover sits over it).

- **Engineering Basics** (b181, `v181.js`): free starting course, sub `basics`, field "Start here" (first in
  FIELD_ORDER), 3 units × 4 lessons `basics-<units|force|how>-<n>`. Never counts as a pick (v176).
- **Survey sheets (b167, Seth):** "Which describes you?" and the price question open on Home only, never on the
  result screen, one per app load, and none before 2 finished lessons. The price question is gone (b184).
- **Look back and return (b167):** `rwReturn` puts the saved live DOM back, so Poke and other handlers survive.
- **rc card indices are `LS` indices** (b140): `build()` puts "In plain English: …" at `cards[0]` (and a "How it sounds
  at work" card last when `talk` exists), so `rc98(id, 0, …)` is that plain card, not the first authored card. b138/b139
  numbered from the authored list and were one slot early; v140 shifts them. Check with `LS.find(l=>l.id==…).cards`.
- **Quit goes back where the lesson was opened** (v121, `RET121`): cardScreen/showQ remember the view they were
  opened from (Lab model, Lab, Learn section, guide, Explore, Settings, Practice); Quit → home() then that view.
- **Screens fit one phone height** (v121, `fit121`): a question or card taller than the screen shrinks its `.fig17`
  figure (to 110 px at least). Reveal-card Guesses keep the earlier pieces visible unless the card would not fit.
- **Picture registry** (v121, `PIC121[demoKey]=fn(v)`): later builds add or replace a demo's picture by assigning
  an entry; `inst121` wraps each demo's run once. Returns `{g,h,css,over}` (above), `{below,h,css}` or `{full,g,css}`.
- **Demo pictures with colour and motion** (v119, `stack119`, `K119`, `G119`): flat graph-only demos get a picture
  of the real thing above the graph (or in place of an older drawing), with gradients and slow CSS-keyframe loops.
  Keyframes live in a `<style>` inside the demo SVG with unique names; the delay is negative from the clock so a
  slider drag (which redraws the SVG) keeps the phase. Class `m119` = stops under prefers-reduced-motion, and the
  static pose is the end state. Motion stays calm: loops of 5–8 s, no flashing. Batch 1: mat-basics-2,
  mfg-sheet-3, elec-mcu-2, diffeq-pde-3, ctrl-pid-1. The remaining graph-only demos are listed in the v119 notes.
  - b121–b130 (2026-11-28) worked through the open flags and most of that list with `PIC121` pictures: fluids (v122),
    electronics with moving electrons (v123), motors (v124), aero (v125), mechanical + rebuilt Roche and datums demos
    (v126), vocab/networking (v127), and the graph-only list (v128–v130). Each vNN.js header lists its demos. Left on
    purpose (already a picture of the idea, or naturally a plot): ladder, Newton, Euler, ratio test, PCA, waves,
    retries, group weighting, MATLAB ranges, thresholding. Shared helpers: `along123` (dots along a polyline at
    piecewise speeds, used for electrons and flow), `flow122` (particles through a pipe of changing size),
    `motor124`, `plane125`, `K122` (named keyframes), `smp126` (sampled keyframes).
  - b134 (2026-11-28): a fresh audit (every Lab demo mounted, gradients/keyframes/filled shapes counted, then a
    contact sheet checked by eye) found ~40 engineering/code demos still only a plot; v134 did 8 (key, cast,
    gdt-form-4, mech-machine-1, cam-feeds-speeds-3, cond-bridge, o420, aero-stability-control-1) and its header lists
    the rest for later batches. Helpers `spin134` (rotate a group forever), `sg134`/`nf134` (number formatting).
    An `x:` lesson demo gets its picture only if its lesson id is pushed to `LD121` before `inst121()`.
  - A demo object that replaces an `x:` lesson demo must carry `pic85:1`, or v85's `inst85` rebuilds it on `build()`.

- **Top edge in the Home Screen app** (v35, class `sa35`): the strip under the clock and battery is solid
  `--bg`, and the top bar is solid instead of translucent. Seth disliked the fading bar there.
  - b37: the status-bar style tag is `black`, not `black-translucent`. iOS fixes the style when the icon is
    added to the Home Screen, so existing installs keep the translucent bar (diag37 still reads safe-area
    top 59) and the grey fade iOS draws over it. Page code can't remove that fade.
  - **Never lock scrolling by making `<body>` `position:fixed`.** b25's `lock25` did, and in the iOS 26
    Home Screen app that lays out fixed elements in a viewport 59 pt short, leaving a dark strip under
    every sheet. b38 locks with `overflow:hidden` on `<html>` instead.
  - The feedback sheet in the Home Screen app shows a faint diagnostic line (`diag37`, extended in v38).
- **Feel:** calm, relaxing and easy to learn in, not doomscrolling. **Keep the existing UI and refresh it
  (edges, colors, density); don't replace it.** Dark theme by default, blue `#3B8BFF` with an orange accent,
  and monospace for numbers.
- **First run:** plain text only (no logo or tagline splash), then tap into the clean steel-bar bending lab,
  then the teaser question. It can be replayed from Settings.
- **After a wrong answer:** Continue is lightly blocked (three taps get through, with a vibration on each),
  because the explanation is where people learn.
- **"Poke" hint:** using it rules out a perfect score but still lets you pass.
- **Placement:** adaptive. Its progress bar never moves backward.
- **Learn path:** builds bottom-up, with levels climbing upward.
- **Friends:** you add them one at a time by code and only see the people you added. There's no global
  leaderboard.
- **Equations tab (b55): relationships, not plugging in.** Each equation card shows how it scales (auto-derived from
  the formula: `q ∝ ρ·V²`, "V ×2 → q ×4"), a "Play with it" slider set (×0.1–×10, output as a multiple), and optional
  typical values (`TYP55`). b55 retired the solver; **b58 brought it back at Seth's request**: the calculator
  auto-opens the question's equation (v46) and each card has "Use in calculator". Poke still has no Solve button. b57: the question's equation shows before answering again ("For this question"), and Graph opens with it
  (one input as x, the rest from the question's numbers; every card has "Graph it"). The only numbers people should
  memorize are typical ranges and orders of magnitude.
- **Solver equation view (b60):** the solver typesets its equation with KaTeX 0.16.9 (cdnjs, loaded on first use like
  mathjs) and puts each variable's box at its place in the equation (`math60Parse` → `math60Tex`, slots via
  `\htmlClass`). Every new equation gets this for free; a tree that disagrees with `miniEval` (`math60Same`) or no
  KaTeX falls back to the old box grid. Symbol TeX comes from `texSym60` rules; add overrides to `TEXS60`.
  As of b60 all 493 solvable equations parse, match and render; 2 are wider than 375 px and scroll sideways.
  KaTeX fraction rows overlay each other, so slots are hit-tested by position (nearest within 18 px, v61), with
  pointer-events off inside `.katex`. The Graph tab has no preset row since b61.
  b62: solver boxes use the calculator pad ("num"), never the answer-box pad ("fill", which stays on `#ans` only).
  `svNum` takes arithmetic, k/M suffixes and % (plain parseFloat misread "200k" and "1/2"). `svDraw` carries the
  cursor across its redraw (`CAR62`); `svSet` must not move the cursor. Paste replaces a solver box's value.
  The Eqns "All other equations" list is grouped by `EQG62` (bank keys → subject); new banks fall into "Other"
  until added there.
  b63: the solver equation is left-aligned with a small "Solve" button in its bottom-right corner (`.eqw63`, outside
  the sideways scroller); equations that would run under it get bottom padding (67 of 493). Eqns has a search box
  (`eqFind63`: every word must match name, formula, variable text or topic).
- **Paste target (b59):** chips paste on click, by which time iOS has blurred the box, so paste code must use
  `KB.t` (the app keyboard's target), not `document.activeElement`. Refocus with `preventScroll` or iOS jumps.
- **Tools sheet (b57):** the question bar starts expanded (toggle bottom right). Paste chips paste on tap, not
  pointerdown. Graph pans in both axes with two fingers; graph numbers use 0–2 decimals set by the zoom (`fmt57`).
  fit29 sets inline overflow on `#tbody` for calc/graph; any new tab must not inherit it (v57 clears it).
- **Navigation (b64):** bottom tabs are Learn · Field calc · Lab · Practice. Settings opens from a gear on the Learn
  top bar (between XP and the flag). The daily-goal ring left the top bar; the streak flame is an orange outline
  until today's streak is done (`st.last==today()`), then filled. The goal still lives in the streak sheet.
- **Field calculator (b64, view "field"):** opens the same tools sheet with no lesson attached (`srcLesson()` is null
  there). Recent solver equations are kept per device in localStorage `tol_fc64`, never in `tol3`. Entering it
  resets `QK43`/`AUTO46` so a lesson question gets its own equation back afterwards.
- **Google sign-in (b66, `v66.js`):** optional, Settings → Progress → Sign in with Google (also on the Home Screen
  "Played Tolerance before?" sheet). It loads the Firebase auth SDK from gstatic on demand; that copy shares the
  bundled SDK's IndexedDB record, so it sees the same anonymous user. First sign-in links Google to the anonymous
  uid (same uid, nothing moves). A Google account already linked elsewhere switches this device to that uid and
  reloads; netInit then merges local `tol3` in with `mergeP28`. Popup first, redirect fallback (`tol_g66` flag).
  stats.html and flags.html have the same button, so admin access follows Seth's Google account's uid.
  Needs Firebase console → Authentication: Google provider on, `tolerance-app.github.io` in Authorized domains.
- **Offline (b75, `sw.js`):** network-first service worker. Online, every same-origin file comes fresh; the cache
  (`tol-v1`) is used only offline or when a load stalls past 6 s. CDN libs/fonts cached in `tol-lib-v1`. version.json and
  Firebase traffic pass through. New `<script>` tags are picked up automatically (install parses index.html). To retire
  it, ship a sw.js that unregisters itself; never make it cache-first.
- **Tap-to-define (b67, app-wide from b89, `v89.js`):** per-course lists `gl89(sub,[[pattern, def, link, {only, cs}]])`,
  plus `gl89("_",…)` for words that mean the same in every course (a course entry wins). Words whose meaning changes
  between courses (deflection, stiffness, yield, density, phase, tolerance, compression) stay in the course's own list.
  Style rules (from Seth rating 50 samples): plain words, no formulas, say what it is, not what the lesson teaches; an
  everyday link most of the time, ideally something people have felt or seen; a newcomer must be able to learn the word
  from the definition alone. Underline anything a smart non-engineer wouldn't know. Done: Mechanical (b89), Aerospace, Materials, Manufacturing (b90), Calculus I–III, Diff eq, Linear algebra (b91, shared math list MP91), Electrical, Controls, Digital hardware, Measurement (b92, shared electronics list EP92), Programming, Computer science, Machine learning (b93, shared list CP93), and the rest (b94). Every course is covered.
  b96 trims them (Seth: "wayyy overdoing"): each word underlined once per lesson, at most 2 per block, everyday words
  dropped (`DROPW96`: fit, heat, screw…), and an entry with no everyday link is skipped where its sentence already
  explains it (`explained96`). A word explained in its own sentence with no real-world link never needs a definition.
- **App icon (b95):** the ± as two of the app's own buttons (flat face on a darker ledge) sitting on one big blue button
  (face #4282EE→#2E6DE0, ledge #2051B0). Seth likes it as is: b106 tried a shifted face in royal blue and b107 put b95
  back at his request (2026-11-25). Don't change the icon unless he asks. Seth likes the b106 version too and is
  thinking about it: it's kept in `tools/icon-royal/` (PNGs, `icon.svg`, `gen.js` that draws it, `preview.png`).
  Shipping it = copy those PNGs over the root ones, swap the two `data:` icons in `<head>`, new build. Plus bar 0.828, end fillets 0.27× bar, inside corners 0.10× bar; gap between
  plus and minus 0.57. Source `tools/icon.svg`; `icon-180/192/512.png` and the two `data:` icons in `<head>` are exports.
  PNGs are full squares (iOS/Android mask the corners), so the big ledge runs across the bottom. iPhone Home Screen
  copies never refresh their icon; re-adding one starts it with empty storage, so don't push testers to re-add.
- **Reveal cards (b98, `v98.js`):** the G+F card design from `docs/LEARNING_DESIGN.md`, stored as `l.rc[cardIndex]`
  through `rc98(id, ci, spec)`; `cards`/`qs` untouched, and a card without an entry renders as before. All pieces are
  rendered once and shown by class (no re-render per tap), so the blank pop plays once and tap-to-define marks once;
  v98 undoes definition underlines that land on labels or math (`NOMARK98`). Tap anywhere on `.lesson` advances,
  except on buttons, the top bar, figures, demos and defined words; a tap that only closes a definition popup doesn't.
  `#go` is hidden (`.foot.wait98`) and disabled until the card is finished, so the app's Enter→#go handler can't skip
  it. A card finished earlier in the session (back button) shows whole without its Guess (`RS98`, per `SS`). Guesses
  don't touch score/XP and aren't logged (no `ev` fields). Math font STIX Two Text from Google Fonts (cached by sw.js),
  fallback `--math98` Cambria Math → Times New Roman → Georgia. Format, markup and workflow: the `lesson-cards` skill;
  check: `python tools/check.py cards …`, screenshots: `cardshot`. Course progress: `docs/CARD_CONVERSION.md`.
- **Chips paste their prefix (b97, `v97.js`):** a "Given" chip with a prefixed unit pastes its SI value in e-notation
  (200 GPa → `200e9`, 25 mm → `25e-3`) into the calculator line and into solver boxes with no known unit; boxes with a
  known unit keep v71's conversion. A result worked out from those numbers is SI, and `ansCarry` puts it in the answer's
  unit (Pa → MPa) when that unit is in `U97`. No conversion at all for a question whose equation holds a bare 1000/10⁶
  (mm formulas like n = 1000·Vc/(π·D)), whose answer unit isn't convertible (N/mm², mm³/min, rpm…), or whose text has any
  prefixed unit `U97` doesn't know as a whole (kJ/(kg·K), mm/min, µm, min), so converted and plain numbers never mix.
  Also off: non-SI units (h, min, L, g, bar, in, psi), a unit stated once for a list ("σx = 80, σy = 20, τxy = 40 MPa"),
  a number written as 8 × 10⁶, and (no answer-unit field) a prefixed unit in the wording or choices ("in MPa·m³/kg").
  A solver result is carried by its labelled unit only when a box was filled from a converted chip.
  b97 also fixed `imp68` reading `10e-3` as 10·e − 3. Test sweep (b97): 99 questions convert, 67 are blocked; all
  46 chip unit suffixes and 17 convertible answer units checked; 308 questions solved end to end, none worse than b96.
- **Definitions once per lesson (b96) + going back (b97):** each block remembers which words it underlined (`seen.m97`,
  keyed by block type and text), so a card shown again gets the same underlines.
- **Calculator:** Apple-style swipe left to delete, and tapping the entry box counts as Enter.
- **Monetization (later, not built):**
  - First unit of every course free.
  - $3–5 a month for the rest, and nothing a user has done is lost if they cancel.
  - Beta testers never pay.
- **Backlog from flags (moved here 2026-11-21 so flags.html could reach zero; marked won't-fix with a "Backlog" note):**
  more fun vocab demos (review-language); shorter review-language; better ctrl-feedback-3 demo;
  drag to reorder in order questions; rocket landing randomizer and more math; retry on ctrl-exam-1 #1; Poke after
  answering and coming back (unreproduced); remove classmate/professor framing; Lab "all models in one list" mode;
  "vote for this content next" button; in-depth worked solutions; Nyquist two-sine
  overlay demo; graph axis/equation scaling; calculator toggle that fills the answer box;
  3D reference figures with vectors; confirm Friends on real devices; "brake snake in a circle" random demo (b116).
- **Physics courses (b120, `phys/`, `docs/PHYSICS.md`):** Physics 1 (algebra) `phys1a` and Physics 1 (calculus)
  `phys1c`, field Physics. Core lessons (`p1-…`) live in the algebra course and are listed in the calculus one with the
  same id (`also`), calculus-only lessons are `p1c-…`. A module, not stacked layers: later builds edit `phys/*.js` in
  place. Lessons are born as reveal cards (`rc` array, no `plain`), figures and equation banks live in the unit data,
  and units with `ready:false` load only on a dev host (127.0.0.1/localhost), so testers see nothing until a unit is
  flipped ready. Demos are shared between tracks; `PH.mode()` switches labels (slope/area ↔ dx/dt, ∫v dt). Codex
  writes units in `codex/phys/` (`codex/tasks/physics.md`); Claude ships them and builds the demos.
- **Launch safety (b135–b136, 2026-12-03).** Muse's vibe-coded launch guide was triaged against Tolerance: payments,
  SQL, uploads, texting, Supabase and Netlify don't apply; Firebase Spark has no billing account, so it can't bill
  (**never move to Blaze without a hard cap**). Firebase web config keys are public by design; locking the key to
  domains and App Check wait for the iOS wrapper (new origin).
  - `boot135.js` runs **before the base script**: an unreadable `tol3` is kept in `tol3_bad`; an unreadable `tol1`
    (old key, read in the same try block as tol3) is moved to `tol1_bad` so it can't blank the load. Early layers save
    st over tol3 before any vNN.js runs, so this guard can't live in a layer.
  - Error reports (v135): uncaught errors/rejections go to `fb/{uid}.items` as `type:"error"`, `reason:"auto error"`
    (shown on flags.html), max 3/day/device, queued in `tol_err135`.
  - Friend cards are someone else's data: `fbnet.js cleanPerson()` keeps only streak/xp (numbers) and
    last/today/title/nick (short strings), and firestore.rules pins those types. Before b135 a friend's `streak` went into
    the Friends sheet unescaped.
  - `privacy.html` / `terms.html` (style `legal.css`, dark unless the app theme is light): drafts for a lawyer's review.
    Keep privacy.html matching what the app collects when adding data. Contact (`#contact`) still says "Send
    feedback" until Seth's app email exists. Minimum age 13. Terms' "For learning only, not engineering advice" box
    and the same line under the copyright in Settings must stay.
  - **Delete my account and data** (v136, Settings → Privacy and account): type DELETE; stops sync (`NET.dead136`),
    deletes own `ev/` records via a Firestore REST runQuery (fbsdk.js has no query export) first, then `fb/`,
    `people/`, `progress_bak`, `progress`, then the auth user, then localStorage, then reloads. If the stats step fails
    nothing is deleted. Needs the b136 rules (owner list/delete on ev, owner delete on people). New per-user data
    paths must be added to this delete list.
  - **Lockdown (b137).** Every way outside data enters the app is closed; keep it that way when adding features:
    friend cards (cleanPerson, b135); `#import=` links (boot137.js parks the code before v33 can apply it; v137 keeps
    only progress numbers and asks first); progress codes (`restoreMerge27` wrapped by `clean137Code`: keys must look
    like ids/dates, values numbers); Author-tools lessons (`html137`/`deep137` strip script-type tags, on* attributes,
    javascript:/data: links, on paste and on load); mathjs/KaTeX load with SRI (`SRI137`, sha512 from cdnjs; a new
    library version needs new hashes, and sw.js lets integrity loads skip opaque cached copies). index.html has a CSP
    meta (`object-src 'none'; base-uri 'self'`; a stricter one would break inline handlers). Rules b137: fb/ must be
    `{items,n,last}` with <= 200 items; only `progress`, `progress_bak`, `probe` under `data/users/{uid}`.
    Never render outside data without `esc()`.
- **Old-app flags rechecked 2026-11-27:** all 47 triaged (35 already fixed by later builds, 10 won't-fix with a
  reason, 2 left open: collapse other sections on Learn so Friends is reachable without scrolling, and more setup
  figures for Joints and fatigue (mech3), done in b117).
- **Not forgotten:**
  - Reintroduce the time-of-day slider.
  - Remove the classmate/professor framing from lessons.
  - Add the ChatGPT mathematics book (Calc 1–3, diff eq).

- **Final exam prep, Numerical methods (b138):** section "Final exam prep" (numm-fin-1 … 9) built from asen3502.com
  (equation sheets, practice exams, HW 7–8) and Seth's graded Exams 1–3 on Gradescope. MATLAB in it follows the
  equation-sheet interfaces. v138 adds a reveal-card `code` block `{t:"code", l:[lines], hl:[i], lab?}` (shown
  raw, no math markup) and `q.code` (code box under a question prompt) plus `mono:1` on order questions.
  tools/card-check.js knows the `code` type. Keep underscores and `^` out of prose/labels for code names
  (ss98 turns them into sub/superscripts); put code in `code` blocks instead.

- **Typed code answers (b139):** a fill question with `cf:1` and a list `a` is graded as code: whitespace and a
  trailing semicolon ignored, case kept, phone curly quotes read as ', no typo allowance; typing the whole line
  `name = …` also counts. The input is monospace and the "Work it out" button is hidden. Use it for every typed
  MATLAB answer (plain text fill lowercases, strips commas from the typed side and allows typos). List the common
  correct variants in `a`. "Write it from scratch" cards (numm-fin-10 … 14): task → "write it on paper first"
  → answer in code blocks. Code lines wrap under their own indentation.

- **Resume card and Today's lesson (b141, launch plan Phase 2):** away from a lesson/review/practice for 15 min or more
  (app hidden, or reopened) → Home with a "Pick up where you left off" card that sticks under the top bar (the path
  scrolls to the bottom, so a card at the very top would be off-screen); under 15 min the lesson resumes as before.
  The saved spot is kept (v44 used to drop it after 1 h) and still expires at RS_MAX_H = 12 h; the card goes on
  finish, quit (✕) or dismiss. A saved spot also suppresses that day's "Today's lesson" splash. `dailyPick` now
  takes the lowest-level open lesson of the course (ties: path order); it used to take the first in path order,
  which put level-4 `mech-beams-2` ahead of level-1 Thermal lessons in Mechanical (Seth's "Beam calculations"
  question). `st.daily.p="lv1"` marks a pick made by the new rule.
- **Chip feedback and hint letters (b239, `v239.js`, both behind flags, off):** `FLAG("chipfb")`: `key239(x)` works out
  a fill question's answer key from its QD30 equations and `qNums` chips (as written or SI; one equation, else two chained
  through a shared symbol), time-boxed 300 ms and cached in `K239`; a partial (timed-out) key gives no feedback. Labelled
  numbers ("ρ = 1.0") only go in their own symbol's box, and a symbol named without a number is the asked unknown, because
  round numbers make coincidences common (L = q when S·CL = 1). Coverage at b239: 169 of 376 mapped questions (155 one-step,
  14 two-step). Boxes are judged only when a Solve misses, so a coincidental match can only make it more lenient. Two misses
  → "Tap to show the right numbers" (sets `SS.poked`). Step 1 of a two-step question never carries into the answer box.
  `FLAG("partial")`: card blanks (`.bl98`) show 0–3 leading letters (`hint239`): none for ≤4 letters or easy comparison
  words, fewer when the word already appears in the card or earlier cards. Admin toggles in Settings store `tol_f239`.
- **Kill switch, crash screen, a11y, zoom (b142, Phases 0 + 3):** `FLAG(name)` reads Firestore `cfg/app`
  (booleans + `beta:{flag:[uids]}`), cached in localStorage `tol_cfg`; `?flag=a,b` forces flags for one visit.
  New big features (paywall, notif, haptics, newHome) check a flag and ship dark. version.json fetches time out
  after 8 s; Firestore calls are deliberately not timed out (a timed-out read + successful write could push a stale
  copy). A blank page with a recorded error shows "Something went wrong" + Reload after 4 s. SVGs get role="img" +
  aria-label (icons in buttons get aria-hidden). Pinch zoom is unlocked (viewport meta); inputs under 16 px are
  bumped to 16 px on focus. The staging origin (tolerance-staging.github.io) uses `CFG_STAGING` in fbnet.js and
  runs offline until it is filled in, and shows a STAGING tag.

## UI polish (b170–b175)
Plan and checklist: `docs/UI_POLISH_PLAN.md`.
- **b170 foundations.** The theme is set by a small script in `<head>` before first paint; keep it matching
  `applyTheme()`. Small buttons get a 44 px hit area from an invisible `::after` (v170.js); a new small button needs
  adding to that list. The gear and the lesson ✕ have their areas shifted away from their neighbours.
  `tools/devices.py` measures the span of taps that reach a control, not just its box (one-time tip bubbles are
  ignored). Focus ring shows only after a keyboard key (`html.kbd170`). Tapping the current tab scrolls to the top.
  The plan's "animate progress bars with scaleX" was skipped: the bars are redrawn each screen, so their width
  never animates.
- **b171 motion and answer feel.** `.lbody` gets `dir171f`/`dir171b` for the slide (add the class to the new element,
  never remove it, or `rise` replays). `hap171(kind)` is the one vibration helper (Android; Capacitor replaces it
  later). "Last one ·" is a prefix on the line above the question (Seth's pick), not in placement. Home's roll
  remembers the old numbers in `CH171`, never in `st`.
- **b172 toasts, undo, sheets, forms.** All notes go through `toast172(msg,{undo,done,ms})`. Removing a friend saves
  nothing until the 5 s Undo window ends: `mergeP28` keeps every removal in `st.unfriend`, so remove-then-re-add
  could be undone by sync. `og.png` is the link-preview image (icon-512 stays the app icon). Only Google sign-in
  has a busy state; adding a friend and restoring finish instantly.
- **b173 onboarding.** Brand-new users only (`OB173`; never on course edit or placement retake): courses → main focus
  (more than one course) → daily goal → find your level → "Your plan". `st.focus` is new (a course id), also becomes
  `st.cur`, and is for the Phase 6 paywall. No fake waiting on the plan screen. If the app reloads mid-way, the user
  lands on the plain level screen.

## Redesign round (b174–b180, 2026-12-06)
Plan, decisions and status: `docs/REDESIGN_PLAN.md`.
- **b174 home.** 3 tabs (Field calc | Learn | Lab); Practice and Friends live in the Today card `#day174`, which
  folds to a pill; a manual fold sticks (`DAY174.shut`). Nodes 72×66. Touch hover fix for the "Lab tab brighter" bug:
  `@media (hover:none)`.
- **b199 Today card follows the scroll** (replaces b174's CSS scroll-snap and IntersectionObserver; don't bring back
  snap). Any scroll > 8 px folds the card. When scrolling settles within 0.45 screen heights of `#curnode`, one eased
  420 ms glide lands on it and opens the card (`settle199`/`glide199`); it re-arms, and a manual fold resets, only
  after leaving that zone. Touch/wheel/key cancel the glide; reduced motion never glides. No JS momentum. No
  `backdrop-filter` on the card or pill. Path gap 28 px.
- **b175 card anchor.** A new reveal piece's bottom lands at `innerHeight − 132` (bottom mode) or its top at 28 %
  (top mode, admin toggle in Settings, localStorage `tol_anchor175`). Scrolled up? The first tap refocuses, the next
  reveals. A spacer exists only while revealing so `fit121`/card-check still see the real height.
- **b176 first run and unlock model.** `who176` → `pick176` (exactly 3; `REC176` pre-ticks by who) → `intro177`
  nozzle → `tour176` coach marks → first lesson → `goal176`. `st.ob176`: "tour" → "goal" → "done". Coach marks:
  `coach176(steps,end)`; they end quietly when the view changes (b178). Unlock: `open176`/`lock176`/`paySheet176`.
- **b177 nozzle lab.** `nzMount177`, quasi-1D isentropic, γ 1.2, 4 nozzle shapes, Summerfield separation at
  pe/pa < 0.4; in the first run and as the Lab's featured card.
- **b178 show-arounds.** First visit of Field calc, Lab, Practice, Friends and the first typed-number question
  (calculator) runs a short tour once (`st.seen178`). `st.opens178` counts cold starts and returns after 15 min;
  from 5 opens, unvisited tabs/buttons get an orange dot.
- **b179 Test out.** `toutAsk179`/`toutGo179`; 8 questions, non-MC first, ≤2 MC, one from the unit's top level; 7/8
  marks every lesson in the unit done (`st.tout179`), a fail locks that unit's test for 24 h (`st.toutF179`). Runs as
  a practice session with `logged34` (no `ev` record, no rules change).
  **b233:** the bare `.tout179` CSS also matched `body.tout179`, and its `::after` tap area covered the whole screen
  (froze the test after Q1); the rules now target `button.tout179`. Never style `.tout179` without the `button` tag.
  Skip (beta) is hidden and ignored during Test out; the body class is set on `showQ` and cleared on Home/Learn.
- **b180 Gears.** `mech-gear-1…4` (branch "Gears") moved ahead of the first Mechanical lesson in `LS` by a build
  wrapper, so Gears is Mechanical's unit 1. Demos `gears180p/s/h/x` draw true involute teeth (`gp180`); `EQB.gears`.
  Existing Mechanical players see Gears as a new first unit (nothing of theirs changes; they can Test out).
- **b216 nozzle intro** (docs/GEARS_PLAN.md N1). Shock diamonds are off by default (Lab-only Off/On pill, never in the first
  run); the graph leads with pressure (Mach one tap away) and the jet's state is labelled at the lip.
- **b205 gentler Gears cards** (docs/GEARS_PLAN.md). Targets for Gears: ≤2 new terms and ≤1 equation per card, bold = a
  defined term with a `gl89` entry. Figures `tooth205`/`invol205` (`FIG205` by card index); short screens (≤720 px) shrink them.

## Refinement round (b252–b253)
Plan and status: `docs/REFINE_PLAN.md`.
- **b252 navigation (`v252.js`). The Today card is retired; do not bring it back without asking Seth.** `#day174`, its
  Practice|Friends pill and v199's scroll glide/settle fought native scrolling and held five things on one screen.
  Old layers are untouched: `day174HTML` returns "", `day174Wire` only calls `off199()` (no scroll listeners),
  `day174Open` is a no-op. `--tb174` (top bar height) is now set by v252's `learn` wrapper for the sticky unit banner.
- **Four tabs: Field calc, Learn, Practice, Lab.** `nav` is wrapped: Practice (`data-tab="practice"`, `onclick="practice(true)"`)
  goes after Learn with the mistake-count badge (`miss174()`); Learn no longer lights on Practice. `practice(true)`
  (tab) drops "Back to path" and "Continue your path" (#cont172); other callers (lesson flows) keep both.
- **Flame and XP chips open `streakSheet()`.** v252 wraps it: the streak message from `msg174()` replaces the body line
  when there is one, and a Friends row (`.fr252`, opens `friendsSheet()`) follows the goal buttons. XP chip gets
  onclick/role/tabindex in a `shell` wrapper. Week strip, goal bar and `setGoal` are the old ones.
- **Resume row (b141):** still sticky on Learn after a 15-minute return, and also the first row of Practice.
- **Sections** (old Section button in the Today card) now live in the course menu (`subSheet`): a Sections row (`.sc252`).
- **Show-arounds and dots:** `tour176` points at the flame, the Practice tab and the first lesson. `coachShow176` skips
  any step whose target is missing (after trying its `before`); if none remain it ends and runs `end`. `dots178` adds the
  orange dots to the Practice tab (key `practice`) and the flame (key `friends`).
- **b253 visual refinement (`v253.js`, CSS-led, `<style id="css253">`).** Plan: `docs/REFINE_PLAN.md`.
  - **Unit cards are flat** (replaces v235's glow): fill `color-mix(uc 14%, s1)` (10% light), 1px hairline, 3px `--ucd`
    ledge as `box-shadow`, no backdrop-filter. "Test out" (`button.tout179`) and "Guide" (`.gbk`) are plain unit-coloured
    text buttons, no outline (light mode darkens the text to `uc 62% + black` for contrast). Same rules cover the in-path
    and the sticky bottom banner (`.unit.bu .ubar`).
  - **Tab bar:** solid `--bg`, hairline top, no pill (active = blue icon + label), no backdrop-filter. Practice badge = small
    orange count circle with a ring in the bar colour (orange stays the "needs you" colour, not red).
  - **Corners:** tokens `--r-ctl 10`, `--r-card 16`, `--r-sheet 22`, scale `--k253` (1, or 1.3 inside
    `@supports (corner-shape:squircle)`, where `corner-shape:superellipse(1.6)` is set). Applied to unit banners, cards
    (`.cardbox`, `.pcard`, `.seccard`, `.sechead`, `.daily`, `.nextsec`), `.group`, `.btn`, Lab/Practice rows, sheets, text
    inputs, toasts. Never nodes, avatars, pills, demos or canvas. **Safari and WKWebView (the iPhone app) may not
    support `corner-shape` yet; they keep plain round corners at the base radii, which looks fine.** Chrome shows the
    continuous corners. Old layers' radii are overridden by v253's later rules, not edited.
  - **Quiet icon tiles:** Lab beakers (`.labflask.bk237`, also finished `.dn237`) = tinted fill + unit-coloured glyph, no
    outline; locked (`.lk204`) dim. Practice tiles (`.pic`) already had no outline.
  - **No dashed lines in chrome:** `.nextsec` (Section box) is a solid hairline card; today's cell in the week strip
    (`.wk .now`) is a solid orange ring. Dashes inside demos, figures and lesson cards (`.slot`, `.workbtn`, `.rev239`,
    `.fold98`) were left alone on purpose.
  - **Flag** (`.fbflag`) is `--mu` grey on every screen incl. the lesson header. **Toasts:** `toast172` is wrapped; the stack
    is placed 8px under `.lhead` / `header.topbar` (CSS fallback `top:64px`). It may cover the breadcrumb, never a button.
  - **Settings footnotes** (`.d25`, `#ev34`) are 13px `--mu`.

## Floating tab bar, "glass island" (b254, behind FLAG nav2, off for everyone)
Plan, research and mockups: `docs/NAV_PLAN.md`, `design/nav/`. Seth picked option A on 2026-12-07.
- `v254.js` wraps `nav`: on phones (< 960 px) with `FLAG("nav2")` the same tab buttons are regrouped into `.isl254`
  (Learn, Practice, Lab) and `.orb254` (Field calc, round, right). `body.n254` turns the full-width bar off. Desktop sidebar
  unchanged. Older nav wrappers (v174 keys, v252 Practice tab and badge, v253 colours) still apply because buttons are reused.
- Shrink: on Learn, when `#curnode` leaves the screen, `body.nmin254` shrinks the pill to the active tab and shows
  `#cnt254` "Continue · <lesson>" (calls `toCur()`; arrow flips when the lesson is above). It replaces `#fab` (hidden under
  n254). The observer is wired from a `learn` wrapper after a 60 ms delay, because later layers rebuild the path after
  `shell()`; wiring it in `shell` watched a stale node.
- Glass uses `backdrop-filter` on the three small floating pieces only (b253 removed it from the full-width bar for perf);
  solid `--s1` fallback without support and under `prefers-reduced-transparency`.
- Keyboard: `body.kb254` slides the bar away while a text input has focus on coarse pointers.
- Turn on: Settings → admin "Try new features" → Floating tab bar (`tol_f239` list, v239; not in the native app), or cfg.

- **Top bar and You sheet (b255, `v255.js`, same flag).** `body.n255` hides the XP chip and gear; the bar is course, flame,
  feedback flag (stays while there are testers; Seth decides at launch) and an avatar (`.you255`: initials from
  `st.nick`, friend name or Google name; Google photo when signed in). `youSheet255()` only links to existing sheets;
  the four tiles (XP, streak, best, lessons done) are the stats. There is no XP level in the app, so none is shown.
  The account row is hidden in the native app.

- **b256 (`v256.js`):** with the flag on, the unvisited "friends" dot sits on the avatar and the You sheet's Friends row,
  not the flame; a Practice tab with a count shows no dot. The D2 icon sizes (28 px, v174/v252 rules) already reach the
  island. The What's new line is added only when the flag is on, so testers never read about a bar they can't see.

## Motion (b234, 2026-12-07)
Plan, audit, before/after list and the Phase 2 Sonnet prompt: `docs/MOTION_PLAN.md`.
- **One spring.** CSS tokens in pairs: `var(--sp-t) var(--sp)` (170/21, default), `--sp-snap` (300/25, frequent and
  small), `--sp-soft` (140/21, sheets). They're `linear()` curves made by `python tools/spring.py`; browsers without
  `linear()` get the old curve and durations. Never paste a bare bezier for UI motion; add a token instead.
- 170/21 overshoots 1.4 %, not the reel doc's 5 % (that needs damping ≈ 18); kept on purpose (calm rule).
- Presses go down instantly and come back on snap; scrollable rows keep v172's .15 s press-in (instant flickers
  while scrolling). Sheet close stays on the old faster curve: closing is never slower than opening.
- `stag234(els,key)`: i × 70 ms capped at 7, once per key per app run, nothing under reduced motion. First
  appearances only, never the learn path, settings or sheets.
- No motion blur and no sound (text-heavy app; iPhone web can't detect silent mode). Haptic timing rule for Phase 8:
  fire on landing (~45 % of the spring's duration), not on start.

## Testing

- No test suite is checked in. What has worked: Playwright with Chrome (`/usr/bin/google-chrome` or the local
  Chrome) at a 390×844 mobile size, a local `python3 -m http.server`, and a request route that replaces
  `fbsdk.js` with a mock `window.FBSDK` backed by an in-page object store.
  - A fresh profile needs `st.subj=[...new Set(LS.map(l=>l.sub))]; st.placed=1; save()`, or `finishSession`
    throws on `st.subj`.
  - To drive a lesson: `startId(id)`, call `nextCard()` until `SS.qs` exists, then `feedback(good,'',2); nextQ()`
    for each question. `feedback` adds to `SS.score` itself.
- b259: `FIX259[id](q,v,svg)` in v259.js hand-places labels after every redraw (pin them in `PIN257`); `HALO259` halos any
  label a thin line still crosses. Exempt (Seth, 2026-12-07): an axis tick number under a data dot. Findings seen only on an
  animation frame are warnings, not failures. `tools/demo_backlog.txt` is the to-fix list, not exemptions.
- **Every build that adds or changes a demo runs the layout check** (`tools/demo-check.js`; upgraded Dec 2026,
  docs/OVERLAP_PLAN.md). Seth: overlapping text "makes it feel cheap".
  `python tools/check.py demos <ids>` (or `demos all --jobs 6`, ~45 s), then `demosheet <ids> OUTDIR` and look.
  - Kinds: `text-text`, `text-crowd`, `text-line`, `text-stroke` (curves, circles, arrows, outlines),
    `text-fill-edge`, `clipped`, `overflow` (375 and 360 px), `html-text`.
  - Sweep: every slider at 5 points, every pill, 16 seeded combinations, 6 frames for animated demos. Each line starts
    with its state (`fz=0.2,r=0.3`); `demoshot` accepts the same `key=value` pairs.
  - Exemptions are listed in the file header; `tools/demo_ignore.txt` is only for ones Seth approved.
  - It cannot see canvas drawings (nozzle lab v177, v57), so those need their own screenshots.
  - Calibration (2026-12-07): 15 random flagged demos checked by eye, 1 false flag; clean samples turned up three
    misses (second svg in a demo ignored, near-touching labels, halo exemption too wide), all fixed.
  - `v257.js` `FREE257` moves a colliding label to the nearest free spot after every redraw. `PIN257` lists labels it
    must leave alone (moving them named the wrong thing). Axis tick numbers are never moved off a marker dot.
  Remember the `.demo svg` CSS strokes every shape with `currentColor`, so picture layers go inside
  `<g stroke="none">` and set strokes explicitly.
  - As of b53 all 312 demos pass. b53 (`v53.js`) moves mk2D colour keys and y-axis names into a strip above the
    plot, and `TIDY53` (wraps `demoU`) nudges any label that still collides after each redraw, so a new demo
    usually passes on its own. Don't lean on that: place labels sensibly in the demo itself, and look at it at
    375 px, since the checker ignores curves and the tidy pass only moves labels a few px off them.
  - b115 (`KEY115`, wraps `demoU` after TIDY53): a label right after a key swatch (rect ≤ 12 × 4) is never nudged, so
    a legend entry stays beside its colour even when it crosses a curve (it keeps its h52 halo). Seth flagged "volume factor
    shifted right" in math-found-1.
  - `.demo svg text` sets `font:600 11px`, so a `font-size` attribute on a demo label is ignored (H85.t's `fs`
    included); put the size in `style` (`tx110` in v110.js does). Picture demos built at "9px" were really 11px.
  - **b110 backlog visuals** (registered demos, mapped through `DEMO_OVR`, old demos left underneath):
    `arr110` (cs-data-structures-1: every item drawn, Read/Insert pills, list nodes scattered with head/null),
    `spin110` (cam-feeds-speeds-4: spindle torque envelope, flat to 600 rev/min then constant power, plus power and
    torque margin bars) and `shaft110` (mech-machine-2: stress-banded cross-section with a colour key running to
    max(τmax, 1.33 × allowable) and an allowable tick, τ–r line, "torque in r < d/4").
- **Persona playtests** (2026-12-04, dev only): `tools/playtest.py` keeps one headless 390 × 844 copy of the app open
  (mock Firebase, fresh profile, emulated portrait phone with touch) so a `playtester` agent (`.claude/agents/`) can
  play it one action per shell call (`see`/`tap N`/`tapxy`/`type`/`slide`/`scroll`/`shot`/`log`). `tools/playtest.js`
  numbers the visible controls. Personas, reports and how to run: `design/playtest/README.md`. Starts: `--fresh`,
  `--home <Course> [--done N]`, `--lesson <id> [--done N]`. Gotcha: without a portrait `screen` and `is_mobile`, a
  touch context in headless Chrome reports landscape and v45's "turn your phone upright" cover blocks every tap.
  Seth picked this over MiroFish (which only simulates reactions to a pitch, never uses the app).
- **Launch-plan checks (b164, was b141–b142, Phases 0–1):** `python tools/sanity.py` (secrets, script wiring, version.json vs
  the newest layer's FB.ver, sizes, CSP; no browser, 1 s). `python tools/progress_test.py` (real saves from b100,
  b120, b139 and a fresh one in tools/fixtures/progress/, through local/blank-cloud/restore/merge/play/corrupt;
  ~2 min; `make <ref> <name> [ids]` adds a fixture from any old commit; `--extra bad.js` proves it catches a
  regression). `python tools/devices.py [--full]` (device matrix, 8 or 40 profiles, Chromium + WebKit when
  installed; failures-only report in tools/out/matrix/report.txt, screenshots + contact sheet index.html there;
  **Determination sweep (2026-12-07):** each run has a determination D 1–10; the tester logs friction per screen with
  `feel <-1..3> "why"` and quits above 2·D. One D 10 run per persona gives, in `log`, the screen where every lower D
  would have quit (checked against real D 3/D 4 runs: same cards). Also `--device <devices.py profile>`, `--text <%>`,
  `--theme`. Returning-user starts set the b176+ onboarding flags (else they landed on the first-run hook); every
  screen read waits for finite animations (fade-ins hid buttons); unrevealed Fill words (`.bl98`) print as `[____]`
  (innerText showed them, so the reveal tap looked dead). 13 personas, each with its own phone and text scale.
  triaged items in tools/matrix_ignore.txt). GitHub Actions runs all of them on every push (`.github/workflows/check.yml`).
- **Break-it tool (b222):** `python tools/breakit.py [rules|inputs|monkey]` (all three by default; CI runs it).
  `rules`: ~70 attacks on `firestore.rules` in the Firestore emulator (demo project, never the live one; needs Node +
  Java, `npm ci` in tools/breakit/ runs once); each `deny` must be refused, each `allow` control is something the app
  really does. Add a line to tools/breakit/rules.test.mjs with every rules change. `inputs`: hostile data through
  every way outside data gets in (friend cards, `#import=` links, progress codes, Author-tools lessons, wrong-shaped
  saves, junk fill answers, the address bar), with a `window.__p` tripwire every payload calls; payloads fit the
  30-char nick cap. `monkey [--full] [--seed S] [--steps N] [--only …]`: random taps/typing/rotate/offline/reload on the
  device-matrix profiles in parallel (destructive buttons skipped); fails on page errors, blank screens, leaving the
  app, or progress going down; replay a run with its seed. Report: tools/out/breakit/report.txt. Its local server is
  serve.py with keep-alive (HTTP/1.0 ran Windows out of ports after hundreds of loads and scripts failed at random).
  First run found: `ev` fields `sub br end v d` uncapped and `at lv n sc sec pass` untyped (quota abuse, capped in
  firestore.rules, published by hand) and a wrong-typed save crashing every start (boot222.js repairs types).
  2026-12-07 audit: `ev` `ok`/`miss` entries were unchecked (one record could hold ~1 MB); now
  `join('|').size() <= 6000`, which also forces strings (publish by hand). `fb` items and progress docs can still be
  ~1 MB per account (rules can't look inside a list of maps); App Check is the fix.
- Run `check.html` on the live site to test the real Firebase connection.
- Report exactly what ran: mock tests, real Firebase, or a real phone. Never say something was tested or
  deployed unless it was.

## Working with Seth

- Order of work: real bugs first, then smaller changes, then new content.
- Be concise. Explain what changed and what's still unverified. Use SI units.
- Make small, targeted edits with no unrelated refactors, and keep his names, comments and working behavior.
- Ask only when the answer changes correctness, scope or cost, or before anything irreversible: deleting
  data, changing hosting, or rules that open up access.
- **Feedback:** tester feedback is in Firestore `fb/{uid}`. Feedback from Seth's own devices is his. Feedback
  from anyone else gets double-checked and raised with Seth before acting, unless it's an obvious fix.
- Commit to `main` only when asked. Every push deploys straight to testers.

## Open items (2026-11-16)

- **Progress stranded by the repo move: done 2026-11-21.** `sethijacob/tolerance` (public, Pages, local copy in
  `../tolerance-forward`) is one page (also its 404.html) that reads `localStorage.tol3` on the old origin and
  forwards it to `https://tolerance-app.github.io/#import=…`; an incoming `#import=` (the old claude.ai "moved"
  card's button) is passed straight through, so that card works again without editing it. Re-creating the repo
  ended GitHub's automatic redirect from `sethijacob/tolerance` to the org repo (git remotes already use the org).
- `people` rule: `firestore.rules` now has `allow get` for signed-in users and `allow list` only for
  `isAdmin()` (b36 branch). It still has to be published by hand in the Firebase console.
- Friends board has never been confirmed working on real devices.
- Still unexplained: "Poke doesn't work after you answer and come back", and which lab the "recreate the
  shafts in torsion demo" request refers to.

## Search and AI discoverability (2026-12-04)
- `about.html`: static text page saying what Tolerance is and covers (the app renders with JS, so crawlers see little).
  Keep its course list and counts roughly in step with the app. Styled with `legal.css`.
- `llms.txt` (AI-readable summary), `robots.txt` (allows all; hides check/flags/stats/tools/codex), `sitemap.xml`.
- `index.html` head: longer `<title>`, meta description, canonical, Open Graph/Twitter tags (link previews use
  `icon-512.png`), schema.org `WebApplication` JSON-LD. Home Screen name still comes from `apple-mobile-web-app-title`.
- llms.txt doesn't make models "remember" the app; mentions elsewhere on the web (Reddit, blogs, launches) matter most.
- To do (Seth): verify the site in Google Search Console and submit `sitemap.xml`.

## Statics course (b191–b227, 2026-12-06)
- `statics/` is a module edited in place like `phys/` (loader `phys/kit.js`, course `st`): `st-<unit>.js` lessons, units
  `fm eq tr dl vm fr`, plus `demos-<system>.js`. Plan and teaching rules: `docs/STATICS_PLAN.md`.
- Course conventions, don't change: x right, y up, counterclockwise moment +, truss tension +, positive V turns the
  piece clockwise, positive M sags, g = 9.81.
- Shared code: `STB` (beam reactions, V(x)/M(x), drawing) in `demos-beam.js`; `STT.solve` (method of joints) in
  `demos-truss.js`, with its hand checks in the header.
- Demo `pickc` pills need numeric values (string values arrive as NaN).
- `v.q = 1` on a statics demo draws the givens only, for question figures.

## Mechanics of materials course (b213–b230, 2026-12-06)
- `mom/` is a module edited in place like `phys/` (loader `phys/kit.js`, course `mo`, `sub: mom`): `mo-<unit>.js` lessons,
  units `ax to be de cf`, plus `demos-<system>.js`. 21 lessons, own lessons only (nothing listed from other courses).
  Plan: `docs/MOM_PLAN.md`.
- Course conventions, don't change: tension +, sagging moment +, Mohr's circle plots τxy upward for the x face,
  steel E = 200 GPa, G = 77 GPa. Stress is compared with a stated criterion, never called safe.
- `v.q = 1` on a demo draws the givens only, for question figures.
- `tools/cardread.py` reads `vars` blocks as pairs, so `fluency.py` and `fillpick.py` crash on three-part `vars`.
