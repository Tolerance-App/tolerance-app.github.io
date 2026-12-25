/* ===== v360 (2026-12-16): Premium paywall has no X; the only exit is the dismiss button =====
   Seth: "Want to remove the X in the premium paywall. Only option to exit is the Let me master first. Next build."
   The Premium screen is v301's full-screen sheet (class pwm, root .pmA), drawn by html301() for every placement
   (Settings, onboarding soft offer, unit/lesson/lab/review/test-out hard stop). Its exits before this build:
     a. the top-right X (.pmx, close301)                     -> removed here (1)
     b. "Let me master the others first" (.pm-no, close301)  -> kept, unchanged (v337 wording); present in every state
     c. a tap on the scrim outside the sheet (base sheet())  -> blocked here (2); the sheet is full screen, so this is
        only a guard for any sliver of scrim (safe-area rounding, a tall keyboard, desktop)
     d. drag down (v172 pd172, base grabzone)                -> already off: v301 hides the grabzone and stops touchstart
        on the root, so pd172 never starts. Unchanged.
     e. Escape (index.html global keydown -> closeSheet())   -> left as is, on purpose (Seth: leave Escape/back)
     f. v322's "Open it from <lesson> instead" (lab hard stop, close301 then labOpen) -> kept: it is a way on, not a close
   After a purchase or restore, ok301's "You're Premium" screen and its Start learning button close it as before.
   Only the Premium screen changes: other sheets keep their X and scrim close. No state, no new copy. */

/* ---------- 1. no X on the Premium screen ---------- */
try{const _h360=html301;html301=function(){let h=_h360.apply(this,arguments);
 try{h=h.replace(/\s*<button type="button" class="pmx[^"]*"[^>]*>[\s\S]*?<\/button>/,"")}catch(e){}
 return h}}catch(e){}
try{const s=document.createElement("style");s.id="css360";s.textContent=`.pmA .pmx{display:none!important}`;document.head.appendChild(s)}catch(e){}

/* ---------- 2. a tap on the scrim beside the Premium screen does nothing ----------
   Base sheet() closes on a click whose target is #scrim itself. Capture at the document runs first and stops it,
   only while the scrim holds the Premium sheet. */
try{document.addEventListener("click",e=>{try{const d=e.target;
 if(d&&d.id=="scrim"&&d.querySelector&&d.querySelector(":scope>.sheet.pwm")){e.stopPropagation();e.preventDefault()}}catch(x){}},true)}catch(e){}

/* ---------- build wiring ---------- */
try{FB.ver="b360"}catch(e){}
try{NEWS.unshift({d:"2026-12-16",t:["The Premium screen closes with the button under the offer."]})}catch(e){}
try{TF48.unshift({b:"b360",k:"pwx360",t:"Paywall: no X",c:"Open Premium from Settings, tap a locked unit, and finish lesson 1 on a new install. No X at the top right. Tapping the top corners or pulling down does nothing. Let me master the others first closes it. The plan button still opens the App Store sheet; Restore purchases still answers."})}catch(e){}
