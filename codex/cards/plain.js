/* ===== Codex: reveal cards for Engineer, translated (against b162) =====
   1. All 14 cards of translated-jobs and translated-words as reveal cards (rc98, format in v98.js;
      style catalogue in docs/LEARNING_DESIGN.md).
      Guess on 4 cards (jobs 2, 4; words 3, 5), Fill on 4 (jobs 3, 6; words 1, 2), 6 with neither. */

/* ---------- translated-jobs · Who does what ---------- */
/* 0 · Plain text, no interaction. */
rc98("translated-jobs",0,{p:[
 {t:"p",x:"A handheld device has a case, a circuit board that connects its electronic parts and code that tells it what to do."},
 {t:"p",x:"Different engineers work on different parts of the same device. Their work has to fit together."}]});

/* 1 · Plain text with example, no interaction. */
rc98("translated-jobs",1,{p:[
 {t:"p",x:"**Mechanical engineers** design the physical parts. They decide what shape the parts should be and how to make them."},
 {t:"p",x:"They check whether parts can take the forces on them, where heat goes and whether moving parts have room to move."},
 {t:"p",x:"On a handheld device, they might design a case that can take a drop and still open for repair."}]});

/* 2 · Plain text, Guess (electrical engineering checks power and signals on the board). */
rc98("translated-jobs",2,{p:[
 {t:"p",x:"A device turns off whenever its motor starts, even though the battery still has charge. The team suspects that power to the board drops."},
 {t:"p",x:"An **electrical engineer** checks power on the board. Electrical engineers design circuits, paths that deliver power and carry signals, or messages between parts."},
 {t:"p",x:"They might check whether starting the motor leaves the board with too little power to stay on."}],
 g:{at:1,q:"Who would lead the check on power reaching the board?",o:[
  ["Mechanical engineer",0,"The motor's moving parts are a mechanical concern. The power reaching the board is an electrical concern."],
  ["Electrical engineer",1,"Power delivery to the board is part of the electrical design."]]}});

/* 3 · Definition with example, Fill "inside". */
rc98("translated-jobs",3,{p:[
 {t:"p",x:"**Firmware** is code that runs [[inside]] the device and works directly with its physical parts, or hardware."},
 {t:"p",x:"When you press a button, the code on the board can read that signal and tell a light to turn on."},
 {t:"p",x:"A firmware engineer decides what the device does with the signals its circuits carry."}]});

/* 4 · Scenario → definition, Guess (teams need a shared signal connection). */
rc98("translated-jobs",4,{p:[
 {t:"p",x:"One board sends a temperature reading to another board over a wire. A different team designs each board."},
 {t:"p",x:"The teams need to agree where the wire connects. An **interface** is where parts meet and how they interact there."},
 {t:"p",x:"**Systems engineers** coordinate those agreements and the **requirements**, the things the whole device must do."}],
 g:{at:1,q:"What must both teams agree on to send the reading?",o:[
  ["Where the signal wire connects",1,"Both teams must connect the wire at the points that send and receive the reading."],
  ["Where every part on each board goes",0,"Each team can lay out its own board once both teams agree how to connect them."]]}});

/* 5 · Definitions with examples, no interaction. */
rc98("translated-jobs",5,{p:[
 {t:"p",x:"**Test engineers** check whether a design meets its requirements. They look for failures under conditions the device is meant to handle."},
 {t:"p",x:"They might try starting it in the cold and record whether it starts as required."},
 {t:"p",x:"**Board bring-up** means getting a new board working. The team powers it up for the first time and checks its functions one by one."}]});

/* 6 · Workplace phrases, Fill "until". */
rc98("translated-jobs",6,{p:[
 {t:"p",x:"“I spent all day in bring-up.” I was getting a new board working."},
 {t:"p",x:"“We're blocked on the vendor.” Work waits [[until]] the supplier provides what we need."},
 {t:"p",x:"Testing, for example, can start once the cables arrive."},
 {t:"p",x:"“Interface problem? Ask systems.” Check how the parts connect."},
 {t:"p",x:"A **design review** looks for design problems. A **board respin** revises the board. A **regression run** rechecks existing features after a change."}]});

/* ---------- translated-words · Dinner-table decoder ---------- */
/* 0 · Plain text, no interaction. */
rc98("translated-words",0,{p:[
 {t:"p",x:"An engineer hears that a part from the supplier won't fit."},
 {t:"p",x:"Was the part made outside the allowed limits? Did the supplier use the current drawing? The words in this lesson help you follow the conversation."}]});

/* 1 · Definition with example, Fill "within". */
rc98("translated-words",1,{p:[
 {t:"p",x:"A **spec**, short for **specification**, is a written set of requirements. It can say how big a part can be or what the product must do."},
 {t:"p",x:"A measurement is **in spec** when it falls [[within]] the limits the spec allows."},
 {t:"p",x:"A width within the limits is **in spec**. A width outside them is **out of spec**."}]});

/* 2 · Definition → compare pair, Fill "above and below". In SI: 0.01000 ± 0.00010 m gives 0.00990–0.01010 m. The signed offsets for 0.01008 m and 0.01012 m are +0.00008 m and +0.00012 m. */
rc98("translated-words",2,{p:[
 {t:"p",x:"A **tolerance** sets how far a size may vary from its target. In this example the same allowance applies [[above and below]] the target."},
 {t:"p",x:"Here, ±0.10 mm means 0.10 mm either way from 10.00 mm. The allowed range is 9.90 mm to 10.10 mm, including both limits."},
 [{t:"pc",l:"In spec",c:"within the allowed range",v:"10.08 mm"},
  {t:"pc",l:"Out of spec",c:"above the upper limit",v:"10.12 mm",warn:1}]]});

/* 3 · Worked example, Guess (compare spare power with demand). 12.0 W − 10.0 W = 2.0 W of example headroom; 2.0/10.0 = 0.200 = 20.0% = 1/5; 2.0/12.0 ≈ 16.7%. Values are illustrative. */
rc98("translated-words",3,{p:[
 {t:"p",x:"**Margin** is spare room beyond what the design needs. A device needs 10.0 watts (W). Its supply can deliver 12.0 W."},
 [{t:"p",x:"Here, divide the spare power by the power the device needs."},
  {t:"step",f:"(12.0 − 10.0) / 10.0",v:"20.0%",u:"",fin:1}],
 {t:"take",x:"The supply can deliver 20.0% more power than the device needs."}],
 g:{at:1,q:"The team calls the spare 2.0 W a 20.0% margin. What did they compare the spare power with?",o:[
  ["The 12.0 W available",0,"That gives 16.7% of the supply's capacity. The team's 20.0% uses the power the device needs."],
  ["The 10.0 W needed",1,"The spare 2.0 W is one fifth of the 10.0 W the device needs."]]}});

/* 4 · Definition with example, no interaction. Under the example’s A, B, C sequence, B is second and C is third. */
rc98("translated-words",4,{p:[
 {t:"p",x:"A **rev**, short for **revision**, identifies a version of a design. Teams can label revisions with letters or numbers."},
 {t:"p",x:"If a team starts at rev A and goes one letter at a time, B is the second version and C is the third. A revision can fix a problem or add a feature."},
 {t:"p",x:"A **lot** identifies a batch made together. Many lots can use the same revision. A **tier** is a level in a product range, such as basic or premium."}]});

/* 5 · Scenario → terms, Guess (cause versus temporary recovery). */
rc98("translated-words",5,{p:[
 {t:"p",x:"A device keeps shutting off when the table it's mounted on shakes. The team looks for the reason."},
 {t:"p",x:"The power plug shakes loose and cuts power. The missing latch that would hold it in place is the **root cause**, the underlying reason for the shutdown."},
 {t:"p",x:"The shutdown is the **symptom**, the sign that something went wrong. Restarting gets the device running briefly. A latch could hold the plug in place."}],
 g:{at:1,q:"Which observation explains why the device shuts off?",o:[
  ["Power cuts out as the plug loosens",1,"The loose plug interrupts power and shuts the device off."],
  ["Power returns after a restart",0,"That shows how the team recovered for a while. The shutdown still needs an explanation."]]}});

/* 6 · Workplace phrases, no interaction. */
rc98("translated-words",6,{p:[
 {t:"p",x:"“It's out of spec.” The part or product failed to meet a written requirement."},
 {t:"p",x:"“We finally found root cause.” The team traced a failure back to the condition that made it happen."},
 {t:"p",x:"“That's fixed in rev C.” The change is in the design labeled C. Check which revision the parts on your bench were built from."}]});
