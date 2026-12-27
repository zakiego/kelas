// Opens a page in Safari's engine, out of sight, and stays until it's stopped. With more
// arguments it waits a while, runs some JavaScript and saves a picture:
// webkit <url> <file.png> <width> <height> <seconds> <javascript>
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
  let wait = args.count > 5 ? Double(args[5])! : 3
  let shoot = {
    view.takeSnapshot(with: nil) { image, _ in
      let bitmap = NSBitmapImageRep(data: image!.tiffRepresentation!)!
      try! bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[2]))
      exit(0)
    }
  }
  DispatchQueue.main.asyncAfter(deadline: .now() + wait) {
    guard args.count > 6 else { return shoot() }
    view.evaluateJavaScript(args[6]) { result, error in
      if let told = error ?? result { print(told) }
      DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { shoot() }
    }
  }
}
app.run()
