import SwiftUI
import Capacitor
import WebKit
import Security

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        TolBridgeViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

// b265: Capacitor turns the rubber band off for every app (CAPBridgeViewController.prepareWebView sets
// webView.scrollView.bounces = false, and there is no config key for it). Seth (TestFlight 1.0.0 (8)): the Learn path
// "stops dead and feels broken" at the top and bottom. Turn the native bounce back on, like Safari. Pages shorter than
// the screen still don't bounce (alwaysBounceVertical stays false), so lesson and demo screens never wobble.
//
// b287: what the bounce uncovers must be the page's own colour. The page sends its --bg ("#RRGGBB") through the
// "tolBg" message handler every time the theme is applied (v287.js); until then capacitor.config.json's
// backgroundColor (the dark --bg) shows.
class TolBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        webView?.scrollView.bounces = true
        webView?.configuration.userContentController.add(TolBackgroundHandler(self), name: "tolBg")
        webView?.configuration.userContentController.addScriptMessageHandler(TolKeychainHandler(), contentWorld: .page, name: "tolKc")
        // b405: real Liquid Glass under the floating controls (TolGlassHost, end of this file; the page side is glassb405.js)
        webView?.configuration.userContentController.add(TolGlassHost(self), name: "tolGlass")
    }

    func setPageBackground(_ hex: String) {
        guard hex.count == 7, hex.hasPrefix("#"), let rgb = UInt32(hex.dropFirst(), radix: 16) else { return }
        let color = UIColor(red: CGFloat((rgb >> 16) & 0xFF) / 255,
                            green: CGFloat((rgb >> 8) & 0xFF) / 255,
                            blue: CGFloat(rgb & 0xFF) / 255,
                            alpha: 1)
        view.backgroundColor = color
        webView?.backgroundColor = color
        webView?.scrollView.backgroundColor = color
        if #available(iOS 15.0, *) {
            webView?.underPageBackgroundColor = color
        }
    }
}

// The content controller keeps its handlers alive, so this holds the view controller weakly.
private class TolBackgroundHandler: NSObject, WKScriptMessageHandler {
    weak var controller: TolBridgeViewController?

    init(_ controller: TolBridgeViewController) {
        self.controller = controller
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        if let hex = message.body as? String {
            controller?.setPageBackground(hex)
        }
    }
}

// b304: the 3 free courses picked on this phone, kept in the Keychain. Keychain items survive deleting the app (UserDefaults,
// Preferences and the web view's storage don't), so a delete and reinstall can't pick 3 new free courses. Write-once: "add"
// never replaces a stored value. Only the "picks" key, at most 512 bytes. Not synced to iCloud; it moves to a new phone only
// through an encrypted backup or Quick Start. The page asks with
//   await webkit.messageHandlers.tolKc.postMessage({op: "get" | "add", k: "picks", v: "<json>"})
private class TolKeychainHandler: NSObject, WKScriptMessageHandlerWithReply {
    private let service = "io.github.toleranceapp.install"
    private let keys: Set<String> = ["picks"]

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard let body = message.body as? [String: Any], let op = body["op"] as? String,
              let key = body["k"] as? String, keys.contains(key) else { replyHandler(nil, "bad request"); return }
        switch op {
        case "get":
            replyHandler(read(key), nil)
        case "add":
            guard let value = body["v"] as? String, !value.isEmpty, value.utf8.count <= 512 else { replyHandler(nil, "bad value"); return }
            replyHandler(add(key, value), nil)
        default:
            replyHandler(nil, "bad op")
        }
    }

    private func base(_ key: String) -> [String: Any] {
        [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service, kSecAttrAccount as String: key]
    }

    private func read(_ key: String) -> String? {
        var q = base(key)
        q[kSecReturnData as String] = true
        q[kSecMatchLimit as String] = kSecMatchLimitOne
        var out: AnyObject?
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let data = out as? Data else { return nil }
        return String(data: data, encoding: .utf8)
    }

    // true: stored now or already there (the page reads it back to learn which); false: the Keychain refused.
    private func add(_ key: String, _ value: String) -> Bool {
        var q = base(key)
        q[kSecValueData as String] = Data(value.utf8)
        q[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlock
        let s = SecItemAdd(q as CFDictionary, nil)
        return s == errSecSuccess || s == errSecDuplicateItem
    }
}

// MARK: - b405: real Liquid Glass for the floating controls (page side: glassb405.js)
//
// The page stays the single source of truth. For each floating control ("pane": the tab island, the round Field calc
// button, the Continue chip, the unit island; not toasts, which stay solid web drawing) it sends a small display list through the "tolGlass" message
// handler, and this host paints it: one glass view per pane, and on it the pane's text and icons as images (made by the
// page) and its fills (the selected-tab pill, a badge). The page hides its own drawing of a pane only after an ack here
// lists it, and shows it again by itself if acks stop. This host is a dumb painter: new chrome needs no native code.
//   page -> host: JSON string {v:1, hello:1}  or  {v:1, seq, dpr, theme, spacing, panes:[{id,x,y,w,h,r,alpha,tint,items}],
//                 images:{hash: "data:image/png;base64,..."}}   (CSS px = points, origin = top left of the web view)
//                 items: {k:"img", img:hash, x,y,w,h, tint:"#rrggbbaa"|null} | {k:"fill", x,y,w,h, r, color, line:[w,color]|null}
//   host -> page: window.__glbHello({glass, scale}) (scale = screen points to pixels; images come at it) and
//                 window.__glbAck({seq, panes:[ids drawn]})
// Below iOS 26 the host answers glass:false and draws nothing (it acks every scene with no panes).
// The container never takes touches and is hidden from accessibility: taps and VoiceOver stay on the page's elements.
//
// iOS 26 API used below; every use is inside `if #available(iOS 26.0, *)`, `guard #available(iOS 26.0, *)` or an
// `@available(iOS 26.0, *)` method, and no stored property has an iOS 26 type (deployment target is iOS 16).
// Signatures from Apple's documentation as read on 2026-12-25 (tol-session-shots/day1225/glass/research.md section 1).
// NOT COMPILED: this was written on a machine without Xcode.
//   UIGlassEffect                               https://developer.apple.com/documentation/uikit/uiglasseffect
//   UIGlassEffect(style:)                       https://developer.apple.com/documentation/uikit/uiglasseffect/init(style:)
//   UIGlassEffect.Style.regular                 https://developer.apple.com/documentation/uikit/uiglasseffect/style
//   UIGlassEffect.tintColor                     https://developer.apple.com/documentation/uikit/uiglasseffect/tintcolor
//   UIGlassContainerEffect (init()), .spacing   https://developer.apple.com/documentation/uikit/uiglasscontainereffect
//   UIView.cornerConfiguration                  https://developer.apple.com/documentation/uikit/uiview/cornerconfiguration-7l0ja
//   UICornerConfiguration.capsule(maximumRadius:), .corners(radius:)
//                                               https://developer.apple.com/documentation/uikit/uicornerconfiguration-swift.struct
//   UICornerRadius.fixed(_:)                    https://developer.apple.com/documentation/uikit/uicornerradius-swift.struct
// Review 2026-12-25 (read against Apple's documentation JSON, still NOT COMPILED): both classes are @MainActor (WebKit
// declares `@MainActor protocol WKScriptMessageHandler`, and a pane makes a UIVisualEffectView in a property initialiser);
// every iOS 26 value is made outside the escaping animation closures; the page's message is untrusted input (version,
// size, counts, coordinates and images bounded; a bad message is dropped without an ack, so the page keeps its own
// drawing); nothing is created below iOS 26 or before the first valid scene; Reduce Transparency hands the controls back
// to the web drawing; a probe takes the glass away if the page stops answering while panes are up.
@MainActor
private final class TolGlassPane {
    let view = UIVisualEffectView(effect: nil)
    var tintKey = "\u{1}"                       // the tint last given to a fresh effect ("\u{1}" = none yet)
    var shapeKey = ""
    var items: [(key: String, view: UIView)] = []
}

@MainActor
final class TolGlassHost: NSObject, WKScriptMessageHandler {
    private weak var controller: TolBridgeViewController?
    private let container = UIView()
    private var root: UIVisualEffectView?        // its effect is a UIGlassContainerEffect (iOS 26+)
    private var rootSpacing: CGFloat = -1
    private var panes: [String: TolGlassPane] = [:]
    private var images: [String: UIImage] = [:]
    private var rejected: Set<String> = []       // image hashes refused (too big, not a PNG); never asked for again
    private var lastSeq = 0
    private var lastResync: TimeInterval = 0
    private var observing = false
    private var probeTimer: Timer?
    private var probeOut = false

    // limits on the page's message (today's scenes: 4 panes, under 40 items, images a few KB each)
    private let maxMessage = 4_000_000           // UTF-16 units of the JSON string
    private let maxPanes = 16
    private let maxItems = 160
    private let maxImagesPerScene = 64
    private let maxImageChars = 600_000          // one data URL
    private let maxImageCharsPerScene = 3_000_000
    private let maxImagePixels = 2048 * 1024
    private let maxCachedImages = 600

    init(_ controller: TolBridgeViewController) {
        self.controller = controller
        super.init()
    }

    // Glass only on iOS 26+, and not with Reduce Transparency (the page's own solid drawing is the readable one then).
    private var hasGlass: Bool {
        if #available(iOS 26.0, *) { return !UIAccessibility.isReduceTransparencyEnabled }
        return false
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let text = message.body as? String, text.utf16.count <= maxMessage,
              let object = try? JSONSerialization.jsonObject(with: Data(text.utf8)),
              let scene = object as? [String: Any],
              (scene["v"] as? NSNumber)?.intValue == 1 else { return }   // unknown version or not ours: ignored, no ack
        if scene["hello"] != nil {
            reset()
            sendHello()
            return
        }
        guard let seqNumber = scene["seq"] as? NSNumber else { return }
        let seq = seqNumber.intValue
        lastSeq = seq
        let drawn = apply(scene)
        sendAck(seq, drawn)
    }

    private func send(_ js: String) {
        controller?.webView?.evaluateJavaScript(js, completionHandler: nil)
    }

    private func sendAck(_ seq: Int, _ drawn: [String]) {
        let ids = (try? JSONSerialization.data(withJSONObject: drawn)).flatMap { String(data: $0, encoding: .utf8) } ?? "[]"
        send("window.__glbAck&&window.__glbAck({seq:\(seq),panes:\(ids)})")
    }

    // Also used to make the page send every image again (it clears what it thinks the host has).
    private func sendHello() {
        // the page draws its images at this scale, so they are shown pixel for pixel
        var scale: CGFloat = controller?.view.window?.screen.scale ?? controller?.traitCollection.displayScale ?? 3
        if scale < 1 || scale > 4 { scale = 3 }
        send("window.__glbHello&&window.__glbHello({glass:\(hasGlass ? "true" : "false"),scale:\(Double(scale))})")
    }

    // finite numbers only (JSON can't carry NaN, but a non-number or a huge value must not reach a frame)
    private func num(_ v: Any?) -> CGFloat {
        guard let d = (v as? NSNumber)?.doubleValue, d.isFinite, abs(d) < 100_000 else { return 0 }
        return CGFloat(d)
    }

    private func validId(_ s: String) -> Bool {
        !s.isEmpty && s.utf8.count <= 40 && s.utf8.allSatisfy { c in
            (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c == 45 || c == 95
        }
    }

    // "#rrggbbaa" -> UIColor
    private func color(_ v: Any?) -> UIColor? {
        guard let s = v as? String, s.count == 9, s.hasPrefix("#"), let x = UInt64(s.dropFirst(), radix: 16) else { return nil }
        return UIColor(red: CGFloat((x >> 24) & 0xFF) / 255, green: CGFloat((x >> 16) & 0xFF) / 255,
                       blue: CGFloat((x >> 8) & 0xFF) / 255, alpha: CGFloat(x & 0xFF) / 255)
    }

    // A new page (load or reload): drop everything at once, the page will send all again.
    private func reset() {
        for pane in panes.values { pane.view.removeFromSuperview() }
        panes.removeAll()
        images.removeAll()
        rejected.removeAll()
        stopProbe()
    }

    // Takes every pane away now (no animation) and tells the page, which then shows its own drawing again.
    private func dropAll() {
        for pane in panes.values { pane.view.removeFromSuperview() }
        panes.removeAll()
        stopProbe()
    }

    private func clearAll(resync: Bool) {
        guard !panes.isEmpty else { return }
        dropAll()
        sendAck(lastSeq, [])
        if resync { sendHello() }                  // a live page answers with a full scene; a dead one never runs it
    }

    private func install() -> Bool {
        guard let host = controller?.view else { return false }
        if !observing {
            observing = true
            NotificationCenter.default.addObserver(self, selector: #selector(transparencyChanged),
                                                   name: UIAccessibility.reduceTransparencyStatusDidChangeNotification, object: nil)
            NotificationCenter.default.addObserver(self, selector: #selector(becameActive),
                                                   name: UIApplication.didBecomeActiveNotification, object: nil)
        }
        if container.superview !== host {
            container.frame = host.bounds
            container.autoresizingMask = [.flexibleWidth, .flexibleHeight]
            container.backgroundColor = .clear
            container.isUserInteractionEnabled = false
            container.isAccessibilityElement = false
            container.accessibilityElementsHidden = true
            host.addSubview(container)
        } else if host.subviews.last !== container {
            host.bringSubviewToFront(container)
        }
        return true
    }

    @objc private func transparencyChanged() {
        // on: hand the controls back to the web drawing; off: the page sends a scene again (its gate reads glass:true)
        clearAll(resync: false)
        sendHello()
    }

    @objc private func becameActive() {
        probeOut = false                           // a probe sent just before the app went away may never have run
    }

    // Watchdog: while panes are up and the app is active, ask the page every 1.5 s whether it is still running the bridge.
    // No answer by the next tick (page hung, web content process gone) or "no": take the glass away, so no stale pane can
    // stay on top of a sheet or a lesson that the page would have drawn over its controls.
    private func startProbe() {
        guard probeTimer == nil, !panes.isEmpty else { return }
        probeOut = false
        probeTimer = Timer.scheduledTimer(timeInterval: 1.5, target: self, selector: #selector(probe), userInfo: nil, repeats: true)
    }

    private func stopProbe() {
        probeTimer?.invalidate()
        probeTimer = nil
        probeOut = false
    }

    @objc private func probe() {
        guard !panes.isEmpty else { stopProbe(); return }
        guard UIApplication.shared.applicationState == .active else { probeOut = false; return }
        if probeOut { clearAll(resync: true); return }
        probeOut = true
        controller?.webView?.evaluateJavaScript("!!(window.__glb&&window.__glb.on())") { [weak self] result, error in
            guard let self = self else { return }
            self.probeOut = false
            let alive = (result as? Bool) ?? false
            if error != nil || !alive { self.clearAll(resync: error != nil) }
        }
    }

    @available(iOS 26.0, *)
    private func rootView(spacing: CGFloat) -> UIVisualEffectView {
        let r: UIVisualEffectView
        if let existing = root {
            r = existing
        } else {
            r = UIVisualEffectView(effect: nil)
            r.frame = container.bounds
            r.autoresizingMask = [.flexibleWidth, .flexibleHeight]
            r.isUserInteractionEnabled = false
            container.addSubview(r)
            root = r
        }
        if spacing != rootSpacing {
            let effect = UIGlassContainerEffect()
            effect.spacing = spacing
            r.effect = effect
            rootSpacing = spacing
        }
        return r
    }

    @available(iOS 26.0, *)
    private func glass(_ tint: UIColor?) -> UIGlassEffect {
        let g = UIGlassEffect(style: .regular)
        g.tintColor = tint
        return g
    }

    // Draws the scene; returns the ids of the panes now drawn (the ack).
    private func apply(_ scene: [String: Any]) -> [String] {
        // below iOS 26, or with Reduce Transparency: nothing is created and nothing is drawn (the page keeps its drawing)
        guard #available(iOS 26.0, *) else { return [] }
        guard !UIAccessibility.isReduceTransparencyEnabled else { dropAll(); return [] }
        let list = scene["panes"] as? [[String: Any]] ?? []
        if list.isEmpty && panes.isEmpty && container.superview == nil { return [] }   // the page's "stop" before any glass
        guard install() else { return [] }

        let scale = min(4, max(1, num(scene["dpr"])))
        if let sent = scene["images"] as? [String: Any] {
            // bounded: a data URL is a few KB today; base64 and PNG headers are read here, pixels when first drawn
            var count = 0, chars = 0
            for (hash, value) in sent where images[hash] == nil && !rejected.contains(hash) {
                count += 1
                guard count <= maxImagesPerScene, validId(hash), let url = value as? String else { rejected.insert(hash); continue }
                chars += url.utf16.count
                guard url.utf16.count <= maxImageChars, chars <= maxImageCharsPerScene,
                      url.hasPrefix("data:image/png;base64,"), let comma = url.firstIndex(of: ","),
                      let data = Data(base64Encoded: String(url[url.index(after: comma)...])),
                      let image = UIImage(data: data, scale: scale),
                      image.size.width * scale * image.size.height * scale <= CGFloat(maxImagePixels) else {
                    rejected.insert(hash); continue
                }
                images[hash] = image
            }
        }
        container.overrideUserInterfaceStyle = (scene["theme"] as? String) == "light" ? .light : .dark
        let r = rootView(spacing: min(100, max(0, num(scene["spacing"]))))
        let bounds = container.bounds
        let reduceMotion = UIAccessibility.isReduceMotionEnabled

        var drawn: [String] = []
        var appear: [TolGlassPane] = []
        var retint: [(pane: TolGlassPane, tint: String)] = []
        var inUse: Set<String> = []
        var missing = false
        UIView.performWithoutAnimation {
            CATransaction.begin()
            CATransaction.setDisableActions(true)
            for p in list.prefix(maxPanes) {
                guard let id = p["id"] as? String, validId(id), !drawn.contains(id) else { continue }
                let items = p["items"] as? [[String: Any]] ?? []
                guard items.count <= maxItems else { continue }
                let frame = CGRect(x: num(p["x"]), y: num(p["y"]), width: num(p["w"]), height: num(p["h"]))
                // on the view (a pane may stick out a little while it slides), and a sane size
                guard frame.width >= 1, frame.height >= 1, frame.width <= bounds.width + 64, frame.height <= bounds.height + 64,
                      frame.maxX > 0, frame.maxY > 0, frame.minX < bounds.width, frame.minY < bounds.height else { continue }
                // every image must be here, or the page keeps its own drawing of this pane
                var complete = true
                for it in items where (it["k"] as? String) == "img" {
                    let hash = (it["img"] as? String) ?? ""
                    if images[hash] == nil {
                        complete = false
                        if !rejected.contains(hash) { missing = true }
                    }
                }
                guard complete else { continue }
                let pane: TolGlassPane
                if let existing = panes[id] {
                    pane = existing
                } else {
                    pane = TolGlassPane()
                    pane.view.isUserInteractionEnabled = false
                    r.contentView.addSubview(pane.view)
                    panes[id] = pane
                    appear.append(pane)
                }
                pane.view.frame = frame
                r.contentView.bringSubviewToFront(pane.view)          // scene order = paint order
                let radius = min(max(0, num(p["r"])), min(frame.width, frame.height) / 2)
                let capsule = radius >= frame.height / 2 - 0.01
                let shapeKey = capsule ? "capsule" : "r\(radius)"
                if shapeKey != pane.shapeKey {
                    let corners: UICornerConfiguration
                    if capsule {
                        corners = UICornerConfiguration.capsule(maximumRadius: nil)
                    } else {
                        corners = UICornerConfiguration.corners(radius: UICornerRadius.fixed(Double(radius)))
                    }
                    pane.view.cornerConfiguration = corners
                    pane.shapeKey = shapeKey
                }
                for it in items { if let hash = it["img"] as? String { inUse.insert(hash) } }
                let tintKey = (p["tint"] as? String) ?? ""
                if pane.tintKey == "\u{1}" {
                    pane.tintKey = tintKey                             // new pane: tinted as it materialises
                } else if tintKey != pane.tintKey {
                    retint.append((pane: pane, tint: tintKey))
                }
                setItems(pane, items)
                drawn.append(id)
            }
            CATransaction.commit()
        }
        // materialise new panes and re-tint changed ones (a fresh effect each time); never animate alpha.
        // The effect is made here, not inside the animation closure, so no iOS 26 call sits in an escaping closure.
        // Reduce Motion: set at once, no materialise animation.
        for pane in appear {
            let effect: UIGlassEffect = glass(color(pane.tintKey))
            let view = pane.view
            if reduceMotion { view.effect = effect } else { UIView.animate(withDuration: 0.3) { view.effect = effect } }
        }
        for change in retint {
            change.pane.tintKey = change.tint
            let effect: UIGlassEffect = glass(color(change.tint))
            let view = change.pane.view
            if reduceMotion { view.effect = effect } else { UIView.animate(withDuration: 0.2) { view.effect = effect } }
        }
        // dematerialise panes that left the scene (covered by a sheet, gone, or incomplete)
        let keep = Set(drawn)
        for (id, pane) in panes where !keep.contains(id) {
            panes[id] = nil
            let view = pane.view
            let itemViews = pane.items.map { $0.view }
            if reduceMotion { view.removeFromSuperview(); continue }
            UIView.animate(withDuration: 0.25, animations: {
                view.effect = nil
                for item in itemViews { item.alpha = 0 }               // the items, not the effect view
            }, completion: { _ in view.removeFromSuperview() })
        }
        // image cache: past the limit keep only what the panes on screen use, and have the page send the rest again
        // when it needs them (its hello handler forgets what it sent). Also when an image a pane needs is not here.
        let now = Date().timeIntervalSince1970
        if images.count > maxCachedImages {
            images = images.filter { inUse.contains($0.key) }
            lastResync = now
            sendHello()
        } else if missing && now - lastResync > 5 {
            lastResync = now
            sendHello()
        }
        if panes.isEmpty { stopProbe() } else { startProbe() }
        return drawn
    }

    // Items diffed by index: same content -> only the frame moves; changed content -> a new view in its place.
    private func setItems(_ pane: TolGlassPane, _ list: [[String: Any]]) {
        let content = pane.view.contentView
        var reordered = false
        let limit = max(pane.view.bounds.width, pane.view.bounds.height) * 2 + 32   // an item stays near its pane
        for (i, it) in list.enumerated() {
            let kind = it["k"] as? String ?? ""
            let frame = CGRect(x: min(max(num(it["x"]), -limit), limit), y: min(max(num(it["y"]), -limit), limit),
                               width: min(max(num(it["w"]), 0), limit), height: min(max(num(it["h"]), 0), limit))
            let key: String
            if kind == "img" {
                key = "img|\(it["img"] as? String ?? "")|\(it["tint"] as? String ?? "-")"
            } else {
                let line = (it["line"] as? [Any]).map { "\($0)" } ?? "-"
                key = "fill|\(it["color"] as? String ?? "")|\(num(it["r"]))|\(line)"
            }
            if i < pane.items.count && pane.items[i].key == key {
                pane.items[i].view.frame = frame
                continue
            }
            let v = makeItem(kind, it)
            v.frame = frame
            if i < pane.items.count {
                pane.items[i].view.removeFromSuperview()
                pane.items[i] = (key: key, view: v)
            } else {
                pane.items.append((key: key, view: v))
            }
            content.addSubview(v)
            reordered = true
        }
        while pane.items.count > list.count {
            pane.items.removeLast().view.removeFromSuperview()
        }
        if reordered {
            for item in pane.items { content.bringSubviewToFront(item.view) }
        }
    }

    private func makeItem(_ kind: String, _ it: [String: Any]) -> UIView {
        if kind == "img" {
            let iv = UIImageView()
            iv.contentMode = .scaleToFill
            iv.isUserInteractionEnabled = false
            if let hash = it["img"] as? String, let image = images[hash] {
                if let tint = color(it["tint"]) {
                    iv.image = image.withRenderingMode(.alwaysTemplate)    // the image's alpha as a mask
                    iv.tintColor = tint
                } else {
                    iv.image = image
                }
            }
            return iv
        }
        let v = UIView()
        v.isUserInteractionEnabled = false
        v.backgroundColor = color(it["color"]) ?? .clear
        v.layer.cornerRadius = min(max(0, num(it["r"])), 1000)
        v.layer.cornerCurve = .continuous
        if let line = it["line"] as? [Any], line.count == 2, let c = color(line[1]) {
            v.layer.borderWidth = min(max(0, num(line[0])), 8)
            v.layer.borderColor = c.cgColor
        }
        return v
    }
}
