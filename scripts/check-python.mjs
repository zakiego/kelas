// Checks how Python runs in the app: the same programs print the same in real Python,
// a mistake is said clearly in both languages on the right line, nothing runs forever,
// and the editor puts the spaces where they belong.
// Needs uv, for the real Python. Run it with `pnpm check:python` after a change to
// src/lib/python-*.ts or a new version of Pyodide.
import { execFile } from "node:child_process"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { loadPython, vite } from "./app.mjs"

const problems = []
const same = (what, got, want) => {
  const [a, b] = [JSON.stringify(got), JSON.stringify(want)]
  if (a !== b) problems.push(`${what}\n  got:  ${a}\n  want: ${b}`)
}

const python = await loadPython()
const { indentAfter, openLine, shiftLines, backspace, suggest } = python

// --- The same output as real Python ---

const PROGRAMS = {
  numbers:
    "print(0.1 + 0.2, 1 / 3, 2.0, 1e30, 1e16, 7 // 2, -7 // 2, -7 % 3, 2 ** 100, 10 / 5)",
  rounding:
    "print(round(2.5), round(3.14159, 2), f'{2.25:.1f}', f'{0.256:.0%}', f'{1234567:,}')",
  text: "print('ana'.title(), 'ana'.capitalize(), '7'.zfill(3), 'hi'[::-1], 'a,b'.split(','), 'é'.upper())",
  "f-strings": "n = 3\nd = {'a': 1}\nprint(f'{n=} {n!r:>4} {d[\"a\"]} {{}}')",
  "dictionaries keep their order":
    "d = {'b': 1, 'a': 2, 'z': 3, 'c': 4}\ndel d['a']\nd['a'] = 9\nprint(d)\nfor k, v in d.items():\n    print(k, v)",
  "values inside a list":
    "print([1, 'a', None, True, 1.5, (1,), {'k': [2]}], {3, 1, 2}, set())",
  "print takes sep and end":
    "print('a', 'b', sep='-', end='!\\n')\nprint()\nprint('x')",
  "print without a line break": "print('a', end='')\nprint('b', end='')",
  classes: "class Dog:\n    pass\nprint(Dog)\nprint(type(3), type(None), len)",
  comprehensions:
    "print([n * 2 for n in range(5) if n % 2], {c: ord(c) for c in 'ab'})",
  match: "match 5:\n    case 5:\n        print('five')",
  modules:
    "import math, random, json, statistics\nfrom collections import Counter\nfrom dataclasses import dataclass\nrandom.seed(1)\nprint(math.sqrt(2), random.randint(1, 100), random.random(), json.dumps({'b': 1, 'a': [1.0]}), statistics.mean([1, 2, 4]), Counter('aab'))",
  dates:
    "from datetime import date, timedelta\nprint(date(2024, 2, 28) + timedelta(days=2))",
  "caught errors":
    "try:\n    int('x')\nexcept ValueError as e:\n    print(type(e).__name__, e)",
  "an exit in the middle": "print(1)\nimport sys\nsys.exit()\nprint(2)",
}

const dir = await mkdtemp(join(tmpdir(), "kelas-python-"))
const real = (file) =>
  new Promise((done) => {
    const args = [
      "run",
      "--no-project",
      "--python",
      "3.14",
      "python",
      "-I",
      file,
    ]
    execFile("uv", args, { timeout: 20_000 }, (err, out, said) =>
      done(err && !out ? said : out)
    )
  })
await Promise.all(
  Object.entries(PROGRAMS).map(async ([name, src], i) => {
    const file = join(dir, `${i}.py`)
    await writeFile(file, src)
    const { logs, error } = await python.run(src)
    same(name, error ?? logs.join("\n"), (await real(file)).replace(/\n$/, ""))
  })
)
await rm(dir, { recursive: true })

// --- Nothing is left over from the run before ---

await python.run("total = 5\nprint = 3")
same(
  "names don't stay",
  (await python.run("print(total)")).error?.python?.text,
  "name 'total' is not defined"
)

// --- Mistakes ---

const say = async (src) => {
  const { error } = await python.run(src)
  if (!error) return ["no error", "no error"]
  if (!("python" in error)) return [error.key, error.key]
  return ["en", "id"].map(
    (lang) => python.explain(lang, error.python).split("\n")[0]
  )
}
// The code, the line it's about, and a word from each sentence.
const MISTAKES = [
  ["if 3 > 2:\nprint('yes')", 2, "4 spaces", "4 spasi"],
  ["def f():\n\nprint(1)", 3, "after def f():", "setelah def f():"],
  ["x = 1\n  y = 2", 2, "2 spaces", "2 spasi"],
  ["if True:\n    x = 1\n  y = 2", 3, "2 spaces", "2 spasi"],
  ["x = 1\nif x > 0\n    print(x)", 2, "a : is missing", "belum ditulis"],
  ["x = 3\nprint(x", 2, "never closed", "belum ditutup"],
  ["print('hi)", 1, "closing quote", "kutip"],
  ["print 'hi'", 1, "parentheses", "tanda kurung"],
  ["x = 5\nif x = 5:\n    print(x)", 2, "use ==", "pakai =="],
  ["x = [1 2]", 1, "comma", "koma"],
  [
    "if True:\n    print(1)\n    else:\n    print(2)",
    3,
    "same place",
    "sejajar",
  ],
  ["return 5", 1, "inside a function", "di dalam function"],
  ["const x = 5", 1, "no const", "tidak punya const"],
  ["let x = 5", 1, "no const or let", "tidak punya const atau let"],
  ["function f() {\n}", 1, "def", "def"],
  ["if True && False:\n    pass", 1, "and", "and"],
  ["if True:\n    pass\nelse if False:\n    pass", 3, "elif", "elif"],
  ["x = 1\nx++", 2, "+= 1", "+= 1"],
  ["if 1 === 1:\n    pass", 1, "==", "=="],
  ["if !True:\n    pass", 1, "not", "not"],
  ["// a note here\nx = 1", 1, "#", "#"],
  ["x = `hi`", 1, "backticks", "backtick"],
  ["if (1 > 0) {\n  print(1)\n}", 1, ":", ":"],
  ["x = true", 1, "True", "True"],
  ["x = null", 1, "None", "None"],
  ["console.log(1)", 1, "print()", "print()"],
  ["price = 5\nprint(prise)", 2, "Did you mean price?", "Maksudmu price?"],
  ["n = 3\nprint('n is ' + n)", 2, "str()", "str()"],
  ["print(3 + 'a')", 1, "a number and text", "angka dan teks"],
  ["print(None + 1)", 1, "None and a number", "None dan angka"],
  ["x = [1, 2]\nprint(x[2])", 2, "first one is 0", "nomor 0"],
  ["d = {'a': 1}\nprint(d['b'])", 2, "no key 'b'", "key 'b'"],
  ["x = [1]\nx.push(2)", 2, "append", "append"],
  ["x = [1]\nprint(x.length)", 2, "len()", "len()"],
  [
    "def add(a, b):\n    return a + b\n\nprint(add(1))",
    4,
    "also needs b",
    "masih butuh b",
  ],
  [
    "def one(a):\n    return a\n\none(1, 2)",
    4,
    "takes 1 value",
    "menerima 1 nilai",
  ],
  ["x = 5\nx()", 2, "called", "dipanggil"],
  ["for n in 5:\n    print(n)", 1, "for needs a list", "for butuh list"],
  ["print(int('abc'))", 1, "'abc'", "'abc'"],
  ["a, b = 1, 2, 3", 1, "2 names", "2 nama"],
  ["print(1 / 0)", 1, "zero", "nol"],
  ["import numpy", 1, "numpy", "numpy"],
  ["name = input()", 1, "input()", "input()"],
  ["def f():\n    return f()\n\nf()", 2, "calls itself", "memanggil dirinya"],
  ["print('5' < 3)", 1, "compare text with a number", "teks dengan angka"],
  [
    "total = 0\ndef f():\n    total = total + 1\n\nf()",
    3,
    "makes its own total",
    "membuat total sendiri",
  ],
  ["2nd = 5", 1, "start with a digit", "diawali angka"],
  // From a review by a beginner and a Python engineer.
  ['print("Hi, Ana!)', 1, "closing quote", "kutip"],
  ["print('Let's go!')", 1, "same quote inside", "kutip yang sama"],
  [
    "if True:\n    if True:\n    print(1)",
    3,
    "4 spaces further in",
    "masuk 4 spasi lagi",
  ],
  [
    "w = 3\nif w > 5:\n    pass\nelif w =< 5:\n    pass",
    4,
    "= comes last",
    "di belakang",
  ],
  [
    "w = 3\nif w > 5:\n    pass\nelif:\n    pass",
    4,
    "can't read",
    "tidak bisa membaca",
  ],
  [
    "w = 3\nif w > 5:\n    pass\nelse w < 5:\n    pass",
    4,
    "else has no check",
    "else tidak punya syarat",
  ],
  [
    'user = {\n    "name": "Ana"\nprint(user)',
    1,
    "never closed",
    "belum ditutup",
  ],
  ["n = 3\nn + 10 = n", 2, "left of =", "kiri ="],
  ['user-name = "Ana"', 1, "no spaces or -", "spasi atau -"],
  ['user = {"name": "Ana"}\nprint(user.name)', 2, '["name"]', '["name"]'],
  ["stop = 1\nprint(stops)", 2, "Did you mean stop?", "Maksudmu stop?"],
  ["age = 20\nif age => 18:\n    pass", 2, "= comes last", "di belakang"],
  ["  print(42)", 1, "first line starts at the left", "baris pertama"],
  ["a = [1, 2]\nprint(a[len(a) / 2])", 2, "with a point", "angka desimal"],
  ["print(max(5))", 1, "has no items", "tidak punya isi"],
  ["print([][0])", 1, "empty one has none", "kosong"],
  ["n = 5\nn[0] = 1", 2, "list or a dictionary", "list atau dictionary"],
  [
    "a = b = 4\nif a // b and a\n    pass",
    2,
    "a : is missing",
    "belum ditulis",
  ],
  ["print(random.randint(1, 3))", 1, "imported", "di-import"],
  ["for n in range(90 / 4):\n    pass", 1, "whole number", "bilangan bulat"],
  ["p = []\np.append(2, 3)", 2, "takes one value", "menerima 1 nilai"],
  ["def greet:\n    pass", 1, "( is missing", "tanda ("],
  [
    "if 1:\n    pass\nelse:\n    pass\nelif 2:\n    pass",
    5,
    "else comes last",
    "paling akhir",
  ],
  ["a, b = 5", 1, "several names", "beberapa nama"],
  ['d = {"a" 1}', 1, "", ""],
  ["x =\u00a05", 1, "can't see", "tidak kelihatan"],
  ["k = 1\nif (k < 2) {\n    k = 2\n}", 2, "not { }", "bukan { }"],
  ["print(Coffee)", 1, "needs quotes", "pakai kutip"],
  [
    "a = []\nfor (const n of a):\n    pass",
    2,
    "for item in items",
    "for item in items",
  ],
  [
    "a = []\nfor n of a:\n    pass",
    2,
    "for item in items",
    "for item in items",
  ],
  ["print(4 x 3)", 1, "times is written", "kali ditulis"],
  [
    "age = 5\nif age < 12 or >= 65:\n    pass",
    2,
    "whole check",
    "syarat yang utuh",
  ],
  ["x = 1\ny = (x ? 5 : 0)", 2, "no ? and :", "? dan :"],
  ["a = []\na.each(n => n)", 2, "for loop", "loop for"],
  ['a = "yes"\nif a is "yes":\n    pass', 2, "Use ==", "Pakai =="],
  ["x = 1e300 * 1e300\nprint(round(x))", 2, "too big", "terlalu besar"],
  ["x = 1e300 * 1e300\nprint(round(x - x))", 2, "so big", "terlalu besar"],
  ["rate = 0,02", 1, "point in it", "pakai titik"],
  ["rate = 0,5\nx = 2.5\nprint(x * rate)", 1, "point in it", "pakai titik"],
  [
    "def slope(x):\n    return x\nfor n in range(2):\n    slope = slope(1.5)",
    4,
    "another name",
    "nama lain",
  ],
  ["miss = 2.5\nprint(miss ^ 2)", 2, "**", "**"],
  [
    "a = []\na = a.append(1)\nprint(len(a))",
    2,
    "Leave out the a =",
    "Hapus a =",
  ],
  ["rate == 200", 1, "One = gives", "Satu = memberi"],
  ["If 3 > 2:\n    pass", 1, "lowercase", "huruf kecil"],
]
for (const [src, line, en, id] of MISTAKES) {
  const [a, b] = await say(src)
  if (
    !a.startsWith(`Line ${line}${/input/.test(src) ? ":" : ","}`) ||
    !a.includes(en)
  )
    problems.push(`${JSON.stringify(src)}\n  says: ${a}`)
  if (!b.startsWith(`Baris ${line}`) || !b.includes(id))
    problems.push(`${JSON.stringify(src)}\n  bilang: ${b}`)
  if (process.argv.includes("--print")) console.log(`${a}\n${b}\n`)
}

// --- Nothing runs forever ---

for (const src of [
  "while True:\n    pass",
  "while True:\n    print('again')",
  "x = 0\nwhile True:\n    try:\n        x = x + 1\n    except Exception:\n        pass",
]) {
  const began = performance.now()
  const { error, logs } = await python.run(src, 300)
  same(`stops: ${src}`, error, { key: "stopped", args: ["0.3"] })
  if (performance.now() - began > 1500) problems.push(`too late: ${src}`)
  if (logs.length > 50) problems.push(`prints ${logs.length} lines: ${src}`)
}
same(
  "code that catches the signal is still stopped",
  (
    await python.run(
      "try:\n    while True:\n        pass\nexcept:\n    print('done')",
      300
    )
  ).error?.key,
  "stopped"
)
const long = await python.run("for n in range(5000):\n    print(n)")
same("long output says it's cut", long.logs.at(-1), "[...]")
await python.run("import builtins\nbuiltins.len = 3")
same(
  "the next run has its own len",
  (await python.run("print(len('ab'))")).logs,
  ["2"]
)
same("runs again after that", (await python.run("print(1)")).logs, ["1"])

same(
  "a minute of sleep passes at once",
  (
    await python.run(
      "import time\nt = time.time()\ntime.sleep(60)\nprint(round(time.time() - t))"
    )
  ).logs,
  ["60"]
)

// --- The drawing ---

same(
  "a line and a walk",
  await python.draw(
    "def guess(x):\n    return x * 2.5\npath = [1, 2]\nprint('quiet')",
    { line: "guess(x)", walk: "[[k, guess(k)] for k in path]" },
    [0, 1, 2.5]
  ),
  {
    line: [0, 2.5, 6.25],
    walk: [
      [1, 2.5],
      [2, 5],
    ],
  }
)
same(
  "nothing to draw",
  await python.draw("def guess(x):\n    pass", { line: "guess(x)" }, [1]),
  { line: [null], walk: null }
)

// --- Spaces ---

for (const [code, n] of [
  ["if x:", 4],
  ["if x:  # why", 4],
  ["    for a in b:", 8],
  ["    total = 0", 4],
  ["    return total", 0],
  ["        break", 4],
  ["print('a:')", 0],
  ["x = {'a': 1}  # note:", 0],
  ["", 0],
])
  same(`the line after ${JSON.stringify(code)}`, indentAfter(code), n)

const typed = (src, edit) =>
  edit && src.slice(0, edit.from) + edit.text + src.slice(edit.to)
same(
  "Enter after a colon",
  typed("if x:", openLine("if x:", 5, 5)),
  "if x:\n    "
)
same(
  "Enter in a line",
  typed("    a  b", openLine("    a  b", 5, 5)),
  "    a\n    b"
)
same("Enter before a line", typed("    a", openLine("    a", 0, 0)), "\n    a")
same("Tab on an empty line", typed("", shiftLines("", 0, 0, 1)), "    ")
same("Tab after a word", typed("ab", shiftLines("ab", 2, 2, 1)), "ab  ")
same(
  "Tab on two lines",
  typed("a\n\nb", shiftLines("a\n\nb", 0, 4, 1)),
  "    a\n\n    b"
)
same("back", typed("      a", shiftLines("      a", 7, 7, -1)), "    a")
same(
  "back from inside the spaces",
  typed("    a", shiftLines("    a", 3, 3, -1)),
  "a"
)
same("nothing to go back", shiftLines("a", 1, 1, -1), undefined)
same(
  "Backspace",
  [
    backspace("        ", 8),
    backspace("      ", 6),
    backspace("  a", 3),
    backspace("a\n", 2),
  ],
  [4, 2, 1, 1]
)

// --- Names while typing ---

const names = (src, before) =>
  suggest({ src, caret: src.length, before })?.names.slice(0, 3) ?? []
same("a list's methods", names("cart = []\ncart."), ["append", "pop", "remove"])
same("what a method gives", names('w = "a b".split()\nw.ap'), ["append"])
same("text", names('name = "ana"\nname.up'), ["upper"])
same("a dictionary", names('ages = {"ana": 3}\nages.i'), ["items"])
same("a name from the given code", names("pr", "price = 3"), ["price", "print"])
same("nothing for a value it can't follow", names("x = f()\nx."), [])
same("nothing in text", names('x = "pri'), [])
same("nothing in a comment", names("# pri"), [])
same("nothing for a new function", names("def pri"), [])
same("nothing for a number", names("x = 1."), [])

await vite.close()
if (problems.length) {
  console.error(problems.join("\n"))
  console.error(`\n${problems.length} problems`)
  process.exit(1)
}
console.log(
  `${Object.keys(PROGRAMS).length} programs print what Python prints, ${MISTAKES.length} mistakes are clear in both languages`
)
process.exit(0)
