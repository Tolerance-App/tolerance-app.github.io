/* ===== v390 (2026-12-22): seven clutter trims from the clutter finder (docs/CLUTTER.md, tools/clutter.py) =====
   Seth picked seven of the b380 findings. Each is a small trim on top of the screens as they are; nothing here reads or
   writes st, progress or sync. The three "show only a few times" counters are device-only localStorage keys of their own
   (tol_graph390, tol_prac390, tol_ord390), like tol_fc2keys: a new phone simply shows the hint again a few times.
   1. Lab page, "How it works" card: when its lesson title is the same text as a title already shown above it on the
      page (the lab's own title), that line goes. The course · level line and "Open the lesson" stay.
   2. Unit guidebook: a lab block whose title repeats its section heading (the card's h3) hides that title; the flask
      icon and Explain stay.
   3. Graph (the older graph: lesson sheet, and Field calc without the Tol Beta gate): "Type a function of x. Use ; for
      several. Drag the graph to read values." shows until the first function is plotted on this device, then never.
      The ; and drag notes are on the Help tab. (The Field calc graph behind the Tol Beta gate is calc/'s own and has
      its own short hint; not touched here.)
   4. Practice: "Questions you miss come back here until you get them right." shows on the first 3 visits only.
   5. Calculator sheet (old calculator): "Results appear here. Tap a result to reuse it." is hidden while the tip with
      Got it is up; after Got it it shows while the history is empty, as before. The new calculator (Tol Beta) takes
      the tip and the old history out (v376), so nothing changes there.
   6. Order questions: on a touch screen the helper says only "Tap to place, tap again to remove, or drag." and shows
      on the first 3 order questions seen on this device, then stays for screen readers only (.sr25). A mouse and
      keyboard (desktop) keeps the full text with Enter.
   7. Premium screen, prices not loaded: the line "Purchases aren't available right now." is not shown under the
      button that already says "Not available right now".
   No st fields, no Firestore paths, no lesson or question change. */

const K390={graph:"tol_graph390",prac:"tol_prac390",ord:"tol_ord390"};
function get390(k){try{return +localStorage.getItem(k)||0}catch(e){return 0}}
function set390(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
function norm390(s){return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function vis390(e){try{return !!(e.offsetParent||e.getClientRects().length)}catch(x){return false}}

/* ---------- 1 + 2. repeated titles (lab page and unit guidebook): checked whenever a picture is mounted ---------- */
function lab390(){try{const n=document.querySelector(".pad .labnext");if(!n)return;const k=n.querySelector(".kick"),b=n.querySelector(":scope>b");
 if(!k||!b||!/^How it works$/i.test(k.textContent.trim()))return;const t=norm390(b.textContent);if(!t)return;
 const pad=n.closest(".pad");const same=[...pad.querySelectorAll("*")].some(e=>!n.contains(e)&&e.children.length<=2&&norm390(e.textContent)==t&&vis390(e));
 if(same)b.remove()}catch(e){}}
function guide390(root){try{(root||document).querySelectorAll(".gcard").forEach(c=>{const h=c.querySelector(":scope>h3");if(!h)return;const t=norm390(h.textContent);
 c.querySelectorAll(".demo .p6t").forEach(s=>{if(norm390(s.textContent)==t)s.classList.add("rep390")})})}catch(e){}}
try{const _md390=mountDemo;mountDemo=function(){const r=_md390.apply(this,arguments);
 try{const h=arguments[0];if(h&&h.id=="labd")lab390();if(h&&h.closest&&h.closest(".gcard"))guide390(h.closest(".gcard").parentNode)}catch(e){}
 return r}}catch(e){}
try{const _lo390=labOpen;labOpen=function(){const r=_lo390.apply(this,arguments);lab390();return r}}catch(e){}
try{const _gu390=guide;guide=function(){const r=_gu390.apply(this,arguments);guide390();return r}}catch(e){}

/* ---------- 3. Graph how-to: until the first plot on this device ---------- */
function ghint390(){try{const r=document.getElementById("gread"),i=document.getElementById("gexp");if(!r||!i)return;
 const v=i.value.trim();
 if(v&&!get390(K390.graph)&&typeof reads288=="function"&&reads288(v))set390(K390.graph,1);
 if(get390(K390.graph)&&/^Type a function of x/.test(r.textContent.trim()))r.textContent=""}catch(e){}}
try{const _dg390=drawGraph;drawGraph=function(){const r=_dg390.apply(this,arguments);ghint390();return r}}catch(e){}
try{if(typeof hint288=="function"){const _h390=hint288;hint288=function(){const r=_h390.apply(this,arguments);ghint390();return r}}}catch(e){}

/* ---------- 4. Practice: the "Questions you miss…" line on the first 3 visits ---------- */
try{const _pr390=practice;practice=function(){const was=view;const r=_pr390.apply(this,arguments);
 try{let n=get390(K390.prac);if(was!="practice"){n++;set390(K390.prac,n)}
  if(n>3)document.querySelectorAll(".pad>p.sub").forEach(p=>{if(/^Questions you miss come back here/.test(p.textContent.trim()))p.remove()})}catch(e){}
 return r}}catch(e){}

/* ---------- 5 (CSS) + 6. order helper ---------- */
try{const s=document.createElement("style");s.id="css390";s.textContent=
 ".demo .p6t.rep390{display:none}"+
 "#tbody:has(.calctip) #hist .none{display:none}";document.head.appendChild(s)}catch(e){}

const ORD390={tag:null};
function touch390(){try{return matchMedia("(pointer:coarse)").matches||(navigator.maxTouchPoints>0&&!matchMedia("(pointer:fine)").matches)}catch(e){return false}}
try{const _ro390=renderOrder;renderOrder=function(){const r=_ro390.apply(this,arguments);
 try{const h=document.querySelector("#ordbox>p.hint");if(h&&touch390()){
   const tag=SS&&SS.qs&&SS.qs[SS.i]?SS:null;let n=get390(K390.ord);
   if(tag&&(ORD390.tag!==tag||ORD390.i!==SS.i)){ORD390.tag=tag;ORD390.i=SS.i;n++;set390(K390.ord,n)}
   h.textContent="Tap to place, tap again to remove, or drag.";
   if(n>3)h.classList.add("sr25")}}catch(e){}
 return r}}catch(e){}

/* ---------- 7. Premium: no second "not available" line ---------- */
try{const _m390=msg301;msg301=function(s){try{if(/^Purchases aren/.test(String(s||""))){const l=document.querySelector("#pm301go .pm-lbl");
 if(l&&/^Not available right now/.test(l.textContent))return _m390.call(this,"")}}catch(e){}return _m390.apply(this,arguments)}}catch(e){}

/* ---------- 8. Unit guidebook header: a plain heading, not a card (Back to path stays above it) ---------- */
try{document.getElementById("css390").textContent+=
 ".gbanner.pl390{background:none;border:0;padding:0;border-radius:0;box-shadow:none;margin:8px 0 14px}.gbanner.pl390>svg{display:none}"+
 ".nlab small.lv390{display:none}"}catch(e){}
try{const _gu390b=guide;guide=function(){const r=_gu390b.apply(this,arguments);
 try{document.querySelectorAll(".pad>.gbanner").forEach(g=>g.classList.add("pl390"))}catch(e){}return r}}catch(e){}

/* ---------- 9. Learn path: the level line once per run of same-level lessons in a unit ---------- */
function lv390(){try{document.querySelectorAll(".path").forEach(p=>{let last="";
 p.querySelectorAll(".nw .nlab small").forEach(s=>{const t=s.textContent.trim();if(!/^Level \d/.test(t))return;
  s.classList.toggle("lv390",t===last);last=t})})}catch(e){}}
try{const _le390=learn;learn=function(){const r=_le390.apply(this,arguments);lv390();return r}}catch(e){}

/* ---------- 10. What's new: one date heading per day ---------- */
try{const _ns390=newsSheet;newsSheet=function(){const r=_ns390.apply(this,arguments);
 try{let prev=null;document.querySelectorAll("#scrim .sheet p.newsd").forEach(d=>{const ul=d.nextElementSibling;
  if(prev&&prev.d.textContent.trim()===d.textContent.trim()&&ul&&ul.matches("ul.newsl")&&prev.ul){[...ul.children].forEach(li=>prev.ul.appendChild(li));ul.remove();d.remove()}
  else prev={d,ul:ul&&ul.matches("ul.newsl")?ul:null}})}catch(e){}return r}}catch(e){}

try{TF48.unshift({b:"b390",k:"clutter390",t:"Ten clutter trims",c:"Learn path: “Level N · …” shows once where the level changes, not under every lesson. The unit guidebook starts with a plain heading. What’s new lists each day once.Practice: the “Questions you miss…” line shows on your first 3 visits only. Order questions say “Tap to place, tap again to remove, or drag.” on the first 3, then nothing. Lab pages and the unit guidebook no longer repeat a title right under itself. The Graph how-to goes after your first plot.",go:["practice"]})}catch(e){}

/* ---------- release b389+b390: the release line (moved from v389.js). Last layer of the release: FB.ver here, then
   rel389() makes one NEWS entry and one Test recent fixes list (the card above moves to the hidden list). */
/* (moved to the end of v396.js, the last layer of release b396) */
