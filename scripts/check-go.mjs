// Checks how Go runs in the app: the same programs print what a normal Go printed, a
// mistake is said clearly in both languages on the right line, nothing runs forever, and
// Format, the added imports and the suggestions do what an editor for Go does.
// Run it with `pnpm check:go` after a change to src/lib/go-*.ts or a new version of Go.
//
// `--print` shows every sentence. `--go=<folder of Go> --work=<folder>` runs the programs
// in a normal Go too and saves what it prints, and then the tests of the language that
// come with Go itself, which takes about a minute.
import { createHash } from "node:crypto"
import { existsSync } from "node:fs"
import { readFile, readdir, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { load, loadGo, vite } from "./app.mjs"
import { goCommand } from "./go/command.mjs"
import info from "./go/files/info.json" with { type: "json" }
import { startGo } from "./go/here.mjs"

const DIR = join(import.meta.dirname, "go")
const option = (name) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3)
const print = process.argv.includes("--print")
const goroot = option("go")
const problems = []
const same = (what, got, want) => {
  const [a, b] = [JSON.stringify(got), JSON.stringify(want)]
  if (a !== b) problems.push(`${what}\n  got:  ${a}\n  want: ${b}`)
}
const main = (src) => [{ name: "main.go", src }]
const go = await loadGo()

// --- The files are the ones that were built ---

for (const [name, { sha256 }] of Object.entries(info.files)) {
  const data = await readFile(join(DIR, `files/go-${name}.br`))
  const got = createHash("sha256").update(data).digest("hex")
  same(`the file go-${name}.br`, got, sha256)
}

// --- The same output as a normal Go ---

const PROGRAMS = join(DIR, "programs")
const SAVED = join(PROGRAMS, "outputs.json")
const saved = existsSync(SAVED) ? JSON.parse(await readFile(SAVED, "utf8")) : {}
const normal = goroot && goCommand(goroot, option("work"))
for (const file of (await readdir(PROGRAMS)).sort()) {
  if (!file.endsWith(".go")) continue
  if (normal) saved[file] = await normal(["run", join(PROGRAMS, file)])
  const src = await readFile(join(PROGRAMS, file), "utf8")
  const { text, error } = await go.run(main(src), { packs: ["test", "http"] })
  same(file, error ? go.explain("en", error.go) : text, saved[file])
}
if (normal) await writeFile(SAVED, `${JSON.stringify(saved, null, 2)}\n`)

// --- Mistakes ---

const START = "\tfmt.Print()\n"
const inMain = (lines, more = "", also = "") =>
  `package main\n\nimport "fmt"\n${also && `import ${also}\n`}\n${more}func main() {\n${START}${lines}\n}\n`
const TYPES = `type Shape interface{ Area() int }
type Box struct{ Side int }

func (b *Box) Area() int { return b.Side }
func two() (int, error)  { return 1, nil }

`
// Code in main, what Go has to say, a part of our sentence, and what's above main.
const MISTAKES = [
  ["\tconst n = 1\n\tn = 2", "neither addressable", "is a const"],
  ['\ts := fmt.Printf("%d", 1)\n\tfmt.Println(s)', "mismatch", "Sprintf"],
  ["\tvar n := 1\n\tfmt.Println(n)", "unexpected :=", "without var"],
  ["\tif n = 1; n > 0 {\n\t}", "undefined: n", ":= makes it"],
  ["\tfor _, n = range []int{1} {\n\t}", "undefined: n", ":= makes it"],
  ["\tfor {\n\t\tif true break\n\t}", "expected {", "always wants"],
  ["\tswitch 1 {\n\tcase 1\n\t}", "expected :", "ends with a :"],
  ["\tif false {\n\t} elseif true {\n\t}", "elseif", "two words"],
  ["\tm := []int\n\tfmt.Println(m)", "not an expression", "only the type"],
  ["\tgo func() { fmt.Println(1) }", "must be function call", "at the end"],
  ["\tdefer fmt.Println", "must be function call", "defer fmt.Println()"],
  ["\tcancel := 1", "not used: cancel", "defer cancel()"],
  [
    "\tvar x any = 1\n\tswitch v := x.(type) {\n\tcase int:\n\t}",
    "v declared and not used",
    "no case reads it",
  ],
  ["\tx := 5", "declared and not used: x", "nothing reads it"],
  ["\tconsole.log(1)", "undefined: console", "fmt.Println"],
  ["\tlet x = 1", "syntax error", "no let"],
  ["\tconst x = float64(two)", "", "known before", TYPES],
  ["\twhile true {\n\t}", "syntax error", "no while"],
  ["\tfor (i := 0; i < 3; i++) {\n\t}", "syntax error", "no ( )"],
  ["\tfor _, v in range []int{1} {\n\t}", "syntax error", "without in"],
  ["\tx := 1\n\tfmt.Println(x++)", "syntax error", "line of its own"],
  ['\tstring s = "a"', "syntax error", "name comes first"],
  ["\ttotal = 1", "undefined: total", ":= makes it"],
  ["\tfmt.println(1)", "undefined: fmt.println", "Capitals"],
  ['\tfmt.Println("a" + 1)', "mismatched types", "comma between"],
  ["\tn := 1\n\tf := 1.5\n\tfmt.Println(n * f)", "mismatched", "float64(n)"],
  ["\tn := 1\n\tif n {\n\t}", "non-boolean condition", "Only true or false"],
  ["\tn := 1\n\tn := 2\n\tfmt.Println(n)", "no new var", "without the colon"],
  ["\tn := two()\n\tfmt.Println(n)", "assignment mismatch", "take both", TYPES],
  [
    "\tvar s Shape = Box{1}\n\tfmt.Println(s)",
    "pointer rec",
    "put an &",
    TYPES,
  ],
  ["\tvar s Shape = 5\n\tfmt.Println(s)", "missing method", "asks for", TYPES],
  ["\tb := Box{1}\n\tfmt.Println(b.side)", "no field or", "Capitals", TYPES],
  ["\tb := Box{1}\n\tfmt.Println(b.Name)", "no field or", "nothing", TYPES],
  ['\tvar n int = "a"\n\tfmt.Println(n)', "cannot use", "int, and this"],
  ["\tvar n int = nil\n\tfmt.Println(n)", "cannot use nil", "can't be nil"],
  ["\tvar n int = 1.5\n\tfmt.Println(n)", "truncated", "behind the point"],
  ["\tfmt.Println('abc')", "more than one character", "double quotes"],
  ['\tfmt.Println("abc)', "", "closing quote"],
  ["\ts := []int{1}\n\tappend(s, 2)", "is not used", "the new slice back"],
  ['\ts := "abc"\n\ts[0] = 1', "cannot assign to s[0]", "only be read"],
  ['\tm := map[string]Box{}\n\tm["a"].Side = 1', "struct", "a copy", TYPES],
  ["\tif true\n\t{\n\t}", "unexpected newline", "same line"],
  ["\tif true {\n\t}\n\telse {\n\t}", "else", "same line as the }"],
  ["\tif x := 1; x = 1 {\n\t}", "as value", "use =="],
  [
    "\ts := []int{\n\t\t1,\n\t\t2\n\t}\n\tfmt.Println(s)",
    "comma",
    "with a comma",
  ],
  ["\ts := []int{1}\n\ts.push(2)", "undefined", "no push"],
  ["\ts := []int{1}\n\tfmt.Println(s.length)", "undefined", "len(list)"],
  ["\tn := 1\n\tfmt.Println(n === 1)", "syntax error", "only has =="],
  ["\tvar p *int = null\n\tfmt.Println(p)", "undefined: null", "nil"],
  ["\tfor i := range 1.5 {\n\t\tfmt.Println(i)\n\t}", "range over", "walks"],
  ["\terr := error(nil)\n\tif !err {\n\t}", "operator !", "err != nil"],
  ["\tif x := 1 {\n\t}", "as value", "comes a ;"],
  ['\tswitch "a" {\n\tcase "a" || "b":\n\t}', "operator ||", "several values"],
  ["\tn := two()\n\tn += two()\n\tfmt.Println(n)", "", "", TYPES],
  [
    "\ts := []int{1}\n\ts = append(s, []int{2})\n\tfmt.Println(s)",
    "cannot use",
    "With ...",
  ],
  ["\tn := 1\n\tif n == nil {\n\t}", "untyped nil", "never nil"],
  ["\tb := Box{side: 1}\n\tfmt.Println(b)", "unknown", "called Side", TYPES],
  ["\tb := Box{1}\n\tfmt.Println(b > b)", "operator >", "bigger", TYPES],
  [
    '\tm := map[string]int{}\n\tfor k := range []string{"a"} {\n\t\tm[k]++\n\t}',
    "map index",
    "position",
  ],
  [
    "\tn := 2\n\ttime.Sleep(n * time.Second)",
    "time.Duration",
    "type of its own",
    "",
    '"time"',
  ],
  ["\tc := make(chan int)\n\tselect {\n\tcase c:\n\t}", "", "arrow"],
  ["\tc := make(<-chan int)\n\tclose(c)", "close", "only receive"],
  ["\tc := make(<-chan int)\n\tc <- 1", "receive-only", "only receives"],
  ["\tx := go two()\n\tfmt.Println(x)", "keyword go", "nothing back", TYPES],
  ["\tfmt.Println(two(1))", "too many arguments", "more values", TYPES],
]
const withFunc = (code) =>
  `package main\n\nimport "fmt"\n\n${code}\n\nfunc main() {\n\tfmt.Println(f(1))\n}\n`
// Whole programs, for what isn't inside main.
const WHOLE = [
  [
    withFunc("class A {}\n\nfunc f(n int) int { return n }"),
    "",
    "type comes first",
  ],
  [withFunc("export func f(n int) int { return n }"), "", "capital letter"],
  [
    withFunc("type A struct {\n\tb int,\n}\n\nfunc f(n int) int { return n }"),
    "struct type",
    "No commas",
  ],
  [
    withFunc("type A {\n}\n\nfunc f(n int) int { return n }"),
    "type decl",
    "what kind",
  ],
  [
    withFunc(
      "type A struct{ n int }\n\nfunc (a A) f() { this.n++ }\n\nfunc f(n int) int { return n }"
    ),
    "undefined: this",
    "in front of the method",
  ],
  [withFunc("func f(n &int) int { return 1 }"), "unexpected &", "has a star"],
  [withFunc("func f(n number) int { return 1 }"), "undefined", "type int"],
  [withFunc("func f(n int) text { return 1 }"), "undefined", "type string"],
  [withFunc("func f(n int[]) int { return 1 }"), "unexpected ]", "[]int"],
  [withFunc("func f([]int n) int { return 1 }"), "unexpected", "n []int"],
  [
    withFunc("func f(n int) int bool { return n, true }"),
    "unexpected name bool",
    "(int, bool)",
  ],
  [
    withFunc("func f(n int) (int, bool) { \n\treturn (n, true)\n}"),
    "unexpected comma",
    "without ( )",
  ],
  [
    withFunc(
      "type A interface {\n\tfunc B() int\n}\n\nfunc f(n int) int { return n }"
    ),
    "expected (",
    "no word func",
  ],
  [
    withFunc(
      "type A interface{ B() }\n\nfunc g(a *A) { a.B() }\n\nfunc f(n int) int { return n }"
    ),
    "pointer to interface",
    "need a star",
  ],
  [
    withFunc("func f(n int) int {\n\tvar x any = n\n\treturn x\n}"),
    "need type assertion",
    "that one has the type",
  ],
  [
    withFunc(
      "func g() int { return 1 }\n\nfunc f(n int) int { n = g; return n }"
    ),
    "as int value",
    "Call it first",
  ],
  [
    withFunc("func g(n *int) {}\n\nfunc f(n int) int { g(n); return n }"),
    "*int",
    "&n",
  ],
  [
    withFunc("func g(n int) {}\n\nfunc f(n int) int { g(&n); return n }"),
    "as int",
    "hands over",
  ],
  [
    withFunc(
      'type E struct{}\n\nfunc (e E) error() string { return "" }\n\nfunc f(n int) error { return E{} }'
    ),
    "missing method",
    "Capitals",
  ],
  [withFunc("func f(n) int {\n\treturn n\n}"), "undefined: n", "its type"],
  [
    withFunc("func f(int n) int {\n\treturn n\n}"),
    "undefined: n",
    "name comes",
  ],
  [
    withFunc("func f(n int) {\n\tfmt.Print(n)\n}"),
    "used as value",
    "nothing back",
  ],
  [
    withFunc("func f(n int): int {\n\treturn n\n}"),
    "unexpected :",
    "no : in front",
  ],
  [
    withFunc("func f(n int) int, bool {\n\treturn n, true\n}"),
    "unexpected comma",
    "between ( )",
  ],
  [
    withFunc("func f(n int) (int, bool) {\n\treturn [n, true]\n}"),
    "syntax error",
    "only a comma",
  ],
  [
    'package main\n\nimport "fmt"\n\nx := 1\n\nfunc main() {\n\tfmt.Println(x)\n}\n',
    "outside function body",
    "Outside a function",
  ],
  [
    'package main\n\nimport "os"\n\nfunc main() {\n}\n',
    "imported and not used",
    "Nothing here uses os",
  ],
  [
    "package main\n\nfunc f() int {\n}\n\nfunc main() {\n\tf()\n}\n",
    "missing return",
    "without a return",
  ],
  [
    "package main\n\nfunc f() int {\n\treturn 1, 2\n}\n\nfunc main() {\n\tf()\n}\n",
    "too many return values",
    "after return",
  ],
  [
    'package main\n\nimport "gin"\n\nfunc main() {\n\tgin.New()\n}\n',
    "could not import gin",
    "no package gin",
  ],
  [
    "package main\n\nfunc start() {}\n",
    "function main is undeclared",
    "starts in func main",
  ],
  ["package main\n\nfunc main() {\n", "syntax error", "never closed"],
]
const CRASHES = [
  ["\ts := []int{1, 2, 3}\n\ti := 3\n\tfmt.Println(s[i])", "panic", "one is 2"],
  ["\tvar s []int\n\ti := 0\n\tfmt.Println(s[i])", "panic", "it's empty"],
  ["\ts := []int{1}\n\ti := 5\n\tfmt.Println(s[1:i])", "panic", "past the end"],
  ["\tvar p *Box\n\tfmt.Println(p.Side)", "panic", "is nil", TYPES],
  ['\tvar m map[string]int\n\tm["a"] = 1', "panic", "never made"],
  ["\tn := 0\n\tfmt.Println(1 / n)", "panic", "divided by 0"],
  ["\tvar x any = 1\n\tfmt.Println(x.(string))", "panic", "two results"],
  ["\tc := make(chan int)\n\tclose(c)\n\tc <- 1", "panic", "closed this"],
  ["\tc := make(chan int)\n\tclose(c)\n\tclose(c)", "panic", "closed once"],
  ["\tc := make(chan int)\n\tc <- 1", "deadlock", "nobody left who takes"],
  ["\tc := make(chan int)\n\tfmt.Println(<-c)", "deadlock", "who sends it"],
  ["\tc := make(chan int)\n\tfor range c {\n\t}", "deadlock", "nobody closes"],
  ["\tselect {}", "deadlock", "Every goroutine"],
  [
    "\tvar f func(int) int\n\tf = func(n int) int { return f(n+1) + 1 }\n\tfmt.Println(f(0))",
    "stack",
    "without an end",
  ],
  [
    "\tvar s []int\n\tfor {\n\t\ts = append(s, make([]int, 1<<18)...)\n\t}",
    "memory",
    "never stops",
  ],
]
async function said(src, kind, words, sentence) {
  const what = src.split(START).at(-1).trim()
  const { error } = await go.run(main(src), { limit: 6000 })
  const e = error?.go
  if (!e) return problems.push(`${what}\n  gives ${JSON.stringify(error)}`)
  if (e.kind !== kind || !e.text.includes(words))
    problems.push(`${what}\n  is ${e.kind}: ${e.text}`)
  if (!e.line && !/main is undeclared|stack overflow/.test(e.text))
    problems.push(`${what}\n  has no line`)
  const { en, id } = go.sentence(e) ?? {}
  if (!en?.includes(sentence))
    problems.push(`${what}\n  Go: ${e.text}\n  says: ${en}`)
  if (en && en === id) problems.push(`${what}\n  isn't in Indonesian`)
  if (print) console.log(`${go.explain("en", e)}\n${id}\n`)
}
for (const [lines, words, sentence, more, also] of MISTAKES)
  await said(inMain(lines, more, also), "build", words, sentence)
for (const [src, words, sentence] of WHOLE)
  await said(src, "build", words, sentence)
for (const [lines, kind, sentence, more] of CRASHES)
  await said(inMain(lines, more), kind, "", sentence)

// The real mistake first, not the import that's only unused because of it.
{
  const src = 'package main\n\nimport "fmt"\n\nfunc main() {\n\tPrintln(1)\n}\n'
  const { error } = await go.run(main(src))
  same("the mistake that matters", error.go.text, "undefined: Println")
  same("how many more there are", error.go.more?.length, 1)
}

// --- Nothing runs forever, and it works again after that ---

async function stops(what, src) {
  const { error } = await go.run(main(src), { limit: 500 })
  same(what, error?.key, "stopped")
}
await stops("no end", "package main\n\nfunc main() {\n\tfor {\n\t}\n}\n")
await stops("printing forever", inMain('\tfor {\n\t\tfmt.Println("x")\n\t}'))
await stops(
  "goroutines that keep each other busy",
  "package main\n\nfunc main() {\n\tc := make(chan int)\n\tgo func() {\n\t\tfor {\n\t\t\tc <- 1\n\t\t}\n\t}()\n\tfor {\n\t\t<-c\n\t}\n}\n"
)
const again = await go.run(main(inMain("\tfmt.Println(1)")))
same("after a stop", again.text, "1\n")

// --- Packages of their own, and tests ---

const SHOP = {
  name: "shop/shop.go",
  src: "package shop\n\nfunc Price(cups int) int { return cups * 5 }\n\nfunc secret() int { return 1 }\n",
}
const useShop = (call) =>
  main(
    `package main\n\nimport (\n\t"fmt"\n\n\t"example.com/shop"\n)\n\nfunc main() {\n\tfmt.Println(${call})\n}\n`
  )
{
  const price = await go.run([SHOP, ...useShop("shop.Price(3)")])
  same("a package in a folder", price.text, "15\n")
  const secret = await go.run([SHOP, ...useShop("shop.secret()")])
  const why = go.sentence(secret.error.go)?.en
  same("a private name", why?.includes("small letter"), true)
  const broken = { ...SHOP, src: SHOP.src.replace("return 1", 'return "1"') }
  const { error } = await go.run([broken, ...useShop("shop.Price(3)")])
  same("another file", [error.go.file, error.go.line], ["shop/shop.go", 5])
}
const TEST = `package shop

import "testing"

func TestPrice(t *testing.T) {
	for _, tc := range []struct {
		name       string
		cups, want int
	}{{"none", 0, 0}, {"two", 2, 11}} {
		t.Run(tc.name, func(t *testing.T) {
			if got := Price(tc.cups); got != tc.want {
				t.Errorf("Price(%d) = %d, want %d", tc.cups, got, tc.want)
			}
		})
	}
}

func TestSecret(t *testing.T) { t.Log("fine") }
`
{
  const files = [
    { ...SHOP, name: "shop.go" },
    { name: "shop_test.go", src: TEST },
  ]
  const { tests } = await go.run(files, { packs: ["test"], test: true })
  same("tests", tests, [
    { name: "TestPrice", fails: "" },
    { name: "TestPrice/none" },
    { name: "TestPrice/two", fails: "Price(2) = 10, want 11" },
    { name: "TestSecret" },
  ])
}

// --- The editor ---

const { loadFormatter } = await load("/src/lib/format-code.ts")
const { fixImports } = await load("/src/lib/go-imports.ts")
const TOP = 'package main\n\nimport "fmt"\n\n'
const MAIN = `${TOP}func main() {`
const format = await loadFormatter("go")
const tidy = async (src, before = MAIN, after = "}") =>
  (await format({ src, caret: src.length, before, after }))?.code
same(
  "Format inside main",
  await tidy("x:=1;if x>0{\nfmt.Println( x )}"),
  "\tx := 1\n\tif x > 0 {\n\t\tfmt.Println(x)\n\t}"
)
same(
  "Format a whole function",
  await tidy("func f(a,b int)int{\nreturn a+b}", TOP, "func main() {}"),
  "func f(a, b int) int {\n\treturn a + b\n}"
)
same("Format can't read it", await tidy("x := ("), undefined)
{
  const mine =
    '\ts := strconv.Itoa(1)\n\tfmt.Println(strings.ToUpper(s), "os.Exit")'
  const src = `${MAIN}\n${mine}\n}\n`
  const whole = fixImports(src, mine)
  same("imports", (await go.run(main(whole))).text, "1 os.Exit\n")
  same("no line moves", whole.split("\n").length, src.split("\n").length)
  const alone =
    'package main\n\nimport (\n\t"fmt"\n\t"slices"\n)\n\nfunc main() {'
  const less = fixImports(`${alone}\n\tprintln(1)\n}\n`, "\tprintln(1)")
  same("imports are dropped", (await go.run(main(less))).text, "1\n")
  same(
    "and no line moves",
    less.split("\n").length,
    alone.split("\n").length + 3
  )
  const own = "\ttime := struct{ Now int }{1}\n\tfmt.Println(time.Now)"
  same("a name of their own", fixImports(MAIN + own, own), MAIN + own)
}
const names = (src, before = MAIN) =>
  go.suggest({ src, caret: src.length, before, after: "}" })?.names ?? []
same("a package", names("\tfmt.Pri"), ["Println", "Printf", "Print"])
same("own names", names("\ttotal := 1\n\tto")[0], "total")
const BOX = `${TOP}type Box struct {\n\tSide int\n}\n\nfunc main() {\n\tb := Box{}`
same("fields", names("\tb.Si", BOX), ["Side"])
same("nothing in text", names('\tfmt.Println("fo'), [])
same("nothing for a new name", names("\tvar to"), [])

// --- Go's own tests of the language ---

if (goroot) {
  const known = new Set(Object.values(info.packages).flat())
  const jobs = []
  for (const dir of ["", "chan", "fixedbugs", "interface", "ken", "typeparam"])
    for (const file of await readdir(join(goroot, "test", dir))) {
      if (!file.endsWith(".go")) continue
      const name = join(dir, file)
      const src = await readFile(join(goroot, "test", name), "utf8")
      const imports = [
        ...src.matchAll(/^\s*(?:import\s+)?(?:[\w.]+\s+)?"([\w/.]+)"\s*$/gm),
      ].map((m) => m[1])
      if (!/^\/\/ run\s*$/m.test(src) || /^\/\/go:build/m.test(src)) continue
      if (imports.some((path) => !known.has(path))) continue
      jobs.push({ name, src })
    }
  let all = jobs.length
  let fine = 0
  // Three threads, so it's done in about a minute.
  const work = async () => {
    let mine
    const fresh = async () => {
      mine = startGo()
      for (const part of ["tool", "std", "test", "http"]) await mine.ready(part)
    }
    await fresh()
    for (let job = jobs.pop(); job; job = jobs.pop()) {
      const reply = await mine
        .ask({ do: "run", files: main(job.src) }, 10_000)
        .catch((err) => ({ error: { text: err.message } }))
      if (!reply) await fresh()
      if (/^could not import/.test(reply?.error?.text)) {
        // Under another name, so it wasn't left out above.
        all--
        continue
      }
      const out = join(goroot, "test", job.name.replace(/\.go$/, ".out"))
      const want = existsSync(out) ? await readFile(out, "utf8") : ""
      if (reply && !reply.error && (reply.text === want || reply.flood)) fine++
      else {
        const got = reply?.error?.text ?? reply?.text.slice(0, 200)
        problems.push(`Go's own test ${job.name}: ${got ?? "stopped"}`)
      }
    }
    mine.end()
  }
  await Promise.all([work(), work(), work()])
  console.log(`${fine} of ${all} of Go's own tests pass`)
}

await vite.close()
if (problems.length) {
  console.error(problems.join("\n\n"))
  console.error(`\n${problems.length} problems`)
  process.exit(1)
}
const count = MISTAKES.length + WHOLE.length + CRASHES.length
console.log(`${info.go} runs as it should, and ${count} mistakes are clear`)
process.exit(0)
