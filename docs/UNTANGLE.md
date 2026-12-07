# Untangle audit (2026-12-06, at b233; fixes shipped in b238)

Short answer: the app is **messy in structure but not slow or leaking**. Memory levels off, no listeners pile up, no
wrapper is failing silently, and the Learn screen redraws in tens of milliseconds. The real problems are in the
process around it: CI never finished, 242 script files load at boot, and ~38 branches and 29 worktrees have piled up.

Numbers below were measured headless in Chrome at 390 px on this PC with a 4× slower CPU, mock Firebase
(`python tools/perf.py`). They are not real-phone numbers.

## Shipped in b238
1. **Learn drew every path connector twice** (`learn()` draws, v18's `buPath()` reorders the units and draws again).
   The first drawing is now skipped. Connector SVG is byte-identical on 4 course/direction combinations;
   `learn()` median 55 → 37–45 ms. If `buPath` throws, the connectors are still drawn.
2. **CI split into 5 parallel jobs** (lessons, progress, cards, devices, break-it). See (d).
3. `tools/perf.py`: repeatable boot / timers / observers / listeners / memory probe.

## (a) Wrap chains
Full list: `docs/CODEMAP.md`. Wrapped 5+ times: `build` ×25, `settings` ×19, `learn` ×16, `showQ` ×13, `feedback` ×10,
`finishSession` ×8, `home` ×8, `toolsBody`, `bare`, `cardScreen`, `practice`, `svDraw` ×6, `shell`, `kbKey`,
`eqRender25`, `labOpen`, `labRender` ×5. About 190 wrappers are guarded by `try{…}` and 165 are bare; there are
~1,450 empty `catch` blocks.

- **Depth itself costs nothing measurable.** The cost is for readers: to know what `learn()` does you read 16 files.
- **Silent failures:** none found. No wrapper saves a name that doesn't exist, and every saved original is used. A
  debugger set to stop on *every* thrown error (boot, 11 screens, 20 lessons) saw only two, both expected: the
  equation parser rejecting a string (`prim`) and `guard182` skipping a cross-origin stylesheet.
  The empty catches still mean a future break would be invisible (follow-up 4).
- **Fully replaced (dead) code**, left in place per Seth's limit:
  - `pqAsk` (index v22, v32, v167): v184 replaces it with an empty function.
  - `lock25` (index): replaced by v38. `nav`: replaced by v64, then v174.
  - `hsAsk`, `hsDue`, `hsSheet`, `tfSheet48`, `upTap56`, `upFetch56`, `tap49`, `g66Go`, `g66Sheet`, `fbSkip`,
    `sri137`: v219 replaces them.
  - `gWire`, `gZoom`, `gSync`, `drawGraph`: v57 replaces them. `mark67`, `scan67`, `show67`: v89 / v96.
  - `svSet` (v59 → v62), `svOpen` (v55 → v58), `wlBeam`, `wlDemoDraw` (v69), `dailyPick` (v164).
  - These were found by a static scan for reassignments that don't save the original. Check each before deleting:
    some later layers wrap the replacement again.

## (b) Runtime cost
| | Measured |
|---|---|
| Boot to DOMContentLoaded (warm, local files) | ~1.1–1.2 s; first cold compile ~4 s |
| Network at boot | 250 requests; 242 app scripts ≈ 3.5 MB plus `index.html` 1.6 MB (uncompressed) |
| Boot hot spots (self time) | `eqParse25` 29 ms, `guard182` 18 ms, `v96` 17 ms, `kit.js strip` 16 ms. No single hot spot |
| `home()` / `learn()` redraw | ~5–30 ms / ~40–120 ms (mostly browser layout) |
| `<style>` elements | 64 (cost is at boot only) |
| `MutationObserver`s | 5 live (body ×2, body subtree v67, html subtree v164, one more at index); idle: 4 calls in 5 s |
| `setInterval`s | 4: 300 ms (tools sheet watcher, index v22), 400 ms (graph canvas watcher, v61), 4 s (friends, fbnet), 60 s |
| Listeners | flat: 118 JS listeners from lesson 5 to lesson 20. v199 re-adds 7 per Learn visit but aborts the old ones |
| Memory | 14 → 26 MB over the first 20 lessons, then flat for 60 more. DOM nodes flat. **No leak** |

- **The 300/400 ms intervals** run on every screen to watch for something that exists on one. Each tick is one
  lookup, so the gain is small. A later layer can't clear them (it has no id); fixing means editing old layers.
- **`resize` redraws all connectors** (index v22). iOS Safari fires `resize` while its toolbar collapses, so this
  can run during a scroll. Not measured on a phone.
- **Passive listeners:** nothing to gain. The non-passive touch listeners call `preventDefault` on purpose.

## (c) Modern JS/CSS worth taking
| Idea | Worth it? | Risk |
|---|---|---|
| One bundled, minified file built from the layers (esbuild), layers stay the source | **Yes, biggest win**: 250 requests → ~3, faster first open and offline install | Medium: top-level `const` order, `sw.js` list, `sanity.py`, ship tools |
| `<link rel=preconnect>` / lazy-load course content per subject | Later, with bundling | Medium |
| `content-visibility:auto` on path units | No for now: `drawLinks` measures nodes, skipped units would measure as 0 | High |
| `contain:content` on demo panels and sheets | Small gain, per component | Low–medium |
| rAF batching | Already used where it matters (v164, v199, fit29) | — |
| `AbortController` for listeners | Already used (v199); use it for any new per-screen global listener | Low |
| `structuredClone` | No: the `JSON` round-trips are for saved data, where dropping functions is wanted | — |
| ES modules | No: every layer relies on shared globals | High |

## (d) Repo hygiene
**CI was not working.** The single job took over 35 min and `cancel-in-progress` cancelled it on every new push:
the last 14 runs on `main` before b233 all show "cancelled". The b232 run had already failed two steps before that:
- Reveal cards: `elec-power-1#c0`, "Wh" spills out of its symbol box (Linux fonts).
- Device matrix: `ReferenceError: field is not defined` on the `field` screen, and `reading 'qs'` of null on
  home-resume / card-demo / q-wrong / result. The matrix passes locally at b238 (Chromium only), so recheck in CI.
- Break-it was cancelled partway with problems already listed (WebKit fill answers 16, on-device save 2).

With parallel jobs the run should take about as long as its slowest part (~10 min). Unverified until it runs.

**Tools duplication:** `check.py`, `devices.py`, `progress_test.py`, `breakit.py`, `playtest.py`, `ui_judge.py`,
`storeshots.py`, `perf.py` each find a port, start `serve.py`, launch a browser and wait for boot. A shared
`tools/harness.py` would remove that; low priority, low risk. `check.py` also assumes Playwright's own Chromium and
falls back to installed Chrome.

**Git storage:** ~3,100 loose objects (263 MiB) against 7 MiB packed. `git gc` would shrink it (run when no other
session is working).

**Local `main`** (main checkout) is far behind `origin/main`, holds 10 uncommitted files from another session and one
commit (`0ca28d6`) that is an older copy of b184. Nothing was touched.

### Deletion proposals (Seth deletes; nothing was deleted)
`git cherry origin/main <branch>` shows **no unique commits**, so these are fully in `main`:

- Branches: `app-layer`*, `cards-aero`, `cards-ctrl`, `claude/cards-calc-87f02b`, `claude/cards-math-b-5f9cf9`,
  `claude/cards-phys-c0cb34`, `claude/cards-rest-1e26ea`, `claude/first-units-cce736`,
  `claude/lessons-and-cards-107396`, `claude/mom-course-build`, `claude/multi-device-security-testing-f1024d`,
  `claude/opus-sonnet-plan-4bd9d8`, `claude/statics-eq`, `fill-mech`, `gears-easy`, `launch-port`, `motion-spring`*,
  `phys-p1a`*, `scroll-day`*, `ship-165`, `ship-cs`, `statics-fm`, `ui-judge`
  (*its worktree has uncommitted files, or it may be in use: look first.)
- Clean worktrees of those branches (remove the worktree before the branch): `..\tol-fill`, `..\tol-gears`,
  `..\tol-launch`, `..\tol-ship-165`, `..\tol-ship-cs`, `..\tol-statics`, and under `.claude\worktrees\`:
  `cards-calc-87f02b`, `cards-math-b-5f9cf9`, `cards-phys-c0cb34`, `cards-rest-1e26ea`, `first-units-cce736`,
  `lessons-and-cards-107396`, `multi-device-security-testing-f1024d`, `opus-sonnet-plan-4bd9d8`,
  `statics-units-c20007`
- **Uncommitted files, look before removing:** `motion` (7), `..\tol-scroll` (7), `mom-course-8faff9` (2),
  `..\tol-phys` (1), a scratchpad worktree under `Temp\claude\s\248446917834` (1).
- Have commits not in `main`, check first: `claude/fleet-tool-polish-7297ae`, `claude/mom-course-8faff9`,
  `claude/statics-units-c20007`, `claude/statics-vm-b222-draft`, `first-units-b207-backup`,
  `first-units-b212-backup`, `gears-g2-backup`, `launch-p0-3` (ported to main as b164).
- 19 `origin/codex-*` branches: their content ships through `tools/ship_codex.py`, so commits never match `main`.
  Delete only after confirming each course shipped.

**Branch order:** `main` is linear and deploys; that is right for a one-person app. What is missing is cleanup after
a ship, and a CI result before the next push lands.

## (e) Follow-ups, ranked
1. Watch the first parallel CI run and fix the card spill and the device-matrix / break-it failures above.
2. Bundle the layers at ship time (one file, minified). Biggest speed gain for testers on phones.
3. Delete the merged branches and worktrees listed above; `git gc`.
4. Make swallowed errors visible: report them once through the existing `error` handler (v135/v164) in test mode,
   so a broken wrapper fails a check.
5. Before the App Store build: collapse the most-wrapped chains (`learn`, `settings`, `build`, `showQ`) into one
   module each, one at a time with before/after screenshots. Needs Seth's OK (outside tonight's limit).
6. Redraw connectors on `resize` only when the width changes.
7. Shared `tools/harness.py`.
