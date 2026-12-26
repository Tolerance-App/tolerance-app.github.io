/* ===== v267 (2026-12-07): ask who you are once; one-word unit line on question and card screens (docs/TESTFLIGHT_ROUND_PLAN.md, P5) =====
   Seth (TestFlight): "Does it ask you twice for who you are? on the intro and then on the home screen." and "condense the
   topic unit stuff at the top of questions. Ex: Mechanical > gears > Spur gears and their parts. Just say Gears?"
   1. WHO. Two prompts write the same field, st.who (same keys: hs/stu/eng/adult from the first run, plus eng/stu/adult/young
      from the beta sheet): v176 who176 (full screen, first run) and the b7 beta sheet whoSheet(true) ("Welcome to the beta" on
      Home after 2 lessons, v167). The sheet only shows when st.who is empty. This layer keeps st.who in a backup key
      (localStorage tol_who267, new) and restores it whenever it is missing (a sync or restore that drops the field), and never
      shows the Home sheet once the first run was done (st.ob176 / st.picks). Settings > "I am" is unchanged. No st field removed.
   2. UNIT LINE. crumbHTML drew "Field > branch > lesson title". Now one quiet line: the branch (unit) name only, e.g. "Gears".
      Dropped when it repeats a heading already on the screen; none in placement. */
const WHOK267="tol_who267";
function keep267(){try{
 if(st.who){if(localStorage.getItem(WHOK267)!=st.who)localStorage.setItem(WHOK267,st.who)}
 else{const b=localStorage.getItem(WHOK267);if(b&&String(b).split("+").every(k=>FB.who.some(w=>w[0]==k))){st.who=b;save()}}
}catch(e){}}
const asked267=()=>{try{return !!(st.who||st.ob176||(st.picks&&st.picks.length))}catch(e){return false}};
try{const _ws=whoSheet;whoSheet=function(first){if(first){keep267();if(asked267())return}return _ws.apply(this,arguments)}}catch(e){}
try{const _sw=setWho;setWho=function(){const r=_sw.apply(this,arguments);keep267();return r}}catch(e){}
try{const _s176=save176;save176=function(){const r=_s176.apply(this,arguments);keep267();return r}}catch(e){}
try{const _l267=learn;learn=function(){keep267();return _l267.apply(this,arguments)}}catch(e){}
try{keep267()}catch(e){}

/* ---- 2. unit line ---- */
try{const s=document.createElement("style");s.id="css267";s.textContent=`.crumb.crumb267{margin:2px auto 8px;font-size:12px;font-weight:600;letter-spacing:.01em;color:var(--fa)}
.crumb.crumb267 b{font-weight:inherit;color:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;document.head.appendChild(s)}catch(e){}
const norm267=t=>String(t||"").replace(/\s+/g," ").trim().toLowerCase();
function unit267(){try{
 if(!SS||SS.kind=="place")return"";let l=SS.l;
 if(!l){const x=SS.qs&&SS.qs[SS.i],r=x&&x.key&&typeof QX!="undefined"&&QX[x.key];if(r)l=r.l}
 const b=(SS.kind=="review"&&SS.u&&SS.u.br)||(l&&l.br)||"";
 return String(b).trim()}catch(e){return""}}
try{crumbHTML=function(){const u=unit267();return u?`<div class="crumb crumb267" aria-label="Unit"><b>${esc(u)}</b></div>`:""}}catch(e){}
try{const _b267=bare;bare=function(){const r=_b267.apply(this,arguments);
 try{const c=document.querySelector(".lesson .crumb267");if(c){const t=norm267(c.textContent);
  if([...document.querySelectorAll(".lesson h1,.lesson h2,.lesson h3,.lesson .kick")].some(e=>norm267(e.textContent)==t||String(e.textContent).split("·").some(x=>norm267(x)==t)))c.remove()}}catch(e){}return r}}catch(e){}
