// Checks how Python runs in the app: the same programs print the same in real Python,
// a mistake is said clearly in both languages on the right line, nothing runs forever,
// and the editor puts the spaces where they belong.
// Needs uv, for the real Python. Run it with `pnpm check:python` after a change to
// src/lib/python-*.ts or a new version of Pyodide.
import { execFile } from "node:child_process"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { load, loadPython, vite } from "./app.mjs"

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
const real = (file, needs) =>
  new Promise((done) => {
    const args = [
      "run",
      "--no-project",
      "--python",
      "3.14",
      ...(needs ? ["--with", needs] : []),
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

// --- Nothing is left over from the run before ---

await python.run("total = 5\nprint = 3")
same(
  "names don't stay",
  (await python.run("print(total)")).error?.python?.text,
  "name 'total' is not defined"
)

// --- Mistakes ---

const say = async (src, options) => {
  const { error } = await python.run(src, options)
  if (!error) return ["no error", "no error"]
  if (!("python" in error)) return [error.key, error.key]
  return ["en", "id"].map(
    (lang) => python.explain(lang, error.python).split("\n")[0]
  )
}
// The code, the line it's about, and a word from each sentence.
const MISTAKES = [
  ["def f(a=1, b):\n    pass", 1, "come last", "paling belakang"],
  ["def f(a, b):\n    pass\nf(a=1, 2)", 3, "come first", "ditulis dulu"],
  ["def f(a):\n    pass\nf(b=2)", 3, "called b", "bernama b"],
  ["def f(a):\n    pass\nf(1, a=2)", 3, "a twice", "dua kali"],
  ["try:\n    x = 1\nprint(x)", 3, "an except below", "butuh except"],
  ["raise 'no'", 1, "raise needs", "raise butuh"],
  ["print(open('a.csv'))", 1, "called a.csv", "bernama a.csv"],
  [
    "class Dog:\n    def __init__(self, name):\n        self.name = name\nDog()",
    4,
    "Dog also needs name",
    "Dog masih butuh name",
  ],
  [
    "class Dog:\n    def __init__(self, name):\n        self.name = name\nDog('a', 2)",
    4,
    "Dog takes 1 value, and got 2",
    "Dog menerima 1 nilai",
  ],
  [
    "class Dog:\n    def bark():\n        pass\nDog().bark()",
    4,
    "has to be self",
    "harus self",
  ],
  [
    "class Dog:\n    pass\nprint(Dog().name)",
    3,
    "Dog has no name",
    "Dog tidak punya name",
  ],
  ["t = (1, 2)\nt.append(3)", 2, "can't change", "tidak bisa diubah"],
  [
    "import csv\nfor row in csv.DictReader('menu.csv'):\n    print(row['drink'])",
    2,
    "needs the open file",
    "file yang sudah dibuka",
  ],
  ["print(min([]))", 1, "list is empty", "kosong"],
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
  ["90 : 4", 1, "written as /", "ditulis /"],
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

// --- The line on screen ---

// The empty line at the end of the given code isn't shown, so it doesn't count.
const { gradeWrite } = await load("/src/lib/grade-write.ts")
for (const [before, mine, line] of [
  ["rain = 8\n", "if rain > 5\n    print(1)", 2],
  ["rain = 8\n", "print(rain)\nprint(rian)", 3],
  ["rain = 8", "print(rian)", 2],
  ["def f():\n    return x\n", "f()", 2],
  [undefined, "x = = 3", 1],
]) {
  const block = { kind: "write", lang: "py", before, expected: "8" }
  const { error } = await gradeWrite(block, mine)
  same(
    `the line of ${JSON.stringify([before, mine])}`,
    error?.python?.line,
    line
  )
}

// --- Nothing printed ---

const { noteText } = await load("/src/lib/grade-write.ts")
const { en } = await load("/src/i18n/en.ts")
for (const [src, after, says] of [
  ["90 / 4", undefined, en.slips.silent("print")],
  ["", undefined, en.slips.silent("print")],
  // These do print, only not anything here.
  ["print()", undefined, ""],
  ["n = 0", "if n:\n    print(n)", ""],
]) {
  const block = {
    kind: "write",
    lang: "py",
    after,
    expected: "22.5",
    solution: "print(90 / 4)",
  }
  const { notes } = await gradeWrite(block, src)
  same(
    `what ${JSON.stringify(src)} is told`,
    notes.map((n) => noteText(en, block, n)).join(),
    says
  )
}

// --- NumPy ---

const ARRAYS = {
  printing:
    "print(np.array([1, 2, 3]), np.array([1.0, 2.5]), np.arange(4.0), np.array([[1, 20], [3, 4]]), [np.float64(1.5)], np.mean([1, 2]))",
  "one thing to all":
    "a = np.array([50, 100, 200])\nprint(a / 200, a + a, a[a > 60], a > 60, (a > 60).mean(), np.exp(a / 100))",
  columns:
    "m = np.array([[1, 220], [2, 380], [3, 620]])\nprint(m.shape, m[:, 1], m[0], m.mean(axis=0), m.sum(axis=1), m[m[:, 0] > 1])",
  "the same dice":
    "r = np.random.default_rng(7)\nprint(r.normal(size=3), r.integers(0, 9, 5), r.permutation(5))\nnp.random.seed(1)\nprint(np.random.rand(2))",
  "sorting and counting":
    "print(np.argsort([3, 1, 2]), np.unique(['b', 'a', 'b'], return_counts=True), np.median([3, 1, 2]), np.corrcoef([1, 2, 3], [1, 2, 4]))",
  matrices:
    "print(np.array([[1, 2], [3, 4]]) @ np.array([1, 1]), np.linalg.inv([[1, 2], [3, 4.0]]).round(2))",
}
await Promise.all(
  Object.entries(ARRAYS).map(async ([name, body], i) => {
    const src = `import numpy as np\n${body}`
    const file = join(dir, `numpy-${i}.py`)
    await writeFile(file, src)
    const { logs, error } = await python.run(src, { numpy: true })
    same(
      `NumPy, ${name}`,
      error ?? logs.join("\n"),
      (await real(file, "numpy==2.4.6")).replace(/\n$/, "")
    )
  })
)
for (const [body, en, id] of [
  ["np.array([1, 2, 3]) + np.array([1, 2])", "one is (3,)", "yang satu (3,)"],
  ["np.array([[1, 2], [3]])", "equally long", "sama panjang"],
  ["if np.array([1, 2]) > 1:\n    pass", "for every item", "untuk tiap isi"],
  [
    "np.array([0.2]) < 0.5 & np.array([1]) == 1",
    "its own parentheses",
    "kurungnya sendiri",
  ],
  ["np.array([1, 2])[5]", "no number 5", "nomor 5 tidak ada"],
  ["np.array([[1, 2]])[:, 5]", "2 columns", "2 kolom"],
  ["np.array([1, 2])[0, 1]", "one row of numbers", "satu deret"],
  ["np.array([[1, 2]]) @ np.array([1, 2, 3])", "2 and 3", "2 dan 3"],
  ["np.array([1]).append(2)", "no append", "tidak punya append"],
  ["np.zeros(2, 3)", "own parentheses", "kurung sendiri"],
  ["np.array(['a']).mean()", "holds text", "berisi teks"],
  ["np.array([1, 2]).sum(axis=2)", "no axis 2", "axis 2"],
  ["np.aray([1])", "numpy has no aray", "numpy tidak punya aray"],
  ["np.array(['a']).astype(float)", "of 'a'", "dari 'a'"],
]) {
  const [a, b] = await say(`import numpy as np\n${body}`, { numpy: true })
  if (!a.startsWith("Line 2,") || !a.includes(en))
    problems.push(`${body}\n  says: ${a}`)
  if (!b.startsWith("Baris 2,") || !b.includes(id))
    problems.push(`${body}\n  bilang: ${b}`)
}
await python.run(
  "import numpy as np\nnp.mean = 3\nnp.set_printoptions(precision=1)",
  { numpy: true }
)
same(
  "the next run has its own NumPy",
  (
    await python.run(
      "import numpy as np\nprint(np.mean([1, 2]), np.array([0.123]))",
      { numpy: true }
    )
  ).logs,
  ["1.5 [0.123]"]
)
await rm(dir, { recursive: true })

// --- Files ---

const FILES = [
  { name: "sales.csv", src: "item,price\ntea,3\ncake,5\n" },
  { name: "shop.py", src: "TAX = 2\ndef total(n):\n    return n + TAX" },
]
same(
  "a file and a module",
  (
    await python.run(
      "import csv, shop\nwith open('sales.csv') as f:\n    for row in csv.DictReader(f):\n        print(row['item'], shop.total(int(row['price'])))\nwith open('new.txt', 'w') as f:\n    f.write('hi')\nprint(open('new.txt').read())",
      { files: FILES }
    )
  ).logs,
  ["tea 5", "cake 7", "hi"]
)
same(
  "a module with the same name and other code",
  (
    await python.run("import shop\nprint(shop.TAX)", {
      files: [{ name: "shop.py", src: "TAX = 9" }],
    })
  ).logs,
  ["9"]
)
same(
  "NumPy reads and writes a file",
  (
    await python.run(
      "import numpy as np\nt = np.loadtxt('n.csv', delimiter=',', skiprows=1)\nprint(t.sum())\nnp.savetxt('m.csv', t)\nprint(np.loadtxt('m.csv').shape)",
      { numpy: true, files: [{ name: "n.csv", src: "a,b\n1,2\n3,4\n" }] }
    )
  ).logs,
  ["10.0", "(2, 2)"]
)
same(
  "NumPy can't find a file",
  await say("import numpy as np\nnp.loadtxt('no.csv')", { numpy: true }),
  [
    "Line 2, FileNotFoundError: there's no file called no.csv",
    "Baris 2, FileNotFoundError: tidak ada file bernama no.csv",
  ]
)
for (const src of ["import shop", "open('new.txt')"])
  if (!(await python.run(src)).error)
    problems.push(`left over from the run before: ${src}`)

// --- Nothing runs forever ---

for (const src of [
  "while True:\n    pass",
  "while True:\n    print('again')",
  "x = 0\nwhile True:\n    try:\n        x = x + 1\n    except Exception:\n        pass",
]) {
  const began = performance.now()
  const { error, logs } = await python.run(src, { limit: 300 })
  same(`stops: ${src}`, error, { key: "stopped", args: ["0.3"] })
  if (performance.now() - began > 1500) problems.push(`too late: ${src}`)
  if (logs.length > 50) problems.push(`prints ${logs.length} lines: ${src}`)
}
same(
  "code that catches the signal is still stopped",
  (
    await python.run(
      "try:\n    while True:\n        pass\nexcept:\n    print('done')",
      { limit: 300 }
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
    sides: null,
    says: null,
    cells: null,
    curves: null,
  }
)
same(
  "nothing to draw",
  await python.draw("def guess(x):\n    pass", { line: "guess(x)" }, [1]),
  {
    line: [null],
    walk: null,
    sides: null,
    says: null,
    cells: null,
    curves: null,
  }
)
same(
  "a border and two curves",
  await python.draw(
    "import numpy as np\ndef chance(x, y):\n    return np.float64(x > y)",
    { side: "chance(x, y)", curves: "[[[1, 2]], [[3, np.int64(4)]]]" },
    [
      [0, 1],
      [2, 1],
    ],
    { numpy: true }
  ),
  {
    line: [0, 1],
    walk: null,
    sides: null,
    says: null,
    cells: null,
    curves: [[[1, 2]], [[3, 4]]],
  }
)
same(
  "three kinds and what it says about two pictures",
  await python.draw(
    "import numpy as np\ndef scores(x, y):\n    return np.array([x, y, 1])\nseen = [[np.int64(7), 0.5], [1, float('nan')]]",
    { sides: "scores(x, y)", says: "seen" },
    [
      [0, 2],
      [3, 4],
    ],
    { numpy: true }
  ),
  {
    line: [],
    walk: null,
    sides: [
      [0, 2, 1],
      [3, 4, 1],
    ],
    says: [
      [7, 0.5],
      [1, null],
    ],
    cells: null,
    curves: null,
  }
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
same("an array", names("import numpy as np\na = np.array([1])\na.me"), ["mean"])
same("a module's functions", names("import numpy as np\nnp.me"), [
  "mean",
  "median",
])
const DOG =
  "class Dog:\n    def __init__(self, name):\n        self.name = name\n    def bark(self):\n        return 1\n"
same("a class's own fields", names("self.n", `${DOG}    def f(self):`), [
  "name",
])
same("what an object has", names('rex = Dog("Rex")\nrex.', DOG), [
  "name",
  "bark",
])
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
