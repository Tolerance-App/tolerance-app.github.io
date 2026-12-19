/* ===== v362 (2026-12-17): Settings round 2, revision 3 (docs/archive/SETTINGS_PLAN.md; mockups design/mockups/settings/r3_*.png) =====
   Seth: "Things aren't where they should be. Tapping your profile chip should just bring you to settings? Condense and
   don't make more than one path places." Then (rev 2 and 3): most-used first, no subheaders, every row name says what's
   behind it, Phosphor regular glyphs (no border), Premium first, haptics Off/Low/Medium/High, One new lesson a day removed.
   How: v269 still builds the hub and re-homes every older row by id/handler (ids, onclick and listeners kept). This layer
   1. gives v269 new categories and routing (SET269.CATS/SECS, rowCat269/groupCat269/noteCat269 reassigned; the old ones
      still answer for anything unknown, which lands on the never-shown "More" page: tools/settingscheck.py fails on that);
   2. after every settings() draw: redraws the hub (profile card + stats, then [Premium, Friends, Daily goal and reminder]
      [Theme and haptics, Help and legal] [Developer]) and lays out each page (icons, names, values, no headings);
   3. the avatar (youSheet255) opens Settings at the hub; the You sheet is gone (its stats are on the profile card);
   4. Daily goal is set only on the Daily goal and reminder page; the week view (streakSheet) keeps the progress bar;
   5. Haptics Off · Low · Medium · High (app): st.hap362 (1..3); st.haptics stays the on/off switch (never removed).
      Medium = b361 (light taps, medium for primary commits); Low = light everywhere; High = medium taps, heavy commits.
      Done at the Capacitor bridge (Capacitor.nativePromise, which every Haptics call reaches on iOS: JSExport.swift), so
      v228/v266/v351 stay as they are. Existing users with haptics on get High, off stays Off, new users High.
      Web: there is no haptics picker on the web, so web vibration is unchanged.
   6. One new lesson a day: button gone (index.html), st.oneday forced to 0 on load, after a merge or restore, and before
      any gate or Learn/Home draw. The gating code stays dormant.
   7. "Settings → Progress → Copy progress code / Restore progress" and other old paths in sheets, NEWS and the v43
      message now read "Settings → Account and backup → Move to another device" (and Help and legal).
   Icons: Phosphor 2.1.1 regular (MIT, vendor-licenses/phosphor.txt), only the glyphs used, inline. */
try{FB.ver="b362"}catch(e){}

const PH362={"crown-simple":'<path d="M230.9,73.6A15.85,15.85,0,0,0,212,77.39l-33.67,36.29-35.8-80.29a1,1,0,0,1,0-.1,16,16,0,0,0-29.06,0,1,1,0,0,1,0,.1l-35.8,80.29L44,77.39A16,16,0,0,0,16.25,90.81c0,.11,0,.21.07.32L39,195a16,16,0,0,0,15.72,13H201.29A16,16,0,0,0,217,195L239.68,91.13c0-.11,0-.21.07-.32A15.85,15.85,0,0,0,230.9,73.6ZM201.35,191.68l-.06.32H54.71l-.06-.32L32,88l.14.16,42,45.24a8,8,0,0,0,13.18-2.18L128,40l40.69,91.25a8,8,0,0,0,13.18,2.18l42-45.24L224,88Z"/>',
 "users":'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',
 "flame":'<path d="M173.79,51.48a221.25,221.25,0,0,0-41.67-34.34,8,8,0,0,0-8.24,0A221.25,221.25,0,0,0,82.21,51.48C54.59,80.48,40,112.47,40,144a88,88,0,0,0,176,0C216,112.47,201.41,80.48,173.79,51.48ZM96,184c0-27.67,22.53-47.28,32-54.3,9.48,7,32,26.63,32,54.3a32,32,0,0,1-64,0Zm77.27,15.93A47.8,47.8,0,0,0,176,184c0-44-42.09-69.79-43.88-70.86a8,8,0,0,0-8.24,0C122.09,114.21,80,140,80,184a47.8,47.8,0,0,0,2.73,15.93A71.88,71.88,0,0,1,56,144c0-34.41,20.4-63.15,37.52-81.19A216.21,216.21,0,0,1,128,33.54a215.77,215.77,0,0,1,34.48,29.27C193.49,95.5,200,125,200,144A71.88,71.88,0,0,1,173.27,199.93Z"/>',
 "circle-half":'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,16.37a86.4,86.4,0,0,1,16,3V212.67a86.4,86.4,0,0,1-16,3Zm32,9.26a87.81,87.81,0,0,1,16,10.54V195.83a87.81,87.81,0,0,1-16,10.54ZM40,128a88.11,88.11,0,0,1,80-87.63V215.63A88.11,88.11,0,0,1,40,128Zm160,50.54V77.46a87.82,87.82,0,0,1,0,101.08Z"/>',
 "question":'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',
 "wrench":'<path d="M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z"/>',
 "arrows-left-right":'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',
 "identification-card":'<path d="M200,112a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h40A8,8,0,0,1,200,112Zm-8,24H152a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm40-80V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Zm-80.26-34a8,8,0,1,1-15.5,4c-2.63-10.26-13.06-18-24.25-18s-21.61,7.74-24.25,18a8,8,0,1,1-15.5-4,39.84,39.84,0,0,1,17.19-23.34,32,32,0,1,1,45.12,0A39.76,39.76,0,0,1,135.75,166ZM96,136a16,16,0,1,0-16-16A16,16,0,0,0,96,136Z"/>',
 "hash":'<path d="M224,88H175.4l8.47-46.57a8,8,0,0,0-15.74-2.86l-9,49.43H111.4l8.47-46.57a8,8,0,0,0-15.74-2.86L95.14,88H48a8,8,0,0,0,0,16H92.23L83.5,152H32a8,8,0,0,0,0,16H80.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,80,224a8,8,0,0,0,7.86-6.57l9-49.43H144.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,144,224a8,8,0,0,0,7.86-6.57l9-49.43H208a8,8,0,0,0,0-16H163.77l8.73-48H224a8,8,0,0,0,0-16Zm-76.5,64H99.77l8.73-48h47.73Z"/>',
 "trash":'<path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/>',
 "target":'<path d="M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z"/>',
 "bell":'<path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"/>',
 "clock":'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"/>',
 "vibrate":'<path d="M160,32H96A24,24,0,0,0,72,56V200a24,24,0,0,0,24,24h64a24,24,0,0,0,24-24V56A24,24,0,0,0,160,32Zm8,168a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8h64a8,8,0,0,1,8,8ZM216,88v80a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Zm32,16v48a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0ZM56,88v80a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0ZM24,104v48a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/>',
 "flag":'<path d="M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z"/>',
 "sparkle":'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',
 "envelope-simple":'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',
 "play-circle":'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48.24-94.78-64-40A8,8,0,0,0,100,88v80a8,8,0,0,0,12.24,6.78l64-40a8,8,0,0,0,0-13.56ZM116,153.57V102.43L156.91,128Z"/>',
 "lock-simple":'<path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z"/>',
 "file-text":'<path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"/>',
 "code":'<path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"/>',
 "check-square":'<path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM208,208V48H48V208H208Z"/>',
 "cube":'<path d="M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z"/>',
 "copy":'<path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"/>',
 "clipboard-text":'<path d="M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z"/>',
 "arrow-square-out":'<path d="M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z"/>',
 "google-logo":'<path d="M224,128a96,96,0,1,1-21.95-61.09,8,8,0,1,1-12.33,10.18A80,80,0,1,0,207.6,136H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128Z"/>',
 "device-mobile":'<path d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"/>',
 "arrows-clockwise":'<path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"/>',
 "key":'<path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"/>',
 "pencil-simple":'<path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/>',
 "cards":'<path d="M184,72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V88A16,16,0,0,0,184,72Zm0,128H40V88H184V200ZM232,56V176a8,8,0,0,1-16,0V56H64a8,8,0,0,1,0-16H216A16,16,0,0,1,232,56Z"/>',
 "flask":'<path d="M221.69,199.77,160,96.92V40h8a8,8,0,0,0,0-16H88a8,8,0,0,0,0,16h8V96.92L34.31,199.77A16,16,0,0,0,48,224H208a16,16,0,0,0,13.72-24.23ZM110.86,103.25A7.93,7.93,0,0,0,112,99.14V40h32V99.14a7.93,7.93,0,0,0,1.14,4.11L183.36,167c-12,2.37-29.07,1.37-51.75-10.11-15.91-8.05-31.05-12.32-45.22-12.81ZM48,208l28.54-47.58c14.25-1.74,30.31,1.85,47.82,10.72,19,9.61,35,12.88,48,12.88a69.89,69.89,0,0,0,19.55-2.7L208,208Z"/>'};
const ph362=n=>`<svg class="ph362" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false">${PH362[n]||""}</svg>`;
const APP362=()=>{try{return !!(window.APP&&APP.native)}catch(e){return false}};

/* ---------- CSS ---------- */
try{const s=document.createElement("style");s.id="css362";s.textContent=`
.ph362{width:22px;height:22px;display:block}
.row>span.ic362:first-child,.pg269 .row>span.ic362{flex:none!important}
.pg269[data-cat=dev] .g362 .row .lb362>b{white-space:normal}
.ic362{flex:none;width:24px;height:24px;display:grid;place-items:center;color:color-mix(in srgb,var(--tx) 78%,transparent)}
.ic362.pr362{color:#FF8A3D}
.hub269 .cats269{gap:22px;margin-top:22px}
.pc362{margin:18px 0 0;border:1px solid var(--line);border-radius:var(--r);background:var(--s1);overflow:hidden}
.pc362 .prof269{margin:0;border:0;border-radius:0;background:none;padding:16px}
.pc362 .prof269 .av255{width:56px;height:56px;font-size:20px}
.pc362 .prof269 small{display:none!important}
.pc362 .prof269>span:nth-child(2)::after{content:"Account and backup";display:block;margin-top:3px;color:var(--mu);font-size:14px;font-weight:500}
.sts362{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--line)}
.sts362>div{padding:12px 4px;text-align:center}
.sts362>div+div{border-left:1px solid var(--line)}
.sts362 b{display:block;font:700 17px/1.2 var(--mono,ui-monospace,monospace);font-variant-numeric:tabular-nums}
.sts362 small{display:block;margin-top:3px;color:var(--mu);font-size:12.5px;font-weight:500}
.g362{margin:0}
.pg269 .g362{margin-top:16px}
.g362 .row,.pg269 .g362 .row{min-height:56px;gap:14px;border-top:0;position:relative}
.g362 .row+.row::before{content:"";position:absolute;top:0;left:52px;right:0;border-top:1px solid var(--line)}
.g362 .row>.lb362{flex:1;min-width:0;text-align:left}
.g362 .row .lb362>b{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.g362 .row .lb362>small{display:none}
.pg269[data-cat=dev] .g362 .row .lb362>small,#uprow56 .lb362>small{display:block;white-space:normal}
.g362 .row .val{flex:none;color:var(--mu);font-weight:500;font-size:15px}
.g362 .row .val.mono{font-family:var(--mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;font-size:14px}
.g362 .row>.i:last-child{flex:none;width:16px;height:16px;color:var(--fa)}
.g362 .row .dot178{position:static;display:inline-block;margin-left:6px;vertical-align:2px}
.chip362{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 13px;border:1px solid color-mix(in srgb,var(--blue) 55%,transparent);border-radius:99px;color:var(--blue);font-size:14px;font-weight:600;cursor:pointer;position:relative}
.chip362 .ph362{width:16px;height:16px}
.chip362::after{content:"";position:absolute;inset:-6px -2px}
.pg269>p.st362.st362.st362{display:flex;align-items:center;gap:8px;margin:6px 4px 0;color:var(--mu);font-size:14px;font-weight:500}
.st362 span{min-width:0}
.st362 i.dot269{display:inline-block;flex:none}
.sub362{margin:6px 4px 0;color:var(--mu);font-size:14px;line-height:1.45}
.pg269 #syn28,.pg269 .hsgroup:not(:has(.row)){display:none!important}
.pg269 p.gl:not(#phone220){display:none!important}
.pg269 #phone220{display:none!important}
.pg269 .gdel362{margin-top:28px;border:0;background:none;overflow:visible}
.pg269 .gdel362 #del136{justify-content:center;gap:10px;min-height:52px;border:1.5px solid var(--bad,#F0524F);border-radius:var(--r);background:color-mix(in srgb,var(--bad,#F0524F) 8%,transparent);color:var(--bad,#F0524F)}
.pg269 .gdel362 #del136>span:not(.ic362){flex:none}
.pg269 .gdel362 #del136 b{color:var(--bad,#F0524F);font-size:16px;font-weight:600}
.pg269 .gdel362 #del136 small,.pg269 .gdel362 #del136>.i{display:none}
.pg269 .gdel362 #del136 .ic362{color:var(--bad,#F0524F)}
.col362{flex-direction:column;align-items:stretch!important}
.col362 .hd362{display:flex;align-items:center;gap:14px;min-height:32px}
.col362 .hd362 b{flex:1;font-size:16px;font-weight:600}
.seg362{flex:none;display:flex;gap:4px;margin:0;padding:3px;border-radius:12px;background:var(--s2)}
.seg362.full{width:100%}
.seg362 button{flex:1;display:grid;place-items:center;text-align:center;min-width:44px;min-height:38px;padding:0 9px;border:0;border-radius:9px;background:transparent;color:var(--mu);font:inherit;font-size:15px;font-weight:600;cursor:pointer;box-shadow:none}
.seg362 button[aria-checked=true]{background:var(--blue);color:#fff}
#theme362 .seg362 button{min-width:0;padding:0 10px;font-size:14px}
.pg269[data-cat=dev] .g362 .row{display:flex!important;align-items:center}
.seg362.mono button{font-family:var(--mono,ui-monospace,monospace);font-variant-numeric:tabular-nums}
.pg269 .g362 .row220 input[type=time]{border:0;background:none;color:var(--mu);font-size:15px;padding:4px 0;text-align:right}
`;document.head.appendChild(s)}catch(e){}

/* ---------- 1. categories and routing for v269 ---------- */
try{
 SET269.CATS=[
  {k:"account",t:"Account and backup",ic:"user",c:"#3B8BFF"},
  {k:"move",t:"Move progress",ic:"user",c:"#3B8BFF"},
  {k:"daily",t:"Daily goal and reminder",ic:"clock",c:"#8B5CF6"},
  {k:"appearance",t:APP362()?"Theme and haptics":"Theme",ic:"spark",c:"#14B8A6"},
  {k:"help",t:"Help and legal",ic:"flag",c:"#E5484D"},
  {k:"dev",t:"Developer",ic:"wrench",c:"#64748B"},
  {k:"hub",t:"Hub rows",ic:"gear",c:"#64748B"},     /* holding page: rows the hub takes (Friends, Premium); never opened */
  {k:"gone",t:"Removed",ic:"gear",c:"#64748B"},     /* holding page: rows taken out of Settings (still defined, never shown) */
  {k:"more",t:"More",ic:"sliders",c:"#64748B"}];
 SET269.SECS={account:[["main",""],["home",""],["premium",""],["del308",""]],move:[["main",""]],daily:[["goal",""],["main",""],["phone","On this phone"]],
  appearance:[["main",""],["feel",""]],help:[["main",""],["legal",""]],dev:[["a",""],["b",""],["c",""],["author",""]]};
}catch(e){}
function oc362(r){try{return oc269(r)+" "+(r.querySelector?[...r.querySelectorAll("[onclick],[onchange]")].map(x=>oc269(x)+(x.getAttribute("onchange")||"")).join(" "):"")}catch(e){return ""}}
try{const _rc362=rowCat269;rowCat269=function(r){try{const d=dc269(r);if(d)return d;const o=oc362(r),id=r.id||"";
 if(/^(rsrow27|cprow28)$/.test(id)||/restoreSheet27|codeSheet28/.test(o))return["move","main"];
 if(id=="gsrow66"||id=="tst270"||/g66Sheet|tstSheet270|whoSheet/.test(o))return["account","main"];
 if(id=="own297"||/ownSet298/.test(o))return["dev","a"];
 if(id=="pw271row")return["hub","main"];
 if(/friendsSheet/.test(o))return["hub","main"];
 if(/coursesEdit|RETAKE|st\.oneday|tools\(/.test(o))return["gone","main"];
 if(/remSet|remAt/.test(o))return["daily","phone"];
 if(/hapSet/.test(o))return["appearance","feel"];
 if(/themeSheet|st\.amb|ambT|st\.ownkb/.test(o))return["appearance","main"];
 if(id=="wlrow"||id=="uprow56"||id=="sup290"||/wlReplay|fbSheet|newsSheet|upTap56|copySup290/.test(o))return["help","main"];
 if(id=="lic290"||/privacy\.html|terms\.html|about\.html/.test(o))return["help","legal"];
 if(id=="del136"||/del136/.test(o))return["account","del308"];
 if(/tfSheet48/.test(o))return["dev","a"];
 if(/st\.dev=/.test(o))return["dev","author"]}catch(e){}
 return _rc362.apply(this,arguments)}}catch(e){}
try{const _gc362=groupCat269;groupCat269=function(g){try{const d=dc269(g);if(d)return d;
 if(g.id=="tf48row")return["dev","a"];if(g.id=="anc175")return["dev","b"];if(g.id=="f239")return["dev","c"];
 if(g.id=="priv136")return["help","legal"];if(g.classList.contains("hsgroup"))return["account","home"];
 if(q269(g,'[onclick^="st.dev="]'))return["dev","author"]}catch(e){}
 return _gc362.apply(this,arguments)}}catch(e){}
try{const _nc362=noteCat269;noteCat269=function(n){try{if(n.id=="syn28")return["account","main"];if(n.id=="ev34")return["help","legal"]}catch(e){}return _nc362.apply(this,arguments)}}catch(e){}

/* ---------- 2. drawing ---------- */
const CHEV362=()=>{try{return IC.chevR||""}catch(e){return ""}};
function lb362(row){let l=row.querySelector(":scope>.lb362");if(l)return l;
 l=[...row.children].find(c=>c.tagName=="SPAN"&&!c.matches(".val,.seg269,.seg220,.ic362,.chip362,.anc175"));if(l)l.classList.add("lb362");return l}
/* icon + name (+ value) on an existing row; never touches its handlers */
function deco362(row,ic,name,o){if(!row)return null;o=o||{};
 const l=lb362(row);
 if(name&&l){const b=l.querySelector("b");if(b){const dot=b.querySelector(".dot178");b.textContent=name;if(dot)b.appendChild(dot)}}
 if(ic&&!row.querySelector(":scope>.ic362"))row.insertAdjacentHTML("afterbegin",`<span class="ic362${o.pr?" pr362":""}">${ph362(ic)}</span>`);
 if(o.val!=null){let v=row.querySelector(":scope>.val");if(!v){v=document.createElement("span");v.className="val";const ch=row.querySelector(":scope>svg.i:last-child");if(ch)ch.before(v);else row.appendChild(v)}
  v.textContent=o.val;v.classList.toggle("mono",!!o.mono)}
 if(o.noVal){const v=row.querySelector(":scope>.val");if(v)v.remove()}
 if(o.noChev){const c=row.querySelector(":scope>svg.i:last-child");if(c)c.remove()}
 return row}
function grp362(page,sec,rows,before){const g=document.createElement("div");g.className="group g362";g.dataset.m269="1";g.dataset.sec269=sec;
 rows.filter(Boolean).forEach(r=>g.appendChild(r));if(!g.children.length)return null;if(before)page.insertBefore(g,before);else page.appendChild(g);return g}
const byOc362=(root,re)=>root?[...root.querySelectorAll(".row")].find(r=>re.test(oc362(r))):null;
function newRow362(id,ic,name,act,o){o=o||{};const b=document.createElement(act?"button":"div");b.className="row r362";if(id)b.id=id;if(act){b.type="button";b.setAttribute("onclick",act)}
 b.innerHTML=`<span class="ic362${o.pr?" pr362":""}">${ph362(ic)}</span><span class="lb362"><b>${name}</b></span>${o.val!=null?`<span class="val${o.mono?" mono":""}">${esc(String(o.val))}</span>`:""}${act&&!o.noChev?CHEV362():""}`;return b}
function seg362(label,opts,cur,fn,cls){return `<span class="seg362 ${cls||""}" role="radiogroup" aria-label="${label}">${opts.map(([v,t])=>`<button type="button" role="radio" aria-checked="${String(v)===String(cur)}" onclick="${fn}(${typeof v=="number"?v:`'${v}'`})">${t}</button>`).join("")}</span>`}
function shortId362(){try{const u=uid270();return u?(u.length>9?u.slice(0,4)+"…"+u.slice(-3):u):""}catch(e){return ""}}
function hapLv362(){try{if(st.haptics===false)return 0;const v=+st.hap362;return v>=1&&v<=3?v:3}catch(e){return 2}}
window.hapLv362=hapLv362;

/* the hub */
function hub362(pad){const hub=pad.querySelector(":scope>.hub269");if(!hub||hub.dataset.h362)return;hub.dataset.h362="1";
 const prof=hub.querySelector(".prof269");
 if(prof&&!prof.closest(".pc362")){const pc=document.createElement("div");pc.className="pc362";pc.dataset.m269="1";prof.before(pc);pc.appendChild(prof);
  let done=0;try{done=LS.filter(l=>isDone(l)).length}catch(e){}let sk=0;try{sk=streakNow()}catch(e){}
  const t=(v,n)=>`<div><b>${v}</b><small>${n}</small></div>`;
  pc.insertAdjacentHTML("beforeend",`<div class="sts362" role="group" aria-label="Your stats">${t(+st.xp||0,"XP")}${t(sk,"Streak")}${t(+st.best||0,"Best")}${t(done,"Lessons")}</div>`)}
 const list=hub.querySelector(".cats269");if(!list)return;list.innerHTML="";
 const holder=SET269.page("hub");
 const prem=document.getElementById("pw271row");
 if(prem){let on=false;try{on=prem176()}catch(e){}deco362(prem,"crown-simple","Premium",{pr:1,val:on?"Active":"Unlock"})}
 const fr=byOc362(holder,/friendsSheet/);
 if(fr){const n=(st.friends||[]).length;deco362(fr,"users","Friends",{val:n?String(n):"",mono:1});
  try{if(typeof due256=="function"&&due256()&&!fr.querySelector(".dot178")){const b=fr.querySelector(".lb362 b");if(b)b.insertAdjacentHTML("beforeend",DOT256)}}catch(e){}}
 const has=k=>{const p=SET269.page(k);return !!(p&&p.querySelector(".row"))};
 const g1=grp362(list,"h1",[prem,fr,newRow362("hd362","flame","Daily goal and reminder","SET269.open('daily')",{val:(+st.goal||30)+" XP",mono:1})]);
 grp362(list,"h2",[has("appearance")?newRow362("ha362","circle-half",APP362()?"Theme and haptics":"Theme","SET269.open('appearance')",{val:cap(st.theme||"dark")}):null,
  has("help")?newRow362("hh362","question","Help and legal","SET269.open('help')"):null]);
 /* Developer: owner only, the same gate as before (its rows only exist on owner devices); Author tools alone don't count */
 const dp=SET269.page("dev");const devRows=dp?[...dp.querySelectorAll(".row")].filter(r=>!/st\.dev=/.test(oc362(r))):[];
 if(devRows.length)grp362(list,"h3",[newRow362("hv362","wrench","Developer","SET269.open('dev')")]);
 if(g1)g1.dataset.hub362="1"}

/* sub-pages */
function pages362(pad){
 /* v297/v298 put Owner access next to Your ID or Restore progress, wherever those are: it belongs on Developer */
 try{const ow=document.getElementById("own297"),V0=SET269.page("dev");if(ow&&V0&&!V0.contains(ow)){const g=ow.parentElement;let a=V0.querySelector(':scope>.group[data-sec269="a"]')||sec269(V0,"a","");a.appendChild(ow);if(g&&g.matches(".group")&&!g.children.length)g.remove()}}catch(e){}
 /* Account and backup */
 const A=SET269.page("account");
 if(A&&!A.dataset.p362){A.dataset.p362="1";
  const h=A.querySelector(":scope>h1");if(h&&!A.querySelector(".st362"))h.insertAdjacentHTML("afterend",`<p class="st362" role="status"><i class="dot269"></i><span></span></p>`);
  const gs=document.getElementById("gsrow66"),who=byOc362(A,/whoSheet/),hs=document.getElementById("hsrow"),id=document.getElementById("tst270"),del=document.getElementById("del136");
  deco362(gs,"google-logo",null);
  let wn="";try{wn=whoName(st.who)}catch(e){}
  if(who)deco362(who,"identification-card","About you",{val:wn||"Add"});
  if(hs&&A.contains(hs))deco362(hs,"device-mobile","Add to Home Screen",{noVal:1});
  if(id){deco362(id,"hash","Your ID",{val:shortId362()||"Not yet",mono:1,noChev:1});
   if(uid270()&&!id.querySelector(".chip362"))id.insertAdjacentHTML("beforeend",`<span class="chip362" role="button" tabindex="0" aria-label="Copy your ID" onclick="event.stopPropagation();cpId362()" onkeydown="if(event.key=='Enter'||event.key==' '){event.preventDefault();event.stopPropagation();cpId362()}">${ph362("copy")}Copy</span>`)}
  const mp=SET269.page("move");
  const mv=mp&&mp.querySelector(".row")?newRow362("mv362","arrows-left-right","Move to another device","SET269.open('move')"):null;
  const first=A.querySelector(":scope>.group");
  grp362(A,"main",[gs,mv,who,hs&&A.contains(hs)?hs:null,id],first);
  /* rows another layer put here stay, after the card; Delete is last, alone */
  A.querySelectorAll(":scope>.group:not(.g362)").forEach(g=>{if(g.querySelector(".row")&&!g.contains(del))g.classList.add("g362")});
  if(del){deco362(del,"trash",null);const g=del.closest(".group");if(g){g.classList.remove("g362");g.classList.add("gdel362");A.appendChild(g)}}
  st362(pad)}
 /* Move progress (from Account and backup) */
 const M=SET269.page("move");
 if(M&&!M.dataset.p362){M.dataset.p362="1";
  const bk=M.querySelector(".bk269");if(bk){bk.innerHTML=CHEV362()+"Account";bk.setAttribute("aria-label","Back to Account and backup")}
  const h=M.querySelector(":scope>h1");if(h&&!M.querySelector(".sub362"))h.insertAdjacentHTML("afterend",`<p class="sub362">Your XP, streak and finished lessons, on another phone or browser.</p>`);
  const cp=document.getElementById("cprow28"),rs=document.getElementById("rsrow27");
  deco362(cp,"copy","Copy my progress code");deco362(rs,"clipboard-text","Paste a progress code");
  grp362(M,"main",[cp,rs],M.querySelector(":scope>.group"))}
 /* Daily goal and reminder */
 const D=SET269.page("daily");
 if(D&&!D.dataset.p362){D.dataset.p362="1";
  const old=document.getElementById("goal269");if(old)old.remove();
  const gr=document.createElement("div");gr.className="row r362 col362";gr.id="goal362";
  gr.innerHTML=`<span class="hd362"><span class="ic362">${ph362("target")}</span><b>Daily goal (XP)</b></span>${seg362("Daily goal in XP",(typeof GOALS!="undefined"?GOALS:[[10],[30],[60],[100]]).map(g=>[g[0],String(g[0])]),+st.goal||30,"goal362","full mono")}`;
  const h=D.querySelector(":scope>h1");const g=grp362(D,"goal",[gr]);if(h&&g)h.after(g);
  /* v228's reminder group stays right after #phone220 (v327 finds the time input as "#phone220 + .group") */
  const ph=document.getElementById("phone220"),pg=ph&&ph.nextElementSibling&&ph.nextElementSibling.matches(".group")?ph.nextElementSibling:null;
  if(pg){pg.classList.add("g362");
   const rr=byOc362(pg,/remSet/),rt=[...pg.querySelectorAll(".row")].find(r=>r.querySelector("input[type=time]"));
   deco362(rr,"bell","Daily reminder");deco362(rt,"clock","Reminder time");D.appendChild(ph);D.appendChild(pg)}
  D.querySelectorAll(":scope>.group:not(.g362)").forEach(x=>x.classList.add("g362"))}
 /* Theme and haptics */
 const T=SET269.page("appearance");
 if(T&&!T.dataset.p362){T.dataset.p362="1";
  const gone=SET269.page("gone")||T;
  const th=byOc362(T,/themeSheet/);if(th){const gg=th.parentElement;gone.appendChild(th);if(gg&&gg!==gone&&!gg.children.length)gg.remove()}
  const hp=byOc362(T,/hapSet/);
  const tr=document.createElement("div");tr.className="row r362";tr.id="theme362";
  tr.innerHTML=`<span class="ic362">${ph362("circle-half")}</span><span class="lb362"><b>Theme</b></span>${seg362("Theme",[["dark","Dark"],["light","Light"],["system","System"]],st.theme||"dark","th362")}`;
  const rest=[...T.querySelectorAll(":scope>.group .row")].filter(r=>r!==hp);
  const h=T.querySelector(":scope>h1");const g=grp362(T,"main",[tr].concat(rest));if(h&&g)h.after(g);
  if(hp){const gg=hp.parentElement;gone.appendChild(hp);if(gg&&gg!==gone&&!gg.children.length)gg.remove();
   const hr=document.createElement("div");hr.className="row r362 col362";hr.id="hap362";
   hr.innerHTML=`<span class="hd362"><span class="ic362">${ph362("vibrate")}</span><b>Haptics</b></span>${seg362("Haptics",[[0,"Off"],[1,"Low"],[2,"Medium"],[3,"High"]],hapLv362(),"hapSet362","full")}`;
   grp362(T,"feel",[hr])}
  T.querySelectorAll(":scope>.group").forEach(x=>{if(!x.children.length)x.remove()})}
 /* Help and legal */
 const H=SET269.page("help");
 if(H&&!H.dataset.p362){H.dataset.p362="1";
  const fb=byOc362(H,/fbSheet/),nw=byOc362(H,/newsSheet/),sup=document.getElementById("sup290"),wl=document.getElementById("wlrow"),up=document.getElementById("uprow56");
  deco362(fb,"flag","Report a problem");
  deco362(nw,"sparkle","What’s new");
  if(sup){deco362(sup,"envelope-simple","Email support",{noVal:1,noChev:1});if(!sup.querySelector(".chip362"))sup.insertAdjacentHTML("beforeend",`<span class="chip362" aria-hidden="true">${ph362("copy")}Copy</span>`)}
  deco362(wl,"play-circle","Replay the intro",{noVal:1});
  deco362(up,"arrows-clockwise","Check for updates");
  const pv=byOc362(H,/privacy\.html/),tm=byOc362(H,/terms\.html/),lc=document.getElementById("lic290")||byOc362(H,/about\.html/);
  /* these open inside the app (same window, location.href), so they keep a chevron, not the open-outside arrow */
  deco362(pv,"lock-simple","Privacy policy");deco362(tm,"file-text","Terms of use");deco362(lc,"code","Open-source licences");
  const h=H.querySelector(":scope>h1");
  const known=[fb,nw,sup,wl,up,pv,tm,lc];
  const others=[...H.querySelectorAll(":scope>.group .row")].filter(r=>!known.includes(r));
  const g1=grp362(H,"main",[fb,nw,sup,wl,up].concat(others));if(h&&g1)h.after(g1);
  const g2=grp362(H,"legal",[pv,tm,lc]);if(g1&&g2)g1.after(g2);
  const ev=document.getElementById("ev34");if(ev&&g2)g2.after(ev);
  H.querySelectorAll(":scope>.group").forEach(x=>{if(!x.children.length)x.remove()})}
 /* Developer */
 const V=SET269.page("dev");
 if(V&&!V.dataset.p362){V.dataset.p362="1";
  const h=V.querySelector(":scope>h1");if(h&&!V.querySelector(".sub362"))h.insertAdjacentHTML("afterend",`<p class="sub362">Only on your devices.</p>`);
  V.querySelectorAll(":scope>.group").forEach(g=>{g.classList.add("g362");g.querySelectorAll(".row").forEach(r=>{const o=oc362(r);
   if(/tfSheet48/.test(o)){deco362(r,"check-square","Test recent fixes");const sm=r.querySelector("small"),n=sm&&/(\d+)/.exec(sm.textContent);if(n&&!r.querySelector(":scope>.val"))deco362(r,null,null,{val:n[1],mono:1})}
   else if(/ownSet298/.test(o))deco362(r,"key",null);
   else if(/st\.dev=/.test(o))deco362(r,"pencil-simple","Author tools");
   else if(r.closest("#anc175"))deco362(r,"cards",null);
   else if(/\b3D\b/.test(r.textContent))deco362(r,"cube",null);
   else if(r.closest("#f239"))deco362(r,"flask",null);
   else deco362(r,"check-square",null)})})}
 pad.querySelectorAll(".pg269>.group[data-m269]").forEach(g=>{if(!g.children.length)g.remove()})}

/* v56 redraws the Updates row in place (innerHTML): put its icon and name back */
try{const _up362=upPaint56;upPaint56=function(){const r=_up362.apply(this,arguments);try{const u=document.getElementById("uprow56");if(u&&u.closest(".pg269"))deco362(u,"arrows-clockwise","Check for updates")}catch(e){}return r}}catch(e){}

/* the backup line on the Account page mirrors the profile card's status (v269/v282/v296/v305 keep that one current) */
function st362(pad){try{const A=SET269.page("account"),line=A&&A.querySelector(".st362"),prof=pad.querySelector(".prof269");if(!line||!prof)return;
 const copy=()=>{try{const sp=prof.querySelector("small span"),dot=prof.querySelector(".dot269");line.querySelector("span").textContent=sp?sp.textContent:"";
  line.querySelector("i").classList.toggle("on",!!(dot&&dot.classList.contains("on")))}catch(e){}};
 copy();if(!prof.dataset.o362){prof.dataset.o362="1";new MutationObserver(copy).observe(prof,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["class"]})}}catch(e){}}

function draw362(){try{if(view!="settings")return;const pad=pad269();if(!pad||!pad.querySelector(":scope>.hub269"))return;
 pages362(pad);hub362(pad);
 pad.querySelectorAll(".pg269>.group").forEach(g=>{if(!g.id&&!g.querySelector(".row")&&!g.textContent.trim()&&!g.matches(".hsgroup"))g.remove()});
 const k=SET269.cur;if(k){const p=SET269.page(k);show269(p&&p.querySelector(".row")?k:null);if(!(p&&p.querySelector(".row")))SET269.cur=null}}catch(e){try{console.error("v362",e)}catch(x){}}}
try{const _set362=settings;settings=function(){const r=_set362.apply(this,arguments);draw362();
 /* v269's sweep runs in a microtask after settings(): lay out whatever it moved */
 try{queueMicrotask(()=>queueMicrotask(()=>{try{const pad=pad269();if(!pad||view!="settings")return;let again=false;
  pad.querySelectorAll(".pg269[data-p362]").forEach(p=>{if([...p.querySelectorAll(":scope>.group:not(.g362):not(.gdel362)")].some(g=>g.querySelector(".row"))){delete p.dataset.p362;again=true}});
  const hub=pad.querySelector(".hub269"),list=hub&&hub.querySelector(".cats269");if(list&&!list.querySelector("[data-hub362]")){delete hub.dataset.h362;again=true}
  if(again)draw362()}catch(e){}}))}catch(e){}
 return r}}catch(e){}

/* nested pages (Account → Move progress): browser back lands on the page below, not the hub */
window.addEventListener("popstate",()=>{try{if(view!="settings")return;const s=history.state&&history.state.s269;
 if(s&&s!==SET269.cur&&SET269.page(s)){SET269.cur=s;show269(s,"b");window.scrollTo(0,0)}}catch(e){}});

/* handlers */
window.goal362=function(n){try{n=+n;if(!(n>0))return;st.goal=n;save();settings()}catch(e){}};
window.th362=function(t){try{if(!/^(dark|light|system)$/.test(t))return;st.theme=t;save();applyTheme();settings()}catch(e){}};
window.hapSet362=function(v){try{v=+v;if(!(v>=0&&v<=3))return;if(v)st.hap362=v;st.haptics=v>0;save();settings()}catch(e){}};
window.cpId362=async function(){let ok=false;const t=(()=>{try{return idText270()}catch(e){return uid270()}})();
 try{await navigator.clipboard.writeText(t);ok=true}catch(e){}
 if(!ok){try{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(a);a.select();ok=document.execCommand("copy");a.remove()}catch(e){}}
 try{toast48(ok?"Copied":"Couldn’t copy. Tap the row to see your ID.")}catch(e){}};

/* ---------- 3. the avatar opens Settings; the You sheet is gone ---------- */
try{youSheet255=function(){try{SET269.cur=null}catch(e){}try{if(document.querySelector("#scrim.in,.scrim.in"))closeSheet(true)}catch(e){}
 settings();try{window.scrollTo(0,0)}catch(e){}}}catch(e){}
try{const _sh362=shell;shell=function(){const r=_sh362.apply(this,arguments);
 try{const a=document.querySelector(".you255");if(a)a.setAttribute("aria-label","Settings")}catch(e){}return r}}catch(e){}

/* ---------- 4. the week view shows the goal; it's set in Settings ---------- */
try{const _ss362=streakSheet;streakSheet=function(){const r=_ss362.apply(this,arguments);
 try{const sh=document.querySelector("#scrim .sheet");if(sh){const g=sh.querySelector(".goals");if(g)g.remove();
  [...sh.querySelectorAll("p.kick")].forEach(k=>{if(/^\s*Daily goal\s*$/.test(k.textContent))k.remove()})}}catch(e){}return r}}catch(e){}

/* ---------- 5. haptic levels (app) ---------- */
try{if(st&&st.hap362==null)st.hap362=st.haptics===false?0:3}catch(e){}
(function(){try{const C=window.Capacitor;if(!APP362()||!C||typeof C.nativePromise!="function")return;const np=C.nativePromise;
 C.nativePromise=function(p,m,o){try{if(p==="Haptics"){const lv=hapLv362();
   if(lv===0)return Promise.resolve();
   if(lv===1&&(m==="impact"||m==="notification"||m==="vibrate"))return np.call(this,p,"impact",{style:"LIGHT"});
   if(lv===3&&m==="impact"){const s=o&&o.style;return np.call(this,p,"impact",Object.assign({},o,{style:s==="MEDIUM"||s==="HEAVY"?"HEAVY":"MEDIUM"}))}}}catch(e){}
  return np.apply(this,arguments)}}catch(e){}})();

/* ---------- 6. One new lesson a day: off for everyone, for good ---------- */
const od362=o=>{try{if(o&&o.oneday)o.oneday=0}catch(e){}return o};
try{od362(st)}catch(e){}
try{const _mp362=mergeP28;mergeP28=function(){return od362(_mp362.apply(this,arguments))}}catch(e){}
try{const _al362=applyLocal28;applyLocal28=function(){const r=_al362.apply(this,arguments);od362(st);return r}}catch(e){}
try{const _gn362=gateNew;gateNew=function(){od362(st);return _gn362.apply(this,arguments)}}catch(e){}
try{const _le362=learn;learn=function(){od362(st);return _le362.apply(this,arguments)}}catch(e){}
try{const _ho362=home;home=function(){od362(st);return _ho362.apply(this,arguments)}}catch(e){}

/* ---------- 7. old paths in text ---------- */
function path362(s){if(typeof s!="string"||s.indexOf("Settings")<0)return s;
 return s.replace(/Settings → (?:Progress|Account and progress) → Copy progress code there and Restore progress here/g,"Settings → Account and backup → Move to another device: copy the code there and paste it here")
  .replace(/Settings → (?:Progress|Account and progress) → Copy progress code, then Restore progress on the new phone/g,"Settings → Account and backup → Move to another device: copy the code, then paste it on the new phone")
  .replace(/Settings → (?:Progress|Account and progress) → (?:Copy progress code|Restore progress)/g,"Settings → Account and backup → Move to another device")
  .replace(/Settings → (?:Progress|Account and progress)/g,"Settings → Account and backup")
  .replace(/Settings → (?:Help and feedback|Privacy and legal)/g,"Settings → Help and legal")
  .replace(/Settings → Replay intro/g,"Settings → Help and legal → Replay the intro")}
window.path362=path362;
try{const _sh362b=sheet;sheet=function(h){try{if(typeof h=="string")arguments[0]=path362(h)}catch(e){}return _sh362b.apply(this,arguments)}}catch(e){}
try{const _sc362=sorryCopy43;sorryCopy43=async function(){const r=await _sc362.apply(this,arguments);try{const m=document.getElementById("sorrym43");if(m)m.textContent=path362(m.textContent)}catch(e){}return r}}catch(e){}
try{NEWS.forEach(n=>{if(n&&Array.isArray(n.t))n.t=n.t.map(path362)})}catch(e){}

try{NEWS.unshift({d:"2026-12-17",t:["Settings is simpler: tap your picture at the top to open it. Your stats sit on the profile card, and every setting has one place.","Set your daily XP goal in Settings → Daily goal and reminder. Your week view still shows how far you are.","Settings → Account and backup → Move to another device copies or pastes your progress code."].concat(APP362()?["Haptics have four levels: Off, Low, Medium and High (Settings → Theme and haptics)."]:[])})}catch(e){}
try{TF48.unshift({b:"b362",k:"set362",t:"Settings round 2",c:"Tap your avatar: Settings opens straight away (no You sheet). Profile card shows XP, Streak, Best, Lessons. Cards: Premium (Unlock or Active), Friends, Daily goal and reminder; Theme and haptics, Help and legal; Developer. Icons have no border, one row per thing. Haptics Off, Low, Medium, High: Low softer, High firmer. One new lesson a day is gone.",go:["settings"]})}catch(e){}
