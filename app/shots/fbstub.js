/* Firebase stand-in for the iOS screenshots run (deploy/ios.yml job "shots"). NEVER part of the shipped app.
   app/shots/inject.py puts this file into the runner's copy of the page in place of fbsdk.js; nothing else loads it.
   Same idea as tools/mockfb.js (the local checks' mock): window.FBSDK with an anonymous user and an in-memory store, so
   fbnet.js boots "connected" and every progress / stats / feedback write stays in this page. No network call is made.
   Also refuses fetch() to Firebase and Google hosts (v296 probes firestore.googleapis.com when Settings opens), and says
   so on the console (TOLSHOT-BLOCK) so the run log shows it. Contains no keys, ids or user data. */
(function () {
  "use strict";
  var store = {};
  var U = { uid: "shots-sim-user", isAnonymous: true, providerData: [], getIdToken: function () { return Promise.resolve("shots") } };
  var A = { currentUser: null, authStateReady: function () { return Promise.resolve() } };
  var snap = function (r) { return { exists: function () { return r in store }, data: function () { return store[r] } } };
  window.FBSDK = {
    initializeApp: function () { return {} },
    getAuth: function () { return A },
    initializeAuth: function () { return A },
    signInAnonymously: function () { A.currentUser = U; return Promise.resolve({ user: U }) },
    onAuthStateChanged: function () { return function () {} },
    setPersistence: function () { return Promise.resolve() },
    browserLocalPersistence: {}, indexedDBLocalPersistence: {},
    getFirestore: function () { return {} },
    doc: function (fs) { return Array.prototype.slice.call(arguments, 1).join("/") },
    getDoc: function (r) { return Promise.resolve(snap(r)) },
    setDoc: function (r, o) { store[r] = o; return Promise.resolve() },
    deleteDoc: function (r) { delete store[r]; return Promise.resolve() },
    onSnapshot: function (r, cb) { setTimeout(function () { cb(snap(r)) }, 0); return function () {} }
  };
  window.TOL_SHOTS_STORE = store;
  var BLOCK = /(^|\.)(googleapis\.com|gstatic\.com|google\.com|firebaseapp\.com|firebaseio\.com|firebase\.google\.com|googletagmanager\.com|google-analytics\.com)$/i;
  var f0 = window.fetch;
  if (typeof f0 === "function") {
    window.fetch = function (input) {
      var u = "";
      try { u = typeof input === "string" ? input : (input && input.url) || String(input) } catch (e) {}
      var host = "";
      try { host = new URL(u, location.href).hostname } catch (e) {}
      if (host && BLOCK.test(host)) {
        try { console.log("TOLSHOT-BLOCK " + host) } catch (e) {}
        return Promise.reject(new TypeError("blocked in the screenshots build: " + host));
      }
      return f0.apply(this, arguments);
    };
  }
})();
