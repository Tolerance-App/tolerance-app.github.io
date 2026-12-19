/* b137: an #import= link (the move path from the old app, v33) used to be applied silently the moment the app opened,
   and it could overwrite any field of st, including Author-tools lessons, which hold HTML. So a stranger's link could
   plant script in a tester's app (and the cloud backup would carry it to their other devices). This runs before v33
   (and before the base script): it takes the code out of the address and parks it in sessionStorage, so v33 sees
   nothing. v137.js decodes it, keeps only progress numbers, and asks before adding them. */
(function(){
  try{
    var m=/[#&]import=([A-Za-z0-9_\-]+)/.exec(location.hash||"");
    if(!m)return;
    try{sessionStorage.setItem("tol_imp137",m[1].slice(0,4e6))}catch(e){}
    history.replaceState(null,"",location.pathname+location.search);
  }catch(e){}
})();
