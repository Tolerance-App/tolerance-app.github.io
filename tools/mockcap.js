/* Fake Capacitor for check.py --app (and progress_test.py): makes APP.native true and logs plugin calls in window.CAPLOG.
   Preferences is backed by localStorage key "mockprefs" so it survives a reload. */
(function(){
  window.CAPLOG = [];
  var log = function (p, m, a) { window.CAPLOG.push([p, m, a === undefined ? null : a]); };
  var read = function () { try { return JSON.parse(localStorage.getItem("mockprefs") || "{}"); } catch (e) { return {}; } };
  var write = function (o) { try { localStorage.setItem("mockprefs", JSON.stringify(o)); } catch (e) {} };
  var stub = function (name, results) {
    return new Proxy({}, { get: function (_, m) { return function (a) { log(name, m, a); return Promise.resolve((results || {})[m] || {}); }; } });
  };
  window.Capacitor = {
    isNativePlatform: function () { return true; },
    getPlatform: function () { return "ios"; },
    Plugins: {
      Preferences: {
        get: function (a) { log("Preferences", "get", a); var v = read()[a.key]; return Promise.resolve({ value: v === undefined ? null : v }); },
        set: function (a) { log("Preferences", "set", a.key); var o = read(); o[a.key] = a.value; write(o); return Promise.resolve(); },
        remove: function (a) { log("Preferences", "remove", a); var o = read(); delete o[a.key]; write(o); return Promise.resolve(); }
      },
      Browser: stub("Browser"),
      Haptics: stub("Haptics"),
      LocalNotifications: stub("LocalNotifications", { requestPermissions: { display: "granted" }, checkPermissions: { display: "granted" }, getPending: { notifications: [] } })
    }
  };
})();
