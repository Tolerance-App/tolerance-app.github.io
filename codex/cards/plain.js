/* ===== Codex: reveal cards for Engineer, translated (against b162) =====
   1. All 14 cards of translated-jobs and translated-words as reveal cards (rc98, format in v98.js;
      style catalogue in docs/LEARNING_DESIGN.md).
      Guess on 4 cards (jobs 2, 4; words 3, 5), Fill on 4 (jobs 3, 6; words 1, 2), 6 with neither. */

/* ---------- translated-jobs · Who does what ---------- */
/* 0 · Plain text, no interaction. */
rc98("translated-jobs",0,{p:[
 {t:"p",x:"Think of a device with a case, a circuit board and code running inside it."},
 {t:"p",x:"Different engineers work on different parts of the same device. Their work has to fit together."}]});

/* 1 · Plain text with example, no interaction. */
rc98("translated-jobs",1,{p:[
 {t:"p",x:"**Mechanical engineers** design the physical parts. They decide what shape the parts should be and how to make them."},
 {t:"p",x:"They check whether parts can take the forces on them, where heat goes and whether moving parts have room to move."},
 {t:"p",x:"On a handheld device, they might design a case that can take a drop and still open for repair."}]});

/* 2 · Plain text, Guess (electrical engineering owns power and signals on the board). */
rc98("translated-jobs",2,{p:[
 {t:"p",x:"A device turns off whenever its motor starts, even though the battery still has charge. The team suspects that power to the board drops."},
 {t:"p",x:"An **electrical engineer** checks power on the board. Electrical engineers design circuits, the paths that carry power and signals."},
 {t:"p",x:"Here they might measure the voltage that reaches the board while the motor starts."}],
 g:{at:1,q:"Who would lead the check on power reaching the board?",o:[
  ["Mechanical engineer",0,"The motor has moving parts, but this check is about the electrical power the board receives."],
  ["Electrical engineer",1,"Power delivery to the board is part of the electrical design."]]}});

/* 3 · Definition with example, Fill "inside". */
rc98("translated-jobs",3,{p:[
 {t:"p",x:"**Firmware** is code that runs [[inside]] the device and works directly with its physical parts, or hardware."},
 {t:"p",x:"When you press a button, the code on the board can read that signal and tell a light to turn on."},
 {t:"p",x:"A firmware engineer decides what the device does with the signals its circuits carry."}]});

/* 4 · Scenario → definition, Guess (teams need a shared signal connection). */
rc98("translated-jobs",4,{p:[
 {t:"p",x:"A sensor board sends a signal along a wire to another board. Separate teams are designing the boards."},
 {t:"p",x:"The teams need to agree where that wire connects on each board. An **interface** is where parts meet and the agreement about how they connect."},
 {t:"p",x:"**Systems engineers** coordinate those agreements and the **requirements**, the things the whole device must do."}],
 g:{at:1,q:"What decision do the teams need to make together?",o:[
  ["Which contacts carry the signal",1,"Both teams need the same connection plan so the signal reaches the intended contact."],
  ["Where every part sits on each board",0,"The boards can use different layouts. The shared decision is how they connect."]]}});

/* 5 · Definitions with examples, no interaction. */
rc98("translated-jobs",5,{p:[
 {t:"p",x:"**Test engineers** check whether a design meets its requirements. They look for failures under conditions the device is meant to handle."},
 {t:"p",x:"They might try starting it in the cold and record whether it starts as required."},
 {t:"p",x:"**Board bring-up** starts when the team powers a new board for the first time. They check its power and get its functions working step by step."}]});

/* 6 · Workplace phrases, Fill "until". */
rc98("translated-jobs",6,{p:[
 {t:"p",x:"“I spent all day in bring-up.” The team was getting a new board working for the first time."},
 {t:"p",x:"“We're blocked on the vendor.” Work has to wait [[until]] the outside supplier delivers something the team needs."},
 {t:"p",x:"For example, testing can start once the cables the vendor owes the team arrive."},
 {t:"p",x:"“That's an interface problem, ask systems.” Check the agreement about how the teams' parts connect."},
 {t:"p",x:"In a **design review**, colleagues examine a design for problems. A **board respin** revises the board design. A **regression run** checks that things that used to work still do after a change."}]});

/* ---------- translated-words · Dinner-table decoder ---------- */
/* 0 · Plain text, no interaction. */
rc98("translated-words",0,{p:[
 {t:"p",x:"An engineer hears that a part from the supplier won't fit."},
 {t:"p",x:"Was the part made outside the allowed limits? Did the supplier use the current drawing? The words in this lesson help you follow the conversation."}]});

/* 1 · Definition with example, Fill "within". */
rc98("translated-words",1,{p:[
 {t:"p",x:"A **spec**, short for **specification**, is a written set of requirements. It can say how big a part can be or what the product must do."},
 {t:"p",x:"A measurement is **in spec** when it falls [[within]] the limits the spec allows."},
 {t:"p",x:"If a part is wider than the spec permits, that measurement is **out of spec**."}]});

/* 2 · Definition → compare pair, Fill "either side". In SI: 0.01000 ± 0.00010 m gives 0.00990–0.01010 m. At 0.01008 m the deviation is 0.00008 m; at 0.01012 m it is 0.00012 m. */
rc98("translated-words",2,{p:[
 {t:"p",x:"A **tolerance** sets the allowable variation from a target. With an equal tolerance up and down, a size can vary the same amount on [[either side]] of the target."},
 {t:"p",x:"A target of 10.00 mm with a tolerance of ±0.10 mm allows sizes from 9.90 mm to 10.10 mm, including both limits."},
 [{t:"pc",l:"In spec",c:"inside the allowed range",v:"10.08 mm"},
  {t:"pc",l:"Out of spec",c:"above the upper limit",v:"10.12 mm",warn:1}]]});

/* 3 · Worked example, Guess (compare spare power with demand). 12.0 W − 10.0 W = 2.00 W of example headroom; 2.00/10.0 = 0.200 = 20.0% = 1/5; 2.00/12.0 ≈ 16.7%. Values are illustrative. */
rc98("translated-words",3,{p:[
 {t:"p",x:"**Margin** is spare room beyond what the design needs. A device needs 10.0 W and its supply can deliver 12.0 W."},
 [{t:"p",x:"Here, compare the spare power with the power the device needs."},
  {t:"step",f:"(12.0 − 10.0) / 10.0",v:"20.0%",u:"",fin:1}],
 {t:"take",x:"The supply can deliver 20% more power than the device needs."}],
 g:{at:1,q:"The team calls the spare 2 W a 20% margin. What did they compare the 2 W with?",o:[
  ["The 12 W available",0,"That gives about 17% of the supply's capacity. This team measures margin against the device's demand."],
  ["The 10 W needed",1,"The spare 2 W is one fifth of the 10 W the device needs."]]}});

/* 4 · Definition with example, no interaction. Under the example’s A, B, C sequence, B is second and C is third. */
rc98("translated-words",4,{p:[
 {t:"p",x:"A **rev**, short for **revision**, identifies a version of a design. Teams can label revisions with letters or numbers."},
 {t:"p",x:"If a team's sequence starts at rev A, rev B is the second version and rev C follows B. A revision can fix a problem or add a feature."},
 {t:"p",x:"A **lot** identifies a batch made together. Many lots can use the same revision. A **tier** is a level in a product range, such as basic or premium."}]});

/* 5 · Scenario → terms, Guess (cause versus temporary recovery). */
rc98("translated-words",5,{p:[
 {t:"p",x:"A device keeps shutting off when its test stand shakes. Restarting it gets it running again for a while."},
 {t:"p",x:"The connector has no latch, so it works loose and cuts power. That's the **root cause**, the underlying reason for this shutdown."},
 {t:"p",x:"The shutdown is the **symptom**, the sign that something went wrong. A latch could keep the connector in place when the stand shakes."}],
 g:{at:1,q:"Which observation explains why the device shuts off?",o:[
  ["The connector works loose as it shakes",1,"The loose connector interrupts power, explaining why the device shuts off during the test."],
  ["The device runs again after a restart",0,"That shows how the team recovered for a while. It leaves the original loss of power unexplained."]]}});

/* 6 · Workplace phrases, no interaction. */
rc98("translated-words",6,{p:[
 {t:"p",x:"“It's out of spec.” The part or product failed to meet a written requirement."},
 {t:"p",x:"“We finally found root cause.” The team traced a failure back to the condition that made it happen."},
 {t:"p",x:"“That's fixed in rev C.” The change is in the design labeled C. Check which revision the parts on your bench were built from."}]});
