/* ===== v203 (2026-12-06): tab bar icons =====
   Seth's flags: the Field calc icon looks cramped, the Lab beaker could be a bit bigger, the Learn icon maybe
   resized. Size and spacing only; same line style. The calculator glyph on the tab has 4 keys with more room
   (IC.calc elsewhere is unchanged). All three icons sit in a 28 px tall box so the labels stay level. */
try{FB.ver="b203"}catch(e){}
try{const CALC203=ic('<rect x="4.5" y="2.5" width="15" height="19" rx="3.5"/><path d="M8.5 7.2h7"/>'+[[8.9,12.2],[15.1,12.2],[8.9,17.2],[15.1,17.2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".7" fill="currentColor"/>`).join(""));
 const _nv203=nav;nav=function(){return _nv203.apply(this,arguments).replace(IC.calc,CALC203)}}catch(e){}
try{const s=document.createElement("style");s.id="css203";s.textContent=`
.nav .tab[data-tab="field"] .i,.nav .tab[data-tab="lab"] .i{width:28px;height:28px}
.nav .tab[data-tab="learn"] .i{width:26px;height:28px}
`;document.head.appendChild(s)}catch(e){}
try{TF48.unshift({b:"b203",k:"tab203",t:"Tab bar icons",c:"Bottom bar: Field calc icon has more room, the Lab beaker is a bit bigger, labels still level.",go:["learn"]})}catch(e){}
