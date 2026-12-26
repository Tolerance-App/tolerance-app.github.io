/* ===== v393 (2026-12-22): lab follow-ups =====
   1. The cantilever's view rescales (d3/demos-mech.js, CV393, edited in place; see REFERENCE "b393 decisions").
   2. ph-skater integrates its spin angle (phys/demos-torque.js, edited in place).
   3. Here: the Bevel, Rack and Planetary types of the gears lab (gears180x) get the worm's b383 treatment, so the Input
      speed slider visibly changes the drawn speed. No st fields, no Firestore paths, no lesson or question change.

   Before: VIS350 (v180.js, b351) draws them at 5 / 10 / 20 rpm for 60 / 1500 / 3000 rpm, a 4x range over a 50x slider,
   which on a 6 s bevel turn or a 48 s planet-carrier turn reads as "the number changes, the picture doesn't".
   Now VISX393: 2.5 / 10 / 35 rpm (log-even on both sides of 1500, so 14x over the slider). 1500 rpm keeps b351's slow
   look Seth liked (6 s a pinion turn). The top end is held under the strobe limit (~15 teeth a second on a 60 fps
   screen): bevel pinion 15 teeth at 35 rpm = 8.8 teeth/s; planetary sun 24 teeth at 35 rpm = 14 teeth/s; the rack's
   pinion swings 120° each way at T/3. Swapped in for VIS350 during the run and the slider re-time, as v383 does for
   the worm, so slowTxt350's "motion shown N× slower" note stays true: 24× at 60, 150× at 1500, 86× at 3000. */
function VISX393(n){n=Math.max(1,+n||1500);const x=Math.log(n/1500);return n<=1500?10*Math.pow(4,x/Math.log(25)):10*Math.pow(3.5,x/Math.log(2))}   /* rpm as drawn: 2.5 to 35 */
function gx393(f,self,args){const o=VIS350;VIS350=VISX393;try{return f.apply(self,args)}finally{VIS350=o}}
try{const D393=DEMOS.gears180x,_r393=D393.run;D393.run=function(v){return Math.round(v.ty)!=1?gx393(_r393,this,arguments):_r393.apply(this,arguments)}}catch(e){}
try{const _rt393=retime316;retime316=function(g,n){return g&&g.dataset&&g.dataset.ty&&g.dataset.ty!="1"?gx393(_rt393,this,arguments):_rt393.apply(this,arguments)}}catch(e){}

