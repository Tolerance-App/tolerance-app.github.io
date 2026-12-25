/* ===== v165 (2026-12-06): Codex content: Shop vocab, Engineer, translated, fixes for Shop vocab, fixes for Engineer, translated, fixes for Differential equations, fixes for Linear algebra, fixes for Mechanical =====
   Staged by Codex (codex/README.md), reviewed by a second Codex pass, shipped by Claude with tools/ship_codex.py.
   Cards only add rc98 entries; fixes edit questions in place (ids and question order unchanged).
   Reports: origin/codex-cards-vocab:codex/cards/vocab.md; origin/codex-cards-plain:codex/cards/plain.md; origin/codex-audit-diffeq:codex/fixes/diffeq.md; origin/codex-audit-linalg:codex/fixes/linalg.md; origin/codex-audit-mech:codex/fixes/mech.md */
try{FB.ver="b165"}catch(e){}

/* ======== cards · vocab (from origin/codex-cards-vocab, 292e9a0) ======== */
/* ===== Shop vocab · reveal cards staged against b162 =====
   All 57 cards in 12 lessons (rc98, format in v98.js; style catalogue in docs/LEARNING_DESIGN.md).
   Guess on 18 cards, Fill on 18, 21 with neither. Card indices below are zero-based. */

/* ---------- vocab1 · Parts and forces ---------- */
/* 0 · Definition → consequence, Guess (replace the sleeve). */
rc98("vocab1",0,{p:[
 {t:"p",x:"A sleeve fitted into a housing can support a shaft as it turns or slides."},
 {t:"p",x:"This sleeve is a **bushing**. The shaft runs against it. When the sleeve wears, you can replace it and keep the housing."},
 {t:"p",x:"This kind of support is a **plain bearing**. Its surfaces slide against each other."}],
 g:{at:1,q:"Wear has developed where the shaft runs. Which support part is designed to be replaced?",o:[
  ["The housing",0,"The sleeve lines the housing, so the shaft runs on the sleeve's inner surface."],
  ["The sleeve",1,"The sleeve provides the running surface and can be replaced without changing the housing."]]}});

/* 1 · Rule in words → legend → formula, Fill "perpendicular". N × m = N·m. */
rc98("vocab1",1,{p:[
 {t:"p",x:"**Torque** measures how strongly a force tends to turn something about an axis. Extend the force arrow in both directions to get its **line of action**."},
 {t:"p",x:"The **lever arm** is the [[perpendicular]] distance from the pivot to that line."},
 {t:"vars",vars:[["τ","torque magnitude, in N·m"],["F","force magnitude, in N"],["d","shortest distance from the pivot to the line of action, in m"]]},
 {t:"eq",eq:"τ = Fd",cap:"About the pivot, for a force in the plane of rotation"}]});

/* ---------- vocab2 · Edges and fits ---------- */
/* 0 · Terms → compare, Fill "at an angle". */
rc98("vocab2",0,{p:[
 {t:"p",x:"A sharp edge can be shaped to ease assembly or remove the sharp corner."},
 {t:"p",x:"A **chamfer** cuts the edge [[at an angle]]."},
 {t:"p",x:"In cross-section the chamfer is a straight bevel. A **fillet** makes a rounded blend where surfaces meet."}]});

/* 1 · Terms → compare → Guess (clearance). H7 and g6 are ISO class labels: 7 and 6 are tolerance grades. A g shaft's upper deviation is negative and an H hole's lower deviation is zero. */
rc98("vocab2",1,{p:[
 {t:"p",x:"**H7/g6** gives the tolerance classes for a hole and shaft with the same nominal size. A tolerance band is the range of sizes a part is allowed to have."},
 {t:"p",x:"Uppercase **H** marks the hole and lowercase **g** marks the shaft. The letter places the band relative to nominal size. The grade sets its width for that size."},
 {t:"p",x:"Even the largest g6 shaft is smaller than the smallest H7 hole. There is always a gap, so this is a **clearance fit**."},
 {t:"p",x:"An **interference fit** has a shaft bigger than the hole, as in a press fit. A **transition fit** can give a gap or overlap depending on the actual sizes."}],
 g:{at:2,q:"With H7/g6, how do the allowed hole and shaft sizes compare?",o:[
  ["Always a gap",1,"The smallest H hole is at nominal size. Even the largest g shaft is below nominal."],
  ["Gap or overlap",0,"That can happen when size bands overlap. The H hole's band lies above the g shaft's band."],
  ["Always overlap",0,"That would require the shaft to be larger than the hole. The g shaft is below nominal."]]}});

/* ---------- vocab3 · Gears and drawings ---------- */
/* 0 · Definition → consequence, Guess (lost motion on reversal). */
rc98("vocab3",0,{p:[
 {t:"p",x:"Gear teeth push against the sides of the teeth they mesh with. These sides are the **tooth flanks**. A little clearance helps the teeth turn without jamming."},
 {t:"p",x:"On reversal the driving gear moves through the gap before the opposite tooth flanks meet. The driven gear can briefly stay still."},
 {t:"p",x:"This clearance between mating tooth flanks is **backlash**. **Lost motion** is the movement of the driving gear that the driven gear does not follow."}],
 g:{at:1,q:"Reverse the driving gear under a light resisting load. When does the driven gear start to follow?",o:[
  ["After a short delay",1,"The driving teeth cross the clearance before pushing on the opposite flanks."],
  ["As soon as it reverses",0,"The flanks that were touching separate first. The opposite flanks still have a gap to close."]]}});

/* 1 · Terms → example, Fill "relative to". */
rc98("vocab3",1,{p:[
 {t:"p",x:"A **datum feature** is a real part surface or shape picked as a reference, such as the flat base of a bracket."},
 {t:"p",x:"A **datum** is the ideal reference taken from that feature, such as a perfectly flat plane established from the base."},
 {t:"p",x:"In geometric dimensioning and tolerancing (GD&T), inspectors check features [[relative to]] the datums named for those checks."},
 {t:"p",x:"For example, inspectors can set the base on a flat plate and check a hole's height from that plane."}]});

/* ---------- vocab4 · Manufacturing talk ---------- */
/* 0 · Definition → example, Fill "one way". The existing lesson-level MMC figure appears here and does not answer the Fill. */
rc98("vocab4",0,{p:[
 {t:"p",x:"A physical design feature can stop an assembly error before it happens."},
 {t:"p",x:"A plug with a locating tab fits only [[one way]]."},
 {t:"p",x:"The tab lines up with a matching slot. Turn the plug the wrong way and the tab blocks it."},
 {t:"take",x:"This is **poka-yoke**, or mistake-proofing. It can prevent an error or make the error obvious so it can be caught."}]});

/* 1 · Compare terms, no interaction. The hole example is already drawn in the figure on card 0. */
rc98("vocab4",1,{p:[
 {t:"p",x:"**Maximum material condition** (MMC) is the allowed size that leaves the most material in the part."},
 {t:"p",x:"A hole leaves the most material in the part at its smallest allowed diameter. A shaft contains the most material at its largest allowed diameter."}]});

/* ---------- talk-margin · Margin and derating ---------- */
/* 0 · Plain text, Fill "more than". */
rc98("talk-margin",0,{p:[
 {t:"p",x:"**Demand** is what a part is expected to carry. **Capacity** is what it can carry up to a chosen limit."},
 {t:"p",x:"Engineers usually design in [[more than]] the capacity they expect to need."},
 {t:"p",x:"The extra room can absorb some uncertainty in the load estimate or the material."}]});

/* 1 · Definition → worked example, no interaction. For yield, 300 MPa / 120 MPa = 2.50. */
rc98("talk-margin",1,{p:[
 {t:"p",x:"The **factor of safety** is capacity divided by demand. Use the same units for both and name the limit you are checking."},
 {t:"giv",lab:"Check against yielding",rows:[["","300","MPa at yield"],["","120","MPa applied"]]},
 {t:"step",f:"300 / 120",v:"2.50",u:"",fin:1},
 {t:"p",x:"The yield stress is 2.50 times the working stress. This ratio checks one limit for one load case."}]});

/* 2 · Legend → formula → threshold, Guess (negative margin). 300/(100 × 1.50) − 1 = +1.00; 300/(120 × 3) − 1 = −0.1667. */
rc98("talk-margin",2,{p:[
 {t:"vars",vars:[["M","margin of safety"],["A","allowable stress before the required factor"],["S","working stress"],["F","required factor of safety"]]},
 {t:"eq",eq:"M = A / (S F) − 1",cap:"Same load case and limit. Use the same stress units."},
 {t:"p",x:"Zero meets the requirement exactly. Negative margin means the design falls short of the required factor."},
 {t:"p",x:"Use 300 MPa allowable, 100 MPa working stress and a required factor of 1.50."},
 {t:"step",f:"300 / (100 × 1.50) − 1",v:"+1.00",u:"",fin:1}],
 g:{at:2,q:"The actual factor is 2.50 and the requirement is 3. What is the sign of the margin?",o:[
  ["Positive",0,"The actual factor has to clear the required factor. Dividing 2.50 by 3 gives less than 1."],
  ["Negative",1,"The actual factor is below the required one, so subtracting 1 from their ratio gives a negative result."]]}});

/* 3 · Definition → worked value, Fill "below". 50% × 16 V = 0.50 × 16 V = 8.00 V. */
rc98("talk-margin",3,{p:[
 {t:"p",x:"A component's **rating** is a limit stated for specific operating conditions."},
 {t:"p",x:"**Derating** means setting a working limit [[below]] that rating, often to improve reliability."},
 {t:"p",x:"Some designs use a half-voltage rule for ceramic capacitors, which store charge. The limit depends on the part and the design guidance."},
 {t:"vt",l:"Half of a 16 V rating",v:"8.00",u:"V"}]});

/* 4 · Cause and effect, Guess (margin shrinks as actual load rises). For fixed A and F, increasing S increases the denominator of A/(SF). */
rc98("talk-margin",4,{p:[
 {t:"p",x:"Loads are estimates. Materials vary from part to part, and models simplify the real assembly."},
 {t:"p",x:"With the same allowable stress and required factor, a higher working stress leaves less margin."},
 {t:"p",x:"That is one reason to budget margin while the loads and materials are still uncertain."}],
 g:{at:1,q:"A revised load raises the working stress. The allowable stress and required factor stay fixed. What happens to margin?",o:[
  ["It grows",0,"The allowable strength stays fixed. More of it is needed to cover the higher demand."],
  ["It shrinks",1,"The required factor multiplies a larger stress, reducing the ratio of allowable to factored stress."]]}});

/* 5 · Shop talk → meaning, no interaction. Fifty percent is 50/100 = 0.50; the quote specifies a limit of half rated voltage. */
rc98("talk-margin",5,{p:[
 {t:"p",x:"“Margin went negative on that joint.” The calculated factor of safety is below the one required for that load case."},
 {t:"p",x:"“We derate caps to fifty percent on voltage.” The capacitors run at no more than half their rated voltage."},
 {t:"p",x:"“What factor are we holding on yield?” What ratio of yield stress to working stress does the design have to meet?"}]});

/* ---------- talk-numbers · Numbers out loud ---------- */
/* 0 · Plain text, no interaction. */
rc98("talk-numbers",0,{p:[
 {t:"p",x:"Engineers use spoken shorthand for tiny dimensions and for ratios."},
 {t:"p",x:"The same word can mean a different quantity outside the shop. Confirm the units before cutting a part or recording a measurement."}]});

/* 1 · Definition → conversion, no interaction. 1 in = 25.4 mm exactly; 0.001 × 25.4 mm = 0.0254 mm = 25.4 µm. */
rc98("talk-numbers",1,{p:[
 {t:"p",x:"In inch-based shop talk, a **thou** or a **mil** means a thousandth of an inch."},
 {t:"vt",l:"One mil or thou · 0.001 in",v:"25.4",u:"µm"},
 {t:"p",x:"You may hear mils for circuit-board trace widths and thou for machining cuts or sheet thickness."}]});

/* 2 · Definition → conversion, Guess (2.54 µm). 0.1 × 0.001 in = 0.0001 in = 2.54 µm; distractors use 25.4 µm or 10 × 25.4 µm. */
rc98("talk-numbers",2,{p:[
 {t:"p",x:"For finer measurements in an inch-based shop, machinists divide a thou into ten equal steps."},
 [{t:"p",x:"A shop **tenth** is one tenth of a thou."},
  {t:"vt",l:"One shop tenth · 0.0001 in",v:"2.54",u:"µm"}]],
 g:{at:1,q:"A thou is 25.4 µm. How wide is one of those steps?",o:[
  ["2.54 µm",1,"Dividing 25.4 µm by ten gives 2.54 µm for each step."],
  ["25.4 µm",0,"That is the full thou. Each step spans a tenth of it."],
  ["254 µm",0,"That multiplies by ten. Dividing the thou into steps makes each step smaller."]]}});

/* 3 · Terms → scale, no interaction. 10⁻⁶ m / 10⁻³ m per mm = 0.001 mm; 70 µm = 0.070 mm (illustrative hair diameter); mega = 10⁶. */
rc98("talk-numbers",3,{p:[
 {t:"p",x:"A **micron** is a micrometre (µm). It is one thousandth of a millimetre."},
 {t:"p",x:"A human hair might be about 70 µm across. The thickness varies from hair to hair."},
 {t:"p",x:"In electronics, a resistor marked **one meg** has a resistance of one megohm, or one million ohms."}]});

/* 4 · Terms → ratios, Guess (about half the power). 10^(20/20) = 10; 10^(40/20) = 100; 10^(−3/10) = 0.5012. For equal resistances, power is proportional to voltage squared. */
rc98("talk-numbers",4,{p:[
 {t:"p",x:"**Decibels** (dB) express ratios on a logarithmic scale. If you add two changes in dB, you multiply the corresponding ratios."},
 {t:"p",x:"For power, down 3 dB means about half the original power. The multiplier is $10^{-3/10}$."},
 {t:"p",x:"To recover a power ratio, divide the dB change by ten and raise ten to that power."},
 {t:"p",x:"For a voltage ratio, divide the voltage gain in dB by twenty and raise ten to that power. A gain of 20 dB gives ten times the voltage. At 40 dB the ratio is a hundred."},
 {t:"p",x:"When the two voltages are across equal resistances, the voltage gain and the power gain have the same dB value."}],
 g:{at:1,q:"A signal is down 3 dB. About how much power remains?",o:[
  ["Half",1,"The power multiplier is ten raised to −3/10, about 0.501."],
  ["A third",0,"The 3 labels the logarithmic change in dB. A third of the power would be a bigger drop."],
  ["A tenth",0,"A tenth of the starting power corresponds to a drop of 10 dB."]]}});

/* 5 · Shop talk → tolerance, Fill "on either side". Each side: 2 × 0.0001 in = 0.0002 in = 5.08 µm. */
rc98("talk-numbers",5,{p:[
 {t:"p",x:"A shop can say “hold it to two tenths” instead of spelling out a tiny dimensional tolerance."},
 {t:"p",x:"If the drawing says **plus or minus** two shop tenths, the allowance applies [[on either side]] of the target."},
 {t:"vt",l:"Symmetric shop tolerance",v:"±5.08",u:"µm"},
 {t:"p",x:"Read the drawing to confirm whether the tolerance is symmetric or given as separate upper and lower limits."}]});

/* 6 · Shop talk → meaning, no interaction. 5 × 0.001 in × 25.4 mm/in = 0.127 mm; 2 × 2.54 µm = 5.08 µm; 10^(−3/10) = 0.5012. */
rc98("talk-numbers",6,{p:[
 {t:"p",x:"“Take another five thou off.” Remove another 0.127 mm."},
 {t:"p",x:"“Hold that bore to a couple of tenths.” Two tenths is 5.08 µm. Check how that allowance applies to the hole's size on the drawing."},
 {t:"p",x:"“We're down 3 dB at the corner.” At the filter's cutoff frequency, the power is about half its reference value."}]});

/* ---------- req-lang-1 · Shall, will, should, may ---------- */
/* 0 · Plain text, no interaction. */
rc98("req-lang-1",0,{p:[
 {t:"p",x:"A few small words tell the reader what kind of statement they are reading in a requirements document."},
 {t:"p",x:"A sentence might impose an obligation, express a goal, grant permission or record a plan."}]});

/* 1 · Terms, no interaction. The sample document defines its verbs this way. */
rc98("req-lang-1",1,{p:[
 {t:"p",x:"In this lesson's wording convention, **shall** states a binding requirement. It sets an obligation the product or supplier has to meet."},
 {t:"p",x:"**Should** states a goal to aim for."},
 {t:"p",x:"**May** grants permission to act."},
 {t:"p",x:"**Will** records a fact or intent."}]});

/* 2 · Rule → applied example, Guess (a missed goal need not fail acceptance). */
rc98("req-lang-1",2,{p:[
 {t:"p",x:"**Verification** checks whether a requirement was met. The buyer uses that evidence to decide whether to accept what was delivered."},
 {t:"p",x:"In this wording convention, missing a **should** goal alone does not fail acceptance. The binding **shall** requirements define what must pass verification."},
 {t:"p",x:"If quiet operation is essential, give it a measurable limit and write it as a binding requirement."}],
 g:{at:1,q:"A delivered fan misses a quiet-operation “should” goal. Does that miss by itself fail acceptance?",o:[
  ["It must fail",0,"The quiet-operation goal did not set a binding pass criterion."],
  ["It can still pass",1,"A missed goal alone does not count as a failed binding requirement."]]}});

/* 3 · Rule → example, Fill "separately". 20 L/min = 20 × 10⁻³ / 60 m³/s ≈ 3.33 × 10⁻⁴ m³/s; illustrative flow target. */
rc98("req-lang-1",3,{p:[
 {t:"p",x:"“The pump shall deliver 20 L/min and run quietly.” That sentence mixes a flow target with a vague noise condition."},
 {t:"p",x:"Write the obligations [[separately]] so each can have its own check."},
 {t:"p",x:"Give flow its own requirement and state the operating conditions. Give noise its own measurable limit and checking conditions."}]});

/* 4 · Terms → convention, no interaction. */
rc98("req-lang-1",4,{p:[
 {t:"p",x:"Some organizations use **must** for binding requirements in plain-language documents."},
 {t:"p",x:"Define the verb once and use it consistently. A team's requirements convention tells readers how to interpret it."}]});

/* 5 · Shop talk → meaning, no interaction. IP65 is a standard rating code for a dust-tight enclosure protected against water jets. */
rc98("req-lang-1",5,{p:[
 {t:"p",x:"“Is that a shall or a should?” Is it a binding requirement or a goal?"},
 {t:"p",x:"“That's a will statement.” It describes a fact or intent in this document's convention."},
 {t:"p",x:"“Two shalls in one sentence.” Split the obligations so each can be verified on its own."},
 {t:"p",x:"“The enclosure shall meet IP65.” This standard rating calls for an enclosure that keeps out dust and protects against water jets."}]});

/* ---------- req-lang-2 · Write a testable requirement ---------- */
/* 0 · Plain text, Fill "the same". */
rc98("req-lang-2",0,{p:[
 {t:"p",x:"A testable requirement tells people what counts as passing."},
 {t:"p",x:"Given the same result and conditions, two readers should reach [[the same]] decision."},
 {t:"p",x:"The requirement gives both readers a shared pass line."}]});

/* 1 · Worked wording → tolerance, no interaction. 3000 ± 50 gives 2950–3050 rpm; 3000/60 = 50.0 rev/s. The 2 s, 24 V and 25 °C are example limits and conditions. */
rc98("req-lang-2",1,{p:[
 {t:"p",x:"Name the subject, then pick what to measure. Set its value, units and allowed variation. Then state the conditions for that limit."},
 {t:"p",x:"“The unloaded motor shall enter the 3000 ± 50 rpm speed band within 2 s of switch-on, at 24 V supply and 25 °C ambient temperature.”"},
 {t:"p",x:"The tolerance is the allowed variation. Here the speed band runs from 2950 to 3050 revolutions per minute (rpm)."}]});

/* 2 · Vague words → pass line, Guess (agree on a measurable limit). */
rc98("req-lang-2",2,{p:[
 {t:"p",x:"Words like “adequate,” “fast,” “user-friendly,” “minimize” and “as required” can leave the result open to interpretation."},
 {t:"p",x:"Give the latch a shared, measurable opening-force limit and state where and how to apply the force."},
 {t:"p",x:"Then the force reading decides whether the latch passes."}],
 g:{at:1,q:"Two testers disagree on whether a latch is “easy to open.” What change to the plan would resolve that?",o:[
  ["Add a shared force limit",1,"A limit gives both testers the same basis for calling a measurement a pass."],
  ["Add a second identical run",0,"Repeating the run leaves “easy” undefined."],
  ["Add a third opinion",0,"Another opinion still leaves the acceptance criterion open."]]}});

/* 3 · Terms → verification methods, Guess (demonstration). */
rc98("req-lang-2",3,{p:[
 {t:"p",x:"A **verification method** tells the team how it will check the requirement."},
 {t:"p",x:"**Demonstration** shows a function by operating the item and observing what it does. A **test** records measured results from operation."},
 {t:"p",x:"**Inspection** checks by looking or measuring with a gauge. **Analysis** checks by calculation or modeling."}],
 g:{at:1,q:"An operator opens the door one-handed to show it works. No measured data are taken. Which method is that?",o:[
  ["Analysis",0,"Analysis relies on a calculation or model. Here the operator actually uses the door."],
  ["Demonstration",1,"The operator performs the action and observers confirm it works by watching."],
  ["Test",0,"A test in this convention would capture a measurement, such as the force applied."]]}});

/* 4 · Rationale → use, Fill "why it matters". */
rc98("req-lang-2",4,{p:[
 {t:"p",x:"After the requirement and its verification method, add a **rationale**."},
 {t:"p",x:"It records [[why it matters]] to meet that limit."},
 {t:"p",x:"If someone proposes a slower warm-up limit later, the rationale identifies the operation that needs the heater ready."}]});

/* 5 · Shop talk → meaning, no interaction. */
rc98("req-lang-2",5,{p:[
 {t:"p",x:"“What's the pass line on ‘lightweight’?” State the maximum acceptable mass."},
 {t:"p",x:"“Verification method is test.” Operate the item and record the measurements needed to check the requirement."},
 {t:"p",x:"“Put the rationale in.” Record the reason for the limit so the team can evaluate a proposed change."}]});

/* ---------- req-lang-3 · Flow-down, TBD and traceability ---------- */
/* 0 · Plain text, no interaction. */
rc98("req-lang-3",0,{p:[
 {t:"p",x:"A system requirement sets an obligation for the whole design. A team then has to write requirements the individual parts can meet."},
 {t:"p",x:"Each part's requirement should serve a clear purpose in the system."}]});

/* 1 · Definition → mass budget, Fill "among". 5.00 − 0.500 = 4.50 kg; 4.50 − 1.20 − 1.60 − 0.800 = 0.900 kg left for payload. */
rc98("req-lang-3",1,{p:[
 {t:"p",x:"**Flow-down** divides a system requirement into requirements for smaller parts of the system."},
 {t:"p",x:"For a drone, spread the total mass budget [[among]] the frame, battery, motors and payload, with some held back as margin."},
 {t:"p",x:"From a 5.00 kg total, reserve 0.500 kg. That leaves 4.50 kg to allocate."},
 {t:"p",x:"Budget 1.20 kg for the frame, 1.60 kg for the battery and 0.800 kg for the motors. The payload gets the remaining 0.900 kg."},
 {t:"p",x:"Check the sum with every part at its limit. That tells you whether the allocations guarantee the system stays within budget."}]});

/* 2 · Cause and effect, Guess (controller must handle the full-charge voltage). 6 series cells × 4.20 V/cell = 25.2 V. */
rc98("req-lang-3",2,{p:[
 {t:"p",x:"A team picks a **6S** battery pack, meaning six cells connected in series. Their voltages add. These cells charge up to 4.20 V each."},
 {t:"p",x:"A motor controller wired directly to that pack must be able to accept 25.2 V at full charge."},
 {t:"take",x:"A **derived requirement** follows from a design choice or technical constraint."}],
 g:{at:1,q:"A controller is wired directly to this pack. Which input voltage must it accept at full charge?",o:[
  ["4.20 V",0,"That is the voltage of just one cell. The controller sees the complete pack."],
  ["25.2 V",1,"Each of six series cells contributes 4.20 V, so the pack adds up to 25.2 V."]]}});

/* 3 · Definition → consequence, Fill "back to". */
rc98("req-lang-3",3,{p:[
 {t:"p",x:"A **parent** requirement sets a higher-level need. A **child** requirement helps satisfy it."},
 {t:"p",x:"**Traceability** links a child requirement [[back to]] the parent it supports."},
 {t:"p",x:"If the system mass limit changes, follow those links to the frame, battery and other budgets, then recheck affected requirements."},
 {t:"p",x:"An unlinked child is an **orphan**. It might need a link added, or it might be **gold plating**, extra work with no agreed need."}]});

/* 4 · Terms → action, Guess (assign an owner and a date). */
rc98("req-lang-3",4,{p:[
 {t:"p",x:"Requirements can carry status tags while the team works out the values. Check the project's definitions for those tags."},
 {t:"p",x:"For each open tag, assign an owner and a date to settle it. That gives the team a way to track the work."},
 {t:"p",x:"In this convention, **TBR** means “to be resolved.” A working value is in place and awaits confirmation."},
 {t:"p",x:"**TBD** means “to be determined.” A value is still missing."}],
 g:{at:1,q:"A draft current limit still needs approval. Which entry makes that work easier to track?",o:[
  ["An owner and due date",1,"The owner is accountable for resolving it by a date the team can check."],
  ["The last edit date",0,"That tells you when the draft changed. It gives no ownership or deadline for the decision."]]}});

/* 5 · Shop talk → meaning, no interaction. */
rc98("req-lang-3",5,{p:[
 {t:"p",x:"“Who owns that TBD and when does it close?” Name who will supply the missing value and by what date."},
 {t:"p",x:"“That's a derived requirement off the battery choice.” The pack selection determines what the controller needs to handle."},
 {t:"p",x:"“This one has no parent. Is it gold plating?” Check whether it serves a real need and record the link if it does."}]});

/* ---------- req-lang-4 · Contract wording engineers meet ---------- */
/* 0 · Plain text, Fill "takes priority". */
rc98("req-lang-4",0,{p:[
 {t:"p",x:"Engineering contracts define who does the work and which documents describe it."},
 {t:"p",x:"When documents conflict, the contract can say which one [[takes priority]]."},
 {t:"p",x:"For example, the contract may rank the product specification ahead of the drawing."}]});

/* 1 · Terms → consequence, Fill "easy to miss". */
rc98("req-lang-4",1,{p:[
 {t:"p",x:"The **statement of work** (SOW) tells the supplier what work to perform. The **product specification** defines what the product must meet."},
 {t:"p",x:"A product limit buried in the SOW can be [[easy to miss]] when a team plans its checks from the specification."},
 {t:"p",x:"For example, a tester using the specification alone might never see a temperature limit that appears only in the SOW."}]});

/* 2 · Rule → process, Guess (raise the remaining document conflict). */
rc98("req-lang-4",2,{p:[
 {t:"p",x:"Suppose a drawing and a specification give different surface finishes for the same part. The drawing was issued later."},
 {t:"p",x:"Check the **order-of-precedence clause**. It ranks the contract documents and tells you which one governs the conflict."},
 {t:"chain",items:["Check ranking","Follow priority","Raise conflict","Correct"],hl:2}],
 g:{at:2,q:"You have identified which finish governs. What helps prevent the document conflict on the next order?",o:[
  ["Raise it for correction",1,"Reporting the mismatch through the contract process helps get the lower-ranked document corrected."],
  ["Archive both as they stand",0,"Keeping both records preserves the evidence but leaves the two conflicting instructions in place."]]}});

/* 3 · Compare terms, no interaction. */
rc98("req-lang-4",3,{p:[
 {t:"p",x:"**Furnish** means supply the item. **Install** means put the item in place."},
 {t:"p",x:"“Furnish and install” assigns both jobs to the same party."},
 {t:"p",x:"If the supplier buys the valves and the buyer mounts them, say who furnishes them and who installs them."}]});

/* 4 · Contract phrases, Guess (the chooser is unspecified). */
rc98("req-lang-4",4,{p:[
 {t:"p",x:"“Including but not limited to” introduces examples. The clause can cover other items as well."},
 {t:"p",x:"“Calibration and/or training” leaves the choice of service open. Say who chooses, or specify exactly what is owed."}],
 g:{at:1,q:"A contract says to provide “calibration and/or training.” Who does this wording give the choice to?",o:[
  ["The buyer",0,"If the buyer is to decide, the clause needs to say so."],
  ["The supplier",0,"The obligation falls to the supplier, but the phrase by itself does not say who chooses."],
  ["No chooser is named",1,"Write out which services can be selected and assign the choice explicitly."]]}});

/* 5 · Shop talk → meaning, no interaction. */
rc98("req-lang-4",5,{p:[
 {t:"p",x:"“Check the order of precedence.” Use the clause to see which document governs. Follow the contract's process for raising and correcting the mismatch."},
 {t:"p",x:"“Furnish only, or furnish and install?” Check whether the supplier also has to mount the item."},
 {t:"p",x:"“That belongs in the spec.” Put the product limit where it can be traced into verification."}]});

/* ---------- req-lang-5 · Deviations, waivers and MRB ---------- */
/* 0 · Process, Fill "on hold". */
rc98("req-lang-5",0,{p:[
 {t:"p",x:"A part that misses its drawing or specification is **nonconforming**. The team needs a formal decision about whether it can be used."},
 {t:"p",x:"When inspection finds a nonconforming part, record the problem and put the part [[on hold]]."},
 {t:"p",x:"Tag it and keep it apart from accepted parts until the team decides what to do."}]});

/* 1 · Compare terms, Fill "before production". */
rc98("req-lang-5",1,{p:[
 {t:"p",x:"Sometimes a team expects to miss a requirement. Sometimes it discovers the miss after making the parts."},
 {t:"p",x:"In this convention, the team requests a **deviation** [[before production]] for a planned departure."},
 {t:"p",x:"The approval limits the departure to a specified quantity of parts or a specified time period."},
 {t:"p",x:"A **waiver** accepts parts that have already been made and do not meet the requirement."}]});

/* 2 · Terms → consequence, Guess (a one-off approval leaves the baseline in force). */
rc98("req-lang-5",2,{p:[
 {t:"p",x:"Some programs use **variance** as a single term for a deviation or a waiver."},
 {t:"p",x:"The drawing requirement still applies to the next lot. An approved **engineering change** is what revises the requirement itself."},
 {t:"p",x:"If the same feature keeps missing the requirement, review the design and the manufacturing process before deciding what to change."}],
 g:{at:1,q:"A waiver approved the last lot. What applies to the next lot with no new authorization?",o:[
  ["The original drawing limit",1,"The waiver was an exception for the parts already approved."],
  ["The limit used for the waived lot",0,"Waiving one lot does not revise the requirement for future lots."]]}});

/* 3 · Terms → process, no interaction. */
rc98("req-lang-5",3,{p:[
 {t:"p",x:"A **material review board** (MRB) sets the **disposition**, the decision about what happens to a nonconforming part."},
 {t:"p",x:"It can accept the part as is, send it for correction by rework or repair, scrap it to prevent use, or return it to the supplier."},
 {t:"chain",items:["Find","Tag and hold","Set disposition","Act and record"],hl:2}]});

/* 4 · Compare terms, Guess (rework requires full conformance). */
rc98("req-lang-5",4,{p:[
 {t:"p",x:"A shop made a hole too wide. It fitted a sleeve inside to restore the intended diameter, and the part works."},
 {t:"p",x:"**Rework** makes the part meet all drawing requirements again. If the drawing calls for a plain hole, the sleeve still departs from it."},
 {t:"p",x:"Making a part usable while it still departs from the drawing is a **repair**. The program may require customer approval."}],
 g:{at:1,q:"What would the shop need to show to call the job rework?",o:[
  ["The hole works as intended",0,"A usable hole can still depart from the drawing. Check whether the drawing permits the sleeve."],
  ["The part meets the drawing",1,"Rework restores full conformance. Check the whole drawing, including any restrictions on the sleeve."]]}});

/* 5 · Shop talk → meaning, no interaction. The illustrative deviation covers exactly fifty housings. */
rc98("req-lang-5",5,{p:[
 {t:"p",x:"“We'll need a deviation for the next fifty housings.” Get approval before making those housings outside the requirement."},
 {t:"p",x:"“MRB dispositioned it as repair.” The authorized fix makes the part usable while leaving a departure from the drawing."},
 {t:"p",x:"“Don't waive it every lot. Change the drawing.” If the requirement needs to change, process an engineering change."}]});

/* ---------- req-lang-6 · Limits, bounds and ambiguity ---------- */
/* 0 · Plain text, no interaction. */
rc98("req-lang-6",0,{p:[
 {t:"p",x:"A **bound** is the edge of the allowed range. Words such as “within,” “up to” and “between” need clear limits."},
 {t:"p",x:"Say whether a reading exactly at a bound passes. For a percentage limit, name the amount the percentage is taken from."}]});

/* 1 · Compare limits, Guess (the bound is included). At the illustrative 50 °C limit, equality satisfies ≤ and fails <. */
rc98("req-lang-6",1,{p:[
 {t:"p",x:"A temperature requirement says “shall not exceed 50 °C.”"},
 {t:"p",x:"Exactly 50 °C passes. Use $≤ 50 °C$ to include that limit."},
 {t:"p",x:"“Less than 50 °C” means $< 50 °C$. The value at the bound is excluded."}],
 g:{at:1,q:"The measurement is exactly 50 °C. Does it meet a “shall not exceed 50 °C” requirement?",o:[
  ["It passes",1,"Exceed means go above. Equality is allowed."],
  ["It fails",0,"That would be true for “less than 50 °C”. This wording includes the bound."]]}});

/* 2 · Reference → compare, Fill "at every reading". 0.0500 × 100 kPa = 5.00 kPa; 0.0500 × 20.0 kPa = 1.00 kPa. */
rc98("req-lang-6",2,{p:[
 {t:"p",x:"“Within 5%” needs a reference, such as the target value, the current reading or the sensor's full measurement span."},
 {t:"p",x:"With a full span of 100 kPa, ±5% of full scale allows ±5.00 kPa [[at every reading]]."},
 {t:"p",x:"At a 20.0 kPa reading, the full-scale allowance is still ±5.00 kPa. An allowance of ±5% of reading gives ±1.00 kPa there."}]});

/* 3 · Compare scope, Guess (pump passes its bench capability check). Illustrative flow 20 L/min ≈ 3.33 × 10⁻⁴ m³/s. */
rc98("req-lang-6",3,{p:[
 {t:"p",x:"A pump reaches 20 L/min on a bench at the specified conditions. Once installed it delivers less because the piping restricts flow."},
 {t:"p",x:"A **capability** requirement checks what the pump can do under named conditions. This pump meets a 20 L/min target specified for the bench."},
 {t:"p",x:"To require that flow in service, write an **installed performance** requirement with the relevant operating conditions."}],
 g:{at:1,q:"The contract requires a flow of 20 L/min on the test bench. How should the team record this result?",o:[
  ["The requirement is met",1,"The pump reached the required flow under the conditions the contract names."],
  ["The requirement is missed",0,"That uses the installed flow to judge a requirement written for the test bench."]]}});

/* 4 · Rewrite → example, Fill "who does it". */
rc98("req-lang-6",4,{p:[
 {t:"p",x:"“The data shall be archived.” The sentence starts with the thing receiving the action."},
 {t:"p",x:"Name [[who does it]] so the team can assign and verify the obligation."},
 {t:"p",x:"“The ground station shall archive the data.” This replaces the original **passive voice** with an instruction that names the actor."}]});

/* 5 · Shop talk → meaning, no interaction. Fifty refers to the example bound of 50 °C, and five percent means 5/100. */
rc98("req-lang-6",5,{p:[
 {t:"p",x:"“Five percent of what?” Name the reading, full scale or other reference used to calculate the allowed error."},
 {t:"p",x:"“Is fifty inclusive?” Say whether equality at that limit passes."},
 {t:"p",x:"“Who's the subject of that shall?” Name the part or team that has to do the work."}]});

/* question fixes from review */
/* Shop vocab question fixes, reviewed against b162. Question keys and types are preserved. */

/* vocab1#0 · Focus on the bearing application so other types of bushing do not fit the question. */
qfix("vocab1",0,/^A bushing is/,q=>{
 q.q="In a shaft support, what is a bushing?";
 q.why="A bushing lines the housing and provides the shaft's sliding surface. A threaded insert provides threads, a coupling joins shafts, and a locating collar controls movement along the shaft.";
});

/* vocab1#1 · The distance is to the force's line of action. */
qfix("vocab1",1,/^Torque is/,q=>{
 q.q="How do you find the magnitude of torque from a force acting in the plane of rotation?";
 q.ans="Force × shortest distance from the pivot to the force's line of action";
 q.why="Torque measures turning effect in N·m. A constant force times displacement along that force gives work. Energy per time is power, and force per area is pressure.";
});

/* vocab2#0 · A circular hole chamfer can be conical, so describe the profile. */
qfix("vocab2",0,/^A chamfer differs/,q=>{
 q.q="In a cross-section through an edge, how does a chamfer differ from a fillet?";
 q.ans="It replaces the corner with a straight bevel";
 q.wrong=["It rounds the corner into a smooth curve","It cuts a groove at the end of a thread","It leaves the original sharp corner in place"];
 q.why="A chamfer makes a straight bevel in cross-section. A rounded blend is a fillet. A thread relief makes a groove, and an unchanged corner has neither a bevel nor a blend.";
});

/* vocab2#1 · Explain what excludes a transition fit and both interference options. */
qfix("vocab2",1,/^A hole is 10 H7/,q=>{
 q.why="The smallest H7 hole is 10 mm, and even the largest g6 shaft is smaller. A transition fit can give clearance or interference. Both a press fit and a locational interference fit need size overlap.";
});

/* vocab3#0 · Distinguish tooth play from shaft motion, noise and deflection. */
qfix("vocab3",0,/^Backlash in a gear train/,q=>{
 q.why="Tooth clearance helps the gears turn without jamming, and the driving gear takes up that clearance when it reverses. Axial play is motion along the shaft. Whine is sound, and bending is tooth deflection under load.";
});

/* vocab3#1 · Distinguish the ideal reference from other drawing features. */
qfix("vocab3",1,/^A datum on a drawing/,q=>{
 q.ans="An ideal reference established from a real part feature";
 q.why="A datum gives inspectors a shared reference to locate or orient features. A tolerance zone bounds allowed variation, a material condition modifier changes how a tolerance applies, and a surface finish symbol describes texture.";
});

/* vocab4#0 · Ask for an example of prevention in assembly. */
qfix("vocab4",0,/^Poka-yoke in design means/,q=>{
 q.q="Which design feature is an example of physical poka-yoke during assembly?";
 q.ans="A keyed connector that mates in only one orientation";
 q.why="The key blocks incorrect assembly. Tight tolerances limit size variation, a redundant load path helps carry loads after a failure, and heat treatment changes material properties.";
});

/* vocab4#1 · The question figure labels the answer. The lesson already shows the figure. */
qfix("vocab4",1,/^The maximum material condition/,q=>{
 delete q.fig;
 q.why="The smallest allowed hole removes the least material. The largest hole removes the most. Roundness describes shape, and nominal is the reference size, which need not be at either limit.";
});

/* talk-margin#1 · Disambiguate the allowable and explain the +0.5 distractor. */
qfix("talk-margin",1,/^Allowable stress is 300 MPa/,q=>{
 q.q="The stress limit is 300 MPa before the required factor is applied. The working stress is 100 MPa and the required factor is 1.50. What is the margin of safety?";
 q.ans="+1.00";
 q.why="300 / (100 × 1.50) − 1 = +1.00. +2.0 skips the required factor, +3.0 is the unfactored capacity-to-demand ratio, and +0.5 comes from subtracting the factor from that ratio's excess over 1.";
});

/* talk-margin#3 · Distinguish derating from qualification, burn-in and overdrive. */
qfix("talk-margin",3,/We run the part well below/,q=>{
 q.why="Derating sets a working limit below a rating. Qualification shows a design meets requirements, burn-in runs parts early to screen out weak ones, and overdrive pushes a part beyond its normal operating level.";
});

/* talk-margin#4 · A calculated shortfall needs disposition and does not predict failure by itself. */
qfix("talk-margin",4,/Margin went negative on that joint/,q=>{
 q.why="The working stress times the required factor exceeds the stress limit. The check falls short and needs formal disposition before acceptance. It does not by itself predict breakage or say the joint was removed.";
});

/* talk-numbers#1 · Ask for the unit conversion, independent of tolerance-band conventions. */
qfix("talk-numbers",1,/^A machinist says/,q=>{
 q.q="In an inch-based machine shop, how many inches is a couple of tenths?";
 q.why="A shop tenth is 0.0001 in, one tenth of a thou. Two shop tenths make 0.0002 in, or 5.08 µm. Counting tenths or hundredths of an inch uses too large a step, and 0.2 mm switches to a different unit and size.";
});

/* talk-numbers#3 · Explain each spoken unit and include the quantity named by meg. */
qfix("talk-numbers",3,/^Match the spoken unit/,q=>{
 q.q="Match each shop or electronics expression to its value.";
 q.why="A mil is a thousandth of an inch. A micron is a thousandth of a millimetre. A shop tenth is one tenth of a mil. For resistance, a meg is a million ohms.";
});

/* talk-numbers#4 · A 3 dB drop leaves 50.12% of the power. */
qfix("talk-numbers",4,/^A signal is .*down 3 dB/,q=>{
 q.ans="It has dropped to about half";
 q.why="The power multiplier is 10^(−3/10) ≈ 0.501. The 3 is a change in dB, never a percent or a divisor. One third would be about −4.77 dB and one tenth would be −10 dB.";
});

/* talk-numbers#5 · Replace the undefined shop expression with a taught unit. */
qfix("talk-numbers",5,/Shave another five thousandths/,q=>{
 q.wrong[2]="Take another five millimetres off.";
 q.why="Five thou is 0.005 in, or 0.127 mm. Five shop tenths is 0.0005 in, five micrometres is 0.005 mm, and five millimetres would remove far more.";
});

/* req-lang-1#2 · Give a workplace statement to interpret without supplying the interpretation. */
qfix("req-lang-1",2,/will, not a shall/,q=>{
 q.q="In this lesson's requirements convention, how would you read “The buyer will provide a test fixture”?";
 q.ans="The sentence records the buyer's plan without adding a binding verification item.";
 q.why="In this document's convention, “will” records fact or intent. “Shall” sets a binding requirement, “should” marks a goal, and “may” gives permission. A project can define “must” for binding requirements.";
});

/* req-lang-1#3 · A permission line is also outside the scope of requirement verification. */
qfix("req-lang-1",3,/^A spec extract/,q=>{
 q.q="Which line mixes a binding obligation with a goal and needs to be split?";
 q.why="The display line mixes a vague readability requirement with a styling goal. Name the viewing distance and lighting for the readability check. The enclosure and fan lines each give one requirement, and the fastener line gives one permission.";
});

/* req-lang-1#4 · The document's policy determines permitted verbs. */
qfix("req-lang-1",4,/^A document writes/,q=>{
 q.ans="It works if the governing style allows it and the document defines it consistently";
 q.why="Some styles use “must” for a binding requirement. The governing style and a clear definition settle its meaning. “Must” does not by itself signal a goal or set a payment term.";
});

/* req-lang-2#0 · Specify a reproducible opening force measurement. */
qfix("req-lang-2",0,/^Which requirement can be verified as written/,q=>{
 q.lines[1]="From fully latched, the latch shall release with a pull of at most 20 N at the handle center, perpendicular to the door.";
 q.ans=q.lines[q.bad];
 q.why="This line sets the starting state, the point and direction of the pull, and the maximum force. “Easy,” “as quickly as possible” and “adequate” give no measurable pass line.";
});

/* req-lang-2#2 · Distinguish proof by analysis from a request for a later measured check. */
qfix("req-lang-2",2,/Verification is by analysis/,q=>{
 q.ans="Use calculation or modeling for verification and plan a measured check later.";
 q.why="Analysis uses calculation or modeling. The customer also asks for a later run with measurements. A visual check is inspection, a demonstration shows operation by observation, and a design review or audit does not supply the requested measured run.";
});

/* req-lang-2#5 · Test the lesson's drafting sequence rather than claim a universal process. */
qfix("req-lang-2",5,/^Order the steps for turning a vague need/,q=>{
 q.q="Put this lesson's checklist for drafting a testable requirement in order.";
});

/* req-lang-3#1 · Explain the difference between missing traceability and other missing fields. */
qfix("req-lang-3",1,/requirement’s an orphan/,q=>{
 q.why="An orphan has no link to a parent. It may support a need whose link is missing, or be extra work with no agreed need. Missing a verification method, a working value or a supplier does not establish whether a parent link exists.";
});

/* req-lang-3#2 · Scope the project convention and distinguish each status. */
qfix("req-lang-3",2,/^The spec says .*TBR/,q=>{
 q.q="In a project using this lesson's status convention, the spec says “max current 2.0 A (TBR)”. What does the tag tell you?";
 q.why="TBR means “to be resolved.” The 2.0 A value is provisional and needs confirmation. A value still to be chosen would be TBD. Neither final approval nor a test-only restriction follows from TBR.";
});

/* req-lang-3#3 · Explain the design dependency without implying the two types cannot trace to each other. */
qfix("req-lang-3",3,/We picked a 6S battery/,q=>{
 q.why="The series pack choice creates a voltage limit for the controller. The customer did not directly specify that limit. It has not been waived, and it can trace to the system need the controller supports.";
});

/* req-lang-3#4 · The allocations total 5.20 kg at their limits against a 5.00 kg cap. */
qfix("req-lang-3",4,/^Review this mass flow-down/,q=>{
 q.q="Use the first line as the system cap. Add the component limits from top to bottom. Which line first pushes the running total above the cap?";
 q.why="Frame and battery add to 2.80 kg. Adding the payload limit gives 5.20 kg before motors or margin. The actual parts could weigh less. These allocations fail to guarantee the 5.00 kg cap when every component reaches its limit.";
});

/* req-lang-4#0 · Ask the learner to apply the ranking to work in the shop. */
qfix("req-lang-4",0,/Per the order of precedence/,q=>{
 q.q="“The finish callouts disagree. The precedence table lists the specification above the drawing.”";
 q.why="The ranking governs the conflict. Issue date, the supplier's preference and a drawing note do not override the agreed ranking.";
});

/* req-lang-4#2 · Identify buyer and supplier without spelling out the contract terms in the prompt. */
qfix("req-lang-4",2,/You buy the valves/,q=>{
 q.q="A buyer says to a supplier, “You buy the valves. We'll mount them.” Which clause captures the arrangement?";
 q.ans="The supplier shall furnish the valves. The buyer shall install them.";
 q.why="The supplier furnishes the valves and the buyer installs them. Giving both jobs to the supplier, assigning it installation alone or making supply optional would change the deal.";
});

/* req-lang-4#3 · Ask about the scope of the obligation, rather than predicting a dispute. */
qfix("req-lang-4",3,/^Contract extract/,q=>{
 q.q="In this extract, which line leaves it unclear what the supplier owes?";
 q.why="“And/or” leaves open whether calibration, training or both are owed and who chooses. The other lines identify the required file formats, procedure revision or payment timing.";
});

/* req-lang-4#4 · State the assumption under which the product limit can be missed. */
qfix("req-lang-4",4,/^A temperature limit appears only/,q=>{
 q.ans="It may be missed if verification is planned from the specification alone";
 q.why="A team that checks only the product specification could miss a limit written in the statement of work. Where the limit is written does not by itself change its value, who owes it or whether it is enforceable.";
});

/* req-lang-4#5 · Make the dependencies clear within the example workflow. */
qfix("req-lang-4",5,/^A drawing and the specification disagree/,q=>{
 q.items=[
  "Find the order-of-precedence clause",
  "Use that clause to decide which finish governs",
  "Send the conflict and the decision to the other party",
  "Resolve the report by correcting the affected document"
 ];
 q.why="The clause establishes the ranking. Use it to decide which finish governs, report the conflict with that decision, and resolve the report by correcting the affected document.";
});

/* req-lang-5#0 · Describe the outcome of scrap without prescribing the method. */
qfix("req-lang-5",0,/^Match each MRB disposition/,q=>{
 q.pairs[3][1]="Removed from usable stock and kept out of service";
 q.why="Use as is accepts the part without changes. Rework restores full conformance. Repair makes it usable while a departure remains. Scrap removes it from usable stock and prevents it from returning to service.";
});

/* req-lang-5#1 · Narrow the request to a temporary lot-specific departure. */
qfix("req-lang-5",1,/^Before production starts/,q=>{
 q.q="Before making 40 castings, a supplier expects to miss a wall-thickness callout. Which request would authorize a departure for only that planned lot?";
 q.why="An approved deviation permits a specific departure before manufacture. A waiver and an after-inspection disposition deal with existing parts. A permanent drawing change would apply beyond this lot.";
});

/* req-lang-5#2 · Repeated waivers merit investigation. A lasting drawing revision requires an engineering change. */
qfix("req-lang-5",2,/fourth waiver on this callout/,q=>{
 q.q="“That's the fourth waiver on this callout. Bring it to change control.”";
 q.ans="Investigate the repeated misses and revise the requirement through an approved change if needed.";
 q.why="Recurring misses can come from the process or from the requirement. A formal engineering change can revise an unsuitable requirement. Scrapping this stock, changing supplier or rewriting the test would each assume a cause before it is known.";
});

/* req-lang-5#3 · Explain the remaining disposition options. */
qfix("req-lang-5",3,/We machined the bore oversize/,q=>{
 q.why="The sleeve restores use while the part still departs from the drawing, so it is a repair. Rework restores full conformance. A deviation authorizes a departure in advance, and scrapping removes the part from usable stock.";
});

/* req-lang-5#4 · Use distinct cases and give a realistic rework path to full conformance. */
qfix("req-lang-5",4,/^Review this nonconformance record/,q=>{
 q.q="These entries concern different brackets. Which entry misstates what its disposition does?";
 q.lines[0]="Finding: a pilot hole was left undersize.";
 q.lines[1]="Disposition: rework by finishing the pilot hole and verifying all drawing limits.";
 q.lines[2]="Disposition: repair with a bushing and the required customer approval.";
 q.lines[3]="Disposition: use as is. This waiver updates the drawing.";
 q.ans=q.lines[q.bad];
 q.wrong=q.lines.filter((_,i)=>i!==q.bad);
 q.why="The waiver authorizes acceptance of the affected part. Updating the drawing needs a separate engineering change. The finding records the issue, the rework restores conformance, and the authorized repair can restore use with a departure.";
});

/* req-lang-6#2 · Test scope from the stated conditions instead of stating the answer in the quote. */
qfix("req-lang-6",2,/That’s a capable-of requirement/,q=>{
 q.q="“Use the bench data for the pump's flow requirement. We'll check the pump again after installation.” What is the scope of the first check?";
 q.ans="The pump's ability to reach the target flow under the stated bench conditions.";
 q.wrong=[
  "The installed system's ability to reach the target flow.",
  "The drawing's inclusion of a flow specification.",
  "The supplier's declaration of the pump's rated flow."
 ];
 q.why="The bench check verifies that the pump can meet the flow requirement at the specified conditions. It neither measures the installed system nor relies on drawing notes or a supplier claim.";
});

/* req-lang-6#3 · Name the responsible device and keep the specified cadence. */
qfix("req-lang-6",3,/Somebody needs to back up/,q=>{
 q.q="The team assigns nightly log backups to its server. Which wording makes this an obligation and assigns it to the responsible device?";
 q.ans="The server shall back up the logs once per night.";
 q.wrong=["The logs shall be backed up once per night.","Logs should be backed up nightly as needed.","The logs will be backed up once per night."];
 q.why="The active “shall” line binds the server to a nightly backup. The passive “shall” line leaves the actor unnamed. In this convention, “should” sets a goal and “will” records intent.";
});

/* req-lang-6#4 · Remove a second ambiguity about the pressure reference. 2 bar = 200 kPa. */
qfix("req-lang-6",4,/^Review these limits/,q=>{
 q.lines[1]="Flow shall be at least 20 L/min at an inlet gauge pressure of 200 kPa.";
 q.wrong=q.lines.filter((_,i)=>i!==q.bad);
 q.why="“Within 1%” gives no reference for calculating the allowed error. The voltage line gives a target and tolerance, the flow line specifies its pressure condition, and the temperature line gives an inclusive maximum.";
});

/* ======== cards · plain (from origin/codex-cards-plain, 8e68c62) ======== */
/* ===== Codex: reveal cards for Engineer, translated (against b162) =====
   1. All 14 cards of translated-jobs and translated-words as reveal cards (rc98, format in v98.js;
      style catalogue in docs/LEARNING_DESIGN.md).
      Guess on 4 cards (jobs 2, 4; words 3, 5), Fill on 4 (jobs 3, 6; words 1, 2), 6 with neither. */

/* ---------- translated-jobs · Who does what ---------- */
/* 0 · Plain text, no interaction. */
rc98("translated-jobs",0,{p:[
 {t:"p",x:"A handheld device has a case, a circuit board that connects its electronic parts and code that tells it what to do."},
 {t:"p",x:"Different engineers work on different parts of the same device. Their work has to fit together."}]});

/* 1 · Plain text with example, no interaction. */
rc98("translated-jobs",1,{p:[
 {t:"p",x:"**Mechanical engineers** design the physical parts. They decide what shape the parts should be and how to make them."},
 {t:"p",x:"They check whether parts can take the forces on them, where heat goes and whether moving parts have room to move."},
 {t:"p",x:"On a handheld device, they might design a case that can take a drop and still open for repair."}]});

/* 2 · Plain text, Guess (electrical engineering checks power and signals on the board). */
rc98("translated-jobs",2,{p:[
 {t:"p",x:"A device turns off whenever its motor starts, even though the battery still has charge. The team suspects that power to the board drops."},
 {t:"p",x:"An **electrical engineer** checks power on the board. Electrical engineers design circuits, paths that deliver power and carry signals, or messages between parts."},
 {t:"p",x:"They might check whether starting the motor leaves the board with too little power to stay on."}],
 g:{at:1,q:"Who would lead the check on power reaching the board?",o:[
  ["Mechanical engineer",0,"The motor's moving parts are a mechanical concern. The power reaching the board is an electrical concern."],
  ["Electrical engineer",1,"Power delivery to the board is part of the electrical design."]]}});

/* 3 · Definition with example, Fill "inside". */
rc98("translated-jobs",3,{p:[
 {t:"p",x:"**Firmware** is code that runs [[inside]] the device and works directly with its physical parts, or hardware."},
 {t:"p",x:"When you press a button, the code on the board can read that signal and tell a light to turn on."},
 {t:"p",x:"A firmware engineer decides what the device does with the signals its circuits carry."}]});

/* 4 · Scenario → definition, Guess (teams need a shared signal connection). */
rc98("translated-jobs",4,{p:[
 {t:"p",x:"One board sends a temperature reading to another board over a wire. A different team designs each board."},
 {t:"p",x:"The teams need to agree where the wire connects. An **interface** is where parts meet and how they interact there."},
 {t:"p",x:"**Systems engineers** coordinate those agreements and the **requirements**, the things the whole device must do."}],
 g:{at:1,q:"What must both teams agree on to send the reading?",o:[
  ["Where the signal wire connects",1,"Both teams must connect the wire at the points that send and receive the reading."],
  ["Where every part on each board goes",0,"Each team can lay out its own board once both teams agree how to connect them."]]}});

/* 5 · Definitions with examples, no interaction. */
rc98("translated-jobs",5,{p:[
 {t:"p",x:"**Test engineers** check whether a design meets its requirements. They look for failures under conditions the device is meant to handle."},
 {t:"p",x:"They might try starting it in the cold and record whether it starts as required."},
 {t:"p",x:"**Board bring-up** means getting a new board working. The team powers it up for the first time and checks its functions one by one."}]});

/* 6 · Workplace phrases, Fill "until". */
rc98("translated-jobs",6,{p:[
 {t:"p",x:"“I spent all day in bring-up.” I was getting a new board working."},
 {t:"p",x:"“We're blocked on the vendor.” Work waits [[until]] the supplier provides what we need."},
 {t:"p",x:"Testing, for example, can start once the cables arrive."},
 {t:"p",x:"“Interface problem? Ask systems.” Check how the parts connect."},
 {t:"p",x:"A **design review** looks for design problems. A **board respin** revises the board. A **regression run** rechecks existing features after a change."}]});

/* ---------- translated-words · Dinner-table decoder ---------- */
/* 0 · Plain text, no interaction. */
rc98("translated-words",0,{p:[
 {t:"p",x:"An engineer hears that a part from the supplier won't fit."},
 {t:"p",x:"Was the part made outside the allowed limits? Did the supplier use the current drawing? The words in this lesson help you follow the conversation."}]});

/* 1 · Definition with example, Fill "within". */
rc98("translated-words",1,{p:[
 {t:"p",x:"A **spec**, short for **specification**, is a written set of requirements. It can say how big a part can be or what the product must do."},
 {t:"p",x:"A measurement is **in spec** when it falls [[within]] the limits the spec allows."},
 {t:"p",x:"A width within the limits is **in spec**. A width outside them is **out of spec**."}]});

/* 2 · Definition → compare pair, Fill "above and below". In SI: 0.01000 ± 0.00010 m gives 0.00990–0.01010 m. The signed offsets for 0.01008 m and 0.01012 m are +0.00008 m and +0.00012 m. */
rc98("translated-words",2,{p:[
 {t:"p",x:"A **tolerance** sets how far a size may vary from its target. In this example the same allowance applies [[above and below]] the target."},
 {t:"p",x:"Here, ±0.10 mm means 0.10 mm either way from 10.00 mm. The allowed range is 9.90 mm to 10.10 mm, including both limits."},
 [{t:"pc",l:"In spec",c:"within the allowed range",v:"10.08 mm"},
  {t:"pc",l:"Out of spec",c:"above the upper limit",v:"10.12 mm",warn:1}]]});

/* 3 · Worked example, Guess (compare spare power with demand). 12.0 W − 10.0 W = 2.0 W of example headroom; 2.0/10.0 = 0.200 = 20.0% = 1/5; 2.0/12.0 ≈ 16.7%. Values are illustrative. */
rc98("translated-words",3,{p:[
 {t:"p",x:"**Margin** is spare room beyond what the design needs. A device needs 10.0 watts (W). Its supply can deliver 12.0 W."},
 [{t:"p",x:"Here, divide the spare power by the power the device needs."},
  {t:"step",f:"(12.0 − 10.0) / 10.0",v:"20.0%",u:"",fin:1}],
 {t:"take",x:"The supply can deliver 20.0% more power than the device needs."}],
 g:{at:1,q:"The team calls the spare 2.0 W a 20.0% margin. What did they compare the spare power with?",o:[
  ["The 12.0 W available",0,"That gives 16.7% of the supply's capacity. The team's 20.0% uses the power the device needs."],
  ["The 10.0 W needed",1,"The spare 2.0 W is one fifth of the 10.0 W the device needs."]]}});

/* 4 · Definition with example, no interaction. Under the example’s A, B, C sequence, B is second and C is third. */
rc98("translated-words",4,{p:[
 {t:"p",x:"A **rev**, short for **revision**, identifies a version of a design. Teams can label revisions with letters or numbers."},
 {t:"p",x:"If a team starts at rev A and goes one letter at a time, B is the second version and C is the third. A revision can fix a problem or add a feature."},
 {t:"p",x:"A **lot** identifies a batch made together. Many lots can use the same revision. A **tier** is a level in a product range, such as basic or premium."}]});

/* 5 · Scenario → terms, Guess (cause versus temporary recovery). */
rc98("translated-words",5,{p:[
 {t:"p",x:"A device keeps shutting off when the table it's mounted on shakes. The team looks for the reason."},
 {t:"p",x:"The power plug shakes loose and cuts power. The missing latch that would hold it in place is the **root cause**, the underlying reason for the shutdown."},
 {t:"p",x:"The shutdown is the **symptom**, the sign that something went wrong. Restarting gets the device running briefly. A latch could hold the plug in place."}],
 g:{at:1,q:"Which observation explains why the device shuts off?",o:[
  ["Power cuts out as the plug loosens",1,"The loose plug interrupts power and shuts the device off."],
  ["Power returns after a restart",0,"That shows how the team recovered for a while. The shutdown still needs an explanation."]]}});

/* 6 · Workplace phrases, no interaction. */
rc98("translated-words",6,{p:[
 {t:"p",x:"“It's out of spec.” The part or product failed to meet a written requirement."},
 {t:"p",x:"“We finally found root cause.” The team traced a failure back to the condition that made it happen."},
 {t:"p",x:"“That's fixed in rev C.” The change is in the design labeled C. Check which revision the parts on your bench were built from."}]});

/* question fixes from review */
/* ===== Codex question fixes for Engineer, translated (against b162) ===== */

/* translated-jobs#0 · Describe typical roles and what testing establishes. */
qfix("translated-jobs",0,/^Match each engineer to what they own\.$/,q=>{
  q.q="Match each engineer to a typical part of their work.";
  q.pairs[3][1]="Evidence from checks against requirements";
  q.why="Mechanical engineers design physical parts, electrical engineers design circuits, and firmware engineers write the code that runs on the board. Test engineers check the product against its requirements.";
});

/* translated-jobs#1 · Scope the role to a product team and explain each alternative. */
qfix("translated-jobs",1,/^What does a systems engineer mainly own\?$/,q=>{
  q.q="On a product with several design teams, what does a systems engineer typically coordinate?";
  q.why="Systems engineers help teams agree on requirements and how their parts connect. Office networks are IT work, detailed drawings belong to the teams designing each part, and factory equipment is part of manufacturing.";
});

/* translated-jobs#2 · Bring-up includes the checks that follow first power-on. */
qfix("translated-jobs",2,/I spent all day in bring-up\./,q=>{
  q.ans="Powering up a new board and checking its functions step by step";
  q.why="Bring-up gets new hardware working. Raising an issue alerts a manager, lifting equipment onto a stand sets up a test, and presenting a design is part of a review.";
});

/* translated-jobs#3 · A supplier can hold up work for reasons beyond a shipment. */
qfix("translated-jobs",3,/blocked on the vendor\./,q=>{
  q.ans="Work is waiting for something from a supplier";
  q.why="Blocked means the work depends on something the supplier needs to provide, such as parts or a reply. The other choices describe excluding the supplier, a visit, or a price change.";
});

/* translated-jobs#4 · Explain how bring-up differs from each named activity. */
qfix("translated-jobs",4,/The new circuit boards arrived.*for the first time\./,q=>{
  q.why="First power-on checks are part of bring-up. A design review looks for design problems, a respin revises the board, and a regression run rechecks existing features after a change.";
});

/* translated-words#0 · A spec can set dimensions, and revision labels can be letters. */
qfix("translated-words",0,/^Match each word to its meaning\.$/,q=>{
  q.pairs[0][1]="Written requirements for a part or product";
  q.pairs[1][1]="Allowed variation from a target";
  q.pairs[3][1]="A lettered or numbered version of a design";
  q.why="A spec can include a tolerance on size. Margin is spare capacity, and a rev identifies which version of the design is in use.";
});

/* translated-words#1 · Cover requirements beyond measured dimensions. */
qfix("translated-words",1,/The first units came back out of spec\./,q=>{
  q.why="The units failed to meet a written product requirement, such as an allowed size. The other choices describe delivery timing, cost, or shipping paperwork.";
});

/* translated-words#2 · Explain the difference between finding a cause and resuming the search. */
qfix("translated-words",2,/We finally found root cause\./,q=>{
  q.why="The team knows what led to the failure. Naming a person assigns responsibility, a workaround restores function for now, and restarting the investigation means the search is still underway.";
});

/* translated-words#3 · Demand basis. For required power P, supply capacity is P + 0.20P = 1.20P. */
qfix("translated-words",3,/We have 20% margin on power\./,q=>{
  q.q="The team measures spare power as a percentage of required power. They report a 20% margin. What does that mean?";
  q.ans="The supply can deliver 20% more power than needed";
  q.wrong=[
    "The spare power is 20% of the supply's capacity",
    "The device needs 20% more power than the supply can deliver",
    "The device uses 20% of the available power"
  ];
  q.why="The supply can deliver 1.20 times the required power. Supply capacity is a different reference. Demand above capacity is a shortfall. Using only a fifth of capacity would leave most of it unused.";
});

/* translated-words#4 · State the team's consecutive lettering scheme. */
qfix("translated-words",4,/We changed the design, so this is the second version of the board\./,q=>{
  q.q="“Our first board design was rev A, and we go one letter at a time. This is the second version of the design.”";
  q.why="This team's second design is rev B. A spec lists requirements, a lot identifies a batch, and a tier identifies a product level.";
});

/* ======== fix · diffeq (from origin/codex-audit-diffeq, b5fa2d0) ======== */
/* diffeq-first-order-1#4 · major · Both checks are required and can be done in either order. */
qfix("diffeq-first-order-1", 4, /^Order an initial-value solution check\.$/, q => {
  q.t = "mc";
  q.q = "You have a candidate solution to an initial-value problem. What must you verify?";
  q.ans = "It satisfies the equation on an interval containing the initial point and matches the initial data.";
  q.wrong = [
    "It matches the initial data. The equation then holds automatically.",
    "It satisfies the equation. The initial data can be skipped.",
    "It is defined on an interval containing the initial point. That alone verifies it."
  ];
  q.why = "Check the equation on an interval where both the candidate and the equation are defined, and check the initial data there. Either check can come first. Being defined on the interval alone verifies neither condition.";
  delete q.items;
});

/* diffeq-first-order-4#3 · major · The flawed claim concerns uniqueness. */
qfix("diffeq-first-order-4", 3, /^Which existence claim is flawed\?$/, q => {
  q.q = "Which claim about solution conditions is flawed?";
  q.why = "Continuity of the right-hand side can ensure local existence. A uniqueness guarantee needs an additional condition, such as local Lipschitz continuity in the state. Checking the domain, the assumptions near the initial state, and any excluded cases helps establish where a solution is valid.";
});

/* diffeq-second-order-1#0 · major · A double root gives the second solution t exp(rt). */
qfix("diffeq-second-order-1", 0, /^“That repeated root needs the extra time factor\.”$/, q => {
  q.ans = "Use time times the exponential, t exp(rt), as the second solution.";
  q.why = "For a double characteristic root r, exp(rt) and t exp(rt) are independent. Two constant multiples of exp(rt) are dependent. Both initial conditions and the original root still apply.";
});

/* diffeq-second-order-2#0 · major · Multiply by a power of time set by the root multiplicity. */
qfix("diffeq-second-order-2", 0, /^“The trial particular solution duplicates a homogeneous mode\.”$/, q => {
  q.ans = "Multiply the trial by tᵐ, where t is time and m is the overlapping root’s multiplicity.";
  q.why = "If the overlapping characteristic root has multiplicity m, multiplying the trial by tᵐ moves it outside the homogeneous solution space. The original trial gives a singular coefficient equation. Keep the homogeneous mode and use the adjusted trial to find the forced response.";
});

/* diffeq-systems-2#0 · major · Zero real parts rule out asymptotic stability. */
qfix("diffeq-systems-2", 0, /^“Negative real parts make the modes decay\.”$/, q => {
  q.why = "With all real parts negative, even nonzero initial states decay to zero after transients. Imaginary parts set oscillation frequencies. Zero-real-part modes can persist, and a nontrivial Jordan block for such a mode can cause polynomial growth. Either way, some initial states fail to converge to zero.";
});

/* diffeq-systems-3#0 · critical · An eigenvalue with positive real part already proves instability. */
qfix("diffeq-systems-3", 0, /^“The zero eigenvalue makes this linearized verdict inconclusive\.”$/, q => {
  q.q = "“One eigenvalue is zero and none has positive real part. The linearized stability test is inconclusive.”";
  q.why = "An eigenvalue with positive real part would prove instability. With a zero eigenvalue and no positive real parts, higher-order terms can determine stability. Keep the neutral direction in the model and examine those terms or use another test.";
});

/* diffeq-numerical-series-1#3 · major · Forward Euler is itself a one-stage Runge–Kutta method. */
qfix("diffeq-numerical-series-1", 3, /^Match each term to its meaning\.$/, q => {
  q.pairs[1] = ["Multistage Runge–Kutta method", "Step method using rate evaluations at multiple stages"];
  q.why = "Forward Euler uses one rate evaluation at the start of the step. A multistage Runge–Kutta method uses several rate evaluations per step. Global error is the solution error accumulated over the interval.";
});

/* ======== fix · linalg (from origin/codex-audit-linalg, b5fa2d0) ======== */
/* linalg-svd-1#1 · critical · The full spectrum gives σmax = √9 = 3. */
qfix("linalg-svd-1", 1, /^A dimensionless matrix has eigenvalues 9 and 4 in AᵀA\. Find its largest singular value\.$/, q => {
  q.q = "The only eigenvalues of AᵀA for a dimensionless matrix A are 9 and 4. What is the largest singular value of A?";
  q.why = "The singular values are the nonnegative square roots of the eigenvalues of AᵀA. The largest is √9 = 3.";
});

/* linalg-determinants-1#4 · major · Either diagonal product can be computed first. */
qfix("linalg-determinants-1", 4, /^Order a two-by-two determinant calculation\.$/, q => {
  q.t = "mc";
  q.q = "For a 2 × 2 matrix, the main-diagonal product is ad and the opposite-diagonal product is bc. Which expression gives the determinant?";
  q.ans = "ad − bc";
  q.wrong = ["bc − ad", "ad + bc", "(ad)(bc)"];
  q.why = "Compute the two products in either order, then subtract the opposite-diagonal product from the main-diagonal product. Reversing the subtraction flips the sign. Adding or multiplying the products gives a different rule.";
  delete q.items;
});

/* ======== fix · mech (from origin/codex-audit-mech, b5fa2d0) ======== */
/* mech1#2 · critical · The head must match the specified countersink. */
qfix("mech1", 2, /^A screw head has to sit flush with the surface\. Which head do you pick\?$/, q => {
  q.q = "A screw head must sit flush in a matching conical countersink. Which head do you pick?";
  q.why = "The conical underside of a flat head seats in a countersink. A button head and a hex head stand above the surface on their usual seats. A socket head cap screw can sit flush in a deep enough counterbore, which has a cylindrical recess.";
});

/* mech2#0 · critical · Fit class depends on the tolerance limits. */
qfix("mech2", 0, /^A shaft is slightly larger than its hole and is pressed in\. This is a…$/, q => {
  q.q = "The smallest allowed shaft diameter exceeds the largest allowed hole diameter. What type of fit is this?";
  q.why = "Even the smallest shaft is larger than the largest hole, so every allowed pair has interference. A transition fit can give either clearance or interference. Clearance and sliding fits leave room for the shaft.";
});

/* mech-thermodynamics-3#3 · critical · Steady flow with negligible elevation change gives 2.00 × 10⁴ W. */
qfix("mech-thermodynamics-3", 3, /^An adiabatic compressor raises enthalpy by 40 kJ\/kg\. Its inlet and outlet speeds are equal, and ṁ = 0\.5 kg\/s\. What shaft power input is required\?$/, q => {
  q.q = "A steady-flow adiabatic compressor raises enthalpy by 40 kJ/kg at ṁ = 0.5 kg/s. The inlet and outlet speeds are equal and the elevation change is negligible. What shaft power input is required?";
  q.why = "With no heat transfer or change in kinetic or potential energy, multiply the enthalpy rise by the mass flow rate to get 20 kJ/s, or 20 kW. Using 40 kW skips mass flow. Dividing by mass flow gives 80. Dividing 20 by 1,000 again gives 0.02 kW.";
});

/* mech-fluids-1#3 · critical · Equal surface pressures let density determine the ordering. */
qfix("mech-fluids-1", 3, /^At the same depth, which fluid gives the highest pressure\?$/, q => {
  q.q = "Four fluids are at rest and have the same surface pressure. At the same depth below each surface, which fluid has the highest pressure?";
  q.why = "The pressure rise below the surface is ρgh. At equal depth and surface pressure, the densest fluid has the highest pressure. Mercury is denser than seawater, fresh water, and oil.";
});

/* mech-fluids-3#2 · critical · Equal elevation and negligible losses isolate the speed effect. */
qfix("mech-fluids-3", 2, /^Where is static pressure lowest in a Venturi tube\?$/, q => {
  q.q = "Where is static pressure lowest in a horizontal Venturi tube with steady incompressible flow and negligible losses?";
  q.why = "The same flow rate passes through each section, so the fluid moves fastest in the narrow throat. With equal elevation and negligible losses, Bernoulli gives the lowest static pressure at the highest speed. The wider inlet and outlet are slower and have higher static pressure.";
});

/* mech-fluids-4#2 · critical · At fixed Q, L, and f, Δp₂/Δp₁ = 2⁻⁵ = 0.03125. */
qfix("mech-fluids-4", 2, /^For the same turbulent flow rate, the pipe diameter is doubled\. Roughly how does the pressure drop change\?$/, q => {
  q.q = "The same fluid flows turbulently through two pipes of equal length at the same volumetric flow rate. The second pipe has twice the diameter and about the same Darcy friction factor. How does its pressure drop compare?";
  q.why = "At fixed flow rate, doubling the diameter quarters the speed. Darcy–Weisbach gives Δp = f(L/D)ρv²/2. The speed-squared term gives a factor of 1/16 and the length-to-diameter term adds a factor of 1/2, for about 1/32 overall.";
});

/* mech-fluids-4#4 · critical · Specified kinematic viscosities determine the Reynolds numbers. */
qfix("mech-fluids-4", 4, /^Rank these flows by Reynolds number, highest first\.$/, q => {
  q.q = "Water has kinematic viscosity 1.00 × 10⁻⁶ m²/s and the oil has 1.00 × 10⁻⁵ m²/s. Rank these flows by Reynolds number, highest first.";
  q.why = "Re = vD/ν. The water flows have Reynolds numbers of 100,000, 25,000, and 1,000 in descending order. The oil flow has the same speed and diameter as the slowest water flow but ten times its kinematic viscosity, giving Re = 100.";
});

/* mech-machine-2#2 · critical · Solid circular sections give τmax,2/τmax,1 = 2⁻³ = 0.125. */
qfix("mech-machine-2", 2, /^A shaft’s diameter is doubled\. How does the shear stress change for the same torque\?$/, q => {
  q.q = "The diameter of a solid circular shaft doubles. How does the maximum torsional shear stress change at the same torque?";
  q.why = "Maximum shear stress is τmax = T(d/2)/J. For a solid circular shaft, J = πd⁴/32. The radius contributes one power of d and J contributes four in the denominator, so doubling d reduces the maximum stress to 1/8.";
});

/* mech-machine-2#3 · critical · With equal allowable stress, minimum diameter scales as T^(1/3). */
qfix("mech-machine-2", 3, /^A 10:1 reducer follows a motor\. Which shaft must be thicker, ignoring losses\?$/, q => {
  q.q = "A lossless 10:1 speed reducer has solid circular shafts sized only for torsional stress, with the same allowable shear stress. Which shaft needs the larger minimum diameter?";
  q.why = "The output runs at one-tenth the input speed and transmits the same power, so it carries ten times the torque. The same stress limit requires a larger minimum diameter at higher torque. Shaft length affects twist and does not enter this torsional stress calculation.";
});

/* mech-machine-4#3 · critical · The gasket changes the clamped members’ stiffness. */
qfix("mech-machine-4", 3, /^Why does a gasket between the parts often hurt fatigue life\?$/, q => {
  q.wrong[1] = "It increases the bolt's own stiffness.";
  q.why = "A soft gasket lowers the stiffness of the clamped members. The bolt keeps its own stiffness and takes a larger share of each external load swing. The change comes from joint compliance. It does not require higher friction or preload, and the external load stays the same.";
});

/* mech-machine-4#4 · major · C times the external load swing is a force change. */
qfix("mech-machine-4", 4, /^The bolt carries C × the external load, so a 10 kN load swing moves the bolt by C × 10 kN\. Rank these joints by bolt load swing, largest first\.$/, q => {
  q.q = "The bolt takes a fraction C of a change in external load. A 10 kN external load swing changes the bolt force by C × 10 kN. Rank these joints by bolt force swing, largest first.";
  q.why = "Multiply each C by 10 kN. The bolt force swings are 6 kN for C = 0.6, 4 kN for 0.4, 2.5 kN for 0.25, and 1 kN for 0.1. A larger C gives a larger bolt force swing for the same external load swing.";
});

/* mech-shear-2#1 · major · Q is the first moment of area about the neutral axis. */
qfix("mech-shear-2", 1, /^Where across the height of a rectangular beam is transverse shear stress largest\?$/, q => {
  q.why = "Q is the area above the cut multiplied by its centroid’s distance from the neutral axis. At the top face the area is zero. At the bottom face the full area’s centroid is on the neutral axis, so Q is zero there too. For a rectangle, Q and the transverse shear stress both peak at the neutral axis.";
});

/* mech-vibration-resonance-2#2 · minor · Identify the first and last selected same-direction peaks. */
qfix("mech-vibration-resonance-2", 2, /^In a single-mode viscous ring-down, same-direction amplitudes fall from 8\.00 mm to 2\.00 mm over five complete cycles\. Calculate δ = ln\(x1\/x2\)\/n, the dimensionless logarithmic decrement\.$/, q => {
  q.q = "In a single-mode viscous ring-down, the first and last selected peaks are on the same side of rest, five complete cycles apart. Their amplitudes are x₁ = 8.00 mm and x₂ = 2.00 mm. Calculate the logarithmic decrement δ = ln(x₁/x₂)/n, where n is the cycle count.";
  q.why = "Use the natural log of the first peak amplitude divided by the last, then divide by the five cycles between them. The amplitude units cancel, giving a dimensionless decrement of 0.2773.";
});

/* mech-mohr-1#3 · major · The two extrema have opposite signs and the same shear magnitude. */
qfix("mech-mohr-1", 3, /^Where on Mohr’s circle is the largest in-plane shear stress\?$/, q => {
  q.q = "On Mohr’s circle with radius R > 0, where is the in-plane shear stress magnitude largest?";
  q.ans = "At the top and bottom of the circle, where |τ| = R";
  q.wrong[2] = "At point X on every Mohr’s circle";
  q.why = "Shear is the vertical coordinate. The top and bottom have opposite signed shear values and both are R from the σ axis. The σ-axis crossings and the center have zero shear. Point X represents the x face and can lie elsewhere on the circle.";
});

/* ======== content-checker follow-ups (Claude) ======== */
qfix("mech-fluids-4",2,/./,q=>{q.why+=" Halving counts only L/D at unchanged speed, and 16 times counts the speed but forgets L/D."});
qfix("diffeq-first-order-1",4,/./,q=>{q.why+=" Matching the initial value does not make the equation hold, and satisfying the equation does not fix the initial value."});
qfix("mech-machine-4",3,/./,q=>{q.wrong=q.wrong.map(w=>w.replace(/own stiffness\.$/,"own stiffness"))});
try{NEWS.unshift({d:"2026-12-06",t:["Shop vocab and Engineer, translated cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word.", "Fixed answers and wording in Shop vocab, Engineer, translated, Differential equations, Linear algebra, Mechanical."]})}catch(e){}
try{TF48.unshift({b:"b165",k:"cx165",t:"Codex: Shop vocab, Engineer, translated, fixes for Shop vocab, fixes for Engineer, translated, fixes for Differential equations, fixes for Linear algebra, fixes for Mechanical",c:"Shop vocab and Engineer, translated cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word. Fixed answers and wording in Shop vocab, Engineer, translated, Differential equations, Linear algebra, Mechanical.",go:["lesson","vocab1"]})}catch(e){}
