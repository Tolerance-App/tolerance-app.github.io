/* ===== v347 (2026-12-13): always land on Home after time away; no "Today's lesson" landing =====
   Seth: "I am still landing on a random page when I open the app from a while ago. Make them land at home. Never
   lesson of the day or whatever."
   Cause: v141 (v164.js) sends you Home after 15 minutes away only from a lesson, review or practice session. From
   Lab, a lab model, Field calc, Settings, Practice, a guide or any open sheet the app stayed where it was. And the
   first Home of each day was replaced by the "Today's lesson" screen (base home() -> daily()).
   1. Away 15 minutes or more (app hidden, phone locked, WebView frozen) -> Home, from every screen. Sheets and
      overlays are closed first. A lesson spot is still saved by v141, so the "Pick up where you left off" card shows.
      Under 15 minutes nothing changes. Left alone: first run (no courses or placement yet), a purchase in flight.
      Three triggers, because a frozen WebView does not always get a visibilitychange: visibilitychange, pageshow
      (back-forward cache), and a 30 s tick that notices a gap of 15 minutes or more between two ticks.
   2. daily() never takes over the screen: Home is always Home. The day card on Home still starts today's lesson. */
try{FB.ver="b347"}catch(e){}

/* ---------- 1. Home after time away ---------- */
const AWAY347=15*60e3;
let HID347=0,TICK347=Date.now();
function busy347(){try{
 if(!st.subj||!st.subj.length||!st.placed)return true;                              /* first run / placement offer */
 if(typeof OB176!="undefined"&&OB176)return true;
 if(view=="onboard")return true;
 if(typeof PM301!="undefined"&&PM301&&PM301.busy)return true;                       /* purchase in flight */
 }catch(e){}return false}
function clear347(){
 try{closeSheet(true)}catch(e){}
 try{if(typeof closeFan321=="function")closeFan321(true)}catch(e){}
 try{document.querySelectorAll("#scrim,#coach,#coach178,.coach,.toast172,#fanbg321").forEach(e=>e.remove())}catch(e){}
 try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}catch(e){}}
function goHome347(){try{
 if(busy347())return false;
 if(SS&&/^(lesson|review|practice)$/.test(SS.kind)){try{rsSave()}catch(e){}}
 SS=null;clear347();view="home";try{save()}catch(e){}home();
 try{window.dispatchEvent(new Event("home347"))}catch(e){}
 return true}catch(e){return false}}
function back347(away){try{TICK347=Date.now();if(away>=AWAY347)goHome347()}catch(e){}}
try{
 document.addEventListener("visibilitychange",()=>{try{
  if(document.hidden){HID347=Date.now();return}
  const away=HID347?Date.now()-HID347:Date.now()-TICK347;HID347=0;back347(away)}catch(e){}});
 addEventListener("pagehide",()=>{HID347=Date.now()});
 addEventListener("pageshow",e=>{try{if(e&&e.persisted){const away=HID347?Date.now()-HID347:0;HID347=0;back347(away)}}catch(e){}});
 setInterval(()=>{try{const now=Date.now(),gap=now-TICK347;TICK347=now;
  if(gap>=AWAY347&&!document.hidden){HID347=0;goHome347()}}catch(e){}},30e3);
}catch(e){}

/* ---------- 2. Home is always Home ---------- */
try{daily=function(){return false}}catch(e){}

/* ---------- 3. Device ID: a Copy button and "View ID", not the long ID on show ----------
   Seth: "Don't put the long Id in the menu, just put the [copy] button and a view ID dropdown if you can."
   The sheet (v270 on the website, v299 wording in the app) printed the 28-character ID in a box beside a small Copy
   button. Now: one full-width Copy button, and the ID stays folded under "View ID" (same pattern as the friends
   sheet's "Show code", v331). Copy still copies idText270(). */
function idTog347(){try{const c=document.getElementById("tsid270"),l=document.getElementById("idv347");if(!c||!l)return;
 c.hidden=!c.hidden;l.textContent=c.hidden?"View ID":"Hide ID";l.setAttribute("aria-expanded",c.hidden?"false":"true")}catch(e){}}
try{window.idTog347=idTog347}catch(e){}
try{const _ts347=tstSheet270;tstSheet270=function(){const r=_ts347.apply(this,arguments);
 try{const c=document.querySelector("#scrim #tsid270"),w=c&&c.closest(".fc32");
  if(w){const id=c.textContent,b=w.querySelector("button"),lab=b&&/my/i.test(b.textContent)?"Copy my ID":"Copy ID";
   const d=document.createElement("div");d.className="id347";
   d.innerHTML=`<button type="button" class="btn ghost" onclick="tstCopy270(this)">${lab}</button><button type="button" class="lk347" id="idv347" aria-expanded="false" aria-controls="tsid270" onclick="idTog347()">View ID</button><code id="tsid270" class="mono" hidden></code>`;
   d.querySelector("code").textContent=id;w.replaceWith(d)}}catch(e){}
 return r}}catch(e){}

/* ---------- 4. Borders in Settings sheets (audit 2026-12-13, 390 and 375 wide) ----------
   Seth: "Do border checks in menus, they are off ... anywhere with an ID or settings menu. Something against a field."
   a. A field beside a button (.fc32: Your name + Save, friend code + Add): the field had a 1 to 1.5 px outline and
      was 42 px tall, the button had none and was 36 px, so the pair sat uneven. Both are now the same height, and
      every field edge is 1 px.
   b. Daily goal sheet: "Streak freezes" and "Best streak" are filled cards whose text touched the card edge (a later
      list-row rule had set their side padding to 0) and the two cards touched. They get side padding and a gap.
   c. The friends sheet sat 2 px further in than every other sheet (18 px side padding against 16). */
try{const s=document.createElement("style");s.id="v347css";s.textContent=
`.fc32{align-items:stretch}
.fc32 .btn{min-height:42px;height:auto;align-self:stretch;border:1px solid var(--line)}
.fc32 input,.fc32 code{border-width:1px}
.sheet .hbrow{padding-left:14px;padding-right:14px}
.sheet .hbrow+.hbrow{margin-top:8px}
.sheet:has(.board):not(.tall):not(.pwm):not(.lp320):not(.fb336):not([class*="tools"]){padding-left:16px;padding-right:16px}
.id347{display:flex;flex-direction:column;align-items:stretch;margin:4px 0 2px}
.id347 .lk347{align-self:center;min-height:44px;padding:0 14px;border:0;background:none;color:var(--mu);font:inherit;font-size:13px;font-weight:600;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:4px;cursor:pointer}
.id347 code{display:block;margin:0 0 6px;padding:11px 12px;border:1px solid var(--line);border-radius:var(--r-ctl,10px);background:var(--bg);font:500 13px "JetBrains Mono",monospace;color:var(--tx);word-break:break-all;text-align:center;user-select:all;-webkit-user-select:all}
.id347 code[hidden]{display:none}`;
 document.head.appendChild(s)}catch(e){}

try{NEWS.unshift({d:"2026-12-13",t:["Opening the app after a while always starts on Home now, from any screen. Your lesson spot is kept on the “Pick up where you left off” card.","Home no longer gets replaced by a “Today’s lesson” screen.","Settings: your ID stays folded under “View ID”, with one Copy button. Tidier field and card edges in the Friends and Daily goal sheets."]})}catch(e){}
try{TF48.unshift({b:"b347",k:"home347",t:"Always land on Home after 15 minutes away",c:"Open Lab, a lab model, Field calc or Settings (or leave a sheet open). Leave the app for 15 minutes or more, then come back: Home, nothing open on top. Under 15 minutes: still where you were. From a lesson: Home with the Resume card.",go:["learn"]},
 {b:"b347",k:"id347",t:"Device ID: Copy button and View ID",c:"Settings, Account and progress, Device ID: one Copy button; the long ID shows only after View ID. Friends sheet: Your name field and Save are the same height. Daily goal sheet: Streak freezes and Best streak have padding and a gap.",go:["settings"]})}catch(e){}
