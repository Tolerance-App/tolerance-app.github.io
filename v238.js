/* ===== v238 (2026-12-06): untangle audit, safe cleanups =====
   docs/UNTANGLE.md. Seth: "Are you doing small things in the most efficient way ... Comb it out."
   1. Learn drew every path connector twice: learn() draws them top-down, then v18's buPath() turns the units
      bottom-up and draws them all again. The first drawing was never seen. It is now skipped (if buPath doesn't
      run, it is drawn after all). Nothing on screen changes. */
try{FB.ver="b238"}catch(e){}

try{let skip238=0,owed238=0;
 const _dl238=drawLinks;drawLinks=function(){if(skip238){owed238=1;return}return _dl238.apply(this,arguments)};
 const _bu238=buPath;buPath=function(){skip238=0;const r=_bu238.apply(this,arguments);owed238=0;return r};
 const _learn238=learn;learn=function(){skip238=BU()?1:0;owed238=0;
  try{return _learn238.apply(this,arguments)}
  finally{skip238=0;if(owed238){owed238=0;try{drawLinks()}catch(e){}}}}}catch(e){}
