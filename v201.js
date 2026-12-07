/* ===== v201 (2026-12-06): Lab "All courses" starts with the courses =====
   Seth's flag: "Every lesson" in the Lab should open every lesson, not a course tab like Computational methods.
   v39 put the two model sets above everything in the all-courses list; they now sit after the last course. A search
   still lists them first, as before. */
try{FB.ver="b201"}catch(e){}
try{const _lr201=labRender;labRender=function(){const r=_lr201.apply(this,arguments);
 try{const box=$("#labres");if(!box||labCur()!="all"||LABQ.trim())return r;
  const names=XS39.map(s=>s.n),move=[];
  [...box.children].forEach(el=>{const h=el.classList.contains("fieldh")&&el.querySelector("h2");if(h&&names.includes(h.textContent.trim())){move.push(el);if(el.nextElementSibling&&el.nextElementSibling.classList.contains("labu"))move.push(el.nextElementSibling)}});
  box.append(...move)}catch(e){}return r}}catch(e){}
try{TF48.unshift({b:"b201",k:"lab201",t:"Lab: All courses",c:"Lab → course picker → All courses: the list starts with real courses; the two model sets are at the very bottom.",go:["lab",null]})}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Lab: “All courses” now starts with the courses, with the model sets at the bottom."]})}catch(e){}
