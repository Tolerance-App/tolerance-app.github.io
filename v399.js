/* ===== v399 (2026-12-23): release b399 = b398 + the arrow standard (b392) + Tolerance Math (b388) =====
   Two finished branches merged onto the live b398: wk-arrows392 (one arrow standard in every lab, curl clearance;
   d3/kit.js, phys/kit.js and the demo files) and wk-font388 (v388.js, fonts/). Nothing here changes behaviour; this
   layer is the release line only, because the b398 bookkeeping lives in v389/v398 and old layers are not rewritten.
   1. FB.ver b399 (version.json matches).
   2. NEWS: one 2026-12-23 entry with a line for each branch.
   3. Test recent fixes: the list stays at 16. Four b398 cards that cover the least risk leave the list (lvl390, rp389,
      ball389, drop389; they move to the hidden list like every older card, ticks in tol_tf48 untouched) and four cards
      for this release go on top: arrows (mo-power), curl clearance (hollow vs solid), the maths font on two formula
      cards, and the Field calc unchanged by the font.
   4. Equations list (Field calc): b388 set the list formulas (.fq-f) in Tolerance Math at 16.5 / 14.5 px with the
      list's 1.3 line height, so 228 of 830 rows came out 1.3 to 2 px shorter than in b398 (tools/fontproof.py, the
      untouched proof, found it). The formula keeps b398's line box (1.3 x the old 18 / 15.5 px), so a row is as tall
      as before unless its name wraps differently (the formula's width is the font's: 21 rows wrap one more line, 12
      one fewer, of 830).
   No st fields, no Firestore paths, no lesson or question change. */
try{FB.ver="b399"}catch(e){}
try{const s=document.createElement("style");s.id="css399";
 s.textContent="body .fq-f{line-height:23.4px}body .fq-row.fq-sm .fq-f{line-height:20.15px}";document.head.appendChild(s)}catch(e){}

try{NEWS.unshift({d:"2026-12-23",t:[
 "Arrows in every lab follow one standard: a clear tail, one head, spaced off the part.",
 "Formulas now use Tolerance’s own maths font: upright, sturdier, l and I can’t be confused."]})}catch(e){}

const TF399=[
 C389("b399","arw399","Arrows: always a tail, one head",["lab","mo-to-3"],"the Power transmission lab (tap Open)","drag Power P slowly from its lowest to its highest value, then do the same with Speed n","the twisting arrow round the shaft always shows a tail and one head, and its head end moves further round as the torque grows","a head with no tail, two heads, an arrow that jumps, or one that disappears at either end"),
 C389("b399","curl399","Twisting arrows stand clear of the shaft",["lab","mo-to-4"],"the Hollow vs solid shafts lab (tap Open), then the Fasteners and keys lab","move every slider in each lab from end to end","each ring round a shaft leaves a clear gap to the shaft's end rim and edges all the way round, and its head never sits on an outline","a ring running along a rim or edge, or a head drawn on top of the shaft's outline"),
 C389("b399","mf399","Formulas in Tolerance's own maths font",["les","numm-fin-8"],"Backpropagation by hand (tap Open), the card with θ ← θ − α∇l; then Bypass ratio and efficiency, card 2","read the formula and its values on both cards, in dark and in light mode","upright letters, l with a tail and I with serifs, θ α ∇ η in the same weight as the rest, every formula inside its card","slanted letters, one symbol in a different font or a box, or a formula cut off or scrolling sideways"),
 C389("b399","fcu399","The maths font leaves the Field calc alone",["field"],"the Field calc (tap Open)","type 2×3.5 = , use a unit from Units, open an equation from Equations, then open Graph","keys, display, history, units, equation boxes and the graph look exactly as in b398: same font and size","a number or key in a new font or size, a result line that now wraps, or an equation box that grew")];
try{const out=["lvl390","rp389","ball389","drop389"],gone=[];
 for(let i=TF48.length-1;i>=0;i--)if(TF48[i]&&out.includes(TF48[i].k))gone.unshift(...TF48.splice(i,1));
 if(typeof TF48OLD383!="undefined")TF48OLD383.unshift(...gone);TF48.unshift(...TF399)}catch(e){}
