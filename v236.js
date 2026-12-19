/* ===== v236 (2026-12-06): overnight loose ends =====
   First run: when Engineering Basics is ticked, it is the course the tour opens and the first lesson comes from.
      (Seth was asked and was asleep; the answer was assumed, see docs/LOOSE_ENDS_OVERNIGHT.md.) */
try{FB.ver="b236"}catch(e){}

/* ---------- Basics first, when ticked ---------- */
const basics236=()=>((st&&st.subj)||[]).includes("basics")&&LS.some(l=>l.sub=="basics"&&!isDone(l)&&isOpen(l));
try{const _first236=first176;first176=function(){return basics236()?LS.find(l=>l.sub=="basics"&&!isDone(l)&&isOpen(l)):_first236.apply(this,arguments)}}catch(e){}
try{const _done236=done176;done176=function(){try{if(basics236())st.cur=st.focus="basics"}catch(e){}return _done236.apply(this,arguments)}}catch(e){}

try{NEWS.unshift({d:"2026-12-06",t:["New here and ticked Engineering Basics? Your first lesson now comes from it."]})}catch(e){}
try{TF48.unshift({b:"b236",k:"basics236",t:"Basics first",c:"In a private window, tick Engineering basics during setup: the tour ends in a Basics lesson.",go:["lesson","basics-units-1"]})}catch(e){}
