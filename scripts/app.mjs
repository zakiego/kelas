// Loads the app's own modules in Node, with stand-ins for what only a browser has.
// The scripts that check the lessons and the code runner share it.
import { resolveObjectURL } from "node:buffer"
import { Worker as Thread } from "node:worker_threads"
import { createServer } from "vite"
import { lessonFiles } from "./lessons/plugin.ts"

// Runs the app's worker source in a Node thread.
globalThis.Worker = class extends EventTarget {
  constructor(url) {
    super()
    this.ready = resolveObjectURL(url)
      .text()
      .then((src) => {
        const thread = new Thread(
          `const { parentPort } = require("node:worker_threads")
           const self = globalThis
           // The two events the runner listens to have other names in Node.
           const NODE = { unhandledrejection: "unhandledRejection", rejectionhandled: "rejectionHandled" }
           self.addEventListener = (type, tell) => process.on(NODE[type], (...args) => {
             const [reason, promise] = type === "rejectionhandled" ? [, ...args] : args
             tell({ reason, promise, preventDefault() {} })
           })
           self.postMessage = (m) => parentPort.postMessage(m)
           parentPort.on("message", (data) => self.onmessage({ data }))
           ;{${src}}`,
          { eval: true }
        )
        thread.on("message", (data) => {
          this.dispatchEvent(Object.assign(new Event("message"), { data }))
        })
        return thread
      })
  }
  postMessage(m) {
    void this.ready.then((t) => t.postMessage(m))
  }
  terminate() {
    void this.ready.then((t) => t.terminate())
  }
}

// The type checker is called directly instead of through its worker.
const typeCheck = {
  name: "check-types-here",
  enforce: "pre",
  resolveId: (id) => (id === "./type-check" ? "\0type-check" : undefined),
  load: (id) =>
    id === "\0type-check"
      ? `let n = 0
         globalThis.self = globalThis
         const waiting = new Map()
         globalThis.postMessage = (m) => waiting.get(m.id)?.(m)
         await import("/src/lib/type-check.worker.ts")
         export const checkTypes = (request) => new Promise((done) => {
           const id = ++n
           waiting.set(id, done)
           self.onmessage({ data: { id, ...request } })
         })`
      : undefined,
}

// Makes every lazy import in src/lib fail, like on a dropped connection or after a
// release took the file away.
let offline = false
globalThis.failedImport = async () => {
  throw new Error("Importing a module script failed.")
}
const failImports = {
  name: "fail-imports",
  enforce: "pre",
  transform: (code, id) =>
    offline && /\/src\/lib\/[\w-]+\.ts$/.test(id)
      ? code.replace(/\bimport\(/g, "failedImport(")
      : undefined,
}

export const vite = await createServer({
  configFile: false,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
  resolve: { tsconfigPaths: true },
  plugins: [typeCheck, failImports, lessonFiles()],
})
export const load = (path) => vite.ssrLoadModule(path)
export const dropConnection = () => {
  offline = true
  vite.environments.ssr.moduleGraph.invalidateAll()
}
