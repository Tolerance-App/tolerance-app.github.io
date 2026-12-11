/* ===== v233 (2026-12-06): Test out no longer freezes after the first question; no Skip during Test out =====
   1. Bug (playtest, b230): during Test out, Quit, the keypad and Continue all stopped responding. v179's CSS used the
      bare selector .tout179 for the small banner button, but v179 also puts class tout179 on <body> while a test runs.
      So body got the button's padding/border, and .tout179::after (the button's 44 px tap area, position:absolute)
      became a full-screen invisible layer on top of everything. Fix: scope those rules to button.tout179. The
      button keeps its enlarged tap area; body.tout179 .pokebtn (hide Poke during a test) is unchanged.
   2. Found while checking 1: the beta "Can't solve this? Skip" button (b7) counts a question as right, so skipping
      all 8 passed Test out and marked a whole unit done. Hidden and ignored during a Test out, like Poke. */
try{FB.ver="b233"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Fixed: Test out froze after the first question. It runs to the end again, and its questions can't be skipped."]})}catch(e){}
try{TF48.unshift({b:"b233",k:"tout233",t:"Test out: runs to the end",c:"Tap Test out on a unit banner and answer all 8 questions; Quit and Continue should work throughout, and there is no Skip button.",go:["learn"]})}catch(e){}
try{const s=document.getElementById("css179");if(s)s.textContent=s.textContent.replace(/^\.tout179(?=[{:])/gm,"button.tout179")}catch(e){}
try{const s=document.createElement("style");s.id="css233";s.textContent="body.tout179 .fbskip{display:none!important}";document.head.appendChild(s)}catch(e){}
/* 3. Also found: quitting a Test out left class tout179 on <body> (v179's bare() hook runs while SS still holds the
      test), so Poke and Skip stayed hidden in later lessons until a reload. Each question now sets the class from SS,
      and the Home/Learn screens (no question showing) always clear it. */
try{const _sq233=showQ;showQ=function(){try{document.body.classList.toggle("tout179",!!(SS&&SS.tout179))}catch(e){}return _sq233.apply(this,arguments)}}catch(e){}
const off233=()=>{try{document.body.classList.remove("tout179")}catch(e){}};
try{const _le233=learn;learn=function(){const r=_le233.apply(this,arguments);off233();return r}}catch(e){}
try{const _ho233=home;home=function(){const r=_ho233.apply(this,arguments);off233();return r}}catch(e){}
try{const _sk233=fbSkip;fbSkip=function(){if(SS&&SS.tout179)return;return _sk233.apply(this,arguments)}}catch(e){}
