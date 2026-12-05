# Shop vocab reveal cards

Staged against b162 (`da464cf`). Converted all 57 cards in 12 lessons. There are 18 Guesses, 18 Fills and 21 cards without an interaction. The staged file registers reveal specs with `rc98`.

| Lesson | Cards | Guess indices | Fill indices |
|---|---:|---|---|
| `vocab1` · Parts and forces | 2 | 0 | 1 |
| `vocab2` · Edges and fits | 2 | 1 | 0 |
| `vocab3` · Gears and drawings | 2 | 0 | 1 |
| `vocab4` · Manufacturing talk | 2 | — | 0 |
| `talk-margin` · Margin and derating | 6 | 2, 4 | 0, 3 |
| `talk-numbers` · Numbers out loud | 7 | 2, 4 | 5 |
| `req-lang-1` · Shall, will, should, may | 6 | 2 | 3 |
| `req-lang-2` · Write a testable requirement | 6 | 2, 3 | 0, 4 |
| `req-lang-3` · Flow-down, TBD and traceability | 6 | 2, 4 | 1, 3 |
| `req-lang-4` · Contract wording engineers meet | 6 | 2, 4 | 0, 1 |
| `req-lang-5` · Deviations, waivers and MRB | 6 | 2, 4 | 0, 1 |
| `req-lang-6` · Limits, bounds and ambiguity | 6 | 1, 3 | 2, 4 |

Indices are zero-based. The MMC diagram appears above the poka-yoke card because b162 attaches it to the first card of `vocab4`. The MMC explanation remains on the second card. The diagram's hole-size example already shows the contrast, so the MMC card has no Guess or duplicate figure.

The card comments show the numerical working. Python confirmed 27 calculations, including safety-factor and margin arithmetic, inch and metric conversions, dB ratios, the mass budget, the full-charge series-pack voltage and the sensor error bands. The half-voltage example uses a stated design guideline. The battery example assumes cells rated to 4.20 V at full charge. The requirements and acceptance cards identify wording conventions that depend on the project.

## Checks

All app checks used mock Firebase in headless Chromium. The reveal checker runs at 375 × 812 CSS pixels. The course checker runs at 390 × 844.

- `python tools/check.py cards course vocab --extra codex/cards/vocab.js` → `57 reveal cards in 12 lessons checked, 0 with issues`.
- `python tools/check.py course vocab --extra codex/cards/vocab.js` → `12 lessons run, 0 with issues`.
- Coverage from running `LS` and `RC98` on b162 → 12 of 12 lessons, 57 of 57 card indices, 18 Guesses and 18 Fills.
- Compared the running b162 card arrays and the 55 question records with and without the staged layer. The data matched, including lesson IDs and question order.
- Captured and visually reviewed 57 finished cards and 18 option-zero Guess feedback states at 375 × 812, 2× scale. The captures use the same renderer actions as `cardshot` and are in the git-ignored `codex/shots/vocab/` directory. The margin formula and steps fit on one line. The margin Guess uses the renderer's existing look-back bar to keep the feedback on screen.
- `node --check codex/cards/vocab.js` and `git diff --check da464cf` passed.

## Question notes for review

Read all 55 question records. The staged file leaves question changes for review.

| Key | Finding and proposed fix |
|---|---|
| `vocab1#1` | The correct option omits the force's line of action. For planar torque, use “Force × shortest distance from the pivot to the force's line of action.” In the explanation, scope the force-times-distance expression for work to a constant force along the displacement. |
| `vocab4#0` | Preventing the part from fitting incorrectly is one kind of mistake-proofing. Ask which option is an example of physical poka-yoke in assembly. |
| `talk-margin#4` | “It cannot ship as is” treats a failed check as the final disposition. Say the result falls short of the stated requirement and would need formal disposition before acceptance. |
| `talk-numbers#1` | “Hold it to a couple of tenths” leaves the tolerance convention open. Ask how many inches a couple of shop tenths represents, or specify whether the number is a bilateral half-width or the full band. |
| `talk-numbers#4` | A drop of 3 dB leaves about half the power. Use “approximately half” in the answer. An exact half-power change is about −3.010 dB. |
| `req-lang-1#2` | “Only shall statements carry verification” conflicts with the lesson's valid use of “must.” Scope the explanation to the stated convention and say that this “will” sentence expresses intent without assigning requirement verification. |
| `req-lang-2#0` | The 20 N option is the only measurable limit offered, but “at the handle” still leaves the opening method open. Specify starting latch state, point and direction of force, or reference the agreed test method. |
| `req-lang-3#4` | Maximum budgets totaling 5.20 kg fail to guarantee the 5.00 kg system limit. Actual parts can be below their caps. In the stem, hold the frame and battery allocations fixed and ask which proposed allocation overcommits the budget at simultaneous maxima. |
| `req-lang-4#2` | “You buy the valves, we'll mount them” omits who is speaking. Identify the speaker as the buyer addressing the supplier so the keyed answer follows. |
| `req-lang-5#0` | “Destroyed and never used” overstates how every program handles scrap. Use “removed from usable stock and prevented from reentering service.” |
| `req-lang-5#2` | Repeated waivers can also indicate a process problem. Say to investigate the repeated misses and use an approved engineering change if the requirement itself needs revision. |
| `req-lang-5#4` | Re-drilling an already misplaced hole may leave an oversized or off-position feature. Use an undersize pilot-hole example where the final hole can meet both drawing limits, or state that full conformance was verified after rework. |
| `req-lang-6#3` | “Somebody” gives no basis for selecting the server. Say the server is responsible and ask which wording assigns it the nightly backup as a binding obligation. |

No card-content decisions are pending. The question notes above are ready for the review pass.

## Review

Reviewed all 57 reveal cards and 55 question records across the 12 lessons against b162. Checked each reveal in order for answer cues, defined terms, parallel Guess options, Fill placement, formula assumptions and phone layout. Recomputed the numerical examples and numeric answers in Python and compared them with the existing figures and Lab models. The review edits 25 cards and applies 38 guarded question fixes. The course still has 18 Guesses and 18 Fills.

### Card changes

- `vocab1` card 0. Clarified where the wear occurs and which parts the Guess compares.
- `vocab1` card 1. Defined the force's line of action and specified that the torque formula gives magnitude about the pivot for an in-plane force.
- `vocab2` card 1. Defined tolerance bands and connected interference fits to the press-fit example used in the questions.
- `vocab3` card 0. Defined tooth flanks and described lost motion as movement that the driven gear does not follow.
- `vocab3` card 1. Named GD&T and limited the datum relationship to the features referenced by the drawing.
- `vocab4` card 0. Used the keyed plug to illustrate error prevention and explained that mistake-proofing can also help catch errors.
- `vocab4` card 1. Identified the smallest and largest allowed diameters for the hole and shaft cases.
- `talk-margin` card 2. Explained both Guess options using the ratio to the required factor and the subtraction of one.
- `talk-margin` card 3. Defined the component rating before the Fill and explained what capacitors do.
- `talk-margin` card 5. Expressed the joint's shortfall and the yield target as comparisons of safety factors.
- `talk-numbers` card 4. Separated power and voltage conversion rules and stated the equal-resistance condition for their dB values to agree.
- `talk-numbers` card 6. Gave the size of two shop tenths without prescribing a tolerance band and identified the filter corner.
- `req-lang-1` card 1. Scoped the verb meanings to the lesson's convention.
- `req-lang-1` card 2. Defined verification and related its evidence to the acceptance decision.
- `req-lang-1` card 5. Explained the IP65 example used in the questions.
- `req-lang-2` card 1. Put the drafting steps in order, defined rpm, and specified the example motor's start, load, supply and ambient conditions.
- `req-lang-2` card 3. Explained gauging as measurement during inspection.
- `req-lang-2` card 5. Clarified that a rationale helps evaluate a proposed change.
- `req-lang-3` card 1. Added the simultaneous-maxima check that makes the mass allocations guarantee the system cap.
- `req-lang-3` card 2. Scoped the pack voltage requirement to a controller wired directly to the battery.
- `req-lang-4` card 2. Made the first step of the conflict-handling chain a check of the contract ranking.
- `req-lang-4` card 5. Scoped escalation and correction to the contract's process.
- `req-lang-5` card 1. Set up the timing distinction before the Fill and described when a deviation is requested.
- `req-lang-5` card 4. Asked what would establish full conformance and explained how the sleeved-hole outcome depends on the drawing.
- `req-lang-6` card 3. Asked the learner to apply the named bench conditions to the result, then contrasted the capability and installed tests.

### Question changes

- `vocab1#0`. Specified a shaft support and distinguished its bushing from the three other parts.
- `vocab1#1`. Keyed torque magnitude to the force's line of action and scoped the work example to a constant force along the displacement.
- `vocab2#0`. Asked about the cross-section of a chamfer so a conical hole entrance is no longer a defensible option.
- `vocab2#1`. Explained why the size bands exclude a transition fit and both interference choices.
- `vocab3#0`. Distinguished backlash from axial play, gear whine and tooth deflection.
- `vocab3#1`. Defined the datum as the ideal reference from a part feature and explained the other options.
- `vocab4#0`. Tested a physical example of poka-yoke instead of limiting all mistake-proofing to an impossible misassembly.
- `vocab4#1`. Removed the figure that labels the keyed answer from the question, kept the lesson figure, and explained the distractors.
- `talk-margin#1`. Stated that the 300 MPa limit is the starting value and explained how each wrong number could be obtained.
- `talk-margin#3`. Distinguished derating from qualification, burn-in and overdrive.
- `talk-margin#4`. Explained the negative result as a failed requirement check that needs disposition before acceptance.
- `talk-numbers#1`. Asked for inches represented by two shop tenths so the answer is independent of the tolerance convention.
- `talk-numbers#3`. Clarified the matching prompt and explained each unit or expression.
- `talk-numbers#4`. Made the half-power answer approximate and explained the dB values of the other power fractions.
- `talk-numbers#5`. Replaced the undefined “points” distractor with millimetres and explained each size.
- `req-lang-1#2`. Replaced the quote that supplied its own interpretation with an example using “will” in the lesson's convention.
- `req-lang-1#3`. Asked which line mixes an obligation and a goal so the permission line is no longer a second defensible choice.
- `req-lang-1#4`. Made the acceptability of “must” depend on the governing style and consistent definition.
- `req-lang-2#0`. Specified the latch's starting state, force application point and direction alongside the 20 N limit.
- `req-lang-2#2`. Distinguished the designated analysis from the later measured check the customer requests.
- `req-lang-2#5`. Anchored the ordering exercise to the lesson's drafting checklist.
- `req-lang-3#1`. Explained how an orphan differs from a requirement missing verification, a value or a supplier.
- `req-lang-3#2`. Scoped the status tags to the project convention and distinguished provisional, missing and final values.
- `req-lang-3#3`. Explained the design dependency and the derived requirement's link to its parent.
- `req-lang-3#4`. Asked when the running allocation crosses the cap and distinguished a worst-case budget shortfall from actual component weights.
- `req-lang-4#0`. Put the ranking in a workplace statement and asked the learner to interpret its effect.
- `req-lang-4#2`. Identified the speaker and listener so the original supply and installation responsibilities follow.
- `req-lang-4#3`. Asked about the ambiguity in the supplier's obligation rather than predicting a dispute.
- `req-lang-4#4`. Made the missed-verification risk conditional on planning from the product specification alone.
- `req-lang-4#5`. Defined the dependencies between checking precedence, choosing the governing finish, reporting the conflict and correcting the document.
- `req-lang-5#0`. Defined scrap by removal from usable stock and prevention of reuse.
- `req-lang-5#1`. Set a temporary, lot-specific purpose so a permanent drawing revision is outside the requested scope.
- `req-lang-5#2`. Made an approved requirement change conditional on investigating the recurring nonconformance.
- `req-lang-5#3`. Explained the repair outcome and distinguished it from rework, deviation and scrap.
- `req-lang-5#4`. Used separate bracket cases and a finishable pilot hole for the valid rework example.
- `req-lang-6#2`. Used a bench result and an upcoming installed check to test verification scope without stating the interpretation in the quote.
- `req-lang-6#3`. Supplied the assigned device and kept the nightly cadence in the revised options.
- `req-lang-6#4`. Specified inlet gauge pressure so the percentage-based line is the only ambiguous limit.

### Arithmetic and demo comparisons

- Yield factor `300 / 120 = 2.50`. Margin example `300 / (100 × 1.50) − 1 = +1.00`. Guess `300 / (120 × 3) − 1 = −0.1667`. The Lab's default factor of 2 gives `+0.250` margin. Half of a 16 V rating is 8.00 V.
- `1 in = 0.0254 m` exactly. A thou is 25.4 µm, a shop tenth is 2.54 µm, two tenths are 5.08 µm and five thou are 0.127 mm. A micron is 0.001 mm and one megohm is 10⁶ Ω.
- `10^(−3/10) = 0.5012`. Exact half-power is −3.010 dB, one third is −4.771 dB and one tenth is −10.00 dB. The voltage ratios at +20 and +40 dB are 10 and 100.
- `3000 ± 50 rpm` gives 2950–3050 rpm. The Lab heater reaches 60 °C after `−45 × ln(1 − (60 − 20)/(80 − 20)) ≈ 49.44 s`, within its 90 s limit. A flow of 20 L/min is 3.333 × 10⁻⁴ m³/s and 2 bar is 200 kPa.
- The mass model reserves `5.00 × 0.10 = 0.500 kg`. Allocatable mass is 4.50 kg, leaving 0.900 kg for payload after 1.20, 1.60 and 0.800 kg. The separate question's draft budgets sum to 5.20 kg, 0.200 kg above the cap. The directly connected series pack reaches `6 × 4.20 = 25.2 V`.
- On a 100 kPa span, 5% is 5.00 kPa. At a 20.0 kPa reading, 5% of reading is 1.00 kPa. At the Lab's 2% setting, a 500 kPa span permits 10.0 kPa and a 100 kPa reading permits 2.00 kPa. The ranked question errors are 4.00, 2.00, 1.00 and 0.400 kPa.
- The torque demo gives `100 × 0.300 × sin(90°) = 30.0 N·m`, or 15.0 N·m at 30°. The generic fits demo has a shaft band of −20 to −7 µm and a hole band of 0 to +21 µm, yielding 7 to 41 µm clearance. The MMC figure's 10.0 to 10.2 mm hole adds up to 0.200 mm bonus to the 0.100 mm position tolerance.

### Verification and handoff

- `tools/check.py cards course vocab` → `57 reveal cards in 12 lessons checked, 0 with issues`.
- `tools/check.py course vocab` → `12 lessons run, 0 with issues`.
- Both checks loaded `codex/cards/vocab.js,codex/fixes/vocab.js` in headless Chromium with mock Firebase. The checkout had system Chromium, so a local launcher pointed Playwright at that binary.
- Runtime comparison with b162 confirmed 12 lesson registrations, contiguous coverage of all 57 card indices, 38 successful question guards, and all 55 questions in their original positions and types.
- Inspected the 57 finished cards and 18 Guess feedback screenshots at 375 × 812 and 2× scale in git-ignored `codex/shots/vocab-review/`. No worked step wrapped.
- The existing Lab hints could use the same qualifications as the cards. `oreqverb` should scope its “only shall” wording to its sample convention, `onumbers` should say “about double” at +3 dB, and `obudget` should describe sums of allowed maxima when it reports an overcommitted budget. Those hints are in the live app layer, outside this staged review.
