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
