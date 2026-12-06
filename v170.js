/* ===== v170 (2026-12-06): UI polish, foundations (docs/UI_POLISH_PLAN.md) =====
   1. No theme flash: the small script in index.html's <head>. 2. Theme switch without transitions.
   3. Tabular numbers. 4. 44 px hit areas, same looks. 6. Balanced titles. 7. Focus ring only for keyboards.
   8. Tapping the tab you're on scrolls to the top. (Item 5: nothing to change, see REFERENCE.) */
try{FB.ver="b170"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Small buttons are easier to tap (they look the same).","Tap the tab you’re on to jump back to the top.","Light theme no longer flashes dark when the app opens."]})}catch(e){}

/* ---- CSS ---- */
try{const s=document.createElement("style");s.id="css170";s.textContent=`
.theme-switching *,.theme-switching *::before,.theme-switching *::after{transition:none!important}
.mono,.stat,.tile b,.count,.counts,.badge,.cdisp,.cdisp input,.hb-gl{font-variant-numeric:tabular-nums}
button.fbflag,button.gear64,button.xbtn,button.stat,button.subpill,button.tbtn,button.pokebtn,button.fbskip,button.workbtn,
button.ang29,button.labflask,button.labsel,button.oball,button.lnk25,button.pickr,button.btn.sm,button.dl-ppl,button.opt.mt{position:relative}
button.fbflag::after,button.gear64::after,button.xbtn::after,button.stat::after,button.subpill::after,button.tbtn::after,
button.pokebtn::after,button.fbskip::after,button.workbtn::after,button.ang29::after,button.labflask::after,button.labsel::after,
button.oball::after,button.lnk25::after,button.pickr::after,button.btn.sm:not(.hold)::after,button.dl-ppl::after,button.opt.mt::after{
 content:"";position:absolute;left:50%;top:50%;width:max(100%,44px);height:max(100%,44px);transform:translate(-50%,-50%)}
/* two pairs sit closer than 44 px: shift one hit area away from its neighbour */
button.gear64::after{left:calc(50% - 8px)}
button.xbtn:not(.bkb)::after{left:calc(50% - 2px)}
button.xbtn+button.xbtn::after{left:50%}
h1,h2,h3,.h1{text-wrap:balance}
.cardbox p,.sub,.why{text-wrap:pretty}
html:not(.kbd170) button:focus-visible,html:not(.kbd170) a:focus-visible,html:not(.kbd170) [tabindex]:focus-visible{outline:none}
`;document.head.appendChild(s)}catch(e){}

/* ---- 2. theme switch: no transitions for the frame the colours change ---- */
try{const _at170=applyTheme;applyTheme=function(){const h=document.documentElement,was=h.dataset.theme;
 try{h.classList.add("theme-switching")}catch(e){}
 const r=_at170.apply(this,arguments);
 try{if(h.dataset.theme!==was){void h.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.remove("theme-switching")))}else h.classList.remove("theme-switching")}catch(e){}
 return r}}catch(e){}

/* ---- 7. focus ring only after a keyboard key; the app focuses Continue by itself after a tap ---- */
try{
 addEventListener("keydown",e=>{if(/^(Tab|Enter| |Escape|Arrow)/.test(e.key))document.documentElement.classList.add("kbd170")},true);
 addEventListener("pointerdown",()=>document.documentElement.classList.remove("kbd170"),true);
}catch(e){}

/* ---- 8. tap the tab you're on: smooth scroll to the top, no re-draw ---- */
try{document.addEventListener("click",e=>{try{
 const b=e.target.closest&&e.target.closest(".nav .tab.on");if(!b)return;
 const k=(b.getAttribute("onclick")||"").replace("()","");
 if(view!==k||scrollY<=0)return;          /* a sub-screen of the tab, or already at the top: as before */
 e.preventDefault();e.stopPropagation();
 scrollTo({top:0,behavior:reduced()?"auto":"smooth"})
}catch(x){}},true)}catch(e){}
