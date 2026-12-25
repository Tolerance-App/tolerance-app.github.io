/* ===== v281 (2026-12-07): TestFlight form-feedback round, items F8 F13 F17 F20 =====
   F8  Sheets with a text field: the sheet's colour always reaches the keyboard (no peek at the screen behind it).
   F13 After feedback is sent: a short "Thanks for the feedback" toast, then the user is back where they were.
   F17 One brand mark everywhere: the b95 icon (tools/icon.svg) replaces the old flat LOGO tile; the Calc glyph is
       the same one the tab bar already uses.
   F20 Launch moment: web splash that continues the native launch screen, one calm motion, fades into Home.
   Wrap-only layer: no FB.ver, NEWS or version.json here (the owner merges those). */
(function(){
const root=document.documentElement;

/* ---------- 1. F8: the sheet reaches the keyboard ----------
   Root cause (two parts, both in older layers):
   - v36 runs every phone-width #scrim 120 px past the bottom edge (bottom:-120px; padding-bottom:120px) and gives the
     sheet a 120 px sheet-coloured box-shadow below it. vv25 (index.html) then replaces that padding with the bare
     keyboard height, so with the keyboard up the sheet ends 120 px lower than the keyboard top, and when the
     keyboard height it measures is more than what is really covered (iOS reports the keyboard plus its suggestion
     bar and the home-indicator strip differently in Safari and in the wrapper), a strip wider than the old 120 px
     shadow opens between sheet and keyboard. That strip is the scrim's translucent dark: the screen behind shows.
   Fix: (a) the padding is the keyboard height plus the scrim's overhang, so the sheet ends exactly at the keyboard;
   (b) the sheet paints its own colour 600 px below itself (stacked shadows) so any remaining strip is sheet-coloured.
   Every sheet with a text field lives in #scrim, so all of them get this. No body{position:fixed}. */
function kb281(){try{const v=window.visualViewport,d=document.getElementById("scrim");if(!v||!d)return;
 const kb=Math.max(0,Math.max(innerHeight,root.clientHeight)-v.height-v.offsetTop),ext=Math.max(0,-(parseFloat(getComputedStyle(d).bottom)||0));
 d.style.paddingBottom=kb>80?Math.round(kb+ext)+"px":""}catch(e){}}
try{window.kb281=kb281;const v=window.visualViewport;if(v){v.addEventListener("resize",kb281);v.addEventListener("scroll",kb281)}
 addEventListener("focusin",()=>{setTimeout(kb281,60);setTimeout(kb281,350)})}catch(e){}

/* ---------- 2. F17: brand mark (b95) ---------- */
const DEFS=`<linearGradient id="bf281" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4282EE"/><stop offset="1" stop-color="#2E6DE0"/></linearGradient><linearGradient id="bl281" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2051B0"/><stop offset="1" stop-color="#173F8F"/></linearGradient><linearGradient id="bh281" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="g0281" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFA04A"/><stop offset="1" stop-color="#FF8A1F"/></linearGradient><linearGradient id="g1281" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F1F5FC"/></linearGradient><filter id="bs281" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity=".22"/></filter><clipPath id="tmc281"><rect width="1024" height="1024" rx="229"/></clipPath><path id="tmf281" d="M0,0L1024,0L1024.0,512.0L1023.9,640.3L1023.6,681.2L1023.1,710.9L1022.4,735.1L1021.5,755.8L1020.4,774.0L1019.0,790.5L1017.5,805.4L1015.8,819.3L1013.8,832.1L1011.7,844.1L1009.3,855.3L1006.7,865.9L1003.9,875.9L1000.9,885.3L997.7,894.3L994.2,902.8L990.5,910.9L986.6,918.6L982.4,926.0L978.0,932.9L973.3,939.6L968.4,945.9L963.2,952.0L957.7,957.7L952.0,963.2L945.9,968.4L939.6,973.3L932.9,978.0L926.0,982.4L918.6,986.6L910.9,990.5L902.8,994.2L894.3,997.7L885.3,1000.9L875.9,1003.9L865.9,1006.7L855.3,1009.3L844.1,1011.7L832.1,1013.8L819.3,1015.8L805.4,1017.5L790.5,1019.0L774.0,1020.4L755.8,1021.5L735.1,1022.4L710.9,1023.1L681.2,1023.6L640.3,1023.9L512.0,1024.0L383.7,1023.9L342.8,1023.6L313.1,1023.1L288.9,1022.4L268.2,1021.5L250.0,1020.4L233.5,1019.0L218.6,1017.5L204.7,1015.8L191.9,1013.8L179.9,1011.7L168.7,1009.3L158.1,1006.7L148.1,1003.9L138.7,1000.9L129.7,997.7L121.2,994.2L113.1,990.5L105.4,986.6L98.0,982.4L91.1,978.0L84.4,973.3L78.1,968.4L72.0,963.2L66.3,957.7L60.8,952.0L55.6,945.9L50.7,939.6L46.0,932.9L41.6,926.0L37.4,918.6L33.5,910.9L29.8,902.8L26.3,894.3L23.1,885.3L20.1,875.9L17.3,865.9L14.7,855.3L12.3,844.1L10.2,832.1L8.2,819.3L6.5,805.4L5.0,790.5L3.6,774.0L2.5,755.8L1.6,735.1L0.9,710.9L0.4,681.2L0.1,640.3L0.0,512.0L0,0Z"/><g id="tmb281"><rect width="1024" height="1024" fill="url(#bl281)"/><use href="#tmf281" transform="scale(1 0.9180) translate(0 18)" fill="#000" opacity=".18"/><use href="#tmf281" transform="scale(1 0.9180)" fill="url(#bf281)"/></g><g id="tmm281"><g filter="url(#bs281)"><path d="M290.0,791.3L290.5,796.6L292.1,801.7L294.6,806.4L297.9,810.5L302.1,813.9L306.7,816.4L311.8,817.9L317.1,818.4L706.9,818.4L712.2,817.9L717.3,816.4L721.9,813.9L726.1,810.5L729.4,806.4L731.9,801.7L733.5,796.6L734.0,791.3L734.0,745.1L733.5,739.8L731.9,734.7L729.4,730.0L726.1,725.9L721.9,722.5L717.3,720.0L712.2,718.5L706.9,717.9L317.1,717.9L311.8,718.5L306.7,720.0L302.1,722.5L297.9,725.9L294.6,730.0L292.1,734.7L290.5,739.8L290.0,745.1Z" fill="#B35A00"/></g><path d="M290.0,761.3L290.5,766.6L292.1,771.7L294.6,776.4L297.9,780.5L302.1,783.9L306.7,786.4L311.8,787.9L317.1,788.4L706.9,788.4L712.2,787.9L717.3,786.4L721.9,783.9L726.1,780.5L729.4,776.4L731.9,771.7L733.5,766.6L734.0,761.3L734.0,715.1L733.5,709.8L731.9,704.7L729.4,700.0L726.1,695.9L721.9,692.5L717.3,690.0L712.2,688.5L706.9,687.9L317.1,687.9L311.8,688.5L306.7,690.0L302.1,692.5L297.9,695.9L294.6,700.0L292.1,704.7L290.5,709.8L290.0,715.1Z" fill="url(#g0281)"/></g><g id="tmp281"><g filter="url(#bs281)"><path d="M450.7,600.9L451.4,607.2L453.2,613.4L456.2,619.0L460.3,624.0L465.3,628.1L470.9,631.1L477.1,632.9L483.4,633.6L540.6,633.6L546.9,632.9L553.1,631.1L558.7,628.1L563.7,624.0L567.8,619.0L570.8,613.4L572.6,607.2L573.3,600.9L573.3,485.1L573.5,482.7L574.2,480.4L575.3,478.3L576.9,476.4L578.7,474.9L580.8,473.8L583.1,473.1L585.5,472.8L701.3,472.8L707.7,472.2L713.8,470.4L719.5,467.3L724.4,463.3L728.5,458.3L731.5,452.7L733.4,446.5L734.0,440.1L734.0,383.0L733.4,376.6L731.5,370.5L728.5,364.8L724.4,359.9L719.5,355.8L713.8,352.8L707.7,350.9L701.3,350.3L585.5,350.3L583.1,350.1L580.8,349.4L578.7,348.2L576.9,346.7L575.3,344.9L574.2,342.7L573.5,340.4L573.3,338.1L573.3,222.3L572.6,215.9L570.8,209.8L567.8,204.1L563.7,199.2L558.7,195.1L553.1,192.1L546.9,190.2L540.6,189.6L483.4,189.6L477.1,190.2L470.9,192.1L465.3,195.1L460.3,199.2L456.2,204.1L453.2,209.8L451.4,215.9L450.7,222.3L450.7,338.1L450.5,340.4L449.8,342.7L448.7,344.9L447.1,346.7L445.3,348.2L443.2,349.4L440.9,350.1L438.5,350.3L322.7,350.3L316.3,350.9L310.2,352.8L304.5,355.8L299.6,359.9L295.5,364.8L292.5,370.5L290.6,376.6L290.0,383.0L290.0,440.1L290.6,446.5L292.5,452.7L295.5,458.3L299.6,463.3L304.5,467.3L310.2,470.4L316.3,472.2L322.7,472.8L438.5,472.8L440.9,473.1L443.2,473.8L445.3,474.9L447.1,476.4L448.7,478.3L449.8,480.4L450.5,482.7L450.7,485.1Z" fill="#B9C9E6"/></g><path d="M450.7,570.9L451.4,577.2L453.2,583.4L456.2,589.0L460.3,594.0L465.3,598.1L470.9,601.1L477.1,602.9L483.4,603.6L540.6,603.6L546.9,602.9L553.1,601.1L558.7,598.1L563.7,594.0L567.8,589.0L570.8,583.4L572.6,577.2L573.3,570.9L573.3,455.1L573.5,452.7L574.2,450.4L575.3,448.3L576.9,446.4L578.7,444.9L580.8,443.8L583.1,443.1L585.5,442.8L701.3,442.8L707.7,442.2L713.8,440.4L719.5,437.3L724.4,433.3L728.5,428.3L731.5,422.7L733.4,416.5L734.0,410.1L734.0,353.0L733.4,346.6L731.5,340.5L728.5,334.8L724.4,329.9L719.5,325.8L713.8,322.8L707.7,320.9L701.3,320.3L585.5,320.3L583.1,320.1L580.8,319.4L578.7,318.2L576.9,316.7L575.3,314.9L574.2,312.7L573.5,310.4L573.3,308.1L573.3,192.3L572.6,185.9L570.8,179.8L567.8,174.1L563.7,169.2L558.7,165.1L553.1,162.1L546.9,160.2L540.6,159.6L483.4,159.6L477.1,160.2L470.9,162.1L465.3,165.1L460.3,169.2L456.2,174.1L453.2,179.8L451.4,185.9L450.7,192.3L450.7,308.1L450.5,310.4L449.8,312.7L448.7,314.9L447.1,316.7L445.3,318.2L443.2,319.4L440.9,320.1L438.5,320.3L322.7,320.3L316.3,320.9L310.2,322.8L304.5,325.8L299.6,329.9L295.5,334.8L292.5,340.5L290.6,346.6L290.0,353.0L290.0,410.1L290.6,416.5L292.5,422.7L295.5,428.3L299.6,433.3L304.5,437.3L310.2,440.4L316.3,442.2L322.7,442.8L438.5,442.8L440.9,443.1L443.2,443.8L445.3,444.9L447.1,446.4L448.7,448.3L449.8,450.4L450.5,452.7L450.7,455.1Z" fill="url(#g1281)"/></g><g id="tmh281"><use href="#tmf281" transform="scale(1 0.9180)" fill="url(#bh281)"/><use href="#tmf281" transform="scale(1 0.9180) translate(4 4) scale(.992)" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="6"/></g>`;
const LOGO281='<svg class="logo" viewBox="0 0 1024 1024" aria-hidden="true"><g clip-path="url(#tmc281)"><use href="#tmb281"/><use href="#tmm281"/><use href="#tmp281"/><use href="#tmh281"/></g></svg>';
try{document.body.insertAdjacentHTML("afterbegin",`<svg id="tmsp281" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><defs>${DEFS}</defs></svg>`)}catch(e){}
/* LOGO is a const in index.html: swap it in the markup the screens build (nav brand, onboarding hero) */
/* (a later layer stamps data-a11y on the svg, so match the element, not the exact string) */
const swapLogo=h=>typeof h=="string"?h.replace(/<svg class="logo"[^>]*>[\s\S]*?<\/svg>/g,LOGO281):h;
try{const _nv=nav;nav=function(){return swapLogo(_nv.apply(this,arguments))}}catch(e){}
try{const _b=bare;bare=function(){const a=[].slice.call(arguments);a[0]=swapLogo(a[0]);return _b.apply(this,a)}}catch(e){}
/* The calculator glyph: the tab bar (v203) already swaps IC.calc for a 4-key version; make that the glyph itself so the
   tools sheet, "Work it out", the Calc cards and any rewritten Calc screen all use it (shared helper, not markup). */
try{IC.calc=ic('<rect x="4.5" y="2.5" width="15" height="19" rx="3.5"/><path d="M8.5 7.2h7"/>'+[[8.9,12.2],[15.1,12.2],[8.9,17.2],[15.1,17.2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".7" fill="currentColor"/>`).join(""))}catch(e){}

/* ---------- 3. F13: thanks, then back where you were ----------
   fbDone is the one place every send ends (Firestore, a local queue or the form): wrap it. Keep the previous wrappers'
   side effects, then put the form back (so the sheet slides away showing what the user saw, not a second screen),
   close it and thank them. */
let thanksAt=0;
try{const _fbd=fbDone;fbDone=function(viaForm){
 const sh=document.querySelector("#scrim .sheet"),isFb=!!(sh&&sh.querySelector("#fbt,#fbgo")),kids=isFb?[].slice.call(sh.childNodes):null;
 let r;try{r=_fbd.apply(this,arguments)}catch(e){}
 try{if(isFb&&sh.isConnected){sh.replaceChildren.apply(sh,kids);try{document.activeElement&&document.activeElement.blur()}catch(e){}closeSheet()}
  if(Date.now()-thanksAt>1500){thanksAt=Date.now();toast172("Thanks for the feedback",{ms:2000});try{tapLight()}catch(e){}}}catch(e){}
 return r}}catch(e){}

/* ---------- 4. F20: launch moment ----------
   The native launch screen (app/.../LaunchScreen.storyboard) is the b95 icon, scaleAspectFill, on #0F1216: the icon
   is 360/2732 of the longer screen side, centred. The web splash is the same picture at the same size, so the hand-off
   is invisible; then the mark does one small move (the tile settles, the orange bar opens like a tolerance band and
   closes), and the whole thing fades into Home as soon as Home exists. Visual only: boot is not touched. */
function splash281(){try{
 const force=window.__splash281===1||/[?&]splash=1\b/.test(location.search);
 if(navigator.webdriver&&!force&&window.__splash281!==2)return;   /* 1 = test: show regardless; 2 = test: only get past the automation guard */
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 try{if(typeof reduced=="function"&&reduced())return}catch(e){}
 try{const n=performance.getEntriesByType("navigation")[0];if(!force&&n&&(n.type=="reload"||n.type=="back_forward"))return}catch(e){}
 if(/#import=/.test(location.hash))return;
 const native=!!(window.APP&&APP.native),standalone=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
 let first=false;try{first=typeof fresh176=="function"?!!fresh176():!(st.placed||st.welcomed||(+st.xp>0))}catch(e){}
 if(first&&!native&&!force)return;               /* web first visit: the plain-text first run stays as designed */
 try{if(!force&&sessionStorage.getItem("spl281"))return;sessionStorage.setItem("spl281","1")}catch(e){}   /* warm reloads */
 if(!native&&!standalone&&!force){try{const t=+localStorage.getItem("spl281t")||0;if(Date.now()-t<432e5)return;localStorage.setItem("spl281t",String(Date.now()))}catch(e){}}  /* browser tab: once per 12 h */
 const still=first;                               /* first run in the app: same picture, no motion */
 const el=document.createElement("div");el.id="spl281";el.setAttribute("aria-hidden","true");
 el.innerHTML='<div class="sm"><svg viewBox="0 0 1024 1024" focusable="false"><g clip-path="url(#tmc281)"><use href="#tmb281"/><g class="mn"><use href="#tmm281"/></g><use href="#tmp281"/><use href="#tmh281"/></g></svg></div>';
 document.body.appendChild(el);
 let gone=false;const end=()=>{if(gone)return;gone=true;el.classList.add("out");setTimeout(()=>el.remove(),260)};
 ["pointerdown","keydown","touchstart"].forEach(k=>addEventListener(k,end,{once:true,passive:true,capture:true}));
 requestAnimationFrame(()=>{const t0=performance.now();if(!still)el.classList.add("go");
  setTimeout(end,980);                            /* hard cap: fade done by ~1.2 s after the first frame */
  const ready=()=>typeof LS!="undefined"&&LS&&LS.length&&typeof view!="undefined"&&!!view;
  (function poll(){if(gone)return;const t=performance.now()-t0;if(t>=400&&ready())return end();requestAnimationFrame(poll)})()});
}catch(e){}}

/* ---------- CSS ---------- */
try{const s=document.createElement("style");s.id="css281";s.textContent=`
@media(max-width:959px){html.sa36 #scrim .sheet{box-shadow:0 120px 0 var(--s1),0 240px 0 var(--s1),0 360px 0 var(--s1),0 480px 0 var(--s1),0 600px 0 var(--s1)}}
#spl281{position:fixed;inset:0;z-index:2000000;background:#0F1216;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:1;transition:opacity .22s cubic-bezier(.3,.7,.3,1)}
#spl281.out{opacity:0}
#spl281 .sm{width:min(max(13.1772vw,13.1772vh),200px);aspect-ratio:1;border-radius:22.37%;overflow:hidden;transform:translateZ(0)}
#spl281 svg{display:block;width:100%;height:100%}
#spl281.go .sm{animation:spl281s .48s cubic-bezier(.2,.8,.2,1) both}
#spl281.go .mn{transform-box:fill-box;transform-origin:center;animation:spl281m .46s .04s cubic-bezier(.2,.8,.2,1) both}
@keyframes spl281s{0%{transform:scale(1)}40%{transform:scale(1.07)}100%{transform:scale(1)}}
@keyframes spl281m{0%{transform:scaleX(1)}40%{transform:scaleX(1.12)}100%{transform:scaleX(1)}}
`;document.head.appendChild(s)}catch(e){}
try{window.splash281=splash281}catch(e){}
splash281();
})();
