# Loose ends, overnight 2026-12-06 → 07

Every "assumed answer" below is a guess made while Seth slept. All of it is on `main`, mock-Firebase checked only.

## Chats that were waiting on an answer

| Chat | Question | Assumed answer | Outcome |
|---|---|---|---|
| [Friends card scrolling](claude://claude.ai/epitaxy/local_cf8a51ca-d78e-4bff-b9a9-ff014e4ebc18) | Unit card A or B, finished lab A or B? | Card A, lab B (the chat's own pick) | Resumed: b235 (card), b237 (lab). **Look at both; either is easy to revert.** |
| [Premium UI motion](claude://claude.ai/epitaxy/local_85922456-c8e4-4d85-b8c7-a1b8ff383d78) | Waiting for another session's b185 before pushing | Go | Resumed: b234, timing only. Phase 2 not started (docs/MOTION_PLAN.md). |
| [Flag planning](claude://claude.ai/epitaxy/local_cda03543-da85-42b3-bf42-a8579f288ba1) | Start tracks A and B? | Yes (A already shipped; B1 and B3 behind off flags) | Resumed: b239. Both behind off flags (Settings toggles on your devices). |
| [REDESIGN_PLAN tasks](claude://claude.ai/epitaxy/local_68117a01-3dd4-4fa1-8b03-a935cb10a19e) | Basics as first lesson when ticked? | Yes | Done here: b236. |
| [Logo skill](claude://claude.ai/epitaxy/local_8683faec-4358-41c4-802a-2e06bfac87af) | Icon round 2 or keep b95? | Keep b95 | No work. |
| [Launch plan](claude://claude.ai/epitaxy/local_6a394433-aadc-44ec-a133-7d15c1134d52) | Start the iOS wrapper now? | Overtaken: wrapper and app layer are built | No work. |
| Fleet dashboard chats | Send a screenshot of the pane? | Overtaken: you approved v0.6.1 | No work. |
| Topic-world corridor sketch (ui-judge) | Right track? | Not guessed (style choice, already on your list) | Needs you. |

## FOCUS.md "Claude next"

| Item | Result |
|---|---|
| Figure fit smaller on fast phones | Not reproduced (Joints Q1, 780–880 px, with the entry animation running). Not changed. |
| "Wisdom loading…" delay label | Already fixed in b167. |
| Price / describe sheets over lesson-complete | Already fixed in b167 (price survey removed in b184). |
| Poke after coming back; fastener recap | Already fixed in b167. |
| √ with braced subscript; "1 lessons" | Already fixed in b167. |
| Thermodynamics unit | Shipped in b240 (4 lessons, 3 demos). Numbers worked by hand, no second content review. |
| desys4 decay-rate label | Fixed in b167. |
| oreqverb, onumbers, obudget Lab hints | Not changed: the hints read correctly and no note says what was wrong. |
| Demo backlog, PID-in-practice unit | Demos: the overnight demo worker. PID unit: not started. |

## Needs you
- Phone checks: b234 motion, b235 unit card, b237 finished lab, b240 thermodynamics, b239 chip feedback and hint letters.
- GitHub CI: no finished green run seen since b194 (later pushes cancel runs); check once pushes stop.
- Apple: the four App Store Connect secrets, support email, screenshot upload.
- Publish firestore.rules in the console (stricter lesson-stats rule from b222).
- Pick: topic-world style; Field calc mockups (flags Track C).
- Delete when ready: worktrees and branches listed in `loose-ends\FOCUS.md`, plus my temporary local branches `tmp234`, `tmp238` and the scratch worktree `clean`.
- Your main checkout is behind GitHub and holds an old copy of b184; don't push it.
