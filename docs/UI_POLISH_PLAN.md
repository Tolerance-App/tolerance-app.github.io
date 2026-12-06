# UI polish pass (from Seth's Instagram UI-rules doc) — plan, 2026-12-06

## Context
Seth saved ~25 app-UI reels; `C:\Users\sethi\Downloads\vibe-coded-app-ui-interaction-rules.md` turns them into 137
checklist items (native feel, onboarding psychology, layout/type, motion, feedback/errors). Goal: make Tolerance
feel polished and native, not vibe-coded, **without** the Home redesign (Home B, LAUNCH_PLAN Phase 4/5, separate).
Everything here is global micro-interaction and flow polish that Home B will inherit. Calm rule holds: no guilt,
no fake waits, no fake scarcity, less motion than Duolingo (design/taste/rules.md).

Seth's answers (2026-12-06): back navigation = yes, its own build, last (Opus); onboarding = polish + main focus +
daily goal + "Your plan" screen; wrong-answer shake + Android vibration = yes; undo toast = yes.

## What the app already does well (don't redo)
Bottom sheets with scrim + drag-to-close (`sheet()` IX:1805, `sheetDrag` IX:1809, `closeSheet` IX:1393); grouped
iOS-style Settings (`settings()`, last wrapper v167.js:47); all icons are inline SVG (`ic()`/`IC` IX:1325), no emoji;
ledge buttons with press-down (`.btn` IX:118, keep — Seth likes the darker bottom edge); reduced-motion kill switch
(IX:295, `reduced()` IX:1359); confetti skipped for reduced motion; delete-account typed confirm (v136).

## Builds (one vNN.js each, in this order; each one shippable alone)

### v170 — Foundations (Sonnet) · checklist 38, 39, 80, 84, 92, 93, 64 · ✅ done 2026-12-06 (item 5 skipped: bars never animate)
1. **No theme flash:** a tiny inline `<script>` in `<head>` (before the CSS) reads `localStorage.tol3` → theme
   (dark/light/system) and sets `data-theme` before first paint. Read how `applyTheme()` decides first; mirror it,
   wrap in try/catch, default dark. Only edit to index.html besides the script tag.
2. **Theme switch:** add `.theme-switching *{transition:none!important}` on `<html>` for one frame around
   `applyTheme()` (wrap it).
3. **Tabular numbers:** `font-variant-numeric:tabular-nums` on `.mono`, `.stat`, top-bar chips, progress counts,
   calculator display, results tiles.
4. **Hit areas ≥44 px** without changing looks: `position:relative` + `::after{content:"";position:absolute;inset:-Npx}`
   on every small target in `tools/matrix_ignore.txt` (gear 34, flag 34–38, `.xbtn` 38, chips 34, Poke 35, skip 28,
   RAD/DEG 36, `.btn.sm` 36, sheet pick rows 36, result link 23, onboarding chip 32, share row 25…). Keypad keys
   (42) and inline term links: make the box taller only if nothing overlaps; else leave in ignore with a note.
   Remove each fixed entry from `matrix_ignore.txt`, so the matrix proves it.
5. **Layout-free animation:** `.pbar i`, `.meter i` animate `transform:scaleX()` with `transform-origin:left`
   instead of `width` (keep the same look; check RTL not needed).
6. **Text:** `text-wrap:balance` on screen titles/headings; `text-wrap:pretty` on card body text.
7. **Focus ring:** keyboard-only (`:focus-visible`), no ring on tap (taste review 2026-12-04 item 4).
8. **Tap the active tab → smooth scroll to top** (wrap `nav()` tab onclick; same view + scrollY>0 → scrollTo top,
   don't re-render). Learn tab keeps its "centre current node" when coming from another tab.

### v171 — Lesson motion and answer feel (Sonnet) · 76, 87, 89, 90, 97, 99, 69/113, 14 · ✅ done 2026-12-06 ("Last one" goes on the line above the question)
1. **Directional slides:** next card/question enters from the right (translateX 24px→0 + fade, ~240 ms strong
   ease-out `cubic-bezier(.2,.8,.2,1)`); `lBack()` enters from the left. Other screens keep `rise`. Implement by a
   class on `.screen` set just before the re-render (e.g. `body.dir-fwd` / `dir-back`), cleared after.
2. **Wrong answer:** shake the picked option / fill box / order slots once (translateX 0,-6,6,-4,4,-2,0 over
   300 ms). Off under reduced motion. Never on the whole screen.
3. **Vibration (Android only; iOS ignores it):** wrong = `[12,60,12]` soft double tap, correct = `8` ms. Through one
   helper `hap171(kind)` that checks `navigator.vibrate` and reduced motion; Phase 8 later swaps it for Capacitor.
4. **Results screen:** XP tile counts up (0→N over ~600 ms, ease-out, rAF, tabular nums); tiles and bonus lines
   stagger 50 ms. Final value is in the DOM from the start (screen readers, reduced motion = no count).
5. **Home chips:** if XP or streak changed since the last time Home drew them, roll the number once (keep last
   value in a module variable, not in `st`).
6. **Almost done:** on the last question the progress label reads "Last one" (Zeigarnik, honest).
7. **Match:** a correct pair's two tiles fade/settle together (common fate).

### v172 — Toasts, sheets, undo, forms, empty states (Sonnet) · 37, 54, 62, 68, 85, 95, 107–109, 88 · ✅ done 2026-12-06 (busy state only on Google sign-in; the others finish instantly)
1. **One toast system** `toast172(msg,{undo,ms})`: stacks newest on top (max 3), exit shorter than entrance
   (150 vs 250 ms), timer pauses while `document.hidden`, `role=status`. Route `toast48`, `rsNote`, and the v46
   inline toast through it (wrap; keep their names working).
2. **Undo (5 s toast "Removed · Undo"):** removing a friend (v32.js:85) and calculator swipe-delete of a history row
   or the entry (IX:2291-2300). Remove locally, restore on Undo; for the friend, delay the network delete until the
   toast expires (or re-add on undo — read the friend code path first and pick the one that can't lose data).
3. **Sheets:** pull-down-anywhere (v81 `pd81`, today tools sheet only) for every sheet when its content is scrolled
   to top; closing animation duration from release velocity (faster flick → shorter, 120–260 ms).
4. **Definition popover** (`.pop67`, v67.js:148): `transform-origin` at the tapped term, enters from scale .96.
5. **Press feel on flat things** (rows, chips, pick rows, icon buttons, tiles without a ledge): `:active` scale .97,
   150 ms ease-out. Leave ledge buttons as they are.
6. **Async buttons:** disable + relabel + `aria-busy` while working: Google sign-in, Add friend, Restore progress
   (feedback send already does it).
7. **Forms:** friend-code Enter submits; persistent small labels above the friend-code, feedback and restore
   fields (placeholder becomes an example); errors on submit/blur, then re-check live until fixed.
8. **Empty states with a next step:** Practice "Nothing to fix right now" → button "Continue your path"; empty
   course → button back to course list; failed friend load → message + Retry.
9. **OG image:** make a 1200×630 `og.png` (dark bg, icon + "Tolerance — short daily engineering lessons") via a
   headless screenshot of a small HTML file; point `og:image` at it (IX:20). Keep icon-512 for icons.

### v173 — Onboarding (Sonnet; screenshots to Seth before push) · 13–18, 20, 30 · ✅ done 2026-12-06 (Seth OK’d the screenshots)
1. Intro dots: count all real screens (today "Page N of 2" for 3 screens, IX:4091/4106).
2. Course picker: unchanged behavior, plus progress at the top of each onboarding step (step dots).
3. **New: "Main focus"** (only if >1 course picked): "Which one matters most right now?" one choice, first-picked
   preselected. Store `st.focus = "<sub>"` (new field — add only; mergeP28 must carry it: newer-wins string is
   fine; add to progress_test fixtures check that old saves without it load). Phase 6 paywall reads it later.
4. **New: daily goal** — reuse the existing daily-goal setting (find it in `settings()` "Daily" group / `goalRing`),
   options as Settings has them, the current default preselected.
5. **New: "Your plan"** static screen after placement (or after skipping it): courses with starting level, main
   focus marked, daily goal, first lesson title, one Start button. No delay, no spinner (taste rule: never a fake
   wait). Edits stay possible in Settings (say so in one line).
6. Steps slide in the direction of travel (reuse v171 classes). Existing users never see these screens.

### v174 — Order question drag (Opus) · 67, 71, 103
Ghost chip moves by `transform` not left/top; lifts (scale 1.03 + shadow) while dragged; slots show a live
insertion gap; drop settles with a FLIP animation. Grading and keys unchanged. Riskier (pointer code, v68 scroll
rule), so Opus.

### v175 — Back navigation (Opus) · 2, 10
Why: Android's system back button/gesture is standard on Android and the iOS edge-swipe is standard in native iOS
apps; today both do nothing (no `pushState`). It doesn't limit the app to Apple — it's what makes Android feel
right. Back closes the open sheet → leaves a lesson via the existing Quit confirm → returns to the previous tab →
at Home does nothing. One history entry per level, never a loop; `#import=` and URL-param stripping keep working.
Re-check in the Capacitor wrapper (Phase 7).

## Not applying (and why)
Native tab bar / SF Symbols (web app, icons already SVG), password shake, carousels, menu aim, tooltip delays,
price baseline + anchoring/decoy (paywall phase, note them there honestly), Sentry/PostHog/etc. and pentest
(launch ops, not UI), cert check (GitHub Pages owns the cert), image aspect-ratio (figures are SVG), anchor
scroll-margin (no anchors), curiosity-gap blur / FOMO / scarcity / sunk-cost (dark patterns vs calm rule),
unslop / UI libraries (Phase 4 tokens already chosen; no new deps), reminder-time trigger (Phase 9, needs wrapper).

## Code rules for Sonnet (paste-level strict)
1. Read `CLAUDE.md`, the `new-build` skill, and `docs/CODEMAP.md` first. Find each function's **last** wrapper
   in CODEMAP before touching it.
2. Never read `index.html` whole: grep a narrow pattern, read ≤60-line ranges. Never edit old layers inside it;
   the only index.html edits allowed: the new `<script src="vNN.js">` tag before the boot line, v170's head
   theme script, and v172's `og:image` URL.
3. New behavior = wrap, never replace: `const _x=fn; fn=function(){ const r=_x.apply(this,arguments); …; return r }`.
   Every wrapper calls through, keeps `this`/arguments/return value, and is wrapped in try/catch around the *new*
   part only so a bug in polish can never block a lesson.
4. CSS goes in a `<style>` injected by the new layer, with selectors specific enough to win; no `!important`
   except the theme-switching rule. Every new animation gets a `@media (prefers-reduced-motion:reduce)` off-switch.
   Animate only `transform` and `opacity`.
5. Progress rules (CLAUDE.md) are absolute: no renamed keys, new `st` fields only added, never reorder questions,
   no change to scoring, `SS.score`, `feedback()` math or `mergeP28`.
6. Keep Seth's names and existing behavior; no refactors, no new libraries, no fetches. Never `body{position:fixed}`.
7. After each build: `python tools/sanity.py`, `python tools/progress_test.py`, `python tools/check.py all`
   (use the `test-runner` agent), `python tools/devices.py` (failures only), `python tools/codemap.py`. Exit 1 →
   fix before anything else. Then a real 2× screenshot of each changed screen (`check.py shot`/`eval`), looked at.
8. Version bump per `new-build` (FB.ver, version.json, NEWS entry only when testers would notice, TF48).
   Commit + push each build when checks pass (one build per commit), except v173: send screenshots and wait.
9. Note each build in `docs/REFERENCE.md` (new "UI polish (b170–b175)" section) and tick items in this plan's copy.
10. If a step needs a decision this plan doesn't settle, or a check fails twice, stop and ask Seth. Post a one-line
    status every ~10 min.

## Verification
Per build: checks in rule 7 green; `matrix_ignore.txt` shrinks after v170; 2× screenshots of changed screens
(Home top bar, a lesson card, wrong-answer state, results, sheets, onboarding steps); reduced-motion profile in the
matrix shows no motion; `progress_test.py` 0 problems (v173 adds `st.focus`). Real-phone pass by Seth on the live
site after each push (Android for vibration).
