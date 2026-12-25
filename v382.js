/* ===== v382 (2026-12-22): calculator polish from the phone pass (Tol Beta build 80 = b380, gate on) =====
   Seth's iPhone pass on the new calculator. Seven items; the module parts are edited in place in calc/*.js
   (edit.js: key editor, core.js + ui.js: hold ⌫ in a box, ui.js: Equations inset). This layer holds the rest.
   No st fields, no Firestore paths, no lesson or question change. FB.ver / version.json are set at merge. */

/* ---------- 2. Nothing in the island, keypad, tab strip or key editor can be selected on a long press. ----------
   Seth: the "Calc" label in the bottom island got highlighted on a long press. The keypad, history, display and key
   editor sit inside .fc2-root, which is already user-select:none (calc/ui.js); the island (.nav) and the orb are
   outside it. Inputs and the answer pop-up (hold an answer → Copy) keep selection. For everyone: no one selects a
   tab label. */
/* 9. (tester flag) In the iOS app the unit guidebook's "Back to path" sat under v219's opaque status-bar strip
   (body::before, env(safe-area-inset-top) tall, z 65), so it could not be seen or tapped. guide() (index.html:1820) is
   the one shell() screen with no topbar(), which is what pads every other screen below the strip. The rule matches a
   .back that opens a .pad that opens the screen, i.e. only a screen without a topbar; app only (the web inset is 0). */
try{const s=document.createElement("style");s.id="css382";s.textContent=`
.nav,.nav *:not(input):not(textarea),.orb254,.orb254 *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.sv .eq60 .s60.swp382,.sv .slot.swp382 input{background:color-mix(in srgb,var(--orange) 22%,var(--s2))!important;box-shadow:0 0 0 2px var(--orange)!important}
.swn382{display:block;margin-top:6px;font-size:13px;line-height:1.4;font-weight:600;color:color-mix(in srgb,var(--orange) 78%,var(--tx))}
.app-native .screen>.pad:first-child>.back:first-child{margin-top:env(safe-area-inset-top)}
`;document.head.appendChild(s)}catch(e){}

/* ---------- 3. Solver card: right numbers in swapped boxes. ----------
   Seth: on mech-gear-1 (d = m·N, m = 2.5 mm, N = 32) typing m = 32 and N = 2.5 still gave 80 and was taken silently.
   Before b382: judge277 compares only the solved value with the target, so a swap whose product is right passes with
   no mark, and a swap whose result is wrong is a plain miss (red boxes, counts toward the reveal card).
   Now (gate on, FC2on()): when the boxes that are not right hold exactly the question's values for the other boxes (a
   permutation of what this step expects, checked with boxOk277 so modes, alts and tolerance are the judge's own),
   the swapped boxes go amber with one line, e.g. "Right numbers, swapped boxes: m is 2.5 mm, N is 32". The solved
   value stays in its box. It is never a miss: the miss count and the reveal flag are put back to what they were and
   the "bad" buzz is not given. The answer box and Check are untouched (judge277 still keeps a wrong result out of
   it), nothing is written to st. Editing a marked box clears its mark. Anything that is not a permutation: as before. */
function on382(){try{return typeof FC2on=="function"&&FC2on()}catch(e){return false}}
function perm382(n){const out=[],a=[...Array(n).keys()];(function go(k){if(k==n){out.push(a.slice());return}for(let i=k;i<n;i++){[a[k],a[i]]=[a[i],a[k]];go(k+1);[a[k],a[i]]=[a[i],a[k]]}})(0);return out}
function swap382(p){try{
 const K=ks277(p.x),w=K&&which277(K,p.f,p.unk);if(!w)return null;
 const C=chips239(p.x),tol=tol277(p.x);
 const S=p.syms.filter(s=>s!=p.unk&&w.step.alts.some(al=>al.asg[s]!=null));
 if(S.length<2||S.length>6)return null;
 const v=S.map(s=>svNum(p.vals[s]));if(v.some(x=>x===null))return null;
 const ok=(s,x)=>boxOk277(K,w,s,x,C,tol);
 const wrong=S.filter((s,i)=>!ok(s,v[i]));if(!wrong.length)return null;
 const P=perm382(S.length).find(P=>S.every((s,i)=>ok(s,v[P[i]])));if(!P)return null;
 /* each swapped box: the number that belongs there (as the person typed it) and its unit from the question */
 const say=wrong.map(s=>{const i=S.indexOf(s),j=P[i],t=String(p.vals[S[j]]).trim(),x=v[j];
  const c=C.find(c=>c&&c.u&&near239(x,c.raw,1e-6));return `${s} is ${t}${c?" "+c.u:""}`});
 return {syms:wrong,msg:"Right numbers, swapped boxes: "+say.join(", ")}}catch(e){return null}}
try{const _j382=judge277;judge277=function(p){
 let sw=null;try{if(on382()&&p&&p.x)sw=swap382(p)}catch(e){}
 try{if(CALC.sv)CALC.sv.swap382=null}catch(e){}
 if(!sw)return _j382.apply(this,arguments);
 let M=null,n0=0,rv0=false;try{M=miss277(p.x,p.f);n0=M.n;rv0=revQ277(p.x)}catch(e){}
 const h=typeof hap171=="function"?hap171:null;if(h)hap171=function(k){if(k==="bad")return;return h.apply(this,arguments)};
 let r;try{r=_j382.apply(this,arguments)}finally{if(h)hap171=h}
 try{const sv=CALC.sv;if(sv&&sv.f==p.f){if(M)M.n=n0;sv.rv277=rv0;sv.bad277=null;sv.note277="";sv.swap382=sw;svDraw()}}catch(e){}
 return r}}catch(e){}
try{const _svs382=svSet;svSet=function(s){try{const w=CALC.sv&&CALC.sv.swap382;if(w&&w.syms.includes(s)){w.syms=w.syms.filter(z=>z!=s);if(!w.syms.length)CALC.sv.swap382=null}}catch(e){}
 return _svs382.apply(this,arguments)}}catch(e){}
try{const _svd382=svDraw;svDraw=function(){const r=_svd382.apply(this,arguments);try{const sv=CALC.sv,w=sv&&sv.swap382,box=document.querySelector(".sv");
  if(!w||!box||!on382())return r;const syms=svSyms(EQX[sv.f]);
  w.syms.forEach(s=>{const i=syms.indexOf(s);if(i<0)return;box.querySelectorAll(`.s60-${i}`).forEach(el=>el.classList.add("swp382"));
   const inp=box.querySelector("#sv"+i),lb=inp&&inp.closest(".slot");if(lb)lb.classList.add("swp382")});
  if(!box.querySelector(".swn382")){const after=box.querySelector(".eqw63")||box.querySelector(".svg2")||box.lastElementChild;
   if(after)after.insertAdjacentHTML("afterend",`<span class="swn382" role="status">${esc(w.msg)}</span>`)}
 }catch(e){}return r}}catch(e){}

/* ---------- 8. Work it out opens the solver card on every fresh open (Seth: "It's like because I did it before it
   doesn't want to let me do it again"). ----------
   Cause: v46's auto-open runs once per AUTO46 = "<SS.i>|<question key>" (v239: CALC.a239, v277: CALC.a277 the same way),
   and nothing cleared it when the sheet closed; only Field calc (v276) and v64 did. So after Close on the solver card,
   or in a later run of the same lesson where the question sits at the same index, Work it out showed the plain
   calculator. v46's rule was "Close it to pick another" for that open (REFERENCE "auto-opens the question's equation
   (v46)"), not a lasting choice. Now (gate on) closing the sheet forgets all three marks, so the next open auto-opens
   again; Close on the card still shows the calculator for the rest of this open (tab switches included). */
try{const _cs382=closeSheet;closeSheet=function(){const r=_cs382.apply(this,arguments);
 try{if(on382()){try{AUTO46=null}catch(e){}CALC.a239=null;CALC.a277=null}}catch(e){}return r}}catch(e){}

/* ---------- news and the phone list ---------- */
try{TF48.unshift({b:"b382",k:"gb382",t:"Unit guidebook: Back to path below the status bar",c:"On the path, open any unit's guidebook (the book button by the unit title). Back to path sits fully below the clock and battery; tap it: you are back on the path. Try two courses.",go:["learn"]})}catch(e){}
try{TF48.unshift({b:"b382",k:"wo382",t:"Work it out: the solver every time",c:"Tol Beta only. Gear lesson, pitch diameter question: tap Work it out, tap Close on the solver card (the calculator shows), close the sheet, open Work it out again: the solver card is back. Finish the lesson, run it again, same question: the solver card opens.",go:["learn"]})}catch(e){}
try{TF48.unshift({b:"b382",k:"fc382",t:"Field calc: every key moves and resizes; hold ⌫ in a box",c:"Tol Beta only. Open: Field calc. Hold 5, tap =, tap Big: = grows, 3 takes the place of − and a line says so. Drag = onto 9: they change places. Tap π: a red minus sits on its corner; tap it, Keep, then again, Remove. Done. Equations: the search box lines up with the keys' edges. Tap Normal stress, type 120, 2nd ) , 4, hold ⌫: only the 4 goes; Undo brings it back.",go:["field"]})}catch(e){}
try{TF48.unshift({b:"b382",k:"sv382",t:"Solver: right numbers in swapped boxes are flagged",c:"Tol Beta only. Open: Work it out lands on Step 1 (Pitch diameter, d = m · N). Type 32 into m and 2.5 into N, then =. d says 80, m and N turn amber and one line says: Right numbers, swapped boxes: m is 2.5 mm, N is 32. No red, no buzz, and two of these never bring the reveal card. Fix m: its amber goes.",go:["q","mech-gear-1",2,true]})}catch(e){}
