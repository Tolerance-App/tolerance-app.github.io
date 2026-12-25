/* ===== v388 (2026-12-22): Tolerance Math, the app's own formula font =====
   Seth, on the Numerical methods card "θ ← θ − α∇l": "fonts are important." He turned down Computer Modern with italic
   variables ("flowy and hard to read", "doesn't look engineering") and five upright stock fonts (l/I too alike, "all the
   other thetas don't look right"), then asked: "Should we make our own font?" This is it.
   Tolerance Math = Inter 4.1 (SIL OFL 1.1) modified by tools/tolmath.py: tailed l, serifed I, and redrawn θ α ν η ρ, plus
   the maths signs Inter lacks (∇ ∝ ≡ ∥ ⊥ ∈ …). Upright, no italics anywhere, Inter's own baseline and x-height.
   Files: fonts/TolMath-600.woff2 (formulas), fonts/TolMath-400.woff2 (Greek in prose), fonts/OFL.txt. Same relative
   path on the web and in the iOS bundle (tools/build_app.py copies fonts/; sw.js caches them at install).
   SCOPE (Seth: "numbers won't change will they? In the field calc and stuff"):
   1. Formula fields, whole text in Tolerance Math semibold (--math98 now starts with it): card formula (.eq98), step
      formula, symbol legend, givens symbol, formula-table maths cells, $chips$ (.f98), term tiles, the Equations list
      formulas (.fq-f) and the first-run story formula (#fr302 .p8-eq). The big card formula is 19.5 px = 1.15 x the
      17 px body text (it was 25 px in STIX, whose letters are smaller for the same size).
   2. Greek letters and maths signs (SYM below, nothing else) inside lesson prose: card text, questions, answers, whys
      and tap-to-define sheets. Done with a second family, "Tolerance Math Text", limited by unicode-range and put in
      front of Inter only on those containers (PROSE). Digits, Latin letters, − × ± ÷, arrows and µ are not in the
      range, so they stay Inter exactly as before.
   3. Value fields on cards (.pc98 b, .vt98 b, .gv98 b, a step's result) are formula-token fields too (v98 styles them
      with --math98), so "θmax = 31.0°" under "tan θmax = μs" is one typeface, as in every mockup Seth picked from.
      They are the only numbers that change face (STIX Two Text -> Tolerance Math). To give them STIX back:
      .pc98 b,.vt98 b,.gv98 b,.step98>span:last-child{font-family:"Tolerance Math Text","STIX Two Text",serif}
   NOT changed, by construction (no rule here names them and no font-face is added to Inter or JetBrains Mono): the
   Field calc (display, keys, history, graph), lab pictures, readouts and slider values, Home, stats, XP, streak, every
   JetBrains Mono number. tools/mathfont.py checks both halves: 1-3 are in the font, the rest never is.
   fit388 (kept from the first b388): a formula, step or table that is too wide for its box is set a little smaller
   (never under 82 %) instead of scrolling sideways.
   No st fields, no Firestore paths, no lesson or question change. */
try{FB.ver="b388"}catch(e){}

const SYM388="U+391-3A9,U+3B1-3C9,U+3D1,U+3D5-3D6,U+3F1,U+3F5,U+2113,U+2202,U+2207-2208,U+220F,U+2211,U+2213,U+2218,U+221A-221B,U+221D-221E,U+2220,U+2223,U+2225,U+222B-222C,U+222E,U+2248,U+2260-2261,U+2264-2265,U+226A-226B,U+22A5,U+22C5";
const PROSE388=".lesson,.pop67";
(function(){
 const U=w=>`url(fonts/TolMath-${w}.woff2) format("woff2")`;
 const ff=(fam,w,src,rng)=>`@font-face{font-family:"${fam}";src:${U(src)};font-weight:${w};font-style:normal;font-display:fallback;${rng?"unicode-range:"+rng+";":""}}`;
 try{const s=document.createElement("style");s.id="mf388";s.textContent=[
  ff("Tolerance Math","100 900",600),
  ff("Tolerance Math Text","100 549",400,SYM388),
  ff("Tolerance Math Text","550 900",600,SYM388)].join("\n")+`
:root{--math98:"Tolerance Math","STIX Two Text","Cambria Math",Cambria,"Times New Roman",Georgia,serif}
${PROSE388}{font-family:"Tolerance Math Text",Inter,system-ui,-apple-system,"Segoe UI",sans-serif}
.demo,.dsvg{font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}   /* labs inside a lesson keep the body font, exactly as outside one */
.eq98{font-size:19.5px}
.step98{font-size:16.5px}.vt98 b{font-size:16.5px}.gv98 b{font-size:15.5px}.pc98 b{font-size:19px}.tbl98 .m{font-size:16.5px}   /* were 18 / 18 / 17 / 21 / 18 px in a narrower serif: same letter height and line length in Tolerance Math, so no card grows */
body .fq-f,#fr302 .p8-eq{font-family:var(--math98);font-style:normal}
body .fq-f{font-size:16.5px}body .fq-row.fq-sm .fq-f{font-size:14.5px}   /* 18 / 15.5 px in Times: the same letter height in Tolerance Math, so a row wraps no more often than before */`;document.head.appendChild(s)}catch(e){}
 /* no reflow on first use: both files are fetched at boot (39 kB each), before the first card */
 try{[600,400].forEach(w=>{const l=document.createElement("link");l.rel="preload";l.as="font";l.type="font/woff2";l.crossOrigin="anonymous";l.href=`fonts/TolMath-${w}.woff2`;document.head.appendChild(l)});
  if(document.fonts&&document.fonts.load)['600 16px "Tolerance Math"','400 16px "Tolerance Math Text"','600 16px "Tolerance Math Text"'].forEach(f=>document.fonts.load(f,"θα∇x").catch(()=>{}))}catch(e){}
 /* for tools/mathfont.js: the characters rule 2 draws in Tolerance Math */
 const set=new Set();SYM388.split(",").forEach(p=>{const [a,b]=p.replace("U+","").split("-").map(h=>parseInt(h,16));for(let c=a;c<=(b||a);c++)set.add(String.fromCodePoint(c))});
 window.TM388=set;
})();

/* a formula that no longer fits its box (eq, step, table) is set a little smaller (never under 82 %) when it is shown,
   instead of scrolling sideways. Runs inside upd98, before the frame paints; once more when a font finishes loading
   (a cold start draws the fallback first). */
function fit388(box){if(!box)return;box.querySelectorAll(".eq98,.step98,.tbl98,.pc98").forEach(el=>{if(!el.getClientRects().length)return;
 const c=el.classList,tb=c.contains("tbl98"),pc=c.contains("pc98"),stp=c.contains("step98");
 const ts=tb?[...el.querySelectorAll(".m")]:pc?[...el.querySelectorAll(":scope>b")]:[el];
 ts.forEach(t=>{if(t.dataset.fs388){t.style.fontSize="";delete t.dataset.fs388}});
 const set=k=>ts.forEach(t=>{const b=+t.dataset.fs388||parseFloat(getComputedStyle(t).fontSize);t.dataset.fs388=b;t.style.fontSize=(b*k).toFixed(2)+"px"});
 const reset=()=>ts.forEach(t=>{t.style.fontSize="";delete t.dataset.fs388});
 const wide=()=>el.scrollWidth>el.clientWidth+1||ts.some(t=>t.scrollWidth>t.clientWidth+1);
 if(pc){  /* value panel: the value is set smaller only as far as it takes the label lines back to what the smallest value gives */
  const kids=[...el.children].filter(k=>!ts.includes(k)),hs=()=>kids.map(k=>k.offsetHeight).join();
  const h0=hs();set(0.8);const hf=hs();if(hf==h0){reset();return}
  for(let k=0.82;k<=0.96;k+=0.02){set(k);if(hs()!=hf){set(k-0.02);break}}return}
 const wraps=()=>stp&&[...el.children].some(k=>k.offsetHeight>(parseFloat(getComputedStyle(k).lineHeight)||28)*1.4);
 if(!wide()&&!wraps())return;
 for(let k=0.96;k>=0.82&&(wide()||wraps());k-=0.02)set(k);
 if(wraps()){reset();for(let k=0.96;k>=0.82&&wide();k-=0.02)set(k)}})}  // a step that wraps anyway only shrinks to stop spilling
try{const _up388=upd98;upd98=function(){const r=_up388.apply(this,arguments);try{if(RV98)fit388(RV98.box)}catch(e){}return r}}catch(e){}
try{document.fonts&&document.fonts.addEventListener("loadingdone",()=>{try{if(RV98)fit388(RV98.box)}catch(e){}})}catch(e){}
try{const _rv388=rv98;rv98=function(){const r=_rv388.apply(this,arguments);try{if(RV98&&RV98.box)fit388(RV98.box)}catch(e){}return r}}catch(e){}
