import type { Lang } from "@/i18n/lang"
import type { PythonError } from "./python-engine"

// Python's own errors, said in one sentence for someone who has never seen one. The
// texts are the ones of the Python version we run. What isn't here stays as Python
// says it, which is also what search engines know.

type Say = (m: string[], e: PythonError) => Record<Lang, string>
type Rule = [kind: string, text: RegExp, say: Say]

const both = (en: string, id: string) => ({ en, id })

type Habit = {
  // Looked up in the line without its text and comments.
  match: RegExp
  say: Record<Lang, string>
  // Also when Python knows better what's wrong, like a missing colon.
  always?: true
}

// What people write out of habit, from JavaScript or from daily life. Python only calls
// most of it "invalid syntax".
const HABITS: Habit[] = [
  {
    match: /^(?:const|let|var)\s/,
    say: both(
      "Python has no const or let. A name and an = is enough",
      "Python tidak punya const atau let. Cukup nama lalu ="
    ),
  },
  {
    match: /^function\s/,
    say: both(
      "a function starts with def, not function",
      "function diawali def, bukan function"
    ),
  },
  {
    match: /^for\s*\(?\s*(?:const |let |var )?\w+\s+of\b/,
    say: both(
      "Python writes a loop as for item in items:, with in and without ( )",
      "di Python, loop ditulis for item in items:, pakai in dan tanpa ( )"
    ),
    always: true,
  },
  {
    match: /^(?:(?:if|for|while|else|elif|def)\b|\}).*\{$/,
    say: both(
      "Python uses a : and spaces here, not { }",
      "di sini Python pakai : dan spasi, bukan { }"
    ),
    always: true,
  },
  {
    match: /\belse\s+if\b/,
    say: both(
      "Python writes else if as elif",
      "di Python, else if ditulis elif"
    ),
    always: true,
  },
  {
    match: /^else\s+[^:\s]/,
    say: both(
      "else has no check of its own. Use elif for another check",
      "else tidak punya syarat sendiri. Pakai elif untuk syarat lain"
    ),
    always: true,
  },
  {
    match: /^(?:If|Elif|Else|For|While|Def|Return|Import|From)\b/,
    say: both(
      "Python's own words are lowercase",
      "kata bawaan Python selalu huruf kecil"
    ),
    always: true,
  },
  {
    match: /^(?:if|elif|while)\b.*=[<>!]/,
    say: both(
      "the = comes last: >=, <= or !=",
      "tanda = ditulis di belakang: >=, <=, atau !="
    ),
  },
  {
    match: /=\s*-?\d+,\d+$/,
    say: both(
      "a number has a point in it, not a comma, like 0.02",
      "angka desimal pakai titik, bukan koma, misalnya 0.02"
    ),
    always: true,
  },
  {
    match: /&&/,
    say: both("Python writes && as and", "di Python, && ditulis and"),
  },
  {
    match: /\|\|/,
    say: both("Python writes || as or", "di Python, || ditulis or"),
  },
  {
    match: /===|!==/,
    say: both(
      "Python compares with == and !=, two signs instead of three",
      "Python membandingkan dengan == dan !=, dua tanda, bukan tiga"
    ),
  },
  {
    match: /\b(?:and|or)\s*(?:[<>]=?|==|!=)/,
    say: both(
      "both sides of and and or need a whole check, with the name in it",
      "kedua sisi and dan or butuh syarat yang utuh, dengan namanya"
    ),
  },
  {
    match: /(?:^|[\s(])!(?!=)/,
    say: both("Python writes ! as not", "di Python, ! ditulis not"),
  },
  {
    match: /\+\+|--$/,
    say: both(
      "Python has no ++ or --. Add with += 1",
      "Python tidak punya ++ atau --. Tambah dengan += 1"
    ),
  },
  {
    match: /^\/\//,
    say: both(
      "a comment starts with #, not //",
      "komentar diawali #, bukan //"
    ),
    always: true,
  },
  {
    match: /\s\/\/\s*[a-z]+\s+[a-z]/i,
    say: both(
      "a comment starts with #, not //",
      "komentar diawali #, bukan //"
    ),
  },
  {
    match: /`/,
    say: both(
      'Python has no backticks. Text with blanks is written f"..."',
      'Python tidak punya backtick. Teks dengan isian ditulis f"..."'
    ),
    always: true,
  },
  {
    match: /\?.*:/,
    say: both(
      "Python has no ? and :. Use an if",
      "Python tidak punya ? dan :. Pakai if"
    ),
  },
  {
    match: /=>/,
    say: both(
      "Python has no =>. Use a for loop, or def for a function",
      "Python tidak punya =>. Pakai loop for, atau def untuk function"
    ),
  },
  {
    match: /\d\s*x\s*\d/i,
    say: both("times is written as *", "kali ditulis *"),
  },
]
// Python is sure about these, so only a few habits explain them better.
const SURE = /^(?:unterminated|expected ':'|'.' was never closed)/

const NAMES: Record<string, string> = {
  true: "True",
  false: "False",
  null: "None",
  undefined: "None",
}

// Kinds of values, as Python names them in errors.
const KINDS: Record<string, [en: string, id: string]> = {
  int: ["a number", "angka"],
  float: ["a number with a point", "angka desimal"],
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
  type: ["a class", "class"],
  generator: ["a generator", "generator"],
  zip: ["a zip", "zip"],
  "numpy.ndarray": ["an array", "array"],
  "numpy.float64": ["a number", "angka"],
  "numpy.int64": ["a number", "angka"],
  "datetime.date": ["a date", "tanggal"],
}
const en = (kind: string) => (KINDS[kind] ?? [kind])[0]
const id = (kind: string) => (KINDS[kind] ?? [kind, kind])[1]

const spaces = (n: number) => (n === 1 ? "1 space" : `${n} spaces`)

const RULES: Rule[] = [
  // --- Spaces at the start of a line ---
  [
    "IndentationError",
    /^expected an indented block after/,
    (_, e) =>
      both(
        `after ${e.opener ?? "a line with a :"} the next line has to start 4 spaces further in`,
        `setelah ${e.opener ?? "baris dengan :"} baris berikutnya harus masuk 4 spasi lagi`
      ),
  ],
  [
    "IndentationError",
    /^unexpected indent$/,
    (_, e) =>
      e.first
        ? both(
            `the first line starts at the left edge, and this one has ${spaces(e.indent)} in front`,
            `baris pertama mulai dari tepi kiri, dan yang ini diawali ${e.indent} spasi`
          )
        : both(
            `this line starts with ${spaces(e.indent)}, further in than the line above it, and nothing asks for that. Start them at the same place`,
            `baris ini diawali ${e.indent} spasi, lebih masuk dari baris di atasnya, padahal harusnya sejajar`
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
    () =>
      both("a : is missing at the end", "ada : yang belum ditulis di akhirnya"),
  ],
  [
    "SyntaxError",
    /^expected '(.+)'$/,
    ([, sign]) =>
      both(`a ${sign} is missing here`, `di sini kurang tanda ${sign}`),
  ],
  [
    "SyntaxError",
    /^':' expected after dictionary key$/,
    () =>
      both(
        "every key in a dictionary needs a : and a value after it",
        "tiap key di dictionary butuh : dan nilai setelahnya"
      ),
  ],
  [
    "SyntaxError",
    /^'elif' block follows an 'else' block$/,
    () =>
      both(
        "else comes last, after every elif",
        "else ditulis paling akhir, setelah semua elif"
      ),
  ],
  [
    "SyntaxError",
    /^"is(?: not)?" with /,
    () =>
      both(
        "is doesn't compare values. Use == for that",
        "is tidak membandingkan nilai. Pakai == untuk itu"
      ),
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
        "a piece of text is missing its closing quote, or has the same quote inside it",
        "ada teks yang belum ditutup kutipnya, atau ada kutip yang sama di dalamnya"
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
    /^cannot assign to/,
    () =>
      both(
        "the name goes on the left of = and its value on the right. A name has no spaces or - in it",
        "nama ditulis di kiri = dan nilainya di kanan. Nama tidak boleh berisi spasi atau -"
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
    /^illegal target for annotation$/,
    () => both("Divide is written as /, not :", "Bagi ditulis /, bukan :"),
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
    /^'(break|continue)' (?:outside loop|not properly in loop)$/,
    ([, word]) =>
      both(
        `${word} only works inside a loop`,
        `${word} cuma bisa dipakai di dalam loop`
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
    /^invalid non-printable character/,
    () =>
      both(
        "there's a character here you can't see, maybe from pasting. Type this line again",
        "ada karakter yang tidak kelihatan di sini, mungkin dari hasil tempel. Ketik ulang baris ini"
      ),
  ],
  [
    "SyntaxError",
    /^invalid character '(.+?)'/,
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
      /^(?:else|elif)\b/.test(e.code) && e.at === e.indent + 1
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
    ([, name], e) => {
      const python = NAMES[name]
      if (python)
        return both(
          `Python writes ${name} as ${python}`,
          `di Python, ${name} ditulis ${python}`
        )
      if (new RegExp(`^${name}\\s*==`).test(e.code))
        return both(
          `there's no ${name} yet. One = gives a name a value, and == compares`,
          `${name} belum dibuat. Satu = memberi nilai ke sebuah nama, dan == membandingkan`
        )
      if (name === "console")
        return both(
          "Python prints with print()",
          "Python mencetak dengan print()"
        )
      if (/forget to import/.test(e.text))
        return both(
          `${name} has to be imported first`,
          `${name} harus di-import dulu`
        )
      // A word without quotes looks like a name to Python.
      const word = !/Did you mean/.test(e.text) && !e.code.includes(`${name}(`)
      return both(
        `there's no ${name} yet${word ? ". If it's text, it needs quotes" : ""}`,
        `${name} belum dibuat${word ? ". Kalau itu teks, pakai kutip" : ""}`
      )
    },
  ],
  [
    "UnboundLocalError",
    /^cannot access local variable '(\w+)'/,
    ([, name]) =>
      both(
        `this function makes its own ${name}, and reads it before it has a value. Use another name inside the function`,
        `function ini membuat ${name} sendiri, dan membacanya sebelum ada isinya. Pakai nama lain di dalam function`
      ),
  ],
  [
    "AttributeError",
    /^'([\w.]+)' object has no attribute '(\w+)'/,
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
          : kind === "numpy.ndarray" && name === "append"
            ? both(
                "an array has no append, because its length is fixed. Fill a list first, then make an array of it",
                "array tidak punya append, karena panjangnya tetap. Isi list dulu, lalu jadikan array"
              )
            : kind === "tuple"
              ? both(
                  `a tuple can't change, so it has no ${name}. Use a list for that`,
                  `tuple tidak bisa diubah, jadi dia tidak punya ${name}. Pakai list untuk itu`
                )
              : kind === "dict"
                ? both(
                    `a dictionary has no .${name}. Read a key with ["${name}"]`,
                    `dictionary tidak punya .${name}. Baca key dengan ["${name}"]`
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

  // --- Classes, files and arguments with a name ---
  [
    "TypeError",
    /^(\w+)\.(\w+)\(\) takes (\d+) positional arguments? but (\d+) (?:was|were) given$/,
    ([, owner, name, want, got]) => {
      // self is one of them, and nobody counts it.
      const [n, m] = [Number(want) - 1, Number(got) - 1]
      if (n < 0)
        return both(
          `${name} is called on a ${owner}, so its first name in the parentheses has to be self`,
          `${name} dipanggil dari sebuah ${owner}, jadi nama pertama di dalam kurungnya harus self`
        )
      const what = name === "__init__" ? owner : name
      return both(
        `${what} takes ${n === 1 ? "1 value" : `${n} values`}, and got ${m}`,
        `${what} menerima ${n} nilai, tapi diberi ${m}`
      )
    },
  ],
  [
    "TypeError",
    /^(?:\w+\.)?(\w+)\(\) got an unexpected keyword argument '(\w+)'/,
    ([, a, b]) =>
      both(
        `${a} has no argument called ${b}`,
        `${a} tidak punya argumen bernama ${b}`
      ),
  ],
  [
    "TypeError",
    /^(?:\w+\.)?(\w+)\(\) got multiple values for argument '(\w+)'/,
    ([, a, b]) =>
      both(
        `${a} gets ${b} twice: once by its place and once by its name`,
        `${a} menerima ${b} dua kali: lewat urutannya dan lewat namanya`
      ),
  ],
  [
    "TypeError",
    /^exceptions must derive from BaseException$/,
    () =>
      both(
        'raise needs an error, like ValueError("what went wrong")',
        'raise butuh sebuah error, misalnya ValueError("apa yang salah")'
      ),
  ],
  [
    "SyntaxError",
    /^parameter without a default follows parameter with a default$/,
    () =>
      both(
        "arguments with a default come last",
        "argumen yang punya nilai bawaan ditulis paling belakang"
      ),
  ],
  [
    "SyntaxError",
    /^positional argument follows keyword argument$/,
    () =>
      both(
        "values without a name come first, the ones with a name after them",
        "nilai tanpa nama ditulis dulu, yang pakai nama setelahnya"
      ),
  ],
  [
    "SyntaxError",
    /^expected 'except' or 'finally' block$/,
    () =>
      both(
        "a try needs an except below it, at the same place",
        "try butuh except di bawahnya, sejajar"
      ),
  ],
  [
    "FileNotFoundError",
    /(?:: '(.+)'|^(.+) not found\.)$/,
    ([, name, other]) => {
      const a = name || other
      return both(`there's no file called ${a}`, `tidak ada file bernama ${a}`)
    },
  ],
  [
    "ValueError",
    /^I\/O operation on closed file/,
    () =>
      both(
        "the file is closed already. Read it inside the with",
        "file-nya sudah ditutup. Baca di dalam with"
      ),
  ],
  [
    "ValueError",
    /^(?:max|min)\(\) iterable argument is empty$/,
    () => both("the list is empty", "list-nya kosong"),
  ],

  // --- NumPy ---
  [
    "TypeError",
    /^ufunc 'bitwise_(?:and|or)' not supported/,
    () =>
      both(
        "around & and |, each check needs its own parentheses, like (a > 1) & (b == 0)",
        "di sekitar & dan |, tiap syarat butuh kurungnya sendiri, misalnya (a > 1) & (b == 0)"
      ),
  ],
  [
    "ValueError",
    /^operands could not be broadcast together with shapes (\(.*?\)) (\(.*?\))/,
    ([, a, b]) =>
      both(
        `these two arrays don't fit together: one is ${a} and the other ${b}`,
        `ukuran dua array ini tidak cocok: yang satu ${a} dan yang lain ${b}`
      ),
  ],
  [
    "ValueError",
    /^shapes (\(.*?\)) and (\(.*?\)) not aligned/,
    ([, a, b]) =>
      both(
        `these two arrays don't fit together: one is ${a} and the other ${b}`,
        `ukuran dua array ini tidak cocok: yang satu ${a} dan yang lain ${b}`
      ),
  ],
  [
    "ValueError",
    /^matmul: .*\(size (\d+) is different from (\d+)\)$/,
    ([, b, a]) =>
      both(
        `@ needs as many numbers on both sides, and here it's ${a} and ${b}`,
        `@ butuh jumlah angka yang sama di kedua sisi, dan di sini ${a} dan ${b}`
      ),
  ],
  [
    "ValueError",
    /inhomogeneous shape/,
    () =>
      both(
        "the rows of an array have to be equally long",
        "baris-baris di array harus sama panjang"
      ),
  ],
  [
    "ValueError",
    /^The truth value of an array/,
    () =>
      both(
        "this gives a yes or no for every item, and if, and, or and not want one. Between arrays, write & and |, with parentheses around each check",
        "ini memberi ya atau tidak untuk tiap isi, padahal if, and, or, dan not butuh satu saja. Untuk array, tulis & dan |, dengan kurung di tiap syarat"
      ),
  ],
  [
    "ValueError",
    /^cannot reshape array of size (\d+) into shape (\(.*\))$/,
    ([, a, b]) =>
      both(
        `${a} numbers don't fill a shape of ${b}`,
        `${a} angka tidak pas untuk ukuran ${b}`
      ),
  ],
  [
    "IndexError",
    /^index (-?\d+) is out of bounds for axis (\d) with size (\d+)$/,
    ([, slot, axis, size]) => {
      const [a, b] =
        axis === "0"
          ? ["rows or slots", "baris atau slot"]
          : ["columns", "kolom"]
      return both(
        `there's no number ${slot}: the array has ${size} ${a}, counted from 0`,
        `nomor ${slot} tidak ada: array-nya punya ${size} ${b}, dihitung dari 0`
      )
    },
  ],
  [
    "IndexError",
    /^too many indices for array: array is 1-dimensional/,
    () =>
      both(
        "this array is one row of numbers, so it takes one slot, not a row and a column",
        "array ini cuma satu deret angka, jadi cukup satu nomor, bukan baris dan kolom"
      ),
  ],
  [
    "IndexError",
    /^only integers, slices/,
    () =>
      both(
        "a slot in an array is a whole number, a : or a check",
        "nomor slot di array itu bilangan bulat, tanda :, atau sebuah syarat"
      ),
  ],
  [
    "IndexError",
    /^boolean index did not match .* is (\d+) but .* is (\d+)$/,
    ([, a, b]) =>
      both(
        `the check has ${b} answers and the array has ${a} rows`,
        `syaratnya punya ${b} jawaban, sedangkan array-nya punya ${a} baris`
      ),
  ],
  [
    "AxisError",
    /^axis (-?\d+) is out of bounds/,
    ([, a]) =>
      both(`this array has no axis ${a}`, `array ini tidak punya axis ${a}`),
  ],
  [
    "TypeError",
    /^Cannot interpret '.+' as a data type$/,
    () =>
      both(
        "a shape goes in its own parentheses, like np.zeros((2, 3))",
        "ukurannya ditulis di dalam kurung sendiri, misalnya np.zeros((2, 3))"
      ),
  ],
  [
    "TypeError",
    /^(?:the resolved dtypes are not compatible|The 'out' kwarg is necessary)/,
    () =>
      both(
        "this array holds text, and you can't calculate with that",
        "array ini berisi teks, dan teks tidak bisa dihitung"
      ),
  ],

  // --- Values that don't fit ---
  [
    "TypeError",
    /^can only concatenate (\w+) \(not "(\w+)"\) to \w+$/,
    ([, a, b]) => sum(a, b),
  ],
  [
    "TypeError",
    /^unsupported operand type\(s\) for \^/,
    () =>
      both(
        "^ isn't a power in Python. That's **, like miss ** 2",
        "^ bukan pangkat di Python. Pangkat ditulis **, misalnya miss ** 2"
      ),
  ],
  [
    "TypeError",
    /^unsupported operand type\(s\) for (\S+?):? '([\w.]+)' and '([\w.]+)'$/,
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
    /^'(\S+)' not supported between instances of '([\w.]+)' and '([\w.]+)'$/,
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
    /^'([\w.]+)' object is not callable/,
    ([, kind]) =>
      both(
        `there are parentheses after ${en(kind)}, and only a function can be called`,
        `ada tanda kurung setelah ${id(kind)}, padahal cuma function yang bisa dipanggil`
      ),
  ],
  [
    "TypeError",
    /^'(\w+)' object is not iterable$/,
    ([, kind], e) =>
      /^for\b/.test(e.code)
        ? both(
            `for needs a list or a range(), not ${en(kind)}`,
            `for butuh list atau range(), bukan ${id(kind)}`
          )
        : both(
            `${en(kind)} has no items to go over`,
            `${id(kind)} tidak punya isi yang bisa diambil satu per satu`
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
      kind === "str" || kind === "tuple"
        ? both(
            `one part of ${en(kind)} can't be changed. Make a new one`,
            `satu bagian dari ${id(kind)} tidak bisa diganti. Buat yang baru`
          )
        : both(
            `[ ] can change a list or a dictionary, not ${en(kind)}`,
            `[ ] bisa mengganti isi list atau dictionary, bukan ${id(kind)}`
          ),
  ],
  [
    "TypeError",
    /^object of type '([\w.]+)' has no len\(\)$/,
    ([, kind]) =>
      both(`${en(kind)} has no length`, `${id(kind)} tidak punya panjang`),
  ],
  [
    "TypeError",
    /^(?:(\w+)\.__init__|(?:\w+\.)?(\w+))\(\) missing \d+ required positional arguments?: (.+)$/,
    ([, made, plain, left]) => {
      const name = made || plain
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
    /^(?:\w+\.)?(\w+)\(\) takes (?:(?:exactly|at most|at least) )?(\w+) (?:positional )?arguments? \((\d+) given\)$/,
    ([, name, want, got]) =>
      both(
        `${name} takes ${want} ${want === "one" || want === "1" ? "value" : "values"}, and got ${got}`,
        `${name} menerima ${want === "one" ? "1" : want} nilai, tapi diberi ${got}`
      ),
  ],
  [
    "TypeError",
    /^'(\w+)' object cannot be interpreted as an integer$/,
    ([, kind]) =>
      both(
        `this needs a whole number, not ${en(kind)}`,
        `ini butuh bilangan bulat, bukan ${id(kind)}`
      ),
  ],
  [
    "TypeError",
    /^cannot unpack non-iterable (\w+) object$/,
    ([, kind]) =>
      both(
        `there are several names on the left, but only ${en(kind)} on the right`,
        `ada beberapa nama di sebelah kiri, tapi cuma ${id(kind)} di sebelah kanan`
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
    /^could not convert string to float: (?:np\.str_\()?('.*?'|".*?")\)?$/,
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
        `the ${kind === "string" ? "text" : kind} has no slot with that number. The first one is 0, and an empty one has none`,
        `${kind === "string" ? "teks" : kind}-nya tidak punya slot nomor itu. Yang pertama nomor 0, dan yang kosong tidak punya sama sekali`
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
    "OverflowError",
    /./,
    () =>
      both(
        "a number got too big to work with",
        "ada angka yang jadi terlalu besar untuk dihitung"
      ),
  ],
  [
    "ValueError",
    /^cannot convert float NaN/,
    () =>
      both(
        "a number got so big that there's nothing left to calculate with",
        "ada angka yang jadi terlalu besar sampai tidak bisa dihitung lagi"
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
        "this function calls itself too many times. Does it ever stop?",
        "function ini memanggil dirinya sendiri terlalu sering. Apa dia pernah berhenti?"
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

const CAUSES: Record<
  NonNullable<PythonError["cause"]>,
  (name: string) => Record<Lang, string>
> = {
  comma: () =>
    both(
      "a number has a point in it, not a comma, like 0.5",
      "angka desimal pakai titik, bukan koma, misalnya 0.5"
    ),
  renamed: (name) =>
    both(
      `this gives the name ${name} to a value, so the function ${name} is gone after it. Use another name`,
      `ini memberi nama ${name} ke sebuah nilai, jadi function ${name} hilang setelahnya. Pakai nama lain`
    ),
  unopened: (name) =>
    both(
      `${name} needs the open file, and this is only its name. Open it with with open(...) as f, and give it f`,
      `${name} butuh file yang sudah dibuka, dan ini cuma namanya. Buka dulu dengan with open(...) as f, lalu beri f`
    ),
  lost: (name) =>
    both(
      `append changes the list and gives back None. Leave out the ${name} = in front`,
      `append mengubah list-nya dan mengembalikan None. Hapus ${name} = di depannya`
    ),
}

function sentence(e: PythonError): Record<Lang, string> {
  if (e.cause) return CAUSES[e.cause](e.name ?? "")
  if (e.kind === "SyntaxError") {
    const code = bare(e.code)
    const sure = SURE.test(e.text)
    const habit = HABITS.find((h) => (h.always || !sure) && h.match.test(code))
    if (habit) return habit.say
  }
  for (const [kind, text, say] of RULES) {
    const m = kind === e.kind && text.exec(e.text)
    if (m) {
      const said = say(m, e)
      const near = / Did you mean:? '(\w+)'\?$/.exec(e.text)?.[1]
      const known = near && !new RegExp(`\\b${near}\\b`).test(said.en)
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
  // Spaces at the start don't show, so they're dots when they're what's wrong.
  const code =
    e.kind === "IndentationError" ? "·".repeat(e.indent) + e.code : e.code
  return `${head ? `${head}: ` : ""}${said}${at && code ? `\n${code}` : ""}`
}
