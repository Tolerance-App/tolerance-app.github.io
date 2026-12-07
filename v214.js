/* ===== v214 (2026-12-06): Design process, the new first unit of Design review =====
   docs/FIRST_UNITS_PLAN.md → chunk 3. The old opener (design1, two short cards) was weak.
   1. Four new lessons, new ids design-proc-1 … 4, section Design process. A build wrapper moves them ahead of the
      first Design review lesson (b180 pattern). Existing lessons, ids and question keys are untouched.
   2. Four demos: proc214m decision matrix, proc214f FMEA risk number, proc214w 5 whys and fishbone,
      proc214v test plan line.
   3. EQB.design.
   Numbers re-derived in comments next to each card and question. */
try{FB.ver="b214"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Design review starts with a new Design process unit: picking a concept, FMEA, finding root causes, then verification and test plans."]})}catch(e){}

const TX214=(x,y,s,a="middle",c="var(--mu)",w=600,fs=10)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" style="fill:${c};font-size:${fs}px;font-weight:${w}">${s}</text>`;
const RC214=(x,y,w,h,fill,stroke="none",rx=4)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;

/* ---------- demo 1: decision matrix ----------
   scores (cost, grip, simplicity): wheels 4,2,5; tracks 3,5,2; legs 1,4,1
   weights .5,.3,.2: 3.6, 3.4, 1.9.  weights .2,.6,.2: 3.0, 4.0, 2.8 */
try{DEMOS.proc214m={t:"Which rover drive?",
 hint:"Three ideas scored 1 to 5 (5 is best, so a high cost score means cheap). Wheels: cost 4, grip 2, simplicity 5. Tracks: 3, 5, 2. Legs: 1, 4, 1. The sliders are importance points, turned into weights that add to 1. Shift importance to grip and the winner changes.",
 ui:()=>slider("c","Cost importance",0,10,1,5)+slider("g","Grip importance",0,10,1,3)+slider("s","Simplicity importance",0,10,1,2),
 ro:()=>rof([["Weights (cost, grip, simple)","w"],["Leader","l"]]),
 run(v){const sum=v.c+v.g+v.s,w=sum?[v.c/sum,v.g/sum,v.s/sum]:[0,0,0];
  const C=[["Wheels",[4,2,5]],["Tracks",[3,5,2]],["Legs",[1,4,1]]].map(([n,a])=>[n,a.reduce((t,x,i)=>t+x*w[i],0)]);
  const best=Math.max(...C.map(x=>x[1])),win=C.filter(x=>best-x[1]<1e-9);let g="";
  C.forEach(([n,t],i)=>{const y=24+i*46,top=sum&&best-t<1e-9;g+=TX214(60,y+16,n,"end",top?"var(--tx)":"var(--mu)",700,12)+`<g stroke="none">`+RC214(70,y,180,22,"var(--s2)")+RC214(70,y,180*t/5,22,top?"var(--blue)":"var(--s3)")+`</g>`+TX214(290,y+16,sum?t.toFixed(2):"—","end","var(--tx)",700,12)});
  g+=TX214(70,172,"0")+TX214(250,172,"5")+TX214(160,172,"weighted score");
  return {svg:`<svg viewBox="0 0 300 180">${g}</svg>`,lab:{c:v.c+" pts",g:v.g+" pts",s:v.s+" pts"},out:{w:sum?w.map(x=>x.toFixed(2)).join(", "):"none",l:!sum?"—":win.length>1?"tie":win[0][0]}}}}}catch(e){}

/* ---------- demo 2: FMEA risk priority number ----------  default 9*2*3 = 54 */
try{DEMOS.proc214f={t:"Score a failure",
 hint:"Each score runs 1 to 10: severity (how bad), occurrence (how often), detection (10 means you'd almost never catch it first). RPN = S × O × D. A severity of 9 or 10 gets attention even when the product is small. Some industries (automotive AIAG and VDA, since 2019) use priority tables instead of RPN.",
 ui:()=>slider("S","Severity",1,10,1,9)+slider("O","Occurrence",1,10,1,2)+slider("D","Detection (10 = hard)",1,10,1,3),
 ro:()=>rof([["RPN","r"],["First look","f"]]),
 run(v){const S=v.S,O=v.O,D=v.D,R=S*O*D;let g="";
  [["S",S,S>=9?"var(--bad)":"var(--blue)"],["O",O,"var(--blue)"],["D",D,"var(--blue)"]].forEach(([n,x,c],i)=>{const y=14+i*30;g+=TX214(26,y+14,n,"middle","var(--tx)",700,12)+`<g stroke="none">`+RC214(42,y,220,18,"var(--s2)")+RC214(42,y,22*x,18,c)+`</g>`+TX214(284,y+14,x,"end","var(--tx)",700,12)});
  g+=TX214(26,126,"RPN","middle","var(--tx)",700,12)+`<g stroke="none">`+RC214(42,112,220,18,"var(--s2)")+RC214(42,112,Math.max(2,220*R/1000),18,"var(--orange)")+`</g>`+TX214(284,126,R,"end","var(--tx)",700,12)+TX214(262,146,"max 1000","end")+
   TX214(150,166,S>=9?"high severity: act, whatever the RPN":"rank by RPN with the others",  "middle",S>=9?"var(--bad)":"var(--mu)",700,10);
  return {svg:`<svg viewBox="0 0 300 176">${g}</svg>`,lab:{S:""+S,O:""+O,D:""+D},out:{r:""+R,f:S>=9?"severity":"RPN rank"}}}}}catch(e){}

/* ---------- demo 3: 5 whys and fishbone ---------- */
try{DEMOS.proc214w={t:"Dig for the cause",
 hint:"A pump on a test rig stops. Each 'why' goes one level deeper; fixing a shallow level only buys time. Stop where you can change something that keeps it from coming back. The fishbone lists six places to look so you don't chase only the first idea. Five whys is a habit, not a rule.",
 ui:()=>pickc("m","Tool",[[0,"5 whys"],[1,"Fishbone"]],0)+slider("n","Whys asked (5 whys)",0,4,1,0),
 ro:()=>rof([["Fix here","f"],["Comes back?","b"]]),
 run(v){const n=Math.round(v.n);let g="";
  const chain=["Pump stopped","Its fuse blew","Motor drew too much current","Bearing seized","No greasing task in the schedule"];
  const fix=["restart it","replace the fuse","replace the motor","replace the bearing","add the greasing task"];
  if(Math.round(v.m)==0){chain.forEach((t,i)=>{const y=8+i*38,on=i<=n,last=i==n;
    g+=RC214(40,y,220,26,last?"color-mix(in srgb,var(--blue) 30%,var(--s2))":"var(--s2)",last?"var(--blue)":"var(--line)",6)+TX214(150,y+17,on?t:"why?","middle",on?"var(--tx)":"var(--mu)",on?700:600,11);
    if(i<4)g+=`<path d="M150 ${y+27}V${y+37}" stroke="var(--mu)" stroke-width="1.5"/>`})}
  else{g+=`<path d="M20 100H226" stroke="var(--tx)" stroke-width="2"/>`+RC214(228,84,66,32,"var(--s2)","var(--blue)",6)+TX214(261,104,"stopped","middle","var(--tx)",700,10);
   [["People",50],["Method",118],["Machine",186]].forEach(([t,x])=>{g+=`<path d="M${x} 38L${x+28} 100" stroke="var(--mu)" stroke-width="1.4"/>`+TX214(x,30,t,"middle","var(--tx)",700,11)});
   [["Material",50],["Measurement",118],["Environment",196]].forEach(([t,x])=>{g+=`<path d="M${x} 162L${x+28} 100" stroke="var(--mu)" stroke-width="1.4"/>`+TX214(x,176,t,"middle","var(--tx)",700,10)})}
  const fb=Math.round(v.m)==1;
  return {svg:`<svg viewBox="0 0 300 196">${g}</svg>`,lab:{n:""+n},out:{f:fb?"find evidence first":fix[n],b:fb?"depends":n<4?"likely":"much less likely"}}}}}catch(e){}

/* ---------- demo 4: pass or fail ----------  flight 17.4 vs >=15: margin 2.4 min = 16 %; mass 1.84 vs <=2.0: 0.16 kg = 8 % */
try{DEMOS.proc214v={t:"Pass or fail?",
 hint:"Two lines of a test plan. A requirement you can check has a number, a method and a pass criterion written before the test. Margin is how far the result is on the good side of the limit; a negative margin is a fail. Measurement uncertainty is ignored here; a real plan states it.",
 ui:()=>pickc("k","Requirement",[[0,"Fly ≥ 15 min"],[1,"Mass ≤ 2.0 kg"]],0)+slider("m","Result (% of limit)",70,130,1,116),
 ro:()=>rof([["Measured","v"],["Margin","g"],["Result","r"]]),
 run(v){const k=Math.round(v.k),L=k?2:15,u=k?" kg":" min",x=L*v.m/100,mg=k?L-x:x-L,ok=mg>=-1e-9,c=ok?"var(--ok)":"var(--bad)",X=p=>20+(p-70)/60*260;
  let g=`<g stroke="none">`+RC214(k?X(70):X(100),70,X(130)-X(100),30,"color-mix(in srgb,var(--ok) 22%,var(--s2))")+`</g><path d="M20 85H280" stroke="var(--mu)" stroke-width="1.2"/><path d="M${X(100)} 62V108" stroke="var(--tx)" stroke-width="2"/>`+
   TX214(X(100),124,"limit "+L+u,"middle","var(--tx)",700,11)+`<path d="M${X(v.m)} 68l-6 -11h12z" fill="${c}" stroke="none"/>`+TX214(Math.max(32,Math.min(268,X(v.m))),50,sig(x,3)+u,"middle",c,700,12)+
   TX214(150,24,k?"Mass shall be 2.0 kg or less":"Shall fly 15 min or more","middle","var(--tx)",700,12)+TX214(150,150,(k?"method: inspection (weigh it)":"method: test flight"),"middle","var(--mu)",600,10)+TX214(150,172,ok?"PASS":"FAIL","middle",c,700,15);
  return {svg:`<svg viewBox="0 0 300 184">${g}</svg>`,lab:{m:v.m+" %"},out:{v:sig(x,3)+u,g:sig(Math.abs(mg)<1e-9?0:mg,3)+u,r:ok?"pass":"fail"}}}}}catch(e){}

/* ---------- equations ---------- */
try{EQB.design={t:"Design process",e:[["Weighted score","total = Σ weight · score","weights sum to 1"],["Risk priority number","RPN = S · O · D","severity, occurrence, detection, each 1 to 10"],
 ["Margin to a minimum","margin = measured − limit","pass if 0 or more"],["Margin to a maximum","margin = limit − measured","pass if 0 or more"]]}}catch(e){}

/* ---------- lessons ---------- */
const L214=(id,lv,title,req,plain,demo,cards,qs)=>({id,sub:"design",subName:"Design review",field:"Mechanical",section:"Design process",branch:"Design process",lv,title,req,plain,cards,eqs:["design"],demo,qs});
const XL214=[
/* ===== 1: decision matrix ===== */
L214("design-proc-1",1,"Picking a concept: the decision matrix",[],"When a team has several ideas, a simple table with weights turns an argument into a comparison you can check.","proc214m",[
 "A decision matrix lists the criteria that matter, such as cost, grip and simplicity, and scores every concept on each one, for example 1 to 5.",
 "Each criterion gets a weight, and the weights add to 1. A concept's total is the sum of weight times score.",
 "With weights 0.5 cost, 0.3 grip and 0.2 simplicity, wheels scoring 4, 2 and 5 total 3.6; tracks scoring 3, 5 and 2 total 3.4.",
 "Move the weights to 0.2, 0.6, 0.2 and tracks win 4.0 to 3.0. Agree on weights before scoring, and treat close totals as a tie to investigate."],[
 /* 0 */ {t:"mc",q:"Your team has three robot ideas and everyone backs a different one. What helps most?",ans:"Agree what matters, then score each idea against it",wrong:["Build whichever was suggested first","Let the loudest person choose","Merge all three into one design"],why:"Agreed criteria let people compare the same things. Order of suggestion and volume say nothing about the design, and merging three ideas usually keeps the cost of all of them."},
 /* 1 · 0.6*5 + 0.4*2 = 3.8 */ {t:"fill",q:"Weights are 0.6 and 0.4. A concept scores 5 and 2. What is its weighted total?",a:3.8,tol:.005,unit:"",why:"0.6 × 5 + 0.4 × 2 = 3.0 + 0.8 = 3.8. Adding the scores gives 7, and a plain average gives 3.5, which ignores the weights."},
 /* 2 · 1 - 0.45 - 0.35 = 0.2 */ {t:"fill",q:"Three weights must add to 1. Two are 0.45 and 0.35. What is the third?",a:.2,tol:.01,unit:"",why:"1 − 0.45 − 0.35 = 0.20."},
 /* 3 */ {t:"order",q:"Put the steps of a decision matrix in order.",items:["List the criteria","Give each a weight","Score every concept","Multiply, add and compare"],why:"Weights come before scores so nobody tunes them to favour an idea they already like."},
 /* 4 */ {t:"mc",q:"After seeing the totals, a teammate raises a weight until their idea wins. What is wrong?",ans:"Weights were bent to fit the answer",wrong:["Weights may never be changed","The scores should have been doubled","Nothing, that is the purpose"],why:"The matrix is only useful if weights reflect what the project needs. Weights can change for a real reason, stated openly, but not to rescue a favourite, and doubling the scores would not undo that."},
 /* 5 */ {t:"mc",q:"Two concepts total 3.62 and 3.58. What is the sensible reading?",ans:"Effectively a tie: check the weights and test the doubtful scores",wrong:["3.62 is clearly better","Pick 3.58 to be careful","The method has failed"],why:"Scores are judgements, so a 0.04 gap is inside their uncertainty. Neither a small lead nor a small lag decides it. A near tie is a result, not a failure of the method: look at what would flip it."},
 /* 6 */ {t:"mc",q:"Tracks total 4.1 and wheels 4.0, but the grip score was a guess. What next?",ans:"Test grip, since a small change in that score could flip the winner",wrong:["Choose tracks and close the question","Drop grip from the criteria","Add concepts until one wins by a lot"],why:"A 0.1 lead resting on a guess is not settled. Closing now trusts the guess, dropping a criterion that matters hides it, and more concepts don't improve the doubtful score."}]),
/* ===== 2: FMEA ===== */
L214("design-proc-2",1,"FMEA: what could go wrong",["design-proc-1"],"Before building, list the ways the design could fail and decide which ones to fix first.","proc214f",[
 "FMEA means failure modes and effects analysis. A row names a failure mode (how it fails), its effect (what happens then) and its cause (why).",
 "Each row gets three scores from 1 to 10: severity, occurrence (how likely) and detection, where 10 means you would almost never catch it in time.",
 "The risk priority number is RPN = S × O × D. A drone's propeller nut loosening might score 9, 3, 4 for an RPN of 108.",
 "Do not rank by RPN alone. Severity 10 with 2 and 2 gives only 40, but if it can hurt someone it comes before a 3, 7, 7 nuisance at 147."],[
 /* 0 */ {t:"match",q:"A drone: match each FMEA word to its example.",pairs:[["Failure mode","Propeller nut comes loose"],["Effect","Drone falls"],["Cause","Vibration with no thread locker"]],why:"The mode is what breaks, the effect is what follows, and the cause is why it broke. Swapping cause and effect sends the fix to the wrong place."},
 /* 1 · 8*3*5 = 120 */ {t:"fill",q:"Severity 8, occurrence 3, detection 5. What is the RPN?",a:120,tol:.001,unit:"",why:"RPN = 8 × 3 × 5 = 120. Adding gives 16."},
 /* 2 · 6*4*7 = 168; 6*4*2 = 48 */ {t:"fill",q:"A failure has S = 6, O = 4, D = 7. A new sensor improves detection to D = 2. What is the new RPN?",a:48,tol:.001,unit:"",why:"6 × 4 × 2 = 48, down from 168. A sensor changes detection, not how bad or how often the failure is."},
 /* 3 */ {t:"mc",q:"What does a detection score of 10 mean?",ans:"The problem is very unlikely to be caught before it matters",wrong:["It is certain to be caught","The failure is very severe","It happens all the time"],why:"The detection scale runs backwards from what people expect: high is bad. Severity and occurrence have their own scores."},
 /* 4 · 9*2*3=54, 4*6*6=144, 2*9*6=108, 3*5*8=120 */ {t:"mc",q:"Which should be acted on first?",ans:"S 9, O 2, D 3 (RPN 54): a battery that can catch fire",wrong:["S 4, O 6, D 6 (RPN 144): a sticky button","S 2, O 9, D 6 (RPN 108): a faded label","S 3, O 5, D 8 (RPN 120): a slow start-up"],why:"A severity of 9 can injure someone, so it comes first even with the smallest RPN. The others are larger numbers on far less serious outcomes."},
 /* 5 */ {t:"mc",q:"When is an FMEA most useful?",ans:"Early, while the design can still change cheaply",wrong:["Only after a failure in the field","After the parts are shipped","Only for software"],why:"It exists to find failures before they happen. After a failure you do a root cause analysis, and it applies to hardware, processes and software."},
 /* 6 */ {t:"mc",q:"In the row 'seal cracks, coolant leaks, wrong rubber for hot oil', what is the cause?",ans:"Wrong rubber for hot oil",wrong:["Seal cracks","Coolant leaks","The engine gets repaired"],why:"The cracked seal is the failure mode, the leak is its effect, and the material choice is why. A repair is not part of the row."},
 /* 7 */ {t:"mc",q:"Why not simply sort an FMEA by RPN and work down the list?",ans:"A severe failure can have a small RPN and still need action first",wrong:["RPN is always the same for every row","Severity is not part of RPN","Large RPNs never matter"],why:"Multiplying lets rare, easy-to-spot failures hide a dangerous outcome. RPNs differ between rows, severity is one of its three factors, and large ones still deserve attention."}]),
/* ===== 3: root cause ===== */
L214("design-proc-3",2,"Root cause: 5 whys and fishbone",["design-proc-2"],"Fixing what you can see often lets the problem return. Keep asking why until you reach something you can change.","proc214w",[
 "A symptom is what you notice; a cause is what produced it. A pump stopped is a symptom, and a blown fuse is only the first layer.",
 "5 whys asks why repeatedly: fuse blew, because the motor drew too much current, because a bearing seized, because nobody was scheduled to grease it. Check each answer with evidence.",
 "Stop at a cause you can act on, one whose fix prevents it coming back. Five is a habit, not a rule.",
 "A fishbone diagram spreads the search: people, method, machine, material, measurement and environment. Counting records helps: if 26 of 40 failures share one connector, start there."],[
 /* 0 */ {t:"mc",q:"A lamp keeps blowing fuses. Which is only treating the symptom?",ans:"Fitting a new fuse each time",wrong:["Finding the damaged wire that shorts","Fixing the strain on the cable that damaged it","Checking why the wire gets pinched"],why:"A new fuse restores light but leaves the short in place. The other choices go after what makes the fuse blow."},
 /* 1 */ {t:"order",q:"Order this 5-whys chain from symptom to root.",items:["The pump stopped","Its fuse blew","The motor drew too much current","A bearing seized","No greasing task was scheduled"],why:"Each line answers why the one above it happened. The missing task is where a change prevents a repeat."},
 /* 2 · 18/45 = 0.40 */ {t:"fill",q:"Of 45 recorded failures, 18 involve the same cable. What percentage is that?",a:40,tol:.005,unit:"%",why:"18 / 45 = 0.40 = 40 %. Dividing the other way gives 250 %, which can't be a share."},
 /* 3 · 12/48 = 0.25 */ {t:"fill",q:"Of 48 rejected parts, 12 were mis-measured because a gauge drifted. What percentage is that?",a:25,tol:.005,unit:"%",why:"12 / 48 = 25 %. Using 12 % reads the count as a percentage."},
 /* 4 */ {t:"match",q:"Match each finding to its fishbone branch.",pairs:[["New operator was never shown the step","People"],["Torque step is missing from the instructions","Method"],["Gauge reads 0.1 mm high","Measurement"],["Shop floor swings by 15 °C","Environment"]],why:"The branches are prompts: training is people, the written procedure is method, a bad gauge is measurement, and temperature is environment."},
 /* 5 */ {t:"mc",q:"When should you stop asking why?",ans:"At a cause you can change so the problem doesn't return",wrong:["Exactly after the fifth why","At the first person to blame","As soon as the machine runs again"],why:"The count is only a habit. Blaming a person hides the process that let it happen, and a running machine only means the symptom is gone."},
 /* 6 */ {t:"mc",q:"Welds started cracking when a new batch of steel arrived. Which fishbone branch do you check first?",ans:"Material",wrong:["People","Environment","Measurement"],why:"The timing points at the steel itself. Operators, shop conditions and gauges are still worth a look, but nothing suggests they changed."}]),
/* ===== 4: V&V and test plans ===== */
L214("design-proc-4",2,"Verification, validation and test plans",["design-proc-3"],"Two different questions: did we build what we wrote down, and did we write down what people need?","proc214v",[
 "Verification asks: did we build it right? It checks the product against each written requirement.",
 "Validation asks: did we build the right thing? It checks the product against the real need, usually with the real user in realistic conditions.",
 "Verification methods: test (measure while operating), analysis (calculate or simulate), inspection (look or measure without operating) and demonstration (operate and watch).",
 "A test plan line gives the requirement, the method and the pass criterion before testing: fly 15 min or more with 200 g, by test flight, pass if all three flights reach 15 min. A 17.4 min flight has 2.4 min margin."],[
 /* 0 */ {t:"mc",q:"A water bottle must not leak. You fill it, turn it upside down and watch. What are you checking?",ans:"That it meets a requirement (verification)",wrong:["That people want a bottle","That it can be sold at a profit","How much it costs to make"],why:"Holding the product against a stated requirement is verification. Whether people want it, profit and cost are different questions."},
 /* 1 */ {t:"mc",q:"A sensor meets every spec, but nurses can't use it with gloves on. What failed?",ans:"Validation",wrong:["Verification","The inspection record","The drawing scale"],why:"It was built to the written spec (verification passed) but does not meet the real need, which is what validation checks. Inspection records and drawing scale say nothing about whether nurses can use it."},
 /* 2 · (18.3-15) = 3.3; 3.3/15 = 22 % */ {t:"fill",q:"The requirement is at least 15 min of flight. A test gives 18.3 min. What is the margin in percent of the requirement?",a:22,tol:.01,unit:"%",why:"(18.3 − 15) / 15 = 0.22 = 22 %. Dividing by 18.3 gives 18.0 %, which is measured against the result, not the requirement."},
 /* 3 · 2.00 - 1.84 = 0.16 */ {t:"fill",q:"Mass must be 2.00 kg or less. The part weighs 1.84 kg. What is the margin?",a:.16,tol:.01,unit:"kg",why:"For a maximum, margin = limit − measured = 2.00 − 1.84 = 0.16 kg."},
 /* 4 */ {t:"match",q:"Match each method to its example.",pairs:[["Test","Load a hook and measure how far it deflects"],["Analysis","Calculate the stress from the loads"],["Inspection","Check a label is present"],["Demonstration","Show the lid opens one-handed"]],why:"Test measures under operating conditions, analysis computes, inspection examines without operating, demonstration operates and watches for a yes or no."},
 /* 5 */ {t:"spot",q:"Which part of this test plan line is not checkable?",lines:["Requirement: the drone shall be reasonably quiet","Method: test with a sound level meter","Distance: 3 m from the drone","Record the reading in dB(A)"],bad:0,why:"'Reasonably quiet' has no limit, so no reading can pass or fail it. Write a number, such as 70 dB(A) or less at 3 m."},
 /* 6 */ {t:"mc",q:"You can't load a bridge to destruction, so you compute its stresses from a model. Which method is this?",ans:"Analysis",wrong:["Test","Inspection","Demonstration"],why:"Calculating or simulating is analysis. Test and demonstration need the item operating, and inspection only examines it."},
 /* 7 */ {t:"mc",q:"Which requirement can a test plan pass or fail?",ans:"The pump shall deliver at least 12 L/min",wrong:["The pump shall be powerful","The pump should feel reliable","The pump shall be easy to love"],why:"Only a number with a unit gives a pass criterion. 'Powerful', 'feel reliable' and 'easy to love' leave people arguing after the test."}])];
try{XL214.forEach(l=>{if(!BUNDLE.some(b=>b&&b.id==l.id))BUNDLE.push(l)})}catch(e){}

/* ---------- reveal cards (index 0 is the plain card) ---------- */
rc98("design-proc-1",0,{p:[
 {t:"p",x:"A team has several ideas and everyone has a favourite."},
 {t:"take",x:"A weighted table turns the argument into a comparison you can check."}]});
rc98("design-proc-1",1,{p:[
 {t:"p",x:"List the **criteria** that matter, then score every concept on each, say 1 to 5."},
 {t:"tbl",head:["Rover","Cost","Grip","Simple"],rows:[["Wheels","4","2","5"],["Tracks","3","5","2"]]},
 {t:"take",x:"5 is best, so a high cost score means [[cheap]]."}]});
rc98("design-proc-1",2,{p:[
 {t:"p",x:"Each criterion gets a **weight** for how much it matters."},
 {t:"eq",eq:"total = Σ w s",cap:"weights w add to 1; s is the score on that criterion",vars:[["w","weight"],["s","score"]]},
 {t:"take",x:"A heavier weight makes that criterion count [[more]]."}]});
/* .5*4+.3*2+.2*5 = 3.6;  .5*3+.3*5+.2*2 = 3.4 */
rc98("design-proc-1",3,{p:[
 {t:"p",x:"Weights: cost 0.5, grip 0.3, simplicity 0.2."},
 {t:"step",f:"0.5×4 + 0.3×2 + 0.2×5",v:"3.6",u:"wheels"},
 {t:"step",f:"0.5×3 + 0.3×5 + 0.2×2",v:"3.4",u:"tracks",fin:1}]});
/* .2*3+.6*5+.2*2 = 4.0; .2*4+.6*2+.2*5 = 3.0 */
rc98("design-proc-1",4,{p:[
 {t:"p",x:"Now the rover must cross mud, so the weights become cost 0.2, grip 0.6, simplicity 0.2."},
 {t:"pc",l:"Tracks",c:"grip counts most",v:"4.0"},
 {t:"pc",l:"Wheels",c:"same scores as before",v:"3.0"},
 {t:"take",x:"Agree weights before scoring, and treat close totals as a tie."}],
 g:{at:1,q:"With grip weighted 0.6, who wins?",o:[["Tracks",1,"Right: they score 5 on grip, which now dominates."],["Wheels",0,"Wheels score only 2 on grip, and grip now counts most."]]}});

rc98("design-proc-2",0,{p:[
 {t:"p",x:"Every design can fail somehow."},
 {t:"take",x:"Better to list the ways [[before]] building, then fix the worst first."}]});
rc98("design-proc-2",1,{p:[
 {t:"p",x:"**FMEA**: failure modes and effects analysis. One row per way of failing."},
 {t:"term",s:"M",x:"**Mode**: propeller nut comes loose."},
 {t:"term",s:"E",x:"**Effect**: the drone falls."},
 {t:"term",s:"C",x:"**Cause**: vibration, no thread locker."}]});
rc98("design-proc-2",2,{p:[
 {t:"p",x:"Three scores, each 1 to 10:"},
 {t:"term",s:"S",x:"**Severity**: how bad the effect is."},
 {t:"term",s:"O",x:"**Occurrence**: how likely it is."},
 {t:"term",s:"D",x:"**Detection**: 10 means you'd almost [[never]] catch it in time."}]});
/* 9*3*4 = 108 */
rc98("design-proc-2",3,{p:[
 {t:"eq",eq:"RPN = S × O × D",cap:"risk priority number, from 1 to 1000"},
 {t:"vt",l:"Loose prop nut: 9, 3, 4",v:"108",u:""},
 {t:"rel",x:"A better check lowers D, and with it the RPN."}]});
/* 10*2*2 = 40; 3*7*7 = 147 */
rc98("design-proc-2",4,{p:[
 {t:"pc",l:"Brake can fail",c:"10 × 2 × 2",v:"40"},
 {t:"pc",l:"Noisy fan",c:"3 × 7 × 7",v:"147"},
 {t:"take",x:"The brake comes first: high **severity** outranks a bigger RPN."}],
 g:{at:2,q:"Which should the team fix first?",o:[["The brake",1,"Right: severity 10 can hurt someone."],["The fan, RPN is higher",0,"RPN alone hides how bad the outcome is."]]}});

rc98("design-proc-3",0,{p:[
 {t:"p",x:"Fix only what you can see and the problem often returns."},
 {t:"take",x:"Keep asking why until you reach something you can change."}]});
rc98("design-proc-3",1,{p:[
 {t:"term",s:"S",x:"**Symptom**: what you notice. The pump stopped."},
 {t:"term",s:"C",x:"**Cause**: what produced it. A fuse blew, but why?"},
 {t:"take",x:"The first answer is rarely the [[deepest]] one."}]});
rc98("design-proc-3",2,{p:[
 {t:"p",x:"**5 whys**: ask why, then why again."},
 {t:"chain",items:["Fuse blew","Too much current","Bearing seized","No greasing task"],hl:3},
 {t:"take",x:"Check every link with [[evidence]], or the chain is only a story."}]});
rc98("design-proc-3",3,{p:[
 {t:"p",x:"Stop at a cause you can act on."},
 {t:"pc",l:"New fuse",c:"treats the symptom",v:"returns",warn:1},
 {t:"pc",l:"Add the greasing task",c:"acts on the root",v:"prevents"},
 {t:"take",x:"Five is a habit, not a rule."}],
 g:{at:1,q:"Only the fuse is replaced. The pump will likely…",o:[["Stop again",1,"Right: the seized bearing still overloads the motor."],["Be fixed",0,"The fuse did its job. What overloaded it is still there."]]}});
/* 26/40 = 65 % */
rc98("design-proc-3",4,{p:[
 {t:"p",x:"A **fishbone** diagram makes you look in six places:"},
 {t:"p",x:"People, method, machine, material, measurement, environment."},
 {t:"vt",l:"26 of 40 failures share one connector",v:"65",u:"%"},
 {t:"rel",x:"Count the records and start with the [[largest]] share."}]});

rc98("design-proc-4",0,{p:[
 {t:"p",x:"Two different questions."},
 {t:"take",x:"Did we build what we wrote down? And did we write down what people [[need]]?"}]});
rc98("design-proc-4",1,{p:[
 {t:"p",x:"**Verification**: did we build it right?"},
 {t:"p",x:"It holds the product against each written [[requirement]]."}]});
rc98("design-proc-4",2,{p:[
 {t:"p",x:"**Validation**: did we build the right thing?"},
 {t:"p",x:"It holds the product against the real need, with real users in realistic conditions."},
 {t:"take",x:"A product can pass verification and still [[fail]] validation."}]});
rc98("design-proc-4",3,{p:[
 {t:"tbl",head:["Method","You…"],rows:[["Test","measure while it works"],["Analysis","calculate or simulate"],["Inspection","look, without operating"],["Demonstration","operate and watch"]]},
 {t:"take",x:"Pick the method [[before]] the work starts, so the evidence gets planned."}]});
/* 17.4 - 15 = 2.4 */
rc98("design-proc-4",4,{p:[
 {t:"p",x:"A test plan line: requirement, method, pass criterion."},
 [{t:"vt",l:"Requirement, with 200 g payload",v:"≥ 15",u:"min"},{t:"vt",l:"Pass if all 3 test flights reach",v:"15",u:"min"}],
 {t:"vt",l:"Shortest of the 3 flights",v:"17.4",u:"min"},
 {t:"vt",l:"Margin = 17.4 − 15",v:"2.4",u:"min"},
 {t:"take",x:"Write the pass criterion before testing, so the result can't move it."}]});

/* ---------- Design process is unit 1 of Design review ---------- */
try{const _bu214=build;build=function(){const r=_bu214.apply(this,arguments);
 try{const g=LS.filter(l=>/^design-proc-\d$/.test(l.id));if(g.length){LS=LS.filter(l=>!g.includes(l));const i=LS.findIndex(l=>l.sub=="design");LS.splice(i<0?LS.length:i,0,...g)}}catch(e){}
 return r}}catch(e){}
