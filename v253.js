/* ===== v253 (2026-12-07): calmer, more native look =====
   docs/REFINE_PLAN.md → b253. CSS-led; old layers stay untouched, this one is loaded last and wins.
   1. Unit cards flat (replaces v235's glow): unit-tinted fill, 1px hairline, 3px darker unit-colour ledge. "Test out" and
      "Guide" are plain unit-coloured buttons without outlines. In-path banners and the sticky bottom banner, dark + light.
   2. Tab bar iOS style: no filled pill; active = blue icon + label; hairline on top; solid background; Practice badge is a
      small count circle.
   3. Corners: --r-ctl 10 / --r-card 16 / --r-sheet 22. Where `corner-shape` exists (Chrome; Safari/WKWebView may not yet)
      the corners are continuous (superellipse 1.6) with radii x1.3; elsewhere they stay round. Never on nodes,
      avatars, pills, demos or canvas.
   4. Quiet icon tiles: Lab beaker tiles are a tinted fill with a coloured glyph, no outline. Locked ones dim.
   5. No dashed borders in app chrome: the section box on the path and today's cell in the week strip are solid.
   6. The top-bar flag is neutral grey on every screen.
   7. Toasts sit under the top bar, never over its buttons.
   8. Settings footnotes are 13px secondary grey, like iOS group footers. */
try{FB.ver="b253"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:["A calmer, more native look: flat unit cards, a simpler tab bar, softer continuous corners, quieter icons in the Lab, and a grey feedback flag.","Pop-up messages no longer cover the buttons at the top of a lesson."]})}catch(e){}

try{const s=document.createElement("style");s.id="css253";s.textContent=`
:root{--r-ctl:10px;--r-card:16px;--r-sheet:22px;--k253:1}
@supports (corner-shape:squircle){:root{--k253:1.3}
 .unit .ubar,.btn,.group,.labgo,.labflask,.labsel,.prow47,.sechead,.seccard,.nextsec,.pcard,.daily,.cardbox,.sheet,.fr252,.sc252,.gbk,button.tout179,
 input.fill,.pad input[type=text],.pad input[type=search],.pad input[type=number],.pad textarea,.pad select,.t172{corner-shape:superellipse(1.6)}}
.unit .ubar,.sechead,.seccard,.nextsec,.pcard,.daily,.cardbox,.prow47{border-radius:calc(var(--r-card)*var(--k253))}
.btn,.btn.sm,.labgo,.labflask,.labsel,.fr252,.sc252,input.fill,.pad input[type=text],.pad input[type=search],.pad input[type=number],.pad textarea,.pad select{border-radius:calc(var(--r-ctl)*var(--k253))}
.group{border-radius:calc(var(--r-card)*var(--k253))}
.sheet{border-radius:calc(var(--r-sheet)*var(--k253)) calc(var(--r-sheet)*var(--k253)) 0 0}

/* 1. unit cards: flat */
.unit .ubar{background:color-mix(in srgb,var(--uc) 14%,var(--s1))!important;border:1px solid var(--line)!important;box-shadow:0 3px 0 var(--ucd)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root[data-theme="light"] .unit .ubar{background:color-mix(in srgb,var(--uc) 10%,var(--s1))!important;box-shadow:0 3px 0 color-mix(in srgb,var(--ucd) 80%,var(--s1))!important}
:root[data-theme="light"] .unit .ubar small{color:color-mix(in srgb,var(--uc) 62%,#000)}
button.tout179,.unit .ubar .gbk{border:0!important;background:none!important;padding:8px 10px;font-size:14px;font-weight:700;color:var(--uc)}
:root[data-theme="light"] button.tout179,:root[data-theme="light"] .unit .ubar .gbk{color:color-mix(in srgb,var(--uc) 62%,#000)}
button.tout179{margin-right:0}
.unit .ubar .gbk:hover,button.tout179:hover{background:color-mix(in srgb,var(--uc) 14%,transparent)!important}
.unit .ubar .gbk .i{width:18px;height:18px}

/* 2. tab bar */
.nav{background:var(--bg)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-top:1px solid var(--line)}
.nav .tab,.nav .tab.on{background:none!important;border-radius:0}
.nav .tab{color:var(--mu);min-height:49px;justify-content:center}
.nav .tab.on{color:var(--blue)}
.nav .tab .badge{top:2px;left:calc(50% + 6px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;font-size:11px;line-height:18px;font-weight:700;box-shadow:0 0 0 2px var(--bg)}

/* 4. quiet icon tiles */
.labrow.dn237 .labflask.bk237,.labflask.bk237{background:color-mix(in srgb,var(--uc) 16%,var(--s1));border-color:transparent;color:var(--uc);box-shadow:none}
:root[data-theme="light"] .labflask.bk237{color:color-mix(in srgb,var(--uc) 70%,#000)}
.labrow.lk204 .labflask.bk237,.labrow.lk204 .labflask{background:var(--s2);color:var(--fa);opacity:.7}

/* 5. no dashed borders in chrome */
.nextsec{border:1px solid var(--line)!important;background:var(--s1)}
.wk .now:not(.on) i{border-style:solid;border-color:var(--orange);box-shadow:0 0 0 1px var(--orange)}

/* 6. flag */
.fbflag{color:var(--mu)}
.fbflag:hover{background:var(--s2)}
.fbflag .i{fill:color-mix(in srgb,var(--mu) 20%,transparent)}

/* 7. toasts */
#toasts172{top:calc(64px + env(safe-area-inset-top))}

/* 8. settings footnotes */
.pad>.d25,.pad>#ev34{font-size:13px;line-height:1.4;color:var(--mu);margin:8px 4px 0}
.pad>#ev34{opacity:1!important;margin-top:4px!important}
`;document.head.appendChild(s)}catch(e){}

/* toasts: place the stack just under whichever top bar is on screen (lesson header, tab header) */
try{const _t253=toast172;toast172=function(){const r=_t253.apply(this,arguments);
 try{const b=document.getElementById("toasts172"),h=document.querySelector(".lhead")||document.querySelector(".screen>header.topbar")||document.querySelector("header.topbar");
  if(b&&h){const q=h.getBoundingClientRect();if(q.height>0&&q.bottom<200)b.style.top=Math.round(q.bottom+8)+"px"}}catch(e){}return r}}catch(e){}

try{TF48.unshift({b:"b253",k:"look253",t:"Calmer look",c:"Learn: unit cards are flat (dark and light), Test out and Guide have no outlines. Tab bar has no blue pill. Lab beakers have quiet tinted tiles. Flag is grey. A toast in a lesson (tap Continue with nothing picked) sits under the top bar.",go:["learn"]})}catch(e){}
