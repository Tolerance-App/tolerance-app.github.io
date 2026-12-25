/* ===== v162 (2026-12-04): Codex content: CAM, fixes for CAM =====
   Staged by Codex (codex/README.md), reviewed by a second Codex pass, shipped by Claude with tools/ship_codex.py.
   Cards only add rc98 entries; fixes edit questions in place (ids and question order unchanged).
   Reports: origin/codex-cards-cam:codex/cards/cam.md */
try{FB.ver="b162"}catch(e){}

/* ======== cards · cam (from origin/codex-cards-cam, 25b43fe) ======== */
/* ===== CAM · reveal cards staged against b159 =====
   All 36 cards in 8 lessons (rc98, format in v98.js; style catalogue in docs/LEARNING_DESIGN.md).
   Guess on 10 cards, Fill on 10, 16 with neither. Card indices below are zero-based. */

/* ---------- cam-feeds-1 · Spindle speed ---------- */
/* 0 · Terms, Fill "relative to". */
rc98("cam-feeds-1",0,{p:[
 {t:"p",x:"**Cutting speed** $V_c$ measures how fast the rotating edge moves [[relative to]] the material, in m/min."},
 {t:"p",x:"Picture a point on the tool's rim sweeping past the work. Cutting speed measures that travel, while **spindle speed** counts the tool's turns per minute."},
 {t:"p",x:"Toolmakers recommend a starting cutting speed for a given tool and work material."}]});

/* 1 · Legend → formula, no interaction. πD mm/rev × n rev/min ÷ 1,000 mm/m = Vc m/min; solve for n. */
rc98("cam-feeds-1",1,{p:[
 {t:"vars",vars:[["V_c","cutting speed at the rim (m/min)"],["D","cutter diameter (mm)"],["n","spindle speed (rev/min or rpm)"]]},
 {t:"eq",eq:"n = 1000 V_c / (πD)",cap:"Target edge speed at the rim of a round tool"}]});

/* 2 · Scaling table, Guess. At fixed Vc, D′ = 2D gives n′/n = D/(2D) = 1/2. */
rc98("cam-feeds-1",2,{p:[
 {t:"p",x:"Keep the target cutting speed fixed and change only the cutter diameter."},
 {t:"tbl",head:["Diameter","Needed rpm"],rows:[["Twice as large","× ½"],["Half as large","× 2"]],hi:[0,1]},
 {t:"p",x:"The edge of a larger cutter goes farther in each turn. A small cutter may need more rpm than the spindle can deliver."}],
 g:{at:1,q:"The cutter diameter doubles. What happens to the required rpm?",o:[
  ["It doubles",0,"Each turn covers twice the distance, so doubling the turns as well would raise the cutting speed."],
  ["It halves",1,"Twice the distance per turn needs half as many turns to cover the same distance per minute."],
  ["It stays the same",0,"The same number of turns of the larger cutter would cover more distance per minute."]]}});

/* 3 · Worked example → reverse formula. π·10 = 31.4159 mm/rev; 100,000/31.4159 = 3,183.10 rpm. Vc = πD·n/1,000. */
rc98("cam-feeds-1",3,{p:[
 {t:"giv",lab:"Round end mill · cutting at the rim",rows:[["V_c","100","m/min"],["D","10","mm"]]},
 {t:"step",f:"πD = π × 10",v:"31.42",u:"mm/rev"},
 {t:"step",f:"1000 V_c / (πD)",v:"3,183",u:"rpm",fin:1},
 {t:"eq",eq:"V_c = πDn / 1000",cap:"Find cutting speed from rpm and the same tool diameter"}]});

/* 4 · Compare materials, Guess about the highest typical carbide cutting speed. */
rc98("cam-feeds-1",4,{p:[
 {t:"p",x:"Suppose the cutter uses **carbide**, a hard tool material. The work material affects how much heat builds up at its edge."},
 {t:"p",x:"Aluminum alloys typically cut fastest in this group. They are relatively soft and conduct heat away from the edge well."},
 {t:"p",x:"Mild steel usually runs slower than aluminum. Many stainless and titanium alloys retain heat near the edge."},
 {t:"p",x:"Stainless and titanium speed ranges can overlap. Compare the toolmaker's starting speeds for the specific alloys, cutters and cuts."}],
 g:{at:1,q:"Which work material usually allows the highest speed with a suitable carbide cutter?",o:[
  ["Mild steel",0,"Mild steel can run faster than many stainless alloys, but aluminum usually cuts with less resistance and carries heat away faster."],
  ["Stainless steel",0,"Many stainless alloys keep more heat near the edge, limiting cutting speed."],
  ["Aluminum alloy",1,"Aluminum alloys usually cut with relatively low resistance and carry heat away well."]]}});

/* ---------- cam-feeds-2 · Feed rate and chip load ---------- */
/* 0 · Terms → compare pair, Fill "too thin". */
rc98("cam-feeds-2",0,{p:[
 {t:"p",x:"Programmed **chip load** $f_z$ is the advance per cutting tooth, in mm/tooth. Actual chip thickness also depends on how much of the tool is in the cut."},
 {t:"p",x:"When the chip is [[too thin]], the edge can rub and heat the work."},
 {t:"p",x:"A rubbing edge slides over material it is barely removing. An overly thick chip can overload or break that edge."}]});

/* 1 · Terms, no interaction. The figure shows vf = n·z·fz; (rev/min)·(teeth/rev)·(mm/tooth) = mm/min. */
rc98("cam-feeds-2",1,{p:[
 {t:"p",x:"**Feed rate** $v_f$ is tool travel per minute. A **flute** is a chip-clearing groove. Count one tooth per flute on this end mill."},
 {t:"p",x:"Spindle rpm $n$ times tooth count $z$ gives teeth passing per minute. Use programmed advance for $f_z$ in the figure."}]});

/* 2 · Cause and effect, Guess. At fixed feed and tooth count, doubling n gives fz′ = vf/(2nz) = fz/2. */
rc98("cam-feeds-2",2,{p:[
 {t:"p",x:"Toolmakers specify a chip-load range to keep the force on the edge in a usable range. Cutting speed also affects how much heat reaches the edge."},
 {t:"p",x:"At the same feed, doubling spindle speed halves the advance per tooth. If engagement is fixed, the chip gets thinner and the edge may rub."},
 {t:"p",x:"If rubbing comes from low feed per tooth, raising the feed rate at the same rpm can bring it into the toolmaker's range."}],
 g:{at:1,q:"Double the rpm of the same tool and leave the feed rate fixed. What happens to the programmed chip load?",o:[
  ["It doubles",0,"More teeth pass each minute. The same total advance is shared among more teeth."],
  ["It stays the same",0,"A fixed feed holds advance per minute steady. The number of tooth passages per minute changes."],
  ["It halves",1,"Twice as many tooth passages share the same advance per minute."]]}});

/* 3 · Worked example, no interaction. 3,000 rev/min × 3 teeth/rev = 9,000 teeth/min; 9,000 × 0.05 mm/tooth = 450 mm/min. */
rc98("cam-feeds-2",3,{p:[
 {t:"giv",lab:"Steady milling feed",rows:[["n","3,000","rpm"],["z","3","teeth"],["f_z","0.0500","mm/tooth"]]},
 {t:"step",f:"nz = 3,000 × 3",v:"9,000",u:"teeth/min"},
 {t:"step",f:"v_f = nz f_z",v:"450",u:"mm/min",fin:1}]});

/* ---------- cam-feeds-3 · Removal rate and power ---------- */
/* 0 · Terms, no interaction. The figure shows Q = ap·ae·vf: mm × mm × mm/min = mm³/min. */
rc98("cam-feeds-3",0,{p:[
 {t:"p",x:"**Material removal rate** $Q$ is volume cut per unit time, in $mm^3/min$ here. Model the cut as a rectangle."},
 {t:"p",x:"Measure axial depth $a_p$ along the tool axis and radial width $a_e$ across the cut. Use mm for both, and mm/min for feed $v_f$."}]});

/* 1 · Rule in words → formula, Fill "per second". Divide mm³/min by 60 s/min; J/mm³ × mm³/s = J/s = W. Energies are lesson/demo estimates. */
rc98("cam-feeds-3",1,{p:[
 {t:"p",x:"**Specific cutting energy** $u$ is energy needed per unit volume removed. For cutting power $P$ in watts, use $Q$ in cubic millimetres [[per second]]."},
 {t:"p",x:"Divide the removal rate in $mm^3/min$ by 60. A watt is one joule per second."},
 {t:"eq",eq:"P = uQ",cap:"Use estimated $u$ in $J/mm^3$ and $Q$ in $mm^3/s$"},
 {t:"p",x:"The demo uses $0.7$ $J/mm^3$ for aluminum and $3$ $J/mm^3$ for mild steel. Actual values depend on the cut."}]});

/* 2 · Scaling, Guess. Q′ = (2ap)·ae·vf = 2Q; same u gives P′ = 2P. */
rc98("cam-feeds-3",2,{p:[
 {t:"p",x:"Keep radial width, feed, spindle speed and specific cutting energy fixed. Change only the axial depth."},
 {t:"p",x:"Twice the depth removes twice the volume each second. In this model it also needs twice the cutting power."},
 {t:"p",x:"In the same model, a narrower cut needs less power at the same depth and feed. At fixed feed, rpm and tooth count, the programmed advance per tooth stays the same."},
 {t:"p",x:"Check the power available at the chosen rpm. If the cut demands more power, the spindle may slow or stall."}],
 g:{at:1,q:"What does doubling axial depth do to the estimated cutting power?",o:[
  ["It stays the same",0,"The feed is unchanged, but the tool takes a deeper slice and removes more volume each second."],
  ["It doubles",1,"The volume removed per second doubles at the same energy per unit volume."],
  ["It quadruples",0,"Only one size of the cut changed. The width stayed fixed."]]}});

/* 3 · Worked example, no interaction. 5·10·600 = 30,000 mm³/min; ÷60 = 500 mm³/s; 500·0.7 = 350 W. */
rc98("cam-feeds-3",3,{p:[
 {t:"giv",lab:"Steady rectangular cut · aluminum",rows:[["a_p","5","mm"],["a_e","10","mm"],["v_f","600","mm/min"],["u","0.7","J/mm^3"]]},
 {t:"step",f:"Q = a_p a_e v_f",v:"30,000",u:"mm^3/min"},
 {t:"step",f:"30,000 ÷ 60",v:"500",u:"mm^3/s"},
 {t:"step",f:"P ≈ 0.7 × 500",v:"350",u:"W",fin:1}]});

/* ---------- cam-feeds-4 · Chip thinning and stickout ---------- */
/* 0 · Terms → value rows, Fill "as a fraction of". 0.5 = 1/2; 0.1 = 1/10. */
rc98("cam-feeds-4",0,{p:[
 {t:"p",x:"**Radial engagement** $a_e$ is the width of material cut sideways into the work. The cutter diameter is $D$."},
 {t:"p",x:"Write the width of the cut [[as a fraction of]] the diameter."},
 [{t:"vt",l:"Half the tool diameter",v:"a_e / D = 0.5"},
  {t:"vt",l:"A tenth of the diameter",v:"a_e / D = 0.1"}]]});

/* 1 · Terms, no interaction. With a round cutter the chip reaches fz at 90°; the arc reaches 90° starting at ae/D = 1/2. */
rc98("cam-feeds-4",1,{p:[
 {t:"p",x:"**Programmed chip load** $f_z$ is how far the cutter advances per tooth, in mm/tooth."},
 {t:"p",x:"For a round cutter with a small advance per tooth, a cut at least half a diameter wide includes the angle where the chip reaches that full thickness."}]});

/* 2 · Cause and effect, no interaction. */
rc98("cam-feeds-4",2,{p:[
 {t:"p",x:"In a light side cut, each tooth passes through a short arc of material."},
 {t:"p",x:"If the cut is narrower than half the diameter, that arc misses the angle where the chip would reach full programmed thickness."},
 {t:"p",x:"The maximum thickness $h_{ex}$ is smaller than $f_z$. This is **radial chip thinning**."}]});

/* 3 · Legend → formula → value rows, Guess. R = D/2, cos θ = (R−ae)/R = 1−2r; k = sin θ = 2√(r(1−r)); k(.5)=2√.25=1; k(.1)=2√.09=.600. */
rc98("cam-feeds-4",3,{p:[
 [{t:"p",x:"Let $r = a_e / D$ be the fraction of diameter engaged and $k$ the ratio of maximum chip thickness to feed per tooth."},
  {t:"eq",eq:"k = 2√{r(1 − r)}",cap:"Round cutter, $0 < r ≤ 0.5$, with $f_z$ small compared with $D$"}],
 [{t:"vt",l:"Tenth width · $r = 0.1$",v:"k = 0.600"},
  {t:"vt",l:"Half width · $r = 0.5$",v:"k = 1"}],
 {t:"eq",eq:"h_{ex} = k f_z",cap:"Maximum thickness in mm, using $k$ at this engagement"}],
 g:{at:1,q:"At $r = 0.1$, what percentage of feed per tooth does the chip thickness reach?",o:[
  ["10%",0,"That is the fraction of the diameter engaged. The thickness fraction comes from the equation."],
  ["60%",1,"Multiply 0.1 by 0.9, then take the square root to get 0.3. Twice that is 0.6."]]}});

/* 4 · Rule in words → formula, Fill "divide by". Invert hex = k fz; fixed engagement gives the same k. */
rc98("cam-feeds-4",4,{p:[
 {t:"p",x:"A rounded edge needs a **minimum chip thickness** to form a chip. Below that threshold it can rub, heat the work and wear away the side of the edge. That is **flank wear**."},
 {t:"p",x:"To set the programmed chip load for a target chip thickness, [[divide by]] the thinning factor."},
 {t:"eq",eq:"f_z = h_{ex} / k",cap:"Use the target thickness $h_{ex}$ and the factor $k$ at the chosen width."},
 {t:"p",x:"At the same rpm, a larger programmed chip load takes a higher feed rate. Stay within the tool and machine limits."}]});

/* 5 · Scaling, Guess. δ = FL³/(3EI), I = πD⁴/64; (1+.50)³ = 3.375; stiffness ratio (10/6)⁴ = 7.716. */
rc98("cam-feeds-4",5,{p:[
 {t:"p",x:"**Stickout** $L$ is the tool length past the holder. Model the tool as a solid round beam held at one end, with a sideways force at its tip."},
 [{t:"eq",eq:"δ ∝ L^3 / D^4",cap:"Tip movement $δ$ at the same tip force and tool material"},
  {t:"vt",l:"Stickout up 50% · same $D$",v:"3.38×",u:"deflection"}],
 {t:"p",x:"**Stiffness** is force per unit deflection. At the same stickout, the model gives a 10 mm tool about 7.72 times the stiffness of a 6 mm tool."}],
 g:{at:1,q:"At the same tip force and diameter, increase stickout by 50%. How does tip deflection, or sideways movement, change?",o:[
  ["1.5× as much",0,"That would scale deflection directly with length. A tip-loaded beam bends in proportion to length cubed."],
  ["2.25× as much",0,"That squares the length ratio. A tip-loaded beam's deflection uses the cube of that ratio."],
  ["About 3.38× as much",1,"The cube of the length ratio gives the deflection ratio."]]}});

/* ---------- cam-feeds-speeds-1 · Spindle and cutting speed ---------- */
/* 0 · Terms → scaling, Guess. At fixed n, Vc′/Vc = D′/D, so D′ = 2D gives 2Vc. */
rc98("cam-feeds-speeds-1",0,{p:[
 {t:"p",x:"**Spindle speed** counts turns of the tool per minute. In **peripheral milling**, the side of the cutter does the cutting."},
 {t:"p",x:"**Cutting speed** is the edge's **tangential speed**, or how fast it travels along its circular path. At the same spindle speed, twice the diameter gives twice the cutting speed."},
 {t:"p",x:"The larger circle gives the edge twice as far to travel in each turn."}],
 g:{at:1,q:"Two cutters turn at the same rpm. One has twice the diameter. How does its edge speed compare with the smaller cutter's?",o:[
  ["Half as fast",0,"Both turn equally often. An edge farther from the center travels farther per turn."],
  ["Just as fast",0,"The turns per minute match, but the distance per turn is longer for the larger tool."],
  ["Twice as fast",1,"The path is twice as long per turn at the same number of turns per minute."]]}});

/* 1 · Legend → rule → formula, Fill "multiplied by". πD mm/rev × n rev/min ÷ 1,000 mm/m = Vc m/min. */
rc98("cam-feeds-speeds-1",1,{p:[
 {t:"vars",vars:[["D","cutter diameter (mm)"],["n","spindle speed (rev/min)"],["V_c","cutting speed at the rim (m/min)"]]},
 {t:"p",x:"The distance per turn is [[multiplied by]] the turns per minute. Then convert millimetres to metres."},
 {t:"eq",eq:"V_c = πDn / 1000",cap:"Round cutter, edge at diameter D"}]});

/* 2 · Process in words, no interaction. The figure gives C = πD; the mm-to-m conversion is 1 m = 1,000 mm. */
rc98("cam-feeds-speeds-1",2,{p:[
 {t:"p",x:"Follow one edge around the circle in the figure. It travels one **circumference**, the distance around the rim, in each turn."},
 {t:"p",x:"With diameter in mm, the path length is also in mm. Multiplying by the number of turns per minute gives mm/min before the conversion to m/min."}]});

/* 3 · Worked example, no interaction. π·10 = 31.4159 mm/rev; π·10·3,000/1,000 = 94.2478 m/min. */
rc98("cam-feeds-speeds-1",3,{p:[
 {t:"giv",lab:"Round cutter · edge at the rim",rows:[["D","10","mm"],["n","3,000","rev/min"]]},
 {t:"step",f:"πD = π × 10",v:"31.42",u:"mm/rev"},
 {t:"step",f:"V_c = πDn / 1000",v:"94.25",u:"m/min",fin:1}]});

/* ---------- cam-feeds-speeds-2 · Feed per tooth ---------- */
/* 0 · Terms → relation, Fill "divide by". */
rc98("cam-feeds-speeds-2",0,{p:[
 {t:"p",x:"**Feed rate** is how fast the tool advances along its path relative to the work."},
 {t:"p",x:"To find **feed per tooth**, take the total advance and [[divide by]] the number of teeth that pass."},
 {t:"p",x:"Distance advanced ÷ tooth passages gives the feed per tooth in mm/tooth."}]});

/* 1 · Terms, no interaction. The figure shows vf = fz·z·n; (mm/tooth)·(teeth/rev)·(rev/min) = mm/min. */
rc98("cam-feeds-speeds-2",1,{p:[
 {t:"p",x:"In the figure, $f_z$ is the programmed advance per tooth. Use $z$ for tooth count and $n$ for turns per minute."},
 {t:"p",x:"The tooth count times the turns per minute gives tooth passages per minute. Multiply by the advance per passage to get feed rate $v_f$ in mm/min."}]});

/* 2 · Rule in words, Guess about chip thickness in a shallow side cut. */
rc98("cam-feeds-speeds-2",2,{p:[
 {t:"p",x:"More tooth passages per minute require faster feed to preserve the same advance per tooth."},
 {t:"p",x:"The programmed advance can stay the same while the chip gets thinner. In a shallow side cut, the tooth travels through a shorter arc of material and can miss the point where the chip would reach full thickness."}],
 g:{at:1,q:"Keep the tool, rpm and feed fixed. Can a shallower cut into the side of the work make each chip thinner?",o:[
  ["Yes",1,"A shallower side cut changes which part of the cutter's circular path is in the material."],
  ["No",0,"Fixed feed and rpm hold the advance per tooth steady. The actual chip also depends on the engaged part of the cutter."]]}});

/* 3 · Worked example, no interaction. 4·3,000 = 12,000 tooth passages/min; 0.05·12,000 = 600 mm/min; 1 min = 60 s. */
rc98("cam-feeds-speeds-2",3,{p:[
 {t:"giv",lab:"Steady feed and spindle speed",rows:[["f_z","0.0500","mm/tooth"],["z","4","teeth"],["n","3,000","rev/min"]]},
 {t:"step",f:"zn = 4 × 3,000",v:"12,000",u:"teeth/min"},
 {t:"step",f:"v_f = f_z zn",v:"600",u:"mm/min",fin:1},
 {t:"p",x:"At a constant feed, distance in mm divided by feed in mm/min gives minutes. Multiply by 60 for seconds."}]});

/* ---------- cam-feeds-speeds-3 · Machine limits and actual feed ---------- */
/* 0 · Process chain, Fill "before". */
rc98("cam-feeds-speeds-3",0,{p:[
 {t:"p",x:"The machine may be unable to reach the requested spindle speed or feed rate."},
 {t:"p",x:"Apply the spindle limit [[before]] choosing the feed rate for the target advance per tooth."},
 {t:"chain",items:["Request rpm","Apply rpm limit","Find feed","Check feed limit"],hl:1},
 {t:"p",x:"Each step uses what the machine can actually deliver at the preceding step."}]});

/* 1 · Legend → formula, no interaction. 1,000 converts m/min to mm/min; divide by πD mm/rev, then cap and compute vf. */
rc98("cam-feeds-speeds-3",1,{p:[
 {t:"p",x:"For a round tool of diameter $D$ in mm and target edge speed $V_c$ in m/min, first find the required rpm $n_{req}$."},
 {t:"eq",eq:"n_{req} = 1000 V_c / (πD)",cap:"For edge speed at the tool rim"},
 {t:"p",x:"Actual spindle speed $n$ is the lower of the requested speed $n_{req}$ and the limit $n_{max}$."},
 {t:"p",x:"Find the required feed $v_f$ in mm/min from $n$, tooth count $z$, and target advance $f_z$ in mm/tooth."},
 {t:"eq",eq:"v_f = f_z zn",cap:"Use actual rpm and check this feed against the machine limit"}]});

/* 2 · Compare cases, Guess. fz = vf/(zn); at fixed vf and z, lower n raises fz. At fixed n and z, lower vf lowers fz. */
rc98("cam-feeds-speeds-3",2,{p:[
 {t:"p",x:"Consider the same cutter in two cases. In each case, only one machine limit is reached."},
 {t:"p",x:"With rpm capped and the original feed unchanged, fewer cutting teeth pass per minute. Each tooth gets more advance."},
 {t:"p",x:"With feed capped and rpm unchanged, the same number of tooth passages shares less advance. The actual feed per tooth drops."}],
 g:{at:1,q:"The spindle runs slower than requested while feed stays at its original setting. How does actual feed per tooth compare with the target?",o:[
  ["Higher",1,"Fewer tooth passages share the same distance advanced per minute."],
  ["Lower",0,"That would happen if feed dropped at fixed rpm. Here the number of tooth passages per minute drops."],
  ["The same",0,"To keep the same advance per tooth, feed would need to fall in proportion to rpm."]]}});

/* 3 · Worked example, no interaction. 1,000·200/(π·10) = 6,366.20 rpm > 5,000 rpm; π·10·5,000/1,000 = 157.080 m/min. */
rc98("cam-feeds-speeds-3",3,{p:[
 {t:"giv",lab:"Round cutter · edge at the rim",rows:[["D","10","mm"],["V_c","200","m/min target"],["n_{max}","5,000","rpm limit"]]},
 {t:"step",f:"n_{req} = 1000 V_c / (πD)",v:"6,366",u:"rpm"},
 {t:"step",f:"n = n_{max}",v:"5,000",u:"rpm"},
 {t:"step",f:"Actual V_c = πDn / 1000",v:"157.1",u:"m/min",fin:1}]});

/* ---------- cam-feeds-speeds-4 · Power and torque constraints ---------- */
/* 0 · Terms → takeaway, no interaction. */
rc98("cam-feeds-speeds-4",0,{p:[
 {t:"p",x:"**Torque** is the twisting effort needed to turn the tool. **Power** is the energy delivered each second."},
 {t:"p",x:"Check how much of each the spindle can deliver at the planned rpm."},
 {t:"take",x:"A cut can need less than the spindle's rated power and still demand too much torque at low rpm."},
 {t:"p",x:"To estimate cutting power, use **specific cutting energy** $u$, the energy needed per volume removed, in $J/mm^3$."}]});

/* 1 · Terms → unit conversion, Fill "per second". The figure gives ae·ap·vf in mm³/min; dividing by 60 yields mm³/s. */
rc98("cam-feeds-speeds-4",1,{p:[
 {t:"p",x:"For a rectangular cut, $a_e$ is width across the cut and $a_p$ is depth along the tool axis. Use mm for both and mm/min for feed $v_f$."},
 {t:"p",x:"For cutting power in watts, use removal rate $Q$ in cubic millimetres [[per second]]."},
 {t:"p",x:"Divide the rate in the figure by 60 to change $mm^3/min$ to $mm^3/s$."}]});

/* 2 · Legend → formulas, Guess. (2π rad/rev)·n/60 = ω; T = Pcut/ω, so at fixed Pcut, lower ω means higher T. */
rc98("cam-feeds-speeds-4",2,{p:[
 [{t:"p",x:"Use $u$ in $J/mm^3$ and $Q$ in $mm^3/s$."},
  {t:"eq",eq:"P_{cut} = uQ",cap:"Estimated cutting power $P_{cut}$ in watts"}],
 {t:"p",x:"At fixed cutting power, slower speed needs more torque."},
 {t:"p",x:"**Angular speed** $ω$ is angle turned per second. For $n$ in rpm, $ω = 2πn / 60$ in rad/s."},
 {t:"eq",eq:"T = P_{cut} / ω",cap:"Torque $T$ in N·m at nonzero speed. Ignore spindle losses."}],
 g:{at:1,q:"At the same cutting power, what happens to torque if the spindle slows down?",o:[
  ["It falls",0,"The spindle makes fewer turns to deliver the same energy each second. Each turn needs more twisting effort."],
  ["It rises",1,"The same power at lower angular speed requires higher torque."]]}});

/* 3 · Worked example, no interaction. 5·2·600/60 = 100 mm³/s; 2·100 = 200 W; 2π·300/60 = 31.4159 rad/s; 200/31.4159 = 6.366 N·m. */
rc98("cam-feeds-speeds-4",3,{p:[
 {t:"giv",lab:"Steady rectangular cut · 300 rpm",rows:[["a_e","5","mm"],["a_p","2","mm"],["v_f","600","mm/min"],["u","2","J/mm^3"]]},
 {t:"step",f:"Q = a_e a_p v_f / 60",v:"100",u:"mm^3/s"},
 {t:"step",f:"P_{cut} = uQ",v:"200",u:"W"},
 {t:"step",f:"ω = 2π × 300 / 60",v:"31.42",u:"rad/s"},
 {t:"step",f:"T = P_{cut} / ω",v:"6.366",u:"N·m",fin:1}]});

/* 4 · Model limits, Fill "varies with". */
rc98("cam-feeds-speeds-4",4,{p:[
 {t:"p",x:"Specific cutting energy [[varies with]] the material and cutting conditions."},
 {t:"p",x:"Changing the material or how the edge engages can change the energy needed to remove the same volume."},
 {t:"p",x:"At fixed $u$ and cut dimensions, doubling feed doubles power. If rpm also doubles, cutting torque stays the same."},
 {t:"p",x:"Use the model to screen power and torque. Check tool life, chatter (cutting vibration), chip evacuation (clearing chips out of the cut), and manufacturer settings separately."}]});

/* question fixes from review */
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
 q.q="Rank these materials by typical carbide starting cutting speed, highest first.";
 q.why="Typical starting speed falls as materials get tougher and hold heat at the cutting edge: aluminum, then mild steel, stainless and titanium. Stainless and titanium ranges can overlap, so the toolmaker's data for the actual grade and cut decide.";
})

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
 q.q="A cutter rubs at a programmed chip load of 0.0250 mm/tooth. The toolmaker recommends a thicker chip for this cut. Which single change helps?";
 q.ans="Double the feed rate";
 q.wrong=["Halve the feed rate","Double the spindle speed","Use twice as many cutting teeth"];
 q.why="Doubling feed doubles advance per tooth, thickening the chip. Halving feed thins the chip. Doubling rpm or tooth count doubles the number of tooth passages per minute and halves advance per tooth.";
});

/* cam-feeds-3#2 · Establish fixed conditions and separate removal per pass from removal rate. */
qfix("cam-feeds-3",2,/^Which change doubles the removal rate without changing chip load/,q=>{
 q.q="In steady milling, which single change doubles material removal rate while keeping programmed chip load the same?";
 q.wrong[1]="Make a second identical cut at the same settings";
 q.wrong=q.wrong.map(w=>/^Double the spindle speed/.test(w)?"Double the spindle speed at the same feed rate (mm/min)":w);
 q.why="Doubling depth doubles the cut area at the same feed. Doubling rpm alone halves programmed chip load and leaves removal rate unchanged. A second identical cut removes more total material at the same rate. Halving tooth count doubles programmed chip load at the same cut area and feed.";
});

/* cam-feeds-3#3 · Preserve programmed feed per tooth and use the constant-energy model.
   At fixed ap, feed, and u, P'/P = ae'/ae. 2.0/2.6 = 0.7692. */
qfix("cam-feeds-3",3,/^A spindle delivers 2 kW, but a planned steel cut needs 2\.6 kW/,q=>{
 q.q="At the planned rpm the spindle has 2.0 kW of cutting power available, but a steel cut is estimated to need 2.6 kW. Assume constant specific cutting energy. Which change lowers the estimate while keeping the tool diameter and programmed feed per tooth the same?";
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
 q.ans="Increase the feed rate (mm/min) at the same rpm";
 q.wrong=["Reduce the feed rate (mm/min) at the same rpm","Raise rpm at the same feed rate in mm/min","Halve axial depth at the same feed and rpm"];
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
 q.why="The cut needs 200/(2π × 300/60) = 6.366 N·m, above the available 5.00 N·m. The cut is below the 500 W rating, but that torque limit allows only 157 W at 300 rpm. Passing the power check does not clear the torque check. Converting rpm to rad/s expresses the same speed in different units.";
 q.wrong=q.wrong.map(w=>w=="The wattage check establishes sufficient capacity"?"The 500 W rating alone shows the cut is feasible":w);
});

/* cam-feeds-speeds-4#3 · Explain which ratio each distractor misses. */
qfix("cam-feeds-speeds-4",3,/^A screening calculation assumes constant u/,q=>{
 q.why="At constant specific energy and cut dimensions, doubling feed doubles cutting power. Doubling rpm doubles angular speed. Their ratio stays the same. Twice the torque counts only the power change. Half the torque counts only the speed change. Four times the torque multiplies the two factors instead of dividing.";
});

try{NEWS.unshift({d:"2026-12-04",t:["CAM cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word.", "Fixed answers and wording in CAM."]})}catch(e){}
try{TF48.unshift({b:"b162",k:"cx162",t:"Codex: CAM, fixes for CAM",c:"CAM cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word. Fixed answers and wording in CAM.",go:["lesson","cam-feeds-1"]})}catch(e){}
