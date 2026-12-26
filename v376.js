/* ===== v376 (2026-12-20): Work it out is the Field calc calculator (Tol Beta) =====
   Seth, 2026-12-20: "Does the layout you set in the Field calc carry over to the Work it out? Those should always be
   the same calculator, they definitely have not been in the past."
   Gate: FC2on() (the Tol Beta build). Gate off: every wrapper below calls straight through and the sheet is the old one.
   Gate on, in a lesson (any screen but Field calc), on the sheet's Calculator tab while no equation is open in the solver:
   1. toolsBody() still draws the old tab first (so every older layer runs as it did), then the old entry box, history,
      tip and paged keypad are taken out and calc/ui.js mounts the Field calc calculator in the sheet
      (FC2UI.mount(host, {mode:"sheet"})). The keys are the layout saved by CalcLayout (tol_fc2keys), so the keypad you
      arranged in Field calc is the one here, with its 2nd functions, grey brackets, the Undo row and the DEG chip.
      Holding a key does not open the key editor here (that stays in Field calc).
   2. Shared with Field calc: the key layout, the history list and Ans (one CalcCore). Separate: the line being typed
      (draft key tol_fc2w; plan finding H7), so a half-typed sum in Field calc is still there after a lesson.
      DEG: the sheet takes the lesson's CALC.deg (v285: degree questions open in DEG, undone on a later question) and
      never stores it; Field calc keeps its own stored DEG/RAD (tol_fcdeg284).
   3. Kept from the old sheet, on the old code: the Given / Yours chips (they type into the new line through qIns), the
      answer hand-back (a new result goes to the tray and through ansCarry with trayFmt's rounding, with v97's SI
      bookkeeping), the "Answer box: …" line and the Ans on/off toggle (they sit between the display and the keys),
      pull down to close, the Graph, Equations, Lesson and Help tabs.
   4. Still the old calculator (old entry box and paged keypad): the sheet while an equation is open in the solver
      (a question with a mapped equation opens that way; Close on the solver card shows the new calculator), and the
      sheet opened from Field calc itself. Help still describes the old entry box (matrices, variables).
   No st fields, no Firestore paths. New localStorage key tol_fc2w (the lesson draft line, this device only). */
try{FB.ver="b376"}catch(e){}
try{TF48.unshift({b:"b376",k:"wio376",t:"Work it out is the Field calc calculator",c:"Tol Beta only. First move a key in Field calc (hold a key, drag it, Done). Then Open: Work it out shows the same keys in the same places, with 2nd, the DEG chip and your Field calc history. Type 1.5 × 1000 =: the answer box says 1500 and a Yours chip appears. Ans off, another sum: the answer box stays at 1500. Graph, Equations, Lesson, Help and back to Calculator: the line is still there. Close, then open Field calc: its own line is as you left it and the lesson sum is in its history.",go:["q","p1-vec-1",3,true]})}catch(e){}

const WIOKEY376="tol_fc2w";
const wioLive376=()=>{try{return typeof FC2UI=="object"&&typeof FC2UI.mode=="function"&&FC2UI.on()}catch(e){return false}};
/* held: the calculator is in sheet mode, even if toolsBody has just redrawn the tab under it */
const wioHeld376=()=>{try{return typeof FC2UI=="object"&&typeof FC2UI.mode=="function"&&FC2UI.mode()=="sheet"}catch(e){return false}};
const wioUp376=()=>{try{return typeof FC2UI=="object"&&typeof FC2UI.mode=="function"&&FC2UI.mounted()&&FC2UI.mode()=="sheet"}catch(e){return false}};

try{const s=document.createElement("style");s.id="css376";s.textContent=`
#tbody.wio376>#wio376{order:5;flex:1 1 0;min-height:0}
#tbody.wio376 .fc2-mid{flex-direction:row-reverse;min-height:36px}
#tbody.wio376 .fc2-mid.off376{display:none}
#tbody.wio376 .fc2-mid>.cdisp{flex:none;margin:0;gap:0}
#tbody.wio376 .fc2-mid>.cdisp>:not(#carrytg){display:none}
#tbody.wio376 .fc2-mid>.useans{flex:1 1 0;min-width:0;margin:0}
#scrim .sheet.tools29 .tq.open.cap376 .qt{max-height:var(--cap376);overflow-y:auto;overscroll-behavior:contain}`;document.head.appendChild(s)}catch(e){}

/* ---- 3. a new result: the tray, then the answer box (what the calcRun wrappers of v10 and v97 did) ---- */
const WIO376={tok:new Map(),tmp:null,midH:-1};
/* the keys a pasted value becomes, to find it again in the line that was worked out (v97 looked for its text) */
function wioTok376(s){s=String(s);if(WIO376.tok.has(s))return WIO376.tok.get(s);let t=[];
 try{const c=WIO376.tmp||(WIO376.tmp=CalcCore.create({storage:null}));c.holdClear();c.typeText(s);t=c._debug().t.slice();c.holdClear()}catch(e){t=[]}
 WIO376.tok.set(s,t);return t}
function wioHas376(line,s){const t=wioTok376(s),n=t.length;if(!n)return false;
 for(let i=0;i+n<=line.length;i++){let k=0;while(k<n&&line[i+k]===t[k])k++;if(k==n)return true}return false}
function wioResult376(a){try{
 if(!a||!isFinite(a.n))return;
 const v=String(Number(Number(a.n).toPrecision(12))),n={v,u:String(a.unit||"")};
 let T=null,si=false;
 try{T=siSet97();const line=FC2UI.core()._debug().t;si=[...T].some(s=>wioHas376(line,s))||(T.size>0&&line.includes("ans")&&!!CALC.siLast97)}catch(e){si=false}
 CALC.tray=[n].concat(CALC.tray.filter(t=>t.v!=n.v||t.u!=n.u)).slice(0,12);
 CALC.siRun97=si;try{ansCarry(trayFmt(n.v))}finally{CALC.siRun97=false}
 CALC.siLast97=si;if(si&&T){T.add(n.v);T.add(trayFmt(n.v))}
 trayDraw()}catch(e){}}

/* ---- 1. the sheet's Calculator tab ---- */
function wioWant376(b){try{return !!b&&wioLive376()&&TT=="calc"&&!CALC.sv&&view!="field"&&!(typeof fcEmb313=="function"&&fcEmb313())&&
 !!b.querySelector(".cdisp #cin")&&!b.querySelector(".sv")}catch(e){return false}}
function wioOff376(m){const off=!m.querySelector("#carrytg")&&!m.querySelector("#useans");m.classList.toggle("off376",off);return off?0:m.offsetHeight}
function wioMid376(){try{const m=FC2UI.mid();if(!m)return;const h=wioOff376(m);if(h!==WIO376.midH){WIO376.midH=h;FC2UI.fit()}}catch(e){}}
/* a long question on a small phone: the open question bar keeps whole lines plus half a line and scrolls, so the
   display and 44 px keys fit under it (calc/ui.js fitSheet asks once per layout) */
function wioCap376(on){try{const tq=document.getElementById("tq");if(tq&&!on){tq.classList.remove("cap376");tq.style.removeProperty("--cap376")}}catch(e){}}
function wioShort376(px){try{const tq=document.getElementById("tq"),qt=tq&&tq.querySelector(".qt");if(!qt||!tq.classList.contains("open"))return false;
 const lh=parseFloat(getComputedStyle(qt).lineHeight)||17,h=qt.clientHeight,n=Math.max(1,Math.floor((h-px)/lh-0.5)),to=Math.round((n+0.5)*lh);
 if(to>=h)return false;tq.classList.add("cap376");tq.style.setProperty("--cap376",to+"px");return true}catch(e){return false}}
function wioSwap376(){
 const b=document.querySelector("#scrim .sheet.tools29 #tbody");
 wioCap376(false);
 if(!wioWant376(b)){if(wioHeld376())FC2UI.unmount();return}
 const cd=b.querySelector(".cdisp"),cin=cd.querySelector("#cin"),carried=String(cin.value||"").trim();
 cin.value="";try{CALC.draft=""}catch(e){}try{cin.blur()}catch(e){}
 b.querySelectorAll(":scope>.calctop,:scope>#hist,:scope>.calctip,:scope>.kb").forEach(n=>n.remove());
 b.classList.add("wio376");
 const host=document.createElement("div");host.id="wio376";cd.before(host);
 const ua=b.querySelector("#useans");
 FC2UI.mount(host,{mode:"sheet",draft:WIOKEY376,onResult:wioResult376,onShort:wioShort376,
  fill(mid){mid.appendChild(cd);if(ua)mid.appendChild(ua);WIO376.midH=wioOff376(mid)}});
 /* a line carried over from the old box (a Help example): into the new line when that is empty */
 if(carried){try{const c=FC2UI.core();if(c.view().state=="empty"){c.typeText(carried);FC2UI.render()}}catch(e){}}
 wioMid376()}
try{const _tb376=toolsBody;toolsBody=function(){const r=_tb376.apply(this,arguments);
 try{wioSwap376()}catch(e){try{console.warn("wio376",e)}catch(x){}}return r}}catch(e){}
/* the chips, the "Answer box" line and the Ans toggle are redrawn by trayDraw: keep the row between display and keys */
try{const _td376=trayDraw;trayDraw=function(){const r=_td376.apply(this,arguments);try{if(wioUp376())wioMid376()}catch(e){}return r}}catch(e){}
/* Given and Yours chips type into the new line */
try{const _qi376=qIns;qIns=function(v){if(!wioUp376())return _qi376.apply(this,arguments);
 try{FC2UI.core().typeText(String(v));FC2UI.render()}catch(e){}}}catch(e){}
/* the sheet closes: the calculator lets go at once (listeners, its draft, DEG); its keys stay drawn for the slide-out */
try{const _cs376=closeSheet;closeSheet=function(now){try{if(wioHeld376())FC2UI.unmount(!now)}catch(e){}return _cs376.apply(this,arguments)}}catch(e){}
