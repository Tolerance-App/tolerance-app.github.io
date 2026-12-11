/* ===== v121 (2026-11-28): flag fixes: questions show what they ask about, quit goes back, Mach cone and temperature, aircraft redrawn, window pipe, drag sum bar =====
   Seth's open flags (b120), the bug and small-fix batch. Also fixed in place in v119.js (its own pictures, one day old):
   tensile bar no longer blinks out at the end of each loop ("This demo flashes? It shouldn't"), the press brake sheet
   starts flat on the die shoulders and is pressed down into the V ("Shouldn't the sheet start at the top?"), and the
   PWM LED runs 100× slower at 100 Hz, one blink a second ("100x slower might be cooler"; kept under 3 flashes/s).
   1. Reveal cards: a Guess no longer folds away the pieces before it when the whole card fits on the screen.
      Seth (calc3-geometry-1 card 4): "If it's asking a question why is it hiding the variables". The fold (v98) stays
      only for cards that would not fit; then the bar "The card so far" still opens them.
   2. Questions and cards taller than the phone: the figure shrinks (down to 110 px) until the screen fits.
      Seth (mech3#0): "I don't like how you have to scroll to see the whole question ... any other cards".
   3. Quit goes back to where the lesson was opened from (Lab model, Lab, Learn section, guide, Explore, Settings,
      Practice) instead of always Learn. Seth: "If you go from the lab to the lesson and quit it takes you to the learn
      page ... All of them should take you to where you were."
   4. Mach cone (aero-aerodynamics-5): the slider is flight speed now, so colder air (slower sound) raises the Mach
      number and narrows the cone. Seth: "Shouldn't the air temp change the Mach cone?" Default 600 m/s at 217 K is
      Mach 2.03, the same picture as before.
   5. aero1 card 0: the airliner is drawn with smooth curves, the cockpit glass is dark, thrust has its label, and
      faint air streaks drift past. Seth: "Thrust doesn't have a name", "why is the cockpit blue ... draw curves that
      look smoother".
   6. mech3 card 1 (shoulder vs fillet): the orange circles that hid the corners are gone; the corner and the fillet
      arc are traced in orange instead. Seth: "The orange circles cover up the corners".
   7. Window demo (cs-networking-3): a pipe picture above the plot. Its length is the round trip, its width the link
      rate, and the packets in flight fill W out of the R·RTT it holds, so raising R visibly empties the pipe.
      Seth: "Link rate doesn't change anything? Maybe a visual?" (At the default 64 kB window throughput is window-
      limited at 5.1 Mb/s, so R never shows in the number until W reaches R·RTT.)
   8. Drag polar (aero-aerodynamics-4): a small stacked bar under the plot, parasite + induced = total at the chosen
      speed. Seth: "a bar graph just below super small to show the sum of the two is equal to the other".
   9. Picture registry PIC121 (used by later builds): DEMOS[key].run is wrapped once and looks up PIC121[key] on each
      call, so a later build can replace a picture by reassigning the entry. Entry returns
      {g,h,css,over} (above the plot, like stack119), {below:g,h,css} (under it), or {full:svg-open-tag,g,css}. */
try{FB.ver="b121"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Quitting a lesson takes you back to where you opened it, like the Lab.","Questions and cards with a picture fit on one phone screen, and a Guess keeps the numbers it asks about in view.","The Mach cone now responds to air temperature, and the four forces picture is redrawn."]})}catch(e){}

/* ---------- 9. picture registry ---------- */
var PIC121={},LD121=["cs-networking-3","aero-aerodynamics-4","aero-aerodynamics-5"];
function below121(svg,g,h,css){const m=String(svg).match(/^<svg viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);if(!m)return svg;
 return `<svg viewBox="0 0 ${m[1]} ${+m[2]+h}">${css?`<style>${css}</style>`:""}${m[3]}<g stroke="none" transform="translate(0 ${m[2]})">${g}</g></svg>`}
function inst121(){
 LD121.forEach(id=>{try{const l=LS.find(x=>x.id==id);if(l)lessonDemo(l)}catch(e){}});
 Object.keys(PIC121).forEach(k=>{try{const D=DEMOS[k];if(!D||D.run.p121)return;const run=D.run;
  const w=function(v){const r=run.apply(this,arguments);try{const pic=PIC121[k];const o=r&&r.svg&&pic&&pic(v,r);
   if(o)r.svg=o.full?`${o.full}<style>${o.css||""}</style><g stroke="none">${o.g}</g></svg>`:o.below!=null?below121(r.svg,o.below,o.h,o.css):stack119(o.g,o.h,r.svg,o.css,o.over)}catch(e){}return r};
  w.p121=1;D.run=w}catch(e){}})}
try{const _bu121=build;build=function(){const r=_bu121.apply(this,arguments);try{inst121()}catch(e){}return r}}catch(e){}

/* ---------- 1. a Guess folds earlier pieces only when the card would not fit ---------- */
try{const _u121=upd98;upd98=function(){const R=RV98;if(R&&R.p121){R.peek=false;R.p121=false}
 const r=_u121.apply(this,arguments);
 try{if(!R||!document.body.contains(R.box)||R.peek)return r;const fb=R.box.querySelector(".fold98");if(!fb||fb.hidden)return r;
  const fr=R.fresh;R.peek=true;R.p121=true;R.fresh=false;_u121.apply(this,arguments);
  const foot=document.querySelector(".foot"),fh=foot?foot.getBoundingClientRect().height:96;
  if(R.box.getBoundingClientRect().bottom+window.scrollY+60>innerHeight-fh){R.peek=false;R.p121=false;_u121.apply(this,arguments)}
  else{const b=R.box.querySelector(".fold98");if(b)b.hidden=true}
  R.fresh=fr}catch(e){}return r}}catch(e){}

/* ---------- 2. figures shrink so the screen fits ---------- */
function fit121(){try{const f=document.querySelector(".fig17 svg");if(!f)return;f.style.maxHeight="";
 const over=document.documentElement.scrollHeight-innerHeight;if(over>2){const h=f.getBoundingClientRect().height;f.style.maxHeight=Math.max(110,Math.floor(h-over-4))+"px"}}catch(e){}}
const fitL121=()=>{try{requestAnimationFrame(()=>requestAnimationFrame(fit121))}catch(e){}};

/* ---------- 3. quit returns to where the lesson was opened ---------- */
var RET121=null,LAB121=null,GU121=null,Q121=0;
try{const _lo121=labOpen;labOpen=function(id){LAB121=id;return _lo121.apply(this,arguments)}}catch(e){}
try{const _gu121=guide;guide=function(ui){GU121=ui;return _gu121.apply(this,arguments)}}catch(e){}
function mark121(){try{if(view!="lesson"&&view!="result")RET121={v:view,lab:LAB121,gu:GU121,y:window.scrollY}}catch(e){}}
try{const _cs121=cardScreen;cardScreen=function(){mark121();const r=_cs121.apply(this,arguments);fitL121();return r}}catch(e){}
try{const _sq121=showQ;showQ=function(){mark121();const r=_sq121.apply(this,arguments);fitL121();return r}}catch(e){}
try{const _q121=quit;quit=function(){Q121=SS?Date.now():0;return _q121.apply(this,arguments)}}catch(e){}
try{const _ho121=home;home=function(){const q=Q121,R=RET121;Q121=0;const r=_ho121.apply(this,arguments);
 try{if(q&&!SS&&R&&Date.now()-q<6e5){RET121=null;const go={lab:()=>lab(),labdemo:()=>R.lab?labOpen(R.lab):lab(),explore:()=>explore(),settings:()=>settings(),
   practice:()=>practice(),sections:()=>sections(),guide:()=>R.gu!=null&&UNITS[R.gu]?guide(R.gu):0}[R.v];
  if(go&&view!="welcome"){go();if(R.v!="labdemo")requestAnimationFrame(()=>window.scrollTo(0,R.y||0))}}}catch(e){}return r}}catch(e){}

/* ---------- 4. Mach cone: flight speed slider, temperature sets the Mach number ---------- */
try{const D=DEMOS.mach32,run=D.run;
 D.hint="Each circle is a sound wave sent out earlier; it spreads at the speed of sound a = √(γRT) while the aircraft moves on at V. Above Mach 1 the aircraft outruns its waves and they pile up on a cone of half-angle μ = asin(1/M). Hold the speed and cool the air: sound slows, M = V/a rises and the cone narrows.";
 D.ui=()=>slider("V","Flight speed V (m/s)",200,1200,10,600)+slider("T","Air temperature (K)",210,300,1,217);
 D.ro=()=>rof([["Speed of sound a","a"],["Mach number M = V/a","d"],["Cone half-angle μ","c"]]);
 D.run=function(v){const a=Math.sqrt(1.4*287*v.T),M=v.V/a,r=run.call(this,{...v,M});r.lab={V:v.V+" m/s",T:v.T+" K"};r.out=r.out||{};r.out.d=M.toFixed(2);return r}}catch(e){}

/* ---------- 5. aero1 card 0: airliner with smooth curves ---------- */
function plane121(){const fus=G119([[0,"color-mix(in srgb,var(--tx) 30%,var(--s2))"],[.55,"color-mix(in srgb,var(--tx) 14%,var(--s2))"],[1,"var(--s2)"]],0,0,0,1),
 wing=G119([[0,"color-mix(in srgb,var(--tx) 40%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 18%,var(--s2))"]],0,0,0,1),
 K=K119("from{stroke-dashoffset:0}to{stroke-dashoffset:120}"),sk="var(--fa)";
 const streak=(y,x0,x1,d)=>`<path class="m119" d="M${x1} ${y}H${x0}" stroke="var(--mu)" stroke-width="1" stroke-dasharray="18 102" opacity=".45" fill="none" style="${K.st(6,"linear")};animation-delay:${d}s"/>`;
 let g=`<defs>${fus.def}${wing.def}</defs><style>${K.css}</style>`;
 g+=streak(44,14,150,-1)+streak(58,190,312,-4)+streak(146,206,312,-2.5)+streak(156,14,120,-5);
 /* tail fin, tailplane, fuselage, wing (edge on), windows, cockpit glass */
 g+=`<path d="M70 93L57 60C56 57 57.5 55.5 60.5 55.5L69 55.5C72 55.5 74 57 76 60L101 89Z" fill="url(#${fus.id})" stroke="${sk}" stroke-width="1"/>`;
 g+=`<path d="M64 96C82 99 108 107 116 107L232 107C250 107 264 104 273 98.5C265 92.5 251 88 233 88L104 89C88 89.5 74 92 64 96Z" fill="url(#${fus.id})" stroke="${sk}" stroke-width="1"/>`;
 g+=`<path d="M56 95.5C64 92.5 84 92.5 94 95C84 97.5 64 98 56 95.5Z" fill="url(#${wing.id})" stroke="${sk}" stroke-width=".8"/>`;
 g+=`<path d="M197 101C197 97.5 189 96 177 96C161 96 141 99 125 102.5C141 104 166 105 182 105C192 105 197 103.5 197 101Z" fill="url(#${wing.id})" stroke="${sk}" stroke-width=".8"/>`;
 for(let x=118;x<=230;x+=9)g+=`<circle cx="${x}" cy="94.5" r="1.5" fill="color-mix(in srgb,var(--tx) 45%,var(--s1))"/>`;
 g+=`<path d="M249 92.5C255 90.5 262 91.5 267 95.5L252 95.5C250 95.5 249 94 249 92.5Z" fill="color-mix(in srgb,var(--tx) 22%,var(--bg))" stroke="${sk}" stroke-width=".8"/><path d="M253 92.6C257 92 261 92.8 263.5 94.4" stroke="var(--tx)" stroke-width=".8" opacity=".5" fill="none"/>`;
 /* four forces through the centre of gravity, thrust from the nose line, drag from the tail */
 g+=H85.a(162,92,162,16,"var(--ok)",2.4)+H85.t(169,24,"lift","start","var(--ok)",11.5);
 g+=H85.a(162,104,162,184,"var(--bad)",2.4)+H85.t(169,182,"weight","start","var(--bad)",11.5);
 g+=H85.a(275,98.5,314,98.5,"var(--blue)",2.4)+H85.t(296,88,"thrust","middle","var(--blue)",11.5);
 g+=H85.a(60,104,12,104,"var(--orange)",2.4)+H85.t(36,120,"drag","middle","var(--orange)",11.5);
 return `<svg viewBox="0 0 320 196"><g stroke="none">${g}</g></svg>`}
try{const f=LFIG17.aero1;if(f){f._svg=plane121()}}catch(e){}

/* ---------- 6. mech3 card 1: trace the corner and the fillet instead of circling them ---------- */
try{const arc=[];for(let i=0;i<=12;i++){const t=Math.PI/2*i/12,r=.4;arc.push([5+r-r*Math.cos(t),3.1-r*Math.sin(t)])}
 const c=LFIG84.mech3&&LFIG84.mech3[1];if(c){c._svg=null;c.spec={view:[0,10,0,8],eq:true,axes:false,h:220,layers:[
  ...shaft117(5.8,0),{t:"poly",pts:[[5,7.0],[5,6.6],[5.45,6.6]],close:false,c:"orange",w:3.2},Ln(5.08,6.52,5.32,6.2,"bad",2),
  Tx(5.6,7.1,"sharp: Kt ≈ 2.6"),
  ...shaft117(1.9,.4),{t:"poly",pts:arc,close:false,c:"orange",w:3.2},
  Tx(5.6,3.2,"fillet r: Kt ≈ 1.3")]}}}catch(e){}

/* ---------- 7. window: the pipe ---------- */
PIC121.window=function(v){const R=+v.R,RTT=+v.RTT,W=+v.W,bdp=R*RTT/8,f=Math.min(1,W/bdp),thr=Math.min(R,8*W/RTT);
 const x0=40,x1=260,L=x1-x0,cy=44,hh=5+11*Math.log10(Math.max(1,R))/3,clip="c121_"+(++N119);
 const blk=Math.max(5,Math.min(12,hh*1.1)),gap=3,step=blk+gap;
 let blocks="";const train=f*L;for(let x=0;x<train-.5;x+=step)blocks+=`<rect x="${(x0+train-x-blk).toFixed(1)}" y="${(cy-hh+2).toFixed(1)}" width="${Math.min(blk,train-x).toFixed(1)}" height="${(2*hh-4).toFixed(1)}" rx="2" fill="var(--blue)" opacity=".85"/>`;
 const K=f>=.999?K119(`from{transform:translateX(${-step}px)}to{transform:translateX(0)}`):K119(`from{transform:translateX(${-train}px)}to{transform:translateX(${L}px)}`);
 let g=`<defs><clipPath id="${clip}"><rect x="${x0}" y="${cy-hh}" width="${L}" height="${2*hh}" rx="${Math.min(hh,8)}"/></clipPath></defs>`;
 g+=`<rect x="${x0}" y="${(cy-hh).toFixed(1)}" width="${L}" height="${(2*hh).toFixed(1)}" rx="${Math.min(hh,8)}" fill="var(--s2)" stroke="var(--fa)" stroke-width="1"/>`;
 g+=`<g clip-path="url(#${clip})"><g class="m119" style="${K.st(f>=.999?.6:4,"linear")}">${f>=.999?`<g transform="translate(${-L} 0)">${blocks}</g>`+blocks:blocks}</g></g>`;
 g+=`<rect x="3" y="${cy-14}" width="34" height="28" rx="4" fill="var(--s3)" stroke="var(--fa)" stroke-width="1"/><rect x="263" y="${cy-14}" width="34" height="28" rx="4" fill="var(--s3)" stroke="var(--fa)" stroke-width="1"/>`;
 g+=H85.t(20,cy+28,"sender","middle","var(--mu)",9.5)+H85.t(280,cy+28,"receiver","middle","var(--mu)",9.5);
 g+=H85.t(150,12,`pipe holds R·RTT = ${f119(bdp,bdp<10?2:0)} kB · window ${W} kB`,"middle","var(--mu)",10);
 g+=H85.t(150,cy+28,f<.999?`window-limited: pipe ${Math.round(f*100)}% full`:"link-limited: pipe full","middle",f<.999?"var(--orange)":"var(--ok)",10.5);
 g+=H85.t(150,cy+42,`${f119(thr,thr<10?2:1)} of ${R} Mb/s used`,"middle","var(--mu)",9.5);
 return {g,h:96,css:K.css}};

/* ---------- 8. polar: parasite + induced = total ---------- */
PIC121.polar=function(v){const cd0=+v.cd0,k=+v.k,V=+v.V,P=V2=>5*V2*cd0,I=V2=>k*16e6/(5*V2),T=V2=>P(V2)+I(V2);
 const p=P(V*V),i=I(V*V),t=p+i,x0=50,Wd=230,y=16,h=12,tmin=8000*Math.sqrt(cd0*k),sc=Math.min(Wd/(2.5*tmin),Wd/Math.max(t,1)); /* scale: the minimum drag fills 40%; past 2.5× the bar is squeezed to fit */
 let g=H85.t(x0-6,y+9.5,"total","end","var(--blue)",10);
 g+=`<rect x="${x0}" y="${y}" width="${(p*sc).toFixed(1)}" height="${h}" rx="2" fill="var(--orange)" opacity=".85"/><rect x="${(x0+p*sc).toFixed(1)}" y="${y}" width="${(i*sc).toFixed(1)}" height="${h}" rx="2" fill="var(--ok)" opacity=".85"/>`;
 g+=`<path d="M${x0} ${y-3}V${y+h+3}M${(x0+t*sc).toFixed(1)} ${y-3}V${y+h+3}" stroke="var(--blue)" stroke-width="1.6" fill="none"/>`;
 g+=H85.t(x0,y+h+14,`parasite ${f119(p,0)} N`,"start","var(--orange)",10)+H85.t(x0+Wd,y+h+14,`induced ${f119(i,0)} N`,"end","var(--ok)",10)+H85.t(x0+Wd/2,y+h+28,`sum = total ${f119(t,0)} N`,"middle","var(--blue)",10);
 return {below:g,h:62}};

inst121();
try{[
 {b:"b121",k:"fold121",t:"Guess keeps the numbers",c:"Vectors card 4: the Predict question now shows 'walk 3 east, then 4 north' above it instead of folding it away (folds only if the card is too tall).",go:["lesson","calc3-geometry-1"]},
 {b:"b121",k:"fit121",t:"Question fits one screen",c:"Joints Q1: the bolted-joint picture shrinks so the question and all four answers fit without scrolling. Same for any tall card or question.",go:["q","mech3",0]},
 {b:"b121",k:"quit121",t:"Quit goes back",c:"Open a lesson from a Lab model, then × and Quit: you land back on that model, not Learn.",go:["lab","gdt-datums-1"]},
 {b:"b121",k:"mach121",t:"Mach cone and temperature",c:"Slider is flight speed now: hold it and cool the air, the Mach number rises and the cone narrows.",go:["lab","aero-aerodynamics-5"]},
 {b:"b121",k:"plane121",t:"Four forces airliner",c:"Card 1 picture: smooth airliner, dark cockpit glass, thrust labelled, faint air streaks.",go:["lesson","aero1"]},
 {b:"b121",k:"kt121",t:"Shoulder and fillet traced",c:"Joints card 2: no orange circles; the sharp corner and the fillet arc are traced in orange.",go:["lesson","mech3"]},
 {b:"b121",k:"win121",t:"Window pipe",c:"Window demo: raise the link rate and the pipe gets wider and emptier (window-limited); raise W until it fills.",go:["lab","cs-networking-3"]},
 {b:"b121",k:"pol121",t:"Drag sum bar",c:"Drag polar: bar under the plot, parasite + induced = total at the chosen speed.",go:["lab","aero-aerodynamics-4"]},
 {b:"b121",k:"fx121",t:"Bar, brake, PWM fixes",c:"Tensile bar no longer blinks; press brake sheet starts on the die and is pressed in; PWM LED 100× slower (1 blink/s).",go:["lab","mfg-sheet-3"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
