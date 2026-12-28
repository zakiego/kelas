// Loads the app's own modules in Node, with stand-ins for what only a browser has.
// The scripts that check the lessons and the code runner share it.
import { resolveObjectURL } from "node:buffer"
import { readFile } from "node:fs/promises"
import { Worker as Thread } from "node:worker_threads"
import startSqlite from "@sqlite.org/sqlite-wasm"
import { createServer } from "vite"
import { loadPyodide } from "pyodide"
import { startGo } from "./go/here.mjs"
import { lessonFiles } from "./lessons/plugin.ts"
import { pythonFiles } from "./python/build-lib.ts"
import { reactFile, serverFile, uiFile } from "./react/build.ts"

// Runs the app's worker source in a Node thread.
globalThis.Worker = class extends EventTarget {
  constructor(url) {
    super()
    this.ready = Promise.resolve(
      url.startsWith("data:")
        ? decodeURIComponent(url.slice(url.indexOf(",") + 1))
        : resolveObjectURL(url).text()
    ).then((src) => {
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

// Python runs right here instead of in a worker, from the same files the browser gets.
globalThis.pythonHere = async () => {
  if (offline) throw new Error("Failed to fetch")
  const { dir, lib } = await pythonFiles()
  return loadPyodide({
    indexURL: `${dir}/`,
    stdLibURL: lib,
    stdout: () => {},
    stderr: () => {},
  })
}
globalThis.numpyHere = async () => {
  if (offline || lost.numpy) throw new Error("Failed to fetch")
  const { numpy } = await pythonFiles()
  return new Uint8Array(await readFile(numpy))
}
const lost = { numpy: false }
// Only NumPy can't be downloaded, and Python is here already.
export const loseNumpy = (gone) => {
  lost.numpy = gone
}
const pythonBoot = {
  name: "python-here",
  enforce: "pre",
  resolveId: (id) => (id === "./python-boot" ? "\0python-boot" : undefined),
  load: (id) =>
    id === "\0python-boot"
      ? `import { makeEngine } from "/src/lib/python-engine.ts"
         export const SIZES = { python: 5, numpy: 2 }
         export const startPython = () => {
           const made = pythonHere().then(makeEngine)
           return {
             python: made.then((engine) => ({
               ask: async (request, limit) => engine.run(request, limit),
             })),
             addNumpy: async () => {
               const zip = await numpyHere()
               ;(await made).addNumpy(zip)
             },
           }
         }`
      : undefined,
}

// React comes straight from the build instead of over the network.
globalThis.reactHere = async (half) => {
  if (offline) throw new Error("Failed to fetch")
  return { browser: reactFile, server: serverFile, ui: uiFile }[half]()
}
const reactHere = {
  name: "react-here",
  enforce: "pre",
  resolveId: (id) => (id === "./react-file" ? "\0react-file" : undefined),
  load: (id) =>
    id === "\0react-file"
      ? "export const fetchReact = (half) => reactHere(half)"
      : undefined,
}

// SQLite too. It logs every mistake it meets, and here those are made on purpose.
globalThis.sqliteHere = async () => {
  if (offline) throw new Error("Failed to fetch")
  globalThis.sqlite3ApiConfig = { warn: () => {} }
  return startSqlite()
}
const sqlBoot = {
  name: "sql-here",
  enforce: "pre",
  resolveId: (id) => (id === "./sql-boot" ? "\0sql-boot" : undefined),
  load: (id) =>
    id === "\0sql-boot"
      ? `import { makeEngine } from "/src/lib/sql-engine.ts"
         export const startSql = async () => {
           const engine = makeEngine(await sqliteHere())
           return async (ask, limit) => engine(ask, limit)
         }`
      : undefined,
}

// Go runs in a thread, because only that can be stopped when a program never ends.
globalThis.goHere = () => {
  if (!offline) return startGo()
  const gone = () => Promise.reject(new Error("Failed to fetch"))
  return { ready: gone, ask: gone }
}
const goBoot = {
  name: "go-here",
  enforce: "pre",
  resolveId: (id) => (id === "./go-boot" ? "\0go-boot" : undefined),
  load: (id) =>
    id === "\0go-boot"
      ? `export const sizeOf = () => 1
         export const downloadOf = () => 1
         export const hasPart = () => false
         export const startGo = () => goHere()`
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
  plugins: [
    typeCheck,
    pythonBoot,
    reactHere,
    sqlBoot,
    goBoot,
    failImports,
    lessonFiles(),
  ],
})
export const load = (path) => vite.ssrLoadModule(path)
// The app gets this with the steps of a path that has Python.
export async function loadPython() {
  const { pythonKit } = await load("/src/lib/python-kit.ts")
  const { setPython } = await load("/src/lib/python.ts")
  setPython(pythonKit)
  return pythonKit
}
// The same for a path that has React.
export async function loadReact() {
  const { reactKit } = await load("/src/lib/react-kit.ts")
  const { setReact } = await load("/src/lib/react.ts")
  setReact(reactKit)
}
export async function loadSql() {
  const { sqlKit } = await load("/src/lib/sql-kit.ts")
  const { setSql } = await load("/src/lib/sql.ts")
  setSql(sqlKit)
  return sqlKit
}
export async function loadGo() {
  const { goKit } = await load("/src/lib/go-kit.ts")
  const { setGo } = await load("/src/lib/go.ts")
  setGo(goKit)
  return goKit
}
// And for one with Git. Its steps draw themselves, and nothing here looks at that.
export async function loadGit() {
  const { gradeGit } = await load("/src/lib/grade-git.ts")
  const { setGit } = await load("/src/lib/git-steps.ts")
  setGit({ grade: gradeGit })
}
export async function loadDocker() {
  const { dockerKit } = await load("/src/lib/docker-kit.ts")
  const { setDocker } = await load("/src/lib/docker.ts")
  setDocker(dockerKit)
}
export const dropConnection = () => {
  offline = true
  vite.environments.ssr.moduleGraph.invalidateAll()
}
