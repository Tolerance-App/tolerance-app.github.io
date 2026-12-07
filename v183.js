/* ===== v183 (2026-12-06): a number question in every course's first lesson =====
   docs/REDESIGN_PLAN.md → S3. The calculator show-around (v178) fires on the first numeric fill a player meets, and
   five first lessons had none. One is appended at the END of each; existing question positions are unchanged. */
try{FB.ver="b183"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["The first lesson in Electrical, Shop vocab, Design review, Measurement and data, and Engineer, translated now ends with a short number question."]})}catch(e){}

const ADD183={
 /* 5.0 − 0.7 = 4.3 V */
 elec1:{t:"fill",q:"A 5.0 V supply drives a diode and a resistor in series. The conducting diode drops about 0.7 V. What voltage is left across the resistor?",a:4.3,tol:.01,unit:"V",why:"Voltages around a series loop add up to the supply: 5.0 − 0.7 = 4.3 V. Adding gives 5.7 V, more than the supply; 5.0 V forgets the diode's drop."},
 /* 20 × 0.25 = 5 N·m */
 vocab1:{t:"fill",q:"You push with 20 N at right angles to a wrench, 0.25 m from the bolt's axis. What torque is that?",a:5,tol:.01,unit:"N·m",why:"Torque = force × perpendicular distance = 20 × 0.25 = 5.0 N·m. Dividing gives 80, which has units of N/m."},
 /* 2 × 6 = 12 mm */
 design1:{t:"fill",q:"Using the rule of thumb of about two hole diameters from the edge, how far from the edge should a 6 mm hole be?",a:12,tol:.01,unit:"mm",why:"2 × 6 = 12 mm. 6 mm is only one diameter and 3 mm is the hole's radius. It is a starting rule; the load and material decide the real margin."},
 /* 1000 × 10 = 10 000 */
 "daq-chain":{t:"fill",q:"A channel takes 1000 readings every second. How many readings does it store in 10 s?",a:10000,tol:.001,unit:"readings",why:"1000 per second × 10 s = 10 000. Dividing gives 100, which would be a rate, not a count."},
 /* 6/8 = 75 % */
 "translated-jobs":{t:"fill",q:"During bring-up, 6 of 8 new boards power up. What percentage is that?",a:75,tol:.01,unit:"%",why:"6 / 8 = 0.75 = 75 %. 25 % is the share that did not power up, and 133 % has the fraction upside down."}};

try{const _bu183=build;build=function(){const r=_bu183.apply(this,arguments);
 try{Object.entries(ADD183).forEach(([id,q])=>{const l=LS.find(x=>x.id==id);if(!l)return;
  if(!l.qs.includes(q))l.qs=l.qs.concat([q]);
  l.qs.forEach((x,j)=>{QX[id+"#"+j]={q:x,l}})})}catch(e){}
 return r}}catch(e){}
