/* ===== v378 (2026-12-20): the solver card in Work it out uses the Field calc keypad (Tol Beta) =====
   Seth, 2026-12-20: "Those should always be the same calculator." b376 put the sheet's Calculator tab on the Field calc
   calculator, but a question with a mapped equation opens on the solver card, and that page still had the old entry box
   and the old paged keypad, so testers met the old keys first.
   Gate: FC2on() (Tol Beta). Gate off: every wrapper below calls straight through; nothing here draws or moves anything.
   1. The solver page (lesson Work it out with CALC.sv, and the Field calc tool page opened by holding an equation):
      the solver card and all of its logic stay as they were (v239 / v263 / v277 judge, steps, reveal card, v300, v62's
      box values and cursor). Only what was under it changes: the old entry box (#cin, hidden), the history, the tip and
      the paged keypad go, and calc/ui.js FC2UI.pad() draws the Field calc keypad from the saved layout (tol_fc2keys:
      same keys, places, sizes, 2nd faces and haptics). A key types into the selected solver box exactly as the old keys
      did (text at the cursor, ← →, ⌫, hold ⌫ clears the box); = does what the old ⏎ did there (next box, then Solve).
      Keys a solver box has no use for (∛, x!, Clear units) stay in their place, greyed out. Ans types the last answer.
      Fit (375 x 667 with the keys up): the keys keep the Field calc size (44 px or more) at the bottom of the sheet;
      everything else on the page (the solver card first, then the Given / Yours chips and the Ans / RAD row) scrolls
      in its own area above them. When the card does not fit there, the open question bar gives way first (v376's cap:
      whole lines plus half a line, it scrolls). The page opens with a box selected (the first empty one that is not
      the left-hand side), so the keys always have somewhere to type.
   2. Leftovers from b376: Help describes the new calculator (no matrices or stored variables, which it does not do);
      a bare number then = goes to the answer box as the old calculator did (calc/ui.js onBare); Graph Analyze's copy
      button puts the number on the lesson's own line when it was opened from a lesson (calc/geval.js, wioType378).
   No st fields, no Firestore paths, no new storage keys. */
try{FB.ver="b378"}catch(e){}
try{TF48.unshift({b:"b378",k:"sv378",t:"The equation solver uses your Field calc keys",c:"Tol Beta only. First move a key in Field calc (hold a key, drag it, Done). Open: Work it out lands on Step 1 (Pitch diameter) with your Field calc keys under it, same places. The m box is selected: type 2.5, tap N, type 32, then =: d becomes 80 and Step 2 appears. Step 2: tap m, 2.5, =. The answer box gets 85. Close on the card: the full calculator. Type 7 then =: the answer box says 7.",go:["q","mech-gear-1",2,true]})}catch(e){}

const SV378={pad:null,cardH:-1};
const on378=()=>{try{return typeof FC2on=="function"&&FC2on()&&typeof FC2UI=="object"&&typeof FC2UI.pad=="function"}catch(e){return false}};

try{const s=document.createElement("style");s.id="css378";s.textContent=`
#scrim #tbody.sv378{display:flex;flex-direction:column;overflow:hidden!important}
#scrim #tbody.sv378>#svs378{flex:1 1 0;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) auto;align-content:start;column-gap:8px;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none}
#scrim #tbody.sv378>#svs378::-webkit-scrollbar{display:none}
#scrim #tbody.sv378>#svs378.more378{-webkit-mask-image:linear-gradient(#000 calc(100% - 18px),transparent);mask-image:linear-gradient(#000 calc(100% - 18px),transparent)}
#scrim #tbody.sv378>#svs378>*{grid-column:1/-1;min-width:0}
#scrim #tbody.sv378>#svs378>#tray{grid-column:1;align-self:center;flex-wrap:wrap;row-gap:6px;overflow:visible;touch-action:auto}
#scrim #tbody.sv378>#svs378>.cdisp{grid-column:2;align-self:center}
#scrim #tbody.sv378>#svp378{flex:none;order:99;padding-top:8px}
#scrim #tbody.sv378 .cdisp>#cin{display:none}
#scrim #tbody.sv378 .cdisp{display:flex;justify-content:flex-end;align-items:center;gap:8px;margin:0 0 4px}
#scrim #tbody.sv378 .cdisp:not(:has(>:not(#cin))){display:none}
#scrim #tbody.sv378 .cdisp>*{position:static;margin:0}`;document.head.appendChild(s)}catch(e){}

/* ---- 1. what each key does in a solver box (the old keys' text; v62's svNum reads arithmetic, k, M and %) ---- */
const TX378={add:"+",sub:"-",mul:"*",div:"/",pow:"^",lp:"(",rp:")",dot:".",pi:"pi",e:"exp(1)",ee:"e",sq:"^2",cube:"^3",inv:"^(-1)",pct:"%",
 sin:"sin(",cos:"cos(",tan:"tan(",asin:"asin(",acos:"acos(",atan:"atan(",ln:"ln(",log:"log10(",sqrt:"sqrt(",exp:"exp(",p10:"10^",abs:"abs("};
for(let d=0;d<10;d++)TX378["d"+d]=String(d);
const ACT378=new Set(["left","right","del","eq","ans","clear"]);
function svBox378(){const id=KB.t;return id&&/^sv\d+$/.test(id)?document.getElementById(id):null}
/* the last answer as plain digits: the shared Ans (Field calc and Work it out), else the newest Yours chip */
function svAns378(){try{const a=FC2UI.core().ans();if(a&&isFinite(a.n)&&!a.u)return String(Number(Number(a.n).toPrecision(12)))}catch(e){}
 try{const t=CALC.tray&&CALC.tray[0];if(t&&isFinite(+t.v))return String(t.v)}catch(e){}return null}
function svCan378(id){if(id=="ans")return svAns378()!=null;return id in TX378||ACT378.has(id)}
function svPut378(i,val,p){i.value=val;try{i.setSelectionRange(p,p)}catch(x){}i.dispatchEvent(new Event("input",{bubbles:true}))}
/* a box to type into: the selected one, else the first empty box that is not the left-hand side, else the first */
function svPick378(){try{const sv=CALC.sv,q=sv&&EQX[sv.f];if(!q)return false;const syms=svSyms(q);
 let k=syms.findIndex((s,j)=>j>0&&!String(sv.vals[s]||"").trim());if(k<0)k=syms.findIndex(s=>!String(sv.vals[s]||"").trim());if(k<0)k=0;
 if(typeof sv60Pick=="function"&&document.querySelector(".sv .s60-"+k))sv60Pick(k);else{const i=document.getElementById("sv"+k);if(i){try{i.focus({preventScroll:true})}catch(e){}svFocus(k)}}
 return !!svBox378()}catch(e){return false}}
function svKey378(id){
 let i=svBox378();if(!i&&svPick378())i=svBox378();if(!i)return false;
 if(id=="eq"){if(KB.onEnter)KB.onEnter();return true}
 const a=i.selectionStart??i.value.length,z=i.selectionEnd??i.value.length;
 if(id=="clear"){if(!i.value)return false;svPut378(i,"",0);return true}
 if(id=="del"){if(a!=z)svPut378(i,i.value.slice(0,a)+i.value.slice(z),a);else if(a>0)svPut378(i,i.value.slice(0,a-1)+i.value.slice(a),a-1);return true}
 if(id=="left"||id=="right"){const p=id=="left"?Math.max(0,a-1):Math.min(i.value.length,z+1);try{i.setSelectionRange(p,p)}catch(x){}try{svDraw()}catch(x){}return true}
 const t=id=="ans"?svAns378():TX378[id];if(t==null)return false;
 svPut378(i,i.value.slice(0,a)+t+i.value.slice(z),a+t.length);
 try{const n=svBox378();if(n&&document.activeElement!==n&&!kbOn())n.focus({preventScroll:true})}catch(x){}
 return true}

/* ---- the page: the card and the chips scroll above, the keys stay at the bottom ---- */
function svWant378(b){try{return !!b&&on378()&&TT=="calc"&&!!CALC.sv&&!!b.querySelector(".sv")&&!!b.querySelector(".cdisp")}catch(e){return false}}
function svOff378(keep){const p=SV378.pad;SV378.pad=null;SV378.cardH=-1;if(p){try{p.destroy(keep)}catch(e){}}}
function svFit378(force){try{const b=document.querySelector("#scrim #tbody.sv378"),sc=b&&b.querySelector("#svs378"),card=sc&&sc.querySelector(".sv");if(!card||!SV378.pad)return;
 const h=card.offsetHeight;if(!force&&h===SV378.cardH)return;SV378.cardH=h;
 SV378.pad.fit();
 if(typeof wioCap376=="function")wioCap376(false);
 const need=h+(parseFloat(getComputedStyle(card).marginBottom)||0)-sc.clientHeight;
 if(need>0&&typeof wioShort376=="function")wioShort376(need);
 svSeen378();svMore378()}catch(e){}}
/* more below the fold (the chips, the Ans row): the area's bottom edge fades instead of cutting a row in half */
function svMore378(){try{const sc=document.querySelector("#scrim #svs378");if(sc)sc.classList.toggle("more378",sc.scrollTop+sc.clientHeight<sc.scrollHeight-2)}catch(e){}}
/* keep the selected box in view inside the card's own area (never scroll the page) */
function svSeen378(){try{const sc=document.querySelector("#scrim #svs378"),el=sc&&(sc.querySelector(".sv .s60sel")||svBox378());if(!el)return;
 const r=el.getBoundingClientRect(),s=sc.getBoundingClientRect();if(r.top<s.top)sc.scrollTop-=s.top-r.top+6;else if(r.bottom>s.bottom)sc.scrollTop+=Math.min(r.top-s.top-6,r.bottom-s.bottom+6)}catch(e){}}
function svSwap378(){
 const b=document.querySelector("#scrim #tbody");
 if(!svWant378(b)){if(SV378.pad&&!(b&&b.contains(SV378.pad.root)))svOff378();if(b&&b.classList.contains("sv378")&&!b.querySelector("#svp378"))b.classList.remove("sv378");return}
 if(SV378.pad&&b.contains(SV378.pad.root))return svFit378(true);
 svOff378();
 b.querySelectorAll(":scope>.calctop,:scope>#hist,:scope>.calctip,:scope>.kb,:scope>#kbwrap").forEach(n=>n.remove());
 const cin=b.querySelector(".cdisp #cin");if(cin){try{cin.blur()}catch(e){}}
 b.classList.add("sv378");
 const sc=document.createElement("div");sc.id="svs378";
 [...b.children].forEach(n=>sc.appendChild(n));
 b.appendChild(sc);sc.addEventListener("scroll",svMore378,{passive:true});
 const ph=document.createElement("div");ph.id="svp378";b.appendChild(ph);
 SV378.pad=FC2UI.pad(ph,{onKey:svKey378,can:svCan378});
 if(!svBox378())svPick378();
 sc.scrollTop=0;
 svFit378(true)}
try{const _tb378=toolsBody;toolsBody=function(){
 /* the page is drawn again: the older layers (v376's calculator among them) see a plain #tbody */
 try{const b=document.querySelector("#scrim #tbody.sv378");if(b)b.classList.remove("sv378")}catch(e){}
 const r=_tb378.apply(this,arguments);
 try{svSwap378()}catch(e){try{console.warn("sv378",e)}catch(x){}}
 try{help378()}catch(e){}return r}}catch(e){}
/* the card redraws on every key (svSet -> svDraw): Ans may have come in, the card may have grown (Step 2, reveal) */
try{const _svd378=svDraw;svDraw=function(){const r=_svd378.apply(this,arguments);
 try{if(SV378.pad&&SV378.pad.root.isConnected){SV378.pad.paint();svFit378(false)}}catch(e){}return r}}catch(e){}
/* a selected box stays in view */
try{const _svf378=svFocus;svFocus=function(){const r=_svf378.apply(this,arguments);try{if(SV378.pad)requestAnimationFrame(svSeen378)}catch(e){}return r}}catch(e){}
/* the sheet closes: the pad lets go at once; its keys stay drawn for the slide-out */
try{const _cs378=closeSheet;closeSheet=function(now){try{if(SV378.pad)svOff378(!now)}catch(e){}return _cs378.apply(this,arguments)}}catch(e){}
addEventListener("resize",()=>{try{if(SV378.pad)svFit378(true)}catch(e){}});

/* ---- 2b. a bare number then = : to the answer box (the old calculator carried it there) ---- */
function bare378(v){try{if(!v||v.state!="typing"||view=="field")return;
 const t=String(v.text||"").replace(/−/g,"-").replace(/\s+/g,"").replace(/×10\^/,"e");
 if(!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/.test(t))return;const n=Number(t);if(!isFinite(n))return;
 if(typeof wioResult376=="function")wioResult376({n,unit:""})}catch(e){}}
try{const _m378=FC2UI.mount;FC2UI.mount=function(host,opts){try{if(opts&&opts.mode=="sheet"&&!opts.onBare)opts.onBare=bare378}catch(e){}return _m378.apply(this,arguments)}}catch(e){}

/* ---- 2c. Graph Analyze (calc/geval.js): a number onto the lesson's own line ---- */
function wioType378(s){try{if(!on378()||view=="field")return false;const c=FC2UI.core();
 if(FC2UI.mode()=="sheet"){const ok=c.typeText(String(s));FC2UI.render();return ok}
 const was=c.draft();c.useDraft(typeof WIOKEY376=="string"?WIOKEY376:"tol_fc2w");let ok=false;try{ok=c.typeText(String(s))}finally{c.useDraft(was)}return ok}catch(e){return false}}

/* ---- 2a. Help: what is true of the new calculator ---- */
const HELP378=()=>{const ex=t=>`<code onclick="helpEx378(this.textContent)">${esc(t)}</code>`;
 return `<h3>Keys</h3><p>These are your Field calc keys, in the places you set. 2nd turns the orange labels on for one key. Hold ⌫ to clear the line. To move keys, hold one in Field calc.</p>
<h3>Numbers from the question</h3><p>Tap a Given chip to type it. Each answer becomes a Yours chip and, while Ans is on, goes to the answer box. A number on its own then = goes to the answer box too.</p>
<h3>Units</h3><p>Type a unit after a number and convert with “to” (on a keyboard, or tap one): ${ex("5 kN * 2 m to N m")} ${ex("100 kPa * 0.03 m^3 to kJ")} ${ex("60 mi/h to m/s")}</p>
<h3>Angles</h3><p>The RAD chip switches to DEG. A question in degrees opens in DEG.</p>
<h3>Equations</h3><p>When a question has an equation, Work it out opens it first. Tap a letter in the equation and type its value; = moves to the next box. Leave one box empty, then Solve. A box takes sums like 2*3 or 1/2. Close shows the calculator.</p>
<p class="sub">Matrices and stored variables (x = 3) are not in this calculator.</p>`};
function help378(){const b=document.querySelector("#scrim #tbody");if(!b||TT!="help"||!on378())return;const h=b.querySelector(".hlp");if(!h||h.dataset.h378)return;
 h.dataset.h378="1";h.innerHTML=HELP378();const k=b.querySelector(".kh313");if(k)k.remove()}
/* an example: to the calculator, as the whole line (the old box was replaced the same way) */
function helpEx378(t){try{CALC.draft="";tools("calc");setTimeout(()=>{try{const m=FC2UI.mode();if(m!="sheet"&&m!="field")return;const c=FC2UI.core();
  if(c.view().state!="empty")c.holdClear();c.typeText(String(t));FC2UI.render()}catch(e){}},0)}catch(e){}}
