// Makes the files behind Go steps: Go's own compiler and linker as WebAssembly, and the
// packages of its library that lessons use. They're in files/, so a normal build of
// Kelas needs no Go. Run this for a new version of Go, see "How Go runs" in the README:
//
//   node scripts/go/build.mjs <folder of an unpacked Go> <empty folder for its work>
import { execFile } from "node:child_process"
import { createHash } from "node:crypto"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join, resolve } from "node:path"
import { promisify } from "node:util"
import { brotliCompress, brotliDecompress, constants } from "node:zlib"
import { overlay } from "./trim.mjs"

const [goroot, work] = process.argv.slice(2).map((p) => resolve(p))
if (!work) throw new Error("Give the folder of Go and a folder to work in")
const OUT = join(import.meta.dirname, "files")

// What a lesson may import. The other packages come along because these need them.
// Each group is a download of its own: most lessons only need the first one.
const GROUPS = {
  std: "bufio bytes cmp context errors fmt io iter log maps math math/rand math/rand/v2 os slices sort strconv strings sync sync/atomic time unicode unicode/utf8",
  test: "testing",
  http: "encoding/json net/http net/http/httptest net/url",
}

const run = promisify(execFile)
// Everything Go saves stays in the work folder, and it never fetches another version.
const go = (args, cwd = join(goroot, "src")) =>
  run(join(goroot, "bin/go"), args, {
    cwd,
    maxBuffer: 1e8,
    env: {
      HOME: work,
      PATH: "/usr/bin:/bin",
      GOROOT: goroot,
      GOCACHE: join(work, "cache"),
      GOPATH: join(work, "gopath"),
      GOMODCACHE: join(work, "modcache"),
      GOTOOLCHAIN: "local",
      GOFLAGS: "-trimpath",
      GOOS: "wasip1",
      GOARCH: "wasm",
    },
  }).then(({ stdout }) => stdout)

const press = (data) =>
  promisify(brotliCompress)(data, {
    params: {
      [constants.BROTLI_PARAM_QUALITY]: 11,
      [constants.BROTLI_PARAM_LGWIN]: 24,
      [constants.BROTLI_PARAM_SIZE_HINT]: data.length,
    },
  })

// How long the names and the files in it are, then the names, then the files.
// src/lib/go-engine.ts reads it.
function pack(files) {
  const list = Buffer.from(
    JSON.stringify(files.map(({ path, data }) => [path, data.length]))
  )
  const size = Buffer.alloc(4)
  size.writeUInt32LE(list.length)
  return Buffer.concat([size, list, ...files.map((f) => f.data)])
}

await mkdir(OUT, { recursive: true })
await mkdir(work, { recursive: true })
const version = (await go(["version"])).split(" ")[2]
console.log(version)

const tool = join(work, "tool.wasm")
const list = await overlay(goroot, join(work, "overlay"))
await go([
  "build",
  "-p=6",
  "-tags=compiler_bootstrap",
  "-overlay",
  list,
  "-ldflags=-s -w",
  "-o",
  tool,
  "cmd/compile",
])

const files = { tool: await readFile(tool) }
const packed = new Set()
const packages = {}
for (const [group, names] of Object.entries(GROUPS)) {
  const lines = await go([
    "list",
    "-p=6",
    "-export",
    "-deps",
    "-f",
    "{{if .Export}}{{.ImportPath}} {{.Export}}{{end}}",
    ...names.split(" "),
  ])
  const all = []
  for (const line of lines.trim().split("\n")) {
    const [path, file] = line.split(" ")
    if (packed.has(path)) continue
    packed.add(path)
    all.push({ path, data: await readFile(file) })
  }
  files[group] = pack(all)
  packages[group] = names.split(" ")
}

const info = { go: version, packages, files: {} }
await Promise.all(
  Object.entries(files).map(async ([name, data]) => {
    const small = await press(data)
    // What's served has to be what was built.
    if (!data.equals(await promisify(brotliDecompress)(small)))
      throw new Error(`${name} didn't survive compressing`)
    await writeFile(join(OUT, `go-${name}.br`), small)
    info.files[name] = {
      size: data.length,
      download: small.length,
      sha256: createHash("sha256").update(small).digest("hex"),
    }
    console.log(name, data.length, small.length)
  })
)
info.files = Object.fromEntries(
  Object.keys(files).map((name) => [name, info.files[name]])
)
await writeFile(join(OUT, "info.json"), `${JSON.stringify(info, null, 2)}\n`)
