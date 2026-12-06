/* ===== v171 (2026-12-06): UI polish, lesson motion and answer feel (docs/UI_POLISH_PLAN.md) =====
   1. Cards and questions slide in from the direction of travel. 2. A wrong answer shakes once.
   3. Android vibration (iPhones ignore it). 4. Results: XP counts up, tiles and bonus lines stagger.
   5. Home: a changed streak or XP number rolls once. 6. "Last one ·" on the last question (Seth, 2026-12-06).
   7. A matched pair settles together. Scoring is untouched. */
try{FB.ver="b171"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Lessons slide forward and back, and a wrong answer gives a small shake.","The last question says “Last one”."]})}catch(e){}

try{const s=document.createElement("style");s.id="css171";s.textContent=`
.lesson{overflow-x:clip}
.lbody.screen.dir171f{animation:in171f .24s cubic-bezier(.2,.8,.2,1)}
.lbody.screen.dir171b{animation:in171b .24s cubic-bezier(.2,.8,.2,1)}
@keyframes in171f{from{opacity:0;transform:translateX(24px)}}
@keyframes in171b{from{opacity:0;transform:translateX(-24px)}}
.lesson .sh171{animation:sh171 .3s linear}
@keyframes sh171{0%,100%{transform:translateX(0)}17%{transform:translateX(-6px)}33%{transform:translateX(6px)}50%{transform:translateX(-4px)}67%{transform:translateX(4px)}83%{transform:translateX(-2px)}}
#mgrid .opt.set171{animation:set171 .35s ease-out}
@keyframes set171{from{opacity:1;transform:scale(1.04)}}
.result .st171{animation:rise .28s cubic-bezier(.2,.8,.2,1) backwards}
.topbar .stat .roll171{display:inline-block;animation:roll171 .45s cubic-bezier(.2,.8,.2,1)}
@keyframes roll171{from{opacity:0;transform:translateY(70%)}}
.sr171{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.lbody.screen.dir171f,.lbody.screen.dir171b,.lesson .sh171,#mgrid .opt.set171,.result .st171,.topbar .stat .roll171{animation:none}}
`;document.head.appendChild(s)}catch(e){}

/* ---- 1. direction of travel ---- */
function dir171(d){try{const b=$(".lesson .lbody");if(!b)return;b.classList.remove("dir171f","dir171b");b.classList.add("dir171"+d)}catch(e){}}
try{const _n171=nextCard;nextCard=function(){const r=_n171.apply(this,arguments);dir171("f");return r}}catch(e){}
try{const _q171=nextQ;nextQ=function(){const r=_q171.apply(this,arguments);dir171("f");return r}}catch(e){}
try{const _rw171=rwReturn;rwReturn=function(){const r=_rw171.apply(this,arguments);dir171("f");return r}}catch(e){}
try{const _lb171=lBack;lBack=function(){const r=_lb171.apply(this,arguments);dir171("b");return r}}catch(e){}
try{const _pb171=plBack;plBack=function(){const r=_pb171.apply(this,arguments);dir171("b");return r}}catch(e){}

/* ---- 2 and 3. wrong answer: shake what was picked; vibration through one helper (Phase 8 swaps it) ---- */
function hap171(kind){try{if(!navigator.vibrate||reduced())return;navigator.vibrate(kind=="bad"?[12,60,12]:8)}catch(e){}}
try{const _fb171=feedback;feedback=function(good,ex,c){const r=_fb171.apply(this,arguments);
 try{if(c!==-2){hap171(good?"ok":"bad");
  if(!good)document.querySelectorAll(".lesson .opts .opt.wrong, .lesson #ans.wrong, #tray .chip.wrong").forEach(el=>{
   const t=el.closest(".slot")||el;t.classList.add("sh171");t.addEventListener("animationend",()=>t.classList.remove("sh171"),{once:true});
   setTimeout(()=>t.classList.remove("sh171"),400)})}}catch(e){}
 return r}}catch(e){}

/* ---- 6. last question ---- */
try{const _sq171=showQ;showQ=function(){const r=_sq171.apply(this,arguments);
 try{if(SS&&SS.kind!="place"&&SS.qs&&SS.qs.length>1&&SS.i==SS.qs.length-1){const k=$(".lesson .lbody > .kick");if(k&&!/^Last one/.test(k.textContent))k.insertAdjacentText("afterbegin","Last one · ")}}catch(e){}
 return r}}catch(e){}

/* ---- 7. matched pair ---- */
try{const _mt171=matchTap;matchTap=function(side,i){const was=!!(SS&&SS.m&&SS.m.done[i]),m=SS&&SS.m;const r=_mt171.apply(this,arguments);
 try{if(!was&&m&&m.done[i])document.querySelectorAll(`#mgrid .opt[onclick="matchTap(0,${i})"], #mgrid .opt[onclick="matchTap(1,${i})"]`).forEach(b=>b.classList.add("set171"))}catch(e){}
 return r}}catch(e){}

/* ---- 4. results: stagger, and XP counts up (the final value is there for screen readers from the start) ---- */
function count171(b){const m=/^\+(\d+)$/.exec(b.textContent.trim());if(!m||!+m[1])return;const n=+m[1],full=b.textContent;
 b.innerHTML=`<span class="sr171">+${n}</span><span aria-hidden="true">+0</span>`;const v=b.lastChild,t0=performance.now();
 const step=t=>{const p=Math.min(1,Math.max(0,(t-t0)/600));v.textContent="+"+Math.round(n*(1-Math.pow(1-p,3)));if(p<1&&b.isConnected)requestAnimationFrame(step);else b.textContent=full};
 requestAnimationFrame(step);setTimeout(()=>{if(b.contains(v))b.textContent=full},900)}
try{const _fin171=finishSession;finishSession=function(){const r=_fin171.apply(this,arguments);
 try{const R=$(".result");if(R&&!reduced()){R.querySelectorAll(".tile, .hb-lines p").forEach((el,i)=>{el.classList.add("st171");el.style.animationDelay=i*50+"ms"});
  const b=R.querySelector(".tile b");if(b)count171(b)}}catch(e){}
 return r}}catch(e){}

/* ---- 5. Home chips (remembered here, never in st) ---- */
let CH171=null;
try{const _le171=learn;learn=function(){const r=_le171.apply(this,arguments);
 try{const els=[$(".topbar .stat.flame64 span, .topbar .stat.fire span, .topbar .stat.off span"),$(".topbar .stat.xp span")];
  if(els[0]&&els[1]){const now=els.map(e=>e.textContent);
   if(CH171&&!reduced())els.forEach((e,i)=>{if(now[i]!==CH171[i])e.classList.add("roll171")});CH171=now}}catch(e){}
 return r}}catch(e){}
