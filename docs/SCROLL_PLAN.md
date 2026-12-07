# Learn path scroll + Today card, then the flags queue (planned 2026-12-06 by Opus, built by Sonnet)

**Status (2026-12-06):** S1 shipped as b199. Queue shipped: A1 b200 · D1 b201 · A2+A3 b202 · D2 b203 · D4 b204 · A4 b206 ·
A5 b207 · A6 b209 · A7 b211 · B4 b223 · A8 b226 · B2 `docs/MULTISTEP_AUDIT.md` · A9 b229. D6 checked: Practice and
Friends are in the Today card at the top. D3 shipped b235 (A, lit from the bottom) and D5 b237 (B, black
button): overnight guesses from the round 2 mockups, not Seth's pick. Unverified on a real phone: the scroll glide feel, and all of the above.
S1 note: the card is 117 px, 135 px when the streak message shows (target was 120).

## Seth's request (2026-12-06)
"The new UI with the friends card is too big when it is fully sized. It takes a bunch of force to pull down and hide
the friends card … there really shouldn't be any resistive force. Just hide the card when I scroll up or down. Then
when I'm passing back through by the main lesson unit, gently land me there. The landing is not smooth at the moment.
There should be more momentum while scrolling through the lessons. Each swipe should take you farther, with less
friction." Plus: fix as many of the pulled flags (docs/FLAGS_PLAN.md) as worth it.

## Where to work (Seth: "I can't have so many sessions running into each other on the main branch")
- Work **only** in `C:\Users\sethi\code\tol-scroll`. Never edit, pull or commit in `C:\Users\sethi\code\tolerance-app.github.io`
  (its local `main` has diverged from origin and has other sessions' uncommitted files).
- Ship each build: `git fetch origin && git rebase origin/main`, take the next free number (`git ls-tree --name-only
  origin/main | grep -E '^v[0-9]+\.js$'`), new-build checklist, checks, then `git push origin HEAD:main`.
  If the push is rejected (another session pushed), fetch, rebase, re-number if needed, re-run sanity, push again.
- Branch `motion-spring` (an unmerged "b185" spring-motion build, number already taken on main) also retimes the Today
  card. Don't touch it or merge it. Write everything in a new layer, so it rebases cleanly later.

## What's wrong today (measured/reviewed by Opus)
Code: `v174.js` (day card `#day174`, `OBS174`, `day174Wire`, CSS `html.snap174`).
1. **The "force" is CSS scroll-snap.** `html.snap174{scroll-snap-type:y proximity}` + `#curnode{scroll-snap-align:center}`.
   The card only folds when IntersectionObserver sees `#curnode` leave a band (`rootMargin -(topbar+40)px 0 -22% 0`),
   and the snap keeps pulling `#curnode` back to centre. So you must out-muscle the snap to hide the card.
2. **Landing is abrupt** because it's the browser's proximity snap (iOS snaps at the end of momentum with a jump).
3. **Momentum feels short:** iOS cuts momentum near snap points; the sticky card and pill use `backdrop-filter:blur(14px)`,
   which re-composites every frame while scrolling; and b174 spread the path out (node pitch 106 px at 390 px wide:
   gap 40 px, current node margin-top 54 px), so each swipe passes fewer lessons. Native iOS deceleration itself can't be
   changed from a web page. Do **not** write JS momentum (breaks native feel, accessibility and the Home Screen app).
   Only non-passive page listener found: the sheet drag in v172 (sheets only, fine).
4. **Card is 206 px tall** open (390×844 mock: week strip 45, goal 29, 3 buttons 72, fold handle 44, plus padding);
   more when the streak message or Resume row shows. That's ~30 % of the screen with the top bar.

## Build S1: "Today card follows the scroll" (one new layer)
1. **No snap.** `html.snap174{scroll-snap-type:none}` (override in the new layer; don't edit v174).
2. **Hide on any scroll.** On the Learn view, a passive `scroll` listener: when the card is open and the user has moved
   more than 8 px from where it opened, `day174Open(false)` (not by hand, so it doesn't stick). Ignore scrolls caused by
   our own landing glide (a `busy` flag). Remove the listener when leaving Learn (the `shell` wrapper already runs on
   every view change; follow that pattern).
3. **Stop the observer from reopening mid-scroll.** Wrap `day174Wire`: after it returns, `OBS174.disconnect(); OBS174=null`
   (its `observe` runs in a 240 ms timeout guarded by `if(OBS174)`, so it then never starts). Keep `--tb174` and
   recompute `--sp174` from the new compact card height.
4. **Settle detection.** Use `scrollend` where supported, plus a fallback: 140 ms after the last `scroll` event with no
   finger down (track `touchstart`/`touchend`/`touchcancel`, passive). Whichever fires first; guard against running twice.
5. **Gentle landing.** On settle, target `T` = the scrollY that puts `#curnode`'s centre in the middle of the room below
   the open card (between `topbar + cardHeight` and `innerHeight − tab bar − safe area`), clamped to the scroll range.
   If `4 px < |T − scrollY| < 0.45 × innerHeight`, glide there with a rAF tween, ease-out (cubic or the b185-style
   spring if `--sp` exists), ~420 ms, cancelled at once by `touchstart`, `wheel` or `keydown`. Then open the card
   (unless `DAY174.shut`). Already at the spot → just open. Farther away → nothing (a hard fling passes through).
   One landing per pass: re-arm once `#curnode` has left the capture zone; that is also when `DAY174.shut` resets.
   `prefers-reduced-motion`: no glide; open the card only if `#curnode` is already within the capture zone.
   Entering Learn (`learn()` render): if `#curnode` is near `T`, open after ~260 ms, as today.
6. **Compact card, target ≤ 120 px** at 390 px (layout refresh, not a new design; keep colours, border, radius):
   - Week strip and goal on one row (week dots left, goal as a small ring or short bar with "x/y" right).
   - The 3 buttons as one 44 px row: icon + label inline; the count stays as the existing badge; drop the `<small>` line.
   - Fold handle: 20 px tall tap strip (scrolling hides the card now, but keep a tap target for accessibility, ≥ 44 px
     wide). Streak message: one line, ellipsis. Resume row (`rs141`) stays, compact.
   - Check iPhone SE (375×667): card + top bar under ~25 % of the screen.
7. **Less scroll cost.** Drop `backdrop-filter` on `.dc174` and `.pl174::before`; use `--s1` at ~98 % opacity instead.
8. **More lessons per swipe.** `body.learn174 .path{gap:28px}`, `.nw.cur{margin-top:40px}` (circles stay 72×66; target
   pitch ≈ 94 px). Make sure `drawLinks()` connectors still meet the circles (screenshot).
9. NEWS: one line ("The Today card tucks away as soon as you scroll and comes back when you settle on your next lesson;
   scrolling the path glides farther."). REFERENCE: replace the b174 "soft stop" note with the new behaviour.

**Checks for S1** (headless can't fling, so test the logic by script; say so in the report):
- `check.py eval`: open Learn (`st.ob176='done';learn()`), then (a) card height ≤ 120; (b) `scrollBy(0,20)` → card closes;
  (c) `scrollTo` 150 px off `T`, fire `scroll` and wait 800 ms → `|scrollY−T|<3` and card open; (d) 0.8 × innerHeight
  off → no movement, card closed; (e) manual fold, then a small scroll and settle → stays folded.
- sanity, progress_test, devices.py, `check.py lessons` on 2 first lessons. 2× screenshot of Learn with the card open and
  with it folded (pill), sent to Seth. Seth tests the feel on his phone; say that it's unverified on a real device.

## Then the flags queue (docs/FLAGS_PLAN.md), Sonnet, in this order, one build per row
The redesign has pushed (O1–O8, S1–S5), so Track D is unblocked. D6 is covered by the day card (verify, then mark done);
D7 is replaced by S1 above.
1. **A1** `ph-atwood` arrows wrong direction (bug).
2. **D1** Lab "Every lesson" opens a course tab instead of every lesson (bug).
3. **A2, A3** (river label, pair contact) — small, can share one build.
4. **D2** tab bar icon sizes/spacing (Field calc cramped, beaker a bit bigger). 2× screenshot.
5. **D4** Lab menu order + show all labs (locks only under `FLAG.paywall`).
6. **A4–A8** physics demos, one build each (FLAGS_PLAN table has the spec). Empty `check.py demos` + 2× demoshot each.
7. **B4** numm-opt-2 variable order (content-checker agent first; ∇f only if correct).
8. **B2** multi-step audit → `docs/MULTISTEP_AUDIT.md` (read-only).
9. **D3, D5** mockups only (2 options each, 2× screenshots to Seth). Stop there; Seth picks.
10. **A9** Launch button in `phys/kit.js` (list the demos first, then wire them). Largest; last.
Left for Opus (not Sonnet): B1 chip feedback, B3 partial-word reveal, Track C Field calc. Content items stay post-launch.

After each push: update the FLAGS_PLAN/this file's Status line. Post a one-line status to Seth every ~10 min.
If a check fails or a flag's spec is unclear, skip that row, note it, and keep going; report all skips at the end.
