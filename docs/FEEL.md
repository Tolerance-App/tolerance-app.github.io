# Feel: how to judge motion and haptics (2026-12-06)

Seth's ask: "how menus close, how the home scroll feels, sliders with very minor haptics, all the little things. How to check
and make sure they are good." Answer: a measured check (`python tools/feel.py`) against the targets below, then a phone.
The tool catches the objective failures (slow response, dropped frames, wrong durations, layout animation, haptic
spam, reduced-motion leaks). It cannot judge taste; the targets are where taste stops being arguable.

Sources read in this round: the two web.dev pages below (fetched by search). The Apple, Material and RAIL numbers are from
the guideline pages as I know them and were **not re-fetched tonight**; re-check a number before quoting it outside this repo.
- Interaction to Next Paint, good <= 200 ms, poor > 500 ms (75th percentile in the field): https://web.dev/articles/inp
- Long task = any task over 50 ms; break work up: https://web.dev/articles/optimize-inp
- Apple HIG, Playing haptics (use haptics sparingly, tie them to a visible event, never the only feedback; respect the
  system setting): https://developer.apple.com/design/human-interface-guidelines/playing-haptics
- Apple HIG, Motion (brief, precise, optional; support Reduce Motion): https://developer.apple.com/design/human-interface-guidelines/motion
- Material 3 motion, easing and duration (small 100-250 ms, large 250-500 ms, exits shorter than enters, emphasized
  decelerate in / accelerate out): https://m3.material.io/styles/motion/easing-and-duration
- RAIL (respond < 100 ms, frames in 16 ms): https://web.dev/articles/rail
- Chrome DevTools Protocol Tracing / Performance / `Emulation.setCPUThrottlingRate`, Playwright CDP sessions:
  https://chromedevtools.github.io/devtools-protocol/ , https://playwright.dev/docs/api/class-cdpsession
- Web Vibration API (Android Chrome and Firefox only; no iOS Safari): https://developer.mozilla.org/docs/Web/API/Vibration_API
- Reduced motion: https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion

## What makes it feel good, and how it is measured
| Quality | What people feel | How we measure | Target |
|---|---|---|---|
| Response | "it heard me" | click/pointerdown timestamp to the next paint (`FEEL.inp`, rAF + message-channel proxy) | first visible response <= 100 ms (WARN above), <= 200 ms hard (FAIL) |
| Smoothness | no stutter in moves and flings | gaps between rAF callbacks during the interaction | < 6 % of frames over 20 ms; no frame over 100 ms |
| Main thread | no freezing after a tap | `longtask` observer (> 50 ms) | none ideal; WARN on any, FAIL > 100 ms |
| Stability | nothing jumps | `layout-shift` observer | <= 0.05 per interaction |
| Duration | quick but readable | `document.getAnimations()` timing | 80-500 ms for UI moves (small 100-250, sheets and screens <= 500); WARN outside |
| Easing | natural: fast start, soft landing | animation easing string | tokens `--sp`, `--sp-snap`, `--sp-soft` (docs/MOTION_PLAN.md); `linear()` springs good; bare `linear` only for timers and loops |
| Cheap properties | no layout thrash | keyframe property names | transform and opacity only; WARN on width, height, top, left, margin, padding, font-size, `all` |
| Close <= open | menus never feel stuck | open vs close durations | close <= 300 ms and never longer than open |
| Haptic: tap | a crisp confirmation | `navigator.vibrate` stub log | one event per action, total <= ~40 ms; wrong answer may double-tap (<= 12 ms pulses, 60+ ms gap) |
| Haptic: slider | texture, not buzz | same log, during a drag | 3-12 ms per tick, >= 55 ms between ticks (<= ~12 per s), one tick per step change, silent when still |
| Haptic: never | nothing during scroll/fling; nothing with Reduce Motion or the Settings haptics toggle off | log under those conditions | zero calls |
| Reduce motion | calm for those who need it | run with `--reduced` | no finite animation > 20 ms, no vibrate |

Physical rules of thumb: a tap should also respond visually in the same frame (press scale instant, release on spring);
sound is not used; haptics land when the visual lands (about 45 % of a spring's duration), not when it starts; a haptic
is never the only signal; the Taptic Engine in the wrapper does the real feel (iOS web has no vibrate), the web `vibrate`
path is for Android Chrome and for this test.

## What the tool cannot tell you (phone checklist)
- Real GPU/compositor jank on an old iPhone. Run `--cpu 4` as a proxy, then flick Learn and Home on a real phone.
- Whether a tick feels like detent texture or a buzz. Drag the slider slowly and fast; ticks should vanish when still.
- Whether a sheet "sticks" when you flick it closed (the velocity path is a drag; the tool drags at a fixed speed).
- Anything on Safari: iOS rubber-band scroll, address-bar collapse, 120 Hz ProMotion timing.

## Running it
`python tools/feel.py` (390 px, 1x CPU), `--cpu 4`, `--reduced`, `--only sheet,slider`. JSON log: `tools/out/feel.json`.
Exit 1 on any FAIL. Add a scenario by calling `measure(name, kind, fn)` in `tools/feel.py`.

## Findings log
(Filled in below with the first run; see the build note in docs/REFERENCE.md.)

### First run (b242, headless Chrome, mock Firebase; phone not tried)
- **Clean at 1x:** sheet open 440 ms spring and close 280 ms (drag close 222 ms, close < open), tab and card taps paint in
  < 20 ms, Learn and Explore flings 0 frames over 20 ms, wrong answer = one `[12,60,12]` vibrate (24 ms buzzing), reduced
  motion run: zero animations, zero vibrates, zero FAIL.
- **Slider haptics (new, b242):** ticks of 5 ms, >= 60 ms apart, about 40 per full back-and-forth sweep of a demo slider
  (cantilever, mohr, rc, lift), none with `st.haptics=false` or reduced motion.
- **Open findings (not fixed here):**
  1. First return to Learn from Lab stalls one frame for ~200 ms (1x, repeatable; later returns are fine). No script is
     attributed (long-animation-frame shows render start at +229 ms), so it looks like first paint/raster of the path,
     not JS. Needs a trace on a phone. Gone at `--cpu 4` in the same run, so it may be headless-only.
  2. Coach spotlight (`.co176 .hole`, `.bub`) animates `top/left/width/height` (layout) and shifts layout by ~0.01. This is
     MOTION_PLAN Phase 2 item 4, not done yet.
  3. The `lift` demo costs ~30 ms of JS per slider input at `--cpu 4` (~8 ms real): 100 of 317 frames over 20 ms. Demo
     drawing code, left to the demo worker.
  4. At `--cpu 4` a tab tap into Learn spends ~106 ms in its onclick (`learn()` build 104 ms): paint at 136 ms is over the
     100 ms target, under 200.
