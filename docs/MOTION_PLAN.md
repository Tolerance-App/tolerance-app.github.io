# Motion plan: one spring, stagger, the small stuff (2026-12-06)

Source: `C:\Users\sethi\Downloads\premium-ui-motion-for-claude.md` (Gamitofx reel: spring k 170 / c 21, stagger
i × 70 ms, 5 % overshoot, motion blur, landing sound). Goal: the same screens with better timing. Nothing new is
animated unless it's a first appearance. The calm rule still holds (design/taste/rules.md: "less motion and haptics
than Duolingo").

**Status:** Phase 1 (b234) ✅ built by Opus. Phase 2 (Sonnet) not started; the prompt is at the bottom.

## What the numbers really do
`python tools/spring.py` turns stiffness and damping into a CSS `linear()` curve (mass 1, starting at rest).

| Token | k / c | Damping ratio | Overshoot | Duration (within 0.5 %) | Use |
|---|---|---|---|---|---|
| `--sp` | 170 / 21 | 0.81 | 1.4 % | 0.55 s (looks settled by ~0.3 s) | screens, Home, Today card, results |
| `--sp-snap` | 300 / 25 | 0.72 | 3.8 % | 0.41 s | things that happen many times a lesson: card slide, answer footer, toasts, bubble, presses |
| `--sp-soft` | 140 / 21 | 0.89 | 0.2 % | 0.44 s | sheets (large movement) |

- **The doc's "5 % overshoot" doesn't match its own spring.** 170/21 overshoots 1.4 %; 5 % would need damping ≈ 18.
  We keep the reel's 170/21: on an 8–24 px move the overshoot is under a pixel, which fits the calm rule.
- **Sheets use soft on purpose.** At 170/21 a sheet travelling ~800 px would overshoot ~11 px and show a gap
  under it. Soft overshoots ~2 px.
- Browsers without `linear()` (iOS < 17.2, Chrome < 113) fall back to today's curve `cubic-bezier(.2,.8,.2,1)` and
  today's durations, so they look exactly as before.
- Each token has a duration variable (`--sp-t`, `--sp-snap-t`, `--sp-soft-t`). Always use the pair together: a
  `linear()` spring stretched to another duration is no longer the same spring.

## Audit (before b234)
- Easing: `cubic-bezier(.2,.8,.2,1)` ×13, plain `ease` ×35, `ease-out` ×9, five one-off overshoot curves,
  `linear` ×4 (shake, hold-fill, spinner, caret), `ease-in-out` ×3 (looping pulses). Durations ran from .08 s to .7 s
  in about 20 different values.
- Reduced motion: the global kill switch (index.html, `*{animation:none!important;transition:none!important}`) covers
  all CSS motion. JS motion has to check `reduced()` itself.
- Layout animated: progress bars and meters (`width`; the bars are redrawn every screen, so they never actually
  animate), welcome dots (`width`), v71 verdict (`max-height`, `margin`), coach spotlight (`transition:all` moving
  `top/left/width/height`), toggle and row `background`.
- Stagger existed only on results (50 ms, no cap), the placement reveal and the welcome lines.
- JS motion that ignores reduced motion: `shake98` (v98) and the Pick-3 over-limit shake (v176).

## Phase 1: b234 (done)
Before → after, one line each:

- Screen entry (`.screen` rise): .28 s (.2,.8,.2,1) → spring 170/21, .55 s
- Lesson card and question slide (`dir171f/b`), onboarding step slide: .24 s → snap 300/25, .41 s
- Answer footer (`up`, `in98`): .25 s → snap, .41 s
- Sheet open (`.scrim.in .sheet`): .28 s → soft 140/21, .44 s. **Close unchanged** (.28 s ease-out, or 120–240 ms
  from flick speed), so the close is never slower than the open. Drag snap-back now uses the soft spring.
- Toast entry: .25 s → snap. Definition bubble: .16 s → snap. Home chip roll: .45 s → snap.
- Today card drop: .42 s (.2,1.25,.35,1) → spring 170/21, .55 s. Pill: .3 s (.2,1.2,.35,1) → snap.
- Results medal `pop` .5 s (.2,1.4,.4,1) and streak `hbpop` .6 s (.2,1.6,.4,1): bouncy curves → snap.
- Results tiles and lines: stagger 50 ms uncapped → `stag234` (70 ms, capped at 7), spring 170/21.
- Presses (`.btn`, `.node`, `.opt`): down was .08 s → instant; back was .08 s → snap spring. Rows and chips (v172
  list) keep their .15 s press-in, because an instant scale flickers rows while a list scrolls, and release on snap.

**Not animated, and why**
- **Motion blur: none.** The app is text-heavy, the doc says never blur text being read, and `filter` on a large
  element is a full repaint on older iPhones. The only candidate (sheet fly-in) carries text.
- **Sound: none.** iPhone web pages can't tell if the phone is on silent, and the doc's own rule is "if you can't do
  sound correctly, do nothing". The calm rule agrees.
- **Haptics: no change here.** `hap171` already fires on answers and skips under reduced motion. The full pattern set
  (lesson done, streak, slider ticks) is LAUNCH_PLAN Phase 8, which needs the Capacitor wrapper. Rule for Phase 8:
  fire the "landed" haptic when the spring lands (≈ 45 % of the duration: ~180 ms for snap), not when it starts.
- Ambient loops (start-label bob, coach pulse, welcome tap pulse): `ease-in-out` is right for a loop.
- Hold-to-confirm fill, spinner, caret: `linear` is right for a timer.
- Confetti, placement reveal, welcome line timings: deliberate one-off choreography.
- Learn path nodes: no entry stagger. The path is long, re-rendered often and scrolled to the current node.
- Settings: no stagger. It re-renders on every toggle, and it's a tool screen.

## Phase 2: Sonnet (one build, next free number)
1. **Stagger on first appearance** with `stag234(elements, key)` (key = a fixed string per screen, so it runs once per
   app run). Targets:
   - Onboarding choice lists (v173/v176: courses, Pick-3 `.o173`, main focus, daily goal, "Your plan" lines).
   - Today card contents (`.dc174` direct children, then the 3 `.db174` buttons) the first time it opens.
   - Course/lesson list screens built from `.subtile` / `.subrow` (find them via docs/CODEMAP.md).
   - Friends list rows.
   Not on: the learn path, settings, sheets, anything re-rendered by a tap, or a primary button the user is waiting
   on (the main Continue/Start button appears with the screen, never late).
2. **Onboarding back slide:** v173 only has forward (`fwd173`). Add the back direction with `in171b`, the same way
   `lBack()` does it in v171.
3. **Reduced motion in JS shakes:** wrap `shake98` (v98) so it returns early when `reduced()`. The v176 Pick-3 shake
   calls `el.animate` inline; wrap the function that contains it only if it can be done cleanly, otherwise list it.
4. **Coach spotlight** (v176 `.co176 .hole`, `transition:all`): replace `all` with an explicit list. If the hole can
   move with `transform` (translate + fixed size, or one scale) without changing what it looks like, do it; if not,
   keep `top/left/width/height` but with `var(--sp-t) var(--sp)` and say why in the build comment.

## Rules for any future motion
- Use the tokens, in pairs: `var(--sp-t) var(--sp)`, `var(--sp-snap-t) var(--sp-snap)`, `var(--sp-soft-t) var(--sp-soft)`.
  New spring? Run `python tools/spring.py <k> <c>` and add a token; never paste a bare bezier.
- Transform and opacity only. Presses go down instantly (or ≤ .15 s for scrollable rows) and come back on snap.
- Stagger on appearance, never on interaction; `stag234` handles the cap, the once-per-run key and reduced motion.
- Closing is never slower than opening.
- New JS motion checks `reduced()`.

---

## Prompt for Sonnet (paste after /clear)

> Read `docs/MOTION_PLAN.md` first (whole file), then `CLAUDE.md` rules and the `new-build` skill. Build **Phase 2**
> of the motion plan as one new build (next free `vNN.js`; check the last `<script src="v…">` tag in index.html).
>
> Do exactly the four Phase 2 items, nothing else:
> 1. `stag234(elements, key)` on first appearance of: onboarding choice lists, Today card contents, course/lesson
>    list rows (`.subtile`/`.subrow`), friends rows. One fixed key string per screen. Find each screen's render
>    function in `docs/CODEMAP.md` and wrap the **latest** layer's version (`const _x=fn; fn=function(){const r=_x.apply(this,arguments); try{…}catch(e){} return r}`).
>    Never stagger the learn path, settings, sheets, re-renders after a tap, or the screen's primary button.
> 2. Onboarding back slide with `in171b`, mirroring how v171 handles `lBack`.
> 3. `shake98` returns early under `reduced()`. The v176 inline Pick-3 shake: only if a clean wrap exists, else list it.
> 4. Coach spotlight `.co176 .hole`: no `transition:all`. Prefer transform; if the look would change, keep the box
>    properties on `var(--sp-t) var(--sp)` and explain in the build comment.
>
> Rules: timing only, no change to layout, colours, copy, scoring or `st`. Use the spring tokens in pairs (never a new
> bezier). Transform and opacity only. No `!important`. The global reduced-motion switch stays the source of truth;
> new JS motion checks `reduced()`. Don't edit old layers or index.html beyond the script tag.
>
> Checks (all must pass): `python tools/check.py eval "FB.ver"`, an eval proving each new stagger sets
> `animationDelay` 0/70/140… capped at 490 ms and runs only once per key, `python tools/sanity.py`,
> `python tools/devices.py`, and one 1× screenshot of onboarding and of the open Today card after the animation ends
> (everything visible, nothing stuck at opacity 0). Then `python tools/codemap.py`, a REFERENCE.md note, update this
> plan's Status line, and commit + push as `bNN: motion phase 2 (stagger on first appearance, onboarding back slide)`.
> Finish with the before/after list (one line per animation) and what you did not do.
