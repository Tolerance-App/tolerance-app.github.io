/* ===== v310 (2026-12-09): first run opens on the nozzle, "Which describes you?" comes after it =====
   Seth (2026-12-08, build 15 phone check): "first-run shouldn't open on 'Which describes you?'. Go straight into
   something." and (earlier that day, on the pre-b302 intro) "intro: move the slider up next to the visual."

   1. Page order of the v302 first-run pager: nozzle teaser → Which describes you? → Pick 3 → Daily goal → "Start lesson 1"
      (was Who → Pick 3 → nozzle → goal). Only FR302.pages changes. Every page is still built by v302 by name, Who still
      comes before Pick 3 (it pre-ticks REC176), and every st write still happens once in FR302.finish exactly as before
      (picks, subj, cur/focus, who, seenNews, goal, welcomed, placed, splash, ob176, fr302, rem.next, keep267, kcSync304).
      Nothing else is read by position: start/paint/go/can/foot/swipe all use FR302.pages. Existing players never see
      the pager (who176 opens it only when fresh176()), so they see no change. Replay intro plays the same new order.
   2. The slider already sits right under the picture since v302 (#fr302 .f-nzwrap then .f-sl, 12 px gap; question and
      feedback after it). Measured at 390 x 844 and 375 x 667: picture, thumb and value are on screen together with no
      scrolling (the page is overflow:hidden). No change needed there.
   3. Settings → Replay intro line names the steps in the new order. */

try{FR302.pages=["nz","who","pick","goal"]}catch(e){}

/* 4. The slider is now on the first screen a new person sees, so devices.py measures it: the range input was 40 px tall
      (under the 44 px tap rule). Rail and input go to 44 px; the box loses 2 px of top and bottom padding to make up most
      of it (box +2 px overall), so the picture, question and feedback keep their places on small phones. */
try{const s=document.createElement("style");s.id="css310";s.textContent=`
#fr302 .f-sl{padding:8px 14px 6px}
#fr302 .f-sl-rail{height:44px}
#fr302 input.f-slr{height:44px}`;document.head.appendChild(s)}catch(e){}

try{const _set310=settings;settings=function(){const r=_set310.apply(this,arguments);
 try{const s=document.querySelector("#wlrow small");if(s)s.textContent="The first-time setup: the rocket nozzle, your courses and a daily goal"}catch(e){}return r}}catch(e){}

try{TF48.unshift({b:"b310",k:"fr310",t:"First run opens on the nozzle",c:"Settings → Replay intro: the first page is the rocket nozzle (slider right under the picture), then Which describes you?, Pick 3, Daily goal. Nothing you set changes.",go:["intro"]})}catch(e){}

try{FB.ver="b310"}catch(e){}
