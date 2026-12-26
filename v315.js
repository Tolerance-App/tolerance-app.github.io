/* ===== v315 (2026-12-09): the first lesson everyone sees is short; tooth details get their own lesson =====
   Seth: "Can we shorten the gears lesson, the first one everyone does? It needs to be easier. It has so many lesson
   cards, and then the questions kind of repeat. … treat it as something every person going through the app will
   probably see. Needs to not take forever, give them a feel for the app, and be very polished."
   Before (b312): mech-gear-1 had 8 cards + the lab + 7 questions, and opened on a Fill blank with an empty screen.
   1. mech-gear-1 "Spur gears and their parts": 4 cards (LS 0 plain, 1 pinion and gear + Guess, 2 pitch circle and
      module, 3 d = m·N) + the lab, each card with a picture. Asked questions: #0, #1 and three new ones appended at the
      end (#7 which way the gear turns, #8 what meshing gears share, #9 match). #2–#6 are RETIRED (see 2): they keep
      their index and key but are no longer asked in a new session. One equation in the lesson (d = m·N).
   2. Retired questions (general, tiny): a question with `retired:1` stays in l.qs at its position (keys, QX, QD30,
      stats, mistakes and old `done` all stay valid) but runQs drops it from lesson sessions, unit reviews, mixed
      review, warm-up and test-out, and sib25 / plQ don't pick it. Lesson and review sessions are topped up from the
      same pool, so a review still asks 8. A retired question already in someone's mistake list (st.miss) moves to its
      reworded copy in mech-gear-1b (MV315; the old key is marked fixed the way a right answer marks it), and a skill
      check (st.chk) on one asks that copy, so Fix my mistakes never serves a retired question. Pass/fail, XP and
      `done` are computed over the questions actually asked (finishSession uses SS.qs). The "N questions · +XP" lines on
      the lesson sheets and the Lab list count live questions. Pools (REFERENCE, undecided) can pick from live ones.
   3. New lesson mech-gear-1b "Tooth shape and spacing" (Gears, Basics, req mech-gear-1), placed after mech-gear-2 in
      the unit: addendum and dedendum, tip diameter and backlash, centre distance, involute and pressure angle, with
      v205's tooth and string pictures, the same gear lab, and 7 questions (the 5 retired ones, reworded to stand
      alone, plus 2 more so every idea is tested twice in different forms).
   4. Anyone who finished mech-gear-1 before this build already learned 1b's content, so 1b counts as done for them
      (st.done only grows): finished before CUT315 or before this device first ran b315 (st.t315), or by Test out (no
      doneAt), and never started the new lesson 1 (st.g1n315). Nothing they had is locked again; the unit stays complete.
   5. The lab's Explain text leads with what lesson 1 now teaches, and inside lesson 1 the lab shows only the two pitch
      diameters (its tip and centre-distance readouts are 1b's).
   Numbers (re-derived):
     lesson 1: d = 2 × 20 = 40 mm; #1 2.5 × 32 = 80 mm (slips 32 / 2.5 = 12.8, 2.5 + 32 = 34.5).
     1b: da = 40 + 2 × 2 = 44 mm (card); d1 = 2 × 20 = 40, d2 = 2 × 50 = 100, a = 70 mm (card);
       #0 d = 2.5 × 32 = 80, da = 80 + 5 = 85 mm (82.5 one addendum, 86.25 two dedendums 2 × 3.125);
       #2 a = 2 × (18 + 42) / 2 = 60 mm (120 adds full diameters); #3 m = 3: 48, 54, 120, a = (48 + 120)/2 = 84 mm, not 168. */
try{FB.ver="b315"}catch(e){}

/* ---------- 2. retired questions ---------- */
const RET315=q=>!!(q&&q.retired);
function retLs315(){try{return LS.filter(l=>l.qs&&l.qs.some(RET315))}catch(e){return []}}
function liveN315(l){return l&&l.qs?l.qs.filter(q=>!RET315(q)).length:0}

/* sessions: drop retired questions, top up lessons-of-the-unit (review) and finished lessons (mixed review) */
/* mistakes: a retired question that is somewhere's mistake (st.miss) or skill check (st.chk) is served as its reworded
   copy in mech-gear-1b, never itself (mv315 below moves st.miss entries; this is the safety net) */
const MV315={"mech-gear-1#2":"mech-gear-1b#0","mech-gear-1#3":"mech-gear-1b#5","mech-gear-1#4":"mech-gear-1b#6","mech-gear-1#5":"mech-gear-1b#4","mech-gear-1#6":"mech-gear-1b#2"};
try{const _rq315m=runQs;runQs=function(qs){try{
 if(Array.isArray(qs)&&SS&&SS.kind=="practice"&&(SS.mode=="miss"||SS.mode=="chk")&&qs.some(RET315)){const out=[],have=new Set(qs.filter(q=>!RET315(q)).map(q=>q.key));
  qs.forEach(q=>{if(!RET315(q)){out.push(q);return}const n=MV315[q.key];
   if(n&&QX[n]&&!RET315(QX[n].q)&&!have.has(n)){have.add(n);out.push({...QX[n].q,key:n,...(q.tr?{tr:q.tr}:{})})}});
  arguments[0]=out;if(!out.length){SS=null;return practice()}}}catch(e){}
 return _rq315m.apply(this,arguments)}}catch(e){}
/* st.miss[retired key] → st.miss[its 1b copy], and the retired key is marked fixed the way a right answer marks it
   (delete + st.missOff time, which v96's merge keeps), so counts, badges and Fix my mistakes only see the live copy */
function mv315(){try{if(!st||!st.miss||typeof QX!="object")return;let ch=0;
 for(const k in MV315){if(!st.miss[k]||!QX[k]||!RET315(QX[k].q))continue;const n=MV315[k];if(!QX[n])continue;
  st.miss[n]=Date.now();(st.missOff=st.missOff||{})[k]=Date.now();delete st.miss[k];ch=1}
 if(ch)save()}catch(e){}}

try{const _rq315=runQs;runQs=function(qs){try{
 if(Array.isArray(qs)&&SS&&!(SS.kind=="practice"&&(SS.mode=="miss"||SS.mode=="chk"))){
  if(SS.kind=="lesson"&&SS.l&&SS.l.id=="mech-gear-1"){st.g1n315=1}
  if(qs.some(RET315)){const n=qs.length,keep=qs.filter(q=>!RET315(q)),have=new Set(keep.map(q=>q&&q.key));
   let pool=[];
   if(SS.kind=="review"&&SS.u)pool=shuf(SS.u.ls.flatMap(withKeys));
   else if(SS.kind=="practice"&&SS.mode=="mix")pool=shuf(mixKeys()).map(k=>({...QX[k].q,key:k}));
   for(const q of pool){if(keep.length>=n)break;if(q&&q.t&&!RET315(q)&&!have.has(q.key)){have.add(q.key);keep.push(q)}}
   if(keep.length)arguments[0]=keep}}}catch(e){}
 return _rq315.apply(this,arguments)}}catch(e){}

/* test out: pick from live questions only (a retired one becomes a blank entry that pick179 already skips; keys keep
   their positions because the blank stays in place) */
try{const _pk315=pick179;pick179=function(u){try{if(u&&u.ls&&u.ls.some(l=>l.qs.some(RET315)))
 arguments[0]={...u,ls:u.ls.map(l=>l.qs.some(RET315)?{...l,qs:l.qs.map(q=>RET315(q)?null:q)}:l)}}catch(e){}
 return _pk315.apply(this,arguments)}}catch(e){}

/* transfer check after a corrected mistake: never a retired sibling */
try{const _sb315=sib25;sib25=function(key){let r=_sb315.apply(this,arguments);
 try{for(let i=0;r&&QX[r]&&RET315(QX[r].q)&&i<12;i++)r=_sb315.apply(this,arguments);if(r&&QX[r]&&RET315(QX[r].q))r=null}catch(e){}return r}}catch(e){}

/* warm-up and placement */
try{const _wk315=warmKeys;warmKeys=function(){const r=_wk315.apply(this,arguments);try{if(Array.isArray(r))return r.filter(k=>!(QX[k]&&RET315(QX[k].q)))}catch(e){}return r}}catch(e){}
try{const _pl315=plQ;plQ=function(){let q=_pl315.apply(this,arguments);try{for(let i=0;q&&RET315(q)&&i<12;i++)q=_pl315.apply(this,arguments)}catch(e){}return q}}catch(e){}

/* "7 questions · +70 XP" → live counts, on the lesson sheets (openNode, v303's locked sheet) and the Lab list */
function cntFix315(h){try{if(typeof h!="string"||!/<h2 class="sht">/.test(h))return h;
 retLs315().forEach(l=>{if(!h.includes(`<h2 class="sht">${esc(l.title)}</h2>`))return;const n=l.qs.length,v=liveN315(l);
  h=h.split(`${n} questions`).join(`${v} questions`).split(`+${n*10} XP`).join(`+${v*10} XP`)})}catch(e){}return h}
try{const _sh315=sheet;sheet=function(h){try{arguments[0]=cntFix315(h)}catch(e){}return _sh315.apply(this,arguments)}}catch(e){}
function labFix315(){try{retLs315().forEach(l=>{const n=l.qs.length,v=liveN315(l);
 document.querySelectorAll(`#labres [onclick="startId('${l.id}')"]`).forEach(b=>b.querySelectorAll("small,span").forEach(s=>{
  if(s.children.length)return;const t=s.textContent,u=t.replace(new RegExp("^"+n+" question"),v+" question").replace(new RegExp("· "+n+" question"),"· "+v+" question");if(u!==t)s.textContent=u}))})}catch(e){}}
try{const _lr315=labRender;labRender=function(){const r=_lr315.apply(this,arguments);labFix315();return r}}catch(e){}

/* a session saved mid-cards in the old 8-card lesson resumes at the lab, not past the end */
try{const _rs315=rsTry;rsTry=function(){try{const r=st.resume;if(r&&r.kind=="lesson"&&!r.keys){const l=LS.find(x=>x.id==r.lid);if(l&&(r.ci||0)>l.cards.length)r.ci=l.cards.length}}catch(e){}
 return _rs315.apply(this,arguments)}}catch(e){}

/* ---------- 1. mech-gear-1: four cards, five asked questions ---------- */
try{const l=BUNDLE.find(b=>b&&b.id=="mech-gear-1");if(l){
 l.cards=[
  "The smaller of two meshing gears is the pinion; the larger one is simply the gear. Two gears meshing side by side turn in opposite directions.",
  "Meshing gears roll on each other like two smooth wheels: those imaginary wheels are the pitch circles. The module (mm) sets the tooth size; double it and each tooth is twice as tall. Gears that mesh must have the same module.",
  "The pitch diameter d is the width of the pitch circle: d = m·N, where m is the module and N the number of teeth. m = 2 mm and N = 20 give d = 40 mm."];
 /* retire #2–#6 in place (guarded by their text, so a later edit can't retire the wrong question) */
 [[2,"Same gear (m = 2.5 mm"],[3,"What must two spur gears share"],[4,"Match each term to its meaning"],[5,"Why are gear teeth shaped as involute"],[6,"A pinion with 18 teeth meshes with a 42-tooth"]]
  .forEach(([i,s])=>{const q=l.qs[i];if(q&&String(q.q||"").startsWith(s))q.retired=1});
 /* #1's why named the tip diameter, which lesson 1 no longer teaches */
 {const q=l.qs[1];if(q&&/pitch diameter d\?$/.test(q.q||""))q.why="Multiply the tooth size by the tooth count: d = m·N = 2.5 × 32 = 80 mm. Dividing (32 / 2.5 = 12.8) or adding (2.5 + 32 = 34.5) are the common slips."}
 /* appended at the end (#7, #8, #9): positions are permanent */
 if(l.qs.length==7)l.qs.push(
  {t:"mc",q:"A pinion turning clockwise drives a gear. Which way does the gear turn?",ans:"Counterclockwise",wrong:["Clockwise, the same way","It depends on the tooth counts","It can't turn: the teeth jam"],
   why:"Where the two gears touch, their teeth move together, so the gear turns the opposite way: counterclockwise. Same-way turning needs a belt or a third gear in between (or a ring gear with its teeth on the inside). Tooth counts change the speed, not the direction, and meshing teeth roll past each other instead of jamming."},
  {t:"mc",q:"Which of these must two meshing spur gears share?",ans:"Their module (tooth size)",wrong:["Their number of teeth","Their pitch diameter","Their speed in rpm"],
   why:"Teeth only fit together if they're the same size, so the module must match. Tooth counts and pitch diameters can differ: that's what makes one gear the pinion. And the smaller gear turns faster, so their speeds in rpm differ."},
  {t:"match",q:"Match each word to its meaning.",pairs:[["Pinion","The smaller of two meshing gears"],["Module","Tooth size, in mm"],["Pitch circle","The imaginary wheel a gear rolls like"],["Pitch diameter","Module × number of teeth"],["Gears meshing side by side","Turn opposite ways"]],
   why:"The pinion is the smaller gear, not the larger. The module is the tooth size, not the tooth count. The pitch circle is an imaginary wheel, not a real edge of the gear, and its width is the pitch diameter d = m·N, not the module alone. Gears meshing side by side turn opposite ways; turning the same way needs a third gear or a belt."})}}catch(e){}

/* drop v205's cards 4–7 (they'd land on the lab card's index) and write the new reveal cards */
try{const m=RC98["mech-gear-1"];if(m)[4,5,6,7].forEach(i=>delete m[i])}catch(e){}
rc98("mech-gear-1",0,{p:[
 {t:"p",x:"A gear is a wheel with teeth."},
 {t:"take",x:"Mesh two gears, and turning one turns the other. That's how a clock or a car's gearbox passes turning from one shaft to the next."}]});
rc98("mech-gear-1",1,{p:[
 {t:"term",s:"P",x:"**Pinion**: the smaller of two meshing gears."},
 {t:"term",s:"G",x:"The larger one is simply the gear."},
 {t:"take",x:"Two gears meshing side by side turn in opposite directions."}],
 g:{at:2,q:"Do two meshing gears turn the same way?",o:[["No, opposite ways",1,"Touching teeth push each other opposite ways."],["Yes, the same way",0,"That's what a belt does."]]}});
/* cd188: tells v192 not to append its centre-distance line here */
rc98("mech-gear-1",2,{cd188:1,p:[
 {t:"p",x:"Meshing gears roll on each other like two smooth wheels."},
 {t:"p",x:"Each imaginary wheel is that gear's **pitch circle**."},
 {t:"p",x:"The **module**, in mm, sets the tooth size. Double the module and each tooth is [[twice as]] tall."},
 {t:"take",x:"Gears that mesh must have the same module."}]});
/* d = 2 × 20 = 40 mm */
rc98("mech-gear-1",3,{p:[
 {t:"vars",lab:"Spur gear with standard teeth",vars:[["d","**pitch diameter** (mm)"],["m","module: tooth size (mm)"],["N","number of teeth"]]},
 {t:"eq",eq:"d = m N"},
 {t:"step",f:"d = 2 × 20",v:"40",u:"mm",fin:1},
 {t:"rel",x:"Same m, more teeth: a [[bigger]] gear."}]});

/* ---------- 3. mech-gear-1b · tooth shape and spacing ---------- */
try{if(!BUNDLE.some(b=>b&&b.id=="mech-gear-1b"))BUNDLE.push(L180("mech-gear-1b",1,"Tooth shape and spacing",["mech-gear-1"],
 "A gear tooth reaches a little past its pitch circle and dips a little below it. The tooth's curved sides keep the turning smooth, and the pitch circles set how far apart the shafts are.","gears180p",[
 "Addendum: how far a tooth sticks out past the pitch circle, one module m. Dedendum: how deep it goes below, 1.25 m; the extra 0.25 m leaves room for the other gear's tooth tip.",
 "The tip diameter da = d + 2m is the gear's outside width: d = 40 mm and m = 2 mm give 44 mm. Backlash is a small gap left between mating teeth, so they don't jam.",
 "The pitch circles just touch, so the centre distance between the two shafts is a = (d₁ + d₂)/2. Module 2 mm with 20 and 50 teeth gives 40 mm and 100 mm, so a = 70 mm.",
 "Tooth sides are involute curves, the path traced by the end of a tight string unwound from a spool. They keep the speed ratio steady. The pressure angle is how far the push between teeth tilts from the way the pitch circles move, usually 20°. Gears mesh only if both module and pressure angle match."],[
 /* 0 · d = 2.5 × 32 = 80; da = 80 + 2 × 2.5 = 85 */
 {t:"fill",q:"A spur gear with standard teeth has module m = 2.5 mm and N = 32 teeth. What is its tip (outside) diameter da?",a:85,tol:.01,unit:"mm",
  why:"First d = m·N = 2.5 × 32 = 80 mm. The addendum m sticks out on both sides: da = d + 2m = 80 + 5 = 85 mm. Adding m only once gives 82.5 mm, adding the dedendum 1.25 m on each side gives 86.25 mm, and 80 mm is the pitch diameter."},
 /* 1 */
 {t:"mc",q:"Why is a little backlash left between mating gear teeth?",ans:"So the teeth don't jam",wrong:["To raise the gear ratio","So both gears turn the same way","To make each tooth stronger"],
  why:"Backlash is a small gap so the teeth don't bind, for example when they warm up and grow. The ratio comes from the tooth counts, gears meshing side by side turn opposite ways, and a gap doesn't add strength."},
 /* 2 · d1 = 36, d2 = 84, a = 60 */
 {t:"fill",q:"A pinion with 18 teeth meshes with a 42-tooth gear, module 2 mm. What is the centre distance a between the shafts?",a:60,tol:.01,unit:"mm",
  why:"d₁ = 2 × 18 = 36 mm and d₂ = 2 × 42 = 84 mm. a = (d₁ + d₂)/2 = (36 + 84)/2 = 60 mm. Adding the full diameters gives 120 mm, twice the distance."},
 /* 3 · m = 3: 48, 54, 120; a = 84 */
 {t:"spot",q:"Which line has the mistake?",lines:["m = 3 mm, 16 and 40 teeth","Pinion: d₁ = 3 × 16 = 48 mm","Pinion tip: 48 + 2 × 3 = 54 mm","Gear: d₂ = 3 × 40 = 120 mm","a = 48 + 120 = 168 mm"],bad:4,
  why:"Line 5 adds the full diameters. The shafts are one radius plus the other apart: a = (48 + 120)/2 = 84 mm. Line 1 is the given, lines 2 and 4 use d = m·N, and line 3 adds one addendum (m = 3 mm) on each side for the tip diameter."},
 /* 4 */
 {t:"mc",q:"Why are gear teeth shaped as involute curves?",ans:"The speed ratio stays steady as the teeth roll through contact",wrong:["They are the strongest possible shape","They need no lubrication","They let any two gears mesh, whatever the module"],
  why:"An involute profile keeps the ratio steady through each tooth's contact, and it tolerates small centre-distance errors. It isn't chosen for maximum strength, it still needs lubrication, and the module must still match."},
 /* 5 */
 {t:"mc",q:"What must two spur gears share to mesh properly?",ans:"The same module and pressure angle",wrong:["The same number of teeth","The same pitch diameter","The same face width"],
  why:"Tooth size (module) and tooth shape (pressure angle) must match. Tooth count and diameter can differ, which is what gives a ratio. Face width can differ too."},
 /* 6 */
 {t:"match",q:"Match each term to its meaning.",pairs:[["Addendum","Height above the pitch circle: m"],["Dedendum","Depth below the pitch circle: 1.25 m"],["Backlash","Small gap between mating teeth"],["Involute","The curve of a tooth's side"],["Pressure angle","Tilt of the push between teeth, usually 20°"]],
  why:"Addendum (m) is above the pitch circle and dedendum (1.25 m, a little more) below it; swapping them is the usual slip. Backlash is the gap between teeth, not a curve. The involute is the tooth's side curve, not an angle. The pressure angle is an angle (usually 20°), not a length or a gap."}]))}catch(e){}

rc98("mech-gear-1b",0,{p:[
 {t:"p",x:"A gear tooth reaches a little past its pitch circle and dips a little below it."},
 {t:"take",x:"The tooth's curved sides keep the turning smooth, and the pitch circles set how far apart the shafts are."}]});
rc98("mech-gear-1b",1,{p:[
 {t:"p",x:"**Addendum**: how far a tooth sticks out past the pitch circle. On standard teeth it equals the module $m$."},
 {t:"p",x:"**Dedendum**: how far the tooth goes below the pitch circle. It is a little [[deeper]]: $1.25 m$."},
 {t:"take",x:"The extra $0.25 m$ leaves room for the other gear's tooth tip."}]});
/* d = 40 mm, m = 2 mm: 40 + 4 = 44 mm */
rc98("mech-gear-1b",2,{p:[
 {t:"p",x:"The **tip diameter** is the gear's full outside width: the pitch diameter $d$ plus one addendum on each side."},
 [{t:"eq",eq:"d_a = d + 2m",cap:"standard teeth: addendum = m"},{t:"vt",l:"d = 40 mm, m = 2 mm",v:"44",u:"mm"}],
 {t:"p",x:"**Backlash**: a small gap left between mating teeth, so they don't jam."}]});
/* 40 + 100 = 140; /2 = 70 mm. Guess: 20 + 50 = 70 (right), 40 + 100 = 140 (full diameters) */
rc98("mech-gear-1b",3,{p:[
 {t:"p",x:"Two pitch circles, of diameters $d_1$ and $d_2$, just touch. The **centre distance** is how far apart the two shafts are."},
 {t:"eq",eq:"a = (d_1 + d_2) / 2",cap:"pitch circles touching: radius + radius"},
 [{t:"p",x:"Module 2 mm, 20 and 50 teeth:"},
  {t:"step",f:"d_1 = 2 × 20",v:"40",u:"mm"},
  {t:"step",f:"d_2 = 2 × 50",v:"100",u:"mm"},
  {t:"step",f:"a = (40 + 100) / 2",v:"70",u:"mm",fin:1}]],
 g:{at:1,q:"Pitch diameters 40 mm and 100 mm. How far apart are the shafts?",o:[["70 mm",1,"Each shaft is one radius from where the circles touch: 20 + 50 = 70 mm."],["140 mm",0,"That adds the full diameters. Each shaft sits at its gear's centre, one radius from the touching point."]]}});
rc98("mech-gear-1b",4,{p:[
 {t:"p",x:"Tooth sides are curved. The curve is an **involute**: the path of a tight string's end as it unwinds from a spool."},
 {t:"p",x:"Involute teeth keep the speed ratio [[steady]] while they roll through contact."},
 {t:"p",x:"**Pressure angle**: how far the teeth's push tilts from the way the pitch circles move, usually 20°."},
 {t:"take",x:"Gears mesh only if both module and pressure angle match."}]});

/* 1b sits after mech-gear-2 in the unit (same level, so tree()'s stable sort keeps LS order) */
try{const _bu315=build;build=function(){const r=_bu315.apply(this,arguments);
 try{const b=LS.find(l=>l.id=="mech-gear-1b"),i2=LS.findIndex(l=>l.id=="mech-gear-2");
  if(b&&i2>=0){LS=LS.filter(l=>l!==b);LS.splice(LS.findIndex(l=>l.id=="mech-gear-2")+1,0,b)}}catch(e){}
 /* Work it out: the equations each new numeric question uses (keyed to the text, like QD30 everywhere) */
 try{const l=LS.find(x=>x.id=="mech-gear-1b");if(l&&typeof QH30=="function"){
  [[0,["d = m · N","da = d + 2·m"]],[2,["a = m · (N1 + N2) / 2"]]].forEach(([i,f])=>{const q=l.qs[i];if(q&&f.every(x=>typeof EQX!="object"||EQX[x]))QD30["mech-gear-1b#"+i]=[QH30(q.q),f]});
  const q0=l.qs[0];if(q0&&typeof MS277=="object")MS277["mech-gear-1b#0"]=[QH30(q0.q),"raw",[["d = m · N","d",{"m":0,"N":1}],["da = d + 2·m","da",{"d":"s0","m":0}]]]}}catch(e){}
 cr315();mv315();return r}}catch(e){}

/* ---------- 4. credit 1b to anyone who finished the old lesson 1 ---------- */
const CUT315=Date.UTC(2026,11,10,7,0,0); /* end of 2026-12-09, Mountain time */
function cr315(){try{if(!st)return;if(!st.t315)st.t315=Date.now(); /* first run of this build on this device (saved with the next save), so a later ship date still counts */
 if(!st.done||st.done["mech-gear-1"]===undefined||st.done["mech-gear-1b"]!==undefined||st.g1n315)return;
 const t=st.doneAt&&st.doneAt["mech-gear-1"];if(t&&!(t<Math.max(CUT315,st.t315)))return;
 st.done["mech-gear-1b"]=1;save()}catch(e){}}
try{const _ho315=home;home=function(){cr315();mv315();return _ho315.apply(this,arguments)}}catch(e){}
try{const _le315=learn;learn=function(){cr315();mv315();return _le315.apply(this,arguments)}}catch(e){}
try{const _pr315=practice;practice=function(){mv315();return _pr315.apply(this,arguments)}}catch(e){}

/* ---------- pictures: lesson 1 gets one per card, 1b reuses v205's tooth and string ---------- */
/* a meshing pair, 18 and 30 teeth, centred in a 300 × h box; T = pinion seconds per turn (0 = still) */
function pair315(o){o=o||{};const N1=18,N2=30,H=o.h||140,cy=H/2,ra1=N1/2+1,ra2=N2/2+1,a=(N1+N2)/2;
 const s=Math.min(250/(ra1+a+ra2),(H-8)/(2*ra2)),x1=150-(ra1+a+ra2)*s/2+ra1*s,x2=x1+a*s,r1=N1/2*s,r2=N2/2*s,T=o.T||0,O="var(--orange)";
 let g=gear180(x1,cy,N1,s,"var(--blue)",T,0,0,{bl:.05*s})+gear180(x2,cy,N2,s,"var(--tx)",T*N2/N1,1,180+180/N2,{bl:.05*s,fill:8});
 const tag=(x,y,t,c,anc)=>`<text x="${F180(x)}" y="${F180(y)}" text-anchor="${anc}" style="fill:${c};stroke:var(--s1);stroke-width:3.5px;paint-order:stroke;font-size:12px;font-weight:700">${t}</text>`;
 if(o.lab)g+=tag(x1-r1-s-6,cy+4,"pinion","var(--blue)","end")+tag(x2+r2+s+6,cy+4,"gear","var(--tx)","start");
 if(o.pc)g+=`<circle cx="${F180(x1)}" cy="${F180(cy)}" r="${F180(r1)}" style="fill:none;stroke:${O};stroke-width:1.8;stroke-dasharray:5 3"/><circle cx="${F180(x2)}" cy="${F180(cy)}" r="${F180(r2)}" style="fill:none;stroke:${O};stroke-width:1.8;stroke-dasharray:5 3"/><circle cx="${F180(x1+r1)}" cy="${F180(cy)}" r="3.4" style="fill:${O};stroke:none"/>`+tag(x1-r1-s-6,cy+4,"pitch","var(--orange)","end")+tag(x1-r1-s-6,cy+19,"circles","var(--orange)","end");
 return `<svg viewBox="0 0 300 ${H}" aria-label="${esc(o.aria||"Two meshing gears")}">${g}</svg>`}
/* one 20-tooth gear, module 2 mm, with its pitch diameter dimensioned (the card's worked example: d = 40 mm) */
function dia315(){const N=20,H=140,cx=150,cy=70,s=(H-12)/(N+2),r=N/2*s,O="var(--orange)";
 const tag=(x,y,t,c,anc)=>`<text x="${F180(x)}" y="${F180(y)}" text-anchor="${anc}" style="fill:${c};stroke:var(--s1);stroke-width:3.5px;paint-order:stroke;font-size:12px;font-weight:700">${t}</text>`;
 let g=gear180(cx,cy,N,s,"var(--blue)",0,0,90,{bl:.05*s})+`<circle cx="${cx}" cy="${cy}" r="${F180(r)}" style="fill:none;stroke:${O};stroke-width:1.8;stroke-dasharray:5 3"/>`+
  AR180(cx,cy,cx-r,cy,O,2)+AR180(cx,cy,cx+r,cy,O,2)+tag(cx,cy-9,"d = 40 mm",O,"middle")+
  tag(cx-r-s-8,cy+4,"pitch circle",O,"end")+tag(cx+r+s+8,cy-4,"N = 20","var(--tx)","start")+tag(cx+r+s+8,cy+12,"m = 2 mm","var(--tx)","start");
 return `<svg viewBox="0 0 300 ${H}" aria-label="A 20-tooth gear with its pitch diameter, 40 mm, marked across the dashed pitch circle">${g}</svg>`}
const FIG315={"mech-gear-1":{
  0:[()=>pair315({T:10,aria:"Two meshing gears turning together"}),"Turn one gear and the other turns with it."],
  1:[()=>pair315({lab:1,aria:"A small pinion meshing with a larger gear"}),""],
  2:[()=>pair315({pc:1,aria:"Two gears with their pitch circles drawn dashed, touching at one point"}),"The dashed pitch circles touch at one point and roll on each other."],
  3:[()=>dia315(),""]},
 "mech-gear-1b":{
  0:[()=>pair315({pc:1,aria:"Two gears with their pitch circles drawn dashed, touching at one point"}),""],
  1:[()=>tooth205(),"The blue gear’s teeth reach above and below its dashed pitch circle."],
  2:[()=>tooth205("bl"),"Backlash is drawn much larger than real."],
  4:[()=>invol205(),"The end of the string draws the curve of a tooth side."]}};
try{const _cs315=cardScreen;cardScreen=function(){const r=_cs315.apply(this,arguments);
 try{const m=SS&&SS.l&&!SS.qs&&FIG315[SS.l.id],f=m&&m[SS.ci],box=$(".lesson .cardbox");
  if(f&&box&&!$(".fig17"))box.insertAdjacentHTML("beforebegin",`<figure class="fig fig17 fig205">${f[0]()}${f[1]?`<figcaption>${f[1]}</figcaption>`:""}</figure>`)}catch(e){}return r}}catch(e){}

/* ---------- tap-to-define: 1b uses the Gears lesson-1 words; fill-blank letter hints ---------- */
try{ALL89.forEach(g=>{if(g.only&&g.only.has("mech-gear-1"))g.only.add("mech-gear-1b")})}catch(e){}
try{HL277["mech-gear-1"]="twice as:1,bigger:0";HL277["mech-gear-1b"]="deeper:0,steady:1"}catch(e){}

/* ---------- 5. the lab's Explain text, lesson 1 first ---------- */
/* lesson 1 teaches only d = m·N, so its lab card shows just the two pitch diameters; the tip diameter and centre
   distance readouts stay in 1b's lab card and the Lab tab (run() only fills readouts that exist) */
try{const D=DEMOS.gears180p,_ro315=D.ro;D.ro=function(){try{if(view=="lesson"&&SS&&SS.kind=="lesson"&&SS.l&&SS.l.id=="mech-gear-1"&&!SS.qs)
 return rof([["Pinion d₁","d1"],["Gear d₂","d2"]])}catch(e){}return _ro315.apply(this,arguments)}}catch(e){}
try{DEMOS.gears180p.hint="Same module, more teeth: a bigger gear, because d = m·N. A bigger module makes every tooth bigger (watch the scale bar). The two gears turn opposite ways, and their pitch circles touch and roll without slipping. Name a part to see it: the addendum (m) and dedendum (1.25 m) are the tooth above and below the pitch circle, and backlash is a small gap, drawn larger than real. Standard involute teeth with a 20° pressure angle; the pinion starts at 17 teeth, because fewer get undercut."}catch(e){}

try{NEWS.unshift({d:"2026-12-09",t:["Gears lesson 1 is shorter: four ideas with pictures, the gear lab and five questions. Tooth shape and spacing moved to a new short lesson in the Gears unit."]})}catch(e){}
try{TF48.unshift({b:"b315",k:"gear315",t:"Gears lesson 1, short",c:"Mechanical → Gears → Spur gears and their parts: 4 cards, each with a gear picture (the first turns), the lab, then 5 questions (pinion, pitch diameter 80 mm, which way the gear turns, what meshing gears share, a match). The lesson sheet says 5 questions · +50 XP. Then Tooth shape and spacing, after Ratio, speed and torque: 4 cards and 7 questions (tip diameter, backlash, centre distance, involute).",go:["lesson","mech-gear-1"]})}catch(e){}
