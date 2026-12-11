/* ===== v293 (2026-12-08): demo sliders stop jumping under a still finger =====
   Seth (phone test, Spur gear lab Tangential force): "it jumps between 40-80% really fast when I hold my finger at
   the same spot."
   1. v268's one-row slider layout gave the value an `auto` column, so the track resized whenever the value text
      changed length ("1 kN" vs "0.525 kN"), which moved the value under the finger. The value column is now fixed;
      a longer value wraps inside it. */
try{FB.ver="b293"}catch(e){}
try{const s=document.createElement("style");s.id="css293";s.textContent=`
body.fit268 .sl:has(>input[type=range]){grid-template-columns:minmax(0,40%) minmax(0,1fr) 64px}
body.fit268 .sl:has(>input[type=range])>b{min-width:0;overflow-wrap:anywhere;line-height:1.2}
body.fit268 .sls.p6g>.sl:has(>input[type=range])>b{overflow-wrap:normal}`;document.head.appendChild(s)}catch(e){}
try{NEWS.unshift({d:"2026-12-08",t:["Lab sliders no longer jump while you hold your finger still."]})}catch(e){}
try{TF48.unshift({b:"b293",k:"slider293",t:"Sliders hold still",c:"Drag Tangential force, hold your finger still: the value should not move.",go:["lab","mech-gear-3"]})}catch(e){}
