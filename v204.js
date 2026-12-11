/* ===== v204 (2026-12-06): Lab menu order, and locked labs stay listed =====
   Seth's flag: "Model sets" and "Not on your path" should sit under the other labs; show all labs even when locked by
   the pick-3 model, so people see how many there are.
   1. Course picker: your courses, then "Not on your path", then "Model sets" last.
   2. Course list: the "Model sets" block goes to the bottom (replaces b80's middle-of-list spot).
   3. Only with FLAG("paywall") (off for everyone now): every lab stays listed, locked ones show a lock instead of the
      beaker, and opening one shows the Premium sheet. */
try{FB.ver="b204"}catch(e){}
try{const _lp204=labPick;labPick=function(){const r=_lp204.apply(this,arguments);
 try{const sh=$("#scrim .sheet"),h=sh&&[...sh.querySelectorAll(".gl")].find(g=>g.textContent.trim()=="Model sets");
  if(h&&h.nextElementSibling){const list=h.nextElementSibling,all=sh.querySelectorAll(".pickl");all[all.length-1].after(h,list)}}catch(e){}return r}}catch(e){}
try{const _lr204=labRender;labRender=function(){const r=_lr204.apply(this,arguments);
 try{const box=$("#labres");if(!box)return r;
  const ms=[...box.querySelectorAll(":scope > .labu")].find(u=>{const h=u.querySelector(".labuh");return h&&h.textContent.trim()=="Model sets"});if(ms)box.append(ms);
  if(FLAG("paywall"))box.querySelectorAll(".labrow").forEach(row=>{const b=row.querySelector(".labgo"),m=b&&/startId\('([^']+)'\)/.exec(b.getAttribute("onclick"));
   if(!m||open176(LS.find(l=>l.id==m[1])))return;row.classList.add("lk204");
   const f=row.querySelector(".labflask");if(f){f.innerHTML=IC.lock;f.setAttribute("aria-label","Locked: part of Premium")}})}catch(e){}return r}}catch(e){}
try{const _lo204=labOpen;labOpen=function(id){try{const l=LS.find(x=>x.id==id);if(l&&!open176(l)){paySheet176();return}}catch(e){}return _lo204.apply(this,arguments)}}catch(e){}
try{const s=document.createElement("style");s.id="css204";s.textContent=`.labrow.lk204 .labgo b{color:var(--mu)}.labrow.lk204 .labflask{color:var(--fa)}`;document.head.appendChild(s)}catch(e){}
try{TF48.unshift({b:"b204",k:"lm204",t:"Lab menu order",c:"Lab → course picker: Model sets is now last, under Not on your path. In Numerical methods or Controls the Model sets block is at the bottom of the list.",go:["lab",null]})}catch(e){}
