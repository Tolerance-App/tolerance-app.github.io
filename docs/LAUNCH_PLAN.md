# Tolerance — App Store launch plan (2026-12-04)

The working plan for getting from the b139 web app to a paid App Store app. Claude follows it phase by phase; each
phase ends with a check and Seth's go-ahead before the next one ships. Grep this file by phase name before starting
work on any of it. Update the **Status** lines as phases finish.

Inputs: Seth's request of 2026-12-04 and `vibe-coded-app-round-2.md` (Downloads; round 1 was triaged in b135–b137,
see REFERENCE → "Launch safety").

---

## Decisions made (2026-12-04)

| Topic | Decision |
|---|---|
| Free tier | Onboarding asks for up to 3 courses. The one marked **main focus** is free in full; the others get their first unit free, then Premium. Field calculator is always free. (See Phase 6 for why "main focus" and not "pick your free one".) |
| Price | **$4.99/month, $44.99/year** (decided 2026-12-04). Yearly = $3.75/mo, saves $14.89 (25%) vs 12 × $4.99. The paywall shows a small "Save 25%" tag beside the yearly option, not a big banner. |
| Trial | 7-day free trial on the yearly plan. |
| Testers | Current beta testers get **1 year of Premium free**. |
| Return to Home | Away **15 min** or more → open Home, with an obvious "Pick up where you left off" card. Under 15 min → resume the lesson. |
| Home redesign | **Mockups first.** Research award-winning apps, show 2–3 Home layouts, Seth picks, then build. |
| Device testing | Our own ~40-device matrix (Playwright), not a plugin. The "mobile agent testers" plugin wasn't found; the GitHub plugin failed to connect (auth error). |
| Apple account | **Enrolled (Individual) 2026-12-06, approved 2026-12-07.** Free v1.0 first, paywall in v1.1: see "Fast track" below. |

## Fast track: free v1.0 now, paywall in v1.1 (decided 2026-12-06, replaces the ~Jan 20 timeline)

Seth's Apple Developer Program membership (Individual) was approved on 2026-12-07. Goal: **submit v1.0 by Fri Dec 11, live about
Dec 14–18**, before Apple's holiday slowdown (reviews have run slow around Dec 20–26 in past years). The paywall comes in
**v1.1, live before spring semester (~Jan 12)**. Why: App Store presence and reviews a month earlier against Ohmie
(`docs/MARKET.md`). The cost is a few weeks of no revenue.

**v1.0 scope: only what Apple requires plus what makes it more than a website**
- Bundled web app inside Capacitor (no remote URL). **Anonymous accounts only**: no Google button in the app, so no
  Sign in with Apple (4.8) yet. Account deletion already exists (b136). Every course is free.
- Played-before path: the first-open "Played Tolerance before?" + progress code (already built) moves web
  progress in (rule 3). It must work in the app.
- Native value for "minimum functionality" (4.2): **haptics** (correct, wrong, lesson done), **one daily local
  reminder** (asked after the first lesson, off when practiced). Offline lessons already work.
- Store-build cleanup: no "beta" text, no price survey, no admin unlocks (`#fixes`, `?flag=`), no Home Screen guide,
  no Safari text, no `version.json` reload.
- **The paywall cannot turn on remotely in the app.** Today `FLAG("paywall")` can be switched on from Firestore
  `cfg/app` or `?flag=` (`v164.js`). In a build without reviewed in-app purchases that would lock content people
  can't buy: a broken app and a guideline 2.3.1/3.1.1 problem. Rule: in the app, `FLAG("paywall")` is false unless the
  build itself says it includes purchases (`APP.iap`). The paywall arrives only through a reviewed update (v1.1).
  Other remote flags (kill switches, fixes of reviewed features) stay.
- **What changes for shipping:** the app bundles its files, so a push to `main` updates the website only. App users
  get changes through a new build plus review (~1 day). Batch app updates, about weekly.
- Store text says it plainly: "All courses free during launch; Premium is coming." This avoids "bait and switch"
  1-star reviews when v1.1 adds locks. Finished lessons always stay open (Phase 6 rule).

| Day | Claude | Seth |
|---|---|---|
| **Sun Dec 6** | This plan. | App Store Connect: register the **bundle ID** `io.github.toleranceapp` (permanent; no dash, so Android can use the same id; the app project already uses it), create the app record with the **store name** (30 chars; can change later, the bundle ID can't). Make an **App Store Connect API key** (Admin role, or App Manager with "Access to Cloud Managed Distribution Certificate", which CI signing needs) and put it into GitHub repo secrets `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (the `.p8` text) plus `APPLE_TEAM_ID` (never in chat). Install TestFlight on your iPhone. Start the **Paid Apps agreement + bank + tax** now (only v1.1 needs it, but it can take days). |
| **Mon Dec 7** | Capacitor project in `app/` (kept out of the site), copy script → `app/www` (Phase 7 list, no admin pages), GitHub Actions `ios.yml` on a macOS runner with **Xcode 26** (required for uploads since 2026-04-28): build, sign with the API key, upload to TestFlight. Goal: first build on Seth's phone Mon night. | Open the first build. Does it start, keep progress, work offline? |
| **Tue Dec 8** | App layer: `APP.native`, the cleanup list, paywall hard-off, haptics, daily reminder, launch screen (b95 icon on dark), self-hosted fonts (Google Fonts fail offline in the app), `ITSAppUsesNonExemptEncryption=false`. | Phone pass on build 2. |
| **Wed Dec 9** | Screenshots at 1320×2868 (`APP_STORE_ASSETS.md`), store text, keywords, privacy labels matching `privacy.html`, age rating, review notes (offline lessons, haptics, reminders, why there's no login). | Approve name, text and screenshots. Support URL (`about.html` + email). EU decision (below). |
| **Thu Dec 10** | Fix phone findings. `check.py all`, `devices.py`, `progress_test.py`. **Submit** with manual release. | Final TestFlight pass, then press Submit in App Store Connect. |
| Fri Dec 11 | Buffer; latest submit day. | — |
| Dec 12–18 | Answer any rejection the same day. On approval Seth presses Release. Launch posts. | Release. Post to CU clubs, r/EngineeringStudents. |
| Dec 19–Jan 3 | v1.1: RevenueCat + paywall (Phase 6), Sign in with Apple + native Google (Phase 7), testers' free year, `APP.iap` on. Nothing that must land during the holiday slowdown. | RevenueCat account, products in App Store Connect, Small Business Program. |
| **Jan 4–6** | **Submit v1.1** with the purchase products attached for review. | Phone pass with a sandbox purchase. |
| ~Jan 12 | v1.1 live before spring semester. Website plan (move screen) decided by then, or the free website undercuts the paywall. | Website decision. |

**EU: decided 2026-12-07, off for v1.0, added later.** Seth wants the EU eventually. Background: Apps that will make money must show the developer's **address, phone and email** on EU store
pages (Digital Services Act "trader" rule). As an Individual, that's your personal details. Options: (a) leave EU
storefronts off for now and add them later with an LLC or a P.O. box and a separate number (recommended); (b) declare
yourself a trader now with a P.O. box and a separate number. Claiming non-trader for v1.0 and switching at v1.1 isn't
worth it.

**Risks:** a 4.2 "website in a wrapper" rejection (answer: haptics, reminders, offline, review notes; reply the same
day). The first CI signing run can take a day (fallback: Seth's API key with manual certificate setup steps from
Claude). Firebase in the app's new origin: the web API key isn't origin-locked yet, so the app works. Lock it
to both origins only with App Check (Phase 3).

**Money:** $0 more for v1.0. RevenueCat is free under $2.5k/month.

**Idea (Seth, 2026-12-07):** non-native English speakers learning engineering English is a real audience
(the app already teaches the vocabulary). Later: translated store pages, a glossary/terms focus, maybe UI translations.
The EU storefronts come back with this.

**Still deferred:** redesign beyond what's shipped, `tolerance-staging`, iPad, preview video, haptics lab sheet,
Android (Feb), paid ads.

## Open — to discuss with Seth

- **The website after launch.** Seth wants the site shut down with a "We've moved to the app" screen, but keep a
  backend. That works: the backend is Firebase (it stays), and the admin pages (`stats.html`, `flags.html`) can stay
  hosted. Only `index.html` turns into a move screen (with a progress-move link). Needs a sit-down: when, what the
  move screen says, and how long `#import=` stays live. Hosting change → nothing ships without Seth's go.
- **Splash vs. design rule:** REFERENCE says first run is "plain text only, no logo or tagline splash". The native
  launch screen (icon on dark, shown <1 s while the app loads) is a different thing and is required by iOS. Plan:
  add the launch screen, keep first run plain text. Confirm with Seth when Phase 7 starts.

---

## Phase 0 — Safer workflow (do first; everything else uses it)

**Why:** today every push to `main` reaches testers in 1–2 minutes, and the only check is what Claude ran locally.
Fine for a beta; not for paying users.

**The new flow**
1. Claude works on a branch `bNNN` (never directly on `main`).
2. GitHub Actions runs on every push: `tools/check.py all`, the device matrix (Phase 1), a progress-safety test
   (below), and a size/CSP sanity check. Red = nothing moves.
3. Green branches deploy to a **staging site** on a separate origin (so a broken build can never touch real
   progress: localStorage and anonymous accounts are per origin).
4. Seth tests on his phone from the staging URL (later: TestFlight). Claude sends the URL + a short "what to try"
   list + screenshots.
5. Seth says "ship" → Claude merges to `main`, tags `bNNN`, bumps version.json. Testers get it.
6. Rollback = `git revert` of the merge (one command, live in 2 min). Every release is a tag, so "go back to b141"
   is always possible.

**Pieces to build**
- [x] `.github/workflows/check.yml`: headless Chrome + Python, runs the checks above on every branch push and PR.
      (b164: sanity, layer load, progress test, `check.py all`, `cards all`, 8-profile matrix; full 40 via
      "Run workflow" with *full* ticked. Verified on GitHub 2026-12-04: everything green incl. WebKit matrix, except
      one real find: `calc1-implicit-2` card 2 equation scrolls sideways by 2 px with Linux fonts (fine on Windows).)
- [~] Staging host: a second GitHub org (e.g. `tolerance-staging`, free) whose Pages site gets a copy of the branch.
      **Not** a subfolder of `tolerance-app.github.io` (same origin = shares real progress). Seth creates the org
      (2 min); Claude writes the deploy action. **Action written** (`.github/workflows/staging.yml`, dormant until
      the secret exists; see "Staging setup" below).
- [~] Staging Firebase project (`tolerance-staging`, Spark, free) so test writes never land in real stats (`ev/`) or
      flags. `fbnet.js` picks the config by hostname. Seth creates the project in the console; Claude wires it.
      **Wired** (b164): `CFG_STAGING` in fbnet.js; until it's filled in, staging runs offline (tested with a failing
      SDK: lessons finish, progress saves locally, no errors).
- [x] Progress-safety test (`tools/progress_test.py`): loads saved `tol3` snapshots from old builds (b100, b120,
      b139, a fresh one, a corrupt one) into the new build and asserts `done`, `xp`, `best`, `days`, `blind`,
      `doneAt`, `miss` never shrink. This turns Seth's top rule into a test that runs on every push.
      (Done: 21 scenarios on 4 fixtures made by the real b100/b120/b139/b140 builds, local + cloud copy checked,
      0 problems; a deliberately bad layer is caught with 32 problems.)
- [~] Remote kill switch: a Firestore doc `cfg/app` (admin-write, public-read) with feature flags
      (`paywall`, `notif`, `haptics`, `newHome`). Big features ship dark and get turned on without a deploy, and
      turned off in seconds if they break. **Client done** (v142 `FLAG()`, tested on mock); the `cfg` rule is
      drafted in `docs/firestore.rules.draft` and needs Seth to publish it.
- [~] Update CLAUDE.md "Hosting" and the `new-build` skill to the branch → staging → ship flow. Seth's
      "commit means push" rule becomes "ship means merge to main". (new-build skill + CLAUDE.md list the new checks;
      the Hosting rule changes once staging is live, so it isn't switched yet.)

**Done when:** a throwaway branch goes red on a deliberately broken lesson, green after the fix, shows up on
staging, and a merge reaches the live site. **Status:** merged to main in b164 (2026-12-06); staging not set up yet, so pushes to main still deploy straight to testers. Waiting on
Seth: staging org + deploy key, staging Firebase project, publishing the `cfg` rule.

**Staging setup (Seth, ~10 min):**
1. github.com → your avatar → *Your organizations* → *New organization* → Free → name `tolerance-staging`.
2. In it, *New repository* `tolerance-staging.github.io`, Public, add a README. Settings → Pages → Deploy from
   branch `main`, `/ (root)`.
3. On your PC: `ssh-keygen -t ed25519 -f staging_key -N ""` (makes `staging_key` and `staging_key.pub`).
4. Staging repo → Settings → Deploy keys → Add: paste `staging_key.pub`, tick *Allow write access*.
5. Main repo (`Tolerance-App/tolerance-app.github.io`) → Settings → Secrets and variables → Actions → New secret
   `STAGING_DEPLOY_KEY` = the whole contents of `staging_key`. Then delete both key files from your PC.
6. Firebase console → Add project `tolerance-staging` (Spark) → Build → Authentication → enable Anonymous →
   Firestore → create (production mode) → Project settings → add a Web app → copy its `firebaseConfig` into chat;
   Claude pastes it into `CFG_STAGING` and the rules get published there too.
Never paste the private key into chat.

## Phase 1 — 40-device test matrix

- [x] `tools/devices.py` (Playwright, Chromium **and WebKit** = Safari's engine). Run directly (`python tools/devices.py`),
      not through check.py. WebKit isn't installed on Seth's PC (`python -m playwright install webkit` adds it); CI has it.
- [x] 40 profiles: iPhone SE (320/375 wide), 13 mini, 15/16, 16 Pro Max, Plus; Pixel 5/7/8 Pro; Galaxy S9+/S23/
      A-series/Fold (folded 280 px); iPad mini/Air/Pro portrait + landscape; each at DPR 2–3.
- [x] Crossed with text scale 85 / 100 / 115 / 135 / 150 % (root font-size), dark/light, reduced motion, and a
      slow-3G profile on a subset.
- [x] Per run: every main screen (onboarding, Home, Learn path, a lesson card of each type, each question type,
      Field calc, Lab, Practice, Settings, paywall when it exists), plus a demo sample. Reports overflow, clipped
      text, horizontal scroll, tap targets < 44 px, overlapping fixed elements, console errors, and a contact sheet
      of screenshots for Claude to look at.
- [x] Runs in CI on a reduced set (8 profiles) per push; full 40 before every "ship".
- [x] **Keep it cheap on Claude usage.** The browsers run on Seth's PC (or GitHub Actions, free for public repos),
      not inside Claude, so running 40 devices costs Claude almost nothing. What costs tokens is Claude *reading*
      the results, so: the report is text only and lists **failures only**, grouped ("text clipped on 6 devices at
      150%" is one line, not six); screenshots are saved to disk and Claude opens only the ones for a failure, at
      1×; the full contact sheet is for Seth to look at, not Claude. Use the `test-runner` agent so the raw output
      never enters the main chat.

**Done when:** full run report is empty or every item is triaged. **Status:** done 2026-12-04, merged to main in b164 (2026-12-06). Full run: 40 profiles × 20 screens (Chromium; WebKit runs in
CI), 0 untriaged failures. 24 groups triaged in `tools/matrix_ignore.txt`: 23 tap targets under 44 px (icon buttons
34–38 px, Poke, keypad keys at 42 px, inline term links…), all for Phase 5, and slow first web load (~1.4 MB gzipped,
≈30 s on slow 3G; irrelevant to the bundled App Store build). Landscape phones correctly show v45's "turn upright"
screen. No overflow, clipping, covered buttons, small inputs or page errors anywhere.

## Phase 2 — Quick fixes (small, high-annoyance)

- [x] **Return-to-Home at 15 min.** (b164; mock-tested, needs a phone pass.) Today: `v44.js` (`RS44_MS = 1 h`) and `index.html` `RS_MAX_H = 12`. New layer sets
      15 min for the "away" check, keeps the saved spot (doesn't clear it) and shows a **Resume card at the top of
      Home**: course name + lesson title + "question 4 of 8", one tap back in. The card goes away when the lesson is
      finished or dismissed; the saved spot still expires at 12 h.
- [x] **Why "Beam calculations and design checks"?** Found (b164): `dailyPick` took the first open lesson in path
      order, not the lowest level (v25's note said lowest level first), so in Mechanical level-4 `mech-beams-2`
      (Structures) beat level-1 Thermal lessons and came back daily until done. Now lowest level wins. The card
      already showed the course name ("Mechanical · Structures · Level 4"). Seth doesn't know the lesson and keeps landing on it as "Today's
      lesson". Find out what picks today's lesson (course order? a stale resume? a course Seth isn't in?). Fix the
      cause, and always show the **course name** next to today's lesson so it's never a mystery.
- [~] Check with `tools/check.py` + a phone test on staging. (Mock checks done; phone test waits on staging.)

## Phase 3 — Security, round 2 (the parts that apply)

Round 1 is done (b135–b137). Triage of round 2 against Tolerance:

**Doesn't apply:** email/OTP endpoints, SMS, signup links (anonymous + Google sign-in), Supabase, Netlify, an AI
support bot, biometrics, payments on the web.

**Applies — to do**
- [~] **Quota exhaustion (the real "bot attack" risk).** b164 drafts size caps on the rest of the `ev` strings
      (rules file only, not published). Per-user daily caps need a counter doc + app change; not started. Spark can't bill, but it *can* run out: 50k reads / 20k
      writes per day. A script making anonymous accounts and spamming `ev/` or `fb/` writes would take the app down
      for everyone until midnight Pacific. Fixes: tighten rules so each `ev/` write is small and typed; per-user
      daily caps where rules can express them (counter doc); check Firebase's anonymous-signup per-IP limit is on;
      a usage alert I check (Firebase console → Usage) and a daily read in `stats.html`.
- [ ] **App Check** (App Attest on iOS) once the wrapper exists, then enforce it on Firestore. Lock the browser API
      key to allowed origins at the same time (REFERENCE notes these were waiting for the wrapper).
- [x] **Secrets sweep in CI:** (`tools/sanity.py`, runs first in check.yml) fail the build if anything that looks like a private key/token is committed (the
      Firebase web config is public by design; RevenueCat's *public* SDK key is fine; any secret key is not).
- [ ] **Self-host fonts** (item 42): Inter + JetBrains Mono (`index.html`) and STIX Two Text (`v98.js`) load from
      Google's servers, which sends every visitor's IP to Google (Munich ruling) and fails offline/in the wrapper.
      Bundle the woff2 files. Do this together with Phase 5 in case the redesign changes fonts.
- [ ] **Bundle math.js and KaTeX** (audit 2026-12-04): both load from cdnjs at runtime (`index.html:1579` math.js,
      `v60.js` KaTeX, SRI list in `v137.js`). Fails offline and in the wrapper, and Apple dislikes downloaded code
      (guideline 2.5.2). Copy the exact pinned versions into the repo and point the loaders at local files.
- [~] **Zoom lock / accessibility** (round-2 §2): b164 drops the lock, bumps any input under 16 px to 16 px on focus,
      adds touch-action:manipulation. Needs the real-iPhone check. Before b164 the viewport had `maximum-scale=1, user-scalable=no`, which blocks
      pinch zoom for everyone. Inputs at 14–15 px exist (would zoom on iOS if unlocked). Fix: all inputs ≥ 16 px,
      then drop the lock; verify no screen jumps on focus on a real iPhone.
- [~] **Accessibility basics** (items 36–37): b164 gives every SVG role=img + aria-label (icons in buttons aria-hidden).
      Keyboard order, contrast and the VoiceOver pass are still to do. 0 `alt=` attributes today (figures are SVG; give them `role="img"` +
      `aria-label`), keyboard order, contrast check of the palette, VoiceOver pass on one full lesson. Accessibility
      statement page only after that pass, stating WCAG 2.2 AA as the target and listing known gaps.
- [~] **Bad-network resilience** (round-2 §3.2): b164 adds the 8 s version.json timeout and the "Something went wrong"
      screen. Firestore calls deliberately get no timeout (see REFERENCE). Figure placeholders and deep-link checks
      are still to do. no fetch has a timeout today (0 `AbortController`). Add timeouts +
      readable "connection problem, retry" states for the Firestore/version checks; image/figure placeholders;
      a global "something broke, tap to reload" screen instead of a blank page; deep links (later: notification taps)
      check the lesson still exists. Purchase reconnect handling lands in Phase 6.
- [x] **Break-it tool (b222):** `python tools/breakit.py` in CI: ~70 rules attacks in the emulator, poisoned outside data
      (friend cards, import links, progress codes, Author-tools lessons, saves, fill answers, address bar), and monkey
      testing on the device profiles in parallel. First run: no script injection found; `ev` quota gap capped in
      firestore.rules (**publish by hand**); a wrong-typed save crashing start-up fixed (boot222.js).
- [ ] **Honeypot:** optional, last. A fake admin path in rules that alerts if hit. Detection only.

**Done when:** rules diff reviewed with Seth (rules are published by hand — **ask before any rules change**),
matrix green, offline + slow-3G checks pass. **Status:** b222 adds the break-it tool and the `ev` caps (rules file; publish by hand). Web parts started, merged to main in b164: secrets
sweep, zoom unlock, SVG labels, version timeout, crash screen, drafted rules. Left: App Check (wrapper), fonts (with
Phase 5), keyboard/contrast/VoiceOver, quota counters, honeypot.

## Phase 4 — Design research and mockups (needs Seth)

**Goal:** clean and polished, still clearly for engineers; lose the AI tells. Keep the identity (dark, blue
`#3B8BFF` + orange, monospace numbers); refresh, don't replace (design rule).

1. **Research** (Claude): study current award-level apps and write down *what they do*, not just "looks nice":
   - Apple Design Award 2026 winners — Tide Guide (data/charts, Visuals), Moonlitt (Interaction), grug (Delight).
   - Data-dense but calm: Flighty, Things 3, Linear, Apple Fitness/Health.
   - Learning: Brilliant (closest competitor, technical subjects), Duolingo (loops, not looks).
   - Output: a short teardown — type scale, spacing rhythm, how few colors they use, motion, how they show numbers.
2. **Audit** (Claude): screenshot every main screen at 390 px and list the vibe-coded tells (glow/gradient cards,
   emoji as icons, everything in identical rounded boxes, too many pills/badges, weak type hierarchy, inconsistent
   radii/spacing, generic Inter-everywhere).
3. **Design tokens:** one type scale, 4/8 spacing grid, 2–3 radii, one elevation style, a restrained color set,
   engineering motifs used sparingly (hairline rules, tick marks, tolerance-callout style labels, monospace data).
4. **Mockups:** 2–3 Home layouts (dashboard with Resume/Continue card, streak, review due, Field calc, courses —
   vs. a cleaner path) + one lesson card + the paywall, as real screenshots at 390 px. Seth picks.
5. Only then Phase 5.

**How Seth can help:** browse **Mobbin** (mobbin.com — real screenshots of thousands of apps) or the App Store and
send 3–5 screens you love and 2 you hate, with one line why. Screenshots from your phone are perfect. Also say
which apps you open every day and enjoy using.

## Phase 5 — Apply the redesign

**Status:** the 2026-12-06 redesign round (`docs/REDESIGN_PLAN.md`) shipped in b174–b184: home, 3 tabs, first run,
pick-3 model (flag off), Test out, nozzle lab, gears, Basics course, hover guard. The boxes below (tokens layer,
native-feel tests, `newHome` flag) are not done as written.

- [ ] Tokens layer first (CSS variables), then screen by screen: Home → Learn path → lesson cards → questions →
      Field calc → Lab → Settings. One build per screen group, each through staging.
- [ ] Native-feel tests from round 2 (each pass/fail in the matrix or on a phone): swipe-back follows the thumb,
      tapping the active tab scrolls to top, sheets settle at a half detent, inputs don't zoom, buttons react on
      touch-down (`:active` state before any network call).
- [ ] Ships behind the `newHome` flag; Seth flips it for himself first.
- [ ] Visual work always gets real screenshots before "done" (CLAUDE.md).

## Phase 5b — Finish the reveal-card conversion (Codex, managed by Claude)

Must be done before launch: a paid app can't have half its lessons in the old plain-text layout.

**Still on the old layout (recount 2026-12-04, `LS` at b139): 531 cards in 130 lessons.**

| Course | Code | Lessons left | Cards left |
|---|---|---:|---:|
| Calculus II | calc2 | 24 | 96 |
| Programming | code | 16 | 65 |
| Digital hardware | dig | 9 | 58 |
| Shop vocab | vocab | 12 | 57 |
| Machine learning | ml | 12 | 49 |
| Design review | design | 9 | 42 |
| Measurement and data | daq | 6 | 39 |
| CAM | cam | 8 | 36 |
| CAD | cad | 8 | 33 |
| Computer science | cs | 10 | 28 |
| Engineer, translated | plain | 2 | 14 |
| ~~Numerical methods, final exam prep~~ | numm | 0 | 0 (b140: b138/b139's rc entries were one slot early; shifted, card-0 intros added) |

All other courses are done. `docs/CARD_CONVERSION.md`'s table is stale for numm; recount with the `eval` line in
that file. Format, standard and checker: `codex/tasks/cards.md`, `lesson-cards` skill, `tools/check.py cards`.

**Who does what**
- **Codex** converts (one Codex task per course), following `codex/tasks/cards.md`, then a second Codex task reviews
  it (`codex/tasks/review.md`). Codex never touches app files or `main`.
- **Claude manages Codex the way Seth would**, through Seth's Chrome (Claude in Chrome, extension connected
  2026-12-04) at https://chatgpt.com/codex: starts each course task with the standard prompt
  (`Do codex/tasks/cards.md for <code>.`), checks in on it, answers its questions from the docs, redirects it when it
  drifts, starts a **fresh Codex task** when a thread gets long or confused (rule of thumb: one course per task;
  new task after a course finishes, after a failed fix loop of 2–3 tries, or when it starts re-reading the same
  files), clicks **Create PR** when the course is clean, and never merges. Then Claude ships it: "ship codex PR <n>"
  flow from `codex/README.md`, through the Phase 0 staging flow, checks, `content-checker`, screenshots.
- **Watching efficiency:** per task, note time taken, how many check runs it needed, and whether it re-did work;
  check Codex's usage page once per session. If a course burns far more than the last one, tighten the prompt
  (point at the exact lesson ids, the skill section, the checker command) before the next.
- **Cost on Claude's side:** read Codex pages as text (`get_page_text`), not screenshots; check in every ~15–20 min
  instead of watching continuously; batch several courses running at once (they touch different files).

**Limits (Claude won't do these, Seth does):** sign in to ChatGPT or GitHub, approve new GitHub access or
permissions, accept terms, change ChatGPT plan/billing or account settings. Claude asks before anything new beyond
the standing flow above (e.g. giving Codex internet access, changing the Codex environment). Codex output is
reviewed, never trusted blind: every course goes through checks and the content-checker before it ships.

**Order:** big and student-relevant first: calc2 → code → dig → ml → daq → design → cad → cam → cs → vocab →
plain → numm check. Can run in parallel with Phases 0–5 (content only, separate files), but ships through the
Phase 0 flow once that exists. If Phase 5 changes card styling, conversion content doesn't change (rc data is
layout-independent).

**Done when:** recount shows 0 cards without `rc` (or numm exceptions noted), `tools/check.py cards all` clean,
CARD_CONVERSION.md updated. **Status:** started 2026-12-04. numm check done in b140 (no exceptions needed). Codex environment published 10:22 (fresh chats now get
the checker). calc2 converted 10:01–10:11 (9 min, clean, `codex-cards-calc2` 206c7ae); review running. code, dig, ml
started 10:23 in parallel, one fresh chat each (environment tolerance-app.github.io, GPT-6.2 Sol High).
10:30 all four hit the Codex **5-hour limit** (resets 2:59 PM; weekly still 80% left, 0 credits) before pushing;
drafts wait in each chat's cloud workspace (dig furthest: 58 cards checker-clean). **Lesson:** one 5-hour window is
about one course + a review + ~25 min of other chats on High (Codex fans out to subagents). Run 2 chats at a time,
finish-and-push before starting more. Claude never clicks Reset usage / Upgrade / Add credits (billing).
Resumed 15:02 with "work without subagents" added: calc2 shipped b141 (12 question fixes), dig shipped b142 (42 question
fixes). code shipped b143 (16 question fixes). ml shipped b144 (38 question fixes; Claude fixed one overflowing card). daq converted (a28c343). ~16:25 hit the 5-hour limit again (resets 8:02 PM) with the daq review and design just started; resume both then. Pace: one window ≈ 3 converts + 3 reviews + shipping, without subagents. Resumed 20:07: daq shipped b159 (29 question fixes; Claude restored 3 question texts that gave their answer away). design shipped b160 (31 question fixes; Claude reverted 10 rewrites that gave answers away or shifted what was tested). cad shipped b161 (26 question fixes; Claude dropped 1 that gave the answer away). cam shipped b162 (19 question fixes; Claude kept the material ranking as an order question and fixed 5 ambiguous options). cs converted (01f1e6f), review not started: ~21:16 hit the 5-hour limit again (resets 1:07 AM Dec 5). Left: cs review, vocab, plain. Review chats now told: don't put the answer in the question text. Follow-up after 5b: demo bugs both reviews found
(calc2: c2trig, c2geo, c2alt, c2polar, c2conic; dig: ADC demo shows 4,096 codes as 4,100, CDC stage count).

## Phase 6 — Paywall (needs the wrapper + Apple account)

Research (2026-12-07): `docs/PAYWALL_RESEARCH.md` covers benchmarks, patterns from the best paywalls, and Tolerance-specific ideas.

**Rules:** must be in place the day the App Store build goes live. Never hides or deletes progress: a locked lesson
still shows its stars/done state; anything finished stays reviewable.

**Model** (changed 2026-12-06, redesign round; see `docs/REDESIGN_PLAN.md`)
- First run (b176): Who are you → **pick exactly 3 courses** → nozzle lab → home tour → first lesson. **Unit 1 of
  each picked course is free**; Basics (`sub:'basics'`, Sonnet S1) is always free and doesn't count as a pick. No
  course is free in full (replaces the old "main focus free in full"). `st.picks` is set once; `open176(l)` decides
  (flag off, Basics, unit 1 of a pick, already done, or `st.prem===1`). Built behind `FLAG("paywall")`, still off.
- Placement test is gone from onboarding (b179): everyone starts at lesson 1; each unit has a "Test out" (8
  questions, 7 to pass).
- Field calculator, Test out and the Lab demos inside free lessons: always free.
- Where the paywall appears: (1) a soft, skippable offer right after the first lesson in onboarding (high-intent
  moment; most conversions happen in onboarding); (2) a hard stop when opening unit 2 of any course (or a course not picked);
  (3) Settings → Premium. Never mid-lesson.
- Research note (RevenueCat 2026): hard paywalls convert ~5× better by day 35, but 1-year retention is about equal
  (27% vs 28%) and freemium keeps converting for weeks. Seth's free-course model is a sound middle; measure it.

**Price (decided)** — **$4.99/month, $44.99/year** ($3.75/mo, save 25%), 7-day trial on yearly. Education medians
(Adapty 2026): $12.99/month, $38.42/year. Seth chose $44.99 over the suggested $34.99 for margin. The yearly
option carries a small "Save 25%" tag (or "$3.75/mo") on its side; monthly is listed plainly. App Store prices are
set in App Store Connect; Apple converts them per region, so the copy shows the store's localized price, never a
hard-coded "$".
Seth's "compare it to everyday things" idea works as one line of paywall copy ("about one coffee a month") —
keep it to one, and say it in a way that's true in every region.

**Build**
- [ ] RevenueCat (free under $2.5k/month revenue) + its Capacitor plugin: products, the `premium` entitlement,
      receipt checking (Firebase Spark has no server, RevenueCat is the server).
- [ ] App Store Small Business Program (15% fee instead of 30%) — Seth applies.
- [ ] `prem()` gate checks the entitlement, cached for offline. Purchase flow: no double charge on retry, and on
      reconnect after paying it asks RevenueCat instead of guessing (round-2 §3.2).
- [ ] Paywall screen meets Apple's rules: price and period, auto-renew terms, **Restore Purchases**, Terms + Privacy
      links. Update `terms.html`/`privacy.html` (purchase data, RevenueCat) → lawyer review.
- [ ] Testers' free year: a tester list in Firestore (`cfg/beta`, admin-write) by uid; testers keep their uid by
      signing in with Google/Apple on the web before the move. Granted as a RevenueCat promotional entitlement.
- [ ] Known limit, accepted: lessons ship inside the app, so the gate is client-side; a determined person could
      bypass it. Normal for this kind of app.

## Phase 7 — iOS wrapper (Capacitor) — Apple enrollment approved 2026-12-07

**Status (2026-12-07, later):** first TestFlight upload worked: 1.0.0 (8), run 47887756379. What it took: (1) Apple-silicon
runners (`macos-26`, `macos-15`) had no capacity in the daytime, so `ios.yml` takes a `runner` input and this run used
`macos-15-intel` (Xcode 26.3). (2) A signed archive asks for a development profile, which needs a registered device, and
forcing "Apple Distribution" conflicts with automatic signing, so the archive is built unsigned
(`CODE_SIGNING_ALLOWED=NO`) and the export signs it for the App Store. Run: `gh workflow run ios -f version=1.0.0
-f runner=macos-15-intel` (or the default `macos-26` when it's free). Next: Seth's phone pass on build 8.

**Status (2026-12-07):** Apple approved the account. Not done yet: bundle ID, app record, API key and GitHub secrets.
`gh secret list` is empty, so the last `ios` run (47751533222) compiled for the simulator and skipped the archive and
upload, as designed. App layer done: shell (b219) plus haptics and the daily reminder (b228). Next: Seth does the
App Store Connect setup, then Claude runs `gh workflow run ios -f version=1.0.0` and fixes the first signing run.
That gets build 1 into TestFlight on Seth's phone.

**Status (2026-12-06):** wrapper groundwork on main, built ahead of the Monday slot: Capacitor 9 project in `app/`
(`io.github.toleranceapp`, iPhone only, portrait, b95 icon at 1024 with no alpha, dark launch screen with the icon,
`ITSAppUsesNonExemptEncryption=false`), copy script `tools/build_app.py` (allowlist from index.html's script tags,
never admin pages) and `.github/workflows/ios.yml` (macOS 26 runner, newest Xcode 26, simulator compile always,
archive + TestFlight upload once the four ASC secrets exist). Not run on a Mac yet: the first `ios` run is the real
test. Store text draft: `docs/STORE_LISTING.md`. Next: the app layer (`APP.native`, cleanup, paywall hard-off,
haptics, reminder, bundled fonts/libs, privacy.html app edits).

**Status (2026-12-06, b219):** app shell on main (`APP.native`, paywall hard-off, cleanup list, Google button
hidden, in-app browser, bundled fonts/libs, progress mirror, privacy.html). Haptics + reminder next. Not tried on a
phone.

**v1.0 (fast track):** wrapper, cleanup, haptics, one daily reminder, anonymous only. Native Google + Sign in
with Apple move to v1.1 together with the paywall.

- [ ] **Store assets: follow `docs/APP_STORE_ASSETS.md`** (icon 1024 no-alpha, iPhone-only v1, screenshot sizes
      and order, no prices or "Save 25%" in any image, preview video in v1.1).
- [ ] **Mac build path:** Xcode needs macOS and Seth is on Windows. Recommended: GitHub Actions macOS runner builds
      and uploads to TestFlight (App Store Connect API key in GitHub Secrets, made by Seth). See APP_STORE_ASSETS.md.
- [ ] Capacitor iOS project bundling the web files (no remote URL; Apple prefers bundled, and releases go through
      TestFlight review = built-in staging).
- [ ] **New origin = new device** (progress rule 3): first launch offers "Played before? Sign in or paste your move
      link" using Google sign-in (same uid) or `#import=`.
- [ ] **Sign in with Apple** — required by Apple when an app offers Google sign-in (guideline 4.8).
- [ ] App Check (Phase 3), splash screen, haptics (Phase 8), local notifications (Phase 9), paywall (Phase 6).
- [ ] Launch screen: dark background + the b95 icon (keep the icon), hides as soon as the app is ready (cap 2 s).
- [ ] App Store pieces: privacy nutrition labels matching `privacy.html`, age rating, screenshots, review notes
      (explain offline lessons, haptics, notifications, so it passes "minimum functionality" 4.2), account deletion
      (done in b136).
- [ ] TestFlight to Seth, then to testers.

**From the code audit (2026-12-04)** — things that break or get rejected inside the wrapper. The audit found the
web app healthy (`check.py all` 344 lessons / 0 issues, no console errors, rules tight); the layer mess is a
maintenance cost, not a review risk, so cleanup waits until after launch and the progress-safety test.
- [ ] **Native Google sign-in.** `v66.js` uses `signInWithPopup` / `signInWithRedirect`; Google blocks OAuth in
      embedded web views. Use a native sign-in plugin (Google + Apple) and pass the credential to Firebase, keeping
      `linkWith…` so an anonymous uid upgrades in place (progress rule 3).
- [ ] **A wrapper flag** (e.g. `APP.native`, set by Capacitor) that hides web-only UI in the app:
      Home Screen guide (~50 "Home Screen" strings), "opens in Safari/Chrome" text, claude.ai host code
      (`index.html:3963`, `:4110`), and the `version.json` reload (harmless when bundled, but dead).
- [ ] **No "beta" in the store build** (guideline 2.2): "Welcome to the beta", "Beta feedback", the tester-type
      sheet, "Beta · bNN" in What's new (`index.html:2424–2522`). Keep feedback, renamed ("Report a problem").
- [x] **Remove the price survey**: done in b184 (2026-12-06, `v184.js`); old answers stay in `st.pq`.
- [ ] **Strip admin unlocks** from the store build (guideline 2.3.1 hidden features): `#fixes` / "Test recent fixes"
      (`v48.js`, `v49.js`) and any other hash or tap shortcut. Admin tools stay on the website build only.
- [ ] **Copy step for the bundle:** only app files go into the Capacitor `www/` (index.html, v*.js, phys/, fbsdk.js,
      fbnet.js, boot*.js, icons, manifest, legal pages, bundled fonts/libs). Never `stats.html`, `flags.html`,
      `check.html`, `codex/`, `content-export/`, `design/`, `tools/`, `docs/`, `firestore-rules.txt`.
- [ ] Startup check on a real older iPhone: boot is ~1 s on a fast CPU, 3.6 s at 4× CPU throttle with one 1.9 s
      main-thread freeze during `build()`. If it feels slow, the launch screen covers it; optimise only if needed.

## Phase 8 — Haptics

**Status (2026-12-06, b228):** in the app (v228.js) with a Settings toggle; checked with a fake Capacitor only, the
feel is untried on a phone. The haptics lab sheet stays deferred.

Taptic Engine via `@capacitor/haptics` (iPhone Safari has no web vibration API, so real haptics need the wrapper).
Calm and precise, like good tools: detents and clicks, not buzzing.

| Moment | Feel |
|---|---|
| Correct answer | one crisp light tap (a detent clicking in) |
| Wrong answer | soft double tap, never an error buzz |
| Demo slider passing a grid line / snapping to a value | selection ticks, like a ratchet or a caliper wheel |
| Calculator key | very light tap |
| Lesson finished | success pattern |
| Streak day done | one medium tap |
| Continue blocked after wrong answer (today `navigator.vibrate`) | soft tap |

- [ ] Settings toggle (on by default), respects iOS "System Haptics" off.
- [ ] **Testing with Seth:** a "Haptics lab" sheet (admin only, Settings) in the TestFlight build: each pattern with a
      Try button and 👍/👎 + note, sent to `fb/`. Seth rates them on his phone; Claude tunes from the ratings.

## Phase 9 — Notifications

**Status (2026-12-06, b228):** v1.0 subset in the app (one daily local reminder, pre-screen, Settings on/off and time).
Scheduling checked with a fake Capacitor only; delivery and tap-to-open are untried on a phone.

Local notifications (`@capacitor/local-notifications`), scheduled on the phone: no server needed (Spark has none).

- [ ] Ask permission after the first finished lesson, with a short pre-screen ("Want a daily reminder?"), never on
      first launch.
- [ ] One reminder a day at the time the user usually practices (learned from their history, default 7 pm),
      skipped if they already practiced. Quiet hours. Content is calm and specific: the streak count, the next lesson
      by name, mistakes due for review.
- [ ] **Back-off:** reminders ignored 3 days → every other day; ignored 7 days → one last message ("These reminders
      don't seem to help, so we'll pause them. Turn them back on anytime in Settings.") and stop.
- [ ] **Legal note:** the idea (stop and say so when reminders are ignored) isn't protectable; Duolingo's exact
      wording, the owl and its guilt-trip voice are theirs. Write our own words in our own calm voice and it's fine.
      (Not legal advice; mention it in the lawyer review.)
- [ ] Notification taps open the named lesson, after checking it still exists.
- [ ] Settings: on/off, time, which kinds.

## Phase 10 — Launch

- [ ] Full 40-device matrix green; progress-safety test green; Seth's phone pass on TestFlight.
- [ ] Testers' free year granted; move screen ready on the website (per the website decision).
- [ ] Privacy/terms lawyer review done; App Store review submitted with notes.
- [ ] Day-one watch: error reports (`fb/` auto errors), Firebase usage, RevenueCat dashboard.

---

## Order and what's blocked on what

1. Phase 0 (workflow) → 2. Phase 1 (matrix) → 3. Phase 2 (quick fixes) → 4. Phase 3 (security, web parts) →
5. Phase 4 (research + mockups; Seth picks) → 6. Phase 5 (redesign); Phase 5b (Codex cards) runs alongside 1–6 → 7. Phases 7, 6, 8, 9 once Apple approves →
8. Phase 10. Dates: see "Fast track" above (v1.0 submit by Dec 11, v1.1 with the paywall live ~Jan 12).

**Seth's to-do list**
- ~~Enroll in the Apple Developer Program~~ enrolled 2026-12-06, approved 2026-12-07. Done 2026-12-07: bundle ID,
  app record, API key + the four GitHub secrets, TestFlight installed, Paid Apps agreement signed (Processing), bank
  (Processing), W-9 (Active). EU trader status (DSA) left unanswered on purpose. Support email tolerance.app.help@gmail.com (on about/privacy/terms). Left: EU decision,
  store text approval. Was: bundle ID, app record, API key → GitHub secrets, Paid Apps agreement (see "Fast track").
- Settle the App Store name before the App Store Connect record.
- Create the `tolerance-staging` GitHub org and the `tolerance-staging` Firebase project (Claude gives exact steps). Deferred until after launch (2026-12-06).
- Send 3–5 loved / 2 hated app screens (Mobbin or your phone).
- Decide the website plan.
- Later: RevenueCat account, App Store Connect products, Small Business Program, lawyer review.

## Not doing (from the round-2 doc)

RTK and UI UX Pro Max plugins (RTK's savings unproven at the session level; UI UX Pro Max optional during Phase 4
only if it helps), Manus, Motion.dev/BKlit/Kokonut (React libraries; Tolerance isn't React), email-code signup
(no email signup), IP bans as a defense.
