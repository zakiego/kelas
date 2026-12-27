// Messages from the TypeScript compiler and the browser's JavaScript engine. They
// only come in English, so the ones a beginner runs into are put in Indonesian
// here. Anything else stays as it is, which is also what search engines know.

type Rule = [RegExp, string]

const apply = (rules: Rule[], text: string) => {
  for (const [match, out] of rules)
    if (match.test(text)) return text.replace(match, out)
  return undefined
}

// By TypeScript error code. The pattern picks the names out of the message.
const TYPES: Partial<Record<string, Rule>> = {
  1002: [/^.*$/, "Ada teks yang belum ditutup kutipnya"],
  1003: [/^.*$/, "Di sini harusnya ada nama"],
  1005: [/^'(.+)' expected\.$/, "Di sini harusnya ada $1"],
  1109: [/^.*$/, "Di sini harusnya ada nilai atau ekspresi"],
  1110: [/^.*$/, "Di sini harusnya ada type"],
  1128: [/^.*$/, "Bagian ini tidak bisa dibaca. Cek tanda kurung di atasnya"],
  1155: [/^.*$/, "const harus langsung diberi nilai"],
  1160: [/^.*$/, "Template string belum ditutup backtick-nya"],
  1434: [/^.*$/, "Kata ini tidak dikenali. Cek ejaan dan urutannya"],
  2200: [
    /^The types of '(.+)' are incompatible between these types\.$/,
    "Type $1 di keduanya berbeda",
  ],
  2300: [/^Duplicate identifier '(.+)'\.$/, "$1 ditulis dua kali"],
  2304: [/^Cannot find name '(.+)'\.$/, "$1 tidak ditemukan"],
  2307: [/^Cannot find module '(.+?)'.*$/, "Modul $1 tidak ditemukan"],
  2314: [/^.*'(.+?)'.*$/, "$1 butuh type di dalam < >"],
  2315: [
    /^Type '(.+)' is not generic\.$/,
    "$1 tidak punya < >, jadi tidak bisa diisi type",
  ],
  2322: [
    /^Type '(.+)' is not assignable to type '(.+)'\.$/,
    "Type $1 tidak cocok dengan type $2",
  ],
  2326: [
    /^Types of property '(.+)' are incompatible\.$/,
    "Type $1 di keduanya berbeda",
  ],
  2339: [
    /^Property '(.+)' does not exist on type '(.+)'\.$/,
    "$1 tidak ada di type $2",
  ],
  2344: [
    /^Type '(.+)' does not satisfy the constraint '(.+)'\.$/,
    "$1 tidak memenuhi syarat $2",
  ],
  2345: [
    /^Argument of type '(.+)' is not assignable to parameter of type '(.+)'\.$/,
    "Nilai bertipe $1 tidak cocok untuk parameter bertipe $2",
  ],
  2353: [
    /^.*'(.+?)' does not exist in type '(.+)'\.$/,
    "$1 tidak ada di type $2",
  ],
  2355: [
    /^.*$/,
    "Function ini berjanji mengembalikan nilai, tapi belum ada return",
  ],
  2361: [/^.*$/, "Sisi kanan operator ini tidak cocok"],
  2362: [/^.*$/, "Sisi kiri hitungan ini harus angka"],
  2363: [/^.*$/, "Sisi kanan hitungan ini harus angka"],
  2365: [
    /^Operator '(.+)' cannot be applied to types '(.+)' and '(.+)'\.$/,
    "$1 tidak bisa dipakai untuk $2 dan $3",
  ],
  2366: [/^.*$/, "Ada jalan di function ini yang belum punya return"],
  2367: [
    /^.*types '(.+)' and '(.+)' have no overlap\.$/,
    "Perbandingan ini tidak akan pernah cocok: $1 dan $2 berbeda",
  ],
  2391: [/^.*$/, "Isi function ini belum ada"],
  2448: [
    /^Block-scoped variable '(.+)' used before its declaration\.$/,
    "$1 dipakai sebelum dibuat",
  ],
  2451: [
    /^Cannot redeclare block-scoped variable '(.+)'\.$/,
    "$1 sudah dibuat sebelumnya",
  ],
  2454: [
    /^Variable '(.+)' is used before being assigned\.$/,
    "$1 dipakai sebelum diberi nilai",
  ],
  2532: [/^.*$/, "Nilai ini bisa saja undefined"],
  2551: [
    /^Property '(.+)' does not exist on type '.+'\. Did you mean '(.+)'\?$/,
    "$1 tidak ada. Maksudmu $2?",
  ],
  2552: [
    /^Cannot find name '(.+)'\. Did you mean '(.+)'\?$/,
    "$1 tidak ditemukan. Maksudmu $2?",
  ],
  2554: [
    /^Expected (.+) arguments?, but got (\d+)\.$/,
    "Harusnya diberi $1 nilai, tapi kamu memberi $2",
  ],
  2561: [
    /^.*'(.+?)' does not exist in type '(.+)'\. Did you mean to write '(.+)'\?$/,
    "$1 tidak ada di type $2. Maksudmu $3?",
  ],
  2588: [
    /^Cannot assign to '(.+)' because it is a constant\.$/,
    "$1 dibuat dengan const, jadi tidak bisa diganti",
  ],
  2693: [
    /^'(.+)' only refers to a type.*$/,
    "$1 itu type, tapi di sini dipakai sebagai nilai",
  ],
  2739: [
    /^Type '.+' is missing the following properties from type '(.+)': (.+)$/,
    "Yang belum ada, padahal $1 membutuhkannya: $2",
  ],
  2741: [
    /^Property '(.+)' is missing in type '.+' but required in type '(.+)'\.$/,
    "$1 belum ada, padahal $2 membutuhkannya",
  ],
  7006: [
    /^Parameter '(.+)' implicitly has an 'any' type\.$/,
    "Parameter $1 belum punya type",
  ],
  7053: [
    /^.*expression of type '(.+?)' can't be used to index type '(.+)'\.$/,
    "$1 tidak bisa dipakai untuk mengambil isi $2",
  ],
  18046: [
    /^'(.+)' is of type 'unknown'\.$/,
    "$1 masih unknown. Cek dulu isinya",
  ],
  18047: [/^'(.+)' is possibly 'null'\.$/, "$1 bisa saja null"],
  18048: [/^'(.+)' is possibly 'undefined'\.$/, "$1 bisa saja undefined"],
}

// A message can have more lines, each with a code of its own and further to the right.
export function explainType(codes: string, text: string) {
  const each = codes.split(",")
  return text
    .split("\n")
    .map((line, i) => {
      const rule = TYPES[each[i]]
      const said = line.trimStart()
      const deep = line.slice(0, line.length - said.length)
      return deep + ((rule && apply([rule], said)) ?? said)
    })
    .join("\n")
}

// Chrome, Safari and Firefox word the same error differently.
const ENGINE: Rule[] = [
  [/^(?:Can't find variable: )(\S+)$/, "$1 belum dibuat"],
  [/^(\S+) is not defined$/, "$1 belum dibuat"],
  [
    /^(?:Assignment to constant variable\.|Attempted to assign to readonly property\.|invalid assignment to const .*)$/,
    "Variabel const tidak bisa diganti isinya",
  ],
  [
    /^(?:Cannot access '(\S+)' before initialization|can't access lexical declaration '(\S+)' before initialization)$/,
    "$1$2 dipakai sebelum dibuat",
  ],
  [
    /^Cannot access uninitialized variable\.$/,
    "Variabel dipakai sebelum dibuat",
  ],
  [
    /^(?:Identifier|Can't create duplicate variable:|redeclaration of \w+) '?(\w+)'?(?: has already been declared)?$/,
    "$1 sudah dibuat sebelumnya",
  ],
  [
    /^(?:Missing initializer in (?:const|destructuring) declaration|missing = in (?:const|destructuring) declaration)$/,
    "const harus langsung diberi nilai",
  ],
  [
    /^(?:Cannot read properties of (undefined|null)|(undefined|null) is not an object).*$/,
    "Nilainya $1$2, jadi tidak ada isinya yang bisa diambil",
  ],
  [/^(\S+) is not a function(?:\..*)?$/, "$1 bukan function"],
  [
    /^(?:Cannot destructure property '\S+' .*|Right side of assignment cannot be destructured)$/,
    "Tidak ada object yang bisa dibongkar di sini",
  ],
  [
    /^(?:Cannot assign to read only property '(.+?)' of .*|"(.+?)" is read-only)$/,
    "$1$2 tidak bisa diganti",
  ],
  [
    /^(\S+) is not a function or its return value is not iterable$/,
    "$1 tidak mengembalikan daftar. Cek return-nya",
  ],
  [/^(\S+) is not iterable.*$/, "$1 tidak bisa di-loop atau disebar"],
  [
    /^(?:.* is not valid JSON|.* in JSON at position .*|Unexpected end of JSON input|JSON Parse error: .*|JSON\.parse: .*)$/,
    "Teks ini bukan JSON yang utuh",
  ],
  [
    /^missing \) after argument list$/,
    "Kurung tutup ) belum ada di akhir pemanggilan function",
  ],
  [
    /^(?:Unexpected end of (?:input|script)|expected expression, got end of script)$/,
    "Kodenya belum selesai. Cek kurung yang belum ditutup",
  ],
  [
    /^(?:Invalid or unexpected token|Unexpected EOF|"" string literal contains an unescaped line break)$/,
    "Ada tanda yang tidak dikenali. Cek kutipnya sudah ditutup belum",
  ],
  [
    /^Unexpected (?:token|identifier|string|number) '(.+)'$/,
    "$1 tidak cocok di sini",
  ],
  [
    /^Unexpected (?:string|number|identifier)$/,
    "Ada bagian yang tidak cocok di sini",
  ],
  [
    /^Invalid shorthand property initializer$/,
    "Di dalam object, antara nama dan nilainya pakai titik dua",
  ],
  [/^Illegal return statement$/, "return cuma bisa dipakai di dalam function"],
  // Sucrase, which strips the types before the code runs.
  [
    /^Error transforming \S+ .*expected "(.+)" \((\d+):\d+\)$/,
    "Baris $2: di sini harusnya ada $1",
  ],
  [
    /^(?:Error transforming \S+ )?.*[Uu]nexpected token.* \((\d+):\d+\)$/,
    "Baris $1: ada yang tidak cocok di sini",
  ],
  [
    /^(?:Error transforming \S+ )?Unexpectedly reached the end of input.*$/,
    "Kodenya belum selesai. Cek kurung atau tag yang belum ditutup",
  ],
  [
    /^(?:Error transforming \S+ )?Unterminated .* \((\d+):\d+\)$/,
    "Baris $1: ada yang belum ditutup",
  ],
  [
    /^(?:.*'atob'.*|Invalid character|(?:The s|S)tring contains (?:an )?invalid characters?\.?)$/,
    "atob cuma bisa membaca teks base64. Pastikan bagian yang kamu ambil benar",
  ],
  [
    /^Maximum call stack size exceeded$/,
    "Function-nya memanggil dirinya sendiri tanpa henti",
  ],
]

export const explainError = (text: string) => apply(ENGINE, text) ?? text
