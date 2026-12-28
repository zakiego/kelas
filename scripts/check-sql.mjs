// Checks the SQL runner: what SQLite gives, what Kelas refuses on top, the error
// sentences in both languages, Format and the suggestions.
// Run it with `pnpm check:sql` after changing one of them or updating SQLite. `--print`
// shows every sentence.
import { load, loadSql, vite } from "./app.mjs"

const problems = []
const print = process.argv.includes("--print")
const kit = await loadSql()
const { runSql } = await load("/src/lib/sql-runner.ts")
const { writeTable, compareTables, readTable } = await load(
  "/src/lib/sql-table.ts"
)
const { gradeWrite, noteText } = await load("/src/lib/grade-write.ts")
const { faultText } = await load("/src/lib/fault.ts")
const { en } = await load("/src/i18n/en.ts")
const { ui: id } = await load("/src/i18n/id/ui.ts")

const setup = `
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE, city TEXT) STRICT;
CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, price INTEGER CHECK (price > 0), stock INTEGER NOT NULL DEFAULT 0) STRICT;
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers (id), book_id INTEGER NOT NULL REFERENCES books (id), day TEXT NOT NULL) STRICT;
INSERT INTO customers VALUES (1, 'Ana', 'ana@kelas.example', 'Bandung'), (2, 'Budi', NULL, 'Medan'), (3, 'Citra', 'citra@kelas.example', 'Bandung');
INSERT INTO books VALUES (1, 'Dune', 12, 3), (2, 'Emma', 8, 0), (3, 'Ulysses', NULL, 1);
INSERT INTO orders VALUES (1, 1, 1, '2026-03-01'), (2, 1, 2, '2026-03-02'), (3, 3, 1, '2026-03-02');
`
const run = (src, more = {}) => runSql({ setup, src, ...more })
const same = (what, got, want) => {
  if (got !== want)
    problems.push(
      `${what}\n  gives ${JSON.stringify(got)}\n  not   ${JSON.stringify(want)}`
    )
}

// --- What comes back ---

const ROWS = [
  [
    "SELECT title, price FROM books WHERE price > 10",
    "title | price\nDune | 12",
  ],
  ["SELECT title FROM books WHERE price = NULL", "title"],
  ["SELECT title FROM books WHERE price IS NULL", "title\nUlysses"],
  [
    "SELECT AVG(price) AS a, 7 / 2 AS b, 0.1 + 0.2 AS c, 7 / 2.0 AS d FROM books",
    "a | b | c | d\n10.0 | 3 | 0.3 | 3.5",
  ],
  ["SELECT 1; SELECT 2 AS two;", "two\n2"],
  ["-- a note\nSELECT 'it''s' AS s", "s\nit's"],
  [
    "SELECT city, COUNT(*) FROM customers GROUP BY city",
    "city | COUNT(*)\nBandung | 2\nMedan | 1",
  ],
  [
    "EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1",
    "plan\nSCAN orders",
  ],
  [
    "CREATE INDEX i ON orders (customer_id); EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1",
    "plan\nSEARCH orders USING INDEX i (customer_id=?)",
  ],
  // Kelas looks at these closely, and they're fine everywhere.
  [
    "SELECT c.name, COUNT(*) AS n FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.id ORDER BY n DESC",
    "name | n\nAna | 2\nCitra | 1",
  ],
  [
    "SELECT c.name, COUNT(o.id) FROM customers AS c LEFT JOIN orders AS o ON o.customer_id = c.id GROUP BY c.id, c.name HAVING COUNT(o.id) = 0",
    "name | COUNT(o.id)\nBudi | 0",
  ],
  [
    "SELECT substr(day, 1, 7) AS month, COUNT(*) FROM orders GROUP BY month",
    "month | COUNT(*)\n2026-03 | 3",
  ],
  [
    "SELECT substr(day, 1, 7), COUNT(*) FROM orders GROUP BY substr(day, 1, 7)",
    "substr(day, 1, 7) | COUNT(*)\n2026-03 | 3",
  ],
  [
    "SELECT city, COUNT(*) FROM customers GROUP BY 1",
    "city | COUNT(*)\nBandung | 2\nMedan | 1",
  ],
  ["SELECT MAX(price) FROM books", "MAX(price)\n12"],
  [
    "SELECT title FROM books WHERE price = (SELECT MAX(price) FROM books)",
    "title\nDune",
  ],
  [
    "SELECT title, price, MAX(price) OVER () AS top FROM books WHERE price IS NOT NULL",
    "title | price | top\nDune | 12 | 12\nEmma | 8 | 12",
  ],
  [
    "SELECT city, SUM(COUNT(*)) OVER () AS everyone FROM customers GROUP BY city",
    "city | everyone\nBandung | 3\nMedan | 3",
  ],
  [
    "WITH big AS (SELECT city, COUNT(*) AS n FROM customers GROUP BY city) SELECT city FROM big WHERE n > 1",
    "city\nBandung",
  ],
  [
    "SELECT name FROM customers WHERE NOT EXISTS (SELECT 1 FROM orders WHERE orders.customer_id = customers.id)",
    "name\nBudi",
  ],
  [
    "SELECT name FROM customers CROSS JOIN (SELECT 1 AS one) WHERE city = 'Medan'",
    "name\nBudi",
  ],
  [
    "SELECT customers.name, books.title FROM orders JOIN customers ON customers.id = orders.customer_id JOIN books ON books.id = orders.book_id WHERE orders.id = 1",
    "name | title\nAna | Dune",
  ],
  [
    "SELECT CASE WHEN price > 10 THEN 'much' ELSE 'little' END AS size, COUNT(*) FROM books GROUP BY CASE WHEN price > 10 THEN 'much' ELSE 'little' END",
    "size | COUNT(*)\nlittle | 2\nmuch | 1",
  ],
  // Found by a reviewer: all of this is fine in Postgres too.
  [
    "SELECT city, COUNT(*) FROM customers GROUP BY (customers.city)",
    "city | COUNT(*)\nBandung | 2\nMedan | 1",
  ],
  [
    "SELECT price * 2 AS p, COUNT(*) FROM books WHERE price > 0 GROUP BY (price * 2)",
    "p | COUNT(*)\n16 | 1\n24 | 1",
  ],
  [
    "SELECT CASE WHEN price > 10 THEN 'a' ELSE 'b' END kind, COUNT(*) FROM books GROUP BY kind",
    "kind | COUNT(*)\na | 1\nb | 2",
  ],
  [
    "SELECT COALESCE(city, 'none') AS c, COUNT(*) FROM customers GROUP BY COALESCE(city, 'none') HAVING COALESCE(city, 'none') <> 'Medan'",
    "c | COUNT(*)\nBandung | 2",
  ],
  [
    "SELECT substr(day, 1, 7) || '-01' AS m, COUNT(*) FROM orders GROUP BY substr(day, 1, 7) ORDER BY substr(day, 1, 7) DESC NULLS LAST",
    "m | COUNT(*)\n2026-03-01 | 3",
  ],
  [
    "SELECT city, COUNT(*) FROM customers GROUP BY city UNION ALL SELECT 'all', COUNT(*) FROM customers ORDER BY city",
    "city | COUNT(*)\nBandung | 2\nMedan | 1\nall | 3",
  ],
  ["SELECT 'all' title, SUM(price) FROM books", "title | SUM(price)\nall | 20"],
  [
    "SELECT name, (WITH x AS (SELECT id FROM orders) SELECT MAX(id) FROM x) AS top FROM customers WHERE id = 1",
    "name | top\nAna | 3",
  ],
  [
    "SELECT * FROM books WHERE price > 10 GROUP BY id",
    "id | title | price | stock\n1 | Dune | 12 | 3",
  ],
  [
    "SELECT customers.* FROM customers JOIN orders ON orders.customer_id = customers.id GROUP BY customers.id",
    "id | name | email | city\n1 | Ana | ana@kelas.example | Bandung\n3 | Citra | citra@kelas.example | Bandung",
  ],
  ["SELECT SUM(price) FROM books HAVING SUM(price) > 10", "SUM(price)\n20"],
  [
    "SELECT title FROM books WHERE price BETWEEN 5 AND 10 AND NOT (stock = 1 OR stock = 2)",
    "title\nEmma",
  ],
  [
    "SELECT title FROM books WHERE (price > 10 OR stock = 0) AND title LIKE 'E%'",
    "title\nEmma",
  ],
  [
    "SELECT name FROM customers WHERE EXISTS (SELECT 1 FROM orders WHERE customer_id = customers.id) AND city IS NOT NULL",
    "name\nAna\nCitra",
  ],
  [
    "SELECT title FROM books WHERE price IS NOT NULL AND id IN (1, 3)",
    "title\nDune",
  ],
  [
    "SELECT title FROM books WHERE CASE WHEN stock = 0 THEN 0 ELSE 1 END = 1 AND price = 12",
    "title\nDune",
  ],
  ["SELECT price * 2 AS price FROM books WHERE price = 8", "price\n16"],
]
for (const [src, want] of ROWS) {
  const { table, error } = await run(src)
  same(
    src,
    error
      ? faultText(en, error)
      : writeTable(table ?? { columns: [], rows: [] }),
    want
  )
}

const AFTER = [
  [
    "UPDATE books SET price = 9 WHERE id = 2",
    "SELECT price FROM books WHERE id = 2",
    "price\n9",
  ],
  [
    "BEGIN; UPDATE books SET price = 9",
    "SELECT price FROM books WHERE id = 2",
    "price\n8",
  ],
  [
    "",
    "-- An order for nobody\nINSERT INTO orders VALUES (9, 99, 1, '2026-01-01');\n-- One for Budi\nINSERT INTO orders VALUES (9, 2, 1, '2026-01-01');\n-- How many\nSELECT COUNT(*) FROM orders;\n-- A book nobody has\nDELETE FROM books WHERE id = 77",
    "what | result\nAn order for nobody | refused\nOne for Budi | done\nHow many | 4\nA book nobody has | nothing changed",
  ],
]
for (const [src, sim, want] of AFTER) {
  const { table, error } = await run(src || "SELECT 1", { sim })
  same(
    `${src} then ${sim}`,
    error ? faultText(en, error) : writeTable(table),
    want
  )
}
if (
  !(await run("BEGIN; UPDATE books SET price = 9", { sim: "SELECT 1" }))
    .unfinished
)
  problems.push("an open transaction isn't noticed")

// --- Values for ? ---

const trick = "x' OR 1 = 1 --"
for (const [src, values, want] of [
  ["SELECT title FROM books WHERE title = ?", ["Emma"], "title\nEmma"],
  ["SELECT title FROM books WHERE title = ?", [trick], "title"],
  [
    "SELECT title FROM books WHERE price > ? AND stock > ?",
    [9, 2],
    "title\nDune",
  ],
]) {
  const { table, error } = await run(src, { values })
  same(
    `${src} with ${values}`,
    error ? faultText(en, error) : writeTable(table),
    want
  )
}

// --- One transaction, or more ---

const TWO =
  "UPDATE books SET stock = 1 WHERE id = 1; UPDATE books SET stock = 1 WHERE id = 2"
for (const [src, goes] of [
  [TWO, 2],
  [`BEGIN; ${TWO}; COMMIT`, 1],
  [`START TRANSACTION; ${TWO}; COMMIT WORK;`, 1],
  [`BEGIN; ${TWO.replace(";", "; COMMIT; BEGIN;")}; COMMIT`, 2],
  [`BEGIN; COMMIT; ${TWO}; BEGIN; COMMIT`, 2],
  [`BEGIN; ${TWO}; ROLLBACK; UPDATE books SET stock = 7`, 1],
  ["UPDATE books SET stock = CASE id WHEN 1 THEN 1 ELSE 2 END", 1],
  ["SELECT 1", 0],
]) {
  const res = await run(src)
  same(`goes of ${src}`, res.error ? faultText(en, res.error) : res.goes, goes)
}

// --- What it says about a mistake ---

const BROKEN = [
  "SELCT title FROM books",
  "SELECT title FORM books",
  "SELECT title, FROM books",
  "SELECT title FROM books ORDER BY title WHERE price > 5",
  "SELECT title FROM books LIMIT 2 ORDER BY title",
  "SELECT title FROM books WHERE",
  "SELECT title FROM books WHERE title = 'Dune",
  "SELECT title FROM books WHERE title = Dune",
  'SELECT title FROM books WHERE title = "Dune"',
  "SELECT titel FROM books",
  "SELECT author FROM books",
  "SELECT email FROM books",
  "SELECT title FROM book",
  "SELECT title FROM shelves",
  "SELECT name FROM customers JOIN orders ON customers.id = orders.customer_id WHERE id = 1",
  "SELECT id FROM customers JOIN orders ON customers.id = orders.customer_id",
  "SELECT city FROM customers WHERE COUNT(*) > 1 GROUP BY city",
  "SELECT title FROM books WHERE RANK() OVER (ORDER BY price) = 1",
  "INSERT INTO customers VALUES (4, 'Dewi', 'ana@kelas.example', 'Medan')",
  "INSERT INTO customers (id, city) VALUES (4, 'Medan')",
  "INSERT INTO books VALUES (4, 'It', -5, 0)",
  "INSERT INTO books VALUES (4, 'It', 'five', 0)",
  "INSERT INTO books VALUES ('x', 'It', 5, 0)",
  "INSERT INTO books VALUES (4, 'It', 5)",
  "INSERT INTO books (id, title) VALUES (4, 'It', 5)",
  "INSERT INTO orders VALUES (4, 99, 1, '2026-01-01')",
  "DELETE FROM customers WHERE id = 1",
  "CREATE TABLE books (id INTEGER)",
  "CREATE TABLE shelves (id INTEGER, name VARCHAR(20)) STRICT",
  "CREATE TABLE shelves (id INTEGER, name) STRICT",
  "ALTER TABLE books ADD COLUMN pages INTEGER NOT NULL",
  "SELECT LENGHT(title) FROM books",
  "SELECT ROUND() FROM books",
  "SELECT title FROM books UNION SELECT id, name FROM customers",
  "SELECT *",
  "COMMIT",
  "BEGIN; BEGIN",
  "SELECT title FROM books WHERE price # 5",
  "SELECT title FROM books WHERE price <= 12 AND > 0",
  "SELECT COUNT(*) AS orders SUM(price) AS money FROM books",
  "DELETE orders WHERE id = 1",
  "INSERT books VALUES (4, 'It', 5, 1)",
  "SELECT id, DISTINCT title FROM books",
  "SELECT name FROM orders WHERE total > 5 JOIN customers ON customers.id = orders.customer_id",
  "SELECT title FROM books HAVING price > 5",
  "SELECT title FROM books ORDER BY id FETCH FIRST 2 ROWS ONLY",
  "SELECT DISTINCT ON (city) city, name FROM customers",
  "SELECT id FROM books WHERE id = 1 FOR UPDATE",
  "WITH a AS (SELECT id FROM books), WITH b AS (SELECT id FROM a) SELECT id FROM b",
  "WITH a AS (SELECT id FROM books) SELECT title FROM a",
  "SELECT city, COUNT(*) AS n, RANK() OVER (ORDER BY n) FROM customers GROUP BY city",
  "ALTER TABLE books ADD COLUMN bought DATE",
  // SQLite would run the rest.
  "SELECT title FROM books WHERE price == 8",
  "SELECT name FROM customers WHERE city IS NOT 'Bandung'",
  "SELECT name FROM customers WHERE city NOT NULL",
  "SELECT name FROM customers WHERE city <> 'NULL'",
  "SELECT name FROM customers WHERE city",
  "SELECT name FROM customers WHERE city = 'Bandung' OR 'Medan'",
  "SELECT id FROM orders WHERE day < 2026-03-08",
  "DELETE FROM orders WHERE day < 2026-03-08",
  "SELECT TOTAL(price) FROM books",
  "CREATE TABLE gifts (id INTEGER PRIMARY KEY, book_id TEXT REFERENCES books (id)) STRICT",
  "ALTER TABLE books ADD COLUMN bought ANY",
  "SELECT city, COUNT(*) FROM customers GROUP BY city IS NULL",
  "SELECT id, title, COUNT(*) FILTER (WHERE price > 10) FROM books",
  "SELECT name FROM customers JOIN orders",
  "SELECT price * 2 AS twice FROM books WHERE twice > 20",
  "SELECT city, COUNT(*) AS n FROM customers GROUP BY city HAVING n > 1",
  "SELECT name, city, COUNT(*) FROM customers GROUP BY city",
  "SELECT customers.name, COUNT(*) FROM customers JOIN orders ON customers.id = orders.customer_id GROUP BY customers.city",
  "SELECT title, MAX(price) FROM books",
  "SELECT * FROM customers GROUP BY city",
  "SELECT city, COUNT(*) FROM customers GROUP BY city ORDER BY name",
]
for (const src of BROKEN) {
  const { error } = await run(src)
  if (!error) {
    problems.push(`${src}\n  should be refused`)
    continue
  }
  const said = [faultText(en, error), faultText(id, error)]
  if (print) console.log(`${src}\n  ${said.join("\n  ")}`)
  if (said[0] === said[1])
    problems.push(`${src}\n  has the same words in both languages: ${said[0]}`)
  if (/SQLite (?:says|: )/.test(said[0]))
    problems.push(`${src}\n  has no sentence of ours: ${said[0]}`)
  for (const s of said) {
    if (/undefined|null|\n|[\u2013\u2014]/.test(s))
      problems.push(`${src}\n  reads badly: ${s}`)
    if (s.split("`").length % 2 === 0)
      problems.push(`${src}\n  has odd backticks: ${s}`)
  }
}

// A table that can't work says why, and not only that every row is refused.
const lost = await run(
  "CREATE TABLE gifts (id INTEGER PRIMARY KEY, book_id INTEGER REFERENCES book (id)) STRICT",
  { sim: "-- A gift\nINSERT INTO gifts VALUES (1, 1)" }
)
same(
  "a foreign key to nowhere",
  lost.error && faultText(en, lost.error),
  "There's no table called `book`. Did you mean `books`?"
)
const quoted = await run("SELECT title FROM books WHERE title = '?'", {
  values: ["Emma"],
})
const marks = await run("SELECT title FROM books WHERE id = ? OR id = ?", {
  values: [1],
})
if (marks.error?.sql?.lint?.rule !== "manyMarks")
  problems.push("a ? too many isn't noticed")
for (const [src, changed] of [
  ["UPDATE books SET stock = stock - 1 WHERE id = 2 AND stock > 0", 0],
  ["UPDATE books SET stock = MAX(stock - 1, 0) WHERE id = 2", 1],
  ["DELETE FROM orders WHERE customer_id = 1", 2],
])
  same(`rows changed by ${src}`, (await run(src)).changed, changed)
if (quoted.error?.sql?.lint?.rule !== "quotedMark")
  problems.push("'?' isn't noticed")

// --- Too much work ---

const started = performance.now()
const endless = await run(
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n) SELECT COUNT(*) FROM n"
)
if (endless.error?.key !== "sqlStopped")
  problems.push("a query that never ends isn't stopped")
if (performance.now() - started > 2600)
  problems.push("a query that never ends is stopped too late")

const many = `;INSERT INTO orders (customer_id, book_id, day) WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 10000) SELECT i % 3 + 1, i % 2 + 1, '2026-04-' || (i % 20 + 10) FROM n`
const count = async (src) =>
  (await runSql({ setup: setup + many, src, count: true })).steps
const slow = await count(
  "SELECT * FROM orders WHERE id = 5000 + 0 AND +id = 5000"
)
const [scan, search] = [
  await count(
    "SELECT day FROM orders WHERE day = '2026-04-10' AND book_id = 1"
  ),
  await count(
    "CREATE INDEX i ON orders (day, book_id); SELECT day FROM orders WHERE day = '2026-04-10' AND book_id = 1"
  ),
]
if (!(scan > search * 3))
  problems.push(`an index doesn't save steps: ${scan} and ${search}`)
if (!(slow < 100)) problems.push(`finding one id takes ${slow} steps`)
if (print) console.log({ scan, search, slow })

// --- Grading ---

const step = (more) => ({
  kind: "write",
  title: "",
  prompt: "",
  lang: "sql",
  db: setup,
  hints: ["", "", ""],
  ...more,
})
const cheap = step({
  solution: "SELECT title, price FROM books WHERE price < 10",
  expected: "title | price\nEmma | 8",
  cases: [
    {
      when: "a cheap book arrives",
      add: "INSERT INTO books VALUES (4, 'It', 5, 1)",
      expected: "title | price\nEmma | 8\nIt | 5",
    },
  ],
})
const best = step({
  solution:
    "SELECT title FROM books WHERE price IS NOT NULL ORDER BY price DESC",
  expected: "title\nDune\nEmma",
  ordered: true,
})
const GRADES = [
  [cheap, "SELECT title, price FROM books WHERE price < 10", "right"],
  [cheap, "select price, title from books where 10 > price;", "right"],
  [
    cheap,
    "SELECT title AS book, price AS cost FROM books WHERE price <= 9 ORDER BY id DESC",
    "right",
  ],
  [
    cheap,
    "SELECT title, price * 1.0 AS price FROM books WHERE price < 10",
    "right",
  ],
  [cheap, "SELECT 'Emma' AS title, 8 AS price", "wrong", "case"],
  [cheap, "SELECT title, price FROM books WHERE id = 2", "wrong", "case"],
  [cheap, "SELECT title FROM books WHERE price < 10", "wrong", "columns"],
  [cheap, "SELECT title, price FROM books", "wrong"],
  [cheap, "UPDATE books SET price = 1", "wrong"],
  [cheap, "", "wrong"],
  [
    best,
    "SELECT title FROM books WHERE price > 0 ORDER BY price DESC",
    "right",
  ],
  [
    best,
    "SELECT title FROM books WHERE price > 0 ORDER BY price",
    "wrong",
    "rowOrder",
  ],
]
for (const [block, src, status, note] of GRADES) {
  const got = await gradeWrite(block, src)
  same(
    `grading ${src || "nothing"}`,
    `${got.status} ${got.notes[0]?.kind}`,
    `${status} ${note}`
  )
  for (const n of got.notes)
    if (print) console.log(noteText(en, block, n), "\n", noteText(id, block, n))
}
same(
  "1 and 1.0",
  compareTables(readTable("n\n1"), readTable("n\n1.0")),
  undefined
)
same(
  "NULL and 0",
  compareTables(readTable("n\nNULL"), readTable("n\n0")),
  "rows"
)

// --- Format ---

const FORMAT = [
  [
    "select title,price from books where price<10 and stock>0 order by price desc limit 5",
    "select title, price\nfrom books\nwhere price < 10\n  and stock > 0\norder by price desc\nlimit 5",
  ],
  [
    "SELECT customers.name, COUNT( * ) AS n FROM customers LEFT JOIN orders ON orders.customer_id=customers.id GROUP BY customers.id HAVING COUNT(*)>1;",
    "SELECT customers.name, COUNT(*) AS n\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.id\nHAVING COUNT(*) > 1;",
  ],
  [
    "update books set stock=stock-1 where id=3 and stock between 1 and 5",
    "update books\nset stock = stock - 1\nwhere id = 3\n  and stock between 1 and 5",
  ],
  [
    "CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(id), price INTEGER CHECK(price>-1)) STRICT;",
    "CREATE TABLE orders (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER NOT NULL REFERENCES customers (id),\n  price INTEGER CHECK (price > -1)\n) STRICT;",
  ],
  [
    "insert into books(id,title) values (4,'It  is'),(5,'A,b')",
    "insert into books (id, title)\nvalues (4, 'It  is'), (5, 'A,b')",
  ],
  ["select 1;-- next\nselect 2", "select 1;\n-- next\nselect 2"],
]
for (const [src, want] of FORMAT) {
  const got = kit.format(src)
  same(`formatting ${src}`, got, want)
  same(`formatting twice ${src}`, kit.format(got ?? ""), got)
}
for (const src of ["SELECT (1", "SELECT 'a", "SELECT 1)"])
  same(`formatting ${src}`, kit.format(src), undefined)
for (const [src] of ROWS) {
  const tidy = kit.format(src)
  if (!tidy) problems.push(`can't format ${src}`)
  else if (print) console.log(tidy + "\n")
  const [a, b] = [await run(src), await run(tidy ?? "")]
  // The name of a column that has none is its own text.
  same(
    `running ${src} after Format`,
    JSON.stringify(b.table?.rows),
    JSON.stringify(a.table?.rows)
  )
}

// --- Suggestions ---

const tables = [
  { name: "customers", rows: "id | name | email | city" },
  { name: "books", rows: "id | title | price | stock" },
  { name: "orders", rows: "id | customer_id | book_id | day" },
]
const names = (text, more = {}) => {
  const caret = text.indexOf("|")
  return (
    kit
      .suggest({ src: text.replace("|", ""), caret, tables, ...more })
      ?.names.join(" ") ?? ""
  )
}
const HELP = [
  ["SEL|", "SELECT"],
  ["sel|", "select"],
  ["SELECT ti| FROM books", "title"],
  ["SELECT * FROM b|", "books"],
  ["SELECT * FROM books WHERE pr|", "price primary"],
  ["SELECT o.| FROM orders o", "id customer_id book_id day"],
  ["SELECT orders.c| FROM orders", "customer_id"],
  ["SELECT price AS p|", ""],
  ["SELECT * FROM books WHERE title = 'D|", ""],
  ["-- S|", ""],
  ["SELECT ti|tle FROM books", ""],
  ["SELECT 1; U|", "UPDATE"],
  ["|", ""],
]
for (const [text, want] of HELP)
  same(`suggestions for ${text}`, names(text), want)

await vite.close()
if (problems.length) {
  console.error(problems.join("\n"))
  console.error(`\n${problems.length} problems`)
  process.exit(1)
}
console.log(
  `${ROWS.length + AFTER.length} programs, ${BROKEN.length} mistakes, ${GRADES.length} grades, ${FORMAT.length} formats and ${HELP.length} suggestions are right`
)
process.exit(0)
