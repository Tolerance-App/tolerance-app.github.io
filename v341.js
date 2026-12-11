/* ===== v341 (2026-12-11): Field calc opens at its final size (no jump when the tab strip comes in) =====
   Seth, on his iPhone (the iOS app): "The field calculator jumps when the tab comes in from the bottom. It fills the full
   screen then shrinks when the tab comes in at the bottom. Needs fixed, and permanently. This is probably from the fix
   with the small expand that was happening. It looks worse now. Do it the right way."
   Cause (measured; it is v321's timing, not v326's fix): v321 drew Field calc UNFOLDED first (its four tool tabs as a
   52 px row at the top of the screen, the Learn / Practice / Lab island still in the tab bar) and only two animation
   frames later added body.fold321. That late class collapsed the top row to 0 in one step and re-ran fcFit276, so
   Recent jumped 56 px (top 144 -> 88, height 170 -> 226 at 390 x 844; 114 -> 145 with a 34 px home-indicator inset;
   71 -> 114 at 375 x 667) while the docked strip grew in beside the orb by animating flex-grow and padding (layout).
   The gap between the first painted frame and the jump was 8-18 ms in headless Chrome, 30-70 ms at 4x CPU throttle
   and 50-100 ms in WebKit, which is what the eye catches on a phone. v326 changed the screen's entry from rise to
   fade, so the first (wrong) layout no longer slides and the jump reads more clearly: "worse".
   The fix: the fold is part of the same task that draws the screen.
   1. field() adds body.fold321 before the first paint (no anim321, so no layout transition runs), puts the back icon
      on the orb and fits the calculator once, against the final layout: top row already collapsed, the docked strip
      already at its final box in the tab bar. v321's two-frame-late fold and its second fit are not queued.
   2. Nothing on this screen animates a layout property any more. The strip fades in (opacity only, 240 ms: moving a
      backdrop-blur element measured a 117 ms frame in tools/feel.py against 50-67 ms for the plain fade) and the orb's
      icons swap with opacity and scale (v254's spring). Reduced motion (the system setting or the app's own): a
      150 ms crossfade, no movement.
      The island is simply not there on the first frame (the tab bar is drawn new for every screen, so there was never
      an island on this screen to fold away). One light haptic, as before.
   3. Nothing else changes: the exact return, the long-press fan, the unfold on the screen you go back to, the phone
      keyboard moving the tabs back to the top, and the off switch (admin row, cfg/app navfold:false). Switched off, or
      opened from a screen with no tab to return to (Settings), nothing here runs and the tool tabs stay at the top.
   How it was measured: a Playwright script sampled, after every animation frame for 1.3 s from the tap, the boxes of
   #fc276, the keypad, the entry, Recent, the top tab row, the docked strip and the tab bar, opening Field calc from
   Learn, Learn scrolled, Lab, a Lab model, Practice, Settings, reopening after the orb's back, and reopening 120 ms
   after back; at 390 x 844 and 375 x 667, with reduced motion, with a 34 px bottom inset, at 4x CPU, in Chromium and
   in WebKit. Before: Recent and the top row changed on every path. After: every box is identical from the first
   painted frame to the last, and the only animations running are opacity and transform.
   v326's "small expand" stays fixed: #fc276 keeps one height from the first frame (756 px at 390 x 844).
   No st fields, nothing stored. */
const F341={sync:0,want:0};
try{const s=document.createElement("style");s.id="css341";s.textContent=`
@media (max-width:959px){
.nav.in341 .fcs321{animation:fi341 .24s ease backwards}
.nav.in341 .orb254 .tab>svg.i{animation:io341 .2s ease backwards}
.nav.in341 .orb254 .bk321{animation:bi341 .28s var(--spring,cubic-bezier(.2,.8,.2,1)) .06s backwards}
.nav.in341.rm341 .fcs321,.nav.in341.rm341 .orb254 .bk321{animation:fi341 .15s ease backwards}
.nav.in341.rm341 .orb254 .tab>svg.i{animation:fo341 .15s ease backwards}
@keyframes io341{from{opacity:1;transform:none}}
@keyframes bi341{from{opacity:0;transform:scale(.6)}}
@keyframes fi341{from{opacity:0}}
@keyframes fo341{from{opacity:1}}
}
@media (prefers-reduced-motion:reduce){
 .nav.in341 .fcs321,.nav.in341 .orb254 .bk321{animation:fi341 .15s ease backwards}
 .nav.in341 .orb254 .tab>svg.i{animation:fo341 .15s ease backwards}
}`;document.head.appendChild(s)}catch(e){}

/* fold now: the class, the orb's back icon and the one fit, all before the screen is first painted */
function foldNow341(){const b=document.body;if(!nf321()||view!="field"||!NF321.snap)return;
 if(b.classList.contains("fold321")){refit321();return}
 clearTimeout(AT321);b.classList.remove("anim321");b.classList.add("fold321");
 try{const n=document.querySelector(".nav");if(n){n.classList.toggle("rm341",!!rm321());n.classList.add("in341")}}catch(e){}
 bk321();refit321();hap321()}
/* v321 asks for its two-frame-late fold from inside field(): hold that request, fold when field() returns */
try{const _fs341=foldSoon321;foldSoon321=function(){if(F341.sync){F341.want=1;return}return _fs341.apply(this,arguments)};
 const _fd341=field;field=function(){F341.sync=1;F341.want=0;let r;
  try{r=_fd341.apply(this,arguments)}finally{F341.sync=0}
  if(F341.want){F341.want=0;try{foldNow341()}catch(e){try{_fs341()}catch(x){}}}
  return r}}catch(e){}
