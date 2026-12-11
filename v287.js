/* ===== v287 (2026-12-07): the rubber band matches the page (docs/OVERSCROLL_PLAN.md) =====
   Seth: "When you try to scroll up and down on a page, when they bungee, they show the off color background."
   1. v37 painted the root --s1 whenever the bottom nav showed, from when the nav was a full-width bar. It floats now
      (v265), so every tab screen bounced into the wrong shade. The root is --bg again; under an open sheet it stays
      the sheet's colour (v37's gap fix), and --bg under the full-screen paywall.
   2. theme-color follows --bg, and in the iOS app the same colour goes to the native view behind the page
      (message "tolBg", TolBridgeViewController), so light theme no longer bounces into a dark strip.
   3. Sheet and inner scrollers are overscroll-behavior:contain, so none hands its bounce on. The page behind a sheet
      is already held still by v38 (overflow:hidden on <html>); tools/overscroll_check.py proves both.
   No body{position:fixed}, the bounce stays on, no st fields touched.
*/
try{FB.ver="b287"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:[
 "Pulling a page past its top or bottom shows the page's own colour, in dark and light.",
 "Menus and their lists keep their own bounce."]})}catch(e){}
try{TF48.unshift(
 {b:"b287",k:"band287",t:"Bounce colour matches",c:"On Learn, pull past the top and bottom: no lighter or darker band. Repeat in Light theme (Settings, Appearance).",go:null},
 {b:"b287",k:"sheet287",t:"Menus don't move the page",c:"Open a menu over Learn, drag up and down hard on it and on the dim area: the path behind stays put.",go:null})}catch(e){}

try{document.head.insertAdjacentHTML("beforeend",`<style id="css287">
html:has(body.has-nav){background:var(--bg)}
html:has(#scrim .sheet.pw271){background:var(--bg)}
html.sa36 #scrim .sheet.pw271,#scrim .sheet.pw271{box-shadow:0 120px 0 var(--bg)}
#scrim,#scrim *,#tbody{overscroll-behavior:contain}
.zoom{touch-action:none;overscroll-behavior:contain}
</style>`)}catch(e){}

/* 2. one source of truth for the colour around the page: --bg as computed now */
function band287(){try{
 const c=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();if(!c)return;
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=c;
 const w=window.webkit,h=w&&w.messageHandlers&&w.messageHandlers.tolBg;if(h)h.postMessage(c);
}catch(e){}}
try{const _at287=applyTheme;applyTheme=function(){const r=_at287.apply(this,arguments);band287();return r}}catch(e){}

