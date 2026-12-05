/* Physics 1 · Oscillations (unit "osc"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-osc.js. g = 9.8 m/s².
   p1-osc-1  6 cards (G 1, F 1)  demo ph-spring
   p1-osc-2  6 cards (G 1, F 1)  demo ph-spring
   p1-osc-3  6 cards (G 1, F 1)  demo ph-pendulum
   p1-osc-4  6 cards (G 1, F 1)  demo ph-resonance
   Calculus-only p1c-osc-1..2 are not written yet. */
PH.unit({course:"p1",section:"Oscillations and waves",branch:"Oscillations",ready:true,
 eqb:{"p1-osc":["Oscillations",[
 ["Frequency","f = 1/T","f frequency (Hz), T period: time for one full cycle (s)"],
 ["Position in SHM","x = A·cos(2·π·t/T)","x position from the middle (m), A amplitude (m), t time since release (s), T period (s)"],
 ["Mass on a spring","T = 2·π·√(m/k)","T period (s), m mass (kg), k spring constant (N/m); independent of amplitude"],
 ["Spring oscillator energy","E = ½·k·A²","E total energy (J), k spring constant (N/m), A amplitude (m); no friction"],
 ["Top speed on a spring","v = A·√(k/m)","v speed at the middle (m/s), A amplitude (m), k spring constant (N/m), m mass (kg)"],
 ["Simple pendulum","T = 2·π·√(L/g)","T period (s), L length (m), g = 9.8 m/s²; small swings (under about 15°)"]]]}},[
{id:"p1-osc-1",lv:1,title:"Simple harmonic motion",demo:"ph-spring",eqs:["p1-osc"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A guitar string, a playground swing, the quartz crystal in a watch, the air in a flute: all of them vibrate in the same mathematical way."},
      {t:"p",x:"It all starts with a force that pulls back toward the middle."}]},
  /* 1 · restoring force */
  {p:[{t:"eq",eq:"F = −k x",cap:"restoring force · x from the middle"},
      {t:"p",x:"Pull a mass on a spring to one side and the spring pulls it back, harder the farther you pull. It overshoots, gets pulled back again, and so on."},
      {t:"take",x:"A restoring force proportional to displacement gives **simple harmonic motion** (SHM)."}]},
  /* 2 · vocab · Fill "frequency". 4 cycles in 10 s: T 2.5 s, f 0.40 Hz */
  {p:[{t:"vars",lab:"The words",vars:[["A","amplitude: the biggest distance from the middle"],["T","period: time for one full cycle, in s"],["f","frequency: cycles per second, in hertz (Hz)"]]},
      {t:"p",x:"$f = 1/T$. Four full swings in 10 s: $T$ = 2.5 s, and the [[frequency]] is 0.40 Hz."}]},
  /* 3 · cosine */
  {p:[{t:"eq",eq:"x = A cos(2π t / T)",cap:"released from x = A at t = 0"},
      {t:"tbl",head:["Time","Position"],rows:[["0","A"],["T/4","0 (the middle)"],["T/2","−A"],["T","A again"]]}]},
  /* 4 · amplitude independence · Guess */
  {p:[{t:"p",x:"Pull the same mass twice as far before letting go."},
      {t:"take",x:"Twice as far to travel, but the spring pulls twice as hard all the way, so it moves twice as fast. The period stays the same."}],
   g:{at:1,q:"What happens to the period?",o:[
    ["It stays the same",1,"In SHM the period doesn't depend on the amplitude."],
    ["It doubles",0,"It has twice as far to go, but it also goes twice as fast. The two cancel."]]}},
  /* 5 · clocks */
  {p:[{t:"p",x:"Because the period doesn't depend on amplitude, an oscillator keeps steady time even as its swing slowly dies down."},
      {t:"take",x:"That's what makes springs, pendulums and quartz crystals good clocks."}]}
 ],
 qs:[
  {t:"fill",q:"A mass on a spring makes 15 full oscillations in 6.0 s. What is its period?",a:0.4,tol:0.02,unit:"s",
   why:"T = time/number of cycles = 6.0/15 = 0.40 s. 2.5 s divides the wrong way: that's the frequency in Hz."},
  {t:"fill",q:"Same oscillator (15 cycles in 6.0 s). What is its frequency?",a:2.5,tol:0.02,unit:"Hz",
   why:"f = 1/T = 1/0.40 = 2.5 Hz, or 15 cycles/6.0 s."},
  {t:"mc",q:"A mass on a spring is pulled out twice as far before it's released. What happens to its period?",ans:"It stays the same",wrong:["It doubles","It halves","It becomes 4 times longer"],
   why:"In SHM the period is set by the mass and the spring, not the amplitude: farther to go, but faster."},
  /* 1/440 = 2.27 ms */
  {t:"fill",q:"A tuning fork vibrates at 440 Hz. What is its period, in milliseconds?",a:2.273,tol:0.02,unit:"ms",
   why:"T = 1/f = 1/440 s = 0.00227 s = 2.27 ms."},
  {t:"mc",q:"Which force gives simple harmonic motion?",ans:"One proportional to the displacement, pointing back toward the middle",wrong:["A constant force pointing back toward the middle","One proportional to the speed","One pointing away from the middle"],
   why:"F = −kx: bigger displacement, bigger pull back. A constant force gives a different, non-sinusoidal bounce."},
  /* 0.10 cos(π/4) = 0.0707 m = 7.07 cm */
  {t:"fill",q:"A mass moves as x = 0.10 cos(2πt/2.0), with x in metres and t in seconds. Where is it at t = 0.25 s, in cm?",a:7.07,tol:0.02,unit:"cm",
   why:"2π × 0.25/2.0 = π/4, and 0.10 cos(π/4) = 0.0707 m = 7.07 cm. Not halfway (5 cm): a cosine isn't a straight line."},
  {t:"mc",q:"A mass on a spring is released from x = +A. Where is it half a period later?",ans:"At −A",wrong:["At 0, the middle","At +A","At +A/2"],
   why:"Half a cycle takes it across to the far side: x = A cos(π) = −A. It passes the middle at T/4."},
  {t:"order",q:"Rank these oscillators by period, shortest first.",items:["f = 4.0 Hz","T = 0.50 s","f = 1.0 Hz","10 cycles in 30 s"],
   why:"Periods: 0.25 s, 0.50 s, 1.0 s and 3.0 s."},
  {t:"match",q:"Match each word to what it means.",pairs:[["amplitude","the biggest distance from the middle"],["period","the time for one full cycle"],["frequency","the number of cycles per second"],["restoring force","a pull back toward the middle"]],
   why:"These four ideas describe every oscillation."},
  {t:"spot",q:"A mass on a spring swings 10 cm each side of the middle with a period of 1.2 s. Which line first goes wrong?",lines:["The amplitude is 10 cm.","Pulled to 20 cm instead, it has twice as far to travel.","So its period becomes 2.4 s."],bad:2,
   why:"It travels twice as far but twice as fast, so the period stays 1.2 s. SHM period doesn't depend on amplitude."}
 ]},

{id:"p1-osc-2",lv:2,title:"Mass on a spring",demo:"ph-spring",eqs:["p1-osc"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Load up a car's boot and it bounces more slowly over bumps. Stiffer springs make it bounce faster."},
      {t:"p",x:"Mass and stiffness set the period."}]},
  /* 1 · formula. 2π√(1.0/40) = 0.993 s */
  {p:[{t:"eq",eq:"T = 2π √{m / k}",cap:"ideal spring, no friction"},
      {t:"step",f:"m = 1.0 kg, k = 40 N/m: T = 2π √(1.0/40)",v:"0.993",u:"s",fin:1}]},
  /* 2 · ×4 mass · Guess */
  {p:[{t:"p",x:"Put 4.0 kg on the same spring."},
      {t:"take",x:"T ∝ √m, so 4 times the mass gives √4 = 2 times the period: 1.99 s."}],
   g:{at:1,q:"How does the period change?",o:[
    ["It doubles",1,"The period goes as the square root of the mass."],
    ["It becomes 4 times longer",0,"It goes as √m, not m: 4 times the mass, twice the period."]]}},
  /* 3 · energy · Fill "middle". E = ½ × 40 × 0.20² = 0.80 J; v = 0.20 √40 = 1.26 m/s */
  {p:[{t:"eq",eq:"E = ½ k A^2",cap:"total energy, stays constant"},
      {t:"p",x:"At the ends it's all spring PE; in the [[middle]] it's all KE, so that's where it moves fastest. With A = 0.20 m:"},
      {t:"step",f:"½ × 40 × 0.20² = ½ × 1.0 × v²",v:"1.26",u:"m/s",fin:1}]},
  /* 4 · table */
  {p:[{t:"tbl",head:["Where","Speed","Acceleration"],rows:[["the ends, x = ±A","zero","largest, kA/m"],["the middle, x = 0","largest","zero"]]},
      {t:"take",x:"Fastest where the force is zero; stopped where the force is biggest."}]},
  /* 5 · a max. 40 × 0.20/1.0 = 8.0 */
  {p:[{t:"p",x:"At the ends the spring pulls hardest: $F = kA$."},
      {t:"step",f:"a = 40 × 0.20 / 1.0",v:"8.0",u:"m/s²",fin:1},
      {t:"take",x:"Almost free-fall acceleration, at the very moment the block is at rest."}]}
 ],
 qs:[
  /* 2π√(0.5/200) = 0.314 */
  {t:"fill",q:"A 0.50 kg mass hangs on a spring with k = 200 N/m. What is its period of oscillation?",a:0.3142,tol:0.02,unit:"s",
   why:"T = 2π√(m/k) = 2π√(0.0025) = 2π × 0.050 = 0.314 s."},
  {t:"fill",q:"Same oscillator (T = 0.314 s). What is its frequency?",a:3.183,tol:0.02,unit:"Hz",
   why:"f = 1/T = 1/0.314 = 3.18 Hz."},
  {t:"mc",q:"The mass on a spring is made 4 times bigger. What happens to the period?",ans:"It doubles",wrong:["It becomes 4 times longer","It halves","It stays the same"],
   why:"T ∝ √m, and √4 = 2."},
  {t:"fill",q:"A spring with k = 50 N/m oscillates with amplitude 0.10 m. What is the total energy?",a:0.25,tol:0.02,unit:"J",
   why:"E = ½kA² = ½ × 50 × 0.010 = 0.25 J. 2.5 J forgets to square A."},
  /* 0.10 × √(50/0.5) = 1.0 */
  {t:"fill",q:"A 0.50 kg mass on that spring (k = 50 N/m, A = 0.10 m). What is its top speed?",a:1,tol:0.02,unit:"m/s",
   why:"At the middle all 0.25 J is KE: ½ × 0.50 × v² = 0.25, so v = 1.0 m/s. Or v = A√(k/m) = 0.10 × 10."},
  {t:"mc",q:"Where is a mass on a spring moving fastest?",ans:"At the middle, where the spring is relaxed",wrong:["At the ends","Halfway between the middle and an end","It moves at a constant speed"],
   why:"At the middle all the energy is kinetic. At the ends it momentarily stops and all the energy is in the spring."},
  /* k = 4π² × 2.0/0.80² = 123 */
  {t:"fill",q:"A 2.0 kg mass on a spring oscillates with a period of 0.80 s. What is the spring constant?",a:123.4,tol:0.02,unit:"N/m",
   why:"T = 2π√(m/k) rearranges to k = 4π²m/T² = 4π² × 2.0/0.64 = 123 N/m."},
  {t:"order",q:"Rank by period, shortest first.",items:["0.50 kg on k = 200 N/m","1.0 kg on k = 100 N/m","1.0 kg on k = 40 N/m","4.0 kg on k = 40 N/m"],
   why:"T = 2π√(m/k): 0.314, 0.628, 0.993 and 1.99 s."},
  {t:"match",q:"For a mass on a spring with no friction, match each place to its energy.",pairs:[["at the ends","all PE, momentarily at rest"],["in the middle","all KE, fastest"],["halfway out, x = A/2","PE is a quarter of the total"],["anywhere","KE + PE = ½kA²"]],
   why:"PE = ½kx², so at x = A/2 it's ¼ of ½kA². The total stays the same throughout."},
  {t:"spot",q:"A 1.0 kg block oscillates on a spring with k = 40 N/m and amplitude 0.20 m. Which line first goes wrong?",lines:["Its period is 2π√(1.0/40) = 0.993 s.","Its energy is ½ × 40 × 0.20² = 0.80 J.","It moves fastest at the ends, where the spring pulls hardest."],bad:2,
   why:"At the ends it stops: all the energy is PE. It's fastest at the middle, where the force is zero and all the energy is KE."}
 ]},

{id:"p1-osc-3",lv:2,title:"The pendulum",demo:"ph-pendulum",eqs:["p1-osc"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"The story goes that young Galileo timed a swinging cathedral lamp against his pulse. Wide swing or narrow, each took the same time."},
      {t:"p",x:"That observation led to the pendulum clock."}]},
  /* 1 · formula. 2π√(1.0/9.8) = 2.01 */
  {p:[{t:"eq",eq:"T = 2π √{L / g}",cap:"small swings, under about 15°"},
      {t:"step",f:"L = 1.0 m: T = 2π √(1.0/9.8)",v:"2.01",u:"s",fin:1}]},
  /* 2 · mass · Guess */
  {p:[{t:"p",x:"A 0.1 kg bob and a 5 kg bob hang on identical 1.0 m strings."},
      {t:"take",x:"There's no m in the formula. Gravity pulls the heavy bob harder, but it needs more force to accelerate: the same cancellation as in free fall."}],
   g:{at:1,q:"Which swings with the shorter period?",o:[
    ["Neither: they match",1,"T depends only on L and g."],
    ["The heavier one",0,"More weight, but also more mass to move. Mass cancels, just as heavy and light objects fall together."]]}},
  /* 3 · length · Fill "length". g(2.0/2π)² = 0.993 m */
  {p:[{t:"p",x:"T ∝ √L: a pendulum 4 times longer takes twice as long. To adjust a pendulum clock, you change its [[length]]."},
      {t:"vt",l:"length for a 2.00 s period",v:"L = 0.993",u:"m"}]},
  /* 4 · big swings. 60°: 2.15 vs 2.01 */
  {p:[{t:"p",x:"The formula is a small-angle approximation. Bigger swings take a little longer:"},
      {t:"tbl",head:["Release angle","Period (L = 1.0 m)"],rows:[["10°","2.01 s"],["60°","2.15 s"]]},
      {t:"take",x:"About 7% longer at 60°. Clockmakers keep the swing small."}]},
  /* 5 · Moon. 2π√(1/1.62) = 4.94 */
  {p:[{t:"p",x:"Change g and the period changes. On the Moon, g = 1.62 m/s²:"},
      {t:"step",f:"T = 2π √(1.0/1.62)",v:"4.94",u:"s",fin:1},
      {t:"take",x:"Timing a pendulum is a simple way to measure g."}]}
 ],
 qs:[
  {t:"fill",q:"What is the period of a simple pendulum 0.50 m long (small swings)?",a:1.419,tol:0.02,unit:"s",
   why:"T = 2π√(L/g) = 2π√(0.50/9.8) = 1.42 s."},
  {t:"mc",q:"A pendulum's bob is replaced with one twice as heavy, on the same string. What happens to the period?",ans:"It stays the same",wrong:["It doubles","It halves","It increases by √2"],
   why:"T = 2π√(L/g) has no mass in it."},
  /* 9.8/(4π²) = 0.248 */
  {t:"fill",q:"How long should a pendulum be for a period of exactly 1.0 s?",a:0.2482,tol:0.02,unit:"m",
   why:"L = g(T/2π)² = 9.8 × (1.0/6.283)² = 0.248 m."},
  {t:"mc",q:"A pendulum is made 4 times longer. What happens to its period?",ans:"It doubles",wrong:["It becomes 4 times longer","It halves","It stays the same"],
   why:"T ∝ √L, and √4 = 2."},
  /* 2π√(1/3.71) = 3.26 */
  {t:"fill",q:"On Mars, g = 3.71 m/s². What is the period of a 1.0 m pendulum there?",a:3.262,tol:0.02,unit:"s",
   why:"T = 2π√(1.0/3.71) = 3.26 s, compared with 2.01 s on Earth."},
  {t:"mc",q:"A grandfather clock runs slow: its pendulum takes too long per swing. How do you fix it?",ans:"Shorten the pendulum",wrong:["Lengthen the pendulum","Use a heavier bob","Swing it wider"],
   why:"A shorter pendulum has a shorter period. Bob mass doesn't matter, and a wider swing makes it slightly slower still."},
  /* 1/(2π√(0.25/9.8)) = 0.996 */
  {t:"fill",q:"What is the frequency of a pendulum 0.25 m long?",a:0.9965,tol:0.02,unit:"Hz",
   why:"T = 2π√(0.25/9.8) = 1.00 s, so f = 1/T = 1.00 Hz."},
  {t:"order",q:"Rank these pendulums by period, shortest first.",items:["L = 0.25 m","L = 0.50 m","L = 1.0 m","L = 2.0 m"],
   why:"T = 2π√(L/g): 1.00, 1.42, 2.01 and 2.84 s."},
  {t:"match",q:"Match each change to its effect on a pendulum's period.",pairs:[["double the bob's mass","no change"],["make the string 4 times longer","period doubles"],["take it to a planet with 4 times Earth's g","period halves"],["swing from 5° instead of 3°","almost no change"]],
   why:"T = 2π√(L/g) for small swings: only L and g matter, each under a square root."},
  {t:"spot",q:"A student compares a 2.0 kg and a 0.50 kg bob on identical 1.0 m strings. Which line first goes wrong?",lines:["Both strings are 1.0 m long.","Gravity pulls the 2.0 kg bob 4 times harder.","So the 2.0 kg bob swings with a shorter period."],bad:2,
   why:"It also has 4 times the mass to accelerate. The two cancel, so both swing with T = 2.01 s."}
 ]},

{id:"p1-osc-4",lv:3,title:"Damping and resonance",demo:"ph-resonance",eqs:["p1-osc"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Pushing a child on a swing, you don't push hard. You push at the right moment, once per swing, and small pushes build a big swing."},
      {t:"p",x:"That's resonance."}]},
  /* 1 · damping · Fill "energy" */
  {p:[{t:"p",x:"Real oscillators slow down. Air resistance and friction take a little [[energy]] each cycle, so the amplitude dies away: **damping**."},
      {t:"take",x:"With light damping, the period hardly changes as the swings shrink."}]},
  /* 2 · resonance · Guess */
  {p:[{t:"p",x:"Every oscillator has a **natural frequency**: the one it swings at when left alone. Drive it with a push at some other frequency and it follows the push."},
      {t:"take",x:"Drive it at its natural frequency and each push adds energy at just the right moment: the amplitude grows large."}],
   g:{at:1,q:"At what rate should you push a swing to get it going highest?",o:[
    ["Once per swing, at its natural frequency",1,"Pushes then always arrive as it starts moving away, adding energy every time."],
    ["As fast as you can",0,"Fast pushes arrive at the wrong moments and fight the swing half the time."]]}},
  /* 3 · damping limits the peak */
  {p:[{t:"p",x:"How big does the swing get at resonance? The damping decides:"},
      {t:"tbl",head:["Damping","Swing at the natural frequency (× slow pushing)"],rows:[["low","about 10"],["medium","about 3.3"],["high","about 1.2"]]}]},
  /* 4 · swing. L = 2.5 m: T 3.17 s, f 0.315 Hz */
  {p:[{t:"p",x:"A swing is a pendulum. With 2.5 m ropes:"},
      {t:"step",f:"T = 2π √(2.5 / 9.8)",v:"3.17",u:"s",fin:1},
      {t:"take",x:"So push about once every 3 s: a natural frequency of 0.32 Hz."}]},
  /* 5 · bridges */
  {p:[{t:"p",x:"When London's Millennium Bridge opened in 2000, walkers' footsteps matched a sideways natural frequency and it swayed alarmingly."},
      {t:"take",x:"Engineers fitted dampers to soak up the energy. Buildings in earthquake zones use the same idea."}]}
 ],
 qs:[
  {t:"mc",q:"Why does a swing left alone gradually stop?",ans:"Air resistance and friction remove a little energy every swing",wrong:["Gravity slowly wears out","Its period gets longer until it stops","Its mass decreases"],
   why:"That's damping: energy turns into heat in the air and the pivots, so the amplitude shrinks."},
  {t:"mc",q:"When does resonance happen?",ans:"When the driving frequency matches the natural frequency",wrong:["When there's no damping at all","When the driving force is very large","When the oscillator is very heavy"],
   why:"Pushes in step with the natural motion add energy every cycle, so the amplitude builds up."},
  /* √(100/0.25)/2π = 3.18 */
  {t:"fill",q:"A 0.25 kg mass sits on a spring with k = 100 N/m and light damping. At what driving frequency will it resonate?",a:3.183,tol:0.02,unit:"Hz",
   why:"Its natural frequency is f = (1/2π)√(k/m) = √400/6.283 = 20/6.283 = 3.18 Hz."},
  {t:"mc",q:"An oscillator is given more damping. How does its resonance peak change?",ans:"It gets lower and broader",wrong:["It gets higher and narrower","It moves to a much higher frequency","It disappears completely at any damping"],
   why:"Damping removes energy, so the amplitude can't build up as much, and the response spreads over a wider range of frequencies."},
  /* 2π√(2.0/9.8) = 2.84 */
  {t:"fill",q:"A swing has 2.0 m ropes. How often should you push it to get it going high, in seconds between pushes?",a:2.838,tol:0.02,unit:"s",
   why:"Push once per natural period: T = 2π√(2.0/9.8) = 2.84 s."},
  {t:"mc",q:"A car's mirror rattles badly at one particular engine speed but not at others. Why?",ans:"The engine's vibration frequency matches the mirror's natural frequency",wrong:["The engine is most powerful at that speed","The mirror gets loose only at that speed","Air resistance is largest at that speed"],
   why:"That's resonance: at one engine speed the vibrations arrive in step with the mirror's own natural wobble."},
  {t:"fill",q:"A tall building sways with a natural period of 4.0 s. At what frequency of ground shaking would it resonate?",a:0.25,tol:0.02,unit:"Hz",
   why:"f = 1/T = 1/4.0 = 0.25 Hz. Engineers make sure such buildings are damped."},
  {t:"order",q:"Rank by natural frequency, lowest first.",items:["a 2.0 m pendulum","a 1.0 m pendulum","1.0 kg on a spring with k = 40 N/m","0.25 kg on a spring with k = 100 N/m"],
   why:"0.35, 0.50, 1.01 and 3.18 Hz."},
  {t:"match",q:"Match each word to what it means.",pairs:[["damping","energy slowly lost each cycle"],["natural frequency","how often it swings when left alone"],["driving frequency","how often it's pushed"],["resonance","a big swing when the two frequencies match"]],
   why:"Resonance is what happens when the driving frequency matches the natural frequency; damping limits how big it gets."},
  {t:"spot",q:"A student plans how to push a swing with a natural period of 3.0 s. Which line first goes wrong?",lines:["The swing's natural period is 3.0 s.","Pushing more often always adds more energy.","So I'll push every 1.0 s to make it go highest."],bad:1,
   why:"Pushes only add energy when they're in step with the swing. Out of step, they fight it. Push every 3.0 s."}
 ]}
]);
