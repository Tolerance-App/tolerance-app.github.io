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
