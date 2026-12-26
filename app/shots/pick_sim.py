#!/usr/bin/env python3
# Picks the simulator for the screenshots run (deploy/ios.yml job "shots") from `xcrun simctl list --json` output.
#   python3 app/shots/pick_sim.py LIST_JSON
# Newest installed iOS runtime that is 26 or later and available; on it, the first iPhone in PREFER that exists, else any
# iPhone that is not SE / Max / Plus, else any iPhone. Device names on a runner image change with every Xcode, so no
# single name is relied on.
# Prints one tab-separated line and exits 0:
#   USE     <udid>  <device name>  <runtime name>                  an existing device to boot
#   CREATE  <device name>  <devicetype id>  <runtime id>  <runtime name>   no iPhone device on that runtime: make one
# Exit 1 with what is installed when there is no iOS 26+ runtime or no iPhone device type for it.
import json, re, sys

MIN_MAJOR = 26
PREFER = ["iPhone 17 Pro", "iPhone 17", "iPhone 16 Pro", "iPhone 16", "iPhone 15 Pro", "iPhone Air", "iPhone 18 Pro", "iPhone 18"]


def ver(rt):
    v = rt.get("version") or ""
    if not v:
        m = re.search(r"iOS-(\d+)-(\d+)", rt.get("identifier", ""))
        v = f"{m.group(1)}.{m.group(2)}" if m else "0"
    return tuple(int(x) for x in re.findall(r"\d+", v)[:3]) or (0,)


def is_ios(rt):
    p = rt.get("platform")
    return p == "iOS" if p else ".SimRuntime.iOS-" in rt.get("identifier", "")


def rank(name):
    if name in PREFER: return (0, PREFER.index(name))
    if not name.startswith("iPhone"): return (9, 0)
    if re.search(r"\b(SE|Max|Plus|mini)\b", name): return (2, 0)
    return (1, 0)


def pick(data):
    runtimes = [r for r in data.get("runtimes", []) if is_ios(r) and r.get("isAvailable", True)]
    runtimes.sort(key=ver, reverse=True)
    lines = ["installed iOS runtimes: " + (", ".join(f"{r.get('name', r.get('identifier'))} ({'.'.join(map(str, ver(r)))})" for r in runtimes) or "none")]
    good = [r for r in runtimes if ver(r)[0] >= MIN_MAJOR]
    if not good:
        return None, lines + [f"no available iOS runtime {MIN_MAJOR} or later"]
    rt = good[0]
    rid, rname = rt["identifier"], rt.get("name", rt["identifier"])
    devs = [d for d in data.get("devices", {}).get(rid, []) if d.get("isAvailable", True) and d.get("name", "").startswith("iPhone")]
    lines.append(f"iPhones on {rname}: " + (", ".join(d["name"] for d in devs) or "none"))
    if devs:
        devs.sort(key=lambda d: (rank(d["name"]), d["name"]))
        d = devs[0]
        return "\t".join(["USE", d["udid"], d["name"], rname]), lines
    # no device yet: a device type the runtime supports (newer simctl lists them per runtime), else any iPhone type
    types = rt.get("supportedDeviceTypes") or [t for t in data.get("devicetypes", []) if t.get("productFamily", "iPhone") == "iPhone"]
    types = [t for t in types if t.get("name", "").startswith("iPhone")]
    lines.append("iPhone device types: " + (", ".join(t["name"] for t in types) or "none"))
    if not types:
        return None, lines + [f"no iPhone device type for {rname}"]
    types.sort(key=lambda t: (rank(t["name"]), t["name"]))
    t = types[0]
    return "\t".join(["CREATE", t["name"], t["identifier"], rid, rname]), lines


def main():
    if len(sys.argv) != 2:
        print("usage: pick_sim.py LIST_JSON"); return 1
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    res, lines = pick(data)
    for l in lines: print(l, file=sys.stderr)
    if not res:
        print("no usable iPhone simulator: " + "; ".join(lines), file=sys.stderr)
        return 1
    print(res)
    return 0


if __name__ == "__main__":
    sys.exit(main())
