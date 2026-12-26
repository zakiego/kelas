import { lastIndex, type Token } from "./code-tokens"
import { JS_WORDS, MEMBERS, TS_TYPES, TS_WORDS } from "./suggest-words"

// What a value is, as far as the code on screen shows it. No type means unknown,
// and then nothing is suggested.
export type CodeType = {
  // A key of MEMBERS, or object, union, null, function or tuple.
  k: string
  // What a list or set holds, or a map's values.
  of?: CodeType
  key?: CodeType
  fields?: Map<string, CodeType | undefined>
  parts?: (CodeType | undefined)[]
  // What a function gives back.
  gives?: CodeType
}
type Maybe = CodeType | undefined

type Name = {
  name: string
  // Token range the name can be used in, and where it starts to exist.
  scope: [number, number]
  from: number
  type: () => Maybe
}

const STRING: CodeType = { k: "string" }
const NUMBER: CodeType = { k: "number" }
const BOOLEAN: CodeType = { k: "boolean" }
const PRIMITIVES = /^(?:string|number|boolean)$/
const KEYWORDS = new Set(
  [...JS_WORDS, ...TS_WORDS, ...TS_TYPES, "import", "export", "from"].filter(
    (w) => /^[a-z]+$/.test(w) && !/^(?:console|atob|btoa)$/.test(w)
  )
)
const CLOSERS: Partial<Record<string, string>> = {
  "(": ")",
  "[": "]",
  "{": "}",
}
const POWER: Partial<Record<string, number>> = {
  "?": 1,
  "??": 2,
  "||": 2,
  "&&": 3,
  "===": 4,
  "!==": 4,
  "==": 4,
  "!=": 4,
  "<": 5,
  ">": 5,
  "<=": 5,
  ">=": 5,
  "+": 6,
  "-": 6,
  "*": 7,
  "/": 7,
  "%": 7,
  "**": 7,
}

const isNull = (t: Maybe) => t?.k === "null"
const list = (of: Maybe): CodeType => ({ k: "array", of })

// Reads names, scopes and simple types out of code that may be half written.
// Comments have to be dropped first.
export function readCode(toks: Token[]) {
  const n = toks.length
  const v = (i: number) => (i >= 0 && i < n ? toks[i].v : "")
  const isId = (i: number) => i >= 0 && i < n && toks[i].t === "id"
  const isOp = (i: number, op: string) => v(i) === op && toks[i].t === "op"

  // For each bracket the one that closes it, and for each token the bracket it's in.
  const pair: number[] = []
  const up: number[] = []
  const stack: number[] = []
  toks.forEach((t, i) => {
    const tail = t.t === "tpl" && t.v.startsWith("}")
    if (tail || (t.t === "op" && /^[)\]}]$/.test(t.v))) {
      const at = lastIndex(stack, (o) =>
        tail ? toks[o].t === "tpl" : CLOSERS[v(o)] === t.v
      )
      if (at >= 0) {
        pair[stack[at]] = i
        pair[i] = stack[at]
        stack.length = at
      }
    }
    up[i] = stack.at(-1) ?? -1
    if (t.t === "tpl" ? t.v.endsWith("${") : t.t === "op" && CLOSERS[t.v])
      stack.push(i)
  })
  // Where a bracket ends. One that's still open runs to the end.
  const close = (i: number) => (pair[i] > i ? pair[i] : n)

  const names: Name[] = []
  const types = new Map<string, () => Maybe>()
  const bodies: [number, number][] = []

  // Splits what's inside a bracket on its commas, as [from, to) ranges.
  const split = (open: number, seps = /^,$/) => {
    const out: [number, number][] = []
    let from = open + 1
    for (let i = from; i <= close(open) && i < n; i++) {
      const cut = up[i] === open && toks[i].t === "op" && seps.test(toks[i].v)
      if (!cut && i !== close(open)) continue
      if (i > from) out.push([from, i])
      from = i + 1
    }
    if (close(open) === n && from < n) out.push([from, n])
    return out
  }

  // Last token of the statement that starts at `i`.
  const statementEnd = (i: number): number => {
    if (isOp(i, "{")) return close(i)
    if (/^(?:if|for|while)$/.test(v(i)) && isOp(i + 1, "("))
      return statementEnd(close(i + 1) + 1)
    for (let j = i; j < n; j++) {
      if (toks[j].t === "op" && /^[)\]};]$/.test(v(j))) return j - 1
      const joins =
        (toks[j].t === "op" && /^(?:\??\.|[-+*/%?:=&|<>]+)$/.test(v(j))) ||
        (toks[j - 1]?.t === "op" &&
          /^(?:\??\.|=>|[-+*/%?:=&|,]+)$/.test(v(j - 1)))
      if (j > i && toks[j].nl && !joins) return j - 1
      if (pair[j] > j) j = pair[j]
      else if (CLOSERS[v(j)] && toks[j].t === "op") return n
    }
    return n
  }

  // --- Types written in the code

  function typeAt(i: number, end = n): [Maybe, number] {
    const parts: Maybe[] = []
    if (isOp(i, "|")) i++
    for (;;) {
      let [type, j] = typeAtom(i, end)
      while (isOp(j, "[") && isOp(j + 1, "]") && !toks[j].nl) {
        type = list(type)
        j += 2
      }
      parts.push(type)
      i = j
      if (i >= end || !(isOp(i, "|") || isOp(i, "&"))) break
      i++
    }
    return [union(parts), i]
  }

  function typeAtom(i: number, end: number): [Maybe, number] {
    if (i >= Math.min(end, n)) return [undefined, i]
    const { t } = toks[i]
    if (t === "str") return [STRING, i + 1]
    if (t === "num") return [NUMBER, i + 1]
    if (isOp(i, "{"))
      return [{ k: "object", fields: typeFields(i) }, close(i) + 1]
    if (isOp(i, "(")) {
      const next = close(i) + 1
      if (!isOp(next, "=>")) return [typeAt(i + 1, close(i))[0], next]
      const [gives, j] = typeAt(next + 1, end)
      return [{ k: "function", gives }, j]
    }
    if (t !== "id") return [undefined, i + 1]
    const args: Maybe[] = []
    let j = i + 1
    if (isOp(j, "<")) {
      do {
        const [arg, k] = typeAt(j + 1, end)
        args.push(arg)
        j = Math.max(k, j + 1)
      } while (isOp(j, ",") && j < end)
      if (isOp(j, ">")) j++
    }
    const name = v(i)
    if (PRIMITIVES.test(name)) return [{ k: name }, j]
    if (/^(?:null|undefined|void)$/.test(name)) return [{ k: "null" }, j]
    if (name === "Array") return [list(args[0]), j]
    if (name === "Set") return [{ k: "set", of: args[0] }, j]
    if (name === "Map") return [{ k: "map", key: args[0], of: args[1] }, j]
    if (name === "Partial" || name === "Readonly") return [args[0], j]
    return [once(name, () => types.get(name)?.()), j]
  }

  function typeFields(open: number) {
    const out = new Map<string, Maybe>()
    for (let i = open + 1; i < close(open); i++) {
      if (up[i] !== open || !isId(i)) continue
      const colon = isOp(i + 1, "?") ? i + 2 : i + 1
      if (!isOp(colon, ":")) continue
      const [type, next] = typeAt(colon + 1, close(open))
      out.set(v(i), type)
      i = next - 1
    }
    return out
  }

  function union(parts: Maybe[]): Maybe {
    const real = parts.filter((p) => !isNull(p))
    if (!real.length) return parts[0]
    const kinds = new Set(real.map((p) => p?.k))
    if (real.length === 1) return real[0]
    if (kinds.size === 1 && PRIMITIVES.test(real[0]?.k ?? "")) return real[0]
    return { k: "union", parts: real }
  }

  // Code can go round in circles, like `let a = b; let b = a`.
  const busy = new Set<string>()
  function once<T>(key: string, get: () => T): T | undefined {
    if (busy.has(key) || busy.size > 40) return undefined
    busy.add(key)
    try {
      return get()
    } finally {
      busy.delete(key)
    }
  }

  // --- Types of expressions. Each reader gives the type and the token after it.

  function expr(i: number, end = n, min = 0): [Maybe, number] {
    let [left, j] = unary(i, end)
    while (j < end) {
      const op = v(j)
      const power = toks[j].t === "op" ? POWER[op] : undefined
      if (!power || power <= min) break
      if (op === "?") {
        const [yes, k] = expr(j + 1, end)
        if (!isOp(k, ":")) return [yes, k]
        const [no, m] = expr(k + 1, end)
        return [union([yes, no]), m]
      }
      const [right, k] = expr(j + 1, end, power)
      if (power === 4 || power === 5) left = BOOLEAN
      else if (op === "&&") left = right
      else if (power === 2) left = union([left, right])
      else if (op !== "+") left = NUMBER
      else if (left?.k === "string" || right?.k === "string") left = STRING
      else
        left =
          left?.k === "number" && right?.k === "number" ? NUMBER : undefined
      j = Math.max(k, j + 1)
    }
    return [left, j]
  }

  function unary(i: number, end: number): [Maybe, number] {
    if (i >= Math.min(end, n)) return [undefined, i]
    if (v(i) === "typeof") return [STRING, unary(i + 1, end)[1]]
    if (v(i) === "await") return unary(i + 1, end)
    if (toks[i].t === "op") {
      if (v(i) === "!") return [BOOLEAN, unary(i + 1, end)[1]]
      if (/^(?:[-+]|\+\+|--)$/.test(v(i))) return [NUMBER, unary(i + 1, end)[1]]
    }
    return after(...primary(i, end), end)
  }

  function primary(i: number, end: number): [Maybe, number] {
    const { t } = toks[i]
    if (t === "str") return [STRING, i + 1]
    if (t === "num") return [NUMBER, i + 1]
    if (t === "tpl") {
      let j = i
      while (j < end && toks[j].t === "tpl" && v(j).endsWith("${")) j = close(j)
      return [STRING, j + 1]
    }
    if (isOp(i, "(")) {
      const next = close(i) + 1
      if (isOp(next, "=>"))
        return [{ k: "function" }, statementEnd(next + 1) + 1]
      return [expr(i + 1, close(i))[0], next]
    }
    if (isOp(i, "[")) {
      const items = split(i).map(
        ([from, to]) =>
          () =>
            expr(from, to)[0]
      )
      return [list(first(items)), close(i) + 1]
    }
    if (isOp(i, "{")) return [{ k: "object", fields: fields(i) }, close(i) + 1]
    if (t !== "id") return [undefined, i + 1]

    const name = v(i)
    if (name === "new") return made(i)
    if (name === "true" || name === "false") return [BOOLEAN, i + 1]
    if (name === "null" || name === "undefined") return [{ k: "null" }, i + 1]
    if (name === "function") {
      const open = isOp(i + 1, "(") ? i + 1 : i + 2
      return [{ k: "function" }, close(close(open) + 1) + 1]
    }
    if (isOp(i + 1, "=>")) return [{ k: "function" }, statementEnd(i + 2) + 1]
    const own = find(name, i)
    if (own) return [narrow(name, i, own.type()), i + 1]
    if (isOp(i + 1, "(")) {
      const next = close(i + 1) + 1
      if (/^(?:Number|parseInt|parseFloat)$/.test(name)) return [NUMBER, next]
      if (/^(?:String|atob|btoa)$/.test(name)) return [STRING, next]
      if (/^(?:Boolean|isNaN)$/.test(name)) return [BOOLEAN, next]
      if (name === "Array") return [list(undefined), next]
    }
    // Something built in, like Math.
    const known =
      MEMBERS[name] && /^[A-Z]|^console|^document|Storage$/.test(name)
    return [known ? { k: name } : undefined, i + 1]
  }

  // `new Map()` and friends.
  function made(i: number): [Maybe, number] {
    const [written, j] = typeAt(i + 1)
    const open = isOp(j, "(") ? j : -1
    const next = open < 0 ? j : close(open) + 1
    const name = v(i + 1)
    if (name === "Array") return [list(written?.of), next]
    if (name !== "Map" && name !== "Set") return [undefined, next]
    if (written?.of || open < 0 || !isOp(open + 1, "["))
      return [written ?? { k: name.toLowerCase() }, next]
    if (name === "Set") return [{ k: "set", of: expr(open + 1)[0]?.of }, next]
    // new Map([["a", 1]])
    const pairs = split(open + 1).map(([from]) =>
      isOp(from, "[") ? split(from) : []
    )
    const side = (s: number) =>
      first(pairs.flatMap((p) => (s in p ? [() => expr(...p[s])[0]] : [])))
    return [{ k: "map", key: side(0), of: side(1) }, next]
  }

  function first(items: (() => Maybe)[]): Maybe {
    for (const item of items) {
      const type = item()
      if (type && !isNull(type)) return type
    }
    return undefined
  }

  function fields(open: number) {
    const out = new Map<string, Maybe>()
    for (const [from, to] of split(open)) {
      if (toks[from].t !== "id" && toks[from].t !== "str") continue
      const name = v(from).replace(/^["']|["']$/g, "")
      if (!/^[\w$]+$/.test(name)) continue
      if (from + 1 === to) out.set(name, find(name, from)?.type())
      else if (isOp(from + 1, ":")) out.set(name, expr(from + 2, to)[0])
    }
    return out
  }

  // Everything that can follow a value: `.name`, `[0]`, `(…)`, `!` and `as T`.
  function after(type: Maybe, i: number, end: number): [Maybe, number] {
    while (i < end) {
      if (isOp(i, ".") || isOp(i, "?.")) {
        type = member(type, v(i + 1))
        i += 2
        // A built-in method already stands for what it gives back.
        if (isOp(i, "(") && type?.k !== "function") i = close(i) + 1
      } else if (isOp(i, "[") && !toks[i].nl) {
        const key = toks.at(i + 1)
        if (type?.k !== "string")
          type = key?.t === "str" ? member(type, key.v.slice(1, -1)) : type?.of
        i = close(i) + 1
      } else if (isOp(i, "(") && !toks[i].nl) {
        type = type?.gives
        i = close(i) + 1
      } else if (isOp(i, "!") && !toks[i].nl) i++
      else if (v(i) === "as" && toks[i].t === "id")
        [type, i] = typeAt(i + 1, end)
      else break
    }
    return [type, i]
  }

  function member(type: Maybe, name: string): Maybe {
    if (!type) return undefined
    if (type.fields) return type.fields.get(name)
    const code = MEMBERS[type.k]?.get(name)
    if (!code) return undefined
    const many = code.endsWith("[]")
    const base = many ? code.slice(0, -2) : code
    const one =
      base === "T" || base === "V"
        ? type.of
        : base === "K"
          ? type.key
          : base
            ? { k: base }
            : undefined
    return many ? list(one) : one
  }

  // What one round of a loop over it gives.
  function each(type: Maybe): Maybe {
    if (type?.k === "string") return STRING
    if (type?.k === "map") return { k: "tuple", parts: [type.key, type.of] }
    return type?.of
  }

  // Inside `if (typeof x === "string")` x is only a string, and past a branch that
  // returns it's only the rest.
  function narrow(name: string, at: number, type: Maybe): Maybe {
    if (type?.k !== "union") return type
    let parts = type.parts ?? []
    for (let i = 0; i < at; i++) {
      if (v(i) !== "typeof" || v(i + 1) !== name) continue
      const same = /^===?$/.test(v(i + 2))
      if (!same && !/^!==?$/.test(v(i + 2))) continue
      if (toks.at(i + 3)?.t !== "str") continue
      const kind = v(i + 3).slice(1, -1)
      const keep = (is: boolean) => {
        parts = parts.filter((p) => (p?.k === kind) === is)
      }
      const open = up[i]
      if (open > 0 && v(open - 1) === "if") {
        const body = close(open) + 1
        const end = statementEnd(body)
        const other = v(end + 1) === "else" ? statementEnd(end + 2) : end
        const leaves = toks
          .slice(body, end + 1)
          .some((t) => t.v === "return" || t.v === "throw")
        if (at <= i + 3) continue
        if (at <= end) keep(same)
        else if (at <= other || (leaves && at <= close(up[open]))) keep(!same)
      } else if (isOp(i + 4, "?") && at > i + 4 && at <= statementEnd(i)) {
        let colon = i + 5
        while (colon < n && !(isOp(colon, ":") && up[colon] === up[i])) colon++
        keep(at < colon ? same : !same)
      } else if (isOp(i + 4, "&&") && at <= statementEnd(i)) keep(same)
    }
    return union(parts)
  }

  // --- Names

  function add(
    name: string,
    scope: Name["scope"],
    from: number,
    type: () => Maybe
  ) {
    let known: { type: Maybe } | undefined
    const get = () => {
      if (known) return known.type
      const type_ = once(`${name}@${from}@${scope[0]}`, type)
      // A round trip that was cut short isn't the final word.
      if (!busy.size) known = { type: type_ }
      return type_
    }
    names.push({ name, scope, from, type: get })
  }

  const blockOf = (i: number): [number, number] => {
    let open = up[i]
    while (open >= 0 && !(isOp(open, "{") && braceKind(open) === "block"))
      open = up[open]
    return open < 0 ? [-1, n] : [open, close(open)]
  }

  // One name, or the names in [a, b] and { a, b }.
  function pattern(
    i: number,
    scope: Name["scope"],
    from: number,
    get: () => Maybe
  ) {
    if (isId(i)) return add(v(i), scope, from, get)
    if (isOp(i, "["))
      split(i).forEach(([at], slot) => {
        const type = () => {
          const whole = get()
          return whole?.parts ? whole.parts[slot] : whole?.of
        }
        if (isId(at)) add(v(at), scope, from, type)
      })
    if (isOp(i, "{"))
      split(i).forEach(([at]) => {
        const as = isOp(at + 1, ":") ? at + 2 : at
        if (isId(as)) add(v(as), scope, from, () => member(get(), v(at)))
      })
  }

  // `const x = …` after its keyword, with every name after a comma.
  function variables(i: number) {
    const loop = up[i] > 0 && v(up[i] - 1) === "for" ? up[i] : -1
    const scope: Name["scope"] =
      loop < 0 ? blockOf(i) : [loop, statementEnd(close(loop) + 1) + 1]
    const last = loop < 0 ? statementEnd(i - 1) : close(loop) - 1
    while (i <= last) {
      const at = i
      const name = v(i)
      i = CLOSERS[v(i)] ? close(i) + 1 : i + 1
      if (loop > 0 && (v(i) === "of" || v(i) === "in")) {
        const keys = v(i) === "in"
        const src = i + 1
        pattern(at, scope, close(loop), () =>
          keys ? STRING : each(expr(src, close(loop))[0])
        )
        return
      }
      const written = isOp(i, ":") ? i + 1 : -1
      if (written > 0) i = typeAt(written, last + 1)[1]
      const value = isOp(i, "=") ? i + 1 : -1
      while (i <= last && !isOp(i, ",")) i = pair[i] > i ? pair[i] + 1 : i + 1
      const end = i
      pattern(at, scope, end - 1, () => {
        if (written > 0) return typeAt(written)[0]
        if (value < 0) return undefined
        if (v(value) === "useState") return state(value)
        return filled(name, expr(value, end)[0])
      })
      i++
    }
  }

  // const [value, setValue] = useState(start)
  function state(i: number): Maybe {
    const [written, open] = isOp(i + 1, "<")
      ? typeAt(i + 2)
      : [undefined, i + 1]
    const start = written ?? expr(open + 1, close(open))[0]
    return {
      k: "tuple",
      parts: [isNull(start) ? undefined : start, { k: "function" }],
    }
  }

  // An empty list or map shows what it holds when something is put in it.
  function filled(name: string, type: Maybe): Maybe {
    const put = { array: "push", set: "add", map: "set" }[type?.k ?? ""]
    if (!type || !put || type.of) return type
    for (let i = 0; i < n - 4; i++) {
      if (v(i) !== name || !isOp(i + 1, ".") || v(i + 2) !== put) continue
      if (!isOp(i + 3, "(")) continue
      const args = split(i + 3).map(([from, to]) => expr(from, to)[0])
      if (put === "set") return { ...type, key: args[0], of: args[1] }
      return { ...type, of: args[0] }
    }
    return type
  }

  function params(
    open: number,
    scope: Name["scope"],
    guess: (i: number) => Maybe
  ) {
    split(open).forEach(([at, to], slot) => {
      let i = CLOSERS[v(at)] ? close(at) + 1 : at + 1
      if (isOp(i, "?")) i++
      pattern(at, scope, open, () => {
        if (isOp(i, ":")) return typeAt(i + 1, to)[0]
        if (isOp(i, "=")) return expr(i + 1, to)[0]
        return guess(slot)
      })
    })
  }

  // What a function gets where it's called.
  function passed(name: string, slot: number) {
    const calls: (() => Maybe)[] = []
    for (let i = 0; i < n; i++) {
      if (v(i) !== name || !isOp(i + 1, "(") || v(i - 1) === "function")
        continue
      const arg = split(i + 1).at(slot)
      if (arg) calls.push(() => expr(...arg)[0])
    }
    return first(calls)
  }

  // What names.map((name) => …) hands to its function.
  function handed(start: number, slot: number): Maybe {
    const open = up[start]
    if (open < 3 || !isOp(open, "(") || !isOp(open - 2, ".")) return undefined
    const on = before(open - 2)
    if (on?.k === "map") return slot ? on.key : on.of
    if (slot && v(open - 1) !== "sort") return NUMBER
    return on?.of
  }

  // The value that ends right before the dot at `dot`.
  function before(dot: number): Maybe {
    let i = dot - 1
    for (;;) {
      if (i < 0) return undefined
      if (toks[i].t === "tpl") {
        while (v(i).startsWith("}") && pair[i] < i) i = pair[i]
      } else if (toks[i].t === "op") {
        if (isOp(i, "!")) {
          i--
          continue
        }
        if (!/^[)\]]$/.test(v(i)) || !(pair[i] < i)) return undefined
        i = pair[i]
        const called =
          (isId(i - 1) && !KEYWORDS.has(v(i - 1))) || /^[)\]]$/.test(v(i - 1))
        if (called && !toks[i].nl) {
          i--
          continue
        }
      } else if (isId(i) && (isOp(i - 1, ".") || isOp(i - 1, "?."))) {
        i -= 2
        continue
      }
      break
    }
    if (v(i - 1) === "new") i--
    const [type] = after(...primary(i, dot), dot)
    return type
  }

  function find(name: string, at: number) {
    return visible(at).find((d) => d.name === name)
  }

  // Names that work at a spot, the closest ones first.
  function visible(at: number) {
    const body = bodies.at(
      lastIndex(bodies, ([from, to]) => from < at && at <= to)
    )
    return names
      .filter(
        ({ scope, from }) =>
          scope[0] < at &&
          at <= scope[1] &&
          // A function can use what's made further down, because it runs later.
          (from < at || (body && scope[0] < body[0]))
      )
      .sort((a, b) => b.scope[0] - a.scope[0] || a.from - b.from)
  }

  function braceKind(i: number): "block" | "type" | "object" | "import" | "" {
    if (i < 0 || !isOp(i, "{")) return ""
    const prev = v(i - 1)
    if (prev === "import") return "import"
    if (v(i - 2) === "interface") return "type"
    if (prev === "=" && toks[i - 2]?.t === "attr") return "block"
    if (prev === "=" && v(i - 3) === "type") return "type"
    if (/^[:|&<]$/.test(prev) && isTypeSpot(i)) return "type"
    return /^(?:[=:(,[?]|\?\?|\|\||&&|return)$/.test(prev) ? "object" : "block"
  }

  // Whether a type belongs here, as in `let x: ` or `type A = `.
  function isTypeSpot(i: number): boolean {
    if (v(i - 1) === "as" && isId(i - 1)) return true
    if (!/^[:|&<,=]$/.test(v(i - 1))) return false
    const home = up[i]
    for (let j = i - 1; j > home; j--) {
      const t = toks[j]
      if (pair[j] < j) {
        j = pair[j]
        continue
      }
      if (t.t !== "op") continue
      if (t.v === "=") return v(j - 2) === "type"
      if (t.v === ":") {
        if (braceKind(home) === "object" || v(j - 2) === "case") return false
        for (let k = j - 1; k > home && !toks[k + 1].nl; k--)
          if (isOp(k, "?") && k !== j - 1) return false
        return true
      }
      if (t.v === ",") {
        // Only between type arguments, like Map<string, number>.
        let k = j - 1
        while (k > home && !isOp(k, "<") && !/^[(=:;]$/.test(v(k))) k--
        if (!isOp(k, "<")) return false
      } else if (!/^[|&<>]$/.test(t.v)) return false
    }
    return false
  }

  toks.forEach((t, i) => {
    if (t.t === "op" && t.v === "=>") {
      const start = isOp(i - 1, ")") ? pair[i - 1] : i - 1
      // A bracket without its other half has no index.
      if (!(start >= 0)) return
      const body = isOp(i + 1, "{")
      const end = body
        ? close(i + 1)
        : Math.min(statementEnd(i + 1) + 1, close(up[start]))
      const scope: Name["scope"] = [start - 1, end]
      if (body) bodies.push([i + 1, end])
      if (isId(start)) add(v(start), scope, start, () => handed(start, 0))
      else if (isOp(start, "("))
        params(start, scope, (slot) => handed(start, slot))
      return
    }
    if (t.t !== "id" || isOp(i - 1, ".")) return
    if (t.v === "const" || t.v === "let" || t.v === "var") variables(i + 1)
    else if (t.v === "function") {
      const named = isId(i + 1)
      const open = named ? i + 2 : i + 1
      const written = isOp(close(open) + 1, ":") ? close(open) + 2 : -1
      if (named)
        add(v(i + 1), blockOf(i), -1, () => ({
          k: "function",
          gives: written > 0 ? typeAt(written)[0] : undefined,
        }))
      if (!isOp(open, "(")) return
      let body = written > 0 ? typeAt(written)[1] : close(open) + 1
      if (!isOp(body, "{")) body = n
      const end = body < n ? close(body) : n
      if (body < n) bodies.push([body, end])
      params(open, [open, end], (slot) =>
        named ? passed(v(i + 1), slot) : undefined
      )
    } else if (t.v === "class" && isId(i + 1))
      add(v(i + 1), blockOf(i), i, () => undefined)
    else if (t.v === "catch" && isOp(i + 1, "("))
      pattern(i + 2, [i, close(close(i + 1) + 1)], i, () => undefined)
    else if (t.v === "type" && isId(i + 1) && isOp(i + 2, "="))
      types.set(v(i + 1), () => typeAt(i + 3)[0])
    else if (t.v === "interface" && isId(i + 1))
      types.set(v(i + 1), () => ({ k: "object", fields: typeFields(i + 2) }))
    else if (t.v === "import") {
      if (isId(i + 1)) add(v(i + 1), [-1, n], -1, () => undefined)
      const open = isOp(i + 1, "{") ? i + 1 : i + 3
      if (!isOp(open, "{")) return
      for (const [, to] of split(open))
        if (isId(to - 1)) add(v(to - 1), [-1, n], -1, () => undefined)
    }
  })

  return {
    before,
    braceKind,
    isTypeSpot,
    up: (i: number) => up[i],
    names: (i: number) => visible(i).map((d) => d.name),
    typeNames: () => [...types.keys()],
    // An identifier that nothing on screen makes.
    isLoose: (i: number) => {
      if (!isId(i) || KEYWORDS.has(v(i)) || types.has(v(i))) return false
      if (isOp(i - 1, ".") || isOp(i - 1, "?.")) return false
      const kind = braceKind(up[i])
      const key = isOp(i + 1, ":") || isOp(i + 1, "?")
      if (kind === "import" || (key && (kind === "object" || kind === "type")))
        return false
      return !names.some((d) => d.name === v(i))
    },
    // Property names used anywhere on screen, minus the ones this object already has.
    keys: (i: number) => {
      const out = new Set<string>()
      const mine = new Set<string>()
      toks.forEach((t, j) => {
        if (t.t !== "id" || j === i) return
        const kind = braceKind(up[j])
        const key =
          (kind === "object" || kind === "type") &&
          (/^[{,;]$/.test(v(j - 1)) || (kind === "type" && t.nl)) &&
          (isOp(j + 1, ":") || isOp(j + 1, "?"))
        if (key && up[j] === up[i]) mine.add(t.v)
        else if (key || (isOp(j - 1, ".") && !isOp(j + 1, "("))) out.add(t.v)
      })
      return [...out].filter((name) => !mine.has(name) && name !== "length")
    },
    // The tag a closing tag at `i` should close.
    openTag: (i: number) => {
      const open: string[] = []
      for (let j = 0; j < i; j++) {
        if (toks[j].t === "tag" && v(j - 1) === "<") open.push(v(j))
        else if (isOp(j, "/>")) open.pop()
        else if (toks[j].t === "tag" && v(j - 1) === "</") open.pop()
      }
      return open.slice(-1)
    },
  }
}
