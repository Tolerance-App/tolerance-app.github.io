/* ===== v285 (2026-12-07): playtest bug fixes (b283 sweep) =====
   1. "Work it out" Given chips misread prefixed units ("20 mΩ" became 20 m, pasted as 20 Ω). New QNUM285 reads the
      full unit (prefix + base, compounds, powers, scientific notation); qNums is replaced (falls back to the old one);
      the prefixed units that were missing are added to U71 and U97 so chip conversion and qOk97 know them.
      Thousands grouped by a space ("Q = 84 500 mm³", "66 700 mm⁴", the only two in the content) read as one number.
      MS277 (v277) pins chips by position: elec-motors-drives-3#0 now has separate chips for kt = 0.1 N·m/A and
      τload = 0.1 N·m (the old parse merged them), so its positions move up by one after I.
   2. Calculator (tools) opens in DEG on degree questions (CALC.deg), only undoing its own auto-DEG on later questions.
   3. "Builds on the previous question" fold (qContext) was fired by any "the same"; now only by explicit back-references
      or sentence-start "the same X" phrases whose key words/numbers appear in a nearby earlier question; shows that one.
*/
try{FB.ver="b285"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:[
 "Work it out reads units with prefixes: 20 mΩ is 0.02 Ω, not 20, and 1.8×10⁻⁵ stays one number.",
 "The calculator opens in degrees on questions with angles in degrees.",
 "“Builds on the previous question” only shows when a question really follows on from an earlier one."]})}catch(e){}
try{TF48.unshift(
 {b:"b285",k:"chip285",t:"Prefixed units in Work it out",c:"Chips read 20 mΩ and 10 A. Tap 10 A into I, 20 mΩ into R, Solve: P = 2 (not 2000).",go:["q","elec-power-2",3,1]},
 {b:"b285",k:"deg285",t:"Calculator opens in DEG on degree questions",c:"The pill says DEG. Type cos(30): 0.866. Next question without degrees: RAD again.",go:["q","math-found-3",0,1]},
 {b:"b285",k:"ctx285",t:"Builds-on fold only when linked",c:"Turn the same bar on edge: the fold shows the 20 by 40 mm bar question. Ball dropped from the same height (p1-2d-1, first question): no fold.",go:["q","mech4",3]})}catch(e){}

const _qn285=qNums;
const QNUM285=(()=>{const T=String.raw`(?:min|h|[pnµμumckMGT]?(?:Wh|Ah|Pa|Hz|mol|rad|eV|Ω|g|m|s|N|J|W|V|A|F|H|C|S|K|L))(?:[²³⁴]|⁻[¹²³])?`,
 C=T+"(?:·"+T+")*"+String.raw`(?:\/(?:\(`+T+"(?:·"+T+")*"+String.raw`\)|`+T+"(?:·"+T+")*))?",
 U=String.raw`(?:°C|°F|°|%|rpm|bytes|bits|dB|Mb\/s|kb\/s|kB|MB|GB|`+C+")";
 return new RegExp(String.raw`(?<![A-Za-z_\d.])(\d{1,3}(?:[ \u00a0\u2009\u202f]\d{3})+(?![\d.,])|\d[\d,]*(?:\.\d+)?)(?:\s?[×x·]\s?10(?:\^\(?([-−]?\d+)\)?|([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)))?(?:\s?(`+U+String.raw`)(?![\p{L}\d·\/²³⁴⁻])|(?![\p{L}\d]))`,"gu")})();
const SUP285={"⁰":0,"¹":1,"²":2,"³":3,"⁴":4,"⁵":5,"⁶":6,"⁷":7,"⁸":8,"⁹":9};
qNums=function(t){try{const s=String(t||"").replace(/```[\s\S]*?```/g,""),out=[],seen=new Set(),re=new RegExp(QNUM285.source,"gu");let m;
 while((m=re.exec(s))){let v=m[1].replace(/[,\s]/g,"");const u=m[4]||"";
  if(m[2])v+="e"+m[2].replace("−","-");else if(m[3])v+="e"+(m[3][0]=="⁻"?"-":"")+[...m[3].replace("⁻","")].map(c=>SUP285[c]).join("");
  const i=m.index,c=s[i-1],c2=s[i-2];if((c=="−"||c=="-")&&(i<2||/[\s(=:,]/.test(c2)))v="-"+v;
  const k=v+"|"+u;if(!seen.has(k)&&!(+v===0&&!u)){seen.add(k);out.push({v,u})}}
 return out}catch(e){return _qn285.apply(this,arguments)}};
try{const add={"mΩ":["Ω",1e-3],"MΩ":["Ω",1e6],V:["V",1],kV:["V",1e3],mV:["V",1e-3],kA:["A",1e3],"µA":["A",1e-6],"μA":["A",1e-6],uA:["A",1e-6],
 "µs":["s",1e-6],"μs":["s",1e-6],us:["s",1e-6],ns:["s",1e-9],"µm":["m",1e-6],"μm":["m",1e-6],um:["m",1e-6],nm:["m",1e-9],mN:["N",1e-3],MN:["N",1e6],
 MJ:["J",1e6],mW:["W",1e-3],MW:["W",1e6],GW:["W",1e9],MHz:["Hz",1e6],GHz:["Hz",1e9]};
 [U71,typeof U97=="object"?U97:null].forEach(U=>{if(U)for(const k in add)if(!(k in U))U[k]=add[k]})}catch(e){}
try{const e=MS277["elec-motors-drives-3#0"];if(e&&e[2]&&e[2][1]&&e[2][1][2]&&e[2][1][2].J===2)e[2][1][2]={"τm":"s0","Dw":4,"τl":2,"J":3}}catch(e){}

/* 2. Calculator opens in DEG on degree questions (CALC.deg), auto-undone on non-degree ones. Once per question. */
const DEG285=/\d\s?°(?!\s?[CFK])|\d\s*(?:deg|degrees?)\b/;
function deg285(x){const u=String(x.unit||"");return DEG285.test(String(x.q||""))||u=="°"||/^deg/i.test(u)}
try{const _tl285=tools;tools=function(){try{if(view=="lesson"){const x=SS&&SS.qs&&SS.qs[SS.i];if(x){const k=SS.i+"|"+(x.key||"");
 if(k!==CALC.k285){CALC.k285=k;const d=deg285(x);
  if(d&&!CALC.deg){CALC.deg=true;CALC.a285=true}else if(!d&&CALC.a285&&CALC.deg){CALC.deg=false;CALC.a285=false}}}}}catch(e){}
 return _tl285.apply(this,arguments)}}catch(e){}

/* 3. qContext: link only a real parent question (see header). */
const STRONG285=/\b((?<!\b(?:its|their|a) )previous (?:question|answer|result|part|step|value|calculation)|the (?:result|value|answer) above|as before|that (?:result|value|answer))\b/i;
const SAME285=/(?:^|[.!?:]\s+|[“"]\s*)(?:(?:For|In|Turn|Keep|With)\s+)?(?:The|the|this) same\s+([^,;?!]*?)(?=[,;?!]|\.\s|\.$|$)/g;
const STOP285=new Set("the and with its for from that this same size way time amount rate speed height value".split(" "));
function par285(x){const r=QX[x.key];if(!r)return null;const j=+String(x.key).split("#").pop();const qs=r.l.qs;
 if(STRONG285.test(x.q||""))return j>=1&&qs[j-1]?qs[j-1]:null;
 const toks=[];let m;SAME285.lastIndex=0;
 while((m=SAME285.exec(x.q||""))){const t=(m[1].match(/\d+(?:\.\d+)?|[A-Za-zα-ωΑ-Ω]{3,}/g)||[]).slice(0,3);
  for(const w of t)if(!STOP285.has(w.toLowerCase()))toks.push(w);if(m[0]==="")SAME285.lastIndex++}
 if(!toks.length)return null;
 const hit=(w,txt)=>{if(/^\d/.test(w))return(txt.match(/\d+(?:\.\d+)?/g)||[]).some(n=>+n===+w);
  const lw=w.toLowerCase(),ws=(txt.toLowerCase().match(/[a-zα-ω]+/g)||[]);
  if(ws.includes(lw))return true;
  if(lw.endsWith("s")&&lw.length-1>=5&&ws.includes(lw.slice(0,-1)))return true;
  if(!lw.endsWith("s")&&lw.length>=5&&ws.includes(lw+"s"))return true;return false};
 for(const kind of["n","w"])for(let k=j-1;k>=0&&k>=j-3;k--){const p=qs[k];if(!p)break;const txt=String(p.q||"");
  if(toks.some(w=>(/^\d/.test(w)?"n":"w")==kind&&hit(w,txt)))return p}
 return null}
qContext=function(x){try{if(!x||!x.key||typeof QX=="undefined")return"";const p=par285(x);if(!p)return"";
 const pa=String(qAnsTxt(p)).trim().toLowerCase();if(pa&&pa==String(qAnsTxt(x)).trim().toLowerCase())return"";
 return `<details class="ctxq"><summary>Builds on the previous question</summary><div class="cq"><p>${fmt(p.q)}</p>${qAnsTxt(p)?`<p class="ca">Answer: ${fmt(qAnsTxt(p))}</p>`:""}</div></details>`}catch(e){return""}};
