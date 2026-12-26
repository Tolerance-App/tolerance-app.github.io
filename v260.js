/* ===== v260 (2026-12-07): more demo label hand fixes (docs/OVERLAP_PLAN.md step 4); uses FIX259 from v259.js ===== */
try{FB.ver="b260"}catch(e){}

/* seesaw: a long force arrow's number stays above the ground; carts: no shine or shadow stripe behind the mass */
FIX259["ph-seesaw"]=q=>q(/^\d+ N$/).forEach((t,i)=>{if(+t.getAttribute("y")>158)set259(t,+t.getAttribute("x")+(i?-10:10),158)});
pin259("ph-seesaw"," N");
FIX259["ph-carts"]=(q,v,svg)=>svg.querySelectorAll('rect[height="3"]').forEach(r=>r.remove());
