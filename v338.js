/* ===== v338 (2026-12-10): friends on the lesson chips =====
   Seth: "Can we put your friends that have done that lesson too on the chips? Like encouragement? Max of three, then
   it has a + after. Have to be initials or something." Picked mockup A (design/friend_chips_mockups.png).
   1. Your friend card (people/{uid}) gains `at`: for each course you have started, the id of the furthest lesson you
      have done along that course's path (tree() order), space-separated, at most 600 characters. A friend counts as
      having done every lesson up to that point. No st, tol3 or progress change; nothing is removed from the card.
      firestore.rules must allow `at` (string, <= 600). Until Seth publishes that, a write with `at` is refused, so the
      card is written again without it and `at` is retried after 6 h (localStorage tol_noat338). Streak/XP keep syncing.
   2. fbnet.js cleanPerson() keeps `at` (string, 600 chars); it is only ever split into lesson ids and looked up in LS,
      never put into the page as HTML.
   3. Learn path: up to 3 initial bubbles (same initials() and names as the Friends board) on the bottom rim of every
      lesson chip a friend has done, then "+N". Friends ordered by most recent activity. Tapping the stack opens a
      short list of who did it. Redrawn after learn() and whenever friend cards change (resolveNames).
*/
FB.ver="b338";

/* ---- 1. the furthest lesson per course, for your own card ---- */
function order338(sub){const o=[];try{tree(sub).forEach(s=>s.units.forEach(u=>u.ls.forEach(l=>{if(LS.some(x=>x.id==l.id))o.push(l.id)})))}catch(e){}return o}
function at338(){try{const out=[];
  SUB.forEach(s=>{const o=order338(s.id);let f=-1;o.forEach((id,i)=>{if(st.done[id]!==undefined)f=i});if(f>=0)out.push({id:o[f],n:f})});
  out.sort((a,b)=>b.n-a.n);let r="";for(const x of out){const t=r?r+" "+x.id:x.id;if(t.length>600)break;r=t}return r}catch(e){return ""}}
function noAt338(){try{return Date.now()-Number(localStorage.getItem("tol_noat338")||0)<216e5}catch(e){return false}}

/* same body as v32 plus `at`; v136's "account deleted" stop is kept */
try{pushPeople=async function(){if(!NET.db||!NET.uid||NET.dead136)return;
  const body={streak:streakNow(),last:st.last?dayKey(st.last):"",today:dailyDone()?dayKey():"",title:dailyDone()&&st.daily&&st.daily.t?st.daily.t:"",xp:st.xp||0,nick:String(st.nick||"").slice(0,30)};
  const at=noAt338()?"":at338();if(at)body.at=at;
  const sig=JSON.stringify(body);if(sig==NET.lastPush)return;NET.lastPush=sig;
  try{await NET.db.doc("people/"+NET.uid).set(body)}
  catch(e){NET.lastPush="";if(body.at&&e&&/permission/i.test(String(e.code||e.message||""))){   // rules without `at` yet
    try{localStorage.setItem("tol_noat338",String(Date.now()))}catch(x){}
    delete body.at;const s2=JSON.stringify(body);NET.lastPush=s2;try{await NET.db.doc("people/"+NET.uid).set(body)}catch(x){NET.lastPush=""}}}}}catch(e){}

/* ---- 3. bubbles on the chips ---- */
const COL338=["#7FB8A4","#C9A26B","#9C8FD0","#D08F8F","#8FB3D0","#B0C47A","#C99AB8","#9FB0A0"];
function col338(id){let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;return COL338[h%COL338.length]}
function name338(p){return NET.names&&NET.names[p.id]||p.nick||"Friend"}
function ini338(p){return initials(String(name338(p)).replace(/[^\p{L}\p{N}\s]/gu,"")||"?")}
/* lesson id -> friends who have done it, for the course on screen */
function who338(){const m={};try{if(!NET.uid||!Array.isArray(NET.people))return m;
  const fr=NET.people.filter(p=>p&&p.id!=NET.uid&&typeof p.at=="string"&&p.at);if(!fr.length)return m;
  const cache={};
  fr.sort((a,b)=>String(b.last||"").localeCompare(String(a.last||""))).forEach(p=>{
    p.at.split(" ").slice(0,60).forEach(id=>{const l=LS.find(x=>x.id==id);if(!l)return;
      const o=cache[l.sub]||(cache[l.sub]=order338(l.sub)),k=o.indexOf(id);
      for(let i=0;i<=k;i++)(m[o[i]]=m[o[i]]||[]).push(p)})})}catch(e){}return m}
function chips338(){try{document.querySelectorAll(".fc338").forEach(e=>e.remove());if(view!="learn")return;
  const m=who338();if(!Object.keys(m).length)return;
  document.querySelectorAll(".path .node[data-ix]").forEach(b=>{const n=NODES[+b.dataset.ix];if(!n||n.k!="l"||!n.l)return;
    const ps=m[n.l.id];if(!ps||!ps.length)return;const w=b.closest(".nw");if(!w)return;
    const d=document.createElement("button");d.className="fc338";d.type="button";
    d.setAttribute("aria-label",(ps.length==1?"1 friend has":ps.length+" friends have")+" done this lesson");
    d.innerHTML=ps.slice(0,3).map((p,i)=>`<i style="background:${col338(p.id)};z-index:${4-i}">${esc(ini338(p))}</i>`).join("")+(ps.length>3?`<em>+${ps.length-3}</em>`:"");
    d.style.left=(b.offsetLeft+b.offsetWidth/2)+"px";d.style.top=(b.offsetTop+b.offsetHeight-8)+"px";
    d.onclick=ev=>{ev.stopPropagation();who338Sheet(n.l.id)};w.appendChild(d)})}catch(e){}}
function who338Sheet(id){try{const ps=who338()[id]||[],l=LS.find(x=>x.id==id);
  sheet(`<p class="kick">Friends</p><h2 class="sht">${esc(l?l.title:"This lesson")}</h2><p class="body">${ps.length==1?"1 friend has":ps.length+" friends have"} done this one.</p>
   <div class="fl338">${ps.map(p=>`<div><i style="background:${col338(p.id)}">${esc(ini338(p))}</i><b>${esc(name338(p))}</b></div>`).join("")}</div>
   <button class="btn ghost" onclick="closeSheet()">Close</button>`,"var(--blue)")}catch(e){}}

(function(){const s=document.createElement("style");s.textContent=`
.fc338{position:absolute;transform:translateX(-50%);display:flex;align-items:center;z-index:3;padding:0;border:0;background:none;cursor:pointer}
.fc338 i{position:relative;width:22px;height:22px;border-radius:50%;font:700 9px/22px "JetBrains Mono",ui-monospace,Menlo,monospace;font-style:normal;text-align:center;color:#0E1115;box-shadow:0 0 0 2px var(--bg);margin-left:-3px;letter-spacing:-.2px}
.fc338 i:first-child{margin-left:0}
.fc338::after{content:"";position:absolute;inset:-12px -8px}
.fc338 em{font:700 10px/18px "JetBrains Mono",ui-monospace,Menlo,monospace;font-style:normal;color:var(--mu);background:var(--s2);border-radius:9px;padding:0 5px;margin-left:3px;box-shadow:0 0 0 2px var(--bg)}
.fl338{display:grid;gap:8px;margin:10px 0 14px}.fl338 div{display:flex;align-items:center;gap:10px}
.fl338 i{width:28px;height:28px;border-radius:50%;font:700 11px/28px "JetBrains Mono",ui-monospace,Menlo,monospace;font-style:normal;text-align:center;color:#0E1115}`;
document.head.appendChild(s)})();

try{const _le338=learn;learn=function(){const r=_le338.apply(this,arguments);chips338();return r}}catch(e){}
try{const _rn338=resolveNames;resolveNames=async function(){const r=await _rn338.apply(this,arguments);chips338();return r}}catch(e){}
try{NEWS.unshift({d:"2026-12-10",t:["Learn: lesson circles show the initials of friends who have done that lesson (up to 3, then +N). Tap them to see who."]})}catch(e){}
