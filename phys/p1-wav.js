/* Physics 1 · Waves and sound (unit "wav"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04. Demos: phys/demos-waves.js. Speed of sound in air 343 m/s (20 °C).
   p1-wav-1  6 cards (G 1, F 1)  demo ph-wave
   p1-wav-2  6 cards (G 1, F 1)  demo ph-superpose
   p1-wav-3  6 cards (G 1, F 1)  demo ph-standing
   p1-wav-4  6 cards (G 1, F 1)  demo ph-db
   p1-wav-5  6 cards (G 1, F 1)  demo ph-doppler
   Calculus-only p1c-wav-1 is not written yet. */
PH.unit({course:"p1",section:"Oscillations and waves",branch:"Waves and sound",ready:true,
 eqb:{"p1-wav":["Waves and sound",[
 ["Wave speed","v = f·λ","v wave speed (m/s), f frequency (Hz), λ wavelength (m)"],
 ["Waves on a string","v = √(F/μ)","v wave speed (m/s), F string tension (N), μ mass per metre of string (kg/m)"],
 ["String or open pipe harmonics","f = n·v/(2·L)","f frequency (Hz), n = 1, 2, 3…, v wave speed (m/s), L length (m)"],
 ["Closed pipe harmonics","f = n·v/(4·L)","f frequency (Hz), n = 1, 3, 5… (odd only), v speed of sound (m/s), L length (m)"],
 ["Intensity from a point source","I = P/(4·π·r²)","I intensity (W/m²), P sound power (W), r distance (m); spreads evenly, no echoes"],
 ["Doppler, source approaching","f = f0·v/(v - u)","f heard (Hz), f0 emitted (Hz), v speed of sound (m/s), u source speed toward you (m/s)"],
 ["Doppler, source moving away","f = f0·v/(v + u)","f heard (Hz), f0 emitted (Hz), v speed of sound (m/s), u source speed away from you (m/s)"],
 ["Doppler, you move toward a still source","f = f0·(v + u)/v","f heard (Hz), f0 emitted (Hz), v speed of sound (m/s), u your speed toward the source (m/s)"]]]}},[
{id:"p1-wav-1",lv:1,title:"What a wave is",demo:"ph-wave",eqs:["p1-wav"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"In a stadium wave, each fan only stands up and sits down. Nobody walks anywhere, yet the wave races round the whole stadium."},
      {t:"take",x:"A wave carries energy from place to place. The medium it moves through [[stays where it is]]."}]},
  /* 1 · two kinds · Fill "longitudinal" */
  {p:[{t:"tbl",head:["Kind","The medium moves","Examples"],rows:[["transverse","across the direction of travel","a shaken rope, a guitar string"],["longitudinal","along the direction of travel","sound, a pushed slinky"]]},
      {t:"p",x:"Sound is a longitudinal wave: the air is squeezed and stretched as it moves back and forth."}]},
  /* 2 · vocabulary */
  {p:[{t:"vars",lab:"The words",vars:[["λ","wavelength: crest to crest, in m"],["f","frequency: crests passing per second, in Hz"],["v","wave speed: how fast a crest travels, in m/s"]]},
      {t:"eq",eq:"v = f λ",cap:"one wavelength passes every period"}]},
  /* 3 · example. 2.0 × 1.5 = 3.0 */
  {p:[{t:"p",x:"You shake a rope 2.0 times a second, and its crests are 1.5 m apart."},
      {t:"step",f:"v = 2.0 × 1.5",v:"3.0",u:"m/s",fin:1}]},
  /* 4 · Guess: speed set by medium */
  {p:[{t:"p",x:"A speaker plays a note, then a note at twice the frequency. Sound in air travels at 343 m/s."},
      {t:"take",x:"The medium sets the speed; the source sets the frequency. So λ = v/f halves."}],
   g:{at:1,q:"What changes for the higher note?",o:[
    ["Its wavelength halves",1,"Same air, same speed: double f means half λ."],
    ["It travels twice as fast",0,"All sounds in the same air travel at the same speed. Otherwise music would arrive out of order."]]}},
  /* 5 · hearing range. 343/440 = 0.780; 343/20 = 17.2; 343/20000 = 0.0172 */
  {p:[{t:"tbl",head:["Sound in air","Wavelength"],rows:[["20 Hz, lowest we hear","17.2 m"],["440 Hz, the A above middle C","78.0 cm"],["20 kHz, highest we hear","1.72 cm"]]},
      {t:"take",x:"Low notes have house-sized wavelengths, and high notes have fingertip-sized ones."}]}
 ],
 qs:[
  {t:"fill",q:"Ripples on a pond have a frequency of 4.0 Hz and a wavelength of 0.50 m. How fast do they travel?",a:2,tol:0.02,unit:"m/s",
   why:"v = fλ = 4.0 × 0.50 = 2.0 m/s."},
  {t:"mc",q:"In a stadium wave, what actually travels round the stadium?",ans:"The pattern and its energy",wrong:["The fans","The air above the crowd","Nothing travels at all"],
   why:"Each fan only stands and sits. The pattern moves on, just as a wave's energy moves while the medium stays put."},
  /* 343/256 = 1.340 */
  {t:"fill",q:"A 256 Hz tuning fork sounds in air (343 m/s). What is the wavelength of its sound?",a:1.34,tol:0.02,unit:"m",
   why:"λ = v/f = 343/256 = 1.34 m."},
  {t:"mc",q:"What kind of wave is sound in air?",ans:"Longitudinal: the air moves back and forth along the direction of travel",wrong:["Transverse: the air moves up and down across the direction of travel","A flow of air from the source to your ear","A stream of tiny particles fired from the source"],
   why:"Sound is a travelling pattern of squeezes and stretches. Each bit of air just shuffles back and forth."},
  {t:"fill",q:"An FM radio station broadcasts at 100 MHz. Radio waves travel at 3.00 × 10⁸ m/s. What is the wavelength?",a:3,tol:0.02,unit:"m",
   why:"λ = v/f = 3.00 × 10⁸/1.00 × 10⁸ = 3.00 m."},
  {t:"mc",q:"A sound's frequency is doubled, in the same air. What happens to its wavelength?",ans:"It halves",wrong:["It doubles","It stays the same, but the sound travels twice as fast","It stays the same"],
   why:"The air sets the speed (343 m/s). With v fixed, λ = v/f halves when f doubles."},
  {t:"fill",q:"Ocean wave crests are 12 m apart, and one passes a buoy every 4.0 s. How fast are the waves moving?",a:3,tol:0.02,unit:"m/s",
   why:"One wavelength passes per period: v = λ/T = 12/4.0 = 3.0 m/s (f = 0.25 Hz, and fλ gives the same)."},
  {t:"order",q:"Rank these sounds in air by wavelength, shortest first.",items:["20 kHz","1000 Hz","440 Hz","20 Hz"],
   why:"λ = 343/f: 1.72 cm, 34.3 cm, 78.0 cm and 17.2 m. Higher frequency, shorter wavelength."},
  {t:"match",q:"Match each word to what it means.",pairs:[["wavelength","the distance from crest to crest"],["frequency","crests passing per second"],["wave speed","how fast a crest travels"],["amplitude","how far the medium moves from rest"]],
   why:"These describe any wave, on a rope, on water or in air."},
  {t:"spot",q:"A cork floats on a pond as ripples pass at 0.50 m/s. Which line first goes wrong?",lines:["The ripples carry energy outward across the pond.","So the cork is carried outward at 0.50 m/s.","After 10 s, the cork is 5.0 m from where it started."],bad:1,
   why:"The cork bobs up and down in about the same place. The energy travels outward, but the water and the cork on it stay where they are."}
 ]},

{id:"p1-wav-2",lv:2,title:"Wave speed and superposition",demo:"ph-superpose",eqs:["p1-wav"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Tighten a guitar string and its note goes up. Waves run along a tighter string [[faster]]."},
      {t:"p",x:"And when two waves meet, their displacements add."}]},
  /* 1 · string speed. √(100/0.010) = 100 */
  {p:[{t:"eq",eq:"v = √{F / μ}",cap:"F tension (N) · μ mass per metre (kg/m)"},
      {t:"step",f:"F = 100 N, μ = 0.010 kg/m: v = √(100/0.010)",v:"100",u:"m/s",fin:1}]},
  /* 2 · Guess ×4 tension */
  {p:[{t:"p",x:"Pull the same string with 4 times the tension."},
      {t:"take",x:"v ∝ √F, so 4 times the tension gives twice the speed. Waves on a heavier string (bigger μ) travel slower and give lower notes, so bass strings are thick."}],
   g:{at:1,q:"How does the wave speed change?",o:[
    ["It doubles",1,"Speed goes as the square root of tension."],
    ["It becomes 4 times faster",0,"It goes as √F, not F: 4 times the tension, twice the speed."]]}},
  /* 3 · superposition · Fill "constructive" */
  {p:[{t:"p",x:"Where two waves overlap, their displacements add. Crest on crest makes a bigger crest: [[constructive]] interference. Crest on trough cancels: destructive."},
      {t:"tbl",head:["Two waves, amplitude A","Combined"],rows:[["in step (0°)","2A"],["opposite (180°)","0"]]}]},
  /* 4 · noise cancelling */
  {p:[{t:"p",x:"Noise-cancelling headphones listen to the noise and play the [[opposite]] wave, so the two cancel at your ear."},
      {t:"take",x:"After overlapping, waves carry on unchanged, as if they had never met."}]},
  /* 5 · beats. 442 − 440 = 2 */
  {p:[{t:"eq",eq:"f_{beat} = |f_1 − f_2|",cap:"two close frequencies"},
      {t:"p",x:"Two close notes drift in and out of step, so the sound [[swells and fades]]. Together, 440 Hz and 442 Hz pulse twice a second."},
      {t:"take",x:"Musicians tune by ear until the beats disappear."}]}
 ],
 qs:[
  /* √(64/0.004) = √16000 = 126.5 */
  {t:"fill",q:"A string has tension 64 N and a mass per metre of 0.0040 kg/m. How fast do waves travel along it?",a:126.5,tol:0.02,unit:"m/s",
   why:"v = √(F/μ) = √(64/0.0040) = √16000 = 126 m/s."},
  {t:"mc",q:"The tension in a string is made 4 times bigger. What happens to the wave speed?",ans:"It doubles",wrong:["It becomes 4 times faster","It halves","It stays the same"],
   why:"v = √(F/μ), and √4 = 2."},
  {t:"mc",q:"On the same string, a wave with twice the frequency is sent along. What happens?",ans:"Same speed, half the wavelength",wrong:["Twice the speed, same wavelength","Twice the speed, half the wavelength","Half the speed, same wavelength"],
   why:"The string's tension and mass set the speed. With v fixed, doubling f halves λ."},
  {t:"fill",q:"Tuning forks of 256 Hz and 260 Hz are struck together. What is the beat frequency?",a:4,tol:0.02,unit:"Hz",
   why:"f_beat = |260 − 256| = 4 Hz: the sound swells 4 times a second."},
  {t:"mc",q:"Two waves, each 3.0 cm in amplitude, meet crest to crest. How big is the combined crest?",ans:"6.0 cm",wrong:["3.0 cm","0 cm","9.0 cm"],
   why:"Displacements add: 3.0 + 3.0 = 6.0 cm. That's constructive interference."},
  /* 0.0050 × 200² = 200 */
  {t:"fill",q:"What tension makes waves travel at 200 m/s on a string with μ = 0.0050 kg/m?",a:200,tol:0.02,unit:"N",
   why:"v² = F/μ, so F = μv² = 0.0050 × 40 000 = 200 N."},
  {t:"mc",q:"How do noise-cancelling headphones work?",ans:"They play the opposite wave, so it cancels the noise",wrong:["They play the same wave louder to drown it out","They block all air from reaching your ear","They slow the sound waves down"],
   why:"Crest meets trough, so they cancel: destructive interference."},
  {t:"fill",q:"A piano string beats 3 times a second against a 440 Hz tuning fork, and it's slightly sharp (too high). What is its frequency?",a:443,tol:0.002,unit:"Hz",
   why:"The beat frequency is the difference: 3 Hz above 440 Hz is 443 Hz."},
  {t:"order",q:"Rank these strings by wave speed, slowest first.",items:["F = 100 N, μ = 0.010 kg/m","F = 64 N, μ = 0.0040 kg/m","F = 400 N, μ = 0.010 kg/m","F = 100 N, μ = 0.0010 kg/m"],
   why:"v = √(F/μ): 100, 126, 200 and 316 m/s."},
  {t:"match",q:"Match each situation to what happens.",pairs:[["two equal waves in step","the amplitude doubles"],["two equal waves exactly opposite","they cancel"],["440 Hz and 443 Hz together","3 beats per second"],["4 times the string tension","twice the wave speed"]],
   why:"Waves add point by point. Close frequencies beat at their difference. Wave speed is v = √(F/μ), so 4 times the tension doubles the speed."},
  {t:"spot",q:"Two pulses, each 2.0 cm high, travel toward each other on a rope. Which line first goes wrong?",lines:["When the crests overlap, the rope rises 4.0 cm.","A crest meeting an equal trough would flatten the rope there.","After meeting, both pulses are used up and gone."],bad:2,
   why:"Waves pass through each other unchanged. After overlapping, each pulse carries on as before."},
  {t:"mc",q:"A string is swapped for one with 4 times the mass per metre, at the same tension. What happens to the wave speed?",ans:"It halves",wrong:["It doubles","It drops to a quarter","It stays the same"],
   why:"v = √(F/μ): 4 times μ gives 1/√4 = half the speed. That's why bass strings are thick and heavy."}
 ]},

{id:"p1-wav-3",lv:2,title:"Standing waves",demo:"ph-standing",eqs:["p1-wav"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Pluck a guitar string and you get one clear note, not a random noise. That is because only certain waves [[fit]] between the fixed ends."},
      {t:"p",x:"Waves reflecting back and forth add up into a **standing wave**."}]},
  /* 1 · nodes · Fill "node" */
  {p:[{t:"p",x:"A standing wave doesn't travel. Some points never move at all: each is a [[node]]. Halfway between nodes, points called **antinodes** swing the most."},
      {t:"take",x:"Nodes are half a wavelength apart."}]},
  /* 2 · string formula. 286/(2 × 0.65) = 220 */
  {p:[{t:"p",x:"A string fixed at both ends has a node at each end, so a whole number of half-wavelengths must fit: λ = 2L/n."},
      {t:"eq",eq:"f_n = n v / 2L",cap:"n = 1, 2, 3…"},
      {t:"step",f:"L = 0.65 m, v = 286 m/s: f₁ = 286/1.30",v:"220",u:"Hz",fin:1}]},
  /* 3 · harmonics */
  {p:[{t:"tbl",head:["Harmonic","Half-waves on the string","Frequency"],rows:[["n = 1 (fundamental)","1","220 Hz"],["n = 2","2","440 Hz"],["n = 3","3","660 Hz"]]},
      {t:"take",x:"A plucked string sounds all of these [[at once]]. The mix is what gives each instrument its sound."}]},
  /* 4 · pipes · Guess */
  {p:[{t:"p",x:"Air in a pipe works the same way. An open end is an antinode; a closed end is a node. Compare a pipe open at both ends with one the same length but closed at one end."},
      {t:"take",x:"Closed: a quarter wave fits, λ = 4L, so f = nv/4L with only odd n. Open: f = nv/2L, like the string."}],
   g:{at:1,q:"A pipe open at both ends and a pipe closed at one end have the same length. Which plays the lower note?",o:[
    ["The closed pipe",1,"Only a quarter-wavelength fits, so its wavelength is twice as long: an octave lower."],
    ["The open pipe",0,"The open pipe fits half a wavelength. The closed pipe fits only a quarter, so its wavelength is longer and its note lower."]]}},
  /* 5 · example. 343/(2 × 0.50) = 343; 343/(4 × 0.50) = 171.5 */
  {p:[{t:"p",x:"A 0.50 m pipe, with sound at 343 m/s:"},
      {t:"tbl",head:["Pipe","Lowest note"],rows:[["open at both ends (like a flute)","343 Hz"],["closed at one end (roughly a clarinet)","172 Hz"]]}]}
 ],
 qs:[
  /* 320/1.6 = 200 */
  {t:"fill",q:"A string 0.80 m long carries waves at 320 m/s. What is its fundamental frequency?",a:200,tol:0.02,unit:"Hz",
   why:"f₁ = v/2L = 320/1.60 = 200 Hz."},
  {t:"fill",q:"A string fixed at both ends has a fundamental frequency of 200 Hz. What is the frequency of its third harmonic?",a:600,tol:0.02,unit:"Hz",
   why:"f₃ = 3 × f₁ = 600 Hz: three half-wavelengths on the string."},
  {t:"mc",q:"In a standing wave, how far apart are neighbouring nodes?",ans:"Half a wavelength",wrong:["One wavelength","A quarter of a wavelength","Two wavelengths"],
   why:"Node to antinode is λ/4, and node to node is λ/2."},
  /* 343/2.0 = 171.5 */
  {t:"fill",q:"A pipe 1.0 m long is open at both ends. What is its lowest frequency? (Sound: 343 m/s.)",a:171.5,tol:0.02,unit:"Hz",
   why:"Open at both ends: f₁ = v/2L = 343/2.0 = 172 Hz."},
  {t:"fill",q:"A pipe 0.25 m long is closed at one end. What is its lowest frequency? (Sound: 343 m/s.)",a:343,tol:0.02,unit:"Hz",
   why:"Closed at one end: λ = 4L = 1.0 m, so f₁ = 343/1.0 = 343 Hz."},
  {t:"mc",q:"Which harmonics can a pipe closed at one end play?",ans:"Only odd multiples of the fundamental",wrong:["Only even multiples","All whole-number multiples","Only the fundamental"],
   why:"It needs a node at the closed end and an antinode at the open end: 1, 3, 5… quarter-wavelengths fit."},
  {t:"mc",q:"A guitarist presses a string against a fret, shortening the vibrating part. What happens to the note?",ans:"It gets higher",wrong:["It gets lower","It stays the same","It gets louder but stays the same pitch"],
   why:"f = v/2L: a shorter L gives a higher frequency, with the same wave speed."},
  /* 286/(2 × 330) = 0.4333 */
  {t:"fill",q:"Waves travel at 286 m/s on a string. How long should it be for a fundamental of 330 Hz?",a:0.4333,tol:0.02,unit:"m",
   why:"f₁ = v/2L rearranges to L = v/2f = 286/660 = 0.433 m."},
  {t:"order",q:"Rank these pipes by lowest note, lowest first. (Sound: 343 m/s.)",items:["1.0 m, closed at one end","1.0 m, open at both ends","0.25 m, closed at one end","0.25 m, open at both ends"],
   why:"Closed f₁ = v/4L, open f₁ = v/2L: 85.8, 172, 343 and 686 Hz."},
  {t:"match",q:"Match each part of a standing wave to what's there.",pairs:[["node","a point that never moves"],["antinode","the point that moves most"],["the fixed end of a string","always a node"],["the open end of a pipe","an antinode"]],
   why:"Fixed and closed ends can't move, so they're nodes. Open ends let the air move freely, so they're antinodes."},
  {t:"spot",q:"A guitar string is 0.60 m long, with a wave speed of 300 m/s. Which line first goes wrong?",lines:["The ends are nodes, so the fundamental has λ = 2L = 1.20 m.","Its frequency is 300/1.20 = 250 Hz.","The second harmonic has λ = 2.40 m, so it's 125 Hz."],bad:2,
   why:"The second harmonic fits two half-waves: λ = L = 0.60 m, so f = 500 Hz. Higher harmonics have shorter wavelengths."}
 ]},

{id:"p1-wav-4",lv:3,title:"Sound intensity and decibels",demo:"ph-db",eqs:["p1-wav"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"The loudest sound you can stand carries about a trillion times the intensity of the faintest one you can hear."},
      {t:"p",x:"Decibels [[compress]] that huge range into numbers from 0 to about 130."}]},
  /* 1 · intensity. 1.0/(4π × 100) = 7.96e-4 */
  {p:[{t:"eq",eq:"I = P / 4π r^2",cap:"small source, sound spreading evenly in all directions"},
      {t:"p",x:"Intensity is power per square metre. A car horn putting out 1.0 W, heard 10 m away:"},
      {t:"step",f:"I = 1.0 / (4π × 10²)",v:"7.96 × 10⁻⁴",u:"W/m²",fin:1}]},
  /* 2 · Guess inverse square */
  {p:[{t:"p",x:"You walk from 10 m to 20 m away from the horn."},
      {t:"take",x:"The same power is spread over a sphere with 4 times the area, so the intensity drops to a quarter."}],
   g:{at:1,q:"What happens to the intensity?",o:[
    ["It drops to a quarter",1,"Intensity goes as 1/r²: twice as far, 1/4."],
    ["It halves",0,"The area of the sphere goes as r², so twice the distance spreads the sound over 4 times the area."]]}},
  /* 3 · decibels · Fill "ten" */
  {p:[{t:"eq",eq:"β = 10 log(I / I_0)",cap:"log base 10 · I₀ = 10⁻¹² W/m², the faintest sound we hear"},
      {t:"p",x:"Each extra 10 dB [[multiplies]] the intensity by ten."},
      {t:"tbl",head:["Level","Intensity (W/m²)"],rows:[["0 dB","10⁻¹²"],["60 dB, talking","10⁻⁶"],["120 dB, near pain","1"]]}]},
  /* 4 · example. 10 log(7.96e8) = 89.0 */
  {p:[{t:"p",x:"The horn at 10 m:"},
      {t:"step",f:"β = 10 log(7.96 × 10⁻⁴ / 10⁻¹²)",v:"89.0",u:"dB",fin:1},
      {t:"take",x:"At 20 m: a quarter of the intensity, 6 dB [[less]], so 83 dB."}]},
  /* 5 · rules of thumb. 10 log 2 = 3.01; 10 log 4 = 6.02 */
  {p:[{t:"tbl",head:["Change","Level"],rows:[["2 × the intensity (two equal sources)","+3 dB"],["twice as far away (open space)","−6 dB"],["10 × the intensity","+10 dB"]]},
      {t:"take",x:"Two identical machines at 70 dB make 73 dB, not 140 dB."}]}
 ],
 qs:[
  /* 2.0/(4π × 25) = 6.366e-3 W/m² = 6.37 mW/m² */
  {t:"fill",q:"A speaker sends out 2.0 W of sound evenly. What is the intensity 5.0 m away, in mW/m²?",a:6.366,tol:0.02,unit:"mW/m²",
   why:"I = P/4πr² = 2.0/(4π × 25) = 6.37 × 10⁻³ W/m² = 6.37 mW/m²."},
  {t:"mc",q:"You move twice as far from a small sound source. What happens to the intensity?",ans:"It drops to a quarter",wrong:["It halves","It stays the same","It drops to an eighth"],
   why:"I ∝ 1/r²: the sound spreads over 4 times the area."},
  {t:"fill",q:"A sound has an intensity of 1.0 × 10⁻⁵ W/m². What is its level in decibels?",a:70,tol:0.01,unit:"dB",
   why:"β = 10 log(10⁻⁵/10⁻¹²) = 10 log(10⁷) = 70 dB."},
  {t:"mc",q:"How does an 80 dB sound compare with a 60 dB sound?",ans:"It has 100 times the intensity",wrong:["It has 20 times the intensity","It has 1.33 times the intensity","It has twice the intensity"],
   why:"20 dB more is two steps of 10 dB: 10 × 10 = 100 times the intensity."},
  /* 60 + 10 log 2 = 63.01 */
  {t:"fill",q:"One machine makes 60 dB. What level do two identical machines make together?",a:63.01,tol:0.005,unit:"dB",
   why:"Twice the intensity adds 10 log 2 = 3.0 dB: 63 dB, not 120 dB."},
  /* 90 − 10 log 4 = 83.98 */
  {t:"fill",q:"A siren measures 90 dB at 2.0 m. What level would you measure at 4.0 m?",a:83.98,tol:0.005,unit:"dB",
   why:"Twice as far is 1/4 the intensity: 10 log(1/4) = −6.0 dB, so 84 dB."},
  {t:"mc",q:"What does 0 dB mean?",ans:"The faintest sound a typical ear can hear, 10⁻¹² W/m²",wrong:["Complete silence, no sound at all","The quietest sound any microphone can pick up","A sound with zero frequency"],
   why:"0 dB means I = I₀ = 10⁻¹² W/m². Sounds below that have negative decibel levels."},
  /* 10^(100/10) × 1e-12 = 0.01 */
  {t:"fill",q:"What intensity gives a sound level of 100 dB?",a:0.01,tol:0.02,unit:"W/m²",
   why:"100 dB is 10¹⁰ times I₀: 10¹⁰ × 10⁻¹² = 0.010 W/m²."},
  {t:"order",q:"Rank these sounds by intensity, lowest first.",items:["30 dB","1.0 × 10⁻⁶ W/m²","80 dB","1.0 W/m²"],
   why:"In decibels: 30, 60, 80 and 120 dB."},
  {t:"match",q:"Match each change to its effect on the sound level.",pairs:[["10 × the intensity","+10 dB"],["100 × the intensity","+20 dB"],["2 × the intensity","+3 dB"],["twice as far from the source","−6 dB"]],
   why:"β = 10 log(I/I₀): 10 log 10 = 10, 10 log 100 = 20, 10 log 2 = 3.0 and 10 log ¼ = −6.0."},
  {t:"spot",q:"A speaker gives 80 dB at 1.0 m. Which line first goes wrong?",lines:["At 2.0 m, the sound is spread over 4 times the area.","So the intensity there is a quarter as much.","So the level at 2.0 m is 80/4 = 20 dB."],bad:2,
   why:"Decibels are logarithmic: a quarter of the intensity is 10 log(¼) = −6 dB, so 74 dB."}
 ]},

{id:"p1-wav-5",lv:3,title:"The Doppler effect",demo:"ph-doppler",eqs:["p1-wav"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"An ambulance races past. Its siren sounds high as it comes toward you, then [[drops]] suddenly the moment it passes."},
      {t:"p",x:"The siren's own pitch never changed. Its motion did."}]},
  /* 1 · why · Fill "higher" */
  {p:[{t:"p",x:"A moving source chases the waves it sends ahead and runs away from the ones it sends behind."},
      {t:"p",x:"Ahead, the wavefronts bunch up, so the wavelength is [[shorter]] and the pitch is higher. Behind, they spread out and the pitch is lower."}]},
  /* 2 · formula */
  {p:[{t:"eq",eq:"f = f_0 v / (v ∓ u)",cap:"− approaching · + moving away"},
      {t:"vars",lab:"Symbols",vars:[["f₀","the frequency the source sends out"],["v","speed of sound, 343 m/s"],["u","speed of the source"]]}]},
  /* 3 · example. 700 × 343/313 = 767.1; 700 × 343/373 = 643.7 */
  {p:[{t:"p",x:"A 700 Hz siren on an ambulance moving at 30 m/s:"},
      {t:"step",f:"coming: 700 × 343/313",v:"767",u:"Hz"},
      {t:"step",f:"going: 700 × 343/373",v:"644",u:"Hz",fin:1}]},
  /* 4 · Guess: constant while approaching */
  {p:[{t:"p",x:"The ambulance drives straight at you at a steady 30 m/s."},
      {t:"take",x:"The pitch depends on the speed, not the distance. It gets louder as it gets closer, but the pitch stays at 767 Hz until it passes."}],
   g:{at:1,q:"Does the pitch keep rising as it gets closer?",o:[
    ["No: it's steady, then drops as it passes",1,"The speed toward you is constant, so the shift is constant."],
    ["Yes, it keeps rising",0,"What rises is the loudness. The pitch only depends on how fast it's coming toward you."]]}},
  /* 5 · uses */
  {p:[{t:"p",x:"If you move toward a still source instead, you meet the waves [[more often]]: f = f₀(v + u)/v."},
      {t:"take",x:"Radar speed guns, ultrasound scans of blood flow and weather radar all measure speed from the Doppler shift of reflected waves."}]}
 ],
 qs:[
  /* 500 × 343/318 = 539.3 */
  {t:"fill",q:"A train's 500 Hz horn approaches you at 25 m/s. What frequency do you hear? (Sound: 343 m/s.)",a:539.3,tol:0.01,unit:"Hz",
   why:"f = f₀v/(v − u) = 500 × 343/318 = 539 Hz."},
  /* 500 × 343/368 = 466.0 */
  {t:"fill",q:"Same train (500 Hz, 25 m/s) after it has passed and is moving away. What do you hear?",a:466,tol:0.01,unit:"Hz",
   why:"f = f₀v/(v + u) = 500 × 343/368 = 466 Hz."},
  {t:"mc",q:"A siren approaches you at a steady speed. How does the pitch you hear change as it gets closer?",ans:"It stays the same, above the siren's own pitch",wrong:["It keeps rising","It keeps falling","It stays at the siren's own pitch until it passes"],
   why:"The shift depends on the speed toward you, which is constant. The loudness rises; the pitch doesn't."},
  {t:"mc",q:"Why is the pitch higher ahead of a moving source?",ans:"The wavefronts are closer together there",wrong:["Sound travels faster ahead of the source","The source is louder in front","The air ahead is squeezed and heats up"],
   why:"Sound still travels at 343 m/s through the air. The source catching up with its own waves shortens the wavelength, so more crests arrive per second."},
  /* 400 × 363/343 = 423.3 */
  {t:"fill",q:"You drive at 20 m/s toward a stationary 400 Hz alarm. What frequency do you hear? (Sound: 343 m/s.)",a:423.3,tol:0.01,unit:"Hz",
   why:"A moving listener: f = f₀(v + u)/v = 400 × 363/343 = 423 Hz."},
  {t:"mc",q:"How does a police radar gun measure a car's speed?",ans:"From the frequency shift of waves reflected off the car",wrong:["From the noise its tyres make","From how bright the reflection is","From the sound of the engine"],
   why:"A moving car shifts the reflected radio waves' frequency. The bigger the shift, the faster the car."},
  /* 343 − 440 × 343/480 = 28.58 */
  {t:"fill",q:"An approaching siren's true pitch is 440 Hz, but you hear 480 Hz. How fast is it moving? (Sound: 343 m/s.)",a:28.58,tol:0.02,unit:"m/s",
   why:"480 = 440 × 343/(343 − u), so 343 − u = 440 × 343/480 = 314.4 and u = 28.6 m/s."},
  {t:"order",q:"A 440 Hz siren: rank these by the pitch you hear, lowest first.",items:["moving away at 30 m/s","standing still","approaching at 10 m/s","approaching at 30 m/s"],
   why:"f = 440 × 343/(343 ∓ u) gives 405, 440, 453 and 482 Hz. The faster the approach, the higher the pitch."},
  {t:"match",q:"Match each situation to what you hear.",pairs:[["the source coming toward you","a higher pitch than it sends"],["the source moving away","a lower pitch than it sends"],["the source passing you","a sudden drop in pitch"],["the source and you both still","its true pitch"]],
   why:"Approach raises the pitch and moving away lowers it. Passing switches from one to the other, so the pitch drops suddenly. With no motion there is no shift."},
  {t:"spot",q:"An ambulance approaches at a steady speed. Which line first goes wrong?",lines:["Ahead of it, the wavefronts bunch up.","So the pitch you hear is above the siren's own.","And the pitch keeps rising as it gets closer."],bad:2,
   why:"At a steady speed the shift is constant. It's the loudness that rises; the pitch drops only once it passes."}
 ]}
]);
