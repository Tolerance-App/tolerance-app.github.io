/* ===== v350 (2026-12-14): line pictures depth for arrows and arcs (rule 13), no doubled lab pictures, Home lands still, bevel true speed, lightbulb icon =====
   1. Rule 13 (docs/LINE_STYLE.md). Seth, phone, build 48: in Mechanical "Shaft torsion" (shaft110) "the orange torque
      arcs are painted over the shaft; the back arc shows in front of the solid". His rule: "if something is behind
      something you shouldn't see it, or it should be dotted if it needs to be shown. Hiding and losing info can be more
      informative than showing every depth." Done in d3/kit.js (a module edited in place): in line style every arrow and
      every {top} line or arc is cut where a nearer face of a solid covers it; the covered part is left out, or drawn thin
      and dashed when leaving it out would lose the load (its arrowhead is covered, or most of it is). A demo can force
      either ({behind:"hide"|"dash"}). New gate in tools/line-check.js + check.py `line` (rule 13: px of a mark seen behind
      a nearer face); before the kit change 29 of 145 public pictures failed it, now 0. shaft110 and key: torque arcs
      wrap the shaft with the arrowhead on the near side; mo-indet: the load hangs from the plate's front edge.
   2. Seth, phone: "The key stress shear lab has two visuals… the preload one just after also has two visuals." On the iOS
      app (owner access) v324 injects the d3 files with 3D on, then v330's line loader injected the same files again; the
      second K3.pic wrapped the 3D demo instead of the 2D one, and pictures that reuse the old plot stacked the first
      picture under the second (key, bolt, and 22 more in the same state). Fixed in d3/kit.js (a second load keeps the
      first K3 and always wraps the real 2D demo; a 3D entry is never stacked by v121's PIC121), v324.js and v330.js
      (never inject a file already in the page). New check `python tools/doubles.py` loads the page as the web and as the
      iOS owner app (and loads every d3 file twice) and fails on a doubled or different picture; it fails 24 pictures on
      b349 and passes now. Testers were not affected (their d3 files load once).
   3. Seth, phone: "after the 15-minute return to Home, the lesson chips shift up a beat after Home appears; make them
      start and stay up." Home's screen plays its 280 ms "rise" entrance when goHome347 draws it; a return after time
      away now lands with no entrance motion.
   4. Seth: "The speeds for the bevel gear is off. 60rpm is spinning so slow… say that the visual is slower, or change
      the slider values to accurately represent the real rpm." Picked: true speed up to 60 rpm (v180.js SLOW180, a const
      edited in place); above that it is drawn at 60 rpm (faster strobes: 15 teeth a second is the most a 60 fps screen
      shows as motion) and the picture says "motion shown N× slower".
   5. Seth: "the same logo that is the Explain it dropdown… needs a light bulb… it looks a lot like the Claude logo…
      its also the poke logo. I like the lightbulb even more now." IC.spark (Explain chip, Poke, lesson footer, What's
      new) is a lightbulb now, same stroke style as the other icons.
   6. Gate clean-up found on the way (b349 failed these too): ph-wheel's velocity arrow reached the top note (wheel drawn
      15 % smaller, d3/demos-phys3.js); ph-shadows' "wall shadow" was moved onto its own lead by FREE257's memory (pinned,
      3b below); a K3 label lead now never ends under its own text (d3/kit.js). The rule 13 pass samples every 4 px and
      refines only near a change, and builds its face grid only when a picture has marks (redraw time).
   7. Review of every picture rule 13 changed (2× sheets, dark and light): an arrow whose head shows keeps only what shows
      (an all-dashed shaft read as a component line); arrows that started inside their part now start on its near
      surface (ph-circle, mo-indet, turnstall); one torque ring on the end-on shaft110; I-section stress arrows sized in
      px (mo-section); decoration behind a part hidden (ph-river, obracket, st-gate); ph-skater's ω arc on the near
      side; ph-proj-h's dropped ball no longer cut by the top of the frame. docs/LINE_STYLE.md → Results 2026-12-14. */
try{FB.ver="b350"}catch(e){}

/* ---------- 3. Home after time away: no entrance motion ---------- */
try{const _gh350=goHome347;goHome347=function(){const r=_gh350.apply(this,arguments);
 if(r)try{document.querySelectorAll(".screen").forEach(e=>{e.style.animation="none"})}catch(e){}
 return r}}catch(e){}

/* ---------- 3b. labels with a lead line stay where the picture put them ----------
   ph-shadows: "wall shadow" and "ground shadow" are placed clear by the picture (freeLab) and joined to their dot by a
   lead; FREE257 moved "wall shadow" 23 px left after some slider moves (its per-label memory), onto its own lead
   (check.py demos ph-shadows, b349 too). Pinned like v257's other hand-placed labels. */
try{PIN257["ph-shadows"]=["wall shadow","ground shadow"]}catch(e){}

/* ---------- 4. bevel / worm / rack / planetary: say when the motion is slowed ---------- */
function slowTxt350(n){n=+n||0;if(n<=60)return "";const k=n/VIS350(n);return "motion shown "+(k<10?k.toFixed(1):Math.round(k))+"× slower"}
try{const D350=DEMOS.gears180x,_r350=D350.run;D350.run=function(v){const r=_r350.apply(this,arguments);
 try{const t=slowTxt350(v.n);if(t&&r&&typeof r.svg=="string"&&/<\/svg>\s*$/.test(r.svg))
  r.svg=r.svg.replace(/<\/svg>\s*$/,`<text class="slow350" x="292" y="206" text-anchor="end" style="fill:var(--mu);font-size:9.5px;font-weight:600">${t}</text></svg>`)}catch(e){}
 return r}}catch(e){}
/* a finger on the speed slider re-times the picture in place (v316 retime316): keep the note in step */
try{const _rt350=retime316;retime316=function(g,n){const r=_rt350.apply(this,arguments);
 try{if(r){const svg=g.ownerSVGElement||g,t=slowTxt350(n);let e=svg.querySelector(".slow350");
  if(t&&!e){svg.insertAdjacentHTML("beforeend",`<text class="slow350" x="292" y="206" text-anchor="end" style="fill:var(--mu);font-size:9.5px;font-weight:600"></text>`);e=svg.querySelector(".slow350")}
  if(e)e.textContent=t}}catch(e){}
 return r}}catch(e){}

/* ---------- 5. lightbulb in place of the burst ---------- */
try{IC.spark=ic('<path d="M9.2 17.5h5.6M10 20.5h4"/><path d="M12 3.2a5.8 5.8 0 0 0-3.6 10.3c.7.6 1 1.3 1 2.1v1.9h5.2v-1.9c0-.8.3-1.5 1-2.1A5.8 5.8 0 0 0 12 3.2z"/><path d="M10.4 12.6l1.6-1.7 1.6 1.7"/>')}catch(e){}

try{NEWS.unshift({d:"2026-12-14",t:["Lab pictures: force arrows and torque arcs that pass behind a part are now hidden there (or dashed when you need to see them), so the drawings read with real depth.","Gear lab: the gears now turn at their real speed up to 60 rpm; faster speeds say how much the motion is slowed.","Coming back to the app after a while, Home appears without sliding into place.","The Explain and Poke buttons have a lightbulb icon."]})}catch(e){}
try{TF48.unshift({b:"b350",k:"depth350",t:"Arrows and arcs behind a part are hidden or dashed",c:"Mechanical, Shaft torsion: one torque arc wraps the shaft's near end, its far half hidden behind the shaft, arrowhead in front (no second ring tangled with it). Key shear stress: same for the torque arc; the hub-side push on the key (behind it) is dashed. Then flick through other Lab pictures with arrows (Statics, Mechanics of materials, Physics): no arrow is painted across the front of a solid it should be behind.",go:["lab","shaft110"]})}catch(e){}
try{TF48.unshift({b:"b350",k:"dbl350",t:"Key and Preloaded bolt show one picture",c:"Lab, Mechanical: Key shear stress, then Preloaded bolted joint (the next ones). Each shows one 3D picture above its graph, not two copies stacked.",go:["lab","key"]})}catch(e){}
try{TF48.unshift({b:"b350",k:"bev350",t:"Bevel gears turn at the real speed",c:"Bevel, worm, rack and planetary lab, Type Bevel: at 60 rpm the input gear turns once a second, with no note. Drag Input speed up: the drawing keeps turning at 60 rpm and the picture says “motion shown N× slower” (25× at 1500 rpm), with no flicker.",go:["lab","gears180x"]})}catch(e){}
try{TF48.unshift({b:"b350",k:"home350",t:"Home lands still after time away",c:"Leave the app for 16 minutes or more, come back: Home appears with the lesson chips already in place; nothing slides up.",go:["learn"]})}catch(e){}
try{TF48.unshift({b:"b350",k:"bulb350",t:"Lightbulb icon on Explain and Poke",c:"Open any lab: the Explain chip at the top right shows a lightbulb. In a lesson question, the Poke button shows the same lightbulb.",go:["lab"]})}catch(e){}
