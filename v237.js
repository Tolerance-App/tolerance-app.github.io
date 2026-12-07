/* ===== v237 (2026-12-06): a finished lab fills its beaker (flag D5, option B) =====
   Seth's flag: replace the green check with something more rewarding. Same 42 px button: not done = light unit tint
   with an empty beaker; done = black button, unit-colour border and liquid. Rows without a model keep the check.
   Option B is an overnight guess, not Seth's pick; option A was a white button. Locked rows (v204) are left alone. */
try{FB.ver="b237"}catch(e){}
try{const P237="M9.5 3h5M10.5 3v5.2L5.6 17.4A2.4 2.4 0 0 0 7.7 21h8.6a2.4 2.4 0 0 0 2.1-3.6L13.5 8.2V3",
 L237=`<path d="M7.9 13.2c1.4-1 2.7-1 4.1 0s2.7 1 4.1 0l2.3 4.2A2.4 2.4 0 0 1 16.3 21H7.7a2.4 2.4 0 0 1-2.1-3.6z" style="fill:var(--uc);stroke:none"/><circle cx="11" cy="10.6" r="1" style="fill:var(--uc);stroke:none"/><circle cx="12.9" cy="7.6" r=".7" style="fill:var(--uc);stroke:none"/>`;
 const _lr237=labRender;labRender=function(){const r=_lr237.apply(this,arguments);
 try{const box=$("#labres");if(box)box.querySelectorAll(".labrow:not(.lk204)").forEach(row=>{
  const b=row.querySelector(".labgo"),f=row.querySelector(".labflask"),m=b&&/startId\('([^']+)'\)/.exec(b.getAttribute("onclick"));if(!f||!m)return;
  const l=LS.find(x=>x.id==m[1]),done=!!(l&&isDone(l));f.classList.add("bk237");
  f.innerHTML=`<svg class="i" viewBox="0 0 24 24">${done?L237:""}<path d="${P237}"/></svg>`;
  if(done){row.classList.add("dn237");const ck=b.querySelector(":scope > svg");if(ck)ck.remove();f.setAttribute("aria-label",f.getAttribute("aria-label")+" (lesson completed)")}})}catch(e){}return r}}catch(e){}
try{const s=document.createElement("style");s.id="css237";s.textContent=`.labflask.bk237{background:color-mix(in srgb,var(--uc) 17%,var(--s1));border-color:color-mix(in srgb,var(--uc) 30%,var(--line))}
.labflask.bk237 .i{width:27px;height:27px;fill:none;stroke:currentColor}
.labrow.dn237 .labflask.bk237{background:#000;border:2px solid var(--uc);color:#F4F6FA;box-shadow:0 0 12px -3px var(--uc)}`;document.head.appendChild(s)}catch(e){}
try{TF48.unshift({b:"b237",k:"flk237",t:"Finished labs fill the beaker",c:"Lab tab: a finished lesson's beaker button turns black with coloured liquid, in place of the green check. Check dark and light.",go:["lab",null]})}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["In the Lab, a finished lesson now fills its beaker."]})}catch(e){}
