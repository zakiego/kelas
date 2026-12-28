import { lex } from "./code-tokens"

// Names for Go code. It only reads the code on screen, like suggest.ts does for the
// other languages.

const words = (s: string) => s.split(" ")

// In the order people use them, the same in every step, so it's never a clue.
const WORDS = words(
  "fmt if err nil return for range len append string int func var else true false make bool error float64 switch case default struct type map defer go chan select break continue const interface any byte rune delete min max copy close cap new clear panic recover int64 strings strconv errors sync time context slices maps sort testing http"
)
const KEYWORDS = new Set(
  words(
    "break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var"
  )
)
const PACKAGES: Partial<Record<string, string[]>> = {
  fmt: words(
    "Println Printf Print Sprintf Errorf Sprint Sprintln Fprintf Fprintln Fprint Stringer"
  ),
  strings: words(
    "Split Join Contains ToUpper ToLower TrimSpace Fields HasPrefix HasSuffix Replace ReplaceAll Repeat Index Trim TrimPrefix TrimSuffix Cut Count EqualFold Builder NewReader"
  ),
  strconv: words("Itoa Atoi ParseFloat ParseInt ParseBool FormatInt Quote"),
  errors: words("New Is As Join Unwrap"),
  slices: words(
    "Sort Contains Index Reverse Max Min SortFunc Clone Equal BinarySearch Insert Delete Collect Sorted Compact"
  ),
  maps: words("Keys Values Clone Copy DeleteFunc Equal"),
  sort: words("Strings Ints Slice Float64s"),
  math: words("Sqrt Round Floor Ceil Abs Max Min Pow MaxInt Pi Inf"),
  os: words("ReadFile Open WriteFile Exit Args Stdout Stderr Create"),
  time: words(
    "Second Millisecond Minute Hour Sleep After Now Since Duration NewTimer NewTicker Tick"
  ),
  sync: words("WaitGroup Mutex RWMutex Once"),
  atomic: words("AddInt64 LoadInt64 Int64 Int32"),
  context: words(
    "Context Background WithTimeout WithCancel WithDeadline WithValue Canceled DeadlineExceeded"
  ),
  testing: words("T"),
  http: words(
    "HandleFunc ResponseWriter Request Error StatusOK StatusNotFound StatusBadRequest StatusCreated StatusMethodNotAllowed StatusInternalServerError NewServeMux Get HandlerFunc Handler NotFound NewRequest NewRequestWithContext"
  ),
  httptest: words("NewRecorder NewRequest NewServer"),
  json: words("NewEncoder NewDecoder Marshal Unmarshal"),
}
// Methods of values lessons use, when we can't tell what a value is.
const METHODS: [RegExp, string[]][] = [
  [/^(?:wg|group)$/, words("Go Add Done Wait")],
  [/^(?:mu|lock)$/, words("Lock Unlock RLock RUnlock")],
  [/^t$/, words("Errorf Error Fatalf Fatal Run Helper Log Logf")],
  [/^err$/, words("Error")],
  [/^ctx$/, words("Done Err Value Deadline")],
  [/^w$/, words("WriteHeader Write Header")],
  [/^r$/, words("URL Method PathValue Context Header Body FormValue")],
]

const SHORT = 6

export function suggestGo({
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
  const code = head + src + (after ? `\n${after}` : "")
  const at = head.length + caret
  const all = lex(code, "go")
  const inside = all.some(
    (t) =>
      !["id", "tag", "attr", "op"].includes(t.t) &&
      t.s < at &&
      (at < t.e || (at === t.e && (t.open || t.t === "num" || t.t === "text")))
  )
  if (inside) return null
  const toks = all.filter((t) => t.t !== "com")
  const word = toks.find((t) => t.s < at && at <= t.e && t.t === "id")
  // In the middle of a word there's nothing to finish.
  if (word && word.e > at) return null
  const i = word ? toks.indexOf(word) : toks.filter((t) => t.e <= at).length
  const prev = i > 0 ? toks[i - 1] : undefined
  const dot = prev?.t === "op" && prev.v === "."
  if (!word && !(dot && prev.e === at)) return null

  const given = (s: number) => s < head.length || s > head.length + src.length
  let pool: string[]
  if (dot) {
    const owner = i > 1 ? toks[i - 2].v : ""
    pool =
      PACKAGES[owner] ?? METHODS.find(([name]) => name.test(owner))?.[1] ?? []
    // The fields and methods of the types on screen.
    if (!PACKAGES[owner]) pool = [...membersIn(code), ...pool]
  } else {
    // The learner is making up a name of their own here.
    if (prev && /^(?:var|const|func|package|type)$/.test(prev.v)) return null
    const own: string[] = []
    toks.forEach((t, n) => {
      if (n === i || t.t !== "id" || t.v === "_" || KEYWORDS.has(t.v)) return
      if (n > 0 && toks[n - 1].v === ".") return
      if (n > 0 && toks[n - 1].v === "package") return
      let end = n + 1
      while (toks.at(end)?.v === ",") end += 2
      const made =
        toks.at(end)?.v === ":=" ||
        (n > 0 && /^(?:var|const|func|type)$/.test(toks[n - 1].v))
      if (given(t.s) || (made && n < i)) own.push(t.v)
    })
    pool = [...own, ...WORDS]
  }

  const typed = word?.v ?? ""
  const low = typed.toLowerCase()
  const hits = [...new Set(pool)].filter(
    (n) => n !== typed && n.toLowerCase().startsWith(low)
  )
  const names = [
    ...hits.filter((n) => n.startsWith(typed)),
    ...hits.filter((n) => !n.startsWith(typed)),
  ]
  if (!names.length) return null
  return {
    from: caret - typed.length,
    to: caret,
    names: dot ? names : names.slice(0, SHORT),
  }
}

function membersIn(code: string) {
  const fields = [
    ...code.matchAll(/\bstruct\s*\{\n([\s\S]*?)\n\s*\}/g),
  ].flatMap((m) =>
    [...m[1].matchAll(/^\s*([A-Za-z_]\w*(?:\s*,\s*\w+)*)\s+\S/gm)].flatMap(
      (f) => f[1].split(/\s*,\s*/)
    )
  )
  const methods = [
    ...code.matchAll(/^func\s*\([^)]*\)\s*([A-Za-z_]\w*)/gm),
    ...[...code.matchAll(/\binterface\s*\{\n([\s\S]*?)\n\s*\}/g)].flatMap(
      (m) => [...m[1].matchAll(/^\s*([A-Za-z_]\w*)\(/gm)]
    ),
  ].map((m) => m[1])
  return [...fields, ...methods]
}
