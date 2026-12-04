/* Persona playtest helper (dev tool, not loaded by the app). tools/playtest.py injects it after each page load.
   ptSee() numbers every visible tappable element on screen (data-pt="N") and returns what a person would see:
   the visible text, the numbered controls, scroll position and word count. playtest.py clicks by number. */
(function(){
const vis=e=>{const s=getComputedStyle(e);if(s.display=='none'||s.visibility=='hidden'||+s.opacity===0)return null;
 const b=e.getBoundingClientRect();if(b.width<4||b.height<4)return null;
 return b};
const own=e=>e.matches('button,a[href],input,select,textarea,summary,[role=button],[onclick],[onpointerdown]')||typeof e.onclick=='function'||typeof e.onpointerdown=='function';
const covered=(e,b)=>{const x=Math.min(innerWidth-1,Math.max(0,b.left+b.width/2)),y=Math.min(innerHeight-1,Math.max(0,b.top+b.height/2)),t=document.elementFromPoint(x,y);return !!t&&!e.contains(t)&&!t.contains(e)};
const ptr=e=>getComputedStyle(e).cursor=='pointer';
function label(e){
 if(e.tagName=='INPUT'){const t=e.type;
  if(t=='range')return 'slider '+(e.getAttribute('aria-label')||'')+' value='+e.value+' (min '+e.min+', max '+e.max+', step '+(e.step||1)+')';
  if(t=='checkbox'||t=='radio')return t+(e.checked?' [on]':' [off]')+' '+(e.labels&&e.labels[0]?e.labels[0].innerText:'');
  return 'text box'+(e.placeholder?' "'+e.placeholder+'"':'')+(e.value?' currently "'+e.value+'"':'')}
 if(e.tagName=='TEXTAREA')return 'text area'+(e.value?' currently "'+e.value.slice(0,60)+'"':'');
 if(e.tagName=='SELECT')return 'dropdown: '+[...e.options].map(o=>(o.selected?'*':'')+o.text).join(' | ');
 if(e.tagName=='CANVAS')return 'drawing (canvas '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)+'; use tapxy, see the screenshot)';
 const t=(e.innerText||'').replace(/\s+/g,' ').trim();
 return (t||e.getAttribute('aria-label')||e.title||'(icon, no text)').slice(0,90)}
window.ptSee=function(){
 document.querySelectorAll('[data-pt]').forEach(e=>e.removeAttribute('data-pt'));
 const ctl=[];let n=0;
 document.querySelectorAll('body *').forEach(e=>{
  const b=vis(e);if(!b)return;
  const cand=own(e)||(e.tagName=='CANVAS'&&getComputedStyle(e).pointerEvents!='none')||(ptr(e)&&!(e.parentElement&&ptr(e.parentElement)));
  if(!cand)return;
  if(e.closest('[data-pt]')&&!e.matches('button,input,select,textarea,canvas'))return; // inside an already-listed control
  e.setAttribute('data-pt',++n);
  ctl.push(n+'. '+label(e)+(e.disabled?' (disabled)':'')+(b.top>innerHeight?'  (below the fold: scroll down to see it)':b.bottom<0?'  (above: scrolled past)':covered(e,b)?'  (covered by something on top: tapping hits that instead)':'  @'+Math.round(b.left+b.width/2)+','+Math.round(b.top+b.height/2)))});
 let blank=null;  // an empty spot for "tap anywhere" screens
 for(const y of [760,700,640,580,520,460,400,340])for(const x of [195,60,330]){if(blank)break;
  const e=document.elementFromPoint(x,y);if(e&&!e.closest('[data-pt],input,button,a,canvas,svg'))blank=x+' '+y}
 const d=document.scrollingElement,txt=document.body.innerText.replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n').trim();
 return {scroll:Math.round(d.scrollTop)+' of '+Math.max(0,d.scrollHeight-innerHeight)+' px'+(d.scrollHeight>innerHeight+4?' (more below or above: scroll)':''),
  blank:blank,words:(txt.match(/\S+/g)||[]).length,text:txt.slice(0,3500),controls:ctl}};
})();
