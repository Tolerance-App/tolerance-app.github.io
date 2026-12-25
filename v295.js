/* ===== v295 (2026-12-08): Work it out no longer converts degrees twice =====
   Seth (phone test, "A 200 N force acts at 30°"): "I put in the right values ... I got the wrong answer."
   Ten solver equations do the conversion themselves (cos(θ·π/180), atan(…)·180/π). Since v285 the calculator opens
   in DEG on degree questions, so the angle was converted twice (199.992 N instead of 173.2 N).
   1. Those equations are always evaluated with radian trig. The RAD/DEG switch is left as it is for typing. */
try{FB.ver="b295"}catch(e){}
try{const _ev295=svEval;svEval=function(q){
 const own=q&&/pi\s*\/\s*180|180\s*\/\s*pi/.test(q.e);if(!own||!CALC.deg)return _ev295.apply(this,arguments);
 CALC.deg=false;try{return _ev295.apply(this,arguments)}finally{CALC.deg=true}}}catch(e){}
try{NEWS.unshift({d:"2026-12-08",t:["Work it out gives the right answer on angle questions with the calculator in DEG."]})}catch(e){}
try{TF48.unshift({b:"b295",k:"deg295",t:"Angle equations solve correctly in DEG",c:"Work it out: F = 200, θ = 30, Solve. Fx should be 173.205.",go:["q","math-found-3",0,1]})}catch(e){}
