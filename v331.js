/* ===== v331 (2026-12-10): Friends sheet redone =====
   Seth: "I don't love the copy code ... it shouldn't show your code, just hit Copy code ... the paste code field could
   just be a button that says Paste code ... the X's in some places are off centered."
   Wraps friendsSheet (last, after v289) and reshapes the sheet it drew; nickname, remove with undo, Report, streaks,
   addFriend32 and its error messages are untouched.
   1. Share: "Copy my code" (clipboard, label flips to Copied), "Share" when navigator.share exists, quiet "Show code".
   2. Add: "Paste friend's code" reads the clipboard only inside the tap; a valid code is added at once. Anything else
      (empty, no code, own code, already a friend, refused) reveals the old input with a one-line message. "Type it instead".
   3. Rows: 1 px --line border, --r-card radius, SVG X centred in a 44 px target, Report as a quiet text link. */
(function(){
const XI='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const CI='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="8" y="3" width="8" height="4" rx="1.5"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/></svg>';
const SI='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
try{document.head.insertAdjacentHTML("beforeend",`<style id="css331">
#scrim .board{gap:8px;margin:8px 0 12px}
#scrim .brow{gap:10px;padding:10px 4px 10px 12px;min-height:64px;border:1px solid var(--line);border-radius:var(--r-card,16px);box-sizing:border-box}
#scrim .brow.me{background:var(--s2)}
#scrim .brow.me::after{content:"";flex:none;width:44px}
#scrim .brow .pp{flex:none}
#scrim .brow .grow{min-width:0;flex:1 1 0}
#scrim .brow .rk{flex:none;width:14px;text-align:center}
#scrim .brow .st8{flex:none;min-width:34px}
#scrim .fx32{flex:none;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--mu);display:grid;place-items:center;font-size:0;line-height:0}
#scrim .fx32 svg{display:block;width:16px;height:16px}
#scrim .fx32:active{background:var(--s3)}
#scrim .rp289{position:relative;display:block;margin:2px 0 0;padding:0;border:0;background:none;color:var(--fa);opacity:.75;font:inherit;font-size:11px;line-height:1.2;text-decoration:none}
#scrim .rp289::after{content:"";position:absolute;left:-4px;right:-16px;top:-14px;bottom:-14px}
#scrim .rp289:disabled{text-decoration:none}
.fr331 .gl{margin:24px 4px 8px}
.fr331>.gl:first-child{margin-top:20px}
.fr331 .row331{display:flex;gap:8px}
.fr331 .row331 .btn,.fr331 .pa331{margin:0;flex:1 1 0;min-width:0;gap:8px;white-space:nowrap;padding-left:12px;padding-right:12px}
.fr331 .btn.go331{flex-grow:1.5}
.fr331 .typed331 .btn{margin:0}
@media(max-width:359px){.fr331 .row331 .btn svg,.fr331 .pa331 svg{display:none}}
.fr331 .row331 .btn svg,.fr331 .pa331 svg{flex:none}
.fr331 .lk331{display:block;margin:2px auto -20px;min-height:44px;padding:0 14px;border:0;background:none;color:var(--mu);font:inherit;font-size:13px;font-weight:600;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:4px;cursor:pointer}
.fr331 .code331{display:block;margin:12px 0 0;padding:11px 12px;border:1px solid var(--line);border-radius:var(--r-ctl,10px);background:var(--bg);font:500 14px "JetBrains Mono",monospace;color:var(--tx);word-break:break-all;user-select:all;-webkit-user-select:all;text-align:center}
.fr331 [hidden]{display:none!important}
.fr331 .msg331:empty{display:none}
.fr331 .msg331{min-height:20px;margin:8px 0 6px;font-size:13px;line-height:1.4;text-align:center}
.fr331 .typed331{margin-top:4px}
.fr331 .typed331 .gl{display:none}
.nk331 .gl{margin:0 4px 8px}
.nk331{margin-top:24px}
.nk331 .fc32{margin-top:0}
</style>`)}catch(e){}

const mine=()=>String(NET.uid||"");
function codes331(t){t=String(t||"");const o=[];(t.match(/u_[A-Za-z0-9_-]{6,64}/g)||[]).forEach(c=>o.push(c));
 if(!o.length)(t.match(/[A-Za-z0-9]{20,40}/g)||[]).forEach(c=>{if(/\d/.test(c)&&/[A-Za-z]/.test(c)&&okCode70(c))o.push(c)});return o}
const say331=(txt,bad)=>{const m=$("#fm32");if(m){m.style.color=bad?"var(--bad)":"var(--ok)";m.textContent=txt}};
function reveal331(txt){const w=$("#scrim .typed331"),i=$("#adc32");if(w)w.hidden=false;const l=$("#scrim .lk331.ty");if(l)l.hidden=true;
 if(txt)say331(txt,true);if(i)try{i.focus({preventScroll:true})}catch(e){}}
function ping331(){try{hap171()}catch(e){}try{tapLight()}catch(e){}}
function nameOf331(id){try{const p=(NET.people||[]).find(x=>x.id==id);return (NET.names&&NET.names[id])||(p&&p.nick)||""}catch(e){return""}}
function add331(c){st.friends=[...new Set([...(st.friends||[]),c])];st.unfriend=(st.unfriend||[]).filter(x=>x!=c);save();friendsSheet();
 try{if(view=="learn")refreshDaily()}catch(e){}
 const n=nameOf331(c);say331(n?"Added "+n+".":"Added. Their name shows once they open Tolerance.",false);ping331()}
async function paste331(){
 let t="";
 try{if(!navigator.clipboard||!navigator.clipboard.readText)throw 0;t=await navigator.clipboard.readText()}
 catch(e){reveal331("Couldn’t read the clipboard. Type or paste the code here.");return}
 const all=codes331(t);
 if(!all.length){reveal331("No code found on the clipboard. Type it here.");return}
 const fr=st.friends||[],pick=all.find(c=>c!=mine()&&!fr.includes(c));
 if(pick){add331(pick);return}
 reveal331(all.every(c=>c==mine())?"That’s your own code. Copy your friend’s code and try again.":"They’re already in your list.")}
function msg331(){return "Add me on Tolerance. My friend code: "+mine()}
function toggle331(on){const c=$("#scrim .code331"),l=$("#scrim .lk331.sc");if(!c||!l)return;const show=on===undefined?c.hidden:on;c.hidden=!show;l.textContent=show?"Hide code":"Show code";
 if(show)try{const r=document.createRange();r.selectNodeContents(c);const s=getSelection();s.removeAllRanges();s.addRange(r)}catch(e){}}
async function copy331(b){
 const lab=b.querySelector("span");let ok=true;
 try{await navigator.clipboard.writeText(mine())}catch(e){ok=false;try{const ta=document.createElement("textarea");ta.value=mine();ta.setAttribute("readonly","");ta.style.cssText="position:fixed;opacity:0;top:0";document.body.appendChild(ta);ta.select();ok=document.execCommand("copy");ta.remove()}catch(x){ok=false}}
 if(ok){lab.textContent="Copied";ping331();try{toast48("Code copied")}catch(e){}clearTimeout(b._t);b._t=setTimeout(()=>{if(b.isConnected)lab.textContent="Copy my code"},1500)}
 else{toggle331(true);try{toast48("Couldn’t copy. Your code is shown instead.")}catch(e){}}}
async function share331(){try{await navigator.share({text:msg331()});ping331()}catch(e){}}

try{const _fs331=friendsSheet;friendsSheet=function(){const r=_fs331.apply(this,arguments);try{
 const sh=$("#scrim .sheet");if(!sh||!$("#myc32"))return r;
 sh.querySelectorAll(".brow").forEach(b=>{const rp=b.querySelector(".rp289");if(rp)rp.remove()});
 sh.querySelectorAll(".fx32").forEach(x=>{x.innerHTML=XI;x.setAttribute("type","button")});
 const gls=[...sh.querySelectorAll(".gl")];const gMy=gls.find(g=>/Your friend code/.test(g.textContent)),gAdd=gls.find(g=>/Add a friend/.test(g.textContent)),gNk=gls.find(g=>/Your name for friends/.test(g.textContent));
 if(!gMy||!gAdd)return r;
 const myRow=$("#myc32").closest(".fc32"),addRow=$("#adc32").closest(".fc32"),fm=$("#fm32");
 const empty=sh.querySelector(".board+p.body");if(empty)empty.textContent="No friends yet. Share your code, or add a friend’s.";
 const canShare=typeof navigator.share=="function";
 const blk=document.createElement("div");blk.className="fr331";
 blk.innerHTML=`<p class="gl">Share your code</p>
 <div class="row331"><button type="button" class="btn go331" onclick="copy331(this)">${CI}<span>Copy my code</span></button>${canShare?`<button type="button" class="btn ghost" onclick="share331()">${SI}<span>Share</span></button>`:""}</div>
 <code class="code331" hidden></code><button type="button" class="lk331 sc" onclick="toggle331()">Show code</button>
 <p class="gl">Add a friend</p>
 <button type="button" class="btn ghost pa331" onclick="paste331()" style="width:100%">${CI}<span>Paste friend’s code</span></button>
 <button type="button" class="lk331 ty" onclick="reveal331()">Type it instead</button>
 <div class="typed331" hidden></div>`;
 blk.querySelector(".code331").textContent=mine();
 gMy.before(blk);
 const typed=blk.querySelector(".typed331");fm.classList.add("msg331");fm.style.margin="";blk.insertBefore(fm,typed);typed.append(gAdd,addRow);
 myRow.remove();gMy.remove();
 if(gNk){const nk=document.createElement("div");nk.className="nk331";gNk.before(nk);const nrow=gNk.nextElementSibling;nk.append(gNk,nrow)}
}catch(e){try{console.warn("v331",e)}catch(x){}}return r}}catch(e){}
window.copy331=copy331;window.share331=share331;window.toggle331=toggle331;window.paste331=paste331;window.reveal331=reveal331;
})();
