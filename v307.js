/* ===== v307 (2026-12-09): a Poke that helps on the H7/g6 fit question =====
   From Seth's phone test of 2026-12-08 (docs/PHONE_TESTS.md, "Saved for later").
   1. "Poke does not help on Shop talk lesson 2, the 10 H7 / 10 g6 question." vocab2#1 had no hint, so pokeText fell
      back to the lesson card with the most words in common with the question. Neither card shares a 4+ letter word
      with it ("holes"/"shafts" vs "hole"/"shaft"), so the tie went to card 0: the chamfer and fillet card. It now has
      its own hint (data only: same question, same position and key vocab2#1).
      Numbers (ISO 286, nominal 10 mm, in the 6 to 10 mm size range): IT7 = 15 µm, IT6 = 9 µm, g: es = −5 µm.
      Hole H7: 10.000 to 10.015 mm. Shaft g6: es = −0.005, ei = −0.005 − 0.009 = −0.014 → 9.986 to 9.995 mm.
      Smallest gap 10.000 − 9.995 = 0.005 mm, largest 10.015 − 9.986 = 0.029 mm: no shared size.
      The hint shows the two bands and asks the question; it does not name the fit (the answer).
   Checked and left alone (already fixed in b300, in build 15): the lesson bar going back (v300 §3, high-water mark per
   session) and the Work it out and flag tips at the same time (v300 §4b). "Test recent fixes" is hidden in the app on
   purpose (v219 §3, App Store cleanup). */
try{FB.ver="b307"}catch(e){}
try{qfix("vocab2",1,/^A hole is 10 H7 and the shaft is 10 g6\./,q=>{q.hint="Line the two bands up against the 10 mm nominal size. An H hole starts at nominal: 10 H7 runs from 10.000 to 10.015 mm. A g shaft sits just below nominal: 10 g6 runs from 9.986 to 9.995 mm. Is there any size both parts could have? Then match that to the fit names on the card."})}catch(e){}
try{TF48.unshift(
 {b:"b307",k:"pk307",t:"Poke on the H7/g6 question helps",c:"Shop talk, Edges and fits (vocab2), the 10 H7 / 10 g6 question: tap Poke. It shows the hole band 10.000 to 10.015 mm and the shaft band 9.986 to 9.995 mm, not the chamfer card.",go:["q","vocab2",1,1]})}catch(e){}
