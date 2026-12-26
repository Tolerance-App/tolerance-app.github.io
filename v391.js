/* ===== v391 (2026-12-22): the new first run (docs/ONBOARDING_PLAN.md "v3"; mockups C + round 2, approved by Seth) =====
   Seth: "I can see sooo much clutter on these onboarding screens. Please cut all clutter out. Can't make them
   overwhelmed. The images are a little childish. Can you make them look a bit more professional? … Then build that and
   make sure I can run through it in settings." Standing rule: "if it doesn't give a good amount of info it should be
   removed… Less is more." So every page is one headline, at most one supporting line, the one control, one button.
   1. The v302 pager (#fr302) for NEW installs only (fresh176), pages found by name:
        wel     logo, "Engineering sticks when you can move it.", "Show me"
        who     "Who's this for, and what for?": Student / Engineer / Curious, then that group's goal rows (one or more)
        bar     "A steel bar lies flat. Stand it on edge." a K3 line-style bar (d3/kit.js), the guess 2× / 4× / 16×
                (20 × 80 mm section: I = bh³/12 = 53,333 mm⁴ flat, 853,333 mm⁴ on edge, ratio 16), the bar turns
        name    "That was one model. There are N more." (N = distinct lesson labs − 1, counted at run time), one
                optional text field → st.nick
        pick    "Pick 3 free courses", layout C: Engineering Basics row, "Suggested for you" 2 × 2 picture tiles, every
                other course as two-wide picture rows by obGroups. Course pictures: fr391pics.js (PIC391)
        remind  iOS app only: "Engineering is hard enough. Let us do the reminding." → v228's real permission request
        end     "Give me a tour" / "I'll explore on my own"
      The Work it out look-alike page (v358 "work") is no longer in the flow.
   2. Saving: still the one unchanged FR302.finish (v302) through v358's wrapper (st.help358 with the six old keys,
      st.end358). New add-only fields, written only when that finish really saved:
        st.grp391 "stu"|"eng"|"cur", st.goals391 (the rows ticked, new keys included), st.bar391 (guess 0/1/2),
        st.rem391 "on"|"later" (app only), st.fr391 = 1, st.nick (only when a name was typed), and st.who = "stu"|"eng"
        for Student / Engineer (the old who field; b384's group384 reads it. Curious leaves st.who unset).
   3. Tour (after "Give me a tour"): Learn path, Lab, Practice, Field calc from the orb, Equations → one loaded into
      the line (on a spare draft line, core.useDraft, so the person's own line is untouched), "Hold any key to
      rearrange" with edit mode shown and left without saving, then three guided taps on the REAL solver of a real
      question (p1-nl-2 #0). "Skip tour" on every stop. The solver stop runs inside the sandbox below, so it can
      never write progress, mistakes, resume state or events.
   4. Sandbox (sb391): st is snapshotted and put back; while it is on, localStorage writes, cloud saves (netSaved,
      NET.db.doc().set/delete), native Preferences writes and the reminder request are held back. It switches itself
      off as soon as neither the pager, the report nor the tour is on screen, so it can never outlive a replay.
   5. Replays: Settings → Replay intro (everyone) plays the pages as a preview and ends on "Back to Settings".
      Settings → Developer → "Replay first run" (owner only) plays the whole thing as a new install would see it
      (no Keychain picks, nothing pre-ticked), tour included, and ends on a report card. Both run in the sandbox.
   6. The name, lightly: Home "Evening, Jacob.", "Lesson complete, Jacob.", Settings → Account → Name, and
      name391() / nameLead391() / hi391() for the notification layer ("" when no name; never "undefined"). */

/* ---------- data ---------- */
const WHO391=[["stu","Student"],["eng","Engineer"],["cur","Curious"]];
const ic391=k=>{try{return (GO358.find(g=>g[0]==k)||[])[2]||""}catch(e){return ""}};
const GOALS391={
 stu:[["class","Pass my classes","class"],["exam","Get ready for an exam","sharp"],["deep","Understand it, not just memorize it","zero"],["job","Get ready for the job","job"],["english","Learn engineering English","english"]],
 eng:[["sharp","Sharpen what I know","sharp"],["cross","Learn the field next to mine","zero"],["talk","Talk shop with other teams","talk"],["job","Get ready for the next role","job"],["english","Learn engineering English","english"]],
 cur:[["zero","Start from zero","zero"],["how","See how things actually work","sharp"],["talk","Talk shop with engineers","talk"],["english","Learn engineering English","english"]]};
const MAP391={exam:"class",deep:"class",cross:"sharp",how:"zero"};   /* new rows → the six keys st.help358 and SUG358 know */
const FALL391={stu:["statics","phys1a","calc1","mech"],eng:["design","mfg","ctrl","gdt"],cur:["mech","aero","phys1a","elec"]};
const BAR391={b:80,h:20,L:240,ans:2,opts:["2×","4×","16×"]};          /* mm; I = b·h³/12 */
const WIO391={l:"p1-nl-2",q:0};                                         /* "A net force of 24 N acts on a 6.0 kg box…" a = Fnet/m */
const W391={who:null,goals:new Set(),ans:null,name:"",rem:null,end:null,ang:0,raf:0};
const R391={on:0,dev:0,tour:0};
const wait391=ms=>new Promise(r=>setTimeout(r,ms));
const app391=()=>{try{return !!(window.APP&&APP.native)}catch(e){return false}};

/* ---------- the name ---------- */
function clean391(v){return String(v==null?"":v).replace(/[\u0000-\u001f\u007f<>]/g,"").replace(/\s+/g," ").trim().slice(0,30)}
function name391(){try{return clean391(typeof st!="undefined"&&st&&typeof st.nick=="string"?st.nick:"")}catch(e){return ""}}
function nameLead391(){const n=name391();return n?n+", ":""}                         /* "Jacob, " or "" */
function hi391(word){const n=name391(),w=String(word||"").replace(/[\s.,!]+$/,"");return n?(w?w+", "+n+".":n+"."):(w?w+".":"")}
function tod391(d){const h=(d||new Date()).getHours();return h<5?"Evening":h<12?"Morning":h<18?"Afternoon":"Evening"}
try{window.name391=name391;window.nameLead391=nameLead391;window.hi391=hi391}catch(e){}

/* ---------- sandbox: nothing leaves the page while a replay or the tour's solver stop is on ---------- */
const SB391={on:0,snap:null,t0:0};
function sbLive391(){try{if(!SB391.on)return false;
 if(Date.now()-SB391.t0<9e5&&(document.getElementById("fr302")||document.getElementById("rp391")||T391.on||R391.tour))return true}catch(e){}
 sbEnd391();return false}
function sbBegin391(){if(SB391.on)return;try{SB391.snap=JSON.stringify(st)}catch(e){return}
 try{const d=typeof NET!="undefined"&&NET.db;if(d&&!d.sb391&&typeof d.doc=="function"){const f=d.doc;d.sb391=1;
  d.doc=function(){const r=f.apply(this,arguments);if(!sbLive391())return r;
   return Object.assign({},r,{set:()=>Promise.resolve(),delete:()=>Promise.resolve()})}}}catch(e){}
 try{const P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Preferences;if(P&&!P.sb391){const s=P.set,x=P.remove;
  try{P.sb391=1;P.set=function(){return sbLive391()?Promise.resolve():s.apply(this,arguments)};P.remove=function(){return sbLive391()?Promise.resolve():x.apply(this,arguments)}}catch(e){}}}catch(e){}
 SB391.t0=Date.now();SB391.on=1}
function sbEnd391(){if(!SB391.on)return;SB391.on=0;
 try{const o=JSON.parse(SB391.snap);Object.keys(st).forEach(k=>{if(!(k in o))delete st[k]});Object.assign(st,o)}catch(e){}SB391.snap=null}
try{const P=Storage.prototype,_s=P.setItem,_r=P.removeItem,_c=P.clear;
 P.setItem=function(){if(SB391.on&&sbLive391())return;return _s.apply(this,arguments)};
 P.removeItem=function(){if(SB391.on&&sbLive391())return;return _r.apply(this,arguments)};
 P.clear=function(){if(SB391.on&&sbLive391())return;return _c.apply(this,arguments)}}catch(e){}
try{const _ns=netSaved;netSaved=function(){if(SB391.on&&sbLive391())return;return _ns.apply(this,arguments)}}catch(e){}
try{const _pp=pushPeople;pushPeople=function(){if(SB391.on&&sbLive391())return Promise.resolve();return _pp.apply(this,arguments)}}catch(e){}
try{window.SB391=SB391}catch(e){}

/* ---------- a replay sees what a new install sees: no Keychain picks, no Keychain wait ---------- */
try{const _kl=kcL302;kcL302=function(){return R391.on?[]:_kl.apply(this,arguments)}}catch(e){}
try{const _kp=kcPend302;kcPend302=function(){return R391.on?false:_kp.apply(this,arguments)}}catch(e){}

/* ---------- small things the pages need ---------- */
function labs391(){try{const d=new Set();LS.forEach(l=>{const x=(typeof DEMO_OVR!="undefined"&&DEMO_OVR[l.id])||l.demo;if(x)d.add(typeof x=="string"?x:l.id)});return Math.max(0,d.size-1)}catch(e){return 0}}
function clock391(){try{if(typeof window.clock384=="function"&&typeof window.remTime384=="function")return window.clock384(window.remTime384())}catch(e){}try{const s=new Date(2000,0,1,19,0).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});return /[AaPp]\.?\s?[Mm]/.test(s)?"7 pm":"19:00"}catch(e){return "7 pm"}}
function sync391(){const g=[...W391.goals].map(k=>MAP391[k]||k);W358.goals=new Set(g);
 if(!W358.bUser)FR302.basics=!!sub302(BASICS176)&&has302(BASICS176)&&(g.includes("zero")||g.includes("english"))}
/* four suggestions: v358's two (SUG358, first course of each ticked goal in row order, then the second ones), then the
   rest of those lists, then the group's own starters */
function sug391(){let out=[];try{out=sug358().slice()}catch(e){}
 const add=id=>{if(out.length<4&&!out.includes(id)&&id!=BASICS176&&has302(id))out.push(id)};
 try{GO358.map(x=>x[0]).filter(k=>W358.goals.has(k)).forEach(k=>SUG358[k].forEach(add))}catch(e){}
 (FALL391[W391.who]||FALL391.cur).forEach(add);["mech","aero","phys1a","statics"].forEach(add);return out}
function why391(id){try{const row=(GOALS391[W391.who]||[]).find(([k])=>W391.goals.has(k)&&(SUG358[MAP391[k]||k]||[]).includes(id));
 return row?"“"+row[1]+"”":"a starter for "+((WHO391.find(w=>w[0]==W391.who)||[])[1]||"everyone").toLowerCase()+"s"}catch(e){return ""}}
function pic391(id){try{if(window.PIC391&&PIC391.has(id))return PIC391.svg(id)}catch(e){}try{return sIcon(sub302(id))}catch(e){return ""}}

/* ---------- 3 the bar: K3 line style, real steel, one orange load arrow, the two section sizes ---------- */
function k3_391(){try{if(typeof K3=="object"&&K3&&K3.scene)return true;
 if(!document.querySelector('script[src="d3/kit.js"]')){const s=document.createElement("script");s.src="d3/kit.js";s.async=false;
  s.onload=()=>{try{if(up302())FR302.paint("bar",1)}catch(e){}};document.head.appendChild(s)}
 else setTimeout(()=>{try{if(up302()&&typeof K3=="object"&&!document.querySelector("#fr302 .q-bar svg"))FR302.paint("bar",1)}catch(e){}},400)}catch(e){}return false}
function barSvg391(a){if(!k3_391())return "";try{const B=BAR391,r=a*Math.PI/180,W=320,H=200;
 const S=K3.scene({W,H,s:.98,line:true,nt:true,yaw:-34,pitch:24,d:0,cx:150,cy:108});
 const T=K3.tf([0,0,0],a,0,0),hy=(B.h*Math.abs(Math.cos(r))+B.b*Math.abs(Math.sin(r)))/2;   /* half height of the turned section */
 S.box([0,0,0],[B.L,B.h,B.b],{c:"steel",tf:T,dp:"bar"});
 S.arrow([0,hy+56,0],[0,hy+5,0],"orange",{w:2.6});
 /* the two section sizes ride on the near end face's own edges, so they turn with the bar */
 const x=B.L/2,P=(y,z)=>S.P(T([x,y,z])),c=P(0,0),f=v=>Math.round(v*10)/10;
 const C0=S.P([0,0,0]);
 const dim=(p,q,t)=>{const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,ex=q[0]-p[0],ey=q[1]-p[1],el=Math.hypot(ex,ey)||1;
  let nx=-ey/el,ny=ex/el;if(nx*(mx-c[0])+ny*(my-c[1])<0){nx=-nx;ny=-ny}                      /* the edge's normal, away from the face */
  const o=7,g=`M${f(p[0]+nx*o)} ${f(p[1]+ny*o)}l${f(ex)} ${f(ey)}`;
  let ux=nx+.6*(mx-C0[0])/(Math.hypot(mx-C0[0],my-C0[1])||1),uy=ny+.6*(my-C0[1])/(Math.hypot(mx-C0[0],my-C0[1])||1);const n=Math.hypot(ux,uy)||1;ux/=n;uy/=n;
  const d=o+5+Math.abs(ux)*20+Math.abs(uy)*6;
  return `<path d="${g}" fill="none" stroke="var(--fa)" stroke-width=".9"/><text x="${f(mx+ux*d)}" y="${f(my+uy*d+4)}" text-anchor="middle" font-family="JetBrains Mono,ui-monospace,monospace" font-size="11.5" font-weight="600" fill="var(--mu)">${t}</text>`};
 const marks=dim(P(-B.h/2,-B.b/2),P(-B.h/2,B.b/2),B.b+" mm")+dim(P(-B.h/2,-B.b/2),P(B.h/2,-B.b/2),B.h+" mm");
 return `<svg viewBox="0 0 ${W} ${H}" data-k3="1" data-nt="1">${S.body()}${marks}</svg>`}catch(e){return ""}}
function barDraw391(){const el=document.querySelector("#fr302 .q-bar");if(el)el.innerHTML=barSvg391(W391.ang)}
function barTurn391(){cancelAnimationFrame(W391.raf);if(rm358()){W391.ang=90;return barDraw391()}
 const t0=performance.now(),D=900,ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
 const tick=n=>{if(!up302())return;const k=Math.min(1,(n-t0)/D);W391.ang=90*ease(k);barDraw391();if(k<1)W391.raf=requestAnimationFrame(tick)};
 W391.raf=requestAnimationFrame(tick)}

/* ---------- pages ---------- */
function wel391(){const back=kcL302().length>0;
 return `<div class="p8-wel q-wel"><img src="icon-512.png" alt="Tolerance" width="96" height="96"><h1>${back?"Welcome back.":"Engineering sticks when you can move it."}</h1></div>`}
function who391(){const L=W391.who?GOALS391[W391.who]:null;
 return `<h1>Who’s this for, and what for?</h1>
 <div class="q-seg" role="radiogroup" aria-label="Who it is for">${WHO391.map(([k,n])=>`<button role="radio" aria-checked="${W391.who==k}" data-w="${k}" onclick="FR302.who391('${k}')">${n}</button>`).join("")}</div>
 ${L?`<div class="p8-goals q-goals" role="group" aria-label="What for">${L.map(([k,n,ic])=>{const on=W391.goals.has(k);
  return `<button class="p8-goal" role="checkbox" aria-checked="${on}" data-g="${k}" onclick="FR302.goal391('${k}')"><svg class="p8-gi" viewBox="0 0 24 24" aria-hidden="true">${ic391(ic)}</svg><span>${E302(n)}</span><i class="p8-ck">${on?ck358:""}</i></button>`}).join("")}</div>`:""}`}
function bar391(){const a=W391.ans,done=a!=null,ok=a==BAR391.ans;
 return `<h1>A steel bar lies flat. Stand it on edge.</h1>
 <div class="q-bar" role="img" aria-label="${done?"The bar standing on edge, 20 mm wide and 80 mm deep":"A flat steel bar, 80 mm wide and 20 mm deep, with a load on top"}">${barSvg391(W391.ang)}</div>
 ${done?`<p class="q-why" role="status"><b class="${ok?"q-ok":"q-no"}">${ok?"16×.":"16×, not "+BAR391.opts[a]+"."}</b> I = bh³/12, so depth is cubed.</p>`:`<p class="q-q">How much stiffer is it in bending?</p>`}
 <div class="q-taps" role="group" aria-label="Your guess">${BAR391.opts.map((t,i)=>`<button class="q-tap${done&&i==BAR391.ans?" q-ok":done&&i==a?" q-no":""}" ${done?"disabled":""} onclick="FR302.bar391(${i})">${t}</button>`).join("")}</div>`}
function nameP391(){return `<h1>That was one model. There are ${labs391()} more.</h1>
 <label class="q-lab" for="nm391">What should we call you?</label>
 <input class="q-in" id="nm391" maxlength="30" autocomplete="given-name" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${E302(W391.name)}" oninput="FR302.name391(this.value)" onkeydown="if(event.key=='Enter'){event.preventDefault();this.blur()}">
 <p class="q-fine">Optional. Change it in Settings.</p>`}
function tile391(s,o){o=o||{};const on=s.id==BASICS176?FR302.basics:FR302.sel.has(s.id);
 return `<button class="f-row q-c q-${o.k||"mini"}${o.dim&&!on?" p8-dim":""}" role="checkbox" aria-checked="${on}"${o.fixed?` aria-disabled="true"`:""} onclick="FR302.tog('${E302(s.id)}')"><span class="q-pic" aria-hidden="true">${pic391(s.id)}</span><span class="q-n">${E302(s.n)}</span><i class="p8-ck">${on?ck358:""}</i></button>`}
function pick391(){const n=FR302.sel.size,B=sub302(BASICS176),L=kcL302(),full=n>=3;
 const head=(t,c)=>`<div class="p8-hd"><h1>${t}</h1><span class="p8-cnt${c==3?" p8-ok":""}">${c} of 3</span></div>`;
 if(kcPend302())return head("Pick 3 free courses",n)+`<p class="p8-sub">One moment…</p>`;
 const bas=B&&has302(B.id)?`<p class="p8-lab">Free for everyone · not counted</p>${tile391(B,{k:"wide"})}`:"";
 const grid=(list,k,o)=>`<div class="q-grid q-g${k}">${list.map(s=>tile391(s,Object.assign({k},o,{fixed:L.includes(s.id)}))).join("")}</div>`;
 if(L.length>=3)return `<div class="kc302">${head("Your 3 free courses",3)}<p class="p8-sub">You picked these on this iPhone before, so they stay the same.</p>${bas}
  <p class="p8-lab">Your free courses</p>${grid(L.map(sub302).filter(Boolean),"tile",{})}</div>`;
 const rec=sug391().filter(id=>!L.includes(id));
 const mine=L.length?`<p class="p8-lab">Picked on this iPhone before</p>${grid(L.map(sub302).filter(Boolean),"tile",{})}`:"";
 return `<div${L.length?` class="kc302"`:""}>${head("Pick 3 free courses",n)}<p class="p8-sub q-prem">Unit 1 of each is free. Premium opens the rest.</p>${mine}${bas}
 ${rec.length?`<p class="p8-lab p8-sug">Suggested for you</p>${grid(rec.map(sub302).filter(Boolean),"tile",{dim:full})}`:""}
 ${groups302(rec.concat(L)).map(([f,s])=>`<p class="p8-lab">${E302(f)}</p>${grid(s,"mini",{dim:full})}`).join("")}</div>`}
function remind391(){return `<h1>Engineering is hard enough. Let us do the reminding.</h1><p class="p8-sub q-when">Around ${clock391()}, then whenever you usually study.</p>`}
function end391(){return `<div class="q-end"><h1>Want a quick tour?</h1></div>`}
try{Object.assign(BUILD302,{wel:wel391,who:who391,bar:bar391,name:nameP391,pick:pick391,remind:remind391,end:end391})}catch(e){}

/* ---------- taps ---------- */
FR302.who391=function(k){if(!GOALS391[k]||W391.who==k)return;W391.who=k;
 const keep=new Set(GOALS391[k].map(g=>g[0]));[...W391.goals].forEach(g=>{if(!keep.has(g))W391.goals.delete(g)});
 sync391();try{if(typeof hap=="function")hap("light")}catch(e){}FR302.paint("who",1);FR302.paint("pick");FR302.foot()};
FR302.goal391=function(k){if(!W391.who||!GOALS391[W391.who].some(g=>g[0]==k))return;
 if(W391.goals.has(k))W391.goals.delete(k);else W391.goals.add(k);sync391();FR302.paint("who",1);FR302.paint("pick");FR302.foot()};
FR302.bar391=function(i){if(W391.ans!=null||!(i>=0&&i<3))return;W391.ans=i;try{if(i!=BAR391.ans&&typeof buzz=="function")buzz()}catch(e){}
 FR302.paint("bar",1);barTurn391();FR302.foot()};
FR302.name391=function(v){W391.name=String(v==null?"":v).slice(0,30)};
FR302.rem391=function(on){W391.rem=on?"on":"later";
 if(on&&!R391.on)try{if(typeof window.remYes=="function")window.remYes()}catch(e){}       /* v228: the real iOS permission request */
 FR302.go(FR302.i+1)};
FR302.end391=function(e){if(W358.busy||FR302.busy)return;W391.end=W358.end=e=="tour"?"tour":"explore";
 if(R391.on)return replayEnd391(W391.end);FR302.finish()};

/* ---------- frame: replaces v358's top / can / foot / next (pages by name) ---------- */
FR302.top=function(){const t=document.getElementById("fr302top");if(!t)return;const i=FR302.i,N=FR302.pages.length-1;
 const x=FR302.replay?`<button class="f-x" aria-label="Close" onclick="FR302.quit()">${ICX302("x")}</button>`:"";
 if(!i){t.innerHTML=x;t.className="fr-top p8-top0";return}t.className="fr-top";
 t.innerHTML=`<button class="f-back" aria-label="Back" onclick="FR302.go(${i-1})">${ICX302("back")}</button>`+
  `<div class="p8-bar" role="img" aria-label="Step ${i} of ${N}">${Array.from({length:N},(_,k)=>`<i class="${k<i?"p8-on":""}"></i>`).join("")}</div>`+x};
FR302.can=function(){const p=FR302.pages[FR302.i];
 if(p=="who")return !!W391.who&&W391.goals.size>0;if(p=="bar")return W391.ans!=null;
 if(p=="pick")return FR302.sel.size==3&&!kcPend302();if(p=="remind"||p=="end")return false;return true};
FR302.foot=function(){const f=document.getElementById("fr302foot");if(!f)return;const p=FR302.pages[FR302.i],n=FR302.sel.size;
 const two=(a,fa,b,fb)=>{f.className="fr-foot p8-wfoot";f.innerHTML=`<button class="fr-btn" onclick="${fa}">${a}</button><button class="p8-quiet" onclick="${fb}">${b}</button>`};
 if(p=="remind")return two("Turn on reminders","FR302.rem391(1)","Not now","FR302.rem391(0)");
 if(p=="end"){if(R391.on&&!R391.dev){f.className="fr-foot";f.innerHTML=`<button class="fr-btn" onclick="FR302.quit()">Back to Settings</button>`;return}
  return two("Give me a tour","FR302.end391('tour')","I’ll explore on my own","FR302.end391('explore')")}
 f.className="fr-foot";
 const lab=p=="wel"?"Show me":p=="pick"?(n>=3?"Continue":n==0?"Pick 3":`Pick ${3-n} more`):"Continue";
 f.innerHTML=`<button class="fr-btn" ${FR302.can()?"":"disabled"} onclick="FR302.next()">${lab}</button>`};
FR302.next=function(){if(!FR302.can())return;try{const a=document.activeElement;if(a&&a.id=="nm391")a.blur()}catch(e){}
 if(FR302.i<FR302.pages.length-1)FR302.go(FR302.i+1)};

/* ---------- start: our pages in v302's pager ---------- */
try{const _s=FR302.start;FR302.start=function(replay,dev){
 Object.assign(W391,{who:null,goals:new Set(),ans:null,name:"",rem:null,end:null,ang:0,raf:0});
 Object.assign(R391,{on:replay?1:0,dev:replay&&dev?1:0,tour:0});T391.on=0;
 if(replay)sbBegin391();
 const r=_s.apply(this,arguments);
 try{const el=document.getElementById("fr302"),tr=document.getElementById("fr302track");if(!el||!tr)return r;
  FR302.pages=["wel","who","bar","name","pick"].concat(app391()?["remind"]:[],["end"]);
  FR302.who=null;FR302.sel=new Set();FR302.basics=false;W358.goals=new Set();W358.bUser=0;W358.end=null;kcApply302();
  el.classList.add("p9");el.setAttribute("aria-label",replay?"First run replay":"Set up Tolerance");
  tr.innerHTML=FR302.pages.map((p,k)=>`<section class="fr-pg" data-p="${p}" aria-hidden="${k!=0}"></section>`).join("");
  k3_391();FR302.pages.forEach(p=>FR302.paint(p));FR302.go(0,false)}catch(e){}
 return r}}catch(e){}
/* the pager going away by any road ends a replay's sandbox (the tour and the report keep it up on their own) */
try{const _q=FR302.quit;FR302.quit=function(){const was=R391.on;R391.on=R391.dev=R391.tour=0;T391.on=0;try{FR302.close()}catch(e){}if(was)sbEnd391();return _q.apply(this,arguments)}}catch(e){}

/* ---------- the one save point: unchanged FR302.finish (v302) through v358, then the new add-only fields ---------- */
try{const _f=FR302.finish;FR302.finish=function(){
 if(R391.on)return replayEnd391(W391.end||"explore");            /* a replay never reaches the setters */
 let mine=false;try{mine=!FR302.replay&&!st.fr302&&!FR302.busy&&FR302.sel.size==3&&fresh176()&&!kcPend302()}catch(e){}
 if(mine)FR302.who=W391.who=="stu"||W391.who=="eng"?W391.who:null;   /* v302 writes st.who from it; Curious leaves it unset */
 const r=_f.apply(this,arguments);
 try{if(mine&&st.fr302){st.fr391=1;const nm=clean391(W391.name);
  if(W391.who)st.grp391=W391.who;
  if(W391.goals.size)st.goals391=(GOALS391[W391.who]||[]).map(g=>g[0]).filter(k=>W391.goals.has(k));
  if(W391.ans!=null)st.bar391=W391.ans;if(W391.rem)st.rem391=W391.rem;
  if(nm)st.nick=nm;save();hiHome391();
  if(nm)try{NET.lastPush="";pushPeople()}catch(e){}}}catch(e){}
 return r}}catch(e){}

/* ---------- tour ---------- */
const T391={on:0,res:null,tmr:0};
function tEnd391(){T391.on=0;clearInterval(T391.tmr);const r=T391.res;T391.res=null;try{coachEnd176(true)}catch(e){}if(r)r(false)}
function tSkip391(){tEnd391()}
function tPill391(){try{if(!CO176)return;const b=document.createElement("button");b.className="sk358";b.type="button";b.textContent="Skip tour";
 b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();tSkip391()});CO176.o.appendChild(b)}catch(e){}}
const tEl391=q=>typeof q=="function"?q:()=>{try{return [...document.querySelectorAll(q)].find(e=>e.getClientRects().length&&e.getBoundingClientRect().height>0)||null}catch(e){return null}};
/* b320 holds a coach tip back while a sheet is open. The last stops are ON the Work it out sheet, on purpose, so for the
   length of this one call the sheet is not findable by its id */
function co391(steps,end){const sc=document.getElementById("scrim");if(sc)sc.id="";try{return coach176(steps,end)}finally{if(sc)sc.id="scrim"}}
/* one stop: the spotlight bubble; a tap anywhere goes on. Resolves false when the tour was skipped or the mark was taken down */
function tStop391(s){return new Promise(res=>{if(!T391.on)return res(false);const st0=Object.assign({cta:"Tap to continue"},s,{el:tEl391(s.el)});
 let done=0;const fin=v=>{if(done)return;done=1;clearInterval(T391.tmr);T391.res=null;res(v&&!!T391.on)};
 try{co391([st0],()=>fin(true))}catch(e){return fin(false)}
 const C=CO176;if(!C)return fin(false);try{if($("#scrim"))C.o.style.zIndex=9600}catch(e){}T391.res=fin;tPill391();
 if(s.low)try{C.o.querySelector(".sk358").classList.add("skl391")}catch(e){}
 T391.tmr=setInterval(()=>{if(CO176!==C)fin(false);else try{C.re&&C.re()}catch(e){}},250)   /* keeps the light on the control while fonts or a sheet settle */})}
/* one guided tap: the same bubble, but only the lit control takes the tap, and the real control does the work */
function tTap391(s){return new Promise(res=>{if(!T391.on)return res(false);const get=tEl391(s.el);
 let done=0,C=null;const EV=["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"];
 /* by target, or by point: the solver's equation takes taps by position (v61), so its boxes are never the target */
 const mine=e=>{const el=get(),t=e.target;if(!t||!t.closest)return false;if(t.closest(".sk358")||(el&&(el===t||el.contains(t))))return true;if(!el)return false;
  const q=(e.touches&&e.touches[0])||(e.changedTouches&&e.changedTouches[0])||e,r=el.getBoundingClientRect();
  return typeof q.clientX=="number"&&q.clientX>=r.left-2&&q.clientX<=r.right+2&&q.clientY>=r.top-2&&q.clientY<=r.bottom+2};   /* tight: the next box up is 4 px away */
 const block=e=>{if(!mine(e)){e.stopPropagation();if(e.cancelable)e.preventDefault()}};
 const click=e=>{if(!mine(e)){e.stopPropagation();e.preventDefault();return}if(e.target.closest(".sk358"))return;setTimeout(()=>fin(true),140)};
 const fin=v=>{if(done)return;done=1;clearInterval(T391.tmr);T391.res=null;EV.forEach(n=>document.removeEventListener(n,block,true));document.removeEventListener("click",click,true);
  try{if(CO176===C)coachEnd176(true)}catch(e){}res(v&&!!T391.on)};
 try{co391([Object.assign({pad:6,scroll:false,cta:" "},s,{el:get})],()=>{try{const el=get();if(el&&!done)el.click()}catch(e){}fin(true)})}catch(e){return fin(false)}
 C=CO176;if(!C)return fin(false);C.o.classList.add("g391");T391.res=fin;tPill391();
 EV.forEach(n=>document.addEventListener(n,block,true));document.addEventListener("click",click,true);
 T391.tmr=setInterval(()=>{if(CO176!==C)fin(false);else try{C.re&&C.re()}catch(e){}},250)   /* keeps the light on the control while fonts or a sheet settle */})}
const tFree391=v=>{try{return T391.on&&view==v&&!SS&&!$("#scrim")&&!CO176}catch(e){return false}};
async function tGo391(fn,v,ms){if(!T391.on)return false;try{fn()}catch(e){}await wait391(ms||600);return tFree391(v)}

async function tour391(){try{if(T391.on||view!="learn"||SS||$("#scrim")||CO176)return false}catch(e){return false}
 const own=!SB391.on;T391.on=1;if(own)sbBegin391();       /* the whole tour is a look around: nothing it touches is kept */
 let ok=false;try{ok=await tRun391()}catch(e){}
 const was=T391.on;T391.on=1;try{tClean391()}catch(e){}T391.on=was;tEnd391();if(own)sbEnd391();
 try{if(view!="learn"||SS)learn()}catch(e){}
 if(was&&ok)try{pulse358()}catch(e){}
 return ok}
function tClean391(){try{if(window.FC2Edit&&FC2Edit.on())FC2Edit.close(false)}catch(e){}
 try{if(T391.chip){T391.chip=0;const a=document.querySelector('.fc2-pe .fq-chip[data-f=""]');if(a)a.click()}}catch(e){}
 try{const c=window.FC2UI&&FC2UI.core&&FC2UI.core();if(c&&c.draft&&c.draft()=="tol_fc2tour391"){c.useDraft(null);try{localStorage.removeItem("tol_fc2tour391")}catch(e){}try{FC2UI.render()}catch(e){}}}catch(e){}
 try{if(T391.wio){T391.wio=0;try{closeSheet(true)}catch(e){}try{CALC.sv=null}catch(e){}SS=null}}catch(e){}}
async function tRun391(){
 if(!await tStop391({el:"#curnode .node",round:true,pad:18,t:"Your path",p:"Each circle is one short lesson."}))return false;
 if(!await tGo391(lab,"lab"))return false;
 if(!await tStop391({el:".labrow",pad:6,t:"Lab",p:"Every model, free to play with."}))return false;
 if(!await tGo391(()=>practice(true),"practice"))return false;
 if(!await tStop391({el:"#warmcard, .pad .h1",pad:6,t:"Practice",p:"Questions you miss come back here."}))return false;
 if(!await tStop391({el:".orb254 .tab",round:true,pad:8,scroll:false,t:"Field calc",p:"A calculator that knows your units.",cta:"Tap to open"}))return false;
 if(!await tGo391(()=>{const o=tEl391(".orb254 .tab")();o?o.click():field()},"field",1100))return false;
 if(!await tStop391({el:'.nav .fcs321 [data-t="eq"], .fct276 [data-t="eq"]',pad:6,scroll:false,t:"Equations",p:"Every equation in the app.",cta:"Tap to load one"}))return false;
 /* load one into a spare draft line, so the person's own line is exactly as they left it */
 try{fcTab313("eq")}catch(e){}await wait391(700);if(!tFree391("field"))return false;
 let put=false;try{FC2UI.core().useDraft("tol_fc2tour391");
  if(!tEl391(".fc2-pe .fq-row")()){const ch=document.querySelector('.fc2-pe .fq-chip[data-f="Physics"]')||document.querySelector('.fc2-pe .fq-chip[data-f]:not([data-f=""])');if(ch){T391.chip=1;ch.click();await wait391(350)}}
  const row=tEl391(".fc2-pe .fq-row")();if(row){row.click();put=true}}catch(e){}
 await wait391(650);if(!tFree391("field"))return false;
 try{if(FC2UI.tab()!="calc")fcTab313("calc")}catch(e){}
 if(put&&!await tStop391({el:".fc2-root .fc2-disp",pad:4,scroll:false,t:"It’s in the line",p:"Fill in what you know and press =."}))return false;
 let ed=false;try{ed=!!FC2Edit.open("tour")}catch(e){}await wait391(350);
 if(!await tStop391({el:ed?".fc2-root .fc2-pc":".fc2-root .fc2-pad",pad:2,scroll:false,low:1,t:"Your keys",p:"Hold any key to rearrange."}))return false;
 tClean391();await wait391(250);
 if(!await tWio391())return false;
 return true}
/* the real solver on a real question, three taps. Sandboxed: the session it opens writes nothing */
async function tWio391(){const l=LS.find(x=>x.id==WIO391.l),q=l&&l.qs&&l.qs[WIO391.q];if(!l||!q||!T391.on)return true;
 T391.wio=1;
 try{try{closeSheet(true)}catch(e){}CALC.sv=null;SS={kind:"lesson",l,ci:0,t0:Date.now(),logged34:1};runQs([Object.assign({},q,{key:l.id+"#"+WIO391.q})])}catch(e){return true}
 await wait391(500);if(!T391.on)return false;
 const wb=tEl391(".lesson .workbtn")();if(!wb)return true;
 if(!await tTap391({el:".lesson .workbtn",t:"Work it out",p:"It’s under every number question.",cta:"Tap it"}))return false;
 await wait391(900);if(!T391.on)return false;
 let sy=[];try{sy=svSyms(EQX[CALC.sv.f])}catch(e){}
 const chips=()=>[...document.querySelectorAll("#tray .qchip")],box=s=>()=>{const k=sy.indexOf(s),A=e=>{const r=e.getBoundingClientRect();return r.width*r.height};
  return [...document.querySelectorAll(".sv .s60-"+k)].filter(e=>A(e)>16).sort((x,y)=>A(y)-A(x))[0]||document.getElementById("sv"+k)};
 if(!CALC.sv||sy.indexOf("m")<0||chips().length<2)return true;                /* not the solver card: leave it at that */
 try{chips()[0].click()}catch(e){}await wait391(250);                           /* 24 N goes into the selected box, Fnet */
 if(!await tTap391({el:box("m"),t:"Tap m",p:"That’s the empty box."}))return false;
 /* release b398: Work it out's grab row grew (Close X), so on a 667 px phone the Given chips sit just below the solver's
    scroll area (more378): bring the chip into view before it is lit, or the lit spot is a clipped chip nobody can tap */
 try{const c=chips()[1];if(c)c.scrollIntoView({block:"nearest",inline:"nearest"})}catch(e){}await wait391(250);
 if(!await tTap391({el:()=>chips()[1],t:"Tap 6.0 kg",p:"It drops into the box."}))return false;
 if(!await tTap391({el:".sv .solve63",t:"Tap Solve",p:"The app does the math."}))return false;
 await wait391(450);
 if(!await tStop391({el:".sv",pad:4,scroll:false,t:"4 m/s²",p:"The solver works it out from what you know.",cta:"Tap to finish"}))return false;
 return true}
/* v358 starts its tour 650 ms after a finish that chose "tour": that is this one now */
try{tour358=function(){return tour391()}}catch(e){}

/* ---------- replays ---------- */
function replayEnd391(e){const o=collect391(e);try{FR302.close()}catch(x){}
 if(!R391.dev){R391.on=0;sbEnd391();try{settings()}catch(x){}return}
 if(e!="tour")return report391(o);
 R391.tour=1;
 try{if(!st.seen178||typeof st.seen178!="object")st.seen178={};["lab","field","practice","calc"].forEach(k=>st.seen178[k]=1);st.rem=Object.assign({},st.rem,{on:true})}catch(x){}
 try{learn()}catch(x){}
 setTimeout(()=>{tour391().then(ok=>{o.tour=ok?"finished":"skipped or cut short";report391(o)},()=>report391(o))},700)}
/* what a real run would have set, and the first reminder this build would schedule for it (st is put back afterwards) */
function collect391(e){const o={grp:W391.who,goals:[],name:clean391(W391.name),sug:[],picks:[],basics:!!FR302.basics,end:e,rem:W391.rem,when:"",note:null,tour:""};
 try{o.goals=(GOALS391[W391.who]||[]).filter(g=>W391.goals.has(g[0])).map(g=>g[1]);
  o.sug=sug391().map(id=>[(sub302(id)||{}).n||id,why391(id)]);o.picks=[...FR302.sel].map(id=>(sub302(id)||{}).n||id)}catch(x){}
 try{const keep=JSON.stringify(st),ids=[...FR302.sel];
  try{Object.assign(st,{picks:ids.slice(),subj:(o.basics?[BASICS176]:[]).concat(ids),cur:o.basics?BASICS176:ids[0],focus:o.basics?BASICS176:ids[0],done:{},doneAt:{},miss:{},streak:0,last:null,
    rem:{on:true,from:new Date().toDateString()},nick:o.name,who:o.grp=="stu"||o.grp=="eng"?o.grp:undefined,help358:[...W358.goals]});
   let t="19:00";try{if(typeof remTime384=="function")t=remTime384()}catch(x){}
   let n=null;
   try{if(typeof rpLines384=="function"&&typeof rpFacts384=="function"){const L=rpLines384(rpFacts384(),1,typeof rpGroup384=="function"?rpGroup384():"any",19).sort((a,b)=>b.w-a.w)[0];if(L)n={title:L.title,body:L.body}}}catch(x){}
   try{if(!n&&typeof remPlan220=="function"){const p=remPlan220(new Date())[0];if(p)n={title:p.title,body:p.body}}}catch(x){}
   o.note=n;o.when=t}finally{const k=JSON.parse(keep);Object.keys(st).forEach(x=>{if(!(x in k))delete st[x]});Object.assign(st,k)}}catch(x){}
 return o}
function report391(o){R391.tour=0;T391.on=0;const old=document.getElementById("rp391");if(old)old.remove();
 const G={stu:"Student",eng:"Engineer",cur:"Curious"},row=(k,v)=>`<div class="rp-r"><span>${k}</span><b>${v}</b></div>`,L=a=>a.length?a.map(E302).join("<br>"):"none";
 const rem=!app391()?"Not asked on the website":o.rem=="on"?`<span class="rp-m">${E302(o.when||"19:00")}</span>, then their usual study time`:"Off (Not now)";
 const el=document.createElement("div");el.id="rp391";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","First run replay report");
 el.innerHTML=`<div class="rp-in"><p class="rp-k">Replay · nothing was saved</p><h1>What this run would have set</h1>
 <div class="rp-c">${row("Group",E302(G[o.grp]||"none"))}${row("Goals",L(o.goals))}${row("Name",o.name?E302(o.name):"none")}
 ${row("Suggested",o.sug.length?o.sug.map(([n,w])=>`${E302(n)} <i>${E302(w)}</i>`).join("<br>"):"none")}
 ${row("Picked",L(o.picks))}${row("Engineering Basics",o.basics?"on":"off")}${row("Reminder",rem)}${row("Ending",o.end=="tour"?"Tour"+(o.tour?" ("+o.tour+")":""):"Explore")}</div>
 ${o.rem=="on"&&o.note&&app391()?`<p class="rp-l">First reminder</p><div class="rp-n"><img src="icon-512.png" alt="" width="34" height="34"><div><b>${E302(o.note.title)}</b><span>${E302(o.note.body)}</span></div></div>`:""}</div>
 <div class="rp-f"><button class="fr-btn" onclick="reportBack391()">Back to Settings</button></div>`;
 document.body.appendChild(el)}
function reportBack391(){const el=document.getElementById("rp391");if(el)el.remove();R391.on=R391.dev=R391.tour=0;T391.on=0;sbEnd391();
 try{settings();try{SET269.open("dev")}catch(e){}}catch(e){try{home()}catch(x){}}}
function replayDev391(){try{closeSheet(true)}catch(e){}SS=null;FR302.start(1,1)}
try{window.replayDev391=replayDev391;window.reportBack391=reportBack391;window.tour391=tour391}catch(e){}

/* Settings → Replay intro (everyone): the new pages as a preview, for any profile that is past its own first run */
try{const _wr=wlReplay;wlReplay=function(){try{if(st.placed||(st.subj&&st.subj.length)){FR302.start(1,0);return}}catch(e){}return _wr.apply(this,arguments)}}catch(e){}
/* Test recent fixes → Open */
try{const _tg=tfGo48;tfGo48=function(i){const it=TF48[i];if(it&&it.go&&it.go[0]=="replay391"){try{closeSheet(true)}catch(e){}SS=null;return replayDev391()}return _tg.apply(this,arguments)}}catch(e){}

/* ---------- Settings: Replay intro line, Account → Name, Developer → Replay first run (owner only) ---------- */
function nameSheet391(){sheet(`<p class="kick blue">Name</p><h2 class="sht">What should we call you?</h2>
 <input class="in391" id="nm391s" maxlength="30" autocomplete="given-name" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${esc(name391())}" aria-label="Name" onkeydown="if(event.key=='Enter'){event.preventDefault();nameSave391()}">
 <button class="btn" onclick="nameSave391()">Save</button>`,"var(--blue)")}
function nameSave391(){const i=document.getElementById("nm391s");st.nick=clean391(i?i.value:"");save();try{NET.lastPush="";pushPeople()}catch(e){}closeSheet();try{if(view=="settings"){const k=window.SET269&&SET269.cur;settings();if(k)try{SET269.open(k)}catch(e){}}}catch(e){}}
try{window.nameSheet391=nameSheet391;window.nameSave391=nameSave391}catch(e){}
try{const _set=settings;settings=function(){const r=_set.apply(this,arguments);try{if(view!="settings")return r;
 const s=document.querySelector("#wlrow small");if(s)s.textContent="The first-time setup, as a preview";
 if(!document.getElementById("nmrow391")){const w=document.createElement("div"),n=name391();
  w.innerHTML=`<button class="row" id="nmrow391" onclick="nameSheet391()"><span><b>Name</b><small>${n?esc(n):"Not set"}</small></span></button>`;
  const b=w.firstElementChild;if(window.SET269&&typeof SET269.add=="function")SET269.add("account",b,{sec:"main"})}
 if(typeof own297=="function"&&own297()&&!document.getElementById("rprow391")){const w=document.createElement("div");
  w.innerHTML=`<div class="group" id="rpgrp391"><button class="row" id="rprow391" onclick="replayDev391()"><span><b>Replay first run</b><small>As a new install sees it. Saves nothing, ends on a report</small></span></button></div>`;
  const g=w.firstElementChild;if(window.SET269&&typeof SET269.add=="function")SET269.add("dev",g,{sec:"a"});else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}}
 }catch(e){}return r}}catch(e){}

/* ---------- the name on Home and on the lesson-complete line ---------- */
function hiHome391(){try{const n=name391(),old=document.querySelector(".hi391");if(old)old.remove();
 if(n&&view=="learn"&&!document.getElementById("fr302")){const tb=document.querySelector(".screen .topbar")||document.querySelector(".topbar");
  if(tb)tb.insertAdjacentHTML("afterend",`<p class="hi391" style="top:${tb.offsetHeight}px">${esc(hi391(tod391()))}</p>`)}}catch(e){}}
try{const _l=learn;learn=function(){const r=_l.apply(this,arguments);hiHome391();return r}}catch(e){}
try{const _fs=finishSession;finishSession=function(){const r=_fs.apply(this,arguments);
 try{const n=name391(),h=n&&view=="result"&&document.querySelector(".result h1");if(h&&h.textContent=="Lesson complete")h.textContent=hi391("Lesson complete")}catch(e){}return r}}catch(e){}

/* ---------- CSS ---------- */
try{const s=document.createElement("style");s.id="css391";s.textContent=`
#fr302.p9 h1{font-size:27px;line-height:32px;font-weight:800;letter-spacing:-.01em;margin:4px 0 0}
/* 1 welcome */
#fr302.p9 .q-wel{padding-bottom:72px}
#fr302.p9 .q-wel h1{font-size:30px;line-height:37px;margin:40px 0 0;max-width:310px}
/* 2 who + goals */
#fr302 .q-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:20px;padding:5px;border-radius:16px;border:1.5px solid var(--line);background:var(--s1)}
#fr302 .q-seg button{display:flex;align-items:center;justify-content:center;min-width:0;padding:0;text-align:center;height:46px;border:0;border-radius:11px;background:none;color:var(--mu);font-weight:700;font-size:16px;cursor:pointer;transition:background .15s,color .15s}
#fr302 .q-seg button[aria-checked="true"]{background:var(--blue);color:#0B0E13}
#fr302 .q-goals{margin-top:16px;animation:q391in .22s ease both}
@keyframes q391in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
/* 3 the bar */
#fr302 .q-bar{margin:14px 0 0;border-radius:16px;border:1px solid var(--line);background:var(--s1);aspect-ratio:320/200;overflow:hidden}
#fr302 .q-bar svg{display:block;width:100%;height:100%;touch-action:pan-y;pointer-events:none}
#fr302 .q-q,#fr302 .q-why{margin:18px 2px 0;font-size:17px;line-height:25px;font-weight:600;min-height:50px}
#fr302 .q-why{font-weight:500}
#fr302 .q-why b{font-family:"JetBrains Mono",ui-monospace,monospace;font-weight:700}
#fr302 .q-why b.q-ok{color:var(--ok)}#fr302 .q-why b.q-no{color:var(--orange)}
#fr302 .q-taps{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
#fr302 .q-tap{display:flex;align-items:center;justify-content:center;height:56px;border-radius:14px;border:1.5px solid var(--line);background:var(--s1);font:700 19px/1 "JetBrains Mono",ui-monospace,monospace;color:var(--tx);cursor:pointer;transition:border-color .15s,background .15s,opacity .15s}
#fr302 .q-tap:disabled{opacity:.4;cursor:default}
#fr302 .q-tap.q-ok{opacity:1;border-color:var(--ok);background:var(--okBg);color:var(--ok)}
#fr302 .q-tap.q-no{opacity:1;border-color:var(--orange);color:var(--orange)}
/* 4 name */
#fr302 .q-lab{display:block;margin:30px 2px 10px;font-size:17px;line-height:24px;font-weight:600;color:var(--tx)}
#fr302 .q-in,.in391{display:block;width:100%;height:56px;padding:0 16px;border-radius:14px;border:1.5px solid var(--line);background:var(--s1);color:var(--tx);font:700 18px/1 Inter,system-ui,sans-serif;outline:none;-webkit-appearance:none;appearance:none}
#fr302 .q-in:focus,.in391:focus{border-color:var(--blue)}
.in391{margin:14px 0 16px;box-sizing:border-box}
#fr302 .q-fine{margin:10px 2px 0;font-size:14px;line-height:20px;color:var(--fa)}
/* 5 courses */
#fr302.p9 .fr-pg[data-p="pick"]{--gut:16px;padding-left:16px;padding-right:16px}
#fr302.p9 .p8-hd{margin:0 -16px;padding:4px 16px 8px}
#fr302 .q-prem{margin:2px 2px 0;font-size:15px;line-height:21px}
#fr302.p9 .p8-lab{margin:18px 2px 8px}
#fr302.p9 .p8-lab.p8-sug{color:var(--fa)}
#fr302 .q-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#fr302.p9 .f-row.q-c{position:relative;min-width:0;margin:0;padding:0;border-radius:14px;border:1.5px solid var(--line);background:var(--s1);box-shadow:none;color:var(--tx);font-weight:700;text-align:left;cursor:pointer;overflow:hidden;transition:border-color .15s,background .15s,opacity .15s}
#fr302.p9 .f-row.q-c[aria-checked="true"]{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--s1));box-shadow:none}
#fr302.p9 .f-row.q-c.p8-dim{opacity:.38}
#fr302 .q-c .q-pic{flex:none;display:block}
#fr302 .q-c .q-pic svg{display:block;width:100%;height:100%}
#fr302 .q-c .q-n{flex:1;min-width:0;overflow-wrap:break-word}
#fr302 .q-c .p8-ck{flex:none}
#fr302.p9 .f-row.q-tile{display:flex;flex-direction:column;align-items:stretch;gap:0;min-height:0}
#fr302 .q-tile .q-pic{height:84px;padding:6px 0 2px}
#fr302 .q-tile .q-n{padding:6px 12px 12px;font-size:15.5px;line-height:20px;min-height:58px}
#fr302 .q-tile .p8-ck{position:absolute;top:9px;right:9px}
#fr302.p9 .f-row.q-wide{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:6px 14px 6px 10px}
#fr302 .q-wide .q-pic{width:72px;height:48px}
#fr302 .q-wide .q-n{font-size:16.5px;line-height:22px}
#fr302.p9 .f-row.q-mini{display:flex;align-items:center;gap:8px;min-height:56px;padding:6px 4px 6px 8px}
#fr302 .q-mini .q-pic{width:46px;height:31px}
#fr302 .q-mini .q-n{font-size:13.5px;line-height:18px;letter-spacing:-.01em}
#fr302 .q-mini .p8-ck{position:absolute;top:-1px;right:-1px;width:18px;height:18px;border:0;border-radius:0 12px 0 9px;background:none}
#fr302 .q-mini .p8-ck svg{width:11px;height:11px}
#fr302 .q-mini[aria-checked="true"] .p8-ck{background:var(--blue)}
@media (max-width:359px){#fr302 .q-gmini{grid-template-columns:1fr}#fr302 .q-tile .q-pic{height:70px}#fr302 .q-tile .q-n{font-size:14.5px;padding:6px 10px 10px}}
/* 6 reminders, 7 the end */
#fr302 .q-when{margin-top:12px;font-size:17px;line-height:25px}
#fr302 .q-end{min-height:100%;display:flex;flex-direction:column;justify-content:center;padding-bottom:40px}
#fr302.p9 .q-end h1{font-size:30px;line-height:37px}
@media (max-height:700px){#fr302.p9 .q-wel h1{margin-top:28px}#fr302 .q-goals{margin-top:12px;gap:8px}#fr302 .q-goals .p8-goal{height:54px}#fr302 .q-seg{margin-top:14px}#fr302 .q-q,#fr302 .q-why{margin-top:12px}#fr302 .q-lab{margin-top:22px}}
@media (max-height:600px){#fr302 .q-goals .p8-goal{height:48px}#fr302 .q-seg button{height:42px}#fr302 .q-tap{height:50px}#fr302.p9 h1{font-size:23px;line-height:28px}}
@media (prefers-reduced-motion:reduce){#fr302 .q-goals{animation:none}#fr302 .q-seg button,#fr302 .q-tap,#fr302.p9 .f-row.q-c{transition:none}}
/* tour: a guided tap lets the lit control through; the mark sits above the Work it out sheet */
.co176 .sk358.skl391{top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 26px)}   /* edit mode has its own Done button top right */
.co176.g391{pointer-events:none;z-index:9600}.co176.g391 .sk358{pointer-events:auto}
/* the replay report */
#rp391{position:fixed;inset:0;z-index:9000;background:var(--bg);color:var(--tx);display:flex;flex-direction:column;font:500 16px/1.45 Inter,system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}
#rp391 *{box-sizing:border-box}
#rp391 .rp-in{flex:1;min-height:0;overflow-y:auto;padding:calc(env(safe-area-inset-top,0px) + 28px) 20px 16px;-webkit-overflow-scrolling:touch}
#rp391 .rp-k{margin:0 0 4px;color:var(--blue);font:600 14px/20px "JetBrains Mono",ui-monospace,monospace}
#rp391 h1{margin:0 0 16px;font-size:27px;line-height:32px;font-weight:800;letter-spacing:-.01em}
#rp391 .rp-c{border:1px solid var(--line);border-radius:16px;background:var(--s1);padding:2px 16px}
#rp391 .rp-r{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-top:1px solid var(--line)}
#rp391 .rp-r:first-child{border-top:0}
#rp391 .rp-r span{flex:none;color:var(--mu);font-size:15px}
#rp391 .rp-r b{font-weight:700;font-size:15.5px;line-height:22px;text-align:right;min-width:0}
#rp391 .rp-r b i{font-style:normal;font-weight:500;color:var(--mu)}
#rp391 .rp-m{font-family:"JetBrains Mono",ui-monospace,monospace}
#rp391 .rp-l{margin:20px 2px 8px;font-size:12px;line-height:16px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--fa)}
#rp391 .rp-n{display:flex;gap:12px;padding:14px;border:1px dashed var(--line);border-radius:14px}
#rp391 .rp-n img{flex:none;border-radius:8px}
#rp391 .rp-n b{display:block;font-size:15px}#rp391 .rp-n span{display:block;font-size:15.5px;line-height:22px}
#rp391 .rp-f{flex:none;padding:10px 20px calc(env(safe-area-inset-bottom,0px) + 12px)}
#rp391 .fr-btn{display:flex;align-items:center;justify-content:center;width:100%;height:52px;border:0;border-radius:12px;background:var(--blue);color:#0B0E13;font:800 17px/1 Inter,system-ui,sans-serif;box-shadow:0 3px 0 var(--blueD);cursor:pointer}
/* Home greeting */
.hi391{position:sticky;z-index:19;margin:0;padding:7px 16px 8px;font-size:15px;line-height:20px;font-weight:600;color:var(--mu);pointer-events:none;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.hi391 + *{margin-top:-35px}`;document.head.appendChild(s)}catch(e){}

try{NEWS.unshift({d:"2026-12-22",t:["A new first run: say who it’s for, try one model, pick your 3 free courses from pictures, then take a tour that ends on a real Work it out."]})}catch(e){}
try{TF48.unshift({b:"b391",k:"fr391",t:"New first run",c:"Settings → Developer → Replay first run. Walk it as a new person: Welcome, who and what for, the steel bar (guess, it turns), your name, Pick 3 (pictures), reminders, then Give me a tour. The tour ends with three taps on a real Work it out. Last screen: a report of what would have been set. Nothing is saved.",go:["replay391"]})}catch(e){}

/* ---------- release b396: the first run's reminders page and b384's prompt (and v228's ask) ----------
   The reminders page (app only) asks the same question as b384's prompt and v228's first ask. A real first run that
   reached it counts as that day's prompt in b384's own record (tol_remprompt384: day, last, shown; "Not now" adds to
   nots like rp384No) and as v228's first ask (st.rem.asks ≥ 1). So the same day shows no other reminder sheet
   (b384's due() and its v228 hook both read `day`), and later days follow b384's normal pace (2 finished lessons,
   slower after 3 "Not now"s). A replay never reaches this (FR302.finish returns to the report first). */
try{const _f391r=FR302.finish;FR302.finish=function(){const was=!R391.on&&!st.fr391,rem=W391.rem;const r=_f391r.apply(this,arguments);
 try{if(was&&st.fr391&&rem){const K=(window.RP384&&RP384.KEY)||"tol_remprompt384";let s={};try{s=JSON.parse(localStorage.getItem(K)||"{}")||{}}catch(e){}
  s.day=today();s.last=Date.now();s.shown=(s.shown||0)+1;if(rem=="later")s.nots=(s.nots||0)+1;else s.onDay=today();
  try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}
  const q=st.rem||(st.rem={});q.asks=Math.max(q.asks||0,1);save()}}catch(e){}
 return r}}catch(e){}
