// Runs Go in a thread of Node, from the same files and with the same code as the worker
// in the browser. The checks use it.
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { Worker } from "node:worker_threads"
import { promisify } from "node:util"
import { brotliDecompress } from "node:zlib"

const FILES = join(import.meta.dirname, "files")
const kept = new Map()
const read = (name) => {
  if (!kept.has(name))
    kept.set(
      name,
      readFile(join(FILES, `go-${name}.br`))
        .then(promisify(brotliDecompress))
        .then((data) => (name === "tool" ? WebAssembly.compile(data) : data))
    )
  return kept.get(name)
}

const THREAD = `
const { parentPort, workerData } = require("node:worker_threads")
const ready = import(workerData).then(({ makeEngine }) => {
  let engine
  return (message) => {
    if (message.tool) return void (engine = makeEngine(message.tool))
    if (message.pack) return engine.add(message.pack)
    const { id, ask } = message
    return engine.run(ask, () => parentPort.postMessage({ id, begins: true })).then(
      (reply) => parentPort.postMessage({ id, reply }),
      (err) => parentPort.postMessage({ id, broke: String(err?.stack ?? err) })
    )
  }
})
let last = ready
parentPort.on("message", (m) => (last = last.then(async () => (await ready)(m))))
`

// The same as startGo in src/lib/go-boot.ts.
export function startGo() {
  const engine = new URL("../../src/lib/go-engine.ts", import.meta.url).href
  const thread = new Worker(THREAD, { eval: true, workerData: engine })
  thread.unref()
  const waiting = new Map()
  const parts = new Map()
  let last = 0
  let over = false
  const end = () => {
    over = true
    void thread.terminate()
    for (const done of waiting.values()) done()
  }
  thread.on("error", (err) => {
    console.error(err)
    end()
  })
  thread.on("message", (m) => waiting.get(m.id)?.(m))
  return {
    end,
    tired: () => false,
    ready(name) {
      if (!parts.has(name))
        parts.set(
          name,
          Promise.all([read(name), name !== "tool" && this.ready("tool")]).then(
            ([data]) =>
              thread.postMessage(
                name === "tool" ? { tool: data } : { pack: data }
              )
          )
        )
      return parts.get(name)
    },
    ask: (ask, limit) =>
      new Promise((resolve, reject) => {
        if (over) return reject(new Error("This one is over"))
        const id = ++last
        let timer
        waiting.set(id, (m) => {
          clearTimeout(timer)
          if (m?.begins) return void (timer = setTimeout(end, limit))
          waiting.delete(id)
          if (m?.broke) reject(new Error(m.broke))
          else resolve(m?.reply)
        })
        thread.postMessage({ id, ask })
      }),
  }
}
