/* ===== v229 (2026-12-06): Launch button on the physics demos where something is let go =====
   Seth's flag (p1-1d-1 and every demo where an object moves from its inputs): inputs set, Launch runs the motion,
   then Reset. Built once in phys/kit.js (set LAUNCH): ph-pos ph-vel ph-acc ph-suvat ph-fall ph-shadows ph-proj
   ph-proj-h ph-river ph-puck ph-push ph-pair ph-atwood ph-drag ph-brake ph-skate ph-carts ph-com ph-race ph-pulley.
   The object waits at the start; changing an input sends it back there. Spinning, repeating and process demos keep
   Play. Also fixed in kit.js: Play could stick at zero when one frame was less than half a slider step (ph-drag). */
try{FB.ver="b229"}catch(e){}
try{TF48.unshift({b:"b229",k:"lch229",t:"Launch button on physics demos",c:"Motion, projectile and collision demos start at rest; set the sliders, press Launch, then Reset. Check the feel and say if any demo should keep Play.",go:["lesson","p1-1d-1"]})}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Physics demos where something moves now have a Launch button: set it up, let it go, reset."]})}catch(e){}
