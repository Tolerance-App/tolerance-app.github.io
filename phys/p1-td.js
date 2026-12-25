/* Physics 1 · Thermodynamics (unit "td", algebra track only). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-06. Demos: phys/demos-thermo.js. R = 8.314 J/(mol·K). Sign convention: Q is heat INTO
   the system, W is work done BY the system, so ΔU = Q − W.
   p1-td-1  5 cards (G 1)  demo ph-piston
   p1-td-2  5 cards (G 1)  demo ph-pv
   p1-td-3  5 cards (G 1)  demo ph-engine
   p1-td-4  5 cards (G 1)  demo ph-engine */
PH.unit({course:"p1",section:"Fluids and heat",branch:"Thermodynamics",tracks:["a"],ready:true,
 eqb:{"p1-td":["Thermodynamics",[
 ["First law","dU = Q - W","dU change in internal energy (J), Q heat into the system (J), W work done by the system (J)"],
 ["Work at constant pressure","W = p·dV","W work done by the gas (J), p pressure (Pa), dV change in volume (m³); pressure constant"],
 ["Engine efficiency","e = W/Qh","e efficiency, W work out per cycle (J), Qh heat taken from the hot side (J)"],
 ["Carnot limit","e = 1 - Tc/Th","e highest possible efficiency, Tc cold side temperature (K), Th hot side temperature (K)"],
 ["Entropy change","dS = Q/T","dS entropy change (J/K), Q heat added (J), T temperature (K), held constant"]]]}},[
{id:"p1-td-1",lv:1,title:"The first law",demo:"ph-piston",eqs:["p1-td"],
 rc:[
  {p:[{t:"p",x:"Pump up a bike tyre quickly and the pump gets warm, even though nothing hot touched it."},
      {t:"p",x:"Pushing on a gas gives it [[energy]]."}]},
  {p:[{t:"p",x:"The total energy of the molecules inside a system is its internal energy, U."},
      {t:"p",x:"Two things can change it: heat flowing in or out, and [[work]] done on or by the system."},
      {t:"take",x:"A body doesn't contain heat or work. They are energy on the move."}]},
  {p:[{t:"eq",eq:"ΔU = Q − W",cap:"Q: heat into the system · W: work done by the system"},
      {t:"p",x:"A gas takes in 500 J of heat and does 200 J of work pushing a piston out:"},
      {t:"step",f:"ΔU = 500 − 200",v:"300",u:"J",fin:1}]},
  {p:[{t:"tbl",head:["What happens","Sign"],rows:[["heat flows in","Q positive"],["heat flows out","Q negative"],["gas expands","W positive"],["gas is squeezed","W negative"]]},
      {t:"take",x:"Energy is conserved: what goes in and doesn't come out stays inside."}]},
  {p:[{t:"p",x:"A gas in an insulated pump is squeezed quickly, so almost no heat gets in or out."},
      {t:"take",x:"With Q = 0, ΔU = −W. Squeezing makes W negative, so U rises and the gas warms."}],
   g:{at:1,q:"What happens to its temperature?",o:[
    ["It rises",1,"The work done on the gas goes into its molecules."],
    ["It stays the same, because no heat went in",0,"Heat isn't the only way to add energy. Work does it too."]]}}
 ],
 qs:[
  {t:"fill",q:"A gas takes in 800 J of heat and does 300 J of work. What is its change in internal energy?",a:500,tol:0.01,unit:"J",
   why:"ΔU = Q − W = 800 − 300 = 500 J."},
  {t:"fill",q:"150 J of work is done on a gas while 40 J of heat leaks out. What is ΔU?",a:110,tol:0.01,unit:"J",
   why:"Work done on the gas means W = −150 J, and Q = −40 J. ΔU = −40 − (−150) = 110 J."},
  {t:"fill",q:"A gas's internal energy rises by 250 J while it does 100 J of work. How much heat went in?",a:350,tol:0.01,unit:"J",
   why:"Q = ΔU + W = 250 + 100 = 350 J."},
  {t:"mc",q:"Which statement about heat is right?",ans:"Heat is energy passing from a hotter thing to a colder one",wrong:["Heat is the amount of energy stored inside a body","Heat and temperature are the same thing","Only hot objects contain heat"],
   why:"The stored energy is internal energy. Heat names energy while it crosses over."},
  {t:"mc",q:"In ΔU = Q − W, what does a negative W mean?",ans:"Work is done on the gas",wrong:["The gas does work on its surroundings","Heat leaves the gas","The gas loses internal energy"],
   why:"W counts work done by the gas, so work done on it is negative and raises U."},
  {t:"order",q:"Rank by ΔU, smallest first.",items:["Q = 0, W = 200 J","Q = 100 J, W = 100 J","Q = 300 J, W = 100 J","Q = 100 J, W = −300 J"],
   why:"ΔU = Q − W gives −200, 0, 200 and 400 J."},
  {t:"match",q:"Match each event to its sign.",pairs:[["heat flows in","Q > 0"],["heat flows out","Q < 0"],["gas expands","W > 0"],["gas is compressed","W < 0"]],
   why:"Q is heat into the system and W is work done by it."},
  {t:"spot",q:"A gas takes in 400 J of heat and has 100 J of work done on it. Which line first goes wrong?",lines:["Q = +400 J because heat goes in.","W = +100 J because work is involved.","So ΔU = 300 J."],bad:1,
   why:"Work done on the gas is W = −100 J, so ΔU = 400 − (−100) = 500 J."}
 ]},

{id:"p1-td-2",lv:2,title:"Processes on a p–V diagram",demo:"ph-pv",eqs:["p1-td"],
 rc:[
  {p:[{t:"p",x:"A gas can get from one state to another by many routes: heat it with the lid free, heat it in a sealed tank, or squeeze it slowly."},
      {t:"p",x:"A graph of pressure against volume shows which [[route]] it took."}]},
  {p:[{t:"tbl",head:["Process","Held fixed","Name"],rows:[["free piston, steady load","pressure","isobaric"],["sealed rigid tank","volume","isochoric"],["slow, in a water bath","temperature","isothermal"],["insulated or very fast","no heat","adiabatic"]]},
      {t:"take",x:"Each one is a different [[shape]] of path on the diagram."}]},
  {p:[{t:"eq",eq:"W = p ΔV",cap:"only when the pressure is constant"},
      {t:"p",x:"A gas at 200 kPa expands from 1.0 L to 3.0 L. In SI units, 2.0 L is 0.0020 m³:"},
      {t:"step",f:"W = 200 000 × 0.0020",v:"400",u:"J",fin:1}]},
  {p:[{t:"p",x:"For any path, the work done by the gas is the [[area]] under the curve on the p–V diagram."},
      {t:"take",x:"Moving right, the gas does work. Moving left, work is done on it. Straight up or down, no work at all."}]},
  {p:[{t:"p",x:"Gas in a sealed rigid tank is heated. Its pressure climbs."},
      {t:"take",x:"The volume can't change, so W = 0 and all the heat becomes internal energy: ΔU = Q."}],
   g:{at:1,q:"How much work does the gas do?",o:[
    ["None",1,"The tank walls don't move, so the gas does no work."],
    ["More as the pressure rises",0,"Pressure alone does no work. The volume has to change."]]}}
 ],
 qs:[
  {t:"fill",q:"A gas at a constant 150 kPa expands by 0.0040 m³. How much work does it do?",a:600,tol:0.01,unit:"J",
   why:"W = pΔV = 150 000 × 0.0040 = 600 J."},
  {t:"fill",q:"At a constant 100 kPa, a gas shrinks from 5.0 L to 2.0 L. What is W, the work done by the gas?",a:-300,tol:0.01,unit:"J",
   why:"ΔV = −0.0030 m³, so W = 100 000 × (−0.0030) = −300 J. The sign says work was done on the gas."},
  {t:"mc",q:"In which process is no work done?",ans:"Constant volume",wrong:["Constant pressure","Constant temperature","No heat exchanged"],
   why:"Work needs the volume to change. A rigid container stops that."},
  {t:"mc",q:"An ideal gas expands at constant temperature. Which is true?",ans:"Q = W",wrong:["Q = 0","W = 0","ΔU = Q"],
   why:"An ideal gas's U depends only on temperature, so ΔU = 0 and all the heat in leaves as work."},
  {t:"mc",q:"A gas expands with no heat flowing in or out. What happens to it?",ans:"It cools, because the work comes out of its internal energy",wrong:["It warms, because expanding takes energy","Its temperature stays the same","It does no work"],
   why:"Q = 0, so ΔU = −W. W is positive, so U and the temperature fall."},
  {t:"fill",q:"A gas takes in 500 J while expanding at constant pressure and does 200 J of work. What is ΔU?",a:300,tol:0.01,unit:"J",
   why:"ΔU = Q − W = 500 − 200 = 300 J."},
  {t:"match",q:"Match each name to what is held fixed or left out.",pairs:[["isobaric","pressure"],["isochoric","volume"],["isothermal","temperature"],["adiabatic","no heat flow"]],
   why:"Iso- means the same. Adiabatic means no heat crosses the boundary."},
  {t:"spot",q:"A sealed rigid tank of gas is given 900 J of heat. Which line first goes wrong?",lines:["The tank is rigid, so the volume is constant.","The pressure rises, so the gas does work.","So ΔU is less than 900 J."],bad:1,
   why:"No change of volume means W = 0, so ΔU = Q = 900 J."}
 ]},

{id:"p1-td-3",lv:3,title:"Heat engines",demo:"ph-engine",eqs:["p1-td"],
 rc:[
  {p:[{t:"p",x:"A car engine burns fuel, yet most of that energy leaves through the radiator and exhaust."},
      {t:"p",x:"Better design reduces part of the loss. Part of it [[can't]] be avoided."}]},
  {p:[{t:"p",x:"A heat engine takes heat Q_h from something hot, turns part of it into work W, and dumps the rest, Q_c, into something cold."},
      {t:"eq",eq:"Q_h = W + Q_c",cap:"over one full cycle, so ΔU = 0"}]},
  {p:[{t:"eq",eq:"e = W / Q_h",cap:"efficiency: what you get over what you pay for"},
      {t:"p",x:"An engine takes in 1000 J each cycle and does 300 J of work:"},
      {t:"step",f:"e = 300 / 1000",v:"30",u:"%",fin:1}]},
  {p:[{t:"eq",eq:"e_max = 1 − T_c / T_h",cap:"Carnot limit · temperatures in kelvin"},
      {t:"p",x:"Between 600 K and 300 K:"},
      {t:"step",f:"e_max = 1 − 300 / 600",v:"50",u:"%",fin:1},
      {t:"take",x:"A [[refrigerator]] runs the cycle backwards: you put work in to move heat from cold to hot."}]},
  {p:[{t:"p",x:"An engineer proposes a perfect, frictionless engine that runs between hot gas and the outside air."},
      {t:"take",x:"Even a perfect engine must dump some heat to the cold side. Only a cold side at 0 K would allow 100%."}],
   g:{at:1,q:"Can it turn all the heat into work?",o:[
    ["No",1,"The second law sets the Carnot limit below 100%."],
    ["Yes, if there's no friction",0,"Friction makes things worse, but removing it still leaves the Carnot limit."]]}}
 ],
 qs:[
  {t:"fill",q:"An engine takes in 2000 J and dumps 1500 J each cycle. How much work does it do?",a:500,tol:0.01,unit:"J",
   why:"W = Q_h − Q_c = 2000 − 1500 = 500 J."},
  {t:"fill",q:"An engine does 400 J of work from 1600 J of heat. What is its efficiency, in percent?",a:25,tol:0.01,unit:"%",
   why:"e = W/Q_h = 400/1600 = 0.25 = 25%."},
  {t:"fill",q:"What is the Carnot limit between 800 K and 300 K, in percent?",a:62.5,tol:0.01,unit:"%",
   why:"1 − 300/800 = 0.625 = 62.5%."},
  {t:"fill",q:"What is the Carnot limit for an engine between 227 °C and 27 °C, in percent?",a:40,tol:0.01,unit:"%",
   why:"Use kelvin: 500 K and 300 K. 1 − 300/500 = 0.40. Using °C would give a wrong 88%."},
  {t:"mc",q:"Which change raises the Carnot limit?",ans:"Running the hot side hotter",wrong:["Running the cold side hotter","Using more fuel per cycle","Making the engine bigger"],
   why:"The limit 1 − T_c/T_h depends only on the two temperatures."},
  {t:"fill",q:"A fridge uses 100 J of work to remove 300 J from its inside. How much heat does it give to the room?",a:400,tol:0.01,unit:"J",
   why:"The room gets both: Q_h = Q_c + W = 300 + 100 = 400 J."},
  {t:"order",q:"Rank by Carnot limit, lowest first (hot side, cold side).",items:["400 K, 300 K","600 K, 300 K","900 K, 300 K","900 K, 150 K"],
   why:"1 − T_c/T_h gives 25%, 50%, 66.7% and 83.3%."},
  {t:"spot",q:"An engine runs between 400 °C and 100 °C. Which line first goes wrong?",lines:["The best possible efficiency is 1 − T_c/T_h.","So it is 1 − 100/400 = 75%.","A real engine does worse than this."],bad:1,
   why:"The temperatures must be in kelvin: 1 − 373/673 = 44.6%."}
 ]},

{id:"p1-td-4",lv:3,title:"Entropy and the second law",demo:"ph-engine",eqs:["p1-td"],
 rc:[
  {p:[{t:"p",x:"A hot coffee cools to room temperature. The room never gives the energy back to reheat the coffee, even though that would still conserve energy."},
      {t:"p",x:"Something else sets the [[direction]]."}]},
  {p:[{t:"p",x:"That something is entropy, S: a count of how spread out the energy is."},
      {t:"eq",eq:"ΔS = Q / T",cap:"heat Q added at a steady temperature T in kelvin"},
      {t:"take",x:"Second law: the total entropy of an isolated system never [[decreases]]."}]},
  {p:[{t:"p",x:"1000 J flows from a 500 K block to a 300 K block, both big enough to stay at their temperature:"},
      {t:"step",f:"hot loses: −1000 / 500",v:"−2.00",u:"J/K"},
      {t:"step",f:"cold gains: +1000 / 300",v:"+3.33",u:"J/K"},
      {t:"step",f:"total: −2.00 + 3.33",v:"+1.33",u:"J/K",fin:1}]},
  {p:[{t:"p",x:"The second law is why no engine reaches 100%. Taking heat from the hot side lowers its entropy, so some heat must go to the cold side to raise the entropy there by at least as much."},
      {t:"take",x:"An ideal engine keeps the total entropy unchanged: ΔS = 0. Real engines create entropy."}]},
  {p:[{t:"p",x:"Inside a freezer, water turns into ice and its entropy goes down."},
      {t:"take",x:"The freezer isn't isolated. It dumps more entropy into the kitchen than the water loses, so the total still rises."}],
   g:{at:1,q:"Does that break the second law?",o:[
    ["No",1,"The law is about the total, including the surroundings."],
    ["Yes, entropy can never fall anywhere",0,"It can fall in one place if it rises more somewhere else."]]}}
 ],
 qs:[
  {t:"fill",q:"600 J of heat flows into a large tank at 300 K. By how much does the tank's entropy rise?",a:2,tol:0.01,unit:"J/K",
   why:"ΔS = Q/T = 600/300 = 2.0 J/K."},
  {t:"fill",q:"1200 J flows from a 400 K body to a 300 K body, both staying at their temperatures. What is the total entropy change?",a:1,tol:0.01,unit:"J/K",
   why:"−1200/400 + 1200/300 = −3.0 + 4.0 = +1.0 J/K."},
  /* 0.10 × 334 000 / 273.15 = 122.3 */
  {t:"fill",q:"0.10 kg of ice melts at 273 K (latent heat 334 kJ/kg). By how much does its entropy rise?",a:122.3,tol:0.01,unit:"J/K",
   why:"Q = mL = 33 400 J, so ΔS = 33 400/273 = 122 J/K."},
  {t:"mc",q:"Why doesn't heat flow from cold to hot on its own?",ans:"The total entropy would go down",wrong:["Energy wouldn't be conserved","Cold objects have no energy to give","Heat can only move downward"],
   why:"Energy would still balance. It's the second law that forbids it."},
  {t:"mc",q:"A fridge moves heat from cold to hot. What makes that allowed?",ans:"Work is put in, and total entropy still doesn't fall",wrong:["The second law doesn't apply to machines","Fridges destroy heat","The inside is hotter than it feels"],
   why:"The work adds to the heat given to the room, which raises the room's entropy by at least as much as the inside loses."},
  {t:"order",q:"1000 J of heat is added. Rank by entropy gain, smallest first.",items:["to a body at 1000 K","to a body at 500 K","to a body at 250 K","to a body at 100 K"],
   why:"ΔS = Q/T gives 1, 2, 4 and 10 J/K."},
  {t:"match",q:"Match each law or quantity to its meaning.",pairs:[["first law","energy is conserved"],["second law","total entropy never falls"],["ΔS = Q/T","entropy from heat at steady T"],["Carnot engine","total entropy unchanged"]],
   why:"The first law counts energy; the second says which way it can go."},
  {t:"spot",q:"A claim: a ship takes heat from the sea and turns all of it into work. Which line first goes wrong?",lines:["The sea holds a huge amount of internal energy.","An engine can turn heat from this one source entirely into work.","So the ship needs no fuel."],bad:1,
   why:"An engine needs a colder place to dump heat. With only one temperature, taking heat out and turning all of it into work would lower the total entropy."}
 ]}
]);
