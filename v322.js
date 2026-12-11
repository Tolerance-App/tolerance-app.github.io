/* ===== v322 (2026-12-10): shared labs show under every lesson that uses them; a lab is locked per listing =====
   Seth: "make labs show up in both places, even if they share the lab. Don't let anyone into a lab that's locked, even
   if they own it somewhere else. They should access it there."

   FINDINGS (phase 1, read from the code and run headless as the iOS app with the paywall live, mock Firebase):
   - The Lab list (index.html labRender, wrapped by v39 model sets, v127, v201, v204, v237, v280, v308, v315) is built per
     LESSON: every lesson of the course in labCur() / LABSUB gets a row, grouped by unit (l.br). lessonDemo(l) (DEMO_OVR >
     inline l.demo > DEMO_OF) decides if the row has a model. 39 models are used by 2+ lessons (86 lessons, see
     docs/LABS_COVERAGE.md). The flask of the row calls labOpen(lessonId); the whole row opens the model (v280).
   - WHY A SHARED LAB SHOWED ONCE: v280 fix280() keeps a `seen` map per course (reset only at each course header in "All
     courses"). The second lesson of a course that uses the same model lost its flask (row.nom280, "same model as ..."),
     so in a single-course list 27 of the 86 lessons had no model entry (e.g. mech-gear-1b, p1-mom-3, p1-mom-4,
     numm-fin-3, linalg-svd-1, aero-aerodynamics-2). In "All courses" a model showed once per course only.
   - What "locked" means today: only with FLAG("paywall") (iOS app with APP.iap; off on the website). open176(l) is true
     when prem176() (Premium, tester access, or owner access own297 through v297's prem176 wrapper), or the lesson is in
     the Basics course, or isDone(l), or it is unit 1 of one of the user's 3 picks. So it is already per LESSON, not per
     model. v204 labels a locked lesson's row .lk204 (lock instead of beaker; v308 words it "Premium") and wraps
     labOpen(id): locked lesson -> paySheet176 (v271 -> the Premium screen, "It's part of Premium").
   - Prev/next (v46 seekList46 / seek46, "n / N"): lists every lesson with a model in the course, locked or not; the arrows
     reach a locked lesson's labOpen, which refuses (so not a leak, but a dead step).
   - Real backdoor found: Model sets (v39 XD39, labX39(id), also v48 Test recent fixes "lab" go) include 9 models that
     lessons also use: cmArmijo, cmPaths, cmKKT, cmAugLag, cmR2 (Numerical methods) and ctRouth, ctAttitude, ctQuadAlt,
     ctSpecRegion (Controls). labX39 had no lock check, so a free user could open them from the Model sets list while
     every lesson that uses them is locked.
   - Not touched: labPick, the Lab header / course picker (b320); the featured Rocket nozzle card (v177 nzOpen177, a
     separate free-standing model, not a lesson's lab).

   CHANGES
   1. Every lesson with a model keeps its own flask and row in its own course/section (fix280 no longer drops the
      repeated model; the row is labelled with that lesson's title, as before).
   2. The lock is per listing. A lesson row is locked iff open176(its lesson) is false (unchanged rule, so Premium and
      owner access keep working). labOpen is re-guarded at the outside of the chain: a locked entry shows the Premium
      screen and sets nothing (no LAB25/LAB121), even when the same model is open through another lesson. That Premium
      screen gets a line "Open it from <lesson> instead" that jumps to the open entry.
   3. Model sets: an entry whose model is also used by lessons is locked unless EVERY lesson that uses it is open
      (lock icon, same Premium screen via labX39). Models no lesson uses stay open as before.
   4. Prev/next and the n / N count skip locked entries.
   Progress data untouched. */
try{FB.ver="b322"}catch(e){}

/* ---------- helpers ---------- */
function lkL322(l){try{return !!l&&!open176(l)}catch(e){return false}}
function usersOf322(did){try{return LS.filter(l=>{const d=lessonDemo(l);return d&&(d==did||d=="x:"+did||"x:"+d==did)})}catch(e){return[]}}
function lkX322(did){try{const u=usersOf322(did);return u.length>0&&u.some(l=>!open176(l))}catch(e){return false}}
function lkEntry322(z){return z&&(z.x?lkX322(z.id):lkL322(LS.find(l=>l.id==z.id)))}
function altFor322(l,did){try{const dm=did||lessonDemo(l);if(!dm)return null;
 const o=LS.filter(x=>x!==l&&lessonDemo(x)==dm&&open176(x));return o.find(x=>l&&x.sub==l.sub)||o[0]||null}catch(e){return null}}

/* ---------- 1. a shared model keeps its entry under every lesson ---------- */
try{const _fx322=fix280;fix280=function(row,seen,q){return _fx322.call(this,row,{},q)}}catch(e){}

/* ---------- 2. the lock is per listing, at the outside of the chain ---------- */
function hint322(alt){try{if(!alt)return;const no=document.querySelector(".pmA .pm-no");if(!no||document.getElementById("hint322"))return;
 const b=document.createElement("button");b.type="button";b.id="hint322";b.className="pm-no pm-dim";
 b.textContent=`Open it from “${alt.title}” instead`;b.setAttribute("onclick",`close301();labOpen('${alt.id.replace(/'/g,"")}')`);no.after(b)}catch(e){}}
try{const _lo322=labOpen;labOpen=function(id){try{const l=LS.find(x=>x.id==id);if(lkL322(l)){paySheet176();hint322(altFor322(l));return}}catch(e){}return _lo322.apply(this,arguments)}}catch(e){}
try{const _lx322=labX39;labX39=function(id){try{if(lkX322(id)){paySheet176();const o=usersOf322(id).filter(l=>open176(l))[0];hint322(o);return}}catch(e){}return _lx322.apply(this,arguments)}}catch(e){}

/* ---------- 3. Model sets rows that are locked look locked ---------- */
function rowsX322(){try{if(!FLAG("paywall"))return;
 document.querySelectorAll("#labres .labrow").forEach(row=>{const f=row.querySelector(".labflask"),m=/labX39\('([^']+)'\)/.exec((f&&f.getAttribute("onclick"))||(row.querySelector(".labgo")||{getAttribute(){return""}}).getAttribute("onclick")||"");
  if(!m||!lkX322(m[1])||row.classList.contains("lk204"))return;row.classList.add("lk204");
  const t=((row.querySelector(".labgo b")||{}).textContent)||"";
  if(f){f.innerHTML=IC.lock;f.setAttribute("aria-label",`Model for ${t}: locked, part of Premium`)}})}catch(e){}}
try{const _lr322=labRender;labRender=function(){const r=_lr322.apply(this,arguments);rowsX322();return r}}catch(e){}

/* ---------- 4. prev/next skips locked entries ---------- */
try{const _sl322=seekList46;seekList46=function(){const r=_sl322.apply(this,arguments);
 try{if(!r||!Array.isArray(r.L)||r.i<0)return r;const cur=r.L[r.i],L=r.L.filter(z=>z===cur||!lkEntry322(z));return{L,i:L.indexOf(cur)}}catch(e){}return r}}catch(e){}

try{NEWS.unshift({d:"2026-12-10",t:["Lab: a model that two lessons share now shows under both lessons. Each one opens only if its own lesson is open."]})}catch(e){}
try{TF48.unshift({b:"b322",k:"sl322",t:"Shared labs in both places",c:"Lab → Physics 1 → Momentum: Carts appears under all three momentum lessons, each with its own beaker. In the iOS app a locked lesson's entry shows the lock and the Premium screen, even if the same model is open under another lesson (it offers 'Open it from …'). The arrows skip locked entries.",go:["lab",null]})}catch(e){}
