/* ===== v357 (2026-12-16): smoother spur and helical gear turning =====
   Seth, on his iPhone, TestFlight 1.0.2 (58): "They spin but it's like flip book instead of the really smooth bevel gear."
   The line-3D gear flipbooks drew 4 frames per tooth pitch (8 frames a second for the spur pair, 10 for helical).
   12 frames per pitch at the same turning speed (24 a second for the spur pair, 30 for helical) is smoother, but the line gate
   fails it on the flipbook budget: 459 to 773 KB against 300 KB, and 65 to 73 ms a redraw against 60 ms. So 12 frames is
   OWNER-ONLY for now (GNF in d3/demos-mech.js: own297() ? 12 : 4); everyone else keeps 4 frames, which passes the gate.
   Decide after Seth has felt it on his phone: keep 4, find a lighter 12, or turn the wheels continuously.
   The gear train picture (d3/demos-draw.js) is unchanged. This layer is the version only.
   No st fields, no storage. */
try{FB.ver="b357"}catch(e){}
try{NEWS.unshift({d:"2026-12-16",t:["Gear labs: a smoother turning is being tried out."]})}catch(e){}
try{TF48.unshift({b:"b357",k:"gears357",t:"Smoother gears (owner only)",c:"Lab, Mechanical: Parts of a spur gear, then Gear ratio, speed and torque, then Helical and herringbone gears. The gears turn smoothly, not in steps, and sliders still respond at once.",go:["lab","gears180p"]})}catch(e){}
