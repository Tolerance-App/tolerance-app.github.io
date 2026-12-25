/* ===== v351 (2026-12-14): lab sweep after phone build 49: every lab toured, sliders that did nothing drawn, round parts round, zipper slider haptics, orange Play, no time sliders, shared labs once =====
   Seth, phone, 1.0.2 (49): "You are the check for each demo… take a screenshot of each lab… move a couple sliders, guess what it
   should change and not change on the lab, and see what changes. Some sliders don't do what they should."
   New tool: `python tools/labtour.py OUTDIR all` opens every lab as the Lab tab does (435 models), moves every slider and
   records what changed (sheet per lab + DEAD / TEXTONLY / SHIFT flags). Every sheet was reviewed; fixes are in the modules
   edited in place (d3/*.js, phys/*.js, statics/, mom/) and in the numbered sections below.
   1. Slider haptics. Seth: "Can we make the slider vibration like a fine zipper? Right now it clicks at uneven intervals… Maybe
      vary the vibration with speed that the slider is moving?" One tick per 7 px the thumb travels (a tooth), so the ticks are
      evenly spaced along the track and come faster the faster the thumb moves (at most one every 22 ms); a firmer tick at each
      end; a count slider (12 steps or fewer) ticks once per step. v266's ticks at the default value and the quarter marks are
      gone (they were the uneven clicks). v266.js gained two hooks in place (G.sl, G.zip351): its plugin handle is private.
   2. Play. Seth: "The play button for any labs with movement should be more prominent location I think. Or maybe orange?" and
      "I really don't think we need a time slider for these." In every lab with Play/Launch (phys kit, 36 labs) the Play and
      Reset buttons sit straight under the picture, Play is orange with a ▶, and the Time t slider is hidden (it stays in the
      page: Play drives it, and the checks still step it). The running time shows beside the buttons.
   3. Shared labs. Seth: "Are there two skaters in a row? Why? … Same double with colliding carts… 3x?!?!" 39 models are shared
      by 2 to 5 lessons, and the Lab's ‹ › arrows (v46 seekList46) stepped through one entry per lesson, so the same model came
      up again and again. The arrows now visit each model once (the count "n / N" follows). The Lab list still shows every lesson.
   4. Bevel speed. Seth: "The bevel speed is off. What was cool last time was how slow it moved. Revert it back to that speed,
      only let them vary it from 1/2x to 2x the previous speed." v180.js VIS350/SLOW180 (edited in place): 6 s a turn at the
      default 1500 rpm as before b350, 12 s at 60 rpm, 3 s at 3000 rpm. The note says how much slower than real it is drawn.
   5. Spur gears. Seth: "Now nothing spins in the gears… Helical does. Bevel does. The gear train does." Parts of a spur gear
      (gears180p) lost its motion when it became a line picture; it turns again (d3/demos-mech.js, the gears180s flipbook; the
      tooth marks turn with the wheel).
   6. Round parts. Seth: "making round things look round and not hexagonal… get those lines running down the body away and add
      a nice curve shade." d3/kit.js: round solids get at least 30 sides in line style (no facet lines, smooth silhouette) and
      six tints round the curve; hex heads say {hex:1}. docs/LINE_STYLE.md rule 14. */
try{FB.ver="b351"}catch(e){}

/* ---------- 1. zipper slider haptics ---------- */
const ZIP351={pitch:7,gap:22,n:0,log:null};   /* px of thumb travel per tick; least ms between ticks; n = ticks sent (tools/feel.py reads it) */
(function(){try{const G=window.HAP266;if(!G||typeof G.sl!="function")return;G.zip351=1;
 let Z=null;const isR=t=>!!(t&&t.matches&&t.matches("input[type=range]"));
 const tick=(kind,x)=>{ZIP351.n++;if(ZIP351.log)ZIP351.log.push({t:performance.now(),x,kind});G.sl(kind)};
 document.addEventListener("pointerdown",e=>{try{const r=e.target;if(!isR(r)){Z=null;return}
   const min=+r.min||0,max=r.max===""?100:+r.max,w=Math.max(60,(r.getBoundingClientRect().width||200)-28);let g=null;try{g=FINE266(r)}catch(x){}
   Z={r,min,max,span:(max-min)||1,w,disc:!!(g&&g.disc&&g.n0<=12),s0:(g&&g.s0)||1,v:+r.value,t:0,end:0};Z.x=(Z.v-min)/Z.span*w}catch(x){}},true);
 document.addEventListener("input",e=>{try{const r=e.target;if(!Z||Z.r!==r||!G.slOn())return;
   const v=+r.value,x=(v-Z.min)/Z.span*Z.w,now=performance.now(),end=v<=Z.min+1e-9?-1:v>=Z.max-1e-9?1:0;
   if(end){if(end!==Z.end){Z.end=end;Z.x=x;Z.t=now;tick("firm",x)}Z.v=v;return}
   Z.end=0;
   if(Z.disc){if(Math.round((v-Z.min)/Z.s0)!==Math.round((Z.v-Z.min)/Z.s0)&&now-Z.t>=ZIP351.gap){Z.t=now;tick("tick",x)}Z.v=v;return}
   const d=x-Z.x,n=Math.floor(Math.abs(d)/ZIP351.pitch);Z.v=v;
   if(n>=1){Z.x+=Math.sign(d)*n*ZIP351.pitch;if(now-Z.t>=ZIP351.gap){Z.t=now;tick("tick",Z.x)}}}catch(x){}},true);
 const end=()=>{Z=null};document.addEventListener("pointerup",end,true);document.addEventListener("pointercancel",end,true)}catch(e){}})();

/* ---------- 2. Play under the picture, orange; no time slider ---------- */
function play351(el){try{const box=el&&el.querySelector&&el.querySelector(".demo");if(!box)return;const ctl=box.querySelector(".ph-ctl"),p=box.dataset.p;if(!ctl||!p||ctl.dataset.b351)return;
 ctl.dataset.b351="1";const t=document.getElementById(p+"t"),lab=t&&t.closest&&t.closest("label.sl"),sv=box.querySelector(".dsvg");
 if(lab&&ctl.querySelector(".ph-play")){lab.classList.add("t351");const b=document.getElementById(p+"tv");
  if(b){const s=document.createElement("span");s.className="tm351";s.append("t = ");s.appendChild(b);ctl.appendChild(s)}}
 if(sv&&sv.parentNode)sv.parentNode.insertBefore(ctl,sv.nextSibling)}catch(e){}}
try{const _md351=mountDemo;mountDemo=function(el,id){const r=_md351.apply(this,arguments);play351(el);return r}}catch(e){}
try{const s=document.createElement("style");s.id="css351";s.textContent=`
.demo label.sl.t351{display:none!important}
.demo .ph-ctl{display:flex;align-items:center;gap:8px;margin:8px 0 10px}
.demo .ph-ctl .pill{min-height:40px}
.demo .ph-ctl .ph-play{min-width:112px;background:var(--orange);border-color:var(--orange);color:#1b1206;font-weight:700}
.demo .ph-ctl .ph-play::before{content:"";display:inline-block;width:0;height:0;border-style:solid;border-width:5.5px 0 5.5px 9px;border-color:transparent transparent transparent currentColor;margin-right:8px;vertical-align:-1px}
.demo .ph-ctl .ph-play.on{background:transparent;border-color:var(--orange);color:var(--orange)}
.demo .ph-ctl .ph-play.on::before{width:3px;height:11px;border:0;border-left:3.5px solid currentColor;border-right:3.5px solid currentColor;box-sizing:content-box}
.demo .ph-ctl .tm351{margin-left:auto;color:var(--mu);font:500 13px/1 var(--mono,ui-monospace,monospace)}
.demo .ph-ctl .tm351 b{color:var(--tx);font-weight:600}`;document.head.appendChild(s)}catch(e){}

/* ---------- 3. the Lab arrows visit each model once ---------- */
try{const _sl351=seekList46;seekList46=function(){const r=_sl351.apply(this,arguments);
 try{if(!r||!Array.isArray(r.L)||r.i<0)return r;const cur=r.L[r.i],dm=z=>{try{return z.x?"x:"+z.id:lessonDemo(LS.find(l=>l.id==z.id))}catch(e){return null}},seen=new Set([dm(cur)]);
  const L=r.L.filter(z=>{if(z===cur)return true;const d=dm(z);if(!d)return true;if(seen.has(d))return false;seen.add(d);return true});
  return {L,i:L.indexOf(cur)}}catch(e){}return r}}catch(e){}

/* ---------- 4. bevel / worm / rack / planetary: the note says how much slower than real ---------- */
try{slowTxt350=function(n){n=+n||0;const k=n/VIS350(n);if(!(k>1.05))return "";return "motion shown "+(k<10?k.toFixed(1):Math.round(k))+"× slower"}}catch(e){}

/* ====================== 5.la lab sweep fixes: calculus, linear algebra, controls and optimisation labs ====================== */
/* ===== b351 group la: calculus, linear algebra, numerical methods, controls, older mechanical labs ===== */
/* Helpers (suffix 351 / La) */
var fixLa351={};
/* Re-register a spec lab (reg17 re-applies the tidy layer; PIC121 pictures are re-wrapped on build()). */
fixLa351.re=function(id,S){try{reg17(id,S)}catch(e){}};
/* Slider whose maximum follows another slider: CAP351[id]=[[key,fn(values)->max]] (applied before every redraw). */
var CAP351={};
/* Labels of moving points must not keep an old "moved" offset (v257 label memory): forget it before each redraw. */
var NOMEM351={c1evt:1,c1shape:1,c1hole:1,c1func:1,c1avg:1,c2geo:1,c3quadmodel:1,c2conic:1,c2cycloid:1,c2local:1,lacond:1,laspan:1,c3hole:1,c3green:1,desys4:1};
try{const _du351=demoU;demoU=function(p){try{const box=document.querySelector('.demo[data-p="'+p+'"]'),c=box&&CAP351[box.dataset.id];
 if(box&&NOMEM351[box.dataset.id]&&typeof MEM257!="undefined")Object.keys(MEM257).forEach(function(k){if(k.indexOf(p)==0)delete MEM257[k]});
 if(c){const v=demoVals(p);c.forEach(function(q){const el=document.getElementById(p+q[0]),m=q[1](v);if(el&&isFinite(m)){if(q[2]=="min"){el.min=String(m);if(+el.value<m)el.value=String(m)}else{el.max=String(m);if(+el.value>m)el.value=String(m)}}})}}catch(e){}
 return _du351.apply(this,arguments)}}catch(e){}
/* Numbers that are floating-point noise for zero (e-6 and smaller) read 0 in readouts. */
fixLa351.zero=function(ids){ids.forEach(function(id){try{const D=DEMOS[id];if(!D||D.zl351||typeof D.run!="function")return;const _r=D.run;
 D.run=function(v){const r=_r.apply(this,arguments);try{if(r&&r.out)for(const k in r.out)r.out[k]=String(r.out[k]).replace(/[-−]?\d(?:\.\d+)?e-(?:[6-9]|\d\d)(?!\d)/g,"0")}catch(e){}return r};D.zl351=1}catch(e){}})};

/* c2trig: "Average over a period" was the integral over 2*pi. It is now the mean (integral / 2*pi, 0 for odd n), and the dotted line follows it. */
try{fixLa351.re("c2trig",{lessons:["calc2-integration-2"],title:"Powers of sine",hint:"sin²x = (1 − cos 2x)/2: a cosine shifted up to average ½. Higher powers shrink toward the middle of each hump, so their integral over [0, π] keeps falling.",
 sliders:[sl17("p","Power n",1,8,1,2)],view:[0,6.29,-1.1,1.1],xl:"x",
 defs:[["I2",{integ:"sin(x)^p",a:"0",b:"6.2831853"}],["mn","round(I2/6.2831853*10000)/10000"]],
 layers:[{t:"fill",f:"sin(x)^p",from:"0",to:"3.1416",c:"orange",op:.2},{t:"fn",f:"sin(x)^p"},{t:"fn",f:"(1-cos(2*x))/2",c:"ok",w:1.4,dash:"5 3"},{t:"hline",y:"mn",c:"fa",w:1,dash:"2 3"}],note:"green dashes: (1 − cos 2x)/2 · dotted: mean",
 readouts:[ro17("∫₀^π sinⁿx dx",{integ:"sin(x)^p",a:"0",b:"3.14159265"},null,4),ro17("Average over a period","mn",null,3)]})}catch(e){}

/* c1evt: b397: a tie (min −2 at x = −2 and at x = 1, or max 2 at x = −1 and x = 2) marks and lists every x.
   The y range grows when an end point is far out (|f| > 4) so min and max stay in view. The "min" label sat next to the max dot (the tidy pass moved it off the steep curve). Label now sits below-right of its own dot. */
try{fixLa351.re("c1evt",{lessons:["calc1-continuity-3"],title:"Extreme value theorem",hint:"On a closed interval a continuous function reaches a highest and a lowest value. They sit either at a turning point or at an end of the interval.",
 sliders:[sl17("a","Left end a",-2.5,0,.05,-2),sl17("b","Right end b",0,2.5,.05,1.5)],view:[-2.6,2.6,"-max(4,1.3*mm)","max(4,1.3*mm)"],xl:"x",
 defs:[["xM",{argmax:"x^3-3*x",a:"a",b:"b"}],["xm",{argmin:"x^3-3*x",a:"a",b:"b"}],["mm","max(abs(xM^3-3*xM),abs(xm^3-3*xm))"],
  ["fa","a^3-3*a"],["fb","b^3-3*b"],["mnv","min(fa,fb,-2+max(0,1-b)*1000000000)"],["mxv","max(fa,fb,2-max(0,a+1)*1000000000)"]],
 layers:[{t:"fn",f:"x^3-3*x",c:"fa",w:1},{t:"fn",f:"x^3-3*x",from:"a",to:"b"},
  {t:"pt",x:"a",y:"fa",c:"ok",l:"max",dx:-16,dy:-8,when:"0.000001-abs(fa-mxv)"},{t:"pt",x:"-1",y:"2",c:"ok",l:"max",dx:-16,dy:-8,when:"min(-1-a,0.000001-abs(2-mxv))"},{t:"pt",x:"b",y:"fb",c:"ok",l:"max",dx:-16,dy:-8,when:"0.000001-abs(fb-mxv)"},
  {t:"pt",x:"a",y:"fa",c:"orange",l:"min",dx:6,dy:16,when:"0.000001-abs(fa-mnv)"},{t:"pt",x:"1",y:"-2",c:"orange",l:"min",dx:6,dy:16,when:"min(b-1,0.000001-abs(-2-mnv))"},{t:"pt",x:"b",y:"fb",c:"orange",l:"min",dx:6,dy:16,when:"0.000001-abs(fb-mnv)"}],
 readouts:[ro17("Max value","xM^3-3*xM"),ro17("at x","xM"),ro17("Min value","xm^3-3*xm"),ro17("at x","xm")]})}catch(e){}
/* b397: "at x" lists every x where the max (min) is reached: candidates are the ends and the turning points x = ±1 */
try{const D=DEMOS.c1evt,_r=D.run;D.run=function(v){const r=_r.apply(this,arguments);try{const a=+v.a,b=+v.b,f=x=>x*x*x-3*x,X=[a,b];if(a<-1)X.push(-1);if(b>1)X.push(1);
 const at=M=>[...new Set(X.filter(x=>Math.abs(f(x)-M)<1e-6).map(x=>sig(x,3)))].sort((p,q)=>parseFloat(p.replace("−","-"))-parseFloat(q.replace("−","-"))).join(" and ");
 if(r&&r.out){r.out.r1=at(Math.max(...X.map(f)));r.out.r3=at(Math.min(...X.map(f)))}}catch(e){}return r}}catch(e){}

/* c1box: Cut x can only go up to L/2 (the slider maximum now follows L). c1ladder: foot x can only go up to just under L. */
try{CAP351.c1box=[["x0",function(v){return v.L/2}]]}catch(e){}
try{CAP351.c1ladder=[["x",function(v){return Math.round((v.L-.1)*100)/100}]]}catch(e){}
try{CAP351.c3cyl=[["r0",function(v){return v.R}]]}catch(e){}

/* c2geo: the y range follows the limit a/(1-r) so the partial sums and the dashed limit stay in the plot. */
try{fixLa351.re("c2geo",{lessons:["calc2-series-1"],title:"Geometric series",hint:"Partial sums of a + ar + ar² + … close in on a/(1 − r) when |r| < 1. At |r| ≥ 1 they never settle.",
 sliders:[sl17("a","First term a",-2,2,.1,1),sl17("r","Ratio r",-1.2,1.2,.02,.6)],view:[0,21,"min(-4,1.25*lm)","max(6,1.25*lm)"],xl:"n",
 defs:[["ind","max(0,min(1,(1-abs(r))*1000000))"],["lm","ind*a/(1-r+(1-ind))"]],
 layers:[{t:"seq",f:"a*r^n",n0:"0",n1:"20",c:"fa",r:2.4,stem:true},{t:"seq",f:"a*r^n",n0:"0",n1:"20",partial:true,join:true,c:"blue"},{t:"hline",y:"a/(1-r)",c:"orange",w:1.3,dash:true,when:"1-abs(r)"}],note:"gray: terms · blue: partial sums",
 readouts:[ro17("Sum of 21 terms",{sum:"a*r^k",a:"0",b:"20"},null,4),{label:"Limit a/(1 − r)",f:"a/(1-r)+0*sqrt(1-abs(r)-0.000000001)",nan:"none: |r| ≥ 1"},{label:"Converges?",sign:"1-abs(r)",pos:"yes",zero:"no",neg:"no"}]})}catch(e){}

/* desys4: y range follows the settling level F/k so curves and the dashed -A^-1 b line stay in the plot. */
try{fixLa351.re("desys4",{lessons:["diffeq-systems-4"],title:"Forced system settles at −A⁻¹b",hint:"x′ = Ax + b with a constant input b. If A is stable the state settles where Ax + b = 0, at −A⁻¹b; e^(At) describes the transient on the way there.",
 sliders:[sl17("k","Spring k",.2,4,.1,1),sl17("c","Damping c",.1,3,.05,.8),sl17("F","Constant force F",-2,2,.1,1)],view:[0,15,"min(-1.5,2.1*F/k)","max(2.5,2.1*F/k)"],xl:"t",
 layers:[{t:"hline",y:"F/k",c:"fa",w:1,dash:true,l:"−A⁻¹b"},{t:"ode",eqs:["y2","F-k*y1-c*y2"],y0:["0","0"],t1:"15",n:1200},{t:"ode",eqs:["y2","F-k*y1-c*y2"],y0:["0","0"],t1:"15",n:1200,p:1,c:"orange"}],note:"blue position · orange velocity",
 readouts:[ro17("Settles at F/k","F/k"),ro17("Slowest decay rate","(c-sqrt(max(0,c^2-4*k)))/2")]})}catch(e){}

/* c2local: the readout now follows N (it was fixed at two terms). */
try{fixLa351.re("c2local",{lessons:["calc2-power-series-4"],title:"Series for a local limit",hint:"sin x / x = 1 − x²/6 + x⁴/120 − … Near 0 a couple of terms already give the limit 1 and how fast the function leaves it.",
 sliders:[sl17("N","Terms N",1,8,1,2)],view:[-8,8,-0.5,1.3],xl:"x",
 defs:[["t1","-1/6"],["t2","t1*(-1)/20"],["t3","t2*(-1)/42"],["t4","t3*(-1)/72"],["t5","t4*(-1)/110"],["t6","t5*(-1)/156"],["t7","t6*(-1)/210"],
  ["S","1+min(1,max(0,N-1))*t1+min(1,max(0,N-2))*t2+min(1,max(0,N-3))*t3+min(1,max(0,N-4))*t4+min(1,max(0,N-5))*t5+min(1,max(0,N-6))*t6+min(1,max(0,N-7))*t7"]],
 layers:[{t:"fn",f:"sin(x)/x",c:"fa",w:3},{t:"psum",first:"1",ratio:"-x^2/((2*k)*(2*k+1))",k0:0,k1:"N-1",c:"orange",w:1.8}],note:"gray: sin x / x · orange: series",
 readouts:[ro17("Limit at 0","1"),ro17("Series at x = 1, N terms","S",null,5),ro17("sin(1)/1","sin(1)",null,5)]})}catch(e){}

/* c3quadmodel: the label no longer drifts; a fixed key says which dot is the model's minimum. */
try{fixLa351.re("c3quadmodel",{lessons:["calc3-optimization-4"],title:"A second-order model predicts the minimum",hint:"Fit a parabola using f, f′ and f″ at x₀. Its bottom, x₀ − f′/f″, is Newton's guess for the minimum. It works only where f″ > 0.",
 sliders:[sl17("x0","Expand at x₀",-2,2,.02,1.5)],view:[-2.3,2.3,-4,4],xl:"x",
 defs:[["f0","x0^4-3*x0^2+x0"],["g","4*x0^3-6*x0+1"],["H","12*x0^2-6"],["xs","x0-g/H"]],
 layers:[{t:"fn",f:"x^4-3*x^2+x"},{t:"fn",f:"f0+g*(x-x0)+H/2*(x-x0)^2",c:"orange",w:1.6,dash:"5 3"},{t:"pt",x:"x0",y:"f0",c:"orange"},{t:"pt",x:"xs",y:"xs^4-3*xs^2+xs",c:"ok",when:"H"},{t:"text",x:"0.45",y:"-3.6",s:"green dot: model min",anc:"middle",when:"H"}],
 readouts:[ro17("f′(x₀)","g"),ro17("f″(x₀)","H"),{label:"Predicted minimum x",f:"xs"},{label:"Model",sign:"H",pos:"bowl: a usable minimum",neg:"upside down: points to a maximum",zero:"flat"}]})}catch(e){}

/* c2conic: "focus" label sits up-left of the focus dot (inside the curve), not across the directrix. */
try{fixLa351.re("c2conic",{lessons:["calc2-parametric-polar-4"],title:"Conics from one polar formula",hint:"r = ep/(1 + e cos θ) with the focus at the origin. Eccentricity e < 1 gives an ellipse, e = 1 a parabola, e > 1 a hyperbola.",
 sliders:[sl17("ee","Eccentricity e",0,1.8,.02,.6),sl17("p","Directrix distance p",.5,3,.1,1.5)],view:[-6,3,-4,4],eq:true,
 layers:[{t:"polar",r:"ee*p/(1+ee*cos(th))",th0:"-3.1416",th1:"3.1416",n:900},{t:"vline",x:"p",c:"fa",w:1,dash:true,l:"directrix"},{t:"pt",x:"0",y:"0",c:"orange"},{t:"text",x:"-0.2",y:"0.3",s:"focus",anc:"end",lc:""}],
 readouts:[{label:"Type",sign:"ee-1",pos:"hyperbola",zero:"parabola",neg:"ellipse",tol:.011},ro17("Closest approach","ee*p/(1+ee)")]})}catch(e){}

/* c2trigsub: the three labels piled up at large angles. They are now a fixed colour key in the top corners. */
try{fixLa351.re("c2trigsub",{lessons:["calc2-integration-3"],title:"Trig substitution on a circle",hint:"Set x = a sin θ and the awkward √(a² − x²) becomes a cos θ, the other leg of the right triangle. That is all the substitution does.",
 sliders:[sl17("a","Radius a",1,3,.1,2),sl17("th","Angle θ",-1.5,1.5,.01,.6)],view:[-3.2,3.2,-3.2,3.2],eq:true,
 defs:[["xx","a*sin(th)"],["yy","a*cos(th)"]],
 layers:[{t:"circle",r:"a",c:"fa",w:1.2},{t:"fill",f:"sqrt(a^2-x^2)",from:"-a",to:"xx",c:"blue",op:.18},{t:"seg",x0:"0",y0:"0",x1:"xx",y1:"yy",c:"orange",w:2},{t:"seg",x0:"xx",y0:"0",x1:"xx",y1:"yy",c:"ok",w:2},{t:"seg",x0:"0",y0:"0",x1:"xx",y1:"0",c:"bad",w:2},
  {t:"text",x:"-4.6",y:"3.0",s:"a",lc:""},{t:"text",x:"-4.6",y:"2.4",s:"x = a sin θ",lc:""},{t:"text",x:"4.6",y:"3.0",s:"√(a² − x²)",anc:"end",lc:""}],
 readouts:[ro17("x = a sin θ","xx"),ro17("√(a² − x²)","sqrt(a^2-xx^2)"),ro17("a cos θ","yy"),ro17("Shaded area","a^2/2*(th+sin(th)*cos(th))+a^2*3.14159265/4")]})}catch(e){}
try{const D=DEMOS.c2trigsub,_r=D.run;D.run=function(v){const r=_r.apply(this,arguments);try{if(r&&r.svg){const k=function(s,c){r.svg=r.svg.replace(new RegExp("(<text [^>]*?)(>"+s+"</text>)"),'$1 style="fill:'+c+'"$2')};k("a","var(--orange)");k("x = a sin θ","var(--bad)");k("√\\(a² − x²\\)","var(--ok)")}}catch(e){}return r}}catch(e){}

/* lacond: the perturbation of b moves line 2 along its own normal, so the solution moves db / sin(angle): amplification 1 at 90 degrees (it was db / tan, which is 0 there). */
try{fixLa351.re("lacond",{lessons:["linalg-determinants-4"],title:"Condition number: nearly parallel lines",hint:"When two lines cross at a shallow angle, a small change in b slides the crossing a long way. The condition number measures that amplification; a small residual doesn't guarantee a small error.",
 sliders:[sl17("ang","Angle between lines (°)",1,90,.5,10),sl17("db","Perturb b by",-0.3,0.3,.01,.1)],view:[-3,3,-3,3],eq:true,
 defs:[["sa","sin(ang*pi/180)"],["ca","round(cos(ang*pi/180)*1000000)/1000000"]],
 layers:[{t:"line",A:"0",B:"1",K:"0",c:"blue"},{t:"line",A:"-sa",B:"ca",K:"0",c:"fa",w:1.2,dash:true},{t:"line",A:"-sa",B:"ca",K:"db",c:"orange"},{t:"pt",x:"0",y:"0",c:"tx"},{t:"pt",x:"-db/sa",y:"0",c:"orange"},{t:"text",x:"max(-3.6,min(3.6,-db/sa))-0.12",y:"0.28",s:"new solution",anc:"end",lc:""}],
 readouts:[ro17("Solution moved by","abs(db/sa)",null,3),ro17("Amplification = 1/sin(angle)","1/sa",null,3)]})}catch(e){}

/* c1avg: c (where f(c) = average) is searched between the highest and lowest point so it always exists; shown rounded so 8.8e-5 reads 0.
   b397: every c in [a, b] is drawn and listed (sin x = avg − 1 has up to two roots there: one per rising or falling stretch). */
try{fixLa351.re("c1avg",{lessons:["calc1-integrals-4"],title:"Average value of a function",hint:"The average value is the height of the rectangle with the same area over [a, b]. A continuous f actually hits that height somewhere inside.",
 sliders:[sl17("a","a",0,3,.05,0),sl17("b","b",.5,6.28,.05,3.14)],view:[0,6.4,-0.5,2.6],xl:"x",
 defs:[["I",{integ:"sin(x)+1",a:"a",b:"b"}],["av","I/(b-a)"],["xM",{argmax:"sin(x)+1",a:"a",b:"b"}],["xm",{argmin:"sin(x)+1",a:"a",b:"b"}],["c0",{root:"sin(x)+1-av",a:"min(xM,xm)",b:"max(xM,xm)"}],["c","round(c0*1000)/1000"],["lo","min(a,b)"],["hi","max(a,b)"],
  ["s1",{root:"sin(x)+1-av",a:"lo",b:"max(lo,min(hi,pi/2))"}],["s2",{root:"sin(x)+1-av",a:"max(lo,pi/2)",b:"max(max(lo,pi/2),min(hi,3*pi/2))"}],["s3",{root:"sin(x)+1-av",a:"max(lo,3*pi/2)",b:"max(max(lo,3*pi/2),hi)"}]],
 layers:[{t:"fill",f:"av",from:"a",to:"b",c:"orange",op:.22,edge:true},{t:"fill",f:"sin(x)+1",from:"a",to:"b",c:"blue",op:.15},{t:"fn",f:"sin(x)+1"},{t:"pt",x:"s1",y:"av",c:"ok",l:"c",dx:-14},{t:"pt",x:"s2",y:"av",c:"ok",l:"c"},{t:"pt",x:"s3",y:"av",c:"ok",l:"c",dx:-14}],
 readouts:[ro17("Area","I"),ro17("Average value","av"),{label:"c where f(c) = average",f:"c",nan:"—"}]})}catch(e){}
/* b397: the c readout lists every c in [a, b] (sin c = avg − 1), rounded so 8.8e-5 reads 0 */
try{const D=DEMOS.c1avg,_r=D.run;D.run=function(v){const r=_r.apply(this,arguments);try{const a=+v.a,b=+v.b,lo=Math.min(a,b),hi=Math.max(a,b);if(!(hi>lo))return r;
 const av=(Math.cos(a)-Math.cos(b)+(b-a))/(b-a),s=av-1;if(!(Math.abs(s)<=1))return r;const q=Math.asin(s),C=[q,Math.PI-q,2*Math.PI+q].filter(x=>x>=lo-1e-9&&x<=hi+1e-9).sort((p,u)=>p-u);
 if(C.length&&r&&r.out)r.out.r2=[...new Set(C.map(x=>sig(Math.round(x*1000)/1000,3)))].join(" and ")}catch(e){}return r}}catch(e){}

/* c1func: view floor lowered so the point (-3, -5) is not on the frame edge. */
try{fixLa351.re("c1func",{lessons:["calc1-functions-1"],title:"Input in, output out",hint:"Slide the input. Find x on the horizontal axis, go to the curve, and read its height: that is f(x). Every input gets exactly one output, even for a wave or a V.",
 choices:[{k:"c",label:"Rule",opts:[[0,"2x + 1"],[1,"x² − 4"],[2,"3 sin(2x)"],[3,"|x| − 2"]],value:0}],sliders:[sl17("a","Input x",-3,3,.1,1)],view:[-3.5,3.5,-6.2,8],xl:"x",
 defs:[["w0","max(0,1-abs(c))"],["w1","max(0,1-abs(c-1))"],["w2","max(0,1-abs(c-2))"],["w3","max(0,1-abs(c-3))"]],
 layers:[{t:"fn",f:"w0*(2*x+1)+w1*(x^2-4)+w2*3*sin(2*x)+w3*(abs(x)-2)"},{t:"vline",x:"a",c:"fa",w:1,dash:true},{t:"pt",x:"a",y:"w0*(2*a+1)+w1*(a^2-4)+w2*3*sin(2*a)+w3*(abs(a)-2)",c:"orange",l:"f(x)"}],
 readouts:[ro17("Input x","a"),ro17("Output f(x)","w0*(2*a+1)+w1*(a^2-4)+w2*3*sin(2*a)+w3*(abs(a)-2)")]})}catch(e){}

/* c1hole: view floor lowered so the hole at a = -2 (y = -4) is not half cut off. */
try{fixLa351.re("c1hole",{lessons:["calc1-limits-2"],title:"A removable hole",hint:"(x² − a²)/(x − a) equals x + a everywhere except x = a, where it is undefined. The limit only asks what values nearby approach: 2a.",
 sliders:[sl17("a","Hole at a",-2,2,.1,1),sl17("d","Distance from a",.01,1.5,.01,.5)],view:[-4,4,-5,5],xl:"x",
 defs:[["xp","a+d"]],layers:[{t:"fn",f:"(x^2-a^2)/(x-a)"},{t:"pt",x:"a",y:"2*a",hollow:true,l:"hole"},{t:"pt",x:"xp",y:"(xp^2-a^2)/(xp-a)",c:"orange"},{t:"pt",x:"a-d",y:"((a-d)^2-a^2)/(-d)",c:"orange"}],
 readouts:[ro17("f(a + d)","(xp^2-a^2)/(xp-a)",null,5),ro17("f(a − d)","((a-d)^2-a^2)/(-d)",null,5),ro17("Limit","2*a"),{label:"f(a)",text:"not defined"}]})}catch(e){}

/* c1shape: the y range grows with the peak/valley so both markers stay in view. */
try{fixLa351.re("c1shape",{lessons:["calc1-applications-2"],title:"Extrema, concavity and inflection",hint:"f′ = 0 marks flat spots; f″ decides whether each is a valley (f″ > 0) or a peak (f″ < 0). The inflection point sits where f″ changes sign.",
 sliders:[sl17("p","p in x³ + px² + qx",-3,3,.1,0),sl17("q","q",-4,3,.1,-3)],view:[-3.5,3.5,"-max(8,1.2*mx)","max(8,1.2*mx)"],xl:"x",
 defs:[["D","4*p^2-12*q"],["x1","(-2*p-sqrt(D))/6"],["x2","(-2*p+sqrt(D))/6"],["xi","-p/3"],["sD","sqrt(max(D,0))"],["y1","((-2*p-sD)/6)^3+p*((-2*p-sD)/6)^2+q*((-2*p-sD)/6)"],["y2","((-2*p+sD)/6)^3+p*((-2*p+sD)/6)^2+q*((-2*p+sD)/6)"],["mx","max(abs(y1),abs(y2))"]],
 layers:[{t:"fn",f:"6*x+2*p",c:"fa",w:1,dash:"4 3"},{t:"fn",f:"x^3+p*x^2+q*x"},{t:"pt",x:"x1",y:"x1^3+p*x1^2+q*x1",c:"ok",l:"peak"},{t:"pt",x:"x2",y:"x2^3+p*x2^2+q*x2",c:"orange",l:"valley"},{t:"pt",x:"xi",y:"xi^3+p*xi^2+q*xi",c:"bad",l:"inflection"}],note:"dashed: f″",
 readouts:[{label:"Critical points",sign:"D",pos:"two",zero:"one (flat inflection)",neg:"none"},ro17("Inflection at x","xi")]})}catch(e){}

/* c2cycloid: the view is wide enough for the rolled wheel (centre at r*t, up to 12.56 r). */
try{fixLa351.re("c2cycloid",{lessons:["calc2-parametric-polar-2"],title:"Length of a cycloid",hint:"A rolling wheel's rim traces a cycloid. Its speed is 2r|sin(t/2)|, zero at each cusp; one full arch is exactly 8r long.",
 sliders:[sl17("r","Wheel radius r",.5,1.5,.05,1),sl17("T","Rolled to t",0,12.56,.02,3.14)],view:[0,"max(13.8,13.8*r)",-0.2,3.2],eq:true,
 layers:[{t:"param",x:"r*(t-sin(t))",y:"r*(1-cos(t))",t0:"0",t1:"12.566",c:"fa",w:1.2},{t:"param",x:"r*(t-sin(t))",y:"r*(1-cos(t))",t0:"0",t1:"T"},{t:"circle",cx:"r*T",cy:"r",r:"r",c:"ok",w:1.2},{t:"seg",x0:"r*T",y0:"r",x1:"r*(T-sin(T))",y1:"r*(1-cos(T))",c:"ok",w:1.2},{t:"pt",x:"r*(T-sin(T))",y:"r*(1-cos(T))",c:"orange"}],
 readouts:[ro17("Length so far",{integ:"2*r*abs(sin(x/2))",a:"0",b:"T"},null,4),ro17("Speed now","2*r*abs(sin(T/2))"),ro17("One arch = 8r","8*r")]})}catch(e){}

/* c3flux: field lines are arrows whose length follows the field strength (they had no heads and never changed). */
try{(function(){const ys=[-1.6,-1.07,-0.53,0,0.53,1.07,1.6],L=[];
 ys.forEach(function(y){L.push({t:"vec",x0:"-1.15*F",y0:String(y),dx:"2.3*F",dy:"0",c:"fa",w:1.2})});
 L.push({t:"seg",x0:"-h*sin(a)",y0:"-h*cos(a)",x1:"h*sin(a)",y1:"h*cos(a)",c:"orange",w:4},{t:"vec",dx:"0.9*cos(a)",dy:"-0.9*sin(a)",c:"ok",l:"n"});
 fixLa351.re("c3flux",{lessons:["calc3-surface-theorems-1"],title:"Flux through a surface",hint:"Flux counts how much field crosses a surface: F · n times area. Tilt the surface away from the flow and less crosses; edge-on, none does.",
 sliders:[sl17("F","Field strength",.2,2,.05,1),sl17("al","Surface tilt (°)",0,90,1,30),sl17("A","Area",.5,3,.1,2)],view:[-2.5,2.5,-2,2],eq:true,axes:false,defs:[["a","al*pi/180"],["h","A/2"]],
 layers:L,readouts:[ro17("Flux = F·A·cos(tilt)","F*A*cos(a)",null,4)]})})()}catch(e){}

/* c3stokes: the curl F arrow grows with the curl strength. b397: the disk is drawn seen from the side (tilt axis into the
   page, eye 20° above): flat at α = 0 (arrows pierce it), edge-on and parallel to curl F at α = 90° (zero flux). */
try{fixLa351.re("c3stokes",{lessons:["calc3-surface-theorems-3"],title:"Stokes’ theorem on a tilted disk",hint:"Circulation around the rim equals the flux of curl F through any surface it bounds. With a uniform curl along z, tilting the disk by α scales the result by cos α.",
 sliders:[sl17("w","Curl strength",.2,2,.05,1),sl17("al","Disk tilt α (°)",0,90,1,30),sl17("R","Disk radius",.3,1.8,.05,1.2)],view:[-2,2,-2,2],eq:true,axes:false,defs:[["a","al*pi/180"]],
 layers:[{t:"param",x:"R*sin(t)*cos(a)",y:"R*sin(t)*sin(a)*0.9397+R*cos(t)*0.342",t0:"0",t1:"6.2832",fill:true,c:"orange",op:.2},{t:"vec",x0:"-0.6*R",y0:"-0.4-0.6*w",dx:"0",dy:"0.8+1.2*w",c:"ok"},{t:"vec",x0:"0.6*R",y0:"-0.4-0.6*w",dx:"0",dy:"0.8+1.2*w",c:"ok",l:"curl F"}],note:"seen from the side of the tilt",
 readouts:[ro17("Flux of curl = rim circulation","w*3.14159265*R^2*cos(a)",null,4)]})}catch(e){}

/* c3vec: "Unit vector" showed only its x part; it now shows both parts. */
try{const D=DEMOS.c3vec,_r=D.run,_ro=D.ro;D.ro=function(){return String(_ro.apply(this,arguments)).replace("Unit vector","Unit vector (x, y)")};
 D.run=function(v){const r=_r.apply(this,arguments);try{const t=+v.th*Math.PI/180,z=function(q){q=Math.abs(q)<1e-9?0:q;return sig(q,3)};if(r&&r.out)r.out.r3="("+z(Math.cos(t))+", "+z(Math.sin(t))+")"}catch(e){}return r}}catch(e){}

/* desys2: "Stable?" says yes only for det > 0 and trace < 0. */
try{fixLa351.re("desys2",{lessons:["diffeq-systems-2"],title:"Stability from trace and determinant",hint:"For a 2 × 2 system, eigenvalues come from trace and determinant. det < 0: saddle. det > 0 and trace < 0: stable. Inside tr² < 4 det the motion spirals.",
 sliders:[sl17("tr","Trace",-3,3,.05,-1),sl17("det","Determinant",-2,3,.05,2)],view:[-2.5,2.5,-2.5,2.5],eq:true,
 defs:[["D","tr^2/4-det"],["l1","tr/2+sqrt(D)"],["l2","tr/2-sqrt(D)"],["pd","min(1,max(0,det*1000000))"],["nt","min(1,max(0,-tr*1000000))"],["zt","1-min(1,abs(tr)*1000000)"],["sk","pd*(nt+2*zt)"]],
 layers:[{t:"field",P:"y",Q:"-det*x+tr*y",n:13},{t:"line",A:"l1",B:"-1",K:"0",c:"ok",w:1.4,dash:true},{t:"line",A:"l2",B:"-1",K:"0",c:"ok",w:1.4,dash:true},{t:"traj",P:"y",Q:"-det*x+tr*y",x0:"1.8",y0:"0.5",T:"10",c:"orange"},{t:"traj",P:"y",Q:"-det*x+tr*y",x0:"-1.5",y0:"-1.2",T:"10",c:"orange"}],note:"green dashes: eigen-directions",
 readouts:[{label:"Type",sign:"det",neg:"saddle (unstable)",zero:"degenerate",pos:"node or spiral"},{label:"Stable?",pick:"sk",opts:["no","yes","centre (neutral)"]},{label:"Spirals?",sign:"-D",pos:"yes",neg:"no",zero:"borderline"}]})}catch(e){}

/* desys3: the saddle line now gives the eigenvalues for the current damping: lambda = (-c +- sqrt(c^2+4))/2. */
try{const D=DEMOS.desys3,_r=D.run;D.run=function(v){const r=_r.apply(this,arguments);try{const c=+v.c,s=Math.sqrt(c*c+4);if(r&&r.out)r.out.r1="saddle: "+sig((-c+s)/2,3)+", "+sig((-c-s)/2,3)}catch(e){}return r}}catch(e){}


/* campbell: "Operating from" cannot pass "Operating to" (each slider limit follows the other, 100 rpm apart). */
try{CAP351.campbell=[["n1",function(v){return v.n2-100}],["n2",function(v){return v.n1+100},"min"]]}catch(e){}

/* cmPaths: "Start ratio" now moves the start in path mode too (the start is (1, ratio); the default 2 gives the old start (1, 2)). It only moved the start in first-steps mode. */
try{const e=XD39.find(function(z){return z.id=="cmPaths"});if(e&&e.spec&&!e.spec.fx351){const S=e.spec;S.fx351=1;
 S.defs.forEach(function(d){if(d[0]=="by")d[1]="rr*((1-md)+md*sqrt((aa+4)/(aa+rr^2)))"});
 S.hint=S.hint.replace("paths start at (1, 2)","paths start at (1, r), r = the start ratio (2 in the lesson)");
 S.layers.forEach(function(o){
  if(o.t=="iter"){o.x0="bx";o.y0="by"}
  if(o.t=="seg"&&o.c=="gold"&&o.x1===0){o.x0="bx";o.y0="by"}
  if(o.t=="vec"&&o.l=="Adam step 1"){o.x0="bx";o.y0="by";delete o.l}});
 /* label beside the start, left of it, clear of the plot edge */
 S.layers.push({t:"text",x:"bx-0.12",y:"by+0.12",s:"Adam step 1",anc:"end",lc:"",when:"1-md"});
 delete DEMOS.cmPaths;reg17("cmPaths",S)}}catch(e){}

/* ctAttitude: the slider values no longer repeat the unit (it is already in the slider name) so it cannot break mid-word. */
try{const D=DEMOS.ctAttitude,_r=D.run;D.run=function(v){const r=_r.apply(this,arguments);try{if(r&&r.lab)for(const k in r.lab)r.lab[k]=String(r.lab[k]).split(" ")[0]}catch(e){}return r}}catch(e){}

/* laspan: the view grows (up to 8) so the c1*v1 arrow and the target line stay inside the plot. */
try{fixLa351.re("laspan",{lessons:["linalg-spaces-1"],title:"Span, independence and a basis",hint:"Two independent vectors reach every point: each target has unique coordinates. Line them up and they span only a line; most targets become unreachable.",
 sliders:[sl17("t1","Angle of v₁ (°)",0,180,1,10),sl17("t2","Angle of v₂ (°)",0,180,1,75),sl17("wx","Target x",-3,3,.1,2),sl17("wy","Target y",-3,3,.1,1.5)],view:["-bd","bd","-bd","bd"],eq:true,
 defs:[["ax","1.4*cos(t1*pi/180)"],["ay","1.4*sin(t1*pi/180)"],["bx","1.2*cos(t2*pi/180)"],["by","1.2*sin(t2*pi/180)"],["D","ax*by-ay*bx"],["c1","(wx*by-wy*bx)/D"],["c2","(ax*wy-ay*wx)/D"],
  ["Ds","D+(1-min(1,abs(D)*1000000000))"],["ok","min(1,max(0,(abs(D)-0.02)*1000))"],["d1","(wx*by-wy*bx)/Ds*ok"],["d2","(ax*wy-ay*wx)/Ds*ok"],
  ["mm","max(abs(d1*ax),abs(d1*ay),abs(d1*ax+d2*bx),abs(d1*ay+d2*by))"],["bd","min(8,max(3.5,1.15*mm))"]],
 layers:[{t:"vec",dx:"c1*ax",dy:"c1*ay",c:"fa",w:1.4},{t:"vec",x0:"c1*ax",y0:"c1*ay",dx:"c2*bx",dy:"c2*by",c:"fa",w:1.4},{t:"vec",dx:"ax",dy:"ay",l:"v₁"},{t:"vec",dx:"bx",dy:"by",c:"ok",l:"v₂"},{t:"pt",x:"wx",y:"wy",c:"orange",l:"target"}],
 readouts:[{label:"Independent?",sign:"abs(D)",pos:"yes: a basis",zero:"no: span is a line",tol:.02},{label:"c₁",f:"c1",nan:"unreachable"},{label:"c₂",f:"c2",nan:"unreachable"}]})}catch(e){}

/* lawls: view top raised so the "outlier" label is not cut off at a high outlier (v91's dot-size fix is kept). */
try{fixLa351.re("lawls",{lessons:["linalg-orthogonality-4"],title:"Weighted fit and an outlier",hint:"One bad point drags an ordinary fit. Give it less weight and the line swings back toward the rest. Weights express how much you trust each measurement.",
 sliders:[sl17("w","Weight on the outlier",0,1,.01,1),sl17("yo","Outlier height",0,8,.1,6)],view:[0,6,-1,9.4],xl:"x",
 defs:[["W","4+w"],["Sx","1+2+3+4+5*w"],["Sy","1+2.1+2.9+4.1+yo*w"],["Sxx","1+4+9+16+25*w"],["Sxy","1+4.2+8.7+16.4+5*yo*w"],["m","(W*Sxy-Sx*Sy)/(W*Sxx-Sx^2)"],["c","(Sy-m*Sx)/W"]],
 layers:[{t:"fn",f:"m*x+c",c:"orange"},{t:"fn",f:"x",c:"fa",w:1,dash:"3 3"},{t:"pts",pts:[[1,1],[2,2.1],[3,2.9],[4,4.1]],c:"blue",r:4},{t:"pt",x:"5",y:"yo",c:"bad",l:"outlier",r:"3+3*w"}],note:"dashed: the trend of the good points",
 readouts:[ro17("Fitted slope","m",null,4),ro17("Fitted intercept","c",null,4)]});
 const D=DEMOS.lawls,_r=D.run;D.run=function(v){const r=_r.apply(this,arguments);try{if(r&&r.svg){const w=+((v||{}).w);r.svg=r.svg.replace(/r="3\+3\*w"/g,'r="'+(3+3*(isFinite(w)?w:1)).toFixed(2)+'"')}}catch(e){}return r}}catch(e){}

/* lift: when the lift is beyond the chart (40 kN), the dot cannot be drawn on the curve, so an arrow at the top edge says how much it is. */
try{const D=DEMOS.lift,_r=D.run;D.run=function(v){const r=_r.apply(this,arguments);try{const L=.5*(+v.rho||1.225)*v.V*v.V*16*v.cl;
 if(r&&r.svg&&L>4e4){const x=40+v.V/100*250,t=sig(L/1e3)+" kN \u2191",right=x<235;
  r.svg=r.svg.replace(/(<\/g>)?<\/svg>\s*$/,function(m0,g0){return '<path d="M'+(x-6)+' 30L'+(x+6)+' 30L'+x+' 19Z" fill="var(--blue)" stroke="var(--bg)" stroke-width="1.5"/><text x="'+(right?x+10:x-10)+'" y="31" text-anchor="'+(right?"start":"end")+'" style="fill:var(--blue)">'+t+'</text>'+m0})}}catch(e){}return r}}catch(e){}

/* readouts: floating-point noise for zero reads 0 */
fixLa351.zero(["c3lagrange","c1avg","c3flux","c3green","c3hole","c3stokes","c3vec","lacomp","lacond","lawls","c2trig","c1evt","c1box","c2cycloid","c2trigsub","desys2","desys3","desys4","c1shape","c3cyl","c3quadmodel","c2conic","c2local","c2geo","laspan","lawls","lift"]);

/* ====================== 5.lb lab sweep fixes: mechanical talk, electronics and other spec labs ====================== */
/* b351 group lb: lab fixes (patch layer). Every statement is its own try so one failure cannot break the app. */

/* fixLb351(id, fn): wrap run of the 2D entry and of the 3D (K3) entry of a demo, keeping flags such as run.p121 so the
   v121 stacking and K3 never wrap it twice; fn(result, v) edits the result in place. */
var fixLb351=function(id,fn){const wrap=D=>{try{if(!D||D.run.lb351)return;const _r=D.run,f=function(v){const r=_r.apply(this,arguments);try{fn(r,v||{})}catch(e){}return r};
  for(const k in _r)f[k]=_r[k];f.lb351=1;D.run=f}catch(e){}};
 const go=()=>{wrap(DEMOS[id]);try{wrap(K3.NEW[id])}catch(e){}};go();(fixLb351.L=fixLb351.L||[]).push(go)};
/* the 3D pictures (d3/*.js) load after this file on the web (v330) and on the iOS owner path (v324), so K3.NEW[id] is not there
   yet when a fix registers: wrap again before every lab draw and whenever the line pictures are applied (cheap: a few ids). */
try{const _du351b=demoU;demoU=function(){try{(fixLb351.L||[]).forEach(g=>g())}catch(e){}return _du351b.apply(this,arguments)}}catch(e){}
try{const _ap351b=apply330;apply330=function(){try{(fixLb351.L||[]).forEach(g=>g())}catch(e){}return _ap351b.apply(this,arguments)}}catch(e){}

/* torque: the 3D wrench picture. At 0/180 deg the force lies along the handle and its "F = ..." label sat on the wrench;
   lift it clear. The bottom readout showed floating-point noise (3.67e-15 N·m) for a zero torque: clamp to 0. */
try{fixLb351("torque",(r,v)=>{const a=(+v.th)*Math.PI/180,T=(+v.F)*(+v.r)*Math.sin(a);
 if(r.out&&Math.abs(T)<5e-4)r.out.r0="0 N·m";
 if(r.svg&&Math.abs(Math.sin(a))<=.3&&Math.cos(a)<0)
  r.svg=r.svg.replace(/(<text x="[\d.-]+" y=")([\d.-]+)(" text-anchor="end"[^>]*>F = [^<]*<\/text>)/,(z,x,y,b)=>x+(+y-14).toFixed(1)+b)})}catch(e){}

/* omargin: demand × FoS (up to 1200 MPa) ran off a fixed 0-520 frame, so the red bar was clipped and not 2x the blue one.
   The frame now grows only as far as needed (view top = max(520, tallest bar x 1.1 + 25)); a dashed 500 MPa line shows the scale. */
try{reg17("omargin",{lessons:["talk-margin"],title:"Factor of safety, margin and derating",hint:"Factor of safety = capability ÷ demand. Margin of safety = capability ÷ (required FoS × demand) − 1: positive means you meet the requirement. Derating runs a part below its rating on purpose.",
 sliders:[sl17("cap","Capability",50,500,5,300,"MPa"),sl17("dem","Demand",10,300,5,120,"MPa"),sl17("rq","Required FoS",1,4,.1,2)],
 defs:[["M","max(520,max(cap,dem*rq)*1.1+25)"]],view:[0,10,"-0.02*M","M"],axes:false,
 layers:[{t:"poly",pts:[[1,0],[3,0],[3,"cap"],[1,"cap"]],fill:true,c:"blue",op:.35},{t:"poly",pts:[[4,0],[6,0],[6,"dem"],[4,"dem"]],fill:true,c:"orange",op:.35},{t:"poly",pts:[[7,0],[9,0],[9,"dem*rq"],[7,"dem*rq"]],fill:true,c:"bad",op:.2},
  {t:"text",x:"2",y:"cap+0.03*M",s:"capability",anc:"middle"},{t:"text",x:"5",y:"dem+0.03*M",s:"demand",anc:"middle"},{t:"text",x:"8",y:"dem*rq+0.03*M",s:"demand × FoS",anc:"middle"},
  {t:"hline",y:500,c:"fa",w:1,dash:"4 3"},{t:"text",x:"0.05",y:"500+0.02*M",s:"500",anc:"start"}],
 readouts:[ro17("Factor of safety","cap/dem"),ro17("Margin of safety","cap/(rq*dem)-1"),{label:"Meets requirement?",sign:"cap-rq*dem",pos:"yes",neg:"no",zero:"exactly"}]})}catch(e){}

/* ofpga: the six boxes were a menu with no arrows. Same stages and slider; the row-2 order (Route, Timing check, Bitstream)
   runs right to left, so arrows now show the flow: RTL > Synthesis > Place, down to Route, then back left to Timing check > Bitstream. */
try{reg17("ofpga",{lessons:["logic-fpga-flow"],title:"From code to bitstream",hint:"Each stage turns a description into something more physical. Timing analysis can send you back to the code: a design that doesn't meet timing isn't finished.",
 sliders:[sl17("st","Stage",0,5,1,0)],view:[0,12,0,6],axes:false,h:170,
 layers:[{t:"box",x:"0.1",y:"3.4",w:"3.3",h:"1.6",s:"RTL code",c:"blue",on:"0.5-abs(st-0)"},{t:"box",x:"4.35",y:"3.4",w:"3.3",h:"1.6",s:"Synthesis",c:"blue",on:"0.5-abs(st-1)"},{t:"box",x:"8.6",y:"3.4",w:"3.3",h:"1.6",s:"Place",c:"blue",on:"0.5-abs(st-2)"},
  {t:"box",x:"8.6",y:"0.9",w:"3.3",h:"1.6",s:"Route",c:"blue",on:"0.5-abs(st-3)"},{t:"box",x:"4.35",y:"0.9",w:"3.3",h:"1.6",s:"Timing check",c:"orange",on:"0.5-abs(st-4)"},{t:"box",x:"0.1",y:"0.9",w:"3.3",h:"1.6",s:"Bitstream",c:"ok",on:"0.5-abs(st-5)"},
  {t:"vec",x0:"3.45",y0:"4.2",dx:"0.85",dy:"0",c:"fa",w:1.6},{t:"vec",x0:"7.7",y0:"4.2",dx:"0.85",dy:"0",c:"fa",w:1.6},{t:"vec",x0:"10.25",y0:"3.35",dx:"0",dy:"-0.8",c:"fa",w:1.6},
  {t:"vec",x0:"8.55",y0:"1.7",dx:"-0.85",dy:"0",c:"fa",w:1.6},{t:"vec",x0:"4.3",y0:"1.7",dx:"-0.85",dy:"0",c:"fa",w:1.6}],
 readouts:[{label:"What happens",pick:"st",opts:["You describe registers and the logic between them in Verilog or VHDL.","The tool turns the code into a netlist of lookup tables, flip-flops and RAM blocks.","Each netlist element is assigned a physical site on the chip.","Wires are chosen through the programmable routing to connect the sites.","Every path is checked against the clock period; failing paths send you back to the code or constraints.","The configuration file that programs the FPGA is written out."]}]})}catch(e){}

/* opamp: "Rf 200k" ran into the feedback wire on its right (and long text touches the triangle); move it left.
   The "±12 V" scale captions at y = 8 were clipped by the top edge: baseline 10. */
try{fixLb351("opamp",(r,v)=>{if(r.svg)r.svg=r.svg.replace(/<text x="196\.0" y="28\.0"([^>]*>Rf )/,'<text x="190.0" y="27.0"$1').replace(/(<text x="(?:30|270)\.0" y=")8\.0("[^>]*>±12 V)/g,"$1"+"12"+"$2")})}catch(e){}

/* onumbers: the "Also" box carried a leftover about thou and mils; say something about decibels. */
try{fixLb351("onumbers",(r,v)=>{if(r.out&&"r2" in r.out)r.out.r2="+3 dB ≈ 2× power · +10 dB = 10× power · +20 dB = 10× voltage"})}catch(e){}

/* overhead: the readout was rounded to 3 s.f. ("1,520 bytes") while the caption said 1518; show the exact whole number. */
try{fixLb351("overhead",(r,v)=>{if(r.out&&isFinite(+v.L))r.out.r0=(Math.round(+v.L)+58).toLocaleString("en-US")+" bytes"})}catch(e){}

/* oground: the CMRR slider only matters in differential mode; hide it in single-ended mode. */
try{fixLb351("oground",(r,v)=>{const b=document.querySelector('.demo[data-id="oground"]'),p=b&&b.dataset.p,i=b&&document.getElementById(p+"cm"),l=i&&i.closest("label.sl");
 if(l)l.style.display=(+v.d===1)?"":"none"})}catch(e){}

/* msd: mass and stiffness were hardly drawn (the fit frame followed the block size, so a 10 kg block looked like a 2 kg one,
   and k only changed the wire gauge a little). Now the frame is fixed, the block grows with the cube root of m (width, height,
   depth), and a stiffer spring has thicker wire and fewer turns. The wall, damper and the text stay where they were.
   Helpers copied from d3/demos-mech3.js (fit, coil, labAt) because they are private to that file. */
try{fixLb351("msd",(r,v)=>{if(typeof K3!="object"||!r.svg)return;
 const TAU=6.2832,fx=(x,d)=>{x=+x;return (Math.abs(x)>=100?String(Math.round(x)):x.toFixed(d==null?1:d)).replace("-","−")},
  TXT=(x,y,s,a,c,w,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
 const m=+v.m,k=+v.k,z=+v.z,fn=Math.sqrt(k*1000/m)/TAU,Amp=18,xr=40,xm=xr-Amp,cb=Math.cbrt(m/10);
 const bw=12+30*cb,bh=16+36*cb,bd=14+20*cb,rd=5+6*z;
 const opt={W:300,H:150,at:[0,0,0],yaw:-20,pitch:12,d:0,line:true,nt:true};
 const S0=K3.scene(Object.assign({},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 [[-104,-32,-17],[-104,32,17],[xr+60,32,17],[xr+60,-32,-17]].forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(3,292/(x1-x0),76/(y1-y0)),S=K3.scene(Object.assign({},opt,{s,cx:150-s*(x0+x1)/2,cy:98-s*(y0+y1)/2}));
 const O=S.P([0,0,0]),T=(x3,y,t,o)=>S.label(x3,t,Object.assign({dy:y-O[1],w:700,fs:10.5},o));
 S.wall([-98,0,0],[8,60,44],"damper",{zb:-100});
 S.cyl([-98,-10,0],[-94,-10,0],rd,{c:"alu",dp:"damper",zb:-200},{n:16});
 S.cyl([-94,-10,0],[-30,-10,0],rd,{c:"alu",dp:"damper",zb:-40},{n:16});
 S.cyl([-30,-10,0],[xm,-10,0],2.6,{c:"steel",dp:"damper",ds:"contact:mass",zb:-40},{n:10});
 const turns=Math.max(5,Math.round(10-5*(k-1)/49)),N=turns*6,pts=[];
 for(let i=0;i<=N;i++){const a=i/6*TAU,x=-94+(xm+94)*i/N;pts.push([x,12+5.5*Math.sin(a),5.5*Math.cos(a)])}
 for(let i=0;i<N;i+=6)S.path(pts.slice(i,Math.min(N,i+6)+1),"steel",.9+3.4*k/50,null);
 S.box([xm+bw/2,0,0],[bw,bh,bd],{c:"blue",dp:"mass",zb:20});
 S.path([[xr+bw,-bh/2-6,bd/2+.5],[xr+bw,bh/2+6,bd/2+.5]],"mu",1.1,"4 3",{top:1});
 S.arrow([xm+bw+34,0,bd/2+.5],[xm+bw+3,0,bd/2+.5],"orange",{w:2.6});
 T([xm+bw+34,0,0],54,"knock",{c:"orange",a:"start",dx:-4});
 T([xm+bw/2,0,0],54,"m = "+fx(m,1)+" kg",{c:"blue",mono:true,dx:-10});
 T([-60,0,0],54,"k = "+fx(k,1)+" kN/m",{c:"mu",mono:true,dx:-10});
 T([-62,0,0],146,"damper \u03b6 = "+fx(z,2),{c:"mu",mono:true,dx:6});
 const ICON='<path d="M281 141a6 6 0 1 1 9 -3m0 -4v4h-4" style="fill:none;stroke:var(--mu);stroke-width:1.2;opacity:.55"/>';
 const body=S.body()+TXT(150,12,"knocked once, it rings at fn = "+fx(fn,fn<10?2:1)+" Hz","middle","var(--blue)",700,10.5)+
  TXT(150,26,"\u03b6 = "+fx(z,2)+": "+(z<.08?"rings a long time":z<.25?"dies out in a few swings":"barely swings")+" \u00b7 peak "+fx(1/(2*z*Math.sqrt(1-z*z)),1)+"\u00d7 at fn","middle","var(--orange)",9.5)+
  TXT(150,38,"still frame just after the knock \u00b7 dashed line: rest position","middle","var(--mu)",500,8.5)+ICON;
 const i0=r.svg.indexOf('<g stroke="none">'),i1=r.svg.indexOf('<g data-line="skip" transform=');
 if(i0>=0&&i1>i0)r.svg=r.svg.slice(0,i0)+'<g stroke="none">'+body+'</g>'+r.svg.slice(i1)})}catch(e){}

/* mohr32: when the X or Y point sits at the top of the circle (e.g. sx = sy) its letter landed on the "τmax" label.
   In that case lift "τmax" above the letters and move it a little to the right. */
try{fixLb351("mohr32",(r,v)=>{if(!r.svg)return;let hit=false;
 r.svg.replace(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="(start|end)"[^>]*>(X|Y)<\/text>/g,(z,x,y,a,t)=>{x=+x;y=+y;const x0=a=="end"?x-9:x,x1=a=="end"?x:x+9;
  if(Math.abs(y-24)<18&&x1>90&&x0<123)hit=true;return z});
 if(hit)r.svg=r.svg.replace(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="middle"([^>]*>τmax<\/text>)/,(z,x,y,b)=>'<text x="'+(+x+14).toFixed(1)+'" y="'+Math.max(11,+y-13).toFixed(1)+'" text-anchor="start"'+b)})}catch(e){}

/* ====================== 5.xa lab sweep fixes: x: labs A (aero, CAD, CAM, electrical, code) ====================== */
/* ===== b351 group xa: model-set labs (x:...) lab fixes. Patch layer: pasted into v351.js by the lead. =====
   Helpers (suffix 351xa): hook351xa(id,fn) runs fn(D) on DEMOS[id] now, or when it is created later (lessonDemo makes
   x: demos lazily) and every time it is replaced. UIH351xa[id](p,box) runs after each demoU(p) of that lab (hides sliders,
   clamps ranges, re-applies text overrides that later layers may have reformatted). */
var UIH351xa={},G351xa={busy:0};
function hook351xa(id,fn){try{let val=DEMOS[id];const ap=D=>{try{if(D&&!D.fx351xa){D.fx351xa=1;fn(D)}}catch(e){}return D};
 if(val)ap(val);
 Object.defineProperty(DEMOS,id,{configurable:true,enumerable:val!==undefined,get(){return val},set(D){val=ap(D);try{Object.defineProperty(DEMOS,id,{enumerable:true})}catch(e){}}})}catch(e){}}
function show351xa(p,k,on){try{const e=document.getElementById(p+k),w=e&&e.closest(".sl");if(w)w.style.display=on?"":"none"}catch(e){}}
function ov351xa(r,lab,out){try{const o=r.ov351xa||(r.ov351xa={lab:{},out:{}});r.lab=r.lab||{};r.out=r.out||{};
 Object.keys(lab||{}).forEach(k=>{r.lab[k]=lab[k];o.lab[k]=lab[k]});Object.keys(out||{}).forEach(k=>{r.out[k]=out[k];o.out[k]=out[k]})}catch(e){}return r}
/* keep our overrides on screen even if a later layer reformats the numbers after demoU */
try{const _du351xa=demoU;demoU=function(p){const r=_du351xa.apply(this,arguments);try{const box=document.querySelector(`.demo[data-p="${p}"]`),id=box&&box.dataset.id,D=id&&DEMOS[id];
 if(D&&D.ov351xa){const o=D.ov351xa;Object.keys(o.lab).forEach(k=>{const e=document.getElementById(p+k+"v");if(e)e.textContent=o.lab[k]});Object.keys(o.out).forEach(k=>{const e=document.getElementById(p+"o_"+k);if(e)e.textContent=o.out[k]})}
 const h=id&&UIH351xa[id];if(h)h(p,box)}catch(e){}return r}}catch(e){}
/* wrap run so the last overrides are kept on the demo object */
function run351xa(D,fn){const run=D.run;D.run=function(v){const r=run.apply(this,arguments);try{D.ov351xa=null;fn(r,v);D.ov351xa=r.ov351xa||null}catch(e){}return r}}

/* ---- x:aero-propulsion-4: efficiency above 100 % when the exhaust is slower than flight; wake caption on the engine ---- */
try{PIC121["x:aero-propulsion-4"]=function(v){const V0=+v.V0,Ve=+v.Ve,eff=200/(1+Ve/V0),cy=40,s=x=>Math.max(8,Math.min(220,x/5)),thrust=Ve>V0;
 let g="",css="";for(let i=0;i<4;i++){const y=cy-12+i*8,A=lane125(y,6,[[100,s(V0)],[150,s((V0+Ve)/2)],[296,s(Ve)]],8,1.9,"var(--tx)");g+=A.g;css+=A.css}
 g+=nac125(124,cy,16,60)+H85.t(6,10,`air in at V0 = ${V0} m/s`,"start","var(--mu)",9.5)+H85.t(296,10,`out at Ve = ${Ve} m/s`,"end","var(--orange)",9.5);
 const w=Ve-V0,L=Math.min(120,Math.abs(w)/6);g+=`<path d="M40 82H260" stroke="var(--line)" stroke-width="1"/>`;
 if(w>.5)g+=H85.a(180,74,180+L,74,"var(--orange)",2.2)+H85.t(176,78,"wake left behind","end","var(--mu)",9)+H85.t(180+L/2,66,`${f119(w,0)} m/s`,"middle","var(--orange)",9.5);
 else if(w<-.5)g+=H85.a(296,74,296-L,74,"var(--bad)",2.2)+H85.t(296,66,`${f119(-w,0)} m/s slower than flight`,"end","var(--bad)",9.5);
 g+=H85.t(150,100,thrust?`efficiency ${sig(eff,3)}%: slower exhaust wastes less`:Ve<V0?"exhaust slower than flight: no thrust":"exhaust equals flight speed: no thrust","middle",thrust?"var(--ok)":"var(--bad)",10.5);
 return {g,h:108,css}}}catch(e){}
try{hook351xa("x:aero-propulsion-4",D=>run351xa(D,(r,v)=>{const V0=+v.V0,Ve=+v.Ve;if(!(Ve>V0))ov351xa(r,null,{r0:"0 % (no thrust)",fl:Ve<V0?"No thrust: exhaust slower than flight":"No thrust: exhaust equals flight speed"})}))}catch(e){}

/* ---- x:cad-modeling-1: impossible counts, picture that shows every constraint, Status that agrees with the text ---- */
function cm1Caps351xa(n){n=Math.max(1,Math.round(n));return {n,c:n>=3?n:n-1,h:n,dm:n}}
function cm1Pic351xa(n,c,h,dm,left){const T=H85.t,cx=160,cy=66,rx=118,ry=36,closed=n>=3;let V;
 if(closed){V=[];for(let k=0;k<n;k++){const a=-Math.PI/2+Math.PI/n+2*Math.PI*k/n;V.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}}else V=n==2?[[60,96],[160,36],[260,96]]:[[50,66],[270,66]];
 const cen=closed?[cx,cy]:[160,n==2?84:92],joined=i=>closed?(i==0?c>=n:i<=c):(i>0&&i<n&&i<=c),gap=4;let g="",dots="",tags="";
 for(let i=0;i<n;i++){const si=i,ei=closed?(i+1)%n:i+1,A=V[si],B=V[ei],dx=B[0]-A[0],dy=B[1]-A[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,
  a=[A[0]+(joined(si)?0:gap)*ux,A[1]+(joined(si)?0:gap)*uy],b=[B[0]-(joined(ei)?0:gap)*ux,B[1]-(joined(ei)?0:gap)*uy];
  g+=H85.l(a[0],a[1],b[0],b[1],i<dm?"var(--orange)":"var(--blue)",2.2);
  if(!joined(si))dots+=H85.c(a[0],a[1],2.6,"var(--mu)","var(--s1)",1.3);if(!joined(ei))dots+=H85.c(b[0],b[1],2.6,"var(--mu)","var(--s1)",1.3);
  const parts=[];if(i<h)parts.push(`<tspan style="fill:var(--ok)">H/V</tspan>`);if(i<dm)parts.push(`<tspan style="fill:var(--orange)">d</tspan>`);
  if(parts.length){const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;let ox=uy,oy=-ux;if(ox*(mx-cen[0])+oy*(my-cen[1])<0){ox=-ox;oy=-oy}
   const tw=(i<h?17:0)+(i<h&&i<dm?3:0)+(i<dm?6:0),dist=4+Math.abs(ox)*tw/2+Math.abs(oy)*6.5;
   tags+=`<text x="${(mx+ox*dist).toFixed(1)}" y="${(my+oy*dist+3).toFixed(1)}" text-anchor="middle" font-size="8.5">${parts.join(" ")}</text>`}}
 for(let i=0;i<(closed?n:n+1);i++)if(joined(i))dots+=H85.c(V[i][0],V[i][1],4,"var(--tx)","var(--tx)",1.5);
 const col=left==0?"var(--ok)":left<0?"var(--bad)":"var(--mu)";
 g+=dots+tags+T(160,128,`${4*n} from ${n} line${n>1?"s":""} − ${2*c} coincident − ${h} H/V − ${dm} dim${dm==1?"":"s"}`,"middle","var(--mu)")+T(160,148,left==0?"0 left: fully defined":left<0?`${-left} too many: over-defined`:`${left} left: still free`,"middle",col);
 return H85.svg(160,g)}
try{hook351xa("x:cad-modeling-1",D=>run351xa(D,(r,v)=>{const q=cm1Caps351xa(v.n),c=Math.min(Math.max(0,Math.round(+v.c)),q.c),h=Math.min(Math.max(0,Math.round(+v.h)),q.h),dm=Math.min(Math.max(0,Math.round(+v.dm)),q.dm),left=4*q.n-2*c-h-dm;
 r.svg=cm1Pic351xa(q.n,c,h,dm,left);ov351xa(r,{c:String(c),h:String(h),dm:String(dm)},{r0:sig(left,3),fl:left==0?"Fully defined":left<0?"Over-defined":"Not fully defined"})}))}catch(e){}
UIH351xa["x:cad-modeling-1"]=function(p,box){try{if(G351xa.busy)return;const n=document.getElementById(p+"n");if(!n)return;const q=cm1Caps351xa(+n.value);let chg=0;
 [["c",q.c],["h",q.h],["dm",q.dm]].forEach(([k,mx])=>{const e=document.getElementById(p+k);if(!e)return;if(+e.max!==mx)e.max=mx;if(+e.value>mx){e.value=mx;chg=1}});
 if(chg){G351xa.busy=1;try{demoU(p)}finally{G351xa.busy=0}}}catch(e){}};

/* ---- x:cad-modeling-2: Bolt circle pattern had no picture. Flange fixed; bolt circle grows with D; n holes; one chord is the spacing ---- */
function bc351xa(n,D){const cx=150,cy=64,R0=58,r=52*(.4+.6*(D-20)/180),T=H85.t,sp=D*Math.sin(Math.PI/n);
 let g=`<circle cx="${cx}" cy="${cy}" r="${R0}" fill="color-mix(in srgb,var(--fa) 10%,transparent)" stroke="var(--fa)" stroke-width="1.2"/><circle cx="${cx}" cy="${cy}" r="9" fill="var(--s1)" stroke="var(--fa)" stroke-width="1.2"/>`
  +`<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="var(--mu)" stroke-width="1" stroke-dasharray="4 3"/>`;
 const P=k=>{const a=-Math.PI/2+2*Math.PI*k/n;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]},p0=P(0),p1=P(1);
 g+=`<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" stroke="var(--orange)" stroke-width="2.2" fill="none"/>`;
 for(let k=0;k<n;k++){const q=P(k);g+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4.2" fill="color-mix(in srgb,var(--blue) 30%,var(--s1))" stroke="var(--blue)" stroke-width="1.5"/>`}
 g+=T(8,138,`D = ${sig(D,3)} mm`,"start","var(--mu)",9.5)+T(150,138,`${n} holes, ${sig(360/n,3)}° apart`,"middle","var(--tx)",9.5)+T(292,138,`chord ${sig(sp,3)} mm`,"end","var(--orange)",9.5);
 return {g,h:146}}
try{hook351xa("x:cad-modeling-2",D=>{const run=D.run;D.run=function(v){const r=run.apply(this,arguments);try{const p=bc351xa(Math.max(2,Math.round(+v.n)),+v.D);r.svg=stack119(p.g,p.h,r.svg,"")}catch(e){}return r}})}catch(e){}

/* ---- x:cad-modeling-3: the three Linkage sliders do nothing in Mates mode (and the Mate pills nothing in Linkage mode): hide them per mode ---- */
UIH351xa["x:cad-modeling-3"]=function(p,box){try{const m=document.getElementById(p+"mode"),lk=m&&+m.value==1;show351xa(p,"n",lk);show351xa(p,"j",lk);show351xa(p,"hj",lk);show351xa(p,"mate",!lk)}catch(e){}};

/* ---- x:cond-bridge: the beam never flexed. Static bent beam (to scale of the strain, drawn larger) over a dashed unloaded outline ---- */
try{PIC121["x:cond-bridge"]=function(v){const V=+v.V,s=+v.s,out=V*2*s/4000,D=6,ph=ph122(D).toFixed(2),dl=16*s/3000,na=Math.min(70,out/15*70);
 const Yb=x=>{const xi=(x-22)/128;return 48+dl*(3*xi*xi-xi*xi*xi)/2},Sb=x=>{const xi=(x-22)/128;return Math.atan(dl*(6*xi-3*xi*xi)/256)*180/Math.PI};
 const Kn=K122(`0%,100%{transform:rotate(-35deg)}50%{transform:rotate(${(na-35).toFixed(2)}deg)}`);
 let pts="";for(let i=0;i<=16;i++){const x=22+128*i/16;pts+=(i?"L":"M")+x.toFixed(1)+" "+Yb(x).toFixed(2)}
 let g=`<rect x="8" y="22" width="14" height="52" fill="var(--fa)"/><rect x="22" y="43" width="128" height="10" fill="none" stroke="var(--mu)" stroke-width=".9" stroke-dasharray="3 3"/>`
  +`<path d="${pts}" stroke="var(--fa)" stroke-width="11.6" fill="none" stroke-linejoin="round"/><path d="${pts}" stroke="${MET134}" stroke-width="9" fill="none" stroke-linejoin="round"/>`
  +`<path d="M36 41.5h4l1.5 -2 2 4 2 -4 2 4 2 -4 2 4 2 -4 1.5 2h4" stroke="var(--orange)" stroke-width="1.3" fill="none" transform="translate(0 ${(Yb(54)-48).toFixed(2)}) rotate(${Sb(54).toFixed(2)} 54 48)"/>`
  +H85.a(144,22,144,Math.max(26,Yb(144)-8),"var(--blue)",2)+H85.t(48,32,"gauge","middle","var(--orange)");
 const bx=228,by=60,r=32,T=[bx,by-r],Rt=[bx+r,by],B=[bx,by+r],Lf=[bx-r,by];
 const res=(a,b,c)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,an=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;return `<rect x="${mx-8}" y="${my-3.5}" width="16" height="7" rx="2" fill="${c}" stroke="var(--tx)" stroke-width=".8" transform="rotate(${an.toFixed(1)} ${mx} ${my})"/>`};
 g+=`<path d="M${T}L${Rt}L${B}L${Lf}Z" stroke="${CU123}" stroke-width="1.6" fill="none"/>`+res(Lf,T,"var(--orange)")+res(T,Rt,"var(--s1)")+res(Rt,B,"var(--s1)")+res(B,Lf,"var(--s1)");
 g+=`<path d="M${Lf[0]} ${by}H${bx-11}M${bx+11} ${by}H${Rt[0]}" stroke="${CU123}" stroke-width="1.4"/><circle cx="${bx}" cy="${by}" r="11" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.2"/>`+
  `<path class="m119" d="M${bx} ${by+5}V${by-8}" stroke="var(--orange)" stroke-width="1.6" style="${TO119(bx,by+5)}animation:${Kn.nm} ${D}s ease-in-out ${ph}s infinite"/>`;
 g+=`<path d="M${bx} ${by-r}V${by-r-6}" stroke="${CU123}" stroke-width="1.4"/>`+H85.t(bx,by-r-10,`+${V} V`,"middle","var(--tx)")+`<path d="M${bx} ${by+r}V${by+r+4}" stroke="${CU123}" stroke-width="1.4"/>`+gnd123(bx,by+r+4);
 g+=H85.t(80,96,`${nf134(s)} µε, flex drawn larger`,"middle","var(--mu)")+H85.t(bx,124,`out ${sg134(out)} mV`,"middle","var(--orange)");
 return {g,h:132,css:Kn.css}}}catch(e){}

/* ---- x:elec-circuits-3: red loss caption sat on the chart title; "home" touched the lock icon: more room, caption lower ---- */
try{const _p=PIC121["x:elec-circuits-3"];PIC121["x:elec-circuits-3"]=function(v,r){const o=_p.apply(this,arguments);if(o&&typeof o.g=="string"){o.g=o.g.replace('y="84.0"','y="106.0"');o.h=124}return o}}catch(e){}

/* ---- x:elec-circuits-4: load readout moved off the bulb glow; shorter percentages; room for the bar labels above the lock icon ---- */
try{PIC121["x:elec-circuits-4"]=function(v){const V=+v.V,Rt=+v.Rt,RL=+v.RL,I=V/(Rt+RL),PL=I*I*RL,Pt=I*I*Rt,Pm=V*V/(4*Rt),eff=RL/(Rt+RL);
 let g=`<rect x="6" y="8" width="128" height="74" rx="8" fill="none" stroke="var(--mu)" stroke-width="1" stroke-dasharray="4 3"/>`+H85.t(70,96,"the source","middle","var(--mu)",9);
 g+=wire123("M30 30V18H200V36M200 56V72H30V54",4)+`<rect x="16" y="28" width="28" height="28" rx="4" fill="var(--s1)"/><path d="M20 38H40" stroke="var(--tx)" stroke-width="2.4"/><path d="M25 48H35" stroke="var(--tx)" stroke-width="4.5"/>`;
 g+=res123(96,18,0,Math.min(1,Pt/Math.max(Pm,1e-9)/2))+H85.t(96,42,`Rth ${Rt} Ω`,"middle","var(--tx)",9.5)+H85.t(96,54,`heat ${f119(Pt,2)} W`,"middle","var(--bad)",9);
 g+=bulb123(200,46,Math.sqrt(PL/Pm),26)+H85.t(234,36,`load ${RL} Ω`,"start","var(--tx)",9.5)+H85.t(234,52,`${sig(PL,3)} W`,"start","var(--orange)",10)+H85.t(234,68,`${sig(PL/Pm*100,3)}% of max`,"start","var(--mu)",8.5);
 const x0=150,W=144,y=86;g+=`<rect x="${x0}" y="${y}" width="${(W*eff).toFixed(1)}" height="9" rx="2" fill="var(--orange)" opacity=".85"/><rect x="${(x0+W*eff).toFixed(1)}" y="${y}" width="${(W*(1-eff)).toFixed(1)}" height="9" rx="2" fill="var(--bad)" opacity=".55"/>`;
 g+=H85.t(x0,y+21,`load ${sig(eff*100,3)}%`,"start","var(--orange)",9)+H85.t(x0+W,y+21,`lost ${sig((1-eff)*100,3)}%`,"end","var(--bad)",9);
 return {g,h:128}}}catch(e){}

/* ---- x:elec-mcu-1: HIGH and LOW faded over each other mid-press; picture too short so captions touched the chart title ---- */
try{const _p=PIC121["x:elec-mcu-1"];PIC121["x:elec-mcu-1"]=function(v,r){const o=_p.apply(this,arguments);if(o){o.h=144;if(typeof o.css=="string")o.css=o.css.split("0%,46%{opacity:0}52%,90%{opacity:1}96%,100%{opacity:0}").join("0%,47%{opacity:0}49%,90%{opacity:1}92%,100%{opacity:0}").split("0%,44%{opacity:1}50%,94%{opacity:0}100%{opacity:1}").join("0%,44%{opacity:1}46%,94%{opacity:0}96%,100%{opacity:1}")}return o}}catch(e){}

/* ---- x:elec-mcu-3: 12 bit boxes ran past the card edge; Codes shown rounded (4,100) ---- */
try{PIC121["x:elec-mcu-3"]=function(v){const n=Math.round(+v.n),Vr=+v.Vr,Vin=Math.min(1,Vr*.999),N=Math.pow(2,n),code=Math.min(N-1,Math.floor(Vin/Vr*N)),back=code*Vr/N,bits=code.toString(2).padStart(n,"0");
 let g=H85.t(8,30,`${f119(Vin,2)} V in`,"start","var(--blue)",11)+H85.a(70,26,98,26,"var(--mu)",1.6)+`<rect x="100" y="12" width="40" height="28" rx="4" fill="var(--s3)" stroke="var(--fa)"/>`+H85.t(120,30,"ADC","middle","var(--tx)",10);
 const x0=148,bw=Math.min(14,(292-x0-2*(n-1))/n);bits.split("").forEach((b,i)=>{const x=x0+i*(bw+2),on=b=="1";g+=`<rect x="${x.toFixed(1)}" y="17" width="${bw.toFixed(1)}" height="18" rx="3" fill="${on?"var(--orange)":"var(--s2)"}" stroke="${on?"var(--orange)":"var(--line)"}"/>`+(bw>=9?H85.t(x+bw/2,30,b,"middle",on?"var(--bg)":"var(--mu)",bw>=11?9:7.5):"")});
 g+=H85.t(x0,52,`code ${code} of ${N-1}`,"start","var(--orange)",10)+H85.t(8,74,`reads back ${f119(back,3)} V · error ${f119((Vin-back)*1000,1)} mV (step ${f119(Vr/N*1000,1)} mV)`,"start","var(--mu)",9.5);
 return {g,h:82}}}catch(e){}
try{hook351xa("x:elec-mcu-3",D=>run351xa(D,(r,v)=>{ov351xa(r,null,{r1:Math.pow(2,Math.round(+v.n)).toLocaleString("en-US")})}))}catch(e){}

/* ---- x:adc-what: Codes 4,100 / 262,000 -> exact 4,096 / 262,144 ---- */
try{hook351xa("x:adc-what",D=>run351xa(D,(r,v)=>{ov351xa(r,null,{r0:Math.pow(2,Math.round(+v.N)).toLocaleString("en-US")})}))}catch(e){}

/* ---- x:elec-mcu-4: baud value wrapped mid-number; readouts rounded (115,000 / 1,020 / 11,500) ---- */
try{hook351xa("x:elec-mcu-4",D=>run351xa(D,(r,v)=>{const B=Math.round(+v.B),N=Math.round(+v.N);ov351xa(r,{B:B>=1e6?"1 M":B.toLocaleString("en-US"),N:N.toLocaleString("en-US")+" bytes"},{r1:Math.round(B/10).toLocaleString("en-US")+" B/s"})}))}catch(e){}

/* ---- x:elec-motors-drives-2: 1.78e-14 rad/s at stall (float residue) must read 0 ---- */
try{hook351xa("x:elec-motors-drives-2",D=>run351xa(D,(r,v)=>{const w=(12-2*(+v.loadTorque)/.1)/.1;if(Math.abs(w)<1e-6)ov351xa(r,null,{r1:"0 rad/s"})}))}catch(e){}

/* ---- x:code-matlab-3: orange mask dipped to -1 in the troughs (floor(x-t)+1 is -1 there). A mask is 1 where x > t, else 0 ---- */
try{hook351xa("x:code-matlab-3",D=>{const y=D.spec&&D.spec.y;if(y&&y[1]){y[1][0]="mask: 1 where x > t, else 0";y[1][1]="min(1,max(0,ceil(sin(2*pi*f*x)-t)))"}
 /* legend sat on top of the curves: move it to a band above the plot */
 const run=D.run;D.run=function(v){const r=run.apply(this,arguments);try{if(r&&typeof r.svg=="string"&&r.svg.indexOf('<svg viewBox="0 0 300 200">')==0){
  r.svg=r.svg.replace('<svg viewBox="0 0 300 200">','<svg viewBox="0 -28 300 228">').replace('<rect x="50" y="18"','<rect x="50" y="-20"').replace('x="64" y="22"','x="64" y="-16"').replace('<rect x="50" y="31"','<rect x="50" y="-7"').replace('x="64" y="35"','x="64" y="-3"')}}catch(e){}return r}})}catch(e){}

/* ---- x:cam-feeds-2, x:cam-feeds-speeds-2: lock icon sat on the end of "scallops ... drawn x100": picture 10 taller ---- */
try{["x:cam-feeds-2","x:cam-feeds-speeds-2"].forEach(k=>{const _p=PIC121[k];if(_p)PIC121[k]=function(v,r){const o=_p.apply(this,arguments);if(o&&o.h)o.h+=10;return o}})}catch(e){}

/* ---- x:cam-feeds-4: "full chip at half engagement" ran off the right edge and touched ae/D: right-align it ---- */
try{const _p=PIC121["x:cam-feeds-4"];PIC121["x:cam-feeds-4"]=function(v,r){const o=_p.apply(this,arguments);if(o&&typeof o.g=="string")o.g=o.g.replace('x="190.0" y="92.0" text-anchor="start"','x="296.0" y="92.0" text-anchor="end"');return o}}catch(e){}

/* ---- x:elec-circuits-1: "brightness = power each bulb takes" ran into "parallel on 12 V": own line ---- */
try{const _p=PIC121["x:elec-circuits-1"];PIC121["x:elec-circuits-1"]=function(v,r){const o=_p.apply(this,arguments);if(o&&typeof o.below=="string"){o.below=o.below.replace('x="83.0" y="94.0"','x="160.0" y="110.0"');o.h=118}return o}}catch(e){}

/* ---- x:elec-motors-drives-1: legend butted into the chart title and sat under the lock icon: picture 10 taller ---- */
try{const _p=PIC121["x:elec-motors-drives-1"];PIC121["x:elec-motors-drives-1"]=function(v,r){const o=_p.apply(this,arguments);if(o&&o.h)o.h+=10;return o}}catch(e){}

/* ---- x:elec-motors-drives-3: motor torque label touched the big flywheel label: move the flywheel label right ---- */
try{const _p=PIC121["x:elec-motors-drives-3"];PIC121["x:elec-motors-drives-3"]=function(v,r){const o=_p.apply(this,arguments);if(o&&typeof o.g=="string")o.g=o.g.replace(/<text x="170\.0" (y="[\d.]+" text-anchor="middle" style="fill:var\(--mu\)" font-size="9\.5">flywheel)/,'<text x="188.0" $1');return o}}catch(e){}

/* ---- x:cad-modeling-4: "pitch" dimension label straddled the plate edge: same level as the e dimension, label above ---- */
try{hook351xa("x:cad-modeling-4",D=>{const run=D.run;D.run=function(v){const r=run.apply(this,arguments);try{if(r&&typeof r.svg=="string")r.svg=r.svg.replace(/d="M(\S+) 124H(\S+)M(\S+) 120V128M(\S+) 120V128"/,'d="M$1 128H$2M$3 124V132M$4 124V132"').replace(/(<text x="[\d.]+" y=")119\.0(" [^>]*>pitch)/,"$1123.0$2")}catch(e){}return r}})}catch(e){}

/* ====================== 5.xb lab sweep fixes: x: labs B (GD&T, materials, fluids, manufacturing, ML) ====================== */
/* ===== b351 patch, group xb: model-set labs (x:...) =====
   Infrastructure: xbReg351(demoId, fn(v, r, ctx)) wraps DEMOS[demoId].run once the demo exists (they are made in build()
   or lazily); fn may edit r.svg / r.out / r.lab in place or return a new svg string. */
var XBP351={};
function xbReg351(id,fn,pre){const o=XBP351[id];if(o){const f0=o[0],p0=o[1];const f1=fn,p1=pre;fn=f0&&f1?function(v,r,d){const a=f0.call(this,v,r,d);if(typeof a=="string")r.svg=a;const b=f1.call(this,v,r,d);return typeof b=="string"?b:a}:(f1||f0);pre=p0&&p1?function(v){p0.call(this,v);p1.call(this,v)}:(p1||p0)}XBP351[id]=[fn,pre];try{if(DEMOS[id])xbApply351();else if(!Object.getOwnPropertyDescriptor(DEMOS,id)){let cur;Object.defineProperty(DEMOS,id,{configurable:true,enumerable:false,get(){return cur},set(v){cur=v;try{Object.defineProperty(DEMOS,id,{configurable:true,enumerable:true,writable:true,value:v})}catch(e){}try{xbApply351()}catch(e){}}})}}catch(e){}}
/* wraps run once per outermost layer (a later wrapper from another layer is wrapped again, so this patch always has the last word) */
function xbApply351(){Object.keys(XBP351).forEach(id=>{try{const D=DEMOS[id];if(!D||typeof D.run!="function"||D.run.xb351)return;const _r=D.run,fn=XBP351[id][0],pre=XBP351[id][1];
 const w=function(v){try{if(pre)pre.call(this,v)}catch(e){}const r=_r.apply(this,arguments);try{const s=fn&&fn.call(this,v,r,this);if(typeof s=="string")r.svg=s}catch(e){}return r};w.xb351=1;D.run=w}catch(e){}})}
try{xbApply351()}catch(e){}
try{const _bu351xb=build;build=function(){const r=_bu351xb.apply(this,arguments);try{xbApply351()}catch(e){}return r}}catch(e){}
try{const _lo351xb=labOpen;labOpen=function(){try{xbApply351()}catch(e){}return _lo351xb.apply(this,arguments)}}catch(e){}
try{const _du351xb=demoU;demoU=function(){try{xbApply351()}catch(e){}return _du351xb.apply(this,arguments)}}catch(e){}
/* axis held fixed for specs that carry sp._fix351=[ymin,ymax] (the curve then visibly moves with its slider) */
try{const _yh351xb=yHold;yHold=function(sp,v,ys){try{if(sp&&sp._fix351&&sp.x&&sp.y)return sp._fix351.slice()}catch(e){}return _yh351xb.apply(this,arguments)}}catch(e){}
const xbn351=(x,d)=>{x=+x;if(!isFinite(x))return"—";if(Math.abs(x)<1e-9)x=0;const k=Math.pow(10,d||0);return String(Math.round(x*k)/k).replace("-","−")};

/* x:mat-basics-1: bars now show area (width), length and load (arrow); stretch is drawn exaggerated by a fixed rule (not normalised) */
xbReg351("x:mat-basics-1",function(v){const H=H85,F=+v.F,A=+v.A,L=+v.L,M=[["Steel",200000],["Titanium",110000],["Aluminum",70000]];
 const w=6*Math.sqrt(A/10),Lp=40+44*(L-100)/2900,fa=6+10*(F-1)/49,y0=34;let g=H.t(160,12,"σ = F/A = "+xbn351(F*1000/A,3)+" MPa in all three","middle","var(--mu)",9.5)+H.t(160,24,"F "+xbn351(F,3)+" kN · A "+xbn351(A,3)+" mm² · L "+xbn351(L,3)+" mm","middle","var(--mu)",9)+H.l(30,y0,290,y0,"var(--mu)",2);
 /* b396: stretch = F L / (A E), so the three stretch as 1/E: 1 : 1.82 : 2.86. They are drawn in that true ratio, with one
    enlargement for all three set by the aluminium bar (16 to 28 units as its stretch goes up to 214 mm, so the ratio is plain at the defaults too). Before, each was 26 (d/214)^0.35,
    which squeezed 1 : 1.82 : 2.86 into 4.0 : 4.9 : 5.7 units, so the bars looked the same. Labels to 3 significant figures. */
 const dAl=F*1000*L/(A*70000),SA=16+12*Math.pow(dAl/214,.25);
 M.forEach(([nm,E],i)=>{const x=80+i*80,d=F*1000*L/(A*E),st=SA*d/dAl,yb=y0+Lp+st;
  g+=H.l(x-w/2-6,y0+Lp,x+w/2+6,y0+Lp,"var(--fa)",1,"3 3")+H.r(x-w/2,y0,w,Lp+st,"var(--blue)",.2)+H.r(x-w/2-4,yb,w+8,8,"var(--mu)",.25,1)+H.a(x,yb+8,x,yb+8+fa,"var(--orange)",1.8)+H.t(x+8,yb+8+fa/2+3,"F","start","var(--orange)",9);
  g+=H.t(x,186,nm,"middle")+H.t(x,199,String(+d.toPrecision(3))+" mm","middle","var(--orange)")});
 g+=H.t(160,218,"linear-elastic model (no yield limit) · stretch drawn enlarged","middle","var(--fa)",8.5);return H.svg(226,g)});

/* the demo box prefix for a demo id (to reach its inputs) */
const xbBox351=id=>document.querySelector('.demo[data-id="'+id+'"]');
const xbSet351=(id,k,val)=>{try{const b=xbBox351(id),e=b&&document.getElementById(b.dataset.p+k);if(e)e.value=val}catch(e){}};

/* x:mat-basics-2: yield can no longer sit above ultimate. Moving Sy up pushes Su up with it; moving Su down pulls Sy down. */
xbReg351("x:mat-basics-2",null,function(v){if(+v.Sy>+v.Su){const ev=window.event,k=ev&&ev.target&&ev.target.dataset&&ev.target.dataset.k;
 if(k=="Su"){v.Sy=v.Su;xbSet351("x:mat-basics-2","Sy",v.Sy)}else{v.Su=v.Sy;xbSet351("x:mat-basics-2","Su",v.Su)}}});

/* x:mat-basics-4: caption said "about 0 cycles" (rounded to hundreds) while log10(life) = 0.99; show the real life */
xbReg351("x:mat-basics-4",function(v,r){const Su=+v.Su,kf=+v.kf,Sa=+v.Sa,lg=Math.min(8,3+3*Math.log10(.9*Su/Sa)/Math.log10(.9/(.5*kf))),life=Math.pow(10,lg);
 if(Sa>=Su){try{r.out.r1="1st load";r.out.fl="Breaks on the first load"}catch(e){}return}   /* b396: readouts agree with the picture above the ultimate strength */
 if(!(Sa>.5*Su*kf)||life>=1000||typeof r.svg!="string")return;const n=life>=10?Math.round(life/10)*10:Math.round(life);
 return r.svg.replace(/fails after ≈ [^<]*? cycles/,"fails after ≈ "+Math.max(1,n)+" cycles")});

/* b396 x:cam-feeds-1: n = 1000 Vc / (pi D) keeps rising as D shrinks (191,000 rpm at Vc 600, D 1 mm). The chart clamped it with
   min(40000, ...), which drew a flat line along the axis top that read as a real limit (the spindle limit is the dashed line).
   The curve now simply stops where it leaves the chart (no value above 40,000 is drawn). */
xbReg351("x:cam-feeds-1",null,function(){try{const y=this.spec.y;if(y[0][1]=="min(40000,1000*Vc/(pi*x))")y[0][1]="sqrt(40000-1000*Vc/(pi*x))*0+1000*Vc/(pi*x)"}catch(e){}});

/* b396 x:aero-propulsion-4: the chart's x is Ve/V0 but nothing showed where the two sliders sit on it. The engine's own marker
   (dashed line and dot) is set at x = Ve/V0, where the curve reads the Efficiency readout, 2/(1 + Ve/V0); it is left out when
   that ratio is off the 1 to 5 axis. */
xbReg351("x:aero-propulsion-4",null,function(){try{if(!this.spec.mark)this.spec.mark="Ve/V0"}catch(e){}});

/* PIC121 entries (pictures stacked on plots) are looked up at run time, so a wrapper here is picked up. */
const xbPic351=(k,fn)=>{try{const o=PIC121[k];if(typeof o!="function")return;PIC121[k]=function(v,r){const q=o.apply(this,arguments);return q?fn(q,v,r)||q:q}}catch(e){}};
const xbRe351=(s,a,b)=>s.replace(new RegExp('(<text x="[^"]+" y=")'+a.toFixed(1).replace(".","\\.")+'(")',"g"),"$1"+b.toFixed(1)+"$2");

/* x:mech-fluids-2: labels and caption followed the pipe edge, so the picture reflowed; anchor them to the largest pipe (cy 58, half-height 38) */
xbPic351("x:mech-fluids-2",(o,v)=>{const H=D=>4+34*D/200,m=Math.max(H(+v.D1),H(+v.D2)),cy=58;
 o.g=xbRe351(xbRe351(o.g,cy-m-8,12),cy+m+16,112)});

/* x:mech-fluids-4: constant picture height (pipe max half-height 24), caption fixed, heading moved between the columns and split in two,
   dimension line for the pipe length L (45 % to 100 % of the tap spacing) */
xbPic351("x:mech-fluids-4",(o,v)=>{const D=+v.D,L=+v.L,cy=64,h=4+20*(D-10)/90;o.g=xbRe351(o.g,cy+h+20,108);o.h=cy+24+26;
 o.g=o.g.replace(/<text x="155\.0" y="10\.0"([^>]*)>(Δp [^<]*?) \(columns squeezed\)<\/text>/,(m,a,t)=>`<text x="155.0" y="13.0"${a}>${t}</text><text x="155.0" y="25.0" text-anchor="middle" style="fill:var(--mu)" font-size="8.5">(columns squeezed)</text>`);
 const fr=.45+.55*(L-1)/99,x2=60+190*fr;
 o.g+=`<path d="M60 98H${x2.toFixed(1)}M60 94V102M${x2.toFixed(1)} 94V102" stroke="var(--mu)" stroke-width="1.1" fill="none"/><text x="${(x2+5).toFixed(1)}" y="101" style="fill:var(--mu)" font-size="8.5">L</text>`});

/* x:mech-fluids-re-1: pipe diameter is now drawn (half-height 10..24 for D 5..100 mm), caption and box height fixed */
PIC121["x:mech-fluids-re-1"]=function(v){const V=+v.V,D=+v.D,nu=+v.nu,Re=V*1000*D/nu,cy=46,h=6+18*Math.sqrt(Math.max(0,D)/100),D2=6;let g=`<rect x="10" y="${(cy-h-3).toFixed(1)}" width="280" height="${(2*h+6).toFixed(1)}" rx="3" fill="var(--blue)" opacity=".12"/><path d="M10 ${(cy-h-3).toFixed(1)}H290M10 ${(cy+h+3).toFixed(1)}H290" stroke="var(--tx)" stroke-width="2.4"/>`,css="";
 const reg=Re<2300?0:Re<4000?1:2,amp=[0,4,14][reg];g+=`<path d="M10 ${cy}h8" stroke="var(--fa)" stroke-width="3"/>`;
 const streak=(yo,c,w,seed)=>{let p=`M18 ${cy+yo}`;for(let x=24;x<=290;x+=6){const t=(x-18)/272,wv=reg==0?0:amp*t*(Math.sin(x/(reg==1?18:7)+seed)+(reg==2?.6*Math.sin(x/3.1+seed*2):0));p+=`L${x} ${(cy+yo+Math.max(-h+2,Math.min(h-2,wv))).toFixed(1)}`}return p};
 const K=K122(`0%{transform:translateX(0)}100%{transform:translateX(${reg==0?0:-12}px)}`),Ko=K122("0%,100%{opacity:.9}50%{opacity:.6}");css+=K.css+Ko.css;
 if(reg<2)g+=`<path class="m119" d="${streak(0,"",1,0)}" stroke="var(--bad)" stroke-width="2" fill="none" style="animation:${K.nm} ${D2}s ease-in-out ${ph122(D2).toFixed(2)}s infinite alternate"/>`;
 else for(let i=0;i<5;i++)g+=`<path class="m119" d="${streak((i-2)*3,"",1,i*1.7)}" stroke="var(--bad)" stroke-width="${2-i*.2}" fill="none" opacity=".55" style="animation:${K.nm} ${(D2/2+i*.4).toFixed(1)}s ease-in-out ${(ph122(D2)-i).toFixed(2)}s infinite alternate,${Ko.nm} 3s ease-in-out infinite"/>`;
 g+=H85.t(150,cy+24+20,`Re ${f119(Re,0)}: ${["laminar, the dye stays a line","transitional, the dye wavers","turbulent, the dye breaks up"][reg]}`,"middle",["var(--ok)","var(--orange)","var(--bad)"][reg],10.5);
 g+=H85.t(10,12,`D ${f119(D,0)} mm`,"start","var(--mu)",8.5);
 return {g,h:cy+24+26,css}};

/* x:mech-fluids-1: the wall-load triangle now scales with density (22..46 px for 700..13600 kg/m3) instead of ignoring it */
xbPic351("x:mech-fluids-1",(o,v)=>{const rho=+v.rho,x1=214,y0=30,y1=152,Lm=22+24*(rho-700)/12900,i0=o.g.indexOf('<path d="M214 30L260 152H214Z"'),m=/<text x="264\.0" y="148\.0"[^>]*>ρgh<\/text>/.exec(o.g);
 if(i0<0||!m)return;const c=(/fill="([^"]+)" opacity="\.12"/.exec(o.g.slice(i0,i0+120))||[0,"var(--blue)"])[1];
 let n=`<path d="M${x1} ${y0}L${x1+Lm} ${y1}H${x1}Z" fill="${c}" opacity=".12"/>`;
 for(let d=10;d<=50;d+=10)n+=H85.a(x1+Lm*d/50+2,y0+d/50*(y1-y0),x1+3,y0+d/50*(y1-y0),"var(--mu)",1.3);
 n+=H85.t(x1+Lm+4,y1-4,"ρgh","start","var(--mu)",10);
 o.g=o.g.slice(0,i0)+n+o.g.slice(m.index+m[0].length)});

/* x:mfg-injection-molding-1: the mold grows with the cavity count and used to push the picture box taller; fixed box (room for 16 cavities) */
xbPic351("x:mfg-injection-molding-1",o=>{o.h=12+64+80;if(typeof o.g=="string")o.g=o.g.replace(">cycle sped up for the eye<",">sped up for the eye<")});

/* x:mfg-additive-1: part height was drawn up to 100 px so the nozzle left the top of the box; now 30..78 px, nozzle stays inside */
PIC121["x:mfg-additive-1"]=function(v){const H=+v.H,lh=+v.lh,tl=+v.tl,N=H/lh,hrs=N*tl/3600,ph=30+48*H/200,bx=70,bw=90,yb=110,lines=Math.min(60,Math.round(N)),D=6;
 const Kx=K122("0%,100%{transform:translateX(0)}50%{transform:translateX(90px)}"),Ky=K122(`0%{transform:translateY(0)}100%{transform:translateY(${-ph}px)}`);
 let g=`<rect x="40" y="${yb}" width="150" height="6" fill="var(--fa)"/><rect x="${bx}" y="${yb-ph}" width="${bw}" height="${ph}" fill="color-mix(in srgb,var(--orange) 40%,var(--s2))"/>`;
 for(let i=1;i<lines;i++)g+=`<path d="M${bx} ${(yb-ph*i/lines).toFixed(1)}h${bw}" stroke="var(--bg)" stroke-width=".7" opacity=".6"/>`;
 g+=`<g class="m119" style="animation:${Ky.nm} ${D*4}s linear ${ph122(D*4).toFixed(2)}s infinite"><g class="m119" style="animation:${Kx.nm} ${D/3}s ease-in-out ${ph122(D/3).toFixed(2)}s infinite"><path d="M${bx-6} ${yb-12}l6 10l6 -10z" fill="var(--tx)"/><rect x="${bx-8}" y="${yb-26}" width="16" height="14" rx="2" fill="var(--s3)" stroke="var(--fa)"/></g></g>`;
 g+=H85.t(200,40,`${f119(N,0)} layers of ${lh} mm`,"start","var(--tx)",10.5)+H85.t(200,58,`${f119(hrs,hrs<10?1:0)} h to build`,"start","var(--orange)",10.5)+H85.t(200,74,lines<N?"layer lines thinned to draw":"","start","var(--mu)",8.5);
 g+=H85.t(200,92,`part ${f119(H,0)} mm tall`,"start","var(--mu)",9);
 return {g,h:yb+10,css:Kx.css+Ky.css}};

/* x:mfg-additive-3: the bar was 140 long and ran off the box when pulled at 90 degrees; bar 90 long, arrows included stay inside a fixed 128 box */
PIC121["x:mfg-additive-3"]=function(v){const Sin=+v.Sin,r=+v.r,a=+v.a,S=1/Math.sqrt((Math.cos(a*Math.PI/180)/Sin)**2+(Math.sin(a*Math.PI/180)/(Sin*r/100))**2),q=(Sin-S)/(Sin-Sin*r/100||1),cx=100,cy=64,ra=-a*Math.PI/180,hl=42,hw=11;
 const rot=(x,y)=>[cx+x*Math.cos(ra)-y*Math.sin(ra),cy+x*Math.sin(ra)+y*Math.cos(ra)],poly=[[-hl,-hw],[hl,-hw],[hl,hw],[-hl,hw]].map(p=>rot(...p).map(z=>z.toFixed(1)).join(" ")).join("L"),clip="pr133_"+(++N119);
 let lines="";for(let y=cy-70;y<=cy+70;y+=6)lines+=`<path d="M${cx-80} ${y}H${cx+80}" stroke="var(--bg)" stroke-width="1" opacity=".55"/>`;
 let g=`<defs><clipPath id="${clip}"><path d="M${poly}Z"/></clipPath></defs><path d="M${poly}Z" fill="color-mix(in srgb,var(--orange) 45%,var(--s2))" stroke="var(--tx)"/><g clip-path="url(#${clip})">${lines}</g>`;
 const [ex,ey]=rot(hl,0),[fx,fy]=rot(hl+20,0),[bx,by]=rot(-hl,0),[gx,gy]=rot(-hl-20,0);g+=H85.a(ex,ey,fx,fy,"var(--bad)",2.4)+H85.a(bx,by,gx,gy,"var(--bad)",2.4);
 g+=H85.t(230,92,"layers run horizontally","middle","var(--mu)",8.5);
 g+=H85.t(230,36,`pulled ${a}° to the layers`,"middle","var(--tx)",10)+H85.t(230,54,`${f119(S,1)} MPa`,"middle",q>.6?"var(--bad)":"var(--orange)",11)+H85.t(230,72,a>60?"fails between layers":a<20?"pulls the strands":"in between","middle","var(--mu)",9.5);
 return {g,h:128}};

/* x:mfg-sheet-1: inside radius = R/t x t; with t = 12 the bend (R/t = 6) grew 70 px down over the chart. t = 7 keeps it inside the 116 box;
   the notes no longer need v259's move to the left, so that move is switched off */
PIC121["x:mfg-sheet-1"]=function(v){const Rt=+v.Rt,el=+v.el,e=100/(2*Rt+1),crack=e>el,t=7,Ri=Math.max(2,Rt*t),cx=110,cy=24;
 const q=Math.min(1,e/Math.max(el,1));let g=`<g transform="translate(0 40)">`+`<path d="M${cx-80} ${cy+Ri+t/2}H${cx}A${Ri+t/2} ${Ri+t/2} 0 0 0 ${cx+Ri+t/2} ${cy}V${cy-30}" stroke="color-mix(in srgb,var(--tx) 26%,var(--s2))" stroke-width="${t}" fill="none"/>`;
 g+=`<path d="M${cx} ${cy+Ri+t}A${Ri+t} ${Ri+t} 0 0 0 ${cx+Ri+t} ${cy}" stroke="color-mix(in srgb,var(--bad) ${Math.round(q*100)}%,var(--orange))" stroke-width="2.4" fill="none"/><path d="M${cx} ${cy+Ri}A${Ri} ${Ri} 0 0 0 ${cx+Ri} ${cy}" stroke="var(--blue)" stroke-width="2" fill="none"/>`;
 if(crack){const R=Ri+t;for(let k=1;k<=3;k++){const a=k*Math.PI/8,x=cx+R*Math.sin(a),y=cy+R*Math.cos(a);g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(-4*Math.sin(a)).toFixed(1)} ${(-4*Math.cos(a)).toFixed(1)}" stroke="var(--bad)" stroke-width="1.6"/>`}}
 g+=`</g>`;
 g+=H85.t(190,40,`outside stretched ${f119(e,1)}%`,"start",crack?"var(--bad)":"var(--orange)",10.5)+H85.t(190,56,"inside squeezed","start","var(--blue)",9.5)+H85.t(190,74,crack?`over the ${el}% limit: cracks`:`under the ${el}% limit`,"start",crack?"var(--bad)":"var(--ok)",10);
 g+=H85.t(8,12,`inside radius ${f119(Rt,2)} × thickness`,"start","var(--mu)",9);
 return {g,h:116}};
try{FIX259["x:mfg-sheet-1"]=function(){}}catch(e){}

/* x:mfg-sheet-4: the V die opening (Vt x t) and the bend length are now drawn. Section view: punch, sheet (thickness), V die (opening 12..80 px for 3..120 mm);
   a dimension line under the force bar shows the bend length (40..240 px for 100..3000 mm). */
PIC121["x:mfg-sheet-4"]=function(v){const L=+v.L,t=+v.t,U=+v.U,Vt=+v.Vt,cap=+v.cap,F=1.33*L*t*t*U/(Vt*t)/1000,over=F>cap,V=Vt*t,cx=150,yd=56,ts=2+(t-.5)*8/9.5,gp=16+84*Math.min(1,Math.max(0,Math.log(V/3)/Math.log(40))),len=40+200*L/3000;
 let g=H85.t(20,10,`die opening V = ${f119(Vt,1)} × t = ${f119(V,V<10?1:0)} mm`,"start","var(--mu)",9.5)+H85.t(280,10,`t = ${f119(t,1)} mm`,"end","var(--mu)",9.5);
 g+=`<rect x="20" y="16" width="260" height="14" rx="3" fill="var(--s3)" stroke="var(--fa)"/><path d="M${cx-13} 30H${cx+13}L${cx} ${yd-ts}Z" fill="color-mix(in srgb,var(--blue) 22%,var(--s2))" stroke="var(--blue)"/>`;
 g+=`<path d="M20 ${yd}H${cx-gp/2}L${cx} ${yd+gp/2}L${cx+gp/2} ${yd}H280V${yd+58}H20Z" fill="var(--s3)" stroke="var(--fa)" stroke-width="1"/><rect x="${cx-gp/2-12}" y="${(yd-ts).toFixed(1)}" width="${gp+24}" height="${ts.toFixed(1)}" fill="var(--orange)" opacity=".85"/>`;
 const bw=200,bx=50,by=132,fr=Math.min(1.2,F/cap);g+=`<rect x="${bx}" y="${by}" width="${bw}" height="10" rx="3" fill="var(--s2)" stroke="var(--fa)"/><rect x="${bx}" y="${by}" width="${(bw*Math.min(1,fr)).toFixed(1)}" height="10" rx="3" fill="${over?"var(--bad)":"var(--ok)"}" opacity=".85"/>`;
 g+=H85.t(bx,by-4,`needs ${f119(F,0)} kN of ${cap}`,"start",over?"var(--bad)":"var(--tx)",10)+H85.t(bx+bw,by-4,over?"too big for this brake":"fits","end",over?"var(--bad)":"var(--ok)",9.5);
 g+=`<path d="M${cx-len/2} 158H${cx+len/2}M${cx-len/2} 154V162M${cx+len/2} 154V162" stroke="var(--mu)" stroke-width="1.1" fill="none"/>`+H85.t(cx,174,`bend length ${L} mm`,"middle","var(--mu)",9);
 return {g,h:180}};

/* x:mfg-sheet-3: make the inside radius readable: the dashed circle under the punch tip is drawn solid and lightly filled */
xbReg351("x:mfg-sheet-3",function(v,r){if(typeof r.svg!="string")return;return r.svg.replace(/(<circle [^>]*fill=")none(" stroke="var\(--blue\)") stroke-width="1" stroke-dasharray="2 2"/,'$1color-mix(in srgb,var(--blue) 25%,transparent)$2 stroke-width="1.6"')});

/* ---- plots whose axis used to rescale with the slider so the curve never moved: hold the y axis over the whole slider range ---- */
const xbFix351=(id,rng)=>xbReg351(id,null,function(){try{if(this&&this.spec)this.spec._fix351=rng}catch(e){}});
xbFix351("x:gdt-form-2",[5e-4,6]);      /* atan(z/L): z 0.005..0.5, L 5..500 -> 5.7e-4 .. 5.7 degrees, log axis of 4 decades */
xbFix351("x:math-found-3",[-500,700]);   /* F up to 500 N; headroom keeps the curve under the legend */
xbFix351("x:math-found-4",[-100,100]);   /* |a||b| up to 10 x 10 */
xbFix351("x:logic-timing",[0,1430]);     /* 1000/(q+L+s), best case 1000/0.7 MHz */
/* float noise in readouts (-4.90e-14 N, 2.45e-15) is shown as 0 */
const xbClean351=(v,r)=>{try{Object.keys(r.out||{}).forEach(k=>{const m=/^([-−]?)(\d+(?:\.\d+)?)e-(\d+)(.*)$/.exec(r.out[k]);if(m&&+m[3]>=9)r.out[k]="0"+m[4]})}catch(e){}};
xbReg351("x:math-found-3",xbClean351);
xbReg351("x:math-found-4",xbClean351);

/* x:ml-learning-3: the training-error curve went below 0 at high degree and noise; an error cannot be negative (gap readout uses the same clamp) */
xbReg351("x:ml-learning-3",null,function(){try{const sp=this.spec;if(sp.y[1][1].indexOf("max(0,")==0)return;sp.y[1][1]="max(0,"+sp.y[1][1]+")";
 sp.ro[1][1]="nz*0.03*(d-1)^2+0.012*nz*(d-1)-max(0,0.012*nz*(d-1)-(8*exp(-0.45*(d-1))+0.3))"}catch(e){}});

/* x:ml-learning-1: the line and squares ran off the top of the plot and over the title; they are clipped to the plot area (title stays above) */
xbPic351("x:ml-learning-1",o=>{const i=o.g.indexOf('<text x="36.0" y="14.0"');if(i<0)return;const id="xbc351_"+(++N119);
 o.g=`<defs><clipPath id="${id}"><rect x="28" y="22" width="266" height="100"/></clipPath></defs><g clip-path="url(#${id})">`+o.g.slice(0,i)+`</g>`+o.g.slice(i)});

/* x:ml-nn-2: curvature a was not drawn; bowl steepness now follows a (0.1..5 -> steepness 0.28..1.75) */
function bowlxb351(fac,w0,wm,lab,a){const k=.25+.3*a,X=w=>150+(w-wm)*34,Y=w=>116-((w-wm)*(w-wm))*5.8*k,ws=[w0];for(let i=0;i<14;i++)ws.push(wm+(ws[ws.length-1]-wm)*fac);
 const vis=ws.filter((w,i)=>i==0||Math.abs(w-wm)<4.2),D=7;let p="";for(let w=wm-4.1;w<=wm+4.1;w+=.1)if(Y(w)>=16)p+=(p?"L":"M")+X(w).toFixed(1)+" "+Y(w).toFixed(1);
 let g=`<path d="${p}" stroke="var(--fa)" stroke-width="1.6" fill="none"/><path d="M${X(wm)} ${Y(wm)+6}V${Y(wm)+14}" stroke="var(--ok)" stroke-width="1.4"/>`+H85.t(X(wm),Y(wm)+24,lab,"middle","var(--ok)",9);
 for(let i=1;i<vis.length;i++)g+=`<path d="M${X(vis[i-1]).toFixed(1)} ${Y(vis[i-1]).toFixed(1)}Q${((X(vis[i-1])+X(vis[i]))/2).toFixed(1)} ${(Math.min(Y(vis[i-1]),Y(vis[i]))-14).toFixed(1)} ${X(vis[i]).toFixed(1)} ${Y(vis[i]).toFixed(1)}" stroke="var(--orange)" stroke-width="1" fill="none" opacity="${(1-i/vis.length*.7).toFixed(2)}" stroke-dasharray="2 2"/>`;
 vis.forEach((w,i)=>{g+=`<circle cx="${X(w).toFixed(1)}" cy="${Y(w).toFixed(1)}" r="2.4" fill="var(--orange)" opacity="${(1-i/vis.length*.6).toFixed(2)}"/>`});
 const fr=vis.map((w,i)=>`${(i/(vis.length)*85).toFixed(1)}%{transform:translate(${X(w).toFixed(1)}px,${(Y(w)-6).toFixed(1)}px)}`).join("")+`100%{transform:translate(${X(vis[vis.length-1]).toFixed(1)}px,${(Y(vis[vis.length-1])-6).toFixed(1)}px)}`,K=K122(fr);
 g+=`<circle class="m119" r="6" fill="var(--blue)" stroke="var(--s1)" style="transform:translate(${X(vis[vis.length-1]).toFixed(1)}px,${(Y(vis[vis.length-1])-6).toFixed(1)}px);animation:${K.nm} ${D}s steps(1,end) ${ph122(D).toFixed(2)}s infinite"/>`;
 const q=Math.abs(fac);g+=H85.t(296,14,q<1?(fac<0?"zigzags in":"creeps in"):q==1?"bounces forever":"flies out","end",q<1?"var(--ok)":"var(--bad)",10.5)+H85.t(296,28,`×${f119(fac,2)} each step`,"end","var(--mu)",9);
 return {g,css:K.css}}
PIC121["x:ml-nn-2"]=function(v){const o=bowlxb351(1-2*(+v.a)*(+v.eta),3,0,"minimum",+v.a);return {g:o.g,h:146,css:o.css}};

/* x:ml-nn-3: the window is drawn as a solid orange box on the input bar (k cells wide), first position */
xbReg351("x:ml-nn-3",function(v,r){if(typeof r.svg!="string")return;const N=Math.round(+v.N),k=Math.round(+v.k),p=Math.round(+v.p),T=N+2*(Math.round(+v.p)),u=280/T,x0=20;
 return r.svg.replace(/<\/svg>\s*$/,`<rect x="${x0.toFixed(1)}" y="50" width="${Math.max(3,k*u).toFixed(1)}" height="22" rx="2" fill="color-mix(in srgb,var(--orange) 30%,transparent)" stroke="var(--orange)" stroke-width="2"/></svg>`)});

/* x:gdt-form-1: "zone" label moved to the left margin, clear of the wavy surface */
xbReg351("x:gdt-form-1",function(v,r){if(typeof r.svg!="string")return;const tol=+v.tol,lo=+v.lo,yl=88-lo*500,yc=yl-tol*500/2;
 return r.svg.replace(/<text x="40\.0" y="[^"]*" text-anchor="start"( style="[^"]*") font-size="10">(zone [^<]*)<\/text>/,`<text x="36" y="${(yc-1).toFixed(1)}" text-anchor="end"$1 font-size="9">zone</text><text x="36" y="${(yc+9).toFixed(1)}" text-anchor="end"$1 font-size="9">$2</text>`).replace(/>zone (?=[\d.]+<)/,">")});

/* x:gdt-form-4: the two small notes under the rotor move up, clear of the chart's lock button */
xbPic351("x:gdt-form-4",o=>{o.g=xbRe351(xbRe351(o.g,92,82),108,95)});

/* x:mech-vibration-resonance-3: damping ratio was not drawn; each mount gets a dashpot beside its spring (cylinder on the floor, rod on the machine; cylinder width follows the damping ratio) */
xbPic351("x:mech-vibration-resonance-3",(o,v)=>{if(typeof o.g!="string")return;const z=+v.z,w=3+11*Math.min(1,z/.7);
 o.g=o.g.replace(/(<path d="M(\d+) 74[^"]*" stroke="var\(--blue\)" stroke-width="1\.6" fill="none"\/>)<\/g>/g,(m,a,cx)=>`${a}<rect x="${+cx+10}" y="86" width="${w.toFixed(1)}" height="12" fill="color-mix(in srgb,var(--orange) 55%,var(--s2))" stroke="var(--tx)" stroke-width="1"/></g>`)
  .replace(/(<circle cx="(\d+)" cy="61" r="6" fill="var\(--s1\)" stroke="var\(--fa\)"\/>)<\/g>/g,(m,a,cx)=>`${a}<path d="M${+cx+10+w/2} 74V94" stroke="var(--tx)" stroke-width="1.6"/></g>`)});

/* ---------- NEWS + phone tests ---------- */
try{NEWS.unshift({d:"2026-12-14",t:["Lab pictures: shafts, pins, bearings and other round parts are now drawn round with a soft curve shade, without lines along the body.","Labs that move have an orange Play button under the picture; the time slider is gone.","Sliders feel like a fine zipper: evenly spaced light ticks that come faster as you drag faster.","Lab sweep: every lab's sliders were moved and checked. Many pictures now change with the slider that names them and stay put otherwise.","Climbing stairs lab remade: a stair tower and a climber at one true scale.","Gears lab turns again; bevel gears are back to the calm speed.","The Lab arrows show each picture once."]})}catch(e){}
try{TF48.unshift({b:"b351",k:"round351",t:"Round parts look round",c:"Lab, Mechanical: Shaft torsion, Bearing life, Key shear stress, Preloaded bolted joint. Shafts, balls, races and pins have a smooth outline and a soft shade across the curve, with no lines running along the body. Bolt heads and nuts are still hexagons.",go:["lab","shaft110"]})}catch(e){}
try{TF48.unshift({b:"b351",k:"zip351",t:"Sliders feel like a fine zipper",c:"Any lab, drag a slider slowly, then fast (haptics on). Light ticks at even spacing along the track, faster when you drag faster, a firmer tick at each end, nothing when the thumb is still. No clumps or gaps.",go:["lab","cantilever"]})}catch(e){}
try{TF48.unshift({b:"b351",k:"play351",t:"Orange Play, no time slider",c:"Lab, Physics, any lab that moves (Projectile, Skater, Colliding carts): an orange Play button sits right under the picture with the time beside it. There is no Time slider. Play runs it, Reset puts it back.",go:["lab","ph-power"]})}catch(e){}
try{TF48.unshift({b:"b351",k:"stairs351",t:"Climbing stairs remade",c:"Lab, Physics, Climbing stairs. Drag Height: 3 m is one flight with a large climber, 30 m is ten storeys with a small one (same 1.75 m person, same steps). Drag Mass: only the climber's build changes. Press Play: the climber walks up to the top.",go:["lab","ph-power"]})}catch(e){}
try{TF48.unshift({b:"b351",k:"gears351",t:"Gears lab turns; bevel is calm again",c:"Lab, Mechanical, Spur gear pair: both gears turn and the tooth labels ride with the wheel. Then Bevel, worm, rack and planetary, Type Bevel: about 6 s per pinion turn at 1500 rpm; the speed slider only takes it from half to twice that.",go:["lab","gears180p"]})}catch(e){}
try{TF48.unshift({b:"b351",k:"once351",t:"Lab arrows show each picture once",c:"Lab, Physics, open Skater and tap the right arrow through the course: no lab picture comes up twice in a row (Skater once, Colliding carts once).",go:["lab","ph-skate"]})}catch(e){}
try{TF48.unshift({b:"b351",k:"sweep351",t:"Sliders change what they name",c:"Lab, Physics, Moment of inertia: the arrow is small, and changing Total mass does not shift the picture. Then Mechanics of materials, Axial bar: Length makes the rod longer while the wall stays put. Flick through other labs and move each slider: the named thing changes, the rest holds still.",go:["lab","ph-inertia"]})}catch(e){}
