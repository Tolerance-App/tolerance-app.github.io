/* ===== v192 (2026-12-06): first-run playtest bugs (docs/REDESIGN_PLAN.md → S5) =====
   1. The first Quit after the first run reopened the lesson: the first run never reaches v18's boot step, so its
      "resume on boot" flag (RS_BOOT) was still set and the Quit used it up.
   2. Pick 3 showed "Physics 1 (calculus), 0 lessons": its lessons are shared (`also`), so count them through tree().
   3. Guess feedback read "Right. Right: …".
   4. Gears lesson 1 asks for the centre distance, which no card taught. */
try{FB.ver="b192"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Fixed: Quit now works the first time in your very first lesson."]})}catch(e){}

/* ---------- 1. starting or quitting a lesson means start-up is over ---------- */
try{const _sid188=startId;startId=function(){RS_BOOT=false;return _sid188.apply(this,arguments)}}catch(e){}
try{const _q188=quit;quit=function(){RS_BOOT=false;return _q188.apply(this,arguments)}}catch(e){}

/* ---------- 2. lesson counts include shared lessons ---------- */
try{const _row188=row176;row176=function(s){let h=_row188.apply(this,arguments);
 try{const n=tree(s.id).reduce((a,sec)=>a+sec.units.reduce((b,u)=>b+u.ls.length,0),0);h=h.replace(/<small>\d+ lessons<\/small>/,`<small>${n} lesson${n==1?"":"s"}</small>`)}catch(e){}
 return h}}catch(e){}

/* ---------- 3 + 4. card patches ---------- */
try{const _bu188=build;build=function(){const r=_bu188.apply(this,arguments);
 try{LS.forEach(l=>Object.values(l.rc||{}).forEach(c=>{((c&&c.g&&c.g.o)||[]).forEach(o=>{
   if(!o[1]||!/^Right[:.,]\s+/.test(o[2]||""))return;let w=o[2].replace(/^Right[:.,]\s+/,"");
   if(/^[a-z]{2,}[ ,]/.test(w)&&!/^(tan|sin|cos|log|ln) /.test(w))w=w[0].toUpperCase()+w.slice(1);o[2]=w})}))}catch(e){}
 /* a = (d1 + d2)/2: (36 + 84)/2 = 60 mm for the lesson's m = 2, N = 18 and 42 */
 try{const c=LS.find(l=>l.id=="mech-gear-1").rc[2];if(c&&!c.cd188){c.cd188=1;const i=c.p.length-1;
   c.p[i]=[].concat(c.p[i],{t:"eq",eq:"a = (d_1 + d_2) / 2",cap:"centre distance between two meshing gears"})}}catch(e){}
 return r}}catch(e){}
try{TF48.unshift({b:"b192",k:"fr192",t:"First-run fixes",c:"Quit works first time in the first lesson, Physics 1 (calculus) shows its lesson count, Guess feedback no longer says Right twice, and Gears lesson 1 teaches the centre distance.",go:["lesson","mech-gear-1"]})}catch(e){}
