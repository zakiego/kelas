// Opens a page in Safari's engine, out of sight, and stays until it's stopped. With more
// arguments it saves a picture once the page is called "ready":
// webkit <url> <file.png> <width> <height>
import AppKit
import WebKit

let args = CommandLine.arguments
let width = args.count > 3 ? Double(args[3])! : 1280
let height = args.count > 4 ? Double(args[4])! : 900
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let config = WKWebViewConfiguration()
config.websiteDataStore = .nonPersistent()
let view = WKWebView(frame: NSRect(x: 0, y: 0, width: width, height: height), configuration: config)
let window = NSWindow(contentRect: view.frame, styleMask: [.borderless], backing: .buffered, defer: false)
window.contentView = view
view.load(URLRequest(url: URL(string: args[1])!))
// Never outlives a check that broke.
DispatchQueue.main.asyncAfter(deadline: .now() + 120) { exit(2) }
if args.count > 2 {
  Timer.scheduledTimer(withTimeInterval: 0.3, repeats: true) { timer in
    view.evaluateJavaScript("document.title") { title, _ in
      guard (title as? String) == "ready", timer.isValid else { return }
      timer.invalidate()
      view.takeSnapshot(with: nil) { image, _ in
        let bitmap = NSBitmapImageRep(data: image!.tiffRepresentation!)!
        try! bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[2]))
        exit(0)
      }
    }
  }
}
app.run()
