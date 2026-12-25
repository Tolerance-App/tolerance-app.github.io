/* ===== v276 (2026-12-07): Field calc opens straight into a calculator =====
   docs/FLAGS_PLAN.md → Track C. Seth: "The field calculator tab ... needs a complete rewrite. It's just not in a
   user-friendly format ... sometimes you just wanna calculate." TestFlight F1: "It sits way high and it cuts off
   most of the top part of that tab." F17: "The one inside of the field calculator is still the old icon."
   1. The tab is the calculator. Top to bottom: title row (RAD/DEG, Help), the entry line with a live answer under it,
      three tools (Equations, Graph, Units), Recent, and the keypad at the bottom for the thumb. Eyes stay near the
      top (Track C direction): the entry and its answer sit right under the title.
      It reuses the calculator the tools sheet has always used: the entry is #cin, the keypad is kbHTML()/kbKey, = runs
      calcRun (and every layer wrapped on it: kept result, implicit ×, SI tags, units and matrices through math.js),
      swipe the entry left to clear it (v8, with v172's Undo). Nothing is evaluated with eval/Function.
   2. Live answer: worked out on a copy of the calculator's variables (never stores anything) while you type. Lines that
      store a variable (x = 3), build big arrays (zeros, ranges with ":") or run past 300 characters wait for =.
      Tap the answer line, or (with the app keypad) tap the entry box, to keep it: same as =.
      Errors read in plain words: divided by zero, too big, unfinished brackets, unknown names, units that don't match.
   3. Recent: newest first. Tap the left side to edit that line, the right side to paste its result. Swipe a row left
      to delete it (Undo in the toast). Kept on this device in localStorage "tol_fc276" (max 30, no errors), merged
      into the calculator history the first time Field calc opens in a session; never in tol3. Recent equations
      (tol_fc64, v64) are the second tab of Recent; a tap opens the solver as before.
   4. Equations, Graph and Help open the same tools sheet as before (no lesson attached). While it is open the page's
      own entry and keypad give up their ids (parked), so the sheet's calculator and solver work exactly as in a
      lesson; when it closes, the page takes them back with whatever was in the sheet's entry.
   5. Units: a small sheet of common units. Tap one to add it after the number; tap a second to convert ("to").
   6. F1 cause: the old screen had no top bar and only 6 px of top padding, so in the app (59 px Dynamic Island inset)
      v36's solid status strip covered the title and first line. This layout pads by env(safe-area-inset-top) and
      sizes itself to end above the floating tab bar.
   7. F17: the calculator glyph is the v203 one (4 keys), here and on the tools sheet's Calculator tab.
   No st fields added or removed. */

const FC276K="tol_fc276",FC276N=30;
const FC276={parked:false,seg:"calc",err:null,merged:false,sw:null,swt:0};
const CALC276=(()=>{try{return ic('<rect x="4.5" y="2.5" width="15" height="19" rx="3.5"/><path d="M8.5 7.2h7"/>'+[[8.9,12.2],[15.1,12.2],[8.9,17.2],[15.1,17.2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".7" fill="currentColor"/>`).join(""))}catch(e){return ""}})();
const UNIC276=(()=>{try{return ic('<path d="M4 8.5h14l-3.5-3.5"/><path d="M20 15.5H6l3.5 3.5"/>')}catch(e){return ""}})();
const UN276=[["Length",["mm","cm","m","km","in","ft"]],["Force",["N","kN","lbf"]],["Pressure",["Pa","kPa","MPa","bar","psi"]],
 ["Energy",["J","kJ","kWh","BTU"]],["Power",["W","kW","hp"]],["Speed",["m/s","km/h","mi/h"]],["Mass",["g","kg","lb"]],
 ["Torque",["N m","lbf ft"]],["Temperature",["degC","degF","K"]]];

/* ---- saved Recent ---- */
function fcLoad276(){try{const a=JSON.parse(localStorage.getItem(FC276K)||"[]");if(!Array.isArray(a))return[];
 return a.filter(r=>r&&typeof r.e=="string"&&typeof r.out=="string"&&r.e.trim()).slice(-FC276N)
  .map(r=>({e:r.e.slice(0,500),out:r.out.slice(0,500),err:false,ang:r.ang=="deg"||r.ang=="rad"?r.ang:null}))}catch(e){return[]}}
function fcSave276(){try{const a=CALC.hist.filter(r=>r&&!r.err&&typeof r.e=="string").slice(-FC276N)
 .map(r=>({e:String(r.e).slice(0,500),out:String(r.out).slice(0,500),ang:r.ang||null}));localStorage.setItem(FC276K,JSON.stringify(a))}catch(e){}}
function fcMerge276(){if(FC276.merged)return;FC276.merged=true;try{const old=fcLoad276();if(!old.length)return;
 const seen=new Set(CALC.hist.map(r=>r.e+"\u0000"+r.out));CALC.hist=old.filter(r=>!seen.has(r.e+"\u0000"+r.out)).concat(CALC.hist).slice(-40)}catch(e){}}

/* ---- live answer (read-only) ---- */
const TRIGK276=["sin","cos","tan","asin","acos","atan"];
function prev276(src){const t=String(src==null?"":src).trim();
 if(!t)return{k:"empty"};
 if(t.length>300)return{k:"wait"};
 if(/(^|[^=<>!])=($|[^=])/.test(t))return{k:"store"};
 if(/:|\b(zeros|ones|identity|range|random\w*|pickRandom|matrix|sparse|resize|reshape|diag|kron)\s*\(/.test(t))return{k:"wait"};
 try{const ex=norm(imp68(t));let out;
  if(window.math&&MJ){const sc=Object.assign({},CALC.p&&typeof CALC.p.getAll=="function"?CALC.p.getAll():{});
   if(CALC.deg)Object.assign(sc,degFns());else TRIGK276.forEach(k=>{delete sc[k]});
   let r=MJ.evaluate(ex,sc);if(r&&r.entries)r=r.entries[r.entries.length-1];
   if(r===undefined)return{k:"empty"};if(typeof r=="function")return{k:"store"};out=MJ.format(r,{precision:10})}
  else out=fmtNum(miniEval(ex,Object.assign({},CALC.scope)));
  return{k:"ok",out:String(out)}}catch(e){return{k:"bad",msg:String(e&&e.message||e)}}}
const SUP276={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻"};
const pretty276=s=>String(s).replace(/(\d)e\+?(-?\d+)/g,(m,a,b)=>a+" × 10"+b.replace(/[-\d]/g,c=>SUP276[c]));
function show276(out,src){const s=String(out).trim();
 if(/^-?Infinity$/.test(s)){const z=String(src);return{bad:1,t:/\/\s*\(?\s*[-+]?0*\.?0+\s*\)?(?![\d.eE])/.test(z)?"Divided by zero":/\//.test(z)?"Divided by zero, or too big to show":"Too big to show (past 10³⁰⁸)",s:/\//.test(z)?"Divided by zero":"Too big"}}
 if(s=="NaN")return{bad:1,t:"Not a number (like 0 ÷ 0)",s:"Not a number"};
 return{t:pretty276(s)}}
function msg276(m){m=String(m||"").replace(/\s*\(char \d+\)/g,"");let u;
 if(/Unexpected end|Parenthesis \) expected|Missing \)/i.test(m))return"Unfinished: check the brackets and the last number";
 if((u=/Undefined (?:symbol|function) (\S+)/i.exec(m))||(u=/Unknown (?:symbol|function|name)\s*:?\s*(\S+)/i.exec(m))){const n=u[1].slice(0,20);
  return window.math&&MJ?`“${n}” isn't known. Store it first, like ${n} = 3`:`“${n}” isn't known in basic mode. Units and names need the full math engine (loading, or offline)`}
 if(/Units? do not match|not match|dimension/i.test(m))return"Units don't match";
 if(/Unexpected|Value expected|Syntax/i.test(m))return"Can't read that: a number or operator is missing";
 return m.slice(0,90)||"Can't work that out"}

/* the short form for a Recent row (the full sentence shows under the entry when you tap the line to fix it) */
function short276(m){const t=msg276(m);return /^Unfinished/.test(t)?"Unfinished":/^Units/.test(t)?"Units don't match":/isn't known/.test(t)?"Unknown name":/^Can't read/.test(t)?"Can't read that":t.length>28?"Error":t}
function fcIn276(){return FC276.parked?null:document.querySelector(".fc276 #cin")}
function fcLive276(){const i=fcIn276(),l=document.getElementById("fclv276");if(!i||!l)return;const v=i.value;
 i.classList.toggle("long",v.length>14);i.classList.toggle("vlong",v.length>24);
 let h="",cls="";
 if(FC276.err&&v.trim()===FC276.err.e){h=esc(FC276.err.t);cls="bad"}
 else if(v&&CALC.fresh&&v===CALC.fresh){const last=CALC.hist[CALC.hist.length-1];h=last?`<span class="m">${esc(last.e)} =</span>`:"";cls="kept"}
 else{const p=prev276(v);
  if(p.k=="ok"){const d=show276(p.out,v);h=d.bad?esc(d.t):`<span class="m">=</span> ${esc(d.t)}`;cls=d.bad?"bad":"ok"}
  else if(p.k=="store")h=`<span class="m">Press = to store it</span>`;
  else if(p.k=="wait")h=`<span class="m">Press = to work it out</span>`}
 l.className="fclv276 "+cls;l.innerHTML=h;l.disabled=cls!="ok";l.setAttribute("aria-label",cls=="ok"?"Keep this answer":"Answer")}
function fcGo276(){const i=fcIn276();if(!i||!i.value.trim())return;try{calcRun()}catch(e){}}

/* ---- head, recent, layout ---- */
function fcHead276(){const d=document.getElementById("fcdeg276");if(d){d.textContent=CALC.deg?"DEG":"RAD";d.setAttribute("aria-label",CALC.deg?"Angles in degrees. Tap for radians":"Angles in radians. Tap for degrees")}
 const s=document.getElementById("fcst276");if(s)s.textContent=window.math&&MJ?"":FC276.mjFail?"Basic mode, offline":""}
function fcDeg276(){CALC.deg=!CALC.deg;fcHead276();fcLive276()}
function fcRows276(){const h=CALC.hist;
 if(!h.length)return`<div class="fcempty276"><p>Nothing yet. Type a sum and press =. Your results stay here, on this device.</p><button class="fcex276" onclick="fcPut276('9.81*75')"><span class="mono">9.81 × 75</span>Try it</button></div>`;
 const out=[];for(let k=h.length-1;k>=0&&out.length<FC276N;k--){const r=h[k];if(!r)continue;let d=r.err?{bad:1,t:short276(r.out)}:show276(r.out,r.e);if(d.bad&&d.s)d={bad:1,t:d.s};
  out.push(`<div class="fcrow276${d.bad?" bad":""}" data-k="${k}"><button class="fce276" onclick="fcUseE276(${k})" aria-label="Edit ${esc(r.e)}">${esc(r.e)}</button>`+
   (d.bad?`<span class="fco276">${esc(d.t)}</span>`:`<button class="fco276" onclick="fcUseO276(${k})" aria-label="Paste ${esc(d.t)}">${r.ang?`<i class="ang276">${r.ang}</i>`:""}${esc(d.t)}</button>`)+`</div>`)}
 return out.join("")}
function fcEqRows276(){const rec=fcRecent64();if(!rec.length)return`<div class="fcempty276"><p>Equations you solve show up here.</p></div>`;
 return rec.map((f,i)=>`<button class="fceq276" onclick="fcOpen64(${i})"><b>${esc(fcName64(f))}</b><small class="mono">${esc(f)}</small></button>`).join("")}
function fcList276(fresh){const r=document.getElementById("fcr276");if(!r||FC276.parked)return;const hasEq=fcRecent64().length>0;if(!hasEq)FC276.seg="calc";
 const g=document.getElementById("fcseg276");
 if(g)g.innerHTML=hasEq?[["calc","Calculations"],["eq","Equations"]].map(([k,t])=>`<button role="tab" aria-selected="${FC276.seg==k}" class="${FC276.seg==k?"on":""}" onclick="FC276.seg='${k}';fcList276()"><span>${t}</span></button>`).join(""):"";
 r.innerHTML=FC276.seg=="eq"?fcEqRows276():fcRows276();if(!fresh)r.scrollTop=0}
function fcFit276(){const r=document.getElementById("fc276");if(!r||view!="field")return;try{
 const nav=document.querySelector(".nav"),desk=innerWidth>=960;let bot=innerHeight;
 if(nav&&!desk){const t=nav.getBoundingClientRect().top;if(t>innerHeight*.5)bot=t-6}
 const top=r.getBoundingClientRect().top+scrollY;const H=Math.max(0,Math.floor(bot-top));
 const kbw=document.getElementById("fckb276"),rec=document.getElementById("fcr276");if(!kbw||!rec)return;
 const kb=kbw.querySelector(".kb");const rows=kb&&kb.classList.contains("abc")?4:5,extra=(rows-1)*6+12+8;
 r.classList.remove("tight276","scroll276");r.style.height=H+"px";r.style.paddingBottom="";rec.style.height="";
 let fixed=r.scrollHeight-rec.offsetHeight-kbw.offsetHeight;          /* everything except Recent and the keypad */
 if(H-fixed-(44*rows+extra)<112){r.classList.add("tight276");fixed=r.scrollHeight-rec.offsetHeight-kbw.offsetHeight}
 const kh=Math.max(44,Math.min(58,Math.floor((H-fixed-112-extra)/rows)));  /* Recent keeps ~2 rows when it can */
 kbw.style.setProperty("--kh",kh+"px");
 /* a short screen (or very large text): the page scrolls instead, Recent keeps 2 rows, and the keypad can scroll
    clear of the floating tab bar */
 if(H-fixed-(kh*rows+extra)<96){r.classList.add("scroll276");r.style.height="auto";rec.style.height=CALC.hist.length||FC276.seg=="eq"?"96px":"";r.style.paddingBottom=Math.max(0,Math.ceil(innerHeight-bot))+8+"px"}}catch(e){}}

/* ---- actions ---- */
function fcPut276(v,replace){const i=fcIn276();if(!i)return;
 if(replace||(CALC.fresh&&i.value===CALC.fresh)){i.value=v;CALC.fresh="";try{i.setSelectionRange(v.length,v.length)}catch(e){}}
 else{try{qIns(v)}catch(e){i.value+=v}}
 CALC.draft=i.value;FC276.err=null;fcLive276()}
function fcUseE276(k){if(Date.now()-FC276.swt<400)return;const r=CALC.hist[k];if(!r)return;fcPut276(String(r.e),true);
 if(r.err){FC276.err={e:String(r.e).trim(),t:msg276(r.out)};fcLive276()}}
function fcUseO276(k){if(Date.now()-FC276.swt<400)return;const r=CALC.hist[k];if(!r||r.err)return;fcPut276(String(r.out))}
function fcTool276(tab){try{fcTool64(tab)}catch(e){}}
function fcUnits276(){fcMath276(true);const ok=!!(window.math&&MJ);
 sheet(`<p class="kick blue">Units</p><h2 class="sht">Add or convert a unit</h2><p class="body fcub276">Tap a unit to add it after your number. Tap a second one to convert to it, like <span class="mono">60 mi/h to m/s</span>.${ok?"":" Units need the full math engine, which is loading now (or you're offline)."}</p>
 <div class="fcu276">${UN276.map(([g,us],gi)=>`<div class="fcug276"><span>${esc(g)}</span><div>${us.map((u,ui)=>`<button class="mono" onclick="fcUnit276(${gi},${ui})">${esc(u.replace(/^deg/,"°"))}</button>`).join("")}</div></div>`).join("")}</div>`,"var(--blue)")}
function fcUnit276(g,k){const u=UN276[g]&&UN276[g][1][k];if(!u)return;try{closeSheet(true)}catch(e){}
 const i=fcIn276();if(!i)return;const t=i.value.replace(/\s+$/,"");let nv;
 if(/\bto\s+\S.*$/.test(t)||/\bto$/.test(t))nv=t.replace(/\bto(\s+.*)?$/,"to "+u);
 else if(/[A-Za-z°²³]$/.test(t))nv=t+" to "+u;
 else nv=(t?t+" ":"")+u;
 fcPut276(nv,true)}

/* math.js (units, matrices) is ~600 kB of script (~150 ms to run): it loads on the first touch inside the calculator, or
   after 2.5 s on the tab, so switching tabs never pays for it. Until then the live answer uses the built-in basic evaluator. */
function fcMath276(now){if(window.math&&MJ)return;const go=()=>{try{loadMath().then(m=>{FC276.mjFail=!m;if(view=="field"){fcHead276();fcLive276()}})}catch(e){}};
 if(now||MJP)return go();const idle=()=>{if(view=="field"&&!MJP)go()};
 setTimeout(()=>{if(view!="field")return;if(window.requestIdleCallback)requestIdleCallback(idle,{timeout:1500});else idle()},2500)}
document.addEventListener("pointerdown",e=>{if(!MJP&&e.target&&e.target.closest&&e.target.closest(".fc276"))fcMath276(true)},true);
/* ---- the screen ---- */
const _fd276=field;
field=function(){view="field";try{QK43=null}catch(e){}try{AUTO46=null}catch(e){}
 FC276.parked=false;FC276.err=null;fcMerge276();fcMath276();
 if(KB.page=="fill")KB.page="num";KB.shift=false;KB.t="cin";KB.onEnter=calcRun;
 const draft=CALC.draft||"";
 shell(`<div class="fc276" id="fc276">
 <div class="fch276"><h1>Field calc</h1><span class="fcst276" id="fcst276"></span><span style="flex:1"></span>
  <button class="pill fcdeg276" id="fcdeg276" onclick="fcDeg276()">RAD</button>
  <button class="fchelp276" onclick="fcTool276('help')" aria-label="Calculator help">${IC.help||"?"}</button></div>
 <div class="fcent276" id="fcent276"><input id="cin" inputmode="${kbOn()?"none":"text"}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="0" aria-label="Expression" onfocus="KB.t='cin'" onkeydown="if(event.key==='Enter'){event.preventDefault();calcRun()}">
  <button class="fclv276" id="fclv276" onclick="fcGo276()" disabled></button></div>
 <div class="fct276" role="group" aria-label="More tools">
  <button onclick="fcTool276('eq')">${IC.sigma||""}<span>Equations</span></button>
  <button onclick="fcTool276('graph')">${IC.graph||""}<span>Graph</span></button>
  <button onclick="fcUnits276()">${UNIC276}<span>Units</span></button></div>
 <div class="fcrh276"><span class="kick">Recent</span><div class="fcseg276" id="fcseg276" role="tablist"></div></div>
 <div class="fcr276" id="fcr276"></div>
 <div class="fckb276" id="fckb276">${kbHTML()}</div>
 </div>`);
 const i=fcIn276();if(i){i.value=draft;try{if(!kbOn()&&innerWidth>=960)i.focus({preventScroll:true})}catch(e){}}
 window.scrollTo(0,0);fcHead276();fcList276(1);fcLive276();requestAnimationFrame(fcFit276);setTimeout(fcFit276,350);  /* fit before the first paint, without a forced layout in the tap */
 try{tour178("field",[{el:"#fcent276",t:"Just calculate",p:"Type with the keypad. The answer shows as you go: press = (or tap the answer) to keep it. Swipe the box left to clear it."},
  {el:".fct276",t:"More tools",p:"Every equation in the app ready to solve, a graph, and unit conversion. Your recent sums sit below."}])}catch(e){}};

/* the screen's wrapper keeps 138 px of bottom padding for the tab bar; this screen sizes itself above the bar instead,
   so the wrapper's padding would only add a few px of pointless scroll. Restored on every other screen. */
try{const _sh276=shell;shell=function(){const r=_sh276.apply(this,arguments);try{const sc=document.querySelector(".screen"),p=sc&&sc.parentElement;
 if(p){if(view=="field"&&sc.querySelector(".fc276"))p.style.paddingBottom="0px";else if(p.style.paddingBottom==="0px")p.style.paddingBottom=""}}catch(e){}return r}}catch(e){}

/* ---- shared with the tools sheet: park the page's ids while the sheet is open ---- */
function fcPark276(){if(FC276.parked||view!="field")return;const c=document.querySelector(".fc276 #cin"),k=document.querySelector(".fc276 #kb");if(!c&&!k)return;
 FC276.parked=true;if(c){CALC.draft=c.value;c.id="cin276p"}if(k)k.id="kb276p"}
function fcUnpark276(){if(!FC276.parked)return;FC276.parked=false;if(view!="field")return;
 const c=document.querySelector(".fc276 #cin276p"),k=document.querySelector(".fc276 #kb276p");
 if(c){c.id="cin";c.value=CALC.draft||""}
 if(KB.page=="fill")KB.page="num";KB.shift=false;KB.t="cin";KB.onEnter=calcRun;if(k)k.outerHTML=kbHTML();
 fcHead276();fcList276();fcLive276();fcFit276()}
try{const _tl276=tools;tools=function(){if(view=="field")fcPark276();return _tl276.apply(this,arguments)}}catch(e){}
try{const _cs276=closeSheet;closeSheet=function(){try{const c=document.querySelector("#scrim #cin");if(c&&FC276.parked)CALC.draft=c.value}catch(e){}return _cs276.apply(this,arguments)}}catch(e){}
try{new MutationObserver(()=>{if(FC276.parked&&!document.querySelector("#scrim #tbody"))fcUnpark276()}).observe(document.body,{childList:true})}catch(e){}

/* the Calculator tab on the tools sheet gets the current glyph (F17) */
try{const _tb276=toolsBody;toolsBody=function(){const r=_tb276.apply(this,arguments);try{if(CALC276)document.querySelectorAll("#rail button").forEach(b=>{
 if(/tools\('calc'\)/.test(b.getAttribute("onclick")||"")&&!b.dataset.g276){const s=b.querySelector("svg");if(s){s.outerHTML=CALC276;b.dataset.g276=1}}})}catch(e){}return r}}catch(e){}

/* results and deletes (page or sheet) are saved; the page list follows */
try{const _rh276=renderHist;renderHist=function(){const r=_rh276.apply(this,arguments);fcSave276();if(view=="field"&&!FC276.parked)fcList276();return r}}catch(e){}
try{const _cr276=calcRun;calcRun=function(){const i=fcIn276(),v=i?i.value.trim():"",before=CALC.hist[CALC.hist.length-1];
 const r=_cr276.apply(this,arguments);
 if(i){fcMath276(true);const h=CALC.hist[CALC.hist.length-1],now=h&&h!==before;FC276.err=null;
  if(now&&h.err){FC276.err={e:v,t:msg276(h.out)};i.value=v;CALC.draft=v;CALC.fresh=""}   /* keep the line so it can be fixed */
  else if(now){const d=show276(h.out,h.e);
   if(d.bad){FC276.err={e:v,t:d.t};i.value=v;CALC.draft=v;CALC.fresh=""}                  /* ∞ / NaN: the line stays, in words */
   else try{HAP266.fire("medium",40)}catch(e){}}
  fcLive276()}
 return r}}catch(e){}

/* live answer follows every change to the entry */
document.addEventListener("input",e=>{if(e.target&&e.target.id=="cin"&&e.target.closest&&e.target.closest(".fc276")){CALC.draft=e.target.value;if(FC276.err&&e.target.value.trim()!==FC276.err.e)FC276.err=null;fcLive276()}});
let FQ276=0;const fcSoon276=()=>{if(view!="field")return;cancelAnimationFrame(FQ276);FQ276=requestAnimationFrame(fcLive276)};
document.addEventListener("pointerup",fcSoon276);document.addEventListener("click",fcSoon276);
addEventListener("resize",()=>{if(view=="field")fcFit276()});try{visualViewport.addEventListener("resize",()=>{if(view=="field")fcFit276()})}catch(e){}

/* with the app keypad, a tap on the entry box keeps the answer (= Enter), when there is one to keep */
try{let d0=null;
 document.addEventListener("pointerdown",e=>{const c=e.target&&e.target.closest&&e.target.closest(".fc276 #cin");d0=c?{x:e.clientX,y:e.clientY}:null});
 document.addEventListener("pointerup",e=>{const s=d0;d0=null;if(!s||Math.abs(e.clientX-s.x)>8||Math.abs(e.clientY-s.y)>8||!kbOn())return;
  const i=fcIn276();if(!i||!i.value.trim()||(CALC.fresh&&i.value===CALC.fresh))return;if(prev276(i.value).k!="ok")return;
  setTimeout(()=>{try{calcRun()}catch(x){}},0)})}catch(e){}

/* swipe a Recent row left to delete it */
try{
 document.addEventListener("pointerdown",e=>{const row=e.target&&e.target.closest&&e.target.closest(".fcrow276");FC276.sw=row?{row,x:e.clientX,y:e.clientY,dx:0}:null});
 document.addEventListener("pointermove",e=>{const s=FC276.sw;if(!s)return;s.dx=e.clientX-s.x;
  if(Math.abs(e.clientY-s.y)>30&&Math.abs(s.dx)<20){s.row.style.transform="";s.row.style.opacity="";FC276.sw=null;return}
  if(s.dx<-8){s.row.style.transition="none";s.row.style.transform=`translateX(${Math.max(s.dx,-160)}px)`;s.row.style.opacity=String(Math.max(.25,1+s.dx/200))}});
 const end=e=>{const s=FC276.sw;if(!s)return;FC276.sw=null;s.row.style.transition="";s.row.style.transform="";s.row.style.opacity="";if(e.type=="pointercancel"||s.dx>-70)return;
  FC276.swt=Date.now();const k=+s.row.dataset.k,rec=CALC.hist[k];if(!rec)return;CALC.hist.splice(k,1);renderHist();try{HAP266.fire("light",0)}catch(x){}
  try{toast172("Removed",{undo:()=>{CALC.hist.splice(Math.min(k,CALC.hist.length),0,rec);renderHist()}})}catch(x){}};
 document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end)}catch(e){}

try{const s=document.createElement("style");s.id="css276";s.textContent=`
.fc276{display:flex;flex-direction:column;max-width:560px;margin:0 auto;padding:calc(env(safe-area-inset-top,0px) + 8px) 16px 0;box-sizing:border-box;min-height:0}
.fc276>*{flex:none}
.fch276{display:flex;align-items:center;gap:8px;min-height:44px}
.fch276 h1{margin:0;font-size:20px;font-weight:800;letter-spacing:-.01em;color:var(--tx)}
.fcst276{font-size:12px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.fc276 .fcdeg276{min-width:56px;min-height:44px;font-family:"JetBrains Mono",monospace;font-size:12px;font-weight:700}
.fchelp276{width:44px;height:44px;display:grid;place-items:center;border-radius:12px;color:var(--mu);background:none;border:0;margin-right:-8px}
.fchelp276 .i{width:22px;height:22px}
.fcent276{margin-top:8px;padding:8px 16px;border-radius:18px;background:var(--s1);border:1px solid var(--line)}
.fcent276:focus-within{border-color:var(--blue)}
.fcent276 #cin{display:block;width:100%;height:44px;padding:0;border:0;outline:0;background:none;color:var(--tx);font:600 28px/44px "JetBrains Mono",monospace;caret-color:var(--blue)}
.fcent276 #cin.long{font-size:20px}.fcent276 #cin.vlong{font-size:15px}
.fcent276 #cin::placeholder{color:var(--fa)}
.fclv276{display:block;width:100%;min-height:44px;margin:0;padding:0;border:0;background:none;text-align:right;font:600 20px/1.2 "JetBrains Mono",monospace;color:var(--tx);overflow-wrap:anywhere;opacity:1}
.fclv276:disabled{cursor:default}
.fclv276 .m{color:var(--mu);font-weight:500}
.fclv276.kept,.fclv276.kept .m{font-size:15px}
.fclv276.bad{color:var(--bad);font-size:15px;line-height:1.3;font-family:inherit}
.fct276{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
.fct276 button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:52px;padding:4px;border-radius:14px;border:1px solid var(--line);background:var(--s1);color:var(--tx);font-size:12px;font-weight:700;min-width:0}
.fct276 button .i{width:22px;height:22px;color:var(--blue)}
.fct276 button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fcrh276{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;min-height:32px}
.fcrh276 .kick{margin:0}
.fcseg276{display:flex;gap:4px}
.fcseg276 button{min-height:44px;padding:0;border:0;background:none;display:grid;place-items:center}
.fcseg276 button span{display:block;padding:6px 12px;border-radius:99px;font-size:12px;font-weight:700;color:var(--mu);border:1px solid var(--line)}
.fcseg276 button.on span{color:var(--blue);border-color:var(--blue)}
.fc276 .fcr276{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;margin:0 -16px;padding:0 16px 8px;-webkit-overflow-scrolling:touch}
.fcrow276{display:flex;align-items:stretch;gap:8px;border-bottom:1px solid var(--line);touch-action:pan-y;transition:transform .2s ease,opacity .2s ease}
.fcrow276 button,.fcrow276 .fco276{min-height:48px;border:0;background:none;padding:0;font:500 15px/48px "JetBrains Mono",monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fce276{flex:1 1 auto;min-width:0;text-align:left;color:var(--mu)}
.fco276{flex:0 1 auto;max-width:58%;text-align:right;color:var(--tx);font-weight:700!important}
.fcrow276.bad .fco276{color:var(--bad);font-family:inherit!important;font-size:12px!important;font-weight:600!important;white-space:normal;line-height:1.3!important;display:flex;align-items:center;justify-content:flex-end}
.ang276{font-style:normal;font-size:12px;color:var(--mu);margin-right:8px;font-weight:600}
.fceq276{display:block;width:100%;min-height:52px;padding:8px 0;border:0;border-bottom:1px solid var(--line);background:none;text-align:left;color:var(--tx)}
.fceq276 b{display:block;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fceq276 small{display:block;font-size:12px;color:var(--mu);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:"JetBrains Mono",monospace}
.fcempty276{padding:8px 0;color:var(--mu);font-size:15px;line-height:1.4}
.fcempty276 p{margin:0 0 12px}
.fcex276{display:inline-flex;align-items:center;gap:12px;min-height:44px;padding:0 16px;border-radius:12px;border:1px solid var(--line);background:var(--s1);color:var(--mu);font-size:12px;font-weight:700}
.fcex276 .mono{font-family:"JetBrains Mono",monospace;font-size:15px;color:var(--tx)}
.fckb276{padding:8px 0 0}
.fc276 .kb{margin:0;gap:6px;padding:6px;border-radius:16px}
.fc276 .kb .k{height:var(--kh,48px);min-height:0;line-height:1;overflow:hidden;border-radius:10px;font-size:17px}
.fc276 .kb.g5,.fc276 .kb.g4{grid-auto-rows:var(--kh,48px)}
.fc276 .kb .k.num{font-size:22px}.fc276 .kb .k.op{font-size:24px}.fc276 .kb .k.eq{font-size:24px}.fc276 .kb .k.del{font-size:20px}
.fc276 .kb .k.fn,.fc276 .kb .k.sp{font-size:15px}
.fc276 .kb .kr{gap:6px}
.fc276.tight276 .fct276{margin-top:8px}
.fc276.tight276 .fct276 button{min-height:44px;gap:2px}
.fc276.tight276 .fct276 button .i{width:18px;height:18px}
.fc276.tight276 .fcent276{padding:4px 16px}
.fc276.tight276 .fcrh276{margin-top:0}
.fc276.scroll276 .fcr276{flex:none}
.fcub276{margin-bottom:12px}
.fcu276{display:flex;flex-direction:column;gap:8px}
.fcug276{display:flex;align-items:flex-start;gap:8px}
.fcug276>span{flex:0 0 84px;line-height:44px;font-size:12px;font-weight:700;color:var(--mu)}
.fcug276>div{display:flex;flex-wrap:wrap;gap:6px;min-width:0}
.fcug276 button{min-height:44px;min-width:44px;padding:0 12px;border-radius:12px;border:1px solid var(--line);background:var(--s2);color:var(--tx);font-size:15px;font-family:"JetBrains Mono",monospace}
@media (max-width:359px){.fcug276{flex-direction:column;align-items:flex-start;gap:4px}.fcug276>span{flex:none;line-height:1.3}}
@media (min-width:960px){.fc276{padding-top:24px}}`;document.head.appendChild(s)}catch(e){}
