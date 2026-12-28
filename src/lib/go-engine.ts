import { runWasi, type GoFiles } from "./go-wasi.ts"

// Turns a learner's Go into a program and runs it, with Go's own compiler and linker.
// The browser does this in a worker (go.worker.ts) and the lesson check in a thread of
// Node, so both grade with the same code.

export type GoFileText = { name: string; src: string }

export type GoRequest =
  | {
      do: "run"
      files: GoFileText[]
      // Runs the tests in the files that end in _test.go instead of main.
      test?: boolean
    }
  | { do: "format"; src: string }

// What Go said, in its own words. `go-errors.ts` adds a sentence to it.
export type GoError = {
  // The compiler refused it, the program crashed, or every goroutine waits forever.
  kind: "build" | "panic" | "deadlock" | "memory" | "stack"
  text: string
  // In the file it's about, from 1. 0 when it isn't about a line.
  file?: string
  line: number
  at: number
  // That line of code, without the space around it.
  code: string
  // Other things the compiler found, one line each.
  more?: string[]
}

export type GoTest = { name: string; fails?: string }

export type GoReply = {
  // What it printed.
  text: string
  error?: GoError
  tests?: GoTest[]
  // It printed far too much, so it was stopped.
  flood?: boolean
  // Only for "format". Nothing when the code can't be read.
  formatted?: string
}

// Enough for any lesson. Past it, a loop prints forever.
const MOST = 20_000

const encode = (text: string) => new TextEncoder().encode(text)
const decode = (data: Uint8Array) => new TextDecoder().decode(data)

class Flood extends Error {}

// Reads what scripts/go/build.mjs packed. The files stay where they are in memory.
export function unpack(data: Uint8Array): GoFiles {
  const size = new DataView(data.buffer, data.byteOffset).getUint32(0, true)
  const list = JSON.parse(decode(data.slice(4, 4 + size))) as [string, number][]
  let at = 4 + size
  return new Map(
    list.map(([path, length]) => [path, data.subarray(at, (at += length))])
  )
}

const SYSTEM = [
  "GOOS=wasip1",
  "GOARCH=wasm",
  "GOROOT=/go",
  "PWD=/",
  "TMPDIR=/tmp",
]

// A folder of other files is a package of its own: "shop/shop.go" is imported as
// "example.com/shop", when there's no go.mod that says otherwise.
const MODULE = "example.com"

const folderOf = (name: string) =>
  name.slice(0, Math.max(name.lastIndexOf("/"), 0))

export const importsOf = (src: string) =>
  [
    ...src
      .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "")
      .matchAll(/^\s*import\s*(?:\(([\s\S]*?)\)|([^\n;]*))/gm),
  ].flatMap(([, many, one]) =>
    [...(many ?? one).matchAll(/"([^"\n]+)"|`([^`]+)`/g)].map(
      (m) => m[1] ?? m[2]
    )
  )

// "main.go:9:2: declared and not used: x"
const PLACE = /^\/?(?:\.\/)?([^\s:]+\.go):(\d+)(?::(\d+))?: (.*)$/

export function makeEngine(tool: WebAssembly.Module) {
  const packages: GoFiles = new Map()
  const add = (pack: Uint8Array) => {
    for (const [path, data] of unpack(pack)) packages.set(path, data)
  }

  // All the memory that programs took since the start. Safari doesn't give it back while
  // the worker is there, see go-boot.ts.
  let used = 0
  const took = (bytes: number) => {
    used += bytes
  }

  const use = async (args: string[], files: GoFiles, stdin?: Uint8Array) => {
    let out = ""
    let err = ""
    const code = await runWasi(tool, {
      args,
      env: SYSTEM,
      files,
      stdin,
      took,
      print: (to, bytes) => {
        if (to === 1) out += decode(bytes)
        else err += decode(bytes)
      },
    })
    return { code, out, err }
  }

  const format = async (src: string): Promise<GoReply> => {
    const { code, out } = await use(["gofmt"], new Map(), encode(src))
    return { text: "", formatted: code === 0 ? out : undefined }
  }

  // Everything the compiler said about one package.
  const buildError = (said: string, files: GoFileText[]): GoError => {
    const lines: { text: string; place?: RegExpExecArray }[] = []
    for (const line of said.trim().split("\n")) {
      const place = PLACE.exec(line.replace(/ \(open : [^)]*\)$/, ""))
      // More about the line before it is further in.
      if (!place && lines.length && /^\s/.test(line))
        lines[lines.length - 1].text += `\n${line.trim()}`
      else
        lines.push({ text: place ? place[4] : line, place: place ?? undefined })
    }
    // An import or a name nobody uses is often only there because of the real mistake.
    const first =
      lines.find((l) => l.place && !/ and not used\b/.test(l.text)) ??
      lines.find((l) => l.place) ??
      lines[0]
    const file = first.place?.[1]
    const line = Number(first.place?.[2] ?? 0)
    const src = files.find((f) => f.name === file)?.src ?? ""
    const more = lines
      .filter((l) => l !== first && l.place)
      .map((l) => `${l.place![1]}:${l.place![2]}: ${l.text}`)
    return {
      kind: "build",
      text: first.text,
      file,
      line,
      at: Number(first.place?.[3] ?? 0),
      code: src.split("\n")[line - 1]?.trim() ?? "",
      ...(more.length && { more }),
    }
  }

  const build = async (given: GoFileText[], test?: boolean) => {
    const said = given.find((f) => f.name === "go.mod")?.src
    const root = /^module\s+(\S+)/m.exec(said ?? "")?.[1] ?? MODULE
    const sources = given.filter(
      ({ name }) => name.endsWith(".go") && (test || !name.endsWith("_test.go"))
    )
    const files: GoFiles = new Map(
      sources.map((f) => [`/${f.name}`, encode(f.src)])
    )
    let list = ""
    for (const [path, data] of packages) {
      files.set(`/pkg/${path}.a`, data)
      list += `packagefile ${path}=/pkg/${path}.a\n`
    }

    const compile = async (path: string, names: string[]) => {
      files.set("/list", encode(list))
      const to = path === "main" ? "/main.a" : `/mine/${path}.a`
      const { code, out, err } = await use(
        [
          "compile",
          "-o",
          to,
          "-p",
          path,
          "-complete",
          "-pack",
          "-c=1",
          "-importcfg",
          "/list",
          ...names.map((n) => `/${n}`),
        ],
        files
      )
      if (code !== 0) return buildError(out || err, sources)
      list += `packagefile ${path}=${to}\n`
    }

    // A package comes after the ones it imports.
    const folders = new Map<string, GoFileText[]>()
    for (const f of sources) {
      const folder = folderOf(f.name)
      folders.set(folder, [...(folders.get(folder) ?? []), f])
    }
    const order: string[] = []
    const visit = (folder: string, from: string[]) => {
      if (order.includes(folder) || from.includes(folder)) return
      for (const { src } of folders.get(folder)!)
        for (const path of importsOf(src))
          if (path.startsWith(`${root}/`)) {
            const next = path.slice(root.length + 1)
            if (folders.has(next)) visit(next, [...from, folder])
          }
      order.push(folder)
    }
    for (const folder of [...folders.keys()].sort().reverse()) visit(folder, [])

    let tests: string[] = []
    for (const folder of order) {
      const mine = folders.get(folder)!
      const testing = test && mine.some((f) => f.name.endsWith("_test.go"))
      const isMain = !folder && !testing
      const path = isMain ? "main" : folder ? `${root}/${folder}` : root
      const error = await compile(
        path,
        mine.map((f) => f.name)
      )
      if (error) return { error }
      if (!testing) continue
      // What `go test` does: a main that knows every test by name.
      tests = mine.flatMap((f) =>
        f.name.endsWith("_test.go")
          ? [
              ...f.src.matchAll(
                /^func (Test(?![a-z])\w*)\(\s*\w+\s+\*testing\.T\s*\)/gm
              ),
            ].map((m) => m[1])
          : []
      )
      sources.push({ name: "all_tests.go", src: "" })
      files.set(
        "/all_tests.go",
        encode(`package main

import (
	"testing"
	${tests.length ? "it" : "_"} ${JSON.stringify(path)}
)

func main() {
	testing.Main(func(_, _ string) (bool, error) { return true, nil }, []testing.InternalTest{
${tests.map((name) => `		{Name: "${name}", F: it.${name}},`).join("\n")}
	}, nil, nil)
}
`)
      )
      const broken = await compile("main", ["all_tests.go"])
      if (broken) return { error: broken }
    }

    files.set("/list", encode(list))
    const { code, out, err } = await use(
      [
        "link",
        "-o",
        "/main.wasm",
        "-importcfg",
        "/list",
        "-buildmode=exe",
        "-s",
        "-w",
        "/main.a",
      ],
      files
    )
    if (code !== 0) {
      const text = (out || err).trim()
      return {
        error: {
          kind: "build",
          // The linker says this when there's no main.
          text: /main is undeclared/.test(text)
            ? "function main is undeclared in the main package"
            : text,
          line: 0,
          at: 0,
          code: "",
        } satisfies GoError,
      }
    }
    return { program: files.get("/main.wasm")! }
  }

  // A crash is said in the error stream, with where it was after it.
  const crash = (err: string, files: GoFileText[]): GoError | undefined => {
    const found = /^(panic: |fatal error: |runtime: out of memory)/m.exec(err)
    if (!found) return
    const said = err.slice(found.index)
    const memory = /out of memory/.test(said.slice(0, 300))
    const text = said
      .split(/\n\n?(?=goroutine \d)/)[0]
      .replace(/\n\[(?:recovered|signal)[\s\S]*/, "")
      .trim()
    // The first line of the learner's own code in the trace.
    let file: string | undefined
    let line = 0
    for (const [, name, at] of said.matchAll(/^\t\/?([^\s:]+\.go):(\d+)/gm))
      if (files.some((f) => f.name === name)) {
        file = name
        line = Number(at)
        break
      }
    const src = files.find((f) => f.name === file)?.src ?? ""
    return {
      kind: memory ? "memory" : /deadlock!/.test(text) ? "deadlock" : "panic",
      text: memory ? "out of memory" : text,
      file,
      line,
      at: 0,
      code: src.split("\n")[line - 1]?.trim() ?? "",
    }
  }

  // What a test says comes right after the line that it runs, or that it goes on. How it
  // ended comes later, in the order they started.
  const readTests = (out: string): GoTest[] => {
    const said = new Map<string, string[]>()
    const failed = new Set<string>()
    const skipped = new Set<string>()
    let now: string | undefined
    for (const line of out.split("\n")) {
      const [, how, name] =
        /^\s*(=== RUN|=== NAME|=== CONT|--- PASS|--- FAIL|--- SKIP):?\s+(\S+)/.exec(
          line
        ) ?? []
      if (how) {
        now = how.startsWith("===") ? name : undefined
        if (!said.has(name)) said.set(name, [])
        if (how === "--- FAIL") failed.add(name)
        if (how === "--- SKIP") skipped.add(name)
      } else if (now && /^\s/.test(line) && line.trim())
        said.get(now)?.push(line.trim().replace(/^\S+_test\.go:\d+: /, ""))
    }
    return [...said]
      .filter(([name]) => !skipped.has(name))
      .map(([name, why]) => ({
        name,
        ...(failed.has(name) && { fails: why.join("\n") }),
      }))
  }

  // `begin` is called when the learner's own code starts, so building it doesn't count
  // as time it took.
  const run = async (
    ask: GoRequest,
    begin: () => void = () => {}
  ): Promise<GoReply> => {
    if (ask.do === "format") return format(ask.src)
    const { files: given, test } = ask
    const { program, error } = await build(given, test)
    if (!program) return { text: "", error }

    const module = await WebAssembly.compile(program as BufferSource)
    // In the order it was printed, with the error stream on its own too.
    let all = ""
    let err = ""
    const say = new TextDecoder()
    const complain = new TextDecoder()
    begin()
    let code = 0
    let flood = false
    try {
      code = await runWasi(module, {
        args: test ? ["test", "-test.v"] : ["main"],
        env: ["GOOS=wasip1", "PWD=/"],
        took,
        // The other files are there to open, like in a real folder.
        files: new Map(given.map((f) => [`/${f.name}`, encode(f.src)])),
        print: (to, bytes) => {
          if (to === 1) all += say.decode(bytes, { stream: true })
          else {
            const part = complain.decode(bytes, { stream: true })
            err += part
            // A crash is told apart from what the code printed itself.
            if (!/^(?:panic: |fatal error: |runtime: )/m.test(err)) all += part
          }
          if (all.length + err.length > MOST * 4) throw new Flood()
        },
      })
    } catch (e) {
      // A function that calls itself forever fills the browser's stack before Go's own
      // is full. Go would say it with these words.
      if (/call stack|too much recursion/i.test(String(e)))
        return {
          text: all.slice(0, MOST),
          error: {
            kind: "stack",
            text: "fatal error: stack overflow",
            line: 0,
            at: 0,
            code: "",
          },
        }
      if (!(e instanceof Flood)) throw e
      flood = true
    }
    if (flood || all.length > MOST)
      return { text: all.slice(0, MOST), flood: true }
    const crashed = code !== 0 ? crash(err, given) : undefined
    return {
      text: all,
      error: crashed,
      ...(test && { tests: readTests(all) }),
    }
  }

  return { add, run, used: () => used }
}
