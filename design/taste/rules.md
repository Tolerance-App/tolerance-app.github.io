# Seth's taste: rules

What Seth has picked or said about the look, newest at the bottom. Append every new pick with the date and one line of
why. The UI judge's taste review (tools/ui_judge.py, then Claude in-session) checks screens against this file plus
`like/` and `dislike/` (see `notes.md`). Tokens live in `tools/ui-judge.js` (TOK) and LAUNCH_PLAN Phase 4.

## Standing rules (CLAUDE.md)
- Calm, not doomscrolling. Refresh the existing UI, don't replace it.
- Dark by default, blue `#3B8BFF` + orange accent `#FF8A3D`, monospace numbers.
- No logo splash on first run.

## Picks
- 2026-12-04: Home layout = **Home B**, the refined bottom-up path (thin spine that turns blue as lessons finish, flat
  28 px nodes, a "Next up" card at the current lesson with Start). Home A (dashboard) set aside; its Resume bar and
  stats row may be folded in later. Mockup: `design/mockups/HomeB.html` (Home A: `Main.html`).
- 2026-12-04: keep **blue underlines** on key terms in question text.
- 2026-12-04: feedback is **green for right, red for wrong**, with icon + word; wrong answers name the specific mistake
  and show the fix; Continue stays visually quiet after a wrong answer (lightly blocked). Mockups: `Question.html`,
  `Wrong.html`.
- 2026-12-04: **Lean into "engineering Duolingo"; we're almost there.** Seth likes Duolingo. Take its structure and
  warmth (a path of short lessons, a clear next step, streak/XP, friendly feedback), but keep our own look (no
  copying its art, mascot or green) and keep the calm rule (no guilt or pressure mechanics). Open question: Home B's
  straight spine vs the current zig-zag path, which is closer to Duolingo.
- 2026-12-04 (from Duolingo screenshots, notes.md):
  - **The little border around objects matters**: cards get a thin outline, and buttons and nodes get a darker
    bottom edge (the same "face on a ledge" idea as the app icon). Keep it in the redesign.
  - **One thing per screen** for moments like "goal done": a title, one card, one button.
  - **Less motion and haptics than Duolingo.** It's worth referencing, but we don't need all of it.
  - **Never a fake wait**: no spinning timer in a corner that delays the close ✕. If the screen can be closed, the ✕
    is there from the start.
  - **Home must not be busy**: no floating badges, banners or pop-up bubbles over content, and few bottom tabs.
    Using the whole screen is fine if it's used efficiently.
  - **Path direction stays bottom-up**: scroll up to reach the next topic, finished ones sit below, and each
    topic/unit gets its own theme.
  - **Friends**: probably earns a bottom tab. The current "Share Tolerance with friends" row (25 px tall) must be
    redesigned: nobody can tap it.
- 2026-12-04 **IMPORTANT idea: a world per topic.** Each topic lives in its own environment (machine shop, wind
  tunnel, circuit bench…) shown as the path's background while you're in that topic, with the path nodes sitting
  on places in the scene, like a game map. Plan: `design/ideas/topic-worlds.md`.

## Tokens (from the approved mockups)
- Background `#0B0E13`; surfaces `#11151D`, `#121820`; hairlines `#1A1F29`, `#1E2430`, `#2A3344`.
- Text `#E9EDF3`; secondary `#A3ACB9`; tertiary `#8A94A3`.
- Primary buttons: blue `#3B8BFF` with dark text `#0B0E13` (white on this blue is ~3.3:1).
- Orange only for "you are here / needs you" (next lesson, review due).
- Correct green `#2FBF71`, wrong red `#F0524F`, always with icon and word.
- Radii 8 (controls), 14 (cards), 10–12 (buttons), 20 (sheet tops), pills full-round.
- Inter for UI, JetBrains Mono for numbers/units/given values. Sizes 11–18, 20, 22, 24, 28.
- 4/8 spacing grid. Tap targets ≥ 44 px.
