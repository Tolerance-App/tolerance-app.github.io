/* ===== v313 (2026-12-09): Field calc is one screen with four tabs; less eye and thumb travel =====
   docs/FIELD_CALC_PLAN.md (research, baseline, every decision and its reason). Seth, 2026-12-09: "Research other apps,
   minimize the visual and finger-movement workload of using the Field calculator, and make sure human interactions make
   the Field calculator work in the way that a human would expect." His logged notes (docs/PHONE_TESTS.md, 2026-12-08):
   "Field calc should be its own screen, not the reused tools sheet. In Graph the bottom tabs hide and only return on
   Calculator." / "remove the real keyboard or give it a different way in. Flipping between all three is tedious" /
   "Graph: auto-close parentheses, if it breaks nothing."
   1. One screen. The three tiles become four tabs along the top: Calculator, Units, Equations, Graph. Equations and
      Graph (and Help) still run on the tools code (solver, graph, search are untouched), but on a phone they now fill
      the screen under the tabs instead of sliding up as a sheet: no dimmed backdrop, no handle, no second tab strip,
      no second calculator, and the app's own bottom tabs stay visible and usable on all four. Leaving through the
      bottom tabs, or tapping Calculator, always works. Wider than 960 px nothing changes (the sheet is a window there).
   2. The tab bar no longer hides when a box that uses the app keypad has focus (v254 hid it for any focused box; the
      Graph line takes focus as it opens). It still hides while the phone's own keyboard is up (Equations search).
   3. Order on the Calculator tab: Recent (oldest at the top, b309), then the entry line and its live answer, then the
      keypad. What you type is now next to the keys (measured: 526 px from key to entry before, see the plan).
      One class (e313) on the screen does this; without it the b276 order comes back.
   4. Units is a tab: the entry moves up under the tabs (where the thumb and eye just were) and every unit shows at
      once below it, with no scrolling on a 390 x 844 phone. The list stays open, so the second tap converts (was:
      open the sheet twice), and the group that fits the unit you just used stays lit. With an open bracket the keys
      come back by themselves after a unit (there is more to type); 123 always brings them back.
   5. Keypad layers (every calculator keypad in the app): fn and 123 are a two-way switch; after one fn key the keypad
      goes back to the numbers by itself (like 2nd on a TI-84); the letters have their own abc key, bottom left of the
      fn layer (where a phone keyboard keeps its switch), so nobody passes through them by accident. To make room the
      rarely used ′ key moved onto the letters layer.
   6. A missing closing bracket is forgiven: sin(30 gives 0.5 as you type, = stores sin(30), and the graph draws
      sin(x. Nothing is inserted while typing (TI-84 and Google's calculator close at the end; Desmos and GeoGebra
      insert the pair, which needs a maths editor rather than a text box).
   7. What a person expects: a second decimal point in one number is ignored; ⌫ removes a whole function name
      (sin( in one press); an operator typed straight after another replaces it (5 + × becomes 5 ×; a minus after
      × ÷ ^ is still a negative sign); a long line stays scrolled to where you are typing.
   Kept: swipe the entry left to clear, tap the entry to keep the answer, Recent and its storage (tol_fc276, tol_fc64),
   the solver, chips, paste, DEG/RAD, Work it out from a lesson (still a sheet over the question).
   No st fields added or removed. Nothing stored changes shape. */
try{FB.ver="b313"}catch(e){}
try{NEWS.unshift({d:"2026-12-09",t:[
 "Field calc is one screen now: Calculator, Units, Equations and Graph are tabs along the top, and the bottom tabs stay where they are on all four.",
 "What you type sits right above the keypad, under your recent sums.",
 "The fn keys go back to the numbers by themselves after one key. Letters have their own abc key.",
 "A missing closing bracket is forgiven: sin(30 works, in the calculator and in the graph.",
 "A % key (under fn): 200 + 10 % is 220, like the iPhone calculator."]})}catch(e){}

const FC313={tab:"calc",back:null};
const TABS313=[["calc","Calculator"],["units","Units"],["eq","Equations"],["graph","Graph"]];

/* ---- 1. one screen, four tabs ---- */
function fcEmb313(){return document.querySelector("#scrim.fc313e")}
function fcCur313(){if(fcEmb313())return TT=="graph"?"graph":TT=="help"?"help":"eq";return FC313.tab=="units"?"units":"calc"}
function fcSeg313(){const g=document.querySelector(".fc276 .fct276.seg313");if(!g)return;const cur=fcCur313();
 g.querySelectorAll("button").forEach(b=>{const on=b.dataset.t==cur;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false")})}
function fcTabs313(){const g=document.querySelector(".fc276 .fct276");if(!g)return;g.classList.add("seg313");g.setAttribute("role","tablist");g.setAttribute("aria-label","Field calc tools");
 g.innerHTML=TABS313.map(([k,t])=>`<button role="tab" data-t="${k}" onclick="fcTab313('${k}')"><span>${t}</span></button>`).join("");fcSeg313()}
function fcLeave313(){try{if(fcEmb313())closeSheet(true)}catch(e){}try{fcUnpark276()}catch(e){}}
function fcTab313(k){if(view!="field")return;try{HAP266.fire("light",0)}catch(e){}
 if(k=="eq"||k=="graph"||k=="help"){FC313.back=null;fcTool276(k);return}
 fcLeave313();FC313.tab=k=="units"?"units":"calc";fcPanel313();fcSeg313();try{fcFit276()}catch(e){}}
function fcPlace313(){const d=fcEmb313();if(!d)return;try{document.getElementById("fc276").classList.toggle("g313",TT=="graph"||TT=="calc")}catch(e){}const g=document.querySelector(".fc276 .fct276"),nav=document.querySelector(".nav");if(!g)return;
 /* where the tab bar rests, not where it is mid-slide (it slides away while the phone keyboard is up) */
 let bot=innerHeight;if(nav&&innerWidth<960&&!document.body.classList.contains("kb254")){const cs=getComputedStyle(nav),t=cs.display=="none"?innerHeight:innerHeight-(parseFloat(cs.bottom)||0)-nav.offsetHeight;if(t>innerHeight*.5&&t<innerHeight)bot=t-6}
 d.style.top=Math.max(0,Math.round(g.getBoundingClientRect().bottom+(innerHeight<=700?4:8)))+"px";d.style.bottom=Math.max(0,Math.round(innerHeight-bot))+"px"}
function fcEmbed313(){const d=document.getElementById("scrim");if(!d||view!="field"||innerWidth>=960)return;
 if(!d.querySelector(".sheet.tall #tbody")||!document.querySelector(".fc276.e313 .fct276.seg313"))return;
 if(!d.classList.contains("fc313e")){try{window.scrollTo(0,0)}catch(e){}d.classList.add("fc313e");try{document.getElementById("fc276").classList.add("emb313")}catch(e){}const tl=d.querySelector(".tl");if(tl)tl.classList.add("gwrap")}  /* gwrap: v81's pull-down-to-close skips it */
 fcPlace313();fcSeg313();try{fit29()}catch(e){}}
/* the sheet's own calculator is only the solver's here: with no equation open, go where the person came from */
function fcSolverGone313(){try{if(!fcEmb313()||TT!="calc"||CALC.sv)return;
 if(FC313.back=="eq"){FC313.back=null;tools("eq")}else fcTab313("calc")}catch(e){}}
try{const _tl313=tools;tools=function(){const r=_tl313.apply(this,arguments);try{fcEmbed313();if(fcEmb313()&&TT=="calc")queueMicrotask(fcSolverGone313)}catch(e){}return r}}catch(e){}
try{const _tb313=toolsBody;toolsBody=function(){const r=_tb313.apply(this,arguments);try{if(fcEmb313()){fcSeg313();if(TT=="calc")queueMicrotask(fcSolverGone313)}}catch(e){}return r}}catch(e){}
try{const _so313=svOpen;svOpen=function(){try{if(view=="field")FC313.back=fcEmb313()&&TT=="eq"?"eq":"calc"}catch(e){}return _so313.apply(this,arguments)}}catch(e){}
try{const _tb313h=toolsBody;toolsBody=function(){const r=_tb313h.apply(this,arguments);try{const b=document.getElementById("tbody");
 if(b&&TT=="help"&&!b.querySelector(".kh313"))b.insertAdjacentHTML("afterbegin",`<p class="sub kh313" style="margin-top:8px">Keys: fn shows the function keys for one key, then the numbers come back (123 goes back without typing). abc, bottom left of the fn keys, is the letters; ′ is there too. A missing closing bracket is filled in for you.</p>`)}catch(e){}return r}}catch(e){}
/* short phone, Graph: the keys stay at 44 px so the plot gets the rest (v288 would give the keys 48 first) */
try{const _ft313=fit29;fit29=function(){const r=_ft313.apply(this,arguments);try{const b=document.getElementById("tbody");
 if(b&&fcEmb313()&&innerHeight<=700&&b.classList.contains("g288")&&parseFloat(b.style.getPropertyValue("--kh"))>44)b.style.setProperty("--kh","44px")}catch(e){}return r}}catch(e){}
/* a short phone (375 x 667): the old fit scrolled the page and the tab bar sat on the bottom keypad rows. With the entry
   next to the keys, Recent gives up its rows first (then hides) and the keypad stays clear of the tab bar, no page scroll */
try{const _ff313=fcFit276;fcFit276=function(){const x=_ff313.apply(this,arguments);try{
 const r=document.getElementById("fc276");if(!r)return x;r.classList.remove("norec313");
 if(view!="field"||!r.classList.contains("e313")||r.classList.contains("u313")||!r.classList.contains("scroll276"))return x;
 const kbw=document.getElementById("fckb276"),rec=document.getElementById("fcr276"),nav=document.querySelector(".nav");if(!kbw||!rec)return x;
 let bot=innerHeight;if(nav&&innerWidth<960){const t=nav.getBoundingClientRect().top;if(t>innerHeight*.5)bot=t-6}
 const H=Math.floor(bot-(r.getBoundingClientRect().top+scrollY)),pb=r.style.paddingBottom,rh=rec.style.height;
 const kb=kbw.querySelector(".kb"),rows=kb&&kb.classList.contains("abc")?4:5;
 r.style.paddingBottom="";rec.style.height="0px";let left=H-r.scrollHeight;
 if(left<44){r.classList.add("norec313");left=H-r.scrollHeight}
 if(left>=0){r.classList.remove("scroll276");r.style.height=H+"px";rec.style.height="";
  if(r.classList.contains("norec313"))kbw.style.setProperty("--kh",Math.min(58,44+Math.floor(left/rows))+"px");
  rec.scrollTop=rec.scrollHeight}
 else{r.classList.remove("norec313");r.style.paddingBottom=pb;rec.style.height=rh}}catch(e){}return x}}catch(e){}
/* any other screen: the tool page goes with the calculator screen */
try{const _sh313=shell;shell=function(){try{if(fcEmb313())closeSheet(true)}catch(e){}return _sh313.apply(this,arguments)}}catch(e){}
try{const _br313=bare;bare=function(){try{if(fcEmb313())closeSheet(true)}catch(e){}return _br313.apply(this,arguments)}}catch(e){}
addEventListener("resize",()=>{if(fcEmb313()){fcPlace313();try{fit29()}catch(e){}}});
try{visualViewport.addEventListener("resize",()=>{if(fcEmb313())fcPlace313()})}catch(e){}

/* ---- 2. the tab bar only hides for the phone's own keyboard ---- */
try{const typ313=t=>!!t&&(t.tagName=="INPUT"||t.tagName=="TEXTAREA"||t.isContentEditable)&&!/^(button|checkbox|radio|range)$/.test(t.type||"")&&t.inputMode!="none"&&!t.readOnly&&t.isConnected;
 const fix313=()=>{try{if(!typ313(document.activeElement))document.body.classList.remove("kb254")}catch(e){}};
 document.addEventListener("focusin",fix313);
 const re313=()=>{try{if(fcEmb313()){fcPlace313();fit29()}}catch(e){}};
 document.addEventListener("focusin",()=>setTimeout(re313,0));document.addEventListener("focusout",()=>setTimeout(re313,0));
 /* iOS does not send focusout when a focused box is removed with its sheet, which left the bar hidden */
 const _cs313=closeSheet;closeSheet=function(){const r=_cs313.apply(this,arguments);try{const f=document.getElementById("fc276");if(f&&f.classList.contains("emb313")){f.classList.remove("emb313");if(view=="field")fcFit276()}}catch(e){}try{fix313();setTimeout(fix313,320)}catch(e){}return r}}catch(e){}

/* ---- 4. Units tab: the unit list takes the keypad's place ---- */
function fcUnitGroup313(text){let t=String(text||"").replace(/\s+$/,"").replace(/\s+to(\s+\S.*)?$/,"");if(!/[A-Za-z°]$/.test(t))return-1;
 let best=-1,len=0;UN276.forEach(([g,us],gi)=>us.forEach(u=>{if(u.length>len&&(t==u||t.endsWith(" "+u)||new RegExp("[\\d)]"+u.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&")+"$").test(t))){best=gi;len=u.length}}));return best}
function fcDim313(){const p=document.getElementById("fcu313");if(!p)return;const i=fcIn276(),g=fcUnitGroup313(i?i.value:"");
 p.querySelectorAll(".fcug276").forEach((el,k)=>{el.classList.toggle("dim313",g>=0&&k!=g);el.classList.toggle("hot313",g>=0&&k==g)});
 const h=p.querySelector(".fcuh313");if(h)h.textContent=g>=0?"Tap a lit unit to convert to it.":i&&i.value.trim()?"Tap a unit to add it. Tap a second one to convert.":"Type a number first (123), then tap its unit."}
function fcPanel313(){const w=document.getElementById("fckb276"),r=document.getElementById("fc276");if(!w||!r)return;
 const on=FC313.tab=="units"&&!FC276.parked;r.classList.toggle("u313",on);let p=document.getElementById("fcu313");
 if(!on){if(p)p.remove();return}
 try{fcMath276(true)}catch(e){}
 if(!p){const K=(v,l,c,a)=>`<button class="k ${c}" onpointerdown="${v}" tabindex="-1" aria-label="${a}">${l}</button>`;
  w.insertAdjacentHTML("beforeend",`<div class="fcu313" id="fcu313"><div class="fcul313"><p class="fcuh313"></p>
  <div class="fcu276">${UN276.map(([g,us],gi)=>`<div class="fcug276"><span>${esc(g=="Temperature"?"Temp.":g)}</span><div>${us.map((u,ui)=>`<button class="mono" onclick="fcUnit276(${gi},${ui})">${esc(u.replace(/^deg/,"°"))}</button>`).join("")}</div></div>`).join("")}</div></div>
  <div class="kb g4 ub313">${K("event.preventDefault();fcTab313('calc','@num')","123","sp","Number keys")}${K("event.preventDefault();fcTo313()","to","fn","Convert to")}${K("kbKey(event,'@bs')","⌫","fn del","Delete the character before the cursor. Hold to clear the box")}${K("kbKey(event,'@enter')","=","eq","Work it out")}</div></div>`)}
 KB.t="cin";KB.onEnter=calcRun;fcDim313()}
function fcTo313(){const i=fcIn276();if(!i)return;KB.lastDown=Date.now();const t=i.value.replace(/\s+$/,"");if(!t||/\bto$/.test(t))return;fcPut276(t.replace(/\s+to(\s+\S.*)?$/,"")+" to ",true);fcDim313()}
try{const _fu313=fcUnit276;fcUnit276=function(){const r=_fu313.apply(this,arguments);
 try{const i=fcIn276();if(FC313.tab=="units"&&i&&bal313(i.value+"1")!==i.value+"1")fcTab313("calc");else fcDim313()}catch(e){}return r}}catch(e){}
try{const _up313=fcUnpark276;fcUnpark276=function(){const r=_up313.apply(this,arguments);try{if(view=="field"){fcPanel313();fcSeg313()}}catch(e){}return r}}catch(e){}

/* ---- 3. the screen: tabs in place of the tiles, entry next to the keys ---- */
try{const _fd313=field;field=function(){FC313.tab="calc";FC313.back=null;const r=_fd313.apply(this,arguments);
 try{const root=document.getElementById("fc276");if(root){root.classList.add("e313");fcTabs313();fcPanel313();fcFit276();const rec=document.getElementById("fcr276");if(rec)rec.scrollTop=rec.scrollHeight}}catch(e){}return r}}catch(e){}
try{const _tr313=tour178;tour178=function(k,steps){try{if(k=="field"&&Array.isArray(steps))arguments[1]=[
 {el:"#fcent276",t:"Just calculate",p:"Type with the keypad. The answer shows as you go: press = (or tap the answer) to keep it. Swipe the box left to clear it."},
 {el:".fct276",t:"Four tools, one screen",p:"Units converts, Equations has every equation in the app ready to solve, Graph draws as you type. Your recent sums sit just above the entry."}]}catch(e){}
 return _tr313.apply(this,arguments)}}catch(e){}
/* a long line stays scrolled to where you type; the unit list follows the entry */
document.addEventListener("input",e=>{const t=e.target;if(!t||t.id!="cin"||!t.closest||!t.closest(".fc276"))return;
 try{if(t.selectionEnd===t.value.length)t.scrollLeft=t.scrollWidth}catch(x){}try{fcDim313()}catch(x){}});

/* ---- 6. a missing closing bracket is forgiven ---- */
function bal313(src){const s=String(src==null?"":src),st=[];
 for(const c of s){if(c=="("||c=="[")st.push(c);else if(c==")"){if(st[st.length-1]=="(")st.pop()}else if(c=="]"){if(st[st.length-1]=="[")st.pop()}}
 if(!st.length)return s;const t=s.replace(/\s+$/,"");if(!t||/[(\[+\-*\/^,;=×÷]$/.test(t))return s;
 return t+st.reverse().map(c=>c=="("?")":"]").join("")}
const balG313=s=>String(s==null?"":s).split(";").map(bal313).join(";");
/* percent, the way the iPhone calculator does it: 200 + 10 % = 220, 200 − 10 % = 180 (a percentage OF what came before),
   200 × 10 % = 20, 50 % = 0.5. Only a number followed by % is read this way; Recent keeps the line as typed. */
function pct313(src){let s=String(src==null?"":src);if(s.indexOf("%")<0)return s;
 for(let n=0;n<12;n++){const m=/(\d*\.?\d+(?:e[-+]?\d+)?)\s*%(?![\w(.])/.exec(s);if(!m)break;
  const before=s.slice(0,m.index),after=s.slice(m.index+m[0].length),bt=before.replace(/\s+$/,""),op=bt.slice(-1);let out="("+m[1]+"/100)";
  if(op=="+"||op=="-"){let d=0,k=bt.length-2,st=0;for(;k>=0;k--){const c=bt[k];if(c==")"||c=="]")d++;else if(c=="("||c=="["){if(!d){st=k+1;break}d--}}
   const L=bt.slice(st,-1).trim();if(L&&!/[+\-*\/^,;=]$/.test(L)&&!/[=;,]| to /.test(L))out="(("+L+")*"+m[1]+"/100)"}
  s=before+out+after}
 return s}
try{const _pv313=prev276;prev276=function(src){return _pv313.call(this,pct313(bal313(src)))}}catch(e){}
try{const _cr313=calcRun;calcRun=function(){
 try{const i=(view=="field"&&typeof fcIn276=="function"&&fcIn276())||document.querySelector("#scrim #cin");
  if(i&&!(CALC.fresh&&i.value===CALC.fresh)){const b=bal313(i.value);if(b!==i.value){i.value=b;CALC.draft=b}}
  var pin=i,praw=i?i.value:"",pex=i&&!(CALC.fresh&&i.value===CALC.fresh)?pct313(praw):praw;if(pex!==praw)i.value=pex}catch(e){}
 const r=_cr313.apply(this,arguments);
 try{if(pex!==praw){const h=CALC.hist[CALC.hist.length-1];                       /* Recent shows 200+10%, not the long form */
   if(h&&h.e===pex){h.e=praw;try{fcSave276()}catch(e){}try{if(view=="field"&&!FC276.parked)fcList276(true)}catch(e){}}
   if(pin&&pin.isConnected&&pin.value===pex){pin.value=praw;CALC.draft=praw}}}catch(e){}
 try{if(view=="field"&&FC313.tab=="units"&&!FC276.parked&&!FC276.err)fcTab313("calc")}catch(e){}   /* a conversion is kept: back to the keys */
 return r}}catch(e){}
/* graph: the stored function is the closed one; the box keeps what was typed */
function gSwap313(fn,self,args){const i=document.getElementById("gexp");if(!i)return fn.apply(self,args);
 const raw=i.value,b=balG313(raw);if(b===raw)return fn.apply(self,args);
 let a=null,z=null;try{a=i.selectionStart;z=i.selectionEnd}catch(e){}
 i.value=b;try{return fn.apply(self,args)}finally{try{if(i.isConnected&&i.value===b){i.value=raw;if(a!=null)i.setSelectionRange(a,z)}}catch(e){}}}
try{const _lv313=live288;live288=function(){return gSwap313(_lv313,this,arguments)}}catch(e){}
try{const _gg313=graphGo;graphGo=function(){return gSwap313(_gg313,this,arguments)}}catch(e){}

/* ---- 5 + 7. keypad layers and what a person expects from the keys ---- */
const FN313=/(?:\b(?:asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|cbrt|log10|log2|log|ln|exp|abs)\(| to |\bans|\bpi)$/;
function guard313(v){const i=document.getElementById(KB.t);if(!i||typeof v!="string")return true;
 if(KB.t=="cin"&&CALC.fresh&&i.value===CALC.fresh)return true;                 /* a kept answer: v23 decides */
 const s=i.value,a=i.selectionStart??s.length,z=i.selectionEnd??s.length;if(a!==z)return true;
 const put=(val,p)=>{i.value=val;try{i.setSelectionRange(p,p)}catch(x){}i.dispatchEvent(new Event("input",{bubbles:true}))};
 if(v=="."){const L=/[\d.]*$/.exec(s.slice(0,a))[0],R=/^[\d.]*/.exec(s.slice(a))[0];return!(L+R).includes(".")}
 if(v=="@bs"){const m=FN313.exec(s.slice(0,a));if(m&&m[0].length>1){put(s.slice(0,a-m[0].length)+s.slice(a),a-m[0].length);return false}return true}
 if(v.length==1&&"+-*/^".includes(v)&&a>0){const p=s[a-1],pp=a>1?s[a-2]:"";
  if(!"+-*/^".includes(p))return true;
  if(v=="-"&&"*/^".includes(p))return true;                                     /* 5 × −3 */
  if(pp=="e"&&/\d/.test(s[a-3]||""))return true;                                /* 2.5e-3 */
  let n=1;if(p=="-"&&pp&&"+-*/^".includes(pp))n=2;
  const head=s.slice(0,a-n);if(!head||/[(\[,;=]$/.test(head))return true;       /* a sign at the start stays */
  put(head+v+s.slice(a),head.length+1);return false}
 return true}
try{const _kb313=kbKey;kbKey=function(e,v){
 if(v=="@abc313"){if(KB.page!="fx")return;return _kb313.call(this,e,"@page")}                              /* fn -> letters */
 if(v=="@page"&&KB.page=="fx"){KB.page="abc";const r=_kb313.apply(this,arguments);if(KB.page=="abc")KB.page="fx";return r}   /* fn -> numbers */
 const was=KB.page;
 try{if(/^(cin|gexp)$/.test(KB.t||"")&&guard313(v)===false){try{e&&e.preventDefault&&e.preventDefault()}catch(x){}KB.lastDown=Date.now();
   if(KB.t=="cin")CALC.fresh="";const b=e&&e.currentTarget;if(b&&b.classList){b.classList.add("down");setTimeout(()=>b.classList.remove("down"),110)}
   try{HAP266.fire("light",0)}catch(x){}return}}catch(x){}
 const r=_kb313.apply(this,arguments);
 try{if(was=="fx"&&KB.page=="fx"&&typeof v=="string"&&v.charAt(0)!="@"){KB.page="num";KB.shift=false;kbRedraw26(e&&e.currentTarget)}}catch(x){}   /* fn is one key at a time */
 return r}}catch(e){}
try{const _kbh313=kbHTML;kbHTML=function(){let h=_kbh313.apply(this,arguments);try{
 const BT=(v,l,c,a)=>`<button class="k ${c}" onpointerdown="kbKey(event,'${v}')" tabindex="-1" aria-label="${a}">${l}</button>`;
 if(KB.page=="fx"){
  const reP=/<button class="k op[^>]*kbKey\(event,'\\''\)[^>]*>[^<]*<\/button>/,reE=/<button class="k[^>]*kbKey\(event,'='\)[^>]*>=<\/button>/,rePg=/(<button class="k sp[^>]*kbKey\(event,'@page'\)[^>]*aria-label=")[^"]*("[^>]*>)abc(<\/button>)/;
  if(KB.t=="cin")h=h.replace(/<button class="k[^>]*kbKey\(event,'x'\)[^>]*>x<\/button>/,()=>BT("%","%","op","Percent"));   /* x is on the letters (and on the graph's number keys) */
  if(reP.test(h)&&reE.test(h)&&rePg.test(h))h=h.replace(rePg,(m,a,b,c)=>a+"Number keys"+b+"123"+c).replace(reE,()=>BT("@abc313","abc","fn abc313","Letters")).replace(reP,()=>BT("=","=","","="))}
 else if(KB.page=="abc"&&!/kbKey\(event,'\\''\)/.test(h))h=h.replace(/<button class="k eq"[^>]*kbKey\(event,'@enter'\)/,m=>BT("\\'","′","op","′")+m)
 }catch(e){}return h}}catch(e){}

try{const s=document.createElement("style");s.id="css313";s.textContent=`
.fc276.e313>.fch276{order:0}.fc276.e313>.fct276{order:1}.fc276.e313>.fcrh276{order:2}.fc276.e313>.fcr276{order:3}.fc276.e313>.fcent276{order:4}.fc276.e313>.fckb276{order:5}
.fc276.e313>.fcent276{margin-top:0}
.fc276.e313>.fcrh276{margin-top:4px}
.fc276.e313 .fct276.seg313{display:flex;gap:0;margin-top:4px;padding:3px;border-radius:14px;background:var(--s1);border:1px solid var(--line)}
.fc276.e313 .fct276.seg313 button{flex:1 1 0;min-width:0;min-height:44px;flex-direction:row;gap:0;padding:0 2px;border:0;border-radius:11px;background:none;color:var(--mu);font-size:13px;font-weight:700}
.fc276.e313 .fct276.seg313 button.on{background:var(--s2);color:var(--blue);box-shadow:0 0 0 1px var(--line)}
@media (max-width:359px){.fc276.e313 .fct276.seg313 button{font-size:12px;letter-spacing:-.01em}}
.fc276.u313 #fckb276>.kb{display:none}
.fc276.u313>.fcrh276,.fc276.u313>.fcr276{display:none}
.fc276.u313>.fcent276{order:2;margin-top:8px}
.fc276.u313>.fckb276{flex:1 1 0;min-height:0;display:flex;flex-direction:column}
.fc276.u313.scroll276>.fckb276,.fc276.u313.scroll276 .fcu313,.fc276.u313.scroll276 .fcul313{flex:none}
.fcu313{display:flex;flex-direction:column;box-sizing:border-box;flex:1 1 0;min-height:0;border-radius:16px;border:1px solid var(--line);background:var(--bg);overflow:hidden}
.fcu313 .fcul313{flex:1 1 0;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:6px 8px 2px}
.fcu313 .fcuh313{margin:2px 2px 6px;font-size:12px;line-height:1.3;color:var(--mu)}
.fcu313 .fcu276{gap:4px}
.fcu313 .fcug276{align-items:center;gap:4px;transition:opacity .15s}
.fcu313 .fcug276>span{flex:0 0 54px;line-height:1.2;font-size:11px}
.fcu313 .fcug276>div{gap:3px}
.fcu313 .fcug276 button{padding:0 6px}
@media (min-width:360px){.fcu313 .fcug276>div{flex-wrap:nowrap}}
.fcu313 .fcug276.dim313{opacity:.38}
.fcu313 .fcug276.hot313>span{color:var(--blue)}
.fcu313 .fcug276.hot313 button{border-color:var(--blue)}
.fc276 .fcu313 .kb.ub313{flex:none;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:44px;border:0;border-top:1px solid var(--line);border-radius:0;padding:6px}
.fc276 .fcu313 .kb.ub313 .k{height:44px}
@media (max-width:359px){.fcu313 .fcug276{flex-direction:row;align-items:center}}
@media (max-width:389px){.fcu313 .fcul313{padding:6px 4px 2px}.fcu313 .fcug276>span{flex-basis:50px}.fcu313 .fcug276>div{gap:2px}}
.fc276.e313.norec313>.fcrh276,.fc276.e313.norec313>.fcr276{display:none}
.kb .k.abc313{color:var(--orange)}
#scrim.fc313e{background:none!important;align-items:stretch;transition:none;overflow:hidden;padding:0!important}
#scrim.fc313e .sheet{height:auto!important;align-self:stretch;max-height:none!important;width:100%;max-width:560px;border:0;border-radius:0;box-shadow:none!important;transform:none!important;opacity:1!important;transition:none!important;background:var(--bg);padding:0 16px!important}
#scrim.fc313e .sheet>.grabzone{display:none}
.fc276.emb313>*:not(.fch276):not(.fct276){display:none!important}   /* nothing of the calculator shows (or scrolls) under a tool page */
.fc276.emb313{height:auto!important;padding-bottom:0!important}
@media (max-height:700px){.fc276.emb313.g313>.fch276{display:none}.fc276.emb313.g313 .fct276.seg313{margin-top:0}
 #scrim.fc313e .sheet.tools29 #tbody.g288 .kb{gap:3px;row-gap:3px;padding:3px}#scrim.fc313e .sheet.tools29 #tbody.g288 .gx288{margin-top:3px}#scrim.fc313e .sheet.tools29 #tbody.g288 .gy288{margin:3px 0}}   /* short phone, Graph and the solver: the title row gives its height to the plot or the keys */
@media (max-height:600px){#scrim.fc313e .sheet.tools29 #tbody .kb{gap:3px;row-gap:3px;padding:3px}}
#scrim.fc313e #rail{display:none!important}
#scrim.fc313e .sheet.tools29 .tl{gap:0}`;document.head.appendChild(s)}catch(e){}

try{TF48.unshift(
 {b:"b313",k:"one313",t:"Field calc: one screen, four tabs",c:"Field calc: Calculator, Units, Equations, Graph along the top. Tap each: no sheet slides up, and Learn / Practice / Lab stay at the bottom on all four. From Graph tap Learn, then the calculator button: you are back on Calculator with your sum still there.",go:["field"]},
 {b:"b313",k:"ent313",t:"Entry above the keypad",c:"Field calc: type 9.81×75. The line and its answer are right above the keys; = moves it up into Recent (newest at the bottom).",go:["field"]},
 {b:"b313",k:"un313",t:"Units tab",c:"Type 60, tap Units, mi/h, then m/s: 26.82 m/s with the list still open (the Speed row stays lit). 123 goes back to the keys.",go:["field"]},
 {b:"b313",k:"fn313",t:"fn is one key at a time",c:"Tap fn, sin: the number keys are back by themselves. fn then 123 also goes back. Letters: fn, then abc (bottom left).",go:["field"]},
 {b:"b313",k:"par313",t:"Missing bracket forgiven",c:"fn, sin, 30 (no closing bracket): the answer shows; = keeps sin(30). Graph: sin(x draws without the bracket.",go:["field"]}
)}catch(e){}
