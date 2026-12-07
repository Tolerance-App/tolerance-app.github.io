/* ===== v179 (2026-12-06): Test out of a unit (replaces the placement test) =====
   docs/REDESIGN_PLAN.md → O6. Seth: "Need to revisit placement test … Anya made it through 3 units of the aerospace
   topic with the placement test and she doesn't really know aerospace." Like Duolingo's "Jump here", per unit.
   1. Every unit that isn't finished gets a "Test out" button on its banner (only units you could open).
   2. 8 questions from across the unit: typed numbers, ordering, matching and spot-the-error first, at most 2
      multiple choice; at least one from the unit's highest level; spread over its lessons. No Poke, no confidence.
   3. 7 or 8 right: every lesson in the unit is marked done (st.done only gains entries), st.tout179[unit] = day.
      Fewer: nothing changes ("Start at lesson 1"), and that unit's test opens again after 24 h (st.toutF179).
   4. Runs as a practice session (missed questions go to Practice as usual) but skips lesson stats (SS.logged34),
      so no ev record and no rules change. */
try{FB.ver="b179"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Know a unit already? Tap Test out on its banner: get 7 of 8 right and the whole unit is marked done. This replaces the placement test."]})}catch(e){}

try{const s=document.createElement("style");s.id="css179";s.textContent=`
.tout179{flex:none;margin-right:6px;padding:7px 10px;border-radius:10px;border:1px solid color-mix(in srgb,var(--uc) 45%,transparent);color:var(--uc);font-size:13px;font-weight:700;background:none;min-height:36px;position:relative}
.tout179::after{content:"";position:absolute;left:50%;top:50%;width:max(100%,44px);height:max(100%,44px);transform:translate(-50%,-50%)}
body.tout179 .pokebtn{display:none!important}
.tres179{font-size:15px;line-height:1.45}
.tres179 b.mono{font-size:28px;display:block;margin:4px 0}`;document.head.appendChild(s)}catch(e){}

const TOUT179={n:8,maxMc:2,pass:7,wait:24*36e5};
const MC179=q=>q.t=="mc"||q.t=="say"||q.t=="decode";
function ok179(u){try{if(!u||u.complete)return false;const l0=u.ls[0];if(typeof open176=="function"&&!open176(l0))return false;
 const f=st.toutF179&&st.toutF179[u.key];if(f&&Date.now()-f<TOUT179.wait)return false;return pick179(u).length>=6}catch(e){return false}}
function pick179(u){const by=u.ls.map(l=>shuf(withKeys(l).filter(q=>q&&q.t)));const hi=Math.max(...u.ls.map(l=>l.lv));
 const out=[],used=new Set(),add=q=>{if(q&&!used.has(q.key)){used.add(q.key);out.push(q)}};
 /* one non-MC question from a top-level lesson first */
 u.ls.forEach((l,i)=>{if(l.lv==hi&&!out.length)add(by[i].find(q=>!MC179(q))||by[i][0])});
 /* round-robin over lessons, non-MC first */
 for(let pass=0;pass<2&&out.length<TOUT179.n;pass++){let more=true;while(more&&out.length<TOUT179.n){more=false;
  by.forEach(list=>{if(out.length>=TOUT179.n)return;const q=list.find(q=>!used.has(q.key)&&(pass?MC179(q):!MC179(q)));
   if(q&&(!MC179(q)||out.filter(MC179).length<TOUT179.maxMc)){add(q);more=true}})}}
 return shuf(out).slice(0,TOUT179.n)}
function toutAsk179(ui){const u=UNITS[ui];if(!ok179(u))return;
 sheet(`<p class="kick">Test out</p><h2 class="sht">Unit ${u.n}: ${esc(u.br)}</h2><p class="body">8 questions from across the unit, mostly typed answers. Get 7 right and all ${u.ls.length} lessons are marked done. Miss more and nothing changes: you start at lesson 1, and can try again tomorrow.</p>
 <button class="btn" onclick="closeSheet();toutGo179(${ui})">Start the test</button><button class="btn ghost" onclick="closeSheet()">Not now</button>`,"var(--blue)")}
function toutGo179(ui){const u=UNITS[ui],qs=pick179(u);if(!qs.length)return;
 SS={kind:"practice",mode:"tout",tout179:{key:u.key,ui,br:u.br,n:u.n,ids:u.ls.map(l=>l.id)},logged34:true,t0:Date.now()};
 document.body.classList.add("tout179");runQs(qs)}

/* result: decide before the practice results screen draws, then say what happened */
try{const _fin179=finishSession;finishSession=function(){const T=SS&&SS.tout179,n=SS&&SS.qs?SS.qs.length:0,sc=SS?SS.score:0;
 let passed=false;
 if(T){document.body.classList.remove("tout179");passed=n>0&&sc>=Math.min(TOUT179.pass,n-1);
  try{if(passed){T.ids.forEach(id=>{if(st.done[id]===undefined)st.done[id]=1});st.tout179=st.tout179||{};st.tout179[T.key]=today()}
   else{st.toutF179=st.toutF179||{};st.toutF179[T.key]=Date.now()}save()}catch(e){}}
 const r=_fin179.apply(this,arguments);
 if(T)setTimeout(()=>{try{sheet(`<p class="kick">Test out · Unit ${T.n}</p><h2 class="sht">${passed?"Unit done":"Not this time"}</h2><div class="tres179"><b class="mono">${sc} / ${n}</b>${passed?`Every lesson in ${esc(T.br)} is marked done. Its unit review is still there if you want it.`:`You need ${Math.min(TOUT179.pass,n-1)}. Nothing changed: start at lesson 1, and the test opens again tomorrow.`}</div><button class="btn" onclick="closeSheet()">OK</button>`,passed?"var(--ok,#3fbf7f)":"var(--blue)")}catch(e){}},350);
 return r}}catch(e){}
/* quitting a test-out mid-way: clear the flag */
try{const _bare179=bare;bare=function(){const r=_bare179.apply(this,arguments);try{if(!(SS&&SS.tout179))document.body.classList.remove("tout179")}catch(e){}return r}}catch(e){}

/* the button on each unit banner */
try{const _le179=learn;learn=function(){const r=_le179.apply(this,arguments);
 try{if(view=="learn")document.querySelectorAll("section.unit").forEach(sec=>{const ui=+sec.id.slice(1),u=UNITS[ui],g=sec.querySelector(".ubar .gbk");
  if(!g||sec.querySelector(".tout179")||!ok179(u))return;
  g.insertAdjacentHTML("beforebegin",`<button class="tout179" onclick="event.stopPropagation();toutAsk179(${ui})" aria-label="Test out of unit ${u.n}">Test out</button>`)})}catch(e){}
 return r}}catch(e){}
