/* ===== v172 (2026-12-06): UI polish, toasts, undo, sheets, forms, empty states (docs/UI_POLISH_PLAN.md) =====
   1. One toast system. 2. Undo for removing a friend and for calculator swipe-delete. 3. Every sheet pulls down,
   a faster flick closes faster. 4. Definitions grow from the word. 5. Flat controls press in. 6. Google sign-in
   shows it's working. 7. Field labels, Enter, live errors. 8. Empty states offer a next step. (9. og.png.) */
try{FB.ver="b172"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Removed a friend or a calculator line by mistake? Tap Undo.","Pull any pop-up sheet down to close it."]})}catch(e){}

try{const s=document.createElement("style");s.id="css172";s.textContent=`
#toasts172{position:fixed;left:0;right:0;top:calc(14px + env(safe-area-inset-top));z-index:10000;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none}
.t172{display:flex;align-items:center;gap:12px;max-width:calc(100vw - 32px);padding:9px 16px;border-radius:22px;background:var(--s3);border:1px solid var(--line);box-shadow:var(--shadow);font-size:14px;font-weight:700;color:var(--tx);animation:tin172 .25s cubic-bezier(.2,.8,.2,1)}
.t172.out{opacity:0;transform:translateY(-8px);transition:opacity .15s,transform .15s}
.t172 button{pointer-events:auto;position:relative;color:var(--blue);font-weight:800;padding:2px 4px}
.t172 button::after{content:"";position:absolute;inset:-12px -10px}
@keyframes tin172{from{opacity:0;transform:translateY(-12px)}}
.sheet{overscroll-behavior:contain}
.pop67.in172{animation:pop172 .16s cubic-bezier(.2,.8,.2,1)}
@keyframes pop172{from{opacity:0;transform:scale(.96)}}
.row,.pickr,.subrow,.nav .tab,.fcb64,.fcs64,.pill,.xbtn,.gear64,.fbflag,.tbtn,.pokebtn,.workbtn,.labsel,.labflask,button.stat,.subpill,.dl-ppl,.fbch button{transition:transform .15s ease-out}
.row:active,.pickr:active,.subrow:active,.nav .tab:active,.fcb64:active,.fcs64:active,.pill:active,.xbtn:active,.gear64:active,.fbflag:active,.tbtn:active,.pokebtn:active,.workbtn:active,.labsel:active,.labflask:active,button.stat:active,.subpill:active,.dl-ppl:active,.fbch button:active{transform:scale(.97)}
.lbl172{display:block;margin:0 0 6px;font-size:12px;font-weight:700;color:var(--mu);text-align:left}
.fl172{flex:1;min-width:0;display:flex;flex-direction:column}
.fl172 input{width:100%}
@media (prefers-reduced-motion:reduce){.t172,.pop67.in172{animation:none}.t172.out{transition:none}
 .row:active,.pickr:active,.subrow:active,.nav .tab:active,.fcb64:active,.fcs64:active,.pill:active,.xbtn:active,.gear64:active,.fbflag:active,.tbtn:active,.pokebtn:active,.workbtn:active,.labsel:active,.labflask:active,button.stat:active,.subpill:active,.dl-ppl:active,.fbch button:active{transform:none}}
`;document.head.appendChild(s)}catch(e){}

/* ---- 1. toasts: newest on top, at most 3, the timer waits while the app is in the background ----
   o.undo: shows an Undo button. o.done: runs once when the toast ends without Undo. */
const T172=[];
function toastEnd172(t,undone){const i=T172.indexOf(t);if(i<0)return;T172.splice(i,1);clearTimeout(t.h);
 try{if(undone)t.o.undo();else if(t.o.done)t.o.done()}catch(e){}
 t.el.classList.add("out");setTimeout(()=>t.el.remove(),150)}
function toastRun172(t){if(document.hidden)return;t.t0=Date.now();t.h=setTimeout(()=>toastEnd172(t),t.left)}
function toast172(msg,o){o=o||{};let box=$("#toasts172");if(!box){box=document.createElement("div");box.id="toasts172";box.setAttribute("role","status");document.body.appendChild(box)}
 const el=document.createElement("div");el.className="t172";const s=document.createElement("span");s.textContent=msg;el.appendChild(s);
 const t={el,o,left:o.ms||(o.undo?5000:2400),h:0,t0:0};
 if(o.undo){const b=document.createElement("button");b.type="button";b.textContent="Undo";b.onclick=e=>{e.stopPropagation();toastEnd172(t,true)};el.appendChild(b)}
 box.prepend(el);T172.push(t);while(T172.length>3)toastEnd172(T172[0]);toastRun172(t);return t}
try{document.addEventListener("visibilitychange",()=>T172.forEach(t=>{if(document.hidden){clearTimeout(t.h);if(t.t0){t.left=Math.max(300,t.left-(Date.now()-t.t0));t.t0=0}}else toastRun172(t)}))}catch(e){}
try{const _t172=toast48;toast48=function(s){try{toast172(s,{ms:2400})}catch(e){return _t172.apply(this,arguments)}}}catch(e){}
try{const _r172=rsNote;rsNote=function(){try{toast172("Picked up where you left off",{ms:2600})}catch(e){return _r172.apply(this,arguments)}}}catch(e){}
/* v46's lab arrows build their own note: swap it for a toast */
try{const _sk172=seek46;seek46=function(){const r=_sk172.apply(this,arguments);try{document.querySelectorAll("body > .rsnote").forEach(n=>{const s=n.textContent;n.remove();toast172(s,{ms:2400})})}catch(e){}return r}}catch(e){}

/* ---- 2a. removing a friend: nothing is saved until the Undo time is over, so nothing can be lost.
   (Adding back after a save could be undone by sync, which keeps every removal.) ---- */
const PEND172=new Set();
const frOpen172=()=>!!$("#scrim #adc32");
function hideFr172(){PEND172.forEach(id=>document.querySelectorAll("#scrim .brow [onclick]").forEach(b=>{if(b.getAttribute("onclick").includes("'"+id+"'")){const r=b.closest(".brow");if(r)r.remove()}}));
 if(PEND172.size)document.querySelectorAll("#scrim .brow .rk").forEach((e,i)=>e.textContent=i+1)}
try{const _un172=unfriend32;unfriend32=function(id){
 if(PEND172.has(id))return;PEND172.add(id);try{hideFr172()}catch(e){}
 toast172("Removed",{undo:()=>{PEND172.delete(id);if(frOpen172())friendsSheet()},
  done:()=>{if(!PEND172.delete(id))return;const f=friendsSheet,open=frOpen172();if(!open)friendsSheet=function(){};
   try{_un172(id)}finally{if(!open)friendsSheet=f}}})}}catch(e){}

/* ---- 2b. calculator swipe-delete (the gesture itself is in index.html; this only notices what it removed) ---- */
try{let was=null;
 document.addEventListener("pointerdown",e=>{const t=e.target.closest&&(e.target.closest("#hist .hrow")||e.target.closest("#cin"));was=t?{hist:CALC.hist.slice(),v:(($("#cin")||{}).value)||""}:null});
 document.addEventListener("pointerup",()=>{const w=was;was=null;if(!w||Date.now()-SWK>50)return;   /* SWK: set only by a completed swipe */
  if(CALC.hist.length==w.hist.length-1){const k=w.hist.findIndex((r,i)=>CALC.hist[i]!==r),row=w.hist[k];
   toast172("Removed",{undo:()=>{CALC.hist.splice(Math.min(k,CALC.hist.length),0,row);renderHist()}})}
  else{const i=$("#cin");if(i&&w.v&&!i.value)toast172("Cleared",{undo:()=>{const j=$("#cin");CALC.draft=w.v;if(j)j.value=w.v}})}})}catch(e){}

/* ---- 3. every sheet pulls down from anywhere once its content is at the top (v81 did the tools sheet) ---- */
function pd172(sh){if(!sh||sh._pd172)return;sh._pd172=1;let y0=null,x0=0,dy=0,t0=0,live=false;
 const bad=t=>!t||t.closest("svg,canvas,input,textarea,select,[contenteditable]");
 const atTop=t=>{for(let e=t;e&&e!==sh.parentNode;e=e.parentElement){if(e.scrollTop>0)return false}return true};
 sh.addEventListener("touchstart",e=>{if(sh.classList.contains("tools29")||e.touches.length!==1||bad(e.target)||e.target.closest(".grabzone")||!atTop(e.target)){y0=null;return}
  y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0;t0=Date.now();live=false},{passive:true});
 sh.addEventListener("touchmove",e=>{if(y0===null)return;const d=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);
  if(!live){if(d>12&&d>dx*1.5){live=true;sh.classList.add("dragging")}else if(d<-6||dx>14){y0=null;return}else return}
  dy=Math.max(0,d);sh.style.transform=`translateY(${dy}px)`},{passive:true});
 const end=()=>{if(y0===null)return;y0=null;if(!live)return;live=false;const v=dy/Math.max(1,Date.now()-t0);sh.classList.remove("dragging");
  if(dy>90||(v>.5&&dy>24)){sh.style.transform="translateY(110%)";const d=$("#scrim");if(d)d.classList.remove("in");setTimeout(()=>closeSheet(true),240)}else sh.style.transform=""};
 sh.addEventListener("touchend",end);sh.addEventListener("touchcancel",end)}
/* closing time from the speed at release: 240 ms for a slow pull, down to 120 ms for a hard flick. Runs first (capture). */
function speed172(sh){let y0=null,t0=0;
 const start=y=>{y0=y;t0=Date.now();sh.style.transitionDuration=""};
 const stop=y=>{if(y0===null)return;const dy=y-y0,v=dy/Math.max(1,Date.now()-t0);y0=null;
  if(dy>90||(v>.5&&dy>24))sh.style.transitionDuration=Math.round(Math.max(120,Math.min(240,260-v*100)))+"ms"};
 sh.addEventListener("touchstart",e=>start(e.touches[0].clientY),{capture:true,passive:true});
 sh.addEventListener("touchend",e=>stop(e.changedTouches[0].clientY),{capture:true,passive:true});
 sh.addEventListener("pointerdown",e=>{if(e.pointerType=="mouse")start(e.clientY)},true);
 sh.addEventListener("pointerup",e=>{if(e.pointerType=="mouse")stop(e.clientY)},true)}
try{const _sd172=sheetDrag;sheetDrag=function(sh){const r=_sd172.apply(this,arguments);try{speed172(sh);pd172(sh)}catch(e){}return r}}catch(e){}

/* ---- 4. the definition bubble grows from the tapped word ---- */
try{const _sw172=show67;show67=function(sp){const r=_sw172.apply(this,arguments);
 try{if(pop67&&sp){const a=sp.getBoundingClientRect(),p=pop67.getBoundingClientRect();
  pop67.style.transformOrigin=(a.left+a.width/2-p.left)+"px "+(p.top<a.top?"100%":"0%");pop67.classList.add("in172")}}catch(e){}
 return r}}catch(e){}

/* ---- 6. Google sign-in: the button says it is working (adding a friend and restoring finish at once) ---- */
try{const _g172=g66Go;g66Go=function(){const bs=[...document.querySelectorAll("#gb66,#gb66h")],txt=bs.map(b=>b.textContent);
 const set=on=>bs.forEach((b,i)=>{b.disabled=on;b.textContent=on?"Signing in…":txt[i];if(on)b.setAttribute("aria-busy","true");else b.removeAttribute("aria-busy")});
 if(bs.some(b=>b.disabled))return;try{set(true)}catch(e){}
 const p=_g172.apply(this,arguments);Promise.resolve(p).finally(()=>{try{set(false)}catch(e){}});return p}}catch(e){}

/* ---- 7. forms: a label that stays, an example in the box, Enter, errors on blur then live ---- */
function label172(el,text,example){if(!el||el.dataset.l172||!el.id)return;el.dataset.l172=1;if(example!=null)el.placeholder=example;
 const l=document.createElement("label");l.className="lbl172";l.htmlFor=el.id;l.textContent=text;
 if(el.tagName=="INPUT"){const w=document.createElement("span");w.className="fl172";el.replaceWith(w);w.append(l,el)}else el.before(l)}
function check172(el,msg,err){let bad=false;
 const run=()=>{const e=el.value.trim()?err(el.value):"";const m=$(msg);if(!m)return;
  if(e){bad=true;m.style.color="var(--bad)";m.textContent=e}else if(bad){bad=false;m.textContent=""}};
 el.addEventListener("blur",run);el.addEventListener("input",()=>{if(bad||($(msg)&&$(msg).style.color&&$(msg).textContent))run()})}
function codeErr172(v){const c=v.replace(/\s+/g,"").replace(/^["'`]+|["'`]+$/g,"");
 if(!okCode70(c))return "That doesn’t look like a friend code. Copy it from your friend’s Settings → Friends.";
 return c==NET.uid?"That’s your own code.":""}

function retry172(){try{NET.err="";if(NET.off172)NET.off172();
 NET.off172=NET.db.collection("people").onSnapshot(s=>{NET.people=s.docs.map(d=>({id:d.id,...d.data()}));resolveNames();if(view=="learn")refreshDaily()},e=>{NET.err=e.code||"error"});
 setTimeout(()=>{if(frOpen172())friendsSheet()},800)}catch(e){}}

try{const _fs172=friendsSheet;friendsSheet=function(){const r=_fs172.apply(this,arguments);
 try{hideFr172();
  const i=$("#scrim #adc32");if(i){const row=i.closest(".fc32");label172(i,"Friend code","e.g. aB3dE5fG7hJ9kL2mN4pQ6rS8tU1v");
   if(row)row.style.alignItems="flex-end";
   i.addEventListener("keydown",e=>{if(e.key=="Enter"){e.preventDefault();addFriend32()}});i.setAttribute("enterkeyhint","done");check172(i,"#fm32",codeErr172)}
  const n=$("#scrim #nk32");if(n)n.addEventListener("keydown",e=>{if(e.key=="Enter"){e.preventDefault();nick32()}});
  const bd=$("#scrim .board");if(bd&&NET.err&&(st.friends||[]).length)bd.insertAdjacentHTML("beforebegin",`<p class="body">Couldn’t load your friends. Check your connection.</p><button class="btn ghost sm" onclick="retry172()">Retry</button>`)
 }catch(e){}return r}}catch(e){}

try{const _fbs172=fbSheet;fbSheet=function(){const r=_fbs172.apply(this,arguments);
 try{const t=$("#scrim #fbt");if(t)label172(t,FBD&&FBD.c&&FBD.c.q?"What should it say? (optional)":"Details",FBD&&FBD.c&&FBD.c.q?"e.g. The answer should be 12.5 mm":"e.g. The keypad covers the answer box")}catch(e){}return r}}catch(e){}

try{const _rs172=restoreSheet27;restoreSheet27=function(){const r=_rs172.apply(this,arguments);
 try{const t=$("#scrim #rs27");if(t){label172(t,"Progress code",'e.g. {"tolerance":"progress",…}');
  check172(t,"#rm27",v=>{try{JSON.parse(v.trim().replace(/^```[a-z]*\s*/i,"").replace(/```$/,"").replace(/[“”]/g,'"').trim());return ""}catch(e){return "That code looks cut off. Copy all of it and paste again."}})}}catch(e){}return r}}catch(e){}

/* typing Enter in a box is not keyboard navigation: don't bring back the focus ring (v170) for it */
try{addEventListener("keydown",e=>{if(e.key!="Tab"&&e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))document.documentElement.classList.remove("kbd170")},true)}catch(e){}

/* ---- 8. empty states with a next step ---- */
try{const _pr172=practice;practice=function(){const r=_pr172.apply(this,arguments);
 try{if(!Object.keys(st.miss).some(k=>QX[k])&&!$("#cont172")){const b=document.querySelector(`.pad .prow47[onclick="startPractice('miss')"]`);
  if(b)b.insertAdjacentHTML("afterend",`<button class="btn ghost" id="cont172" style="margin-top:8px" onclick="learn()">Continue your path</button>`)}}catch(e){}return r}}catch(e){}
try{const _le172=learn;learn=function(){const r=_le172.apply(this,arguments);
 try{const em=$(".screen > .empty");if(view=="learn"&&em&&!em.querySelector("button"))em.insertAdjacentHTML("beforeend",`<button class="btn" style="margin-top:16px" onclick="subSheet()">Choose another course</button>`)}catch(e){}return r}}catch(e){}
