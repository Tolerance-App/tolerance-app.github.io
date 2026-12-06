/* ===== Codex question fixes for Engineer, translated (against b162) ===== */

/* translated-jobs#0 · Describe typical roles and what testing establishes. */
qfix("translated-jobs",0,/^Match each engineer to what they own\.$/,q=>{
  q.q="Match each engineer to a typical part of their work.";
  q.pairs[3][1]="Evidence from checks against requirements";
  q.why="Mechanical engineers design physical parts, electrical engineers design circuits, and firmware engineers write the code that runs on the board. Test engineers check the product against its requirements.";
});

/* translated-jobs#1 · Scope the role to a product team and explain each alternative. */
qfix("translated-jobs",1,/^What does a systems engineer mainly own\?$/,q=>{
  q.q="On a product with several design teams, what does a systems engineer typically coordinate?";
  q.why="Systems engineers help teams agree on requirements and how their parts connect. Office networks are IT work, detailed drawings belong to the teams designing each part, and factory equipment is part of manufacturing.";
});

/* translated-jobs#2 · Bring-up includes the checks that follow first power-on. */
qfix("translated-jobs",2,/I spent all day in bring-up\./,q=>{
  q.ans="Powering up a new board and checking its functions step by step";
  q.why="Bring-up gets new hardware working. Raising an issue alerts a manager, lifting equipment onto a stand sets up a test, and presenting a design is part of a review.";
});

/* translated-jobs#3 · A supplier can hold up work for reasons beyond a shipment. */
qfix("translated-jobs",3,/blocked on the vendor\./,q=>{
  q.ans="Work is waiting for something from a supplier";
  q.why="Blocked means the work depends on something the supplier needs to provide, such as parts or a reply. The other choices describe excluding the supplier, a visit, or a price change.";
});

/* translated-jobs#4 · Explain how bring-up differs from each named activity. */
qfix("translated-jobs",4,/The new circuit boards arrived.*for the first time\./,q=>{
  q.why="First power-on checks are part of bring-up. A design review looks for design problems, a respin revises the board, and a regression run rechecks existing features after a change.";
});

/* translated-words#0 · A spec can set dimensions, and revision labels can be letters. */
qfix("translated-words",0,/^Match each word to its meaning\.$/,q=>{
  q.pairs[0][1]="Written requirements for a part or product";
  q.pairs[1][1]="Allowed variation from a target";
  q.pairs[3][1]="A lettered or numbered version of a design";
  q.why="A spec can include a tolerance on size. Margin is spare capacity, and a rev identifies which version of the design is in use.";
});

/* translated-words#1 · Cover requirements beyond measured dimensions. */
qfix("translated-words",1,/The first units came back out of spec\./,q=>{
  q.why="The units failed to meet a written product requirement, such as an allowed size. The other choices describe delivery timing, cost, or shipping paperwork.";
});

/* translated-words#2 · Explain the difference between finding a cause and resuming the search. */
qfix("translated-words",2,/We finally found root cause\./,q=>{
  q.why="The team knows what led to the failure. Naming a person assigns responsibility, a workaround restores function for now, and restarting the investigation means the search is still underway.";
});

/* translated-words#3 · Demand basis. For required power P, supply capacity is P + 0.20P = 1.20P. */
qfix("translated-words",3,/We have 20% margin on power\./,q=>{
  q.q="The team measures spare power as a percentage of required power. They report a 20% margin. What does that mean?";
  q.ans="The supply can deliver 20% more power than needed";
  q.wrong=[
    "The spare power is 20% of the supply's capacity",
    "The device needs 20% more power than the supply can deliver",
    "The device uses 20% of the available power"
  ];
  q.why="The supply can deliver 1.20 times the required power. Supply capacity is a different reference. Demand above capacity is a shortfall. Using only a fifth of capacity would leave most of it unused.";
});

/* translated-words#4 · State the team's consecutive lettering scheme. */
qfix("translated-words",4,/We changed the design, so this is the second version of the board\./,q=>{
  q.q="“Our first board design was rev A, and we go one letter at a time. This is the second version of the design.”";
  q.why="This team's second design is rev B. A spec lists requirements, a lot identifies a batch, and a tier identifies a product level.";
});
