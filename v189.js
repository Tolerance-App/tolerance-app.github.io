/* ===== v189 (2026-12-06): Manufacturing cards get more Fill words =====
   Fifth course through the audits (docs/LEARNING_DESIGN.md → "Auditing cards"; b185–b188 before it). Seth: "start
   away, and chug along". Every change judged by hand.
   1. 13 Manufacturing cards rewritten as rc98 overrides. Cards only: `cards`, `qs`, lesson ids and question order
      untouched. Each card's comment says what changed.
   2. Fill 16% → 39% of the course's 51 cards (14 keep their Guess). Many of the rest are vocabulary or process
      lists with no relation word worth blanking, so they stay without one.
   Relation checked: bending force ∝ t², so 10% thicker sheet → 1.1² = 1.21, 21% more force. */
try{FB.ver="b189"}catch(e){}
try{TF48.unshift({b:"b189",k:"mfg189",t:"Manufacturing: more fill-ins",c:"13 cards given a fill-in word (packing adds melt as the part shrinks, long bridges sag, brakes overbend). See if the blanks feel fair.",go:["lesson","mfg-injection-molding-3"]})}catch(e){}

/* mfg-injection-molding-1 card 2: Fill */
rc98("mfg-injection-molding-1",1,{"p": [{"t": "p", "x": "Every shot runs the same cycle:"}, {"t": "chain", "items": ["clamp", "inject", "pack", "cool", "eject"], "hl": 2}, {"t": "p", "x": "**Packing** pressure keeps adding melt as the part [[shrinks]], so it doesn't come out undersized or sunk."}, {"t": "p", "x": "Ejector pins push the solid part out, and the clamp closes for the next shot."}]});
/* mfg-injection-molding-2 card 4: Fill */
rc98("mfg-injection-molding-2",3,{"p": [{"t": "p", "x": "**Ribs** add stiffness without making the wall thick."}, {"t": "p", "x": "Keep a rib about half the wall thickness. A thicker rib makes a fat junction that shrinks [[late]] and shows a **sink mark**."}]});
/* mfg-injection-molding-3 card 1: Fill */
rc98("mfg-injection-molding-3",0,{"p": [{"t": "p", "x": "Melt pressure in the cavity pushes the two mold halves [[apart]]."}, {"t": "p", "x": "The clamp holds against that pressure acting on the part's **projected area**: the shadow it casts along the opening direction."}]});
/* mfg-injection-molding-3 card 3: Fill */
rc98("mfg-injection-molding-3",2,{"p": [{"t": "p", "x": "Melt pressure pushes on every surface it touches, side walls too."}, {"t": "p", "x": "Pressure on opposite side walls pushes sideways and [[cancels]] out."}, {"t": "take", "x": "Only area facing the opening direction pushes the halves apart: projected area, not surface area."}]});
/* mfg-injection-molding-3 card 5: fluency (grammar) */
rc98("mfg-injection-molding-3",4,{"p": [{"t": "p", "x": "Pick a press whose rated force covers $F = pA$, with some margin."}, {"t": "p", "x": "Too little clamp force: melt escapes between the halves as **flash**, a thin fin along the parting line."}, {"t": "p", "x": "Far too much clamp force wastes press capacity and wears the mold."}], "g": {"at": 1, "q": "The press can't quite hold the mold shut. The parts come out with…", "o": [["flash", 1, "The halves crack open a little and melt squeezes into the gap along the parting line."], ["a short shot", 0, "A short shot is melt freezing before the cavity fills, from low injection pressure or cold melt. A weak clamp lets melt out, not in short."], ["sink marks", 0, "Sink comes from thick sections shrinking after the skin sets, not from the halves opening."]]}});
/* mfg-injection-molding-4 card 1: Fill */
rc98("mfg-injection-molding-4",0,{"p": [{"t": "p", "x": "Most molding defects trace to one of four causes."}, [{"t": "term", "s": "1", "x": "**Not enough material**: short shots."}, {"t": "term", "s": "2", "x": "**Too much pressure**: flash."}], [{"t": "term", "s": "3", "x": "**Trapped gas**: burn marks and bubbles."}, {"t": "term", "s": "4", "x": "**Uneven cooling and shrinkage**: sink, voids and warp."}], {"t": "take", "x": "Name the cause before changing settings: each one needs a [[different]] fix."}]});
/* mfg-additive-1 card 3: Fill */
rc98("mfg-additive-1",2,{"p": [{"t": "p", "x": "Thinner layers smooth the stair steps on slopes, but take [[more]] layers to reach the same height."}, {"t": "eq", "lab": "Layer count", "eq": "N = H / h", "cap": "build time ∝ N for a fixed time per layer", "vars": [["H", "part height"], ["h", "layer height"]]}]});
/* mfg-additive-2 card 1: Fill; reworded */
rc98("mfg-additive-2",0,{"p": [{"t": "p", "x": "FDM can print overhangs up to about 45° from vertical without support on almost any printer."}, {"t": "p", "x": "Each new layer still rests partly on the one below it."}, {"t": "p", "x": "A well-tuned printer with strong part cooling can often hold [[steeper]] overhangs, 60–75°."}]});
/* mfg-additive-2 card 4: Fill */
rc98("mfg-additive-2",3,{"p": [{"t": "p", "x": "A **bridge** spans the gap between two supports."}, {"t": "p", "x": "Short bridges print fine; long ones [[sag]]."}, {"t": "take", "x": "Reorienting the part can often remove most supports entirely."}]});
/* mfg-additive-3 card 2: Fill */
rc98("mfg-additive-3",1,{"p": [{"t": "p", "x": "For FDM, strength across the layers is often around half to three quarters of the strength along them."}, [{"t": "vt", "l": "Along the layers, example", "v": "50", "u": "MPa"}, {"t": "vt", "l": "Across the layers, at 60%", "v": "30", "u": "MPa"}], {"t": "p", "x": "It [[drops]] further when each layer cools before the next one lands on it."}]});
/* mfg-additive-4 card 1: Fill */
rc98("mfg-additive-4",0,{"p": [{"t": "p", "x": "Metal **powder bed fusion** melts metal powder with a laser, layer by layer."}, {"t": "p", "x": "Rapid heating and cooling lock in **residual stress**."}, {"t": "take", "x": "That stress can [[warp]] the part or crack its supports."}]});
/* mfg-sheet-3 card 1: Fill */
rc98("mfg-sheet-3",0,{"p": [{"t": "p", "x": "After bending, the elastic part of the strain recovers, so the part springs open a little: **springback**."}, {"t": "take", "x": "Brakes [[overbend]] so the part springs back to the target angle."}]});
/* mfg-sheet-4 card 3: Fill (1.1² = 1.21) */
rc98("mfg-sheet-4",2,{"p": [{"t": "p", "x": "Same material. Change one thing at a time:"}, {"t": "tbl", "head": ["Change", "Force"], "rows": [["2× thickness t", "× 4"], ["2× bend length L", "× 2"], ["2× die opening V", "÷ 2"]], "hi": [0, 1]}, {"t": "p", "x": "Thickness dominates, as $t^2$. Sheet 10% over spec needs 21% [[more]] force and can overload a brake."}]});
