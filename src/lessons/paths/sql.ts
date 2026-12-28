import { definePath } from "../types"
import { advanced } from "./sql-advanced"
import { intermediate } from "./sql-intermediate"
import { SHOP } from "./sql-shop"

export const sql = definePath({
  slug: "sql",
  title: "SQL and databases",
  summary: "Ask a database a question and trust the answer",
  levels: [
    {
      id: "basic",
      goal: "ask a database a question and get the right rows",
      lessons: [
        {
          slug: "rows",
          title: "Rows and columns",
          summary: "A table is a list of things of one kind",
          minutes: 4,
          blocks: [
            {
              kind: "read",
              title: "What a shop has to remember",
              body: "A bookshop has to remember a lot: its books, its customers, their orders. A database keeps all that in tables. A table is a list of things of one kind. Every row is one thing, here one title in the shop. Every column is one fact, and every row has the same columns. The `id` is a number only one row in this table has.",
              db: SHOP,
              show: ["books"],
            },
            {
              kind: "quiz",
              title: "A box arrives",
              question:
                "The shop gets one more copy of `Emma`. What has to change in this table?",
              db: SHOP,
              show: ["books"],
              options: [
                "A new row, because it's one more book",
                "The `stock` in the row of Emma, from 5 to 6",
                "A new column for the new copy",
                "Nothing, because Emma is already in there",
              ],
              answer: 1,
              why: "A row here is a title, not a copy on the shelf. How many copies there are is a fact about that title, so it's in a column. It helps to say out loud what one row stands for.",
            },
            {
              kind: "read",
              title: "Ask for it",
              body: "You don't scroll through a table to find something. You ask, in a language called SQL. `SELECT` says which columns you want, with commas between them, and `FROM` says which table they're in. The database gives you rows back, so the answer is a table too. Capital letters don't matter for SQL's own words, but they make a query easier to read.",
              db: SHOP,
              code: {
                lang: "sql",
                src: "SELECT title, stock FROM books",
                run: true,
              },
            },
            {
              kind: "write",
              title: "The price list",
              prompt:
                "The shop needs a price list for its window. Give the title and the price of every book, and nothing else",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution: "SELECT title, price FROM books",
              expected:
                "title | price\nEmma | 8\nDracula | 12\nPersuasion | 9\nMoby Dick | 15\nFrankenstein | 12\nWalden | 7",
              cases: [
                {
                  when: "a new book comes in",
                  add: "INSERT INTO books VALUES (7, 'Middlemarch', 'Eliot', 14, 2)",
                  expected:
                    "title | price\nEmma | 8\nDracula | 12\nPersuasion | 9\nMoby Dick | 15\nFrankenstein | 12\nWalden | 7\nMiddlemarch | 14",
                },
              ],
              hints: [
                "A query has two parts: what you want to see, and where it is",
                "The reading step asks for the title and the stock. Only one of those two is different here",
                "SELECT, the two columns with a comma between them, then FROM and the table",
              ],
            },
            {
              kind: "sort",
              title: "Where does it live",
              question:
                "The shop has three tables: one about its titles, one about people, and one about what was bought when. In which table is each fact a column?",
              groups: ["books", "customers", "orders"],
              items: [
                {
                  text: "The city someone lives in",
                  group: 1,
                  why: "It says something about a person, and it stays true whatever they buy",
                },
                {
                  text: "The day something was paid",
                  group: 2,
                  why: "Someone can buy ten times, and each time has a day of its own",
                },
                {
                  text: "Who wrote it",
                  group: 0,
                  why: "It's true for the title, even when nobody ever buys it",
                },
                {
                  text: "How much someone had to pay last Monday",
                  group: 2,
                  why: "It's about one purchase. The same person paid something else on Friday",
                },
                {
                  text: "How many copies are left on the shelf",
                  group: 0,
                  why: "Every title has its own number of copies, and who bought the others doesn't matter here",
                },
                {
                  text: "Someone's phone number",
                  group: 1,
                  why: "The number belongs to a person. It's the same for every parcel they get",
                },
              ],
              hint: "Of what is there exactly one for this fact: one title, one person, or one purchase?",
            },
          ],
        },
        {
          slug: "where",
          title: "Pick the rows",
          summary: "WHERE keeps the rows a condition is true for",
          minutes: 4,
          blocks: [
            {
              kind: "read",
              title: "Only the ones you need",
              body: "`SELECT` picks columns, and `WHERE` picks rows. The database goes past every row and only keeps the ones where the condition is true. You can compare with `=`, `<>` for not equal, `<`, `>`, `<=` and `>=`. Text goes in single quotes and has to match exactly, so `'emma'` doesn't find Emma. A number has no quotes.",
              db: SHOP,
              folded: ["books"],
              code: {
                lang: "sql",
                src: "SELECT title, price\nFROM books\nWHERE price > 10",
                run: true,
              },
            },
            {
              kind: "write",
              title: "Sold out",
              prompt:
                "Someone calls the publisher today. Give them only the titles of the books that are sold out",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution: "SELECT title FROM books WHERE stock = 0",
              expected: "title\nDracula",
              cases: [
                {
                  when: "the last copy of another book is sold",
                  add: "UPDATE books SET stock = 0 WHERE id = 5",
                  expected: "title\nDracula\nFrankenstein",
                },
              ],
              hints: [
                "The answer has one column, and the condition is about another one. That's fine",
                "Which column says how many copies there are, and what's in it when a book is sold out?",
                "Ask for title, from books, where the stock is equal to 0",
              ],
            },
            {
              kind: "quiz",
              title: "Right on the line",
              question: "How many rows does this give?",
              db: SHOP,
              show: ["books"],
              code: {
                lang: "sql",
                src: "SELECT title\nFROM books\nWHERE price < 12",
              },
              options: ["3", "5", "6", "1"],
              answer: 0,
              why: "Emma, Persuasion and Walden. Dracula and Frankenstein cost exactly 12, and 12 isn't less than 12. With `<=` they'd be in there too.",
            },
            {
              kind: "write",
              title: "One writer",
              prompt:
                "A reading club wants to read Austen this month. Give the title and the stock of every book by Austen",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution:
                "SELECT title, stock FROM books WHERE author = 'Austen'",
              expected: "title | stock\nEmma | 5\nPersuasion | 2",
              cases: [
                {
                  when: "the shop gets one more book by Austen",
                  add: "INSERT INTO books VALUES (7, 'Mansfield Park', 'Austen', 10, 6)",
                  expected:
                    "title | stock\nEmma | 5\nPersuasion | 2\nMansfield Park | 6",
                },
              ],
              hints: [
                "The condition is about the writer, and that's a column too",
                "Austen is text, and not the name of a column. How does SQL tell the two apart?",
                "Compare the author with 'Austen', in single quotes",
              ],
            },
            {
              kind: "write",
              title: "A voucher",
              prompt:
                "Someone has a voucher that's worth 12. Give the title and the price of every book they can get with it, without paying extra",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution: "SELECT title, price FROM books WHERE price <= 12",
              expected:
                "title | price\nEmma | 8\nDracula | 12\nPersuasion | 9\nFrankenstein | 12\nWalden | 7",
              cases: [
                {
                  when: "there's a book of 11 and one of 13",
                  add: "INSERT INTO books VALUES (7, 'Middlemarch', 'Eliot', 13, 2), (8, 'Villette', 'Brontë', 11, 2)",
                  expected:
                    "title | price\nEmma | 8\nDracula | 12\nPersuasion | 9\nFrankenstein | 12\nWalden | 7\nVillette | 11",
                },
              ],
              hints: [
                "Go down the list yourself first. Which books would you hand over for this voucher?",
                "Think about the books that cost exactly 12",
                "You need the sign for smaller than or equal to",
              ],
            },
          ],
        },
        {
          slug: "conditions",
          title: "Two conditions",
          summary: "AND, OR and the brackets that keep them apart",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "Both, or one is enough",
              body: 'With `AND` a row has to pass both conditions. With `OR` one is enough. Be careful with the word "and" in a question: "the customers from Medan and Makassar" are people who live in one of the two. Nobody\'s row says both, so in SQL that\'s an `OR`.',
              db: SHOP,
              folded: ["customers"],
              code: {
                lang: "sql",
                src: "SELECT name, city\nFROM customers\nWHERE city = 'Medan'\n  OR city = 'Makassar'",
                run: true,
              },
            },
            {
              kind: "write",
              title: "The voucher again",
              prompt:
                "The voucher of 12 is back, and this time the customer wants to take the book home today. Give the title and the price of every book that works",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution:
                "SELECT title, price\nFROM books\nWHERE price <= 12 AND stock > 0",
              expected:
                "title | price\nEmma | 8\nPersuasion | 9\nFrankenstein | 12\nWalden | 7",
              cases: [
                {
                  when: "Emma sells out and Dracula is back",
                  add: "UPDATE books SET stock = 0 WHERE id = 1; UPDATE books SET stock = 2 WHERE id = 2",
                  expected:
                    "title | price\nDracula | 12\nPersuasion | 9\nFrankenstein | 12\nWalden | 7",
                },
              ],
              hints: [
                "There are two reasons why a book doesn't work. Which columns are they about?",
                "A book has to pass both, so one of the two words from the reading step fits",
                "After WHERE comes the condition about the price, then AND, then one about the stock",
              ],
            },
            {
              kind: "write",
              title: "The flyer",
              prompt:
                "A flyer goes to the customers in Bandung and in Medan. Give their names and cities",
              lang: "sql",
              db: SHOP,
              show: ["customers"],
              solution:
                "SELECT name, city\nFROM customers\nWHERE city = 'Bandung' OR city = 'Medan'",
              expected:
                "name | city\nAna | Bandung\nBudi | Medan\nCitra | Bandung",
              cases: [
                {
                  when: "more people sign up",
                  add: "INSERT INTO customers VALUES (6, 'Fitri', 'Medan'), (7, 'Gilang', 'Solo')",
                  expected:
                    "name | city\nAna | Bandung\nBudi | Medan\nCitra | Bandung\nFitri | Medan",
                },
              ],
              hints: [
                "Look at one row. What has to be true about it to get a flyer?",
                "No rows at all? Then you're asking for people who live in two cities at once",
                "Write the whole comparison twice, one for each city, with OR between them",
              ],
            },
            {
              kind: "read",
              title: "AND goes first",
              body: "Mix the two and `AND` is worked out first, like times before plus. This query looks like it asks for books over 10 by one of two writers. But the database reads it as: anything by Austen, or something by Shelley over 10. So two cheap books are in there. Brackets say what belongs together, and you can always add them.",
              db: SHOP,
              folded: ["books"],
              code: {
                lang: "sql",
                src: "SELECT title, author, price\nFROM books\nWHERE author = 'Austen'\n  OR author = 'Shelley'\n  AND price > 10",
                run: true,
              },
            },
            {
              kind: "write",
              title: "The table by the door",
              prompt:
                "The table by the door is for books by Austen or Melville. A book that's sold out can't be on it. Give the titles that go there",
              lang: "sql",
              db: SHOP,
              add: "UPDATE books SET stock = 0 WHERE id = 3",
              show: ["books"],
              solution:
                "SELECT title\nFROM books\nWHERE (author = 'Austen' OR author = 'Melville')\n  AND stock > 0",
              expected: "title\nEmma\nMoby Dick",
              cases: [
                {
                  when: "Melville is the one that's sold out",
                  add: "UPDATE books SET stock = 2 WHERE id = 3; UPDATE books SET stock = 0 WHERE id = 4",
                  expected: "title\nEmma\nPersuasion",
                },
              ],
              hints: [
                "There are three conditions. Two of them belong together",
                "Is a book that's sold out still in your answer? Then the stock is only checked for one of the writers",
                "Put brackets around the part about the two writers, and the stock after it with AND",
              ],
            },
          ],
        },
        {
          slug: "null",
          title: "Nothing isn't zero",
          summary: "NULL means unknown, and you look for it another way",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "Not paid yet",
              body: "Here's the table of orders. Every row is one order, and `customer_id` is the number of the customer. Some orders aren't paid yet. What should be in `paid_on` then? A zero isn't a day, and neither is an empty text. So the database has a sign for \"there's nothing here\": `NULL`. It isn't a value. It says that the value is missing.",
              db: SHOP,
              show: ["orders"],
            },
            {
              kind: "quiz",
              title: "Looking for nothing",
              question:
                "Someone wants to see the orders that aren't paid. What does this give?",
              db: SHOP,
              folded: ["orders"],
              code: {
                lang: "sql",
                src: "SELECT id, total\nFROM orders\nWHERE paid_on = NULL",
              },
              options: [
                "The three orders that aren't paid",
                "All the orders, because the condition is empty",
                "No rows at all",
                "An error, because NULL isn't text",
              ],
              answer: 2,
              why: "It's not an error, and that makes it a nasty one: the answer looks like everybody paid. The next step shows why.",
            },
            {
              kind: "read",
              title: "Unknown and unknown",
              body: "You don't know when Ana was born, and you don't know when Budi was born. Were they born on the same day? You can't say yes, and you can't say no. That's how `NULL` works: comparing with it gives unknown, never true. And `WHERE` only keeps what's true. So there's a question of its own for it: `IS NULL`, or `IS NOT NULL`.",
              db: SHOP,
              folded: ["orders"],
              code: {
                lang: "sql",
                src: "SELECT id, total\nFROM orders\nWHERE paid_on IS NULL",
                run: true,
              },
            },
            {
              kind: "write",
              title: "Money that came in",
              prompt:
                "Give the `id` and the `total` of every order that has been paid",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT id, total FROM orders WHERE paid_on IS NOT NULL",
              expected: "id | total\n1 | 20\n2 | 8\n4 | 15\n6 | 7",
              cases: [
                {
                  when: "order 3 gets paid too",
                  add: "UPDATE orders SET paid_on = '2026-03-10' WHERE id = 3",
                  expected: "id | total\n1 | 20\n2 | 8\n3 | 12\n4 | 15\n6 | 7",
                },
              ],
              hints: [
                "An order that's paid has a day in one of its columns. Which day it is doesn't matter",
                "Comparing with `<>` gives unknown for every row, so nothing comes back",
                "Use the question from the reading step, the one with NOT in it",
              ],
            },
            {
              kind: "write",
              title: "Everyone but Bandung",
              prompt:
                "The shop in Bandung is closing, and everyone who doesn't live there gets a letter. Eko never told us his city, and he should get one too. Give the names",
              lang: "sql",
              db: SHOP,
              show: ["customers"],
              solution:
                "SELECT name\nFROM customers\nWHERE city <> 'Bandung' OR city IS NULL",
              expected: "name\nBudi\nDewi\nEko",
              cases: [
                {
                  when: "Fitri signs up without a city and Gilang from Bandung does too",
                  add: "INSERT INTO customers VALUES (6, 'Fitri', NULL), (7, 'Gilang', 'Bandung')",
                  expected: "name\nBudi\nDewi\nEko\nFitri",
                },
              ],
              hints: [
                "First ask for everyone who doesn't live in Bandung, and look who's missing",
                "Is NULL not equal to Bandung? The database says: unknown",
                "You need two conditions with OR between them. The second one is only for people like Eko",
              ],
            },
          ],
        },
        {
          slug: "sort",
          title: "Sort and cut",
          summary: "ORDER BY puts rows in order, LIMIT keeps the first few",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "A pile has no order",
              body: "A table is a pile, not a queue. Without `ORDER BY` the rows can come in any order. `ORDER BY price` goes from small to large, `DESC` turns that around. A second column only decides when the first is the same: here Dracula and Frankenstein both cost 12. `LIMIT 3` keeps the first three, and it comes last. Where `NULL` ends up differs per database.",
              db: SHOP,
              folded: ["books"],
              code: {
                lang: "sql",
                src: "SELECT title, price\nFROM books\nORDER BY price DESC, title\nLIMIT 3",
                run: true,
              },
            },
            {
              kind: "write",
              title: "What just came in",
              prompt:
                "The screen in the back room shows the three newest orders, the newest one on top. Give their `id` and `day`",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT id, day\nFROM orders\nORDER BY day DESC\nLIMIT 3",
              expected:
                "id | day\n7 | 2026-03-09\n6 | 2026-03-08\n5 | 2026-03-07",
              ordered: true,
              cases: [
                {
                  when: "an old order is typed in late, so ids don't follow the days",
                  add: "INSERT INTO orders VALUES (8, 4, '2026-03-01', 9, NULL), (9, 2, '2026-03-12', 9, NULL)",
                  expected:
                    "id | day\n9 | 2026-03-12\n7 | 2026-03-09\n6 | 2026-03-08",
                },
              ],
              hints: [
                "The days are written year first, so sorting them as text also sorts them in time",
                "Newest on top means from large to small",
                "ORDER BY the day with DESC, and then LIMIT",
              ],
            },
            {
              kind: "quiz",
              title: "It always worked",
              question:
                "A page shows orders without `ORDER BY`. For a year they came back sorted by `id`. What does that tell you?",
              options: [
                "Rows are kept in the order of their id, so this is safe",
                "The database remembers how you asked for it before",
                "It's only safe as long as nobody deletes a row",
                "Nothing. Tomorrow it can be another order, with the same rows",
              ],
              answer: 3,
              why: "The database takes the quickest way to the rows, and that way can change: with more data, with an index or with a new version. If the order matters to you, say so.",
            },
            {
              kind: "write",
              title: "Same price",
              prompt:
                "Print the price list from cheap to expensive. Books with the same price go in the order of the alphabet. Give the `title` and the `price`",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              add: "UPDATE books SET title = 'Villette', author = 'Brontë' WHERE id = 2",
              solution:
                "SELECT title, price\nFROM books\nORDER BY price, title",
              expected:
                "title | price\nWalden | 7\nEmma | 8\nPersuasion | 9\nFrankenstein | 12\nVillette | 12\nMoby Dick | 15",
              ordered: true,
              cases: [
                {
                  when: "three books cost 9",
                  add: "INSERT INTO books VALUES (7, 'Ivanhoe', 'Scott', 9, 2), (8, 'Agnes Grey', 'Brontë', 9, 2)",
                  expected:
                    "title | price\nWalden | 7\nEmma | 8\nAgnes Grey | 9\nIvanhoe | 9\nPersuasion | 9\nFrankenstein | 12\nVillette | 12\nMoby Dick | 15",
                },
              ],
              hints: [
                "Two books cost 12, and sorting by price alone doesn't say which comes first",
                "You can sort by more than one column. The second one only counts when the first is the same",
                "After ORDER BY come both columns, with a comma between them. The price goes first",
              ],
            },
            {
              kind: "write",
              title: "The big gift",
              prompt:
                "Someone wants the most expensive book they can take home right now. If two cost the same, take the first one in the alphabet. Give its `title`",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution:
                "SELECT title\nFROM books\nWHERE stock > 0\nORDER BY price DESC, title\nLIMIT 1",
              expected: "title\nMoby Dick",
              cases: [
                {
                  when: "the most expensive one is sold out, and the next two cost the same",
                  add: "UPDATE books SET stock = 0 WHERE id = 4; INSERT INTO books VALUES (7, 'Dubliners', 'Joyce', 12, 2)",
                  expected: "title\nDubliners",
                },
              ],
              hints: [
                "Take it apart: which books can they take home, and which of those is on top when you sort?",
                "Picking rows goes before sorting them, in the query too",
                "The order is SELECT, FROM, WHERE, ORDER BY, LIMIT. One row is enough",
              ],
            },
          ],
        },
        {
          slug: "groups",
          title: "One row per group",
          summary: "COUNT and SUM turn a pile of rows into one",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "Many rows, one answer",
              body: "`COUNT(*)` counts rows and `SUM(total)` adds up a column. The whole pile becomes one row. `COUNT(paid_on)` only counts rows with something in that column, so `NULL` doesn't count. `AS` gives a column in the answer a name.",
              db: SHOP,
              folded: ["orders"],
              code: {
                lang: "sql",
                src: "SELECT COUNT(*) AS orders,\n  COUNT(paid_on) AS paid,\n  SUM(total) AS money\nFROM orders",
                run: true,
              },
            },
            {
              kind: "write",
              title: "Still to come",
              prompt:
                "How much money is the shop still waiting for? Give one number: everything that isn't paid yet, added up",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT SUM(total) AS open\nFROM orders\nWHERE paid_on IS NULL",
              expected: "open\n51",
              cases: [
                {
                  when: "order 5 gets paid",
                  add: "UPDATE orders SET paid_on = '2026-03-10' WHERE id = 5",
                  expected: "open\n24",
                },
              ],
              hints: [
                "First pick the right rows, then add them up. One query can do both",
                "How did you find the orders that aren't paid, two lessons ago?",
                "SUM goes around the column after SELECT, and the condition with IS NULL goes after WHERE",
              ],
            },
            {
              kind: "read",
              title: "A pile for each",
              body: "One number for the whole shop is nice, but usually you want one for each writer or each customer. `GROUP BY author` puts rows with the same author on one pile, and every pile becomes one row. So after `SELECT` there's room for two things: what the piles were made by, and something about the whole pile, like `COUNT(*)` or the highest price, `MAX(price)`.",
              db: SHOP,
              folded: ["books"],
              code: {
                lang: "sql",
                src: "SELECT author, COUNT(*) AS titles\nFROM books\nGROUP BY author",
                run: true,
              },
            },
            {
              kind: "quiz",
              title: "One too many",
              question:
                "Most databases refuse this query. What's the problem with it?",
              db: SHOP,
              folded: ["books"],
              code: {
                lang: "sql",
                src: "SELECT author, title, COUNT(*)\nFROM books\nGROUP BY author",
              },
              options: [
                "There are two titles by Austen, and her pile has only one row to show them in",
                "`COUNT(*)` counts all the books, so it can't be next to one writer and one title",
                "`GROUP BY` needs a number to work with, and a writer is text",
                "The groups have no order, so the database doesn't know which row goes first",
              ],
              answer: 0,
              why: "One pile is one row. Which of the two titles should it show? SQLite, the database behind these lessons, just picks one. Kelas refuses it, like Postgres does.",
            },
            {
              kind: "write",
              title: "Per customer",
              prompt:
                "Give every `customer_id` in the orders, with how many orders they made and how much those add up to",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT customer_id, COUNT(*) AS orders, SUM(total) AS money\nFROM orders\nGROUP BY customer_id",
              expected:
                "customer_id | orders | money\n1 | 3 | 39\n2 | 2 | 27\n3 | 2 | 35",
              cases: [
                {
                  when: "customer 4 orders twice on one day",
                  add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 30, NULL), (9, 4, '2026-03-10', 30, NULL)",
                  expected:
                    "customer_id | orders | money\n1 | 3 | 39\n2 | 2 | 27\n3 | 2 | 35\n4 | 2 | 60",
                },
              ],
              hints: [
                "What is one pile here, and what do you want to know about it?",
                "Three columns: the one you make the piles by, a count and a sum",
                "GROUP BY customer_id, and after SELECT that same column, COUNT(*) and SUM(total)",
              ],
            },
            {
              kind: "write",
              title: "Who pays",
              prompt:
                "For every `customer_id`, give how many orders they made, and next to it how many of those are paid",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT customer_id, COUNT(*) AS orders, COUNT(paid_on) AS paid\nFROM orders\nGROUP BY customer_id",
              expected:
                "customer_id | orders | paid\n1 | 3 | 2\n2 | 2 | 1\n3 | 2 | 1",
              cases: [
                {
                  when: "someone hasn't paid yet, and someone else pays twice on one day",
                  add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 30, NULL), (9, 2, '2026-03-10', 5, '2026-03-05')",
                  expected:
                    "customer_id | orders | paid\n1 | 3 | 2\n2 | 3 | 2\n3 | 2 | 1\n4 | 1 | 0",
                },
              ],
              hints: [
                "With WHERE you'd lose the orders that aren't paid, and you need those for the first number",
                "There are two ways to count. One of them skips rows with nothing in a column",
                "COUNT(*) counts every row of the pile. Put the column with the day in the other COUNT",
              ],
            },
          ],
        },
        {
          slug: "having",
          title: "Pick the groups",
          summary: "WHERE looks at rows, HAVING looks at groups",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "First rows, then piles",
              body: "Which writers have more than one title in the shop? `WHERE COUNT(*) > 1` can't work. `WHERE` looks at one row at a time, before there are any piles, so there's nothing to count yet. `HAVING` comes after the piles are made and throws away whole piles. So the order is: `WHERE` picks rows, `GROUP BY` makes piles, `HAVING` picks piles.",
              db: SHOP,
              folded: ["books"],
              code: {
                lang: "sql",
                src: "SELECT author, COUNT(*) AS titles\nFROM books\nGROUP BY author\nHAVING COUNT(*) > 1",
                run: true,
              },
            },
            {
              kind: "sort",
              title: "Row or pile",
              question:
                "Each of these is a condition in a question for the shop. Where does it go?",
              groups: ["WHERE", "HAVING"],
              items: [
                {
                  text: "Only count orders from March",
                  group: 0,
                  why: "Every order has its own day, so one row is enough to decide",
                },
                {
                  text: "Only customers who ordered at least twice",
                  group: 1,
                  why: "One order doesn't tell you how many others there are. You have to count first",
                },
                {
                  text: "Only orders over 20",
                  group: 0,
                  why: "The total is written in the order itself. No adding up is needed",
                },
                {
                  text: "Only customers who spent over 20 in all",
                  group: 1,
                  why: "That amount isn't in any row. It's there once their orders are added up",
                },
                {
                  text: "Only writers whose cheapest book costs over 10",
                  group: 1,
                  why: "To know which one is the cheapest, you need all the books of that writer",
                },
                {
                  text: "Leave out the books that are sold out",
                  group: 0,
                  why: "The stock is in the row of the book, so you can tell right there",
                },
              ],
              hint: "Can you decide it with one row in your hand, or do you need the others too?",
            },
            {
              kind: "write",
              title: "The regulars",
              prompt:
                "Everyone who made three orders or more gets a card. Give their `customer_id` and how many orders they made",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT customer_id, COUNT(*) AS orders\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 3",
              expected: "customer_id | orders\n1 | 3",
              cases: [
                {
                  when: "customer 2 orders twice more",
                  add: "INSERT INTO orders VALUES (8, 2, '2026-03-10', 30, NULL), (9, 2, '2026-03-11', 5, NULL)",
                  expected: "customer_id | orders\n1 | 3\n2 | 4",
                },
              ],
              hints: [
                "First make a pile for each customer, then decide which piles stay",
                "You need the number of rows in a pile, and that's only known after GROUP BY",
                "GROUP BY the customer, then HAVING with a count that's at least 3",
              ],
            },
            {
              kind: "quiz",
              title: "Read it back",
              question: "Which question does this query answer?",
              code: {
                lang: "sql",
                src: "SELECT customer_id\nFROM orders\nWHERE total > 10\nGROUP BY customer_id\nHAVING COUNT(*) > 1",
              },
              options: [
                "Who has more than one order, and spent over 10 in all?",
                "Who has more than one order, and at least one of them is over 10?",
                "Who has more than one order over 10?",
                "Who has only orders over 10?",
              ],
              answer: 2,
              why: "`WHERE` goes first, so the small orders are gone before anything is counted. What's left in the piles are orders over 10, and there have to be at least two.",
            },
            {
              kind: "write",
              title: "A friendly reminder",
              prompt:
                "Some customers have orders that aren't paid. Whoever owes more than 12 in all gets a reminder. Give their `customer_id` and what they owe",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT customer_id, SUM(total) AS owes\nFROM orders\nWHERE paid_on IS NULL\nGROUP BY customer_id\nHAVING SUM(total) > 12",
              expected: "customer_id | owes\n3 | 27",
              cases: [
                {
                  when: "customer 1 has two small orders open and customer 4 owes 13",
                  add: "UPDATE orders SET paid_on = NULL WHERE id = 6; INSERT INTO orders VALUES (8, 4, '2026-03-10', 13, NULL)",
                  expected: "customer_id | owes\n1 | 19\n3 | 27\n4 | 13",
                },
              ],
              hints: [
                "There are two conditions here. One is about an order, the other about everything someone owes",
                "Orders that are paid shouldn't be in the sum at all, so they have to go before the piles are made",
                "WHERE for what isn't paid, GROUP BY the customer, HAVING for the sum",
              ],
            },
          ],
        },
        {
          slug: "join",
          title: "Two tables",
          summary: "JOIN puts rows that belong together side by side",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "Who is number 3",
              body: "An order only has the number of a customer. The name is in another table, so it's written down once and not in every order. `JOIN` puts an order and its customer side by side, like a photo of the two, and `ON` says who belong together: the ones where the numbers match. Both tables have an `id`, so write the table in front: `orders.id`.",
              figure: "photos",
              db: SHOP,
              code: {
                lang: "sql",
                src: "SELECT orders.id, customers.name\nFROM orders\nJOIN customers\n  ON customers.id = orders.customer_id",
                run: true,
              },
            },
            {
              kind: "write",
              title: "The parcels",
              prompt:
                "Someone packs the parcels and needs a list. For every order, give its `id`, and the name and the city of the customer",
              lang: "sql",
              db: SHOP,
              show: ["orders", "customers"],
              solution:
                "SELECT orders.id, customers.name, customers.city\nFROM orders\nJOIN customers ON customers.id = orders.customer_id",
              expected:
                "id | name | city\n1 | Ana | Bandung\n2 | Citra | Bandung\n3 | Ana | Bandung\n4 | Budi | Medan\n5 | Citra | Bandung\n6 | Ana | Bandung\n7 | Budi | Medan",
              cases: [
                {
                  when: "Eko orders something",
                  add: "INSERT INTO orders VALUES (8, 5, '2026-03-10', 30, NULL)",
                  expected:
                    "id | name | city\n1 | Ana | Bandung\n2 | Citra | Bandung\n3 | Ana | Bandung\n4 | Budi | Medan\n5 | Citra | Bandung\n6 | Ana | Bandung\n7 | Budi | Medan\n8 | Eko | NULL",
                },
              ],
              hints: [
                "Follow one order with your finger: from its customer_id to a row in the other table",
                "After ON you compare two columns, one from each table. They hold the same kind of number",
                "FROM orders JOIN customers ON, then customers.id = orders.customer_id",
              ],
            },
            {
              kind: "quiz",
              title: "It runs, so it's right",
              question:
                "This query gives no error, and a neat list of names. What's wrong with it?",
              db: SHOP,
              folded: ["orders", "customers"],
              code: {
                lang: "sql",
                src: "SELECT orders.id, customers.name\nFROM orders\nJOIN customers\n  ON customers.id = orders.id",
                run: true,
              },
              options: [
                "Nothing. Both sides of `ON` are an id, so every order finds its customer",
                "Order 1 goes with customer 1, order 2 with customer 2. That has nothing to do with who ordered",
                "The names are in customers, so that table has to be in `FROM` and orders in `JOIN`",
                "There are more orders than customers, so the last orders get the wrong name",
              ],
              answer: 1,
              why: "The database does what `ON` says, even when it makes no sense. Order 2 was made by customer 3, Citra, and here it says Budi. Orders 6 and 7 are gone, because nobody has that number. Check one row by hand before you trust a join.",
            },
            {
              kind: "write",
              title: "Who to call",
              prompt:
                "Give the name of the customer and the `total` for every order that isn't paid yet",
              lang: "sql",
              db: SHOP,
              show: ["orders", "customers"],
              solution:
                "SELECT customers.name, orders.total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.paid_on IS NULL",
              expected: "name | total\nAna | 12\nCitra | 27\nBudi | 12",
              cases: [
                {
                  when: "Ana pays for order 3, and Dewi has a small one open",
                  add: "UPDATE orders SET paid_on = '2026-03-10' WHERE id = 3; INSERT INTO orders VALUES (8, 4, '2026-03-10', 6, NULL)",
                  expected: "name | total\nCitra | 27\nBudi | 12\nDewi | 6",
                },
              ],
              hints: [
                "Make the join first and look at it. Then only keep the rows you need",
                "After the join it's one big table, and WHERE works on it like before",
                "WHERE goes after the whole JOIN with its ON, and asks IS NULL",
              ],
            },
            {
              kind: "write",
              title: "City by city",
              prompt:
                "The owner wants to know where the money comes from. Give every city that has orders, and what all the orders from there add up to",
              lang: "sql",
              db: SHOP,
              show: ["orders", "customers"],
              solution:
                "SELECT customers.city, SUM(orders.total) AS money\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.city",
              expected: "city | money\nBandung | 74\nMedan | 27",
              cases: [
                {
                  when: "Dewi from Makassar orders the same thing twice",
                  add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 30, NULL), (9, 4, '2026-03-11', 30, NULL)",
                  expected:
                    "city | money\nBandung | 74\nMakassar | 60\nMedan | 27",
                },
              ],
              hints: [
                "The money is in one table and the city in the other, so they have to be side by side first",
                "Then it's a question about piles. What is one pile here?",
                "Join the two, GROUP BY the city, and take the SUM of the total",
              ],
            },
          ],
        },
        {
          slug: "join-rows",
          title: "A join makes rows",
          summary: "One match, one row, so people show up twice or not at all",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "A row for every match",
              body: "It's easy to think that a join only puts extra columns next to a table. It doesn't: it makes a row for every match. Ana has three orders, so there are three rows with Ana. Dewi and Eko never ordered. They have no match, so they aren't in the answer at all. Which table you name first makes no difference here.",
              db: SHOP,
              folded: ["customers", "orders"],
              code: {
                lang: "sql",
                src: "SELECT customers.name, orders.total\nFROM customers\nJOIN orders\n  ON orders.customer_id = customers.id",
                run: true,
              },
            },
            {
              kind: "quiz",
              title: "Count before you run",
              question:
                "Two more orders come in, both from Ana. Now there are 5 customers and 9 orders. How many rows does the same join give?",
              options: [
                "5, one for every customer",
                "9, one for every order",
                "14, the two tables together",
                "45, every customer with every order",
              ],
              answer: 1,
              why: "Every order has exactly one customer, so every order gives one match. That 45 is what you'd get without a sensible `ON`: every row next to every other.",
            },
            {
              kind: "read",
              title: "Each one once",
              body: "So counting rows after a join counts matches, not people. `DISTINCT` leaves out rows that are the same. Inside a count it does that too: `COUNT(DISTINCT customers.id)` counts every customer once. Use the `id` for it, because two people can have the same name.",
              db: SHOP,
              code: {
                lang: "sql",
                src: "SELECT COUNT(*) AS matches,\n  COUNT(DISTINCT customers.id) AS people\nFROM customers\nJOIN orders\n  ON orders.customer_id = customers.id",
                run: true,
              },
            },
            {
              kind: "write",
              title: "Orders by name",
              prompt:
                "Give the `id` and the `name` of every customer who ever ordered, with how many orders they made. Two customers can share a name, so make the piles by both, with a comma between them",
              lang: "sql",
              db: SHOP,
              show: ["customers", "orders"],
              solution:
                "SELECT customers.id, customers.name, COUNT(*) AS orders\nFROM customers\nJOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.id, customers.name",
              expected:
                "id | name | orders\n1 | Ana | 3\n2 | Budi | 2\n3 | Citra | 2",
              cases: [
                {
                  when: "a second Ana orders something",
                  add: "INSERT INTO customers VALUES (6, 'Ana', 'Solo'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 30, NULL)",
                  expected:
                    "id | name | orders\n1 | Ana | 3\n2 | Budi | 2\n3 | Citra | 2\n6 | Ana | 1",
                },
              ],
              hints: [
                "Make the join first. It has a row for every order, and that's exactly what you want to count",
                "One pile per customer. By name alone, two people called Ana would end up on the same pile",
                "GROUP BY with the id and the name, and after SELECT those two and COUNT(*)",
              ],
            },
            {
              kind: "write",
              title: "Buyers per city",
              prompt:
                "For every city that has orders, give how many customers there ordered something. Someone with three orders is still one customer",
              lang: "sql",
              db: SHOP,
              show: ["customers", "orders"],
              solution:
                "SELECT customers.city, COUNT(DISTINCT customers.id) AS buyers\nFROM customers\nJOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.city",
              expected: "city | buyers\nBandung | 2\nMedan | 1",
              cases: [
                {
                  when: "Dewi and a second Budi from Medan order too",
                  add: "INSERT INTO customers VALUES (6, 'Budi', 'Medan'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 30, NULL), (9, 4, '2026-03-11', 9, NULL)",
                  expected:
                    "city | buyers\nBandung | 2\nMakassar | 1\nMedan | 2",
                },
              ],
              hints: [
                "Bandung has five orders, but not five customers who ordered",
                "Make a pile per city. What do you want to count in it, rows or people?",
                "COUNT(DISTINCT ...) with the id of the customer in it, and GROUP BY the city",
              ],
            },
          ],
        },
        {
          slug: "change",
          title: "Change one row",
          summary: "UPDATE without WHERE changes everything",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "Every row that fits",
              body: "`UPDATE` changes rows: `SET` says what they become, and it can use the old value. `WHERE` says which rows. It changes every row that fits, so without `WHERE` that's the whole table, and nobody asks if you're sure. That's why people first run a `SELECT` with the same `WHERE`. This one makes book 3 cost 1 more.",
              figure: "price-stamp",
              code: {
                lang: "sql",
                src: "UPDATE books\nSET price = price + 1\nWHERE id = 3",
              },
            },
            {
              kind: "write",
              title: "A new price",
              prompt:
                "Walden, book 6, gets cheaper: from now on it costs 5. Change it, and leave the other books alone",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution: "UPDATE books SET price = 5 WHERE id = 6",
              sim: "SELECT id, title, price FROM books",
              expected:
                "id | title | price\n1 | Emma | 8\n2 | Dracula | 12\n3 | Persuasion | 9\n4 | Moby Dick | 15\n5 | Frankenstein | 12\n6 | Walden | 5",
              cases: [
                {
                  when: "there's another edition of Walden",
                  add: "INSERT INTO books VALUES (7, 'Walden', 'Thoreau', 7, 2)",
                  expected:
                    "id | title | price\n1 | Emma | 8\n2 | Dracula | 12\n3 | Persuasion | 9\n4 | Moby Dick | 15\n5 | Frankenstein | 12\n6 | Walden | 5\n7 | Walden | 7",
                },
              ],
              hints: [
                "Which table, what does it become, and which row? That's also the order of the words",
                "Point at the row with something only that row has",
                "UPDATE the table, SET the price, WHERE the id is 6",
              ],
            },
            {
              kind: "quiz",
              title: "Everything costs 9",
              question:
                "Someone ran this by mistake on the real shop. Now every book costs 9. How do they get the old prices back?",
              code: { lang: "sql", src: "UPDATE books SET price = 9" },
              options: [
                "Run it again, this time with a `WHERE`",
                "Ask the database to undo the last query",
                "From a backup, or from wherever else the prices are written down",
                "Restart the database, because it keeps the old rows until then",
              ],
              answer: 2,
              why: "The old prices were written over, and the change was final right away. Later you'll meet transactions, which let you take a change back, but only if you start one before it.",
            },
            {
              kind: "write",
              title: "One copy sold",
              prompt:
                "Someone buys one copy of Moby Dick, book 4. Make its stock one lower, whatever the number is right now",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution: "UPDATE books SET stock = stock - 1 WHERE id = 4",
              sim: "SELECT id, title, price, stock FROM books",
              expected:
                "id | title | price | stock\n1 | Emma | 8 | 5\n2 | Dracula | 12 | 0\n3 | Persuasion | 9 | 2\n4 | Moby Dick | 15 | 2\n5 | Frankenstein | 12 | 1\n6 | Walden | 7 | 4",
              cases: [
                {
                  when: "there are 13 now, and there's another edition of Moby Dick",
                  add: "UPDATE books SET stock = 13 WHERE id = 4; INSERT INTO books VALUES (7, 'Moby Dick', 'Melville', 9, 8)",
                  expected:
                    "id | title | price | stock\n1 | Emma | 8 | 5\n2 | Dracula | 12 | 0\n3 | Persuasion | 9 | 2\n4 | Moby Dick | 15 | 12\n5 | Frankenstein | 12 | 1\n6 | Walden | 7 | 4\n7 | Moby Dick | 9 | 8",
                },
              ],
              hints: [
                "Writing a 2 works today. What if the stock was something else?",
                "The right side of SET can use the column itself, like it is now",
                "SET the stock to the stock minus 1, for the row with id 4",
              ],
            },
            {
              kind: "read",
              title: "Take it away",
              body: "`DELETE` works the same way. It takes whole rows, so there are no columns to name, only a table and a `WHERE`. And without the `WHERE`, the table is empty. Dates written like `'2026-03-05'` can be compared with `<` and `>`, because the year comes first, then the month, then the day.",
              code: {
                lang: "sql",
                src: "DELETE FROM orders\nWHERE id = 7",
              },
            },
            {
              kind: "write",
              title: "Clean up",
              prompt:
                "Someone tried out the new website and made orders that aren't real: everything from before 8 March that isn't paid. Take those out of the table",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "DELETE FROM orders\nWHERE paid_on IS NULL AND day < '2026-03-08'",
              sim: "SELECT id, day, paid_on FROM orders",
              expected:
                "id | day | paid_on\n1 | 2026-03-02 | 2026-03-02\n2 | 2026-03-03 | 2026-03-05\n4 | 2026-03-05 | 2026-03-05\n6 | 2026-03-08 | 2026-03-08\n7 | 2026-03-09 | NULL",
              cases: [
                {
                  when: "an order from 8 March isn't paid, and an old one was typed in late",
                  add: "UPDATE orders SET paid_on = NULL WHERE id = 6; INSERT INTO orders VALUES (8, 2, '2026-03-01', 5, NULL)",
                  expected:
                    "id | day | paid_on\n1 | 2026-03-02 | 2026-03-02\n2 | 2026-03-03 | 2026-03-05\n4 | 2026-03-05 | 2026-03-05\n6 | 2026-03-08 | NULL\n7 | 2026-03-09 | NULL",
                },
              ],
              hints: [
                "Write it as a SELECT in your head first. Which rows do you want to lose?",
                "Two things have to be true about an order: nothing is paid, and the day is early enough",
                "DELETE FROM the table, WHERE the paid day IS NULL, AND the day is before '2026-03-08'",
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Monday at the bookshop",
          summary: "Four questions from the owner, and one from a colleague",
          minutes: 12,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "The owner needs answers",
              body: "It's Monday, and the owner of a small bookshop has questions. She doesn't write SQL, you do. There's a table with books, one with customers and one with orders. An order has the number of the customer, and `paid_on` is `NULL` when it isn't paid yet. She'll use your answers right away, so they have to be right tomorrow too, with other rows.",
            },
            {
              kind: "write",
              title: "What to buy",
              prompt:
                '"Which books are almost gone? I mean two copies or fewer. Skip the ones that cost over 12, they sell too slowly." Give the title and the stock, the fewest copies on top. With the same stock, go by the alphabet',
              lang: "sql",
              db: SHOP,
              show: ["books"],
              add: "UPDATE books SET stock = 1 WHERE id = 4; UPDATE books SET stock = 1 WHERE id = 1",
              solution:
                "SELECT title, stock\nFROM books\nWHERE stock <= 2 AND price <= 12\nORDER BY stock, title",
              expected:
                "title | stock\nDracula | 0\nEmma | 1\nFrankenstein | 1\nPersuasion | 2",
              ordered: true,
              cases: [
                {
                  when: "other books are almost gone",
                  add: "UPDATE books SET stock = 2 WHERE id IN (2, 6); UPDATE books SET stock = 9 WHERE id = 5; INSERT INTO books VALUES (7, 'Middlemarch', 'Eliot', 13, 1), (8, 'Agnes Grey', 'Brontë', 10, 1)",
                  expected:
                    "title | stock\nAgnes Grey | 1\nEmma | 1\nDracula | 2\nPersuasion | 2\nWalden | 2",
                },
              ],
              hints: [
                "Split her sentence: which books are in, and how should they be sorted?",
                "Two conditions that both have to be true, and two columns to sort by",
                "WHERE with stock and price and AND between them, then ORDER BY stock, title",
              ],
            },
            {
              kind: "write",
              title: "Who owes money",
              prompt:
                '"Who still has to pay me, and how much altogether?" Give the name and the amount, one row for each customer, the largest amount on top. With the same amount, go by the name',
              lang: "sql",
              db: SHOP,
              show: ["customers", "orders"],
              solution:
                "SELECT customers.name, SUM(orders.total) AS owes\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.paid_on IS NULL\nGROUP BY customers.id, customers.name\nORDER BY owes DESC, customers.name",
              expected: "name | owes\nCitra | 27\nAna | 12\nBudi | 12",
              ordered: true,
              cases: [
                {
                  when: "Ana has a second order open, and another customer is called Ana too",
                  add: "UPDATE orders SET paid_on = NULL WHERE id = 1; INSERT INTO customers VALUES (6, 'Ana', 'Solo'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 14, NULL)",
                  expected:
                    "name | owes\nAna | 32\nCitra | 27\nAna | 14\nBudi | 12",
                },
              ],
              hints: [
                "The name and the amount are in two tables",
                "Leave out what's paid first, then add up per customer. Two customers can have the same name",
                "Join, WHERE with IS NULL, GROUP BY the id and the name, ORDER BY the sum with DESC and then the name",
              ],
            },
            {
              kind: "write",
              title: "Where to open next",
              prompt:
                '"In which cities did people order for more than 30 in all?" Give the city and the amount',
              lang: "sql",
              db: SHOP,
              folded: ["customers", "orders"],
              solution:
                "SELECT customers.city, SUM(orders.total) AS money\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.city\nHAVING SUM(orders.total) > 30",
              expected: "city | money\nBandung | 74",
              cases: [
                {
                  when: "Medan orders three small things and Makassar one big one",
                  add: "UPDATE orders SET total = 5 WHERE customer_id = 2; INSERT INTO orders VALUES (8, 2, '2026-03-10', 14, NULL), (9, 4, '2026-03-10', 50, NULL)",
                  expected: "city | money\nBandung | 74\nMakassar | 50",
                },
              ],
              hints: [
                "First get one row per city with its amount. Then look at which rows stay",
                "The 30 is about a whole city, and not about one order",
                "Join, GROUP BY the city, HAVING the sum over 30",
              ],
            },
            {
              kind: "write",
              title: "Dewi moved",
              prompt:
                '"Oh, and Dewi moved to Bandung. She\'s customer 4." Change it',
              lang: "sql",
              db: SHOP,
              show: ["customers"],
              solution: "UPDATE customers SET city = 'Bandung' WHERE id = 4",
              sim: "SELECT * FROM customers",
              expected:
                "id | name | city\n1 | Ana | Bandung\n2 | Budi | Medan\n3 | Citra | Bandung\n4 | Dewi | Bandung\n5 | Eko | NULL",
              cases: [
                {
                  when: "there's another Dewi",
                  add: "INSERT INTO customers VALUES (6, 'Dewi', 'Solo')",
                  expected:
                    "id | name | city\n1 | Ana | Bandung\n2 | Budi | Medan\n3 | Citra | Bandung\n4 | Dewi | Bandung\n5 | Eko | NULL\n6 | Dewi | Solo",
                },
              ],
              hints: [
                "This one changes a row instead of asking for it",
                "Make sure it's only this row. What does she say about it that nobody else has?",
                "UPDATE customers, SET the city, WHERE the id is 4",
              ],
            },
            {
              kind: "essay",
              title: "Seven customers",
              question:
                "A colleague ran this and told the owner that the shop has 7 customers. There are 5 rows in the customers table. Explain to them where the 7 comes from, who's missing, and how to count the customers.",
              db: SHOP,
              folded: ["customers", "orders"],
              code: {
                lang: "sql",
                src: "SELECT COUNT(*) AS customers\nFROM customers\nJOIN orders\n  ON orders.customer_id = customers.id",
                run: true,
              },
              points: [
                "A join gives a row for every match, so the 7 counts orders (customers with several orders are counted more than once)",
                "Customers without an order have no match, so they aren't counted at all (Dewi and Eko)",
                "To count customers, count the rows of the customers table without the join. COUNT(DISTINCT customers.id) after the join is also fine if they say it only counts customers who ordered",
              ],
              sample:
                "The join makes one row for every order that has a customer, so you counted 7 orders. Ana is in there three times. Dewi and Eko never ordered, so the join leaves them out and you didn't count them at all. If you want to know how many customers there are, just count the rows of the customers table, without the join. If you want to know how many of them ever ordered, keep the join and use COUNT(DISTINCT customers.id). That gives 3.",
            },
          ],
        },
      ],
    },
    intermediate,
    advanced,
  ],
})
