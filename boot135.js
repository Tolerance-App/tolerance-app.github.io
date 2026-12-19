/* b135 load safety: runs before the base script (index.html loads it first), because early layers save st over tol3
   before v135.js would get a look. 1. An unreadable tol3 is kept once in tol3_bad so it isn't lost when the app saves
   its blank start-up copy (the cloud copy still restores progress: FRESH32 treats a blank copy as oldest).
   2. The base loader reads tol1 (pre-tol3 key) and tol3 in one try block, so an unreadable tol1 skipped tol3 and the
   app started blank; an unreadable tol1 is moved to tol1_bad. v135.js turns the notes in BOOT135 into error reports. */
window.BOOT135=[];
(function(){
  function chk(k){
    var raw;try{raw=localStorage.getItem(k)}catch(e){return}
    if(!raw)return;
    try{JSON.parse(raw);return}catch(e){}
    try{if(!localStorage.getItem(k+"_bad"))localStorage.setItem(k+"_bad",raw.slice(0,2e6))}catch(e){}
    if(k=="tol1"){try{localStorage.removeItem("tol1")}catch(e){}}
    BOOT135.push(k+" unreadable at start ("+raw.length+" chars), kept in "+k+"_bad");
  }
  chk("tol3");chk("tol1");
})();
