/* ===== v283 (2026-12-07): launch prep round, the joining layer (docs/TESTFLIGHT_FORM_FEEDBACK.md, docs/PHONE_TESTS.md) =====
   The round itself is v273-v282, one layer per package:
     v273 paywall hardening (no-op while the paywall is off) · v274 cloud connects in the iOS app, feedback queue, Cloud line
     v275 mech1 carriage-bolt question, datums figure · v276 Field calc is a calculator · v277 chip feedback, step 1 then 2
     v278 Engineering Basics labs · v279 Basics everyday anchors · v280 Learn and Lab from the TestFlight form
     v281 sheet reaches the keyboard, thanks toast, icons, splash · v282 design polish (tap targets, contrast, motion)
   This layer only joins them: FB.ver, What's new, Test recent fixes. */
try{FB.ver="b283"}catch(e){}

try{NEWS.unshift({d:"2026-12-07",t:[
 "Field calc opens straight into a calculator: answers show as you type, recent sums stay on this device, and Units converts in two taps.",
 "Engineering Basics labs are hands-on: a tap fills a barrel while its graph draws itself, and length, area and volume sit side by side.",
 "Basics cards tie ideas to everyday things: a newton is about a small apple, a kilogram a litre of water.",
 "Wrong numbers in the calculator light up red. Miss twice and you can reveal them. Two-step problems open step 1 first.",
 "Tap Learn again to jump back to your next lesson. Lesson circles press down when you finish one.",
 "The Lab opens on your course, and the model comes first on each row.",
 "Feedback says thanks and takes you right back to where you were.",
 "Small buttons are easier to hit, dim text is easier to read, and Settings says honestly when your progress is only on this device."]})}catch(e){}

try{TF48.unshift(
 {b:"b283",k:"cloud274",t:"Cloud connects in the app",c:"App: Settings, bottom of the page: Cloud: connected. Send a flag: a Send button, then Thanks. In Airplane mode it still sends later."},
 {b:"b283",k:"fc276",t:"Field calc is a calculator",c:"Open Field calc: title clear of the Dynamic Island. Type 9.81×75: the answer shows live; = keeps it in Recent. Units: 60, mi/h, m/s gives 26.82 m/s. Equations opens the solver; close it and your entry is still there."},
 {b:"b283",k:"units278",t:"Length, area, volume side by side",c:"One Side L slider drives all three. At 1 m: 10 pieces, 100 squares, 1000 cubes.",go:["les","basics-units-1"]},
 {b:"b283",k:"pf278",t:"Prefix slider moves and shows real things",c:"Idea 3: drag the slider end to end. The readout changes at every step, with Length and Mass and something real of that size.",go:["les","basics-units-1"]},
 {b:"b283",k:"ruler278",t:"Ruler numbers stay put",c:"Open the lab: the numbers on the ruler never move when the blue box passes over them.",go:["les","basics-units-2"]},
 {b:"b283",k:"rate278",t:"Rates lab: a tap fills a barrel",c:"The barrel fills while the graph draws itself.",go:["les","basics-units-3"]},
 {b:"b283",k:"graph278",t:"Graph lab: a walker follows the graph",c:"Drag on the graph or the time slider: the walker follows.",go:["les","basics-units-4"]},
 {b:"b283",k:"chip277a",t:"Wrong numbers light up red, then reveal",c:"Work it out, put a wrong number in a box, Solve: it goes red and shakes. Miss twice: tap to reveal.",go:["q","mech4",2,1]},
 {b:"b283",k:"chip277b",t:"Two-step problem opens step 1 first",c:"Work it out opens q = ½ρV² first, then a Step 2 button for Lift.",go:["q","aero-aerodynamics-2",0,1]},
 {b:"b283",k:"mc277",t:"Work it out on a number multiple choice",c:"The question has a Work it out button.",go:["q","elec2",0,1]},
 {b:"b283",k:"bolt275",t:"Harder fasteners question",c:"The last question is the carriage bolt one.",go:["q","mech1",5,1]},
 {b:"b283",k:"datum275",t:"Datums drawing",c:"Idea 1 has a two-view part with datum features A, B and C.",go:["les","gdt-datums-1"]},
 {b:"b283",k:"learn280",t:"Learn re-tap, chips, end of the path, Lab",c:"On Learn, scroll away and tap Learn: it glides to your next lesson. Undone chips look like raised buttons. The Lab opens on your course with the model as the big button; the nozzle is only under Aerospace."},
 {b:"b283",k:"small281",t:"Keyboard gap, thanks, splash",c:"Open the flag sheet over a lab and tap the text box: the sheet reaches the keyboard. Send: Thanks for the feedback. Cold-open the app: a short launch animation."}
)}catch(e){}
