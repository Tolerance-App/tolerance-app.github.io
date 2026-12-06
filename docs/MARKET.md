# Market research and ship timeline (2026-12-06)

Sources: App Store page for Ohmie (id6779694265), ohmie.io, the mwm.ai estimate page, App Store searches.
Everything below was **read from public pages, not measured**. Download numbers are claims or estimates.

## Ohmie: Learn Electronics/Engineering (OHMIE LLC)

| | Ohmie | Tolerance |
|---|---|---|
| Launched | 2026-06-16 (mwm.ai), so about 6 months ahead | web beta; App Store not yet |
| Traction | 4.6★, 572 ratings; "80k+ downloads" (their claim), mwm estimate 50k+; #98 Education (free) | testers |
| Subjects | 18, EE/CS-heavy: electronics, circuits, analog, power, RF, digital logic, embedded, semis, PCB, comp arch, Python, C++, robotics, AI/ML, physics, Calc I–III. 1,700+ lessons | mechanical/aero and broad engineering, physics, maths |
| Format | short interactive lessons, circuit sims, breadboard/Arduino benches, narration, mini-games, AI "Ask Ohmie" hints, notes → quizzes, exam-date plans | cards + labs/demos, mistakes queue, calculator, offline |
| Gamification | XP, streaks + freezes, daily quests, weekly leaderboard, badges, skins, mascot | XP, streaks, friends by code (no global board), calm on purpose |
| Price | **no free tier**: everything behind Ohmie Pro. In-app purchase list $14.99–$59.99 (which is monthly vs yearly not shown) | main-focus course free, $4.99/mo, $44.99/yr |
| Platforms | iPhone/iPad only. Android is a waitlist. No web | web now; iOS next |
| Cadence | ~20 releases Aug–Dec 2026 (very fast; likely AI-assisted) | similar |
| Review complaints | prose reads AI-written ("secret every engineer knows"), oversimplified terms, no free way to try | — |

**What it means**
1. The idea is proven: a paid, Duolingo-style engineering app reached roughly 50–80k downloads in 6 months with no
   free tier. People will pay for this.
2. Ohmie owns **electronics/EE**. **Mechanical, aerospace, statics, materials, thermo, fluids, design review** are
   open. That's your lane: be "the one for mechanical and aerospace" first, not a copy of Ohmie.
3. Their weak spot is your strength: **trustworthy content** (re-derived numbers, stated assumptions) and a real free
   course. Say both in the store text and screenshots.
4. Others are coming. Searches turned up several small 2026 apps (PistonPath for cars, Learn Thermal Engineering,
   Engineering Mechanics Practice, and a listing called "Fivloo: Learn Engineering" that I could not confirm).
   With AI tools, copies show up within weeks. Speed matters, but this market isn't won by whoever ships first.
   Ohmie is only #98 in Education. Ship soon with a well-made app, then keep improving it every week.

## How fast: live on the App Store by about 2027-01-20

That lands in the first week or two of spring semester, before midterms, when students go looking for study help.
The critical path is the **Apple Developer enrollment**: nothing native can start until it's approved.

| Week | Do | Cost |
|---|---|---|
| **Dec 7–13** | **Enroll in Apple Developer now** (Individual = fastest, often 1–2 days; see the trade-off below). Lock the **app name**: check App Store search and USPTO for clashes. Finish the b173 polish. Phase 4 mockups, **timeboxed to 3 days** (Home only). | $99 |
| **Dec 14–20** | Phase 5: Home redesign only. When Apple approves: reserve the name in App Store Connect, Capacitor wrapper, GitHub Actions macOS build → TestFlight (macOS runners are free for public repos), native Google + Apple sign-in, `APP.native` flag, strip beta/admin/price survey. | $0 |
| **Dec 21–Jan 3** | Paywall (RevenueCat, free under $2.5k/mo), apply to Small Business Program (15% fee), basic local notifications, haptics. **TestFlight to Seth, then testers** (holiday break = testers have time). | $0 |
| **Jan 4–10** | Fix tester reports, store screenshots/text (APP_STORE_ASSETS.md), privacy labels, terms/privacy review, testers' free year, website move screen. | $0 to low |
| **Jan 11–13** | **Submit for review.** Plan on one rejection round (common for a first app); review is often 1–2 days. | $0 |
| **~Jan 20** | **Live.** Free launch push: CU engineering clubs/classes, r/EngineeringStudents, short phone videos of the demos (bending lab), professors and TAs. | $0 |
| Feb–Mar | Weekly updates, Android ($25 one-time; Ohmie has none), App Store preview video, more ME/aero content. | $25 |

**Cut or defer to hit the date:** the full redesign beyond Home, the staging org (TestFlight is the staging for the
app), iPad, the preview video, the haptics lab sheet, any paid ads.

**Money:** about $99 before launch and $25 for Android later. Everything else stays on free tiers (Firebase Spark,
RevenueCat, GitHub Actions on a public repo). Don't buy ads until you know paid users stay. For the legal review,
first ask whether CU Law runs a free clinic for student startups before paying a lawyer.

## Decisions for Seth (this week)

1. **Apple enrollment type.** *Individual* ($99, fast, store shows your personal name) vs *Organization* (needs an LLC
   from Colorado's filing fee plus a free D-U-N-S number, which can take up to ~2 weeks; the store shows the company).
   Recommendation: **Individual now** to protect the date. Apps can be transferred to an org account later.
2. **App name for the store.** It has to be settled before the App Store Connect record. Code names stay as they are.
3. **Price check.** Ohmie charges $14.99+ with no free tier. $4.99 with a free course is a strong wedge; keep it
   for launch and revisit with real conversion data.
