/* ===== v288 (2026-12-07): Graph tab: type right above the keypad =====
   docs/GRAPH_UI_PLAN.md. Seth: "Should the function you are typing be right above the keypad in the graph tool?"
   One layout for every way in (lesson → Work it out, Field calc → Graph, an equation's "Graph it").
   1. Order, top to bottom: graph, x-range row, y = row, keypad. The existing rows are moved, so ids and handlers stay.
   2. The curve redraws as you type (250 ms pause) when the line reads; while it doesn't, the last curve stays and the
      box gets a quiet dashed edge. The x boxes do the same. = and Plot still commit through graphGo.
   3. The hint shows only while y = is empty. It and the trace readout sit on the graph, so the layout never jumps.
      The ";" and drag notes are also on the Help tab.
   4. The cursor starts at the end of the equation (keys used to type in front of a loaded one), and a long line
      stays scrolled to what you are typing.
   Polish: range boxes, −, +, Reset and Plot are at least 44 px; graph keys grow to 44-48 px where the screen has room
   (they were capped at 40); key text sizes match the Field calc keypad; the solver's Clear and Close get a
   44 px hit area.
   No st fields added or removed. */
try{FB.ver="b288"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:[
 "Graph: what you type now sits right above the keypad, with the graph on top.",
 "The curve draws as you type; = or Plot still works."]})}catch(e){}

const HINT288="Type a function of x. Use ; for several. Drag the graph to read values.";

/* the readout holds the hint only while the box is empty */
function hint288(){try{const i=document.getElementById("gexp"),r=document.getElementById("gread");if(!i||!r)return;
 if(!i.value.trim()){if(r.textContent!==HINT288)r.textContent=HINT288}
 else if(r.textContent===HINT288||/^Type a function of x, then Plot/.test(r.textContent))r.textContent=""}catch(e){}}
try{const _dg288=drawGraph;drawGraph=function(){const r=_dg288.apply(this,arguments);hint288();return r}}catch(e){}

/* does the line read as a function of x? */
function reads288(src){const ex=String(src).split(";").map(s=>s.trim().replace(/^y\s*=\s*/,"")).filter(Boolean);
 return ex.every(e=>{try{const n=norm(e).replace(/\bln\s*\(/g,"log(");let v;
  if(MJ)v=MJ.compile(n).evaluate({x:1.2345,...(CALC.deg?degFns():{})});else v=miniEval(n,{x:1.2345});
  return typeof v=="number"||!!(v&&v.isComplex)}catch(er){return false}})}

let T288=0;
function live288(){try{const i=document.getElementById("gexp"),a=document.getElementById("gx0"),b=document.getElementById("gx1");if(!i)return;
 const v=i.value,ok=reads288(v);i.classList.toggle("part288",!ok);let change=false;
 if(ok&&v.trim()!==String(CALC.g).trim()){CALC.g=v;CALC.glab=null;CALC.gy=null;change=true}
 if(a&&b){const p=parseFloat(a.value),q=parseFloat(b.value);   /* only a box the person is in: the others hold rounded copies */
  if((document.activeElement===a||document.activeElement===b)&&isFinite(p)&&isFinite(q)&&q>p&&(p!==CALC.gx[0]||q!==CALC.gx[1])){CALC.gx=[p,q];change=true}}
 if(change){CALC.gm=undefined;const r=document.getElementById("gread");if(r)r.textContent="";drawGraph()}else hint288()}catch(e){}}
document.addEventListener("input",e=>{const t=e.target;if(!t||!/^g(exp|x0|x1)$/.test(t.id||""))return;
 try{if(t.selectionEnd===t.value.length)t.scrollLeft=t.scrollWidth}catch(x){}
 clearTimeout(T288);T288=setTimeout(live288,250)});
/* a commit wins over a pending redraw */
try{const _gg288=graphGo;graphGo=function(){clearTimeout(T288);const i=document.getElementById("gexp");
 if(i){i.classList.remove("part288");const r=document.getElementById("gread");if(r)r.textContent=""}return _gg288.apply(this,arguments)}}catch(e){}

/* 1. layout: move the rows after every other layer has built the tab */
function lay288(){const b=document.getElementById("tbody"),i=document.getElementById("gexp"),a=document.getElementById("gx0");
 if(!b||!i||!a||b.classList.contains("g288"))return;const y=i.closest(".gin"),x=a.closest(".gin"),cv=document.getElementById("gcv"),rd=document.getElementById("gread");
 let kb=b.querySelector("#kb");while(kb&&kb.parentNode!==b)kb=kb.parentNode;if(!y||!x||!cv||!rd||!kb)return;
 b.classList.add("g288");y.classList.add("gy288");x.classList.add("gx288");
 b.insertBefore(rd,b.firstChild);b.insertBefore(cv,rd.nextSibling);b.insertBefore(x,kb);b.insertBefore(y,kb);
 hint288();
 try{i.setSelectionRange(i.value.length,i.value.length);if(kbOn())i.focus({preventScroll:true});i.scrollLeft=i.scrollWidth}catch(e){}}
try{const _tb288=toolsBody;toolsBody=function(){clearTimeout(T288);const b0=document.getElementById("tbody");if(b0)b0.classList.remove("g288");
 const r=_tb288.apply(this,arguments);try{lay288();
  const b=document.getElementById("tbody");
  if(b&&TT=="help"&&!b.querySelector(".gh288"))b.insertAdjacentHTML("beforeend",`<p class="sub gh288">Graph: the curve draws as you type. Separate several functions with ; and drag across the graph to read values. Two fingers pan and zoom.</p>`)}catch(e){}return r}}catch(e){}

/* graph keys: as tall as fits (44-48 px), keeping at least 150 px of graph; shorter screens shrink the keys first */
try{const _fit288=fit29;fit29=function(){const b=document.getElementById("tbody");
 if(!b||!b.classList.contains("g288"))return _fit288.apply(this,arguments);
 try{const kb=b.querySelector(".kb"),cv=document.getElementById("gcv");if(!kb||!cv)return;const px=v=>parseFloat(v)||0;
  let others=0;[...b.children].forEach(c=>{if(c===kb||c.contains(kb)&&c!==kb||c===cv)return;const s=getComputedStyle(c);if(s.display=="none"||s.position=="absolute")return;others+=c.offsetHeight+px(s.marginTop)+px(s.marginBottom)});
  const k=getComputedStyle(kb),n=kb.querySelectorAll(".k").length,rows=kb.classList.contains("abc")?5:kb.classList.contains("g4")?Math.ceil(n/4):Math.ceil(n/5);
  const extra=px(k.paddingTop)+px(k.paddingBottom)+px(k.borderTopWidth)+px(k.borderBottomWidth)+(rows-1)*px(k.rowGap||k.gap||5);
  const bs=getComputedStyle(b),avail=b.clientHeight-px(bs.paddingTop)-px(bs.paddingBottom)-others-extra;
  let kh=Math.min(48,Math.floor((avail-150)/rows));
  if(kh<44)kh=Math.min(44,Math.floor((avail-96)/rows));
  cv.style.minHeight=kh<30?"72px":"";if(kh<30)kh=Math.floor((avail-72)/rows);
  const small=kh<30;kh=Math.max(30,kh);
  b.style.setProperty("--kh",kh+"px");b.style.overflowY=small?"auto":"hidden"}catch(e){}}}catch(e){}

try{const s=document.createElement("style");s.id="css288";s.textContent=`
#scrim .sheet.tools29 #tbody.g288 .graph{flex:1 1 0;min-height:96px}
#scrim .sheet.tools29 #tbody.g288 #gread{height:0;min-height:0;margin:0;overflow:visible;position:relative;z-index:2;top:6px;padding:0 44px;
 text-align:center;font-size:12px;line-height:1.4;pointer-events:none;text-shadow:0 0 3px var(--s1),0 0 3px var(--s1),0 0 6px var(--s1)}
#scrim .sheet.tools29 #tbody.g288 .gx288{margin:6px 0 0;gap:4px}
#scrim .sheet.tools29 #tbody.g288 .gx288 input.sm{flex:1 1 0;min-width:0;max-width:none;height:44px;padding:0 8px}
#scrim .sheet.tools29 #tbody.g288 .gz{margin:0;gap:4px;flex:none}
#scrim .sheet.tools29 #tbody.g288 .gz button{min-width:44px;height:44px;padding:0 8px;font-size:13px;display:grid;place-items:center}
#scrim .sheet.tools29 #tbody.g288 .gz span{display:none}
#scrim .sheet.tools29 #tbody.g288 .gy288{margin:6px 0 6px;gap:6px}
#scrim .sheet.tools29 #tbody.g288 .gy288 input{flex:1 1 0;height:46px}
#scrim .sheet.tools29 #tbody.g288 .gy288 input.part288{border-style:dashed;border-color:var(--fa)}
#scrim .sheet.tools29 #tbody.g288 .gy288 .pill{height:44px;min-width:52px;padding:0 10px;font-size:13px}
#scrim .sheet.tools29 .tbody.full .kb .k.op{font-size:24px}
#scrim .sheet.tools29 .tbody.full .kb .k.fn,#scrim .sheet.tools29 .tbody.full .kb .k.sp{font-size:15px}
#scrim .sheet.tools29 .tbody.full .kb .k.del{font-size:20px}
#scrim .sv .svh button{position:relative}
#scrim .sv .svh button::after{content:"";position:absolute;inset:-10px -6px -18px}`;document.head.appendChild(s)}catch(e){}

try{TF48.unshift(
 {b:"b288",k:"gl288",t:"Graph: type above the keypad",c:"Field calc → Graph. The y = line is just above the keys, the graph above it. Type sin(x)×x: the curve appears without Plot.",go:["q","aero-aerodynamics-2",0,1]},
 {b:"b288",k:"gq288",t:"Graph from a question",c:"Work it out → Graph on a lift question: the equation is loaded, a key press adds at the end, = redraws. Two fingers still pan and zoom.",go:["q","aero-aerodynamics-2",0,1]}
)}catch(e){}
