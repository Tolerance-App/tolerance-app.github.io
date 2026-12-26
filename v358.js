/* ===== v358 (2026-12-16): first run v2 (docs/ONBOARDING_PLAN.md, mockups approved by Seth on Dec 16) =====
   Seth: "the first slide should be a welcome landing page, not a demo"; "these are their only 3 free courses, they should be
   the one to pick them … the Netflix one where they ask for your 3 top shows"; course rows show the name only.
   1. The v302 pager (#fr302, re-skinned by v333) now has 4 pages, found by name: wel → goals → pick → work.
        wel    Welcome: icon, "Tolerance", headline, one line, "Show me how it works". "Welcome back." with Keychain picks.
        goals  "What should Tolerance help you with?" 6 multi-select rows (keys class, zero, sharp, talk, job, english).
        pick   "Pick 3 free courses": pinned title + counter; Engineering Basics (free, never counted; ticked after
               zero/english); 2 suggestions (SUG358 + merge rule); every other course by field, name only. Same pick
               logic as before (FR302.sel / FR302.tog / FR302.basics / Keychain wait and kcApply302).
        work   "Let the app do the math": a look-alike of the solver drawn inside the pager (never the real one; no SS, no
               CALC): 3 guided taps (empty box, 3 m/s² chip, Solve), quiet Skip; then "Give me a tour" / "I'll explore
               on my own". Replay: one button "Back to Settings".
      The nozzle teaser is no longer mounted in the pager (it stays in the Lab).
   2. Both endings save through the unchanged FR302.finish (3 picks, Keychain write, every field as before) and land on
      Learn with no lesson started (first176 answers null during the finish so it calls learn(); RS_BOOT cleared).
      st.ob176 stays "goal" (the soft Premium offer after lesson 1 still fires once). Only when the finish really saved:
      new add-only st.help358 (ticked goal keys) and st.end358 ("tour" | "explore"); a finished practice run marks the
      first-number-question tip shown (seen178.calc + st.tips.tools, as v178 does). New installs no longer write st.why.
      No event is logged: ev/{id} only takes a fixed field list (firestore.rules hasOnly), and rules stay unchanged.
   3. Tour (only after "Give me a tour"): 5 coach176 stops chained across Learn → Lab → Field calc → Learn (a coach mark
      ends quietly on a view change, cv178, so each screen's steps start after it has drawn). lab/field/practice are
      marked seen first so their own pop-ups never double up. A "Skip tour" pill sits on the overlay. Ends on Learn with a
      short pulse on the first lesson circle (none with reduced motion). Nothing is stored, so a closed app never resumes it.
   4. First-visit pop-ups: Lab and Field calc are one short step each (the old Field calc step 2 framed .fct276, 0 px tall);
      Practice shows none but is still marked seen (dots178). Friends unchanged.
   5. The real solver's hint "Leave exactly one box empty." reads "Leave one variable empty." (svDraw wrapper). */
try{FB.ver="b358"}catch(e){}

const SUG358={class:["statics","phys1a"],zero:["mech","aero"],sharp:["ctrl","design"],talk:["vocab","gdt"],job:["design","mfg"],english:["vocab","mech"]};
const GO358=[
 ["class","Pass my classes",'<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6v4.2c0 1.3 2.5 2.7 5.5 2.7s5.5-1.4 5.5-2.7v-4.2M21.5 9.5v5.5"/>'],
 ["zero","Start from zero",'<path d="M12 21v-8.5M12 12.5c0-3.6-2.6-6-7.5-6 0 4 2.6 6 7.5 6zM12 15c0-3 2.2-5 7-5 0 3.4-2.2 5-7 5z"/>'],
 ["sharp","Sharpen what I know",'<path d="M4 20l1-4.2L16.4 4.4a1.4 1.4 0 012 0l1.2 1.2a1.4 1.4 0 010 2L8.2 19zM14 6.8l3.2 3.2"/>'],
 ["talk","Talk shop with engineers",'<path d="M4.5 4.5h9a2 2 0 012 2v5a2 2 0 01-2 2H9l-3.5 3v-3h-1a2 2 0 01-2-2v-5a2 2 0 012-2z"/><path d="M18.5 9.5h1a2 2 0 012 2v4.5a2 2 0 01-2 2h-1v2.5l-3-2.5h-3"/>'],
 ["job","Get ready for the job",'<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V5.5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/>'],
 ["english","Learn engineering English",'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3.2 3.2 14.8 0 18M12 3c-3.2 3.2-3.2 14.8 0 18"/>']];
const W358={goals:new Set(),bUser:0,step:0,skip:0,end:null,busy:0};
const rm358=()=>{try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch(e){return false}};
const ck358=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const calcIc358=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7"/><g fill="currentColor" stroke="none"><circle cx="9.3" cy="12.3" r="1.25"/><circle cx="14.7" cy="12.3" r="1.25"/><circle cx="9.3" cy="16.7" r="1.25"/><circle cx="14.7" cy="16.7" r="1.25"/></g></svg>`;

/* two suggestions: the first course of each ticked goal (row order), then the second ones; none ticked: Mechanical, Aerospace */
function sug358(){const g=GO358.map(x=>x[0]).filter(k=>W358.goals.has(k)),out=[];
 [0,1].forEach(i=>g.forEach(k=>{const id=SUG358[k][i];if(out.length<2&&!out.includes(id)&&has302(id))out.push(id)}));
 ["mech","aero"].forEach(id=>{if(out.length<2&&!out.includes(id)&&has302(id))out.push(id)});return out}

/* ---------- pages ---------- */
function wel358(){const back=kcL302().length>0;
 return `<div class="p8-wel"><img src="icon-512.png" alt="" width="96" height="96"><p class="p8-nm">Tolerance</p>
 <h1>${back?"Welcome back.":"Engineering, a few minutes a day."}</h1>
 <p class="p8-sub">Short lessons, models you can play with,<br class="p8-br"> and a calculator that knows your units.</p></div>`}
function goals358(){return `<h1>What should Tolerance help you with?</h1><p class="p8-sub">Pick as many as you like.</p>
 <div class="p8-goals" role="group" aria-label="What should Tolerance help you with">${GO358.map(([k,n,ic])=>{const on=W358.goals.has(k);
  return `<button class="p8-goal" role="checkbox" aria-checked="${on}" data-g="${k}" onclick="FR302.goal358('${k}')"><svg class="p8-gi" viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><span>${E302(n)}</span><i class="p8-ck">${on?ck358:""}</i></button>`}).join("")}</div>`}
function row358(s,o){o=o||{};const on=s.id==BASICS176?FR302.basics:FR302.sel.has(s.id);
 return `<button class="f-row p8-row${o.dim&&!on?" p8-dim":""}" role="checkbox" aria-checked="${on}"${o.fixed?` aria-disabled="true"`:""} onclick="FR302.tog('${E302(s.id)}')">${sIcon(s)}<span class="f-grow">${E302(s.n)}${o.line?`<small>${E302(o.line)}</small>`:""}</span><i class="p8-ck">${on?ck358:""}</i></button>`}
function pick358(){const n=FR302.sel.size,B=sub302(BASICS176),L=kcL302(),full=n>=3;
 const head=(t,c)=>`<div class="p8-hd"><h1>${t}</h1><span class="p8-cnt${c==3?" p8-ok":""}">${c} of 3</span></div>`;
 if(kcPend302())return head("Pick 3 free courses",n)+`<p class="p8-sub">One moment…</p>`;
 const note=FR302.replay?`<p class="f-note">A replay: your courses stay as they are.</p>`:"";
 const bas=B&&has302(B.id)?`<p class="p8-lab">Free for everyone · not counted</p><div class="p8-rows">${row358(B,{line:"New to engineering? Start here."})}</div>`:"";
 if(L.length>=3)return `<div class="kc302">${head("Your 3 free courses",3)}<p class="p8-sub">You picked these on this iPhone before, so they stay the same. Premium opens every course.</p>${note}${bas}
  <p class="p8-lab">Your free courses</p><div class="p8-rows">${L.map(sub302).filter(Boolean).map(s=>row358(s,{fixed:1})).join("")}</div></div>`;
 const rec=sug358().filter(id=>!L.includes(id)),r=s=>row358(s,{dim:full,fixed:L.includes(s.id)});
 const mine=L.length?`<p class="p8-sub">Your earlier pick${L.length>1?"s":""} on this iPhone stay${L.length>1?"":"s"}.</p><p class="p8-lab">Picked before</p><div class="p8-rows">${L.map(sub302).filter(Boolean).map(r).join("")}</div>`:"";
 const g=groups302(rec.concat(L));
 return `<div${L.length?` class="kc302"`:""}>${head("Pick 3 free courses",n)}${mine}${note}${bas}
 ${rec.length?`<p class="p8-lab p8-sug">Suggested for you</p><div class="p8-rows">${rec.map(sub302).filter(Boolean).map(r).join("")}</div>`:""}
 ${g.map(([f,s])=>`<p class="p8-lab">${E302(f)}</p><div class="p8-rows">${s.map(r).join("")}</div>`).join("")}</div>`}
function work358(){const s=W358.step,done=s>=3,tip=(k,t)=>!done&&!W358.skip&&s==k?`<span class="p8-tip" role="status">${t}</span>`:"";
 const bx=(k,sym,val,cls,on)=>`<button class="p8-bx${val?" p8-f":""} ${cls||""}" data-b="${k}" aria-label="${sym}${val?" = "+val.replace(/<[^>]+>/g," "):", empty"}" ${on?"":`tabindex="-1"`} onclick="FR302.wk358('${k}')"><span class="p8-val">${val||""}</span><span class="p8-sym">${sym}</span>${k=="a"?tip(0,"Tap the empty box"):""}</button>`;
 const aV=s>=2||done?"3":"",fV=done?`6<small>N</small>`:"";
 const fin=done?(W358.skip?`<div class="p8-fin"><h2>Meet Work it out.</h2><p class="p8-sub">It does the math for you. It’s under every number question.</p>`
  :`<div class="p8-fin"><h2>That’s Work it out.</h2><p class="p8-sub">It’s under every number question.</p>`)+`<div class="p8-wio" aria-hidden="true">${calcIc358}<span>Work it out</span></div></div>`:"";
 return `<h1>Let the app do the math</h1><div class="p8-wk${done?" p8-done":""}">
 <div class="p8-qb"><b>Q</b> A 2 kg cart speeds up at 3 m/s². What force is pushing it?</div>
 <div class="p8-card"><h3>Newton’s second law</h3><p class="p8-hint">Leave one variable empty.</p>
 <div class="p8-eqp"><div class="p8-eq">${bx("F","F",fV,done?(W358.skip?"":"p8-glow"):s==2?"p8-want":"",0)}<span class="p8-op">=</span>${bx("m","m","2","",0)}<span class="p8-op">·</span>${bx("a","a",aV,s==0&&!done?"p8-glow":s==1?"p8-sel":s==2?"p8-sel":"",s==0&&!done)}</div>
 <button class="p8-solve${s==2&&!done?" p8-go p8-glow":""}" ${s==2&&!done?"":`tabindex="-1"`} onclick="FR302.wk358('solve')">Solve${tip(2,"Tap Solve")}</button></div></div>
 <div class="p8-gap"></div>
 <div class="p8-given"><span>Given</span><span class="p8-chip p8-used" aria-hidden="true">2<small>kg</small></span><button class="p8-chip${s>=2||done?" p8-used":""}${s==1&&!done?" p8-glow":""}" ${s==1&&!done?"":`tabindex="-1"`} aria-label="3 metres per second squared" onclick="FR302.wk358('chip')">3<small>m/s²</small>${tip(1,"Now tap 3 m/s²")}</button></div>
 ${fin}</div>`}
Object.assign(BUILD302,{wel:wel358,goals:goals358,pick:pick358,work:work358});

/* ---------- taps ---------- */
FR302.goal358=function(k){if(W358.goals.has(k))W358.goals.delete(k);else W358.goals.add(k);
 if(!W358.bUser)FR302.basics=!!sub302(BASICS176)&&has302(BASICS176)&&(W358.goals.has("zero")||W358.goals.has("english"));
 FR302.paint("goals",1);FR302.paint("pick");FR302.foot()};
FR302.wk358=function(k){const s=W358.step;if(s>=3)return;
 if(s==0&&k=="a")W358.step=1;else if(s==1&&k=="chip")W358.step=2;else if(s==2&&k=="solve")W358.step=3;else return;
 try{if(typeof hap=="function")hap("light")}catch(e){}
 FR302.paint("work",1);FR302.top();FR302.foot()};
FR302.skip358=function(){if(W358.step>=3)return;W358.skip=1;W358.step=3;FR302.paint("work");FR302.top();FR302.foot()};
FR302.end358=function(e){if(W358.busy)return;W358.end=e=="tour"?"tour":"explore";FR302.finish()};
try{const _t=FR302.tog;FR302.tog=function(id){if(id==BASICS176)W358.bUser=1;const r=_t.apply(this,arguments);try{FR302.paint("pick",1);FR302.foot()}catch(e){}return r}}catch(e){}

/* ---------- frame: replaces v333's top/can/foot/next/go (go is v302's own body: v333's version clamps by index) ---------- */
FR302.top=function(){const t=document.getElementById("fr302top");if(!t)return;const i=FR302.i,p=FR302.pages[i];
 const x=FR302.replay?`<button class="f-x" aria-label="Close" onclick="FR302.quit()">${ICX302("x")}</button>`:"";
 if(!i){t.innerHTML=x;t.className="fr-top p8-top0";return}t.className="fr-top";
 const skip=p=="work"&&!FR302.replay&&W358.step<3?`<button class="p8-skip" onclick="FR302.skip358()">Skip</button>`:"";
 t.innerHTML=`<button class="f-back" aria-label="Back" onclick="FR302.go(${i-1})">${ICX302("back")}</button>`+
  `<div class="p8-bar" role="img" aria-label="Step ${i} of 3">${[1,2,3].map(k=>`<i class="${k<=i?"p8-on":""}"></i>`).join("")}</div>`+skip+x};
FR302.can=function(){const p=FR302.pages[FR302.i];
 if(p=="pick")return FR302.sel.size==3&&!kcPend302();if(p=="work")return W358.step>=3;return true};
FR302.foot=function(){const f=document.getElementById("fr302foot");if(!f)return;const p=FR302.pages[FR302.i],n=FR302.sel.size;
 if(p=="work"){f.className="fr-foot p8-wfoot";if(W358.step<3){f.innerHTML=`<div class="p8-ph" aria-hidden="true"></div>`;return}
  f.innerHTML=FR302.replay?`<button class="fr-btn" onclick="FR302.quit()">Back to Settings</button>`
   :`<button class="fr-btn" onclick="FR302.end358('tour')">Give me a tour</button><button class="p8-quiet" onclick="FR302.end358('explore')">I’ll explore on my own</button>`;return}
 f.className="fr-foot";
 const lab=p=="wel"?"Show me how it works":p=="goals"?(W358.goals.size?"Continue":"Skip"):p=="pick"?(n>=3?"Continue":n==0?"Pick 3":`Pick ${3-n} more`):"Continue";
 f.innerHTML=`<button class="fr-btn" ${FR302.can()?"":"disabled"} onclick="FR302.next()">${lab}</button>`};
FR302.next=function(){if(!FR302.can())return;if(FR302.i<FR302.pages.length-1)FR302.go(FR302.i+1)};
FR302.go=function(i,anim){i=Math.max(0,Math.min(FR302.pages.length-1,i|0));FR302.i=i;const tr=document.getElementById("fr302track");if(!tr)return;
 if(FR302.pages[i]=="pick")FR302.paint("pick",1);
 if(anim===false||rm358()){tr.style.transition="none";void tr.offsetWidth}tr.style.transform=`translateX(${-i*100}%)`;if(anim===false||rm358()){void tr.offsetWidth;tr.style.transition=""}
 document.querySelectorAll("#fr302 .fr-pg").forEach((s,k)=>{s.setAttribute("aria-hidden",k!=i);s.inert=k!=i});
 FR302.top();FR302.foot()};

/* ---------- start: our pages, no nozzle canvas ---------- */
try{const _s=FR302.start;FR302.start=function(replay){
 V333.pages=["wel","goals","pick","work"];Object.assign(W358,{goals:new Set(),bUser:0,step:0,skip:0,end:null,busy:0});
 if(replay)try{(Array.isArray(st.help358)?st.help358:[]).forEach(k=>{if(SUG358[k])W358.goals.add(k)})}catch(e){}
 const nm=window.nzMount177,ns=window.nzSet177;window.nzMount177=function(){};window.nzSet177=function(){};
 let r;try{r=_s.apply(this,arguments)}finally{window.nzMount177=nm;window.nzSet177=ns}
 try{V333.nud=3;const el=document.getElementById("fr302");if(el)el.classList.add("p8");
  FR302.pages.forEach(p=>FR302.paint(p));FR302.go(0,false);
  if(typeof kcLoad304=="function")kcLoad304().then(()=>{if(!up302())return;kcApply302();FR302.paint("wel");FR302.paint("pick",1);FR302.foot()}).catch(()=>{})}catch(e){}
 return r}}catch(e){}

/* ---------- the one save point: unchanged FR302.finish, then Learn (no lesson), then the new add-only fields ---------- */
try{const _f=FR302.finish;FR302.finish=function(){
 if(FR302.replay||W358.busy)return _f.apply(this,arguments);
 const was=!!st.fr302,f0=first176;let mine=false;try{mine=!was&&!FR302.busy&&FR302.sel.size==3&&fresh176()&&!kcPend302()}catch(e){}
 W358.busy=1;let r;
 try{first176=function(){return null}; r=_f.apply(this,arguments)}finally{first176=f0;W358.busy=0}
 try{if(mine&&st.fr302){
  st.help358=GO358.map(x=>x[0]).filter(k=>W358.goals.has(k));st.end358=W358.end||"explore";
  if(W358.step>=3&&!W358.skip){if(!st.seen178||typeof st.seen178!="object")st.seen178={};st.seen178.calc=1;st.tips=st.tips||{};st.tips.tools=1}
  if(st.end358=="tour"){if(!st.seen178||typeof st.seen178!="object")st.seen178={};["lab","field","practice"].forEach(k=>st.seen178[k]=1)}
  save();
  try{RS_BOOT=false}catch(e){}
  if(st.end358=="tour")setTimeout(tour358,650)}}catch(e){}
 return r}}catch(e){}

/* ---------- tour: 5 stops, chained screen by screen ---------- */
const T358={on:0};
/* review fix: under 360 px wide (iPhone SE Display Zoom) Field calc has no nav fold (.fcs321, v321); its tabs sit on top
   (.fct276). With no target, v252 skipped the step: the tour flashed Field calc and the first-visit pop-up was used up unseen */
const vis358=e=>{try{return !!e&&e.getBoundingClientRect().height>0}catch(x){return false}};
const fcNav358=()=>{const a=document.querySelector(".nav .fcs321");return vis358(a)?a:null};
const fcT358=()=>{const b=document.querySelector("#fc276 .fct276");return fcNav358()||(vis358(b)?b:null)};
function coachT358(steps,end){if(!T358.on)return;try{coach176(steps,end)}catch(e){return}
 try{if(!CO176)return;const o=CO176.o,b=document.createElement("button");b.className="sk358";b.type="button";b.textContent="Skip tour";
  const fc=view=="field"&&!!fcNav358();if(view=="field")b.classList.add(fc?"sk358f":"sk358b");
  b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();skipT358()});o.appendChild(b);if(fc)skF358(b)}catch(e){}}
/* Field calc (360 px and up): the pill sits in the header row, in the gap between the title and RAD, centred on that row */
function skF358(b){try{const t=document.querySelector(".fch276 h1"),r=document.querySelector(".fch276 .fcdeg276");if(!t||!r)throw 0;
 const a=t.getBoundingClientRect(),q=r.getBoundingClientRect(),w=b.getBoundingClientRect().width;
 if(q.left-10-w<a.right+8)throw 0;b.style.top=(q.top+q.height/2-b.offsetHeight/2)+"px";b.style.right=(innerWidth-q.left+10)+"px"}
 catch(e){b.classList.remove("sk358f");b.classList.add("sk358b")}}
function skipT358(){T358.on=0;try{coachEnd176(true)}catch(e){}try{if(view!="learn"&&!SS)learn()}catch(e){}}
/* review fix: the overlay is down between screens; if a lesson, sheet or other screen opened in that gap, the tour ends quietly
   (it used to fire on the lesson, and its last step called learn() under an open lesson) */
function freeT358(v){try{return view==v&&!SS&&!$("#scrim")&&!(typeof CO176!="undefined"&&CO176)}catch(e){return false}}
function laterT358(fn,ms,v){setTimeout(()=>{if(!T358.on)return;if(!freeT358(v)){T358.on=0;return}fn()},ms||500)}
function tour358(){if(!freeT358("learn"))return;T358.on=1;
 coachT358([{el:"#curnode .node",round:true,pad:18,t:"Your path",p:"Each circle is one short lesson.",cta:"Tap to continue"},
  {el:".subpill",pad:4,scroll:false,t:"Your courses",p:"Switch between them here.",cta:"Tap to continue"}],
 ()=>{if(!T358.on)return;try{lab()}catch(e){}
  laterT358(()=>coachT358([{el:".labrow",pad:6,t:"Lab",p:"Models you can drag and play with. No questions.",cta:"Tap to continue"}],
  ()=>{if(!T358.on)return;try{field()}catch(e){}
   laterT358(()=>coachT358([{el:fcT358,pad:6,scroll:false,t:"Field calc",p:"A calculator that knows units, with every equation in the app.",cta:"Tap to continue"}],
   ()=>{if(!T358.on)return;try{learn()}catch(e){}
    laterT358(()=>coachT358([{el:"#curnode .node",round:true,pad:18,t:"Start here",p:"Your first lesson takes about 3 minutes.",cta:"Tap to finish"}],
    ()=>{if(!T358.on)return;T358.on=0;pulse358()}),600,"learn")}),550,"field")}),550,"lab")})}
function pulse358(){try{if(view!="learn"||SS)return;if(rm358())return;const n=document.querySelector("#curnode .node");if(!n)return;
 n.classList.remove("pl358");void n.offsetWidth;n.classList.add("pl358");setTimeout(()=>{try{n.classList.remove("pl358")}catch(e){}},2600)}catch(e){}}

/* ---------- first-visit pop-ups: one short step each (outermost, so v247/v313's longer steps never come back) ---------- */
try{const _tr=tour178;tour178=function(k,steps,delay){
 if(k=="practice"){try{if(!seen178("practice")){mark178("practice");dots178()}}catch(e){}return}
 const one=k=="lab"?[{el:".labrow",pad:6,t:"Lab",p:"Models you can drag and play with. No questions.",cta:"Tap to close"}]
  :k=="field"?[{el:fcT358,pad:6,scroll:false,t:"Field calc",p:"A calculator that knows units, with every equation in the app.",cta:"Tap to close"}]:null;
 if(!one)return _tr.apply(this,arguments);
 if(seen178(k))return;setTimeout(()=>{try{if(seen178(k)||quiet178()||view!=k)return;   /* view: left the screen within the delay (review fix) */mark178(k);try{dots178()}catch(e){}coach176(one)}catch(e){}},delay||450)}}catch(e){}

/* ---------- the real solver says the same words as the practice run ---------- */
try{const _sd=svDraw;svDraw=function(){try{if(CALC.sv&&CALC.sv.msg=="Leave exactly one box empty.")CALC.sv.msg="Leave one variable empty."}catch(e){}
 const r=_sd.apply(this,arguments);
 try{document.querySelectorAll(".svmsg").forEach(m=>{if(m.textContent=="Leave exactly one box empty.")m.textContent="Leave one variable empty."})}catch(e){}return r}}catch(e){}

/* ---------- Settings: the Replay intro line names the new steps ---------- */
try{const _set=settings;settings=function(){const r=_set.apply(this,arguments);
 try{const s=document.querySelector("#wlrow small");if(s)s.textContent="The first-time setup: your goals, 3 courses and Work it out"}catch(e){}return r}}catch(e){}

/* ---------- CSS (scoped to the pager and the tour) ---------- */
try{const s=document.createElement("style");s.id="css358";s.textContent=`
#fr302.p8 .fr-top{height:calc(var(--sat) + 52px);padding:calc(var(--sat) + 4px) var(--gut) 0}
#fr302.p8 .f-back{left:6px;bottom:2px;width:48px;height:48px}
#fr302.p8 .f-x{right:6px;bottom:2px;width:48px;height:48px}
#fr302 .p8-bar{position:absolute;left:68px;right:68px;bottom:24px;height:4px;display:flex;gap:6px}
#fr302 .p8-bar i{flex:1;border-radius:2px;background:var(--s3);transition:background .3s}
#fr302 .p8-bar i.p8-on{background:var(--blue)}
#fr302 .p8-skip{position:absolute;right:6px;bottom:2px;height:48px;min-width:48px;padding:0 14px;border:0;background:none;color:var(--mu);font-size:15px;font-weight:600;cursor:pointer}
#fr302.p8 h1{font-size:27px;line-height:1.18;font-weight:800;letter-spacing:-.01em;margin:4px 0 8px}
#fr302 .p8-sub{color:var(--mu);font-size:15.5px;line-height:22px;margin:0}
/* 1 welcome */
#fr302 .p8-wel{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding-bottom:92px}
#fr302 .p8-wel img{width:96px;height:96px;border-radius:22px;display:block}
#fr302 .p8-nm{font-size:22px;font-weight:800;letter-spacing:-.01em;margin:14px 0 0;line-height:30px}
#fr302.p8 .p8-wel h1{font-size:30px;line-height:37px;margin:46px 0 12px;max-width:300px}
#fr302 .p8-wel .p8-sub{font-size:16.5px;line-height:24px;max-width:350px}
@media (max-width:359px){#fr302 .p8-wel .p8-br{display:none}}
/* 2 goals */
#fr302 .p8-goals{display:flex;flex-direction:column;gap:10px;margin-top:22px}
#fr302 .p8-goal{display:flex;align-items:center;gap:14px;width:100%;height:60px;padding:0 16px;border-radius:14px;border:1.5px solid var(--line);background:var(--s1);font-weight:700;font-size:16.5px;text-align:left;cursor:pointer;transition:border-color .15s,background .15s}
#fr302 .p8-goal>span{flex:1;min-width:0}
#fr302 .p8-gi{flex:none;width:24px;height:24px;fill:none;stroke:var(--mu);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#fr302 .p8-goal[aria-checked="true"],#fr302 .p8-row[aria-checked="true"]{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--s1))}
#fr302 .p8-goal[aria-checked="true"] .p8-gi{stroke:var(--blue)}
#fr302 .p8-ck{flex:none;width:24px;height:24px;border-radius:50%;border:2px solid color-mix(in srgb,var(--mu) 45%,var(--s3));display:grid;place-items:center;color:#0B0E13}
#fr302 .p8-ck svg{width:14px;height:14px}
#fr302 [aria-checked="true"]>.p8-ck{background:var(--blue);border-color:var(--blue)}
/* 3 courses: the title and counter stay pinned while the list scrolls */
#fr302 .fr-pg[data-p="pick"]{padding-top:0;padding-bottom:28px}
#fr302 .p8-hd{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;margin:0 calc(-1 * var(--gut));padding:4px var(--gut) 8px;background:var(--bg)}
#fr302 .p8-hd::after{content:"";position:absolute;left:0;right:0;top:100%;height:14px;background:linear-gradient(var(--bg),transparent);pointer-events:none}
#fr302.p8 .p8-hd h1{margin:0}
#fr302 .p8-cnt{flex:none;font-size:14px;font-weight:700;color:var(--mu);background:var(--s2);border-radius:99px;padding:4px 11px;line-height:20px;font-family:"JetBrains Mono",ui-monospace,monospace;font-variant-numeric:tabular-nums}
#fr302 .p8-cnt.p8-ok{background:color-mix(in srgb,var(--blue) 18%,transparent);color:var(--blue)}
#fr302 .p8-lab{font-size:12px;line-height:16px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--fa);margin:20px 2px 8px}
#fr302 .p8-lab.p8-sug{color:var(--orange)}
#fr302 .p8-rows{display:flex;flex-direction:column;gap:8px}
#fr302 .f-row.p8-row{min-height:64px;padding:8px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--s1);box-shadow:none;font-weight:700;font-size:16px;line-height:21px;transition:border-color .15s,background .15s,opacity .15s}
#fr302 .f-row.p8-row small{font-weight:500;font-size:13px;line-height:18px}
#fr302 .f-row.p8-row.p8-dim{opacity:.38}
#fr302 .f-row.p8-row[aria-checked="true"]{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--s1));box-shadow:none}
#fr302 .kc302>.p8-sub{margin:0 0 4px}
/* 4 Work it out, the practice run (the solver's parts drawn at 44 px) */
#fr302 .p8-wk{padding:10px 16px 0;margin:0 calc(-1 * var(--gut) + 4px)}
#fr302 .p8-qb{border:1px solid var(--line);background:var(--s1);border-radius:12px;padding:10px 14px;font-size:15.5px;line-height:22px;font-weight:600}
#fr302 .p8-qb b{color:var(--blue);font-weight:800}
#fr302 .p8-card{margin-top:10px;border:1px solid var(--blue);background:color-mix(in srgb,var(--blue) 7%,var(--bg));border-radius:14px;padding:12px}
#fr302 .p8-card h3{margin:0;font-size:15px;line-height:20px;font-weight:700;color:var(--blue)}
#fr302 .p8-hint{margin:4px 0 8px;text-align:right;font-size:14px;line-height:20px;font-weight:700}
#fr302 .p8-eqp{background:color-mix(in srgb,var(--bg) 70%,#000);border-radius:10px;padding:14px 10px 14px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px}
:root[data-theme=light] #fr302 .p8-eqp{background:var(--s2)}
#fr302 .p8-eq{display:flex;align-items:center;font-family:Cambria,"Times New Roman",serif}
#fr302 .p8-op{margin:0 9px;font-size:21px;line-height:26px}
#fr302 .p8-bx{position:relative;min-width:44px;height:44px;padding:0 8px;border-radius:8px;border:1.5px solid color-mix(in srgb,var(--mu) 30%,var(--line));background:var(--s2);display:flex;flex-direction:column;align-items:center;justify-content:center;font:inherit;color:var(--tx);cursor:default}
#fr302 .p8-bx .p8-val:empty{display:none}
#fr302 .p8-bx .p8-sym{font-style:italic;font-size:23px;line-height:28px}
#fr302 .p8-bx.p8-f{border-color:color-mix(in srgb,var(--blue) 40%,var(--line))}
#fr302 .p8-bx.p8-f .p8-val{font-size:19px;line-height:23px;white-space:nowrap;font-family:"JetBrains Mono",ui-monospace,monospace}
#fr302 .p8-bx.p8-f .p8-val small{font-size:15px;margin-left:3px}
#fr302 .p8-bx.p8-f .p8-sym{font-size:11px;line-height:14px;color:var(--mu)}
#fr302 .p8-bx.p8-sel{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 18%,var(--s2))}
#fr302 .p8-bx.p8-want{border:1.5px dashed var(--orange);background:color-mix(in srgb,var(--orange) 9%,var(--s2))}
#fr302 .p8-glow{border-color:var(--blue)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--blue) 40%,transparent),0 0 0 8px color-mix(in srgb,var(--blue) 14%,transparent),0 0 26px color-mix(in srgb,var(--blue) 50%,transparent);cursor:pointer}
#fr302 .p8-wk:not(.p8-done) .p8-glow{animation:glow358 1.6s ease-in-out infinite}
@keyframes glow358{50%{box-shadow:0 0 0 3px color-mix(in srgb,var(--blue) 30%,transparent),0 0 0 11px color-mix(in srgb,var(--blue) 8%,transparent),0 0 18px color-mix(in srgb,var(--blue) 35%,transparent)}}
#fr302 .p8-solve{position:relative;flex:none;height:44px;padding:0 17px;border-radius:99px;border:1.5px solid transparent;display:flex;align-items:center;font:700 14.5px/1 Inter,system-ui,sans-serif;background:var(--s3);color:var(--fa);cursor:default}
#fr302 .p8-solve.p8-go{background:var(--blue);color:#0B0E13;cursor:pointer}
#fr302 .p8-gap{height:70px}
#fr302 .p8-done .p8-gap{height:24px}
#fr302 .p8-given{display:flex;align-items:center;gap:8px;padding-left:4px}
#fr302 .p8-given>span:first-child{color:var(--mu);font-size:14px;font-weight:600;margin-right:4px}
#fr302 .p8-chip{position:relative;height:44px;padding:0 14px;border-radius:10px;border:1.5px solid color-mix(in srgb,var(--blue) 35%,var(--line));background:color-mix(in srgb,var(--blue) 10%,var(--s1));display:flex;align-items:center;font:700 16px/1 "JetBrains Mono",ui-monospace,monospace;color:var(--tx);cursor:default}
#fr302 .p8-chip small{font:500 13.5px/1 Inter,system-ui,sans-serif;color:var(--mu);margin-left:7px}
#fr302 .p8-chip.p8-used{opacity:.38}
#fr302 .p8-tip{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;background:var(--s1);border:1px solid color-mix(in srgb,var(--blue) 45%,var(--line));border-radius:12px;padding:9px 14px;font:700 15px/20px Inter,system-ui,sans-serif;font-style:normal;color:var(--tx);z-index:3;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.35)}
#fr302 .p8-tip::before{content:"";position:absolute;left:50%;top:-6px;width:10px;height:10px;margin-left:-5px;background:inherit;border-left:1px solid color-mix(in srgb,var(--blue) 45%,var(--line));border-top:1px solid color-mix(in srgb,var(--blue) 45%,var(--line));transform:rotate(45deg)}
#fr302 .p8-bx>.p8-tip,#fr302 .p8-solve>.p8-tip{top:calc(100% + 40px)}
#fr302 .p8-solve>.p8-tip{left:auto;right:0;transform:none}#fr302 .p8-solve>.p8-tip::before{left:auto;right:30px}
#fr302 .p8-chip>.p8-tip{top:calc(100% + 15px)}
#fr302 .p8-fin{margin:44px 4px 0}
#fr302 .p8-fin h2{font-size:22px;line-height:30px;font-weight:800;letter-spacing:-.01em;margin:0 0 6px}
#fr302 .p8-wio{display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 16px 0 12px;margin-top:20px;border-radius:10px;border:1px dashed color-mix(in srgb,var(--blue) 45%,var(--line));color:var(--blue);font-weight:700;font-size:15.5px}
#fr302 .p8-wio svg{width:20px;height:20px}
#fr302 .p8-ph{height:52px}
#fr302.p8 .fr-track{transition-duration:.3s}
#fr302 .p8-quiet{display:flex;align-items:center;justify-content:center;width:100%;height:48px;margin:6px 0 -8px;border:0;background:none;color:var(--mu);font-weight:700;font-size:16px;cursor:pointer}
@media (max-height:700px){#fr302 .p8-gap{height:58px}#fr302 .p8-fin{margin-top:14px}#fr302 .p8-wio{margin-top:12px}#fr302.p8 .p8-wel h1{margin-top:30px}#fr302 .p8-goals{margin-top:16px}#fr302 .fr-pg[data-p="goals"]{padding-bottom:4px}}
@media (max-width:350px){#fr302 .p8-op{margin:0 5px}#fr302 .p8-solve{padding:0 12px}#fr302 .p8-eqp{padding:12px 8px}#fr302 .p8-goal{font-size:15.5px;gap:10px;padding:0 12px}#fr302 .p8-wk{margin:0 -12px}}
@media (prefers-reduced-motion:reduce){#fr302 .p8-wk .p8-glow{animation:none!important}#fr302 .p8-goal,#fr302 .f-row.p8-row,#fr302 .p8-bar i{transition:none}}
/* tour: Skip pill (its own target; on Field calc it sits under the header, clear of RAD and help) and the end pulse */
.co176 .sk358{position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);right:12px;z-index:2;height:36px;padding:0 14px;border-radius:99px;border:1px solid var(--line);background:var(--s1);color:var(--tx);font:700 14px/1 Inter,system-ui,sans-serif;cursor:pointer}
.co176 .sk358::after{content:"";position:absolute;left:-4px;right:-4px;top:-4px;bottom:-4px}
.co176 .sk358.sk358f{top:calc(env(safe-area-inset-top,0px) + 8px)}
.co176 .sk358.sk358b{top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 16px)}
.node.pl358{animation:pl358 .8s ease-in-out 3}
@keyframes pl358{50%{transform:scale(1.1)}}
@media (prefers-reduced-motion:reduce){.node.pl358{animation:none}}`;document.head.appendChild(s)}catch(e){}

try{NEWS.unshift({d:"2026-12-16",t:["A new first run: say what you want help with, pick your 3 free courses from the whole list, try Work it out, then take a short tour or explore on your own."]})}catch(e){}
try{TF48.unshift({b:"b358",k:"fr358",t:"New first run",c:"Settings → Replay intro: Welcome, What should Tolerance help you with?, Pick 3 free courses (Engineering Basics on top, 2 suggestions, then every course), then the Work it out practice (tap the empty box, 3 m/s², Solve). The last button says Back to Settings. Nothing you set changes.",go:["intro"]})}catch(e){}
