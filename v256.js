/* ===== v256 (2026-12-07): You-sheet tour dot and the What's new line, behind FLAG("nav2") =====
   docs/NAV_PLAN → N3. The island reuses the old tab buttons, so v178's field/lab/practice dots and v252's icon sizes
   (flag D2) already apply to it. What moves: the "friends" unvisited dot goes from the flame to the avatar, and shows
   again on the Friends row inside the You sheet. */
try{FB.ver="b256"}catch(e){}
try{const s=document.createElement("style");s.id="css256";s.textContent=`
.you255 .dot178{top:5px;left:auto;right:5px}
.yg255 .row .dot178{position:static;display:inline-block;margin-left:7px;vertical-align:middle;box-shadow:none}
/* a dot would cover the mistake count; the count already draws the eye */
body.n254 .nav .tab .badge~.dot178{display:none}
`;document.head.appendChild(s)}catch(e){}

const due256=()=>{try{return you255()&&(+st.opens178||0)>=5&&st.ob176!="tour"&&!seen178("friends")}catch(e){return false}};
const DOT256='<i class="dot178" aria-hidden="true"></i>';

try{const _d256=dots178;dots178=function(){try{_d256.apply(this,arguments)}catch(e){}
 try{if(!you255())return;
  const f=document.querySelector(".topbar .stat .dot178");if(f)f.remove();
  const a=document.querySelector(".you255");if(!a)return;const has=a.querySelector(".dot178");
  if(!due256()){if(has)has.remove()}else if(!has)a.insertAdjacentHTML("beforeend",DOT256)}catch(e){}}}catch(e){}
/* v255 adds the avatar after v178's own shell wrapper has run, so draw the dots once more */
try{const _sh256=shell;shell=function(){const r=_sh256.apply(this,arguments);try{if(you255())dots178()}catch(e){}return r}}catch(e){}
try{const _y256=youSheet255;youSheet255=function(){const r=_y256.apply(this,arguments);
 try{const b=document.querySelector("#yfr255 b");if(b&&due256())b.insertAdjacentHTML("beforeend",DOT256)}catch(e){}return r}}catch(e){}

/* only for people who have the new bar: testers must not read about something they can't see */
try{if(you255())NEWS.unshift({d:"2026-12-07",t:["A lighter tab bar: Learn, Practice and Lab float at the bottom, Field calc has its own button, and your profile lives behind your avatar."]})}catch(e){}

try{TF48.unshift({b:"b256",k:"nav256",t:"Avatar dot and What's new",c:"With Floating tab bar on: until you've opened Friends, the orange dot sits on your avatar (not the flame) and on the Friends row. What's new mentions the new bar.",go:["learn"]})}catch(e){}
