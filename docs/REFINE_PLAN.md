# Refinement pass (Apple-designer audit), plan, 2026-12-07

Seth's request (scheduled run, he's away): look at the app as an Apple UI designer; find what looks AI-made, cheap or
childish and refine it, based on how other apps do it. Consider Apple's continuous ("squircle") corners. He doesn't
like the menu / Practice pop-up (the Today card `#day174` that drops down, folds into a floating "Practice | Friends"
pill): "doesn't feel fluid or natural … it can look fairly different". He doesn't like the gradient on the unit cards:
"match what other apps do".

Planned by Opus, built by Sonnet agents, one build each (b252, b253). Work sits on branch `ccr-c8102854-h9amys`
for Seth to look at first; nothing goes to `main` until he says so.

## Audit (390 px, dark, mock Firebase, 7 lessons done in Mechanical)

What reads as cheap, childish or AI-made, worst first:
1. **The Today card and the floating pill.** A card drops in over the path and folds into a pill that floats over
   the lesson labels (it covered "Fits and gears" in the audit shots). It moves by itself as you scroll, and a glide
   pulls the scroll back to your lesson. Nothing in iOS works this way. Apple, Duolingo and Brilliant put top-level
   places in the **tab bar** and put streak details behind the **streak chip** (Duolingo: tap the flame for the
   calendar, goal and friend streaks). Content stays still and the scroll is fully native.
2. **Unit card gradient** (`.unit .ubar`, v235: a coloured glow fading up from the bottom). Duolingo's unit banners are
   **flat solid colour** with a darker bottom edge. Apple's cards are flat surfaces with a hairline. A soft glow on a
   dark card is a common AI-made look.
3. **Tab bar.** The active tab sits in a big filled blue rounded rectangle (Material/Android look). iOS tints the icon
   and label, adds a hairline above the bar, and shows a badge for counts.
4. **Loud outlines.** Lab rows each carry a 2 px orange/teal outlined beaker tile, and unit banners hold outlined pill
   buttons ("Test out", "Guide"). Repeated heavy outlines look busy and template-made. Apple uses quiet tinted tiles
   and plain text buttons.
5. **Dashed borders** (the "Section 2: Mechanics of materials" box on the path). Dashed lines read as unfinished.
6. **Corners.** Radii vary by screen (8/12/14/16/18/20). Apple uses one family of continuous corners.
7. **Smaller things:** the red flag in the top bar reads as an alert on every screen (make it neutral grey and keep
   it there). Practice has a full-width "Continue your path" button wedged between list rows and a "Back to path"
   link. Toasts drop over the top bar's buttons (Tools). Settings footnotes are body-size (iOS uses 13 px secondary).

Keep (they're Seth's picks and they work): the ledge buttons and nodes (darker bottom edge), unit theme colours, truss
links between path nodes, grouped Settings, inline SVG icons, the spring motion tokens (v234), dark by default with
blue + orange, monospace numbers, serif math on cards (LEARNING_DESIGN). Card and lesson content are out of scope.

## Decision on corners
CSS has a real continuous corner now: `corner-shape: superellipse(k)` / `squircle`. Chrome supports it; Safari and
WKWebView (the iPhone app) may not yet. Use it as **progressive enhancement**: one radius scale on `:root`, and inside
`@supports (corner-shape: squircle)` set `corner-shape: superellipse(1.6)` with each radius ×1.3 on cards, sheets,
buttons, tiles and path banners (not circles or pills). Browsers without support keep today's round corners, so it
never looks broken. Radius scale: `--r-ctl 10`, `--r-card 16`, `--r-sheet 22`, pills full round.

## b252: navigation (replace the Today card)  [Sonnet]
1. **Remove `#day174` and its pill** (stop rendering them; old layers stay untouched, wrap `day174HTML`/`day174Wire`/
   `day174Open`/`shell`/`learn` so nothing is inserted). Turn off v199's glide/settle (`settle199`/`glide199`) and any
   scroll listeners that only served the card. The Learn scroll is plain native scrolling.
2. **Four tabs: Field calc · Learn · Practice · Lab.** Practice is a tab again (Duolingo does it this way; iOS tab bars
   hold 3–5 places). Learn and Practice stay in the middle. The Practice tab shows an iOS-style count badge when
   mistakes are waiting (same count the day card showed). `practice()` lights the Practice tab, not Learn. Drop the
   "Back to path" link on Practice when it's opened as a tab (keep it when Practice was opened from a lesson flow).
   The "Continue your path" button moves to the bottom of the list as a plain row, or goes if a tab makes it redundant.
3. **Streak chip opens the streak sheet** (Duolingo pattern): week strip, daily goal bar, streak message (the content
   the day card had), and a **Friends** row that opens `friendsSheet()`. The XP chip opens the same sheet. Reuse
   `streakSheet`/`weekStrip`/`goalBar`; don't build a second copy.
4. **Resume row** (b141; the day card held it): show it as a row at the top of the Practice tab, and keep the existing
   return-after-15-min behaviour. The "Section" button: confirm section switching stays reachable (course menu, the
   "Go to section N" card on the path); if not, add a "Sections" row to the streak sheet's neighbour, the course ▾ menu.
5. **Show-arounds and dots:** re-point `tour176`/`tour178`/`dots178`/`coach176` steps that targeted day-card buttons
   to the Practice tab and the streak chip. A step whose target is missing must skip, never hang or throw.
6. NEWS line in plain words. TF48 entry: "Practice is a tab again; tap the flame for your week, goal and friends."
7. REFERENCE: a "Refinement round (b252–b253)" section noting the Today card is retired and why, so no future session
   brings it back without asking.

## b253: visual refinement  [Sonnet]
1. **Unit cards flat** (override v235): flat fill `color-mix(in srgb,var(--uc) 14%,var(--s1))` dark /
   `color-mix(in srgb,var(--uc) 10%,var(--s1))` light, 1 px hairline, a 3 px darker unit-colour ledge on the bottom
   (Seth's ledge rule), no gradient, no glow shadow. "Test out" becomes a plain unit-coloured text button and "Guide" an
   icon + text button without an outline; the fold chevron stays. Same look for the sticky bottom banner.
2. **Tab bar iOS style:** no filled pill behind the active tab; active = blue icon + label, inactive = secondary grey;
   a hairline top border; solid `--bg`-ish background (no backdrop-filter, perf). Badge: small red/orange count
   circle on the Practice icon. Keep hit areas ≥ 44 px and the tap-active-tab-scrolls-to-top behaviour.
3. **Corners:** the radius tokens and the `@supports (corner-shape…)` block above. Apply to `.card`, sheets, `.btn`,
   list groups, Lab rows, Practice rows, unit banners, inputs. Never to round nodes, avatars or pills.
4. **Quiet icon tiles:** Lab row beaker tiles and similar get a tinted fill (`color-mix(uc 16%, s1)`) and a
   unit-coloured glyph, no outline. Locked ones dim.
5. **No dashed borders** in app chrome: the section box on the path becomes a solid hairline card. (Leave dashed lines
   inside demos/figures, where they mean something.)
6. **Top bar:** the flag goes neutral grey (`--mu`), still 44 px hit area, still on every screen.
7. **Toasts** sit below the top bar (or above the bottom action bar), never over a button.
8. **Settings footnotes** 13 px secondary colour, like iOS group footers.
9. Light mode gets the same treatment; screenshot both.

## Checks for each build
`check.py eval "FB.ver"`, `sanity.py`, `devices.py`, `feel.py` (motion), `progress_test.py` (b252 touches boot/nav),
`check.py lessons mech-gear-1` (a lesson still runs), screenshots of Learn, Practice, Lab, Settings, the streak sheet,
dark + light, at 2×. `codemap.py`, `check.py export`.

## Status
- 2026-12-07: plan written (Opus). b252 and b253 handed to Sonnet agents.
- 2026-12-07: b253 built (Sonnet, `v253.js`): all nine items done; checks: FB.ver, sanity, gears lessons + demos, feel (0 FAIL), devices. Screenshots dark + light reviewed. Corners are progressive (Chrome only until Safari ships `corner-shape`).
