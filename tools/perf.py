# Runtime cost probe (dev tool): boot time, build() time, timers, observers, global listeners, and memory growth over
# N lessons, on the mock server at phone size with a 4x slower CPU.   python tools/perf.py [lessons=20] [out.json]
import json, os, subprocess, sys, time, socket
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
s = socket.socket(); s.bind(("127.0.0.1", 0)); PORT = s.getsockname()[1]; s.close()
N = int(sys.argv[1]) if len(sys.argv) > 1 else 20
# counts everything that can pile up; `where` = first stack line outside this probe
PROBE = r"""(()=>{
const P=window.PERF={iv:new Map(),obs:[],ls:[],styles:0,raf:0,to:0};
const where=()=>((new Error().stack||'').split('\n')[3]||'').replace(/.*\/(\S+?):(\d+):\d+.*/,'$1:$2').trim();
const si=setInterval,ci=clearInterval,st_=setTimeout,rf=requestAnimationFrame;
window.setInterval=function(f,ms){const id=si.apply(this,arguments);P.iv.set(id,{ms,w:where(),runs:0});return id};
window.clearInterval=function(id){P.iv.delete(id);return ci.apply(this,arguments)};
window.setTimeout=function(){P.to++;return st_.apply(this,arguments)};
window.requestAnimationFrame=function(f){P.raf++;return rf.call(this,f)};
const MO=MutationObserver;window.MutationObserver=class extends MO{constructor(f){const r={w:where(),calls:0,on:0,t:''};super((...a)=>{r.calls++;return f(...a)});r.o=this;P.obs.push(r);this.r=r}
 observe(n,o){this.r.on=1;this.r.t=(n.id?'#'+n.id:n.nodeName)+(o.subtree?' subtree':'')+(o.attributes?' attrs':'');return super.observe(n,o)}disconnect(){this.r.on=0;return super.disconnect()}};
const ad=EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener=function(t,f,o){const tgt=this===window?'window':this===document?'document':this===document.body?'body':this===document.documentElement?'html':this===window.visualViewport?'vv':null;
 if(tgt)P.ls.push({tgt,t,w:where(),passive:typeof o=='object'&&o?o.passive:undefined});
 else if(/^(touchstart|touchmove|wheel)$/.test(t))P.ls.push({tgt:'el',t,w:where(),passive:typeof o=='object'&&o?o.passive:undefined});
 return ad.apply(this,arguments)};
})()"""
srv = subprocess.Popen([sys.executable, os.path.join(HERE, "serve.py"), str(PORT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
out = {}
try:
    with sync_playwright() as p:
        try: b = p.chromium.launch()
        except Exception: b = p.chromium.launch(channel="chrome")
        url = f"http://127.0.0.1:{PORT}/?b=test"
        ready = "typeof LS!=='undefined'&&LS.length>0&&document.querySelector('#app,main,.screen,body>*')"
        errs = []
        # 1) boot, no probe, 4x CPU
        pg = b.new_page(viewport={"width": 390, "height": 844}); pg.on("pageerror", lambda e: errs.append(str(e)))
        c = pg.context.new_cdp_session(pg); c.send("Emulation.setCPUThrottlingRate", {"rate": 4})
        boots = []
        for i in range(3):
            pg.goto(url, wait_until="load"); pg.wait_for_function(ready, timeout=60000)
            boots.append(pg.evaluate("()=>{const n=performance.getEntriesByType('navigation')[0],f=performance.getEntriesByName('first-contentful-paint')[0];return {dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),fcp:f?Math.round(f.startTime):null,requests:performance.getEntriesByType('resource').length}}"))
        out["boot_4x_cpu_ms"] = boots
        pg.wait_for_timeout(2500); pg.evaluate("()=>{st.subj=[...new Set(LS.map(l=>l.sub))];st.placed=1;st.welcomed=1;save()}")
        out["rebuild"] = pg.evaluate("()=>{const t=performance.now();applyTheme();const a=performance.now();home();document.body.offsetHeight;const h=performance.now();learn();document.body.offsetHeight;return {applyTheme:+(a-t).toFixed(1),home:+(h-a).toFixed(1),learn:+(performance.now()-h).toFixed(1)}}")
        c.send("Profiler.enable"); c.send("Profiler.setSamplingInterval", {"interval": 500}); c.send("Profiler.start")
        pg.goto(url, wait_until="load"); pg.wait_for_function(ready, timeout=60000)
        pr = c.send("Profiler.stop")["profile"]
        byid = {n["id"]: n for n in pr["nodes"]}; selfus = {}
        for sid, dt in zip(pr["samples"], pr["timeDeltas"]):
            f = byid[sid]["callFrame"]; k = f"{f['functionName'] or '(anon)'} {f['url'].split('/')[-1].split('?')[0]}:{f['lineNumber']+1}"
            selfus[k] = selfus.get(k, 0) + dt
        out["boot_top_self_ms"] = [[k, round(v / 1000)] for k, v in sorted(selfus.items(), key=lambda x: -x[1])[:25]]
        pg.close()
        # 2) probe + growth over N lessons
        pg = b.new_page(viewport={"width": 390, "height": 844}); pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.add_init_script(PROBE)
        c = pg.context.new_cdp_session(pg); c.send("Performance.enable"); c.send("HeapProfiler.enable")
        pg.goto(url, wait_until="load"); pg.wait_for_function(ready, timeout=60000); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{st.subj=[...new Set(LS.map(l=>l.sub))];st.placed=1;st.welcomed=1;save();home()}"); pg.wait_for_timeout(1000)
        def snap():
            c.send("HeapProfiler.collectGarbage"); c.send("HeapProfiler.collectGarbage")
            m = {x["name"]: x["value"] for x in c.send("Performance.getMetrics")["metrics"]}
            d = pg.evaluate("()=>({domLive:document.getElementsByTagName('*').length,styleTags:document.querySelectorAll('style').length,bodyKids:document.body.children.length,intervals:PERF.iv.size,observersLive:PERF.obs.filter(o=>o.on).length,observersMade:PERF.obs.length,globalListeners:PERF.ls.filter(l=>l.tgt!='el').length})")
            d.update(heapMB=round(m["JSHeapUsedSize"] / 1e6, 1), nodes=int(m["Nodes"]), jsListeners=int(m["JSEventListeners"]))
            return d
        steps = [dict(lesson=0, **snap())]
        ids = pg.evaluate(f"()=>LS.filter(l=>l.demo||l.qs).slice(0,400).filter((l,i)=>i%{max(1, 400 // N)}==0).slice(0,{N}).map(l=>l.id)")
        for i, lid in enumerate(ids, 1):
            pg.evaluate("id=>startId(id)", lid); pg.wait_for_timeout(250)
            pg.evaluate("()=>{for(let i=0;i<40&&!SS.qs;i++)nextCard()}"); pg.wait_for_timeout(250)
            pg.evaluate("async()=>{const n=SS.qs?SS.qs.length:0;for(let i=0;i<n;i++){try{feedback(true,'',2);nextQ()}catch(e){}await new Promise(r=>setTimeout(r,60))}}")
            pg.wait_for_timeout(250); pg.evaluate("()=>{home();learn()}"); pg.wait_for_timeout(250)
            if i % 5 == 0 or i == len(ids): steps.append(dict(lesson=i, **snap()))
        out["growth"] = steps
        # idle cost: callbacks while nothing happens for 5 s
        a = pg.evaluate("()=>({raf:PERF.raf,to:PERF.to,obs:PERF.obs.reduce((s,o)=>s+o.calls,0)})"); pg.wait_for_timeout(5000)
        z = pg.evaluate("()=>({raf:PERF.raf,to:PERF.to,obs:PERF.obs.reduce((s,o)=>s+o.calls,0)})")
        out["idle_5s"] = {k: z[k] - a[k] for k in a}
        agg = "a=>{const m={};a.forEach(x=>{const k=x.join(' | ');m[k]=(m[k]||0)+1});return Object.entries(m).sort((p,q)=>q[1]-p[1]).map(([k,n])=>n+'x '+k)}"
        out["intervals"] = pg.evaluate(f"()=>({agg})([...PERF.iv.values()].map(v=>[v.ms+'ms',v.w]))")
        out["observers"] = pg.evaluate(f"()=>({agg})(PERF.obs.map(o=>[o.w,o.t,o.on?'on':'off']))")
        out["observer_calls"] = pg.evaluate("()=>{const m={};PERF.obs.forEach(o=>m[o.w]=(m[o.w]||0)+o.calls);return m}")
        out["listeners"] = pg.evaluate(f"()=>({agg})(PERF.ls.map(l=>[l.tgt,l.t,l.w,'passive='+l.passive]))")
        out["errors"] = errs[:10]
        b.close()
finally:
    srv.terminate()
js = json.dumps(out, indent=1)
if len(sys.argv) > 2: open(sys.argv[2], "w", encoding="utf-8").write(js)
print(js)
