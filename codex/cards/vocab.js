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
