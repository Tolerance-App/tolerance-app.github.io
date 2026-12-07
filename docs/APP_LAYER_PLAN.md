# App layer plan: v1.0 store build (2026-12-06)

Opus plan, Sonnet builds. Source: `docs/LAUNCH_PLAN.md` → "Fast track" (Tue Dec 8 + Wed Dec 9 rows), Phase 7
("From the code audit"), Phase 8, Phase 9; memory "iOS wrapper + TestFlight". Submit target: **Fri Dec 11**.

**Worktree:** `C:\Users\sethi\code\tol-app`, branch `app-layer`, cut from `origin/main` at b202. Never work in the
main checkout (`C:\Users\sethi\code\tolerance-app.github.io`): other sessions share it and its `main` is behind.

**Decisions made (don't re-ask Seth):** bundle id `io.github.toleranceapp`; v1.0 is free, anonymous only, no paywall;
the paywall can never turn on remotely in the app; haptics + one daily reminder are the native value (guideline 4.2);
launch screen = b95 icon on dark (already in `app/`); first run stays plain text; haptics lab sheet is deferred.

## The one rule that keeps this safe

Every behaviour change is gated by `APP.native` (true only inside Capacitor). **On the website nothing changes**,
except `privacy.html` text (true for both). The new vNN.js layers load on the web too, so each wrapper starts with
`if(!APP.native) return _orig.apply(this,arguments)` or equivalent. A web regression from this work is a bug.

Progress rules from CLAUDE.md apply in full (`tol3`, Firestore paths, `mergeP28`, question keys). Run
`python tools/progress_test.py` before every push.

## Build A: app shell (one vNN.js)

1. **`APP` object**, defined first in the new layer (and early enough for later code: put the detection in a tiny
   block the layer runs at load): `APP.native = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform())`,
   `APP.iap = false` (a constant in the build, v1.1 flips it in a reviewed build), `APP.platform`. Add a body class
   `app-native` for CSS hiding.
2. **Paywall hard-off.** Wrap `FLAG` (v164.js:138): in the app, `FLAG("paywall")` returns false unless `APP.iap`.
   Also ignore `?flag=` / `sessionStorage tol_flag` entirely in the app (admin unlock). Other remote flags stay.
3. **Cleanup list** (in the app only; grep each, hide or replace, never delete web code):
   - "beta" wording (guideline 2.2): "Welcome to the beta", "Beta feedback", the tester-type sheet, "Beta · bNN" in
     What's new (index.html ~2424–2522 per LAUNCH_PLAN; re-grep, lines drift). Feedback stays, named "Report a problem".
   - Admin unlocks (2.3.1): `#fixes` / "Test recent fixes" (`v48.js`, `v49.js`), `?flag=`, tap-7× and any other hash
     or tap shortcut (grep `hashchange`, `location.hash`, tap counters). None reachable in the app.
   - Home Screen guide and every "Add to Home Screen" / "opens in Safari/Chrome" string (~50).
   - claude.ai host code (index.html ~3963, ~4110), `version.json` reload checks (v42, v56: skip in the app),
     service worker registration (`v75.js:10`: skip in the app; `sw.js` is already excluded from the bundle).
   - **Google sign-in button hidden** (v66.js uses `signInWithPopup`, which Google blocks in web views, and offering
     Google without Sign in with Apple breaks 4.8). Anonymous only. The account-deletion path (b136) must still work.
   - Price survey is already gone (b184).
4. **External links.** Links leaving the app (legal pages, about, docs.google.com form if any, mailto) must not
   strand the user in the web view with no back button. Add `@capacitor/browser` and open external `https:` links in
   it; bundled `privacy.html` / `terms.html` / `about.html` either open the same way at their live URLs or get a
   visible Back link in the app. Pick whichever is simpler and test both directions.
5. **Bundled fonts and math libraries** (Google Fonts and cdnjs fail offline in the app). App-only, the web keeps the
   CDN:
   - Add `@fontsource/inter` (400/500/600/700/800) and `@fontsource/jetbrains-mono` (500/700), plus `katex@0.16.9`
     and `mathjs@15.2.0` (the exact versions the web loads; check the files' sha512 against the SRI hashes in
     `v137.js:64-66`) as `app/` devDependencies.
   - `tools/build_app.py` copies the needed woff2/css/js into `app/www/vendor/`, rewrites the Google Fonts `<link>`
     in the **copied** `app/www/index.html` only, and fails (exit 1) if a vendor file is missing.
   - The new layer points the `v137.js` / `v60.js` loaders at `vendor/…` when `APP.native` (patch the URL map if it is
     global; otherwise wrap the loader). Keep SRI off for local files only if the loader requires it.
6. **Progress safety in the app.** iOS can purge a web view's localStorage/IndexedDB under storage pressure. Mirror
   `tol3` to `@capacitor/preferences` on each `save()` (additive, same JSON). On an app start where `tol3` is missing
   or blank and the mirror has data, restore it into `tol3` **before** `build()` uses it (or restore and reload once).
   The restored copy is merged with the cloud via the normal path (`mergeP28`), never treated as newer than a real
   cloud copy just because it is local. Add a case to `tools/progress_test.py`.
7. **Played-before path.** The first-open "Played Tolerance before?" + paste progress code must work in the app
   (the website's `#import=` link can't open the app; the pasted code is the path). Check the copy says "paste your
   progress code" and not anything about links or Safari in the app.
8. **Safe areas.** Viewport already has `viewport-fit=cover` and `contentInset:"never"`: check top bar, bottom tabs
   and full-screen sheets clear the Dynamic Island and home indicator (`env(safe-area-inset-*)`).
9. **`privacy.html`**: add what the app stores (same as web, plus the on-device progress mirror), that reminders are
   local notifications scheduled on the phone (nothing sent to a server), and that haptics collect nothing. Keep it
   in step with the privacy label in `docs/STORE_LISTING.md`; update that doc if they differ.

## Build B: haptics + daily reminder (one vNN.js)

Plugins: `@capacitor/haptics`, `@capacitor/local-notifications` (Capacitor 9 versions). Use them through
`Capacitor.Plugins.X` (no bundler). Every call wrapped in try/catch; a plugin failure must never break a lesson.

**Haptics** (LAUNCH_PLAN Phase 8 table; calm detents, never buzzing):

| Moment | Call |
|---|---|
| Correct answer | `impact({style:"LIGHT"})` |
| Wrong answer | two `impact LIGHT` ~90 ms apart (no `notification ERROR`) |
| Demo slider crossing a grid line / snap | `selectionChanged()` (start/end selection around the drag), throttled to ≤ 1 per 40 ms |
| Calculator key | `impact LIGHT` (or `selectionChanged`, whichever feels lighter in the sim log) |
| Lesson finished | `notification({type:"SUCCESS"})` |
| Streak day done | `impact MEDIUM` |
| Continue blocked after a wrong answer | replace the existing `navigator.vibrate` (v171.js) with `impact LIGHT` in the app |

Hook these where the app already decides the moment (`feedback`, `finishSession`, the v17 demo slider, the calculator
key handler, v171's blocked-continue). Settings → a **Haptics** toggle (Off/On pills, per memory "Demo on/off =
toggle"), on by default, stored in `st` as a new field, shown only in the app. iOS "System Haptics" off is honoured
by the OS. No admin haptics lab (deferred).

**Daily reminder** (Phase 9, v1.0 subset):
- Ask after the **first finished lesson** in the app, with our own short pre-screen ("Want a daily reminder? One a
  day, at the time you usually practice."), Yes / Not now. Only on Yes call `requestPermissions()`. Never on first
  launch. "Not now" asks again at most once, after 3 more lessons.
- Time: the hour the user most often finishes lessons (from `st` history if it records times; check `st.doneAt`), else
  19:00; clamp to 08:00–21:30.
- Scheduling (local only, no server): on every app open, resume and lesson finish, cancel all and schedule the next
  days: skip today if they already practiced today; daily for days 1–3 after the last practice, then every other day,
  and on day 7 the last message "These reminders don't seem to help, so we'll pause them. Turn them back on anytime
  in Settings." then nothing more until they practice again. Ids stable and few (≤ 8 pending).
- Copy: calm and specific, our own words, no guilt: e.g. "Day 12. Next up: Bending stress." / "3 mistakes are ready
  to review." / "Your next lesson: Torque and power." Use the real next lesson title and streak; fall back to a plain
  line if unknown.
- Tap opens the named lesson's course on Home (check the lesson id still exists; else just Home). Never mid-lesson.
- Settings → **Reminder**: Off/On pills + time picker. Shown only in the app.
- Tell the wrapper: `app/capacitor.config.json` plugin config if needed; no push notifications, no entitlements.

## Step C: store screenshots (stop: Seth approves)

After Build A and B are on `main`: 6–8 screenshots at **1320×2868** (CSS 440×956 at 3×) of the real UI in app mode,
following `docs/APP_STORE_ASSETS.md` (order, captions, no prices, no "beta", no paywall). Save to
`design/store/shots/` (design/ never ships in the app). Send them to Seth with `SendUserFile` and stop for his
approval; captions/order changes are his call.

## How to test (report exactly what ran)

- **App mode in headless checks:** add `tools/mockcap.js` (fake `window.Capacitor` with `isNativePlatform()` true and
  logging stubs for Haptics, LocalNotifications, Preferences, Browser) and a `--app` option to `tools/check.py` that
  injects it before the page's scripts. Then: `check.py all --app`, `check.py all` (web must be unchanged),
  `look`/`shot` on onboarding, Home, a lesson, Settings, a demo in both modes. Visual changes get real screenshots.
- Grep proof for the cleanup: in app mode, `document.body.innerText` on Home, Settings, What's new, onboarding and
  feedback contains no "beta", "Home Screen", "Safari", "Chrome", "Google".
- `python tools/sanity.py`, `python tools/progress_test.py` (with the new restore case), `python tools/devices.py`.
- `python tools/build_app.py` then `cd app && npx cap sync ios`; commit the native project changes the plugins add.
- **Real Mac compile:** after each build is pushed, run `gh workflow run ios -f version=1.0.0` and wait for it in
  the background; it must end `BUILD SUCCEEDED`. Signing/upload still waits on Seth's secrets; a missing-secrets
  skip is expected, not a failure.
- Not testable here: real haptic feel, notification delivery on a phone, storage purge. Say so.

## Shipping each build

Follow the `new-build` skill. Build numbers are picked **at merge time**: `git fetch`, rebase `app-layer` on
`origin/main`, take the next free number (b202 is latest at plan time; other sessions are pushing), rename the file,
script tag before the boot line, FB.ver, version.json, codemap. **NEWS: none** (web testers see nothing new; the
app's first What's new starts clean). Push to `main` when all checks pass (Seth's request was direct). Post a
one-line status at least every ~10 minutes. Update `docs/LAUNCH_PLAN.md` Phase 7/8/9 status lines and add a
REFERENCE note ("App layer") with each push.

## Not in this round (would break things or need Seth)

Native Google sign-in + Sign in with Apple, RevenueCat/paywall, `APP.iap` on (all v1.1); App Check and any
`firestore.rules` change; the website move screen (hosting change, needs Seth); `tolerance-staging`; haptics lab;
support email on `about.html` (Seth picks the address); EU trader decision; iPad.

## Status

- [x] Build A pushed (b219) · CI compile: first run failed at the copy step (workflow order), fixed with Build B
- [x] Build B pushed (b228) · CI compile BUILD SUCCEEDED (run 47751533222, covers A; upload skipped: no secrets)
- [x] Step C screenshots approved by Seth (2026-12-06): `design/store/shots/` (1320×2868) and `shots/6.3/`
  (1206×2622), made by `python tools/storeshots.py [6.3]`. Upload to App Store Connect is still to do.
