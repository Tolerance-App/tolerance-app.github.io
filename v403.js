/* ===== v403 (2026-12-25): release b403 = b402 + the lab panel module (lab/) behind the Tol Beta gate + a night of fixes =====
   Seth (2026-12-24): "Maybe focus on laying out the lab sliders and info details stuff better. It all feels cramped and
   hard to read right now. It would be great if you could refresh that look for visual ease while keeping it very compact.
   Use colors and fonts to pull attention and cut anything unsessicary. A full rebuild of this structure isn't a crazy
   idea. Check the paddings and spacing to make sure they look clean. Don't overuse generic headers sub headers or
   describing text if you don't have to." and "Make it easy to move around in the future so we can make tweaks without
   bugs and even maybe set different labs up differently. Modularity and customization with high robustness are very
   important." and, later that night: "Maybe there should be a drop-down to show them more complex numbers behind it. We
   often show some calculation type based evaluators in the lab and it can clutter it up. Maybe turn them into a
   drop-down? That would let us prioritize, the sliders and their values along with any verbal variables that are easier
   to understand than just plain numbers."

   The panel is NOT in this layer. It is the lab/ module (lab/panel.js, lab/looks.js, lab/setup.js), edited in place like
   phys/ and calc/, and its three script tags stay LAST, after the newest vNN.js and right before the boot line, so its
   wraps of mountDemo, demoU and labOpen are the outermost ones (a later layer that adds a part to a lab is laid out too).
   LabPanel.release (lab/looks.js) says who gets it: Tol Beta (window.TOL_BETA) and owners for now, nobody else, until
   Seth has cleared it on his phone. With the module off, nothing about a lab changes.

   This layer is the release line:
   1. FB.ver b403 (version.json matches).
   2. Settings > Developer > "Lab panel" (owners only): Old, New, and any look lab/looks.js offers (LabPanel.offer), so
      the looks can be compared on a phone. Stored by the module in localStorage tol_labui, only on that device.
   3. A Settings note was set in italics (.hsoff, index.html); italics are not used in the app's text.
   4. Small UI defects from the night's full-app screenshot review ("part 3" below, its own header lists them).
   5. Textbook subscripts and formulas in guide text, questions and the Poke box ("part 4" below).
   6. Real subscripts in labs defined in old layers and in lab hints ("part 5" below).
   7. Fixes for labs that live in old layers, from three rounds of test readers ("part 6" below).
   8. The Test recent fixes cards for all of it, and their Open target for the Developer page (last section).
   No st fields, no Firestore paths, no lesson id or question position change. */
try{FB.ver="b403"}catch(e){}

try{const s=document.createElement("style");s.id="css403";s.textContent=".hsoff{font-style:normal}";document.head.appendChild(s)}catch(e){}

/* ---- 2. Settings > Developer > Lab panel (owners only) ---- */
function lab403Now(){try{const s=localStorage.getItem("tol_labui");if(s=="old")return "old";if(s&&LabPanel.looks[s]&&s!=(LabPanel.release||{}).look)return s}catch(e){}return "new"}
function lab403Set(v){try{LabPanel.use(v=="new"?null:v)}catch(e){}
 try{const now=lab403Now();document.querySelectorAll("#lab403row button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v==now)))}catch(e){}}
try{const _set403=settings;settings=function(){const r=_set403.apply(this,arguments);try{
 if(view!="settings"||typeof own297!="function"||!own297()||typeof LabPanel!="object"||document.getElementById("lab403row"))return r;
 const now=lab403Now(),opts=[["old","Old"],["new","New"]].concat((LabPanel.offer||[]).filter(o=>LabPanel.looks[o[0]])),w=document.createElement("div");
 w.innerHTML=`<div class="group" id="lab403row"><div class="row" style="display:block"><span><b>Lab panel</b><small>Only on this device</small></span><div class="anc175">${
  opts.map(o=>`<button data-v="${esc(o[0])}" aria-pressed="${o[0]==now}" onclick="lab403Set(this.dataset.v)">${esc(o[1])}</button>`).join("")}</div></div></div>`;
 const g=w.firstElementChild;
 if(window.SET269&&typeof SET269.add=="function")SET269.add("dev",g,{sec:"a"});
 else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}
 try{if(typeof deco362=="function")deco362(g.querySelector(".row"),"flask",null)}catch(e){}}catch(e){}return r}}catch(e){}

/* ===== v403 part 3 (2026-12-24 night): small UI defects from the b402 full-app screenshot review =====
   Ids are from the night review (uitour shots of b402). Each section is one fix; nothing here reads or writes st,
   progress, sync, lesson ids or question positions.
   1. #59 Settings, delete account: the error sentences ended with a debug reason in brackets ("(no token)",
      "(stats query 403)"). The sentence now ends at the sentence; the reason stays on #del136msg as data-reason and
      in console.warn for support.
   2. (#10, the header's two-line course name, is left as b332 made it: two lines beat "Digital hard…".)
   3. #2 First run, Pick 3: the check badge on a picked small tile sat in the tile's clipped corner and lost its edge.
      It is now a whole 18 px blue disc inset 6 px from the corner.
   4. #34 Dashed borders in app chrome become solid 1 px var(--line) (rule: dashes only for hidden lines in lab
      pictures): Work it out bar, Poke box, the "Then try another course" box, today's empty day in the week strip, the reveal-card fold button
      and the first-reminder preview. Not touched: the empty slots of an order question (a dashed
      outline is how an empty place to drop something reads), lab/demo drawings (.bitrow lost bits), the solver and Field calc
      (.sv, .slot.want, #fr302 rows, Graph part inputs), reveal-card blanks.
   5. #49 Lesson complete: the goal bar said "Daily goal met" right above the "+25 XP Daily goal met" row; the bar now
      says "Daily goal". When the subtitle only repeats "Next in …: <title>." and the "Next up: <title> Start" row
      names the same lesson, the subtitle goes (the row with Start stays).
   6. #64 What's new: two 2026-12-23 entries each said the maths-font and arrow changes; the older wording is dropped
      so each change reads once (newest wording kept).
   7. #16 "Then try another course": the row subtitle repeated the course name ("24 lessons · Electrical"); it now reads
      "24 lessons". A subtitle that adds something ("Start here") stays.
   8. #53 Settings sub-pages: the subtitle or status line under the page title (.sub362, .st362, and v269's other
      direct-child notes, 4-6 px side margins) started right of the title's left edge; they are aligned with it.
   9. #38 Questions: "Can't solve this? Skip (beta)" reads "Can't solve this? Skip".
   10. #43 Tap-to-define: the card opened just under the tapped word and covered the lower half of the next line of the
      same sentence (half-glyphs showed round it). It now opens below the whole sentence block, or above it when there
      is no room below; if neither fits it stays where v89/v247 put it.
   11. #3 First-run tour, stop 1: the round spotlight ring around the current circle cut through the circle's label
      ("Spur gears and their parts"). When the ring would touch the label, the spotlight becomes a rounded box around
      the circle and its label (v176 coach marks; other stops unchanged).
   No st fields, no Firestore paths, no lesson id or question position change. */

try{const s=document.createElement("style");s.id="css403c";s.textContent=
 /* 3. first-run small tile: the badge is a whole disc, inset from the clipped corner */
 "#fr302 .q-mini .p8-ck{top:6px;right:6px;width:18px;height:18px;border-radius:50%}"+
 /* 4. dashed chrome borders: solid 1 px var(--line) */
 ".workbtn{border:1px solid var(--line)}"+
 ".pokebox{border:1px solid var(--line)}"+
 ".nextsec{border-style:solid;border-width:1px}"+
 ".wk .now:not(.on) i{border-style:solid}"+
 ".fold98{border-style:solid}"+
 "#rp391 .rp-n{border-style:solid}"+
 /* 8. settings sub-page subtitle aligned with the title */
 ".pg269>p:not(.gl):not(.h1).sub362,.pg269>p:not(.gl):not(.h1),.pg269>small,.pg269>p.st362.st362.st362.st362,.sub362.sub362{margin-left:0;margin-right:0}";
 document.head.appendChild(s)}catch(e){}

/* ---------- 1. #59 delete account: no debug reason in the sentence ---------- */
try{const _dm403=del136Msg;del136Msg=function(t){let r="";
 try{t=String(t==null?"":t);
  /* the debug reason is the bracketed tail the v136 messages add: "… in a minute. (no token)" or "… removed (auth/x). Tap Retry." */
  t=t.replace(/ \((.+)\)(?=\. Tap Retry|$)/,(m,x)=>{r=x;return ""});
  const m=document.getElementById("del136msg");if(m){if(r)m.dataset.reason=r;else delete m.dataset.reason}
  if(r)console.warn("delete account:",r)}catch(e){}
 return _dm403.call(this,t)}}catch(e){}

/* ---------- 5. #49 lesson complete: one "Daily goal met", one "next" ---------- */
function res403(){try{const R=document.querySelector(".result");if(!R)return;
 const gl=R.querySelector(".hb-gl>span");if(gl&&gl.textContent.trim()=="Daily goal met")gl.textContent="Daily goal";
 const p=R.querySelector("h1+p"),nb=R.querySelector(".hb-next b");
 if(p&&nb&&p.style.display!="none"){const m=p.textContent.trim().match(/^(?:[^·]+ · )?Next in [^:]+: (.+)\.$/);
  if(m&&m[1].trim()==nb.textContent.trim()){p.style.display="none";
   /* keep the gap under the title when nothing else (no quip) sits between it and the tiles */
   let n=p.nextElementSibling;while(n&&(getComputedStyle(n).display=="none"||!n.textContent.trim()&&!n.children.length))n=n.nextElementSibling;
   const h=R.querySelector("h1");if(h&&n&&n.classList.contains("tiles"))h.style.marginBottom="16px"}}}catch(e){}}
try{const _fs403=finishSession;finishSession=function(){const r=_fs403.apply(this,arguments);
 res403();setTimeout(res403,60);setTimeout(res403,500);return r}}catch(e){}

/* ---------- 6. #64 What's new: each change once, newest wording kept ---------- */
try{const dup=[[/^Arrows follow one standard:/,/^Arrows in every lab follow one standard:/],
  [/^Formulas use Tolerance’s own maths font\./,/^Formulas now use Tolerance’s own maths font:/]];
 dup.forEach(([nw,old])=>{const i=NEWS.findIndex(n=>n&&/^2026-12-23/.test(n.d)&&(n.t||[]).some(t=>nw.test(t)));if(i<0)return;
  for(let j=i+1;j<NEWS.length;j++){const n=NEWS[j];if(!n||!/^2026-12-2[23]/.test(n.d)||!Array.isArray(n.t))continue;
   const k=n.t.findIndex(t=>old.test(t));if(k>=0){n.t.splice(k,1);if(!n.t.length)NEWS.splice(j,1);break}}})}catch(e){}

/* ---------- 7. #16 "Then try another course": no repeated course name ---------- */
try{const _e403=end280;end280=function(){const r=_e403.apply(this,arguments);
 try{document.querySelectorAll(".end280 .subrow").forEach(b=>{const n=b.querySelector(".grow>b"),s=b.querySelector(".grow>small");if(!n||!s)return;
  const i=s.textContent.lastIndexOf(" · ");if(i>0&&s.textContent.slice(i+3).trim().toLowerCase()==n.textContent.trim().toLowerCase())s.textContent=s.textContent.slice(0,i)})}catch(e){}
 return r}}catch(e){}

/* ---------- 9. #38 skip link without "(beta)" ---------- */
try{const _sq403=showQ;showQ=function(){const r=_sq403.apply(this,arguments);
 try{const k=document.getElementById("fbskip");if(k&&/\(beta\)/.test(k.textContent))k.textContent=k.textContent.replace(/\s*\(beta\)/,"")}catch(e){}
 return r}}catch(e){}

/* ---------- 10. #43 definition card never covers part of its own sentence ---------- */
try{const _sw403=show67;show67=function(sp){const r=_sw403.apply(this,arguments);
 try{const d=pop67;if(!d||!sp||!d.isConnected)return r;
  const blk=sp.closest("p,li,h1,h2,h3,.prompt,.idea,.why");if(!blk)return r;
  const sr=sp.getBoundingClientRect(),br=blk.getBoundingClientRect(),h=d.offsetHeight,top=parseFloat(d.style.top)||0;
  const f=document.querySelector("#foot,.lesson .foot,.footfix"),lim=Math.min(innerHeight-12,f?f.getBoundingClientRect().top-8:1e9);
  const below=top>=sr.bottom-1;
  /* below the word but over the lines under it: go below the whole block, else above it, else leave as it was */
  if(below&&br.bottom>sr.bottom+2){if(br.bottom+8+h<=lim)d.style.top=(br.bottom+8)+"px";else if(br.top-8-h>=8)d.style.top=(br.top-8-h)+"px"}
  else if(!below&&br.top<sr.top-2){if(br.top-8-h>=8)d.style.top=(br.top-8-h)+"px";else if(br.bottom+8+h<=lim)d.style.top=(br.bottom+8)+"px"}
 }catch(e){}return r}}catch(e){}

/* ---------- 11. #3 tour spotlight: a round ring that would cut through the circle's label takes the label in ---------- */
function ring403(C,s){try{if(!C||CO176!==C)return;const h=C.o.querySelector(".hole");if(!h)return;
 const el=typeof s.el=="function"?s.el():(typeof s.el=="string"?document.querySelector(s.el):s.el);if(!el||!el.getBoundingClientRect)return;
 const lab=el.parentElement&&el.parentElement.querySelector(":scope>.nlab");if(!lab||!lab.getClientRects().length)return;
 const r=el.getBoundingClientRect(),l=lab.getBoundingClientRect(),pad=s.pad==null?8:s.pad;
 const cx=r.left+r.width/2,cy=r.top+r.height/2,R=r.width/2+pad+6;   /* the ring is drawn 4 px outside the hole, 2 px wide */
 const dx=Math.max(l.left-cx,0,cx-l.right),dy=Math.max(l.top-cy,0,cy-l.bottom);if(dx*dx+dy*dy>R*R)return;
 const p=10,R0=r.width/2+pad,x0=Math.max(8,Math.min(cx-R0,l.left-p)),y0=Math.min(cy-R0,l.top-p),x1=Math.min(innerWidth-8,Math.max(cx+R0,l.right+p)),y1=Math.max(cy+R0,l.bottom+p);
 h.classList.remove("rd");h.style.borderRadius="18px";h.style.left=x0+"px";h.style.top=y0+"px";h.style.width=(x1-x0)+"px";h.style.height=(y1-y0)+"px"}catch(e){}}
try{const _cs403=coachShow176;coachShow176=function(){const r=_cs403.apply(this,arguments);
 try{const C=CO176;if(!C)return r;if(C.mo403){C.mo403.disconnect();C.mo403=null}
  const s=C.steps[C.i],h=C.o.querySelector(".hole");if(!s||!s.round||!h)return r;
  /* v176's place() re-lays the hole on a timer and on scroll; re-apply in the same task, before anything is painted */
  const mo=new MutationObserver(()=>{mo.disconnect();ring403(C,s);mo.takeRecords();if(C.mo403===mo)mo.observe(h,{attributes:true,attributeFilter:["style","class"]})});
  C.mo403=mo;ring403(C,s);mo.observe(h,{attributes:true,attributeFilter:["style","class"]})}catch(e){}
 return r}}catch(e){}

/* ===== v403 part 4 (2026-12-24): textbook subscripts and formulas in guide text, questions and the Poke box =====
   Seth (b402): "Why aren't we using standard notation such as force result a sub X a sub y. There are standards that we
   should be following; just because we're a new app doesn't mean we shouldn't be following engineering standards."
   docs/LINE_STYLE.md "Lab notation standard", D-labpic-11 (real subscripts) and D-ui-25 (formulas upright in Tolerance Math).
   Three places still printed the typed form:
   1. Unit guidebook pages (guide(), index.html) print the plain lesson cards through fmt(): "F_a = F_t·tan ψ", "N_out".
   2. The Poke box (index.html v18 poke wrapper) prints the lesson's bank equations in JetBrains Mono, names run together:
      "ωout = ωin · Nin / Nout".
   3. Question text (showQ / feedback / match / order, all through fmt()) has no subscripts at all.
   What this layer does (no content, id or question change; only rendering):
   1. CSS: .s403 (a real <sub>, line-height 0 so no line grows), .f403 (a formula run in Tolerance Math, var(--math98),
      line-height 0 for the same reason), .e403 (Poke formula in Tolerance Math instead of mono).
   2. seg403(text): the conservative tokenizer. A token is ONE letter (Latin or Greek, optionally after Σ or Δ), or two
      capitals before a digit subscript (MA_1), then "_" and a subscript of 1-6 letters/digits, {…} or (…), with an
      optional ^digits after it. It is not a token when a letter, digit, "_" or "obj." sits before it, or a letter, digit,
      "_", "@" or ".x" after it, or when the subscript is an accent word (hat, bar, dot, tilde, vec, prime). A whole string
      is left alone when it holds a code-like name (two or more letters before "_", or a_b_c chains), "://" or "www.".
      A formula run is atoms (tokens, numbers, single letters, Greek letters, sin/cos/tan/…) joined by operators (or a
      space after a number or function) that holds a relation sign (= ≈ ≤ ≥ < > ≠) and at least one token; it is set in
      Tolerance Math. A word, a comma, a colon or a full stop ends a run.
   3. ts403(root,sub): walks the text nodes under root (never inside code, pre, svg, KaTeX, sub/sup, mono, f98/eq98 or an
      element marked data-nots403) and swaps each matching text node for text + <sub> nodes. Text stays text (selectable,
      read in order by screen readers). Subjects in CODE403 (Programming, Computer science, Machine learning, Numerical
      methods, Digital hardware) are never touched; nor are code questions or mono options (spot-the-flaw lines).
   4. Poke formulas: the bank string (EQB) is rewritten with the subscripts the course itself writes (N_out in a card makes
      "Nout" in the bank N with out below; a subscript word the course uses, like "out", also covers "ωout"), plus a
      letter followed by 1-2 digits (x1, as calc/eqtab.js fx does), and then set by m98(), the lesson formula card's own
      typesetter (v98/v167), in Tolerance Math. Nothing is guessed: a name the course never writes with "_" stays as it is.
   5. Hooks: guide, cardScreen (.cardbox .idea, the same plain cards), showQ (.prompt, .opts), feedback (.why),
      renderMatch, renderOrder, poke. Each runs after the older layers, so the pass sees the final DOM. Idempotent.
   6. Formula cards (v98 format): 12 card strings type a whole-word subscript without braces ("V_stall", "σ_uts",
      "ζ_min", "F_net", "e_max", "M_max", "s_max", "C_Lt"), and ss98 (v167) takes one letter after "_", so the card
      showed V with a small s and then "tall". ss98 now reads those words as one subscript. Only these words, because
      "K_pK" (K_p times K) must keep its one-letter rule.
   No st fields, no Firestore paths, no FB.ver change. */

/* ---------- 1. styles ---------- */
try{const s=document.createElement("style");s.id="css403p4";s.textContent=`
sub.s403{font-size:.8em;line-height:0;vertical-align:-.25em}
sup.p403{font-size:.75em;line-height:0;vertical-align:.45em}
.f403{font-family:var(--math98);font-style:normal;line-height:0;white-space:normal}
.f403 sub.s403{font-size:.74em}
.pokeq .pe b.e403{font:600 15px/18px var(--math98);font-style:normal;letter-spacing:0}   /* the old row: 14 px mono, line-height normal = 18 px; same line box */
.pokeq .pe b.e403 sub{font-size:.74em;line-height:0;vertical-align:-.25em}.pokeq .pe b.e403 sup{font-size:.74em;line-height:0;vertical-align:.45em}`;document.head.appendChild(s)}catch(e){}

/* ---------- 2. tokenizer (pure: no DOM, so tools/subcheck.py can run it) ---------- */
const L403="A-Za-zΑ-Ωα-ω";
const WC403=new RegExp("["+L403+"0-9_]");
const TOK403=new RegExp("([ΣΔ]?["+L403+"]|[A-Z]{2})_(\\{[A-Za-z0-9,+\\-−]{1,8}\\}|\\([A-Za-z0-9+\\-−]{1,5}\\)|[A-Za-z0-9]{1,6})(\\^\\d{1,2})?","g");
const DENY403=/^(hat|bar|dot|ddot|tilde|vec|prime)$/i;
const CODE403=new Set(["code","cs","ml","numm","dig"]);
const FN403=/^(sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|exp|sqrt|max|min)$/;
/* a string with a code-like name in it is left whole */
function codey403(s){return /:\/\/|www\./.test(s)||/[A-Za-z]{2,}_[A-Za-z0-9]/.test(String(s).replace(/(^|[^A-Za-z0-9_])[A-Z]{2}_\d+(?![A-Za-z0-9_])/g,"$1"))||/[A-Za-z0-9]_[A-Za-z0-9]+_[A-Za-z0-9]/.test(s)}
/* tokens: [{i,end,b,s,p}] */
function toks403(s){const out=[];if(!s||s.indexOf("_")<0||codey403(s))return out;
 TOK403.lastIndex=0;let m;
 while((m=TOK403.exec(s))){const i=m.index,end=i+m[0].length;let b=m[1],sb=m[2],ok=true;
  if(/^[A-Z]{2}$/.test(b)&&!/^\d+$/.test(sb))ok=false;
  const raw=sb.replace(/^[{(]|[})]$/g,"");if(DENY403.test(raw))ok=false;
  /* before: not a word char; a run of digits is fine (200A_s) when nothing word-like is before it */
  if(ok&&i>0){let j=i-1;const c=s[j];
   if(/[0-9]/.test(c)){while(j>=0&&/[0-9]/.test(s[j]))j--;if(j>=0&&(WC403.test(s[j])||s[j]=="."))ok=false}
   else if(WC403.test(c)||c=="\\"||c=="$"||c=="#")ok=false;
   else if(c=="."&&i>1&&WC403.test(s[i-2]))ok=false}
  /* after: not a word char, "@", "_", or ".letter" (file names, obj.attr) */
  if(ok&&end<s.length){const n=s[end];if(WC403.test(n)||n=="@"||n=="\\"||(n=="."&&end+1<s.length&&new RegExp("["+L403+"]").test(s[end+1])))ok=false}
  if(!ok){TOK403.lastIndex=i+1;continue}
  out.push({i,end,b,s:raw,p:m[3]?m[3].slice(1):""})}
 return out}
/* lexemes of the plain text between tokens, for formula runs */
const LEX403=new RegExp("\\s+|\\d+(?:\\.\\d+)?|["+L403+"]+|.","g");
function kind403(t){if(/^\s+$/.test(t))return"sp";if(/^\d/.test(t))return"num";
 if(new RegExp("^["+L403+"]+$").test(t)){if(FN403.test(t))return"fn";if(t.length==1)return"let";return"word"}
 if(/^[=≈≠≤≥<>]$/.test(t))return"rel";if(/^[+\-−·×\/÷*^√²³′|]$/.test(t))return"op";if(t=="(")return"po";if(t==")")return"pc";return"brk"}
/* segments: [{k:"t",v}] | {k:"s",b,s,p} | {k:"r",parts:[…]} */
function seg403(s){s=String(s==null?"":s);const T=toks403(s);if(!T.length)return [{k:"t",v:s}];
 const it=[];let at=0;
 T.forEach(t=>{if(t.i>at)(s.slice(at,t.i).match(LEX403)||[]).forEach(v=>it.push({k:kind403(v),v}));it.push({k:"tok",b:t.b,s:t.s,p:t.p,v:s.slice(t.i,t.end)});at=t.end});
 if(at<s.length)(s.slice(at).match(LEX403)||[]).forEach(v=>it.push({k:kind403(v),v}));
 const atom=x=>x&&(x.k=="tok"||x.k=="num"||x.k=="let"||x.k=="fn");
 const runs=[];let i=0;
 while(i<it.length){if(!atom(it[i])&&it[i].k!="po"&&!(it[i].k=="op"&&/[√−|]/.test(it[i].v))){i++;continue}
  let j=i;
  while(j+1<it.length){const a=it[j],n=it[j+1];
   if(n.k=="op"||n.k=="rel"||n.k=="po"||n.k=="pc"){j++;continue}
   if(atom(n)){if(a.k=="sp"){const p=it[j-1];if(!(p&&(p.k=="num"||p.k=="fn"||p.k=="op"||p.k=="rel"||p.k=="po")))break;
     /* "z_ref=1 e_ss=…": a space then a new left-hand side starts a new relation */
     /* "= 2 N": a one-letter unit after a number ends the run */
     if(p.k=="num"&&n.k=="let"&&/^[NmsKJWVAgLΩ]$/.test(n.v))break;
     if(p.k=="num"){let rel=false;for(let q=i;q<j;q++)if(it[q].k=="rel")rel=true;let q=j+2;while(q<it.length&&it[q].k=="sp")q++;if(rel&&it[q]&&it[q].k=="rel")break}}
    j++;continue}
   if(n.k=="sp"){j++;continue}
   break}
  runs.push([i,j]);i=j+1}
 const keep=[];
 runs.forEach(([a,b])=>{
  const trimL=()=>{while(a<=b&&(it[a].k=="sp"||(it[a].k=="op"&&!/[√−|]/.test(it[a].v))||it[a].k=="rel"||it[a].k=="pc"))a++};
  const trimR=()=>{while(b>=a&&(it[b].k=="sp"||(it[b].k=="op"&&!/[²³′|]/.test(it[b].v))||it[b].k=="rel"||it[b].k=="po"))b--};
  trimL();trimR();
  /* an article at either edge ("a F_x = …") is prose, not a symbol */
  if(a<b&&it[a].k=="let"&&/^[aAI]$/.test(it[a].v)&&it[a+1].k=="sp"){a++;trimL()}
  if(a<b&&it[b].k=="let"&&/^[aAI]$/.test(it[b].v)&&it[b-1].k=="sp"){b--;trimR()}
  /* parentheses must balance inside the run: drop unmatched edges, else no run */
  for(let g=0;g<4;g++){let d=0,bad=false;for(let k=a;k<=b;k++){if(it[k].k=="po")d++;if(it[k].k=="pc"){d--;if(d<0)bad=true}}
   if(!bad&&d==0)break;if(it[a]&&it[a].k=="po"&&d>0){a++;trimL();continue}if(it[b]&&it[b].k=="pc"&&(d<0||bad)){b--;trimR();continue}a=b+1;break}
  if(a>b)return;
  /* two relations side by side, joined only by a space ("z_ref=1 e_ss=0.29"), are two runs */
  const parts=[];let st=a;
  for(let k=a+1;k<b;k++){if(it[k].k!="sp")continue;const L=it[k-1],R=it[k+1];if(!atom(L)||!atom(R))continue;
   const hasRel=(x,y)=>{for(let q=x;q<=y;q++)if(it[q].k=="rel")return true;return false};
   if(hasRel(st,k-1)&&hasRel(k+1,b)){parts.push([st,k-1]);st=k+1}}
  parts.push([st,b]);
  parts.forEach(([x,y])=>{let rel=false,tok=false;for(let q=x;q<=y;q++){if(it[q].k=="rel")rel=true;if(it[q].k=="tok")tok=true}if(rel&&tok)keep.push([x,y])})});
 /* items x..y as segments: text pieces merged, tokens as sub segments */
 const segs=(x,y)=>{const a=[];for(let q=x;q<=y;q++){const v=it[q];
  if(v.k=="tok")a.push({k:"s",b:v.b,s:v.s,p:v.p});else if(a.length&&a[a.length-1].k=="t")a[a.length-1].v+=v.v;else a.push({k:"t",v:v.v})}return a};
 keep.sort((p,q)=>p[0]-q[0]);
 const out=[];let k=0;
 const push=a=>a.forEach(z=>{if(z.k=="t"&&out.length&&out[out.length-1].k=="t")out[out.length-1].v+=z.v;else out.push(z)});
 keep.forEach(([x,y])=>{if(x>k)push(segs(k,x-1));out.push({k:"r",parts:segs(x,y)});k=y+1});
 if(k<it.length)push(segs(k,it.length-1));
 return out}
const esc403=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
function segHTML403(sg){return sg.map(x=>x.k=="t"?esc403(x.v):x.k=="s"?`${esc403(x.b)}<sub class="s403">${esc403(x.s)}</sub>${x.p?`<sup class="p403">${esc403(x.p)}</sup>`:""}`:`<span class="f403">${segHTML403(x.parts)}</span>`).join("")}
/* plain text in, escaped HTML out */
function html403(s){return segHTML403(seg403(s))}

/* ---------- 3. DOM pass ---------- */
const SKIP403="code,pre,kbd,samp,script,style,svg,math,sub,sup,textarea,input,select,.katex,.mono,.code,.f403,.f98,.eq98,.e403,[data-nots403]";
function node403(sg){const f=document.createDocumentFragment();
 sg.forEach(x=>{if(x.k=="t"){f.appendChild(document.createTextNode(x.v));return}
  if(x.k=="s"){f.appendChild(document.createTextNode(x.b));const e=document.createElement("sub");e.className="s403";e.textContent=x.s;f.appendChild(e);
   if(x.p){const p=document.createElement("sup");p.className="p403";p.textContent=x.p;f.appendChild(p)}return}
  const r=document.createElement("span");r.className="f403";r.appendChild(node403(x.parts));f.appendChild(r)});return f}
function ts403(root,sub){try{if(!root||(sub&&CODE403.has(sub)))return 0;let n=0;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];let t;
 while((t=w.nextNode())){const v=t.nodeValue;if(!v||v.indexOf("_")<0)continue;const p=t.parentElement;if(!p||(p.closest(SKIP403)&&root.contains(p.closest(SKIP403))))continue;list.push(t)}
 list.forEach(t=>{const sg=seg403(t.nodeValue);if(sg.length==1&&sg[0].k=="t")return;const p=t.parentNode;
  /* a flex or grid parent (.gcard li is display:flex) made its bare text one anonymous item; new <sub> and <span>
     children would each become an item, so the parent's inline content goes into one span first, as one item again */
  try{const d=getComputedStyle(p).display;if(/flex|grid/.test(d)&&[...p.childNodes].every(c=>c.nodeType==3||(c.nodeType==1&&/^inline/.test(getComputedStyle(c).display)))){
   const w=document.createElement("span");w.className="w403";while(p.firstChild)w.appendChild(p.firstChild);p.appendChild(w)}}catch(e){}
  t.parentNode.replaceChild(node403(sg),t);n++});
 return n}catch(e){return 0}}
/* the lesson and question on screen */
function cur403(){try{const x=SS&&SS.qs&&SS.qs[SS.i],r=x&&x.key&&typeof QX!="undefined"&&QX[x.key],l=(r&&r.l)||(SS&&SS.l)||null;return {x,l,sub:l&&l.sub}}catch(e){return {}}}
/* a code question is left whole; a spot-the-flaw question (mono options) keeps its lines as typed, the prompt and why are set */
const qok403=x=>!!x&&!x.code;

/* ---------- 4. Poke formulas ---------- */
const MAP403={};
function eqMap403(l){const sub=l&&l.sub;if(!sub)return {k:{},w:new Set()};if(MAP403[sub])return MAP403[sub];
 const k={},w=new Set(),seen=new Set();
 const add=(b,s)=>{b=b.replace(/^[ΣΔ]/,"");if(!b||!s||DENY403.test(s)||!/^[A-Za-z0-9]+$/.test(s))return;k[b+s]=[b,s];if(s.length>=2&&/^[a-z]+$/.test(s))w.add(s)};
 const take=str=>{if(typeof str!="string"||str.indexOf("_")<0)return;
  str.replace(new RegExp("([ΣΔ]?["+L403+"])_\\{([A-Za-z0-9]{1,6})\\}","g"),(m,b,s)=>{add(b,s);return m});
  toks403(str).forEach(t=>add(t.b,t.s))};
 const walk=(v,d)=>{if(v==null||d>8)return;if(typeof v=="string")return take(v);if(typeof v!="object"||seen.has(v))return;seen.add(v);
  if(Array.isArray(v))v.forEach(x=>walk(x,d+1));else Object.keys(v).forEach(key=>{if(key!="l"&&key!="also"&&key!="code"&&key!="lines")walk(v[key],d+1)})};
 try{(LS||[]).forEach(x=>{if(x.sub==sub)walk({c:x.cards,rc:x.rc,sp:x.sp,q:x.qs},0)})}catch(e){}
 return MAP403[sub]={k,w}}
/* bank formula -> HTML through m98 (the lesson formula card's typesetter) */
function eqTS403(f,l){const M=eqMap403(l);
 const g=String(f).replace(new RegExp("(^|[^"+L403+"0-9_])(["+L403+"]["+L403+"0-9]*)","g"),(m,pre,t)=>{
  if(FN403.test(t)||t.length<2)return m;
  if(M.k[t])return pre+M.k[t][0]+"_{"+M.k[t][1]+"}";
  const d=/^(["+L403+"])(\d{1,2})$/.exec(t);if(d)return pre+d[1]+"_{"+d[2]+"}";
  const sw=/^(.)([a-z]{2,6})$/u.exec(t);if(sw&&M.w.has(sw[2])&&!FN403.test(t))return pre+sw[1]+"_{"+sw[2]+"}";
  return m});
 return typeof m98=="function"?m98(g):esc403(g)}
function poke403(){try{const c=cur403();if(!c.x)return;const box=document.querySelector("#poke .pokebox");if(!box)return;
 if(!c.sub||!CODE403.has(c.sub))box.querySelectorAll(".pokeq .pe>b:not(.e403)").forEach(b=>{const f=b.textContent;b.innerHTML=eqTS403(f,c.l);b.classList.add("e403")});
 if(qok403(c.x))ts403(box,c.sub)}catch(e){}}

/* ---------- 5. hooks ---------- */
function q403(){try{const c=cur403();if(!qok403(c.x))return;
 document.querySelectorAll(".lesson .prompt,.lesson .opts .opt:not(.mono),.lesson #mgrid,.lesson #ordbox,#foot .why").forEach(el=>ts403(el,c.sub))}catch(e){}}
try{const _sq403=showQ;showQ=function(){const r=_sq403.apply(this,arguments);q403();return r}}catch(e){}
try{const _fb403=feedback;feedback=function(){const r=_fb403.apply(this,arguments);q403();return r}}catch(e){}
try{const _rm403=renderMatch;renderMatch=function(){const r=_rm403.apply(this,arguments);q403();return r}}catch(e){}
try{const _ro403=renderOrder;renderOrder=function(){const r=_ro403.apply(this,arguments);q403();return r}}catch(e){}
try{const _pk403=poke;poke=function(){const r=_pk403.apply(this,arguments);poke403();return r}}catch(e){}
const WSUB403=/_(stall|uts|min|max|net)(?![A-Za-z0-9_{])/g,CLT403=/C_Lt(?![A-Za-z0-9_{])/g;
try{const _ss403=ss98;ss98=function(h){return _ss403.call(this,typeof h=="string"?h.replace(WSUB403,"_{$1}").replace(CLT403,"C_{Lt}"):h)}}catch(e){}
try{const _cs403=cardScreen;cardScreen=function(){const r=_cs403.apply(this,arguments);try{const l=SS&&SS.l;document.querySelectorAll(".cardbox .idea").forEach(el=>ts403(el,l&&l.sub))}catch(e){}return r}}catch(e){}
try{const _gu403=guide;guide=function(ui){const r=_gu403.apply(this,arguments);
 try{const u=UNITS[ui],ls=(u&&u.ls)||[];document.querySelectorAll(".gcard").forEach((c,i)=>{const l=ls[i];if(l)c.querySelectorAll("ol").forEach(o=>ts403(o,l.sub))})}catch(e){}return r}}catch(e){}

/* ===== v403 part 5 (2026-12-25): real subscripts and powers in labs defined in old layers, and in lab hints =====
   docs/LINE_STYLE.md "Lab notation standard": subscripts are real (never "R_A", "Fx" or "10^6" on screen). The labs in the
   module files (d3/, phys/, statics/, mom/) are converted in place; this part does the labs whose names, pictures or hints
   live in index.html or an old layer, where nothing is edited. It only changes how existing names are typeset: no new
   symbol, no id, key, value or state change.
   1. FIX5[id]: for a lab id, string swaps on what the lab's own functions return, done once per DEMOS object by wrapping
      it when mountDemo is about to mount it, so the first draw is already right (no flash on redraw):
        ui  / ro  swaps on the HTML of the slider and pill names and of the result names (a name gets <sub>)
        svg       swaps on the picture's SVG (a <tspan> one size down, dropped with dy; em units, as the old graphs set
                  their text size in the stylesheet: .378 em of the small text = .28 em of the line)
        hint      swaps on the escaped hint HTML after mount (the hint is printed once, by mountDemo, through esc())
   2. Every lab hint, after mount: a name typed with "_" (P_cr, T_c, z_ref, ρ_cube) gets a real <sub>, through v403
      part 4's tokenizer (seg403 / node403), with its formula runs flattened, so lab text stays in Inter (no Tolerance
      Math in labs, tools/mathfont.py). Code subjects and code-like names are left as part 4 leaves them.
   3. Result values typed with "_" (see the end of this part).
   4. TOK5[id]: names typed run-together (Qh, Kp, R1) in old-layer labs, in names, hint, values and picture (below FIX5).
   Labs: bear50 (v50.js: F_r, F_a and L_10 names, hint), venturi and nozzle (index.html SPECS: V_1, V_2, A_1/A_2, h_1 − h_2),
   x:math-found-3 (lesson spec: F_x, F_y in the result names and the graph legend), x:mat-basics-2 (v119.js picture: σ/S_y),
   x:cool-roche-1 (v83/v90 hint: (ρ_p/ρ_m)^(1/3)), st-moment (statics/demos-forces.js hint: x·F_y − y·F_x; the hint is
   swapped here rather than in the module so that it never prints an underscore), ctQuadAlt, ph-engine, ph-buoy,
   mo-buckle (hints with "_", item 2). */
(function(){
const S5=(b,s)=>`${b}<sub>${s}</sub>`;
const T5=(b,s,rest)=>`${b}<tspan dy=".378em" style="font-size:.74em">${s}</tspan>`+(rest?`<tspan dy="-.28em">${rest}</tspan>`:"");
const FIX5={
 bear50:{ui:[["<span>Radial load Fr</span>","<span>Radial load "+S5("F","r")+"</span>"],["<span>Thrust Fa</span>","<span>Thrust "+S5("F","a")+"</span>"]],
  ro:[["<small>Ball L10</small>","<small>Ball "+S5("L","10")+"</small>"]],
  hint:[[/\bF([ar])\b/g,"F<sub>$1</sub>"],[/\bC0\b/g,S5("C","0")]]},
 venturi:{ui:[["<span>Inlet speed V1</span>","<span>Inlet speed "+S5("V","1")+"</span>"],["<span>Area ratio A1/A2</span>","<span>Area ratio "+S5("A","1")+"/"+S5("A","2")+"</span>"]],
  ro:[["<small>Throat speed V2</small>","<small>Throat speed "+S5("V","2")+"</small>"]]},
 nozzle:{ui:[[/<span>Enthalpy drop h1 ([−-]) h2<\/span>/,"<span>Enthalpy drop "+S5("h","1")+" $1 "+S5("h","2")+"</span>"],["<span>Inlet speed V1</span>","<span>Inlet speed "+S5("V","1")+"</span>"]],
  ro:[["<small>Exit speed V2</small>","<small>Exit speed "+S5("V","2")+"</small>"]]},
 "x:math-found-3":{ro:[["<small>Fx</small>","<small>"+S5("F","x")+"</small>"],["<small>Fy</small>","<small>"+S5("F","y")+"</small>"]],
  svg:[[/>F([xy]) \(N\)</g,(m,c)=>">"+T5("F",c," (N)")+"<"]]},
 "x:mat-basics-2":{svg:[[/>σ\/Sy = ([^<]*)</g,(m,r)=>">σ/"+T5("S","y"," = "+r)+"<"]]},
 "x:cool-roche-1":{hint:[[/\(ρp\/ρm\)\^\(1\/3\)/g,"("+S5("ρ","p")+"/"+S5("ρ","m")+")<sup>1/3</sup>"]]},
 "st-moment":{hint:[["x·Fy − y·Fx","x·"+S5("F","y")+" − y·"+S5("F","x")]]},
 /* night-n2: statics friction hints (statics/demos-friction.js prints them through esc(), so no markup there) */
 "st-tip":{hint:[["μs·W","μ<sub>s</sub>·W"]]},"st-ladder":{hint:[["μs·N","μ<sub>s</sub>·N"]]},
 /* the 2D tank picture (v51.js): a thin space keeps the integral sign off the subscript i that TOK5 sets before it */
 pt51:{svg:[["Ki∫e","Ki\u2009∫e"]]}
};
/* lab names, values and hints: a <sub>/<sup> takes no extra line height (the browser's default sub grows the line box,
   so a slider row with a subscript name stood 3-4 px taller than its neighbour); same sizes as part 4 */
try{const s=document.createElement("style");s.id="css403p5";s.textContent=`.demo sub,.demo sup{font-size:.74em;line-height:0}.demo sub{vertical-align:-.25em}.demo sup{vertical-align:.45em}`;document.head.appendChild(s)}catch(e){}
const sw5=(s,L)=>{s=String(s);(L||[]).forEach(([a,b])=>{s=typeof a=="string"?s.split(a).join(b):s.replace(a,b)});return s};
/* 4. TOK5[id] (second pass, night-n2): names typed run-together ("Qh", "Kp", "R1", "Isp") in labs whose text lives in
      index.html or an old layer. Each listed name is set as its first letter plus the rest as a real subscript, wherever
      it stands as a whole word ("ζω_n": the base is the part before "_", for a name written after a product): in the slider, pill and result names (<sub>), the hint (<sub>), the result values (the
      value pass below) and the picture's text (a <tspan> .74 em, dropped .378 em of its own size = .28 em of the line,
      and the text after it brought back with a second tspan, as T5). Only text is touched, never a tag or an attribute,
      so a pill row's aria-label and every onclick keep the plain name. Words are matched whole (not after an
      apostrophe), so "you've" never loses its "ve". */
const TOK5={carnot:"Qh Qc Th Tc",bottleneck:"Rc R1 R2 Ta",resnet:"R1 R2",piston:"V1 V2",rocket:"ve m0 mf",
 "x:aero-propulsion-2":"ve Isp g0","x:aero-propulsion-4":"V0 Ve","x:mech-fluids-2":"V1 V2",
 "x:cam-feeds-1":"Vc","x:cam-feeds-2":"fz","x:cam-feeds-3":"ap ae vf","x:cam-feeds-4":"ae fz","x:cam-feeds-speeds-2":"fz",
 "x:cam-feeds-speeds-3":"Vc",spin110:"vf ae ap",
 cruise51:"Kp",pt51:"Kp Ki",ctAttitude:"Kp Kd",ctQuadAlt:"Kp Ki Kd","x:ctrl-pid-1":"Ki","x:ctrl-pid-2":"Kd","x:ctrl-pid-4":"fs fc",
 alias:"fs",osc50:"ωn ζω_n",ctSpecRegion:"ωd","x:elec-circuits-4":"Rth Vth RL","x:civil-struct-3":"Pcr",
 "x:aero-stability-control-4":"Vt","x:cond-bridge":"Vex","x:elec-motors-drives-2":"ke kt","x:elec-motors-drives-4":"ke kt",
 gears180h:"Fa Ft",cmR2:"St Sr",bolt47:"Fi kb km",mohr32:"σx σy τxy σ1 σ2 θp τmax",shaft110:"τmax",beamshear:"τmax","x:adc-what":"Vref","x:elec-circuits-2":"Vin Vout",
 power208r:"Vin","x:logic-timing":"fmax",c3vec:"vx vy",c3plane:"fx fy",
 obracket:"Kt",msd:"fn",campbell:"kr",unbal:"Fu rc",fold:"fs"};
/* POW5: labs whose names, hint or picture type a power with "^" (e^(−at), 10^x, y^(2/3)): set as a real power, the
   brackets round a whole exponent dropped (e<sup>−at</sup>), as part 4 does for card formulas */
const POW5=["c3curv","c3polarint","deunique","dewron","delap","destep","deimp","detf","desys4","lalu","lareg"];
const TRX5={};
/* tre5(id): a splitter for the lab, or null: text -> [[kind, text], …], kind "t" plain, "b" subscript, "p" power */
function pow5(tx){const o=[];let i=0,c=0;
 for(;;){const j=tx.indexOf("^",c);if(j<1){o.push(["t",tx.slice(i)]);return o}
  let k=j+1,e;
  if(tx[k]=="("){let d=0;for(;k<tx.length;k++){if(tx[k]=="(")d++;else if(tx[k]==")"&&!--d)break}
   if(k>=tx.length){o.push(["t",tx.slice(i)]);return o}e=tx.slice(j+2,k);k++}
  else{const m=/^[−-]?[A-Za-z0-9∞.′]+/.exec(tx.slice(k));if(!m){c=j+1;continue}e=m[0];k+=e.length}
  o.push(["t",tx.slice(i,j)],["p",e]);i=c=k}}
function tre5(id){if(id in TRX5)return TRX5[id];const t=TOK5[id],pw=POW5.includes(id);if(!t&&!pw)return TRX5[id]=null;
 const W="A-Za-z0-9_’'\\u0370-\\u03ff",T=t?t.split(" "):[],cut={};T.forEach(x=>{const i=x.indexOf("_");cut[x.replace("_","")]=i>0?i:1});
 const re=t&&new RegExp("(^|[^"+W+"])("+Object.keys(cut).sort((a,b)=>b.length-a.length).join("|")+")(?!["+W+"])","g");
 return TRX5[id]=tx=>{let o=[];
  if(re){let last=0,mm;re.lastIndex=0;while((mm=re.exec(tx))){const st=mm.index+mm[1].length;const n=cut[mm[2]];o.push(["t",tx.slice(last,st)+mm[2].slice(0,n)],["b",mm[2].slice(n)]);last=st+mm[2].length;re.lastIndex=last}o.push(["t",tx.slice(last)])}
  else o=[["t",tx]];
  if(pw)o=o.flatMap(x=>x[0]=="t"?pow5(x[1]):[x]);
  return o.filter(x=>x[1]!==""||x[0]!="t")}}
const hit5=L=>L.some(x=>x[0]!="t");
/* HTML: only the text between tags, and not inside an existing <sub>/<sup> */
function htm5(h,sp){let d=0;return String(h).replace(/(<[^>]*>)|([^<]+)/g,(m,tg,tx)=>{
 if(tg){const k=/^<(\/?)(sub|sup|script|style)\b/i.exec(tg);if(k)d+=k[1]?-1:1;return tg}
 if(d>0)return tx;const L=sp(tx);if(!hit5(L))return tx;
 return L.map(([k,x])=>k=="b"?"<sub>"+x+"</sub>":k=="p"?"<sup>"+x+"</sup>":x).join("")})}
/* SVG: inside each <text>, the text parts outside a tspan that already sets its own size. A subscript is .74 em, dropped
   .378 em of its own size (.28 em of the line); a power .74 em raised .51 em of its own size (.378 em of the line), as
   bear50's log axis; the text after either is brought back to the line by a second tspan */
function svg5(s,sp){return String(s).replace(/(<text\b[^>]*>)([\s\S]*?)(<\/text>)/g,(m,a,body,z)=>{
 const parts=body.split(/(<[^>]*>)/),stk=[];let pend="",hit=0;
 const out=parts.map(x=>{if(!x)return x;
  if(x[0]=="<"){if(/^<tspan\b/i.test(x)&&!/\/>$/.test(x))stk.push(/font-size/.test(x));else if(/^<\/tspan/i.test(x))stk.pop();return x}
  if(stk.some(Boolean))return x;
  const L=sp(x);if(!hit5(L)){if(pend){const d=pend;pend="";return '<tspan dy="'+d+'">'+x+"</tspan>"}return x}
  hit=1;return L.map(([k,t])=>{let o="";
   if(k=="t"){if(pend){o='<tspan dy="'+pend+'">'+t+"</tspan>";pend=""}else o=t;return o}
   o=(pend?'<tspan dy="'+pend+'"></tspan>':"");pend="";
   if(k=="b"){pend="-.28em";return o+'<tspan dy=".378em" style="font-size:.74em">'+t+"</tspan>"}
   pend=".378em";return o+'<tspan dy="-.51em" style="font-size:.74em">'+t+"</tspan>"}).join("")});
 return hit?a+out.join("")+z:m})}
function prep5(id){const D=typeof DEMOS!="undefined"&&DEMOS[id],F=FIX5[id],re=tre5(id);if(!D||!(F||re)||D.fix5)return;
 ["ui","ro"].forEach(k=>{if((F&&F[k]||re)&&typeof D[k]=="function"){const f=D[k];D[k]=function(){let h=f.apply(this,arguments);if(F&&F[k])h=sw5(h,F[k]);return re?htm5(h,re):h}}});
 if((F&&F.svg||re)&&typeof D.run=="function"){const r0=D.run;D.run=function(){const r=r0.apply(this,arguments);try{if(r&&r.svg){if(F&&F.svg)r.svg=sw5(r.svg,F.svg);if(re&&typeof r.svg=="string")r.svg=svg5(r.svg,re)}}catch(e){}return r};
  /* keep the marks other layers set on run (v351 lb351, v352 pa352, p121 …): they re-wrap any run that lacks theirs on each
     redraw, which would apply their label fixes twice (msd printed "dashed: rest position" twice) */
  for(const k in r0)D.run[k]=r0[k]}
 D.fix5=1}
/* item 2: the hint's "_" names as real subscripts, formula runs flattened (Inter, not Tolerance Math) */
const flat5=sg=>sg.flatMap(x=>x.k=="r"?flat5(x.parts):[x]);
function hint5(el,id){const sp=el&&el.querySelector(".demo .insight > span");if(!sp)return;
 const F=FIX5[id],re=tre5(id);if(F&&F.hint||re){let h=sp.innerHTML;if(F&&F.hint)h=sw5(h,F.hint);if(re)h=htm5(h,re);if(h!=sp.innerHTML)sp.innerHTML=h}
 if(typeof seg403!="function"||typeof node403!="function")return;
 const w=document.createTreeWalker(sp,NodeFilter.SHOW_TEXT),L=[];let t;
 while((t=w.nextNode())){if(t.nodeValue.indexOf("_")>=0&&!(t.parentElement&&t.parentElement.closest("sub,sup")))L.push(t)}
 L.forEach(t=>{const sg=flat5(seg403(t.nodeValue));if(sg.length==1&&sg[0].k=="t")return;t.parentNode.replaceChild(node403(sg),t)})}
try{const _md5=mountDemo;mountDemo=function(el,id){try{prep5(id)}catch(e){}const r=_md5.apply(this,arguments);try{hint5(el,id)}catch(e){}return r}}catch(e){}
/* 3. A result value typed with "_" (st-beam's moment equation, "R_B(4) = 600(1.00)") gets a real subscript. The engine
      writes every value as text on each redraw; this runs right after it in the same task, so nothing is painted in
      between. Only a single letter before the "_" counts, so a code name like max_speed is left alone. */
const SUBV5=/(^|[^A-Za-z0-9_])([A-Za-z\u0391-\u03c9])_([A-Za-z0-9]{1,3})(?![A-Za-z0-9_])/g;
const NEG5=/(^|[\s=(,:≤≥<>≈×·+])-(?=\d|\.\d)/g;
try{const _du5=demoU;demoU=function(p){const r=_du5.apply(this,arguments);
 try{const dm=document.querySelector('.demo[data-p="'+p+'"]'),re=dm&&tre5(dm.dataset.id);
  document.querySelectorAll('.demo[data-p="'+p+'"] > .ro b').forEach(b=>{const t=b.textContent;if(t.indexOf("_")<0&&!re)return;
  const e0=esc(t);let h=e0.replace(SUBV5,"$1$2<sub>$3</sub>");if(re)h=htm5(h,re);if(h!=e0&&b.innerHTML!=h)b.innerHTML=h})
  /* TOK5 in the picture as drawn: label layers that rebuild a label from its plain text after the draw (v259 two259 splits
     "floor … from Rc alone" into two lines) would undo the run() swap, so each drawn label that still shows a listed name
     as plain text is set again, here, in the same task (no flash) */
  const sv=re&&document.getElementById(p+"svg");
  if(sv)sv.querySelectorAll("text").forEach(t=>{if(!hit5(re(t.textContent)))return;const o=t.outerHTML,n=svg5(o,re);
   if(n!=o)t.innerHTML=n.slice(n.indexOf(">")+1,n.lastIndexOf("</text>"))})}catch(e){}
 /* 5. Minus signs in values. 105 of 435 labs printed a negative slider value or result with a hyphen ("-16.1 dB") while
       the phys labs and, since part 6 item 9, the graph ticks use a real minus. A hyphen that starts a number (at the
       start, or after a space, "=", a bracket, a comma or a comparison sign) becomes "−" in the slider values and the
       results, text nodes only. "3-5", "1e-4" and words are left alone. Not in the Programming labs (x:code-…), where
       a value can be code. The engine writes the plain text again on each redraw; this follows it in the same task. */
 try{const dm=document.querySelector('.demo[data-p="'+p+'"]');
  if(dm&&!/^x:code-/.test(dm.dataset.id||""))dm.querySelectorAll(".ro b,.sl > b").forEach(b=>{if(b.textContent.indexOf("-")<0)return;
   const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode())){const x=t.nodeValue,o=x.replace(NEG5,"$1−");if(o!=x)t.nodeValue=o}})}catch(e){}
 return r}}catch(e){}
})();

/* ===== v403 part 6: fixes for labs defined in old layers (found by the night's test readers) =====
   1. rc (elec3): the picture printed fc with one decimal ("159.2 Hz", v133 PIC121.rc) while the readout uses siu()
      ("159 Hz"). The picture now prints siu(fc,"Hz") too, so both read the same at every R and C.
   2. lift (aero1): the graph's axis title was "lift (kN), S = 16 m²". It is "lift (kN)" now, and the wing area moves
      to its own caption line under the chart, left of the x-axis title. Patched on the 2D entry (K3.OLD.lift when the
      3D kit holds it), which the 3D picture's stack also calls, so both paths change.
   3. Graph cursor vs the lock button (key at L = 80, and any x-spec graph whose cursor sits at the right edge): the
      dashed cursor line ran from the plot top (y 14) straight through the v318 padlock over the top-right corner. When
      the cursor is within the lock's width of the right edge (x >= 270), the line now starts at y 28, clear under the lock. */
try{const f=PIC121&&PIC121.rc;if(f)PIC121.rc=function(v){const r=f.apply(this,arguments);try{const fc=1/(2*Math.PI*Math.pow(10,+v.r)*Math.pow(10,+v.c));
 r.g=r.g.replace(/fc = [^<]*/,"fc = "+siu(fc,"Hz"))}catch(e){}return r}}catch(e){}
try{const o=(typeof K3=="object"&&K3&&K3.OLD&&K3.OLD.lift)||DEMOS.lift,_r=o.run;
 o.run=function(v){const r=_r.apply(this,arguments);try{r.svg=r.svg.replace(/(<text[^>]*>)lift \(kN\), S = 16 m²(<\/text>)/,(m,a,b)=>a+"lift (kN)"+b+a.replace(/x="[^"]*"/,'x="8"').replace(/y="[^"]*"/,'y="226"')+"wing area S = 16 m²"+b)}catch(e){}return r}}catch(e){}
try{const _pl6=plotSVG;plotSVG=function(){const s=_pl6.apply(this,arguments);try{return s.replace(/<path d="M([\d.]+) 14V([\d.]+)" stroke="var\(--tx\)" stroke-width="1" stroke-dasharray="3 3"/,(m,x,y)=>+x>=270?m.replace(" 14V"," 28V"):m)}catch(e){return s}}}catch(e){}

/* part 6, round 2 (second reader pass):
   4. Picture and result disagreed on the same number (the readout rounds to 3 significant figures with sig(); the picture
      rounded to a fixed number of decimals). The picture now prints sig(…, 3), the readout's own rounding:
      x:cam-feeds-1 "needs 3183 rpm" vs "3,180 rpm" (n = 1000·Vc/(π·D)); x:ml-learning-1 "mean 57.26" vs "57.3" (mean of the
      five squared errors, same data as the readout); x:civil-struct-1 "each end carries 112.5 kN" vs "113 kN" (q·s·L/2);
      x:civil-struct-2 member "5 kN" vs "5.02 kN" (P/(2 sin θ)) and "thrust 8.7 kN" vs "8.66 kN" (P/(2 tan θ));
      x:civil-struct-3 "Pcr = 49 kN" vs "49.3 kN" (π²EI/(KL)², still in MN from 1000 kN).
   5. x:code-python-2: with no values (start ≥ stop) the "Last value" result read 0, a value range() never produced. It reads
      "—" now, the readouts' mark for no value (the formula gives 0/0 when the count is 0).
   6. x:adc-what: the curve was log10(LSB in mV), so the axis read 2, 0, −2 under "LSB (mV, log scale)" and the dot sat at
      "0" for 0.806 mV. The curve is the LSB itself on the plot's log axis (ylog, as math-found-1), so the ticks read 10², 10⁰, 10⁻².
   7. A minus typed as a hyphen in a value: x:cad-modeling-3 Linkage "M = -3" (big result in the picture); cmKKT hint
      "c = -1" and "-∇f = σ∇g".
   8. ospec: "target 10.00" sat right of the measured (orange) line, 30 px from the dashed target line it names (the label
      tidy pushed it past the orange line). When the measured size is above target the label now ends 4 px left of the
      target line, so nothing lies between a label and its line; below target it stays on the right as before. */
try{const P=PIC121,R3=x=>sig(x,3);
 const wrapG=(k,fn)=>{const o=P[k];if(typeof o!="function")return;P[k]=function(v){const r=o.apply(this,arguments);try{if(r&&typeof r.g=="string")r.g=fn(r.g,v)}catch(e){}return r}};
 wrapG("x:cam-feeds-1",(g,v)=>{const D=+v.D,n=1000*+v.Vc/(Math.PI*D);return g.split(`D ${D} mm needs ${f119(n,0)} rpm`).join(`D ${D} mm needs ${R3(n)} rpm`)});
 wrapG("x:ml-learning-1",(g,v)=>{const w=+v.w,b=+v.b,ys=[3.1,4.9,7.2,8.8,11];let m=0;ys.forEach((y,i)=>{const r=y-(w*(i+1)+b);m+=r*r/5});return g.split(`mean ${f119(m,2)}<`).join(`mean ${R3(m)}<`)});
 wrapG("x:civil-struct-2",(g,v)=>{const P_=+v.P,a=+v.th*Math.PI/180,F=P_/(2*Math.sin(a)),H=P_/(2*Math.tan(a));
  return g.split(`>${f119(F,1)} kN<`).join(`>${R3(F)} kN<`).split(`>thrust ${f119(H,1)} kN<`).join(`>thrust ${R3(H)} kN<`)});
 wrapG("x:civil-struct-3",(g,v)=>{const Pcr=Math.PI**2*+v.E*1000*+v.I*1e6/Math.pow(+v.K*+v.L*1000,2)/1000,big=Pcr>=1000;
  return g.split(`buckles at Pcr = ${big?f119(Pcr/1000,2)+" MN":f119(Pcr,0)+" kN"}`).join(`buckles at Pcr = ${big?R3(Pcr/1000)+" MN":R3(Pcr)+" kN"}`)});
 const c1=PIC85&&PIC85["civil-struct-1"];if(c1&&typeof c1.pic=="function"){const _p=c1.pic;c1.pic=function(v){const s=_p.apply(this,arguments);
  try{const R=+v.q*+v.s*+v.L/2;return s.split(`each end carries ${H85.n(R,1)} kN`).join(`each end carries ${R3(R)} kN`)}catch(e){return s}}}}catch(e){}
try{const B=BUNDLE.flat(3),get=id=>{const l=B.find(x=>x&&x.id==id);return l&&l.demo&&typeof l.demo=="object"?l.demo:null};
 const cp=get("code-python-2"),ro=cp&&cp.readouts&&cp.readouts.find(r=>r.label=="Last value");
 if(ro&&!ro.nan){const n="max(0,ceil((b-a)/s))";ro.f=`(a+(max(1,${n})-1)*s)*${n}/${n}`;ro.nan="none"}
 const ad=get("adc-what"),cv=ad&&ad.curves&&ad.curves[0];if(cv&&cv.f=="log10(V*1000/2^x)"){cv.f="V*1000/2^x";ad.ylog=true}}catch(e){}
try{const f=F352pb["x:cad-modeling-3"];if(f)F352pb["x:cad-modeling-3"]=function(r,v){const o=f.apply(this,arguments);try{if(r&&r.svg)r.svg=r.svg.replace(/>M = -(\d)/,">M = −$1")}catch(e){}return o}}catch(e){}
try{const d=DEMOS.cmKKT;if(d&&d.hint)d.hint=d.hint.replace("c = -1","c = −1").replace(" -∇f = "," −∇f = ")}catch(e){}
try{const d=DEMOS.ospec,_r=d.run;d.run=function(v){const r=_r.apply(this,arguments);
 try{if(+v.m>=10)r.svg=r.svg.replace(/<text x="([\d.]+)" y="([\d.]+)"\s*>target 10\.00<\/text>/,(m,x,y)=>`<text x="${(+x-8).toFixed(1)}" y="${y}" text-anchor="end">target 10.00</text>`)}catch(e){}return r}}catch(e){}

/* part 6, round 3:
   9. Axis numbers: a negative tick label from the graph engines (plotSVG and the mk2D axes, both muted text, class "m") read
      "-500" with a hyphen; it now reads "−500" with a real minus, as the readouts do. Only a whole label that is a number:
      "2.44e-4" style labels are left as they are. One wrapper on each lab's run(), put on at its first draw (demoU), so labs
      built later (the "x:" ones) get it too.
   10. cmKKT: at c = 1, ∇f/2 = (2, 0) is exactly 2∇g, so the blue arrow lay hidden under the orange one and its "∇f/2" label
      floated over nothing. The two arrows now start a quarter unit above and below the point (about 5 px each side), so both
      always show, each with its label on its own side. Same vectors, same numbers.
   11. fold: with the anti-alias corner high (25 kHz) the filter curve runs along the top, and the "tone" / "alias" labels (over
      their arrows) and "fs/2" / "fs" (beside their lines) sat on that dashed curve; the tidy step then pushed "fs/2" past the
      tone arrow. When a label would sit on the curve it moves just below it: "tone" / "alias" beside their arrow tips, "fs/2" /
      "fs" 12 px under the curve on their own line. Arrows, lines and numbers unchanged. */
try{const RX=/<text([^>]*\sclass="(?:[^"]*\s)?m(?:\s[^"]*)?"[^>]*)>-(\d[\d,.]*)<\/text>/g;
 /* the minus is about 2.5 px wider than the hyphen: a label it would push past the picture's edge keeps the hyphen (the tidy step
    would otherwise shove it right, across the axis line) */
 const fits=(a,t)=>{try{const x=+(a.match(/\sx="([-\d.]+)"/)||[])[1],an=(a.match(/text-anchor="(\w+)"/)||[])[1]||"start",w=MC53(t);if(!isFinite(x)||!(w>0))return false;
  const l=an=="end"?x-w:an=="middle"?x-w/2:x;return l>=1&&l+w<=299}catch(e){return false}};
 /* all or none in one picture: if one label must keep its hyphen, they all do ("-0.325" beside "−0.5" read as two signs) */
 const MN=s=>{if(typeof s!="string"||s.indexOf(">-")<0)return s;let ok=true;RX.lastIndex=0;
  const o=s.replace(RX,(m,a,n)=>{if(!fits(a,"−"+n))ok=false;return `<text${a}>−${n}</text>`});return ok?o:s};
 const _du=demoU;demoU=function(p){try{const box=document.querySelector(`.demo[data-p="${p}"]`),D=box&&DEMOS[box.dataset.id];
  if(D&&typeof D.run=="function"&&!D.run._mn403){const _r=D.run,w=function(){const r=_r.apply(this,arguments);try{if(typeof r=="string")return MN(r);if(r&&typeof r.svg=="string")r.svg=MN(r.svg)}catch(e){}return r};/* keep the marks older layers set on run (v351 lb351, v352 pa352 …): they wrap again any run without theirs */
   for(const k in _r)w[k]=_r[k];w._mn403=1;D.run=w}}catch(e){}
  return _du.apply(this,arguments)}}catch(e){}
try{const d=XD39.find(z=>z.id=="cmKKT"),L=d&&d.spec&&d.spec.layers;if(L){const vf=L.find(o=>o.t=="vec"&&o.dx=="cc+1"),vg=L.find(o=>o.t=="vec"&&o.dx===2);
 if(vf&&vg&&vf.y0===0&&vg.y0===0){vf.y0=.25;vg.y0=-.25}}}catch(e){}
try{const d=DEMOS.fold,_r=d.run;d.run=function(v){const r=_r.apply(this,arguments);
 try{const L=14,R=290,B=150,X=f=>L+f/40*(R-L),cY=f=>24+Math.min(60,10*Math.log10(1+Math.pow(f/v.fc,2*v.o)))/60*(B-24),H=1/Math.sqrt(1+Math.pow(v.f/v.fc,2*v.o)),tip=B-Math.max((B-30)*H,4);
  let s=r.svg;const on=(f,y)=>Math.abs(y-4-cY(f))<9;   /* text centre about 4 px above its baseline */
  if(on(v.f,tip-6)){const fa=Math.abs(v.f-v.fs*Math.round(v.f/v.fs)),right=fa<=v.f;
   s=s.replace(/<text x="([-\d.e]+)" y="([-\d.e]+)" text-anchor="middle"\s*>tone<\/text>/,(m,x)=>`<text x="${(+x+(right?6:-6)).toFixed(1)}" y="${(tip+9).toFixed(1)}" text-anchor="${right?"start":"end"}">tone</text>`)
    .replace(/<text x="([-\d.e]+)" y="([-\d.e]+)" text-anchor="middle"\s*>alias<\/text>/,(m,x)=>`<text x="${(+x+(right?-6:6)).toFixed(1)}" y="${(tip+9).toFixed(1)}" text-anchor="${right?"end":"start"}">alias</text>`)}
  const fa0=Math.abs(v.f-v.fs*Math.round(v.f/v.fs)),arw=[X(v.f)].concat(v.f>v.fs/2+1e-9?[X(fa0)]:[]);
  [["fs/2",v.fs/2],["fs",v.fs]].forEach(([t,f])=>{if(f>40||!on(f,28)||arw.some(a=>a>X(f)&&a<X(f)+30))return;   /* an arrow right of the line, under where the label would go: leave it to the tidy step */s=s.replace(new RegExp(`<text x="([-\\d.e]+)" y="28"([^>]*)>${t.replace("/","\\/")}<\\/text>`),(m,x,a)=>`<text x="${x}" y="${(cY(f)+12).toFixed(1)}"${a}>${t}</text>`)});
  r.svg=s}catch(e){}return r}}catch(e){}
/* 13. x:mat-basics-3: the result "Aluminum vs steel 1.02 ×" sat under a picture saying aluminum needs 0.98 kg per kg of steel,
   and read as a contradiction. The number is aluminum's index over steel's (E/ρ: 25.93 / 25.48 = 1.018 for a tie rod; √E/ρ:
   3.099 / 1.802 = 1.720 for a beam), the reciprocal of the mass in the picture (1 / 1.018 = 0.98). Its name now says so. The lab
   spells it "Aluminum" everywhere (bars, picture), so the name does too. */
try{const l=BUNDLE.flat(3).find(x=>x&&x.id=="mat-basics-3"),ro=l&&l.demo&&l.demo.readouts&&l.demo.readouts.find(r=>r.label=="Aluminum vs steel");if(ro)ro.label="Index: aluminum ÷ steel"}catch(e){}
/* 12. c3cross: each vector's name sat 6 px up and right of its tip, so with b along +x (b at 0° or 360°) "b" landed on the
   parallelogram's far edge, next to a. Each name now sits 11 px off its own tip on the side away from the other vector
   (outside the parallelogram), centred. */
try{const d=DEMOS.c3cross,_r=d.run;d.run=function(v){const r=_r.apply(this,arguments);
 try{const R=Math.PI/180,A=[+v.la*Math.cos(+v.ta*R),+v.la*Math.sin(+v.ta*R)],Bv=[+v.lb*Math.cos(+v.tb*R),+v.lb*Math.sin(+v.tb*R)];
  const mv=(s,nm,p,q)=>s.replace(new RegExp(`<text x="([-\\d.]+)" y="([-\\d.]+)"\\s*>${nm}<\\/text>`),(m,x,y)=>{const tx=+x-6,ty=+y+6,L=Math.hypot(p[0],p[1])||1;
   let n=[p[1]/L,p[0]/L];if(n[0]*q[0]-n[1]*q[1]>0)n=[-n[0],-n[1]];   /* screen y points down: a vector (x, y) is (x, -y) on screen */
   const u=[p[0]/L,-p[1]/L],cx=tx+n[0]*11+u[0]*3,cy=ty+n[1]*11+u[1]*3;return `<text x="${cx.toFixed(1)}" y="${(cy+4).toFixed(1)}" text-anchor="middle">${nm}</text>`});
  r.svg=mv(mv(r.svg,"a",A,Bv),"b",Bv,A)}catch(e){}return r}}catch(e){}

/* ===== last section: What's new, Test recent fixes cards, and the card target for the Developer page ===== */
try{NEWS.unshift({d:"2026-12-25",t:[
 "Formulas in lessons, guidebooks and Poke show real subscripts, in the maths font. Lab sliders, results and pictures do too: K with a small p, not Kp.",
 "Lab pictures: beam forces are drawn to one scale, shaft labels sit beside what they name, the bolted joint's plates squeeze together as Preload rises, and graph axes use a real minus sign.",
 "Labs: where a picture and the result under it rounded the same number differently, they now agree. The mass sliders in Orbits and The rolling race now change a number.",
 "Small fixes to the lesson end screen, What's new, word definitions and the delete-account message."]})}catch(e){}

/* ["dev403"]: Settings > Developer (the Lab panel row is the first thing there for an owner) */
try{const _tg403=tfGo48;tfGo48=function(i){const it=TF48[i];
 if(it&&it.go&&it.go[0]=="dev403"){try{closeSheet(true)}catch(e){}SS=null;settings();try{SET269.open("dev")}catch(e){}return}
 return _tg403.apply(this,arguments)}}catch(e){}

const TF403=typeof C389!="function"?[]:[
 C389("b403","panel403","Labs: new layout",["lab","mech-machine-2"],"the Stress across a twisted shaft lab (tap Open)",
  "look at the panel under the picture; drag every slider end to end; tap Numbers, then tap it again; tap Explain; then open Field calc from the tab bar and come straight back",
  "the lab's name is in white at the top; a line in words (Status, Within allowable) sits right under the picture; each slider has its name on the left and its value in blue on the right; the numbers are behind one Numbers button, and opening it brings the rows up clear of the tab bar without making the picture smaller; while you drag, only the knob, its value and the picture change; back from Field calc the lab is as you left it",
  "a name cut off with three dots, a value on two lines, anything under the picture jumping while you drag, opened numbers hidden behind the tab bar, or sliders reset after Field calc"),
 C389("b403","switch403","Lab layout: owner switch",["dev403"],"Settings, Developer, the Lab panel row (tap Open; owner access must be on)",
  "tap Old and open any lab from the Lab tab; come back and tap New; then tap Results together",
  "Old shows labs as they were in the last build; New shows the new layout; Results together puts the line in words with the numbers, under the sliders; the choice is still set after you close and reopen the app",
  "no Lab panel row, or a lab that looks the same under Old and New"),
 C389("b403","sub403","Lessons: real subscripts",["les","mech-gear-2"],"the Gear ratio lesson (tap Open): its cards and the explanation after a question",
  "read the cards; answer the first question and read the explanation",
  "names such as N out, n in and T out show the second part small and below the line, and a whole formula is set in the maths font, with the same line spacing as before",
  "an underscore still showing in a formula, lines pushed apart by a subscript, or (in a Programming lesson) a name like max_speed that lost its underscore"),
 C389("b403","pics403","Lab pictures: one force scale, labels by their part",["lab","st-eq-3"],"the Reactions on a beam lab (tap Open), then the Power, speed and size lab in Mechanics of materials",
  "in the beam lab set Load P to 1000 and move the load end to end; in the shaft lab move Power end to end",
  "the load arrow is longer than a reaction whenever the load is the bigger force, and the reactions read R with a small A and a small B (in the picture and under Numbers); in the shaft lab T sits above its own curved arrow, the diameter's line reaches the shaft without crossing that arrow, and no lines of text float at the top of the picture",
  "a 600 N arrow drawn shorter than a 450 N one, R_A with an underscore, T away from its curved arrow, or a label's line crossing an arrow"),
 C389("b403","names403","Labs: letters with real subscripts",["lab","mech-thermodynamics-4"],"the Carnot limit lab (tap Open), then the Spindle speed and tool size lab in CAM",
  "read the slider names and the labels in the picture; in the CAM lab compare the picture's rpm with the result under it",
  "T has a small h and a small c beside the sliders and Q has them in the picture; in the CAM lab V has a small c; every slider row is as tall as its neighbours; the picture's rpm and the result show the same rounded number",
  "Th, Qc or Vc run together, a small letter touching the next one, one slider row taller than the rest, or 3183 in the picture beside 3,180 in the result"),
 C389("b403","ui403","Small fixes: end screen, What's new, definitions",["learn"],"the end of any lesson, the What's new sheet in Settings, and a word with a dotted underline in a question",
  "finish a lesson; open What's new; in a question tap a word with a dotted underline",
  "the end screen says Daily goal once and has no second Next in line; What's new shows each note once; the definition card opens beside the word without covering it",
  "a repeated line, a repeated note, or a definition card on top of its word")];
try{const out=["fr389","keys389","wo389","play389","fr391r"],gone=[];
 for(let i=TF48.length-1;i>=0;i--)if(TF48[i]&&out.includes(TF48[i].k))gone.unshift(...TF48.splice(i,1));
 if(typeof TF48OLD383!="undefined")TF48OLD383.unshift(...gone);
 TF48.unshift(...TF403)}catch(e){}
