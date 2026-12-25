/* ===== v389 (2026-12-22): friend card only for people who use Friends =====
   Seth: "That's a breach of policy. Anything that could get me sued needs to be fixed before any other features."
   Before this, pushPeople (v32, v338) wrote people/{uid} = {streak,last,today,title,xp,nick,at} for EVERY account on
   every open, whether or not the person ever used Friends. The friend code is the account ID (NET.uid) itself, and
   firestore.rules let any signed-in user `get` people/{id} by ID.
   1. Opt-in lives in st (follows the account, syncs with progress): st.frOn389 = time sharing was turned on,
      st.frOff389 = time it was turned off on purpose (Stop sharing). Sharing is on while frOn389 > frOff389.
      mergeP28 keeps the larger of each on both copies, so sync can never turn sharing back on after Stop sharing,
      and never turns it off unless someone tapped Stop sharing (same pattern as st.miss / st.missOff, v96).
   2. What opts in: tapping "Copy my code" or "Share" in the Friends sheet, or adding a friend (paste or type).
      Only while the person has never tapped Stop sharing; after that only "Start sharing" turns it back on.
      Accounts that already had friends before b389 count as opted in (frOn389 = 1, so any real Stop sharing
      time from another device still wins).
   3. pushPeople writes the card only while sharing is on. While it is off, the card is deleted: once per account
      and off-time (localStorage tol_pc389), and again whenever this page wrote one earlier (a write already in
      flight when Stop sharing was tapped). The card is display-only: nothing reads it back as a source of truth
      (own row on the board is built from st; v338 chips and v174 counts skip your own ID).
   4. The card carries fr:true so a later rules change can refuse cards from builds before b389 (they write for
      everyone). Until the rules list `fr`, that write is refused, so the card is written without it and `fr` is
      retried after 6 h (localStorage tol_nofr389), the same way v338 handled `at`.
   5. Friends sheet: a plain line saying what friends see, Stop sharing / Start sharing. A friend whose card is
      missing reads "Not sharing yet".
   Not changed: firestore.rules (published by hand), the card's fields, account deletion (v136 still deletes
   people/{uid}), every progress rule (mergeP28 only gains two max-merged fields). */
(function(){
const ON="frOn389",OFF="frOff389",SIX=216e5;
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
function on(s){s=s||st;const a=+s[ON]||0,b=+s[OFF]||0;return a>0&&a>b}
function stopped(s){s=s||st;return (+s[OFF]||0)>0&&!on(s)}
/* accounts with friends from before b389: opted in, with the smallest possible time */
function legacy(){try{if(!(+st[ON])&&!(+st[OFF])&&Array.isArray(st.friends)&&st.friends.length){st[ON]=1;save()}}catch(e){}}
window.frShare389=()=>{try{legacy();return on()}catch(e){return false}};

/* ---- 1. sync: keep the latest on-time and the latest off-time from either copy ---- */
try{const _mg=mergeP28;mergeP28=function(a,b){const m=_mg.apply(this,arguments);
  try{[ON,OFF].forEach(k=>{const v=Math.max(+(a&&a[k])||0,+(b&&b[k])||0);if(v>0)m[k]=v})}catch(e){}return m}}catch(e){}

/* ---- 2. delete the card ---- */
function fresh(){NET.lastPush="";lsDel("tol_pp305")}   // v305 skips a write identical to one in the last 24 h
async function clear(force){
  if(!NET.db||!NET.uid)return false;
  const want=NET.uid+":"+(+st[OFF]||0);
  if(!force&&!NET.wrote389&&lsGet("tol_pc389")===want)return true;
  try{await NET.db.doc("people/"+NET.uid).delete();NET.wrote389=0;fresh();lsSet("tol_pc389",want);return true}
  catch(e){return false}}
window.frClear389=clear;

/* ---- 3. pushPeople: same body as v338, written only while sharing is on ---- */
function noAt(){try{return Date.now()-Number(lsGet("tol_noat338")||0)<SIX}catch(e){return false}}
function noFr(){try{return Date.now()-Number(lsGet("tol_nofr389")||0)<SIX}catch(e){return false}}
const perm=e=>!!e&&/permission/i.test(String(e.code||e.message||""));
try{pushPeople=async function(){if(!NET.db||!NET.uid||NET.dead136)return;
  legacy();
  if(!on())return clear();
  const body={streak:streakNow(),last:st.last?dayKey(st.last):"",today:dailyDone()?dayKey():"",title:dailyDone()&&st.daily&&st.daily.t?st.daily.t:"",xp:st.xp||0,nick:String(st.nick||"").slice(0,30)};
  const at=noAt()?"":(typeof at338=="function"?at338():"");if(at)body.at=at;
  if(!noFr())body.fr=true;
  const sig=JSON.stringify(body);if(sig==NET.lastPush)return;NET.lastPush=sig;
  let frTried=!!body.fr;
  for(let i=0;i<4;i++){
    if(!on()||NET.dead136){NET.lastPush="";return}   // Stop sharing (or delete) while this was waiting
    try{await NET.db.doc("people/"+NET.uid).set(body);NET.wrote389=1;lsDel("tol_pc389");
      if(!on())return clear(true);                  // Stop sharing landed while the write was in flight
      return}
    catch(e){NET.lastPush="";if(!perm(e))return;
      if(body.fr){lsSet("tol_nofr389",String(Date.now()));delete body.fr}       // rules without `fr` yet
      else if(!frTried){frTried=true;lsDel("tol_nofr389");body.fr=true}         // rules that now require `fr`
      else if(body.at){lsSet("tol_noat338",String(Date.now()));delete body.at}  // rules without `at` yet (v338)
      else return;
      NET.lastPush=JSON.stringify(body)}}}}catch(e){}

/* a sync that brings in Stop sharing from another device: remove the card right away */
try{const _al=applyLocal28;applyLocal28=function(){const was=on();const r=_al.apply(this,arguments);
  try{if(was&&!on())setTimeout(()=>{try{pushPeople()}catch(e){}},0)}catch(e){}return r}}catch(e){}

/* ---- 4. opting in and out ---- */
/* (the sheet redraw inside addFriend32 may already have run legacy() and set frOn389 = 1: still push now) */
function optIn(){try{if(stopped()||on()&&+st[ON]>1)return;st[ON]=Date.now();save();fresh();pushPeople();refresh()}catch(e){}}
/* b398: the sheet's sharing box says so at once (it read "Nothing shared yet", with no Stop sharing, until reopened) */
function refresh(){try{const b=document.querySelector("#scrim .sh389");if(b&&isFr())b.innerHTML=block()}catch(e){}}
function stop389(){try{st[OFF]=Date.now();save();fresh();
  clear(true).then(ok=>{try{toast48(ok?"Stopped sharing. Friends see nothing now.":"Stopped sharing. Your card will be removed when you’re online.")}catch(e){}});
  if(isFr())friendsSheet()}catch(e){}}
function start389(){try{st[ON]=Date.now();save();fresh();pushPeople();try{toast48("Sharing with friends")}catch(e){}if(isFr())friendsSheet()}catch(e){}}
window.stop389=stop389;window.start389=start389;
const isFr=()=>!!document.querySelector("#scrim .fr331, #scrim #adc32, #scrim #myc32");

/* the acts: Copy my code, Share, adding a friend (paste or typed) */
try{const _c=window.copy331;if(typeof _c=="function")window.copy331=function(){optIn();return _c.apply(this,arguments)}}catch(e){}
try{const _s=window.share331;if(typeof _s=="function")window.share331=function(){optIn();return _s.apply(this,arguments)}}catch(e){}
try{const _c32=copy32;copy32=function(){optIn();return _c32.apply(this,arguments)}}catch(e){}
const nF=()=>(st.friends||[]).length;
try{const _p=window.paste331;if(typeof _p=="function")window.paste331=async function(){const n=nF();const r=await _p.apply(this,arguments);if(nF()>n){optIn();wording()}return r}}catch(e){}
try{const _a=addFriend32;addFriend32=function(){const n=nF();const r=_a.apply(this,arguments);if(nF()>n){optIn();wording()}return r}}catch(e){}

/* ---- 5. the Friends sheet ---- */
try{document.head.insertAdjacentHTML("beforeend",`<style id="css389">
#scrim .sh389{margin:20px 0 12px;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r-card,16px)}
#scrim .sh389 p{margin:0;font-size:13px;line-height:1.45;color:var(--mu)}
#scrim .sh389 p b{color:var(--tx)}
#scrim .sh389 button{display:block;margin:10px 0 0;min-height:44px;padding:0 14px}
</style>`)}catch(e){}
const SEES="your name for friends, streak, XP, the last day you studied, today’s lesson and the furthest lesson in each course";
function block(){
  if(on())return `<p><b>Sharing with friends.</b> Anyone with your code can see ${SEES}. Nobody else can.</p><button type="button" class="btn ghost sm" id="stop389" onclick="stop389()">Stop sharing</button>`;
  if(stopped())return `<p><b>Not sharing.</b> Friends with your code see nothing about you. You still see the friends you added.</p><button type="button" class="btn ghost sm" id="start389" onclick="start389()">Start sharing</button>`;
  return `<p><b>Nothing shared yet.</b> When you copy or share your code, or add a friend, anyone with your code can see ${SEES}. You can stop at any time.</p>`}
function wording(){try{
  document.querySelectorAll("#scrim .brow:not(.me) small").forEach(s=>{if(/^Hasn’t opened Tolerance/.test(s.textContent))s.textContent="Not sharing yet"});
  const m=document.querySelector("#scrim #fm32");if(m&&/Their name shows once they open Tolerance/.test(m.textContent))m.textContent="Added. They show here once they share with friends too."}catch(e){}}
try{const _fs=friendsSheet;friendsSheet=function(){legacy();const r=_fs.apply(this,arguments);try{
  const sh=document.querySelector("#scrim .sheet");if(!sh||!isFr())return r;
  wording();
  const old=sh.querySelector("p.fine");if(old&&/^Friends see your name/.test(old.textContent))old.remove();
  let b=sh.querySelector(".sh389");if(!b){b=document.createElement("div");b.className="sh389";b.setAttribute("role","status");
    const close=[...sh.querySelectorAll(":scope > .btn.ghost")].find(x=>/closeSheet/.test(x.getAttribute("onclick")||""));
    if(close)close.before(b);else sh.appendChild(b)}
  b.innerHTML=block()}catch(e){}return r}}catch(e){}

try{TF48.unshift({b:"b389",k:"fr389",t:"Friend card only for people who use Friends",
  c:"Settings → Friends. With no friends yet the box near the bottom says Nothing shared yet. Tap Copy my code: it changes to Sharing with friends and lists what friends see. Tap Stop sharing: Not sharing, and a toast. Close and reopen Friends: still Not sharing. Tap Start sharing to turn it back on.",go:["settings"]})}catch(e){}
})();

/* ===== Release b389 (2026-12-22): one release of b381–b389 (merged on release-next). Bookkeeping for the whole release lives
   here, not in each layer: FB.ver, one NEWS entry, one Test recent fixes list, and the Open targets it needs.
   If a later layer joins this release, move the LAST line of this file (FB.ver + rel389()) to the end of that layer,
   set its build number there, and bump version.json: a two-line change. ===== */

/* ---------- R1. Test recent fixes → Open lands on the exact screen (Seth: "make sure they drop me exactly where they should")
   New targets on top of v48/v56/v64/v71/v96/v344/v383 (all still reached through the chain):
     ["keys"]               Field calc with the key editor open (FC2Edit.open)
     ["field", "eq"]        Field calc on its Equations tab
     ["guide"]              the guidebook of the first unit on the Learn path (guide(0) after learn())
     ["story", showId]      the showpiece, then its "The story behind it" sheet (study377; v383 typesets it)
     ["friends"]            Settings with the Friends sheet open
     ["remind"]             iPhone app: the reminder prompt itself (rp384Show); its counters in tol_remprompt384 are put back
                            when the sheet closes, so a test never uses up the day's real prompt. Web: a toast says app only.
     ["lab", id, {k: v}]    a lab with pickers / sliders set (e.g. Type Worm, View Moon), set by a real pill click / input event */
function preset389(o){try{const box=document.querySelector("#labd .demo[data-p]");if(!box||!o)return;const p=box.dataset.p;
 Object.keys(o).forEach(k=>{const v=String(o[k]),pill=box.querySelector(`.pill[onclick$="'${k}','${v}')"]`);
  if(pill){if(!pill.classList.contains("on"))pill.click();return}
  const i=document.getElementById(p+k);if(i&&i.type=="range"){i.value=v;i.dispatchEvent(new Event("input",{bubbles:true}))}})}catch(e){}}
function when389(test,fn,n){n=n||0;try{if(test())return fn()}catch(e){}if(n<40)setTimeout(()=>when389(test,fn,n+1),50)}
var RP389=null;
try{const _cs389=closeSheet;closeSheet=function(){const r=_cs389.apply(this,arguments);
 try{if(RP389){const s=RP389;RP389=null;if(s.v==null)localStorage.removeItem(s.k);else localStorage.setItem(s.k,s.v)}}catch(e){}return r}}catch(e){}
try{const _tg389=tfGo48;tfGo48=function(i){const it=TF48[i],g=it&&it.go,k=Array.isArray(g)?g[0]:null;
 const fresh=()=>{try{closeSheet(true)}catch(e){}SS=null};
 try{
  if(k=="keys"){fresh();field();when389(()=>window.FC2Edit&&document.querySelector(".fc2-root .fc2-pad"),()=>FC2Edit.open());return}
  if(k=="field"&&g[1]){fresh();field();when389(()=>document.querySelector(".fc2-root"),()=>fcTab313(g[1]));return}
  if(k=="guide"){fresh();learn();if(UNITS&&UNITS.length)guide(0);return}
  if(k=="story"){fresh();if(tfLab383(g[1]))setTimeout(()=>{try{study377(g[1])}catch(e){}},150);else toast48("Couldn't open that one");return}
  if(k=="friends"){fresh();settings();friendsSheet();return}
  if(k=="remind"){if(typeof window.rp384Show!="function"){toast48("The reminder prompt is in the iPhone app only");return}
   fresh();learn();const key=(window.RP384&&RP384.KEY)||"tol_remprompt384";const v=localStorage.getItem(key);rp384Show(false);RP389={k:key,v};return}   /* set after the sheet opens: sheet() closes the old one first */
 }catch(e){}
 const r=_tg389.apply(this,arguments);
 try{if(k=="lab"&&g[2]&&typeof g[2]=="object")when389(()=>document.querySelector("#labd .demo[data-p]"),()=>setTimeout(()=>preset389(g[2]),120))}catch(e){}
 return r}}catch(e){}

/* ---------- R2. Pendulum wave story (v377 text): at 20 s the lab's own label (b385, d3/show-spin.js NAMES) says
   "3 groups in step", not "three rows" (with q = 3 the groups sit at +θ₀, −θ₀/2, −θ₀/2: the eye sees two rows). */
try{const w=STUDY377["x-wave"];if(w&&typeof w.h=="string")w.h=w.h.replace("At 20 s it is a third, which gives three rows.","At 20 s it is a third, which gives 3 groups in step.")
 .replace("to see three rows, two rows, then one line.","to see 3 groups in step, two rows, then one line.")}catch(e){}

/* ---------- R3. NEWS and Test recent fixes for the whole release ---------- */
const NEWS389={d:"2026-12-22",t:[
 "A new Field calc for everyone: bigger keys you can move, resize and remove, a 2nd key, history you can tap to reuse, and Units, Equations and Graph with Analyze. Work it out uses the same keys.",
 "Labs: round things are drawn smooth on sharp screens, twisting arrows have one clean arrowhead, the worm gear turns faster, and changing a slider while a lab plays starts it again cleanly.",
 "3D Lab: a Moon view in The Roche limit, a calmer spring graph, and every story behind a showpiece rewritten, shorter, with drawn diagrams and real maths.",
 "Labs: the cantilever view zooms out when the bend gets big, the gear types speed up with Input speed, and the skater’s spin changes smoothly when the arms move.",
 "Lab pictures now match their physics and maths in many labs, from the rope round a post to the truss angle.",
 "A new first run: say who it’s for, try one model, pick your 3 free courses from pictures, then take a short tour.",
 "Reminders: in the iPhone app, a short note asks to turn them on, sent around the time you usually study.",
 "Friends: your friend card is shared only once you use Friends, and you can stop sharing at any time.",
 "Field calc: equation boxes you tap to replace, answers with their units, a graph that opens on the interesting part, and a Close button in Work it out.",
 "Less clutter: repeated titles, hints and labels removed across labs, the path and What’s new."]};
/* one card per thing Seth can see, most important first; each card is four short lines (Where / Do / Pass / Fail) */
const C389=(b,k,t,go,w,d,p,f)=>({b,k,t,go,c:"Where: "+w+"\nDo: "+d+"\nPass: "+p+"\nFail: "+f});
const TF389=[
 C389("b389","fr389","Friend sharing is your choice",["friends"],"the Friends sheet (tap Open)","tap Copy my code, then Stop sharing, then close and reopen Friends","the box says Sharing with friends, then Not sharing, and stays Not sharing","no sharing box, or it says Sharing again after you reopen Friends"),
 C389("b389","keys389","Key editor removes, resizes and moves keys",["keys"],"the Field calc key editor (tap Open)","tap = then Big, drag = onto 9, then tap a key like sin and its red minus","= grows with a note on what moved, = and 9 swap, and Remove asks first","a grey No room, a key that will not move, or a key gone without asking"),
 C389("b389","wo389","Solver warns on swapped boxes and comes back",["q","mech-gear-1",2,true],"the gear question with Work it out open (tap Open)","type 32 in m and 2.5 in N, tap =, then Close, close the sheet and reopen","m and N turn amber with a swapped note, and the solver card is back on reopen","a wrong-answer buzz, no note, or the plain calculator on reopen"),
 C389("b398","eq398","Equation boxes: tap to replace, = goes on",["field","eq"],"Field calc on the Equations tab (tap Open)","tap an equation, fill a box, tap that box and type a new value, then tap = with another box still empty","the tapped box turns blue and the new value replaces it, = moves to the next empty box, and the answer shows its unit","typing adds to the old value, = says Fill in every value while a box is empty, or the answer has no unit"),
 C389("b389","ball389","Round balls and no extra card in 3D Lab",["lab","x-brach"],"the fastest slide in 3D Lab (tap Open)","press Play and look at the balls, then scroll to the bottom of the page","smooth round balls, and the page ends with The story behind it","faceted balls, or a 3D Lab showpiece card under the story"),
 C389("b389","moon389","Roche limit has a Moon view",["lab","x-roche",{vw:1}],"The Roche limit with View set to Moon (tap Open)","press Play, then drag Orbit distance down toward the limit","the camera rides with the moon and the orange tide arrow grows past the blue tick","no Moon view, an orbit too fast to follow, or arrows that never change"),
 C389("b389","drop389","Falling spring starts on Both, calmer graph",["lab","x-drop"],"The spring that holds it up (tap Open)","press Play and watch the graph, then change End mass while it plays","Pull starts on Both, the graph has at most two named lines, and the run restarts","another Pull option to start, a busy graph, or a jump in the middle of a run"),
 C389("b389","play389","Moving a slider during Play restarts cleanly",["lab","p1-2d-2"],"the Projectiles from level ground lab (tap Open)","press Play, drag Launch angle while the ball flies, then let go","the ball waits at the start while you drag, then flies again when you let go","the ball jumps to a new spot in the air, or Play stops by itself"),
 C389("b394","story394","Stories behind the showpieces, rewritten",["story","x-drop"],"the story of The spring that holds it up (tap Open)","scroll to the end, then open the story of one more 3D Lab showpiece","a short lead, two or three headings, 3 or 4 drawn diagrams, formulas as real maths, sources at the end","a wall of text, a missing or cut-off drawing, or a formula in grey code type"),
 C389("b393","cant393","Cantilever view zooms out on a big bend",["lab","mech4"],"the Bend a cantilever lab (tap Open)","set Tip load P to 2000 N and Length L to 2 m, then drag Height h down to 5 mm and back","the bar stays in the frame, the header says view ×… in orange and the scale line flashes at each step","the tip leaves the frame, the view flickers between two scales, or the tip stops moving while δ changes"),
 C389("b393","gear393","Gear types speed up with Input speed",["lab","mech-gear-4",{ty:0}],"the Bevel, worm, rack and planetary lab (tap Open)","for Bevel, Rack, Planetary and Worm, drag Input speed slowly from 60 to 3000 rpm","each one turns clearly faster as you drag, slow but moving at 60, no flicker at 3000","the same look at every speed, or teeth that flicker or seem to turn backward"),
 C389("b396","pic396","Lab pictures fixed: rope, bars, truss",["lab","st-fr-4"],"Rope round a post (tap Open), then from Lab: Same load, different materials and Shallow trusses carry big forces","move every slider end to end in each of the three","rope: after whole wraps the free end leaves upward, after half wraps down; bars: aluminium stretches about 3 times steel; truss: 85° looks steep","the rope end points the wrong way, three bars that stretch alike, or a truss that stays flat at 85°"),
 C389("b391","fr391r","Replay the new first run",["replay391"],"Settings, Developer, Replay first run (tap Open)","walk it as a new person: guess on the bar, type a name, pick 3, then Give me a tour to the end","every page fits with at most two buttons, the bar turns, and the report lists what would be set and the first reminder","a page you can pass without choosing, a report with undefined, or your own courses or name changed after"),
 C389("b389","rp389","Reminder prompt shows your clock style",["remind"],"the reminder prompt in the iPhone app (tap Open)","read the sheet, then tap Not now","the time reads like your phone clock, such as 7 pm, and Not now closes it","a 24-hour time on a phone set to 12-hour, or a sheet that will not close"),
 C389("b390","lvl390","Path shows each level once",["learn"],"the Learn path, any course (tap Open)","scroll through a unit","the level shows once where it changes, with even gaps between lessons","a level line under every lesson, or uneven gaps"),
 C389("b398","wo398","Work it out: Close X, chips in the answer's unit",["q","basics-units-1",3,true],"a units question with Work it out open (tap Open)","tap the 350 mm chip, tap =, then tap the X at the top right","the line reads 0.35, = puts 0.35 in the answer box, and the X closes the sheet with the lesson still open","the chip types 350×10^−3, the box keeps an older sum, or the X is missing or ends the lesson")];
function rel389(){
 /* NEWS: the layers of this release each added a 2026-12-22 entry (v381, v383, v386): one plain entry instead */
 try{for(let i=NEWS.length-1;i>=0;i--)if(NEWS[i]&&NEWS[i].d=="2026-12-22")NEWS.splice(i,1);NEWS.unshift(NEWS389)}catch(e){}
 /* Test recent fixes: the b380+ cards of the separate builds go to the hidden list (fixcards --all still walks them;
    ticks in tol_tf48 are keyed by k and untouched) and this release's set is the list */
 try{const keep=TF48.splice(0,TF48.length);if(typeof TF48OLD383!="undefined")TF48OLD383.unshift(...keep);TF48.push(...TF389)}catch(e){}}
/* the release line (FB.ver + rel389) ends v396.js, the last layer of this release */
