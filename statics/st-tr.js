/* Statics · Trusses, frames and machines (unit "tr"). Lesson data only; format in docs/PHYSICS.md, course plan in
   docs/STATICS_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: statics/demos-truss.js (its
   header holds the hand-solved checks of the truss solver). Tension positive; x right, y up, CCW +.
   st-tr-1  demo st-truss
   st-tr-2  demo st-truss-cut
   st-tr-3  demo st-frame
   st-tr-4  demo st-pliers */
PH.unit({course:"st",section:"Structures",branch:"Trusses, frames and machines",ready:true,
 eqb:{"st-tr":["Trusses, frames and machines",[
 ["Member force at a support","F = R/sin(θ)","F size of the force in the sloped member (N), R support reaction (N), θ member angle to the horizontal; only that member has a vertical part at the joint"],
 ["Grip force of a lever","Q = F·b/a","Q force on the work (N), F hand force (N), b pivot to hand (m), a pivot to work (m); forces perpendicular to the arms, friction neglected"],
 ["Mechanical advantage","MA = b/a","MA output force over input force, b input moment arm (m), a output moment arm (m)"]]]}},[

{id:"st-tr-1",lv:1,title:"Method of joints",demo:"st-truss",eqs:["st-tr"],
 figs:{1:{cap:"Pinned joints, loaded at a joint",demo:"st-truss",v:{q:1,tri:1,w:4,h:1.5,P:900,j:1}},4:{cap:"The worked truss",demo:"st-truss",v:{q:1,tri:1,w:4,h:1.5,P:900,j:1}}},
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A steel bridge or a roof is often a web of thin straight bars in triangles. That's a **truss**."},
      {t:"p",x:"A triangle holds its shape even with pinned corners. A square of pinned bars [[folds]]."}]},
  /* 1 · assumptions · Guess */
  {p:[{t:"p",x:"An ideal truss has straight, weightless members, frictionless pins and **loads only at the joints**."},
      {t:"p",x:"A member loaded only at its two pins balances only if the two forces are equal, opposite and in line."},
      {t:"take",x:"So each member only pulls or pushes along itself: no bending."}],
   g:{at:2,q:"What can an ideal truss member carry?",o:[
    ["Only pull or push along itself",1,"Forces only at two pins must lie on the line between them."],
    ["Pull, push and bending",0,"Bending needs a load or couple between the ends, which the model excludes."]]}},
  /* 2 · tension and compression */
  {p:[{t:"p",x:"Call a member's force **positive in tension** (it is being stretched)."},
      [{t:"pc",l:"Tension",c:"member pulls the joint",v:"arrow away from joint"},{t:"pc",l:"Compression",c:"member pushes the joint",v:"arrow toward joint",warn:1}],
      {t:"p",x:"Draw every unknown as tension. A negative answer means compression."}]},
  /* 3 · routine */
  {p:[{t:"p",x:"**Method of joints:** treat each pin as a point at rest, so the forces on it must balance."},
      {t:"chain",items:["support reactions","pick a joint with ≤ 2 unknowns","ΣF_x, ΣF_y = 0","next joint"],hl:1},
      {t:"p",x:"With only two equations per joint, start where there are [[at most two]] unknown members."}]},
  /* 4 · worked triangle. span 4, h 1.5, 900 at C: R = 450; AC: sin = 0.6, F = −750; AB = +600 */
  {p:[{t:"p",x:"900 N at C, so each reaction is 450 N."},
      {t:"p",x:"Member AC is 2.0 m across and 1.5 m up, so 2.5 m long: sine 0.6, cosine 0.8."},
      {t:"step",f:"A, y: 450 + 0.6 F_{AC} = 0",v:"−750",u:"N"},
      {t:"step",f:"A, x: F_{AB} + 0.8 F_{AC} = 0",v:"600",u:"N",fin:1},
      {t:"take",x:"AC: 750 N compression. AB: 600 N tension."}]},
  /* 5 · check */
  {p:[{t:"p",x:"By symmetry, BC carries the same force as AC: 750 N compression."},
      {t:"p",x:"Check joint C: each sloped member pushes it up with 0.6 × 750 = 450 N, so together they [[match]] the 900 N load."}]}
 ],
 qs:[
  {t:"mc",q:"Why does an ideal truss member carry only axial force?",ans:"It is loaded only at its two pins",wrong:["Its material can't bend","The joints are welded rigid","The loads are always vertical"],
   why:"Forces only at two frictionless pins must act along the line between them. Welded joints would pass moments and allow bending."},
  {t:"mc",q:"A member's solved force is −300 N with tension taken positive. What does the member do?",ans:"It is in compression, 300 N",wrong:["It is in tension, 300 N","It carries nothing","It is bending under 300 N"],
   why:"Negative means it pushes on its joints, the opposite of the tension you drew."},
  {t:"mc",q:"A member in tension pulls on the joint at its end in which direction?",ans:"Away from the joint, along the member",wrong:["Toward the joint, along the member","Perpendicular to the member","Straight down"],
   why:"A stretched member wants to shorten, so it pulls each joint toward the other end, away from the joint."},
  /* AC = −600/0.6 = −1000 */
  {t:"fill",q:"The truss shown carries 1200 N at C. What is the size of the force in AC?",a:1000,tol:0.02,unit:"N",
   why:"Reaction at A is 600 N. AC has sine 1.5/2.5 = 0.6, so 0.6 F = 600 and F = 1000 N, compression.",
   fig:{cap:"Triangular truss",demo:"st-truss",v:{q:1,tri:1,w:4,h:1.5,P:1200,j:1}}},
  /* span 6, h 4, 1200: R 600; AC length 5, sin .8: −750; AB = 750 × .6 = 450 */
  {t:"fill",q:"The truss shown carries 1200 N at C. What is the force in the bottom member AB?",a:450,tol:0.02,unit:"N",
   why:"RA = 600 N, AC = 600/0.8 = 750 N compression, so AB = 750 × 0.6 = 450 N tension. 800 N swaps sine and cosine.",
   fig:{cap:"A taller truss",demo:"st-truss",v:{q:1,tri:1,w:6,h:4,P:1200,j:1}}},
  {t:"mc",q:"In the method of joints, once the reactions are known, which joint should you solve first?",ans:"One with at most two unknown members",wrong:["The one carrying the largest load","The one with the most members","Always the top joint"],
   why:"Two equations solve at most two unknowns."},
  {t:"order",q:"Put the method of joints in order.",items:["Find the support reactions","Pick a joint with at most two unknowns","Draw that joint's forces as tension","Solve ΣFx = 0 and ΣFy = 0","Move to the next joint"],
   why:"Each step uses the result of the one before: the known reactions leave at most two unknowns at the first joint."},
  {t:"match",q:"Match each idea to its meaning.",pairs:[["tension","pulls on its joints"],["compression","pushes on its joints"],["positive result","stretched, as drawn"],["negative result","squeezed, opposite of drawn"]],
   why:"Assume tension, then let the sign decide."},
  {t:"spot",q:"A student solves joint A of the triangle (450 N reaction, AC at sine 0.6). Which line first goes wrong?",lines:["Draw F(AC) and F(AB) as tension.","ΣFy: 450 + 0.6 F(AC) = 0, so F(AC) = −750 N.","Negative, so AC is in tension."],bad:2,
   why:"Tension was drawn as positive, so a negative answer means compression."},
  {t:"mc",q:"Four straight bars are pinned into a square with no diagonal. What happens under a sideways push?",ans:"It collapses into a rhombus",wrong:["It holds like a triangle","The bars go into tension only","Only the top bar bends"],
   why:"Pins give no turning resistance and a quadrilateral can change angles. A diagonal makes two triangles."}
 ]},

{id:"st-tr-2",lv:2,title:"Zero-force members and the method of sections",demo:"st-truss-cut",eqs:["st-tr"],
 figs:{1:{cap:"Dashed members carry nothing",demo:"st-truss",v:{q:1,zf:1}},4:{cap:"Cut DF, CF and CE",demo:"st-truss-cut",v:{q:1,c:2,j:1}}},
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"In some trusses a few members carry nothing at all under a given load. Engineers keep them anyway."},
      {t:"p",x:"Spot them first and the algebra gets [[shorter]]."}]},
  /* 1 · rules */
  {p:[{t:"p",x:"At a joint with **no load or support**:"},
      {t:"giv",lab:"Zero-force rules",rows:[["2 members","not in line","both zero"],["3 members","two in line","third zero"]]},
      {t:"p",x:"The angled member has nothing to balance its [[sideways]] part, so its force is zero."}]},
  /* 2 · why keep · Guess */
  {p:[{t:"p",x:"A zero-force member shows up for one load case."},
      {t:"take",x:"Keep it: it braces a compression member against buckling, and it carries load when the load moves or the wind blows."}],
   g:{at:1,q:"Can you delete a zero-force member from the real bridge?",o:[
    ["No: it still has jobs",1,"Other loads and buckling make it matter."],
    ["Yes: it carries nothing",0,"It carries nothing under this one load only."]]}},
  /* 3 · sections */
  {p:[{t:"p",x:"**Method of sections:** cut the truss through at [[most]] **three** members, keep one side, and treat it as one rigid body."},
      {t:"p",x:"Three unknowns, three equations, if the cut members don't all meet at one point or run parallel."},
      {t:"take",x:"Take moments where two of the cut lines cross: one equation, one unknown."}]},
  /* 4 · worked: PRATT, 900 at C. cut DF, CF, CE. About C: −2·600 − 1.5 DF = 0 → −800. About F: −4·600 + 2·900 + 1.5 CE = 0 → 400 */
  {p:[{t:"p",x:"900 N at C, R_A = 600 N, 2 m panels, 1.5 m high. Keep the left."},
      {t:"step",f:"ΣM_C: −1200 − 1.5 F_{DF} = 0",v:"−800",u:"N"},
      {t:"step",f:"ΣM_F: −600 + 1.5 F_{CE} = 0",v:"400",u:"N",fin:1},
      {t:"p",x:"Moments about C give DF, because CF and CE pass through C and [[drop out]]. Moments about F give CE the same way."}]},
  /* 5 */
  {p:[{t:"p",x:"Two tools, two jobs."},
      {t:"take",x:"Use joints to find **every** member force, and sections to find **one or two** members in the middle."}]}
 ],
 qs:[
  {t:"mc",q:"A joint has two members not in line and no load or support. What are their forces?",ans:"Both zero",wrong:["Equal and opposite","Both equal to the nearest reaction","One zero, one nonzero"],
   why:"Two forces not in line can't cancel unless each is zero."},
  {t:"mc",q:"A joint has three members, two of them in one straight line, and no load. Which is zero?",ans:"The third member",wrong:["The two in line","All three","None"],
   why:"The third has a part across the line that nothing else can balance. The two in line then match each other."},
  {t:"mc",q:"Why keep zero-force members in a real structure?",ans:"They brace and carry other load cases",wrong:["They add strength under this load","They are needed for the reactions to balance","They aren't kept; builders remove them"],
   why:"A member idle under one load can matter under another, or stop a long strut from buckling."},
  {t:"mc",q:"How many unknown members can one section cut usefully solve?",ans:"Three",wrong:["Two","Four","Any number"],
   why:"A rigid piece in a plane gives three equations."},
  /* 1200 at E: RA = 400; CE = 1066.7 */
  {t:"fill",q:"The truss shown carries 1200 N at bottom joint E, so RA = 400 N. Cut DF, CF and CE. What is the force in CE?",a:1066.7,tol:0.02,unit:"N",
   why:"Moments about F on the left piece: −400(4.0) + 1.5 F(CE) = 0, so F(CE) = 1070 N tension.",
   fig:{cap:"Pratt truss",demo:"st-truss",v:{q:1,P:1200,j:2}}},
  /* DF: about C: −400·2 − 1.5 DF = 0 → −533 */
  {t:"fill",q:"For the same truss and load, what is the size of the force in the top chord DF?",a:533.3,tol:0.02,unit:"N",
   why:"Moments about C: −400(2.0) − 1.5 F(DF) = 0, so F(DF) = −533 N: 533 N compression.",
   fig:{cap:"Pratt truss",demo:"st-truss",v:{q:1,P:1200,j:2}}},
  {t:"order",q:"Put the method of sections in order.",items:["Find the support reactions","Cut through at most three members","Keep one side and draw its forces","Take moments where two cut lines cross","Solve for the member you want"],
   why:"The cut comes after the reactions and before the equations."},
  {t:"match",q:"Match each case to its method or result.",pairs:[["every member force","method of joints"],["one member in the middle","method of sections"],["unloaded joint, two members not in line","both are zero"],["moments where cut lines cross","one unknown per equation"]],
   why:"Joints find every member force; sections find one or two in the middle. An unloaded joint with two members not in line has both forces zero, and moments where two cut lines cross leave one unknown."},
  {t:"spot",q:"A student finds the zero-force members at a joint with a load on it. Which line first goes wrong?",lines:["The joint has two members not in line.","The joint also carries a 500 N downward load.","So both members are zero-force."],bad:2,
   why:"The zero-force rule applies only to a joint with no load or support. Here the members must balance the 500 N."},
  /* 900 at C: CF from vertical: 600 − 900 + 0.6 CF = 0 → CF = 500 */
  {t:"fill",q:"The truss shown carries 900 N at C, so RA = 600 N. Cut DF, CF and CE and keep the left side. What is the force in the diagonal CF? (CF has sine 0.6.)",a:500,tol:0.02,unit:"N",
   why:"ΣFy: 600 − 900 + 0.6 F(CF) = 0, so F(CF) = 500 N tension. The chords are horizontal, so only the diagonal can balance the vertical.",
   fig:{cap:"Pratt truss",demo:"st-truss",v:{q:1,P:900,j:1}}}
 ]},

{id:"st-tr-3",lv:2,title:"Frames",demo:"st-frame",eqs:["st-tr"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A folding ladder has two legs hinged at the top and a bar between them. Someone stands on the bar."},
      {t:"p",x:"That bar bends, so this is not a truss: it's a **frame**."}]},
  /* 1 · multi-force · Guess */
  {p:[{t:"p",x:"A **frame** has at least one **multi-force** member: loaded at three or more points, or carrying a couple."},
      {t:"take",x:"Its pin forces needn't point along the member. Each pin force has two unknown components."}],
   g:{at:1,q:"Is the loaded bar's pin force along the bar?",o:[
    ["No: it can point any way",1,"With a load between its pins, the bar must also get vertical support at the pins."],
    ["Yes: like a truss member",0,"That holds only for two-force members, with nothing between the pins."]]}},
  /* 2 · take it apart */
  {p:[{t:"chain",items:["reactions of the whole frame","take it apart at the pins","FBD of each member","solve"],hl:1},
      {t:"p",x:"Draw each pin force as an [[equal and opposite]] pair on the two parts it joins."}]},
  /* 3 · worked. P = 800 at middle: N = 400 each, Dy = Ey = 400 */
  {p:[{t:"p",x:"An A-frame on a smooth floor: feet 2.0 m apart, apex 2.0 m high, bar DE at half height. 800 N at mid-bar."},
      {t:"step",f:"floor: each foot, by symmetry",v:"400",u:"N"},
      {t:"step",f:"bar: D_y = E_y = 800 / 2",v:"400",u:"N",fin:1}]},
  /* 4 · horizontal: left leg about C: Dx_bar = 0.5·400 − 400 = −200 → tension 200 */
  {p:[{t:"p",x:"Now take moments about the apex C for the left leg. Its forces are the floor force at A and, at D, the bar's 400 N downward push and inward pull H."},
      {t:"step",f:"400(1.0) = 400(0.5) + H(1.0)",v:"H = 200",u:"N",fin:1},
      {t:"p",x:"The floor's upward push tends to spread the legs, so the bar holds them together and is [[stretched]]."}]},
  /* 5 */
  {p:[{t:"p",x:"Whole frame first, then the parts."},
      {t:"take",x:"To find forces at internal pins, take the frame apart, because those forces cancel in the whole-frame equations."}]}
 ],
 qs:[
  {t:"mc",q:"What makes a structure a frame rather than a truss?",ans:"At least one member carries three or more forces or a couple",wrong:["It is made of steel","All its members are two-force members","It has no supports"],
   why:"A truss has only two-force members; a frame has at least one multi-force member."},
  {t:"mc",q:"A pin joins members 1 and 2. If it pushes member 1 up with 50 N, what does it do to member 2?",ans:"Pushes it down with 50 N",wrong:["Pushes it up with 50 N","Pushes it down with 25 N","Nothing"],
   why:"Newton's third law through the pin: equal and opposite."},
  {t:"mc",q:"Why can't whole-frame equations give the pin force at an internal pin?",ans:"Internal forces cancel when the whole is one body",wrong:["There are never enough pins","Internal forces are always zero","Moments don't apply to frames"],
   why:"Only by separating the members do the pin forces appear on a diagram."},
  /* P=600, s=.25: NA = 600·1.25/2 = 375 */
  {t:"fill",q:"The A-frame shown carries 600 N on its bar, 0.25 m from D. What is the floor force at A?",a:375,tol:0.02,unit:"N",
   why:"Load is 1.25 m left of B: NA = 600 × 1.25 / 2.0 = 375 N. 225 N is the force at B.",
   fig:{cap:"A-frame on a smooth floor",demo:"st-frame",v:{q:1,P:600,s:.25}}},
  /* Dy = 450 */
  {t:"fill",q:"For the same bar (1.0 m long, 600 N at 0.25 m from D), what upward force does pin D give the bar?",a:450,tol:0.02,unit:"N",
   why:"Moments about E on the bar: Dy(1.0) = 600(0.75), so Dy = 450 N.",
   fig:{cap:"A-frame on a smooth floor",demo:"st-frame",v:{q:1,P:600,s:.25}}},
  {t:"mc",q:"An A-frame stands on a smooth floor with a load on its crossbar. What stops the legs from spreading?",ans:"Tension in the crossbar",wrong:["Friction at the feet","The apex pin alone","The load's weight"],
   why:"The smooth floor gives only upward forces, so the bar must hold the legs together."},
  {t:"order",q:"Put the frame method in order.",items:["Draw the whole frame and find reactions","Separate the members at the pins","Draw each pin force on both parts","Solve one member at a time"],
   why:"Reactions first, then the internal pin forces appear."},
  {t:"match",q:"Match each part to its type or the force it gives.",pairs:[["light link, two pins only","two-force member"],["bar with a load between pins","multi-force member"],["pin between two members","equal and opposite forces"],["smooth floor","upward force only"]],
   why:"The loads, not the shape, decide a member's type. A pin gives equal and opposite forces to the two parts it joins, and a smooth floor can only push up."},
  {t:"spot",q:"A student treats a crossbar with a mid-span load as a two-force member. Which line first goes wrong?",lines:["The bar is pinned at D and E.","So the forces at D and E act along DE.","So the pins give no vertical force."],bad:1,
   why:"The load between the pins means the bar is multi-force: its pins can push vertically too."},
  /* P=1000 centre: N = 500, Dy = 500, H = 500·1 − 0.5·500 = 250 */
  {t:"fill",q:"The A-frame shown carries 1000 N at mid-bar. What is the tension in the bar DE?",a:250,tol:0.02,unit:"N",
   why:"Floor 500 N each, Dy = 500 N. About C on the left leg: 500(1.0) = 500(0.5) + H(1.0), so H = 250 N.",
   fig:{cap:"A-frame, load at mid-bar",demo:"st-frame",v:{q:1,P:1000,s:.5}}}
 ]},

{id:"st-tr-4",lv:3,title:"Machines",demo:"st-pliers",eqs:["st-tr"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Squeeze pliers on a nut and the jaws grip far harder than your hand does."},
      {t:"p",x:"A **machine** passes forces through pins to change their size or direction."}]},
  /* 1 · lever · Fill */
  {p:[{t:"p",x:"Take one half of the pliers and cut at the pin."},
      {t:"eq",eq:"Q = F b / a",cap:"moments about the pin · F ⊥ handle · friction neglected"},
      {t:"p",x:"$b$ is pivot to hand, $a$ pivot to jaw. Moving the work closer to the pivot makes the grip [[larger]]."}]},
  /* 2 · trade-off · Guess */
  {p:[{t:"p",x:"The ratio $b/a$ is the **mechanical advantage**."},
      {t:"take",x:"The hand moves farther than the jaw by the same ratio: force is traded for distance, work is not created."}],
   g:{at:1,q:"Does a machine that multiplies force create energy?",o:[
    ["No: it trades distance",1,"Ideally the work in, F times its distance, equals the work out."],
    ["Yes: more force comes out",0,"The output moves proportionally less, so no energy is gained."]]}},
  /* 3 · worked. F=80, b=150, a=30: Q=400, pin=480 */
  {p:[{t:"p",x:"A hand pushes 80 N on a handle 150 mm from the pin. The jaws grip a nut 30 mm from the pin."},
      {t:"step",f:"Q = 80 × 150 / 30",v:"400",u:"N"},
      {t:"step",f:"pin = Q + F",v:"480",u:"N",fin:1},
      {t:"p",x:"The hand force and the nut's push on the jaw point the same way, so the pin carries [[their sum]]."}]},
  /* 4 · compound */
  {p:[{t:"p",x:"Bolt cutters stack two levers: the handles push a short link that drives the jaws."},
      {t:"eq",eq:"MA = MA_1 × MA_2",cap:"ideal, no friction"},
      {t:"vt",l:"stages of 10 and 2",v:"20",u:""}]},
  /* 5 */
  {p:[{t:"p",x:"The same lever action that multiplies your hand force also loads the machine's own parts."},
      {t:"take",x:"Pin and link forces can be far [[bigger]] than your hand force. Compare them with what each part is rated for."}]}
 ],
 qs:[
  {t:"mc",q:"What does a longer handle on pliers do, for the same hand force?",ans:"Increases the grip force",wrong:["Decreases it","Leaves it unchanged","Only changes the pin's direction"],
   why:"Q = F b / a grows with b."},
  {t:"mc",q:"If a machine has a mechanical advantage of 8, how does the hand move compared with the jaw?",ans:"8 times farther",wrong:["8 times less","The same distance","64 times farther"],
   why:"Work in equals work out: F din = Q dout, with Q = 8F."},
  {t:"mc",q:"On one half of the pliers, how do the pin force, hand force F and jaw reaction Q relate?",ans:"The pin force equals F + Q",wrong:["The pin force equals Q − F","The pin force equals F","The pin force is zero"],
   why:"F and Q push the half the same way, so the pin pushes back with their sum."},
  {t:"fill",q:"Pliers have the hand 160 mm from the pin and the nut 40 mm from it. A hand force of 60 N is applied. What force grips the nut (one half)?",a:240,tol:0.02,unit:"N",
   why:"Q = 60 × 160/40 = 240 N. 15 N uses the ratio upside down.",
   fig:{cap:"One half of the pliers",demo:"st-pliers",v:{q:1,F:60,b:.16,a:.04}}},
  /* 240 + 60 = 300 */
  {t:"fill",q:"For the same pliers, what force does the pin carry?",a:300,tol:0.02,unit:"N",
   fig:{cap:"One half of the pliers",demo:"st-pliers",v:{q:1,F:60,b:.16,a:.04}},
   why:"Pin = F + Q = 60 + 240 = 300 N."},
  {t:"order",q:"Rank by mechanical advantage (b over a), smallest first.",items:["b = 100 mm, a = 50 mm","b = 150 mm, a = 30 mm","b = 400 mm, a = 40 mm","b = 450 mm, a = 15 mm"],
   why:"b/a gives 2, 5, 10 and 30."},
  {t:"match",q:"Match each term to its meaning.",pairs:[["input force","what your hand applies"],["output force","what the jaws apply to the work"],["mechanical advantage","output over input"],["trade-off","less movement, more force"]],
   why:"Machines change force and distance, not energy."},
  {t:"spot",q:"A student finds the grip force: F = 100 N, b = 120 mm, a = 30 mm. Which line first goes wrong?",lines:["Take moments about the pin.","F a = Q b","Q = 100 × 30 / 120 = 25 N"],bad:1,
   why:"The arms are swapped: F b = Q a, so Q = 400 N."},
  {t:"mc",q:"A frictionless linkage doubles force. What happens to the work done?",ans:"Output work equals input work",wrong:["Output work doubles","Output work halves","Work depends on the pin size"],
   why:"Distance is halved while force doubles, so their product is the same."},
  /* L = 150×400/40 = 1500; Q = 1500×50/25 = 3000 */
  {t:"fill",q:"Exam style: on the bolt cutter shown, 150 N at the handle drives a link, which drives the jaws. What is the cutting force Q?",a:3000,tol:0.02,unit:"N",
   why:"Handle: L = 150 × 400/40 = 1500 N. Jaw: Q = 1500 × 50/25 = 3000 N. 1500 N stops after the first lever.",
   fig:{cap:"Two levers in series",demo:"st-cutter",v:{q:1}}}
 ]}
]);
