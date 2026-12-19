/* ===== v275 (2026-12-07): two content flags (docs/FLAGS_PLAN.md, "Content left for after launch") =====
   1. mech1#0 "Let's make this harder. Maybe a carriage nut." One harder question is appended at the END of mech1
      (position 5, after v82's three; nothing inserted or reordered): why a carriage bolt spins in a round hole.
   2. gdt-datums-1 "Show a photo of one with some things." No photos: a drawn part (front and right-side view) with
      datum feature symbols A, B and C on card 0 (datum vs datum feature). Symbol: square frame with the letter,
      leader line to a solid triangle whose base sits on the surface outline (ASME Y14.5 datum feature symbol). */

/* ---------- 1. mech1: harder question, appended after build() ---------- */
function fix275(){try{const l=LS.find(x=>x.id=="mech1");if(!l)return;
 if(!l.qs.some(q=>/square neck/.test(q.q||""))){
  l.qs.push({t:"mc",q:"A carriage bolt has a domed head with a square neck under it. You push one through a round hole in a steel plate and turn the nut, but the whole bolt spins with the wrench. What fixes it?",
   ans:"Use a square hole, or wood, so the square neck can’t turn",
   wrong:["Swap in a nyloc nut","Add a jam nut under the first nut","Use a longer bolt"],
   why:"The square neck only stops rotation if it sits in a square hole or bites into soft wood. A nyloc nut resists loosening in the thread but does nothing about the bolt turning in a round hole. A jam nut is a second nut against the first, so the bolt still spins. A longer bolt changes the length, not what holds the head.",
   hint:"Ask what holds the head still while you turn the nut. A carriage bolt has no wrench flats on its dome."})}
 l.qs.forEach((q,j)=>{try{const k="mech1#"+j;if(!QX[k])QX[k]={q,l}}catch(e){}})}catch(e){}}
try{const _bu275=build;build=function(){const r=_bu275.apply(this,arguments);try{fix275()}catch(e){}return r}}catch(e){}

/* ---------- 2. gdt-datums-1 card 0: a part with datum features A, B, C ---------- */
try{if(!LFIG17["gdt-datums-1"]){
 /* datum feature symbol: frame box with the letter, leader line, solid triangle (base on the surface, apex toward the frame) */
 const sq=(x,y,s)=>Bx(x,y,.8,.8,s,"orange",.16);
 fig17("gdt-datums-1",0,"A simple part in two views. A, B and C are datum feature symbols: a lettered box on a leader to a small triangle that touches a real surface. A is the bottom face, B the left face, C the front face (the left edge of the right-side view).",{view:[0,11.2,0,5.9],eq:true,axes:false,h:200,layers:[
  /* front view: block with a hole */
  {t:"poly",pts:[[1.6,1.8],[5.8,1.8],[5.8,4.6],[1.6,4.6]],fill:true,c:"fa",op:.3},
  {t:"circle",cx:3.7,cy:3.2,r:.65,fill:true,c:"var(--s3)",op:1},
  /* A: bottom face, triangle below it */
  {t:"poly",pts:[[3.3,1.8],[4.1,1.8],[3.7,1.25]],fill:true,c:"orange",op:.95},Ln(3.7,1.25,3.7,.95,"orange",1.4),sq(3.3,.15,"A"),
  /* B: left face, triangle to its left */
  {t:"poly",pts:[[1.6,2.8],[1.6,3.6],[1.05,3.2]],fill:true,c:"orange",op:.95},Ln(1.05,3.2,.85,3.2,"orange",1.4),sq(.05,2.8,"B"),
  Tx(3.7,5.4,"front view","middle","m"),
  /* right-side view: the front face is its left edge */
  {t:"poly",pts:[[8.4,1.8],[10.8,1.8],[10.8,4.6],[8.4,4.6]],fill:true,c:"fa",op:.3},
  {t:"poly",pts:[[8.4,2.8],[8.4,3.6],[7.85,3.2]],fill:true,c:"orange",op:.95},Ln(7.85,3.2,7.65,3.2,"orange",1.4),sq(6.85,2.8,"C"),
  Tx(9.6,5.4,"right-side view","middle","m")]})}}catch(e){}
