/* ===== v198 (2026-12-06): Physics 1 cards get more Fill words =====
   Physics 1 (algebra) through the audits (docs/LEARNING_DESIGN.md → "Auditing cards"): tools/fluency.py and
   tools/fillpick.py, every pick and flag judged by hand.
   1. Physics is a module edited in place (docs/PHYSICS.md), so the card edits are in phys/p1-*.js, not rc98 overrides.
      Cards only: `qs`, lesson ids and question order untouched.
   2. Fill words added where a sentence states a relation (doubles, weaker, levels off, barely moves, the same…);
      giveaway blanks dropped (already on screen in a table or the sentence) and number/noun blanks swapped for the
      relation word. Fill 16% → 51% (194 of 383; 80 cards have a Guess).
   3. Fluency: long sentences split (skydiver, rocket, Doppler beats, calorimetry, equal-mass collisions), two cards
      that opened on "This/It" given a subject, and ρ_object/ρ_fluid on the buoyancy card set as a math chip (it
      rendered as ρ_o + "bject").
   No values changed. */
try{FB.ver="b198"}catch(e){}
try{TF48.unshift({b:"b198",k:"ph198",t:"Physics 1: more fill-ins",c:"160 physics cards got a fill-in word or a smoother sentence (doubling the distance from the pivot doubles the torque; a wave's medium stays where it is). See if the blanks feel fair.",go:["lesson","p1-tq-1"]})}catch(e){}
