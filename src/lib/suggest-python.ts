// Names for Python code. It only reads the code on screen, like suggest.ts does for the
// other languages, and says nothing when it isn't sure what a value is.

type Token = {
  t: "id" | "num" | "str" | "op" | "nl"
  v: string
  s: number
  e: number
  open?: boolean
}

const words = (s: string) => s.split(" ")

// In the order people use them, the same in every step, so it's never a clue.
const WORDS = words(
  "print for in if else elif def return len range True False None and or not while str int float round sum min max sorted list dict enumerate zip abs append import from break continue pass is type set tuple bool any all input lambda class try except raise with as del global"
).filter((w) => w !== "append" && w !== "input")
const KEYWORDS = new Set(
  words(
    "for in if else elif def return and or not while import from break continue pass is lambda class try except raise with as del global True False None finally yield nonlocal assert async await"
  )
)

// Members as name:type, like in suggest-words.ts. `T` is what a list holds, `K` and `V`
// are the keys and values of a dictionary.
const members = (s: string) =>
  new Map(
    words(s).map((m) => {
      const [name, type = ""] = m.split(":")
      return [name, type] as const
    })
  )
const MEMBERS: Partial<Record<string, Map<string, string>>> = {
  str: members(
    "upper:str lower:str strip:str split:list replace:str join:str startswith:bool endswith:bool find:int count:int title:str capitalize:str isdigit:bool index:int format:str lstrip:str rstrip:str isalpha:bool isupper:bool islower:bool zfill:str splitlines:list center:str ljust:str rjust:str"
  ),
  list: members(
    "append pop remove insert sort reverse index:int count:int extend clear copy:list"
  ),
  dict: members("get items keys values pop update setdefault copy:dict clear"),
  set: members("add remove discard union:set intersection:set clear copy:set"),
  math: members(
    "sqrt:float floor:int ceil:int pi:float exp:float log:float sin:float cos:float isclose:bool fabs:float e:float inf:float"
  ),
  random: members(
    "randint:int choice random:float shuffle sample:list seed uniform:float"
  ),
  json: members("dumps:str loads"),
  csv: members("DictReader reader DictWriter writer"),
  statistics: members("mean:float median:float mode stdev:float"),
  date: members("today:day fromisoformat:day"),
  day: members(
    "year:int month:int day:int weekday:int isoformat:str strftime:str"
  ),
  np: members(
    "array:array mean:float sum:float sqrt:array exp:array log:array abs:array round:array max:float min:float arange:array zeros:array ones:array where:array argsort:array argmin:int argmax:int sort:array unique:array column_stack:array linspace:array clip:array median:float std:float count_nonzero:int random linalg"
  ),
  array: members(
    "shape sum:float mean:float max:float min:float std:float argmin:int argmax:int argsort:array reshape:array round:array tolist:list astype:array copy:array T:array size:int ndim:int"
  ),
}
// What a call to one of these gives back.
const MAKES: Record<string, string> = {
  str: "str",
  int: "int",
  float: "float",
  len: "int",
  round: "int",
  sorted: "list",
  list: "list",
  dict: "dict",
  set: "set",
  input: "str",
  date: "day",
}

export function lexPython(src: string): Token[] {
  const out: Token[] = []
  let i = 0
  const push = (t: Token["t"], e: number, open?: boolean) => {
    out.push({ t, v: src.slice(i, e), s: i, e, open })
    i = e
  }
  while (i < src.length) {
    const c = src[i]
    const rest = src.slice(i)
    if (c === "\n") push("nl", i + 1)
    else if (/\s/.test(c)) i++
    else if (c === "#") {
      const end = src.indexOf("\n", i)
      // Kept as an open text, so nothing is suggested in it.
      push("str", end < 0 ? src.length : end, true)
    } else {
      const quote = /^[rbfu]{0,2}("""|'''|"|')/i.exec(rest)
      const id = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(rest)
      if (quote) {
        const end = quote[1]
        let j = i + quote[0].length
        let open = true
        for (; j < src.length; j++) {
          if (src[j] === "\\") j++
          else if (src.startsWith(end, j)) {
            j += end.length
            open = false
            break
          } else if (src[j] === "\n" && end.length === 1) break
        }
        push("str", Math.min(j, src.length), open)
      } else if (/\d/.test(c)) push("num", i + /^[\w.]+/.exec(rest)![0].length)
      else if (id) push("id", i + id[0].length)
      else
        push(
          "op",
          i +
            (/^(?:==|!=|<=|>=|\+=|-=|\*=|\/=|\/\/|\*\*|->|:=|.)/s.exec(
              rest
            )?.[0].length ?? 1)
        )
    }
  }
  return out
}

// What the value that starts at a token is, when that's plain to see.
function kindAt(
  toks: Token[],
  at: number,
  known: Map<string, string>,
  // A class of the code itself is a kind too.
  classes: Set<string>
): string {
  const t = toks.at(at)
  const next = toks.at(at + 1)
  if (!t) return ""
  let kind = ""
  let end = at
  if (t.t === "str") kind = "str"
  else if (t.t === "num") kind = t.v.includes(".") ? "float" : "int"
  else if (t.v === "[") kind = "list"
  else if (t.v === "{") {
    // {"a": 1} is a dictionary, {1, 2} a set.
    const mark = toks[at + 2]?.v
    kind = next?.v === "}" || mark === ":" ? "dict" : mark === "," ? "set" : ""
  } else if (t.t === "id" && next?.v === "(")
    kind = classes.has(t.v) ? t.v : (MAKES[t.v] ?? "")
  else if (t.t === "id") kind = known.get(t.v) ?? ""
  // Past what belongs to it, to see if a method follows.
  let depth = 0
  for (let i = at; i < toks.length; i++) {
    const { v } = toks[i]
    if (/^[([{]$/.test(v)) depth++
    else if (/^[)\]}]$/.test(v)) depth--
    if (depth < 0) break
    end = i
    if (depth === 0 && !(toks[i].t === "id" && toks.at(i + 1)?.v === "(")) break
  }
  while (toks.at(end + 1)?.v === "." && toks.at(end + 2)?.t === "id") {
    kind = MEMBERS[kind]?.get(toks[end + 2].v) ?? ""
    end += 2
    if (toks.at(end + 1)?.v !== "(") continue
    let open = 0
    for (let i = end + 1; i < toks.length; i++) {
      if (toks[i].v === "(") open++
      if (toks[i].v === ")" && --open === 0) {
        end = i
        break
      }
    }
  }
  const after = toks.at(end + 1)
  if (!after || after.t === "nl") return kind
  // A slot of something, or a sum of two things.
  return after.v === "+" && kind === "str" ? "str" : ""
}

export function suggestPython({
  src,
  caret,
  before,
  after,
}: {
  src: string
  caret: number
  before?: string
  after?: string
}) {
  const head = before ? `${before}\n` : ""
  const at = head.length + caret
  const toks = lexPython(head + src + (after ? `\n${after}` : ""))
  const inside = toks.find(
    (t) => t.s < at && (at < t.e || (at === t.e && t.open))
  )
  if (inside && inside.t !== "id") return null
  const w = toks.findIndex((t) => t.t === "id" && t.s < at && at <= t.e)
  const word = toks.at(w < 0 ? toks.length : w)
  // In the middle of a word there's nothing to finish, and a number isn't one.
  if (word && word.e > at) return null
  if (toks.some((t) => t.t === "num" && t.e === at)) return null
  const i = word ? w : toks.findIndex((t) => t.s >= at)
  const here = i < 0 ? toks.length : i
  const prev = here > 0 ? toks[here - 1] : undefined
  const dot = prev?.v === "."
  if (!word && !(dot && prev.e === at)) return null

  // Every name the code makes, and what it holds when that's clear.
  const made = new Map<string, string>()
  const names: string[] = []
  const add = (t: Token | undefined, kind = "") => {
    if (t?.t !== "id" || KEYWORDS.has(t.v) || t === word) return
    if (!names.includes(t.v)) names.push(t.v)
    made.set(t.v, kind)
  }
  // What each class has: its functions, and the fields it puts on self.
  const classes = new Map<string, string[]>()
  let own: string[] | undefined
  toks.forEach((t, n) => {
    const next = toks.at(n + 1)
    if (t.v === "class" && next) classes.set(next.v, (own = []))
    if (!own || !next || next === word || next.t !== "id") return
    const field = (t.v === "." && toks[n - 1]?.v === "self") || t.v === "def"
    if (field && !next.v.startsWith("__") && !own.includes(next.v))
      own.push(next.v)
  })
  const kinds = new Set(classes.keys())
  toks.forEach((t, n) => {
    if (n >= here && t.s < head.length + src.length && t.s >= head.length)
      return
    const first = n === 0 || toks[n - 1].t === "nl"
    if (t.v === "=" && toks[n - 1]?.t === "id") {
      // `total = 0`, but not the name of an argument in a call.
      let depth = 0
      for (let j = n - 1; j >= 0 && toks[j].t !== "nl"; j--)
        depth += toks[j].v === "(" ? 1 : toks[j].v === ")" ? -1 : 0
      if (depth === 0) add(toks[n - 1], kindAt(toks, n + 1, made, kinds))
    } else if (t.v === "def") {
      add(toks.at(n + 1))
      for (let j = n + 3; j < toks.length && toks[j].v !== ")"; j++)
        if (toks[j].t === "id" && toks[j - 1].v !== "=") add(toks[j])
    } else if (t.v === "for") {
      for (let j = n + 1; j < toks.length && toks[j].v !== "in"; j++) {
        if (toks[j].t === "nl") break
        add(toks[j])
      }
    } else if (t.v === "import") {
      for (let j = n + 1; j < toks.length && toks[j].t !== "nl"; j++)
        add(toks[j], first || toks[j].v === "date" ? toks[j].v : "")
    } else if (t.v === "," && toks.at(n + 1)?.t === "id" && first === false) {
      // a, b = 1, 2
      let j = n + 1
      while (toks.at(j + 1)?.v === ",") j += 2
      if (toks.at(j + 1)?.v === "=") add(toks[n + 1])
    }
  })

  const typed = word?.v ?? ""
  let pool: string[]
  if (dot) {
    const owner = toks.at(here - 2)
    const known =
      owner?.t === "str" && !owner.open
        ? "str"
        : owner?.t === "id" && toks.at(here - 3)?.v !== "."
          ? made.get(owner.v)
          : ""
    const mine =
      owner?.v === "self"
        ? [...classes.values()].flat()
        : classes.get(known ?? "")
    pool = mine ?? [...(MEMBERS[known ?? ""]?.keys() ?? [])]
  } else {
    // The learner makes these names up.
    if (prev && /^(?:def|class|for|import|from|as|lambda)$/.test(prev.v))
      return null
    let line = here - 1
    while (line >= 0 && toks[line].t !== "nl") line--
    if (toks.at(line + 1)?.v === "def") return null
    pool = [...names, ...WORDS]
  }
  const low = typed.toLowerCase()
  const hits = [...new Set(pool)].filter(
    (n) => n !== typed && n.toLowerCase().startsWith(low)
  )
  const same = hits.filter((n) => n.startsWith(typed))
  const all = [...same, ...hits.filter((n) => !same.includes(n))]
  if (!all.length) return null
  return {
    from: caret - typed.length,
    to: caret,
    names: dot ? all : all.slice(0, 6),
  }
}
