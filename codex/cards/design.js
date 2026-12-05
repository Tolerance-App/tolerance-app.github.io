/* ===== Reveal cards for Design review (design), made against b143 =====
   All 42 cards of the 9 Design review lessons as reveal cards (rc98, format in v98.js; style catalogue in
   docs/LEARNING_DESIGN.md). Guess on 12 cards, Fill on 9, 21 with neither. */

/* ---------- design1 · Corners and edges ---------- */
/* 0 · Terms, no interaction. The existing bracket figure shows the sharp inside corner. */
rc98("design1",0,{p:[
 {t:"p",x:"A **stress concentration** is a local rise in stress where a part's shape changes abruptly, such as at a sharp inside corner."},
 {t:"p",x:"A loaded hole near an edge leaves a narrow strip of material to carry the force. A crack can start there or at the sharp corner."}]});

/* 1 · Rule in words, no interaction. Edge distance ≈ 2d is a layout rule of thumb; the figure's hole spans 3.5 − 2.5 = 1 drawing unit, and its centre is 3 − 1 = 2 units from the edge. */
rc98("design1",1,{p:[
 {t:"p",x:"Add a **fillet**, a rounded transition at the inside corner, to reduce the local stress peak."},
 {t:"p",x:"For a loaded bolt hole, start with about two hole diameters from its centre to the edge. Check the actual load, material and joint rules for the final spacing."}]});

/* ---------- design2 · Make it buildable ---------- */
/* 0 · Plain text, no interaction. The existing figure compares corner and cutter radii. */
rc98("design2",0,{p:[
 {t:"p",x:"A pocket is a recess cut into a solid part. An **end mill** is a round, rotating cutter. It leaves curved inside corners in the pocket."},
 {t:"p",x:"Give the corner a radius a little larger than the cutter's radius so the tool can sweep around it. To get a sharp corner, use a different process or a second operation."}]});

/* 1 · Plain text + Guess (lower heating power when wider). At fixed length, thickness and resistivity, R = ρL/(width × thickness). With current fixed, I²R falls with R. */
rc98("design2",1,{p:[
 {t:"p",x:"A **trace** is a strip of copper that carries current on a printed circuit board (PCB). Its resistance turns some electrical energy into heat."},
 {t:"take",x:"With the same length, thickness and current, a wider copper trace has less resistance. It releases less heat each second."},
 {t:"p",x:"A **copper pour**, a broad area of copper connected to the trace, can give that current more room to flow."}],
 g:{at:1,q:"Keep current, length and copper thickness fixed. What happens to heating power if you widen the trace?",o:[
  ["It decreases",1,"Wider copper gives the current more area to flow through. Lower resistance means less heating power at the same current."],
  ["It increases",0,"Extra width lowers resistance. With the same current, the wider trace releases less heat each second."]]}});

/* ---------- design3 · Process limits ---------- */
/* 0 · Plain text, no interaction. The existing figure compares loading along and across layers; 3D means three spatial dimensions. */
rc98("design3",0,{p:[
 {t:"p",x:"A filament 3D printer builds a part in layers. A pull across the layers can split the bonds between them."},
 {t:"p",x:"For a bracket that splits this way, rotate it for printing so the main pull runs along the layers. Adding **infill**, the pattern inside the part, still leaves the bonds carrying the pull across the layers."}]});

/* 1 · Plain text + Guess (bending distorts the hole). */
rc98("design3",1,{p:[
 {t:"p",x:"The **bend line** marks where flat sheet metal will be bent. Around the bend, the outside stretches and the inside compresses."},
 {t:"p",x:"A hole in the bend zone can stretch out of round or tear as the metal changes shape."},
 {t:"take",x:"Leave a few sheet thicknesses between the hole edge and the bend line as a starting point. Check the shop's limit for that material, bend radius and tooling."}],
 g:{at:1,q:"If the bend runs through a round hole, what can happen to the hole?",o:[
  ["It distorts",1,"The surrounding sheet stretches and compresses, so the hole can change shape or tear."],
  ["It stays round",0,"The hole would stay round in a nearby flat region. In the bend zone, the metal around it deforms."]]}});

/* ---------- design4 · Casting and cycles ---------- */
/* 0 · Plain text, no interaction. The existing figure shows the thick boss and the hollow made to even out wall thickness. */
rc98("design4",0,{p:[
 {t:"p",x:"A **casting** is a part made by pouring liquid metal into a mould. A thick **boss**, or raised pad, usually solidifies after the thin wall beside it."},
 {t:"p",x:"As the thick spot shrinks, it can leave a cavity called a **shrinkage void** unless more liquid metal feeds it."},
 {t:"take",x:"Hollow out the boss and blend the change in thickness gradually to keep the walls more even."}]});

/* 1 · Plain text + process chain, Fill "repeated". */
rc98("design4",1,{p:[
 {t:"p",x:"A sharp notch is a **stress raiser**, a spot where the shape makes stress and strain higher. Strain measures how much the material stretches or compresses."},
 {t:"p",x:"**Fatigue** is damage from [[repeated]] loading. A short test can end before a crack at the notch grows enough to break the part."},
 {t:"chain",items:["Cycles","Crack grows","Break"],hl:1},
 {t:"take",x:"Round the notch to lower the local stress and strain. Test for the cycles the part is expected to see in service."}]});

/* ---------- review-types · PDR, CDR and friends ---------- */
/* 0 · Definition, no interaction. */
rc98("review-types",0,{p:[
 {t:"p",x:"A **design review** is a meeting where other engineers examine a proposed design for problems."},
 {t:"take",x:"A **finding** is a concern the reviewers identify, such as a drawing error or a test result they still need to see."}]});

/* 1 · Plain text, no interaction. */
rc98("review-types",1,{p:[
 {t:"p",x:"Engineers who didn't design the part bring fresh eyes. They ask what could go wrong and where the evidence is thin."},
 {t:"p",x:"The presenter explains the choices, shows the evidence and makes room for objections."}]});

/* 2 · Plain text, Fill "earlier". The time difference is illustrative and depends on what must be redone. */
rc98("review-types",2,{p:[
 {t:"p",x:"A wrong hole location might need only a drawing edit before anyone cuts metal."},
 {t:"take",x:"The [[earlier]] you catch the mistake, the less work you usually have to undo."},
 {t:"p",x:"Once parts exist, the same change can mean scrapping parts, ordering replacements and running tests again."}]});

/* 3 · Process chain + Guess (PDR). */
rc98("review-types",3,{p:[
 {t:"p",x:"At a **system requirements review (SRR)**, the team checks what the product must do and how they'll tell if it meets those requirements."},
 {t:"p",x:"The **preliminary design review (PDR)** checks whether the proposed approach can meet those requirements and whether the team understands the risks."},
 {t:"p",x:"The **critical design review (CDR)** checks whether the detailed design is ready to build."},
 {t:"chain",items:["SRR","PDR","CDR"],hl:1}],
 g:{at:1,q:"The requirements are set and you have a proposed approach. What should the next review check?",o:[
  ["Assess the approach",1,"Check the approach against the requirements and identify risks before committing to the details."],
  ["Assess build readiness",0,"Checking build readiness needs a detailed design. At this stage, the team still needs to assess the proposed approach."]]}});

/* 4 · Plain text, Fill "before". */
rc98("review-types",4,{p:[
 {t:"p",x:"At the **test readiness review (TRR)**, check the item being tested, the setup and the procedure."},
 {t:"p",x:"Agree on what counts as a pass [[before]] collecting the results."},
 {t:"take",x:"With the pass criteria set, the team can run the test and judge the result against them."}]});

/* 5 · Plain text + Guess (task, owner and date). */
rc98("review-types",5,{p:[
 {t:"p",x:"The reviewers found that a cable may rub against a bracket. The team needs to follow up after the meeting."},
 {t:"p",x:"An **action item** turns the finding into a task with an owner and a due date."},
 {t:"take",x:"Mina will check the cable clearance and report back by Friday."},
 {t:"p",x:"A **waiver** gives formal permission to depart from a requirement. A **milestone** marks an event or stage of the project."}],
 g:{at:1,q:"Which meeting note gives the team a task they can track to completion?",o:[
  ["Cable may rub on bracket",0,"This describes the finding. It leaves the follow-up, the owner and the deadline open."],
  ["Mina to check the cable by Friday",1,"This records what to do, who will do it and when it is due."]]}});

/* 6 · Terms in context, no interaction. */
rc98("review-types",6,{p:[
 {t:"p",x:"“We got dinged at CDR.” Reviewers found a problem the team must address before moving on."},
 {t:"p",x:"“That's an action item. Who owns it?” Give that issue a named person to follow it up."},
 {t:"p",x:"“Are we through PDR yet?” Has the approach cleared its preliminary review?"}]});

/* ---------- review-language · Shall, should, TBD ---------- */
/* 0 · Definition, no interaction. */
rc98("review-language",0,{p:[
 {t:"p",x:"A **requirement** states something the product must satisfy."},
 {t:"take",x:"The verbs in a specification tell the team which statements set obligations and which record goals, permissions or plans."}]});

/* 1 · Terms, Fill "must meet". */
rc98("review-language",1,{p:[
 {t:"p",x:"In this writing convention, **shall** sets a limit or condition the product [[must meet]]."},
 {t:"take",x:"A “shall” statement is binding. The team needs evidence that the product meets it."},
 {t:"p",x:"**Should** marks a goal. **May** grants permission. **Will** records a fact or an intention."}]});

/* 2 · Terms, no interaction. */
rc98("review-language",2,{p:[
 {t:"p",x:"**TBD** means “to be determined.” The team still needs to choose a value."},
 {t:"p",x:"**TBR** means “to be resolved” or “to be reviewed.” In this convention, the draft gives a proposed value that still needs confirmation."}]});

/* 3 · Terms, no interaction. */
rc98("review-language",3,{p:[
 {t:"p",x:"**Verification** is gathering evidence that the product meets a requirement."},
 {t:"p",x:"In a **test**, measure the result under set conditions. To check a pump's flow limit, use a flow meter and compare the reading with the limit."},
 {t:"p",x:"Use **analysis** to calculate or simulate the result. Use **inspection** to examine the item or its drawings."},
 {t:"p",x:"Use a **demonstration** to operate the product and observe that it performs the task."}]});

/* 4 · Plain text + Guess (a timed task gives pass/fail evidence). */
rc98("review-language",4,{p:[
 {t:"p",x:"Two teams agree that an interface “shall be easy to use.” Later they both have to decide whether the product meets that requirement."},
 {t:"p",x:"Specify the task, who tries it and the test conditions. Users pass the test when they finish the task within the stated time limit."},
 {t:"take",x:"Write the evidence you would accept into the requirement or its verification plan."}],
 g:{at:1,q:"Which check gives both teams a repeatable way to decide whether the interface passes?",o:[
  ["Use a task with a time limit",1,"Define the task, users and time limit so that both teams can apply the same pass criterion."],
  ["Ask a reviewer for an impression",0,"An impression can give feedback. Without an agreed criterion, different reviewers can reach different pass or fail decisions."]]}});

/* 5 · Terms in context, no interaction. */
rc98("review-language",5,{p:[
 {t:"p",x:"“Is that a shall or a should?” asks whether the team is required to meet it or aiming for it."},
 {t:"p",x:"“There are TBDs in the spec” means some values are still open. The team needs to decide them before relying on those requirements."},
 {t:"p",x:"“Test or analysis?” asks whether evidence will come from measurement or calculation."}]});

/* ---------- case-load-cell · Case: the jittery scale ---------- */
/* 0 · Plain text, no interaction. */
rc98("case-load-cell",0,{p:[
 {t:"p",x:"A **load cell** senses force. A scale uses that signal to report mass."},
 {t:"p",x:"In this case the reading jumps with the same load on the scale. Reviewers trace the problem from the sensor through the electronics."}]});

/* 1 · Process chain, Fill "directly". Given sensitivity 2 mV/V, nominal USB excitation 5 V, ADC reference 3.30 V; 12 bits give 2¹² = 4096 possible codes. */
rc98("case-load-cell",1,{p:[
 {t:"p",x:"The load cell's **bridge** is a network of resistors that changes its output voltage under load. USB supplies its 5 V **excitation**, the voltage that powers it."},
 {t:"p",x:"At rated load the bridge puts out 2 mV for every volt of excitation. Its signal goes [[directly]] to the analog-to-digital converter (ADC)."},
 {t:"chain",items:["Bridge","ADC","Mass reading"],hl:1},
 {t:"p",x:"The 12-bit ADC turns the voltage into a number called a **code**. Its 3.3 V reference sets the voltage scale. Nothing boosts the signal before conversion."}]});

/* 2 · Worked example, no interaction. 2 mV/V × 5 V = 10.0 mV; 2¹² = 4096; 3.30 V ÷ 4096 = 0.805664 mV; 10.0 ÷ 0.805664 = 12.41 code steps. */
rc98("case-load-cell",2,{p:[
 {t:"p",x:"**Full scale** is the rated load. Assume an ideal 12-bit ADC with inputs from 0 to 3.3 V and no amplifier."},
 {t:"step",f:"Output = (2 mV/V) × 5 V",v:"10.0",u:"mV"},
 {t:"step",f:"Code step = 3.3 V / 2^12",v:"0.806",u:"mV"},
 {t:"step",f:"10.0 mV / 0.806 mV",v:"12.4",u:"steps",fin:1},
 {t:"take",x:"The whole weighing range spans only about a dozen code steps. One step is also called an **LSB**, for least significant bit."}]});

/* 3 · Plain text + Guess (a higher apparent load). At fixed bridge load, signal ∝ excitation; with a fixed reference, the code changes in the same direction. */
rc98("case-load-cell",3,{p:[
 {t:"p",x:"The USB supply can vary while the ADC's separate reference stays steady. Leave the mass on the scale and keep the ADC within its input range."},
 {t:"p",x:"A rise in excitation raises the bridge output at the same nonzero load. With a steady reference, the code can rise and make the scale read heavier."},
 {t:"take",x:"A voltage change can look like a weight change."}],
 g:{at:1,q:"The scale is carrying a load. With a fixed ADC reference, which way can the reading drift if USB voltage rises?",o:[
  ["Higher",1,"The higher excitation raises the bridge voltage. Against a fixed reference, the ADC can read that as added mass."],
  ["Lower",0,"Higher excitation raises the signal, and the reference stays fixed. The indicated mass can therefore rise."]]}});

/* 4 · Plain text + Guess (false low-frequency signals). Demo example: half of 20.0 kHz is 10.0 kHz; 13.0 kHz folds to |13.0 − 20.0| = 7.00 kHz. An exact multiple of the sample rate folds to zero. */
rc98("case-load-cell",4,{p:[
 {t:"p",x:"The ADC takes readings at regular intervals. The original circuit has no input filter to limit the range of frequencies reaching it."},
 {t:"p",x:"**Aliasing** happens when a signal above half the sampling rate appears at a lower frequency in the samples. Switching noise can appear as a slow wobble or even a constant offset."},
 {t:"p",x:"For example, 13 kHz noise sampled at 20 kHz looks like 7 kHz. The samples match those of a 7 kHz signal with the right starting phase."},
 {t:"take",x:"Filter unwanted signals before sampling. Power-line hum can also enter the reading directly if it falls in the measured range."}],
 g:{at:1,q:"Suppose an ADC samples at 20 kHz and receives switching noise at 13 kHz. How can the noise appear in the sampled data?",o:[
  ["At a lower frequency",1,"The noise is above half the sampling rate. The samples follow a pattern that looks like a slower signal."],
  ["At its original frequency",0,"At this sampling rate, signals above 10 kHz are indistinguishable from some lower-frequency signals."]]}});

/* 5 · Process chain, Fill "together". The 24-bit device has 2²⁴ nominal digital codes; usable resolution depends on noise, gain and filtering. */
rc98("case-load-cell",5,{p:[
 {t:"p",x:"Use a 24-bit **sigma-delta ADC** designed for bridge sensors. It takes rapid internal samples and filters them down to a slower stream of readings."},
 {t:"p",x:"Use the built-in amplifier to boost the bridge output. Derive the ADC reference from the bridge supply so signal and reference change [[together]]."},
 {t:"take",x:"Choose a converter that accepts the reference voltage. Its signal-to-reference ratio cancels voltage changes that scale both by the same factor. This is **ratiometric** measurement."}]});

/* 6 · Terms in context, no interaction. The ideal steps across full scale are 10.0 mV ÷ 0.805664 mV = 12.41, or about twelve. */
rc98("case-load-cell",6,{p:[
 {t:"p",x:"“Excitation and reference aren't tracking.” A change in one voltage is showing up in the reading because the other voltage stays put."},
 {t:"p",x:"“Twelve counts across full scale.” There are only about a dozen steps from no load to rated load."},
 {t:"p",x:"“Make it ratiometric.” Use the bridge supply as the ADC reference so the code reflects the load."}]});

/* ---------- case-bracket · Case: the cracked bracket ---------- */
/* 0 · Plain text, no interaction. */
rc98("case-bracket",0,{p:[
 {t:"p",x:"A metal bracket holds a sensor. The bracket cracks during testing."},
 {t:"p",x:"Reviewers start at the crack, then check the drawing for details that make the part harder to build or more likely to fail."}]});

/* 1 · Plain text, Fill "steady". The alloy and temper 6061-T6, static factor 3 and 2 h = 7200 s are given case data. */
rc98("case-bracket",1,{p:[
 {t:"p",x:"The sensor bracket was cut from 6061-T6 aluminium. The label names the alloy and its heat-treated condition."},
 {t:"p",x:"Its **static** check used a [[steady]] load. The calculated capacity for that check was three times the applied load."},
 {t:"take",x:"In a vibration test, the load varied over and over. The bracket cracked after two hours."}]});

/* 2 · Legend → formula → worked step, no interaction. Example Kt = 3 comes from the question; 3 × 40 MPa = 120 MPa. Actual Kt depends on geometry and loading. */
rc98("case-bracket",2,{p:[
 {t:"p",x:"The crack began at a sharp corner, a **stress riser**. It raises the local stress. That peak is a **stress concentration**."},
 {t:"vars",lab:"First, the symbols",vars:[["K_t","peak-to-nominal stress ratio for the shape and load"],["σ_n","nominal stress, calculated without the local peak"],["σ_p","peak stress at the corner"]]},
 {t:"eq",lab:"Elastic peak stress",eq:"σ_p = K_t σ_n",cap:"For a finite corner radius and linear elastic response"},
 [{t:"p",x:"Rounded corner example: factor 3, nominal stress 40 MPa."},
  {t:"step",f:"3 × 40 MPa",v:"120",u:"MPa",fin:1}]]});

/* 3 · Plain text + Guess (repeated loads can crack below yield). */
rc98("case-bracket",3,{p:[
 {t:"p",x:"**Yield stress** is the stress at which the metal begins to change shape permanently. Under a steady load, a metal that can stretch before breaking may yield locally and spread the load."},
 {t:"p",x:"Repeated loading can start and grow a crack at the stress peak even below yield. This damage is called **fatigue**."},
 {t:"take",x:"A **fillet** rounds the inside corner and lowers the peak. Check fatigue for the expected vibration loads and number of cycles."}],
 g:{at:1,q:"If the peak stress stays below yield stress during each vibration cycle, can a crack still grow there?",o:[
  ["Yes, after repeated cycles",1,"Repeated stress at the corner can start and grow a fatigue crack even when the part springs back each cycle."],
  ["Only once the metal yields",0,"A crack can grow from repeated loads even below the stress that would cause yielding in a steady load check."]]}});

/* 4 · Rule in words → worked step, no interaction. Given centre distance 4.00 mm and d = 4.50 mm; 2d = 9.00 mm; remaining strip 4.00 − 4.50/2 = 1.75 mm. */
rc98("case-bracket",4,{p:[
 {t:"p",x:"A mounting hole is 4.50 mm across. Its centre is only 4.00 mm from the edge, leaving a narrow strip of metal to carry the load."},
 {t:"p",x:"As a starting point, allow about two hole diameters from centre to edge."},
 {t:"step",f:"2 × 4.50 mm",v:"9.00",u:"mm",fin:1},
 {t:"p",x:"Move the centre farther in if the layout allows. Confirm the needed distance for the actual joint and load."}]});

/* 5 · Plain text + Guess (loosen a nonfunctional dimension). Given tolerance ±0.01 mm; 0.0100 mm × 1000 μm/mm = 10.0 μm either side of nominal. */
rc98("case-bracket",5,{p:[
 {t:"p",x:"A **tolerance** is the allowed variation from the specified dimension. The position of a visible face has a tolerance of ±0.01 mm, even though nothing fits against it."},
 {t:"p",x:"Unless its position matters to strength, clearance or appearance, allow it more variation. Tight limits take more machining and inspection and can increase scrap."}],
 g:{at:1,q:"The face's position has no functional or appearance requirement. How should the team revise its tolerance?",o:[
  ["Allow more variation",1,"Loosening the limit removes machining and inspection effort that the face does not need."],
  ["Allow less variation",0,"A tighter limit adds work. This face gains no benefit from tighter control of its position."]]}});

/* 6 · Terms in context, no interaction. 0.01 mm = 10 μm because 1 mm = 1000 μm. */
rc98("case-bracket",6,{p:[
 {t:"p",x:"“It initiated at the stress riser.” The crack started at the feature that raised the local stress."},
 {t:"p",x:"“Put a radius in that corner.” Add a rounded transition where the walls meet."},
 {t:"p",x:"“Do you really need ten microns on that face?” Explain what requires the ±0.01 mm tolerance, or loosen it."}]});

/* ---------- case-logger · Case: the missing samples ---------- */
/* 0 · Plain text, no interaction. */
rc98("case-logger",0,{p:[
 {t:"p",x:"A data **logger** takes sensor readings and saves them for later use."},
 {t:"p",x:"In this case, some readings never made it to storage. Reviewers follow the path of a sample to see where the gaps began."}]});

/* 1 · Process chain, Fill "temporarily". Given 1.00 kHz and 64 usable entries; 1/1000 s = 1.00 ms per sample. */
rc98("case-logger",1,{p:[
 {t:"p",x:"A **timer interrupt** pauses the main program at regular intervals so a short routine can take one sample. Here that happens at 1 kHz, once every millisecond."},
 {t:"p",x:"The **buffer** holds up to 64 samples [[temporarily]] while they wait to be written."},
 {t:"chain",items:["Sample","Buffer","SD card"],hl:1},
 {t:"p",x:"The main loop takes samples from the buffer to write to the memory card. The buffer keeps collecting samples during the write. Gaps went unnoticed for weeks."}]});

/* 2 · Worked rows + Guess (fills before the write finishes). 64 ÷ 1000 s⁻¹ = 0.0640 s; 0.200 s × 1000 s⁻¹ = 200 samples; 200 − 64 = 136 more slots needed, before margin. */
rc98("case-logger",2,{p:[
 {t:"p",x:"A write to the SD card can stall for 200 ms or more while the card rearranges data internally. Sampling continues every millisecond."},
 {t:"take",x:"Even starting empty, the buffer fills before the write finishes."},
 {t:"step",f:"64 × 1 ms",v:"64.0",u:"ms"},
 {t:"step",f:"200 ms / 1 ms",v:"200",u:"samples",fin:1},
 {t:"p",x:"That many slots cover this stall only with an empty buffer at the start. Allow room for samples already waiting and for longer stalls."}],
 g:{at:1,q:"The buffer starts empty. When does it fill relative to the end of a 200 ms write stall?",o:[
  ["Before the stall ends",1,"One sample arrives each millisecond, so the 64 slots cover only 64 ms of the 200 ms stall."],
  ["After the stall ends",0,"A 200 ms stall produces 200 samples. The buffer runs out of room after only 64 ms."]]}});

/* 3 · Plain text + Guess (mark losses where they occur). */
rc98("case-logger",3,{p:[
 {t:"p",x:"An **overrun** happens when a new sample arrives and all the buffer slots are full."},
 {t:"p",x:"The original logger replaced the oldest waiting sample with the newest. Record the missing sample's sequence number or time so readers can locate the gap."},
 {t:"take",x:"The original file still looked readable, but it gave readers no warning about missing data."}],
 g:{at:1,q:"Which record shows a reader where the buffer dropped samples?",o:[
  ["A marker for each missing sample",1,"A marker identifies the sample that was lost and lets the reader locate the gap."],
  ["A total overrun count at the end",0,"The count shows how many drops occurred. It leaves their locations unknown."]]}});

/* 4 · Plain text + Guess (mixed old and new bytes). 32 bits ÷ 8 bits per byte = 4 bytes, read separately on this processor. */
rc98("case-logger",4,{p:[
 {t:"p",x:"The main loop reads a 32-bit sample counter. This 8-bit processor reads its four bytes one at a time. The timer interrupt can update the counter between those reads."},
 {t:"p",x:"The loop can combine old and new bytes into a number the counter never held."},
 {t:"take",x:"An **atomic** read is one that other code cannot interrupt partway through. It gives the loop a consistent copy of the counter."}],
 g:{at:1,q:"What can the main loop get if the counter changes partway through the read?",o:[
  ["A mix of old and new bytes",1,"It can read some bytes before the interrupt and others after the update."],
  ["Only bytes from the old value",0,"The early bytes can come from the old value while the later bytes come from the updated value."]]}});

/* 5 · Plain text, Fill "longest". Given mean 2.00 ms versus a 200 ms stall; the stall takes 200 ÷ 2 = 100 times the average. */
rc98("case-logger",5,{p:[
 {t:"p",x:"The tests reported an average write time of 2 ms. That average can look good even when a rare write takes much longer."},
 {t:"p",x:"**Latency** is the time a write takes to finish. Size the buffer for the [[longest]] stall the system is designed to handle."},
 {t:"take",x:"Test the long stalls the logger needs to handle, including stalls close together. The next write can start with samples still in the buffer."}]});

/* 6 · Terms in context, no interaction. */
rc98("case-logger",6,{p:[
 {t:"p",x:"“What's your worst-case write latency?” How long can a write keep samples waiting in the conditions we design for?"},
 {t:"p",x:"“Is that read atomic?” Can an interrupt change the counter while we're reading it?"},
 {t:"p",x:"“Count your overruns.” Track each time a sample arrives at a full buffer and mark the resulting gaps in the data."}]});
