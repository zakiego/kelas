// Go's compiler can write code for eleven kinds of chips, and a browser only needs
// WebAssembly. This makes copies of a few of its files without the rest, for
// `go build -overlay`. Nothing about how it reads Go or what it says changes.
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises"
import { join } from "node:path"

const HERE = import.meta.dirname
const CHIPS = [
  "386",
  "AMD64",
  "ARM64",
  "ARM",
  "LOONG64",
  "MIPS64",
  "MIPS",
  "PPC64",
  "RISCV64",
  "S390X",
]
const chip = new RegExp(`^(?:${CHIPS.join("|")})`)

// Fails when a new version of Go looks different, so it's never trimmed wrong in
// silence.
function cut(src, from, to, by = "") {
  const start = src.indexOf(from)
  const end = src.indexOf(to, start + from.length)
  if (start < 0 || end < 0) throw new Error(`Can't find ${from} ... ${to}`)
  return src.slice(0, start) + by + src.slice(end)
}

function swap(src, from, to) {
  if (src.split(from).length !== 2) throw new Error(`Can't find ${from} once`)
  return src.replace(from, () => to)
}

// Imports that nothing uses anymore are errors in Go.
function dropImports(src) {
  const [head] = /^import \([\s\S]*?^\)/m.exec(src) ?? []
  if (!head) return src
  const rest = src.replace(head, "")
  const kept = head.replace(
    /^\t"cmd\/internal\/obj\/(\w+)"\n/gm,
    (line, name) => (new RegExp(`\\b${name}\\.`).test(rest) ? line : "")
  )
  return src.replace(head, () => kept)
}

// Every operation of every chip is in one table. The places have to stay, but those of
// other chips can be empty.
function opTable(src) {
  const names = [
    .../\n\tOpInvalid Op = iota\n([\s\S]*?)\n\)/
      .exec(src)[1]
      .matchAll(/^\tOp(\w+)$/gm),
  ].map((m) => m[1])
  const open = "var opcodeTable = [...]opInfo{\n"
  const start = src.indexOf(open) + open.length
  const end = src.indexOf("\n}\n", start) + 1
  // The first one is OpInvalid.
  let at = -1
  const table = src
    .slice(start, end)
    .replace(/^\t\{[^\n]*\},?$|^\t\{\n[\s\S]*?^\t\},$/gm, (entry) => {
      const name = at < 0 ? "" : names[at]
      at++
      return chip.test(name) ? "\t{}," : entry
    })
  if (at !== names.length)
    throw new Error(`${at} operations in the table, ${names.length} names`)
  let out = src.slice(0, start) + table + src.slice(end)
  // Their registers.
  out = out.replace(
    new RegExp(
      `^var registers(?:${CHIPS.join("|")}) = \\[\\.\\.\\.\\]Register\\{[\\s\\S]*?^\\}\\n`,
      "gm"
    ),
    ""
  )
  return dropImports(out)
}

export async function overlay(goroot, dir) {
  const root = join(goroot, "src/cmd")
  const read = (path) => readFile(join(root, path), "utf8")
  const files = {}
  const put = async (path, src) => {
    const to = join(dir, path.replaceAll("/", "_"))
    await writeFile(to, src)
    files[join(root, path)] = to
  }
  await mkdir(dir, { recursive: true })

  // Our own way in: one program that is the compiler, the linker and gofmt.
  files[join(root, "compile/main.go")] = join(HERE, "main.go")
  files[join(root, "link/kelas/link.go")] = join(HERE, "link.go")

  const ssa = "compile/internal/ssa"
  let config = await read(`${ssa}/config.go`)
  config = cut(
    config,
    '\tcase "amd64":\n\t\tc.PtrSize',
    '\tcase "wasm":\n\t\tc.PtrSize'
  )
  config = cut(config, "\tif ctxt.Flag_shared {", "\tc.buildRecipes(arch)")
  await put(`${ssa}/config.go`, config)
  await put(`${ssa}/opGen.go`, opTable(await read(`${ssa}/opGen.go`)))
  // An empty path is a file that isn't there.
  for (const name of await readdir(join(root, ssa)))
    if (/^rewrite(?!dec|generic|Cond)/.test(name) && chip.test(name.slice(7)))
      files[join(root, ssa, name)] = ""

  // SIMD instructions are still an experiment, and off.
  const gen = "compile/internal/ssagen"
  let intrinsics = await read(`${gen}/intrinsics.go`)
  intrinsics = swap(intrinsics, "\t\tsimdAMD64Intrinsics(addF)\n", "")
  intrinsics = swap(intrinsics, "\t\tsimdARM64Intrinsics(addF)\n", "")
  await put(`${gen}/intrinsics.go`, intrinsics)

  // A slice that never stops growing would take the whole browser down. With at most
  // 256 MB, Go says "out of memory" instead.
  await put(
    "link/internal/wasm/asm.go",
    swap(
      await read("link/internal/wasm/asm.go"),
      "\tctxt.Out.WriteByte(0x00)                         // no maximum memory size\n\twriteUleb128(ctxt.Out, initialSize/wasmPageSize) // minimum (initial) memory size\n",
      "\tctxt.Out.WriteByte(0x01)\n\twriteUleb128(ctxt.Out, initialSize/wasmPageSize)\n\twriteUleb128(ctxt.Out, 4096)\n"
    )
  )

  const list = join(dir, "overlay.json")
  await writeFile(list, JSON.stringify({ Replace: files }, null, 2))
  return list
}
