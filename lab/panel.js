/* lab/panel.js: the lab panel (b403). Edited in place, like phys/ and calc/; not a stacked layer.

   One module owns how the area around a lab picture is laid out and styled: the title row, Explain, sliders, pill
   rows, results (readouts), the "Numbers" drop-down and the lesson link under the lab.

   WHY IT WORKS THIS WAY. Every lab is built by one template (mountDemo, index.html) from three HTML helpers (slider,
   pickc, rof). The ids, class names and onclick text of that markup are used by about 25 layers (v268 fit, v293, v312,
   v351, v387 ...) and a dozen check tools, so this module does NOT replace the markup. It reads it, tags every part
   with a role (data-lp), and lays the parts out from settings. Nothing is recreated: inputs, value elements and pills
   keep their ids, classes and handlers, and the old look comes straight back when the module is off.

   WHERE TO CHANGE WHAT
     lab/looks.js   a look = a named set of settings (how sliders and results are arranged). One look is live.
     lab/setup.js   settings for one lab on top of the live look (pin a result, shorter names, one column ...).
     this file      the parts themselves: section 2 (settings and their defaults), 4 (how parts are found),
                    5 (how they are laid out), 7 (the CSS).

   ROLES (data-lp) the CSS and the tools can rely on
     .demo.lp[data-lp-look]            a lab box the module is laying out ([data-lp-fit=tight|pair|stack] and
                                       [data-lp-nums=fold]: the fit ladder's steps)
     (the key is data-lp-k, never data-k: v321's tab-return restore reads every [data-k] in the box as an input)
       [data-lp=head]                  title row (.kick: title .p6t, Explain chip .p6b)
       [data-lp=explain]               the explanation (.insight), open when the box has .p6o
       [data-lp=pic]                   the picture (.dsvg)
       [data-lp=play]                  Play / Reset / time (.ph-ctl)
       [data-lp=controls]              .sls ([data-lp-pair], [data-lp-stack]: fit ladder steps)
         [data-lp=slider][data-lp-k]     label.sl:  [data-lp=name] [data-lp=val] input[type=range]
                                         ([data-lp=val] > [data-lp=vu]: the value's unit, set smaller; data-lp-side=l|r:
                                         the left or right slider of a pair; input.lp-press: held by a finger)
                                         marks: data-lp-span (full row), data-lp-cut=rows|stack (a pair whose names
                                         did not fit: two full rows, or side by side with the value under the name),
                                         data-lp-wrap (two-line name), data-lp-tight (name set a hair tighter)
         [data-lp=choice][data-lp-k]     div.sl:    [data-lp=name] .chipsel > .pill
       [data-lp=results]               .ro
         [data-lp=stat][data-lp-k][data-kind=num|eq|text][data-tier=main|more|off]:  [data-lp=name] [data-lp=val]
         [data-lp=more]                the "Numbers" button; .demo.lp-open shows the tier=more stats
     .labnext.lp-lesson                the lesson link under a lab, as one row

   RULES THIS MODULE KEEPS (earlier decisions; tools/labpanel.py checks them)
     - A lab sits on one phone screen: the panel stays compact and the picture fit (capPic, v268's cap with the
       ladder's steps tried first) runs after every layout. The picture takes the card's full width when the card
       then still fits, and never grows past it.
     - A slider never moves under the finger: the track is the full row, the value never wraps (b293, b312).
     - 44 px touch height on sliders. The thumb's box stays 28 px (iOS drags a range only from its thumb, and the
       tap-on-track code and the fill maths assume 28 px), but only a pointer is drawn in it: a 4 x 20 px bar in the
       text colour that turns blue and 26 px tall while pressed, inside the same box (nothing moves). The input is
       wider than its row by --lp-xl/--lp-xr (12 px; 8 px on the inner side of a pair, so the touch zones of a pair
       never meet) and those ends are transparent, so the track sits flush with the name (Seth, 2026-12-25).
     - Three text sizes (Seth, 2026-12-25, "Sizes B"): 16 px slider values (the unit at 13 px, in data-lp=vu) and
       worded results, 13 px names, options and numbers, 12 px captions. Controls are 32 px tall, 44 px to touch.
     - Pill rows are one joined (segmented) control on the right of the row: the chosen segment filled blue, a
       divider between neighbours; a row too long for its line wraps, never cuts (Seth, 2026-12-25).
     - Play stays orange under the picture (b351). Labs stay on Inter with JetBrains Mono numbers (b388).
     - If anything here throws, the box falls back to the old panel. */
(function(){
"use strict";
var W=window,D=document;

/* ---------- 1. the public object ---------- */
var LP=W.LabPanel={
 version:1,
 looks:{},          /* name -> settings          (lab/looks.js) */
 labs:{},           /* demo id -> settings       (lab/setup.js) */
 release:{look:null,who:"none"},   /* who gets which look by default: who = "all" | "beta" (Tol Beta and owners) | "none" */
 errors:[]          /* what went wrong, newest last (tests read it) */
};

/* ---------- 2. settings: every option and its default ---------- */
var BASE={
 order:["play","controls","results"],  /* blocks under the picture, top to bottom */
 head:"plain",                  /* "plain": the lab's name as a title; "kick": the old small blue line with the flask */
 sliders:{
  cols:"auto",                  /* 1, 2 or "auto" */
  twoFrom:4,                    /* "auto": two columns from this many sliders (a pair whose names do not fit beside
                                   their values takes two full rows by itself) */
  tighten:4,                    /* a name that misses its half row by up to this many px is set a hair tighter
                                   (at most 0.35 px a letter) instead of costing the pair two rows; 0 = never */
  fill:true,                    /* the track is filled up to the thumb */
  units:"value",                /* "value": a unit already in the value is dropped from the name; "both": keep both */
  wide:[]                       /* slider keys that take the full row when the others sit two a row */
 },
 choices:{name:"auto"},         /* the name of a pill row: "show" (beside the pills when they fit on its line),
                                   "above" (always on its own line), "hide", or "auto": beside the pills when every
                                   row of the lab fits that way, else above on all of them (one left edge) */
 results:{
  style:"grid",                 /* "grid": name above value, no boxes; "rows": one per line; "tiles": the old boxes */
  place:"end",                  /* "end": one block (where `order` puts it); "split": worded results sit under the
                                   picture, the drop-down and the numbers close the panel (numbers one per line) */
  cols:2,                       /* columns of the grid: 1, 2 or 3 */
  across:1,                     /* place "split" only: numbers a row. 1 = one per line, name left, value right;
                                   2 = two a row, name above value (where every number is shown, as in a lesson) */
  numbers:"fold",               /* "fold": numbers sit behind the Numbers drop-down; "first": the first number stays
                                   up front; "auto": "fold" when the lab has a worded result, else "first";
                                   "show": everything up front */
  pin:[],                       /* result keys always up front */
  drop:[],                      /* result keys always behind the drop-down */
  hide:[],                      /* result keys not shown at all (the picture or another result already says it) */
  wideAt:17,                    /* a value this long (characters) takes the full row */
  names:{},                     /* result key -> shorter name (results have their own keys: a slider and a result
                                   can share one) */
  more:"Numbers",               /* the drop-down's word */
  count:false                   /* true: the word is followed by how many numbers it holds ("Numbers · 4") */
 },
 explain:{place:"under"},       /* "under": opens under the picture; "top": under the title (the old place) */
 fit:{mode:"auto",              /* the fit ladder (section 5). "auto": a lab that does not fit one phone screen
                                   gets tighter spacing, then paired sliders, then stacked pairs, but only when that
                                   makes it fit (decided at mount, never while a slider is held); "tight": tighter
                                   spacing always; "off": never */
  tokens:{"--lp-gap":"8px","--lp-grp":"8px","--lp-cell":"6px","--lp-head":"2px","--lp-statpad":"3px"},
  fold:true},                   /* last step, where every number is shown (results.numbers "show", as in lessons): if
                                   the lab still does not fit, its numbers go behind the Numbers button as they do
                                   on the Lab tab; false: never */
 pic:"fit",                     /* the picture (one svg with a viewBox; Lab tab and lessons): "fit" = as large as the
                                   card's width allows while the whole card still fits the screen; the fit ladder's
                                   steps run first and the picture shrinks only by what is still missing (never below
                                   FIT268.minScale or the smallest-label floor); "free" = always the card's full width,
                                   the card may scroll; a number = never taller than this many px (still shrinks to fit) */
 lesson:"row",                  /* the lesson link under a lab: "row" or "card" (the old card) */
 names:{},                      /* key -> shorter name for a slider or pill row (results: results.names) */
 kinds:{},                      /* key -> "num" | "eq" | "text", when the guess below is wrong for a result */
 extra:[],                      /* CSS selectors of blocks a lab adds itself (step buttons, a legend). They are kept
                                   where the lab put them either way; naming them here tells the audit they are known */
 tokens:{},                     /* CSS custom properties for this look or lab, e.g. {"--lp-gap":"10px"} */
 ctx:{}                         /* settings by place: lab, lesson, guide, tools, other */
};
LP.BASE=BASE;

function isObj(o){return o&&typeof o=="object"&&!Array.isArray(o)}
function merge(a,b){var o={},k;for(k in a)o[k]=isObj(a[k])?merge(a[k],{}):Array.isArray(a[k])?a[k].slice():a[k];
 for(k in (b||{})){if(isObj(b[k])&&isObj(o[k]))o[k]=merge(o[k],b[k]);else o[k]=isObj(b[k])?merge(b[k],{}):Array.isArray(b[k])?b[k].slice():b[k]}return o}

/* something to tell the tools (tools/labpanel.py reads LP.errors): a wrong setting, a layout that threw */
function note(id,msg){var E=LP.errors,l=E[E.length-1];if(l&&l.id==(id||"")&&l.err==msg)return;E.push({id:id||"",err:msg});if(E.length>40)E.shift()}
/* settings of the wrong type never throw: the default is used and the mistake is noted */
var OBJS=["sliders","choices","results","explain","fit","names","kinds","tokens","ctx"],LISTS=[["sliders","wide"],["results","pin"],["results","drop"],["results","hide"]];
function listOf(v,id,k){if(Array.isArray(v))return v;if(typeof v=="string")return [v];if(v!=null)note(id,"setting \""+k+"\" must be a list; ignored");return []}
function tidy(c,id){
 OBJS.forEach(function(k){if(!isObj(c[k])){note(id,"setting \""+k+"\" must be an object; the default is used");c[k]=merge(BASE[k],{})}});
 if(!isObj(c.results.names)){note(id,"setting \"results.names\" must be an object; ignored");c.results.names={}}
 if(!isObj(c.fit.tokens)){note(id,"setting \"fit.tokens\" must be an object; ignored");c.fit.tokens={}}
 LISTS.forEach(function(a){c[a[0]][a[1]]=listOf(c[a[0]][a[1]],id,a.join("."))});
 c.extra=listOf(c.extra,id,"extra");
 if(!Array.isArray(c.order)){note(id,"setting \"order\" must be a list; the default is used");c.order=BASE.order.slice()}
 if(c.pic!="fit"&&c.pic!="free"&&!(typeof c.pic=="number"&&c.pic>=60)){note(id,"setting \"pic\" must be \"fit\", \"free\" or a height of at least 60 px; \"fit\" is used");c.pic="fit"}
 return c}

/* add or change a look; lab/looks.js calls this */
LP.define=function(name,settings){LP.looks[name]=settings||{};return LP};
/* per-lab settings; lab/setup.js calls this. Keys are demo ids (the .demo box's data-id). */
/* window.LABUI_NOSETUP (tools only): ignore lab/setup.js, to see what a look does by itself */
LP.setup=function(map){if(window.LABUI_NOSETUP)return LP;for(var k in map)LP.labs[k]=merge(LP.labs[k]||{},map[k]);return LP};

/* ---------- 3. which look is live ---------- */
var LSKEY="tol_labui",NUMKEY="tol_lpnum";
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function owner(){try{return typeof own297=="function"&&!!own297()}catch(e){return false}}
LP.liveLook=function(){
 var f=W.LABUI_FORCE;                       /* tests: window.LABUI_FORCE = "<look>" or "old", set before load */
 if(f==null||f==="")f=(W.TOL_BETA||owner())?ls(LSKEY):null;   /* this device: LabPanel.use("<look>" | "old" | null). Only Tol
                                               Beta and owners: a choice an owner left on a shared device is not anyone else's */
 if(f==="old")return null;
 if(f&&LP.looks[f])return f;
 var r=LP.release||{};if(!r.look||!LP.looks[r.look])return null;
 if(r.who=="all")return r.look;
 if(r.who=="beta"&&(W.TOL_BETA||owner()))return r.look;
 return null};
/* switch look on this device and re-lay every mounted lab: LabPanel.use("a"), .use("old"), .use(null) = default */
LP.use=function(name){try{if(name==null)localStorage.removeItem(LSKEY);else localStorage.setItem(LSKEY,name)}catch(e){}
 LP.all();return LP.liveLook()};
LP.all=function(){D.querySelectorAll(".demo").forEach(function(b){LP.apply(b)});lesson()};

function ctxOf(box){return box.closest("#labd")?"lab":box.closest(".lesson")?"lesson":box.closest(".gcard,.gdemo")?"guide":box.closest("#tdemo")?"tools":"other"}
/* the settings for one lab: defaults <- look <- look's place settings <- the lab's own <- the lab's place settings */
LP.cfg=function(id,ctx,lookName){
 var name=lookName||LP.liveLook(),look=LP.looks[name]||{},lab=LP.labs[id]||{};
 var c=merge(BASE,look);if(look.ctx&&look.ctx[ctx])c=merge(c,look.ctx[ctx]);
 c=merge(c,lab);if(lab.ctx&&lab.ctx[ctx])c=merge(c,lab.ctx[ctx]);
 c._look=name;c._ctx=ctx;return tidy(c,id)};

/* ---------- 4. find the parts (roles) ---------- */
function role(e,r){if(e)e.setAttribute("data-lp",r);return e}
function kid(e,sel){for(var c=e.firstElementChild;c;c=c.nextElementSibling)if(c.matches(sel))return c;return null}
/* is this row shown? shownFast reads only what the row says itself (used on every redraw). shown also asks the computed
   style, because some labs hide a row by mode with a style rule of their own (phys/ HS); it is used when the controls
   are laid out (mount, a pill tap, a slider let go), never per frame. */
function shownFast(e){return !!e&&!e.hidden&&e.style.display!="none"&&!e.classList.contains("t351")}
function shown(e){if(!shownFast(e))return false;try{return getComputedStyle(e).display!="none"}catch(x){return true}}
var NOPART={INPUT:1,STYLE:1,SCRIPT:1,TEMPLATE:1};
function key(e,k){e.setAttribute("data-lp-k",k);return k}
function parts(box){
 var P={box:box,head:kid(box,".kick"),explain:kid(box,".insight"),pic:kid(box,".dsvg"),play:kid(box,".ph-ctl"),
  ctl:kid(box,".sls"),res:kid(box,".ro"),sliders:[],choices:[],stats:[],misc:[]},c,p=box.dataset.p||"",k;
 role(P.head,"head");role(P.explain,"explain");role(P.pic,"pic");role(P.play,"play");role(P.ctl,"controls");role(P.res,"results");
 if(P.ctl)for(c=P.ctl.firstElementChild;c;c=c.nextElementSibling){
  var rng=c.matches(".sl")&&kid(c,"input[type=range]"),ch=c.matches(".sl")&&kid(c,".chipsel");
  if(rng){role(c,"slider");k=key(c,rng.dataset.k||"");P.sliders.push({k:k,el:c,name:role(kid(c,"span"),"name"),val:role(kid(c,"b"),"val"),input:rng})}
  else if(ch){var hid=kid(c,"input[type=hidden]");role(c,"choice");k=key(c,hid&&hid.dataset.k||"");
   P.choices.push({k:k,el:c,name:role(kid(c,"span"),"name"),pills:ch})}
  else if(c.matches(".ph-ctl")){P.play=P.play||role(c,"play")}
  else if(!NOPART[c.tagName]){P.misc.push(c)}}
 if(P.res)for(c=P.res.firstElementChild;c;c=c.nextElementSibling){
  if(c.getAttribute("data-lp")=="more"){P.more=c;continue}
  var n=kid(c,"small"),v=kid(c,"b");
  if(n&&v){role(c,"stat");k=key(c,v.id&&v.id.indexOf(p+"o_")==0?v.id.slice(p.length+2):"");
   P.stats.push({k:k,el:c,name:role(n,"name"),val:role(v,"val")})}
  else if(!NOPART[c.tagName])P.misc.push(c)}
 /* a block of the box the module does not know: kept, placed after the known ones (role "extra") */
 for(c=box.firstElementChild;c;c=c.nextElementSibling){var r=c.getAttribute("data-lp");
  if((!r||r=="extra")&&c.tagName!="BUTTON"&&!NOPART[c.tagName]){role(c,"extra");P.misc.push(c)}}
 return P}

/* what kind of value a result holds: a number, a worked line with "=", or words */
var UNITWORD=/^(bits?|bytes?|turns?|steps?|teeth|tooth|samples?|cycles?|items?|calls?|years?|days?|hours?|units?|rows?|terms?|points?|times|mole?s?|radians?|degrees?|counts?|loops?|nodes?|layers?|epochs?)$/i;
function kindOf(t){t=String(t||"").trim();if(!t||t=="—")return "num";
 if(!/\d/.test(t))return "text";
 var words=t.match(/[A-Za-zÀ-ɏ]{4,}/g)||[],real=words.filter(function(w){return !UNITWORD.test(w)});
 if(/=/.test(t))return real.length>1?"text":"eq";
 return real.length?"text":"num"}
LP.kindOf=kindOf;

/* ---------- 5. lay the parts out ---------- */
function unitOf(v){var m=/^[\s−\-+±≈~<>≤≥]*[\d.,\s×x^eE−\-+]*\s*(.*)$/.exec(String(v||""));return (m?m[1]:"").replace(/\s+/g,"").toLowerCase()}
function nameOf(o){return o.name?(o.name.getAttribute("data-lp-was")||o.name.textContent||"").trim():""}
/* A name the module changes keeps its original markup (e._lpH: a name may hold <sub>) and, as plain text for the tools,
   data-lp-was. A shorter name from the settings may use <sub> and <sup>; anything else in it is shown as text. */
function keep(e){if(e._lpH==null)e._lpH=e.innerHTML}
function back(e){if(e._lpH!=null){e.innerHTML=e._lpH;e._lpH=null}e.removeAttribute("data-lp-was");e._lpWant=null}
function setName(o,map){var e=o.name;if(!e)return;
 var want=map&&map[o.k];
 if(want!=null){want=String(want);if(e._lpWant===want)return;
  if(e._lpH!=null)e.innerHTML=e._lpH;keep(e);e.setAttribute("data-lp-was",e.textContent);
  if(/<su[bp]>/.test(want)&&!/<(?!\/?su[bp]>)/.test(want))e.innerHTML=want;else e.textContent=want;
  e._lpWant=want;return}
 if(e._lpWant!=null)back(e)}
/* "Power P (kW)" beside the value "15 kW": the unit is wrapped so the look can drop it from the name. The unit is the
   end of the name's last piece of text (the name may hold <sub> before it). */
function markUnit(o){var e=o.name;if(!e||e._lpWant!=null||e.querySelector("[data-lp=unit]"))return;
 var t=e.lastChild;if(!t||t.nodeType!=3)return;
 var m=/^([\s\S]*?)\s*\(([^()]{1,14})\)\s*$/.exec(t.nodeValue||"");if(!m||(!m[1].trim()&&e.childNodes.length<2))return;
 var u=m[2].replace(/\s+/g,"").toLowerCase();
 if(!u||u!=unitOf(o.val&&o.val.textContent))return;
 keep(e);t.nodeValue=m[1];var s=D.createElement("span");s.setAttribute("data-lp","unit");s.textContent=" ("+m[2]+")";e.appendChild(s)}
function fill(inp){var a=+inp.min||0,b=inp.max===""?100:+inp.max,v=+inp.value;var f=b>a?(v-a)/(b-a):0;
 inp.style.setProperty("--lp-f",(f<0?0:f>1?1:f).toFixed(4))}
/* "600 N": the number stays at the value's size and the unit is set at the name's (span data-lp=vu), so a 16 px value
   does not cost a slider pair its row. Only a value that is plain text: a number (sign, digits, an optional "× 10ⁿ"),
   then a unit with no digit in it. The space goes with the unit (a 16 px space read as a gap), and the text reads "600 N" as before (textContent,
   screen readers, v403's minus pass, which walks the text nodes). The lab writes its values as plain text on every
   redraw; an observer (one per box) splits them again before the next paint. */
var NUM="\\s*[−\\-+±≈~<>≤≥]*\\s*[\\d.,]*\\d(?:\\s*[×x·]\\s*10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?",
 VU=new RegExp("^("+NUM+")(\\s*)([^\\s\\d][^\\d]{0,13})$"),VN=new RegExp("^"+NUM+"\\s*$");
function isVu(n){return !!n&&n.nodeType==1&&n.getAttribute("data-lp")=="vu"}
function splitVal(b){if(!b)return;var n=b.childNodes,u=n.length==2&&isVu(n[1]);
 if(!n.length||n[0].nodeType!=3||(n.length>1&&!u))return;   /* markup of its own (a <sub>, say): left as it is */
 var m=VU.exec(n[0].nodeValue||"");if(!m){if(u&&!VN.test(n[0].nodeValue||""))unsplit(b);return}
 if(u)b.removeChild(n[1]);   /* the whole value was written into the number's text node: split it again */
 n[0].nodeValue=m[1];var s=D.createElement("span");s.setAttribute("data-lp","vu");s.textContent=m[2]+m[3];b.appendChild(s)}
function unsplit(b){if(b&&b.querySelector("[data-lp=vu]"))b.textContent=b.textContent}
function watchVals(box,P){if(box._lpMO)box._lpMO.disconnect();if(!W.MutationObserver)return;
 var mo=box._lpMO=new MutationObserver(function(rs){var seen=[];rs.forEach(function(r){var t=r.target,b=t.nodeType==1?t:t.parentNode;
   b=b&&(b.getAttribute("data-lp")=="val"?b:b.parentNode);if(b&&b.getAttribute&&b.getAttribute("data-lp")=="val"&&seen.indexOf(b)<0)seen.push(b)});
  seen.forEach(splitVal)});
 P.sliders.forEach(function(s){if(s.val){splitVal(s.val);mo.observe(s.val,{childList:true,characterData:true,subtree:true})}})}

/* is this one-line text cut short (shown with "...")? The browser cuts a text that is too wide by any amount (0.2 px was
   seen), and scrollWidth and clientWidth are whole numbers, so both the whole-number test and the exact widths are
   used; over() is by how much. */
function over(e){try{var r=D.createRange();r.selectNodeContents(e);return r.getBoundingClientRect().width-e.getBoundingClientRect().width}catch(x){return 0}}
function isCut(e){if(!e||!e.clientWidth)return false;return e.scrollWidth>e.clientWidth||over(e)>.02}
LP.isCut=isCut;
function unmark(P){P.sliders.forEach(function(s){s.el.removeAttribute("data-lp-cut");s.el.removeAttribute("data-lp-wrap");
 if(s.name&&s.name.hasAttribute("data-lp-tight")){s.name.style.removeProperty("letter-spacing");s.name.removeAttribute("data-lp-tight");s.name._lpLs=null}})}
function layControls(P,c){if(!P.ctl)return;
 var vis=P.sliders.filter(function(s){return shown(s.el)}),n=vis.length;
 var cols=c.sliders.cols=="auto"?(n>=c.sliders.twoFrom||P.ctl.hasAttribute("data-lp-pair")?2:1):(+c.sliders.cols||1);if(n<2)cols=1;
 P.ctl.style.setProperty("--lp-cols",cols);P.ctl.setAttribute("data-lp-cols",cols);
 P.sliders.forEach(function(s){s.el.removeAttribute("data-lp-span");s.el.removeAttribute("data-lp-side")});
 if(cols==2){var w=c.sliders.wide,wait=null,pairs=[],redo=[],span=function(s){s.el.setAttribute("data-lp-span","")},
   stack=P.ctl.hasAttribute("data-lp-stack"),loose=function(s){var e=s.name;if(e&&e.hasAttribute("data-lp-tight")){e.style.removeProperty("letter-spacing");e.removeAttribute("data-lp-tight");e._lpLs=null}},
   mark=function(p,m){p.forEach(function(s){s.el.setAttribute("data-lp-cut",m);loose(s);if(m=="rows")span(s);else s.el.removeAttribute("data-lp-span")})};
  /* sliders pair up in order; one left without a partner (before a wide one, or at the end) takes the full row */
  vis.forEach(function(s){if(w.indexOf(s.k)>=0){if(wait){span(wait);wait=null}span(s)}else if(wait){pairs.push([wait,s]);wait=null}else wait=s});
  if(wait)span(wait);
  /* a name that misses its half row by a hair is set a hair tighter (measured again each time, so a name tightened
     when the value was shorter is tightened further, up to the same limits) */
  var T=+c.sliders.tighten||0,tight=function(s){var e=s.name;if(!T||!e||!isCut(e))return;
   var cur=0;try{cur=parseFloat(getComputedStyle(e).letterSpacing)||0}catch(x){}   /* the app's own spacing, or ours */
   if(e._lpLs==null)e._lpLs=cur;var len=(e.innerText||e.textContent||"").length,ov=over(e);
   if(len<4||ov<=0)return;var want=cur-ov/(len-1)-.03,added=e._lpLs-want;
   if(ov+(e._lpLs-cur)*(len-1)<=T&&added<=.35){e.style.letterSpacing=want.toFixed(3)+"px";e.setAttribute("data-lp-tight","")}};
  var cutName=function(s){if(!s.name)return false;tight(s);return isCut(s.name)};
  /* a pair in which a name does not fit beside its value (measured with the values as they stand): two full rows, or,
     on the fit ladder's last step, side by side with the value under the name. The other pairs keep their places, and
     a pair keeps what it was given (data-lp-cut), so the controls never shrink back after a drag. */
  pairs.forEach(function(p){var m=p[0].el.getAttribute("data-lp-cut")||p[1].el.getAttribute("data-lp-cut");
   if(m==null&&(cutName(p[0])||cutName(p[1])))m=stack?"stack":"rows";
   if(m!=null){mark(p,m);if(m=="stack")redo.push(p)}});
  redo.forEach(function(p){if(isCut(p[0].name)||isCut(p[1].name)||isCut(p[0].val)||isCut(p[1].val))mark(p,"rows")});   /* too long even for that (a name, or a value under its name) */
  /* the two sliders of a pair that sit side by side: their inputs reach less far into the gap between them */
  pairs.forEach(function(p){if(p[0].el.getAttribute("data-lp-cut")!="rows"){p[0].el.setAttribute("data-lp-side","l");p[1].el.setAttribute("data-lp-side","r")}})}
 /* a name that is cut even on a full row gets two lines, and keeps them (the row's height never changes in a drag) */
 vis.forEach(function(s){if(s.name&&!s.el.hasAttribute("data-lp-wrap")&&(cols==1||s.el.hasAttribute("data-lp-span"))&&isCut(s.name))s.el.setAttribute("data-lp-wrap","")});
 P.ctl._lpF=P.sliders.filter(function(s){return shownFast(s.el)}).length;
 /* a pill row whose joined control does not fit on one line of the row: separate options that wrap (data-lp-seg=wrap),
    since a joined control broken over two lines does not show where one option ends. Measured joined. */
 P.choices.forEach(function(s){s.el.removeAttribute("data-lp-seg");if(!shown(s.el)||!s.pills)return;
  var ps=s.pills.querySelectorAll(".pill");if(ps.length>1&&ps[ps.length-1].offsetTop>ps[0].offsetTop+2)s.el.setAttribute("data-lp-seg","wrap")});
 if(c.choices.name=="auto"){P.box.setAttribute("data-lp-cn","show");   /* measured as "show": does any row's pills drop below its name? */
  if(P.choices.some(function(s){var g=kid(s.el,".chipsel"),m=s.name;return shown(s.el)&&g&&m&&m.offsetHeight&&g.offsetTop>=m.offsetTop+m.offsetHeight-2}))
   P.box.setAttribute("data-lp-cn","above")}}
function layResults(P,c){if(!P.res)return;var R=c.results,first=true,more=0,main=0,mode=P.box.getAttribute("data-lp-nums")=="fold"?"auto":R.numbers;
 /* a result that has once held words keeps its place up front: it never drops back behind the drop-down */
 P.stats.forEach(function(s){s.kind=c.kinds[s.k]||(s.el.hasAttribute("data-lp-words")?"text":kindOf(s.val?s.val.textContent:""));
  if(s.kind=="text")s.el.setAttribute("data-lp-words","")});
 if(mode=="auto")mode=P.stats.some(function(s){return s.kind=="text"})||R.pin.length?"fold":"first";
 P.stats.forEach(function(s){var t=s.val?s.val.textContent:"",kind=s.kind,tier;
  if(R.hide.indexOf(s.k)>=0)tier="off";
  else if(R.pin.indexOf(s.k)>=0)tier="main";else if(R.drop.indexOf(s.k)>=0)tier="more";
  else if(kind=="text"||mode=="show")tier="main";
  else if(mode=="first"&&first){tier="main";first=false}
  else tier="more";
  if(R.style=="tiles")tier="main";
  s.el.setAttribute("data-kind",kind);s.el.setAttribute("data-tier",tier);
  s.at=(kind=="text"||R.pin.indexOf(s.k)>=0)?"top":"end";s.el.setAttribute("data-lp-at",s.at);s.el.removeAttribute("data-lp-first");
  if(String(t).trim().length>=R.wideAt||R.cols==1)s.el.setAttribute("data-lp-wide","");else s.el.removeAttribute("data-lp-wide");
  s.tier=tier;if(tier=="more")more++;else if(tier!="off")main++});
 if(more==1&&!R.drop.length){P.stats.forEach(function(s){if(s.tier=="more"){s.el.setAttribute("data-tier","main");s.tier="main"}});more=0;main++}   /* one number is not worth a drop-down */
 var seen={};P.stats.forEach(function(s){var g=s.at+s.tier;if(!seen[g]){seen[g]=1;s.el.setAttribute("data-lp-first","")}});
 P.res.style.setProperty("--lp-scols",R.cols);
 var b=P.more;
 if(more&&!b){b=D.createElement("button");b.type="button";b.className="lp-more";role(b,"more");
  var ic="";try{ic=IC.chevD}catch(e){}
  b.innerHTML="<span></span>"+ic;P.res.appendChild(b);P.more=b;
  if(!P.res.id){P.res.id="lpr"+(P.box.dataset.p||"");P.res._lpId=1}b.setAttribute("aria-controls",P.res.id)}
 if(b){b.hidden=!more;b.firstChild.textContent=R.more+(R.count&&more>1?" · "+more:"");
  b.setAttribute("aria-expanded",P.box.classList.contains("lp-open")?"true":"false")}
 P.res.setAttribute("data-lp-main",main);P.res.setAttribute("data-lp-fold",more)}

function build(box,c){
 var P=parts(box),o=c.order,i,k,used={};
 box._lp={cfg:c,parts:P};       /* set before anything is changed, so a failure further down can be undone (strip) */
 /* names, units, fills */
 P.sliders.forEach(function(s){setName(s,c.names);markUnit(s);fill(s.input)});
 watchVals(box,P);
 P.choices.forEach(function(s){setName(s,c.names)});
 P.stats.forEach(function(s){setName(s,c.results.names)});
 /* block order under the picture */
 var blk={play:P.play,controls:P.ctl,results:P.res};
 for(i=0;i<o.length;i++){if(!blk.hasOwnProperty(o[i])){note(box.dataset.id,"order names a block that does not exist: "+o[i]);continue}
  used[o[i]]=1;if(blk[o[i]])blk[o[i]].style.order=20+10*i}
 for(k in blk)if(!used[k]&&blk[k])blk[k].style.order=59;   /* a block left out of `order` still sits under the picture */
 i=o.indexOf("controls");box.style.setProperty("--lp-top",i<0?14:15+10*i);   /* split results: the words sit right above the controls */
 P.misc.forEach(function(m){if(m.parentNode==box)m.style.order=60});
 /* the box's switches (the CSS in section 7 reads these) */
 box.setAttribute("data-lp-look",c._look);box.setAttribute("data-lp-ctx",c._ctx);
 box.setAttribute("data-lp-head",c.head);box.setAttribute("data-lp-ex",c.explain.place);
 box.setAttribute("data-lp-units",c.sliders.units);box.setAttribute("data-lp-fill",c.sliders.fill?"1":"0");
 box.setAttribute("data-lp-st",c.results.style);box.setAttribute("data-lp-cn",c.choices.name=="auto"?"show":c.choices.name);
 box.setAttribute("data-lp-rp",c.results.style=="tiles"?"end":c.results.place);box.setAttribute("data-lp-ac",c.results.across==2?2:1);
 if(box._lpTok)box._lpTok.forEach(function(k){box.style.removeProperty(k)});
 box._lpTok=Object.keys(c.tokens||{});box._lpTok.forEach(function(k){box.style.setProperty(k,c.tokens[k])});
 if(P.ctl&&P.ctl.classList.contains("p6g")){P.ctl.classList.remove("p6g");P.ctl._lpG=1}   /* v268's two-column rules step aside */
 box.classList.toggle("lp-open",c.results.numbers!="show"&&ls(NUMKEY)=="1");
 /* the fit ladder starts from the normal layout every time */
 box.removeAttribute("data-lp-fit");box.removeAttribute("data-lp-nums");
 if(P.ctl&&(P.ctl.hasAttribute("data-lp-stack")||P.ctl.hasAttribute("data-lp-pair"))){P.ctl.removeAttribute("data-lp-stack");P.ctl.removeAttribute("data-lp-pair");unmark(P)}
 box.classList.add("lp");   /* before anything is measured: layControls reads widths, and they must be this module's */
 layControls(P,c);layResults(P,c);return P}

/* the Numbers drop-down was opened: bring its last row above the tab bar (the picture keeps its size; the page moves,
   and never so far that the button itself leaves the screen) */
function reveal(box,btn){try{var r=box.getBoundingClientRect(),vb=typeof visBot268=="function"?visBot268():innerHeight;
 var need=r.bottom-vb+8,room=btn.getBoundingClientRect().top-72;if(need<=0||room<=0)return;
 var calm=false;try{calm=matchMedia("(prefers-reduced-motion:reduce)").matches}catch(e){}
 W.scrollBy({top:Math.min(need,room),behavior:calm?"auto":"smooth"})}catch(e){}}
/* While a finger is on a slider nothing between the picture and the sliders may change height, or the track would
   slide out from under the finger (v312 holds the picture and the slider list; these parts are this module's).
   Worded results and an open explanation keep their height until the finger lifts; text that outgrows it waits. */
var HELD=[],PRESS=null;
function hold(box,inp){letGo();if(!box||!box._lp)return;
 if(inp){inp.classList.add("lp-press");PRESS=inp}   /* the pointer turns blue (iOS does not always match :active) */var P=box._lp.parts,els=[];
 P.stats.forEach(function(s){if(s.at=="top"&&s.el.getClientRects().length)els.push(s.el)});
 if(P.explain&&P.explain.getClientRects().length)els.push(P.explain);
 els.map(function(e){return [e,e.getBoundingClientRect().height]}).forEach(function(a){
  a[0].style.setProperty("--lp-hold",a[1].toFixed(2)+"px");a[0].setAttribute("data-lp-hold","");HELD.push(a[0])})}
function letGo(){if(PRESS){try{PRESS.classList.remove("lp-press");if(PRESS.getAttribute("class")==="")PRESS.removeAttribute("class")}catch(x){}PRESS=null}
 while(HELD.length){var e=HELD.pop();try{e.removeAttribute("data-lp-hold");e.style.removeProperty("--lp-hold")}catch(x){}}}
function refit(box){try{if(typeof fitBox268=="function")fitBox268(box)}catch(e){}}
/* THE PICTURE (fitBox268 calls this for a box the module lays out). The same cap as v268 (max-height --fit268, aspect
   kept, the same floor and the same 6 px of air), with three differences: the card is measured where it will rest
   (a lesson card still sliding in sat 8 px low, and its picture came out 8 px short), the lab's `pic` setting is
   applied, and big() lets the fit ladder ask how the card stands with the picture at full width. */
function svgOf(box){var P=box._lp&&box._lp.parts,d=P&&P.pic,sv=d&&kid(d,"svg");
 if(!sv||!D.body.classList.contains("fit268")||box.querySelectorAll(".dsvg>svg").length>1||!box.closest("#labd,.lesson"))return null;
 return /^none/.test(sv.getAttribute("preserveAspectRatio")||"")?null:sv}
function big(box,c){box.style.removeProperty("--fit268");var sv=svgOf(box);
 if(sv&&typeof c.pic=="number"&&sv.getBoundingClientRect().height>c.pic)box.style.setProperty("--fit268",c.pic+"px")}
function capPic(box,c){big(box,c);var sv=svgOf(box);if(!sv||c.pic=="free")return;
 var sr=sv.getBoundingClientRect(),nat=sr.height;if(nat<60)return;
 var vb=typeof visBot268=="function"?visBot268():W.innerHeight,over=tall(box,vb)+6;if(over<=1)return;
 var fs=99,v=sv.viewBox&&sv.viewBox.baseVal,sc=v&&v.width?sr.width/v.width:1,F=typeof FIT268=="object"&&FIT268?FIT268:{minScale:.8,minPx:10.5};
 [].slice.call(sv.querySelectorAll("text"),0,60).forEach(function(t){var f=parseFloat(getComputedStyle(t).fontSize);if(f&&(t.textContent||"").trim())fs=Math.min(fs,f)});
 var eff=fs==99?12:fs*sc,floor=nat*Math.max(F.minScale,Math.min(1,F.minPx/eff));
 box.style.setProperty("--fit268",Math.round(Math.max(floor,nat-over))+"px")}
/* how far the box runs past the visible bottom of the screen, with the page at its top. A screen or card that is
   still sliding in (.screen rises 8 px over 0.28 s) is measured where it will come to rest: the vertical shift of
   every moved ancestor is taken off. */
function shift(el){var y=0,e=el,t;try{for(;e&&e!=D.documentElement;e=e.parentElement){t=getComputedStyle(e).transform;
  if(t&&t!="none")y+=new DOMMatrixReadOnly(t).m42||0}}catch(x){}return y}
function tall(box,vb){try{return box.getBoundingClientRect().bottom-shift(box)+(W.scrollY||0)-vb}catch(e){return 0}}
function tok(box,map,on){Object.keys(map||{}).forEach(function(k){if(on){box.style.setProperty(k,map[k]);if(box._lpTok.indexOf(k)<0)box._lpTok.push(k)}else box.style.removeProperty(k)})}
/* THE FIT LADDER. Normal layout first. If the lab does not fit one screen: (1) tighter spacing (fit.tokens); (2) two
   or three sliders that sat one per row pair up; (3) slider pairs that took two full rows go side by side with the
   value under the name; (4) where every number is shown (a lesson), the numbers go behind the Numbers button, and
   steps 1 to 3 are tried again from the normal spacing. A step is kept only if the lab then fits; if nothing makes it
   fit, the normal layout stays. Measured with the Numbers drop-down shut: opening it never changes the picture or the
   spacing, the numbers just extend the card. Runs at mount and when the look changes, never from a redraw. */
/* Each step is judged with the picture at full width (big): the steps make room before the picture gives any up, since
   the numbers now fold the panel is short enough that most capped pictures get their full size back. If no step
   fits, the step that leaves least to take off the picture is kept (a later one only for more than 1 px) and the
   picture shrinks by what is still missing (capPic). */
function rungs(box,c,vb){var P=box._lp.parts,m=c.fit.mode,T=c.fit.tokens,ctl=P.ctl,   /* true: the lab fits (or the mode says stop) */
  relay=function(){unmark(P);layControls(P,c)},seen=[],
  at=function(s){big(box,c);var o=tall(box,vb);seen.push([s,o]);return o<=.5},
  done=function(s){if(s!="tight")box.setAttribute("data-lp-fit",s);capPic(box,c);return true};
 /* from the normal layout (a call after the numbers were folded follows one that may have kept a step) */
 if(ctl&&(ctl.hasAttribute("data-lp-pair")||ctl.hasAttribute("data-lp-stack"))){ctl.removeAttribute("data-lp-pair");ctl.removeAttribute("data-lp-stack");relay()}
 tok(box,T,0);tok(box,c.tokens,1);box.removeAttribute("data-lp-fit");
 if(m!="tight"&&at("none")){capPic(box,c);return true}
 tok(box,T,1);box.setAttribute("data-lp-fit","tight");
 if(m=="tight"||at("tight"))return done("tight");
 var pair=!!ctl&&c.sliders.cols=="auto"&&ctl.getAttribute("data-lp-cols")=="1"&&P.sliders.filter(function(s){return shown(s.el)}).length>1;
 if(pair){ctl.setAttribute("data-lp-pair","");relay();if(at("pair"))return done("pair")}
 var st=!!ctl&&P.sliders.some(function(s){return s.el.getAttribute("data-lp-cut")=="rows"});
 if(st){ctl.setAttribute("data-lp-stack","");relay();if(at("stack"))return done("stack")}
 var best=seen[0];seen.forEach(function(s){if(s[1]<best[1]-1)best=s});var b=best[0];
 if(b!=seen[seen.length-1][0]){
  if(b!="stack"&&b!="pair"&&(pair||st)){ctl.removeAttribute("data-lp-pair");ctl.removeAttribute("data-lp-stack");relay()}
  else if(b=="pair"&&st){ctl.removeAttribute("data-lp-stack");relay()}
  if(b=="none"){tok(box,T,0);tok(box,c.tokens,1);box.removeAttribute("data-lp-fit")}}
 if(b=="pair"||b=="stack")box.setAttribute("data-lp-fit",b);
 capPic(box,c);return tall(box,vb)<=.5}
function fitStep(box,c){var P=box._lp.parts,F=c.fit,open=box.classList.contains("lp-open"),y=W.scrollY;
 if(open)box.classList.remove("lp-open");
 try{if(F.mode=="off"||!box.closest("#labd,.lesson")){refit(box);return}
  var vb=typeof visBot268=="function"?visBot268():W.innerHeight;
  if(rungs(box,c,vb))return;
  if(F.fold&&c.results.numbers=="show"&&P.res){
   box.setAttribute("data-lp-nums","fold");layResults(P,c);
   if(+P.res.getAttribute("data-lp-fold")>0&&rungs(box,c,vb)){open=ls(NUMKEY)=="1";return}
   box.removeAttribute("data-lp-nums");layResults(P,c);rungs(box,c,vb)}   /* numbers shown again, at the best step */
 }finally{if(open)box.classList.add("lp-open");
  if(P.more)P.more.setAttribute("aria-expanded",open?"true":"false");
  if(W.scrollY!==y)W.scrollTo(0,y)}}   /* with the numbers shut the page was shorter and the browser moved it */
/* lay the controls and results out again after a slider was let go or a pill tapped. If that made the panel taller
   (a name took two lines, a pair went to two rows, a result moved up as words), v268 fits the picture again. */
function relay(box){var P=box._lp.parts,c=box._lp.cfg,h=box.offsetHeight;layControls(P,c);layResults(P,c);
 if(box.offsetHeight>h+1)refit(box)}
function fail(box,e){note(box&&box.dataset?box.dataset.id:"",String(e&&e.stack||e));
 try{strip(box)}catch(x){}}

/* measured too early? A box laid out with no width (not on screen yet) or before the web fonts were in is laid out
   again, from nothing, once that is over. */
var RO=null;
function fontsIn(){try{return !D.fonts||(D.fonts.check('600 13px Inter')&&D.fonts.check('700 13px "JetBrains Mono"'))}catch(e){return true}}
function fresh(box){if(!box||!box.isConnected)return;if(box._lp)unmark(box._lp.parts);LP.apply(box)}
function later(box){try{if(!W.ResizeObserver)return;
 if(!RO)RO=new ResizeObserver(function(es){es.forEach(function(en){if(en.contentRect.width>0){RO.unobserve(en.target);fresh(en.target)}})});
 RO.observe(box)}catch(e){}}

/* lay out one mounted lab box (safe to call again at any time) */
LP.apply=function(box){if(!box||!box.classList||!box.classList.contains("demo"))return;
 var look=LP.liveLook();
 if(!look){if(box.classList.contains("lp"))strip(box);return}
 try{var c=LP.cfg(box.dataset.id,ctxOf(box),look);build(box,c);fitStep(box,c);box._lpFont=fontsIn();if(!box.clientWidth)later(box)}catch(e){fail(box,e)}};

/* after a redraw (demoU; a Play lab calls it every frame): fills follow the values, and the columns follow rows a lab
   shows or hides by mode. No layout is read here, and nothing is re-paired while a finger is on a slider. */
LP.refresh=function(box){var L=box&&box._lp;if(!L||!box.classList.contains("lp"))return;
 try{var P=L.parts,i,n=0;
  for(i=0;i<P.sliders.length;i++){fill(P.sliders[i].input);if(shownFast(P.sliders[i].el))n++}
  if(P.ctl&&P.ctl._lpF!==n&&!HELD.length)layControls(P,L.cfg)}catch(e){fail(box,e)}};

/* back to the old panel for one box. Works from the page, not from what build() remembered, so it also undoes a
   layout that failed half way. */
function strip(box){letGo();if(!box||!box.classList)return;box.classList.remove("lp","lp-open");
 var bare=function(e){if(e.getAttribute("style")==="")e.removeAttribute("style")};   /* no empty style="" left behind */
 var names=function(e){var a=e.attributes,i,o=[];for(i=0;i<a.length;i++){var n=a[i].name;if(n=="data-lp"||n.indexOf("data-lp-")==0||n=="data-kind"||n=="data-tier")o.push(n)}return o};
 names(box).forEach(function(n){if(n!="data-lp")box.removeAttribute(n)});
 if(box._lpTok)box._lpTok.forEach(function(k){box.style.removeProperty(k)});box._lpTok=null;box.style.removeProperty("--lp-top");
 [].forEach.call(box.querySelectorAll(".lp-more"),function(b){b.remove()});
 if(box._lpMO){box._lpMO.disconnect();box._lpMO=null}
 [].forEach.call(box.querySelectorAll("[data-lp=vu]"),function(u){unsplit(u.parentNode)});   /* values as plain text again */
 [].forEach.call(box.querySelectorAll("[data-lp]"),function(e){if(e.getAttribute("data-lp")=="unit")return;
  if(e._lpH!=null){e.innerHTML=e._lpH;e._lpH=null}e._lpWant=null;   /* names and their units, as they were */
  if(e.hasAttribute("data-lp-tight")){e.style.removeProperty("letter-spacing");e._lpLs=null}
  names(e).forEach(function(n){e.removeAttribute(n)});
  ["order","--lp-cols","--lp-scols","--lp-hold"].forEach(function(k){e.style.removeProperty(k)});
  if(e._lpG){e.classList.add("p6g");e._lpG=0}
  if(e._lpId){e.removeAttribute("id");e._lpId=0}bare(e)});
 [].forEach.call(box.querySelectorAll("input[type=range]"),function(e){e.style.removeProperty("--lp-f");bare(e)});
 box._lp=null;refit(box);bare(box)}
LP.strip=strip;

/* the lesson link under a lab, as one row (lab page only; the model-set and 3D Lab cards keep their own text) */
function lesson(){try{var n=D.querySelector(".pad > .labnext");if(!n)return;
 var k=kid(n,".kick"),b=kid(n,".btn"),look=LP.liveLook(),row=!!look&&!!k&&!!b&&/^How it works$/i.test((k.textContent||"").trim())&&
  LP.cfg((D.querySelector("#labd .demo")||{dataset:{}}).dataset.id||"","lab",look).lesson=="row";
 n.classList.toggle("lp-lesson",row);
 if(b){if(row){if(!b.getAttribute("data-lp-was")){b.setAttribute("data-lp-was",b.textContent);b.setAttribute("aria-label",b.textContent)}b.textContent="Open"}
  else if(b.getAttribute("data-lp-was")){b.textContent=b.getAttribute("data-lp-was");b.removeAttribute("data-lp-was");b.removeAttribute("aria-label")}}
 /* the line under the title starts with the course's name, which the header above already shows: dropped while the row
    is on (kept in data-lp-was, put back when the row is off), so the line fits without being cut */
 var sm=kid(n,"small");if(sm){var was=sm.getAttribute("data-lp-was"),cur="";try{cur=typeof curSub=="function"?String(curSub().n||""):""}catch(e){}
  if(row){var full=was||sm.textContent;if(cur&&full.indexOf(cur+" \u00b7 ")==0){if(!was)sm.setAttribute("data-lp-was",full);var cut=full.slice(cur.length+3);if(sm.textContent!=cut)sm.textContent=cut}
   else if(was){sm.textContent=was;sm.removeAttribute("data-lp-was")}}
  else if(was){sm.textContent=was;sm.removeAttribute("data-lp-was")}}
 if(row&&!n._lpC){n._lpC=1;n.addEventListener("click",function(e){if(n.classList.contains("lp-lesson")&&!e.target.closest(".btn")){var x=kid(n,".btn");if(x)x.click()}})}
 }catch(e){note("lesson",String(e))}}
LP.lesson=lesson;

/* ---------- 6. hooks: after every mount and every redraw; one click listener, one input listener ---------- */
function hook(){
 try{var _md=mountDemo;mountDemo=function(el){var r=_md.apply(this,arguments);
  try{var box=el&&el.querySelector&&el.querySelector(".demo");if(box){LP.apply(box);if(el.id=="labd")lesson();
   /* once more on the next frame, from nothing: the page has settled by then (a lesson card may still have been
      sliding in), and a layer loaded after this module may have added parts */
   requestAnimationFrame(function(){fresh(box)})}}catch(e){}return r}}catch(e){}
 try{var _du=demoU;demoU=function(p){var r=_du.apply(this,arguments);
  try{var box=D.querySelector('.demo.lp[data-p="'+p+'"]');if(box)LP.refresh(box)}catch(e){}return r}}catch(e){}
 try{var _lo=labOpen;labOpen=function(){var r=_lo.apply(this,arguments);lesson();return r}}catch(e){}
 /* v268 caps the picture to the room left on screen. It measures with the Numbers drop-down shut, so open numbers
    never squeeze the picture (they extend the card instead). */
 /* A box this module lays out gets the module's own cap (capPic, section 5); every other box keeps v268's. */
 try{var _fb=fitBox268;fitBox268=function(box){var lp=!!(box&&box.classList&&box.classList.contains("lp")&&box._lp),o=lp&&box.classList.contains("lp-open"),y=W.scrollY;
  if(o)box.classList.remove("lp-open");
  try{if(lp){try{if(typeof prep268=="function")prep268(box)}catch(e){}try{capPic(box,box._lp.cfg)}catch(e){note(box.dataset.id,String(e))}return}return _fb.apply(this,arguments)}
  finally{if(o){box.classList.add("lp-open");if(W.scrollY!==y)W.scrollTo(0,y)}}}}catch(e){}
 D.addEventListener("input",function(e){var t=e.target;if(t&&t.type=="range"&&t.closest&&t.closest(".demo.lp"))fill(t)},true);
 D.addEventListener("pointerdown",function(e){var t=e.target;if(t&&t.type=="range"&&t.closest){var box=t.closest(".demo.lp");if(box)hold(box,t)}},true);
 ["pointerup","pointercancel","touchend","touchcancel"].forEach(function(ev){D.addEventListener(ev,letGo,true)});
 W.addEventListener("blur",letGo);
 /* measure again when the web fonts arrive (only boxes laid out before them) and when the width changes (a height
    change alone, like a browser bar sliding away, is not a reason); never while a finger is on a slider */
 var RT=0,WW=W.innerWidth,again=function(all){clearTimeout(RT);RT=setTimeout(function(){if(HELD.length){again(all);return}
  [].forEach.call(D.querySelectorAll(".demo.lp"),function(b){if(all||b._lpFont===false)fresh(b)});lesson()},160)};
 W.addEventListener("resize",function(){letGo();if(W.innerWidth!=WW){WW=W.innerWidth;again(true)}});
 try{if(D.fonts&&D.fonts.addEventListener)D.fonts.addEventListener("loadingdone",function(){again(false)})}catch(e){}
 /* a slider let go: a result may now hold words instead of a number, a name may no longer fit beside a longer value,
    a row may have been hidden (never re-laid while the finger is down) */
 D.addEventListener("change",function(e){var t=e.target,box=t&&t.type=="range"&&t.closest&&t.closest(".demo.lp");
  if(box&&box._lp)try{relay(box)}catch(x){fail(box,x)}},true);
 D.addEventListener("click",function(e){var t=e.target&&e.target.closest&&e.target.closest(".demo.lp .lp-more, .demo.lp .pill");if(!t)return;
  var box=t.closest(".demo.lp");
  if(t.classList.contains("lp-more")){var o=box.classList.toggle("lp-open");t.setAttribute("aria-expanded",o?"true":"false");
   try{localStorage.setItem(NUMKEY,o?"1":"0")}catch(x){}
   try{if(typeof HAP266=="object"&&HAP266&&HAP266.tap)HAP266.tap()}catch(x){}
   if(o)reveal(box,t);
   return}
  /* a pill can change which rows a lab shows and what kind of value a result holds: lay out again after its redraw */
  setTimeout(function(){if(box.isConnected&&box._lp){try{box._lp.parts.stats.forEach(function(s){s.el.removeAttribute("data-lp-words")});
   relay(box)}catch(x){fail(box,x)}}},0)},false)}

/* ---------- 7. the look (CSS). Sizes and colours are tokens on .demo.lp; a look or a lab can override any of them ---------- */
var CSS=[
/* tokens */
".demo.lp{--lp-gap:12px;--lp-name:var(--tx);--lp-dim:var(--mu);--lp-in:var(--blue);--lp-out:var(--tx);",
" --lp-track:var(--s3);--lp-fillc:var(--blue);--lp-thumb:28px;--lp-row:4px;--lp-grp:12px;--lp-col:16px;--lp-cell:10px;--lp-head:6px;--lp-statpad:5px;",
/* three text sizes: 16 (slider values, worded results), 13 (names, options, numbers; the title, bold and quiet), 12 (captions) */
" --lp-title-f:700 13px/18px Inter,system-ui,sans-serif;--lp-title-c:var(--mu);--lp-name-f:600 13px/17px Inter,system-ui,sans-serif;",
" --lp-val-f:700 16px/18px \"JetBrains Mono\",ui-monospace,monospace;--lp-unit-s:13px;--lp-stat-f:700 13px/17px \"JetBrains Mono\",ui-monospace,monospace;",
" --lp-word-f:700 16px/20px Inter,system-ui,sans-serif;--lp-sname-f:600 12px/15px Inter,system-ui,sans-serif;--lp-cap-f:700 12px/1 Inter,system-ui,sans-serif;",
/* one control height (32 px seen, 44 px to touch); the slider's pointer; the segmented pill rows */
" --lp-ctl:32px;--lp-hit:44px;--lp-mark:var(--tx);--lp-press:var(--blue);--lp-card:var(--s1);--lp-xl:12px;--lp-xr:12px;--lp-t0:calc(var(--lp-thumb)/2 - 2px);",
" --lp-seg:var(--s2);--lp-seg-on:var(--blue);--lp-seg-div:var(--mu)}",
/* the filled part of a track is a softer blue where the browser can mix colours (iOS 16.2+); plain blue before that */
"@supports (color:color-mix(in srgb,red,blue)){.demo.lp{--lp-fillc:color-mix(in srgb,var(--blue) 62%,var(--s3))}}",
/* the box is a column; blocks are placed by `order` (title 0, explanation 1 or 12, picture 10, then settings.order) */
".demo.lp{display:flex;flex-direction:column}",
".demo.lp>*{order:3}",
".demo.lp>[data-lp=head]{order:0}",
".demo.lp>[data-lp=explain]{order:1}",
/* title row */
".demo.lp[data-lp-head=plain]>.kick[data-lp=head]{font:var(--lp-title-f);color:var(--lp-title-c);letter-spacing:0}",
".demo.lp>.kick[data-lp=head]>.p6b{height:var(--lp-ctl);font:var(--lp-cap-f)}",
".demo.lp[data-lp-head=plain]>.kick[data-lp=head]>svg.i{display:none}",
".demo.lp[data-lp-head=plain]>.kick[data-lp=head]>.p6t{text-wrap:balance;padding:var(--lp-head) 0}",
".demo.lp>.kick[data-lp=head]{gap:8px}",
/* explanation under the picture */
".demo.lp>.dsvg[data-lp=pic]{order:10}",
".demo.lp[data-lp-ex=under]>.insight[data-lp=explain]{order:12;margin:8px 0 0}",
".demo.lp>.insight[data-lp=explain]>svg.i{display:none}",
".demo.lp>.insight[data-lp=explain] span{font-size:13px;line-height:19px}",
/* controls: sliders */
".demo.lp>.sls[data-lp=controls]{display:grid;grid-template-columns:repeat(var(--lp-cols,1),minmax(0,1fr));gap:var(--lp-row) var(--lp-col);margin:var(--lp-gap) 0 0}",
".demo.lp>.sls[data-lp=controls]>*{grid-column:1/-1;min-width:0}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider]{grid-column:auto;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:\"n v\" \"t t\";",
" column-gap:4px;row-gap:0;align-items:end;align-items:last baseline;min-height:0;font:var(--lp-name-f)}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider][data-lp-span]{grid-column:1/-1}",
/* the fit ladder's last step: a pair stays side by side, each value under its name */
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider][data-lp-cut=stack]{grid-template-columns:minmax(0,1fr);grid-template-areas:\"n\" \"v\" \"t\"}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider][data-lp-cut=stack]>[data-lp=val]{text-align:left}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider]>[data-lp=name]{grid-area:n;font:var(--lp-name-f);color:var(--lp-name);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}",
/* a name too long for even a full row: two lines, and always two (see layControls) */
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider][data-lp-wrap]>[data-lp=name]{white-space:normal;text-overflow:clip;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;height:34px;height:2lh}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider]>[data-lp=val]{grid-area:v;font:var(--lp-val-f);color:var(--lp-in);white-space:nowrap;overflow-wrap:normal;text-align:right;min-width:0;overflow:hidden;text-overflow:ellipsis}",
/* the unit at the names' size; its space narrower than a mono space (about 4 px, not 8) */
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider]>[data-lp=val]>[data-lp=vu]{font-size:var(--lp-unit-s);word-spacing:-4px}",
/* the input reaches --lp-xl / --lp-xr past its row on each side, and the track is drawn from --lp-t0 (12 px) in from
   each end of the input: there the pointer's left edge sits at the far left and its right edge at the far right (the
   28 px thumb box keeps its centre 14 px inside the input), and the blue fill ends at the pointer at every value. With
   12 px the track lines up with the name and the value. On the inner side of a pair the input reaches only 8 px, so
   the two touch zones never meet in the 16 px gap; that end of the track sits 4 px in. */
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider]>input[type=range]{grid-area:t;width:calc(100% + var(--lp-xl) + var(--lp-xr));height:44px;margin:-8px calc(0px - var(--lp-xr)) -8px calc(0px - var(--lp-xl))}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider][data-lp-side=l]{--lp-xr:8px}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=slider][data-lp-side=r]{--lp-xl:8px}",
".demo.lp[data-lp-units=value] [data-lp=name]>[data-lp=unit]{display:none}",
".demo.lp>.sls>.sl[data-lp=slider]>input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:0;",
" background:linear-gradient(90deg,transparent var(--lp-t0),var(--lp-track) var(--lp-t0),var(--lp-track) calc(100% - var(--lp-t0)),transparent calc(100% - var(--lp-t0)))}",
".demo.lp[data-lp-fill=\"1\"]>.sls>.sl[data-lp=slider]>input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(90deg,transparent var(--lp-t0),",
" var(--lp-fillc) var(--lp-t0),var(--lp-fillc) calc(var(--lp-f,0)*(100% - var(--lp-thumb)) + var(--lp-thumb)/2),var(--lp-track) calc(var(--lp-f,0)*(100% - var(--lp-thumb)) + var(--lp-thumb)/2),",
" var(--lp-track) calc(100% - var(--lp-t0)),transparent calc(100% - var(--lp-t0)))}",
/* the pointer: a 28 px thumb box whose transparent border leaves a 4 x 20 px bar in the middle (round ends); an 8 px
   square in the card's colour behind it opens a small gap in the track on each side. Pressed: blue and 26 px tall,
   in the same box, so nothing moves. */
".demo.lp>.sls>.sl[data-lp=slider]>input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;width:var(--lp-thumb);height:var(--lp-thumb);margin-top:-12px;",
" border:solid transparent;border-width:4px 12px;border-radius:14px/6px;box-shadow:none;transition:border-width .12s,border-radius .12s;",
" background:linear-gradient(var(--lp-mark),var(--lp-mark)) padding-box,linear-gradient(var(--lp-card),var(--lp-card)) 50% 50%/8px 8px no-repeat border-box}",
".demo.lp>.sls>.sl[data-lp=slider]>input[type=range]:active::-webkit-slider-thumb,.demo.lp>.sls>.sl[data-lp=slider]>input[type=range].lp-press::-webkit-slider-thumb{",
" border-width:1px 12px;border-radius:14px/3px;background:linear-gradient(var(--lp-press),var(--lp-press)) padding-box,linear-gradient(var(--lp-card),var(--lp-card)) 50% 50%/8px 8px no-repeat border-box}",
".demo.lp>.sls>.sl[data-lp=slider]>input[type=range]::-moz-range-track{height:4px;border-radius:0;",
" background:linear-gradient(90deg,transparent var(--lp-t0),var(--lp-track) var(--lp-t0),var(--lp-track) calc(100% - var(--lp-t0)),transparent calc(100% - var(--lp-t0)))}",
".demo.lp[data-lp-fill=\"1\"]>.sls>.sl[data-lp=slider]>input[type=range]::-moz-range-progress{height:4px;border-radius:0;background:linear-gradient(90deg,transparent var(--lp-t0),var(--lp-fillc) var(--lp-t0))}",
".demo.lp>.sls>.sl[data-lp=slider]>input[type=range]::-moz-range-thumb{box-sizing:border-box;width:var(--lp-thumb);height:var(--lp-thumb);border:solid transparent;border-width:4px 12px;border-radius:14px/6px;box-shadow:none;transition:border-width .12s,border-radius .12s;",
" background:linear-gradient(var(--lp-mark),var(--lp-mark)) padding-box,linear-gradient(var(--lp-card),var(--lp-card)) 50% 50%/8px 8px no-repeat border-box}",
".demo.lp>.sls>.sl[data-lp=slider]>input[type=range]:active::-moz-range-thumb,.demo.lp>.sls>.sl[data-lp=slider]>input[type=range].lp-press::-moz-range-thumb{",
" border-width:1px 12px;border-radius:14px/3px;background:linear-gradient(var(--lp-press),var(--lp-press)) padding-box,linear-gradient(var(--lp-card),var(--lp-card)) 50% 50%/8px 8px no-repeat border-box}",
"@media (prefers-reduced-motion:reduce){.demo.lp>.sls>.sl[data-lp=slider]>input[type=range]::-webkit-slider-thumb{transition:none}.demo.lp>.sls>.sl[data-lp=slider]>input[type=range]::-moz-range-thumb{transition:none}}",
/* controls: pill rows */
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;min-height:0;font:var(--lp-name-f)}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]>[data-lp=name]{font:var(--lp-name-f);color:var(--lp-name)}",
".demo.lp[data-lp-cn=hide]>.sls>.sl[data-lp=choice]>[data-lp=name]{display:none}",
".demo.lp[data-lp-cn=above]>.sls>.sl[data-lp=choice]>[data-lp=name]{flex:1 0 100%}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]:not(:first-child){margin-top:calc(var(--lp-grp) - var(--lp-row))}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]:has(+.sl[data-lp=slider]){margin-bottom:calc(var(--lp-grp) - var(--lp-row))}",
/* one joined (segmented) control, 32 px: the chosen segment filled blue; a divider between every two neighbours (the
   blue fill is the edge beside the chosen one). Too long for its line: the control takes a line of its own (the
   name goes above), and a control wider than the whole row wraps its segments, and a segment its words: never cut. */
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]>.chipsel{display:flex;flex-wrap:wrap;gap:2px 0;margin:0;padding:2px;min-width:0;max-width:100%;box-sizing:border-box;",
" background:var(--lp-seg);border:1px solid var(--line);border-radius:9px}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]>.chipsel .pill{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:0 1 auto;box-sizing:border-box;",
" min-width:36px;height:auto;min-height:calc(var(--lp-ctl) - 6px);margin:0;padding:5px 12px;border:0;border-radius:7px;background:transparent;box-shadow:none;",
" color:var(--lp-dim);font:600 13px/16px Inter,system-ui,sans-serif;letter-spacing:0;white-space:normal;text-align:center;text-wrap:balance;-webkit-tap-highlight-color:transparent}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]>.chipsel .pill.on{background:var(--lp-seg-on);color:#fff}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]>.chipsel .pill+.pill::before{content:\"\";position:absolute;left:-.5px;top:50%;width:1px;height:16px;margin-top:-8px;background:var(--lp-seg-div);pointer-events:none}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]>.chipsel .pill.on+.pill::before,.demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]>.chipsel .pill+.pill.on::before{display:none}",
/* a row too long for one joined line: separate options with gaps between them, the chosen one filled blue */
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice][data-lp-seg=wrap]>.chipsel{gap:6px;padding:0;background:none;border:0;border-radius:0}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice][data-lp-seg=wrap]>.chipsel .pill{min-height:var(--lp-ctl);border:1px solid var(--line);border-radius:9px;background:var(--lp-seg)}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice][data-lp-seg=wrap]>.chipsel .pill.on{border-color:var(--lp-seg-on);background:var(--lp-seg-on);color:#fff}",
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice][data-lp-seg=wrap]>.chipsel .pill+.pill::before{display:none}",
/* 44 px to touch, centred on the segment (a segment of two lines is already taller than that on its own) */
".demo.lp>.sls[data-lp=controls]>.sl[data-lp=choice]>.chipsel .pill::after{content:\"\";position:absolute;left:0;right:0;top:min(0px,calc(50% - var(--lp-hit)/2));bottom:min(0px,calc(50% - var(--lp-hit)/2))}",
/* play row: 32 px buttons, 44 px to touch; its time readout in the app's number font */
".demo.lp>.ph-ctl[data-lp=play]{margin:var(--lp-gap) 0 0}",
".demo.lp .ph-ctl[data-lp=play] .tm351{font-family:\"JetBrains Mono\",ui-monospace,monospace}",
".demo.lp .ph-ctl[data-lp=play] .tm351,.demo.lp .ph-ctl[data-lp=play] .tm351 b{font-size:13px}",
".demo.lp .ph-ctl[data-lp=play] .pill{position:relative;height:var(--lp-ctl);min-height:var(--lp-ctl);padding-top:0;padding-bottom:0;font-size:13px}",
".demo.lp .ph-ctl[data-lp=play] .pill::after{content:\"\";position:absolute;left:0;right:0;top:calc(50% - var(--lp-hit)/2);bottom:calc(50% - var(--lp-hit)/2)}",
/* results: grid (name above value, no boxes) */
".demo.lp:not([data-lp-st=tiles])>.ro[data-lp=results]{display:grid;grid-template-columns:repeat(var(--lp-scols,2),minmax(0,1fr));gap:8px var(--lp-col);margin:var(--lp-gap) 0 0;padding:0}",
".demo.lp:not([data-lp-st=tiles])>.ro[data-lp=results][data-lp-main=\"0\"][data-lp-fold=\"0\"]{display:none}",
".demo.lp:not([data-lp-st=tiles])>.ro>[data-lp=stat]{display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:0;border:0;border-radius:0;background:none;min-width:0}",
".demo.lp:not([data-lp-st=tiles])>.ro>[data-lp=stat]>[data-lp=name]{display:block;font:var(--lp-sname-f);color:var(--lp-dim);white-space:normal;text-wrap:balance}",
/* a lab's own rule may give a result's name a full-line basis (ph-skate: ".ro div:has(>#…)>small{flex-basis:100%}", which
   has an id's weight); here the name's size is the panel's business, or a stacked name grows to the cell's whole height */
".demo.lp:not([data-lp-st=tiles])>.ro>[data-lp=stat]>[data-lp=name]{flex-basis:auto!important}",
".demo.lp:not([data-lp-st=tiles])>.ro>[data-lp=stat]>[data-lp=val]{display:block;width:fit-content;max-width:100%;margin:1px 0 0;font:var(--lp-stat-f);color:var(--lp-out);overflow-wrap:anywhere}",
".demo.lp:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-kind=text]>[data-lp=val]{font:var(--lp-word-f)}",
".demo.lp:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-wide]{grid-column:1/-1}",
".demo.lp:not([data-lp-st=tiles]):not([data-lp-rp=split])>.ro>[data-lp=stat]{flex-wrap:nowrap}",
".demo.lp>.ro>[data-lp=stat][data-tier=more]{order:3}",
".demo.lp>.ro>[data-lp=stat][data-tier=off]{display:none!important}",
".demo.lp [data-lp-hold]{height:var(--lp-hold)!important;min-height:0!important;overflow:hidden!important;flex:none!important}",
".demo.lp:not(.lp-open)>.ro>[data-lp=stat][data-tier=more]{display:none}",
/* results: rows (one per line, name left, value right) */
".demo.lp[data-lp-st=rows]>.ro[data-lp=results]{grid-template-columns:minmax(0,1fr);gap:0}",
".demo.lp[data-lp-st=rows]>.ro>[data-lp=stat]{flex-direction:row;align-items:baseline;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid var(--line)}",
".demo.lp[data-lp-st=rows]>.ro>[data-lp=stat]>[data-lp=name]{flex:1 1 auto;font:var(--lp-name-f);white-space:normal}",
".demo.lp[data-lp-st=rows]>.ro>[data-lp=stat]>[data-lp=val]{flex:none;margin:0;text-align:right;max-width:62%}",
/* results, split: words sit under the picture; the drop-down and the numbers (one per line) close the panel */
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro[data-lp=results]{display:contents}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat]{order:52;flex-direction:row;align-items:baseline;justify-content:space-between;gap:12px;padding:var(--lp-statpad) 0;border-top:1px solid var(--line)}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-tier=main]{order:48}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-first]{border-top:0;margin-top:calc(var(--lp-gap) - var(--lp-statpad))}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-tier=more][data-lp-first]{margin-top:2px}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat]>[data-lp=name]{flex:1 1 auto;font:var(--lp-name-f)}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat]>[data-lp=val]{flex:none;margin:0;max-width:62%;text-align:right}",
/* a long value (results.wideAt) sits under its name instead of squeezing beside it */
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=end][data-lp-wide]{flex-direction:column;align-items:flex-start;gap:1px}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=end][data-lp-wide]>[data-lp=val]{max-width:100%;text-align:left}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=top]{order:var(--lp-top,14);justify-content:flex-start;flex-wrap:wrap;gap:0 8px;padding:0;border:0;margin:4px 0 0}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=top][data-lp-first]{margin-top:8px}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=top]>[data-lp=name]{flex:none;max-width:100%}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=top]>[data-lp=val]{flex:0 1 auto;max-width:100%;text-align:left}",
".demo.lp[data-lp-rp=split]:not([data-lp-st=tiles])>.ro>.lp-more{order:50;align-self:flex-start;margin:var(--lp-gap) 0 0}",
/* results, split, two numbers a row: the box itself becomes a two-column grid (its other parts span both columns), so
   the numbers pack in pairs while a result in words still sits under the picture */
".demo.lp[data-lp-rp=split][data-lp-ac=\"2\"]:not([data-lp-st=tiles]){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:var(--lp-col);align-content:start}",
".demo.lp[data-lp-rp=split][data-lp-ac=\"2\"]:not([data-lp-st=tiles])>*,.demo.lp[data-lp-rp=split][data-lp-ac=\"2\"]:not([data-lp-st=tiles])>.ro>*{grid-column:1/-1;min-width:0}",
/* a part an old layer places by position (v318's lock-scale button) must not take a grid area: with one, its left and
   top count from the content box, not the padding box, and it lands 12 px outside the card */
".demo.lp[data-lp-rp=split][data-lp-ac=\"2\"]:not([data-lp-st=tiles])>.lk318{grid-column:auto}",
/* nowrap: v268's "body.fit268 .ro>div{flex-wrap:wrap}" would wrap a stacked name and value into a second column */
".demo.lp[data-lp-rp=split][data-lp-ac=\"2\"]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=end]:not([data-lp-wide]){grid-column:auto;flex-direction:column;flex-wrap:nowrap;align-items:flex-start;justify-content:flex-end;gap:0;padding:var(--lp-cell) 0 0;margin:0;border-top:0}",
".demo.lp[data-lp-rp=split][data-lp-ac=\"2\"]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=end][data-lp-wide]{gap:0;padding:var(--lp-cell) 0 0;margin:0;border-top:0}",
".demo.lp[data-lp-rp=split][data-lp-ac=\"2\"]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=end]>[data-lp=name]{flex:none;font:var(--lp-sname-f);color:var(--lp-dim);text-wrap:balance}",
".demo.lp[data-lp-rp=split][data-lp-ac=\"2\"]:not([data-lp-st=tiles])>.ro>[data-lp=stat][data-lp-at=end]>[data-lp=val]{max-width:100%;margin:1px 0 0;text-align:left}",
/* the Numbers drop-down */
".demo.lp>.ro>.lp-more{order:2;grid-column:1/-1;justify-self:start;display:inline-flex;align-items:center;gap:4px;height:var(--lp-ctl);margin:0;padding:0 8px 0 11px;",
" border:1px solid var(--line);border-radius:99px;background:var(--s2);color:var(--mu);font:var(--lp-cap-f);position:relative;cursor:pointer;-webkit-tap-highlight-color:transparent}",
".demo.lp>.ro>.lp-more[hidden]{display:none}",
".demo.lp>.ro>.lp-more::after{content:\"\";position:absolute;inset:-7px -6px}",
".demo.lp>.ro>.lp-more>svg{width:14px;height:14px;transition:transform .18s}",
".demo.lp.lp-open>.ro>.lp-more>svg{transform:rotate(180deg)}",
".demo.lp.lp-open>.ro>.lp-more{color:var(--tx)}",
"@media (prefers-reduced-motion:reduce){.demo.lp>.ro>.lp-more>svg{transition:none}}",
/* the lesson link under a lab, as one row */
".labnext.lp-lesson{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:\"t b\" \"s b\";align-items:center;column-gap:12px;row-gap:0;padding:12px 12px 12px 16px;margin-top:12px;cursor:pointer}",
".labnext.lp-lesson>.kick{display:none}",
/* title and line wrap to two lines before anything is cut (a cut title reads as a fault) */
".labnext.lp-lesson>b{grid-area:t;align-self:end;font-size:13px;line-height:17px;margin:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;text-wrap:balance}",
".labnext.lp-lesson>small{grid-area:s;align-self:start;font-size:12px;line-height:16px;margin:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;text-wrap:balance}",
".labnext.lp-lesson>small:first-of-type:nth-child(2){grid-row:1/3;align-self:center}",
".labnext.lp-lesson>.btn{grid-area:b;width:auto;min-height:32px;height:32px;padding:0 16px;font-size:13px;font-weight:700}"   /* the whole row (56 px or more) is its touch area */
].join("\n");

/* ---------- 8. checks: what a tool can ask of a mounted box ---------- */
/* a plain description of the laid-out lab (tools/labpanel.py, tools/labtime.py) */
LP.model=function(box){var L=box&&box._lp;if(!L)return null;var P=L.parts,t=function(e){return e?(e.textContent||"").trim():""};
 return {id:box.dataset.id,look:L.cfg._look,ctx:L.cfg._ctx,open:box.classList.contains("lp-open"),
  sliders:P.sliders.map(function(s){return {k:s.k,name:t(s.name),value:t(s.val),shown:shown(s.el),min:+s.input.min,max:+s.input.max,step:+s.input.step}}),
  choices:P.choices.map(function(s){return {k:s.k,name:t(s.name),shown:shown(s.el),options:[].map.call(s.pills.querySelectorAll(".pill"),function(b){return t(b)})}}),
  stats:P.stats.map(function(s){return {k:s.k,name:t(s.name),value:t(s.val),kind:s.el.getAttribute("data-kind"),tier:s.el.getAttribute("data-tier")}}),
  misc:P.misc.map(function(e){return e.tagName.toLowerCase()+(e.className&&typeof e.className=="string"?"."+e.className.trim().split(/\s+/).join("."):"")})}};
/* layout faults in one mounted box, as [{code,k,msg}] (empty = clean) */
LP.audit=function(box){var L=box&&box._lp,out=[];if(!L)return [{code:"OFF",k:"",msg:"the module is not laying this box out"}];
 var P=L.parts,bx=box.getBoundingClientRect(),add=function(code,k,msg){out.push({code:code,k:k||"",msg:msg})};
 var vis=function(e){return !!e&&e.getClientRects().length>0},lines=function(e){var cs=getComputedStyle(e),lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.2;return Math.round(e.getBoundingClientRect().height/lh)};
 var cut=isCut;
 /* how far a child's text box reaches outside its own row or cell (px); over 1.5 it sits on a neighbour */
 var spill=function(p,e){if(!e||!vis(e))return 0;var a=p.getBoundingClientRect(),b=e.getBoundingClientRect();return Math.max(a.top-b.top,b.bottom-a.bottom,a.left-b.left,b.right-a.right)};
 var font=function(e,tok){var want=getComputedStyle(box).getPropertyValue(tok).trim(),m=/(\d+(?:\.\d+)?)px/.exec(want);return m?Math.abs(parseFloat(getComputedStyle(e).fontSize)-parseFloat(m[1]))<.26:true};
 P.sliders.forEach(function(s){if(!vis(s.el))return;
  if(s.name&&(cut(s.name)||(s.el.hasAttribute("data-lp-wrap")&&s.name.scrollHeight>s.name.clientHeight+2)))add("NAME_CUT",s.k,"slider name is cut short: "+nameOf(s));
  if(s.val&&cut(s.val))add("VAL_CUT",s.k,"slider value is cut short: "+s.val.textContent);
  if(s.val&&lines(s.val)>1)add("VAL_WRAP",s.k,"slider value wraps: "+s.val.textContent);
  if(s.val&&s.val.getBoundingClientRect().right>bx.right+1)add("OVERFLOW",s.k,"slider value runs past the box");
  if(spill(s.el,s.name)>1.5||spill(s.el,s.val)>1.5)add("SPILL",s.k,"slider text reaches outside its own row: "+nameOf(s));
  var r=s.input.getBoundingClientRect();if(r.height<43.5)add("SMALL_HIT",s.k,"slider touch height "+r.height.toFixed(0)+" px");
  if(r.width<120)add("SHORT_TRACK",s.k,"slider track "+r.width.toFixed(0)+" px");
  if(s.name&&!font(s.name,"--lp-name-f"))add("LEGACY_CSS",s.k,"slider name is not at the look's size (an older rule wins)");
  if(s.val&&!font(s.val,"--lp-val-f"))add("LEGACY_CSS",s.k,"slider value is not at the look's size (an older rule wins)")});
 /* touch height of a button: its own height, or the ::after the panel stretches round it, whichever is taller */
 var hitH=function(b){var h=b.getBoundingClientRect().height;try{var a=getComputedStyle(b,"::after");
  if(a.content&&a.content!="none"&&a.position=="absolute"){var t=parseFloat(a.top)||0,u=parseFloat(a.bottom)||0;h=Math.max(h,h-Math.min(t,0)-Math.min(u,0))}}catch(x){}return h};
 if(P.play&&vis(P.play))[].forEach.call(P.play.querySelectorAll(".pill"),function(b){if(vis(b)&&hitH(b)<43.5)add("SMALL_HIT","","play button "+b.textContent.trim()+" is "+hitH(b).toFixed(0)+" px to touch")});
 P.choices.forEach(function(s){if(!vis(s.el))return;
  [].forEach.call(s.pills.querySelectorAll(".pill"),function(b){var r=b.getBoundingClientRect();if(!r.width)return;
   if(hitH(b)<43.5)add("SMALL_HIT",s.k,"pill "+b.textContent.trim()+" is "+hitH(b).toFixed(0)+" px to touch");
   if(r.right>bx.right+1)add("OVERFLOW",s.k,"pill "+b.textContent.trim()+" runs past the box")})});
 if(L.cfg.results.style!="tiles")P.stats.forEach(function(s){if(!vis(s.el))return;
  if(s.name&&cut(s.name))add("NAME_CUT",s.k,"result name is cut short: "+nameOf(s));
  if(s.val&&lines(s.val)>2)add("VAL_WRAP",s.k,"result value takes "+lines(s.val)+" lines: "+s.val.textContent);
  if(s.el.getBoundingClientRect().right>bx.right+1)add("OVERFLOW",s.k,"result runs past the box");
  if(spill(s.el,s.name)>1.5||spill(s.el,s.val)>1.5)add("SPILL",s.k,"result text reaches outside its own cell: "+nameOf(s));
  if(s.val&&!s.val.classList.contains("fok71")&&!s.val.classList.contains("fbad71")&&s.el.getAttribute("data-kind")!="text"&&!font(s.val,"--lp-stat-f"))add("LEGACY_CSS",s.k,"result value is not at the look's size (an older rule wins)")});
 var live=P.stats.filter(function(s){return s.tier!="off"});
 if(live.length&&P.res&&!live.some(function(s){return vis(s.el)})&&!(P.more&&vis(P.more)))add("NO_RESULTS","","results exist but none can be reached");
 var known=function(e){return L.cfg.extra.some(function(q){try{return e.matches(q)}catch(x){return false}})};
 P.misc.forEach(function(e){if(vis(e)&&!known(e))add("MISC","","a part the module does not know: "+e.tagName.toLowerCase()+"."+String(e.className||""))});
 return out};

/* ---------- 9. start ---------- */
try{var s=D.createElement("style");s.id="labpanelcss";s.textContent=CSS;D.head.appendChild(s)}catch(e){}
hook();
})();
