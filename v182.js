/* ===== v182 (2026-12-06): hover styles only where there is a real pointer =====
   docs/REDESIGN_PLAN.md → S2. On touch screens :hover sticks to whatever was last tapped (the b174 "Lab tab looks
   brighter" bug). Instead of editing old layers, every :hover rule already loaded is moved, in place (same cascade
   order), into @media (hover:hover) and (pointer:fine). A selector list that mixes hover and non-hover selectors is
   split, so the non-hover part still applies on phones. Rules already inside a hover media query are left alone. */
try{FB.ver="b182"}catch(e){}

const HV182="(hover:hover) and (pointer:fine)";
/* split a selector list on top-level commas (not the ones inside :not(…) or [attr="…"]) */
function split182(s){const out=[];let d=0,q="",a="";for(const c of s){if(q){if(c==q)q=""}else if(c=='"'||c=="'")q=c;else if(c=="("||c=="[")d++;else if(c==")"||c=="]")d--;else if(c==","&&!d){out.push(a.trim());a="";continue}a+=c}out.push(a.trim());return out}
function guard182(box){const R=box.cssRules;for(let i=R.length-1;i>=0;i--){const r=R[i];
 if(r.type==CSSRule.MEDIA_RULE){if(!/hover/.test(r.conditionText||r.media.mediaText))guard182(r);continue}
 if(r.type==CSSRule.SUPPORTS_RULE){guard182(r);continue}
 if(r.type!=CSSRule.STYLE_RULE||!r.selectorText.includes(":hover"))continue;
 try{const all=split182(r.selectorText),hov=all.filter(x=>x.includes(":hover")),rest=all.filter(x=>!x.includes(":hover")),body=r.style.cssText;
  box.insertRule(`@media ${HV182}{${hov.join(",")}{${body}}}`,i+1);
  if(rest.length)r.selectorText=rest.join(",");else box.deleteRule(i)}catch(e){}}}
function sweep182(){for(const s of document.styleSheets){try{guard182(s)}catch(e){}}}
sweep182();
/* styles added during start-up */
try{const _bu182=build;build=function(){const r=_bu182.apply(this,arguments);setTimeout(sweep182,0);return r}}catch(e){}
