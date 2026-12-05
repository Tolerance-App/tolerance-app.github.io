/* CAM question fixes (b159/b160). Question keys and positions are preserved. */

/* cam-feeds-1#1 · Explain all three scaling errors. */
qfix("cam-feeds-1",1,/^Switching from a 6 mm to a 12 mm end mill/,q=>{
 q.why="The edge travels twice as far each turn, so half the rpm keeps cutting speed fixed. Doubling rpm would give four times the cutting speed. Keeping rpm would give twice the speed. Quartering rpm would give half the speed.";
});

/* cam-feeds-1#2 · Explain the factors in each material comparison. */
qfix("cam-feeds-1",2,/^With carbide tools, which material usually allows/,q=>{
 q.why="Aluminum alloys usually cut with low resistance and carry heat away well. Titanium and many stainless alloys keep more heat near the edge. Hardened tool steel adds resistance and can wear the cutting edge quickly.";
});

/* cam-feeds-1#4 · Replace the ambiguous universal ranking with a starting-speed decision. */
qfix("cam-feeds-1",4,/^Rank these materials by typical carbide cutting speed, highest first\.$/,q=>{
 q.t="mc";
 delete q.items;
 q.q="A shop has one stainless steel job and one titanium alloy job, each with a suitable carbide end mill. How should it decide which can start at a higher cutting speed?";
 q.ans="Compare toolmaker data for the two grades and cuts";
 q.wrong=["Run the more heat-resistant work material faster","Choose the job with the larger cutter","Start both jobs at the mild-steel cutting speed"];
 q.why="Stainless and titanium starting-speed ranges can overlap. Tool data account for the alloy, cutter and cut. A heat-resistant workpiece can still concentrate heat at the edge. Diameter sets the rpm needed for a chosen edge speed. Mild-steel settings come from a different material.";
});

/* cam-feeds-2#1 · Use the stated mm/tooth unit and distinguish programmed advance. */
qfix("cam-feeds-2",1,/^A 2-flute cutter at 6000 rpm/,q=>{
 q.q="A two-flute end mill with one tooth per flute turns at 6,000 rpm and feeds at 600 mm/min. What is its programmed chip load in mm per tooth?";
 q.unit="mm/tooth";
 q.why="Programmed chip load = feed rate ÷ tooth passages per minute = 600/(6,000 × 2) = 0.0500 mm/tooth.";
});

/* cam-feeds-2#2 · Keep the same tool and engagement and distinguish advance from thickness. */
qfix("cam-feeds-2",2,/^You double the rpm but leave the feed rate unchanged/,q=>{
 q.q="With the same cutter and engagement, you double the rpm at a fixed feed rate. What happens to the programmed chip load?";
 q.why="Twice as many teeth pass each minute, so each gets half the advance and the thinner chip may lead to rubbing. Doubling the chip load uses a direct ratio. Holding it steady ignores the extra tooth passages. Quartering it assumes a squared ratio instead of a linear one.";
});

/* cam-feeds-2#3 · Give a target instead of asking for a diagnosis from nonspecific symptoms.
   0.0500/0.0250 = 2; half the feed or twice the tooth passages yields 0.01250 mm/tooth. */
qfix("cam-feeds-2",3,/^A tool squeals and its chips look like fine dust/,q=>{
 q.q="A cutter rubs at a programmed chip load of 0.0250 mm/tooth. The toolmaker recommends 0.0500 mm/tooth for this cut. Which change alone reaches that target?";
 q.ans="Double the feed rate";
 q.wrong=["Halve the feed rate","Double the spindle speed","Use twice as many cutting teeth"];
 q.why="Doubling feed doubles advance per tooth to 0.0500 mm/tooth. Halving feed thins the chip. Doubling rpm or tooth count doubles the number of tooth passages per minute and halves advance per tooth.";
});

/* cam-feeds-3#2 · Establish fixed conditions and separate removal per pass from removal rate. */
qfix("cam-feeds-3",2,/^Which change doubles the removal rate without changing chip load/,q=>{
 q.q="In steady milling, which single change doubles material removal rate while keeping programmed chip load the same?";
 q.wrong[1]="Make a second identical cut at the same settings";
 q.why="Doubling depth doubles the cut area at the same feed. Doubling rpm alone halves programmed chip load and leaves removal rate unchanged. A second identical cut removes more total material at the same rate. Halving tooth count doubles programmed chip load at the same cut area and feed.";
});

/* cam-feeds-3#3 · Preserve programmed feed per tooth and use the constant-energy model.
   At fixed ap, feed, and u, P'/P = ae'/ae. 2.0/2.6 = 0.7692. */
qfix("cam-feeds-3",3,/^A spindle delivers 2 kW, but a planned steel cut needs 2\.6 kW/,q=>{
 q.q="At the planned rpm the spindle has 2.0 kW of cutting power available, but a steel cut is estimated to need 2.6 kW. Assume constant specific cutting energy. Which change lowers the estimate while keeping the cutter and programmed feed per tooth the same?";
 q.wrong[1]="Switch to a cutter with more flutes at the same rpm and feed";
 q.wrong[2]="Add coolant and keep the cutting settings";
 q.why="A narrower radial cut removes less volume per minute at the same feed and rpm. The model reaches 2.0 kW at about 77% of the original width. Raising rpm and feed together raises removal rate. More flutes change the tool and lower advance per tooth at the same rpm and feed. With the cutting settings and specific energy fixed, coolant leaves this estimate unchanged.";
});

/* cam-feeds-4#1 · Specify peak thickness and the programmed unit. */
qfix("cam-feeds-4",1,/^To get a real 0\.06 mm chip/,q=>{
 q.q="A round cutter engages 10% of its diameter in a side cut. What feed per tooth gives a maximum chip thickness of 0.0600 mm under the chip-thinning model?";
 q.unit="mm/tooth";
 q.why="At this engagement the chip reaches 0.600 of the programmed advance. Divide the target by that factor to get 0.0600/0.600 = 0.100 mm/tooth.";
});

/* cam-feeds-4#2 · Fix the support and load assumptions and explain all the scaling choices. */
qfix("cam-feeds-4",2,/^Stickout grows from 30 mm to 45 mm/,q=>{
 q.q="A cutter is modeled as a solid round beam with a fixed sideways force at its tip. Stickout grows from 30 mm to 45 mm. How does tip deflection change?";
 q.ans="3.38 times as much";
 q.wrong=["1.50 times as much","2.25 times as much","5.06 times as much"];
 q.why="The tip deflection scales with length cubed, so the ratio is (45/30)³ = 3.375, or 3.38. The other options use the first, second and fourth powers of the length ratio.";
});

/* cam-feeds-4#3 · Give a thickness target and test compensation under known engagement.
   k = 2√(0.05 × 0.95) = 0.4359; 0.04k = 0.01744 mm; 0.04/k = 0.09177 mm/tooth. */
qfix("cam-feeds-4",3,/^A finishing pass at ae\/D = 0\.05/,q=>{
 q.q="A round tool cuts with a radial width of 5% of its diameter. The feed is programmed at 0.0400 mm/tooth and the target maximum chip thickness is 0.0400 mm. Which single change would bring the chip thickness closer to the target?";
 q.ans="Increase the feed rate at the same rpm";
 q.wrong=["Reduce the feed rate at the same rpm","Raise rpm at the same feed rate","Halve axial depth at the same feed and rpm"];
 q.why="At this width the chip reaches about 43.6% of the programmed advance, or 0.0174 mm. Increasing feed at fixed rpm increases advance per tooth. Reducing feed or raising rpm reduces it. Cutting less deeply along the tool axis leaves the radial thinning factor unchanged.";
});

/* cam-feeds-4#4 · Compare dimensions in the solid beam model.
   (10/6)^4(40/30)^3 = 18.29; (40/30)^3 = 2.370; (10/6)^4 = 7.716. */
qfix("cam-feeds-4",4,/^A 6 mm end mill chatters at 40 mm stickout/,q=>{
 q.q="A 6 mm end mill has 40 mm of stickout. In the solid round beam model with the same tool material, which change increases tip stiffness the most?";
 q.ans="Use a 10 mm tool with 30 mm of stickout";
 q.wrong=["Use a 6 mm tool with 30 mm of stickout","Use a 10 mm tool with 40 mm of stickout","Reduce the spindle speed by 10%"];
 q.why="Tip stiffness scales as diameter to the fourth power divided by stickout cubed. Changing both gives 18.3 times the stiffness. Shortening alone gives 2.37 times, and widening alone gives 7.72 times. Spindle speed is outside this static stiffness model.";
});

/* cam-feeds-speeds-1#0 · Distinguish the four quantities. */
qfix("cam-feeds-speeds-1",0,/^What does cutting speed Vc describe in peripheral milling/,q=>{
 q.why="Cutting speed is the edge's travel speed along its circular path. Table travel is feed rate. Teeth contacting each second is a tooth passage frequency. Axial distance per pass describes depth along the tool axis.";
});

/* cam-feeds-speeds-1#2 · Explain the three alternative scalings. */
qfix("cam-feeds-speeds-1",2,/^Tool diameter doubles while spindle speed n remains unchanged/,q=>{
 q.why="Doubling diameter doubles the circumference traveled each turn. An unchanged speed would ignore the longer path. A fourfold increase assumes a squared dependence on diameter. Halving applies to rpm when the cutting speed is held fixed.";
});

/* cam-feeds-speeds-2#2 · Explain each incorrect feed setting. */
qfix("cam-feeds-speeds-2",2,/^A four-tooth tool runs at 3000 revolutions per minute/,q=>{
 q.why="At half the rpm and the same tooth count, half the feed preserves advance per tooth. Keeping 600 mm/min doubles the advance. Raising it to 1,200 mm/min quadruples the advance. Dropping to 150 mm/min halves it.";
});

/* cam-feeds-speeds-3#1 · Explain each alternative calculation. */
qfix("cam-feeds-speeds-3",1,/^A four-tooth tool was programmed for 6000 revolutions per minute/,q=>{
 q.why="Divide the actual feed by actual tooth passages per minute: 1,200/(4 × 4,000) = 0.0750 mm/tooth. The 0.050 option uses the original rpm. The 0.0333 option scales chip load down with rpm. The 0.300 option divides by rpm alone and gives mm per revolution.";
});

/* cam-feeds-speeds-3#2 · Display the same unit the prompt requests. */
qfix("cam-feeds-speeds-3",2,/^A six-tooth tool runs at 5000 revolutions per minute/,q=>{
 q.unit="%";
});

/* cam-feeds-speeds-4#1 · Separate nameplate power from what the spindle can deliver at this speed.
   ω = 2π·300/60 = 31.4159 rad/s; Tcut = 200/ω = 6.366 N·m; 5ω = 157.1 W. */
qfix("cam-feeds-speeds-4",1,/^A cut requires 200 W at 300 revolutions per minute/,q=>{
 q.q="A cut needs 200 W at 300 rpm. The spindle is rated at 500 W, and its torque limit at 300 rpm is 5.00 N·m. Which conclusion follows for this cut?";
 q.why="The cut needs 200/(2π × 300/60) = 6.366 N·m, above the available 5.00 N·m. The cut is below the 500 W rating, but that torque limit allows only 157 W at 300 rpm. Converting rpm to rad/s expresses the same speed in different units.";
});

/* cam-feeds-speeds-4#3 · Explain which ratio each distractor misses. */
qfix("cam-feeds-speeds-4",3,/^A screening calculation assumes constant u/,q=>{
 q.why="At constant specific energy and cut dimensions, doubling feed doubles cutting power. Doubling rpm doubles angular speed. Their ratio stays the same. Twice the torque counts only the power change. Half the torque counts only the speed change. Four times the torque multiplies the two factors instead of dividing.";
});
