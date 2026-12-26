/* ===== v356 (2026-12-16): the spur gear pictures really turn; readout removed =====
   Seth, on his iPhone, TestFlight 1.0.2 (55): "Still no spin", with the b355 readout showing fb=4 vis=0001 css=4:
   the four flipbook frames were switching, on the phone as everywhere else. The frames themselves were the bug:
   gsFlip (d3/demos-mech.js, the spur pair of "Parts of a spur gear" and "Gear ratio, speed and torque") built frame k
   turned by k whole teeth instead of k/4 of a tooth, so all four frames were the same picture. Never an iPhone problem;
   the earlier checks only proved that frames switched, not that they differed. Fixed in the module (fr(k/NF)).
   This layer only removes the b355 owner readout. The CSS frame driver of v355 stays. No st fields, no storage. */
try{FB.ver="b356"}catch(e){}
try{fbDiag355=function(){try{if(FB355.dg&&FB355.dg.parentNode)FB355.dg.remove()}catch(e){}}}catch(e){}

try{NEWS.unshift({d:"2026-12-16",t:["Spur gear labs: the gears turn (Parts of a spur gear; Gear ratio, speed and torque)."]})}catch(e){}
try{TF48.unshift({b:"b356",k:"gears356",t:"Spur gears turn",c:"Lab, Mechanical: Parts of a spur gear, then Gear ratio, speed and torque. Both gears turn and the teeth mesh. Change a slider: they keep turning.",go:["lab","gears180p"]})}catch(e){}
