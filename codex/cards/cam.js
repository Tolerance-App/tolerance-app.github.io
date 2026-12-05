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
 {t:"vars",vars:[["V_c","target cutting speed (m/min)"],["D","cutter diameter (mm)"],["n","spindle speed (rev/min or rpm)"]]},
 {t:"eq",eq:"n = 1000 V_c / (πD)",cap:"Cutting at the rim of a round tool"}]});

/* 2 · Scaling table, Guess. At fixed Vc, D′ = 2D gives n′/n = D/(2D) = 1/2. */
rc98("cam-feeds-1",2,{p:[
 {t:"p",x:"Keep the target cutting speed fixed and change only the cutter diameter."},
 {t:"tbl",head:["Diameter","Needed rpm"],rows:[["Twice as large","× ½"],["Half as large","× 2"]],hi:[0,1]},
 {t:"p",x:"The edge of a larger cutter goes farther in each turn. A small cutter may need more rpm than the spindle can deliver."}],
 g:{at:1,q:"The cutter diameter doubles. What happens to the required rpm?",o:[
  ["It doubles",0,"Each turn covers twice the distance, so doubling the turns as well would raise the cutting speed."],
  ["It halves",1,"Twice the distance per turn needs half as many turns to cover the same distance per minute."],
  ["It stays the same",0,"The same number of turns of the larger cutter would cover more distance per minute."]]}});

/* 3 · Worked example, no interaction. π·10 = 31.4159 mm/rev; 100·1,000 = 100,000 mm/min; 100,000/31.4159 = 3,183.10 rpm. */
rc98("cam-feeds-1",3,{p:[
 {t:"giv",lab:"Round end mill · cutting at the rim",rows:[["V_c","100","m/min"],["D","10","mm"]]},
 {t:"step",f:"πD = π × 10",v:"31.42",u:"mm/rev"},
 {t:"step",f:"1000 V_c ÷ πD",v:"3,183",u:"rpm",fin:1}]});

/* 4 · Compare materials, Guess about the usual carbide speed ranking. */
rc98("cam-feeds-1",4,{p:[
 {t:"p",x:"Suppose the cutter uses **carbide**, a hard tool material. The work material affects how much heat builds up at its edge."},
 {t:"p",x:"Aluminum alloys typically allow the highest cutting speeds of these materials. They are relatively soft and conduct heat away from the edge well."},
 {t:"chain",items:["Aluminum","Mild steel","Stainless","Titanium"],hl:0},
 {t:"p",x:"The chain runs from typically faster to slower. Many stainless and titanium alloys conduct heat poorly and need lower speeds. Use tool data for the actual alloy and setup."}],
 g:{at:1,q:"Which work material usually allows the highest speed with a suitable carbide cutter?",o:[
  ["Mild steel",0,"Mild steel can run faster than many stainless alloys, but aluminum usually cuts with less resistance and carries heat away faster."],
  ["Stainless steel",0,"Many stainless alloys keep more heat near the edge, limiting cutting speed."],
  ["Aluminum alloy",1,"Aluminum alloys usually cut with relatively low resistance and carry heat away well."]]}});

/* ---------- cam-feeds-2 · Feed rate and chip load ---------- */
/* 0 · Terms → compare pair, Fill "too thin". */
rc98("cam-feeds-2",0,{p:[
 {t:"p",x:"Programmed **chip load** $f_z$ is the advance per cutting tooth, in mm/tooth. How thick the chip actually gets also depends on how much of the tool is in the cut."},
 {t:"p",x:"When the chip is [[too thin]], the edge can rub and heat the work."},
 {t:"p",x:"A rubbing edge slides over material it is barely removing. An overly thick chip can overload or break that edge."}]});

/* 1 · Terms, no interaction. The figure shows vf = n·z·fz; (rev/min)·(teeth/rev)·(mm/tooth) = mm/min. */
rc98("cam-feeds-2",1,{p:[
 {t:"p",x:"**Feed rate** $v_f$ is how fast the tool advances through the work, in mm/min."},
 {t:"p",x:"Count the teeth passing each minute using spindle speed $n$ in rpm and tooth count $z$. Multiply by the programmed advance $f_z$ per tooth."}]});

/* 2 · Cause and effect, Guess. At fixed feed and tooth count, doubling n gives fz′ = vf/(2nz) = fz/2. */
rc98("cam-feeds-2",2,{p:[
 {t:"p",x:"Toolmakers specify a chip-load range to keep the force on the edge in a usable range. Cutting speed also affects how much heat reaches the edge."},
 {t:"p",x:"At the same feed, doubling spindle speed halves the advance per tooth. A thin chip can turn a cut into rubbing."},
 {t:"p",x:"In a cut that is rubbing because feed per tooth is too low, raising feed within the tool's range can restore chip thickness. Squeal and dust-like chips can be clues."}],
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
 {t:"p",x:"**Material removal rate** $Q$ is the volume cut away per minute. Treat the section being removed as a rectangle."},
 {t:"p",x:"Its height is **axial depth** $a_p$, measured along the tool axis. Its width is **radial width** $a_e$, measured across the cut."},
 {t:"p",x:"With both lengths in mm and feed $v_f$ in mm/min, the volume rate is in $mm^3/min$."}]});

/* 1 · Rule in words → formula, Fill "per second". Divide mm³/min by 60 s/min; J/mm³ × mm³/s = J/s = W. Energies are lesson/demo estimates. */
rc98("cam-feeds-3",1,{p:[
 {t:"p",x:"**Specific cutting energy** $u$ is the energy needed to remove a unit volume. For watts, use removal rate $Q$ in cubic millimetres [[per second]]."},
 {t:"eq",eq:"P = uQ",cap:"Estimated cutting power P in watts, with u in $J/mm^3$"},
 {t:"p",x:"Convert $Q$ from $mm^3/min$ by dividing by 60. Rough model inputs are $0.7$ $J/mm^3$ for aluminum and $3$ $J/mm^3$ for low-carbon steel. Actual values depend on the cut."}]});

/* 2 · Scaling, Guess. Q′ = (2ap)·ae·vf = 2Q; same u gives P′ = 2P. */
rc98("cam-feeds-3",2,{p:[
 {t:"p",x:"Keep radial width, feed, spindle speed and specific cutting energy fixed. Change only the axial depth."},
 {t:"p",x:"Twice the depth removes twice the volume each second. In this model it also needs twice the cutting power."},
 {t:"p",x:"Check the power available at the chosen rpm. An overloaded cut can slow or stall. It may also chatter, which is vibration during cutting."}],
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
 {t:"p",x:"**Radial engagement** $a_e$ is how far the cutter steps sideways into the material. The cutter diameter is $D$."},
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
 {t:"p",x:"That arc misses the angle where the chip would reach full programmed thickness."},
 {t:"p",x:"The maximum thickness $h_{ex}$ is smaller than $f_z$. This is **radial chip thinning**."}]});

/* 3 · Legend → formula → value rows, Guess. R = D/2, cos θ = (R−ae)/R = 1−2r; sin θ = 2√(r(1−r)); k(.5)=1, k(.1)=.600. */
rc98("cam-feeds-4",3,{p:[
 {t:"p",x:"Let $r = a_e / D$ be the engaged fraction and $k$ the fraction of programmed chip load the tooth reaches."},
 [{t:"eq",eq:"k = 2√{r(1 − r)}",cap:"Round cutter, $0 < r ≤ 0.5$, with $f_z$ small compared with $D$"},
  {t:"eq",eq:"h_{ex} = k f_z",cap:"Maximum chip thickness in mm"}],
 [{t:"vt",l:"Tenth width · $r = 0.1$",v:"k = 0.600"},
  {t:"vt",l:"Half width · $r = 0.5$",v:"k = 1"}]],
 g:{at:2,q:"At a tenth of the tool diameter, what fraction of the programmed thickness does the chip reach?",o:[
  ["10%",0,"Ten percent is the fraction of the diameter engaged. It goes into the square-root relation to get the thickness fraction."],
  ["60%",1,"The square root of 0.1 times 0.9 is 0.3. Twice that gives 0.6."],
  ["100%",0,"Full thickness starts at half-width engagement, where the factor reaches one."]]}});

/* 4 · Rule in words → formula, Fill "divide by". Invert hex = k fz; fixed engagement gives the same k. */
rc98("cam-feeds-4",4,{p:[
 {t:"p",x:"A cutting edge is slightly rounded. Below a minimum chip thickness it can rub, make heat and spoil the finish. **Flank wear** wears away the side of the cutting edge."},
 {t:"p",x:"To set the programmed chip load for a target chip thickness, [[divide by]] the thinning factor."},
 {t:"eq",eq:"f_z = h_{ex} / k",cap:"Use the target thickness $h_{ex}$ and the factor $k$ at the chosen width."},
 {t:"p",x:"At the same rpm, a larger programmed chip load takes a higher feed rate. Stay within the tool and machine limits."}]});

/* 5 · Scaling, Guess. δ = FL³/(3EI), I = πD⁴/64; (1+.50)³ = 3.375; stiffness ratio (10/6)⁴ = 7.716. */
rc98("cam-feeds-4",5,{p:[
 {t:"p",x:"**Stickout** $L$ is the length past the holder. Model the tool as a solid round beam gripped at one end and pushed sideways at its tip."},
 [{t:"eq",eq:"δ ∝ L^3 / D^4",cap:"Tip deflection δ at the same tip force and tool material"},
  {t:"vt",l:"Stickout up 50% · same $D$",v:"3.38×",u:"deflection"}],
 {t:"p",x:"**Stiffness** is force per unit deflection. At the same stickout, the model gives a 10 mm tool about 7.72 times the stiffness of a 6 mm tool."}],
 g:{at:1,q:"Leave the diameter fixed and increase stickout by 50%. How much does the tip now deflect?",o:[
  ["1.5× as much",0,"That would scale deflection directly with length. A tip-loaded beam bends in proportion to length cubed."],
  ["2.25× as much",0,"That squares the length ratio. A tip-loaded beam's deflection uses the cube of that ratio."],
  ["About 3.38× as much",1,"The cube of the length ratio gives the deflection ratio."]]}});

/* ---------- cam-feeds-speeds-1 · Spindle and cutting speed ---------- */
/* 0 · Terms → scaling, Guess. At fixed n, Vc′/Vc = D′/D, so D′ = 2D gives 2Vc. */
rc98("cam-feeds-speeds-1",0,{p:[
 {t:"p",x:"**Spindle speed** counts turns of the tool per minute. In **peripheral milling**, the side of the cutter does the cutting."},
 {t:"p",x:"**Cutting speed** is how fast the edge travels along its circular path past the work. At the same spindle speed, doubling the diameter doubles that edge speed."},
 {t:"p",x:"The larger circle gives the edge twice as far to travel in each turn."}],
 g:{at:1,q:"Two cutters turn at the same rpm. How fast does the outside edge of the double-diameter cutter travel?",o:[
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
/* 0 · Terms → relation, Fill "per tooth". */
rc98("cam-feeds-speeds-2",0,{p:[
 {t:"p",x:"**Feed rate** is how fast the tool and workpiece move past each other along the programmed path."},
 {t:"p",x:"**Feed per tooth** is that programmed advance measured [[per tooth]]."},
 {t:"p",x:"Count the teeth passing during the move and divide the distance advanced by that count."}]});

/* 1 · Terms, no interaction. The figure shows vf = fz·z·n; (mm/tooth)·(teeth/rev)·(rev/min) = mm/min. */
rc98("cam-feeds-speeds-2",1,{p:[
 {t:"p",x:"Read the figure using $f_z$ for programmed advance in mm/tooth, $z$ for tooth count and $n$ for turns per minute."},
 {t:"p",x:"The tooth count times the turns per minute gives tooth passages per minute. Multiply by the advance per passage to get feed rate $v_f$ in mm/min."}]});

/* 2 · Rule in words, Guess about chip thickness in a shallow side cut. */
rc98("cam-feeds-speeds-2",2,{p:[
 {t:"p",x:"More tooth passages per minute require faster feed to preserve the same advance per tooth."},
 {t:"p",x:"The programmed advance can stay the same while the chip gets thinner. In a shallow side cut, the tooth travels through a shorter arc of material and can miss the point where the chip would reach full thickness."}],
 g:{at:1,q:"Keep the tool, rpm and feed fixed. Can a shallower cut into the side of the work make each chip thinner?",o:[
  ["Yes",1,"A shallower side cut changes which part of the cutter's circular path is in the material."],
  ["No",0,"Fixed feed and rpm hold the advance per tooth steady. The actual chip also depends on the engaged part of the cutter."]]}});

/* 3 · Worked example, no interaction. 4·3,000 = 12,000 tooth passages/min; 0.05·12,000 = 600 mm/min. */
rc98("cam-feeds-speeds-2",3,{p:[
 {t:"giv",lab:"Steady feed and spindle speed",rows:[["f_z","0.0500","mm/tooth"],["z","4","teeth"],["n","3,000","rev/min"]]},
 {t:"step",f:"zn = 4 × 3,000",v:"12,000",u:"teeth/min"},
 {t:"step",f:"v_f = f_z zn",v:"600",u:"mm/min",fin:1},
 {t:"p",x:"For a constant-feed move, divide travel distance by feed to find the time in minutes."}]});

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
 {t:"eq",eq:"n_{req} = 1000 V_c / (πD)"},
 {t:"p",x:"If $n_{req}$ exceeds the machine's limit $n_{max}$, the actual speed $n$ is capped at $n_{max}$."},
 {t:"p",x:"Find the required feed $v_f$ in mm/min from $n$, tooth count $z$, and target advance $f_z$ in mm/tooth."},
 {t:"eq",eq:"v_f = f_z zn"}]});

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
 {t:"p",x:"Check how much of each the spindle can deliver at the cutting speed you plan to run."},
 {t:"take",x:"A cut can be within the power limit and still demand more torque than the spindle delivers at low rpm."}]});

/* 1 · Terms → unit conversion, Fill "per second". The figure gives ae·ap·vf in mm³/min; dividing by 60 yields mm³/s. */
rc98("cam-feeds-speeds-4",1,{p:[
 {t:"p",x:"For a rectangular cut, use radial width $a_e$ and axial depth $a_p$ in mm and feed $v_f$ in mm/min."},
 {t:"p",x:"For the power calculation, express the removal rate $Q$ in cubic millimetres [[per second]]."},
 {t:"p",x:"Divide the rate in the figure by 60 to change $mm^3/min$ to $mm^3/s$."}]});

/* 2 · Legend → formulas, Guess. (2π rad/rev)·n/60 = ω; T = Pcut/ω, so at fixed Pcut, lower ω means higher T. */
rc98("cam-feeds-speeds-4",2,{p:[
 [{t:"p",x:"**Specific cutting energy** $u$ is energy per cut volume, in $J/mm^3$. With removal rate $Q$ in $mm^3/s$, estimated cutting power $P_{cut}$ is in watts."},
  {t:"eq",eq:"P_{cut} = uQ"}],
 {t:"p",x:"Hold the removal rate and cutting energy per volume fixed. Compare the torque $T$ needed at different positive spindle speeds."},
 [{t:"p",x:"At the same cutting power, a slower spindle needs more torque."},
  {t:"eq",eq:"T = P_{cut} / ω",cap:"Angular speed $ω$ in rad/s, torque in N·m"}],
 {t:"p",x:"From spindle speed $n$ in rev/min, calculate angular speed $ω = 2πn / 60$."}],
 g:{at:2,q:"If the spindle turns more slowly at the same cutting power, how does required torque change?",o:[
  ["It falls",0,"At a slower speed, the spindle makes fewer turns to deliver the same energy each second. Each turn needs more twisting effort."],
  ["It rises",1,"The same power at lower angular speed requires higher torque."],
  ["It stays the same",0,"Power stays fixed here. Torque depends on both power and angular speed."]]}});

/* 3 · Worked example, no interaction. 5·2·600 = 6,000 mm³/min; 6,000/60 = 100 mm³/s; 2·100 = 200 W. */
rc98("cam-feeds-speeds-4",3,{p:[
 {t:"giv",lab:"Steady rectangular cut · constant specific energy",rows:[["a_e","5","mm"],["a_p","2","mm"],["v_f","600","mm/min"],["u","2","J/mm^3"]]},
 {t:"step",f:"Q = a_e a_p v_f / 60",v:"100",u:"mm^3/s"},
 {t:"step",f:"P_{cut} = uQ",v:"200",u:"W",fin:1}]});

/* 4 · Model limits, Fill "varies with". */
rc98("cam-feeds-speeds-4",4,{p:[
 {t:"p",x:"Specific cutting energy [[varies with]] the material and cutting conditions."},
 {t:"p",x:"Changing the material or how the edge engages can change the energy needed to remove the same volume."},
 {t:"p",x:"Use the model to screen power and torque. Check tool life, chatter (cutting vibration), chip evacuation (clearing chips out of the cut), and manufacturer settings separately."}]});
