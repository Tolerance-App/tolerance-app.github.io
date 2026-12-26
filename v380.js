/* ===== v380 (2026-12-21): lab fixes from the b379 review (worm gear note, wrench turns one way, x-drop numbers, turned showpieces stay in their band) =====
   Fixes from the b379 review sheets (tol-session-shots/2026-12-22-review). Lab and showpiece pictures only.
   No st fields, no Firestore paths, no lesson or question change. */
try{FB.ver="b380"}catch(e){}

/* ---------- A. Worm gear lab (gears180x, Type Worm): the "motion shown N× slower" note sat on the wheel's lowest teeth
   (v350 puts it at x 292, y 206, right-aligned; the 40-tooth wheel reaches y 210 under it). For the worm only it moves
   to the bottom-left corner on two lines, left-aligned, where nothing is drawn. Bevel, rack and planetary keep theirs.
   Speeds are not changed (VIS350 / SLOW180, b351). */
function worm380(e){try{const t=e.textContent||"";e.setAttribute("x","8");e.setAttribute("text-anchor","start");e.removeAttribute("y");
 const i=t.indexOf(" shown ");if(!t){e.textContent="";return}
 const a=i>0?t.slice(0,i+6):t,b=i>0?t.slice(i+7):"";
 e.innerHTML=`<tspan x="8" y="${b?194:206}">${a}</tspan>`+(b?`<tspan x="8" y="206">${b}</tspan>`:"")}catch(x){}}
try{const D380=DEMOS.gears180x,_r380=D380.run;D380.run=function(v){const r=_r380.apply(this,arguments);
 try{if(Math.round(v.ty)==1&&r&&typeof r.svg=="string")r.svg=r.svg.replace(/<text class="slow350" x="292" y="206" text-anchor="end"([^>]*)>([^<]*)<\/text>/,(m,st,t)=>{
   const i=t.indexOf(" shown ");if(!t)return m;const a=i>0?t.slice(0,i+6):t,b=i>0?t.slice(i+7):"";
   return `<text class="slow350" x="8" text-anchor="start"${st}><tspan x="8" y="${b?194:206}">${a}</tspan>`+(b?`<tspan x="8" y="206">${b}</tspan>`:"")+`</text>`})}catch(e){}
 return r}}catch(e){}
/* dragging the speed re-times in place (v316) and v350 rewrites the note's text: lay it out again for the worm */
try{const _rt380=retime316;retime316=function(g,n){const r=_rt380.apply(this,arguments);
 try{if(r&&g.dataset.ty=="1"){const e=(g.ownerSVGElement||g).querySelector(".slow350");if(e)worm380(e)}}catch(e){}
 return r}}catch(e){}

/* ---------- G. Galaxy Fold cover screen (280 px, 115 % text): the header course name was cut mid-letter ("Mechanic")
   by the two-line rule's text-overflow:clip (v332.js); at 300 px and narrower it ends in an ellipsis instead. ---------- */
try{const s=document.createElement("style");s.id="css380";s.textContent="@media(max-width:300px){html.v332 .subpill.two332 .lpt b,html.v332 .subpill.two332>span:not(.sico):not(.lpt){text-overflow:ellipsis}}";document.head.appendChild(s)}catch(e){}

/* ---------- B. Bolt torque lab (x:mech-machine-1): the wrench rocked −18° → +14° → −18° under a one-way arrow, and
   the arrow ran counter-clockwise, which is loosening for a right-hand thread seen from above, while the cards are
   about tightening. Now the way a spanner is used: it fades in on the nut, turns it clockwise through 60° (2.8 s),
   fades out, and is put back on hidden (it never turns backwards on screen). The nut keeps its place between strokes
   (a hex turned 60° looks the same), so it reads as turning on and on, one way.
   The arrow is on the free left side of the nut and runs clockwise. Reduced motion: still (.m119, v119). Same
   picture otherwise (copied from v134 with only the nut, wrench and arrow changed). */
try{PIC121["x:mech-machine-1"]=function(v){const T=+v.T,d=+v.d,K=+v.K,Fp=+v.Fp,P=T/(K*d/1000)/1000,q=P/Fp,cx=74,bw=6+d*.6,y1=34,y2=86;
 let g=`<rect x="20" y="${y1}" width="108" height="26" fill="${MET134}" stroke="var(--fa)"/><rect x="20" y="${y1+26}" width="108" height="26" fill="${MET134D}" stroke="var(--fa)"/>`;
 g+=`<rect x="${cx-bw/2-1}" y="${y1}" width="${bw+2}" height="52" fill="var(--bg)"/><rect x="${(cx-bw/2).toFixed(1)}" y="${y1-6}" width="${bw.toFixed(1)}" height="${y2-y1+20}" fill="${SC119(q)}"/>`;
 g+=`<rect x="${(cx-bw*.95).toFixed(1)}" y="${y1-14}" width="${(bw*1.9).toFixed(1)}" height="10" rx="1.5" fill="var(--s3)" stroke="var(--fa)"/><rect x="${(cx-bw*.95).toFixed(1)}" y="${y2}" width="${(bw*1.9).toFixed(1)}" height="11" rx="1.5" fill="var(--s3)" stroke="var(--fa)"/>`;
 for(let y=y2+1;y<y2+16;y+=2.5)g+=`<path d="M${(cx-bw/2).toFixed(1)} ${y}l${bw.toFixed(1)} 1.6" stroke="var(--bg)" stroke-width=".8" opacity=".6"/>`;
 if(K<.16)for(let i=0;i<3;i++)g+=`<circle cx="${(cx+bw/2+4+i*3).toFixed(1)}" cy="${y2+15+i*3}" r="1.6" fill="#d8b44a"/>`;
 const al=6+14*Math.min(1.2,q);g+=H85.a(36,y1-6-al,36,y1-3,"var(--blue)",2)+H85.a(36,y2+6+al,36,y2+3,"var(--blue)",2)+H85.a(112,y1-6-al,112,y1-3,"var(--blue)",2)+H85.a(112,y2+6+al,112,y2+3,"var(--blue)",2);
 /* nut from above, a wrench tightening it (clockwise) in ratchet strokes */
 const nx=222,ny=52,D=4,io="animation-timing-function:ease-in-out",
  Kw=K122(`0%{transform:rotate(-30deg);opacity:0;visibility:visible}10%{transform:rotate(-30deg);opacity:1;${io}}80%{transform:rotate(30deg);opacity:1}90%{transform:rotate(30deg);opacity:0;visibility:visible}90.1%{transform:rotate(30deg);opacity:0;visibility:hidden}99.9%{transform:rotate(-30deg);opacity:0;visibility:hidden}100%{transform:rotate(-30deg);opacity:0;visibility:visible}`),
  Kn=K122(`0%,10%{transform:rotate(-30deg);${io}}80%,90%{transform:rotate(30deg)}90.01%,100%{transform:rotate(-30deg)}`),
  ph=ph122(D).toFixed(2),hx=[...Array(6)].map((_,i)=>[nx+15*Math.cos(i*Math.PI/3),ny+15*Math.sin(i*Math.PI/3)]);
 g+=`<g class="m119" style="${TO119(nx,ny)}animation:${Kw.nm} ${D}s linear ${ph}s infinite"><path d="M${nx+12} ${ny-9}L${nx+64} ${ny-6}A6 6 0 0 1 ${nx+64} ${ny+6}L${nx+12} ${ny+9}Z" fill="${MET134}" stroke="var(--fa)"/></g>`+
  `<g class="m119" style="${TO119(nx,ny)}animation:${Kn.nm} ${D}s linear ${ph}s infinite"><path d="M${hx.map(p=>p.map(c=>c.toFixed(1)).join(" ")).join("L")}Z" fill="var(--s3)" stroke="var(--fa)"/><circle cx="${nx}" cy="${ny}" r="${(bw/2).toFixed(1)}" fill="${SC119(q)}"/></g>`;
 const R=32,P2=a=>[nx+R*Math.cos(a*Math.PI/180),ny+R*Math.sin(a*Math.PI/180)],s=P2(115),e=P2(205),f=n=>n.toFixed(1),
  tg=[-Math.sin(205*Math.PI/180),Math.cos(205*Math.PI/180)];
 g+=`<path d="M${f(s[0])} ${f(s[1])}A${R} ${R} 0 0 1 ${f(e[0])} ${f(e[1])}" stroke="var(--orange)" stroke-width="1.6" fill="none"/>`+H85.a(e[0]-6*tg[0],e[1]-6*tg[1],e[0]+2*tg[0],e[1]+2*tg[1],"var(--orange)",1.6)+H85.t(nx,ny-26,`${T} N·m`,"middle","var(--orange)");
 const th=K<.16?"oiled threads":K>=.28?"rough, dry threads":"plain dry steel";
 g+=H85.t(20,128,`K ${K}: ${th}`,"start","var(--mu)")+H85.t(20,144,`clamps with ${sg134(P)} kN, ${Math.round(q*100)}% of proof`,"start",q>1?"var(--bad)":q>=.75?"var(--orange)":"var(--ok)");
 return {g,h:152,css:Kw.css+Kn.css}}}catch(e){}

/* ---------- C–E live in the d3 modules (edited in place): d3/show-drop.js (x-drop: bottom-pin CM acceleration at the
   start is 0, readout units never wrap alone, turned camera: clipped band, floor plate, captions apart; x-roche: clipped
   band), d3/show-collide.js (x-pi: clipped band). tools/dropcheck.py checks the CM number on every slider setting. ---------- */
try{NEWS.unshift({d:"2026-12-21",t:["Bolt torque lab: the wrench now tightens the nut, turning one way like the arrow.","Worm gear lab: the “motion shown slower” note no longer sits on the wheel.","3D Lab: turning the spring, Roche and collision pictures keeps them out of the text and graphs.","Work it out: the shear, heat transfer and basics power questions open the right steps again, also when their numbers change."]})}catch(e){}
try{TF48.unshift(
 {b:"b380",k:"worm380",t:"Worm gear note clear of the wheel",c:"Bevel, worm, rack and planetary lab → Type Worm. The note “motion shown 12× slower” sits on two lines at the bottom left, off the wheel's teeth. Drag Input speed to 3000 rpm: it says 150× and stays there. Bevel, Rack, Planetary: note where it was.",go:["lab","gears180x"]},
 {b:"b380",k:"wr380",t:"Wrench tightens one way",c:"Bolt torque lab: the spanner fades in on the nut, turns it clockwise (the way the orange arrow points, tightening), fades out and comes back. It never swings backwards. Reduce Motion on: everything still.",go:["lab","mech-machine-1"]},
 {b:"b380",k:"drop380",t:"Spring lab: numbers and turning",c:"3D Lab → The spring that holds it up. Table: Bottom pin, CM accel., start reads 0 at every slider setting (was 3.2 at M 0.5, m 0.05). Readouts: “Mass hits floor: top / bottom pin” keeps each s with its number. Drag the picture left and right: the floor is a flat plate, the rig never covers the t = line or the graph; in Both the two captions stay apart.",go:["lab","x-drop"]},
 {b:"b380",k:"cam380",t:"Turned showpieces stay in their band",c:"3D Lab → Counting collisions gives π: drag the picture fully left and right. The track stops at the line above “Why π?”, the counter and “small block” stay in order. The Roche limit: drag up and down: the orbit never covers the header or the inset.",go:["lab","x-pi"]},
 {b:"b380",k:"fcdeg380",t:"Field calc keeps its own DEG/RAD",c:"Tol Beta. Field calc set to RAD. Open a question in degrees, tap Work it out, close it, open Field calc from the tab bar: the chip still says RAD.",go:["field"]},
 {b:"b380",k:"svkb380",t:"Solver: no phone keyboard with own keys off",c:"Tol Beta. Settings → own keyboard off. Question with an equation, Work it out, tap a box on the solver card: only the app's keys show, no iPhone keyboard. Typing 2.5 lands in the box.",go:["q","mech-gear-1",2,true]},
 {b:"b380",k:"svrow380",t:"Solver card ends on a whole row (small phone)",c:"Tol Beta, iPhone SE size. Gear question, Work it out, solve step 1, then a wrong answer twice: the card above the keys never shows half a row of chips or half a line of text; the question bar shortens first.",go:["q","mech-gear-1",2,true]},
 {b:"b380",k:"gev380",t:"Graph Analyze: steps, flat curves, dragging",c:"Tol Beta. Graph floor(x) on the old Graph page, Integral −9.7 to 9.9: area −7.9 exactly. Graph y = 0, Zero: a sentence, no rings. Same curve twice, Intersect: a sentence. Drag an Integral fast on sin(1/x): smooth, the area comes on letting go. Copy an Analyze result after 7: line reads 7× and the value.",go:["field"]},
 {b:"b380",k:"ms380",t:"Multi-step Work it out on varied numbers",c:"Shear, heat transfer 2 and 3, basics force 4 (last question): Work it out opens Step 1 of 2 and the chain ends on the answer, also on a second try where the numbers change.",go:["q","basics-force-4",3,true]})}catch(e){}

/* ==== b380 calc ==== */
/* ---------- K. Calculator fixes from the b379 review (Tol Beta gate, FC2on(); gate off nothing here runs).
   Also in calc/ (edited in place): ui.js mount (opening Field calc keeps its own stored DEG/RAD and never takes a
   lesson's DEG), geval.js (Integral splits at jumps so floor(x) is exact; a drag works the area out once a frame with a
   cheap cap and in full on finger up; y = 0 / identical curves say so instead of 801 rings; every close path pops its
   Back step; tiny results copy in EE form; a copied number after a value is multiplied).
   K1. Solver boxes under the Field calc keypad (v378): with "own keyboard" off the boxes have inputmode="decimal", and
   svPick378 focuses one, so a phone would raise the system keyboard over the keypad. While the pad is up every box
   gets inputmode="none" (before any focus; svDraw draws new boxes on each key), the old value is put back when the pad
   goes. Selection, the caret, ← → and typing are the same. */
function svNoKb380(){try{if(!SV378.pad||!SV378.pad.root||!SV378.pad.root.isConnected)return;
 document.querySelectorAll("#scrim #tbody .sv input").forEach(i=>{const m=i.getAttribute("inputmode");if(m!=="none"){i.dataset.im380=m==null?"-":m;i.setAttribute("inputmode","none")}})}catch(e){}}
function svKbBack380(){try{document.querySelectorAll("input[data-im380]").forEach(i=>{const m=i.dataset.im380;if(m==="-")i.removeAttribute("inputmode");else i.setAttribute("inputmode",m);delete i.dataset.im380})}catch(e){}}
try{const _pk380=svPick378;svPick378=function(){svNoKb380();return _pk380.apply(this,arguments)}}catch(e){}
try{const _sd380=svDraw;svDraw=function(){const r=_sd380.apply(this,arguments);svNoKb380();return r}}catch(e){}
try{const _tb380=toolsBody;toolsBody=function(){const r=_tb380.apply(this,arguments);svNoKb380();return r}}catch(e){}
try{const _so380=svOff378;svOff378=function(){const r=_so380.apply(this,arguments);svKbBack380();return r}}catch(e){}
/* K2. Graph Analyze copy onto the lesson's line (v378 wioType378): after a value (7, a bracket, Ans) the number is
   multiplied (GEval.glue, as Ans and history values are), not run on into 71.5 */
try{wioType378=function(s){try{if(!on378()||view=="field")return false;const c=FC2UI.core(),g=t=>window.GEval&&GEval.glue?GEval.glue(c,String(t)):String(t);
 if(FC2UI.mode()=="sheet"){const ok=c.typeText(g(s));FC2UI.render();return ok}
 const was=c.draft();c.useDraft(typeof WIOKEY376=="string"?WIOKEY376:"tol_fc2w");let ok=false;try{ok=c.typeText(g(s))}finally{c.useDraft(was)}return ok}catch(e){return false}}}catch(e){}
/* K3. Solver page at 375 x 667: after Step 1 the card's scroll area ended through a row (the Given / Ans / RAD row
   half under the keys, "Answer box: —" and the reveal card's small print cut mid-text). After each fit and each card
   redraw: a row of text the area's bottom edge cuts through first gets room from the open question bar (v376's cap,
   whole lines plus half a line), else the area ends just above that row (the keys stay full size at the bottom; the
   rest scrolls). 390 x 844 has room and is not touched. */
const ROW380="button,input,img,svg,canvas,.qchip,.cdisp>*";
function svRows380(sc){const out=[];sc.querySelectorAll("*").forEach(e=>{if(e.closest("svg")&&e.tagName.toLowerCase()!=="svg")return;
 const cs=getComputedStyle(e);if(cs.visibility=="hidden")return;
 if(e.matches(ROW380)){const r=e.getBoundingClientRect();if(r.height&&r.width&&r.height<=64)out.push(r);return}
 /* text: each line of it (a paragraph cut between its lines is fine, through a line is not) */
 e.childNodes.forEach(n=>{if(n.nodeType==3&&n.textContent.trim()){const g=document.createRange();g.selectNodeContents(n);for(const r of g.getClientRects())if(r.height&&r.width)out.push(r)}})});return out}
function svEnds380(){try{const b=document.querySelector("#scrim #tbody.sv378"),sc=b&&b.querySelector("#svs378"),pd=b&&b.querySelector("#svp378");
 if(!sc||!pd||!SV378.pad)return;
 /* everything fits (390 x 844 and up): nothing to read or change, so the sheet's first frames are left alone */
 if(!b.classList.contains("cut380")&&sc.scrollHeight<=sc.clientHeight+1&&sc.getBoundingClientRect().bottom<=pd.getBoundingClientRect().top+0.5)return;
 b.classList.remove("cut380");sc.style.removeProperty("flex");
 const st=sc.scrollTop,cut=()=>{const bot=Math.min(sc.getBoundingClientRect().bottom,pd.getBoundingClientRect().top),rs=svRows380(sc).filter(r=>r.top<bot-1&&r.bottom>bot+1);
  return rs.length?{bot,top:Math.min(...rs.map(r=>r.top)),need:Math.max(...rs.map(r=>r.bottom))-bot}:null};
 if(st>2)return;   /* only the page at rest at the top: a row cut while the person scrolls is ordinary */
 let c=cut();if(!c)return;
 if(typeof wioShort376=="function"&&c.need<=40&&wioShort376(c.need+2)){c=cut();if(!c)return}
 let top=c.top;for(let k=0;k<6;k++){const rs=svRows380(sc).filter(r=>r.top<top-1&&r.bottom>top+1);if(!rs.length)break;top=Math.min(...rs.map(r=>r.top))}
 const h=Math.floor(top-sc.getBoundingClientRect().top);if(h<40)return;
 b.classList.add("cut380");sc.style.flex="0 0 "+h+"px";try{svMore378()}catch(e){}}catch(e){}}
try{const s=document.createElement("style");s.id="css380c";s.textContent=`#scrim #tbody.sv378>#svs378{grid-auto-rows:max-content}
#scrim #tbody.sv378.cut380>#svp378{margin-top:auto}
@media (max-height:700px){#scrim #tbody.sv378>#svs378>.cdisp{align-self:start}}
#scrim #tbody.sv378.cut380>#svs378.more378{-webkit-mask-image:none;mask-image:none}`;document.head.appendChild(s)}catch(e){}
try{const _ft380=svFit378;svFit378=function(){const r=_ft380.apply(this,arguments);svEnds380();return r}}catch(e){}
try{const _sd380b=svDraw;svDraw=function(){const r=_sd380b.apply(this,arguments);try{if(SV378.pad)requestAnimationFrame(svEnds380)}catch(e){}return r}}catch(e){}
/* K4. Ordered steps for a question with varied numbers (for everyone, not behind the gate). v306 draws new numbers
   for a question with `vary` each time it is shown (x.q is the filled text, x._vd the draw), so v277's ms277 compared
   MS277's hash with a text it never had and the ordered steps were silently lost (basics-force-4#3 since b306). A
   varied question is matched against its stored question (LS, by lesson id and index), as the hash was made from;
   ks277 still checks that the chain on the drawn numbers gives the drawn answer before it uses the steps. */
try{const _ms380=ms277;ms277=function(x){const r=_ms380.apply(this,arguments);if(r)return r;
 try{if(!x||!x._vd||!x.key)return null;const m=MS277[x.key];if(!m)return null;const k=String(x.key),j=k.lastIndexOf("#"),l=LS.find(z=>z.id===k.slice(0,j)),b=l&&l.qs&&l.qs[+k.slice(j+1)];
  return b&&m[0]===QH30(b.q)?m:null}catch(e){return null}}}catch(e){}
/* Work it out opens step 1 from QD30 (ms277Order puts the steps there with the same hash): mapped30 gets the same
   rule, for MS277 questions only (the 6 other varied questions with a QD30 map are left as they are) */
try{const _mp380=mapped30;mapped30=function(x){const r=_mp380.apply(this,arguments);if(r)return r;
 try{if(!x||!x._vd||!x.key||!MS277[x.key]||!ms277(x))return null;const o=QD30[x.key];return o&&o[0]===MS277[x.key][0]?o[1]:null}catch(e){return null}}}catch(e){}
/* ==== end b380 calc ==== */
