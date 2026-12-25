/* ===== v330 (2026-12-10): line pictures for everyone (docs/LINE_PILOT.md, docs/LINE_WAVE2.md) =====
   1. Redraw time. The label-tidy layers (TIDY53 v53, FREE257 v257, HALO259 v259) measure every shape of a picture on each
      redraw; a line picture has hundreds of short stroked paths, so they dominate its draw time (bear50 90 ms). While
      the demoU chain runs, svg.querySelectorAll on a LINE picture's root svg leaves out its scene shapes (K3: the
      polygons and outline paths directly inside the first <g>; S3D317 pictures: every shape not in a nested svg).
      Text labels, label leader lines, nested 2D plots and the 2D `extra` shapes are still returned, so labels are still
      moved off those and off each other.
   2. LINE330: demo ids whose line picture is ON for everyone (no flag). d3/*.js are loaded lazily after boot (idle), the
      same files and order the d3 flag loads. Until they are in, or if one fails to load (offline), the old 2D picture is
      what shows. Kill switch: localStorage tol_line330=off (or ?line330=off) shows the old pictures. Everything not in
      LINE330 stays flag-only (?flag=d3 / "d3" in tol_f239 / the iOS owner switch of v324).
   No st fields; the only storage is the kill switch the owner sets by hand. */
const LINE330=["cantilever","mo-torsion","bolt","st-beam","st-ladder",
 /* wave 2 (2026-12-10), same two gates plus a look at each 2x sheet */
 "st-resultant","st-moment","st-couple","st-supports","st-strut","mo-axial","mo-indet","mo-twist",
 /* wave 3 (2026-12-11, b339), same gates */
 "gears180p","gears180s","st-truss","st-fbd","st-twoforce","st-equiv","mo-bend","mo-deflect",
 "units278","weight278","press278","ph-work","ph-wrench","ph-pair","ph-incline","ph-circle","ph-pos","ph-vel","ph-acc","ph-suvat",
 /* wave 4 (2026-12-11, b342), same gates: 71 of 72 passed together; ph-shadows left out (17.0 ms) */
 "ph-atwood","ph-curve","ph-fall","ph-puck","ph-push","ph-fbd","ph-elevator","ph-friction","mo-stepped","mo-thermal","mo-power","mo-hollow","mo-shear","mo-composite","mo-section","beamsec","shaft110","bolt47","pinshear","beamshear","piston","gears180h","key","ph-vec","ph-vecadd","ph-proj","ph-proj-h","ph-river","turnstall","mach32","am32over","mold32flow","st-truss-cut","st-frame","st-pliers","st-distload","st-gate","st-cut"];   /* pass `check.py line <id>@3d` and `check.py demos <id>@3d` (2026-12-10). gears180s: 17-18 ms under load, left out */

/* ---- 1. tidy layers do not measure the scene shapes of pictures that opt in (scene({nt:true})) ---- */
/* Opt-in, not automatic: with every line picture skipped, st-truss and gears180s got label-on-shape findings (the tidy layers
   were quietly moving their labels). A picture opts in when its labels are already clear and the 16 ms cap needs it. */
/* (Tried keeping the shapes near each label: FREE257 then probes isPointInFill on big filled polygons for every candidate
   spot and bear50 stays at 80-90 ms. So the rule for line pictures is: labels are placed clear of the solids by the picture
   itself, and `check.py demos <id>@3d` (which runs this layer) must report no label-on-shape findings.) */
const K330={skip:0,qsa:Element.prototype.querySelectorAll};
(function(){
 const isLine=s=>s.hasAttribute("data-nt");   /* K3 scenes made with scene({nt:true}) (d3/kit.js) */
 Element.prototype.querySelectorAll=function(sel){const r=K330.qsa.apply(this,arguments);
  if(!K330.skip||this.tagName!="svg"||!r.length||!isLine(this))return r;
  const k3=this.hasAttribute("data-k3"),g0=this.firstElementChild;
  return Array.prototype.filter.call(r,e=>e.tagName=="text"||e.ownerSVGElement!==this||(k3&&e.parentNode!==g0))}})();
try{const _du330=demoU;demoU=function(){K330.skip++;try{return _du330.apply(this,arguments)}finally{K330.skip--}}}catch(e){}

/* ---- 2. LINE330: line pictures ON for everyone, loaded lazily ---- */
/* Only the kit and the d3 files that hold a listed demo are fetched (not the 13 files the flag loads), a moment after boot.
   Not loaded: nothing changes. Load failed (offline): DEMOS keeps the old 2D entries, nothing else happens.
   Kill switch: localStorage tol_line330=off (or ?line330=off once, it is remembered) puts the old pictures back at once.
   Other converted demos are not touched here: they stay flag-only (kit ON) or owner-only (v324). */
const LINE330F=["statics","mom","mech","basics","torque","phys-forces","phys-motion","aero-mfg","statics2","mom2","mech2","phys2"];   /* d3/demos-<x>.js files holding the LINE330 demos, in the same order the flag loads them */
const L330={st:0,on:false};
try{const q=/[?&]line330=(off|on)\b/.exec(location.search);if(q){if(q[1]=="off")localStorage.setItem("tol_line330","off");else localStorage.removeItem("tol_line330")}}catch(e){}   /* read now: the app tidies the address later */
function off330(){try{return localStorage.getItem("tol_line330")=="off"}catch(e){return false}}
function redraw330(){try{if(SS&&SS.qs)return;if(view=="lab"||view=="labdemo"||view=="lesson")rerender()}catch(e){}}
function apply330(){try{if(typeof K3!="object"||!K3.NEW)return;const w=!off330();let ch=0;
 LINE330.forEach(id=>{const e=K3.NEW[id];if(!e)return;const t=w?e:(K3.OLD[id]||DEMOS[id]);if(DEMOS[id]!==t){DEMOS[id]=t;ch=1}});
 L330.on=w;if(ch)redraw330()}catch(e){}}
function load330(){if(L330.st||off330())return;
 if(typeof K3=="object"&&K3.NEW&&LINE330.every(id=>K3.NEW[id])){L330.st=2;apply330();return}   /* flag, dev host or iOS owner already loaded d3 */
 L330.st=1;const list=(typeof K3=="object"?[]:["kit"]).concat(LINE330F.map(f=>"demos-"+f)).filter(f=>!document.querySelector('script[src="d3/'+f+'.js"]'));   /* b350: never a file v324 (iOS owner) already injected: a second run drew key and bolt twice */
 const next=i=>{if(i>=list.length){L330.st=2;apply330();return}
  const s=document.createElement("script");s.src="d3/"+list[i]+".js";s.async=false;s.onload=()=>next(i+1);
  s.onerror=()=>{L330.st=0;try{console.warn("line330: load failed "+list[i])}catch(e){}};document.head.appendChild(s)};next(0)}
/* the owner switch of v324 (K3.set) swaps every converted demo; put the listed ones back after it */
try{let t=0;const iv=setInterval(()=>{try{if(typeof K3=="object"&&K3.set&&!K3.set.w330){const _s=K3.set;K3.set=function(x){const r=_s.apply(this,arguments);if(!x)apply330();return r};K3.set.w330=1;clearInterval(iv)}}catch(e){}if(++t>40)clearInterval(iv)},1500)}catch(e){}
try{setTimeout(()=>{(window.requestIdleCallback||setTimeout)(load330)},2500)}catch(e){}
try{window.line330=function(on){try{if(on)localStorage.removeItem("tol_line330");else localStorage.setItem("tol_line330","off")}catch(e){}if(L330.st==2)apply330();else load330()}}catch(e){}
