/* ===== v222 (2026-12-06): break-it tool fixes =====
   Seth: "Can we make a tool that tries to break the app? … on 20 different phones all at once to find backdoors."
   tools/breakit.py (rules attacks in the Firestore emulator, poisoned outside data, monkey testing on the device
   profiles) found one app bug, fixed here, and one rules gap, fixed in firestore.rules (published by hand).
   1. A save with wrong field types crashed every start (boot222.js repairs the types before the base script runs).
      Its note becomes an error report, like boot135.js's, so it shows on flags.html. */
FB.ver="b222";
try{(window.BOOT222||[]).forEach(m=>err135Add(m,""))}catch(e){}  // v135 already drained ERRQ135, so report directly
