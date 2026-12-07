/* b222 save-shape repair: runs before the base script, like boot135.js. tools/breakit.py found that a save whose
   fields have the wrong type (st.subj as a string, st.friends not a list, st.days a list) crashed the app at start
   ("st.subj.push is not a function"), so the person saw the error screen on every launch. Only the app writes tol3,
   so this takes a bug in some build or a bad hand-restored copy, but then it would never recover by itself.
   Only the type is repaired, and nothing that counts as progress is dropped: a single course id becomes a one-item
   list, a list of days becomes {}, junk friends are filtered. The original is kept once in tol3_bad (as boot135.js).
   Objects the base loader already repairs (done, blind, miss, sec, tips, custom) are left to it. */
window.BOOT222=[];
(function(){
  var raw,s;
  try{raw=localStorage.getItem("tol3")}catch(e){return}
  if(!raw)return;
  try{s=JSON.parse(raw)}catch(e){return}  // unreadable: boot135.js handles it
  if(!s||typeof s!="object"||Array.isArray(s))return;
  var fix=[];
  var obj=function(v){return v&&typeof v=="object"&&!Array.isArray(v)};
  if(s.subj!=null&&!Array.isArray(s.subj)){fix.push("subj");s.subj=typeof s.subj=="string"&&s.subj?[s.subj]:null}
  if(Array.isArray(s.subj)&&s.subj.some(function(x){return typeof x!="string"})){fix.push("subj items");s.subj=s.subj.filter(function(x){return typeof x=="string"})}
  if(s.friends!=null&&!Array.isArray(s.friends)){fix.push("friends");s.friends=[]}
  if(Array.isArray(s.friends)&&s.friends.some(function(x){return typeof x!="string"||x.length>128})){fix.push("friends items");s.friends=s.friends.filter(function(x){return typeof x=="string"&&x.length<=128})}
  if(s.days!=null&&!obj(s.days)){fix.push("days");s.days={}}
  if(!fix.length)return;
  try{if(!localStorage.getItem("tol3_bad"))localStorage.setItem("tol3_bad",raw.slice(0,2e6))}catch(e){}
  try{localStorage.setItem("tol3",JSON.stringify(s))}catch(e){}
  BOOT222.push("tol3 field types repaired at start: "+fix.join(", "));
})();
