/* ===== v340 (2026-12-11): Learn course sheet: locks and grouping, same look as the Lab sheet =====
   Seth: in the menu where you switch topics on Learn, put a small lock on every course you cannot open, group the
   list (the courses you have first, then the ones you do not), and with Premium keep the 3 courses you picked first,
   then the rest. The Lab sheet (v320) already does this; the two sheets should match.
   Before: subSheet() (index.html, + v252's Sections row) listed only st.subj, grouped by field, no locks, so a course
   outside your list could only be reached through "Browse every lesson".
   Now subSheet() draws v320's sheet (same .lp320 classes, so v320's CSS and v329's keyboard fit apply): title + Done,
   search, a Sections row (v252's, same action), then two sticky sections and "Browse every lesson" (same action) last.
     - Paywall live, no Premium: "Your courses" = every course with something open (Engineering Basics, the 3 picks, a
       course with a finished lesson); "More courses · with Premium" = the rest, each with a lock.
       A locked course that is the one showing keeps its lock next to the check.
     - Premium (owners and testers count: prem176): "Your courses" = Basics when it is in st.subj + the 3 picks
       (picks176), "More courses" = the rest, no locks.
     - Paywall off (website): "Your courses" = st.subj, "More courses" = the rest (v320's rule), no locks.
   The lock rule is v320's: FLAG("paywall") and every lesson of the course closed by open176. Display and order only:
   open176 / prem176 / picks176 are read, never changed; no st field or storage is touched here.
   Taps: a course already in st.subj calls pickSub (as before); any other course calls openCourse (the existing
   "open this course on Learn" used by the Lab and end-of-course rows: adds it to st.subj, add-only). A locked course
   opens on Learn with its lessons locked, and a locked lesson shows the same sheet as today (lk303). */

let LS340=null;
function lsLock340(ls){try{return !!(typeof FLAG=="function"&&FLAG("paywall")&&ls.length&&ls.every(l=>!open176(l)))}catch(e){return false}}
function lsData340(){
 const subs=SUB.filter(s=>LS.some(l=>l.sub==s.id)),mineIds=st.subj||[];
 let pw=false,prem=false,picks=[];
 try{pw=!!FLAG("paywall")}catch(e){}try{prem=!!prem176()}catch(e){}try{picks=picks176()||[]}catch(e){}
 const rows=subs.map(s=>{const ls=LS.filter(l=>l.sub==s.id);
  return {id:s.id,i:SUB.indexOf(s),n:s.n,f:(typeof fieldOf=="function"?fieldOf(s):"")||"",c:s.c,les:ls.length,done:ls.filter(isDone).length,lock:lsLock340(ls),in:mineIds.includes(s.id)}});
 const first=!pw?r=>r.in:prem?r=>picks.includes(r.id)||(r.id==BASICS176&&r.in):r=>!r.lock;
 /* first group in st.subj order (as the Lab sheet lists them), anything else after in course order */
 const ord=r=>{const k=mineIds.indexOf(r.id);return k<0?1e3+r.i:k};
 return {mine:rows.filter(first).sort((a,b)=>ord(a)-ord(b)),rest:rows.filter(r=>!first(r)),free:pw&&!prem}}
const lsSub340=r=>r.done?`${r.done} of ${r.les} lessons done`:`${r.les} lesson${r.les==1?"":"s"}`;
function lsRow340(r,cur){const on=cur==r.id,sub=lsSub340(r);
 return `<button class="lp-r${on?" on":""}" style="--rc:${r.c}" onclick="${r.in?"pickSub":"openCourse"}(${r.i})" aria-label="${esc(r.n)}, ${esc(sub)}${r.lock?", part of Premium":""}${on?", showing now":""}"${on?' aria-current="true"':""}>${lpIco320(r.id)}<span class="lp-t"><b>${esc(r.n)}</b><small>${esc(sub)}</small></span>${r.lock?`<span class="lp-end lk">${IC.lock}</span>`:""}${on?`<span class="lp-end ck">${IC.check}</span>`:r.lock?"":`<span class="lp-end">${IC.chevR}</span>`}</button>`}
function lsList340(q){const P=LS340;if(!P)return "";q=(q||"").trim().toLowerCase();
 const D=P.D,cur=P.cur,hit=r=>!q||(r.n+" "+r.f).toLowerCase().indexOf(q)>=0;
 const sec=(t,right,rows)=>rows.length?`<section class="lp-g"><h3 class="lp-gh"><span>${t}</span>${right?`<small>${right}</small>`:""}</h3>${rows.map(r=>lsRow340(r,cur)).join("")}</section>`:"";
 const mine=D.mine.filter(hit),rest=D.rest.filter(hit);
 let h="",sc=null;
 if(!q){try{sc=sec174()}catch(e){}
  if(sc)h+=`<section class="lp-g lp-top"><button class="lp-r" onclick="closeSheet(true);sections()" aria-label="Sections, section ${sc.i+1} of ${sc.n}, ${esc(sc.name)}"><span class="sico lp-neutral">${IC.book||IC.path}</span><span class="lp-t"><b>Sections</b><small>Section ${sc.i+1} of ${sc.n} · ${esc(sc.name)}</small></span><span class="lp-end">${IC.chevR}</span></button></section>`}
 h+=sec("Your courses","",mine)+sec("More courses",q?"":D.free?"with Premium":String(rest.length),rest);
 if(!mine.length&&!rest.length)return `<p class="lp-none">No course matches “${esc(q)}”.</p>`;
 if(!q)h+=`<section class="lp-g ls340b"><button class="lp-r" onclick="closeSheet();lab()" aria-label="Browse every lesson, in the Lab"><span class="sico lp-neutral">${IC.flask||IC.search}</span><span class="lp-t"><b>Browse every lesson</b><small>In the Lab</small></span><span class="lp-end">${IC.chevR}</span></button></section>`;
 return h}
function lsFilter340(v){const b=$("#ls340s");if(!b)return;b.innerHTML=lsList340(v);b.scrollTop=0}

try{const _ss340=subSheet;subSheet=function(){
 try{
  if(typeof lpIco320!="function")throw 0;
  LS340={cur:curSub().id,D:lsData340()};
  sheet(`<div class="lp-h"><div><p class="kick">Learn</p><h2 class="sht" id="ls340t" tabindex="-1">Choose a course</h2></div><button class="lp-done" onclick="closeSheet()" aria-label="Done, close the course list">Done</button></div>
<div class="lp-s"><label class="lp-f">${IC.search}<input id="lsq340" type="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Search courses" oninput="lsFilter340(this.value)" onkeydown="if(event.key==='Enter')this.blur()" aria-label="Search courses"></label></div>
<div class="lp-sc" id="ls340s">${lsList340("")}</div>`,"var(--blue)","lp320 ls340");
  try{const d=$("#scrim .sheet");d.setAttribute("aria-labelledby","ls340t");
   setTimeout(()=>{try{const t=$("#ls340t");if(t&&$("#scrim .ls340"))t.focus({preventScroll:true})}catch(e){}},100)}catch(e){}
  return}catch(e){}
 return _ss340.apply(this,arguments)}}catch(e){}

try{const s=document.createElement("style");s.id="css340";s.textContent=`
.ls340b{margin-top:6px;border-top:1px solid var(--line)}
`;document.head.appendChild(s)}catch(e){}
