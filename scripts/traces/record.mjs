// Runs the code of a `trace` step with the app's own runners and writes down what
// happened: every line in the order it ran, what each value was right before it, and
// what the line printed. Nobody types these by hand, see README.md under "Trace steps".
//
// Each language gets marks put in its code. A mark prints one line that starts with
// MARK, so marks and real output come back in the right order.
import { parse } from "acorn"

const MARK = "\u0001"

// Every mark is one moment: the line that's about to run (0 when a function is done),
// which call of a function it's in, and the text of every watched value, or null when it
// isn't there.
export async function record({ code: { lang, src }, watch }, run) {
  const marked = { js: markJs, python: markPython, go: markGo }[lang](
    src,
    watch
  )
  const { logs, error } = await run(lang, marked)
  if (error) throw new Error(`the code stops with ${JSON.stringify(error)}`)
  const marks = []
  for (const line of logs) {
    if (line.startsWith(MARK)) {
      const [at, frame, ...values] = JSON.parse(line.slice(1))
      marks.push({ at, frame, values, out: [] })
    } else if (marks.length) marks.at(-1).out.push(line)
  }
  const lines = src.split("\n")
  // What a line did shows at the next mark in the same call of a function.
  const nextOf = marks.map((m, i) =>
    marks.findIndex((n, j) => j > i && n.frame === m.frame)
  )
  const moments = []
  // What came out after a function was done is from the line that called it.
  let later = []
  marks.forEach((m, i) => {
    const caller = nextOf.lastIndexOf(i)
    if (caller >= 0 && caller < i - 1)
      moments.push({
        line: marks[caller].at,
        before: marks[caller].values,
        after: m.values,
        ...(later.length && { out: later }),
      })
    if (caller >= 0) later = []
    const leaves = m.at === 0 || /\breturn\b/.test(lines[m.at - 1])
    if (leaves) later = m.out
    if (m.at === 0) return
    const next = nextOf[i]
    const calls = next > i + 1
    moments.push({
      line: m.at,
      before: m.values,
      after: calls || next < 0 ? m.values : marks[next].values,
      ...(!leaves && m.out.length && { out: m.out }),
      ...(calls && { calls: true }),
    })
  })
  return moments
}

// --- JavaScript ---

const SHOW_JS = String.raw`
const $show = (v, inside) =>
  typeof v === "function" ? null
  : typeof v === "string" ? JSON.stringify(v)
  : Array.isArray(v) ? "[" + v.map((x) => $show(x, true)).join(", ") + "]"
  : v instanceof Map ? "Map { " + [...v].map(([k, x]) => $show(k, true) + " => " + $show(x, true)).join(", ") + " }"
  : v instanceof Set ? "Set { " + [...v].map((x) => $show(x, true)).join(", ") + " }"
  : v instanceof Promise ? "Promise"
  : v && typeof v === "object" ? (Object.keys(v).length ? "{ " + Object.entries(v).map(([k, x]) => k + ": " + $show(x, true)).join(", ") + " }" : "{}")
  : String(v)
let $frames = 0
const $log = console.log
const $at = (frame, line, reads) => $log("\u0001" + JSON.stringify([line, frame, ...reads.map((read) => { try { return $show(read()) } catch { return null } })]))
const $f = 0
`

const LOOPS = new Set([
  "ForStatement",
  "ForOfStatement",
  "ForInStatement",
  "WhileStatement",
])
const FUNCTIONS = new Set([
  "FunctionDeclaration",
  "FunctionExpression",
  "ArrowFunctionExpression",
])

function markJs(src, watch) {
  const tree = parse(src, {
    ecmaVersion: "latest",
    locations: true,
    allowAwaitOutsideFunction: true,
  })
  const reads = `[${watch.map((w) => `() => (${w})`).join(", ")}]`
  const at = (line) => `$at($f, ${line}, ${reads});`
  const edits = []
  const put = (place, text) => edits.push([place, text])

  // `from` is the line of the statement around this one, when it's on the same line.
  const list = (body, loop, from) => {
    for (const node of body) {
      const line = node.loc.start.line
      if (node.type !== "FunctionDeclaration" && line !== from)
        put(node.start, at(line))
      visit(node, loop, line)
    }
  }
  const visit = (node, loop, line) => {
    if (node.type === "ContinueStatement") {
      put(node.start, `{ ${at(loop)}`)
      put(node.end, " }")
      return
    }
    if (LOOPS.has(node.type)) {
      const { body } = node
      if (body.type !== "BlockStatement")
        throw new Error(`the loop on line ${line} needs { }`)
      children(node, loop, line, body)
      list(body.body, line)
      // The first line of the loop runs again before the next round.
      put(body.end - 1, at(line))
      return
    }
    if (FUNCTIONS.has(node.type)) {
      if (node.body.type !== "BlockStatement") return
      put(node.body.start + 1, "const $f = ++$frames;")
      list(node.body.body)
      put(node.body.end - 1, at(0))
      return
    }
    if (node.type === "BlockStatement") return list(node.body, loop, line)
    children(node, loop, line)
  }
  const children = (node, loop, line, skip) => {
    for (const child of Object.values(node).flat())
      if (child && typeof child.type === "string" && child !== skip)
        visit(child, loop, line)
  }
  list(tree.body)
  // A stable order: what was put first at the same place stays first.
  const marked = edits
    .map((e, i) => [...e, i])
    .sort((a, b) => b[0] - a[0] || b[2] - a[2])
    .reduce((s, [p, text]) => s.slice(0, p) + text + s.slice(p), src)
  return `${SHOW_JS}\n${marked}\n${at(0)}`
}

// --- Python ---

const markPython = (src, watch) => `
import sys, json
_src = json.loads(${JSON.stringify(JSON.stringify(src))})
_watch = json.loads(${JSON.stringify(JSON.stringify(watch))})
_frames = []
def _show(frame, name):
    try:
        v = eval(name, frame.f_globals, frame.f_locals)
    except Exception:
        return None
    return None if callable(v) or type(v).__name__ == "module" else repr(v)
def _trace(frame, event, arg):
    code = frame.f_code
    if code.co_filename != "kelas.py" or (code.co_name[0] == "<" and code.co_name != "<module>"):
        return None
    # The inside of a class runs once too, when Python reads it. Nobody waits for that.
    if code.co_name != "<module>" and not code.co_flags & 1:
        return None
    if event in ("line", "return"):
        if frame not in _frames:
            _frames.append(frame)
        line = frame.f_lineno if event == "line" else 0
        if line == 0 or not _src.split("\\n")[line - 1].startswith(("def ", "class ")):
            print("\\x01" + json.dumps([line, _frames.index(frame), *(_show(frame, w) for w in _watch)]))
    return _trace
_code = compile(_src, "kelas.py", "exec")
sys.settrace(_trace)
try:
    exec(_code, {"__name__": "__main__"})
finally:
    sys.settrace(None)
`

// --- Go ---

const SHOW_GO = `package main

import (
	"fmt"
	"strconv"
	"strings"
)

var kelasFrames = 0

func kelasIn() int {
	kelasFrames++
	return kelasFrames
}

func kelasAt(frame, line int, values ...any) {
	all := []string{strconv.Itoa(line), strconv.Itoa(frame)}
	for _, v := range values {
		if v == kelasNone {
			all = append(all, "null")
			continue
		}
		text := strings.ReplaceAll(fmt.Sprintf("%#v", v), "main.", "")
		if v == nil {
			text = "nil"
		}
		all = append(all, strconv.Quote(text))
	}
	fmt.Println("\\x01[" + strings.Join(all, ",") + "]")
}

type kelasNothing struct{}

var kelasNone any = kelasNothing{}
`

const WORDS = new Set([
  "len",
  "cap",
  "string",
  "int",
  "float64",
  "true",
  "false",
])
const namesIn = (text) =>
  [...text.matchAll(/(?<![.\w"])[A-Za-z_]\w*/g)]
    .map((m) => m[0])
    .filter((n) => !WORDS.has(n))

// Reads code the way gofmt writes it: one statement a line, and every block opens at
// the end of a line. The compiler says so when it's anything else.
function markGo(src, watch) {
  const whole = /^func main\(/m.test(src)
  // [names, the line of the loop it belongs to, a function]
  const blocks = [{ names: new Set() }]
  const out = []
  const reads = () => {
    const known = new Set(blocks.flatMap((b) => [...b.names]))
    return watch
      .map((w) => (namesIn(w).every((n) => known.has(n)) ? w : "kelasNone"))
      .join(", ")
  }
  const at = (line) => `kelasAt(kelasFrame, ${line}, ${reads()})`
  if (!whole) blocks.push({ names: new Set(), fn: true })
  let before = ""
  src.split("\n").forEach((text, i) => {
    const line = i + 1
    const code = text.replace(/\/\/.*/, "").trim()
    const inside = blocks.some((b) => b.fn)
    const top = blocks.at(-1)
    if (!code) return out.push(text)
    if (code.startsWith("}")) {
      // The first line of the loop runs again before the next round.
      if (top.loop && !/^(?:return|break|continue)\b/.test(before))
        out.push(at(top.loop))
      if (top.fn && !before.startsWith("return")) out.push(at(0))
      blocks.pop()
    } else if (inside && !/^(?:case\b|default:)/.test(code)) {
      out.push(at(line))
      if (/^continue\b/.test(code))
        out.push(at(blocks.findLast((b) => b.loop).loop))
    }
    out.push(text)
    before = code
    const names = new Set()
    const made = /^(?:for |if |switch |\} else if )?([\w, ]+?) :?= /.exec(code)
    if (code.includes(":=") && made)
      namesIn(made[1]).forEach((n) => names.add(n))
    const typed = /^(?:var|const) ([\w, ]+?)(?: [\w[\]*.]+)?(?: =|$)/.exec(code)
    if (typed) names.add(typed[1].split(",")[0].trim().split(" ")[0])
    if (code.endsWith("{") && !/^(?:type|var|const)\b/.test(code)) {
      const fn = /\bfunc\b[^{]*\{$/.test(code)
      const block = { names, fn, loop: /^for\b/.test(code) ? line : undefined }
      if (fn) {
        block.names = new Set(
          namesIn(
            /\(([^)]*)\)/.exec(code.replace(/^func \([^)]*\)/, "func"))?.[1] ??
              ""
          )
        )
        out.push("kelasFrame := kelasIn()")
      }
      blocks.push(block)
    } else if (code.endsWith("{")) blocks.push({ names: new Set() })
    else if (!code.startsWith("}"))
      names.forEach((n) => blocks.at(-1).names.add(n))
  })
  const body = out.join("\n")
  const packs = [
    "errors",
    "fmt",
    "os",
    "slices",
    "sort",
    "strconv",
    "strings",
    "time",
  ]
    .filter((p) => new RegExp(`\\b${p}\\.`).test(src))
    .map((p) => `\t"${p}"`)
  const head = `package main\n\n${packs.length ? `import (\n${packs.join("\n")}\n)\n` : ""}`
  return [
    {
      name: "main.go",
      src: whole
        ? `${head}\n${body}`
        : `${head}\nfunc main() {\nkelasFrame := kelasIn()\n${body}\n${at(0)}\n}`,
    },
    { name: "kelas.go", src: SHOW_GO },
  ]
}
