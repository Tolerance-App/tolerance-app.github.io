// Attack tests for firestore.rules, run inside the Firestore emulator by `python tools/breakit.py rules`.
// Nothing here touches the live project: the emulator loads ../../firestore.rules (the repo copy, which may be ahead
// of what's published by hand in the console).
//
// Each line is one thing an attacker with the public web config could try, skipping the app entirely.
//   deny(...)  must be refused by the rules. If it goes through, that's a hole.
//   allow(...) a control: something the real app does. If it's refused, the app is broken (or the test is wrong),
//              and it also proves the deny tests aren't passing for a silly reason.
// Output: one line per failure, then a count. Exit code 1 on any failure.
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, query, where } from "firebase/firestore";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const RULES = readFileSync(fileURLToPath(new URL("../../firestore.rules", import.meta.url)), "utf8");
const [host, port] = (process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8789").split(":");
const env = await initializeTestEnvironment({ projectId: "demo-breakit", firestore: { rules: RULES, host, port: +port } });

const A = "attackeeAAAAAAAAAAAAAAAAAAA1", B = "attackerBBBBBBBBBBBBBBBBBBBB2";
const ADMIN = (RULES.match(/uid in \['([^']+)'/) || [])[1];  // first id in isAdmin()
const db = uid => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore();
const big = n => "x".repeat(n);
const P = (o = {}) => ({ st: "{}", ts: 1, ...o });  // the shape the app writes to progress (st is a JSON string)
const EV = (uid, o = {}) => ({ u: uid, k: "lesson", id: "mech1", t: "Stress", sub: "mech", br: "mm", lv: 1, n: 8, sc: 7,
  pass: true, sec: 90, ok: ["mech1#0"], miss: [], end: "quit", at: 3, v: "b184", d: "2026-12-06", ts: 1, ...o });

// Seed what the attacks aim at (rules off, like data already in the database).
await env.withSecurityRulesDisabled(async c => {
  const f = c.firestore();
  await setDoc(doc(f, `data/users/${A}/progress`), P({ st: '{"xp":500}' }));
  await setDoc(doc(f, `data/users/${A}/progress_bak`), P());
  await setDoc(doc(f, `people/${A}`), { nick: "Ann", xp: 500, streak: 3 });
  await setDoc(doc(f, `fb/${A}`), { items: [{ t: "private feedback" }], n: 1, last: 1 });
  await setDoc(doc(f, `ev/${A}_seed1`), EV(A));
  await setDoc(doc(f, `fbtri/${A}_1`), { s: "open" });
});

const T = [];
const deny = (name, fn) => T.push({ name, fn, want: "deny" });
const allow = (name, fn) => T.push({ name, fn, want: "allow" });

// ---- controls: what the app really does ----
allow("owner writes own progress", () => setDoc(doc(db(A), `data/users/${A}/progress`), P()));
allow("owner reads own progress", () => getDoc(doc(db(A), `data/users/${A}/progress`)));
allow("owner writes own progress_bak", () => setDoc(doc(db(A), `data/users/${A}/progress_bak`), P()));
allow("friend reads one friend card by id", () => getDoc(doc(db(B), `people/${A}`)));
allow("owner writes a valid friend card", () => setDoc(doc(db(B), `people/${B}`), { nick: "Bo", xp: 1, streak: 0, last: "2026-12-06", today: "1", title: "Lesson" }));
allow("owner writes own feedback", () => setDoc(doc(db(B), `fb/${B}`), { items: [{ t: "hi" }], n: 1, last: 1 }));
allow("owner creates a valid ev record", () => setDoc(doc(db(B), `ev/${B}_abc123`), EV(B)));
allow("owner lists own ev records (delete account)", () => getDocs(query(collection(db(A), "ev"), where("u", "==", A))));
if (ADMIN) {
  allow("admin reads all ev", () => getDocs(collection(db(ADMIN), "ev")));
  allow("admin lists people", () => getDocs(collection(db(ADMIN), "people")));
  allow("admin reads a user's feedback", () => getDoc(doc(db(ADMIN), `fb/${A}`)));
}

// ---- progress: private to its owner ----
deny("signed-out read of someone's progress", () => getDoc(doc(db(null), `data/users/${A}/progress`)));
deny("stranger reads someone's progress", () => getDoc(doc(db(B), `data/users/${A}/progress`)));
deny("stranger reads someone's progress backup", () => getDoc(doc(db(B), `data/users/${A}/progress_bak`)));
deny("stranger overwrites someone's progress (wipe)", () => setDoc(doc(db(B), `data/users/${A}/progress`), P()));
deny("stranger deletes someone's progress", () => deleteDoc(doc(db(B), `data/users/${A}/progress`)));
deny("stranger lists someone's data folder", () => getDocs(collection(db(B), `data/users/${A}`)));
deny("owner uses account as free storage (other doc name)", () => setDoc(doc(db(A), `data/users/${A}/stash`), { blob: big(1000) }));
deny("owner writes a sub-collection under progress", () => setDoc(doc(db(A), `data/users/${A}/progress/x/y`), { a: 1 }));
deny("anyone writes data/users itself", () => setDoc(doc(db(A), `data/x`), { a: 1 }));

// ---- friend cards: one by id, owner writes typed fields only ----
deny("signed-out reads a friend card", () => getDoc(doc(db(null), `people/${A}`)));
deny("stranger lists every friend card (scrape)", () => getDocs(collection(db(B), "people")));
deny("stranger overwrites someone's friend card", () => setDoc(doc(db(B), `people/${A}`), { nick: "hacked" }));
deny("stranger deletes someone's friend card", () => deleteDoc(doc(db(B), `people/${A}`)));
deny("friend card with an extra field", () => setDoc(doc(db(B), `people/${B}`), { nick: "Bo", admin: true }));
deny("friend card nick over 30 chars", () => setDoc(doc(db(B), `people/${B}`), { nick: big(31) }));
deny("friend card nick not a string", () => setDoc(doc(db(B), `people/${B}`), { nick: { html: "<b>" } }));
deny("friend card xp as HTML string", () => setDoc(doc(db(B), `people/${B}`), { xp: "<img src=x onerror=alert(1)>" }));
deny("friend card streak as HTML string", () => setDoc(doc(db(B), `people/${B}`), { streak: "<script>alert(1)</script>" }));
deny("friend card title over 200 chars", () => setDoc(doc(db(B), `people/${B}`), { title: big(201) }));
deny("friend card last over 20 chars", () => setDoc(doc(db(B), `people/${B}`), { last: big(21) }));
deny("friend card today not a string", () => setDoc(doc(db(B), `people/${B}`), { today: 5 }));

// ---- feedback: private, fixed shape ----
deny("stranger reads someone's feedback", () => getDoc(doc(db(B), `fb/${A}`)));
deny("stranger overwrites someone's feedback", () => setDoc(doc(db(B), `fb/${A}`), { items: [], n: 0, last: 0 }));
deny("stranger deletes someone's feedback", () => deleteDoc(doc(db(B), `fb/${A}`)));
deny("signed-out writes feedback", () => setDoc(doc(db(null), `fb/${A}`), { items: [], n: 0, last: 0 }));
deny("feedback with an extra field", () => setDoc(doc(db(B), `fb/${B}`), { items: [], n: 0, last: 0, x: 1 }));
deny("feedback items not a list", () => setDoc(doc(db(B), `fb/${B}`), { items: "spam", n: 0, last: 0 }));
deny("feedback over 200 items", () => setDoc(doc(db(B), `fb/${B}`), { items: Array(201).fill(1), n: 0, last: 0 }));

// ---- lesson stats: append-only, about yourself ----
deny("signed-out creates an ev record", () => setDoc(doc(db(null), `ev/${B}_abc`), EV(B)));
deny("ev record under someone else's id prefix", () => setDoc(doc(db(B), `ev/${A}_abc`), EV(B)));
deny("ev record claiming to be someone else (u)", () => setDoc(doc(db(B), `ev/${B}_abc2`), EV(A)));
deny("ev id with capitals/odd chars", () => setDoc(doc(db(B), `ev/${B}_ABC`), EV(B)));
deny("ev record with an extra field", () => setDoc(doc(db(B), `ev/${B}_abc3`), EV(B, { x: 1 })));
deny("ev record without ts", () => { const e = EV(B); delete e.ts; return setDoc(doc(db(B), `ev/${B}_abc4`), e) });
deny("ev k over 20 chars", () => setDoc(doc(db(B), `ev/${B}_abc5`), EV(B, { k: big(21) })));
deny("ev id over 120 chars", () => setDoc(doc(db(B), `ev/${B}_abc6`), EV(B, { id: big(121) })));
deny("ev ok list over 40", () => setDoc(doc(db(B), `ev/${B}_abc7`), EV(B, { ok: Array(41).fill("a#1") })));
deny("ev ok entry ~900 KB (quota/storage abuse)", () => setDoc(doc(db(B), `ev/${B}_abc8`), EV(B, { ok: [big(900000)] })));
deny("ev miss entry not a string", () => setDoc(doc(db(B), `ev/${B}_abc9`), EV(B, { miss: [{ x: big(1000) }] })));
allow("ev with 40 long ok keys (app maximum)", () => setDoc(doc(db(B), `ev/${B}_abca`), EV(B, { ok: Array(40).fill(big(120) + "#99") })));
deny("stranger reads one ev record", () => getDoc(doc(db(B), `ev/${A}_seed1`)));
deny("stranger lists someone's ev records", () => getDocs(query(collection(db(B), "ev"), where("u", "==", A))));
deny("stranger lists all ev records", () => getDocs(collection(db(B), "ev")));
deny("stranger deletes someone's ev record", () => deleteDoc(doc(db(B), `ev/${A}_seed1`)));
deny("owner edits an ev record after the fact", () => updateDoc(doc(db(A), `ev/${A}_seed1`), { sc: 8 }));
// Quota abuse (LAUNCH_PLAN Phase 3): every ev string should be size-capped, or one script can push ~1 MB per write
// and burn the free plan's daily quota for everyone. These are the fields with no cap yet.
for (const f of ["sub", "br", "end", "v", "d"])
  deny(`ev ${f} as a 100 kB string (quota abuse)`, () => setDoc(doc(db(B), `ev/${B}_q${f}`), EV(B, { [f]: big(100000) })));
for (const f of ["at", "lv", "n", "sc", "sec", "pass"])
  deny(`ev ${f} as a 100 kB string instead of a number (quota abuse)`, () => setDoc(doc(db(B), `ev/${B}_n${f}`), EV(B, { [f]: big(100000) })));

// ---- admin-only and everything else ----
deny("non-admin reads flag triage", () => getDocs(collection(db(B), "fbtri")));
deny("non-admin writes flag triage", () => setDoc(doc(db(B), `fbtri/${A}_1`), { s: "fixed" }));
if (ADMIN) deny("admin triage note over 500 chars", () => setDoc(doc(db(ADMIN), `fbtri/${A}_2`), { note: big(501) }));
if (ADMIN) deny("admin writes someone's progress (admin is read-only)", () => setDoc(doc(db(ADMIN), `data/users/${A}/progress`), P()));
deny("write to an unknown collection", () => setDoc(doc(db(B), "evil/x"), { a: 1 }));
deny("read an unknown collection", () => getDocs(collection(db(B), "users")));
deny("signed-out write anywhere", () => setDoc(doc(db(null), "people/x"), { nick: "x" }));

// ---- run ----
let bad = 0;
for (const t of T) {
  try {
    if (t.want === "deny") await assertFails(t.fn());
    else await assertSucceeds(t.fn());
  } catch (e) {
    bad++;
    console.log(t.want === "deny" ? `HOLE    ${t.name} — the rules allowed it` : `BROKEN  ${t.name} — the rules refused something the app does (${(e && e.code) || e})`);
  }
}
await env.cleanup();
console.log(`rules: ${T.length - bad}/${T.length} passed (${T.filter(t => t.want === "deny").length} attacks, ${T.filter(t => t.want === "allow").length} controls)`);
process.exit(bad ? 1 : 0);
