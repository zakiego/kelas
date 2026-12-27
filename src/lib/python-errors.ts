import type { Lang } from "@/i18n/lang"
import type { PythonError } from "./python-engine"

// Python's own errors, said in one sentence for someone who has never seen one. The
// texts are the ones of the Python version we run. What isn't here stays as Python
// says it, which is also what search engines know.

type Say = (m: string[], e: PythonError) => Record<Lang, string>
type Rule = [kind: string, text: RegExp, say: Say]

const both = (en: string, id: string) => ({ en, id })

// What people who know JavaScript write out of habit. Python only calls most of them
// "invalid syntax". Looked up in the line without its text and comments.
const HABITS: [RegExp, Record<Lang, string>][] = [
  [
    /^(?:const|let|var)\s/,
    both(
      "Python has no const or let. A name and an = is enough",
      "Python tidak punya const atau let. Cukup nama lalu ="
    ),
  ],
  [
    /^function\s/,
    both(
      "a function starts with def, not function",
      "function diawali def, bukan function"
    ),
  ],
  [
    /\belse\s+if\b/,
    both("Python writes else if as elif", "di Python, else if ditulis elif"),
  ],
  [/&&/, both("Python writes && as and", "di Python, && ditulis and")],
  [/\|\|/, both("Python writes || as or", "di Python, || ditulis or")],
  [
    /===|!==/,
    both(
      "Python compares with == and !=, two signs instead of three",
      "Python membandingkan dengan == dan !=, dua tanda, bukan tiga"
    ),
  ],
  [/!(?!=)/, both("Python writes ! as not", "di Python, ! ditulis not")],
  [
    /\+\+|--$/,
    both(
      "Python has no ++ or --. Add with += 1",
      "Python tidak punya ++ atau --. Tambah dengan += 1"
    ),
  ],
  [
    /^\/\/|\s\/\/\s*[a-z]+\s+[a-z]/i,
    both("a comment starts with #, not //", "komentar diawali #, bukan //"),
  ],
  [
    /`/,
    both(
      'Python has no backticks. Text with blanks is written f"..."',
      'Python tidak punya backtick. Teks dengan isian ditulis f"..."'
    ),
  ],
  [
    /\{$/,
    both(
      "Python uses a : and spaces here, not { }",
      "di sini Python pakai : dan spasi, bukan { }"
    ),
  ],
  [/=>/, both("Python has no =>", "Python tidak punya =>")],
]

const NAMES: Record<string, string> = {
  true: "True",
  false: "False",
  null: "None",
  undefined: "None",
}

// Kinds of values, as Python names them in errors.
const KINDS: Record<string, [en: string, id: string]> = {
  int: ["a number", "angka"],
  float: ["a number", "angka"],
  str: ["text", "teks"],
  list: ["a list", "list"],
  dict: ["a dictionary", "dictionary"],
  tuple: ["a tuple", "tuple"],
  set: ["a set", "set"],
  bool: ["True or False", "True atau False"],
  NoneType: ["None", "None"],
  function: ["a function", "function"],
  builtin_function_or_method: ["a function", "function"],
  method: ["a function", "function"],
  range: ["a range", "range"],
}
const en = (kind: string) => (KINDS[kind] ?? [kind])[0]
const id = (kind: string) => (KINDS[kind] ?? [kind, kind])[1]

const spaces = (n: number) => (n === 1 ? "1 space" : `${n} spaces`)

const RULES: Rule[] = [
  // --- Spaces at the start of a line ---
  [
    "IndentationError",
    /^expected an indented block after .*? on line (\d+)$/,
    ([, at]) =>
      both(
        `line ${at} ends with a :, so the line after it has to start with 4 spaces`,
        `baris ${at} diakhiri :, jadi baris setelahnya harus diawali 4 spasi`
      ),
  ],
  [
    "IndentationError",
    /^unexpected indent$/,
    (_, e) =>
      both(
        `this line starts with ${spaces(e.indent)}, and the line above it doesn't call for that. Start it below the line above`,
        `baris ini diawali ${e.indent} spasi, padahal baris di atasnya tidak memintanya. Sejajarkan dengan baris di atasnya`
      ),
  ],
  [
    "IndentationError",
    /^unindent does not match/,
    (_, e) =>
      both(
        `this line starts with ${spaces(e.indent)}, and no line above it does. Lines that belong together start at the same place`,
        `baris ini diawali ${e.indent} spasi, dan tidak ada baris di atasnya yang begitu. Baris yang satu kelompok harus sejajar`
      ),
  ],
  [
    "TabError",
    /./,
    () =>
      both(
        "some lines start with tabs and others with spaces. Use only spaces",
        "ada baris yang diawali tab dan ada yang spasi. Pakai spasi saja"
      ),
  ],

  // --- Signs that are missing or wrong ---
  [
    "SyntaxError",
    /^expected ':'$/,
    () => both("a : is missing", "ada : yang belum ditulis"),
  ],
  [
    "SyntaxError",
    /^'(.)' was never closed$/,
    ([, sign]) =>
      both(`the ${sign} here is never closed`, `${sign} di sini belum ditutup`),
  ],
  [
    "SyntaxError",
    /^unmatched '(.)'$/,
    ([, sign]) =>
      both(
        `this ${sign} closes something that was never opened`,
        `${sign} ini menutup sesuatu yang belum dibuka`
      ),
  ],
  [
    "SyntaxError",
    /^closing parenthesis '(.)' does not match opening parenthesis '(.)'/,
    ([, shut, open]) =>
      both(
        `it opens with ${open} but closes with ${shut}`,
        `dibuka dengan ${open} tapi ditutup dengan ${shut}`
      ),
  ],
  [
    "SyntaxError",
    /^unterminated (?:f-)?string literal/,
    () =>
      both(
        "a piece of text is missing its closing quote",
        "ada teks yang belum ditutup kutipnya"
      ),
  ],
  [
    "SyntaxError",
    /^unterminated triple-quoted/,
    () =>
      both(
        "a text with three quotes is never closed",
        "teks dengan tiga kutip belum ditutup"
      ),
  ],
  [
    "SyntaxError",
    /^Missing parentheses in call to '(\w+)'/,
    ([, name]) =>
      both(
        `${name} needs parentheses around what it prints`,
        `${name} butuh tanda kurung di sekitar isinya`
      ),
  ],
  [
    "SyntaxError",
    /Maybe you meant '==' /,
    () =>
      both(
        "one = gives a name a value. To compare, use ==",
        "satu = memberi nilai ke sebuah nama. Untuk membandingkan, pakai =="
      ),
  ],
  [
    "SyntaxError",
    /^cannot assign to/,
    () =>
      both(
        "the left side of = has to be a name",
        "sisi kiri = harus berupa nama"
      ),
  ],
  [
    "SyntaxError",
    /Perhaps you forgot a comma/,
    () =>
      both(
        "two values stand next to each other. Is there a comma missing?",
        "ada dua nilai yang bersebelahan. Apa komanya kurang?"
      ),
  ],
  [
    "SyntaxError",
    /^'(return|yield)' outside function$/,
    ([, word]) =>
      both(
        `${word} only works inside a function. Does this line start with enough spaces?`,
        `${word} cuma bisa dipakai di dalam function. Apa spasi di depan baris ini sudah cukup?`
      ),
  ],
  [
    "SyntaxError",
    /^(?:'(break|continue)' outside loop|'(continue)' not properly in loop)$/,
    ([, a, b]) =>
      both(
        `${a ?? b} only works inside a loop`,
        `${a ?? b} cuma bisa dipakai di dalam loop`
      ),
  ],
  [
    "SyntaxError",
    /^invalid (?:decimal|integer) literal$/,
    () =>
      both(
        "a name can't start with a digit, and a number can't have letters in it",
        "nama tidak boleh diawali angka, dan angka tidak boleh berisi huruf"
      ),
  ],
  [
    "SyntaxError",
    /^leading zeros in decimal/,
    () =>
      both(
        "a number can't start with 0, like 05",
        "angka tidak boleh diawali 0, seperti 05"
      ),
  ],
  [
    "SyntaxError",
    /^invalid (?:non-printable )?character '?(.+?)'? ?\(?U\+/,
    ([, sign]) =>
      both(
        `Python can't read the character ${sign}`,
        `Python tidak bisa membaca karakter ${sign}`
      ),
  ],
  [
    "SyntaxError",
    /^f-string: (?:expecting '}'|valid expression required before '}'|expecting a valid expression after '{'|single '}' is not allowed)/,
    () =>
      both(
        'something is off between { and } in an f"..." text',
        'ada yang keliru di antara { dan } pada teks f"..."'
      ),
  ],
  [
    "SyntaxError",
    /^expected 'else' after 'if' expression$/,
    () =>
      both(
        "an if inside a line also needs an else",
        "if di tengah baris butuh else juga"
      ),
  ],
  [
    "SyntaxError",
    /^invalid syntax\. Did you mean '(.+)'\?$/,
    ([, name]) =>
      both(
        `Python can't read this line. Did you mean ${name}?`,
        `Python tidak bisa membaca baris ini. Maksudmu ${name}?`
      ),
  ],
  [
    "SyntaxError",
    /^invalid syntax$/,
    (_, e) =>
      /^(?:else|elif)\b/.test(e.code)
        ? both(
            `${/^\w+/.exec(e.code)![0]} has to start at the same place as its if, right after the lines inside it`,
            `${/^\w+/.exec(e.code)![0]} harus sejajar dengan if-nya, tepat setelah baris-baris di dalamnya`
          )
        : both(
            "Python can't read this line. Check its signs and their order",
            "Python tidak bisa membaca baris ini. Cek tanda dan urutannya"
          ),
  ],

  // --- Names ---
  [
    "NameError",
    /^name '(\w+)' is not defined/,
    ([, name]) => {
      const python = NAMES[name]
      if (python)
        return both(
          `Python writes ${name} as ${python}`,
          `di Python, ${name} ditulis ${python}`
        )
      return both(
        name === "console"
          ? "Python prints with print()"
          : `there's no ${name} yet`,
        name === "console"
          ? "Python mencetak dengan print()"
          : `${name} belum dibuat`
      )
    },
  ],
  [
    "UnboundLocalError",
    /^cannot access local variable '(\w+)'/,
    ([, name]) =>
      both(
        `this function makes its own ${name}, and reads it before it has a value`,
        `function ini membuat ${name} sendiri, dan membacanya sebelum ada isinya`
      ),
  ],
  [
    "AttributeError",
    /^'(\w+)' object has no attribute '(\w+)'/,
    ([, kind, name]) =>
      kind === "list" && name === "push"
        ? both(
            "a list has no push. In Python it's append",
            "list tidak punya push. Di Python namanya append"
          )
        : name === "length"
          ? both(
              "there's no .length in Python. Use len() around it",
              "tidak ada .length di Python. Pakai len() di sekitarnya"
            )
          : both(
              `${en(kind)} has no ${name}`,
              `${id(kind)} tidak punya ${name}`
            ),
  ],
  [
    "AttributeError",
    /^module '(\w+)' has no attribute '(\w+)'/,
    ([, module, name]) =>
      both(`${module} has no ${name}`, `${module} tidak punya ${name}`),
  ],
  [
    "ModuleNotFoundError",
    /^No module named '(.+?)'/,
    ([, name]) =>
      both(`there's no module ${name} here`, `modul ${name} tidak ada di sini`),
  ],
  [
    "ImportError",
    /^cannot import name '(\w+)' from '(\w+)'/,
    ([, name, module]) =>
      both(`${module} has no ${name}`, `${module} tidak punya ${name}`),
  ],

  // --- Values that don't fit ---
  [
    "TypeError",
    /^can only concatenate (\w+) \(not "(\w+)"\) to \w+$/,
    ([, a, b]) => sum(a, b),
  ],
  [
    "TypeError",
    /^unsupported operand type\(s\) for (\S+?):? '(\w+)' and '(\w+)'$/,
    ([, sign, a, b]) =>
      sign === "+" || sign === "+="
        ? sum(a, b)
        : both(
            `${sign} doesn't work between ${en(a)} and ${en(b)}`,
            `${sign} tidak bisa dipakai antara ${id(a)} dan ${id(b)}`
          ),
  ],
  [
    "TypeError",
    /^'(\S+)' not supported between instances of '(\w+)' and '(\w+)'$/,
    ([, sign, a, b]) =>
      both(
        `${sign} can't compare ${en(a)} with ${en(b)}`,
        `${sign} tidak bisa membandingkan ${id(a)} dengan ${id(b)}`
      ),
  ],
  [
    "TypeError",
    /^can't multiply sequence by non-int of type '(\w+)'$/,
    ([, kind]) =>
      both(
        `text and lists can only be repeated a whole number of times, not by ${en(kind)}`,
        `teks dan list cuma bisa diulang sebanyak bilangan bulat, bukan ${id(kind)}`
      ),
  ],
  [
    "TypeError",
    /^'(\w+)' object is not callable/,
    ([, kind]) =>
      both(
        `there are parentheses after ${en(kind)}, and only a function can be called`,
        `ada tanda kurung setelah ${id(kind)}, padahal cuma function yang bisa dipanggil`
      ),
  ],
  [
    "TypeError",
    /^'(\w+)' object is not iterable$/,
    ([, kind]) =>
      both(
        `a loop can't go over ${en(kind)}`,
        `loop tidak bisa menelusuri ${id(kind)}`
      ),
  ],
  [
    "TypeError",
    /^'(\w+)' object is not subscriptable$/,
    ([, kind]) =>
      both(
        `there's nothing to take out of ${en(kind)} with [ ]`,
        `tidak ada yang bisa diambil dari ${id(kind)} dengan [ ]`
      ),
  ],
  [
    "TypeError",
    /^(?:list|string|tuple) indices must be integers(?: or slices)?, not '?(\w+)'?/,
    ([, kind]) =>
      both(
        `a slot is a whole number, not ${en(kind)}`,
        `nomor slot itu bilangan bulat, bukan ${id(kind)}`
      ),
  ],
  [
    "TypeError",
    /^'(\w+)' object does not support item assignment$/,
    ([, kind]) =>
      both(
        `one part of ${en(kind)} can't be changed. Make a new one`,
        `satu bagian dari ${id(kind)} tidak bisa diganti. Buat yang baru`
      ),
  ],
  [
    "TypeError",
    /^object of type '(\w+)' has no len\(\)$/,
    ([, kind]) =>
      both(`${en(kind)} has no length`, `${id(kind)} tidak punya panjang`),
  ],
  [
    "TypeError",
    /^(\w+)\(\) missing \d+ required positional arguments?: (.+)$/,
    ([, name, left]) => {
      const names = left.replace(/'/g, "")
      return both(
        `${name} also needs ${names}`,
        `${name} masih butuh ${names.replace(/ and /, " dan ")}`
      )
    },
  ],
  [
    "TypeError",
    /^(\w+)\(\) takes (\d+) positional arguments? but (\d+) (?:was|were) given$/,
    ([, name, want, got]) =>
      both(
        `${name} takes ${want === "1" ? "1 value" : `${want} values`}, and got ${got}`,
        `${name} menerima ${want} nilai, tapi diberi ${got}`
      ),
  ],
  [
    "TypeError",
    /^(?:cannot use '\w+' as a dict key \()?unhashable type: '(\w+)'\)?/,
    ([, kind]) =>
      both(`${en(kind)} can't be a key`, `${id(kind)} tidak bisa jadi key`),
  ],
  [
    "ValueError",
    /^invalid literal for int\(\) with base 10: (.+)$/,
    ([, text]) =>
      both(
        `int can't make a whole number of ${text}`,
        `int tidak bisa membuat bilangan bulat dari ${text}`
      ),
  ],
  [
    "ValueError",
    /^could not convert string to float: (.+)$/,
    ([, text]) =>
      both(
        `float can't make a number of ${text}`,
        `float tidak bisa membuat angka dari ${text}`
      ),
  ],
  [
    "ValueError",
    /^too many values to unpack \(expected (\d+)/,
    ([, n]) =>
      both(
        `there are more values than the ${n} names on the left`,
        `nilainya lebih banyak dari ${n} nama di sebelah kiri`
      ),
  ],
  [
    "ValueError",
    /^not enough values to unpack \(expected (?:at least )?(\d+), got (\d+)\)$/,
    ([, n, got]) =>
      both(
        `there are ${n} names on the left, but ${got === "1" ? "1 value" : `${got} values`} on the right`,
        `ada ${n} nama di sebelah kiri, tapi cuma ${got} nilai di sebelah kanan`
      ),
  ],
  [
    "ValueError",
    /^list\.remove\(x\): x not in list$/,
    () => both("that isn't in the list", "nilai itu tidak ada di list"),
  ],
  [
    "IndexError",
    /^pop from empty list$/,
    () => both("the list is empty", "list-nya kosong"),
  ],
  [
    "IndexError",
    /^(list|string|tuple)(?: assignment)? index out of range$/,
    ([, kind]) =>
      both(
        `the ${kind === "string" ? "text" : kind} has no slot with that number. The first one is 0`,
        `${kind === "string" ? "teks" : kind}-nya tidak punya slot nomor itu. Yang pertama nomor 0`
      ),
  ],
  [
    "KeyError",
    /^(.+)$/,
    ([, key]) =>
      both(
        `the dictionary has no key ${key}`,
        `dictionary-nya tidak punya key ${key}`
      ),
  ],
  [
    "ZeroDivisionError",
    /./,
    () => both("it divides by zero", "ada pembagian dengan nol"),
  ],
  [
    "RecursionError",
    /./,
    () =>
      both(
        "this function keeps calling itself and never stops",
        "function ini memanggil dirinya sendiri tanpa henti"
      ),
  ],
  [
    "NoInput",
    /./,
    () =>
      both(
        "input() can't be used here, because nobody is typing while your code runs",
        "input() tidak bisa dipakai di sini, karena tidak ada yang mengetik saat kodemu berjalan"
      ),
  ],
]

const sum = (a: string, b: string) => {
  const text = [a, b].includes("str") && a !== b
  return both(
    `+ can't join ${en(a)} and ${en(b)}${text && [a, b].some((k) => k === "int" || k === "float") ? ". str() turns a number into text" : ""}`,
    `+ tidak bisa menggabungkan ${id(a)} dan ${id(b)}${text && [a, b].some((k) => k === "int" || k === "float") ? ". str() mengubah angka jadi teks" : ""}`
  )
}

// Without what's inside quotes and after a #.
const bare = (code: string) =>
  code
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""')
    .replace(/#.*/, "")
    .trimEnd()

function sentence(e: PythonError): Record<Lang, string> {
  // Some habits are read as something else, like `else if` as a missing colon.
  if (e.kind === "SyntaxError") {
    const code = bare(e.code)
    const habit = HABITS.find(([match]) => match.test(code))
    if (habit) return habit[1]
  }
  for (const [kind, text, say] of RULES) {
    const m = kind === e.kind && text.exec(e.text)
    if (m) {
      const said = say(m, e)
      const near = / Did you mean:? '(\w+)'\?$/.exec(e.text)?.[1]
      const known = near && !said.en.includes(near)
      return known
        ? {
            en: `${said.en}. Did you mean ${near}?`,
            id: `${said.id}. Maksudmu ${near}?`,
          }
        : said
    }
  }
  return both(e.text || e.kind, e.text || e.kind)
}

const LINE = { en: "Line", id: "Baris" }

// Like "Line 3, IndentationError: ...", with that line of code under it, because the
// editor has no line numbers. Python's own name for the error stays, because that's
// what they'll see everywhere else.
export function explainPython(lang: Lang, e: PythonError) {
  const kind = e.kind === "NoInput" ? "" : e.kind
  const at = e.line ? `${LINE[lang]} ${e.line}` : ""
  const head = [at, kind].filter(Boolean).join(", ")
  const said = sentence(e)[lang]
  return `${head ? `${head}: ` : ""}${said}${at && e.code ? `\n${e.code}` : ""}`
}
