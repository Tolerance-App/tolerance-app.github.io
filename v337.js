/* ===== v337 (2026-12-10): paywall dismiss wording =====
   Seth: "For the paywall. Can you make the no thanks for now button say, let me master the others first.
   This makes them think they will come back and pay."
   Both paywall states (soft offer "No thanks", hard stop "Not now, keep it locked" from v308) now read
   "Let me master the others first". Same button, same close301(); only the label changes. */
try{const _h337=html301;html301=function(){let h=_h337.apply(this,arguments);
 try{h=h.replace(/(onclick="close301\(\)">)(?:No thanks|Not now, keep it locked)(<\/button>)/,"$1Let me master the others first$2")}catch(e){}
 return h}}catch(e){}

/* ---------- build wiring for the final-polish round (v330 to v337 and v338 (friend chips, from the friend-chips session) ship together as b338) ---------- */
try{FB.ver="b337"}catch(e){}
try{NEWS.unshift({d:"2026-12-10",t:[
 "New first run: one question, “What do you want Tolerance to help with?”, then your three courses and daily goal on one page.",
 "Friends: Copy my code and Paste friend’s code are one tap each. Your code stays hidden unless you ask to see it.",
 "Flag menu: tap a reason to send it straight away, or Something else to type a note.",
 "The top bar is a little bigger, and the Lab’s course button has more room.",
 "More lesson pictures are drawn in the new line style.",
 "Tidier borders, spacing and close buttons across menus. A lesson’s progress bar never moves backwards."]})}catch(e){}
try{[
 {b:"b338",k:"fr337",t:"Friends: copy and paste code",c:"Profile, Friends. Copy my code (button says Copied, code not shown). Copy a friend’s code somewhere, tap Paste friend’s code: they are added at once. With nothing useful copied, the typing box appears with a short message."},
 {b:"b338",k:"fl337",t:"Flag menu with reasons",c:"In a question tap the flag. Tap a reason: it sends at once with a thanks message. Open it again, tap Something else: the old typing box. Also try it from a Lab model and from Friends (Report a name or a problem)."},
 {b:"b338",k:"hd337",t:"Bigger top bar, Lab header",c:"Learn and Lab: the top bar is a little taller, the course name bigger. In Lab a small blue LAB sits above the course name with clear space, nothing squished. Try a long course name."},
 {b:"b338",k:"pb337",t:"Progress bar never goes back",c:"In a lesson answer one wrong (it comes back later), quit, reopen the lesson. The bar is no shorter than before you quit. Tap Back a few cards: the bar stays put."},
 {b:"b338",k:"pw337",t:"Paywall: Let me master the others first",c:"Tap a locked unit, or finish lesson 1 on a new install. The quiet button under the offer reads Let me master the others first, on one line, and closes the screen."},
 {b:"b338",k:"ln337",t:"Line-style pictures",c:"Lab: open Cantilever beam, Torsion, Bolted joint, Beam on supports, Ladder. Each shows the shaded line drawing, moves smoothly with the sliders, labels beside the part."}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
