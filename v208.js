/* ===== v208 (2026-12-06): Batteries and power, the new first unit of Electrical =====
   docs/FIRST_UNITS_PLAN.md → chunk 1. With the pick-3 model, unit 1 of each picked course is the free one, and the old
   opener (elec1, two cards) was weak.
   1. Four new lessons, new ids elec-power-1 … 4, section Power → branch "Batteries and power". A build wrapper moves
      them ahead of the first Electrical lesson (b180 pattern). Existing lessons, ids and question keys are untouched.
   2. Four demos: power208v discharge curve, power208c load and C-rate, power208p series/parallel pack,
      power208r linear vs buck heat.
   3. EQB.power: the unit's equations for the calculator and Field calc.
   Numbers re-derived in comments next to each card and question. */
try{FB.ver="b208"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Electrical starts with a new Batteries and power unit: volts and watt-hours, runtime, series and parallel packs, then fuses and regulators."]})}catch(e){}

/* ---------- demo 1: discharge curve (illustrative shape, 3 Ah cell, 30 mOhm) ----------
   V(s) = 4.2 - 0.35(1 - e^(-s/8)) - 0.003 s - 0.55 e^((s-100)/6) - 0.03 I,  s = % of charge used.
   s=0: 4.197 (I=0); s=50: 3.700; s=100: 3.000. */
try{
const CUR208="4.2-0.35*(1-exp(-x/8))-0.003*x-0.55*exp((x-100)/6)-0.03*I",AT208=CUR208.replace(/\bx\b/g,"s");
reg17("power208v",{title:"One cell, full to empty",hint:"An illustrative 3 Ah lithium-ion cell. The voltage drops quickly at first, stays nearly flat through the middle, then falls off a knee near empty. Drawing current pulls the reading down by I × R (R = 30 mΩ here). Real curves differ by cell, temperature and age.",
 sliders:[sl17("s","Charge used",0,100,1,40,"%"),sl17("I","Load current",0,10,.5,0,"A")],view:[0,100,2.5,4.3],xl:"used (%)",yl:"volts",
 layers:[{t:"hline",y:3,c:"fa",w:1,dash:"4 3"},{t:"text",x:6,y:2.88,s:"empty 3.0 V"},{t:"fn",f:CUR208},{t:"vline",x:"s",c:"fa",w:1,dash:true},{t:"pt",x:"s",y:AT208,c:"orange"}],
 readouts:[ro17("Cell voltage",AT208,"V"),ro17("Used","3*s/100","Ah"),ro17("Left","3*(1-s/100)","Ah")]});
}catch(e){}

const TX208=(x,y,s,a="middle",c="var(--mu)",w=600,fs=10)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" style="fill:${c};font-size:${fs}px;font-weight:${w}">${s}</text>`;
const RC208=(x,y,w,h,fill,stroke="none",rx=3)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;

/* ---------- demo 2: load, runtime and heat (3 Ah, 30 mOhm) ----------
   I=3: 60 min, 1C, 0.27 W;  I=15: 12 min, 5C, 6.75 W */
try{DEMOS.power208c={t:"Load, runtime and heat",
 hint:"A 3 Ah cell with 30 mΩ inside, at constant current. Runtime = capacity ÷ current; heat made inside the cell = I²R, so triple the current gives nine times the heat. Not drawn: at high current a real cell also reaches its cut-off sooner, so you get less than this.",
 ui:()=>slider("I","Load current (A)",.5,15,.5,3),
 ro:()=>rof([["Runtime","t"],["C-rate","c"],["Heat in cell","p"]]),
 run(v){const I=v.I,t=180/I,C=I/3,P=I*I*.03,hot=Math.min(100,P/6.75*100);
  const col=`color-mix(in srgb,var(--orange) ${Math.round(hot)}%,var(--blue))`;
  let g=`<g stroke="none">`+RC208(34,50,58,100,`color-mix(in srgb,${col} 45%,var(--s2))`,"none",8)+RC208(53,41,20,9,"var(--mu)")+`</g>`+
   `<rect x="34" y="50" width="58" height="100" rx="8" fill="none" stroke="${col}" stroke-width="2"/>`+TX208(63,105,"3 Ah","middle","var(--tx)",700,13)+TX208(63,170,"cell","middle");
  const bar=(y,label,val,frac,c)=>`<g stroke="none">`+RC208(118,y,166,14,"var(--s2)")+RC208(118,y,Math.max(2,166*Math.min(1,frac)),14,c)+`</g>`+TX208(118,y-7,label,"start")+TX208(284,y-7,val,"end","var(--tx)",700,11);
  g+=bar(68,"Runtime (bar full = 2 h)",t>=60?sig(t/60,3)+" h":sig(t,3)+" min",t/120,"var(--blue)")+bar(128,"Heat (bar full = 6.75 W)",sig(P,3)+" W",P/6.75,"var(--orange)")+TX208(201,168,"current "+sig(I,3)+" A = "+sig(C,3)+" C","middle","var(--mu)",500,10);
  return {svg:`<svg viewBox="0 0 300 184">${g}</svg>`,lab:{I:sig(I,3)+" A"},out:{t:t>=60?sig(t/60,3)+" h":sig(t,3)+" min",c:sig(C,3)+" C",p:sig(P,3)+" W"}}}}}catch(e){}

/* ---------- demo 3: build a pack (3.6 V, 3 Ah, 10.8 Wh cells) ----------
   4S2P: 14.4 V, 6 Ah, 86.4 Wh, 8 cells */
try{DEMOS.power208p={t:"Build a pack",
 hint:"Each cell is 3.6 V nominal and 3 Ah (10.8 Wh). Cells in series (a row) add volts; rows in parallel add amp-hours. Energy is just the cell count × 10.8 Wh. Assumes identical cells at the same charge.",
 ui:()=>slider("S","Cells in series (S)",1,6,1,4)+slider("P","Rows in parallel (P)",1,4,1,2),
 ro:()=>rof([["Voltage","v"],["Capacity","a"],["Energy","w"]]),
 run(v){const S=Math.round(v.S),P=Math.round(v.P),cw=30,gap=11,rh=34,w=S*cw+(S-1)*gap,x0=(300-w)/2,y0=26+(4-P)*rh/2;
  let wires="",cells="";const xl=x0-16,xr=x0+w+16;
  for(let r=0;r<P;r++){const y=y0+r*rh+11;
   wires+=`<path d="M${xl} ${y}H${x0}M${x0+w+4} ${y}H${xr}" stroke="var(--mu)" stroke-width="1.6" fill="none"/>`;
   for(let c=0;c<S;c++){const x=x0+c*(cw+gap);
    if(c<S-1)wires+=`<path d="M${x+cw+4} ${y}H${x+cw+gap}" stroke="var(--mu)" stroke-width="1.6" fill="none"/>`;
    cells+=`<g stroke="none">`+RC208(x,y-11,cw,22,"color-mix(in srgb,var(--blue) 30%,var(--s2))","none",4)+RC208(x+cw,y-4,4,8,"var(--blue)","none",1)+`</g>`+TX208(x+cw/2,y+4,"3.6","middle","var(--tx)",700,10)}}
  if(P>1)for(let c=0;c<S-1;c++){const x=x0+c*(cw+gap)+cw+4+(gap-4)/2;wires+=`<path d="M${x} ${y0+11}V${y0+(P-1)*rh+11}" stroke="var(--mu)" stroke-width="1.6" fill="none"/>`}
  if(P>1)wires+=`<path d="M${xl} ${y0+11}V${y0+(P-1)*rh+11}M${xr} ${y0+11}V${y0+(P-1)*rh+11}" stroke="var(--mu)" stroke-width="1.6" fill="none"/>`;
  const V=S*3.6,Ah=P*3,Wh=S*P*10.8;
  let g=wires+cells+TX208(xl-6,y0+(P-1)*rh/2+16,"−","end","var(--tx)",700,15)+TX208(xr+6,y0+(P-1)*rh/2+16,"+","start","var(--tx)",700,15)+
   TX208(150,176,S+"S"+P+"P · "+S*P+" cells","middle","var(--tx)",700,12);
  return {svg:`<svg viewBox="0 0 300 188">${g}</svg>`,lab:{S:S+" S",P:P+" P"},out:{v:sig(V,3)+" V",a:sig(Ah,3)+" Ah",w:sig(Wh,3)+" Wh"}}}}}catch(e){}

/* ---------- demo 4: linear vs buck heat, 5 V out, buck 90 % ----------
   12 V in, 1 A: linear (12-5)*1 = 7 W; buck 5*1/0.9 - 5 = 0.556 W */
try{reg17("power208r",{title:"Linear or buck?",hint:"Both make 5 V from a higher input. The linear regulator burns the extra voltage: heat = (Vin − 5) × I. The buck converter switches instead; at 90 % efficiency (typical parts run about 85–95 %) its heat is 5 × I × (1/0.9 − 1). Quiescent current ignored.",
 sliders:[sl17("Vin","Input voltage",7,24,.5,12,"V"),sl17("I","Load current",.1,3,.1,1,"A")],view:[0,3,0,"(Vin-5)*3"],xl:"load (A)",yl:"heat (W)",
 layers:[{t:"fn",f:"(Vin-5)*x",c:"orange"},{t:"fn",f:"5*x*(1/0.9-1)"},{t:"vline",x:"I",c:"fa",w:1,dash:true},{t:"pt",x:"I",y:"(Vin-5)*I",c:"orange"},{t:"pt",x:"I",y:"5*I*(1/0.9-1)",c:"blue"},
  {t:"text",x:2.2,y:"(Vin-5)*2.55",s:"linear",lc:""},{t:"text",x:2.55,y:"1.42+(Vin-5)*0.15",s:"buck",lc:""}],
 readouts:[ro17("Linear heat","(Vin-5)*I","W"),ro17("Buck heat","5*I*(1/0.9-1)","W"),ro17("Linear efficiency","500/Vin","%")]})}catch(e){}

/* ---------- equations ---------- */
try{EQB.power={t:"Batteries and power",e:[["Energy","Wh = V · Ah","V nominal voltage, Ah capacity"],["Runtime","t = Ah / I","constant current, usable capacity; t in hours"],
 ["C-rate","C = I / Ah","1 C drains the rated capacity in about 1 h"],["Cell heat","P = I² · R","R internal resistance of the cell"],
 ["Pack voltage","V = S · V_cell","S cells in series"],["Pack capacity","Ah = P · Ah_cell","P parallel strings"],
 ["Linear regulator heat","P = (V_in − V_out) · I","quiescent current ignored"],["Converter heat","P = P_out · (1/η − 1)","η efficiency, 0 to 1"]]}}catch(e){}

/* ---------- lessons ---------- */
const L208=(id,lv,title,req,plain,demo,cards,qs)=>({id,sub:"elec",subName:"Electrical",field:"Electrical",section:"Power",branch:"Batteries and power",lv,title,req,plain,cards,eqs:["power"],demo,qs});
const XL208=[
/* ===== power 1: volts, amp-hours, watt-hours ===== */
L208("elec-power-1",1,"Volts, amp-hours and watt-hours",[],"A battery has a voltage, a capacity and a stored energy. They answer three different questions.","power208v",[
 "One lithium-ion cell is about 3.6 to 3.7 V nominal (its typical working voltage), 4.2 V fully charged, and about 3.0 V when treated as empty. The exact cut-off depends on the cell.",
 "Capacity in amp-hours (Ah) is how much charge it holds: a 3 Ah cell can supply about 3 A for 1 h, or 1 A for 3 h, at gentle currents.",
 "Energy in watt-hours (Wh) is nominal voltage times capacity: 3.6 V × 3 Ah = 10.8 Wh.",
 "Compare packs of different voltage in Wh. 3.7 V × 5 Ah = 18.5 Wh, while 11.1 V × 2 Ah = 22.2 Wh: fewer amp-hours, more energy."],[
 /* 0 */ {t:"mc",q:"A drone's single lithium-ion cell has just finished charging. About what voltage does it read?",ans:"4.2 V",wrong:["1.5 V","9 V","12 V"],why:"A full lithium-ion cell sits near 4.2 V. 1.5 V is an alkaline AA, 9 V is a rectangular alkaline battery, and 12 V is a car battery (several cells in series)."},
 /* 1 · 3.6 × 2.5 = 9.0 */ {t:"fill",q:"A cell is 3.6 V nominal and 2.5 Ah. How much energy does it hold?",a:9,tol:.01,unit:"Wh",why:"Wh = V × Ah = 3.6 × 2.5 = 9.0 Wh. Dividing gives 1.44, which isn't an energy, and 6.1 comes from adding."},
 /* 2 · 11.1 × 5 = 55.5 */ {t:"fill",q:"A drone pack is 11.1 V and 5.0 Ah. How much energy does it hold?",a:55.5,tol:.01,unit:"Wh",why:"11.1 × 5.0 = 55.5 Wh. Using one cell's 3.7 V gives 18.5 Wh, which forgets the other two cells in series."},
 /* 3 · 22.2×2 = 44.4; 11.1×3 = 33.3; 3.7×8 = 29.6; 14.8×2.5 = 37 */ {t:"mc",q:"Which pack stores the most energy?",ans:"22.2 V, 2.0 Ah",wrong:["3.7 V, 8.0 Ah","11.1 V, 3.0 Ah","14.8 V, 2.5 Ah"],why:"In Wh: 22.2 × 2.0 = 44.4, then 37.0 (14.8 V), 33.3 (11.1 V) and 29.6 (3.7 V). Picking the most amp-hours (8.0 Ah) ignores voltage."},
 /* 4 */ {t:"match",q:"Match each rating to what it tells you.",pairs:[["V","Electrical push of the battery"],["Ah","Charge it can deliver"],["Wh","Energy stored"]],why:"Volts are the push, amp-hours count charge, and watt-hours (volts × amp-hours) count energy. Ah alone says nothing about energy until you know the voltage."},
 /* 5 */ {t:"mc",q:"Why is voltage only a rough fuel gauge for a lithium-ion cell in the middle of its discharge?",ans:"The curve is nearly flat there, so charge changes a lot while voltage barely moves",wrong:["The voltage rises as the cell empties","The voltage stays at 4.2 V until it is empty","Amp-hours change with the voltmeter used"],why:"In the flat middle, a few hundredths of a volt can be a big share of the charge, and load current shifts the reading too. The voltage falls, not rises, and it leaves 4.2 V almost at once."},
 /* 6 · 2 Ah / 0.5 A = 4 h */ {t:"fill",q:"A 2 Ah cell supplies a gentle 0.5 A. About how many hours can it do that?",a:4,tol:.01,unit:"h",why:"Amp-hours divided by amps gives hours: 2 / 0.5 = 4 h. Multiplying gives 1, which is not a time."}]),
/* ===== power 2: runtime and C-rate ===== */
L208("elec-power-2",1,"Runtime and C-rate",["elec-power-1"],"How long a battery lasts depends on how hard you pull on it, and pulling hard also heats it.","power208c",[
 "Runtime is roughly capacity divided by current: t = Ah / A, in hours. It assumes a constant current and uses the capacity you can actually get out. A 5 Ah pack at 2 A lasts about 2.5 h.",
 "Designs often use only part of the rated capacity to spare the cell. If you plan on 80 % of 5 Ah, that is 4 Ah, or 2 h at 2 A.",
 "C-rate is current divided by capacity: 10 A from a 5 Ah pack is 2 C, which empties it in about half an hour.",
 "A cell has internal resistance R, and it makes heat inside: P = I²R. With R = 30 mΩ, 3 A makes 0.27 W and 9 A makes 2.43 W. At high C you also get less usable capacity."],[
 /* 0 */ {t:"mc",q:"A rover's motors start pulling twice as much current from the same battery. What happens to how long it runs?",ans:"It runs for less time",wrong:["It runs for more time","It runs for the same time","Only the battery's voltage decides"],why:"The same stored charge flows out faster, so it empties sooner. More current can't make it last longer, and voltage alone doesn't set runtime."},
 /* 1 · 4/2 = 2 */ {t:"fill",q:"A 4 Ah battery supplies a steady 2 A. About how many hours does it last?",a:2,tol:.01,unit:"h",why:"t = Ah / A = 4 / 2 = 2 h. Multiplying gives 8, which has units of Ah·A, not time."},
 /* 2 · 22/2.2 = 10 */ {t:"fill",q:"A 2.2 Ah pack delivers 22 A. What is the C-rate?",a:10,tol:.01,unit:"C",why:"C = I / Ah = 22 / 2.2 = 10 C. Flipping the division gives 0.1, which is the time in hours it would take to empty."},
 /* 3 · 100×0.02 = 2 */ {t:"fill",q:"A cell with 20 mΩ internal resistance delivers 10 A. How much heat does it make inside?",a:2,tol:.01,unit:"W",why:"P = I²R = 10² × 0.020 = 2.0 W. Using I × R gives 0.2, which is the voltage drop in volts, not power."},
 /* 4 · 5×0.8 = 4; 4/8 = 0.5 h = 30 min */ {t:"fill",q:"A 5.0 Ah pack, planned to 80 % of capacity, feeds a steady 8.0 A. How long does it run?",a:30,tol:.01,unit:"min",why:"Usable charge is 0.80 × 5.0 = 4.0 Ah, and 4.0 / 8.0 = 0.50 h = 30 min. Using all 5.0 Ah gives 37.5 min."},
 /* 5 · (2)² = 4 */ {t:"mc",q:"The current from a cell doubles. Its internal heating becomes…",ans:"Four times as large",wrong:["Twice as large","The same","Half as large"],why:"P = I²R with the same R, so doubling I multiplies the heat by 2² = 4. 'Twice' forgets the square."},
 /* 6 · 3 × 5 = 15 */ {t:"fill",q:"A 5 Ah pack is run at 3 C. What current is that?",a:15,tol:.01,unit:"A",why:"I = C-rate × capacity = 3 × 5 = 15 A. Dividing 5 by 3 gives 1.67, which isn't a current from this pack."}]),
/* ===== power 3: series and parallel ===== */
L208("elec-power-3",2,"Series and parallel packs",["elec-power-2"],"Packs are many small cells wired together. How you wire them sets the volts and the amp-hours.","power208p",[
 "Series: plus to minus, end to end. The voltages add and the amp-hours stay the same. Four 3.6 V, 3 Ah cells give 14.4 V and 3 Ah.",
 "Parallel: plus to plus. The amp-hours add and the voltage stays the same, and the cells share the current. Two of those cells give 3.6 V and 6 Ah.",
 "Pack names count both: 4S2P is 4 cells in series, with 2 in parallel at each step, 8 cells in all. Energy is the cell count × cell Wh: 8 × 10.8 = 86.4 Wh.",
 "Series cells carry the same current, so the weakest one empties (or fills) first. A balancer keeps them level. Only join cells in parallel when they are the same type and at nearly the same voltage."],[
 /* 0 */ {t:"mc",q:"You stack two cells end to end in a flashlight. What adds up?",ans:"Their voltages",wrong:["Their amp-hours","Their C-rates","Nothing, they take turns"],why:"End to end is series, so the voltages add. Amp-hours add in parallel (side by side), and C-rate is a ratio for the pack, not something you add."},
 /* 1 · 3×3.6 = 10.8 */ {t:"fill",q:"What is the nominal voltage of a 3S pack of 3.6 V cells?",a:10.8,tol:.01,unit:"V",why:"3 cells in series: 3 × 3.6 = 10.8 V. Leaving it at 3.6 treats them as parallel."},
 /* 2 · 8×3.6×2.5 = 72 */ {t:"fill",q:"A 4S2P pack uses 3.6 V, 2.5 Ah cells. How much energy does it hold?",a:72,tol:.01,unit:"Wh",why:"8 cells × (3.6 × 2.5 = 9.0 Wh) = 72 Wh. Counting 4 or 2 cells gives 36 or 18 Wh."},
 /* 3 · 3×3 = 9 */ {t:"fill",q:"A 2S3P pack uses 3 Ah cells. What is its capacity?",a:9,tol:.01,unit:"Ah",why:"Only the parallel count adds capacity: 3P × 3 Ah = 9 Ah. 2S raises voltage, so 6 Ah or 18 Ah counts the series cells too."},
 /* 4 */ {t:"mc",q:"What does 6S2P mean?",ans:"6 cells in series, each step made of 2 in parallel",wrong:["6 cells in parallel, 2 in series","6 volts and 2 amp-hours","12 cells all in series"],why:"S counts series steps and P counts cells side by side at each step: 12 cells total. It isn't volts or amp-hours, and 12 in series would be 12S."},
 /* 5 */ {t:"mc",q:"Why does a series pack need balancing?",ans:"The same current flows through every cell, so the weakest one hits its limit first",wrong:["The strongest cell takes all the current","Parallel groups always have different voltages","Balancing adds capacity beyond the cells"],why:"Series cells can't draw different currents, so small differences build up and one cell reaches empty or full before the rest. Balancing evens them out; it doesn't create charge."}]),
/* ===== power 4: fuses, BMS, regulators ===== */
L208("elec-power-4",2,"Fuses, BMS and regulators",["elec-power-3"],"A good power system cuts off before something overheats, and makes the voltage each part needs without wasting too much.","power208r",[
 "A fuse melts open when too much current flows for long enough. Size it above the largest normal current and below what the wire can carry. Normal 6 A on wire rated 15 A: a 10 A fuse.",
 "A battery management system (BMS) disconnects a lithium pack on over-voltage, under-voltage or over-current, usually watches temperature, and often balances the cells. A cell pushed past its limits can go into thermal runaway: it heats itself faster as it gets hotter, and can vent or burn.",
 "A linear regulator drops the extra voltage across itself: heat = (V_in − V_out) × I. From 12 V to 5 V at 1 A it burns 7 W and is about 42 % efficient.",
 "A buck converter switches on and off quickly and smooths the result, typically 85 to 95 % efficient. At 90 % the same 5 W output wastes about 0.56 W."],[
 /* 0 */ {t:"mc",q:"What is a fuse's job?",ans:"Open the circuit when too much current flows, before the wire overheats",wrong:["Store extra energy for peaks","Keep the voltage steady","Charge the battery"],why:"A fuse is a deliberate weak link that breaks first. Capacitors store charge for peaks, regulators hold voltage, and chargers charge."},
 /* 1 · (12-5)×0.5 = 3.5 */ {t:"fill",q:"A linear regulator makes 5 V from 12 V at 0.50 A. How much heat does it make?",a:3.5,tol:.01,unit:"W",why:"(12 − 5) × 0.50 = 3.5 W. Using 5 V × 0.50 A gives 2.5 W, the useful output, not the waste."},
 /* 2 · 10/0.9 - 10 = 1.111 */ {t:"fill",q:"A buck converter delivers 5.0 V at 2.0 A at 90 % efficiency. How much heat does it make?",a:1.11,tol:.02,unit:"W",why:"Output 10 W, input 10 / 0.90 = 11.11 W, so 1.11 W is heat. Taking 10 % of the output gives 1.00 W, but efficiency is output ÷ input."},
 /* 3 */ {t:"mc",q:"A motor normally draws 6 A. Its wire is rated for 15 A. Which fuse fits best?",ans:"10 A",wrong:["5 A","20 A","30 A"],why:"It has to be above 6 A and below the wire's 15 A. 5 A would blow in normal use; 20 A and 30 A let the wire exceed its rating before they act."},
 /* 4 */ {t:"match",q:"Match what the BMS sees to what it protects against.",pairs:[["A cell charging above its limit","Over-voltage"],["A cell drained below its limit","Under-voltage"],["A short pulling a huge current","Over-current"],["Cells drifting apart in charge","Imbalance"]],why:"Each limit has its own cut-off: too high when charging, too low when discharging, too much current in a fault, and uneven cells are balanced."},
 /* 5 */ {t:"mc",q:"Why is thermal runaway so hard to stop once it starts?",ans:"The cell's own heat speeds up the reactions that make more heat",wrong:["The voltage rises without limit","The fuse keeps feeding it","The BMS adds charge to it"],why:"It feeds itself: hotter means faster reactions, which means more heat. A fuse or BMS can cut the circuit but not the chemistry inside a damaged cell."}])];
try{XL208.forEach(l=>{if(!BUNDLE.some(b=>b&&b.id==l.id))BUNDLE.push(l)})}catch(e){}

/* ---------- reveal cards (index 0 is the plain card) ---------- */
rc98("elec-power-1",0,{p:[
 {t:"p",x:"A battery label answers three different questions."},
 {t:"term",s:"V",x:"**Volts**: how hard it pushes."},
 {t:"term",s:"Ah",x:"**Amp-hours**: how much charge it holds."},
 {t:"term",s:"Wh",x:"**Watt-hours**: how much energy, the one that says how much work it can do."}]});
rc98("elec-power-1",1,{p:[
 {t:"p",x:"One **lithium-ion cell**, the kind in phones, drills and drones:"},
 {t:"vt",l:"Full",v:"4.2",u:"V"},
 {t:"vt",l:"Nominal (typical working)",v:"3.6–3.7",u:"V"},
 {t:"vt",l:"Treated as empty",v:"≈ 3.0",u:"V"},
 {t:"take",x:"The voltage [[falls]] as the cell empties. The exact cut-off depends on the cell."}]});
rc98("elec-power-1",2,{p:[
 {t:"p",x:"**Capacity** counts charge, in amp-hours (Ah)."},
 {t:"vt",l:"3 Ah cell at 1 A",v:"≈ 3",u:"h"},
 {t:"vt",l:"Same cell at 3 A",v:"≈ 1",u:"h"},
 {t:"rel",x:"More current, shorter time. These are gentle currents; hard pulls get less."}],
 g:{at:2,q:"3 Ah lasts about 3 h at 1 A. At 3 A it lasts about…",o:[["1 h",1,"Right: the same charge leaving three times as fast."],["9 h",0,"That multiplies by 3. A bigger current empties it sooner."]]}});
/* 3.6 × 3 = 10.8 */
rc98("elec-power-1",3,{p:[
 {t:"eq",eq:"E = V × Ah",cap:"energy in Wh, using the nominal voltage",vars:[["E","energy, Wh"],["V","nominal voltage"],["Ah","capacity"]]},
 {t:"vt",l:"3.6 V cell, 3 Ah",v:"10.8",u:"Wh"},
 {t:"take",x:"1 Wh is 1 W delivered for 1 h."}]});
/* 3.7×5 = 18.5; 11.1×2 = 22.2 */
rc98("elec-power-1",4,{p:[
 {t:"p",x:"Packs with different voltages can't be compared in amp-hours."},
 {t:"pc",l:"Pack A",c:"3.7 V, 5 Ah",v:"18.5 Wh"},
 {t:"pc",l:"Pack B",c:"11.1 V, 2 Ah",v:"22.2 Wh"},
 {t:"take",x:"B has fewer amp-hours but [[more]] energy."}]});

rc98("elec-power-2",0,{p:[
 {t:"p",x:"How long a battery lasts depends on how hard you pull on it."},
 {t:"take",x:"Pull harder and it empties [[sooner]], and warms up more."}]});
/* 5/2 = 2.5 */
rc98("elec-power-2",1,{p:[
 {t:"eq",eq:"t ≈ Ah / I",cap:"constant current I; Ah is the capacity you can actually use",vars:[["t","runtime, hours"],["I","current, A"]]},
 {t:"vt",l:"5 Ah at 2 A",v:"2.5",u:"h"},
 {t:"rel",x:"Double the current: half the runtime."}],
 g:{at:2,q:"Double the current from 2 A to 4 A. The runtime…",o:[["Halves",1,"Right: t = Ah / I with the same Ah."],["Doubles",0,"Current is in the denominator, so more current means less time."]]}});
/* 0.8×5 = 4; 4/2 = 2 */
rc98("elec-power-2",2,{p:[
 {t:"p",x:"Designs often use only part of the rated capacity, to spare the cell."},
 {t:"step",f:"0.80 × 5 Ah",v:"4",u:"Ah usable"},
 {t:"step",f:"4 Ah / 2 A",v:"2",u:"h",fin:1}]});
/* 10/5 = 2 C; 1/2 h */
rc98("elec-power-2",3,{p:[
 {t:"eq",eq:"C-rate = I / Ah",cap:"current compared with the capacity",vars:[["I","current, A"],["Ah","capacity"]]},
 {t:"vt",l:"10 A from a 5 Ah pack",v:"2",u:"C"},
 {t:"rel",x:"1 C empties it in about 1 h, 2 C in about half an hour."}]});
/* 9×0.03 = 0.27; 81×0.03 = 2.43 */
rc98("elec-power-2",4,{p:[
 {t:"eq",eq:"P = I^2 R",cap:"heat made inside a cell with internal resistance R"},
 {t:"vt",l:"30 mΩ cell at 3 A",v:"0.27",u:"W"},
 {t:"vt",l:"Same cell at 9 A",v:"2.43",u:"W"},
 {t:"rel",x:"Three times the current, nine times the heat, and [[less]] usable capacity too."}]});

rc98("elec-power-3",0,{p:[
 {t:"p",x:"Packs are many small cells wired together."},
 {t:"take",x:"The wiring decides whether you get more volts or more [[amp-hours]]."}]});
/* 4×3.6 = 14.4 */
rc98("elec-power-3",1,{p:[
 {t:"p",x:"**Series**: plus to minus, end to end."},
 {t:"vt",l:"4 × (3.6 V, 3 Ah) in series",v:"14.4 V, 3 Ah",u:""},
 {t:"take",x:"Voltages add. Amp-hours stay [[the same]]."}]});
/* 2×3 = 6 */
rc98("elec-power-3",2,{p:[
 {t:"p",x:"**Parallel**: plus to plus, side by side. The cells share the current."},
 {t:"vt",l:"2 × (3.6 V, 3 Ah) in parallel",v:"3.6 V, 6 Ah",u:""},
 {t:"rel",x:"Amp-hours add. Voltage stays the same."}],
 g:{at:1,q:"Two identical cells in parallel. What doubles?",o:[["Amp-hours",1,"Right: twice the charge at the same voltage."],["Voltage",0,"That's series. Side-by-side cells sit at the same voltage."]]}});
/* 8 × 10.8 = 86.4; 14.4 × 6 = 86.4 */
rc98("elec-power-3",3,{p:[
 {t:"p",x:"**4S2P**: 4 steps in series, 2 cells in parallel at each step."},
 {t:"step",f:"4 × 3.6 V",v:"14.4",u:"V"},
 {t:"step",f:"2 × 3 Ah",v:"6",u:"Ah"},
 {t:"step",f:"14.4 V × 6 Ah",v:"86.4",u:"Wh",fin:1},
 {t:"take",x:"Same as 8 cells × 10.8 Wh: wiring never changes the energy."}]});
rc98("elec-power-3",4,{p:[
 {t:"p",x:"Series cells carry the same current, so the [[weakest]] one empties (or fills) first."},
 {t:"p",x:"A **balancer** keeps the cells level."},
 {t:"take",x:"Only join cells in parallel if they are the same type at nearly the same voltage, or a large current rushes between them."}]});

rc98("elec-power-4",0,{p:[
 {t:"p",x:"A good power system cuts off before something overheats."},
 {t:"take",x:"It also makes the voltage each part needs without [[wasting]] too much as heat."}]});
rc98("elec-power-4",1,{p:[
 {t:"p",x:"A **fuse** melts open when too much current flows for long enough."},
 {t:"p",x:"Size it above the normal current and [[below]] what the wire can carry."},
 {t:"vt",l:"6 A normal, 15 A wire",v:"10",u:"A fuse"}]});
rc98("elec-power-4",2,{p:[
 {t:"p",x:"A **BMS** (battery management system) disconnects a lithium pack when a limit is crossed:"},
 {t:"chain",items:["Over-voltage","Under-voltage","Over-current","Temperature"]},
 {t:"p",x:"It often balances the cells too."},
 {t:"p",x:"Past its limits a cell can go into **thermal runaway**: the hotter it gets, the [[faster]] it heats itself, until it vents or burns."}]});
/* (12-5)×1 = 7; 5/12 = 41.7 % */
rc98("elec-power-4",3,{p:[
 {t:"p",x:"A **linear regulator** drops the extra voltage across itself."},
 {t:"eq",eq:"P = (V_{in} − V_{out}) I",cap:"heat in the regulator; its own small current ignored"},
 {t:"vt",l:"12 V → 5 V at 1 A",v:"7",u:"W of heat"},
 {t:"rel",x:"Only 5 of 12 W reaches the load: about 42 %."}],
 g:{at:2,q:"12 V in, 5 V out at 1 A. More power goes to the load or to heat?",o:[["Heat",1,"Right: 7 W is burned and 5 W delivered."],["The load",0,"The load gets 5 W; the regulator drops 7 V at the same 1 A."]]}});
/* 5/0.9 = 5.556; 0.556 W; 7/0.556 = 12.6 */
rc98("elec-power-4",4,{p:[
 {t:"p",x:"A **buck converter** switches on and off quickly, then smooths the result."},
 {t:"pc",l:"Linear",c:"12 V → 5 V, 1 A",v:"7 W",warn:1},
 {t:"pc",l:"Buck at 90 %",c:"same job",v:"0.56 W"},
 {t:"take",x:"Buck parts run about 85–95 % efficient; linear ones are simpler and electrically [[quieter]]."}]});

/* ---------- Batteries and power is unit 1 of Electrical ---------- */
try{const _bu208=build;build=function(){const r=_bu208.apply(this,arguments);
 try{const g=LS.filter(l=>/^elec-power-\d$/.test(l.id));if(g.length){LS=LS.filter(l=>!g.includes(l));const i=LS.findIndex(l=>l.sub=="elec");LS.splice(i<0?LS.length:i,0,...g)}}catch(e){}
 return r}}catch(e){}
