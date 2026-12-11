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
