/* ===== v278 (2026-12-07): Engineering Basics demos and figures (TestFlight form flags, docs/TESTFLIGHT_FORM_FEEDBACK.md) =====
   Demos and figures only: no card text, lesson ids, card indices or question positions change.
   F2  basics-units-1 Lab: "units278" shows length, area and volume side by side with their values at once, one Side L
       slider (0.1 to 2 m) drives all three. Same idea as ph-units (grey lines every 10 cm, factor 100, 100², 100³), plus
       one orange 10 cm piece and how many fit: 10, 100, 1000 at L = 1 m. Readouts in litres and the mass of that water.
       ph-units itself is unchanged (physics p1-vec-1 and its figure slider fs246 still use it).
   F4  basics-units-1 idea 4 (card index 3): a zoom figure above the card, 1 m → 10 × 10 cm → 10 × 1 cm → 10 × 1 mm.
   F15 + F18  the prefix slider (pf247, idea 3): the unit in the readout and the active prefix are orange; Length/Mass
       pills; a real-world thing of about that size or mass under the readout (PFW278, values in the comments).
       pf247 is the only in-card slider in Basics, so nothing else is painted orange.
   F19 ph-ruler: the ruler numbers never move (restored to their own spot after every redraw, so TIDY53/FREE257 nudges
       are undone), drawn last with a halo in the ruler's own colour so the blue box edge breaks around them.
   F9  basics-units-3 Lab: "rate278", a tap fills a 200 L barrel; the barrel and the graph share one litre scale, the
       line draws itself while the water rises, live time and litres. Readouts per minute and per second.
   F11 basics-units-4 Lab: "graph278", a walker on a street with distance posts and its distance–time graph; drag on
       the graph (or the time slider) to read a value: the walker moves to match. Rise/run triangle, pace word.
   Audit: basics-force-1 "weight278" (a 70 kg person on a bathroom scale on Earth/Mars/Moon, needle and weight) and
       basics-force-2 "press278" (a shoe heel and a snowshoe pressing into snow: same force, area sets the dent).
   Motion: CSS keyframes with the v119 phase-keeping delay (K119), class m119 (stops under prefers-reduced-motion,
   the static pose is the end state); live numbers by one requestAnimationFrame loop that runs only while such a
   demo is on screen and never under reduced motion. Slider haptics come from v266 (every input[type=range]). */

(function(){
const {T,Ln,f1}=PH;
const num2=x=>String(+(+x).toFixed(1));
const grp=n=>Math.abs(+n)<1e4?String(n):String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const fx=(x,d)=>(+x).toFixed(d);
const R=(x,y,w,h,st,a)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${a||""} style="${st}"/>`;
const MONO="font-family:'JetBrains Mono',monospace;";

/* ---------- live numbers (rAF while a demo with data-live278 is on screen) ---------- */
let LIVE278=0;
function live278(){if(LIVE278)return;try{if(typeof reduced=="function"&&reduced())return}catch(e){}LIVE278=1;
 const f=()=>{const els=document.querySelectorAll("[data-live278]");if(!els.length){LIVE278=0;return}
  const now=performance.now()/1000;els.forEach(e=>{try{const P=+e.dataset.p,ph=(now%P)/P,k=Math.min(ph/.75,1),s=e.dataset.live278=="t"?fx(k*(+e.dataset.t1),1)+" "+e.dataset.u:fx(k*(+e.dataset.v1),0)+" "+e.dataset.u;
   if(e.textContent!==s)e.textContent=s}catch(x){}});requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- F2: length, area, volume side by side ---------- */
function units278(v){const L=+v.L,n=Math.max(1,Math.round(L*10)),cy=68;let s="";
 ["Length","Area","Volume"].forEach((h,i)=>s+=T(50+100*i,13,h,{fs:10,c:"var(--mu)",w:700}));
 /* line */
 const lp=28+26*L,lx=50-lp/2,g1=lp/n;
 s+=Ln(lx,cy,lx+lp,cy,"var(--blue)",3);
 for(let i=0;i<=n;i++)s+=Ln(lx+i*g1,cy-5,lx+i*g1,cy+5,"var(--mu)",i==0||i==n?1.4:.8);
 s+=Ln(lx,cy,lx+g1,cy,"var(--orange)",4);
 /* square */
 const a=28+26*L,x0=150-a/2,y0=cy-a/2,g=a/n;
 s+=R(x0,y0,a,a,"fill:var(--blue);fill-opacity:.18;stroke:none")+R(x0,y0,g,g,"fill:var(--orange);fill-opacity:.9;stroke:none");
 for(let i=1;i<n;i++)s+=Ln(x0+i*g,y0,x0+i*g,y0+a,"var(--mu)",.6)+Ln(x0,y0+i*g,x0+a,y0+i*g,"var(--mu)",.6);
 s+=R(x0,y0,a,a,"fill:none;stroke:var(--blue);stroke-width:1.4");
 /* cube (oblique): front face a × a, depth d at 45° */
 const c=22+19*L,d=c*.45,cx0=250-(c+d)/2,cy0=cy-(c-d)/2,gc=c/n,gd=d/n;
 s+=`<path d="M${f1(cx0)} ${f1(cy0)}h${f1(c)}v${f1(c)}h${f1(-c)}Z" style="fill:var(--blue);fill-opacity:.2;stroke:var(--blue);stroke-width:1.2"/>`
  +`<path d="M${f1(cx0)} ${f1(cy0)}l${f1(d)} ${f1(-d)}h${f1(c)}l${f1(-d)} ${f1(d)}Z" style="fill:var(--blue);fill-opacity:.32;stroke:var(--blue);stroke-width:1.2"/>`
  +`<path d="M${f1(cx0+c)} ${f1(cy0)}l${f1(d)} ${f1(-d)}v${f1(c)}l${f1(-d)} ${f1(d)}Z" style="fill:var(--blue);fill-opacity:.12;stroke:var(--blue);stroke-width:1.2"/>`;
 for(let i=1;i<n;i++)s+=Ln(cx0+i*gc,cy0,cx0+i*gc,cy0+c,"var(--mu)",.5)+Ln(cx0,cy0+i*gc,cx0+c,cy0+i*gc,"var(--mu)",.5)+Ln(cx0+i*gc,cy0,cx0+i*gc+d,cy0-d,"var(--mu)",.5)+Ln(cx0+i*gd,cy0-i*gd,cx0+i*gd+c,cy0-i*gd,"var(--mu)",.5)
  +Ln(cx0+c+i*gd,cy0-i*gd,cx0+c+i*gd,cy0+c-i*gd,"var(--mu)",.5)+Ln(cx0+c,cy0+i*gc,cx0+c+d,cy0+i*gc-d,"var(--mu)",.5);
 s+=`<path d="M${f1(cx0)} ${f1(cy0)}h${f1(gc)}v${f1(gc)}h${f1(-gc)}Z M${f1(cx0)} ${f1(cy0)}l${f1(gd)} ${f1(-gd)}h${f1(gc)}l${f1(-gd)} ${f1(gd)}Z" style="fill:var(--orange);fill-opacity:.9;stroke:none"/>`;
 /* values, all three at once */
 const vm=[L,L*L,L*L*L],un=["m","m²","m³"],uc=["cm","cm²","cm³"],pc=[n+(n==1?" piece":" pieces"),grp(n*n)+(n==1?" square":" squares"),grp(n*n*n)+(n==1?" cube":" cubes")];
 vm.forEach((x,i)=>{const X=50+100*i;
  s+=T(X,128,fx(x,i+1)+" "+un[i],{fs:12,mono:1,w:700,c:"var(--blue)"});
  s+=T(X,145,grp(Math.round(x*Math.pow(100,i+1)))+" "+uc[i],{fs:10,mono:1,c:"var(--tx)"});
  s+=T(X,162,pc[i],{fs:10,w:700,c:"var(--orange)"})});
 s+=T(150,184,"Orange: one 10 cm piece. Grey lines every 10 cm.",{fs:9.5,c:"var(--mu)"});
 const li=L*L*L*1000;
 return {svg:`<svg viewBox="0 0 300 192">${s}</svg>`,lab:{L:fx(L,1)+" m"},
  out:{li:grp(+li.toPrecision(3))+" L",kg:grp(+li.toPrecision(3))+" kg",f:"1000 L"}}}
DEMOS.units278={t:"Length, area, volume",
 hint:"One slider sets the side L of all three. The line holds 10 pieces of 10 cm per metre, the square 10 × 10 = 100, the cube 10 × 10 × 10 = 1000. So 1 m² = 10 000 cm² and 1 m³ = 1 000 000 cm³ = 1000 L. Double the side: twice the length, 4 times the area, 8 times the volume. A 10 cm cube holds 1 litre (about 1 kg of water).",
 ui:()=>slider("L","Side L",.1,2,.1,1),
 ro:()=>rof([["Volume in litres","li"],["Water to fill it","kg"],["1 m³ holds","f"]]),
 run:units278};

/* ---------- F9: a tap fills a barrel; the graph draws itself ---------- */
function rate278(v){const Q=+v.Q,end=Q*10,P=9,X=t=>146+t*14.4,Y=l=>174-l*.7,yE=Y(end),dy=end*.7,w=1.5+Q*.2;
 const kw=K119(`0%{transform:scaleY(0);opacity:1}75%{transform:scaleY(1);opacity:1}90%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}`),
  kl=K119(`0%{stroke-dashoffset:1;opacity:1}75%{stroke-dashoffset:0;opacity:1}90%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}`),
  kd=K119(`0%{transform:translate(-144px,${f1(dy)}px);opacity:1}75%{transform:translate(0px,0px);opacity:1}90%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:0}`),
  kk=K119(`0%{transform:translateY(${f1(dy)}px) scaleX(.287);opacity:1}75%{transform:translateY(0px) scaleX(1);opacity:1}90%{transform:translateY(0px) scaleX(1);opacity:1}100%{transform:translateY(0px) scaleX(1);opacity:0}`),
  ks=K119(`0%{opacity:1}74%{opacity:1}76%{opacity:0}100%{opacity:0}`),kf=K119(`to{stroke-dashoffset:-12}`),
  kt=K119(`0%{opacity:1}90%{opacity:1}97%{opacity:0}100%{opacity:0}`);
 let s=`<style>${[kw,kl,kd,kk,ks,kf,kt].map(k=>k.css).join("")}</style>`;
 /* live numbers */
 s+=T(6,10,"In the barrel",{a:"start",fs:10,c:"var(--mu)",w:700});
 s+=`<text x="76" y="10" text-anchor="start" class="m119" data-live278="v" data-p="${P}" data-v1="${end}" data-u="L" style="fill:var(--blue);font-size:11px;font-weight:700;${MONO}${kt.st(P)}">${fx(end,0)} L</text>`;
 s+=T(232,10,"Time",{a:"end",fs:10,c:"var(--mu)",w:700});
 s+=`<text x="294" y="10" text-anchor="end" class="m119" data-live278="t" data-p="${P}" data-t1="10" data-u="min" style="fill:var(--tx);font-size:11px;font-weight:700;${MONO}${kt.st(P)}">10.0 min</text>`;
 /* grid shared by barrel and graph: one litre scale */
 [100,200].forEach(l=>s+=Ln(88,Y(l),290,Y(l),"var(--line)",1));
 s+=Ln(146,34,146,174,"var(--mu)",1.2)+Ln(146,174,290,174,"var(--mu)",1.2);
 [5,10].forEach(t=>s+=Ln(X(t),174,X(t),178,"var(--mu)",1));
 /* barrel */
 s+=R(15,34,70,140,"fill:var(--s2);stroke:none");
 s+=`<path d="M15 ${f1(yE)}H85V174H15Z" class="m119" style="fill:var(--blue);fill-opacity:.55;stroke:none;${TO119(50,174)}${kw.st(P)}"/>`;
 /* stream from the tap (behind the barrel wall lines, over the water) */
 s+=`<g class="m119" style="${ks.st(P)}"><path d="M50 36V174" class="m119" stroke-dasharray="7 5" style="stroke:var(--blue);stroke-opacity:.85;stroke-width:${f1(w)};fill:none;${kf.st(.5)}"/></g>`;
 s+=`<path d="M14 34V174H86V34" style="fill:none;stroke:var(--mu);stroke-width:1.8;stroke-linejoin:round"/>`;
 /* tap */
 s+=`<g style="stroke:var(--mu);stroke-width:1.2">${R(0,20,56,8,"fill:var(--s3);stroke:var(--mu);stroke-width:1.2","")}${R(44,28,12,8,"fill:var(--s3);stroke:var(--mu);stroke-width:1.2")}${R(27,18,4,3,"fill:var(--mu);stroke:none")}${R(19,15,20,3,"fill:var(--mu);stroke:none",' rx="1.5"')}</g>`;
 /* level link, line drawing itself, moving dot */
 s+=`<path d="M88 ${f1(yE)}H${f1(X(10))}" class="m119" stroke-dasharray="3 3" style="stroke:var(--blue);stroke-width:1;fill:none;${TO119(88,yE)}${kk.st(P)}"/>`;
 s+=`<path d="M${X(0)} 174L${X(10)} ${f1(yE)}" pathLength="1" stroke-dasharray="1 1" class="m119" style="stroke:var(--blue);stroke-width:2.6;fill:none;stroke-linecap:round;${kl.st(P)}"/>`;
 s+=`<circle cx="${X(10)}" cy="${f1(yE)}" r="4.5" class="m119" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5;${kd.st(P)}"/>`;
 /* labels last, haloed: the level line passes behind them */
 s+=T(116,Y(200)-5,"200 L",{fs:9.5,mono:1,c:"var(--mu)",cls:"h52"})+T(116,Y(100)-5,"100 L",{fs:9.5,mono:1,c:"var(--mu)",cls:"h52"});
 s+=T(X(0),189,"0",{fs:9.5,mono:1,c:"var(--mu)"})+T(X(5),189,"5 min",{fs:9.5,mono:1,c:"var(--mu)"})+T(X(10)+4,189,"10 min",{a:"end",fs:9.5,mono:1,c:"var(--mu)"});
 setTimeout(live278,0);
 return {svg:`<svg viewBox="0 0 300 196">${s}</svg>`,lab:{Q:num2(Q)+" L/min"},
  out:{s:fx(Q/60,2)+" L/s",a:fx(end,0)+" L",f:(200/Q>=10?fx(200/Q,0):fx(200/Q,1))+" min"}}}
DEMOS.rate278={t:"A tap fills a barrel",
 hint:"A steady tap adds the same amount every minute, so the water and the graph rise in a straight line, and the barrel's level sits at the same height as the graph. Turn the tap up: the line gets steeper. Its steepness is the rate. 12 L/min is 0.2 L every second. Amount = rate × time holds only while the rate stays constant.",
 ui:()=>slider("Q","Tap flow",2,20,1,12),
 ro:()=>rof([["Every second","s"],["After 10 min","a"],["Fills 200 L in","f"]]),
 run:rate278};

/* ---------- F11: a walker and the distance–time graph; drag to read ---------- */
function graph278(v){const d0=+v.d0,sp=+v.v,t=+v.t,d=d0+sp*t,P=Math.min(1.6,Math.max(.4,1.6/Math.max(sp,.01)));
 const dX=q=>24+q*4.35,tX=q=>40+q*22,dY=q=>196-q*1.75,x=dX(d);
 const pace=sp==0?"standing still":sp<=1.5?"walking":sp<=3?"jogging":"running";
 let s="";
 /* street with posts every 10 m */
 s+=Ln(14,56,292,56,"var(--line)",2);
 for(let q=0;q<=60;q+=10)s+=Ln(dX(q),56,dX(q),61,"var(--mu)",1)+T(dX(q),71,q==60?"60 m":String(q),{fs:9,mono:1,c:"var(--mu)"});
 /* start flag at d0 (green, as the graph's start dot) */
 s+=`<path d="M${f1(dX(d0))} 57.5l-4.5 7h9Z" style="fill:var(--ok);stroke:none"/>`;
 /* walker */
 const legs=K119(`0%{transform:rotate(-24deg)}50%{transform:rotate(24deg)}100%{transform:rotate(-24deg)}`),legs2=K119(`0%{transform:rotate(24deg)}50%{transform:rotate(-24deg)}100%{transform:rotate(24deg)}`);
 const mv=sp>0,lg=(k,ox)=>`<path d="M${f1(x)} 42L${f1(x+ox*1.4)} 56"${mv?` class="m119"`:""} style="stroke:var(--tx);stroke-width:3.2;stroke-linecap:round;fill:none;${mv?TO119(x,42)+k.st(P,"ease-in-out"):""}"/>`;
 const arm=(k,ox)=>`<path d="M${f1(x)} 31L${f1(x+ox*1.3)} 41"${mv?` class="m119"`:""} style="stroke:var(--tx);stroke-width:2.6;stroke-linecap:round;fill:none;${mv?TO119(x,31)+k.st(P,"ease-in-out"):""}"/>`;
 s+=`<style>${legs.css}${legs2.css}</style>`;
 s+=lg(legs,mv?0:-3)+lg(legs2,mv?0:3)+`<path d="M${f1(x)} 29L${f1(x)} 43" style="stroke:var(--tx);stroke-width:3.6;stroke-linecap:round;fill:none"/>`+arm(legs2,mv?0:-3)+arm(legs,mv?0:3)+`<circle cx="${f1(x)}" cy="22.5" r="5.5" style="fill:var(--tx);stroke:none"/>`;
 const lx=Math.min(272,Math.max(28,x));s+=T(lx,11,fx(d,1)+" m",{fs:11,mono:1,w:700,c:"var(--orange)"});
 /* graph */
 [20,40,60].forEach(q=>s+=Ln(40,dY(q),262,dY(q),"var(--line)",1));
 s+=Ln(tX(5),91,tX(5),196,"var(--line)",1)+Ln(tX(10),91,tX(10),196,"var(--line)",1);
 s+=Ln(40,91,40,196,"var(--mu)",1.2)+Ln(40,196,262,196,"var(--mu)",1.2);
 [0,20,40].forEach(q=>s+=T(35,dY(q)+3.5,String(q),{a:"end",fs:9.5,mono:1,c:"var(--mu)"}));s+=T(35,dY(60)+3.5,"60 m",{a:"end",fs:9.5,mono:1,c:"var(--mu)"});
 s+=T(tX(0),208,"0",{fs:9.5,mono:1,c:"var(--mu)"})+T(tX(5),208,"5",{fs:9.5,mono:1,c:"var(--mu)"})+T(tX(10),208,"10 s",{fs:9.5,mono:1,c:"var(--mu)"});
 s+=Ln(tX(0),dY(d0),tX(10),dY(d0+sp*10),"var(--blue)",2.6);
 /* rise / run triangle over 2 s, forward unless near the end */
 const fw=t<=8,ta=fw?t:t-2,da=d0+sp*ta,tb=ta+2,db=da+2*sp;
 if(sp>0){s+=`<path d="M${f1(tX(ta))} ${f1(dY(da))}H${f1(tX(tb))}V${f1(dY(db))}" style="fill:none;stroke:var(--orange);stroke-width:1.6;stroke-linejoin:round"/>`;
  if(dY(da)-dY(db)>=13)s+=T(tX(tb)+5,(dY(da)+dY(db))/2+3.5,"+"+num2(2*sp)+" m",{a:"start",fs:9.5,mono:1,w:700,c:"var(--orange)"});
  if(dY(da)<=180)s+=T(tX(ta+1),dY(da)+12,"2 s",{fs:9.5,mono:1,w:700,c:"var(--orange)"})}
 else s+=T(tX(10),dY(d0)-7,"flat: standing still",{a:"end",fs:9.5,w:700,c:"var(--orange)"});
 /* reading: drop lines and the point */
 s+=Ln(tX(t),dY(d),tX(t),196,"var(--orange)",1,"3 3")+Ln(40,dY(d),tX(t),dY(d),"var(--orange)",1,"3 3");
 s+=`<circle cx="${f1(tX(0))}" cy="${f1(dY(d0))}" r="4" style="fill:var(--ok);stroke:var(--s1);stroke-width:1.5"/>`;
 s+=`<circle cx="${f1(tX(t))}" cy="${f1(dY(d))}" r="5.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`;
 /* drag strip over the plot: sets the time slider */
 s+=`<rect x="34" y="84" width="234" height="118" data-drag278="t" data-x0="${tX(0)}" data-x1="${tX(10)}" data-v0="0" data-v1="10" style="fill:transparent;stroke:none;cursor:ew-resize;touch-action:none"/>`;
 return {svg:`<svg viewBox="0 0 300 214">${s}</svg>`,lab:{d0:num2(d0)+" m",v:num2(sp)+" m/s",t:num2(t)+" s"},
  out:{s:num2(sp)+" m/s",k:pace,b:num2(d0)+" m",r:fx(d,1)+" m"}}}
DEMOS.graph278={t:"A walk and its graph",
 hint:"A walk along a street and its distance–time graph. The line starts at the distance you had at t = 0 (the green marker and dot). Its slope, rise ÷ run, is the speed: the orange triangle rises that many metres every 2 s. Drag along the graph to read a value off; the walker moves to match. Speed 0 makes the line flat: standing still. Walking is about 1.4 m/s.",
 ui:()=>slider("d0","Start distance",0,10,1,4)+slider("v","Speed (slope)",0,5,.5,2)+slider("t","Read at time",0,10,.5,5),
 ro:()=>rof([["Speed (slope)","s"],["Pace","k"],["At t = 0","b"],["Reading","r"]]),
 run:graph278};

/* drag on [data-drag278] sets that slider (the svg is redrawn on every input, so track on the document) */
let DR278=null;
const drSet278=e=>{try{const D=DR278,host=document.getElementById(D.p+"svg"),svg=host&&host.querySelector("svg"),M=svg&&svg.getScreenCTM();if(!M)return;
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(M.inverse()),k=Math.min(1,Math.max(0,(pt.x-D.x0)/(D.x1-D.x0))),inp=D.inp,st0=+inp.step||1;
 const val=Math.round((D.v0+k*(D.v1-D.v0))/st0)*st0,s=String(+val.toFixed(4));if(inp.value!==s){inp.value=s;inp.dispatchEvent(new Event("input",{bubbles:true}));
  }}catch(x){}};
document.addEventListener("pointerdown",e=>{try{const r=e.target&&e.target.closest&&e.target.closest("[data-drag278]");if(!r)return;const box=r.closest(".demo");if(!box)return;
 const p=box.dataset.p,inp=document.getElementById(p+r.dataset.drag278);if(!inp)return;
 DR278={p,inp,x0:+r.dataset.x0,x1:+r.dataset.x1,v0:+r.dataset.v0,v1:+r.dataset.v1};e.preventDefault();drSet278(e)}catch(x){}});
document.addEventListener("pointermove",e=>{if(DR278)drSet278(e)});
["pointerup","pointercancel"].forEach(k=>document.addEventListener(k,()=>{DR278=null}));
document.addEventListener("touchstart",e=>{try{if(e.target&&e.target.closest&&e.target.closest("[data-drag278]"))e.preventDefault()}catch(x){}},{passive:false});

/* ---------- audit: weight on a bathroom scale (basics-force-1) ---------- */
function weight278(v){const g=+v.g,m=+v.m,W=g*m,where=g>9?"Earth":g>3?"Mars":"Moon";let s="";
 /* sky and ground tint by place */
 const sky={Earth:"#3B8BFF",Mars:"#E07A3F",Moon:"#8D98A7"}[where];
 s+=R(0,0,300,150,`fill:${sky};fill-opacity:.10;stroke:none`,' rx="8"');
 s+=R(0,132,300,18,`fill:${sky};fill-opacity:.22;stroke:none`);
 s+=T(8,16,where+": g = "+g+" m/s²",{a:"start",fs:10,w:700,c:"var(--mu)"});
 /* person on the scale, size from mass (drawn the same height: the mass does not change with place) */
 const cx=92,sw=.6+m/100*.8;
 s+=`<g style="stroke:none"><circle cx="${cx}" cy="40" r="9" style="fill:var(--tx)"/>${R(cx-12*sw,51,24*sw,40,"fill:var(--tx);fill-opacity:.85;stroke:none",' rx="7"')}${R(cx-9,90,7,30,"fill:var(--tx);fill-opacity:.85;stroke:none",' rx="3"')}${R(cx+2,90,7,30,"fill:var(--tx);fill-opacity:.85;stroke:none",' rx="3"')}</g>`;
 /* bathroom scale with a dial: 0..1000 N around 270° */
 s+=R(cx-34,120,68,13,"fill:var(--s3);stroke:var(--mu);stroke-width:1.2",' rx="4"');
 const DX=220,DY=78,Rd=46,ang=q=>(-225+q/1000*270)*Math.PI/180;
 s+=`<circle cx="${DX}" cy="${DY}" r="${Rd}" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.4"/>`;
 for(let q=0;q<=1000;q+=100){const a=ang(q),maj=q%500==0;s+=Ln(DX+Math.cos(a)*(Rd-(maj?9:5)),DY+Math.sin(a)*(Rd-(maj?9:5)),DX+Math.cos(a)*(Rd-2),DY+Math.sin(a)*(Rd-2),"var(--mu)",maj?1.4:.8);
  if(maj)s+=T(DX+Math.cos(a)*(Rd-19),DY+Math.sin(a)*(Rd-19)+3.5,String(q),{fs:9,mono:1,c:"var(--mu)"})}
 const aw=ang(Math.min(W,1000)),kn=K119(`0%{transform:rotate(-6deg)}100%{transform:rotate(0deg)}`);
 s+=`<style>${kn.css}</style>`;
 s+=`<path d="M${DX} ${DY}L${f1(DX+Math.cos(aw)*(Rd-8))} ${f1(DY+Math.sin(aw)*(Rd-8))}" style="stroke:var(--orange);stroke-width:2.4;stroke-linecap:round;fill:none"/><circle cx="${DX}" cy="${DY}" r="3.5" style="fill:var(--orange);stroke:none"/>`;
 s+=T(DX,DY+30,"N",{fs:10,w:700,c:"var(--orange)"});
 s+=T(cx,146,Math.round(m)+" kg",{fs:11,mono:1,w:700,c:"var(--tx)"})+T(DX,146,grp(Math.round(W))+" N",{fs:12,mono:1,w:700,c:"var(--orange)"});
 return {svg:`<svg viewBox="0 0 300 152">${s}</svg>`,lab:{m:Math.round(m)+" kg"},out:{m:Math.round(m)+" kg",g:g+" m/s²",w:grp(Math.round(W))+" N"}}}
DEMOS.weight278={t:"Same mass, different weight",
 hint:"Weight is the pull of gravity on a mass: W = m g. Take the same person to Mars or the Moon: the mass stays the same, the scale reads less, because g is about 9.81 m/s² on Earth, 3.72 on Mars and 1.62 on the Moon. An apple (about 100 g) weighs about 1 N on Earth.",
 ui:()=>pickc("g","Where",[[9.81,"Earth"],[3.72,"Mars"],[1.62,"Moon"]],9.81)+slider("m","Mass",1,100,1,70),
 ro:()=>rof([["Mass","m"],["g","g"],["Weight","w"]]),
 run:weight278};

/* ---------- audit: heel and snowshoe in snow (basics-force-2) ---------- */
function press278(v){const F=+v.F,A=+v.A,p=F/A/1000;/* kPa, A in m² */let s="";
 /* snow block; dent depth grows with pressure (drawn, not to scale: soft snow, capped) */
 const sink=Math.min(44,p*.6),dep=sink,w=Math.max(16,Math.min(220,Math.sqrt(A)*300)),cx=150,top=74;
 s+=R(10,top,280,74,"fill:#DDE7F2;fill-opacity:.85;stroke:none",' rx="4"');
 s+=`<path d="M${f1(cx-w/2)} ${top}V${f1(top+dep)}H${f1(cx+w/2)}V${top}Z" style="fill:var(--s1);stroke:none"/>`;
 /* the foot (block of contact area w) and the force arrow */
 s+=R(cx-w/2,top+sink-16,w,16,"fill:var(--orange);fill-opacity:.9;stroke:none",' rx="3"');
 const ah=Math.min(40,10+F/1000*30);s+=`<path d="M${cx} ${f1(top+dep-18-ah)}V${f1(top+dep-22)}" style="stroke:var(--blue);stroke-width:3;fill:none"/><path d="M${cx-6} ${f1(top+dep-26)}L${cx} ${f1(top+dep-18)}L${cx+6} ${f1(top+dep-26)}Z" style="fill:var(--blue);stroke:none"/>`;
 s+=T(cx-10,Math.max(30,top+dep-20-ah/2),"F = "+Math.round(F)+" N",{a:"end",fs:10.5,mono:1,w:700,c:"var(--blue)"});
 s+=T(8,16,"Soft snow (dent not to scale)",{a:"start",fs:10,c:"var(--mu)",w:700});
 s+=T(cx,top+dep+16>142?142:top+dep+16,(A*1e4>=100?grp(Math.round(A*1e4)):fx(A*1e4,0))+" cm²",{fs:10,mono:1,w:700,c:"#2B3440"});
 /* inset: pressure against area for this force (p = F / A), the original plot's idea */
 const PX=q=>196+(q-.01)/.09*94,PY=q=>62-Math.min(q,100)/100*36;let pl="";for(let i=0;i<=40;i++){const q=.01+.09*i/40;pl+=(i?"L":"M")+f1(PX(q))+" "+f1(PY(F/q/1000))}
 s+=Ln(196,22,196,62,"var(--mu)",1)+Ln(196,62,290,62,"var(--mu)",1)+`<path d="${pl}" style="fill:none;stroke:var(--blue);stroke-width:1.8"/>`+`<circle cx="${f1(PX(A))}" cy="${f1(PY(p))}" r="3.5" style="fill:var(--orange);stroke:none"/>`;
 s+=T(191,30,"p",{a:"end",fs:9.5,c:"var(--mu)",w:700})+T(290,72,"area",{a:"end",fs:9.5,c:"var(--mu)",w:700});
 return {svg:`<svg viewBox="0 0 300 152">${s}</svg>`,lab:{F:Math.round(F)+" N",A:grp(Math.round(A*1e4))+" cm²"},out:{p:fx(p,p<10?1:0)+" kPa",pa:grp(Math.round(p*1000))+" Pa"}}}

DEMOS.press278={t:"Same force, smaller area",
 hint:"Pressure is force spread over area: p = F / A, for a force pressing evenly and at right angles. The same push on a small heel sinks into snow; spread over a snowshoe it barely dents it. 1 Pa = 1 N/m², so kPa (1000 Pa) is the handier unit here. The small plot is pressure against area for this force.",
 ui:()=>slider("F","Force",100,1000,50,600)+slider("A","Area",.01,.1,.005,.03),
 ro:()=>rof([["Pressure","p"],["Same, in Pa","pa"]]),
 run:press278};

/* ---------- audit: a caliper on a 10 mm pin, in spec or out (basics-how-4; same idea as ospec) ---------- */
function spec278(v){const m=+v.m,tol=+v.tol,off=m-10,ok=Math.abs(off)<=tol+1e-9,P=7;let s="";
 /* pin, width exaggerated 150× around 10 mm so 0.1 mm shows */
 const cx=150,pw=56+off*150,x0=cx-pw/2,x1=cx+pw/2;
 const kj=K119(`0%{transform:translateX(-14px)}25%{transform:translateX(0px)}88%{transform:translateX(0px)}100%{transform:translateX(-14px)}`),
  kj2=K119(`0%{transform:translateX(14px)}25%{transform:translateX(0px)}88%{transform:translateX(0px)}100%{transform:translateX(14px)}`);
 s+=`<style>${kj.css}${kj2.css}</style>`;
 s+=T(6,12,"Width drawn 150× around 10 mm",{a:"start",fs:10,c:"var(--mu)",w:700});
 /* caliper beam with its display */
 s+=R(40,22,220,10,"fill:var(--s3);stroke:var(--mu);stroke-width:1",' rx="2"');
 s+=R(118,18,64,18,"fill:var(--s1);stroke:var(--mu);stroke-width:1",' rx="3"')+T(150,31,fx(m,2)+" mm",{fs:11,mono:1,w:700,c:"var(--tx)"});
 s+=R(cx-pw/2+2,46,pw-4,40,"fill:#A9B4C2;stroke:none",' rx="3"')+R(cx-pw/2+2,46,pw-4,8,"fill:#C9D2DC;stroke:none",' rx="3"');
 s+=`<path d="M${f1(x0-10)} 32V86H${f1(x0)}V40H${f1(x0-4)}V32Z" class="m119" style="fill:var(--mu);stroke:none;${kj.st(P,"ease-in-out")}"/>`;
 s+=`<path d="M${f1(x1+10)} 32V86H${f1(x1)}V40H${f1(x1+4)}V32Z" class="m119" style="fill:var(--mu);stroke:none;${kj2.st(P,"ease-in-out")}"/>`;
 /* tolerance band: 9.5 to 10.5 mm */
 const X=q=>30+(q-9.5)*240,BY=112;
 s+=R(30,BY,240,10,"fill:var(--s2);stroke:none",' rx="2"')+R(X(10-tol),BY,X(10+tol)-X(10-tol),10,"fill:var(--ok);fill-opacity:.45;stroke:none");
 s+=Ln(X(10),BY-4,X(10),BY+14,"var(--fa)",1,"3 2");
 const mx=X(Math.max(9.5,Math.min(10.5,m)));s+=`<path d="M${f1(mx)} ${BY-1}l-5 -8h10Z" style="fill:var(--orange);stroke:none"/>`+Ln(mx,BY,mx,BY+10,"var(--orange)",2);
 s+=T(30,BY+24,"9.5",{a:"start",fs:9.5,mono:1,c:"var(--mu)"})+T(X(10),BY+24,"10.00",{fs:9.5,mono:1,c:"var(--mu)"})+T(270,BY+24,"10.5 mm",{a:"end",fs:9.5,mono:1,c:"var(--mu)"});
 /* verdict stamp */
 const c=ok?"var(--ok)":"var(--bad,#E5484D)",lab=ok?"IN SPEC":"OUT OF SPEC";
 s+=R(cx-48,146,96,20,`fill:${c};fill-opacity:.16;stroke:${c};stroke-width:1.4`,' rx="10"')+T(cx,160,lab,{fs:11,w:800,c});
 const mg=tol-Math.abs(off);
 return {svg:`<svg viewBox="0 0 300 172">${s}</svg>`,lab:{m:fx(m,2)+" mm",tol:"± "+fx(tol,2)+" mm"},
  out:{o:(off>=0?"+":"−")+fx(Math.abs(off),3)+" mm",v:Math.abs(mg)<.0005?"right on the limit":ok?"in spec":"out of spec",g:(mg<0?"−":"")+fx(Math.abs(mg),3)+" mm"}}}
DEMOS.spec278={t:"In spec or out of spec",
 hint:"A spec gives a target and a tolerance, the allowed wiggle either side: 10.00 ± 0.10 mm allows 9.90 to 10.10 mm. The caliper measures the pin; inside the green band is in spec, outside is out of spec, however close. The pin's width is drawn 150 times bigger around 10 mm so a tenth of a millimetre shows.",
 ui:()=>slider("m","Measured size",9.6,10.4,.01,10.08)+slider("tol","Tolerance ±",.02,.3,.01,.1),
 ro:()=>rof([["Off target by","o"],["Verdict","v"],["Margin","g"]]),
 run:spec278};
/* ---------- registry: Basics lessons use the new demos ---------- */
try{Object.assign(DEMO_OVR,{"basics-units-1":"units278","basics-units-3":"rate278","basics-units-4":"graph278","basics-force-1":"weight278","basics-force-2":"press278","basics-how-4":"spec278"})}catch(e){}
try{setTimeout(live278,0)}catch(e){}
try{const _du278=demoU;demoU=function(p){const r=_du278.apply(this,arguments);
 try{const box=document.querySelector(`.demo[data-p="${p}"]`);if(box&&box.dataset.id=="ph-ruler"){const s=document.getElementById(p+"svg");
  s&&s.querySelectorAll("text.rn278").forEach(t=>{t.removeAttribute("transform");delete t.dataset.t53x;delete t.dataset.t53y;t.setAttribute("x",t.dataset.x);t.setAttribute("y",t.dataset.y);t.setAttribute("text-anchor",t.dataset.a||"middle")})}
  if(box&&/^(rate278)$/.test(box.dataset.id))live278()}catch(e){}return r}}catch(e){}

/* ---------- F19: ruler numbers stay put, drawn last with a halo in the ruler's colour ---------- */
try{const D=DEMOS["ph-ruler"],_rr=D.run;D.run=function(){const r=_rr.apply(this,arguments);
 try{const top=[];r.svg=r.svg.replace(/<text ([^>]*)>([\d.]+)<\/text>/g,(m,a,n)=>{const x=(a.match(/(?:^| )x="([^"]+)"/)||[])[1],y=(a.match(/(?:^| )y="([^"]+)"/)||[])[1];
  const an=+y>=100&&+x<=24?"start":+y>=100&&+x>=276?"end":"middle";
  top.push(`<text ${a.replace(/text-anchor="[^"]*"/,`text-anchor="${an}"`).replace(' style="',` class="h52 rn278 ${+y<100?"rnt278":"rnz278"}" data-x="${x}" data-y="${y}" data-a="${an}" style="`)}>${n}</text>`);return ""});
  r.svg=r.svg.replace(/<\/svg>$/,top.join("")+"</svg>")}catch(e){}return r}}catch(e){}

try{document.head.insertAdjacentHTML("beforeend",`<style id="css278">
.demo svg text.rn278{paint-order:stroke;stroke-width:3.5px;stroke-linejoin:round}
.demo svg text.rnt278{stroke:var(--s2)}.demo svg text.rnz278{stroke:var(--s1)}
.pf247{position:relative}
.pf247 .pfu278{color:var(--orange)}
.pfk247 span.on{color:var(--orange)!important}
.pfm278{position:absolute;top:12px;right:12px;display:flex;gap:6px}
.pfm278 .pill{min-height:30px;padding:0 12px;font-size:13px}
.pfw278{display:flex;align-items:baseline;gap:6px;margin:4px 0 2px;font-size:14px;color:var(--tx);min-height:20px}
.pfw278 .pfg278{font-family:var(--mono,monospace);color:var(--orange);font-weight:700}
.pfr247 .pfw278 b{font:inherit;font-weight:700;font-size:15px;color:var(--tx)}.pfr247 b .pfu278{font-size:inherit;color:var(--orange)}.pfr247 .pfw278 span.pfg278{font-size:15px;color:var(--orange)}
.pfw278 i{font-style:normal;color:var(--mu);font-size:13px}
.zm278{padding:10px 12px}.zm278 svg{display:block;width:100%;height:auto}
@keyframes zf278{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.zm278 .z1{animation:zf278 .45s ease-out .35s both}.zm278 .z2{animation:zf278 .45s ease-out .8s both}
</style>`)}catch(e){}

/* ---------- F15 + F18: prefix slider, units orange, Length / Mass, a real thing of about that size ---------- */
/* Typical values (order of magnitude = the slider's power of ten, log10 rounded):
   length: E. coli ≈ 2 µm long; red blood cell ≈ 7.5 µm; human hair ≈ 70 µm (17–180); credit card thickness 0.76 mm and
   long side 85.6 mm (ISO/IEC 7810 ID-1); adult fingernail ≈ 1 cm; doorway ≈ 0.8–0.9 m; city bus ≈ 12 m; football
   pitch 105 m (FIFA/IFAB recommended); 1 km at 5 km/h = 12 min; Everest 8.85 km; Kármán line 100 km; Denver–Chicago
   ≈ 1480 km great-circle.
   mass (in g): 0.1 mm quartz grain: π/6·(0.1 mm)³·2.65 mg/mm³ = 1.4 µg; 0.2 mm grain: 11 µg; table-salt crystal
   (0.3 mm cube, 2.16 g/cm³): 58 µg; mosquito ≈ 2.5 mg; grain of rice ≈ 25 mg; 5 mm raindrop: π/6·125 mm³ = 65 mg;
   paperclip ≈ 0.5–1 g; AA alkaline cell ≈ 23 g; apple ≈ 150 g; 1 L of water ≈ 1 kg; bowling ball ≤ 7.26 kg;
   adult ≈ 70 kg; small car ≈ 1.2 t. */
const PFW278={L:{"-6":["a bacterium","about 2 µm long"],"-5":["a red blood cell","about 8 µm across"],"-4":["a human hair's width","about 70 µm"],
  "-3":["a credit card's thickness","0.76 mm"],"-2":["a fingernail's width","about 1 cm"],"-1":["a credit card's long side","8.6 cm"],
  "0":["a doorway's width","about 0.9 m"],"1":["a city bus","about 12 m long"],"2":["a football pitch","about 105 m"],
  "3":["a 12-minute walk","1 km"],"4":["Mount Everest's height","8.8 km"],"5":["where space begins","100 km up"],"6":["Denver to Chicago","about 1500 km"]},
 M:{"-6":["a grain of very fine sand","about 1.4 µg"],"-5":["a grain of fine sand","about 11 µg"],"-4":["a grain of table salt","about 60 µg"],
  "-3":["a mosquito","about 2.5 mg"],"-2":["a grain of rice","about 25 mg"],"-1":["a big raindrop","about 65 mg"],
  "0":["a paperclip","about 1 g"],"1":["an AA battery","about 23 g"],"2":["an apple","about 150 g"],
  "3":["a litre of water","1 kg"],"4":["a bowling ball","up to 7.3 kg"],"5":["a person","about 70 kg"],"6":["a small car","about 1.2 t"]}};
let PFM278="L";
const pfnum278=e=>{if(e>=0)return grp("1"+"0".repeat(e));return "0."+"0".repeat(-e-1)+"1"};
try{const _pf247=pf247;pf247=function(v){try{const e=Math.max(-6,Math.min(6,Math.round(+v))),row=PF247.find(r=>r[0]==e),u=PFM278=="M"?"g":"m",amt=pfnum278(e-row[2]),b=document.getElementById("pfv247"),x=document.getElementById("pfx247");
 if(b)b.innerHTML=`${amt} <span class="pfu278">${row[1]}${u}</span>`;
 const means=row[1]?PFX247[row[1]]:(u=="g"?"No prefix: the gram itself":PFX247[""]);
 if(x)x.textContent=`= ${pfnum278(e)} ${u}${e==6&&u=="g"?" (a tonne)":""}. ${means}.`;
 document.querySelectorAll(".pf247 .pfk247 span").forEach(s=>s.classList.toggle("on",s.dataset.p===row[1]));
 const w=document.querySelector(".pfw278"),it=PFW278[PFM278][String(e)];if(w&&it)w.innerHTML=`<span class="pfg278">≈</span><b>${it[0]}</b><i>${it[1]}</i>`}catch(x){return _pf247.apply(this,arguments)}}}catch(e){}
window.pfm278=function(m,btn){try{PFM278=m;const f=btn.closest(".pf247");f.querySelectorAll(".pfm278 .pill").forEach(b=>b.classList.toggle("on",b===btn));
 const i=f.querySelector("input[type=range]");if(i)i.setAttribute("aria-label",m=="M"?"A mass, from one millionth of a gram to a million grams":"A length, from one millionth of a metre to a million metres");
 const c=f.querySelector("figcaption");if(c)c.textContent=`Each step is × 10. A prefix is a shorter way to write the same ${m=="M"?"mass":"length"}.`;
 pf247(i?i.value:0)}catch(e){}};

/* ---------- F4: zoom figure, 1 m → 10 cm → 1 cm → 1 mm ---------- */
function zoom278(){const B0=60,B1=274,W=B1-B0,sg=W/10,rows=[[4,"1","m",2],[40,"10","cm",6],[76,"1","cm",4]];
 const tx=(x,y,s,o)=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" style="fill:${o.c||"var(--tx)"};font-size:${o.fs||12}px;font-weight:${o.w||600};${o.mono?MONO:""}">${s}</text>`;
 let s="";
 rows.forEach(([y,n,u,h],i)=>{let g="";
  if(i>0){const [py,,,ph]=rows[i-1],ax=B0+ph*sg;g+=`<path d="M${f1(ax)} ${py+14}L${f1(ax+sg)} ${py+14}L${B1} ${y}L${B0} ${y}Z" style="fill:var(--blue);fill-opacity:.08;stroke:none"/>`
   +`<path d="M${f1(ax)} ${py+14}L${B0} ${y}M${f1(ax+sg)} ${py+14}L${B1} ${y}" stroke-dasharray="3 3" style="stroke:var(--mu);stroke-width:1;fill:none"/>`}
  g+=`<rect x="${B0}" y="${y}" width="${W}" height="14" style="fill:var(--blue);fill-opacity:.16;stroke:var(--blue);stroke-width:1"/>`;
  g+=`<rect x="${f1(B0+h*sg)}" y="${y}" width="${f1(sg)}" height="14" style="fill:var(--orange);fill-opacity:.9;stroke:none"/>`;
  for(let k=1;k<10;k++)g+=`<path d="M${f1(B0+k*sg)} ${y}V${y+14}" style="stroke:var(--blue);stroke-width:.8;stroke-opacity:.7"/>`;
  g+=tx(4,y+11.5,`${n} <tspan style="fill:var(--orange)">${u}</tspan>`,{a:"start",fs:13,w:700,mono:1});
  s+=i?`<g class="m119 z${i}">${g}</g>`:g});
 s+=`<g class="m119 z2">${tx(f1(B0+4.5*sg),102,`1 <tspan style="fill:var(--orange)">mm</tspan>`,{fs:12,w:700,mono:1})}</g>`;
 s+=tx(167,117,"1 m = 100 cm = 1000 mm",{fs:12.5,w:700,mono:1});
 return `<figure class="fig fig17 zm278" aria-label="One metre split into 10 pieces of 10 cm; one of those into 10 pieces of 1 cm; one centimetre into 10 millimetres"><svg viewBox="0 0 280 121" role="img">${s}</svg></figure>`}

try{const _cs278=cardScreen;cardScreen=function(){const r=_cs278.apply(this,arguments);
 try{if(SS&&SS.l&&SS.l.id=="basics-units-1"&&!SS.qs){
  if(SS.ci==2){const f=document.querySelector(".pf247");if(f&&!f.querySelector(".pfm278")){
    f.insertAdjacentHTML("afterbegin",`<div class="pfm278 chipsel" role="group" aria-label="Quantity"><button type="button" class="pill${PFM278=="L"?" on":""}" onclick="pfm278('L',this)">Length</button><button type="button" class="pill${PFM278=="M"?" on":""}" onclick="pfm278('M',this)">Mass</button></div>`);
    const ri=f.querySelector("input[type=range]");if(ri){ri.setAttribute("data-discrete","");ri.step="1";try{if(typeof FINE266=="function")FINE266(ri)}catch(e){}}
    const x=f.querySelector("#pfx247");if(x)x.insertAdjacentHTML("afterend",`<div class="pfw278" aria-live="polite"></div>`);
    const b=f.querySelector(".pfm278 .pill.on");pfm278(PFM278,b)}}
  if(SS.ci==3&&!document.querySelector(".zm278")){const box=document.querySelector(".lesson .cardbox");if(box)box.insertAdjacentHTML("beforebegin",zoom278())}}}catch(e){}return r}}catch(e){}
})();
