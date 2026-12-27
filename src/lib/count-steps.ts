// Gets a learner's code ready to be counted, so a right answer that takes too much work
// can be told apart from a quick one. A step is one round of a loop, one time a function
// calls itself, or one item a built-in like `includes` goes through. That's the same
// number on every device, and time isn't.
//
// This only puts the marks in. `tally.ts` is what they call while the code runs.
import type * as Acorn from "acorn"

type Node = Acorn.AnyNode
type Named = { name?: string; fn: Acorn.Function; calls: Set<string> }

// Methods that go through what they're called on. Others, like push, get and has, do
// their work in one go and belong to the round they're in.
const WALKS = new Set(
  "includes indexOf lastIndexOf find findIndex findLast findLastIndex some every forEach map filter reduce reduceRight flatMap flat slice concat join reverse toReversed fill sort toSorted shift unshift splice toSpliced with copyWithin split".split(
    " "
  )
)
const COPIES = new Set(["Set", "Map"])
const FROM = new Map([
  ["Array", ["from"]],
  ["Object", ["keys", "values", "entries", "fromEntries", "assign"]],
])

const LOOPS = new Set([
  "ForStatement",
  "ForOfStatement",
  "ForInStatement",
  "WhileStatement",
  "DoWhileStatement",
])
const FUNCTIONS = new Set([
  "FunctionDeclaration",
  "FunctionExpression",
  "ArrowFunctionExpression",
])

const isNode = (v: unknown): v is Node =>
  !!v && typeof (v as Node).type === "string"

function walk(
  node: Node,
  visit: (node: Node, parent?: Node) => void,
  up?: Node
) {
  visit(node, up)
  for (const value of Object.values(node))
    for (const child of Array.isArray(value) ? value : [value])
      if (isNode(child)) walk(child, visit, node)
}

// Functions that end up calling themselves, also through another one.
function recursive(all: Named[]) {
  const reaches = (from: Named, goal: string, seen = new Set<string>()) =>
    [...from.calls].some((name): boolean => {
      if (name === goal) return true
      if (seen.has(name)) return false
      seen.add(name)
      return all.some((f) => f.name === name && reaches(f, goal, seen))
    })
  return all.filter((f) => f.name && reaches(f, f.name))
}

function nameOf(fn: Acorn.Function, parent?: Node) {
  if ("id" in fn && fn.id) return fn.id.name
  if (parent?.type === "VariableDeclarator" && parent.id.type === "Identifier")
    return parent.id.name
  if (
    (parent?.type === "MethodDefinition" || parent?.type === "Property") &&
    parent.key.type === "Identifier"
  )
    return parent.key.name
}

// `free` is how many characters at the start don't count, for making the data.
// Gives back null for code that doesn't parse. Then running it says what's wrong.
export function markSteps(
  { parse }: Pick<typeof Acorn, "parse">,
  src: string,
  free = 0
) {
  let tree: Acorn.Program
  try {
    tree = parse(src, {
      ecmaVersion: "latest",
      allowAwaitOutsideFunction: true,
      allowReturnOutsideFunction: true,
    })
  } catch {
    return null
  }

  const edits: { at: number; end: number; text: string; order: number }[] = []
  const put = (at: number, text: string, end = at) =>
    edits.push({ at, end, text, order: edits.length + 1 })
  const close = (at: number, text: string) =>
    edits.push({ at, end: at, text, order: -edits.length - 1 })
  const around = (node: Node, open: string) => {
    put(node.start, open)
    close(node.end, ")")
  }
  const functions: Named[] = []

  walk(tree, (node, parent) => {
    if (FUNCTIONS.has(node.type)) {
      const fn = node as Acorn.Function
      const calls = new Set<string>()
      walk(fn.body, (inside) => {
        if (inside.type !== "CallExpression") return
        const { callee } = inside
        if (callee.type === "Identifier") calls.add(callee.name)
        if (
          callee.type === "MemberExpression" &&
          callee.object.type === "ThisExpression" &&
          callee.property.type === "Identifier"
        )
          calls.add(callee.property.name)
      })
      functions.push({ fn, calls, name: nameOf(fn, parent) })
    }
    if (node.start < free) return

    if (LOOPS.has(node.type)) {
      const { body } = node as Acorn.WhileStatement
      if (body.type === "BlockStatement") put(body.start + 1, "$steps.round();")
      else {
        put(body.start, "{$steps.round();")
        close(body.end, "}")
      }
    }

    if (node.type === "SpreadElement") around(node.argument, "$steps.all(")

    // const [first, ...rest] = list
    if (
      node.type === "VariableDeclarator" &&
      node.init &&
      node.id.type === "ArrayPattern" &&
      node.id.elements.at(-1)?.type === "RestElement"
    )
      around(node.init, "$steps.all(")

    if (
      node.type === "NewExpression" &&
      node.callee.type === "Identifier" &&
      COPIES.has(node.callee.name) &&
      node.arguments[0] &&
      node.arguments[0].type !== "SpreadElement"
    )
      around(node.arguments[0], "$steps.all(")

    if (
      node.type !== "CallExpression" ||
      node.optional ||
      node.callee.type !== "MemberExpression" ||
      // Only a question mark in front of the last call, or the rest of the chain would
      // run where it should have stopped.
      node.callee.optional !== (parent?.type === "ChainExpression") ||
      node.callee.computed ||
      node.callee.property.type !== "Identifier" ||
      node.callee.object.type === "Super"
    )
      return
    const { object, property } = node.callee
    const made = object.type === "Identifier" && FROM.get(object.name)
    if (made) {
      if (made.includes(property.name))
        for (const arg of node.arguments)
          if (arg.type !== "SpreadElement" && !FUNCTIONS.has(arg.type))
            around(arg, "$steps.all(")
      return
    }
    if (!WALKS.has(property.name)) return
    // list.includes(x) becomes $steps.use(list,"includes",x)
    const dot = src.indexOf(".", object.end)
    const open = src.indexOf("(", property.end)
    // A comment in between can hold a dot too. That's rare, so it isn't counted.
    if (src.slice(object.end, open).includes("/")) return
    put(node.start, node.callee.optional ? "$steps.maybe(" : "$steps.use(")
    put(dot, ",", dot + 1)
    if (node.callee.optional) put(src.lastIndexOf("?", dot), "", dot)
    put(property.start, `"${property.name}"`, property.end)
    put(open, node.arguments.length ? "," : "", open + 1)
  })

  for (const { fn } of recursive(functions)) {
    if (fn.start < free) continue
    const { body } = fn
    if (body.type === "BlockStatement") put(body.start + 1, "$steps.call();")
    else around(body, "($steps.call(),")
  }

  // From the back, so the places in front stay right. Of two marks in one place, the
  // last one added goes in first: then the outer one opens before the inner one, and
  // closes after it.
  return edits
    .sort((a, b) => b.at - a.at || b.end - a.end || b.order - a.order)
    .reduce((s, e) => s.slice(0, e.at) + e.text + s.slice(e.end), src)
}
