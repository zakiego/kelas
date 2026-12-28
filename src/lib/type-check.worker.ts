/// <reference lib="webworker" />
import ts from "typescript"
import type { Fault } from "./fault"
import type { TypeRequest, TypeResult } from "./type-check"

// The real compiler, so any correct way to write a type passes. It runs in its own
// worker and only loads on steps that check types.
const libs = import.meta.glob<string>(
  [
    "/node_modules/typescript/lib/lib.es5.d.ts",
    "/node_modules/typescript/lib/lib.es20{15,16,17,18,19,20,21,22}*.d.ts",
    "/node_modules/typescript/lib/lib.decorators*.d.ts",
  ],
  { query: "?raw", import: "default", eager: true }
)

const files = new Map<string, string>([
  [
    "/env.d.ts",
    "declare const console: Record<'log' | 'info' | 'warn' | 'error', (...data: unknown[]) => void>",
  ],
])
for (const [path, src] of Object.entries(libs))
  files.set(`/lib/${path.split("/").pop()}`, src)

const options: ts.CompilerOptions = {
  strict: true,
  noEmit: true,
  target: ts.ScriptTarget.ES2022,
  lib: ["lib.es2022.d.ts"],
  types: [],
  moduleDetection: ts.ModuleDetectionKind.Force,
  module: ts.ModuleKind.ESNext,
  skipLibCheck: true,
}

const parsed = new Map<string, ts.SourceFile>()

function program(main: string) {
  const host: ts.CompilerHost = {
    getSourceFile: (name) => {
      if (name === "/main.ts")
        return ts.createSourceFile(name, main, ts.ScriptTarget.ES2022, true)
      const src = files.get(name)
      if (src === undefined) return undefined
      const file =
        parsed.get(name) ??
        ts.createSourceFile(name, src, ts.ScriptTarget.ES2022)
      parsed.set(name, file)
      return file
    },
    getDefaultLibFileName: () => "/lib/lib.es2022.d.ts",
    getDefaultLibLocation: () => "/lib",
    writeFile: () => {},
    getCurrentDirectory: () => "/",
    getCanonicalFileName: (f) => f,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => "\n",
    fileExists: (f) => f === "/main.ts" || files.has(f),
    readFile: (f) => files.get(f),
  }
  return ts.createProgram(["/env.d.ts", "/main.ts"], options, host)
}

const say = (d: ts.Diagnostic): Fault => {
  // The whole message, because the reason is often in its last line. Every line has a
  // code of its own, which the translation goes by.
  const lines: { code: number; messageText: string }[] = []
  const add = (m: ts.DiagnosticMessageChain, deep: number) => {
    lines.push({
      code: m.code,
      messageText: "  ".repeat(deep) + m.messageText,
    })
    m.next?.forEach((next) => add(next, deep + 1))
  }
  if (typeof d.messageText === "string")
    lines.push({ code: d.code, messageText: d.messageText })
  else add(d.messageText, 0)
  // A long one says the same thing about every layer, and a function with more than one
  // way to call it says it for each. The ends say the most.
  const NO_OVERLOAD = 2769
  const head = d.code === NO_OVERLOAD ? 1 : 2
  const shown =
    lines.length > 4 ? [...lines.slice(0, head), ...lines.slice(-2)] : lines
  const line = d.file
    ? d.file.getLineAndCharacterOfPosition(d.start ?? 0).line + 1
    : 0
  return {
    key: "line",
    args: [
      String(line),
      shown.map((l) => l.code).join(),
      shown.map((l) => l.messageText).join("\n"),
    ],
  }
}

// Names from `typed` that were declared without a type written on them. For a function
// that's the type of what it gives back.
function untyped(file: ts.SourceFile, typed: string[]) {
  const written = new Set<string>()
  const visit = (node: ts.Node) => {
    if (
      (ts.isVariableDeclaration(node) ||
        ts.isParameter(node) ||
        ts.isFunctionDeclaration(node)) &&
      node.name &&
      ts.isIdentifier(node.name)
    ) {
      const init = ts.isVariableDeclaration(node) ? node.initializer : undefined
      const fn =
        init && (ts.isArrowFunction(init) || ts.isFunctionExpression(init))
          ? init
          : undefined
      if (node.type || fn?.type) written.add(node.name.text)
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return typed.filter((name) => !written.has(name))
}

function check({ src, typed = [], probes = [] }: TypeRequest): TypeResult {
  const broken = ts.transpileModule(src, {
    reportDiagnostics: true,
    compilerOptions: options,
  }).diagnostics
  if (broken?.length)
    return { errors: broken.slice(0, 2).map(say), untyped: [], probes: [] }

  // Each probe sits in its own block after the learner's code, so one program
  // answers for all of them.
  let main = `${src}\n`
  const spans = probes.map((p) => {
    const from = main.length
    main += `;{\n${p}\n}\n`
    return [from, main.length]
  })
  // Makes it a module, so `await` works at the top like it does when it runs.
  const p = program(`${main}export {}\n`)
  const file = p.getSourceFile("/main.ts")!
  const found = [
    ...p.getSyntacticDiagnostics(file),
    ...p.getSemanticDiagnostics(file),
  ]
  const at = (d: ts.Diagnostic) => d.start ?? 0
  return {
    errors: found
      .filter((d) => at(d) <= src.length)
      .slice(0, 2)
      .map(say),
    untyped: untyped(file, typed),
    probes: spans.map(
      ([from, to]) => !found.some((d) => at(d) >= from && at(d) < to)
    ),
  }
}

self.onmessage = (e: MessageEvent<TypeRequest & { id: number }>) => {
  self.postMessage({ id: e.data.id, ...check(e.data) })
}
