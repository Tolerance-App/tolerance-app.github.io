/* ===== v302 (2026-12-08): one-flow first run (Seth picked mockup A) =====
   A brand-new install (fresh176) sees one full-screen pager instead of who176 → pick176 → intro177 → tour176 → lesson →
   paywall → goal sheet. Dots on top, pages slide sideways with a swipe or the big button:
     1 Which describes you?   2 Pick 3 courses   3 Nozzle teaser (picture, slider, 3-tap question)   4 Daily goal → "Start lesson 1".
   Back: the arrow top left, or a swipe right; choices are kept. Swipes that start on the slider or the picture never page.
   st fields written once, on "Start lesson 1", with the same setter logic as before (no field renamed or removed):
     save176 (v176.js:84): st.picks (exactly 3, only here), st.subj (Basics first when ticked, the free extra), st.cur/focus,
       st.who, st.seenNews; v267 keep267 (who backup); goalSet176 (v176.js:125): st.goal + hInit();
     done176 + v236 (Basics first): st.welcomed=WLLOC, st.placed=1, st.splash=today(), st.cur/focus="basics" when ticked;
     st.ob176="goal" so the old after-lesson hook fires, plus st.fr302=1 (new, add-only: "goal already picked here").
     st.rem.next=2 (v228's reminder ask waits for the 2nd finished lesson; only set when not set yet).
   Then the first lesson starts directly (first176()). No tour for new users.
   After lesson 1, back on Learn: only the soft paywall (paywall271("onboard"), when the paywall is live), st.ob176="done",
   and Learn. No goal sheet (the goal was picked on page 4). Older saves mid-onboarding (ob176 "tour"/"goal" without
   st.fr302) keep the old path. Settings → Appearance → Replay intro plays this pager as a preview: nothing is written,
   st.picks never changes; the last button says Back to Settings. The v300 flag-tip rule (none until ob176=="done") holds. */

try{const s=document.createElement("style");s.id="css302";s.textContent=`

#fr302{position:fixed;inset:0;z-index:9000;background:var(--bg);color:var(--tx);display:flex;flex-direction:column;
 font:500 16px/1.45 Inter,system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden;
 --sat:env(safe-area-inset-top,0px);--sab:env(safe-area-inset-bottom,0px);--gut:20px}
#fr302 *{box-sizing:border-box}
#fr302 button{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
#fr302 .fr-top{flex:none;display:flex;align-items:center;justify-content:center;gap:12px;position:relative;height:calc(var(--sat) + 38px);padding:calc(var(--sat) + 6px) var(--gut) 0}
#fr302 .f-back,#fr302 .f-x{position:absolute;bottom:0;width:44px;height:38px;border:0;background:none;border-radius:10px;display:grid;place-items:center;color:var(--mu);cursor:pointer}
#fr302 .f-back{left:8px}#fr302 .f-x{right:8px}
#fr302 .f-back svg,#fr302 .f-x svg{width:22px;height:22px}
#fr302 .fr-view{flex:1;min-height:0;overflow:hidden;position:relative}
#fr302 .fr-track{display:flex;height:100%;transition:transform .42s var(--sp-soft,cubic-bezier(.2,.8,.2,1));will-change:transform}
#fr302 .fr-pg{flex:0 0 100%;width:100%;height:100%;overflow-y:auto;overflow-x:hidden;padding:4px var(--gut) 16px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y}
#fr302 .fr-pg.f-fixed{overflow:hidden}
#fr302 .fr-foot{flex:none;padding:10px var(--gut) calc(var(--sab) + 12px);position:relative}
#fr302 .fr-foot::before{content:"";position:absolute;left:0;right:0;top:-20px;height:20px;background:linear-gradient(transparent,var(--bg));pointer-events:none}
#fr302 .fr-btn{display:flex;align-items:center;justify-content:center;text-align:center;padding:0 16px;margin:0;width:100%;height:52px;border:0;border-radius:12px;background:var(--blue);color:#0B0E13;font-weight:800;font-size:17px;
 box-shadow:0 3px 0 var(--blueD);transition:background .2s,color .2s,box-shadow .2s;cursor:pointer}
#fr302 .fr-btn:disabled{background:var(--s2);color:var(--fa);box-shadow:0 3px 0 var(--lockD,#171C24)}
#fr302 h1{font-size:28px;line-height:1.15;font-weight:800;letter-spacing:-.01em;margin:6px 0 6px}
#fr302 .f-sub{color:var(--mu);font-size:15px;margin:0 0 18px}
#fr302 .f-note{color:var(--orange);font-size:13px;font-weight:700;margin:-10px 0 14px}
#fr302 .f-lab{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--fa);margin:18px 0 8px}
#fr302 .f-dots{display:flex;gap:6px;margin:0 auto}
#fr302 .f-dots i{width:8px;height:8px;border-radius:4px;background:var(--s3);transition:width .3s,background .3s}
#fr302 .f-dots i.f-on{width:22px;background:var(--blue)}
#fr302 .f-dots i.f-done{background:color-mix(in srgb,var(--blue) 45%,var(--s3))}
#fr302 .f-rows{display:flex;flex-direction:column;gap:10px}
#fr302 .f-row{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:10px 14px;border-radius:12px;border:2px solid var(--line);
 background:var(--s1);text-align:left;font-weight:800;font-size:16px;box-shadow:0 2px 0 var(--line);cursor:pointer}
#fr302 .f-row .f-grow{flex:1;min-width:0}
#fr302 .f-row small{display:block;color:var(--mu);font-weight:600;font-size:13px;margin-top:1px}
#fr302 .f-row .f-ck{width:22px;height:22px;flex:none;color:var(--blue);display:grid;place-items:center}
#fr302 .f-row .f-ck svg{width:22px;height:22px}
#fr302 .f-row[aria-checked="true"]{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--s1));box-shadow:0 2px 0 var(--blueD)}
#fr302 .f-row .f-num{font-family:"JetBrains Mono",ui-monospace,monospace;font-weight:700;font-size:18px;width:44px;flex:none}
#fr302 .f-row .sico{flex:none}
#fr302 .f-row[aria-disabled="true"]{cursor:default}
#fr302 .f-free{font-size:12px;font-weight:700;color:var(--orange);background:color-mix(in srgb,var(--orange) 14%,transparent);border-radius:99px;padding:3px 9px;flex:none}
#fr302 .f-cnt{display:inline-block;vertical-align:middle;font-size:14px;font-weight:800;padding:3px 10px;border-radius:99px;background:var(--s2);color:var(--mu);margin-left:6px;font-family:"JetBrains Mono",ui-monospace,monospace}
#fr302 .f-cnt.f-ok{background:color-mix(in srgb,var(--blue) 18%,transparent);color:var(--blue)}
#fr302 .f-nz{display:flex;flex-direction:column;height:100%}
#fr302 .f-nzwrap{position:relative;flex:1 1 0;min-height:170px;max-height:290px}
#fr302 .f-nzwrap #fr302nz,#fr302 .f-nzwrap .nz177,#fr302 .f-nzwrap .nzc177{height:100%}
#fr302 .f-nzwrap .nzc177{border-radius:16px}
#fr302 .f-nzwrap .nz177{margin:0;padding:0}
#fr302 .f-sl{flex:none;margin:12px 0 0;padding:10px 14px 8px;border-radius:14px;background:var(--s1);border:1px solid var(--line)}
#fr302 .f-sl-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;white-space:nowrap;height:22px}
#fr302 .f-sl-lab{font-size:14px;font-weight:600;color:var(--mu);overflow:hidden;text-overflow:ellipsis}
#fr302 .f-sl-val{font-family:"JetBrains Mono",ui-monospace,monospace;font-variant-numeric:tabular-nums;font-weight:700;font-size:17px;color:var(--tx);display:inline-block;width:4ch;text-align:right;flex:none}
#fr302 .f-sl-rail{position:relative;height:38px;display:flex;align-items:center}
#fr302 .f-sl-ticks{position:absolute;left:14px;right:14px;top:50%;height:16px;margin-top:-8px;pointer-events:none}
#fr302 .f-sl-ticks i{position:absolute;top:0;width:2px;height:16px;margin-left:-1px;border-radius:1px;background:var(--s3)}
#fr302 input.f-slr{-webkit-appearance:none;appearance:none;position:relative;z-index:1;width:100%;height:40px;margin:0;background:transparent;cursor:pointer;touch-action:pan-y}
#fr302 input.f-slr::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--blue) 0 var(--p,5%),var(--s3) var(--p,5%) 100%)}
#fr302 input.f-slr::-moz-range-track{height:8px;border-radius:4px;background:var(--s3)}
#fr302 input.f-slr::-moz-range-progress{height:8px;border-radius:4px;background:var(--blue)}
#fr302 input.f-slr::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-10px;border-radius:50%;background:#F4F7FB;border:3px solid var(--blue);box-shadow:0 2px 0 var(--blueD),0 4px 12px rgba(0,0,0,.45)}
#fr302 input.f-slr::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#F4F7FB;border:3px solid var(--blue)}
#fr302 input.f-slr:active::-webkit-slider-thumb{transform:scale(1.08)}
#fr302 input.f-slr:focus-visible{outline:none}
#fr302 input.f-slr:focus-visible::-webkit-slider-thumb{outline:3px solid color-mix(in srgb,var(--blue) 45%,transparent);outline-offset:2px}
#fr302 .f-sl-ends{display:grid;grid-template-columns:3ch 1fr 3ch;align-items:center;height:18px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px;color:var(--fa);white-space:nowrap}
#fr302 .f-sl-ends span:last-child{text-align:right}
#fr302 .f-exit{text-align:center;font-family:Inter,system-ui,sans-serif;font-size:12px;color:var(--mu);visibility:hidden}
#fr302 .f-exit b{font-family:"JetBrains Mono",ui-monospace,monospace;font-weight:700;font-size:13px;color:var(--tx);display:inline-block;min-width:9ch;text-align:left;margin-left:4px}
#fr302 .f-nz.f-done .f-exit{visibility:visible}
#fr302 .f-q{font-size:18px;line-height:1.3;font-weight:800;margin:14px 0 10px;flex:none}
#fr302 .f-taps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:none}
#fr302 .f-tap{position:relative;height:52px;padding:0 6px;border-radius:12px;border:2px solid var(--line);background:var(--s1);box-shadow:0 2px 0 var(--line);
 font-weight:800;font-size:15px;line-height:1.1;display:flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;cursor:pointer}
#fr302 .f-tap svg{position:absolute;top:-9px;right:-7px;width:22px;height:22px;padding:3px;border-radius:50%;color:#0B0E13;stroke-width:3}
#fr302 .f-tap.f-ok svg{background:var(--ok)}#fr302 .f-tap.f-no svg{background:var(--bad)}
#fr302 .f-tap.f-ok{border-color:var(--ok);color:var(--ok);background:var(--okBg);box-shadow:0 2px 0 var(--okD)}
#fr302 .f-tap.f-no{border-color:var(--bad);color:var(--bad);background:var(--badBg);box-shadow:0 2px 0 var(--badD)}
#fr302 .f-tap:disabled:not(.f-ok):not(.f-no){opacity:.5}
#fr302 .f-fbk{flex:none;height:46px;margin:12px 0 0;font-size:15px;line-height:23px;color:var(--tx);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#fr302 .f-fbk b.f-ok{color:var(--ok)}#fr302 .f-fbk b.f-no{color:var(--bad)}
#fr302 .f-fbk svg{width:15px;height:15px;vertical-align:-2px;margin-right:4px}
@media (prefers-reduced-motion:reduce){#fr302 .fr-track,#fr302 .f-dots i{transition:none}}`;document.head.appendChild(s)}catch(e){}

const FR302={i:0,replay:0,who:null,sel:new Set(),basics:false,ans_:null,goal:30,sl:9,busy:0,pages:["who","pick","nz","goal"]};
const SL302={min:5,max:80,ticks:[20,40,60]};
const TAPS302=[["Slows down",0],["Speeds up",1],["Same speed",0]];
const GOALS302=(()=>{try{return GOALS}catch(e){return [[10,"Light"],[30,"Steady"],[60,"Serious"],[100,"Intense"]]}})();
const ICX302=k=>{try{return IC[k]||""}catch(e){return ""}};
const E302=v=>esc(String(v));
const has302=id=>SUB.some(s=>s.id==id)&&LS.some(l=>l.sub==id);
const sub302=id=>SUB.find(s=>s.id==id);
const up302=()=>!!document.getElementById("fr302");

/* ---------- state (same rules as whoPick176 / tog176) ---------- */
/* b304 (Keychain, survives delete + reinstall): picks this iPhone made before are ticked and fixed, same rule as kcSel304.
   kcPend302: the Keychain read is still out (≤ 2 s, kcAsk304); never true on the website or builds without the handler. */
function kcPend302(){try{return typeof kcH304=="function"&&!!kcH304()&&!KC304.read}catch(e){return false}}
function kcL302(){try{return typeof kcPicks304=="function"?kcPicks304().slice(0,3):[]}catch(e){return []}}
function kcApply302(){const L=kcL302();if(L.length){const rest=[...FR302.sel].filter(x=>!L.includes(x)&&x!=BASICS176);FR302.sel=new Set(L.concat(rest).slice(0,3))}return L}
FR302.pickWho=function(k){if(FR302.who!=k){FR302.who=k;FR302.sel=new Set((REC176[k]||[]).filter(has302).slice(0,3));FR302.basics=has302(BASICS176)&&(k=="hs"||k=="adult");kcApply302()}
 FR302.paint("who",1);FR302.paint("pick");FR302.paint("goal");FR302.foot()};
FR302.tog=function(id){if(id==BASICS176){FR302.basics=!FR302.basics;FR302.paint("pick",1);FR302.paint("goal");return}
 if(kcPend302())return;const L=kcL302();if(L.length&&(L.includes(id)||L.length>=3)){try{toast48("Your free courses stay the same on this iPhone.")}catch(e){}return}
 if(FR302.sel.has(id))FR302.sel.delete(id);else if(FR302.sel.size>=3){try{toast48("That's 3. Untick one to swap it.")}catch(e){}return}else FR302.sel.add(id);
 FR302.paint("pick",1);FR302.paint("goal");FR302.foot()};
FR302.setGoal=function(g){FR302.goal=g;FR302.paint("goal",1)};
/* the lesson "Start lesson 1" will open: first176 + v236 (Basics first when ticked), before anything is saved */
function first302(){try{const ok=l=>!isDone(l)&&isOpen(l);if(FR302.basics){const b=LS.find(l=>l.sub==BASICS176&&ok(l));if(b)return b}
 const id=[...FR302.sel][0];return id?LS.find(l=>l.sub==id&&ok(l))||null:null}catch(e){return null}}

/* ---------- pages ---------- */
function who302(){return `<h1>Which describes you?</h1><p class="f-sub">We'll suggest courses to start with. You choose.</p>
 <div class="f-rows" role="radiogroup" aria-label="Which describes you">${WHO176.map(w=>{const on=FR302.who==w[0];return `<button class="f-row" role="radio" aria-checked="${on}" onclick="FR302.pickWho('${w[0]}')"><span class="f-grow">${E302(w[1])}<small>${E302(w[2])}</small></span><span class="f-ck">${on?ICX302("check"):""}</span></button>`}).join("")}</div>`}
function groups302(rec){return typeof obGroups=="function"?obGroups().map(([f,s])=>[f,s.filter(x=>x.id!=BASICS176&&!rec.includes(x.id)&&has302(x.id))]).filter(x=>x[1].length)
 :[["All courses",SUB.filter(s=>s.id!=BASICS176&&!rec.includes(s.id)&&has302(s.id))]]}
function row302(s,on,extra){return `<button class="f-row" role="checkbox" aria-checked="${on}" onclick="FR302.tog('${E302(s.id)}')">${sIcon(s)}<span class="f-grow">${E302(s.n)}<small>${LS.filter(l=>l.sub==s.id).length} lessons</small></span>${extra||""}<span class="f-ck">${on?ICX302("check"):""}</span></button>`}
function pick302(){const rec=(REC176[FR302.who]||[]).filter(has302),n=FR302.sel.size,B=sub302(BASICS176);
 if(kcPend302())return `<h1>Pick 3 courses</h1><p class="f-sub">One moment…</p>`;
 const L=kcL302(),bas=B&&has302(B.id)?`<p class="f-lab">${FR302.basics?"Start here · free, not counted in your 3":"Start here"}</p><div class="f-rows">${row302(B,FR302.basics,`<span class="f-free">${FR302.basics?"Free · not counted":"Free extra"}</span>`)}</div>`:"";
 const lk=h=>h.replace(/<button class="f-row" role="checkbox" aria-checked="true" onclick="FR302\.tog\('([^']+)'\)"/g,(m,id)=>L.includes(id)?m.replace('role="checkbox"','role="checkbox" aria-disabled="true"'):m);
 if(L.length>=3)return `<div class="kc302"><h1>Your 3 courses <span class="f-cnt f-ok">3 of 3</span></h1><p class="f-sub">You picked these on this iPhone before, so your free first units stay the same. Premium opens every course.</p>
 ${FR302.replay?`<p class="f-note">A replay: your courses stay as they are.</p>`:""}${bas}
 <p class="f-lab">Your free first units</p><div class="f-rows">${lk(L.map(id=>sub302(id)).filter(Boolean).map(s=>row302(s,FR302.sel.has(s.id))).join(""))}</div></div>`;
 if(L.length)return `<div class="kc302">`+lk(pick302n(rec,n,bas).replace(/<p class="f-sub">[^<]*<\/p>/,`<p class="f-sub">Your earlier pick${L.length>1?"s":""} on this iPhone stay${L.length>1?"":"s"}.${n<3?` Pick ${3-n} more.`:""}</p>`))+`</div>`;
 return pick302n(rec,n,bas)}
function pick302n(rec,n,bas){
 return `<h1>Pick 3 courses <span class="f-cnt ${n==3?"f-ok":""}">${n} of 3</span></h1><p class="f-sub">Your first unit in each is yours to keep. You can add more later.</p>
 ${FR302.replay?`<p class="f-note">A replay: your courses stay as they are.</p>`:""}
 ${bas}
 <p class="f-lab">Suggested for you</p><div class="f-rows">${rec.map(id=>row302(sub302(id),FR302.sel.has(id))).join("")}</div>
 ${groups302(rec).map(([f,s])=>`<p class="f-lab">${E302(f)}</p><div class="f-rows">${s.map(x=>row302(x,FR302.sel.has(x.id))).join("")}</div>`).join("")}`}
function goal302(){const l=FR302.replay?null:first302(),s=l&&sub302(l.sub);
 return `<h1>Pick a daily goal</h1><p class="f-sub">Each right answer earns 10 XP. Change it any time.</p>
 ${FR302.replay?`<p class="f-note">A replay: your daily goal stays as it is.</p>`:""}
 <div class="f-rows" role="radiogroup" aria-label="Daily goal">${GOALS302.map(([g,n])=>{const on=FR302.goal==g;return `<button class="f-row" role="radio" aria-checked="${on}" onclick="FR302.setGoal(${g})"><span class="f-num">${g}</span><span class="f-grow">${E302(n)}<small>XP a day</small></span><span class="f-ck">${on?ICX302("check"):""}</span></button>`}).join("")}</div>
 ${l&&s?`<p class="f-lab">First up</p><div class="f-row" style="cursor:default;box-shadow:none;border-style:dashed">${sIcon(s)}<span class="f-grow">${E302(l.title)}<small>${E302(s.n)} · lesson 1</small></span></div>`:""}`}
function slider302(){const f=v=>(v-SL302.min)/(SL302.max-SL302.min),v=FR302.sl;
 return `<div class="f-sl"><div class="f-sl-head"><span class="f-sl-lab" id="fr302l">How wide the bell opens</span><output class="f-sl-val" id="fr302v" for="fr302r">${v}×</output></div>
 <div class="f-sl-rail"><div class="f-sl-ticks" aria-hidden="true">${SL302.ticks.map(t=>`<i style="left:${(f(t)*100).toFixed(3)}%"></i>`).join("")}</div>
 <input class="f-slr" id="fr302r" type="range" min="${SL302.min}" max="${SL302.max}" step="1" value="${v}" data-discrete aria-labelledby="fr302l" aria-valuetext="${v} times the throat area" oninput="FR302.setSl(this.value)"></div>
 <div class="f-sl-ends"><span aria-hidden="true">${SL302.min}×</span><span class="f-exit" aria-live="polite">Exit speed <b id="fr302x">–</b></span><span aria-hidden="true">${SL302.max}×</span></div></div>`}
function nz302(){return `<div class="f-nz"><div class="f-nzwrap"><div id="fr302nz"></div></div>${slider302()}
 <h2 class="f-q">This rocket nozzle widens past the throat. What does the hot gas do?</h2>
 <div class="f-taps">${TAPS302.map((t,i)=>`<button class="f-tap" onclick="FR302.ans(${i})">${t[0]}</button>`).join("")}</div>
 <div class="f-fbk" id="fr302f" aria-live="polite"></div></div>`}
const BUILD302={who:who302,pick:pick302,nz:nz302,goal:goal302};

/* ---------- nozzle: the real demo, mounted once and never re-rendered, so nothing moves while dragging ---------- */
FR302.setSl=function(v){v=Math.round(+v);if(!(v>=SL302.min))v=SL302.min;if(v>SL302.max)v=SL302.max;FR302.sl=v;
 const r=document.getElementById("fr302r"),f=(v-SL302.min)/(SL302.max-SL302.min);
 if(r){r.style.setProperty("--p",`calc(14px + ${f.toFixed(4)} * (100% - 28px))`);r.setAttribute("aria-valuetext",v+" times the throat area")}
 const o=document.getElementById("fr302v");if(o)o.textContent=v+"×";
 try{nzSet177("eps",v)}catch(e){}FR302.speed()};
FR302.speed=function(){try{const x=document.getElementById("fr302x");if(x&&NZ177&&NZ177.S)x.textContent=f177(Math.round(NZ177.S.ve/10)*10,0)+" m/s"}catch(e){}};
FR302.ans=function(i){if(typeof FR302.ans_=="number")return;FR302.ans_=i;const ok=TAPS302[i][1];
 document.querySelectorAll("#fr302 .f-tap").forEach((b,k)=>{b.disabled=true;if(TAPS302[k][1]){b.classList.add("f-ok");b.insertAdjacentHTML("afterbegin",ICX302("check"))}else if(k==i){b.classList.add("f-no");b.insertAdjacentHTML("afterbegin",ICX302("x"))}});
 const fb=document.getElementById("fr302f");if(fb)fb.innerHTML=ok?`<b class="f-ok">${ICX302("check")}Right.</b> The bell lets the hot gas expand and cool, and that heat turns into speed.`
  :`<b class="f-no">${ICX302("x")}It speeds up.</b> The gas expands and cools in the bell, and that heat turns into speed.`;
 try{NZ177.flow=true}catch(e){}const nz=document.querySelector("#fr302 .f-nz");if(nz)nz.classList.add("f-done");FR302.speed();
 if(!ok)try{buzz&&buzz()}catch(e){}FR302.foot()};

/* ---------- frame ---------- */
FR302.start=function(replay){
 const old=document.getElementById("fr302");if(old)old.remove();
 Object.assign(FR302,{i:0,replay:replay?1:0,who:null,sel:new Set(),basics:false,ans_:null,goal:30,sl:9,busy:0});
 if(replay){try{   /* a preview of the user's own answers; nothing is written back */
  if(WHO176.some(w=>w[0]==st.who))FR302.who=st.who;
  const p=(typeof picks176=="function"?picks176():(st.picks||[])).filter(has302).slice(0,3);FR302.sel=new Set(p);
  FR302.basics=(st.subj||[]).includes(BASICS176);if(GOALS302.some(g=>g[0]==st.goal))FR302.goal=st.goal}catch(e){}}
 view="onboard";bare(`<div class="fr302bg" aria-hidden="true"></div>`);
 const el=document.createElement("div");el.id="fr302";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",replay?"Intro replay":"Set up Tolerance");
 el.innerHTML=`<div class="fr-top" id="fr302top"></div>
 <div class="fr-view"><div class="fr-track" id="fr302track">${FR302.pages.map((p,k)=>`<section class="fr-pg${p=="nz"?" f-fixed":""}" data-p="${p}" aria-hidden="${k!=0}"></section>`).join("")}</div></div>
 <div class="fr-foot" id="fr302foot"></div>`;
 document.body.appendChild(el);
 try{document.documentElement.style.scrollbarGutter="auto"}catch(e){}   /* html has scrollbar-gutter:stable: on a desktop browser it would cut 15 px off the right of the full-screen pages */
 FR302.pages.forEach(p=>FR302.paint(p));
 try{nzMount177(document.getElementById("fr302nz"),{intro:1,flow:false,sel:1,eps:FR302.sl,alt:0})}catch(e){}
 FR302.setSl(FR302.sl);FR302.swipe(el.querySelector(".fr-view"));FR302.go(0,false);
 try{if(typeof kcLoad304=="function")kcLoad304().then(()=>{if(!up302())return;kcApply302();FR302.paint("pick");FR302.paint("goal");FR302.foot()}).catch(()=>{})}catch(e){}};
FR302.paint=function(p,keep){if(p=="nz"&&document.getElementById("fr302nz"))return;const s=document.querySelector(`#fr302 .fr-pg[data-p="${p}"]`);if(!s)return;
 const y=s.scrollTop;s.innerHTML=BUILD302[p]();if(keep)s.scrollTop=y};
FR302.top=function(){const t=document.getElementById("fr302top");if(!t)return;const n=FR302.pages.length,i=FR302.i;
 t.innerHTML=(i?`<button class="f-back" aria-label="Back" onclick="FR302.go(${i-1})">${ICX302("back")}</button>`:"")+
  `<div class="f-dots" role="img" aria-label="Step ${i+1} of ${n}">${FR302.pages.map((p,k)=>`<i class="${k==i?"f-on":k<i?"f-done":""}"></i>`).join("")}</div>`+
  (FR302.replay?`<button class="f-x" aria-label="Close" onclick="FR302.quit()">${ICX302("x")}</button>`:"")};
FR302.can=function(){const p=FR302.pages[FR302.i];return p=="who"?!!FR302.who:p=="pick"?FR302.sel.size==3&&!kcPend302():p=="nz"?typeof FR302.ans_=="number":true};
FR302.foot=function(){const f=document.getElementById("fr302foot");if(!f)return;const p=FR302.pages[FR302.i],n=FR302.sel.size;let lab="Continue";
 if(p=="pick"&&n!=3)lab=`Pick ${3-n} more`;else if(p=="goal")lab=FR302.replay?"Back to Settings":"Start lesson 1";
 f.innerHTML=`<button class="fr-btn" ${FR302.can()?"":"disabled"} onclick="FR302.next()">${lab}</button>`};
FR302.next=function(){if(!FR302.can())return;if(FR302.i<FR302.pages.length-1)FR302.go(FR302.i+1);else FR302.finish()};
FR302.go=function(i,anim){i=Math.max(0,Math.min(FR302.pages.length-1,i));FR302.i=i;const tr=document.getElementById("fr302track");if(!tr)return;
 if(anim===false){tr.style.transition="none";void tr.offsetWidth}tr.style.transform=`translateX(${-i*100}%)`;if(anim===false){void tr.offsetWidth;tr.style.transition=""}
 document.querySelectorAll("#fr302 .fr-pg").forEach((s,k)=>{s.setAttribute("aria-hidden",k!=i);s.inert=k!=i});
 FR302.top();FR302.foot()};
/* swipe between pages; drags that start on the slider or the picture never move the pager; a swipe never also taps */
FR302.swipe=function(v){let x0=null,y0=0,dx=0,lock=0,pid=null,eat=0;const tr=()=>document.getElementById("fr302track");
 v.addEventListener("pointerdown",e=>{x0=null;if(e.target.closest("input,.f-nzwrap,.f-sl"))return;x0=e.clientX;y0=e.clientY;dx=0;lock=0;pid=e.pointerId},{passive:true});
 v.addEventListener("pointermove",e=>{if(x0==null||e.pointerId!==pid)return;dx=e.clientX-x0;const dy=e.clientY-y0;
  if(!lock){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)){lock=1;try{v.setPointerCapture(pid)}catch(x){}}else if(Math.abs(dy)>10){x0=null;return}}
  if(lock==1&&tr()){const blocked=(dx<0&&!FR302.can())||(dx>0&&FR302.i==0)||(dx<0&&FR302.i==FR302.pages.length-1);const d=blocked?dx*.25:dx;
   tr().style.transition="none";tr().style.transform=`translateX(calc(${-FR302.i*100}% + ${d}px))`}},{passive:true});
 const end=e=>{if(x0==null||(e&&e.pointerId!==pid))return;x0=null;const t=tr();if(!t)return;t.style.transition="";
  if(lock==1){eat=Date.now();if(dx<-60&&FR302.can()&&FR302.i<FR302.pages.length-1)return FR302.go(FR302.i+1);if(dx>60&&FR302.i>0)return FR302.go(FR302.i-1);FR302.go(FR302.i)}};
 v.addEventListener("pointerup",end);v.addEventListener("pointercancel",end);
 v.addEventListener("click",e=>{if(Date.now()-eat<350){e.preventDefault();e.stopPropagation()}},true)};

FR302.close=function(){const el=document.getElementById("fr302");if(el)el.remove();try{document.documentElement.style.removeProperty("scrollbar-gutter")}catch(e){}try{if(NZ177&&NZ177.raf){cancelAnimationFrame(NZ177.raf);NZ177.raf=0}if(NZ177&&NZ177.ro)NZ177.ro.disconnect()}catch(e){}};
FR302.quit=function(){FR302.close();try{settings()}catch(e){try{home()}catch(x){}}};
FR302.finish=function(){if(FR302.busy)return;
 if(FR302.replay)return FR302.quit();
 try{if(!fresh176()){FR302.close();return home()}}catch(e){}   /* progress arrived from elsewhere meanwhile: never write over it */
 if(kcPend302())return;kcApply302();   /* stored picks always win (kcSel304) */
 const order=[...FR302.sel];if(order.length!=3)return;FR302.busy=1;
 try{
  /* save176 (v176.js:84) */
  st.picks=order.slice();st.subj=(FR302.basics?[BASICS176]:[]).concat(order).filter(has176);
  st.cur=st.focus=order[0];if(FR302.who)st.who=FR302.who;if(!st.seenNews)try{st.seenNews=NEWS[0].d}catch(e){}
  /* goalSet176 (v176.js:125), picked on page 4 */
  st.goal=FR302.goal;hInit();
  /* done176 (v176.js:91) + v236 (Basics first when ticked) */
  try{if(basics236())st.cur=st.focus=BASICS176}catch(e){}
  st.welcomed=WLLOC;st.placed=1;st.splash=today();st.ob176="goal";st.fr302=1;
  /* v228: the reminder ask waits for the 2nd finished lesson (due() needs rem.n >= rem.next) */
  try{if(!st.rem||typeof st.rem!="object")st.rem={};if(st.rem.next==null)st.rem.next=2}catch(e){}
  OB176=null;save();try{keep267()}catch(e){}
  try{if(typeof kcSync304=="function")kcSync304()}catch(e){}   /* b304: first picks go to the Keychain once (write-once) */
 }catch(e){}
 FR302.close();
 let l=null;try{l=first176()}catch(e){}
 try{l?startId(l.id):learn()}catch(e){try{learn()}catch(x){}}};

/* ---------- entry: a brand-new player only (fresh176: no courses, nothing done, no XP, no ob176) ---------- */
try{const _who302=who176;who176=function(){try{if(fresh176()){if(!up302())FR302.start(0);else view="onboard";return}}catch(e){}return _who302.apply(this,arguments)}}catch(e){}
/* Settings → Replay intro: this pager as a preview, never the setters */
try{const _wr302=wlReplay;wlReplay=function(){try{if(st.placed||(st.subj&&st.subj.length)){FR302.start(1);return}}catch(e){}return _wr302.apply(this,arguments)}}catch(e){}
try{const _set302=settings;settings=function(){const r=_set302.apply(this,arguments);
 try{const s=document.querySelector("#wlrow small");if(s)s.textContent="The first-time setup: courses, the rocket nozzle and a daily goal"}catch(e){}return r}}catch(e){}
/* Learn drawn while the pager is up (progress restored from elsewhere, a replay left by another route): take the pager down */
try{const _le302=learn;learn=function(){try{if(up302()&&(FR302.replay||st.placed))FR302.close()}catch(e){}return _le302.apply(this,arguments)}}catch(e){}

/* ---------- after lesson 1 (new flow): only the soft paywall, then Learn; no goal sheet ---------- */
try{const _g302=goal176;goal176=function(){try{if(st.fr302&&st.ob176=="goal"){
  if(view!="learn"||$("#scrim")||!Object.keys(st.done||{}).length)return;
  st.ob176="done";let pw=false;try{pw=pwOn271()&&!st.pw271}catch(e){}
  if(pw){st.pw271=1;save();paywall271("onboard",()=>{try{if(view=="learn"&&!$("#scrim"))learn(false)}catch(e){}});return}
  save();return}}catch(e){}
 return _g302.apply(this,arguments)}}catch(e){}
/* final pass: the pager is an overlay, so it must never outlive a fresh profile. If progress arrives another way while it
   is up (cloud sync, Restore progress, a test fixture), the next screen, sheet or tab change closes it (a replay is left alone). */
function stale302(){try{if(up302()&&!FR302.replay&&!fresh176())FR302.close()}catch(e){}}
["bare","sheet","home","tools","netSaved"].forEach(n=>{try{const f=window[n];if(typeof f!="function")return;window[n]=function(){stale302();return f.apply(this,arguments)}}catch(e){}});
/* final pass CSS (after css302 so it wins): 44 px tap areas on Back/X; Display Zoom (320 x 568) fits the nozzle page */
try{const s=document.createElement("style");s.id="css302b";s.textContent=`
#fr302 .f-back::after,#fr302 .f-x::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
@media (max-width:340px){#fr302 .f-tap{font-size:13.5px;padding:0 4px;white-space:normal;text-align:center;letter-spacing:-.01em}#fr302 .f-free{font-size:11px;padding:3px 7px}}
@media (max-height:600px){#fr302 .f-nzwrap{min-height:110px}#fr302 .f-q{font-size:16px;margin:10px 0 8px}#fr302 .f-fbk{height:60px;margin-top:8px;font-size:14px;line-height:20px;-webkit-line-clamp:3}}`;document.head.appendChild(s)}catch(e){}
