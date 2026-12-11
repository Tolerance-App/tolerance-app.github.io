/* ===== Firebase backend for Tolerance (2026-11-16) =====
   The app already talks to a tiny storage interface: claude.use("db"/"user"),
   db.doc(p).get()/.set(), db.collection("people").onSnapshot(), user.id()/can()/profiles().
   This file provides exactly that interface, backed by Firebase, and defines it BEFORE the
   app boots. Nothing else in the app has to change.

   Why this fixes the resets: every visitor gets an anonymous Firebase account on first open,
   so everyone has a cloud copy of their progress - not just people with special access.
   Redeploying the site never touches it. */
(function () {
  "use strict";
  var CFG = {
    apiKey: "AIzaSyAWUOQLmKE26fCbYYNNuc1VffDaWgqrpCE",
    authDomain: "tolerance-fe244.firebaseapp.com",
    projectId: "tolerance-fe244",
    storageBucket: "tolerance-fe244.firebasestorage.app",
    messagingSenderId: "1009554687061",
    appId: "1:1009554687061:web:d2caeebf8155b19a0540dc"
  };
  /* Launch plan Phase 0: the staging site (separate origin, tolerance-staging.github.io) must never write to the real
     project (stats in ev/, flags in fb/). It uses the tolerance-staging Firebase project; until Seth creates it and its
     web config is pasted below, staging runs offline (boot fails cleanly, the app keeps local progress only). */
  var CFG_STAGING = null;
  if (/(^|\.)tolerance-staging\.github\.io$/.test(location.hostname)) CFG = CFG_STAGING;
  var SDK = "https://www.gstatic.com/firebasejs/13.4.0/";

  var FB = { ready: null, uid: null, err: "", db: null, auth: null, fs: null };
  window.TOLFB = FB;

  /* b274: inside the iOS app (Capacitor WKWebView, origin capacitor://localhost) the cloud never connected on
     TestFlight 1.0.0 (8). getAuth() is the browser entry point: it registers browserPopupRedirectResolver, which on iOS
     loads apis.google.com/js/api.js and a hidden firebaseapp.com iframe before auth finishes starting up, a known way
     for auth to stall in web views (firebase-js-sdk #5019; firebase.google.com/docs/auth/web/custom-dependencies).
     The app has no Google sign-in, so it uses initializeAuth with no popup/redirect resolver, IndexedDB first (where
     getAuth keeps its session, so a session an earlier build saved is still found), then localStorage.
     The website is untouched: same getAuth, same persistence, no timeout. window.Capacitor is injected by the native
     shell at document start, so it exists before this file runs. */
  var NATIVE = (function () { try { var C = window.Capacitor; return !!(C && C.isNativePlatform && C.isNativePlatform()) } catch (e) { return false } })();
  var AUTH_WAIT = 20000;          /* app only: give up on this try (and say why) after 20 s; the sign-in keeps going */
  var inst = null, authP = null;
  FB.native = NATIVE; FB.state = "idle"; FB.booting = false; FB.tries = 0; FB.lastOk = 0; FB.lastErr = "";
  function setState(s) {
    FB.state = s;
    try { window.dispatchEvent(new CustomEvent("tolfb", { detail: s })) } catch (e) {}
  }
  function codeOf(e) { return String((e && (e.code || e.message)) || "error").replace(/^auth\//, "").slice(0, 60) }
  /* records the last Firestore result for the app's "Cloud:" line; passes the result or error through unchanged */
  function track(p) {
    return p.then(function (v) { FB.lastOk = Date.now(); FB.lastErr = ""; return v },
                  function (e) { FB.lastErr = codeOf(e); throw e });
  }
  function timeout(p, ms, code) {
    return new Promise(function (res, rej) {
      var t = setTimeout(function () { var e = new Error(code); e.code = code; rej(e) }, ms);
      p.then(function (v) { clearTimeout(t); res(v) }, function (e) { clearTimeout(t); rej(e) });
    });
  }

  /* b135: a friend card is written by someone else, so only these fields, with these types, reach the app
     (the Friends sheet used to put streak into the page as is). */
  function cleanPerson(d) {
    d = d || {};
    var str = function (v, n) { return typeof v == "string" ? v.slice(0, n) : "" };
    var num = function (v) { v = Number(v); return isFinite(v) && v >= 0 ? Math.floor(v) : 0 };
    return { streak: num(d.streak), xp: num(d.xp), last: str(d.last, 20), today: str(d.today, 20), title: str(d.title, 200), nick: str(d.nick, 30), at: str(d.at, 600) };
  }

  function friendIds() {
    try { return (st.friends || []).filter(function (x) { return typeof x == "string" }).slice(0, 200) }
    catch (e) { return [] }
  }

  async function boot() {
    /* fbsdk.js (bundled alongside this file) defines window.FBSDK. Falling back to the
       CDN only helps where that file is missing; some sandboxes block the CDN. */
    if (!CFG) throw new Error("staging: no Firebase config yet, running offline");
    var S = window.FBSDK;
    if (!S) {
      var a = await import(SDK + "firebase-app.js"), b = await import(SDK + "firebase-auth.js"), c = await import(SDK + "firebase-firestore.js");
      S = Object.assign({}, a, b, c);
    }
    var appMod = S, authMod = S, fsMod = S;
    /* b274: made once, so a retry in the app reuses them (initializeApp/initializeAuth can only run once per page) */
    if (!inst) inst = {};
    if (!inst.app) inst.app = appMod.initializeApp(CFG);
    var app = inst.app;
    if (!inst.auth) inst.auth = (NATIVE && authMod.initializeAuth)
      ? authMod.initializeAuth(app, { persistence: [authMod.indexedDBLocalPersistence, authMod.browserLocalPersistence] })
      : authMod.getAuth(app);
    var auth = inst.auth;
    if (!inst.fs) inst.fs = fsMod.getFirestore(app);
    var fs = inst.fs;
    FB.auth = authMod; FB.fs = fsMod;

    /* Wait until Firebase has finished restoring any account already saved on this device.
       Only if there is none do we create one. (Racing this would create a second, empty
       account and strand the first one's progress.) Default persistence is IndexedDB,
       falling back to localStorage: it survives reloads and every new version of the site. */
    /* b274: one sign-in at a time. A retry after a timeout waits on the same attempt rather than starting a second
       one, so a slow first start can never create a second anonymous account. Only a real failure clears it. */
    if (!authP) {
      var p = (async function () {
        try { if (auth.authStateReady) await auth.authStateReady() } catch (e) {}
        var u = auth.currentUser;
        if (!u) u = (await authMod.signInAnonymously(auth)).user;
        return u;
      })();
      authP = p;
      p.catch(function () { if (authP === p) authP = null });
      /* app: a sign-in that finishes after this try gave up connects by itself */
      if (NATIVE) p.then(function () { if (!FB.db && !FB.booting) start() }, function () {});
    }
    var user = NATIVE ? await timeout(authP, AUTH_WAIT, "auth-timeout") : await authP;
    FB.uid = user.uid;

    var docRef = function (p) { return fsMod.doc.apply(null, [fs].concat(String(p).split("/"))) };

    var db = {
      doc: function (p) {
        var r = docRef(p);
        return {
          get: async function () {
            var s = await track(fsMod.getDoc(r));
            return { exists: s.exists(), data: function () { return s.data() } };
          },
          set: function (o) { return track(fsMod.setDoc(r, o)) },
          delete: function () { return track(fsMod.deleteDoc(r)) }
        };
      },
      collection: function (p) {
        return {
          /* The app asks for the whole "people" collection and filters to friends itself.
             Here we watch only the friends' own documents plus this device's, so nobody
             reads strangers' rows and the read count stays tiny. */
          onSnapshot: function (cb, errCb) {
            if (p !== "people") { if (errCb) errCb({ code: "unsupported" }); return function () {} }
            var offs = [], cache = {}, key = "";
            var emit = function () {
              cb({ docs: Object.keys(cache).map(function (id) {
                return { id: id, data: function () { return cache[id] } };
              }) });
            };
            var wire = function () {
              var ids = friendIds().concat([FB.uid]).filter(function (v, i, a) { return a.indexOf(v) === i });
              var k = ids.join(",");
              if (k === key) return;
              key = k;
              offs.forEach(function (f) { try { f() } catch (e) {} });
              offs = []; cache = {};
              ids.forEach(function (id) {
                try {
                  offs.push(fsMod.onSnapshot(docRef("people/" + id), function (s) {
                    if (s.exists()) cache[id] = cleanPerson(s.data()); else delete cache[id];
                    emit();
                  }, function (e) { if (errCb) errCb({ code: (e && e.code) || "error" }) }));
                } catch (e) {}
              });
              emit();
            };
            wire();
            var t = setInterval(wire, 4000);
            document.addEventListener("visibilitychange", function () { if (!document.hidden) wire() });
            return function () { clearInterval(t); offs.forEach(function (f) { try { f() } catch (e) {} }) };
          }
        };
      }
    };

    var userApi = {
      id: async function () { return FB.uid },
      me: async function () { return { id: FB.uid } },
      can: async function () { return true },
      isOwner: function () { return false },
      canEdit: function () { return false },
      /* No Google profiles here on purpose: friends show the name they chose in the app. */
      profiles: async function () { return {} }
    };

    FB.db = db;
    return { db: db, user: userApi };
  }

  /* The app asks for storage through use("db") / use("user").
     On the standalone site nothing else defines window.claude, so we provide it.
     Inside a claude.ai artifact the platform owns window.claude and would replace this,
     so the app is pointed at TOLFB.use instead. Both call the same code. */
  function start() {
    FB.booting = true; FB.tries++; setState("connecting");
    FB.ready = boot().then(function (r) {
      FB.booting = false; FB.err = ""; setState("connected"); return r;
    }, function (e) {
      FB.booting = false;
      FB.err = (e && (e.code || e.message)) || "error";
      console.warn("[tolerance] cloud save unavailable:", FB.err);
      setState("offline");
      return null;
    });
    return FB.ready;
  }
  FB.use = function (name) {
    if (!FB.ready) start();
    return FB.ready.then(function (r) { return r ? r[name] || null : null });
  };
  /* b274: the app calls this when it comes back to the foreground or online and the cloud isn't connected yet.
     Resolves to the same {db,user} as use(), or null. The website never calls it. */
  FB.retry = function () {
    if (FB.booting || FB.db) return FB.ready || Promise.resolve(null);
    return start();
  };
  try {
    if (!window.claude || typeof window.claude.use != "function") {
      window.claude = window.claude || {};
      window.claude.use = FB.use;
    }
  } catch (e) {}
})();
