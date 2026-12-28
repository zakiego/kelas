import type { Lang } from "@/i18n/lang"
import type { SqlError } from "./sql-engine"
import type { Rule } from "./sql-lint"
import { lexSql } from "./sql-tokens"

// What SQLite says, in one sentence a beginner can use. `pnpm check:sql --print` shows
// every sentence.

type Say = {
  // The three SQLite can't tell apart are told apart here.
  typo: (word: string, meant: string) => string
  order: (word: string, before: string) => string
  comma: (word: string) => string
  distinct: string
  deleteFrom: (table: string) => string
  insertInto: (table: string) => string
  lost: (word: string) => string
  short: string
  openText: string
  char: (c: string) => string
  noTable: (name: string, meant: string, all: string) => string
  noTables: (name: string) => string
  noColumn: (name: string, meant: string) => string
  // Every table in the query with its columns.
  columns: (all: string) => string
  textQuotes: (text: string) => string
  otherTable: (name: string, table: string) => string
  both: (name: string, one: string) => string
  aggregateWhere: (fn: string) => string
  aggregateIn: (fn: string) => string
  windowWhere: (fn: string) => string
  // A column that the inner query doesn't give.
  notPassed: (name: string) => string
  aliasSame: (name: string) => string
  withTwice: string
  notHere: (what: string) => string
  unique: (name: string) => string
  notNull: (name: string) => string
  check: (rule: string) => string
  foreign: string
  // Taking away a row that another table still points at.
  foreignStill: string
  foreignMismatch: string
  wrongType: (value: string, type: string, column: string) => string
  typeMismatch: string
  noType: (type: string, column: string) => string
  missingType: (column: string) => string
  exists: (name: string) => string
  noIndex: (name: string) => string
  noFunction: (name: string) => string
  arguments: (name: string) => string
  count: (values: string, columns: string) => string
  countIn: (table: string, columns: string, values: string) => string
  union: string
  havingAlone: string
  starAlone: string
  inTransaction: string
  noTransaction: string
  addNotNull: string
  other: (text: string) => string
  rules: Record<Rule, (...args: string[]) => string>
}

const kinds: Record<Lang, Record<string, string>> = {
  en: {
    TEXT: "text",
    INTEGER: "a whole number",
    REAL: "a number with a point",
    NUMERIC: "a number",
  },
  id: {
    TEXT: "teks",
    INTEGER: "angka bulat",
    REAL: "angka dengan titik",
    NUMERIC: "angka",
  },
}

export const says: Record<Lang, Say> = {
  en: {
    typo: (word, meant) =>
      `\`${word}\` isn't an SQL word. Did you mean ${meant}?`,
    order: (word, before) => `${word} has to come before ${before}`,
    comma: (word) => `There's a comma too many right before ${word}`,
    distinct:
      "DISTINCT goes right after SELECT, or right after a ( like in COUNT",
    deleteFrom: (table) => `DELETE needs FROM: DELETE FROM ${table}`,
    insertInto: (table) => `INSERT needs INTO: INSERT INTO ${table}`,
    lost: (word) =>
      `SQL can't follow it at \`${word}\`. Look at that word and what's right before it`,
    short: "It stops too early. Something is missing at the end",
    openText: "A piece of text is missing its closing quote",
    char: (c) => `SQL doesn't know the sign ${c}`,
    noTable: (name, meant, all) =>
      `There's no table called \`${name}\`. ${meant ? `Did you mean \`${meant}\`?` : `There is: ${all}`}`,
    noTables: (name) => `There's no table called \`${name}\` yet`,
    noColumn: (name, meant) =>
      `There's no column called \`${name}\`${meant ? `. Did you mean \`${meant}\`?` : ""}`,
    columns: (all) => `. There is: ${all}`,
    textQuotes: (text) =>
      `Text goes in single quotes: '${text}'. Without them, or in double quotes, SQL looks for a column with that name`,
    otherTable: (name, table) =>
      `\`${name}\` is a column of \`${table}\`, and this query doesn't read that table`,
    both: (name, one) =>
      `More than one table has a column \`${name}\`. Say which one you mean, like \`${one}.${name}\``,
    aggregateWhere: (fn) =>
      `WHERE looks at one row at a time, so there's nothing for ${fn} to add up yet`,
    aggregateIn: (fn) => `${fn} can't be used in this spot`,
    windowWhere: (fn) =>
      `${fn} is worked out with OVER, after WHERE and GROUP BY. Put this query in a WITH, and use ${fn} in the query around it`,
    notPassed: (name) =>
      `\`${name}\` is in the table, but the query inside doesn't give it. Add it to the SELECT in there`,
    aliasSame: (name) =>
      `\`${name}\` is a name you give in this SELECT, and the rest of it can't use that yet. Write out what it stands for, or make it in a WITH first`,
    withTwice:
      "There's one WITH, also for two queries. Put a comma between them, and leave the second WITH out",
    notHere: (what) =>
      `Some databases have ${what}, but SQLite doesn't. There's another way to say it`,
    unique: (name) =>
      `Refused: there's already a row with that ${name}, and it has to be unique`,
    notNull: (name) => `Refused: ${name} can't be left empty`,
    check: (rule) => `Refused: the row breaks the rule CHECK (${rule})`,
    foreign: "Refused: a foreign key would point at a row that isn't there",
    foreignStill:
      "Refused: a row in another table still points at this one with a foreign key",
    foreignMismatch:
      "A foreign key has to point at a primary key or a UNIQUE column",
    wrongType: (value, type, column) =>
      `Refused: ${column} holds ${type}, and this is ${value}`,
    typeMismatch:
      "Refused: a primary key that's INTEGER only takes whole numbers",
    noType: (type, column) =>
      `A STRICT table in SQLite doesn't have the type ${type} (${column}). It has INTEGER, REAL, TEXT and BLOB`,
    missingType: (column) => `${column} has no type yet`,
    exists: (name) => `There's already something called \`${name}\``,
    noIndex: (name) => `There's no index called \`${name}\``,
    noFunction: (name) => `There's no function called ${name}`,
    arguments: (name) =>
      `${name} got the wrong number of values between its brackets`,
    count: (values, columns) =>
      `You name ${columns} columns and give ${values} values. It has to be one for one`,
    countIn: (table, columns, values) =>
      `\`${table}\` has ${columns} columns and you give ${values} values. Name the columns you fill, or give all of them`,
    union: "Both queries around a UNION need the same number of columns",
    havingAlone:
      "HAVING looks at groups, and this query has none. For single rows there's WHERE",
    starAlone: "Say which table to read, with FROM",
    inTransaction: "There's already a transaction open. End it first",
    noTransaction: "There's no transaction open. It starts with BEGIN",
    addNotNull:
      "The rows that are already there would have nothing in the new column. A NOT NULL column needs a DEFAULT",
    other: (text) => `SQLite says: ${text}`,
    rules: {
      doubleEquals: () =>
        "SQL compares with one =. SQLite lets == pass, but most databases don't",
      joinWithoutOn: (name) =>
        `A JOIN needs ON to say which rows belong together${name ? `, right after \`${name}\`` : ""}`,
      aliasTooEarly: (name, clause) =>
        `\`${name}\` is a name from SELECT, and ${clause.toUpperCase()} runs before SELECT. Write out what it stands for. SQLite lets this pass, but Postgres doesn't`,
      notGrouped: (name, group) =>
        group
          ? `Every group is one row now, and as far as the database knows, \`${name}\` can have many values in it. Put it in GROUP BY too, or in something like MAX`
          : `All rows become one row here, and \`${name}\` has many values. Which one should it show? SQLite just picks one, and most databases refuse`,
      starGrouped: () =>
        "Every group is one row now, so * has more values than fit. Name the columns you want",
      isValue: (sign) =>
        `IS is only for NULL. To compare with a value, use ${sign}. SQLite lets this pass, but Postgres doesn't`,
      needsIs: () => "It's IS NOT NULL, with IS in front",
      nullText: () =>
        "'NULL' in quotes is a text of four letters. NULL without quotes is the sign for nothing, and you look for it with IS NULL or IS NOT NULL",
      notCondition: (what) =>
        `\`${what}\` on its own isn't a condition. After AND or OR comes a whole comparison again, with a column, a sign and a value`,
      bareDate: (date) =>
        `Without quotes ${date} is a sum: the year minus the month minus the day. Put it in single quotes: '${date}'`,
      total: () => "TOTAL only exists in SQLite. Use SUM",
      keyType: (column, type, target, other) =>
        `\`${column}\` is ${type} and points at \`${target}\`, which is ${other}. They need the same type. SQLite lets this pass, but Postgres doesn't`,
      anyType: (column) =>
        `The type ANY only exists in SQLite. Give \`${column}\` a real one, like TEXT or INTEGER`,
      manyMarks: (marks, values) =>
        `There are ${marks} ? in your query, and only ${values} to fill in`,
      quotedMark: () =>
        "With quotes around it, ? is just a text with a question mark in it. Leave the quotes out, and the value goes there",
    },
  },
  id: {
    typo: (word, meant) => `\`${word}\` bukan kata SQL. Maksudmu ${meant}?`,
    order: (word, before) => `${word} harus ditulis sebelum ${before}`,
    comma: (word) => `Ada koma yang kelebihan tepat sebelum ${word}`,
    distinct:
      "DISTINCT ditulis tepat setelah SELECT, atau tepat setelah ( seperti di COUNT",
    deleteFrom: (table) => `DELETE butuh FROM: DELETE FROM ${table}`,
    insertInto: (table) => `INSERT butuh INTO: INSERT INTO ${table}`,
    lost: (word) =>
      `SQL bingung di \`${word}\`. Cek kata itu dan apa yang ada tepat sebelumnya`,
    short: "Berhentinya terlalu cepat. Ada yang kurang di bagian akhir",
    openText: "Ada teks yang belum punya tanda kutip penutup",
    char: (c) => `SQL tidak kenal tanda ${c}`,
    noTable: (name, meant, all) =>
      `Tidak ada tabel bernama \`${name}\`. ${meant ? `Maksudmu \`${meant}\`?` : `Yang ada: ${all}`}`,
    noTables: (name) => `Belum ada tabel bernama \`${name}\``,
    noColumn: (name, meant) =>
      `Tidak ada kolom bernama \`${name}\`${meant ? `. Maksudmu \`${meant}\`?` : ""}`,
    columns: (all) => `. Yang ada: ${all}`,
    textQuotes: (text) =>
      `Teks ditulis di dalam kutip tunggal: '${text}'. Tanpa itu, atau dengan kutip ganda, SQL mencari kolom dengan nama itu`,
    otherTable: (name, table) =>
      `\`${name}\` itu kolom milik \`${table}\`, dan query ini tidak membaca tabel itu`,
    both: (name, one) =>
      `Kolom \`${name}\` ada di lebih dari satu tabel. Sebutkan yang mana, misalnya \`${one}.${name}\``,
    aggregateWhere: (fn) =>
      `WHERE melihat satu baris setiap kalinya, jadi belum ada yang bisa dihitung ${fn}`,
    aggregateIn: (fn) => `${fn} tidak bisa dipakai di tempat ini`,
    windowWhere: (fn) =>
      `${fn} dihitung dengan OVER, setelah WHERE dan GROUP BY. Masukkan query ini ke dalam WITH, lalu pakai ${fn} di query yang membungkusnya`,
    notPassed: (name) =>
      `\`${name}\` ada di tabelnya, tapi query di dalam tidak memberikannya. Tambahkan ke SELECT yang di dalam`,
    aliasSame: (name) =>
      `\`${name}\` itu nama yang kamu beri di SELECT ini, dan bagian lainnya belum bisa memakainya. Tulis lagi isi aslinya, atau buat dulu di dalam WITH`,
    withTwice:
      "WITH cukup satu, juga untuk dua query. Beri koma di antaranya, dan buang WITH yang kedua",
    notHere: (what) =>
      `Beberapa database punya ${what}, tapi SQLite tidak. Ada cara lain untuk menulisnya`,
    unique: (name) =>
      `Ditolak: sudah ada baris dengan ${name} itu, padahal harus unik`,
    notNull: (name) => `Ditolak: ${name} tidak boleh kosong`,
    check: (rule) => `Ditolak: barisnya melanggar aturan CHECK (${rule})`,
    foreign: "Ditolak: foreign key-nya jadi menunjuk ke baris yang tidak ada",
    foreignStill:
      "Ditolak: masih ada baris di tabel lain yang menunjuk ke baris ini lewat foreign key",
    foreignMismatch:
      "Foreign key harus menunjuk ke primary key atau kolom yang UNIQUE",
    wrongType: (value, type, column) =>
      `Ditolak: ${column} isinya ${type}, sedangkan ini ${value}`,
    typeMismatch: "Ditolak: primary key yang INTEGER cuma menerima angka bulat",
    noType: (type, column) =>
      `Tabel STRICT di SQLite tidak punya tipe ${type} (${column}). Yang ada INTEGER, REAL, TEXT dan BLOB`,
    missingType: (column) => `${column} belum punya tipe`,
    exists: (name) => `Sudah ada yang bernama \`${name}\``,
    noIndex: (name) => `Tidak ada index bernama \`${name}\``,
    noFunction: (name) => `Tidak ada fungsi bernama ${name}`,
    arguments: (name) => `Jumlah nilai di dalam kurung ${name} tidak pas`,
    count: (values, columns) =>
      `Kamu menyebut ${columns} kolom tapi memberi ${values} nilai. Harus satu banding satu`,
    countIn: (table, columns, values) =>
      `\`${table}\` punya ${columns} kolom dan kamu memberi ${values} nilai. Sebutkan kolom yang diisi, atau isi semuanya`,
    union:
      "Kedua query di kiri dan kanan UNION harus punya jumlah kolom yang sama",
    havingAlone:
      "HAVING melihat kelompok, dan query ini tidak punya kelompok. Untuk baris satu per satu ada WHERE",
    starAlone: "Sebutkan tabel mana yang dibaca, dengan FROM",
    inTransaction: "Masih ada transaksi yang terbuka. Akhiri dulu yang itu",
    noTransaction: "Tidak ada transaksi yang terbuka. Mulainya dengan BEGIN",
    addNotNull:
      "Baris yang sudah ada jadi tidak punya isi di kolom baru. Kolom NOT NULL butuh DEFAULT",
    other: (text) => `Kata SQLite: ${text}`,
    rules: {
      doubleEquals: () =>
        "SQL membandingkan dengan satu =. SQLite meloloskan ==, tapi kebanyakan database tidak",
      joinWithoutOn: (name) =>
        `JOIN butuh ON untuk bilang baris mana yang berpasangan${name ? `, tepat setelah \`${name}\`` : ""}`,
      aliasTooEarly: (name, clause) =>
        `\`${name}\` itu nama dari SELECT, dan ${clause.toUpperCase()} jalan sebelum SELECT. Tulis lagi isi aslinya. SQLite meloloskan ini, tapi Postgres tidak`,
      notGrouped: (name, group) =>
        group
          ? `Setiap kelompok sekarang jadi satu baris, dan setahu database, \`${name}\` bisa punya banyak nilai di dalamnya. Masukkan juga ke GROUP BY, atau ke fungsi seperti MAX`
          : `Semua baris di sini jadi satu baris, dan \`${name}\` punya banyak nilai. Mana yang harus ditampilkan? SQLite asal pilih satu, dan kebanyakan database menolak`,
      starGrouped: () =>
        "Setiap kelompok sekarang jadi satu baris, jadi isi * tidak muat. Sebutkan kolom yang kamu mau",
      isValue: (sign) =>
        `IS cuma untuk NULL. Untuk membandingkan dengan sebuah nilai, pakai ${sign}. SQLite meloloskan ini, tapi Postgres tidak`,
      needsIs: () => "Yang benar IS NOT NULL, dengan IS di depannya",
      nullText: () =>
        "'NULL' di dalam kutip itu teks empat huruf. NULL tanpa kutip adalah tanda kosong, dan cara mencarinya IS NULL atau IS NOT NULL",
      notCondition: (what) =>
        `\`${what}\` sendirian bukan syarat. Setelah AND atau OR tulis lagi perbandingan yang lengkap: kolom, tanda, dan nilainya`,
      bareDate: (date) =>
        `Tanpa kutip, ${date} jadi hitungan: tahun dikurangi bulan dikurangi hari. Tulis di dalam kutip tunggal: '${date}'`,
      total: () => "TOTAL cuma ada di SQLite. Pakai SUM",
      keyType: (column, type, target, other) =>
        `\`${column}\` itu ${type} dan menunjuk ke \`${target}\` yang tipenya ${other}. Tipenya harus sama. SQLite meloloskan ini, tapi Postgres tidak`,
      anyType: (column) =>
        `Tipe ANY cuma ada di SQLite. Beri \`${column}\` tipe sungguhan, misalnya TEXT atau INTEGER`,
      manyMarks: (marks, values) =>
        `Ada ${marks} ? di query-mu, padahal isinya cuma ${values}`,
      quotedMark: () =>
        "Kalau diberi kutip, ? cuma jadi teks berisi tanda tanya. Hapus kutipnya, dan nilainya masuk ke situ",
    },
  },
}

// The words a statement is made of, for a typo in one of them.
const WORDS =
  "SELECT FROM WHERE GROUP HAVING ORDER LIMIT OFFSET JOIN LEFT INNER OUTER INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE INDEX UNIQUE PRIMARY KEY REFERENCES FOREIGN DEFAULT CHECK ALTER DROP COLUMN RENAME ADD BEGIN COMMIT ROLLBACK EXPLAIN QUERY PLAN DISTINCT BETWEEN PARTITION OVER WITH UNION EXISTS CASE WHEN THEN ELSE END STRICT DESC".split(
    " "
  )
// Right as they are, so never a typo of something else.
const FINE =
  /^(?:and|or|not|in|is|null|as|on|by|asc|like|glob|all|any|of|to|do|if|no|cross|natural|using|with|count|sum|avg|min|max|total|round|coalesce|length|lower|upper|substr|integer|text|real|blob|date|true|false|returning|cascade|restrict|conflict|nothing|recursive|rank|row_number|lag|lead|over|filter|rows|end)$/i
const FIRST =
  /^(?:select|insert|update|delete|create|alter|drop|begin|commit|end|rollback|explain|with|values|pragma|savepoint|release|replace|analyze|vacuum|reindex|attach|detach)$/i
const CLAUSES = ["JOIN", "WHERE", "GROUP", "HAVING", "ORDER", "LIMIT"]

// How many letters to change, add, drop or swap.
function far(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array<number>(b.length).fill(0),
  ])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + same
      )
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  return d[a.length][b.length]
}

function closest(word: string, names: string[]) {
  const low = word.toLowerCase()
  const near = names
    .map((n) => ({ n, d: far(low, n.toLowerCase()) }))
    .sort((a, b) => a.d - b.d)
    .at(0)
  return near &&
    near.d > 0 &&
    near.d <= Math.max(1, Math.floor(word.length / 3))
    ? near.n
    : ""
}

function syntax(s: Say, near: string, src: string, schema: SqlError["schema"]) {
  const names = new Set(
    Object.entries(schema).flatMap(([n, t]) => [n, ...t.columns])
  )
  const toks = lexSql(src).filter((t) => t.t !== "com")
  if (toks.some((t) => t.t === "str" && t.open)) return s.openText
  const at = toks.findIndex((t) => t.v === near)
  const before = toks.slice(0, at < 0 ? 0 : at)
  const first = toks.at(0)
  if (first && near === first.v && !FIRST.test(near)) {
    const meant = closest(near, WORDS)
    return meant ? s.typo(near, meant) : s.lost(near)
  }
  const up = near.toUpperCase()
  const place = CLAUSES.indexOf(up)
  if (place >= 0) {
    const early = before.find(
      (t) => t.t === "word" && CLAUSES.indexOf(t.v.toUpperCase()) > place
    )
    if (early) {
      const long = (w: string) => (/^(?:GROUP|ORDER)$/.test(w) ? `${w} BY` : w)
      return s.order(long(up), long(early.v.toUpperCase()))
    }
  }
  const last = before.at(-1)
  const other =
    /\b(fetch\s+(?:first|next)|distinct\s+on|for\s+update|(?:=|<|>)\s*(?:all|any)\s*\()/i.exec(
      src
    )
  if (other)
    return s.notHere(
      other[1]
        .toUpperCase()
        .replace(/[=<>(]/g, "")
        .trim()
    )
  if (
    before.filter((t) => /^with$/i.test(t.v)).length + (up === "WITH" ? 1 : 0) >
    1
  )
    return s.withTwice
  if (up === "DISTINCT") return s.distinct
  if (/^delete$/i.test(last?.v ?? "") && before.length === 1)
    return s.deleteFrom(near)
  if (/^insert$/i.test(last?.v ?? "") && before.length === 1)
    return s.insertInto(near)
  if (last?.v === "," && /^[\p{L})]/u.test(near) && WORDS.includes(up))
    return s.comma(up)
  // `FORM books` reads as a new name for the column before it, so SQLite only stops
  // one word later.
  for (const t of [toks.at(at), last, before.at(-2)]) {
    if (t?.t !== "word" || WORDS.includes(t.v.toUpperCase())) continue
    // A name made up with AS is right too.
    if (toks.some((x, i) => x.v === t.v && /^as$/i.test(toks[i - 1]?.v ?? "")))
      continue
    if (FINE.test(t.v) || names.has(t.v.toLowerCase())) continue
    const meant = closest(t.v, WORDS)
    if (meant && t.v.length > 2) return s.typo(t.v, meant)
  }
  return s.lost(near)
}

export function explainSql(lang: Lang, error: SqlError): string {
  const s = says[lang]
  const { src, schema, lint, hidden } = error
  const text = (error.text ?? "").replace(
    /^error in table \S+ after add column: /,
    ""
  )
  if (lint) return s.rules[lint.rule](...lint.args)
  const tables = Object.keys(schema)
  const toks = lexSql(src).filter((t) => t.t !== "com")
  // Tables this statement names, and all of them when it names none.
  const used = tables.filter((n) =>
    toks.some((t) => t.v.toLowerCase().replace(/"/g, "") === n)
  )
  const kind = (k: string) => kinds[lang][k] ?? k
  const on = (re: RegExp, say: (...found: string[]) => string) => {
    const found = re.exec(text)
    return found ? say(...found.slice(1)) : undefined
  }
  return (
    on(/^near "([\s\S]*)": syntax error$/, (near) =>
      syntax(s, near, src, schema)
    ) ??
    on(/^incomplete input$/, () => s.short) ??
    on(/^unrecognized token: "([\s\S]*)"$/, (t) =>
      /^['"]/.test(t) ? s.openText : s.char(t)
    ) ??
    on(/^no such table: (?:main\.)?(.*)$/, (name) =>
      tables.length
        ? s.noTable(name, closest(name, tables), tables.join(", "))
        : s.noTables(name)
    ) ??
    on(/^no such column: "([^"]*)"/, (name) => s.textQuotes(name)) ??
    on(
      /^(?:no such column: |unknown column "|table \S+ has no column named )([^"]+)/,
      (full) => {
        const name = full.split(".").at(-1)!
        const from = used.length ? used : tables
        const columns = from.flatMap((n) => schema[n].columns)
        if (!hidden && full === name && columns.includes(name.toLowerCase()))
          return s.notPassed(name)
        if (
          !hidden &&
          toks.some(
            (t, i) => i > 0 && t.v === name && /^as$/i.test(toks[i - 1].v)
          )
        )
          return s.aliasSame(name)
        const meant = closest(name, columns)
        if (meant) return s.noColumn(name, meant)
        const other = tables.find(
          (n) =>
            !used.includes(n) && schema[n].columns.includes(name.toLowerCase())
        )
        if (other) return s.otherTable(name, other)
        // Right after a comparison it was probably meant as text.
        const at = toks.findIndex((t) => t.v === name)
        if (
          !hidden &&
          full === name &&
          /^(?:=|<>|!=|<|>|\()$/.test(toks.at(at - 1)?.v ?? "") &&
          at > 0 &&
          toks.at(at + 1)?.v !== "." &&
          !/^on$/i.test(toks.at(at - 3)?.v ?? "")
        )
          return s.textQuotes(name)
        const all =
          from.length === 1
            ? columns.join(", ")
            : from
                .map((n) => `${n} (${schema[n].columns.join(", ")})`)
                .join(", ")
        return s.noColumn(name, "") + (all ? s.columns(all) : "")
      }
    ) ??
    on(/^ambiguous column name: (.*)$/, (name) =>
      s.both(
        name,
        used.find((n) => schema[n].columns.includes(name.toLowerCase())) ??
          used.at(0) ??
          ""
      )
    ) ??
    on(/^misuse of (?:window function|aliased window function) (\w+)/, (fn) =>
      s.windowWhere(fn.toUpperCase())
    ) ??
    on(/^misuse of (?:aggregate|aliased aggregate):? (\w+)/, (fn) =>
      /\bwhere\b/i.test(src)
        ? s.aggregateWhere(fn.toUpperCase())
        : s.aggregateIn(fn.toUpperCase())
    ) ??
    on(/^UNIQUE constraint failed: (.*)$/, (names) =>
      s.unique(names.replace(/\w+\./g, ""))
    ) ??
    on(/^NOT NULL constraint failed: (.*)$/, s.notNull) ??
    on(/^CHECK constraint failed: (.*)$/, s.check) ??
    on(/^FOREIGN KEY constraint failed$/, () =>
      /^\s*(?:delete|drop)\b/i.test(src) ? s.foreignStill : s.foreign
    ) ??
    on(/^foreign key mismatch/, () => s.foreignMismatch) ??
    on(
      /^cannot store (\w+) value in (\w+) column (.*)$/,
      (value, type, column) =>
        s.wrongType(
          kind(value),
          kind(type === "INT" ? "INTEGER" : type),
          column
        )
    ) ??
    on(/^datatype mismatch$/, () => s.typeMismatch) ??
    on(/^unknown datatype for (\S+): "(.*)"$/, (column, type) =>
      s.noType(type, column)
    ) ??
    on(/^missing datatype for (\S+)$/, s.missingType) ??
    on(
      /^(?:there is already an? \w+ named|table|index|view) "?(\w+)"?(?: already exists)?$/,
      s.exists
    ) ??
    on(/^duplicate column name: (.*)$/, s.exists) ??
    on(/^no such index: (.*)$/, s.noIndex) ??
    on(/^no such function: (.*)$/, s.noFunction) ??
    on(/^wrong number of arguments to function (\w+)/, s.arguments) ??
    on(/^(\d+) values for (\d+) columns$/, s.count) ??
    on(
      /^table (\S+) has (\d+) columns but (\d+) values were supplied$/,
      s.countIn
    ) ??
    on(/^SELECTs to the left and right of/, () => s.union) ??
    on(/HAVING/, () => s.havingAlone) ??
    on(/^no tables specified$/, () => s.starAlone) ??
    on(
      /^cannot start a transaction within a transaction$/,
      () => s.inTransaction
    ) ??
    on(
      /^cannot (?:commit|rollback) - no transaction is active$/,
      () => s.noTransaction
    ) ??
    on(
      /^Cannot add a NOT NULL column with default value NULL$/i,
      () => s.addNotNull
    ) ??
    s.other(text)
  )
}
