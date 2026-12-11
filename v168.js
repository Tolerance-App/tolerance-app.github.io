/* ===== v168 (2026-12-06): calc1-limits-4 first question in plain words =====
   Was "“Both bounds collapse to the same value.”". Same objective, type and position. */
try{FB.ver="b168"}catch(e){}
try{qfix("calc1-limits-4",0,/^“Both bounds collapse/,q=>{
 q.q="“Near x = 0, our function is stuck between a lower bound and an upper bound, and both bounds approach 5.”";
 q.who="Teammate";
 q.ans="The function approaches 5 as x approaches 0.";
 q.wrong=["The function must equal 5 exactly at x = 0.","The function equals 5 at every x near 0.","The function approaches a value, but maybe not 5."];
 q.why="The two bounds close in on 5, and the function is caught between them, so it has to approach 5 too. This says nothing about x = 0 itself: a limit describes what happens near a point, and the function may not even be defined there. Being between the bounds near 0 does not make the function equal to 5 there. It cannot approach any other value, because the gap between the bounds shrinks to zero as x approaches 0."})}catch(e){}
try{TF48.unshift({b:"b168",k:"sq168",t:"Squeeze theorem: first question",c:"The first question is now in plain words. See if it reads well and feels fair.",go:["lesson","calc1-limits-4"]})}catch(e){}
