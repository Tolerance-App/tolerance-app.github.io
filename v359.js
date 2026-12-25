/* ===== v359 (2026-12-16): three first-lesson fixes from the b358 playtests =====
   Reports: design/playtest/reports/2026-12-16-on-novice-skimmer-d10-fresh-tour.md and
   2026-12-16-on-hs-curious-d10-rev358-fresh-explore.md. All three reproduced headless on basics-units-1 at 390 x 844.
   1. Match: the two columns are shuffled on their own (ML, MR from the per-session copy in showQ), so once every pair
      was found all rows were green but each row still showed an unrelated left and right ("m (milli) | 1000"). After a
      wrong pairing the user was told "Not quite" and never saw what goes with what. Now, once the last pair is found,
      the right column re-orders so each row is one true pair (x.MR = x.ML; x is the session copy, so the question,
      its key and its stats are untouched). Waits 380 ms so v171's pop on the last pair plays first.
   2. Start sheet XP: "Start lesson +60 XP" promised 10 XP for every question, but XP is 10 per RIGHT answer
      (4 of 6 right = +40, which the result screen shows correctly as "XP earned +40"; bonuses are listed apart).
      The promise now reads "up to +60 XP" on the Start / Practice again / Start review button and v303's locked-lesson
      head. How XP is awarded is unchanged. v315's live-count rewrite still matches the "+N XP" inside it.
   3. Order: with 5 items at 390 x 844 the last 2 chips sat under the fixed Check bar (only 3 visible). Order
      questions with 5+ items get slimmer empty slots and chips, and when every label is short (14 characters or
      fewer) the chip bank is two columns. Longer labels keep one column (only the slimmer slots). Nothing else moves. */
try{FB.ver="b359"}catch(e){}

/* ---- 1. match: show the true pairs once every pair is found ---- */
try{const _mt359=matchTap;matchTap=function(side,i){const r=_mt359.apply(this,arguments);
 try{const x=SS&&SS.qs&&SS.qs[SS.i],m=SS&&SS.m,qi=SS&&SS.i;
  if(x&&x.t=="match"&&m&&!m.al359&&x.pairs&&Object.keys(m.done).length==x.pairs.length){m.al359=1;
   setTimeout(()=>{try{if(SS.m!==m||SS.i!==qi||!document.getElementById("mgrid"))return;
    x.MR=x.ML.slice();renderMatch();
    document.querySelectorAll("#mgrid .opt").forEach(b=>{b.disabled=true;b.classList.add("al359")});
    const g=document.getElementById("mgrid");if(g)g.setAttribute("aria-label","Correct pairs, one per row")}catch(e){}},380)}}catch(e){}
 return r}}catch(e){}

/* ---- 2. start sheets: "up to +N XP" (N = 10 per right answer) ---- */
function xp359(h){try{if(typeof h!="string"||h.indexOf(" XP</span>")<0)return h;
 return h.replace(/(onclick="(?:startLesson|startReview)\([^)]*\)"[^>]*>[^<]*<span class="mono">)\+(\d+) XP<\/span>/g,"$1up to +$2 XP</span>")
  .replace(/(<span class="xp303 mono">)\+(\d+) XP<\/span>/g,"$1up to +$2 XP</span>")}catch(e){return h}}
try{const _sh359=sheet;sheet=function(h){try{arguments[0]=xp359(h)}catch(e){}return _sh359.apply(this,arguments)}}catch(e){}

/* ---- 3. order: 5+ items fit above the Check bar ---- */
try{const _ro359=renderOrder;renderOrder=function(){const r=_ro359.apply(this,arguments);
 try{const x=SS.qs[SS.i],ob=document.getElementById("ordbox");if(ob&&x&&x.it){const big=x.it.length>=5;
  ob.classList.toggle("c359",big);const bk=ob.querySelector(".obank");
  if(bk)bk.classList.toggle("two359",big&&x.it.every(o=>String(o.t||"").length<=14))}}catch(e){}
 return r}}catch(e){}
try{document.head.insertAdjacentHTML("beforeend",`<style>
#ordbox.c359 .oslot{min-height:46px;padding:3px 5px}
#ordbox.c359 .chip{padding:9px 12px}
#ordbox.c359 .otray{margin-bottom:10px}
#ordbox.c359 .hint{margin:0 0 10px}
#ordbox .obank.two359{grid-template-columns:1fr 1fr}
</style>`)}catch(e){}

try{NEWS.unshift({d:"2026-12-16",t:["Match questions show the right pairs side by side once you finish. Lesson start says “up to” the XP you can earn (10 per right answer). Long order questions fit on the screen."]})}catch(e){}
try{TF48.unshift({b:"b359",k:"first359",t:"First lesson fixes",c:"Engineering Basics, SI units and prefixes. Start sheet button says “up to +60 XP”. Match (question 3): pair one wrong on purpose, then finish; each row now shows a true pair (micro with 1/1 000 000). Order (question 5): all 5 chips show above Check without scrolling.",go:["lesson","basics-units-1"]})}catch(e){}
