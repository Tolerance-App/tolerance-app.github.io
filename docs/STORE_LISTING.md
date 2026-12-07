# App Store listing — v1.0 draft (2026-12-06, for Seth to approve)

Draft for the fast track (`docs/LAUNCH_PLAN.md`), written to Apple's limits in `docs/APP_STORE_ASSETS.md`. Counts are
checked by script (see the end). Everything here can change before Submit. After launch, only the promotional text
changes without review. Must stay accurate (guideline 2.3): no prices, no "#1", nothing the v1.0 build doesn't do.

## Identity

| Field | Draft | Notes |
|---|---|---|
| Bundle ID | `io.github.toleranceapp` | **Permanent.** The plan suggested `io.github.tolerance-app`. iOS allows the dash, but Android package names don't, and the same id on both stores (Android ~Feb) keeps things simple. `app/capacitor.config.json` and the Xcode project use this one. |
| SKU | `tolerance-ios-1` | Internal only. |
| Name (30) | `Tolerance: Engineering Daily` | Store names are unique, and plain "Tolerance" is probably taken. Can change at each version. |
| Subtitle (30) | `Statics, circuits, calc & more` | |
| Primary category | Education | |
| Secondary category | Reference | |
| Price | Free | v1.1 adds the subscription as an in-app purchase. The app stays free to download. |
| Availability | All storefronts **except the EU and China mainland** | **Decided 2026-12-07:** no EU for v1.0; Seth wants it eventually (add with an LLC or P.O. box for the trader rule). China mainland needs an ICP filing number, so leave it off too. |

## Promotional text (170, editable anytime)

> All courses free during launch. Short daily engineering lessons with demos you can drag, from statics to
> calculus. Premium is coming; finished lessons stay yours.

## Description (4000)

> Tolerance teaches engineering one small lesson at a time.
>
> Each lesson takes a few minutes: a handful of short cards that explain one idea, an interactive demo you can play
> with, then quick questions that check you actually got it. Missed questions come back for review until they stick.
>
> WHAT IT COVERS
> More than 400 lessons across 25+ courses, from first principles to exam-level problems:
> • Mechanical: statics, strength of materials, fatigue, machine elements, materials
> • Design and making: CAD, drawings and GD&T, manufacturing, CNC and CAM, shop vocabulary
> • Aerospace: aerodynamics, flight mechanics, stability, propulsion, orbits
> • Electrical: circuits, motors, digital hardware, sensors, measurement, controls
> • Computing: programming, computer science, machine learning
> • Civil: structures and loads
> • Math: Calculus I–III, differential equations, linear algebra, numerical methods
> • Physics 1, plus Engineering Basics for anyone starting out
>
> HOW IT TEACHES
> • One idea per lesson, short enough for a bus ride
> • Demos that move: drag a load, change a gain, spin a rotor
> • Real numbers in SI units, with formulas that say what they assume
> • A daily streak, a gentle daily reminder, and review of your mistakes
> • Works offline: lessons are inside the app
>
> CALM BY DESIGN
> No ads. No endless feed. No sign-up: start learning in seconds. Finish today's lesson and get on with your day.
>
> FREE DURING LAUNCH
> Every course is free while we launch. A Premium plan is coming. Whatever you finish stays open to you.
>
> Made by an engineering student at the University of Colorado Boulder.

Check before submit: "gentle daily reminder" and "works offline" must be true in the submitted build (Tue: reminder,
self-hosted fonts and libraries). Update the lesson and course counts if they change.

## Keywords (100, comma-separated, no spaces, no words already in the name)

`study,flashcard,quiz,exam,prep,physics,calculus,math,STEM,mechanical,electrical,aerospace,student`

Rewritten 2026-12-07 for reach (Seth: "study, flashcards, anything like that"). Apple searches the name, subtitle and
keywords together and combines words, so single words win: "exam"+"prep" also matches "exam prep", "engineering"
(name)+"flashcard" matches "engineering flashcards". Words already in the name or subtitle (engineering, daily,
statics, circuits) are left out because they would be wasted. Singular forms (Apple matches plurals). "flashcard" is
honest: missed questions come back for review until they stick. Left out: competitor names (not allowed), "free"
(changes in v1.1), "homework" and "tutor" (the app doesn't do those). Watch which terms bring installs in App Store
Connect Analytics and swap the weak ones each update.

## URLs

| Field | Value | Status |
|---|---|---|
| Privacy policy | https://tolerance-app.github.io/privacy.html | Needs an app edit before submit (below). |
| Support URL | https://tolerance-app.github.io/about.html | Support email `tolerance.app.help@gmail.com` (made 2026-12-07) is on `about.html` (Support section), `privacy.html` and `terms.html`. |
| Marketing URL | (blank) | Optional. |

**privacy.html edits for the app** (with Tuesday's app layer, so it matches the build): drop "It is in beta"; say the app
is also on the App Store and the iPhone app stores data on the phone; "GitHub Pages hosts the app" becomes "hosts the
website"; Google Fonts / cdnjs apply to the website only once the app bundles its fonts and libraries; add "local
notifications are scheduled on your phone, nothing is sent". Contact: `tolerance.app.help@gmail.com` (done 2026-12-07).

## App Privacy ("nutrition label")

Matches `privacy.html` and what the code sends (`fbnet.js` paths, `v34.js` `ev` fields, `fb/` items). **Tracking: No**
(no ad networks, no data shared with data brokers, no IDFA). All data is used for **App Functionality**, and lesson
stats also for **Analytics** (first-party, finding confusing lessons).

| Apple data type | Collected? | Linked to user? | Purpose | Why |
|---|---|---|---|---|
| Identifiers → User ID | Yes | Yes | App Functionality | Anonymous Firebase account id keys progress. |
| Usage Data → Product Interaction | Yes | Yes | App Functionality, Analytics | Lesson stats (`ev/`): lesson, score, time, first-try right/missed. |
| Diagnostics → Crash Data / Other Diagnostic Data | Yes | Yes | App Functionality | Automatic error reports to `fb/` (message, version, screen). |
| User Content → Customer Support | Yes | Yes | App Functionality | Feedback text. |
| User Content → Other User Content | Yes | Yes | App Functionality | Friend nickname and card, author-tools lessons, progress. |
| Contact Info (name, email) | **No in v1.0** | — | — | Google sign-in is web-only in v1.0. **v1.1 adds Google + Apple sign-in, so update this label then.** |
| Location, contacts, photos, health, financial, browsing, purchases | No | — | — | |

"Linked" is the safe answer: everything is stored under the account id, and Apple counts an account id as linking.

## Age rating (questionnaire)

All content questions: **None** (no violence, mature themes, gambling, medical advice, profanity). Unrestricted web
access: **No**. User-generated content: Friends shows a nickname only to people you add by code, no open chat, so
answer **No** to messaging/UGC unless App Store Connect's wording covers it. Expected result: **4+**. That's fine even
though `privacy.html` says the app is meant for 13+: the rating describes content, the policy describes who it's for.
Not in the Kids category.

## Review notes (App Review Information)

> Tolerance is a learning app for engineering students: short lessons with interactive demos and questions.
>
> No sign-in is needed. The app creates an anonymous account on first launch, so you can start any lesson right away.
> There is no demo account because there is no login.
>
> To try it: open the app, pick a course, and tap the first lesson. Each lesson is cards, a demo you can drag, then
> questions.
>
> Native features beyond the website:
> • All lessons and demos are bundled. Turn on Airplane Mode and lessons still work.
> • Haptics on right and wrong answers and when a lesson is finished.
> • An optional daily reminder (local notification), offered after the first lesson and skipped on days you've
>   already practiced.
>
> Account deletion: Settings → Delete my account and data.
>
> Every course is free in this version. A subscription will come in a later version, through In-App Purchase.

Contact: Seth's name, phone and email go in App Store Connect's own fields, not here or in the repo.

## Export compliance

`ITSAppUsesNonExemptEncryption = false` is in `app/ios/App/App/Info.plist` (the app only uses HTTPS and Apple's
system encryption), so TestFlight won't ask on every build.

## Length check

Counted by script on 2026-12-06: name 28/30, subtitle 30/30, promotional text 162/170, keywords 99/100,
description ~1,600/4,000. Re-count after any edit: `python tools/store_text.py` (limits + banned words, exit 1 on a problem).
