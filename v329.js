/* ===== v329 (2026-12-10): Lab course sheet fits above the keyboard while you search =====
   Seth (1.0.1 build 29, screenshot): "The search inside that is broken. It adds a large border under the menus when you
   open the keyboard."
   1. Cause: v320's course sheet (.sheet.lp320) has a fixed height of min(92dvh, 100dvh - top inset - 10 px), and on iOS
      dvh does not shrink for the keyboard. v281 (kb281) pads #scrim by the keyboard height so sheets end at the keyboard,
      which pushes this tall sheet up by the keyboard height without shrinking it: its header and search box go off the
      top of the screen, and the list's bottom padding (14 px + home-indicator inset) plus the v281 sheet-coloured strip
      show as a wide band above the keyboard.
      Fix: while the phone keyboard is up (same test as kb281: more than 80 px covered) and the Lab course sheet is open,
      the sheet's height is the visible height (visualViewport) minus the top inset and 10 px, so it sits between the
      status bar and the keyboard with the header and search box in view, and the list drops the home-indicator padding
      (the keyboard covers that strip). Keyboard down: both go back to v320's CSS. Runs after kb281 on the same events.
   No st fields, nothing stored. Other sheets untouched. */
try{FB.ver="b329"}catch(e){}
function lpKb329(){try{const v=window.visualViewport,d=document.getElementById("scrim"),s=d&&d.querySelector(".sheet.lp320");if(!v||!s)return;
 const kb=Math.max(0,Math.max(innerHeight,document.documentElement.clientHeight)-v.height-v.offsetTop),up=kb>80;
 s.style.height=up?`calc(${Math.round(v.height)}px - env(safe-area-inset-top,0px) - 10px)`:"";
 s.classList.toggle("kb329",up)}catch(e){}}
try{window.lpKb329=lpKb329;const v=window.visualViewport;if(v){v.addEventListener("resize",lpKb329);v.addEventListener("scroll",lpKb329)}
 addEventListener("focusin",()=>{setTimeout(lpKb329,80);setTimeout(lpKb329,380)});
 addEventListener("focusout",()=>{setTimeout(lpKb329,80);setTimeout(lpKb329,380)})}catch(e){}
try{const s=document.createElement("style");s.id="css329";s.textContent=`
#scrim .sheet.lp320.kb329 .lp-sc{padding-bottom:14px}
`;document.head.appendChild(s)}catch(e){}
try{NEWS.unshift({d:"2026-12-10",t:["Lab: searching for a course keeps the list and search box in view above the keyboard."]})}catch(e){}
try{[{b:"b329",k:"lk329",t:"Lab search above keyboard",c:"Lab tab: tap the course button, tap the search box. The sheet's top (Choose a course, Done, search) stays in view and the list ends right at the keyboard, no wide empty band."}].forEach(e=>TF48.unshift(e))}catch(e){}
