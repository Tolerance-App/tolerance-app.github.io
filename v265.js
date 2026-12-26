/* ===== v265 (2026-12-07): Learn chrome from Seth's TestFlight 1.0.0 (8) notes (P3, docs/TESTFLIGHT_ROUND_PLAN.md) =====
   1. "When you get to the top or bottom it needs to bungee. It stops dead and feels broken."
      Cause: the iOS app, not the page. Capacitor's CAPBridgeViewController.prepareWebView sets
      webView.scrollView.bounces = false for every app (no config key). Fixed natively in
      app/ios/App/App/CapacitorView.swift (TolBridgeViewController turns bounces back on): needs a new TestFlight build.
      The page itself was fine: the document is the scroller (html), overscroll-behavior is auto everywhere outside
      sheets/tools, no non-passive touchmove on the page, no scroll snap. Here only: Android Chrome gets
      overscroll-behavior-y:contain on the root so a pull at the top doesn't reload (iOS untouched).
   2. "The current unit tab that stays at the bottom … sits too low and crashes with the bottom tab bar."
      Cause: index.html sets .unit.bu .ubar{bottom:calc(78px + safe)} but the full bar is 85 px + safe tall (b253 tabs
      49 px), so the banner sat 7 px under it; on the floating island (68 px + safe, island 70 px tall) it left 0-6 px. Now 96 / 94 px + safe:
      11-12 px clear (18 px with the island shrunk, so the banner never jumps when it shrinks).
   3. "Why doesn't the tab bar work in the TestFlight version?" FLAG("nav2") was off for everyone and v239's admin
      toggle is ignored in the native app. nav2 (b254 island, b255 top bar + You sheet, b256 dots) is now on by default
      everywhere. Off switches: admin "Try new features → Floating tab bar → Off" (stores "nav2off" in tol_f239, this
      device), or cfg/app nav2:false (remote kill switch). */

/* ---------- 3. floating bar on by default ---------- */
function nav2Off265(){try{return fOn239("nav2off")||(typeof CFG142=="object"&&CFG142&&CFG142.nav2===false)}catch(e){return false}}
try{const _fl265=FLAG;FLAG=function(name){if(name=="nav2")return !nav2Off265();return _fl265.apply(this,arguments)}}catch(e){}
/* the v254 admin row: Off now has to be remembered (the default is On), so keep a "nav2off" marker next to "nav2" */
try{const _fs265=fSet239;fSet239=function(n,on){const r=_fs265.apply(this,arguments);
 try{if(n=="nav2"){_fs265("nav2off",!on);
  document.querySelectorAll('.f239[data-f="nav2"] button').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.on=="1"==!!on)))}}catch(e){}return r}}catch(e){}
try{const _set265=settings;settings=function(){const r=_set265.apply(this,arguments);
 try{const on=FLAG("nav2");document.querySelectorAll('.f239[data-f="nav2"] button').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.on=="1"==on)))}catch(e){}return r}}catch(e){}
/* v256 added its What's new line at load time, when the flag was still off for everyone */
try{if(FLAG("nav2"))NEWS.unshift({d:"2026-12-07",t:["A lighter tab bar: Learn, Practice and Lab float at the bottom, Field calc has its own button, and your profile lives behind your avatar."]})}catch(e){}

/* ---------- 1. Android: no pull-to-refresh reload (iOS keeps its rubber band; it ignores this class) ---------- */
try{if(/Android/i.test(navigator.userAgent))document.documentElement.classList.add("and265")}catch(e){}

/* ---------- 2. sticky bottom unit banner clear of the tab bar ---------- */
try{const s=document.createElement("style");s.id="css265";s.textContent=`
html.and265{overscroll-behavior-y:contain}
@media (max-width:959px){
 .unit.bu .ubar{bottom:calc(96px + env(safe-area-inset-bottom))}
 body.n254 .unit.bu .ubar{bottom:calc(94px + env(safe-area-inset-bottom))}
 /* the round Field calc button has aria-label "Field calculator"; its 1 px hidden label only tripped the clip check */
 .orb254 .tab span:not(.badge){display:none}
}
/* narrow phones (Galaxy Fold folded 280 px, SE at large text): the island and the round button must both fit */
@media (max-width:359px){
 body.n254 .nav .nav-in{padding-left:10px;padding-right:10px;gap:8px}
 .isl254 .tab{min-width:52px;padding:6px 6px}
 .orb254{width:54px;height:54px}
}`;document.head.appendChild(s)}catch(e){}

try{TF48.unshift({b:"b265",k:"chrome265",t:"Floating tab bar for everyone, banner clear of it",c:"The glass tab bar and avatar are on by default (web and app). Scroll the Learn path: the unit banner at the bottom sits clearly above the bar, with the bar full or shrunk. In the app, pull past the top or bottom: it should bounce (needs the new TestFlight build).",go:["learn"]})}catch(e){}
