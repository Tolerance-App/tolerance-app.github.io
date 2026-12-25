/* ===== v284 (2026-12-07): Field calc answers read like a person wrote them (found by tools/taskbot.py) =====
   Seth: "Make sure everything shows up the way a person should feel like it should, not a computer." Picked: clean,
   at most 4 significant figures, powers of ten as × 10ⁿ, units always shown.
   1. fmt284(raw): whole numbers under a million stay exact (123456); anything else is 4 significant figures with
      trailing zeros dropped (1/3 -> 0.3333, 2^40 -> 1.1 × 10¹²); × 10ⁿ from 10⁶ up and below 10⁻³. Units: °C/°F (not
      degC), km/h (not "km / h"), N·m, lbf·ft. Matrices and other results pass through untouched.
   2. Full precision is kept: the raw math.js result stays in CALC.hist (and the saved Recent); CARRY284 maps an answer the APP
      put in the box (after = or a Recent paste) back to it, so 0.3333 × 3 after = gives 1, not 0.9999. It is dropped as
      soon as that answer is no longer in the box, so a number the person types is never changed. expand284 also reads × 10ⁿ, °C and N·m back.
   3. The box after = shows the same text as the live answer (it showed 1.099511628e+12), and the line stays as typed.
   4. A complex answer to a real sum (asin(30), √ of a negative) says "No real answer…" instead of 1.57 - 4.09i.
   5. DEG/RAD on Field calc is remembered on this device (localStorage tol_fcdeg284) and restored on the tab; lessons
      still set their own angle mode per question.
   No st fields added or removed. */
try{FB.ver="b284"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:[
 "Field calc answers are tidier: 4 significant figures, powers of ten as × 10ⁿ, and °C, km/h, N·m written the way you'd write them.",
 "Carry on from an answer and the calculator keeps its full precision behind the scenes (1 ÷ 3 × 3 is exactly 1).",
 "asin or acos of a number past ±1 now says there's no real answer, and DEG/RAD stays how you left it."]})}catch(e){}

let RUN284=false,CARRY284={};   /* shown answer -> raw, only for answers the app placed in the box; a number the person types is never changed */
const SUP284={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻"};
const UNSUP284={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-"};
function num284(v){if(!isFinite(v))return String(v);if(v===0)return"0";
 if(Number.isInteger(v)&&Math.abs(v)<1e6)return String(v);
 let p=Math.floor(Math.log10(Math.abs(v)));let m=Number((v/Math.pow(10,p)).toPrecision(4));
 if(Math.abs(m)>=10){m/=10;p+=1}
 if(p>=6||p<-3)return String(Number(m.toPrecision(4)))+" × 10"+String(p).replace(/[-\d]/g,c=>SUP284[c]);
 return String(Number(v.toPrecision(4)))}
function unit284(u){return u.replace(/\bdeg([CF])\b/g,"°$1").replace(/\s*\/\s*/g,"/").replace(/\bN m\b/g,"N·m").replace(/\blbf ft\b/g,"lbf·ft")}
function fmt284(raw){const s=String(raw==null?"":raw).trim();
 const m=/^(-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(\s+[A-Za-z°].*)?$/.exec(s);if(!m)return s;
 const v=Number(m[1]);if(!isFinite(v))return s;
 const t=num284(v)+(m[2]?" "+unit284(m[2].trim()):"");return t}
function expand284(text){let t=String(text==null?"":text);
 const keys=Object.keys(CARRY284).filter(k=>t.includes(k)).sort((a,b)=>b.length-a.length);
 keys.forEach(k=>{const re=new RegExp("(^|[^\\w.])"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\w.])","g")  /* never inside a name like log10 */;t=t.replace(re,(x,a)=>a+"("+CARRY284[k]+")")});
 return t.replace(/(\d)\s*×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(x,d,p)=>d+"e"+p.replace(/./g,c=>UNSUP284[c]))
  .replace(/°([CF])\b/g,"deg$1").replace(/·/g," ")}
window.fmt284=fmt284;window.expand284=expand284;

/* 1 + 4: every answer the Field calc shows (live line, Recent) goes through show276 */
try{const _sh284=show276;show276=function(out,src){const d=_sh284.apply(this,arguments);if(!d||d.bad)return d;
 const s=String(out).trim();
 if(/^[-+\d.e\s]*i$/.test(s)&&/\d/.test(s)&&!/(^|[^A-Za-z])i([^A-Za-z(]|$)|complex/.test(String(src||""))){  /* a complex answer the person didn't ask for */
  const z=String(src||"");return{bad:1,t:/a(sin|cos)\s*\(/.test(z)?"No real answer: asin and acos take −1 to 1":"No real answer (like the root or log of a negative number)",s:"No real answer"}}
 return{t:fmt284(s)}}}catch(e){}

/* 2: the live answer reads shown answers back at full precision */
try{const _pv284=prev276;prev276=function(src){return _pv284.call(this,expand284(src))}}catch(e){}

/* 3: = in Field calc: evaluate the full-precision line, then show the person's line and the clean answer */
try{const _cr284=calcRun;calcRun=function(){const i=view=="field"&&typeof fcIn276=="function"?fcIn276():null;
 if(!i)return _cr284.apply(this,arguments);
 const shown=i.value.trim(),full=expand284(shown),before=CALC.hist[CALC.hist.length-1];
 if(full!==shown)i.value=full;RUN284=true;let r;try{r=_cr284.apply(this,arguments)}finally{RUN284=false}
 try{const h=CALC.hist[CALC.hist.length-1];
  if(h&&h!==before){if(full!==shown&&h.e===full)h.e=shown;
   if(FC276.err){FC276.err.e=shown;i.value=shown;CALC.draft=shown;CALC.fresh=""}
   else if(!h.err){const d=show276(h.out,h.e);if(!d.bad){CARRY284={};if(d.t!==String(h.out).trim())CARRY284[d.t]=String(h.out).trim();i.value=d.t;CALC.draft=d.t;CALC.fresh=d.t;try{i.setSelectionRange(d.t.length,d.t.length)}catch(e){}}}}
  else if(i.value===full&&full!==shown)i.value=shown;
  fcLive276();if(h&&h!==before){try{fcSave276()}catch(e){}fcList276(true)}}catch(e){}
 return r}}catch(e){}

/* 3: pasting a Recent answer pastes what it shows (full precision stays behind it) */
try{fcUseO276=function(k){if(Date.now()-FC276.swt<400)return;const r=CALC.hist[k];if(!r||r.err)return;
 const d=show276(r.out,r.e);if(d&&!d.bad&&d.t!==String(r.out).trim())CARRY284[d.t]=String(r.out).trim();fcPut276(d&&!d.bad?d.t:String(r.out))}}catch(e){}
/* a carried answer is dropped once it's gone from the box */
try{const _lv284=fcLive276;fcLive276=function(){if(!RUN284)try{const i=fcIn276(),v=i?i.value:"";
 Object.keys(CARRY284).forEach(k=>{if(!v.includes(k))delete CARRY284[k]})}catch(e){}return _lv284.apply(this,arguments)}}catch(e){}

/* 5: DEG/RAD remembered for the Field calc tab */
const FCDEG284="tol_fcdeg284";
try{const _dg284=fcDeg276;fcDeg276=function(){const r=_dg284.apply(this,arguments);try{localStorage.setItem(FCDEG284,CALC.deg?"1":"0")}catch(e){}return r}}catch(e){}
try{const _fd284=field;field=function(){try{const v=localStorage.getItem(FCDEG284);if(v==="1"||v==="0")CALC.deg=v==="1"}catch(e){}
 return _fd284.apply(this,arguments)}}catch(e){}
