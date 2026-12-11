/* ===== v335 (2026-12-10): lesson bar never goes backwards (also across resume) ===== */
/* Lab unbalance demo status text: nothing needed, v319 already makes it change with the sliders (verified). */
/* 1. Flag: "the progress bar goes backwards sometimes". Root cause: v300's never-back max lived on SS.pp300, was
   recomputed from raw each draw and was lost when a lesson was resumed (SS rebuilt without it), so a requeued
   (wrong) question or a resume drew a shorter bar; aria-valuenow also still followed the raw value.
   Fix: after every draw, keep the farthest drawn width on SS.pmax335 (also saved in st.resume.pm335 and restored
   on resume) and never draw less. Display only: no progress fields touched. Placement keeps its own bar. */
let PEND335=null;
try{const _bare335=bare;bare=function(){const r=_bare335.apply(this,arguments);
 try{if(view=="lesson"&&SS&&SS.kind!="place"){const b=document.querySelector(".lesson .lhead .pbar[role=progressbar]"),i=b&&b.querySelector("i");
  if(i){const w=parseFloat(i.style.width);
   if(SS.pmax335==null){SS.pmax335=(PEND335&&PEND335.t0===SS.t0&&isFinite(PEND335.v))?PEND335.v:0;SS.amax335=0}
   if(isFinite(w)){SS.pmax335=Math.max(SS.pmax335,w);const raw=parseFloat(b.getAttribute("aria-valuenow"));if(isFinite(raw))SS.amax335=Math.max(SS.amax335||0,raw)}
   if(SS.pmax335>0){i.style.transition="none";i.style.width=SS.pmax335.toFixed(1)+"%"}
   if(SS.amax335)b.setAttribute("aria-valuenow",Math.round(SS.amax335))}}}catch(e){}
 return r}}catch(e){}
try{const _rs335=rsSave;rsSave=function(){const r=_rs335.apply(this,arguments);
 try{if(st.resume&&SS&&SS.pmax335!=null){const v=+SS.pmax335.toFixed(1);if(st.resume.pm335!==v){st.resume.pm335=v;save()}}}catch(e){}   /* save is a const: a second write, only when the bar moved */
 return r}}catch(e){}
try{const _rt335=rsTry;rsTry=function(){try{const r=st.resume;PEND335=r&&r.pm335!=null?{t0:r.t0,v:+r.pm335}:null}catch(e){}return _rt335.apply(this,arguments)}}catch(e){}
