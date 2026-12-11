/* ===== v306 (2026-12-08): varied numbers for numeric Fill questions (engine, opt-in per question) =====
   Seth's to-do: "numeric questions draw their given values from ranges each time they're shown, so redoing a question
   gives a different answer." docs/REFERENCE.md -> "Varied numbers" has the format and rules.

   A numeric fill question may carry ONE extra field, `vary`. The static q / a / why stay as they are and are the
   fallback: no `vary`, a malformed one, or any failure while drawing = the question behaves exactly as before.
     vary:{
       vars:{ F:{def:5, min:2, max:12, step:0.5}, L:{def:0.8, pick:[0.5,0.8,1.2]} },  // def = the draw the static text uses
       calc:{ I:"b*h^3/12" },        // optional intermediates, evaluated in order, usable below
       a:"F*L^3/(48*E*I)",           // answer, in the question's own unit (full precision)
       ok:"a>0.1&&a<50",             // optional sanity test on vars/calc/a; redrawn until true (max 40 tries)
       q:"... {F} N at {L} m ...",   // question text template   ({name} = 4 significant figures, {name:3} = 3, {name:.2} = 2 decimals; flags s = 36 000 spacing, m = − sign)
       why:"... = {a} mm.",          // explanation template
       hint:"..."                    // optional Poke hint template
     }
   Rules: values sit on the step grid (so they print without float noise); the answer is computed from the DISPLAYED
   values; a draw is made once per showing (stored on the session's copy of the question, `_vd`), so re-renders agree;
   a new showing (new session, mistake-queue retry, practice, review) draws again, avoiding the previous draw of the
   same key. Keys stay "<lessonId>#<index>". Nothing is stored: no st, localStorage or Firestore change.
   Expressions go through a small own parser (no eval, no Function: the app CSP has no 'unsafe-eval'). */
try{FB.ver="b306"}catch(e){}
(function(){
const FN={sqrt:Math.sqrt,abs:Math.abs,min:Math.min,max:Math.max,sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,
  atan:Math.atan,atan2:Math.atan2,ln:Math.log,log10:Math.log10,exp:Math.exp,pow:Math.pow,floor:Math.floor,ceil:Math.ceil,round:Math.round,
  sind:x=>Math.sin(x*Math.PI/180),cosd:x=>Math.cos(x*Math.PI/180),tand:x=>Math.tan(x*Math.PI/180),
  asind:x=>Math.asin(x)*180/Math.PI,acosd:x=>Math.acos(x)*180/Math.PI,atand:x=>Math.atan(x)*180/Math.PI};
const TOK=/\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_]\w*)|(&&|\|\||<=|>=|==|!=|[-+*\/^(),<>!]))/y;
/* ev("F*L^3/(48*E*I)", {F:5,...}) -> number (booleans come back as 1/0). Throws on anything unknown. */
function ev(src,scope){
  const t=[];TOK.lastIndex=0;let p=0;src=String(src);
  while(p<src.length){TOK.lastIndex=p;const m=TOK.exec(src);if(!m){if(/^\s*$/.test(src.slice(p)))break;throw new Error("bad token at "+p)}
    t.push(m[1]!=null?{n:+m[1]}:m[2]!=null?{id:m[2]}:{op:m[3]});p=TOK.lastIndex}
  let i=0;const peek=()=>t[i],isop=o=>t[i]&&t[i].op===o;
  function need(o){if(!isop(o))throw new Error("expected "+o);i++}
  function prim(){const k=t[i++];if(!k)throw new Error("unexpected end");
    if(k.n!=null)return k.n;
    if(k.op==="("){const v=or();need(")");return v}
    if(k.op==="-")return -pow();if(k.op==="+")return pow();if(k.op==="!")return or1(pow())?0:1;
    if(k.id){if(isop("(")){i++;const f=Object.prototype.hasOwnProperty.call(FN,k.id)?FN[k.id]:null;if(!f)throw new Error("unknown function "+k.id);
        const args=[];if(!isop(")")){do{args.push(or())}while(isop(",")&&++i)}need(")");return f.apply(null,args)}
      if(k.id==="pi")return Math.PI;
      if(scope&&Object.prototype.hasOwnProperty.call(scope,k.id))return scope[k.id];throw new Error("unknown name "+k.id)}
    throw new Error("unexpected "+(k.op||""))}
  const or1=v=>v!==0&&!isNaN(v);
  function pow(){const b=prim();if(isop("^")){i++;const e=unaryPow();return Math.pow(b,e)}return b}
  function unaryPow(){if(isop("-")){i++;return -unaryPow()}if(isop("+")){i++;return unaryPow()}return pow()}
  function mul(){let v=pow();while(isop("*")||isop("/")){const o=t[i++].op;const r=pow();v=o==="*"?v*r:v/r}return v}
  function add(){let v=mul();while(isop("+")||isop("-")){const o=t[i++].op;const r=mul();v=o==="+"?v+r:v-r}return v}
  function cmp(){let v=add();while(t[i]&&["<",">","<=",">=","==","!="].includes(t[i].op)){const o=t[i++].op,r=add();
      v=(o==="<"?v<r:o===">"?v>r:o==="<="?v<=r:o===">="?v>=r:o==="=="?v===r:v!==r)?1:0}return v}
  function and(){let v=cmp();while(isop("&&")){i++;const r=cmp();v=or1(v)&&or1(r)?1:0}return v}
  function or(){let v=and();while(isop("||")){i++;const r=and();v=or1(v)||or1(r)?1:0}return v}
  const v=or();if(i<t.length)throw new Error("trailing input");return v}
/* number text: n significant figures, no float noise, plain digits in 1e-3..1e7, else a×10ⁿ */
const SUP={"-":"⁻","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};
function fmtSig(v,sf){sf=sf||4;if(!isFinite(v))return"?";if(v===0)return"0";const a=Math.abs(v);
  if(a>=1e-3&&a<1e7)return String(+v.toPrecision(sf));
  const e=Math.floor(Math.log10(a)),m=+(v/Math.pow(10,e)).toPrecision(sf);return m+"×10"+String(e).replace(/./g,c=>SUP[c]||c)}
const dec=s=>{const m=String(s).match(/\.(\d+)/);return m?m[1].length:0};
function drawVar(d,rnd){
  if(Array.isArray(d.pick))return d.pick[Math.floor(rnd()*d.pick.length)];
  const st=d.step>0?d.step:1,n=Math.round((d.max-d.min)/st),k=Math.floor(rnd()*(n+1)),dp=Math.max(dec(st),dec(d.min));
  return +(d.min+k*st).toFixed(dp)}
function sameDraw(a,b){return !!a&&!!b&&Object.keys(a).every(k=>a[k]===b[k])}
function scopeOf(v,vs){const s={};for(const k in v.vars)s[k]=vs[k];if(v.calc)for(const k in v.calc)s[k]=ev(v.calc[k],s);s.a=ev(v.a,s);return s}
/* one draw -> scope {vars…, calc…, a} or null when no draw passes `ok` */
function draw(v,rnd,avoid){rnd=rnd||Math.random;
  for(let tries=0;tries<60;tries++){const vs={};for(const k in v.vars)vs[k]=drawVar(v.vars[k],rnd);
    if(avoid&&tries<20&&sameDraw(vs,avoid))continue;
    const s=scopeOf(v,vs);if(!isFinite(s.a))continue;
    if(v.ok&&!ev(v.ok,s))continue;return s}
  return null}
/* {name} 4 sig figs · {name:3} 3 sig figs · {name:.2} 2 decimals · flags after: s = group 5+ digit integers with a space
   (36 000), m = typographic minus (−10). e.g. {N:s}  {d:.2}  {a:3m} */
const PH=/\{([A-Za-z_]\w*)(?::(\.?\d)?([sm]*))?\}/g;
function fmtSpec(v,spec,fl){let s=spec&&spec[0]==="."?(isFinite(v)?v.toFixed(+spec[1]):"?"):fmtSig(v,spec?+spec:4);
  if(fl&&fl.indexOf("s")>=0)s=s.replace(/^(-?)(\d{5,})(?=$|\.)/,(m,g,d)=>g+d.replace(/\B(?=(\d{3})+$)/g," "));
  if(fl&&fl.indexOf("m")>=0)s=s.replace(/^-/,"−");return s}
function fill(tpl,s){return String(tpl).replace(PH,(m,k,sp,fl)=>Object.prototype.hasOwnProperty.call(s,k)?fmtSpec(s[k],sp,fl):m)}
function defScope(v){const vs={};for(const k in v.vars)vs[k]=v.vars[k].def;return scopeOf(v,vs)}
function valid(v){return v&&typeof v==="object"&&v.vars&&typeof v.vars==="object"&&typeof v.a==="string"&&typeof v.q==="string"&&
  Object.keys(v.vars).length&&Object.keys(v.vars).every(k=>{const d=v.vars[k];return d&&(Array.isArray(d.pick)?d.pick.length>0&&d.pick.every(Number.isFinite):[d.min,d.max].every(Number.isFinite)&&d.max>=d.min)})}
const LAST={};
/* q -> a copy with the drawn text and answer, or q itself when it cannot be varied */
function applyVary(q,rnd,s){
  try{if(!q||!q.vary||q.t!=="fill"||typeof q.a!=="number"||!valid(q.vary))return q;
    const v=q.vary;if(typeof QFIG17!=="undefined"&&q.key&&QFIG17[q.key])return q;if(q.fig)return q;
    s=s||draw(v,rnd,q.key&&LAST[q.key]);if(!s)return q;
    if(q.key){const o={};for(const k in v.vars)o[k]=s[k];LAST[q.key]=o}
    const y={...q,q:fill(v.q,s),a:s.a,_vd:s};
    if(typeof v.why==="string")y.why=fill(v.why,s);
    if(typeof v.hint==="string")y.hint=fill(v.hint,s);
    return y}catch(e){return q}}
const API={ev,fmtSig,fmtSpec,draw,fill,defScope,valid,applyVary,FN:Object.keys(FN)};
if(typeof window!=="undefined")window.VARY306=API;
if(typeof module!=="undefined")module.exports=API;
if(typeof showQ==="function"){
  const _sq306=showQ;
  showQ=function(){try{const x=SS&&SS.qs&&SS.qs[SS.i];if(x&&x.vary&&!x._vd){const y=applyVary(x);if(y!==x)SS.qs[SS.i]=y}}catch(e){}
    return _sq306.apply(this,arguments)};
}
})();
