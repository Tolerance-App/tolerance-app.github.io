/* ===== v334 (2026-12-10): borders, spacing and close-button centring, one consistent scale =====
   docs/SPACING_PLAN.md. CSS only: no markup, handler or state change. Loaded last, so it wins ties.
   Scale: spacing --sp-1..5 = 4 / 8 / 12 / 16 / 24; card padding --pad-card 12px 14px; radii --r-ctl 10 / --r-card 16 /
   --r-sheet 22 (raw tokens, because only the elements v253 lists get its x1.3 corner-shape factor); 1 px var(--line)
   borders; the selected state is the accent colour at 1 px plus a tint.
   1. X buttons: the text "×" / "+" / "−" glyphs sit on their line box, not in the middle of the button (Resume card
      dismiss, equation search clear, graph zoom). They become a centred mask-drawn icon; element, handler and aria-label stay.
   2. Radii: answer options, order slots, equation cards, calculator display and panels, result tiles, keypad panel and the
      odd 9 / 12 / 14 / 15 / 18 / 20 px corners move to 10 (controls) or 16 (cards).
   3. Borders and gaps: option rows 1 px, 8 px between rows; chips 8; course rows and the feedback box 1 px.
   4. Insets: plain bottom sheets 16 px (was 18), Home "next" box 16, Lab rows flush at 16 with the unit stripe in the margin,
      lesson-complete 16 px sides and 24 px section gap, title blocks 8 px, sheet subtitles 10 px under the title.
   Left alone on purpose: first-run pager (v302/v310), Friends sheet, the main-tab header bars, paywall hero sizes,
   lesson demo drawings, match tiles' padding. */
try{const s=document.createElement("style");s.id="css334";s.textContent=`
:root{--sp-1:4px;--sp-2:8px;--sp-3:12px;--sp-4:16px;--sp-5:24px;--pad-card:12px 14px;
 --x334:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 6l12 12M18 6L6 18' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E");
 --plus334:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 5v14M5 12h14' fill='none' stroke='%23000' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E");
 --minus334:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12h14' fill='none' stroke='%23000' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E")}

/* ---- 1. close / clear / zoom glyphs: drawn in the middle of the button ---- */
button.rs141x,.eqs63 button.x63,.gz button[aria-label="Zoom in"],.gz button[aria-label="Zoom out"]{display:flex;align-items:center;justify-content:center;padding:0;font-size:0;line-height:0;text-align:center}
button.rs141x::before,.eqs63 button.x63::before,.gz button[aria-label="Zoom in"]::before,.gz button[aria-label="Zoom out"]::before{content:"";display:block;width:18px;height:18px;background:currentColor;-webkit-mask:var(--x334) center/contain no-repeat;mask:var(--x334) center/contain no-repeat}
.eqs63 button.x63::before{width:16px;height:16px}
.gz button[aria-label="Zoom in"]::before{-webkit-mask-image:var(--plus334);mask-image:var(--plus334);width:16px;height:16px}
.gz button[aria-label="Zoom out"]::before{-webkit-mask-image:var(--minus334);mask-image:var(--minus334);width:16px;height:16px}
#scrim .sheet.tools29 #tbody.g288 .gz button[aria-label="Zoom in"],#scrim .sheet.tools29 #tbody.g288 .gz button[aria-label="Zoom out"]{display:flex;align-items:center;justify-content:center;padding:0;font-size:0;line-height:0}
#scrim .sheet.tools29 #tbody.g288 .gz button[aria-label="Zoom in"]::before,#scrim .sheet.tools29 #tbody.g288 .gz button[aria-label="Zoom out"]::before{content:"";display:block;width:16px;height:16px;background:currentColor}
.kb .k.fn.del{padding-left:1.2px}
.xbtn.bkb svg{transform:translateX(.5px)}

/* ---- 2. radii ---- */
.opt,.opt.mono,.opt.mt,#ordbox .oslot,.fcex276,.fbtip,.lp-f,.hbrow,.pickr.on,textarea,.eqs63 input{border-radius:var(--r-ctl)}
.eq.eq55,details.eqgrp62,.fcent276,.hb,.rs141,.prof269,.tile,.tile.st171,.fig,.kb,.pm-glass,div.kb.g5,div.kb.g4,.pmA .pm-glass.pm-tab{border-radius:var(--r-card)}
.gin input{border-radius:var(--r-ctl);border-width:1px}

/* ---- 3. borders and gaps ---- */
.opt{border-width:1px;padding:12px 14px}
.opt.mt{padding:10px 11px}
.opts{gap:8px}
#ordbox .obank{gap:8px}
#ordbox .otray{gap:8px;margin-bottom:16px}
.cats269{gap:8px}
.btn+.btn,.btn+.btnrow{margin-top:8px}
#ordbox .chip{padding:12px 14px}
.subrow,.subrow.on{border-width:1px}
textarea{border-width:1px}

/* ---- 4. insets and heading gaps ---- */
.sheet:not(.tall):not(.pwm):not(.lp320):not(.fb336):not([class*="tools"]):not(:has(.board)){padding-left:16px;padding-right:16px}
.sheet .sht+p.body{margin-top:0}
.nextsec{margin-left:16px;margin-right:16px}
.labu{padding-left:0;border-left:0;position:relative}
.labu::before{content:"";position:absolute;left:-10px;top:0;bottom:0;width:3px;border-radius:2px;background:var(--uc,var(--line))}
.result{padding-left:16px;padding-right:16px}
.tiles{gap:8px}
.hb{margin-bottom:24px}
.pad .h1{margin-bottom:8px}
.prof269{margin-top:0}
.pg269 .gl{margin-top:24px}
/* QA: at 320 px the unit bar (Test out + Guide + fold) squeezed the unit title to 41 px; tighten the buttons */
@media(max-width:340px){button.tout179,.unit .ubar .gbk{padding:8px 5px!important;font-size:13px!important}.unit .ubar .gbk .i{display:none}}
`;document.head.appendChild(s)}catch(e){}
