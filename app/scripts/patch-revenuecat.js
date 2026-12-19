// RevenueCat's Capacitor plugin (15.1.0) pins capacitor-swift-pm 8.x, which cannot resolve next to Capacitor 9.
// This points its Package.swift at the same Capacitor package the other plugins use (ionic-team/capacitor, 9.x).
// Runs after npm install / npm ci. Safe to run twice. Fails loudly if the file changes shape, so CI shows it.
const fs = require("fs"), path = require("path");
const f = path.join(__dirname, "..", "node_modules", "@revenuecat", "purchases-capacitor", "Package.swift");
if (!fs.existsSync(f)) { console.log("patch-revenuecat: plugin not installed, nothing to do"); process.exit(0); }
let s = fs.readFileSync(f, "utf8");
if (s.includes("ionic-team/capacitor.git")) { console.log("patch-revenuecat: already patched"); process.exit(0); }
const a = '.package(url: "https://github.com/ionic-team/capacitor-swift-pm.git", from: "8.0.0")';
if (!s.includes(a)) { console.error("patch-revenuecat: Package.swift changed shape; update scripts/patch-revenuecat.js"); process.exit(1); }
s = s.replace(a, '.package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0")')
     .replace(/package: "capacitor-swift-pm"/g, 'package: "capacitor"');
if (s.includes("capacitor-swift-pm")) { console.error("patch-revenuecat: capacitor-swift-pm still referenced"); process.exit(1); }
fs.writeFileSync(f, s);
console.log("patch-revenuecat: patched Package.swift for Capacitor 9");
