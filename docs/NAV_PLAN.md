# Navigation round: tab bar, top bar, "You" sheet

**Status:** Seth picked **A, Glass island** (2026-12-07). N1 built by Opus as b254, behind `FLAG("nav2")` (off).
N2 built as b255, N3 as b256 (all still behind the flag).
Next: Seth tries nav2 on his phone (Rollout). Mockups in `design/nav/` (`nav_options.png`, taken on b184 with 3 tabs before b252 made Practice a
tab again; `nav2_built.png` is the real b254 on 4 places). **Since b252 there are 4 places: the island holds
Learn | Practice | Lab and Field calc is the round button.** The Today card is retired (b252), so ignore its rows below.

## Research summary (high level)
What has to live somewhere in Tolerance today:

| Where now | Items |
|---|---|
| Bottom tab bar (`nav()`, v174) | Field calc, Learn, Lab |
| Top bar (`.topbar`) | Course switcher, streak, XP, Settings gear, feedback flag |
| Day card (`#day174`) | Week strip, goal, Practice, Friends, Section |
| Unit banner | Test out, Guide |
| Lesson screen | Quit, progress, Tools (calculator, equations), flag. No tab bar (correct, keep). |
| Floating | `#fab` jump-to-current |

Patterns looked at, and what other apps do:

| Pattern | Who uses it | Fit for us |
|---|---|---|
| Fixed bottom tab bar, 3–5 tabs | Duolingo (fixed bar, 2026 refresh changed only headers), Speak (Course + Practice tabs, swipe between them), Coursera (cut 5→4) | Safe; what we have. Top bar is the cluttered part, not the tab bar. |
| Floating glass tab bar that shrinks on scroll, with search split out as its own round button | iOS 26 system apps (Music, Photos, App Store); `tabBarMinimizeBehavior`, `Tab(role:.search)`. Apple says use `onScrollUp` when content is bottom-aligned, like our bottom-up path. | **Best fit.** Field calc *is* our search (every equation, searchable). Native look for the App Store build; matches the Liquid Glass icon direction. |
| Bottom-bar accessory / mini player | Music, Podcasts | Our "jump to current lesson" `#fab` becomes "Continue: <lesson>" in the shrunk bar. |
| Avatar/profile menu in the header | Google apps, Duolingo profile tab | Moves Settings, XP, stats, feedback, What's new out of the top bar. |
| Persistent bottom sheet (Maps style) | Apple/Google Maps, Find My | Creative, but a sheet over the path fights the day card and the lesson Tools sheet. |
| Swipe pages with a top segmented row | Speak (Home ↔ Practice), Snapchat | Clashes with demo sliders, horizontal drags in labs, and the iOS back-swipe. |
| Hamburger / side drawer | Older apps, websites | No. NN/g measured ~20% worse discoverability for hidden nav (websites); reported app A/Bs (zeebox, Redbooth, Spotify) moved *away* from hamburgers. It would hide Lab and Field calc, our differentiators. |
| FAB that fans out (radial) | Some note apps | Hidden and gimmicky; not "calm". |
| Command palette / pull-down search | Raycast-style, iOS Spotlight | Nice later inside Field calc; not primary nav. |

Sources: NN/g hidden navigation; TechCrunch tab-bar A/B; Apple `tabBarMinimizeBehavior` docs; Duolingo blog (core tabs
2026, home screen 2022); Speak help (home revamp Dec 2025). Vendor blogs and anecdotes, not controlled app studies.

## Options (mockups in `design/nav/`)
- **A, Glass island (recommended).** Floating glass pill `Learn | Lab` bottom-left, a round glass **Field calc** button
  bottom-right (Apple's search-tab spot). Scrolled away from today's lesson it shrinks to: Learn dot, a
  "Continue: <lesson>" pill, calc dot (replaces `#fab`). Top bar: course, streak, avatar. Avatar opens the **You** sheet.
- **B, Bottom sheet.** No tabs. A peek sheet: "Solve an equation…" field plus chips (Lab, Practice, Friends, Guide).
  Pull up for more. Most creative; heaviest change; sheet-on-sheet risk.
- **C, Classic + You.** Keep today's fixed bar, add a 4th **You** tab; drop XP and gear from the top bar. Lowest risk,
  least new.
- **D, Swipe pages.** Top segmented `Field calc · Learn · Lab`, swipe between them, no bottom bar. Not recommended
  (gesture clashes).

Why A: 3 destinations don't need hiding, so keep them visible (discoverability), but let them get out of the way of the
path (calm). Field calc gets a distinct, thumb-reachable spot. One pattern also cleans up the top bar and the floating
jump button.

## Build plan for A
Ground rules: CLAUDE.md, `new-build` skill, progress rules. Each build = next free `vNN.js` **on `main` at build time**
(another branch, `worktree-agent-a14d00fb59ad9ff26`, already has b249–b251; check `ls v*.js` and `git log origin/main`
first, never reuse a number). Never edit old layers. Everything new sits behind `FLAG("nav2")` until Seth says go:
testers see today's bar; Seth turns it on via `sessionStorage.tol_flag="nav2"` or `CFG142.beta.nav2`.

### N1 (Opus): floating bar shell, minimize, continue pill. DONE b254 (see REFERENCE → Floating tab bar)
Files: new layer. Wraps `nav()` (v174 `v174.js:73`), reads `day174`'s IntersectionObserver on `#curnode`.
1. When `FLAG("nav2")` and width < 960 px: `nav()` returns the island markup instead of the full-width bar.
   Same `data-tab` keys and `on(k)` rules as v174 (Learn covers sections/guide/practice; Lab covers labdemo/explore;
   Field calc button is "on" for `field`). Keep `aria-current`, button labels ("Field calculator"), 44 px targets.
   ≥ 960 px keeps the v174 left sidebar unchanged.
2. Glass: `backdrop-filter: blur(18px) saturate(1.6)` on `color-mix(--s1 62%)`; solid `--s1` under
   `@supports not (backdrop-filter…)` and `@media (prefers-reduced-transparency: reduce)`. Light theme variant.
3. Position: `bottom: calc(14px + env(safe-area-inset-bottom))`. Update `body.has-nav #app` bottom padding so the last
   path node and unit banner clear the island (measure; about 96 px + inset).
4. Minimize: **not by scroll direction** (the path is bottom-up by default, `BU()`). Shrink when `#curnode` is off
   screen, expand when it is visible, using the same observer as the day card. 250 ms spring (transform/opacity only).
   Only on `learn`; other views always show the full island.
5. Continue pill (shrunk state): "Continue · <next lesson title>", tap = the `#fab` action (scroll to `#curnode`).
   Hide `#fab` when nav2 is on.
6. Hide the island when an input has focus on mobile (Field calc search, keyboard up) and in every lesson/demo
   full-screen view (as today).
7. Verify: 2× shots at 390 px of learn (fresh, mid-course, shrunk, pathDown), field, lab, light theme; `devices.py`;
   `check.py eval` that `field()`/`lab()`/`learn()`/`practice()` set the right `on` state; scroll test that the
   pill appears and its tap lands on `#curnode`; the iOS wrapper build in `app/` still shows the island above the home
   indicator.

### N2 (Sonnet): top bar and the You sheet
1. With nav2 on, the top bar shows: course switcher, streak, avatar (initial or Google photo, blue gradient). XP and
   the gear leave the top bar (b252 made XP open `streakSheet`; the flame keeps doing that). Keep the feedback flag in the top bar while `st` is a tester (beta); it moves into the
   You sheet only when Seth says launch.
2. Avatar opens `sheet()` "You": name/nickname, total XP and level, streak with best, Stats, Friends
   (`friendsSheet`), What's new (NEWS), Send feedback (`fbSheet`), Sign in / account, Settings (`settings()`).
   Reuse existing functions; no new screens.
3. Verify: shots of the top bar and the sheet (dark and light); every row opens what it says (`check.py eval`).

### N3 (Sonnet): polish and tours
1. Tab icons: Track D2 sizing (calc not cramped, beaker a bit bigger) applies to the island.
2. v178 tours/dots: point the "unvisited" dot at the island buttons and the avatar.
3. NEWS entry: "A lighter tab bar: Learn and Lab float at the bottom, Field calc has its own button, and your profile
   lives behind your avatar."
4. Docs: REFERENCE "Design decisions" entry; this file's Status line; FLAGS_PLAN Track D2/D6 notes.

### Rollout (Seth)
Seth tries nav2 on his phone (web and Home Screen app). If good, flip `CFG142.nav2=true` (or default it on in a build).
The old bar stays as the fallback path behind the flag for one release, then can stay as dead code.

## If Seth picks another option
- **C:** N1 shrinks to "add a You tab to `nav()`"; N2 as above minus the avatar; skip N3's island parts. Sonnet can do all.
- **B:** needs its own mockup round for the pulled-up sheet; Opus builds the sheet (gesture conflicts with `sheetDrag`
  and the day card).
