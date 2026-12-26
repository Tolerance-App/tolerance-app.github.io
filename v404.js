/* ===== v404 (2026-12-25): Premium offer polish: a locked lab opens read-only, then the offer slides up over it =====
   Mockups: design/mockups/paywall-polish/README.md (branch night-m2), sheets 1B, 2B, 3A, 4A + 4B. Seth:
   - "I really like showing the lab preview when you open a lab that's premium." Asked what an unlocked lesson's small
     sheet should do: "Preview on both: keep the small sheet for every lesson and add the lab picture to it, locked or
     not, so both look the same."
   - "I like the premium screen sliding up over the locked lab. Make sure there's no backdoor. Maybe make it so when the
     screen goes over it, it shows the preview like option B."
   - On hiding the lock: not done. Nothing on the paywall may mislead, so a locked row still says Premium; it now has the
     same flask as a free lab with a small lock on it (6).
   - "Anything that's a real bug or fix yes I like." / "Can we condense the footing at all?" (5)

   WHO GETS WHAT
   For everyone: 5a (the "open it from another lesson" line moves under the heading, so Restore · Terms · Privacy are
   never pushed off a 375 x 667 screen) and 3's "no XP promise on a locked lesson".
   Tol Beta and owners only (G404(), the b403 gate: window.TOL_BETA or owner access, plus an owner whose switch is Off,
   since that owner sees what a free user sees): 1, 2, the picture band of 3 and 4, 5b's shorter fine print, 6.
   The store app and the website keep everything else as it is.

   1. LOCKED LAB, READ-ONLY, THEN THE OFFER. labOpen / labX39 on a locked entry (v322's rule: lkL322 / lkX322) draw the
      lab with view "labpeek404" (never "labdemo"): the picture and the panel are inert (no slider, pill, Play, Explain
      or key reaches them), the lesson row under it is inert, there are no prev/next arrows, and a Premium chip sits where
      the n / N count was. Nothing is written: no LAB25 / LAB121 / LABX39, no st field, no stats. After 0.8 s the same
      Premium screen (v301) slides up from the bottom edge with the sheet spring (full travel, no fade; the scrim eases
      in); with reduced motion it fades. The top of the offer is a band with that lab's picture and a lock (mockup 4B),
      and a name line under the heading. If the band does not fit (375 x 667) the app icon comes back; if even that does
      not fit, the icon goes and the name line stays.
   2. NO BACKDOOR. Closing or declining the offer draws the Lab list under it, so it drops away onto the list (at the
      row's scroll place). Any other way the offer goes (Escape, a sheet closed by code) is caught by a watchdog that
      sends the screen back to the Lab list. Taps during the 0.8 s reach only Back and the tab bar. Every route is
      tried by tools/paypeek404.py; tools/breakit.py knows the read-only view (a "labpeek404" that is not fully inert
      is a leak; "labdemo" on a locked lab still is).
   3. LESSON SHEET PICTURE. The small sheet on the path shows the lesson's lab picture as a still band (120 px, nothing
      interactive): unlocked as is, locked dimmed with "Part of Premium" on it (the separate orange line goes). The
      picture is drawn off screen once the sheet and the node's press have finished moving (then kept per lab), so the
      sheet opens as fast as before.
      For everyone: a locked lesson's sheet no longer promises "up to +N XP".
   4. HARD STOP FROM A LOCKED LESSON. "Unlock with Premium" on that sheet opens the offer with the same band and a name
      line (lock, lesson, unit). Declining returns to the lesson's sheet (after a purchase it does not).
   5. FOOTER. (a) everyone: v322's line moves under the heading as a blue link, "Free in “X”: open it there" (mockup 3A).
      (b) Tol Beta and owners: the fine print is one short line from FINE404 (wording from the manager, checked against
      Apple's rules), built from the live store values. Other offer wording lives in COPY404 (one place, null = as is).
   6. LAB LIST: a locked row gets the free lab's flask with a small lock badge; its second line still says Premium.
   7. COPY ROUND (added 2026-12-25, Tol Beta + owners only): the first run's and the Premium screens' wording from
      COPY404 (Seth: "less about wording and more about sentence structure"), a Premium heading per case (head404).
      Notes in docs/REFERENCE.md (this section) and docs/WORDING.md "As shipped". */
try{FB.ver="b404"}catch(e){}

/* ---------- 0. the gate and small helpers ---------- */
function G404(){try{if(window.TOL_BETA)return true;if(typeof own297=="function"&&own297())return true;
 return typeof ownReal298=="function"&&!!ownReal298()}catch(e){return false}}
const RM404=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
const E404=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- 5b. the fine print: ONE place. {trial} = "7 days", {price} = the store's price string, both live ----------
   Manager, 2026-12-25 (Apple Schedule 2 v127, 3.8(b): name, length and price shown clearly + Privacy and Terms links;
   Apple's subscriptions page: trial length, the price billed after it, a restore control on the sign-up screen).
   Tol Beta + owners only; the store app keeps v301's sentence until Seth clears it. Restore · Terms · Privacy stay. */
const FINE404={
 yearTrial:"{trial} free, then {price}/year. Renews each year until you cancel in Settings.",
 year:"{price}/year. Renews each year until you cancel in Settings.",
 month:"{price}/month. Renews each month until you cancel in Settings."};
/* other offer wording, one place (null = keep what v301 / v308 / v337 draw). Tol Beta + owners only, read at draw time.
   Copy round 2026-12-25 (tol-session-shots/day1225/copy/report.md, column A; Seth picked the three headings; his rule:
   "less about wording and more about sentence structure": one ordinary sentence, no "X, so Y", no setup + payoff).
   The store app and the website draw v301 / v308 / v337's text: "Get more with Premium", "It’s part of Premium",
   the old four rows, "Unlock with Premium", "You’re Premium" / "Every course, unit and lab is open." / "Start learning". */
const COPY404={
 headOffer:"You’ve seen the tip of the iceberg",   /* soft offers (onboarding, Settings) and any hard stop where the two below would be false */
 headLesson:"Unit 1 was the warm-up",              /* a locked lesson past unit 1 of one of the person's 3 courses (head404) */
 headLab:"Our best labs are past unit 1",          /* a locked lab whose lesson is past unit 1 (head404) */
 rows:[["All {n} courses, all units",0],["Every lab",0],["Unit 1 of your 3 courses",1],["Engineering Basics",1]],   /* [text, free ✓]; Premium ✓ on every row. Basics: open176 opens BASICS176 in full */
 decline:null,        /* the quiet button stays "Let me master the others first" (Seth, 2026-12-25) */
 sheetBtn:"See Premium",                            /* a locked lesson's sheet, today "Unlock with Premium" */
 okHead:"Premium is on",okBody:"All {n} courses are open now",okBtn:"Continue",   /* after buying, v301 ok301 */
 freeIn:"Free in “{title}”: open it there",   /* 5a, for everyone */
 /* first run (v391 pages and tour), [old, new] exactly as v391 draws them */
 first:{
  wel:[["<h1>Engineering sticks when you can move it.</h1>","<h1>Engineering is hard until you can see it</h1>"],["<h1>Welcome back.</h1>","<h1>Welcome back</h1>"]],   /* one-sentence headings carry no full stop (Seth, 2026-12-25: "they feel abrupt and ai") */
  who:[["<h1>Who’s this for, and what for?</h1>","<h1>What are you here for?</h1>"]],
  bar:[["<h1>A steel bar lies flat. Stand it on edge.</h1>","<h1>Stand this steel bar on its edge</h1>"],
   /* BAR391 80 × 20 mm: flat I = 80·20³/12 = 53,333 mm⁴, on edge 20·80³/12 = 853,333 mm⁴; depth ×4 → 4³ = 64, width ÷4 → 16 */
   ["</b> I = bh³/12, so depth is cubed.</p>","</b> Depth is cubed in I = bh³/12: 4³ ÷ 4 = 16.</p>"]],   /* no-break spaces: the formula never splits over two lines */
  pick:[[">Unit 1 of each is free. Premium opens the rest.<",">Unit 1 of each course is free, and the later units need Premium.<"],
   [">Free for everyone · not counted<",">Free for everyone, on top of your 3<"],[">Suggested for you<",">Based on your answers<"]],
  remind:[["<h1>Engineering is hard enough. Let us do the reminding.</h1>","<h1>Want a reminder to study?</h1>"]]},
 remindSub:"One a day, around {time}",   /* section 8: the reminders page's sub-line, was "Around {time}, then whenever you usually study." */
 /* name page: "That was one model. There are N more." → this, N counted at run time */
 more:"There are {n} more models like that one",
 /* goal rows: only the label shown changes; the ids, MAP391 and what is saved stay */
 goals:{"Understand it, not just memorize it":"Know why the formulas work","Get ready for the job":"Get ready for my first job",
  "Sharpen what I know":"Review what I already know","Learn the field next to mine":"Learn a nearby field",
  "Talk shop with other teams":"Understand other teams’ work","Get ready for the next role":"Prepare for a new job",
  "See how things actually work":"See how machines and structures work","Talk shop with engineers":"Understand what engineers talk about"},
 /* tour stops (titles and lines). Captions round (section 8, Seth 2026-12-25: "They don't need that long of a sentence to
    get that little amount of info"): one line, no full stop, a number where there is one. A function is read at draw time. */
 tour:{"Each circle is one short lesson.":"Each circle is one 5-minute lesson",
  /* the Lab tab shows one course at a time (the Learn course; the picker has every course and "All courses"), and its
     search covers only the course shown, so no "one list" (checked headless 2026-12-25). Both numbers live: distinct
     lab models (labs391()+1) and courses with at least one lab */
  "Every model, free to play with.":()=>{const n=labN404(),c=labC404();return n&&c?`${n} labs across ${c} courses`:"Labs for every course"},
  "Questions you miss come back here.":"Missed questions come back here",
  /* "24 N ÷ 6 kg = 4 m/s², units and all" only if the Field calc shows 4 m/s²: run headless 2026-12-25 it shows "4 N/kg" */
  "A calculator that knows your units.":"A calculator that keeps your units",
  "Every equation in the app.":()=>`All ${eqN404()} equations from the lessons`,
  "It’s in the line":"The equation is in the line","Fill in what you know and press =.":"Fill in what you know and press =",
  "Hold any key to rearrange.":"Hold a key to move it","It’s under every number question.":"Under every number question",
  "That’s the empty box.":"That’s the empty box","It drops into the box.":"It drops into the box",
  "The app does the math.":"It solves for a",
  "The solver works it out from what you know.":"a = Fnet / m = 24 N ÷ 6.0 kg"}};   /* the solver card above it reads a = Fnet / m */

/* ---------- 3. still pictures of a lab, for the sheet band and the offer band ---------- */
const PIC404=new Map();
function grab404(box){/* box = a mounted .demo; returns a frozen copy of its picture only */
 const pic=box&&box.querySelector(".dsvg");if(!pic)return null;
 const c=box.cloneNode(false);c.removeAttribute("data-p");c.classList.add("pvd404");c.setAttribute("aria-hidden","true");
 const p=pic.cloneNode(true);p.removeAttribute("id");
 const s0=pic.querySelectorAll("canvas"),s1=p.querySelectorAll("canvas");
 s0.forEach((cv,i)=>{const d=s1[i];if(!d)return;try{const im=document.createElement("img");im.alt="";im.src=cv.toDataURL();im.className=cv.className;
  im.style.cssText=cv.style.cssText;im.style.width=cv.clientWidth+"px";im.style.height=cv.clientHeight+"px";d.replaceWith(im)}catch(e){d.remove()}});
 p.querySelectorAll("animate,animateTransform,animateMotion,set,script,input,button,select,textarea,a,label").forEach(e=>e.remove());
 p.querySelectorAll("*").forEach(e=>{for(const a of [...e.attributes])if(/^on/i.test(a.name)||a.name=="tabindex")e.removeAttribute(a.name)});
 c.appendChild(p);return{node:c,w:pic.offsetWidth||box.offsetWidth||358,h:pic.offsetHeight||240}}
function picKey404(did){let t="";try{t=document.documentElement.getAttribute("data-theme")||""}catch(e){}return did+"|"+t}
/* draw a lab off screen once, keep its frozen picture; cb(entry) on the next frames */
function pic404(did,cb){const k=picKey404(did),hit=PIC404.get(k);if(hit){cb(hit);return}
 if(!did||typeof DEMOS!="object"||!DEMOS[did]){cb(null);return}
 const host=document.createElement("div");host.className="pvhost404";host.setAttribute("aria-hidden","true");host.setAttribute("inert","");
 document.body.appendChild(host);
 const keep=typeof CUR_P!="undefined"?CUR_P:undefined;
 try{mountDemo(host,did)}catch(e){}
 try{if(keep!==undefined)CUR_P=keep}catch(e){}
 requestAnimationFrame(()=>requestAnimationFrame(()=>{let g=null;try{g=grab404(host.querySelector(".demo"))}catch(e){}
  try{host.remove()}catch(e){}if(g)PIC404.set(k,g);cb(g)}))}
/* put a frozen picture into a band element: centred, cropped to the band, never upscaled past 1 */
function fill404(band,g){try{const tgt=band.querySelector(".pv404in");if(!tgt||!g)return;
 const H=band.clientHeight||120,W=band.clientWidth||340,n=g.node.cloneNode(true);
 const s=Math.min(1,W/g.w,H/g.h*(band.classList.contains("pmband404")?1.6:1.25));   /* most of the picture's height, cropped a little top and bottom (more in the offer's short band) */
 n.style.width=g.w+"px";n.style.height=g.h+"px";
 n.style.transform=`translate(${Math.round((W-g.w*s)/2)}px,${Math.round((H-g.h*s)/2)}px) scale(${s.toFixed(4)})`;
 tgt.replaceChildren(n);band.classList.add("pvon404");
 try{n.querySelectorAll("svg").forEach(v=>{v.pauseAnimations&&v.pauseAnimations()})}catch(e){}}catch(e){}}

/* ---------- 3. the lesson sheet band ---------- */
function band404(l,locked){return `<div class="pv404${locked?" pvlk404":""}" role="img" aria-label="${E404((locked?"Lab picture, part of Premium: ":"Lab picture: ")+l.title)}"><div class="pv404in"></div>${locked?`<span class="pvtag404">${IC.lock}<span>Part of Premium</span></span>`:""}</div>`}
function bandIn404(sh,l,locked){try{const did=lessonDemo(l);if(!sh||!did||sh.querySelector(".pv404"))return;
 const at=locked?(sh.querySelector(".pm303")||sh.querySelector(".btn")):(sh.querySelector(":scope > .btn, :scope > .locked"));
 if(!at)return;at.insertAdjacentHTML("beforebegin",band404(l,locked));const b=sh.querySelector(".pv404");
 if(locked){const pm=sh.querySelector(".pm303");if(pm)pm.remove()}
 const k=picKey404(did);
 if(PIC404.has(k)){fill404(b,PIC404.get(k));return}
 /* first time: wait for the sheet to finish opening, then draw it off screen (the open itself stays as fast as before) */
 const go=()=>{if(!b.isConnected)return;pic404(did,g=>{if(b.isConnected&&g)fill404(b,g)})};
 setTimeout(()=>{try{if(window.requestIdleCallback)requestIdleCallback(go,{timeout:400});else go()}catch(e){go()}},460)}catch(e){}}

try{const _lk404=lkL303;lkL303=function(l,u){const r=_lk404.apply(this,arguments);
 try{const sh=document.querySelector("#scrim .sheet.lk303");if(sh){
  /* everyone: a lesson that cannot be taken promises no XP */
  const x=sh.querySelector(".xp303");if(x)x.remove();
  if(G404()&&FLAG("paywall")){bandIn404(sh,l,true);
   const b=[...sh.querySelectorAll("button.btn")].find(e=>/paySheet176\(\)/.test(e.getAttribute("onclick")||""));
   if(b)b.setAttribute("onclick",`pay404L('${String(l.id).replace(/[^\w:.\-]/g,"")}')`)}}}catch(e){}
 return r}}catch(e){}
try{const _on404=openNode;openNode=function(ix){const r=_on404.apply(this,arguments);
 try{if(!G404())return r;const n=NODES[ix];if(!n||n.k!="l"||!n.l)return r;
  const sh=document.querySelector("#scrim .sheet");if(sh&&!sh.classList.contains("lk303")&&!sh.classList.contains("pwm"))bandIn404(sh,n.l,false)}catch(e){}
 return r}}catch(e){}

/* ---------- 4. the offer from a locked lesson's sheet ---------- */
let CUR404=null;
function pay404L(id){try{const l=LS.find(x=>x.id==id);if(!l){paySheet176();return}const u=unitOf303(l);
 CUR404={kind:"lesson",l,did:lessonDemo(l),name:l.title,sub:u&&u.n!==""?`Unit ${u.n}`:"",
  back(){try{if(lsLocked303(l))lkL303(l,u)}catch(e){}}}}catch(e){CUR404=null}
 paySheet176()}

/* the offer's top: band + name line (gated), the 5a link (everyone) */
try{const _h404=html301;html301=function(){let h=_h404.apply(this,arguments);
 try{if(!G404())return h;const c=CUR404;
  const hd=head404();if(hd)h=h.replace(/<h2>[^<]*<\/h2>/,`<h2>${E404(hd)}</h2>`);
  if(Array.isArray(COPY404.rows)&&COPY404.rows.length==4){let i=0;const n=(typeof pwN271=="function"&&pwN271())||"";
   const ck=`<span class="pm-ck">${CK301(3.2)}</span>`,fr=`<span class="pm-ck pm-f">${CK301(3.2)}</span>`,no=`<span><i class="pm-ds" aria-label="Not included"></i></span>`;
   h=h.replace(/<div class="pm-r" role="row"><span>[^<]*<\/span>[\s\S]*?<\/span><\/div>/g,m=>{const r=COPY404.rows[i++];if(!r)return m;
    const t=String(r[0]).replace(/\{n\}/g,n).replace(/^All  courses/,"Every course");
    return `<div class="pm-r" role="row"><span>${E404(t)}</span>${r[1]?fr:no}${ck}</div>`});
   h=h.replace('class="pm-glass pm-tab pm-dim"','class="pm-glass pm-tab pm-dim cp404"')}   /* a row that wraps (large text) stays as tall as before */
  if(COPY404.decline)h=h.replace(/(class="pm-no pm-dim" onclick="close301\(\)">)[^<]*(<\/button>)/,`$1${E404(COPY404.decline)}$2`);
  if(c&&c.name){
   if(c.did)h=h.replace(/<img class="pmic"([^>]*)>/,`<div class="pmband404" role="img" aria-label="${E404(c.name)}, part of Premium"><div class="pv404in"></div><span class="pmlk404">${IC.lock}</span></div><img class="pmic" hidden$1>`);
   h=h.replace(/(<h2>[^<]*<\/h2>)/,`$1<p class="pmname404">${IC.lock}<span>${E404(c.name)}${c.sub?` · ${E404(c.sub)}`:""}</span></p>`)}}catch(e){}
 return h}}catch(e){}

try{const _pw404=paywall271;paywall271=function(where,cb){const c=CUR404;
 if(c&&typeof cb!="function")cb=()=>{try{c.back&&c.back()}catch(e){}};
 let r;try{r=_pw404.call(this,where,cb)}finally{CUR404=null}
 try{if(c&&typeof PM301=="object"&&PM301)PM301.ctx404=c;if(c)offerTop404(c)}catch(e){}
 return r}}catch(e){}
function offerTop404(c){try{const sh=document.querySelector("#scrim .sheet.pwm");if(!sh)return;const d=sh.parentElement;
 if(c.kind=="lab"&&d)d.classList.add(RM404()?"fd404":"sl404");
 const band=sh.querySelector(".pmband404");
 if(band){const live=c.kind=="lab"&&document.querySelector("#labd .demo");
  const g=live?grab404(live):(c.did?PIC404.get(picKey404(c.did)):null);
  if(g)fill404(band,g);else if(c.did)pic404(c.did,x=>{if(band.isConnected&&x)fill404(band,x)})}
 fit404(sh)}catch(e){}}
/* the band only where it fits: band, then the app icon, then neither (the name line stays) */
function fit404(sh){try{const over=()=>sh.scrollHeight>sh.clientHeight+1,band=sh.querySelector(".pmband404"),ic=sh.querySelector(".pmic");
 if(!over())return;if(band){band.remove();if(ic)ic.hidden=false}if(!over())return;
 if(sh.querySelector(".pmname404")&&ic)ic.hidden=true;if(!over())return;
 const r=sh.querySelector(".pmA");if(r)r.classList.add("tt404")}catch(e){}}

/* ---------- 5a. everyone: the "open it from another lesson" line sits under the heading ---------- */
try{const _hi404=hint322;hint322=function(alt){const r=_hi404.apply(this,arguments);
 try{const b=document.getElementById("hint322"),root=b&&b.closest(".pmA");if(!b||!root||!alt)return r;
  const h=root.querySelector(".pmname404")||root.querySelector("h2");if(!h)return r;
  b.className="hint404";b.textContent=COPY404.freeIn.replace("{title}",alt.title);h.after(b);
  const sh=root.closest(".sheet.pwm");if(sh)fit404(sh)}catch(e){}
 return r}}catch(e){}

/* ---------- 5b. the fine print line (gated) ---------- */
try{const _up404=upd301;upd301=function(){const r=_up404.apply(this,arguments);
 try{const sh=document.querySelector("#scrim .sheet.pwm");if(sh&&sh.querySelector(".pmband404,.pmname404,.hint404"))setTimeout(()=>fit404(sh),0)}catch(e){}
 try{if(!G404())return r;const f=document.getElementById("pm301fine"),p=typeof px301=="function"?px301():null;if(!f||!p)return r;
  const t=p.t|0,y=PM301.plan!="m";if(y&&!p.y||!y&&!p.m)return r;
  f.textContent=(y?(t?FINE404.yearTrial:FINE404.year):FINE404.month).replace("{trial}",`${t} days`).replace("{price}",y?p.y:p.m)}catch(e){}
 return r}}catch(e){}

/* ---------- 1. + 2. the read-only lab ---------- */
let PEEK404={tok:0,t0:0,phase:"",c:null,iv:0};
function peekOn404(){return view=="labpeek404"}
function peek404(c){
 try{if(view=="lab")LABY25=scrollY}catch(e){}
 const tok=++PEEK404.tok;clearInterval(PEEK404.iv);
 view="labpeek404";
 const l=c.l,s=l?SUB.find(x=>x.id==l.sub):null;
 shell(topbar(curSub())+`<div class="pad pk404"><div class="pkbar404"><button class="back" onclick="lab()">${IC.back}Back to the lab</button><span class="pkchip404">${IC.lock}<span>Premium</span></span></div><div id="labd" class="pkd404" inert aria-hidden="true"></div>`+
  (l?`<div class="labnext pkn404" inert aria-hidden="true"><p class="kick">How it works</p><b>${esc(l.title)}</b><small>${esc(s?s.n:"")} · ${esc(l.br)} · Level ${l.lv+1} · ${LV[l.lv]}</small><button class="btn" disabled tabindex="-1">Open the lesson</button></div>`:"")+`</div>`);
 const keep={L25:typeof LAB25!="undefined"?LAB25:null,L121:typeof LAB121!="undefined"?LAB121:null,X39:typeof LABX39!="undefined"?LABX39:null};
 try{mountDemo($("#labd"),c.did)}catch(e){}
 /* mountDemo and the panel set nothing that names the lab as open, but make sure */
 try{LAB25=keep.L25}catch(e){}try{LAB121=keep.L121}catch(e){}try{LABX39=keep.X39}catch(e){}
 /* the tab bar shows Lab as the current tab, as on any lab */
 try{document.querySelectorAll(".nav .tab").forEach(b=>{if((b.getAttribute("onclick")||"").indexOf("lab(")==0){b.classList.add("on");b.setAttribute("aria-current","page")}})}catch(e){}
 quiet404();window.scrollTo(0,0);
 PEEK404={tok,t0:Date.now(),phase:"wait",c,iv:setInterval(()=>tick404(tok),120)};
 setTimeout(()=>tick404(tok),800)}
/* every control in the picture and panel is off, even if the browser has no inert */
function quiet404(){try{document.querySelectorAll("#labd, .pkn404").forEach(r=>{r.setAttribute("inert","");
 r.querySelectorAll("input,button,select,textarea,a,[tabindex]").forEach(e=>{try{e.disabled=true}catch(x){}e.setAttribute("tabindex","-1");e.setAttribute("aria-disabled","true")})})}catch(e){}}
function tick404(tok){try{const P=PEEK404;if(P.tok!==tok)return;
 if(!peekOn404()){clearInterval(P.iv);P.phase="";return}
 quiet404();
 if(P.phase=="wait"){if(Date.now()-P.t0<800||document.hidden)return;
  if(document.getElementById("scrim"))return;   /* another sheet is up (header menu): the offer waits for it */
  P.phase="offer";const c=P.c;
  CUR404={kind:"lab",l:c.l,did:c.did,name:c.name,sub:"lab",back(){backLab404(tok)}};
  paySheet176();
  if(c.alt)hint322(c.alt);
  if(!document.querySelector("#scrim .sheet.pwm")){P.phase="gone";lab()}   /* no offer could open: never stay on the lab */
  return}
 if(P.phase=="offer"&&!document.querySelector("#scrim .sheet.pwm")){P.phase="gone";backLab404(tok)}}catch(e){}}
/* back to the Lab list; after a purchase the lab opens for real */
function backLab404(tok){try{if(tok!=null&&PEEK404.tok!==tok)return;if(!peekOn404())return;const c=PEEK404.c;clearInterval(PEEK404.iv);
 let open=false;try{open=c&&(c.x?!lkX322(c.x):(c.l&&!lkL322(c.l)))}catch(e){}
 if(open){if(c.x)labX39(c.x);else labOpen(c.l.id);return}
 const y=LABY25;lab();if(y!=null){scrollTo(0,y);requestAnimationFrame(()=>scrollTo(0,y))}}catch(e){try{lab()}catch(x){}}}
/* close / decline on the lab offer: draw the Lab list under the offer first, so it drops onto the list */
try{const _cl404=close301;close301=function(){try{const c=PM301&&PM301.ctx404;
  if(c&&c.kind=="lab"&&peekOn404()&&!PM301.busy){const d=document.getElementById("scrim");
   if(d){d.remove();PEEK404.phase="gone";backLab404(PEEK404.tok);if(!document.getElementById("scrim"))document.body.appendChild(d)}}}catch(e){}
 return _cl404.apply(this,arguments)}}catch(e){}
/* belt and braces: no pointer, key or input event reaches the read-only lab */
try{["pointerdown","touchstart","mousedown","click","input","change","keydown","wheel"].forEach(t=>document.addEventListener(t,e=>{try{
 if(!peekOn404())return;const z=e.target&&e.target.closest&&e.target.closest("#labd, .pkn404");
 if(z||(t=="keydown"&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#labd"))){e.stopImmediatePropagation();if(e.cancelable)e.preventDefault()}}catch(x){}},{capture:true,passive:false}))}catch(e){}

/* the Lab tab from the read-only lab keeps the Lab's course (v280 resets it when coming from another tab) */
try{document.addEventListener("click",e=>{try{const b=e.target&&e.target.closest&&e.target.closest(".nav .tab");
 if(!b||!peekOn404()||(b.getAttribute("onclick")||"").indexOf("lab(")!=0)return;const k=typeof LABSUB!="undefined"?LABSUB:null;
 setTimeout(()=>{try{if(LABSUB==null&&k!=null){LABSUB=k;if(view=="lab")lab()}}catch(x){}},0)}catch(x){}},true)}catch(e){}
try{const _lo404=labOpen;labOpen=function(id){try{if(G404()&&FLAG("paywall")){const l=LS.find(x=>x.id==id);
  if(l&&lkL322(l)&&lessonDemo(l)&&DEMOS[lessonDemo(l)]){peek404({l,did:lessonDemo(l),name:l.title,alt:altFor322(l)});return}}}catch(e){}
 return _lo404.apply(this,arguments)}}catch(e){}
try{const _lx404=labX39;labX39=function(id){try{if(G404()&&FLAG("paywall")&&lkX322(id)&&DEMOS[id]){
  const z=(typeof XD39!="undefined"?XD39:[]).find(x=>x.id==id)||{},o=usersOf322(id).filter(l=>open176(l))[0]||null;
  peek404({x:id,did:id,name:z.t||z.title||(DEMOS[id]&&DEMOS[id].t)||"This lab",alt:o});return}}catch(e){}
 return _lx404.apply(this,arguments)}}catch(e){}

/* ---------- 6. Lab list: a locked row has the free flask with a lock badge (gated) ---------- */
function rows404(){try{if(!G404()||!FLAG("paywall"))return;
 document.querySelectorAll("#labres .labrow.lk204").forEach(row=>{const f=row.querySelector(".labflask");if(!f||f.dataset.lk404)return;
  f.dataset.lk404="1";row.classList.add("lk404");f.innerHTML=(typeof bk280=="function"?bk280(0):IC.flask)+`<span class="lkb404" aria-hidden="true">${IC.lock}</span>`})}catch(e){}}
try{const _lr404=labRender;labRender=function(){const r=_lr404.apply(this,arguments);rows404();return r}}catch(e){}

/* ---------- 2. the guidebook of a locked unit: its labs are pictures only (everyone; it was a way into a locked lab) ---------- */
try{const _gu404=guide;guide=function(ui){const r=_gu404.apply(this,arguments);
 try{if(FLAG("paywall")){const u=UNITS[ui];if(u)document.querySelectorAll(".gcard").forEach((card,i)=>{const l=u.ls[i],g=card.querySelector(".gdemo");
  if(!l||!g||open176(l))return;g.setAttribute("inert","");g.setAttribute("aria-hidden","true");g.classList.add("gk404");
  g.querySelectorAll("input,button,select,textarea").forEach(e=>{try{e.disabled=true}catch(x){}e.setAttribute("tabindex","-1")});
  if(!card.querySelector(".gkt404"))g.insertAdjacentHTML("beforebegin",`<p class="gkt404">${IC.lock}<span>Lab: part of Premium</span></p>`)})}}catch(e){}
 return r}}catch(e){}
try{["pointerdown","touchstart","mousedown","click","input","change"].forEach(t=>document.addEventListener(t,e=>{try{
 if(e.target&&e.target.closest&&e.target.closest(".gdemo.gk404")){e.stopImmediatePropagation();if(e.cancelable)e.preventDefault()}}catch(x){}},{capture:true,passive:false}))}catch(e){}

/* ---------- 7. copy round (2026-12-25): Tol Beta + owners only (G404, read at draw time); wording in COPY404 ----------
   Premium heading per case (head404), true for the case it shows in:
   - soft offer (PM301.where "onboard" / "settings"): headOffer.
   - hard stop ("unit") on a locked LESSON that is past unit 1 of one of the person's 3 courses (picks176 has its course,
     unit1of176 false; v374's free part can be units 1 + 2, so a locked lesson there is never in unit 1): headLesson.
     Routes: the lesson sheet's See Premium (CUR404), startId, Test out of a unit (toutGo179), Review (startReview).
   - hard stop on a locked LAB whose lesson is past unit 1 (labOpen; a model set: one of its locked lessons is past
     unit 1): headLab. Showpieces are not offered to free users at all (v325 d3Ok325), so they have no offer.
   - anything else (unit 1 of a course that is not one of the 3, no context): headOffer. */
let HEAD404=null;
const past404=l=>{try{return !!l&&!unit1of176(l)}catch(e){return false}};
const mine404=l=>{try{return !!l&&picks176().includes(l.sub)}catch(e){return false}};
function head404(){try{const w=typeof PM301=="object"&&PM301?PM301.where:"";if(w!="unit")return COPY404.headOffer;
 const c=CUR404||HEAD404,pc=PEEK404&&PEEK404.c;if(!c)return COPY404.headOffer;
 if(c.kind=="lab"){const x=c.x||(c===CUR404&&pc&&pc.x);
  if(x)return usersOf322(x).some(l=>!open176(l)&&past404(l))?COPY404.headLab:COPY404.headOffer;
  return c.l&&past404(c.l)?COPY404.headLab:COPY404.headOffer}
 const l=c.kind=="unit"?(c.u&&c.u.ls||[]).find(x=>!open176(x)):c.l;
 return l&&!open176(l)&&mine404(l)&&past404(l)?COPY404.headLesson:COPY404.headOffer}catch(e){return COPY404.headOffer}}
function ctx404(fn,c){return function(){const keep=HEAD404;HEAD404=c(arguments);try{return fn.apply(this,arguments)}finally{HEAD404=keep}}}
try{startId=ctx404(startId,a=>({kind:"lesson",l:LS.find(x=>x.id==a[0])}))}catch(e){}
try{labOpen=ctx404(labOpen,a=>({kind:"lab",l:LS.find(x=>x.id==a[0])}))}catch(e){}
try{labX39=ctx404(labX39,a=>({kind:"lab",x:a[0]}))}catch(e){}
try{toutGo179=ctx404(toutGo179,a=>({kind:"unit",u:typeof UNITS!="undefined"?UNITS[a[0]]:null}))}catch(e){}
try{startReview=ctx404(startReview,a=>({kind:"unit",u:typeof NODES!="undefined"&&NODES[a[0]]?NODES[a[0]].u:null}))}catch(e){}

/* the locked lesson sheet's button */
try{const _lk404c=lkL303;lkL303=function(){const r=_lk404c.apply(this,arguments);
 try{if(G404()){const b=[...document.querySelectorAll("#scrim .sheet.lk303 button.btn")].find(e=>e.textContent.trim()=="Unlock with Premium");if(b)b.textContent=COPY404.sheetBtn}}catch(e){}
 return r}}catch(e){}
/* after buying */
try{const _ok404=ok301;ok301=function(){const r=_ok404.apply(this,arguments);
 try{if(!G404())return r;const s=document.querySelector("#scrim .sheet.pwm .pmS");if(!s)return r;const n=(typeof pwN271=="function"&&pwN271())||"";
  const h=s.querySelector("h2"),p=s.querySelector("p"),b=document.getElementById("pm301ok");
  if(h)h.textContent=COPY404.okHead;if(p)p.textContent=n?COPY404.okBody.replace("{n}",n):"Every course is open now";if(b)b.textContent=COPY404.okBtn}catch(e){}
 try{abMark404("wel404","paid")}catch(e){}   /* section 8: the welcome test's paying outcome (records only for an arm that was really assigned) */
 return r}}catch(e){}

/* first run: v391's pages are drawn by BUILD302[page]() at paint time, so the swap is read at draw time too */
try{Object.keys(COPY404.first).concat(["who","name"]).filter((k,i,a)=>a.indexOf(k)==i).forEach(k=>{const f=BUILD302[k];if(typeof f!="function")return;
 BUILD302[k]=function(){let h=f.apply(this,arguments);try{if(!G404())return h;
  (COPY404.first[k]||[]).forEach(([a,b])=>{h=h.split(a).join(b)});
  if(k=="who")Object.keys(COPY404.goals).forEach(a=>{h=h.split(`<span>${a}</span>`).join(`<span>${COPY404.goals[a]}</span>`)});
  if(k=="name")h=h.replace(/<h1>That was one model\. There are (\d+) more\.<\/h1>/,(m,n)=>`<h1>${COPY404.more.replace("{n}",n)}</h1>`);
  if(k=="remind")h=h.replace(/>Around ([^<]*?), then whenever you usually study\.</,(m,t)=>`>${COPY404.remindSub.replace("{time}",t)}<`);   /* the time stays clock391's live value */
  if(k=="wel")h=wel404(h)}catch(e){}
  return h}})}catch(e){}
/* the owner's replay report lists the goal rows as shown */
try{const _co404=collect391;collect391=function(){const o=_co404.apply(this,arguments);
 try{if(G404()&&o){const g=s=>Object.keys(COPY404.goals).reduce((t,a)=>t.split(a).join(COPY404.goals[a]),String(s));
  o.goals=(o.goals||[]).map(g);o.sug=(o.sug||[]).map(([n,w])=>[n,g(w)])}}catch(e){}return o}}catch(e){}
/* tour stops */
function tour404(s){try{if(!s||!G404())return s;const T=COPY404.tour,o=Object.assign({},s);
 const v=x=>{const y=T[x];return typeof y=="function"?y():y};
 if(typeof o.t=="string"&&T[o.t])o.t=v(o.t);if(typeof o.p=="string"&&T[o.p])o.p=v(o.p);return o}catch(e){return s}}
try{const _ts404=tStop391;tStop391=function(s){return _ts404.call(this,tour404(s))}}catch(e){}
try{const _tt404=tTap391;tTap391=function(s){return _tt404.call(this,tour404(s))}}catch(e){}

/* ---------- 8. captions, reminder headings, the text experiments (2026-12-25, later; Tol Beta + owners, G404 at draw) ----------
   Notes: docs/REFERENCE.md "Text experiments (b404)".
   A. One-line captions. Seth: "They don't need that long of a sentence to get that little amount of info. Either give them
      more info ... or something like that." Tour stops: COPY404.tour (above). Sheets and sub-lines: CAP404, one old → new
      map, applied right after the one function that draws each line (never a document-wide walk): fbWhere (flag sheets),
      practice (its sub-line), quit (the sheet), who338Sheet (friends), settings (Move progress), svDraw (the solver's hint),
      upd301 (the price line). A line not in the map is left as it is.
   B. Reminder prompt headings (v384's sheet, iPhone app): the five stay (Seth: "Keep them for now", revisit 2026-12-29) and
      RPH404 adds four; each has a stable id. Order: the device's own start offset in v384's key (tol_remprompt384.h404); a
      device that already saw prompts goes on with the heading after the last one it saw. Per heading id, st.abo.rp404 =
      {id: [shown, yes, notnow]}; yes = reminders really came on after "Turn on reminders" on that sheet (within 30 min);
      notnow = the Not now button or the sheet dragged away (v384 counts both as a Not now).
   C. Welcome line test, the real first run of a new install only (never the Settings replay, never "Welcome back"): three
      arms, equal chance, picked once. st.abo.wel404 = first times of seen / past (left the welcome page) / done (the first
      run saved) / paid (bought Premium).
   D. ab404(name, arms) / abMark404(name, key). In st (so the progress doc carries them; no rules change):
      st.ab[name] = {v, at, b}, st.abo[name] = {...}. mergeP28 keeps the ab entry with the earliest `at` and merges abo key by
      key (earliest time, highest count), for everyone, touching nothing else. Owner override: localStorage tol_ab_<name>
      forces an arm and records nothing.
   E. Settings → Developer (owners): Lab drawing (tol_k3x), Welcome test, Reminder heading. */
const AB_ARMS404={wel404:["see","play","picture"]};
const WEL404={see:"Engineering is hard until you can see it",play:"Engineering is hard until you can play with it",picture:"See what you’ve been trying to picture"};
/* reminder prompt headings: [id, text]; the first five are RP384.HEADS by position. off = shown nowhere (kept for the record) */
const RPH404=[["hard",0],["enough",1],["formulas",2],["oneless",3],["nudge",4],
 ["want","Want a reminder to study?"],["oneday","One reminder a day, around {time}",1],["iflike","We can remind you once a day if you like"],["meta","This is where we ask about notifications"]];
/* one old → new map for sheets and sub-lines (exact text) */
const CAP404={
 "About the Learn screen, or the app as a whole.":"About the Learn screen or the whole app",
 "About the current screen, or the app as a whole.":"About this screen or the whole app",
 "About the Settings screen, or the app as a whole.":"About Settings or the whole app",
 "Questions you miss come back here until you get them right.":"Missed questions stay until you get them right",
 "Your XP, streak and finished lessons, on another phone or browser.":"Take your XP, streak and lessons to another phone or browser",
 "Your answers in this lesson won’t be saved.":"You’ll lose this lesson’s answers",
 "Your answers in this session won’t be saved.":"You’ll lose this session’s answers",
 "Leave one variable empty.":"Leave one variable empty",
 "Prices load from the App Store when you’re online.":"Prices load when you’re online"};
/* a one-sentence line not in the map loses only its full stop (the question flag line, the friends line) */
const cap404=t=>{const s=String(t==null?"":t);if(CAP404[s])return CAP404[s];return s};
const stop404=t=>{const s=String(t==null?"":t);return /^[^.?!]+\.$/.test(s.replace(/“[^”]*”/g,"“”"))?s.slice(0,-1):s};
function capEl404(el,fn){try{if(!el)return;const a=el.textContent,b=(fn||cap404)(a);if(b!==a)el.textContent=b}catch(e){}}

/* the live counts the captions use */
function labN404(){try{return labs391()+1}catch(e){return ""}}   /* labs391 counts the lessons' distinct models minus "that one" */
function labC404(){try{return new Set(LS.filter(l=>lessonDemo(l)).map(l=>l.sub)).size||""}catch(e){return ""}}   /* courses with at least one lab (the Lab picker's course rows) */
function eqN404(){try{const B=typeof EQB!="undefined"?EQB:{},LB=typeof LB30!="undefined"?LB30:{},BO=typeof BANK_OF!="undefined"?BANK_OF:{},f=new Set();
 LS.forEach(l=>{new Set([...(LB[l.id]||[]),...(l.eqs||BO[l.br]||[])]).forEach(k=>{const g=B[k];if(g)(g.e||[]).forEach(e=>f.add(String(e[1])))})});
 return f.size}catch(e){return ""}}   /* distinct formulas in the equation groups a lesson points at (calc/eqtab.js topicsOf, minus its "Other" groups) */

/* ---- D. the experiment store ---- */
const abForce404=n=>{try{return localStorage.getItem("tol_ab_"+n)||""}catch(e){return ""}};
function ab404(name,arms){try{const f=abForce404(name);if(f&&arms.includes(f))return f;
 st.ab=st.ab&&typeof st.ab=="object"?st.ab:{};const e=st.ab[name];if(e&&arms.includes(e.v))return e.v;
 const v=arms[Math.floor(Math.random()*arms.length)%arms.length];st.ab[name]={v,at:Date.now(),b:FB.ver||"b404"};save();return v}catch(e){return arms[0]}}
function abOn404(name){try{return !abForce404(name)&&!!(st.ab&&st.ab[name]&&st.ab[name].v)}catch(e){return false}}
function abMark404(name,key){try{if(!abOn404(name))return;st.abo=st.abo&&typeof st.abo=="object"?st.abo:{};const o=st.abo[name]=st.abo[name]||{};
 if(!(o[key]>0)){o[key]=Date.now();save();if(AB_EV404[key])abEv404(name,st.ab[name].v,AB_EV404[key])}}catch(e){}}
function abCount404(name,id,i){try{if(abForce404(name))return;st.abo=st.abo&&typeof st.abo=="object"?st.abo:{};const o=st.abo[name]=st.abo[name]||{};
 const c=Array.isArray(o[id])?o[id]:[0,0,0];while(c.length<3)c.push(0);const first=!(+c[i]>0);c[i]=(+c[i]||0)+1;o[id]=c;save();
 if(first)abEv404(name,id,["shown","yes","no"][i])}catch(e){}}
/* One lesson-stats record per experiment event (task 4, 2026-12-25), so stats.html can count people who leave during the
   first run (their progress doc may never be found). Through v34's own queue (EV34 / evSave34 / evFlush34: localStorage
   tol_ev while offline, dropped on a permission error) and only fields firestore.rules already allows for ev/{id}:
   {k:"ab", id:<experiment>, t:<arm or heading id>, end:<event>, v, d, ts} + u (added by evFlush34). No rules change.
   Guard: the first time st.abo records that event (welcome: per device, once; prompt: per heading, once), so a device
   writes each event at most once. Owner overrides (tol_ab_<name>) and the Settings replay never get this far.
   The welcome's "past" key is sent as "next"; "paid" writes no record. The flush is retried for 2 minutes, since the first run can come before
   the anonymous sign-in and v34 only flushes 8 s after boot or when the app comes back to the front. */
const AB_EV404={seen:"seen",past:"next",done:"done"};   /* "paid" stays in st.abo only */
function abEv404(name,t,end){try{if(typeof EV34=="undefined"||!EV34||!Array.isArray(EV34.q))return;
 const o={k:"ab",id:String(name).slice(0,120),t:String(t||"").slice(0,120),end:String(end).slice(0,20),v:"b404",ts:Date.now()};
 try{o.d=dayKey()}catch(x){}
 Object.keys(o).forEach(x=>{if(o[x]===undefined||o[x]===null||o[x]==="")delete o[x]});
 EV34.q.push(o);evSave34();evFlush34();
 let n=0;const iv=setInterval(()=>{n++;try{if(!EV34.q.length||n>24){clearInterval(iv);return}evFlush34()}catch(e){clearInterval(iv)}},5000)}catch(e){}}
/* sync: an arm never flips (earliest `at` wins), a time is the earliest, a count the highest. Nothing else is touched. */
function abMerge404(A,B){const a=A&&typeof A=="object"?A:null,b=B&&typeof B=="object"?B:null;if(!a&&!b)return undefined;const m={};
 new Set([...Object.keys(a||{}),...Object.keys(b||{})]).forEach(k=>{const x=a&&a[k],y=b&&b[k],ok=e=>e&&typeof e=="object"&&typeof e.v=="string";
  if(!ok(y))m[k]=x;else if(!ok(x))m[k]=y;else{const tx=+x.at>0?+x.at:Infinity,ty=+y.at>0?+y.at:Infinity;m[k]=ty<tx?y:x}});return m}
function aboMerge404(A,B){const a=A&&typeof A=="object"?A:null,b=B&&typeof B=="object"?B:null;if(!a&&!b)return undefined;const m={};
 new Set([...Object.keys(a||{}),...Object.keys(b||{})]).forEach(n=>{const x=a&&a[n]&&typeof a[n]=="object"?a[n]:{},y=b&&b[n]&&typeof b[n]=="object"?b[n]:{},o={};
  new Set([...Object.keys(x),...Object.keys(y)]).forEach(k=>{const p=x[k],q=y[k];
   if(Array.isArray(p)||Array.isArray(q)){const P=Array.isArray(p)?p:[],Q=Array.isArray(q)?q:[];o[k]=Array.from({length:Math.max(P.length,Q.length)},(_,i)=>Math.max(+P[i]||0,+Q[i]||0))}
   else if(typeof p=="number"&&typeof q=="number")o[k]=p>0&&q>0?Math.min(p,q):Math.max(p,q);
   else o[k]=p!==undefined?p:q});
  m[n]=o});return m}
try{const _mp404=mergeP28;mergeP28=function(a,b){const m=_mp404.apply(this,arguments);
 try{if(m&&typeof m=="object"){const x=abMerge404(a&&a.ab,b&&b.ab),y=aboMerge404(a&&a.abo,b&&b.abo);if(x)m.ab=x;if(y)m.abo=y}}catch(e){}return m}}catch(e){}

/* ---- C. the welcome line ---- */
function real404(){try{return !R391.on&&!FR302.replay}catch(e){return false}}
function wel404(h){try{if(!G404()||!real404()||st.fr302||!fresh176())return h;
 const old="<h1>"+WEL404.see+"</h1>";if(h.indexOf(old)<0)return h;   /* "Welcome back" (picks in the Keychain) is not in the test */
 const v=ab404("wel404",AB_ARMS404.wel404);return h.split(old).join("<h1>"+E404(WEL404[v]||WEL404.see)+"</h1>")}catch(e){return h}}
try{const _go404=FR302.go;FR302.go=function(i){const r=_go404.apply(this,arguments);
 try{if(real404()&&abOn404("wel404")&&Array.isArray(FR302.pages)){const p=FR302.pages[FR302.i];if(p=="wel")abMark404("wel404","seen");else if(FR302.i>0)abMark404("wel404","past")}}catch(e){}
 return r}}catch(e){}
try{const _fi404=FR302.finish;FR302.finish=function(){const real=real404();const r=_fi404.apply(this,arguments);
 try{if(real&&st.fr302)abMark404("wel404","done")}catch(e){}return r}}catch(e){}

/* ---- B. the reminder prompt's headings ---- */
const RPK404="tol_remprompt384";
function rpList404(all){const H=(window.RP384&&RP384.HEADS)||[],t=(()=>{try{return window.clock384(window.remTime384())}catch(e){return "7 pm"}})();
 return RPH404.filter(e=>all||!e[2]).map(([id,x])=>({id,t:typeof x=="number"?H[x]:String(x).replace("{time}",t)})).filter(e=>e.t)}
let RPCUR404=null;
function rpPick404(){const L=rpList404(false);if(!L.length)return null;
 const f=abForce404("rp404");if(f){const e=rpList404(true).find(x=>x.id==f);if(e)return Object.assign({forced:1},e)}
 let s={};try{s=JSON.parse(localStorage.getItem(RPK404)||"{}")||{}}catch(e){}
 if(!(s.h404>=0)){const before=(+s.shown||1)-1;   /* prompts shown before this one (v384's show() has counted this one) */
  s.h404=before>0?((before-1)%5)+1:Math.floor(Math.random()*L.length)}
 const i=s.h404%L.length,e=L[i];s.h404=i+1;try{localStorage.setItem(RPK404,JSON.stringify(s))}catch(x){}return e}
try{const _sh404=sheet;sheet=function(h){try{if(typeof h=="string"&&h.indexOf('class="rp384"')>=0&&G404()){const e=rpPick404();
  if(e){h=h.replace(/(<h2 class="sht">)[^<]*(<\/h2>)/,`$1${E404(e.t)}$2`).replace('class="rp384"',`class="rp384" data-h404="${e.id}"`);RPCUR404={id:e.id,forced:!!e.forced,done:0};
   if(!e.forced)abCount404("rp404",e.id,0)}}else if(typeof h=="string"&&h.indexOf('class="rp384"')<0)RPCUR404=null}catch(x){}
 return _sh404.apply(this,arguments)}}catch(e){}
const rpDone404=k=>{const c=RPCUR404;if(!c||c.done||c.forced)return;c.done=1;if(k=="no")abCount404("rp404",c.id,2);
 else{let n=0;const iv=setInterval(()=>{n++;try{if(st.rem&&st.rem.on){clearInterval(iv);abCount404("rp404",c.id,1)}else if(n>=1800)clearInterval(iv)}catch(e){clearInterval(iv)}},1000)}};
try{if(typeof window.rp384Yes=="function"){const _y404=window.rp384Yes;window.rp384Yes=function(){try{if(document.querySelector("#scrim .rp384[data-h404]"))rpDone404("yes")}catch(e){}return _y404.apply(this,arguments)}}}catch(e){}
try{if(typeof window.rp384No=="function"){const _n404=window.rp384No;window.rp384No=function(){try{if(document.querySelector("#scrim .rp384[data-h404]"))rpDone404("no")}catch(e){}return _n404.apply(this,arguments)}}}catch(e){}
try{const _cs404=closeSheet;closeSheet=function(now){try{if(!now&&document.querySelector("#scrim .rp384[data-h404]"))rpDone404("no")}catch(e){}return _cs404.apply(this,arguments)}}catch(e){}

/* ---- F. the daily reminder's words (Seth's picks in chat, 2026-12-25), behind the gate ----
   v384's words384 calls its own lines384, which reads the exported RP384SAY and HOOK384 objects at every call; so both
   are patched in place and each patched slot reads G404() when the words are written (gate off: v384's text, unchanged).
   Every group: course "I saved your spot in {course}"; back (3+ days away) "Still want to finish {unit or course}?";
   one lesson left "Got time for the last {unit} lesson?"; the short lines (no names) "Got five minutes for a lesson?",
   "Your streak asked me to check on you" and "This is the only reminder you’ll get today". Kept: the student's
   "{course} has been waiting {n} days…" (back2), the engineer's "{unit}, one lesson to go…" (unit1b), two-lessons-left.
   Dropped: the percent line ("Drop the progress line"): pct returns an em dash, which v384's own PUNCT filter removes.
   Streak line: reminders go out only on days without practice (1, 2, 3, 5 after the last one), so it is offered only
   for the day-1 reminder, with a streak of 2+ when scheduled. To know which reminder is being worded, the list handed
   to LocalNotifications.schedule (and to rpFix384) is noted first; words384 words the items in date order and gives
   each a new `extra`, so the earliest daily item still holding its first `extra` is the one being worded now.
   Lesson lines (Seth's, one per lesson, LL404 below, written by tools/topiclines.py): when the next lesson has one, it
   is the body in the hook slot (weight 1.25, and v384's once-in-30-days rule for hooks), and that lesson's topic
   template is not offered; with the gate on the nine HOOK384 lines are retired. Lessons without a line keep the topic
   templates. Weights are v384's. */
/* LESSONLINES404 BEGIN: written by tools/topiclines.py, do not edit by hand */
const LL404={ "adc-architectures":"ADC types are up next, and one of them plays a higher or lower guessing game",
 "adc-driving":"Driving an ADC input is up next, and it works like a water tower that covers sudden gulps",
 "adc-enob":"Effective bits are up next, and a scale whose last digit flickers has fewer than it shows",
 "adc-quantization":"Quantization noise is up next, and it puts a number on rounding to the nearest mark",
 "adc-sampling":"Aliasing is up next, and it’s why car wheels on video sometimes seem to spin backwards",
 "adc-what":"ADCs are up next, and they work like a ruler that only reads to the nearest mark",
 "aero-aerodynamics-1":"Airflow is up next, and you feel its pressure on a hand held out of a car window",
 "aero-aerodynamics-2":"Coefficients are up next, and they put a number on what tilting your hand in the wind does",
 "aero-aerodynamics-3":"Stall in turns is up next, and the press into your seat in a turn is more load on the wing",
 "aero-aerodynamics-4":"Minimum drag is up next, and it’s why flying too slow adds drag just like flying too fast",
 "aero-aerodynamics-5":"Shock waves are up next, and they work like the V-shaped wake behind a fast boat",
 "aero1":"The four forces are up next, and level flight works like two tugs of war ending in a tie",
 "basics-force-1":"Mass and weight are up next, and they’re why a wrench weighs a sixth as much on the Moon",
 "basics-force-2":"Pressure is up next, and snowshoes and thumbtacks turn out to be one idea, run both ways",
 "basics-force-3":"Work and energy are up next, and lifting a box takes its weight times the height",
 "basics-force-4":"Power is up next, and it explains why running up the stairs is harder than walking up",
 "basics-how-1":"Torque is up next, and you already use it when a longer wrench frees a stuck nut",
 "basics-how-2":"Pulleys and gears are up next, and they work like a ramp, less push over a longer path",
 "basics-how-3":"Material words are up next, and you’ve seen brittle every time a dropped plate shatters",
 "basics-how-4":"Drawing words are up next, and they turn a ruler reading into a pass or fail for the part",
 "basics-units-1":"SI prefixes are up next, and you already use them every time you read mm on a ruler",
 "basics-units-2":"Significant figures are up next, and they’re the digits a ruler can honestly back up",
 "basics-units-3":"Rates are up next, and you already read one every time you glance at a speedometer",
 "basics-units-4":"Reading a graph is up next, and its slope turns out to be a rate, like metres per second",
 "cad-modeling-1":"Sketch constraints are up next, and they pin down shapes you can drag freely on a slide",
 "cad-modeling-2":"Features are up next, and they work like recipe steps that each build on the last",
 "cad-modeling-3":"Assembly mates are up next, and they’re how a hinge leaves a door just one way to move",
 "cad-modeling-4":"Robust models are up next, and they work like a spreadsheet where one edit updates it all",
 "calc1-functions-1":"Functions are up next, and they work like a vending machine, one button for one snack",
 "calc1-limits-1":"Composition is up next, and you already use it when you apply a discount and then add tax",
 "calc1-limits-2":"Limits are up next, and they handle the divide by zero spot your domain rules left out",
 "calc1-limits-3":"One-sided limits are up next, and they work like a curb, a different height from each side",
 "calc1-limits-4":"The squeeze theorem is up next, and a sandwich filling has to go where both slices go",
 "calc2-integration-1":"Integration by parts is up next, and it turns out to be the product rule run backwards",
 "calc2-integration-2":"Trig powers are up next, and they’re another way to break up a product inside an integral",
 "calc2-integration-3":"Trig substitution is up next, and it’s just Pythagoras used to clear a square root",
 "calc2-integration-4":"Partial fractions are up next, and they’re fraction addition run in reverse",
 "calc3-geometry-1":"Vector norms are up next, and they’re the straight-line distance you take across a park",
 "calc3-geometry-2":"Dot products are up next, and they tell how much of a slanted pull drags a sled forward",
 "calc3-geometry-3":"Planes in space are up next, and a pencil standing straight up on a desk shows its tilt",
 "calc3-geometry-4":"Curvature is up next, and you feel it in a car rounding a bend at steady speed",
 "cam-feeds-1":"Spindle speed is up next, and it works like a bigger bike wheel needing fewer turns",
 "cam-feeds-2":"Chip load is up next, and you feel it when a drill bit pressed too lightly just gets hot",
 "cam-feeds-3":"Removal rate is up next, and it explains why a drill stalls when you lean on a big bit",
 "cam-feeds-4":"Stickout is up next, and it’s like a ruler that bends more the farther it hangs off a desk",
 "case-load-cell":"The jittery scale case is up next, and it’s a scale that only shows about twelve weights",
 "case-logger":"The logger case is up next, and you’ve seen it when a sink fills faster than it drains",
 "civil-struct-1":"Load paths are up next, and they’re the route your weight takes from the floor to the soil",
 "civil-struct-2":"Trusses are up next, and they work like the diagonal brace that keeps a gate square",
 "civil-struct-3":"Column buckling is up next, and you’ve seen a straw bow sideways when you push its ends",
 "civil-struct-4":"Load factors are up next, and they trust a floor’s own weight more than the crowd on it",
 "code-python-1":"Python arithmetic is up next, and it works like a calculator that lets you name numbers",
 "code-python-2":"Lists and loops are up next, and they’re how you’d total a shopping list item by item",
 "code-python-3":"References are up next, and they turn out to act like a shared doc that anyone can edit",
 "code-python-4":"NumPy arrays are up next, and they do the work of your list loops in one fast call",
 "cond-4-20":"Current loops are up next, and you already know them from a hose, same flow at both ends",
 "cond-amplify":"Choosing gain is up next, and it’s like zooming a photo until the subject fills the frame",
 "cond-bridge":"Strain gauge bridges are up next, and they work like pressing tare on a kitchen scale",
 "cond-grounding":"Ground loops are up next, and they explain the hum from speakers on a charging laptop",
 "cs-data-structures-1":"Linked lists are up next, and they work like a treasure hunt where each clue leads on",
 "cs-data-structures-2":"Stacks and queues are up next, and they’re a stack of plates and the line at a checkout",
 "cs-data-structures-3":"Hash tables are up next, and they sort keys like mail into slots, where two can share one",
 "cs-data-structures-4":"Search trees are up next, and they let you add items and still halve the search each step",
 "cs1":"Big-O is up next, and binary search works like a guessing game that halves each time",
 "cs2":"Bits and overflow are up next, and an odometer rolling back to zero is overflow",
 "ctrl-feedback-1":"Feedback control is up next, and it’s how cruise control holds your speed up a hill",
 "ctrl-feedback-2":"First-order response is up next, and you’ve felt it as a heater warms fast then levels off",
 "ctrl-feedback-3":"Proportional control is up next, and it works like steering harder the more you drift",
 "ctrl-feedback-4":"Damping is up next, and it’s why a car with worn shocks keeps bouncing after a bump",
 "daq-chain":"The measurement chain is up next, and it’s how a digital scale turns weight into a number",
 "data-sample-rate":"Sample rate is up next, and it works like the frame rate of a video, picked for a sensor",
 "design-proc-1":"The decision matrix is up next, and it’s a pros and cons list with weights added",
 "design-proc-2":"FMEA is up next, and it scores each failure the way the decision matrix scored each idea",
 "design-proc-3":"Root cause is up next, and it’s why a new fuse won’t stop a lamp that keeps blowing them",
 "design-proc-4":"Verification is up next, and you already do it when you flip a bottle to check for leaks",
 "diffeq-first-order-1":"Initial conditions are up next, and they’re the start point a car’s speed can’t give you",
 "diffeq-first-order-2":"Logistic growth is up next, and you’ve seen it in a rumour that spreads fast, then stalls",
 "diffeq-first-order-3":"Integrating factors are up next, and they work like clearing fractions with one multiplier",
 "diffeq-first-order-4":"Substitutions are up next, and they make some equations the linear kind you just solved",
 "elec-power-1":"Battery ratings are up next, and the 1.5 V on an AA is only one of three numbers",
 "elec-power-2":"Runtime is up next, and you see it when a game drains your phone faster than texting",
 "elec-power-3":"Series packs are up next, and you already build one when you stack cells in a flashlight",
 "elec-power-4":"Battery protection is up next, and a fuse works like the breaker that trips in your home",
 "gdt-read-1":"Drawing views are up next, and you already see a top view looking down at your phone",
 "gdt-read-2":"Section views are up next, and they’re the drawing version of an apple sliced in half",
 "gdt-read-3":"Tolerances are up next, and they work like a recipe that says bake for 25 to 30 minutes",
 "gdt-read-4":"Hole callouts are up next, and they name the cone a flat head screw sits in on a drawing",
 "linalg-matrices-1":"Matrix maps are up next, and each row works like a receipt adding up price times quantity",
 "linalg-matrices-2":"Elimination is up next, and it’s just the school trick of adding equations, done on rows",
 "linalg-matrices-3":"Free variables are up next, and they explain why a receipt total can’t fix two prices",
 "linalg-matrices-4":"Matrix products are up next, and they work like socks then shoes, where the order matters",
 "mat-basics-1":"Stiffness is up next, and you’ve seen it when a plastic ruler sags more than a steel one",
 "mat-basics-2":"Yield strength is up next, and it’s the point where a bent paperclip stays bent",
 "mat-basics-3":"Material choice is up next, and it turns out steel and aluminium tie on stiffness per kilo",
 "mat-basics-4":"Fatigue is up next, and it’s how many small loads crack a part that never bent for good",
 "math-found-1":"Unit conversions are up next, and you already do them when you turn 90 minutes into hours",
 "math-found-2":"Dimensional analysis is up next, and it turns out units alone can catch a bad formula",
 "math-found-3":"Vector components are up next, and they split a tug on a wagon handle into forward and up",
 "math-found-4":"The cross product is up next, and it’s why pushing a door toward its hinges won’t swing it",
 "mech-gear-1":"Spur gears are up next, and they work like two wheels rolling together, with teeth added",
 "mech-gear-1b":"Tooth shape is up next, and each side follows the end of a string unwound from a spool",
 "mech-gear-2":"Gear ratio is up next, and you feel it when a low bike gear trades speed for torque",
 "mech-gear-3":"Helical gears are up next, and their teeth meet bit by bit like a pair of scissors closing",
 "mech-gear-4":"Other gears are up next, and in a car they steer the wheels and turn the drive 90 degrees",
 "mfg-injection-molding-1":"Injection molding is up next, and it works like an ice cube tray filled with hot plastic",
 "mfg-injection-molding-2":"Wall thickness is up next, and it explains why a thick brownie stays hot in the middle",
 "mfg-injection-molding-3":"Clamp force is up next, and it’s the same job as the lock on a pressure cooker lid",
 "mfg-injection-molding-4":"Molding defects are up next, and every dent and thin fin on a plastic toy has a cause",
 "ml-learning-1":"Fitting a line is up next, and you already did it drawing a line of best fit in a lab",
 "ml-learning-2":"Gradient descent is up next, and it’s how you’d walk to a valley floor in thick fog",
 "ml-learning-3":"Overfitting is up next, and it works like memorizing practice answers and failing the exam",
 "ml-learning-4":"Precision and recall are up next, and they score a smoke alarm on false alarms and misses",
 "mo-ax-1":"Hooke’s law is up next, and a steel bar turns out to stretch like a very stiff spring",
 "mo-ax-2":"Axial deformation is up next, and it shows why long cables stretch more than short ones",
 "mo-ax-3":"Indeterminate bars are up next, and they’re the puzzle of what each table leg carries",
 "mo-ax-4":"Thermal stress is up next, and it turns out to be what the gaps at a bridge’s ends prevent",
 "numm-opt-1":"Backtracking is up next, and it’s cutting your step on a foggy hill until it drops enough",
 "numm-opt-2":"Descent methods are up next, and they turn out to be three ways down the same foggy hill",
 "numm-opt-3":"KKT conditions are up next, and they tell you when the best spot on a hill is at a fence",
 "numm-opt-4":"Penalties are up next, and they’re a speeding fine that grows the further over you go",
 "p1-vec-1":"Significant figures are up next, and you use them reading a ruler to the nearest mark",
 "p1-vec-2":"Unit checks are up next, and units cancel in a formula just as they did in conversions",
 "p1-vec-3":"Vectors are up next, and you already use one when you tell someone which way the café is",
 "p1-vec-4":"Adding vectors is up next, and it shows why 3 east and 4 north leave you 5 blocks away",
 "review-types":"Design reviews are up next, and they catch problems before you need a rev B",
 "st-fm-1":"Force vectors are up next, and they’re why two ropes at an angle pull less than their sum",
 "st-fm-2":"Moments are up next, and you use one every time you push on the far end of a wrench",
 "st-fm-3":"Couples are up next, and they’re two hands turning a steering wheel without shoving it",
 "st-fm-4":"Equivalent systems are up next, and they turn kids on a seesaw into one push at one spot",
 "translated-jobs":"Engineering jobs are up next, and they split up the work of building a phone",
 "translated-words":"Engineering slang is up next, and you already know a rev from app version numbers",
 "vocab1":"Parts and forces are up next, and torque is the turning push you already give a wrench",
 "vocab2":"Fits are up next, and you already feel one when a lid slides on loose or presses on tight",
 "vocab3":"Backlash is up next, and it turns out to be clearance again, this time between gear teeth",
 "vocab4":"Poka-yoke is up next, and you already use it when a plug only goes in one way"};
/* LESSONLINES404 END */
let LIST404=null;const ORIG404=new WeakMap();
function rpArm404(l){try{if(Array.isArray(l)){LIST404=l;l.forEach(x=>{if(x&&typeof x=="object")ORIG404.set(x,x.extra)})}}catch(e){}}
/* days after the last practice of the reminder being worded now, or null when no list is being worded */
function rpDay404(){try{if(typeof SAY404.day=="number")return SAY404.day;const L=LIST404;if(!L)return null;
 const c=L.filter(x=>x&&x.id>=7001&&x.id<=7006&&x.schedule&&ORIG404.has(x)&&x.extra===ORIG404.get(x)).sort((p,q)=>new Date(p.schedule.at)-new Date(q.schedule.at))[0];
 const last=new Date(st.last||NaN);if(!c||isNaN(last))return null;
 return Math.round((new Date(c.schedule.at).setHours(0,0,0,0)-new Date(last).setHours(0,0,0,0))/864e5)}catch(e){return null}}
function llNext404(sub){try{const f=window.rpFacts384&&rpFacts384();return f&&f.lesson&&(!sub||f.sub==sub)&&nextOk404()&&LL404[f.lesson]||""}catch(e){return ""}}
const SAY404={day:null,short:()=>{const a=[];try{if(rpDay404()===1&&(+streakNow()||0)>=2)a.push("Your streak asked me to check on you")}catch(e){}   /* first: v384 breaks ties by order, and it can only be said on day 1 */
  a.push("Got five minutes for a lesson?");
  a.push("This is the only reminder you’ll get today");return a},
 course:C=>`I saved your spot in ${C}`,back:U=>`Still want to finish ${U}?`,unit1:U=>`Got time for the last ${U} lesson?`,pct:()=>"—"};
try{const S=window.RP384SAY;if(S&&typeof S=="object")Object.keys(S).forEach(g=>{const o=S[g];if(!o||typeof o!="object")return;
 const old={};["short","course","back","unit1","pct","topic"].forEach(k=>old[k]=o[k]);
 Object.defineProperty(o,"short",{configurable:true,enumerable:true,get:()=>{if(!G404())return old.short;hookKeys404();return SAY404.short()},set:v=>{old.short=v}});
 ["course","back","unit1","pct"].forEach(k=>{if(typeof old[k]=="function")o[k]=function(){return (G404()?SAY404[k]:old[k]).apply(this,arguments)}});
 if(typeof old.topic=="function")o.topic=function(){return G404()&&llNext404()?"—":old.topic.apply(this,arguments)}})}catch(e){}
/* HOOK384: the eight originals answer v384's line or (gated) the next lesson's line; every other course gets a hidden
   key that answers only when gated, so Object.values(HOOK384) is unchanged with the gate off */
const HOOKOLD404={};
function hookKeys404(){try{const H=window.HOOK384;if(!H)return;const subs=new Set(Object.keys(HOOKOLD404));try{LS.forEach(l=>subs.add(l.sub))}catch(e){}
 subs.forEach(s=>{const d=Object.getOwnPropertyDescriptor(H,s);if(d&&d.get)return;const had=!!d;if(had)HOOKOLD404[s]=H[s];
  Object.defineProperty(H,s,{configurable:true,enumerable:had,get:()=>G404()?(llNext404(s)||undefined):HOOKOLD404[s]})})}catch(e){}}
try{if(window.HOOK384)Object.keys(HOOK384).forEach(s=>HOOKOLD404[s]=HOOK384[s]);hookKeys404()}catch(e){}
/* note the list being worded: rpFix384 (tests) and LocalNotifications.schedule (the app), on top of v384's wrapper */
try{if(typeof window.rpFix384=="function"){const _fx404=window.rpFix384;window.rpFix384=function(l){rpArm404(l);try{return truth404(()=>_fx404.apply(this,arguments))}finally{LIST404=null}}}}catch(e){}
try{const P=window.Capacitor&&Capacitor.Plugins,d=P&&Object.getOwnPropertyDescriptor(P,"LocalNotifications");if(d&&d.get){let src=null,wr=null;
 Object.defineProperty(P,"LocalNotifications",{configurable:true,enumerable:true,set(v){if(d.set)d.set.call(P,v)},
  get(){const r=d.get.call(P);if(!r)return r;if(src!==r){src=r;wr=new Proxy({},{get(_,k){const v=r[k];
   if(k==="schedule"&&typeof v=="function")return function(o){rpArm404(o&&o.notifications);try{return truth404(()=>v.apply(r,arguments))}finally{LIST404=null}};
   return typeof v=="function"?v.bind(r):v}})}return wr}})}}catch(e){}
/* ---- G. reminders say only true things (for everyone, gate or not; 2026-12-25) ----
   v384's facts384 picks "the next lesson" as the open, unfinished lesson with the LOWEST LEVEL anywhere in the course
   (v228's nextLesson rule), not the next one on the path. A learner who finished unit 1's level-0 and level-1 lessons was
   named a unit-2 lesson in the title and topic, and told "Two lessons and Rigid-body equilibrium is done" while the Learn
   screen's next was unit 1's "Equivalent force–couple systems". Its count (unfinished lessons in that unit) also took in
   lessons a free user can't open. Fix, without touching v384: while a reminder list is worded (rpFix384, the
   LocalNotifications.schedule hand-off) and in rpFacts384, facts384 sees as open only each course's next lesson on the
   path (path25 order: unfinished and open), so facts384 names the lesson the Learn screen shows next. Lines that read as a
   promise are eligible only when this user may open what they promise (open176): the topic line and the lesson line need
   the next lesson open to them; the unit lines (unit1, unit1b, unit2) need every unfinished lesson of that unit open to
   them (the count is then the true number left). Otherwise they return the em dash v384's PUNCT filter removes. The
   course and short lines stay, so a free learner whose next lesson is Premium still gets a true reminder. */
let TRUTH404=0;
function truth404(fn){if(TRUTH404)return fn();const keep=[];
 try{const op=l=>{try{return typeof open176!="function"||open176(l)}catch(e){return true}};
  /* isOpen is a const (index.html: every l.req done), so for the length of this call each unfinished lesson other than
     its course's path-next one gets itself as its only prerequisite, which isOpen reads as not open. Put back after. */
  const ok=new Set();(typeof SUB!="undefined"?SUB:[]).forEach(s=>{try{const h=path25(s.id).find(o=>!isDone(o.l)&&isOpen(o.l));if(h)ok.add(h.l)}catch(e){}});
  LS.forEach(l=>{if(!ok.has(l)&&!isDone(l)){keep.push([l,l.req]);l.req=[l.id]}})}catch(e){}
 TRUTH404=1;try{return fn()}finally{TRUTH404=0;keep.forEach(([l,r])=>{l.req=r})}}
try{if(typeof window.rpFacts384=="function"){const _rf404=window.rpFacts384;window.rpFacts384=function(){return truth404(()=>_rf404.apply(this,arguments))}}}catch(e){}
const op404=l=>{try{return typeof open176!="function"||open176(l)}catch(e){return true}};
function nextOk404(){try{if(SAY404.lint)return true;const f=rpFacts384(),l=f&&f.lesson&&LS.find(x=>x.id==f.lesson);return !!l&&op404(l)}catch(e){return false}}
function unitTrue404(k){try{if(SAY404.lint)return true;const f=rpFacts384();const l=f&&f.lesson&&LS.find(x=>x.id==f.lesson);if(!l)return false;
 let u=null;tree(l.sub).forEach(s=>s.units.forEach(x=>{if(x.ls.includes(l))u=x}));if(!u)return false;
 const rem=u.ls.filter(x=>!isDone(x)),want=k=="unit2"?2:1;
 return rem.length==want&&rem.every(x=>{try{return typeof open176!="function"||open176(x)}catch(e){return true}})}catch(e){return false}}
/* with the gate on, a one-sentence body carries no full stop (v384's "Two lessons and {unit} is done.") */
const oneStop404=s=>typeof s=="string"&&/^[^.?!]+\.$/.test(s)?s.slice(0,-1):s;
try{const S=window.RP384SAY;if(S&&typeof S=="object")Object.keys(S).forEach(g=>{const o=S[g];if(!o||typeof o!="object")return;
 Object.keys(o).forEach(k=>{const fn=o[k];if(typeof fn!="function")return;
  o[k]=function(){if(/^unit/.test(k)&&!unitTrue404(k)||k=="topic"&&!nextOk404())return "—";const r=fn.apply(this,arguments);return G404()?oneStop404(r):r}})})}catch(e){}

/* ---- A. sheets and sub-lines ---- */
try{const _fw404=fbWhere;fbWhere=function(c){const s=_fw404.apply(this,arguments);try{if(!G404())return s;
 if(CAP404[s])return CAP404[s];return stop404(String(s).replace(/, or the app as a whole\.$/," or the whole app"))}catch(e){return s}}}catch(e){}
try{const _pr404=practice;practice=function(){const r=_pr404.apply(this,arguments);try{if(G404())document.querySelectorAll(".pad>p.sub").forEach(p=>capEl404(p))}catch(e){}return r}}catch(e){}
try{const _qu404=quit;quit=function(){const r=_qu404.apply(this,arguments);try{if(G404())document.querySelectorAll("#scrim .sheet .body").forEach(p=>capEl404(p))}catch(e){}return r}}catch(e){}
try{const _wh404=who338Sheet;who338Sheet=function(){const r=_wh404.apply(this,arguments);try{if(G404())document.querySelectorAll("#scrim .sheet > .body, #scrim .sheet .body").forEach(p=>capEl404(p,t=>/friends? ha(s|ve) done this one\.$/.test(t)?t.slice(0,-1):t))}catch(e){}return r}}catch(e){}
try{const _sv404=svDraw;svDraw=function(){const r=_sv404.apply(this,arguments);try{if(G404())document.querySelectorAll(".svmsg").forEach(m=>capEl404(m))}catch(e){}return r}}catch(e){}
try{const _up404b=upd301;upd301=function(){const r=_up404b.apply(this,arguments);try{if(G404())capEl404(document.getElementById("pm301fine"))}catch(e){}return r}}catch(e){}

/* ---- E. Settings → Developer: Lab drawing and the experiments (owners only) ---- */
function k3x404(){try{return localStorage.getItem("tol_k3x")=="0"?"0":"1"}catch(e){return "1"}}
function dev404Set(k,v){try{if(k=="k3x")localStorage.setItem("tol_k3x",v);else{const key="tol_ab_"+k;if(v)localStorage.setItem(key,v);else localStorage.removeItem(key)}}catch(e){}
 try{document.querySelectorAll(`#dev404 [data-k="${k}"] button`).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v==(k=="k3x"?k3x404():abForce404(k)))))}catch(e){}
 try{const s=document.querySelector(`#dev404 [data-k="${k}"]`);if(s&&s.tagName=="SELECT")s.value=abForce404(k)}catch(e){}
 try{const n=document.getElementById("dev404n_"+k);if(n)n.textContent=dev404Note(k)}catch(e){}}
function dev404Note(k){try{if(k=="k3x")return "On this device. A lab you open next uses it";
 const f=abForce404(k);if(f)return "Forced here: "+f+". Nothing is recorded";
 if(k=="wel404"){const e=st.ab&&st.ab.wel404;return e?"Automatic. This device has "+e.v:"Automatic. Picked on a new install's first run"}
 return "Automatic. Next on this device: "+(()=>{try{const s=JSON.parse(localStorage.getItem(RPK404)||"{}"),L=rpList404(false);return s.h404>=0?L[s.h404%L.length].id:"a random start"}catch(e){return "a random start"}})()}catch(e){return ""}}
try{const _set404=settings;settings=function(){const r=_set404.apply(this,arguments);
 try{if(G404()&&view=="settings"){const M=typeof SET269=="object"&&SET269.page?SET269.page("move"):null;if(M)M.querySelectorAll(".sub362").forEach(p=>capEl404(p))}}catch(e){}
 try{if(view!="settings"||typeof own297!="function"||!own297()||document.getElementById("dev404"))return r;
  const seg=(k,opts,now)=>`<div class="anc175" data-k="${k}">${opts.map(([v,t])=>`<button data-v="${E404(v)}" aria-pressed="${v==now}" onclick="dev404Set('${k}',this.dataset.v)">${E404(t)}</button>`).join("")}</div>`;
  const row=(t,k,body)=>`<div class="row" style="display:block"><span><b>${t}</b><small id="dev404n_${k}">${E404(dev404Note(k))}</small></span>${body}</div>`;
  const w=document.createElement("div");
  w.innerHTML=`<div class="group" id="dev404">${row("Lab drawing","k3x",seg("k3x",[["1","New drawing"],["0","Today’s drawing"]],k3x404()))}`+
   row("Welcome test","wel404",seg("wel404",[["","Auto"]].concat(AB_ARMS404.wel404.map(a=>[a,a[0].toUpperCase()+a.slice(1)])),abForce404("wel404")))+
   row("Reminder heading","rp404",`<select class="dev404s" data-k="rp404" aria-label="Reminder heading" onchange="dev404Set('rp404',this.value)">${[["","Automatic"]].concat(rpList404(true).map(e=>[e.id,e.id+": "+e.t])).map(([v,t])=>`<option value="${E404(v)}"${v==abForce404("rp404")?" selected":""}>${E404(t)}</option>`).join("")}</select>`)+`</div>`;
  const g=w.firstElementChild;
  if(window.SET269&&typeof SET269.add=="function")SET269.add("dev",g,{sec:"a"});else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}}catch(e){}
 return r}}catch(e){}

/* ---------- 9. order questions: nothing moves under the finger, and a stray click is not an answer (everyone; bug fix) ----------
   Found by tools/uitour.py (headless Chrome, touch taps, 2026-12-25): drag() places a chip on pointerup and
   renderOrder() rebuilds #ordbox at once. The bank shrinks, so what sat below it (on the web: "Can't solve this? Skip";
   v219 hides it in the app) slid up under the finger, and the tap's click, which the browser sends after pointerup,
   landed on it: the question was skipped and counted as right. Two parts:
   a. The bank's bottom edge stays where it was when the question was first drawn: a min-height on .obank, measured from
      the top of #ordbox, so a filled slot (taller than an empty one) does not push it down either. Measured again when
      the question, the width or the text size changes. Nothing below the bank moves while chips are placed or removed,
      and the page is never taller than when the question opened.
   b. The one click that follows an order chip's pointerup is dropped (capture phase) unless it lands on the chip that was
      pressed. The next pointerdown or 350 ms ends it. Keyboard placing (ordKey25) does not go through drag().
   ORD404.off=true turns both off (tools/tourtruth.py uses it to show the bug; nothing in the app sets it). */
const ORD404={key:null,b0:0,upAt:0,el:null,off:false};
function key404o(){try{const x=SS.qs[SS.i];return [x&&x.key,SS.i,SS.qs.length,innerWidth,getComputedStyle(document.documentElement).fontSize].join("|")}catch(e){return null}}
function hold404o(){try{const ob=document.getElementById("ordbox"),bk=ob&&ob.querySelector(".obank");if(!bk)return;
 bk.style.minHeight="";if(ORD404.off)return;const top=ob.getBoundingClientRect().top,k=key404o();
 if(ORD404.key!==k){ORD404.key=k;ORD404.b0=bk.getBoundingClientRect().bottom-top;return}
 const r=bk.getBoundingClientRect(),need=ORD404.b0-(r.top-top);if(need<=r.height+.5)return;
 const cs=getComputedStyle(bk),pad=cs.boxSizing=="border-box"?0:["paddingTop","paddingBottom","borderTopWidth","borderBottomWidth"].reduce((s,p)=>s+(parseFloat(cs[p])||0),0);
 bk.style.minHeight=Math.max(0,need-pad)+"px"}catch(e){}}
try{const _ro404=renderOrder;renderOrder=function(){const r=_ro404.apply(this,arguments);hold404o();return r}}catch(e){}
try{addEventListener("resize",()=>{try{if(view=="lesson"&&SS&&SS.qs&&SS.qs[SS.i]&&SS.qs[SS.i].t=="order"&&!SS.busy&&document.getElementById("ordbox")){ORD404.key=null;hold404o()}}catch(e){}})}catch(e){}
try{const _dr404=drag;drag=function(e,c){const armed=!ORD404.off&&!(SS&&SS.busy);const r=_dr404.apply(this,arguments);
 try{if(armed){const el=e&&e.currentTarget,done=()=>{removeEventListener("pointerup",up);removeEventListener("pointercancel",done)},
   up=()=>{done();ORD404.upAt=performance.now();ORD404.el=el};addEventListener("pointerup",up);addEventListener("pointercancel",done)}}catch(_){}
 return r}}catch(e){}
try{addEventListener("pointerdown",()=>{ORD404.upAt=0;ORD404.el=null},true);
 addEventListener("click",ev=>{if(!ORD404.upAt)return;const t=performance.now()-ORD404.upAt,el=ORD404.el;ORD404.upAt=0;ORD404.el=null;
  if(ORD404.off||t>350)return;if(el&&el.isConnected&&(el===ev.target||el.contains(ev.target)))return;
  ev.preventDefault();ev.stopImmediatePropagation()},true)}catch(e){}

/* ---------- look ---------- */
try{const s=document.createElement("style");s.id="css404";s.textContent=`
.pvhost404{position:fixed;left:-10000px;top:0;width:358px;visibility:hidden;pointer-events:none;contain:layout paint}
.pv404,.pmband404{position:relative;overflow:hidden;border-radius:14px;background:var(--s1);border:1px solid var(--line);pointer-events:none;user-select:none;-webkit-user-select:none}
.pv404{height:120px;margin:4px 0 14px}
.pv404 .pv404in,.pmband404 .pv404in{position:absolute;inset:0;opacity:0;transition:opacity .18s ease-out}
.pv404.pvon404 .pv404in,.pmband404.pvon404 .pv404in{opacity:1}
.pvd404{position:absolute!important;left:0;top:0;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;transform-origin:0 0;min-height:0!important}
.pvd404 .dsvg{margin:0!important;max-height:none!important}
.pvd404 *{animation:none!important;transition:none!important}
.pv404.pvlk404 .pv404in{filter:saturate(.55) brightness(.62)}
[data-theme=light] .pv404.pvlk404 .pv404in{filter:saturate(.5) opacity(.55)}
.pvtag404{position:absolute;left:10px;bottom:10px;display:flex;align-items:center;gap:6px;padding:5px 10px 5px 8px;border-radius:999px;background:rgba(11,14,19,.82);border:1px solid var(--orange);color:#FFB070;font-size:13px;font-weight:700;line-height:18px}
.pvtag404 .i{width:14px;height:14px;color:var(--orange);flex:none}
[data-theme=light] .pvtag404{background:rgba(255,255,255,.92);color:var(--orangeD)}
@media (prefers-reduced-motion:reduce){.pv404 .pv404in,.pmband404 .pv404in{transition:none}}
.pmA .pmic[hidden]{display:none!important}
.pmA .pmband404{height:94px;width:100%;flex:none;border-radius:16px;margin:0}
.pmA .pmlk404{position:absolute;right:8px;top:8px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:rgba(11,14,19,.8);border:1px solid var(--orange);color:var(--orange)}
.pmA .pmlk404 .i{width:15px;height:15px}
[data-theme=light] .pmA .pmlk404{background:rgba(255,255,255,.92)}
.pmA .pmname404{display:flex;align-items:center;justify-content:center;gap:6px;margin:6px 0 0;font-size:14px;line-height:20px;font-weight:600;color:var(--mu);text-align:center}
.pmA .pmname404 .i{width:14px;height:14px;color:var(--orange);flex:none}
.pmA .pmname404 span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.pmA .hint404{display:block;position:relative;margin:4px auto 0;padding:0 6px;font-size:14px;line-height:20px;font-weight:600;color:var(--blue);text-decoration:underline;text-underline-offset:2px;text-align:center;max-width:100%}
.pmA .hint404::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
/* the last fit step on a short screen: tighter gaps (the band and the icon are already gone) */
.pmA.tt404 .pm-sp{min-height:4px!important}.pmA.tt404 h2{margin-top:4px}.pmA.tt404 .pm-no{min-height:36px}
[data-theme=light] .pmA .hint404{color:#1F5FCC}
.pk404 .pkbar404{display:flex;align-items:center;justify-content:space-between;gap:10px}
.pk404 .pkbar404 .back{margin:0}
.pk404 .pkchip404{display:flex;align-items:center;gap:5px;padding:5px 11px 5px 9px;border-radius:999px;border:1px solid var(--orange);color:#FFB070;font-size:13px;font-weight:700;line-height:18px;white-space:nowrap}
.pk404 .pkchip404 .i{width:14px;height:14px;color:var(--orange)}
[data-theme=light] .pk404 .pkchip404{color:var(--orangeD)}
.pk404 #labd .sls,.pk404 #labd .pills,.pk404 #labd input,.pk404 #labd button,.pk404 #labd [data-lp=controls],.pk404 #labd [data-lp=pills]{opacity:.45;filter:saturate(.4)}
.pk404 #labd,.pk404 .pkn404{pointer-events:none;user-select:none;-webkit-user-select:none}
.pk404 .pkn404{opacity:.55}
html #scrim.sl404{transition:background var(--sp-sheet-t,.28s) ease-out}
@media (prefers-reduced-motion:no-preference){
#scrim.sl404:not(.out353)>.sheet.pwm{animation:pwUp404 var(--sp-sheet-t,.28s) var(--sp-sheet,cubic-bezier(.2,.8,.2,1)) both}
#scrim.sl404.out353>.sheet.pwm{animation:pwDn404 var(--sp-sheet-out-t,.21s) var(--sp-sheet-out,cubic-bezier(.3,.7,.3,1)) forwards}
@keyframes pwUp404{from{transform:translateY(100%)}to{transform:none}}
@keyframes pwDn404{from{transform:none}to{transform:translateY(100%)}}}
#scrim.fd404:not(.out353)>.sheet.pwm{animation:pwFd404 .2s ease-out both}
#scrim.fd404.out353>.sheet.pwm{animation:pwFo404 .18s ease-out forwards}
@keyframes pwFd404{from{opacity:0}to{opacity:1}}
@keyframes pwFo404{to{opacity:0}}
.labrow.r280.lk204.lk404 .labflask{position:relative;opacity:1;background:color-mix(in srgb,var(--uc) 12%,var(--bg));color:color-mix(in srgb,var(--uc) 72%,var(--mu));box-shadow:0 3px 0 color-mix(in srgb,var(--uc) 22%,#05070A),inset 0 0 0 1px color-mix(in srgb,var(--uc) 40%,transparent)}
[data-theme=light] .labrow.r280.lk204.lk404 .labflask{background:color-mix(in srgb,var(--uc) 12%,#fff);color:color-mix(in srgb,var(--uc) 68%,#000);box-shadow:0 3px 0 color-mix(in srgb,var(--uc) 30%,#A9B1BC),inset 0 0 0 1px color-mix(in srgb,var(--uc) 30%,transparent)}
.labrow.lk404 .labgo b{color:var(--tx)}
.labflask .lkb404{position:absolute;right:-4px;bottom:-4px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--bg);border:1.5px solid var(--orange);color:var(--orange)}
.labflask .lkb404 .i{width:12px;height:12px}
.pmA .pm-tab.cp404 .pm-r>span:first-child{line-height:1.15}
.gdemo.gk404{opacity:.6;pointer-events:none}
#dev404 .row{flex-wrap:wrap!important;row-gap:10px}#dev404 .row>.lb362{flex:1 1 0;min-width:0}
#dev404 .row>.anc175,#dev404 .row>.dev404s{flex:1 1 100%;margin-top:0}
#dev404 .dev404s{display:block;width:100%;margin-top:10px;min-height:44px;padding:0 12px;border-radius:12px;border:1px solid var(--line);background:var(--s1);color:var(--tx);font:inherit;font-size:15px}
.gkt404{display:flex;align-items:center;gap:6px;margin:10px 0 6px;font-size:13px;font-weight:700;color:#FFB070}
.gkt404 .i{width:14px;height:14px;color:var(--orange)}
[data-theme=light] .gkt404{color:var(--orangeD)}
`;document.head.appendChild(s)}catch(e){}

/* ---------- build wiring ---------- */
try{NEWS.unshift({d:"2026-12-25",t:["A locked lesson's sheet no longer promises XP you can't earn yet.","On a small phone, Restore purchases, Terms and Privacy are back on the Premium screen when a lab is free in another lesson.","Lab pictures now tell you that you can drag them to turn, and Reset view puts them back.","Turned pictures hold up from more angles: the wall hatching follows the wall and a picture stops turning before it goes edge-on."]})}catch(e){}
try{[
 {b:"b404",k:"pk404",t:"Locked lab: read-only, then Premium",c:"Without Premium (owner access Off): Lab tab, tap a locked lab row. The lab opens with its sliders greyed and a Premium chip; touching them does nothing. After about a second the Premium screen slides up from the bottom, with the lab's picture at the top and its name under the heading. Let me master the others first: it drops away onto the Lab list.",go:["lab",null]},
 {b:"b404",k:"nb404",t:"Locked lab: no way in",c:"While the lab is greyed: tap the sliders, Explain, Play and Open the lesson (nothing happens), double-tap the row, leave the app and come back, rotate. You always end on the Premium screen or the Lab list, never in a working lab. Model sets: a locked one does the same.",go:["lab",null]},
 {b:"b404",k:"ls404",t:"Lesson sheet shows the lab picture",c:"Learn: tap an open lesson that has a lab. The sheet shows the lab's picture (still) above Start lesson. Tap a locked one: the picture is dimmed with Part of Premium on it, no XP promise, See Premium / Not now.",go:["home"]},
 {b:"b404",k:"hs404",t:"Hard stop names the lesson",c:"Locked lesson sheet, See Premium: the Premium screen shows that lesson's picture (on a big phone) and a line with a lock, the lesson and its unit. Let me master the others first: back to the lesson's sheet.",go:["home"]},
 {b:"b404",k:"ft404",t:"Premium screen footer",c:"Tap a lab that is locked here but free under another lesson. The blue line Free in “…”: open it there sits under the heading, and Restore purchases · Terms · Privacy are fully on screen (try a small phone). The fine print is one short line that changes with Yearly and Monthly.",go:["lab",null]},
 {b:"b404",k:"lr404",t:"Lab list: locked rows",c:"Lab tab without Premium: a locked row has the same flask as a free lab with a small lock on it, and its second line still says Premium.",go:["lab",null]},
 {b:"b404",k:"tc404",t:"Drag to turn",c:"Lab tab, Statics, Reactions on a beam. The first time, the picture turns a little once and Drag to turn sits at its bottom edge; the grey corner mark is gone. Drag the picture sideways: the label goes for good and Reset view appears. Tap Reset view: the picture eases back. With Reduce Motion on there is only the label.",go:["lab",null]},
 {b:"b404",k:"ts404",t:"Turned pictures",c:"Lab tab, Statics, Moment on a bracket: drag the picture left and right as far as it goes. The wall stays hatched on the face toward you, and the picture never goes edge-on or leaves its frame. Projectile on level ground does not turn (a flat graph).",go:["lab",null]},
 {b:"b404",k:"fr404",t:"First run: new wording",c:"Open: the whole first run as a new install sees it (saves nothing). Welcome: Engineering is hard until you can see it (no full stop on headings). Then What are you here for? (Student rows: Know why the formulas work, Get ready for my first job; Engineer: Review what I already know, Learn a nearby field, Understand other teams’ work, Prepare for a new job; Curious: See how machines and structures work, Understand what engineers talk about). Bar: Stand this steel bar on its edge; after the guess, Depth is cubed in I = bh³/12: 4³ ÷ 4 = 16. Then There are … more models like that one. Pick 3: Unit 1 of each course is free, and the later units need Premium; Free for everyone, on top of your 3; Based on your answers. Reminders: Want a reminder to study?, One a day, around 7 pm. Give me a tour: Lab says 423 labs across 29 courses (both counted live); Field calc says A calculator that keeps your units; The equation is in the line; Tap Solve says It solves for a; the last stop reads a = Fnet / m = 24 N ÷ 6.0 kg. Nothing wraps so a button leaves the screen, also at a large text size.",go:["replay391"]},
 {b:"b404",k:"hd404",t:"Premium: three headings",c:"Owner access Off. 1) Settings → Premium: You’ve seen the tip of the iceberg, and the table reads All … courses, all units / Every lab / Unit 1 of your 3 courses / Engineering Basics (the last two ticked under Free too). 2) Learn, one of your 3 courses: tap a locked lesson in unit 2 or later → See Premium: Unit 1 was the warm-up. 3) Lab tab: tap a locked row in unit 2 or later; when the Premium screen slides up: Our best labs are past unit 1. A locked unit-1 lesson of a course that is not one of your 3 says the iceberg line. The quiet button still reads Let me master the others first everywhere.",go:["home"]},
 {b:"b404",k:"pg404",t:"Bigger lab pictures",c:"Lab tab, Mechanical: Preloaded bolted joint, then Campbell diagram. The picture is the full width of the card and the whole lab still sits above the tab bar.",go:["lab",null]},
 {b:"b404",k:"cp404",t:"Shorter captions",c:"Tol Beta or owner access. Settings → Developer → Replay first run, then Give me a tour. The bubbles read: Each circle is one 5-minute lesson; 423 labs across 29 courses (counted live); Missed questions come back here; A calculator that keeps your units; All … equations from the lessons; Hold a key to move it; Under every number question; It solves for a. None ends in a full stop. Then: Practice says Missed questions stay until you get them right; a lesson's Quit sheet says You’ll lose this lesson’s answers; the flag button on Learn says About the Learn screen or the whole app; Settings → Account → Move progress says Take your XP, streak and lessons to another phone or browser. Each fits on one or two lines.",go:["replay391"]},
 {b:"b404",k:"ab404",t:"Text experiments and Developer rows",c:"Owner access on. Settings → Developer: Lab drawing (New drawing / Today’s drawing), Welcome test (Auto, See, Play, Picture) and Reminder heading (Automatic or one heading). Pick Today’s drawing, open a lab: the old drawing; pick New drawing: back. Pick Welcome test Play, then Replay first run: the replay still shows the usual welcome (replays are never in the test). Pick a reminder heading, finish 2 lessons with reminders off, go Home: that heading shows. Set both back to Auto / Automatic. With reminders on, the next daily reminders read like “I saved your spot in Statics” or “Got five minutes for a lesson?”, never a percent line.",go:["settings"]},
 {b:"b404",k:"pp404",t:"Lab panel parts",c:"Lab tab, Statics, Reactions on a beam (Tol Beta or owner access). 1) The slider handle is a slim bar; hold it: it turns blue and taller and nothing else moves. 2) Take moments about: A, B and the load sit in one joined control; tap B: B fills blue and you can still see where each choice ends, in dark and in light. 3) Values (600 N) are the largest text, names are smaller, captions smallest. 4) Mechanical, Shaft sizing: the two option rows stay side by side.",go:["lab",null]},
 {b:"b404",k:"or404",t:"Order questions: placing a chip",c:"On the website (the app hides the Skip link), open a lesson with a Put these in order question. Tap the chips one at a time, starting with the bottom one. Nothing below the chips moves up, and the question never jumps to an answer before you tap Check.",go:["learn",null]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
