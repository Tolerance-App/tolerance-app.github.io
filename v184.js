/* ===== v184 (2026-12-06): price survey removed =====
   docs/REDESIGN_PLAN.md → S4 (Seth said yes). Prices are decided, and the survey clashes with the real paywall.
   The entry points (after a lesson, and on Home via v167) now do nothing. Old answers in st.pq stay stored. */
try{FB.ver="b184"}catch(e){}
try{pqAsk=function(){}}catch(e){} /* pqDue is a const; asking is the only effect it has */
