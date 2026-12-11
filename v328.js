/* ===== v328 (2026-12-10): no orange outline on the Lab course pill =====
   Seth: "Hint for that orange border around the labs in the dropdown. All of them have the border other than mechanical"
   and "I just told you to fix this".
   1. v320 gave the Lab course pill an orange edge (.subpill.lp320p.away) whenever the Lab course differs from the Learn
      course, so every course but Seth's Learn course (Mechanical) showed a thin orange outline. It read as a bug. The
      pill now keeps its normal grey edge (var(--line)) in every course. Nothing else changes: the sheet still starts with
      "Back to <Learn course>" and the kicker still says "same as Learn" when they match; the pill's aria-label still says
      "not the same as Learn". CSS only, no st fields, nothing stored. */
try{FB.ver="b328"}catch(e){}
try{const s=document.createElement("style");s.id="css328";s.textContent=`
.subpill.lp320p.away{border-color:var(--line)}
`;document.head.appendChild(s)}catch(e){}
try{NEWS.unshift({d:"2026-12-10",t:["Lab: the course button at the top no longer gets an orange outline when you browse a course other than your Learn course."]})}catch(e){}
try{[{b:"b328",k:"lo328",t:"No orange Lab outline",c:"Lab tab: pick a course other than your Learn course. The course button at the top has the same grey edge as always, no orange outline."}].forEach(e=>TF48.unshift(e))}catch(e){}
