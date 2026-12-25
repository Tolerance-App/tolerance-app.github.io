/* ===== v286 (2026-12-07): solver answers and the graph read like a person wrote them (found by tools/taskbot.py round 2) =====
   Same rule as v284 (Seth: at most 4 significant figures, × 10ⁿ never e-notation), now for the Equations solver and Graph.
   1. "Yours"/"Given" paste chips: a long number was cut wrong. 39295400000 showed as 3.9295e+1 (the trailing-zero strip ate
      the exponent) and 10000.00001 as 1. Only the label changes; tapping still pastes the full number.
   2. Solver answers outside a lesson question show 4 significant figures (n = 3.93 × 10¹⁰, not 39295400000). Display only:
      CALC.sv.vals keeps the 6-figure value, so solving on from it is unchanged. Inside a lesson question nothing changes
      (chip feedback and the answer box read that value).
   3. Graph: a tick number that would be cut off at the right or top edge, or printed on top of another one, is left out.
   4. Graph: a function with no real value anywhere in the x range says so, instead of an empty plot.
   5. Solver: "No value fits" when one does (two close roots, or a root at the edge of the formula's range): a second,
      finer search runs only when the first finds nothing, so existing answers don't change.
   6. Graph: an equation with ln() drew nothing; axis numbers like 2e+26 are written 2 × 10²⁶.
   No st fields added or removed. */
try{FB.ver="b286"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:[
 "Equation answers in Field calc are tidier: 4 significant figures, powers of ten as × 10ⁿ.",
 "Fixed: a very large result could show on its paste chip with the wrong power of ten.",
 "Graph: numbers are no longer cut off at the edges, equations with ln now draw, and an empty plot says why.",
 "The solver finds answers it used to miss."]})}catch(e){}

/* 1. chip labels */
function chip286(v){const n=Number(v);if(!isFinite(n))return v;const a=Math.abs(n);
 return a&&(a>=1e6||a<1e-3)?num284(n):String(Number(n.toPrecision(5)))}
try{const _td286=trayDraw;trayDraw=function(){const r=_td286.apply(this,arguments);try{
 document.querySelectorAll("#tray .qchip").forEach(c=>{const v=c.dataset.v,t=c.firstChild;
  if(v&&t&&t.nodeType==3&&(v.length>9||/e/i.test(v)))t.textContent=chip286(v)})}catch(e){}return r}}catch(e){}

/* 2. solver answers (display only, never inside a lesson question) */
const UNSUP286={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-"};
try{const _sd286=svDraw;svDraw=function(){let sv=null,o=null,msg;
 try{sv=CALC.sv;if(sv&&!trayQ()){
   const m=/^(.+?) = (-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)$/i.exec(sv.msg||""),mine=!!(m&&sv.vals[m[1]]===m[2]);
   if(mine)sv.out286={f:sv.f,s:m[1],v:m[2]};else if(sv.msg)sv.out286=null;   /* any other message: that answer is old */
   const k=sv.out286;if(k&&k.f==sv.f&&sv.vals[k.s]===k.v){o=k;msg=sv.msg;const n=num284(Number(k.v));
    sv.vals[k.s]=n.replace(/ × 10(.+)$/,(x,p)=>"e"+p.replace(/./g,c=>UNSUP286[c]));if(mine)sv.msg=k.s+" = "+n}else sv.out286=null}}catch(e){o=null}
 try{return _sd286.apply(this,arguments)}finally{if(o){sv.vals[o.s]=o.v;sv.msg=msg;
   try{const i=document.getElementById("sv"+svSyms(EQX[sv.f]).indexOf(o.s));if(i)i.value=o.v}catch(e){}}}}}catch(e){}

/* a box the person types in is theirs again */
try{const _ss286=svSet;svSet=function(s){try{const sv=CALC.sv;if(sv&&sv.out286&&sv.out286.s==s)sv.out286=null}catch(e){}return _ss286.apply(this,arguments)}}catch(e){}

/* 5. "No value of b fits these numbers" when one does: the first search steps by 0.2 decades, so it jumps over two close
   roots and over a root next to where the formula stops being real. Only when it finds nothing, look again more finely. */
function root286(g,scale){const tol=scale?1e-6*Math.abs(scale):1e-9;
 const val=x=>{const r=g(x);return r===null||!isFinite(r)?null:r};
 const edge=(ok,no)=>{for(let i=0;i<60;i++){const m=(ok+no)/2;if(val(m)===null)no=m;else ok=m}return ok};
 const solve=(a,ga,b)=>{for(let i=0;i<100;i++){const m=(a+b)/2,gm=val(m);if(gm===null)return null;if(ga*gm<=0)b=m;else{a=m;ga=gm}}
  const r=(a+b)/2,gr=val(r);return gr!==null&&Math.abs(gr)<=tol?r:null};
 for(const sign of [1,-1]){let x0=null,g0=null;
  for(let p=-6;p<=6;p+=.002){const x=sign*Math.pow(10,p),gx=val(x);
   if(x0!==null){let a=x0,ga=g0,b=x,gb=gx;
    if(ga===null&&gb!==null){a=edge(b,a);ga=val(a)}else if(gb===null&&ga!==null){b=edge(a,b);gb=val(b)}
    if(ga!==null&&gb!==null&&ga*gb<=0){const r=ga===0?a:solve(a,ga,b);if(r!==null)return r}}
   x0=x;g0=gx}}
 return null}
try{const _rt286=svRoot;svRoot=function(g,scale){const r=_rt286.apply(this,arguments);return r!==null?r:root286(g,scale)}}catch(e){}

/* 3 + 4. graph */
function empty286(){const ex=CALC.g.split(";").map(s=>s.trim().replace(/^y\s*=\s*/,"")).filter(Boolean),[x0,x1]=CALC.gx;let read=0,got=0;
 for(const e of ex){let f;try{const n=norm(e);if(MJ){const c=MJ.compile(n);f=x=>c.evaluate({x,...(CALC.deg?degFns():{})})}else{miniEval(n,{x:1});f=x=>miniEval(n,{x})}}catch(er){continue}
  for(let k=0;k<=480;k++){let y;try{y=f(x0+(x1-x0)*k/480)}catch(er){continue}read=1;if(typeof y=="number"&&isFinite(y)&&++got>4)return false}}
 return !!read}
try{const _dg286=drawGraph;drawGraph=function(){const cv=document.getElementById("gcv");let c=null;
 try{if(cv&&cv.clientWidth){c=cv.getContext("2d");const ft=CanvasRenderingContext2D.prototype.fillText,W=cv.clientWidth;
  const used=[];
  c.fillText=function(t,x,y){t=String(t);
   if(/^-?[\d.]+(e[+-]?\d+)?$/.test(t)&&(/e/.test(t)||Math.abs(Number(t))>=1e6))t=num284(Number(t));
   const w=this.measureText(t).width,al=this.textAlign,l=al=="right"?x-w:al=="center"?x-w/2:x;
   if(l+w>W-1||y<10)return;
   if(al!="right"){if(used.some(u=>l<u[1]+2&&l+w>u[0]-2&&Math.abs(y-u[2])<10))return;used.push([l,l+w,y])}
   return ft.call(this,t,x,y)}}}catch(e){}
 /* 6. math.js has no ln(): an equation with ln drew nothing */
 const g0=CALC.g,g1=String(g0).replace(/\bln\s*\(/g,"log(");let r,none=false;
 try{CALC.g=g1;r=_dg286.apply(this,arguments);try{none=empty286()}catch(e){}}finally{CALC.g=g0;if(c)delete c.fillText}
 try{const rd=document.getElementById("gread");if(rd&&cv&&CALC.gm===undefined){
   if(none){const res=gRange57();rd.textContent=`Nothing to draw: no real values (or too big) for x from ${fmt57(CALC.gx[0],res)} to ${fmt57(CALC.gx[1],res)}.`;rd.dataset.m286=1}
   else if(rd.dataset.m286){delete rd.dataset.m286;if(/^Nothing to draw/.test(rd.textContent))rd.textContent=""}}}catch(e){}
 return r}}catch(e){}

try{TF48.unshift(
 {b:"b286",k:"sv286",t:"Solver answers read like a person",c:"Field calc → Equations → Spindle speed → Use in calculator. Vc 12345, D 0.0001, Solve: n = 3.93 × 10¹⁰, and the chip under Yours says the same."},
 {b:"b286",k:"graph286",t:"Graph edges and empty plots",c:"Field calc → Graph: plot x^2 from -10 to 10, no half numbers at the edges. Plot sqrt(x-50): it says Nothing to draw."}
)}catch(e){}
