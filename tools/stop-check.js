// Stop hook (fast, ~0.2 s): blocks "done" if a changed or new .js file has a syntax error or version.json is invalid.
// Heavy checks stay manual: python tools/check.py all | cards course "<name>".
// Exit 2 + stderr = Claude is told to fix it before finishing.
const { execSync } = require("child_process");
const fs = require("fs");
const root = execSync("git rev-parse --show-toplevel", { encoding: "utf8" }).trim();
process.chdir(root);
const out = execSync("git status --porcelain --untracked-files=all", { encoding: "utf8" });
const files = out.split("\n").filter(Boolean).map(l => l.slice(3).replace(/^"|"$/g, "").replace(/.* -> /, ""));
const errs = [];
for (const f of files) {
  if (!fs.existsSync(f)) continue; // deleted
  if (/\.js$/.test(f) && !f.startsWith("tools/icon-royal/")) {
    try { execSync(`node --check "${f}"`, { stdio: "pipe" }); }
    catch (e) { errs.push(f + ": " + String(e.stderr || e.message).split("\n").slice(0, 4).join(" | ")); }
  }
  if (f === "version.json") {
    try { JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { errs.push("version.json: invalid JSON"); }
  }
}
if (errs.length) { console.error("Stop check failed:\n" + errs.slice(0, 10).join("\n")); process.exit(2); }
