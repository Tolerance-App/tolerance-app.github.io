# App Store assets — what Apple wants and what Tolerance will use

Source: Apple, "Asset best practices" (developer.apple.com/app-store/asset-best-practices/) and the App Store
Connect spec pages it links (screenshots, app previews, creative assets), read 2026-12-04. **Re-check sizes in App
Store Connect before uploading**; Apple changes them (e.g. iPhone Duo sizes become required April 2027 for the
iOS 27.1 SDK). Used by LAUNCH_PLAN Phase 7 and 10.

## Decisions for Tolerance (v1 launch)

| Asset | Use at launch? | What we'll do |
|---|---|---|
| App icon | **Yes (required)** | Keep b95. Export a **1024×1024 PNG, no transparency** from `tools/icon.svg`. |
| Screenshots | **Yes (required)** | 6–8 iPhone shots, real UI, short captions. Two sizes (below). |
| App preview video | Later (v1.1) | A 15–30 s Lab demo clip would be the best ad we have; not needed to launch. |
| iPad | **No (iPhone only for v1)** | iPad support means iPad screenshots and iPad review. iPad users can still run the iPhone app. Revisit after launch. |
| Header / search / universal art | No | Only used for Apple featuring. Skip until Apple features us. |
| In-app events | After launch | Free, shows on the store page. Good fits: a "Finals week" Challenge (Dec/May), a Major Update when a new course lands. |
| Localization | English (US) only | Every asset is per language; add languages later. |

## App icon

- Must read clearly at every size (Home Screen, Spotlight, Settings, store). **Checked 2026-12-04:** b95 renders
  29 / 40 / 60 / 120 px and the ± and the orange bar read at 29 px. Pass.
- Apple now pushes layered **Liquid Glass** icons made in **Icon Composer** (one design for every device). Icon
  Composer is a Mac app; Seth is on Windows. A flat 1024 PNG is still accepted, and iOS draws the glass, dark and
  tinted looks from it. If we get Mac access later, the source SVG already has separate layers (big button, ledge,
  ± face, minus bar) to rebuild it in Icon Composer.
- To do (Phase 7): `tools/icon.svg` → `icon-1024.png`, **RGB with no alpha channel** (today's `icon-512.png` is
  RGBA: fine for the web, rejected by the store), full square (iOS masks the corners). Don't change the design
  (Seth's rule: keep b95).

## Screenshots

**Rules (Apple):**
- 1 to 10 per device size; the first **3** show in search results, so they decide most downloads.
- Real UI ("show what people can expect"). Lead with the best feature and tell a story in order.
- Short caption text that adds to the picture instead of describing it. Centered focal point.
- PNG or JPEG, **no transparency**.
- **Not allowed in any asset:** specific prices or discounts (so **no paywall screenshot with $4.99 / $44.99 /
  "Save 25%"**), website URLs, ©, claims we can't verify, awards we didn't win, Apple's own awards or badges,
  logos of or references to other platforms (no Android/Google Play, no Google sign-in button in a shot, no
  ChatGPT/Codex mentions). Content must be fine for **4+**.

**Sizes we'll upload** (iPhone only):
- **6.9" (Dynamic Island, large): 1320×2868** — CSS viewport 440×956 at 3×.
- **6.3" (Dynamic Island, medium, the required set): 1206×2622** — CSS viewport 402×874 at 3×.
App Store Connect scales these down for smaller iPhones when the UI is the same.

**Make them with our own tools, not by hand:** a `tools/check.py storeshots` command (Playwright, WebKit, mock
Firebase) that opens each screen in a clean demo state and saves both sizes. Captions go in a band above the
screenshot, drawn in the app's own fonts and colors. Re-run after the redesign (Phase 5); shots of the old UI
would be wasted.

**Planned order (story, best first):**
1. A Lab demo mid-drag (the bending steel bar): "Pull on it. Watch the stress move."
2. A reveal card in a lesson: "One idea at a time."
3. A question with the tools sheet / Field calculator open: "Check your numbers like you would on the job."
4. Learn path / course list across subjects: "Mechanical to aerospace to electrical."
5. Streak and daily goal: "Five minutes a day."
6. Practice / mistakes review: "Your mistakes come back until they stick."
7. Field calculator on its own: "A free engineering calculator, always."
8. (optional) Dark/light or a second demo.
Captions are drafts, final wording later. No prices anywhere.

## App preview video (v1.1)

- 15–30 s, up to 30 fps, H.264 `.mp4`/`.mov`, iPhone portrait **886×1920**, max 500 MB. Up to 3 per size.
- Plays **muted by default**: it must work with no sound. If music, a quiet loop with no loud moments.
- Real UI only, value in the first seconds, no fast cuts, loops cleanly. Previews show *before* screenshots.
- Poster frame: we choose it (default 5 s in). Pick a demo frame.
- Plan: record a Lab demo + one card + one correct answer from a Playwright run (scripted touches, so it's smooth).

## Store text (not on this page; limits from App Store Connect, verify there)

Name (30 chars), subtitle (30), promotional text (170, editable anytime without review), description, keywords
(100, comma-separated), support URL, privacy policy URL (`privacy.html`). Must be accurate (App Review Guideline
2.3). Prices belong in App Store Connect's subscription setup, never in text or images. Draft these in Phase 10.

## Build note this page surfaced: Tolerance needs a Mac somewhere

Building and uploading an iOS app needs Xcode, which only runs on macOS, and Seth is on Windows. Options (decide
in Phase 7):
- **GitHub Actions macOS runners** — free on public repos; build the Capacitor app and upload to TestFlight with an
  App Store Connect API key kept in GitHub Secrets (Seth makes the key; it never goes in chat or the repo).
  Recommended.
- Codemagic (free tier of build minutes a month) — easier setup, third-party service.
- A borrowed or campus Mac for the first setup and for Icon Composer.
