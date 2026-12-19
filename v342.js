/* ===== v342 (2026-12-11): the first-round 3D pictures are retired =====
   Seth: "The first set of 3d style with the really bad helical gear, not the clean line drawn bevel and the new helical.
   Those old labs can be discarded. ... Line drawing good, old 2d fine until we completely switch, higher definition 3d in
   premium fine until we rebuild."
   So a lesson demo's 3D picture shows only when it is a line picture on the public list (LINE330, v330.js). Every other
   K3 lesson picture (the lit, flat-polygon first round) is put back to its 2D demo, for everyone: the d3 flag, the iOS
   owner switch (v324) and the 3D Lab list (v325) no longer reach it. The showpieces (x-*) stay in the 3D Lab as they are.
   The files stay in d3/ (the check tools still open them as "<id>@3d" on a dev host), nothing is deleted.
   No st fields, no storage. */
function old342(id){try{return typeof K3=="object"&&K3.NEW&&K3.NEW[id]&&K3.OLD&&K3.OLD[id]&&!/^x-/.test(id)&&LINE330.indexOf(id)<0}catch(e){return false}}
function hide342(){try{if(typeof K3!="object"||!K3.NEW)return;for(const id in K3.NEW)if(old342(id)&&DEMOS[id]===K3.NEW[id])DEMOS[id]=K3.OLD[id]}catch(e){}}
try{const _md342=mountDemo;mountDemo=function(){hide342();return _md342.apply(this,arguments)}}catch(e){}
try{const _it342=d3Items325;d3Items325=function(){hide342();const D=_it342.apply(this,arguments);
 try{D.groups.forEach(g=>{g.it=g.it.filter(i=>!old342(i.id))});D.groups=D.groups.filter(g=>g.it.length)}catch(e){}return D}}catch(e){}
try{FB.ver="b342"}catch(e){}
try{NEWS.unshift({d:"2026-12-11",t:["Many more labs use the shaded line drawings: Statics, Mechanics of materials, Mechanical and Physics.","The course menu on Learn shows your courses first and a lock on the rest.","Field calc opens at its final size, with no jump."]})}catch(e){}
try{TF48.unshift({b:"b342",k:"ln342",t:"Line pictures wave 4, Learn course menu, Field calc open",c:"Lab: Statics (Method of sections, Frames, Pliers, Distributed load, Gate, Internal forces), Mechanics of materials (Stepped bar, Thermal stress, Power, Hollow shaft), Mechanical (Beam section, Shaft torsion, Pin shear, Piston, Helical gears, Key), Physics (Free fall, Puck, Push, Elevator, Friction, Projectiles, Vectors). Learn: tap the course button: your courses first, locks on the rest. Field calc: tap the orb from Learn and Lab: nothing moves after it appears."})}catch(e){}
