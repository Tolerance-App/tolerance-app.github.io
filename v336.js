/* ===== v336 (2026-12-10): flag menu as a quick-reason list =====
   Seth showed a language app's report menu (stacked full-width reason buttons, last one "Something else") and asked for the
   same pattern, with typing still possible. fbSheet now opens a short list; one tap sends the flag at once with
   reason = the label and empty text (same context fields, same fbSend/queue/undo/thanks path as before). "Something else"
   (accent, last) swaps to the old sheet untouched (chips, text box, Send/Copy/form) with a Back row. Reasons depend on
   where it opened: question, lesson card, demo/lab, anywhere else. No new stored fields: `reason` already existed.
   flags.html already shows `reason` as a chip and before the text, so a reason-only flag reads fine there. */
(function(){
const XI='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const BI='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg>';
const R336={
 q:["The answer is wrong.","My answer should have counted.","The question is unclear.","The explanation doesn’t help.","Typo or wording."],
 card:["Something here is wrong.","This is confusing.","The picture or demo is off.","Typo or wording."],
 lab:["The numbers look wrong.","The picture looks wrong.","It’s hard to use.","Labels overlap or are cut off."],
 any:["Something looks broken.","Something is confusing.","I have an idea.","A friend’s name is offensive."],
 fr:["A friend’s name is offensive.","Something looks broken.","Something is confusing.","I have an idea."]};
const OTHER="Something else";
const FRN="A friend’s name is offensive.";
function kind336(c){c=c||{};if(c.part=="friends")return "fr";if(c.q)return "q";if(c.view=="labdemo"||/^demo/.test(c.part||""))return "lab";if(/^card/.test(c.part||""))return "card";return "any"}
try{document.head.insertAdjacentHTML("beforeend",`<style id="css336">
.sheet.fb336{padding:0 18px calc(18px + env(safe-area-inset-bottom))}
.fb336 .hd336{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0}
.fb336 .hd336 .sht{margin:0 0 10px;flex:1 1 auto;min-width:0}
.fb336 .x336{flex:none;width:44px;height:44px;margin:-6px -12px 0 0;padding:0;border:0;border-radius:50%;background:transparent;color:var(--mu);display:grid;place-items:center;font-size:0;line-height:0}
.fb336 .x336 svg{display:block;width:16px;height:16px}
.fb336 .x336:active{background:var(--s3)}
.fb336 .fbwhere{margin:-4px 0 14px}
.fb336 .ls336{display:flex;flex-direction:column;gap:8px;margin:0 0 4px}
.fb336 .rs336{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;padding:10px 14px;box-sizing:border-box;border:1px solid var(--line);border-radius:var(--r-ctl,10px);background:var(--s2);color:var(--tx);font:700 15px/1.25 Inter,system-ui,sans-serif;text-align:center;text-wrap:balance;overflow-wrap:anywhere;transition:background .12s,border-color .12s}
.fb336 .rs336:active{background:var(--s3)}
.fb336 .rs336[disabled]{opacity:.5;pointer-events:none}
.fb336 .rs336.pr336{margin-top:4px;background:var(--blue);border-color:var(--blue);color:#fff;box-shadow:0 3px 0 var(--blueD)}
.fb336 .rs336.pr336:active{transform:translateY(2px);box-shadow:0 1px 0 var(--blueD)}
.fb336 .bk336{display:inline-flex;align-items:center;gap:4px;height:44px;margin:0 0 2px -10px;padding:0 12px 0 8px;border:0;border-radius:var(--r-ctl,10px);background:transparent;color:var(--mu);font:700 14px Inter,system-ui,sans-serif}
.fb336 .bk336:active{background:var(--s3)}
.fb336 .bk336 svg{display:block}
@media(prefers-reduced-motion:reduce){.fb336 .rs336,.fb336 .rs336.pr336:active{transition:none;transform:none}}
</style>`)}catch(e){}

function show336(sh,typed){const L=sh.querySelector("#fbq336"),T=sh.querySelector("#fbtyped336");if(!L||!T)return;L.hidden=typed;T.hidden=!typed;
 if(typed){try{const t=T.querySelector("#fbt");t&&t.focus({preventScroll:true})}catch(e){}}
 else{try{FBD&&(FBD.reason="");document.querySelectorAll(".fbch button").forEach(b=>b.setAttribute("aria-pressed","false"));if(typeof fbSync=="function")fbSync()}catch(e){}}}
function fl336(){try{return (st.friends||[]).map(id=>{const p=(NET.people||[]).find(x=>x.id==id);return {id,name:(NET.names&&NET.names[id])||(p&&p.nick)||"Friend"}})}catch(e){return[]}}
function ftxt336(f){return ("Friend: "+f.name+" ("+f.id+")").slice(0,300)}
window.fbFriend336=function(k){try{const f=fl336()[k];if(!f||!FBD||FBD.busy)return;FBD.reason=FRN;FBD.text=ftxt336(f);
 document.querySelectorAll("#fbq336 .rs336,#fbwh336 .rs336").forEach(b=>b.disabled=true);return fbSend336()}catch(e){}};
window.fbWhich336=function(){const sh=document.querySelector("#scrim .sheet"),L=sh&&sh.querySelector("#fbq336");if(!L)return;
 L.hidden=true;let w=sh.querySelector("#fbwh336");if(w)w.remove();w=document.createElement("div");w.id="fbwh336";
 w.innerHTML=`<button type="button" class="bk336" onclick="fbBackW336()" aria-label="Back to the list">${BI}<span>Back</span></button><div class="hd336"><h2 class="sht">Which friend?</h2></div><div class="ls336" role="group" aria-label="Which friend">${fl336().map((f,k)=>`<button type="button" class="rs336" onclick="fbFriend336(${k})">${esc(f.name)}</button>`).join("")}</div>`;
 sh.appendChild(w)};
window.fbBackW336=function(){const sh=document.querySelector("#scrim .sheet");if(!sh)return;const w=sh.querySelector("#fbwh336");if(w)w.remove();const L=sh.querySelector("#fbq336");if(L)L.hidden=false;try{FBD&&(FBD.reason="")}catch(e){}};
function fbSend336(){return Promise.resolve(fbSend()).then(()=>{try{if(!FBD)return;FBD.busy=false;FBD.reason="";FBD.text="";
  document.querySelectorAll("#fbq336 .rs336,#fbwh336 .rs336").forEach(b=>b.disabled=false);
  const L=document.querySelector("#fbwh336 .ls336")||document.querySelector("#fbq336 .ls336");if(L&&!document.querySelector(".er336"))L.insertAdjacentHTML("beforebegin",`<p class="er336 msg" role="status" style="margin:0 0 10px;color:var(--bad);font-size:13px">Couldn’t send that. Check your connection and try again.</p>`)}catch(e){}})}
window.fbQuick336=function(i){try{if(!FBD||FBD.busy)return;const rs=R336[kind336(FBD.c)];const r=rs[i];if(!r)return;
if(r==FRN){const fl=fl336();if(fl.length==1){FBD.reason=r;FBD.text=ftxt336(fl[0]);document.querySelectorAll("#fbq336 .rs336").forEach(b=>b.disabled=true);return fbSend336()}if(fl.length>1)return fbWhich336()}
 FBD.reason=r;FBD.text="";document.querySelectorAll("#fbq336 .rs336").forEach(b=>b.disabled=true);return Promise.resolve(fbSend()).then(()=>{try{if(!FBD)return;/* sheet still open: the write failed (web, offline) */
  FBD.busy=false;FBD.reason="";document.querySelectorAll("#fbq336 .rs336").forEach(b=>b.disabled=false);
  const L=document.querySelector("#fbq336 .ls336");if(L&&!document.querySelector("#fbq336 .er336"))L.insertAdjacentHTML("beforebegin",`<p class="er336 msg" role="status" style="margin:0 0 10px;color:var(--bad);font-size:13px">Couldn’t send that. Check your connection and try again.</p>`)}catch(e){}})}catch(e){}};
window.fbMore336=function(){const sh=document.querySelector("#scrim .sheet");if(sh&&FBD&&!FBD.busy)show336(sh,true)};
window.fbBack336=function(){const sh=document.querySelector("#scrim .sheet");if(sh)show336(sh,false)};

try{const _fbs336=fbSheet;fbSheet=function(){let fr=false;try{fr=!!document.querySelector("#scrim .board,#scrim .fr331")}catch(e){}const r=_fbs336.apply(this,arguments);
 try{if(fr&&FBD&&FBD.c&&!FBD.c.q)FBD.c.part="friends"}catch(e){}
 try{const sh=document.querySelector("#scrim .sheet");if(!sh||!FBD||sh.querySelector("#fbq336"))return r;
  const c=FBD.c,rs=R336[kind336(c)],gz=sh.querySelector(".grabzone"),kids=[].slice.call(sh.childNodes).filter(n=>n!==gz);
  const where=sh.querySelector(".fbwhere"),title=c.q?"What’s off here?":"What should we know?";
  const typed=document.createElement("div");typed.id="fbtyped336";typed.hidden=true;
  typed.insertAdjacentHTML("afterbegin",`<button type="button" class="bk336" onclick="fbBack336()" aria-label="Back to the list">${BI}<span>Back</span></button>`);
  kids.forEach(n=>typed.appendChild(n));
  const list=document.createElement("div");list.id="fbq336";
  list.innerHTML=`<div class="hd336"><h2 class="sht">${esc(title)}</h2><button type="button" class="x336" onclick="closeSheet()" aria-label="Close">${XI}</button></div>`+
   (where?`<p class="fbwhere">${c.part=="friends"?"About a friend’s name, or the Friends screen.":where.innerHTML.replace(/^About the idea (\d+)/,"About card $1")}</p>`:"")+
   `<div class="ls336" role="group" aria-label="What went wrong">${rs.map((t,i)=>`<button type="button" class="rs336" onclick="fbQuick336(${i})">${esc(t)}</button>`).join("")}<button type="button" class="rs336 pr336" onclick="fbMore336()">${OTHER}</button></div>`;
  sh.classList.add("fb336");sh.appendChild(list);sh.appendChild(typed);
  setTimeout(()=>{try{const b=list.querySelector(".rs336");const a=document.activeElement;if(a&&a.closest&&a.closest("#fbtyped336"))a.blur()}catch(e){}},80)
 }catch(e){}return r}}catch(e){}
/* Friends sheet: a visible way to report a user-made name (App Store). Opens this same menu, friend's name reason first. */
try{document.head.insertAdjacentHTML("beforeend",`<style id="cssf336">#scrim .rpf336{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin:6px 0 0;padding:0 12px;border:0;background:none;color:var(--fa);font:600 13px Inter,system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px}</style>`)}catch(e){}
try{const _fr336=friendsSheet;friendsSheet=function(){const r=_fr336.apply(this,arguments);
 try{setTimeout(()=>{try{const sh=document.querySelector("#scrim .sheet");if(sh&&sh.querySelector(".board,.fr331")&&!sh.querySelector(".rpf336,[onclick*=fbSheet]"))sh.insertAdjacentHTML("beforeend",`<button type="button" class="rpf336" onclick="fbSheet()">Report a name or a problem</button>`)}catch(e){}},120)}catch(e){}return r}}catch(e){}
})();
