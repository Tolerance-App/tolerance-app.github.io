/* ===== v272 (2026-12-07): TestFlight review round, the joining layer (docs/TESTFLIGHT_ROUND_PLAN.md) =====
   The round itself is v263-v271, one layer per package:
     v263 equations open in Work it out for every course · v264 tools sheet (bottom tabs, safe area, one way in)
     v265 floating tab bar on, banner clear of it, bounce · v266 haptics, free sliders, faster slides
     v267 ask who once, short unit line · v268 labs fit one screen · v269 Settings hub
     v270 tester access list · v271 paywall screen E (flag off)
   This layer only joins them:
   1. FB.ver, What's new, Test recent fixes.
   2. Settings hub glue: v271's Premium row goes on the Account page (it probes window.addSettingsRow).
   3. App footer says "Version 1.0", not a build number (the app never shows build numbers, v219).
   4. Paywall Terms / Privacy open in the in-app browser in the app, so the paywall is still there on return.
   5. The Tester access row (v270) is hidden in the app while APP.iap is false (v1.0 is free; no test wording in the store build). */
try{FB.ver="b272"}catch(e){}

/* ---- 2. Premium row -> Settings hub, Account page ---- */
try{window.addSettingsRow=function(o){try{
 if(!o||!o.html||typeof SET269=="undefined")return;if(o.id&&document.getElementById(o.id))return;
 const t=document.createElement("div");t.innerHTML=o.html;const n=t.firstElementChild;if(n)SET269.add(o.cat||"account",n,{sec:"premium",label:"Premium"})}catch(e){}}}catch(e){}

/* ---- 3. app footer ---- */
try{const _set272=settings;settings=function(){const r=_set272.apply(this,arguments);
 try{if(typeof APP!="undefined"&&APP.native){const v=document.querySelector(".ver269");if(v)v.textContent="Version 1.0";
  /* 5. v1.0 store build is free for everyone: no "Tester access" row in the app until purchases exist (APP.iap) */
  if(!APP.iap){const t=document.getElementById("tst270");if(t)t.remove()}}}catch(e){}return r}}catch(e){}

/* ---- 4. paywall legal links ---- */
try{document.addEventListener("click",e=>{try{
 if(typeof APP=="undefined"||!APP.native||typeof open204!="function")return;
 const a=e.target&&e.target.closest&&e.target.closest(".pw271 a[href]");if(!a)return;
 const h=a.getAttribute("href")||"";if(!/^(terms|privacy)\.html/.test(h))return;
 if(open204("https://tolerance-app.github.io/"+h))e.preventDefault()}catch(x){}},true)}catch(e){}

/* ---- 1. What's new and Test recent fixes ---- */
try{NEWS.unshift({d:"2026-12-07",t:[
 "Work it out now opens the question’s equation in Basics, Gears, Statics, Mechanics of materials and Physics too.",
 "Taps answer with a light haptic (iPhone app), sliders move smoothly, and menus open faster.",
 "Labs fit on one screen: the explanation folds into an Explain button.",
 "Settings is a short list of sections, each with its own page.",
 "Questions show just the unit at the top, for example “Gears”."]})}catch(e){}
try{TF48.unshift(
 {b:"b272",k:"eq263a",t:"Basics question opens its equation in Work it out",c:"Tap Work it out: the equation is in the solver with the givens as chips.",go:["q","basics-force-1",0,1]},
 {b:"b272",k:"eq263b",t:"Gears question opens its equation",c:"Tap Work it out. Then Equations: the card has Use in calculator.",go:["q","mech-gear-2",0,1]},
 {b:"b272",k:"eq263c",t:"Projectile angle question opens in DEG",c:"Work it out opens the trig equation with DEG on.",go:["q","p1-2d-2",1,1]},
 {b:"b272",k:"feel266",t:"Haptics on every action, free sliders, faster menus",c:"Tap tabs, rows, options and buttons: one light tap each (app). Drag any lab slider slowly and quickly: it follows your finger with a few ticks at the ends, the middle and the marks. Open and close sheets: shorter, still smooth."},
 {b:"b272",k:"unit267",t:"Shorter unit line",c:"Question and card screens show only the unit name, like Gears.",go:["les","mech-gear-1"]},
 {b:"b272",k:"fit268",t:"Labs fit one screen",c:"Open a lab: picture, sliders and readouts are on one screen. Explain on the title row opens the text."},
 {b:"b272",k:"set269",t:"Settings hub",c:"Open Settings: sections, most important first. Open each, change a toggle (the page stays), go back by the button and by swiping from the left edge."},
 {b:"b272",k:"tst270",t:"Tester access",c:"Website (the app shows it from v1.1): Settings, Account and progress, Tester access: shows Off and Copy my ID. After the rules are published and the ID is added on testers.html, it shows On."}
)}catch(e){}
