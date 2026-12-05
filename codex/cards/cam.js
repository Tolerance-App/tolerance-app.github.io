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
