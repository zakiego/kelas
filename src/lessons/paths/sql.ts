import { definePath } from "../types"
import { advanced } from "./sql-advanced"
import { intermediate } from "./sql-intermediate"
import { SHOP } from "./sql-shop"

export const sql = definePath({
  slug: "sql",
  title: "SQL and databases",
  summary: "Get data out of a database, change it, and keep it right and fast",
  levels: [
    {
      id: "basic",
      goal: "get the right rows out of a database, count them, and change them",
      lessons: [
        {
          slug: "rows",
          title: "Rows and columns",
          summary:
            "See how a database keeps data in tables, and ask for a part of it",
          blocks: [
            {
              kind: "read",
              title: "A database keeps data in tables",
              body: "A bookshop has to remember its books, its customers and their orders. It keeps them in a database, a program that stores data and answers questions about it. The data is in tables, and each table is a list of one kind of thing.\n\nBelow you see the table `books`. Every row is one title in the shop. Every column is one fact about it, like the author or the price, and all rows have the same columns. So the first row says that Emma is by Austen, that it costs 8, and that there are 5 copies.\n\nThe `id` is a number that only one row in this table has. With it you can point at exactly one book, even when two have the same title.",
              db: SHOP,
              show: ["books"],
            },
            {
              kind: "quiz",
              title: "One more copy of Emma",
              question:
                "The shop gets one more copy of `Emma`. What has to change in this table?",
              db: SHOP,
              show: ["books"],
              options: [
                "A new row, because there's one more book",
                "The `stock` in the row of Emma, from 5 to 6",
                "A new column for the new copy",
                "Nothing, because Emma is already in there",
              ],
              answer: 1,
              why: "In this table, a row is a title and not a copy on the shelf, and Emma has a row already. The number of copies is a fact about that title. It's in the column `stock`, so only that number changes. With any table, first ask yourself what one row stands for",
            },
            {
              kind: "read",
              title: "SELECT asks for columns of a table",
              body: "You get data out of a database with SQL, a language for asking questions about tables. One such question is called a query.\n\n`SELECT` says which columns you want, with commas between them. `FROM` says which table they're in. So the query below asks for the title and the stock of all books. The answer is a table too. It has these two columns, and one row for each of the 6 books.\n\nFor the database it's the same if you write `SELECT` or `select`. Most people write SQL's own words in capitals, so you see quickly which words are SQL and which are names of tables and columns.",
              db: SHOP,
              code: {
                lang: "sql",
                src: "SELECT title, stock FROM books",
                run: true,
              },
            },
            {
              kind: "write",
              title: "Make a price list",
              prompt:
                "The shop wants a price list for its window. Write a query that gives the title and the price of every book, and no other columns",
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
                "A query says two things: which columns you want, and which table they're in",
                "The example in the text asks for the title and the stock. Which column do you need to swap?",
                "Write SELECT and the two columns with a comma between them, then FROM and the name of the table",
              ],
            },
            {
              kind: "sort",
              title: "Choose the right table for each fact",
              question:
                "The shop has three tables. In `books`, a row is one title. In `customers`, a row is one person. In `orders`, a row is one purchase. In which table should each of these facts be a column?",
              groups: ["books", "customers", "orders"],
              items: [
                {
                  text: "The city someone lives in",
                  group: 1,
                  why: "This is about a person. It stays the same, whatever they buy",
                },
                {
                  text: "The day something was paid",
                  group: 2,
                  why: "The same person can buy ten times, and each purchase is paid on its own day",
                },
                {
                  text: "The name of the writer",
                  group: 0,
                  why: "This is about the title. It's true even when nobody ever buys it",
                },
                {
                  text: "How much someone had to pay last Monday",
                  group: 2,
                  why: "This is about one purchase. The same person can pay something else on Friday",
                },
                {
                  text: "How many copies are left on the shelf",
                  group: 0,
                  why: "Each title has its own number of copies. Who bought the other ones doesn't matter for that",
                },
                {
                  text: "Someone's phone number",
                  group: 1,
                  why: "A phone number is about a person. It's the same for everything they buy",
                },
              ],
              hint: "What is this a fact about: one title, one person, or one purchase?",
            },
          ],
        },
        {
          slug: "where",
          title: "Choose rows with WHERE",
          summary: "Get only the rows that fit a condition",
          blocks: [
            {
              kind: "read",
              title: "WHERE keeps the rows that fit",
              body: "Often you don't need all rows. After `WHERE` you write a condition, and the database checks it for every row. When it's true, the row is in the answer. When it isn't, the row is left out. The query below asks for books that cost more than 10, so 3 of the 6 books are left.\n\nYou can compare with `=`, `<>` (not equal), `<`, `>`, `<=` (less than or equal) and `>=` (greater than or equal).\n\nText goes in single quotes, like `title = 'Emma'`. A number has no quotes. Text has to be exactly the same, so `'emma'` doesn't find Emma. MySQL usually isn't that strict, and ignores the difference between capitals and small letters.",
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
              title: "Find the books that are sold out",
              prompt:
                "Someone wants to order new copies from the publisher. Give the titles of all books that are sold out, and only the titles",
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
                "The condition can be about a column that isn't in the answer",
                "Which column has the number of copies? And which number is in it when a book is sold out?",
                "SELECT the title FROM books, and compare stock with 0 after WHERE",
              ],
            },
            {
              kind: "quiz",
              title: "Count the books that cost less than 12",
              question: "How many rows does this query give?",
              db: SHOP,
              show: ["books"],
              code: {
                lang: "sql",
                src: "SELECT title\nFROM books\nWHERE price < 12",
              },
              options: ["3", "5", "6", "1"],
              answer: 0,
              why: "Only Emma (8), Persuasion (9) and Walden (7) cost less than 12. Dracula and Frankenstein cost exactly 12, and 12 isn't less than 12. With `<=` you'd get those two as well, so 5 rows",
            },
            {
              kind: "write",
              title: "Find all books by one writer",
              prompt:
                "A reading club wants to read Austen this month. Give the title and the stock of all books by Austen",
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
                "The condition is about the writer. Which column has that?",
                "Austen is a text and not the name of a column. How do you show that to the database?",
                "After WHERE, compare author with 'Austen', in single quotes",
              ],
            },
            {
              kind: "write",
              title: "Books for a voucher of 12",
              prompt:
                "A customer has a voucher that's worth 12. Give the title and the price of every book they can get with it without paying extra",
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
                "First go through the list yourself. Which books could you give for this voucher?",
                "What about a book that costs exactly 12?",
                "You need the sign for less than or equal to",
              ],
            },
          ],
        },
        {
          slug: "conditions",
          title: "Combine conditions with AND and OR",
          summary:
            "Use more than one condition, and brackets when you mix them",
          blocks: [
            {
              kind: "read",
              title: "AND needs both, OR needs one",
              body: 'You can write two conditions in one `WHERE`. With `AND`, both have to be true for a row. With `OR`, it\'s enough when one of them is true.\n\nBe careful with the word "and" in a question. "The customers from Medan and Makassar" sounds like an `AND`. But the database checks one row at a time, and no customer has two cities in one row. So with `AND` you\'d get nothing.\n\nThe question means that the city is Medan or that it\'s Makassar, so you need `OR`. The query below gives Budi from Medan and Dewi from Makassar. You have to write the whole comparison on both sides, so `city =` is there twice.',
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
              title: "Find a book to take home today",
              prompt:
                "A customer has a voucher that's worth 12, and wants to take the book home today. Give the title and the price of every book they can choose, without paying extra",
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
                "There are two reasons why a book can't be chosen. Which columns are they about?",
                "A book has to pass both checks. Which word do you need for that, AND or OR?",
                "After WHERE, write the condition for the price, then AND, then the condition for the stock",
              ],
            },
            {
              kind: "write",
              title: "Find customers in two cities",
              prompt:
                "The shop sends a flyer to its customers in Bandung and in Medan. Give their names and cities",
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
                "Look at one customer. What has to be true about that row to send them a flyer?",
                "Do you get no rows? Then your query asks for people who live in two cities at the same time",
                "Write the whole comparison twice, once for each city, with OR between them",
              ],
            },
            {
              kind: "read",
              title: "AND is worked out before OR",
              body: "When you use `AND` and `OR` together, the database works out `AND` first, like × before + in a sum. The query below looks like it asks for books over 10 by Austen or Shelley. But the database reads it as: all books by Austen, or books by Shelley that cost more than 10.\n\nSo Emma for 8 and Persuasion for 9 are in the answer too, because the price is only checked for Shelley.\n\nWith brackets you say what belongs together, and that part is worked out first. With brackets around the two writers, the price is checked for both of them, and only Frankenstein for 12 is left. When you mix `AND` and `OR`, always add brackets, so nobody has to guess what you mean.",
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
              title: "Books for the table by the door",
              prompt:
                "The table by the door is for books by Austen or Melville. A book that's sold out can't be on it. Give the titles of the books that can go there",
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
                "There are three conditions here, and two of them belong together. Which two?",
                "Is there a sold-out book in your answer? Then the stock is only checked for one of the two writers",
                "Put brackets around the part with the two writers. After that, write AND and the condition for the stock",
              ],
            },
          ],
        },
        {
          slug: "null",
          title: "NULL means a value is missing",
          summary: "Find the rows where something isn't filled in",
          blocks: [
            {
              kind: "read",
              title: "NULL isn't a zero or an empty text",
              body: "Below is the table `orders`. Every row is one order, and `customer_id` is the `id` of the customer who made it. In `paid_on` is the day when the order was paid.\n\nSome orders aren't paid yet, so there's no day to put there. A 0 isn't a day, and an empty text isn't one either. For this, databases have `NULL`. It isn't a value itself. It says that the value is missing or not known. In the table, `paid_on` is `NULL` for the orders 3, 5 and 7.\n\n`NULL` also isn't the same as zero. A price of 0 means that a book is free, and a price of `NULL` means that nobody filled in the price.",
              db: SHOP,
              show: ["orders"],
            },
            {
              kind: "quiz",
              title: "Search for orders that aren't paid",
              question:
                "Someone wants to see the orders that aren't paid. What does this query give?",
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
              why: "The condition isn't true for any row, not even for the three orders with `NULL` in `paid_on`. The next step explains why. The database shows no error, and that makes this mistake dangerous: an empty answer looks like everyone has paid",
            },
            {
              kind: "read",
              title: "Find missing values with IS NULL",
              body: "Imagine that you don't know Ana's birthday, and you don't know Budi's. Do they have the same birthday? You can't say yes or no. SQL works the same way: when you compare something with `NULL`, the result isn't true or false, but unknown. That goes for `=` and for `<>`, and even for `NULL = NULL`.\n\n`WHERE` only keeps a row when the condition is true. Unknown isn't true, so the row is left out.\n\nThat's why SQL has another way to check this. `paid_on IS NULL` is true when there's no value, and `paid_on IS NOT NULL` is true when there is one. The query below gives the three orders that aren't paid.",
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
              title: "Find the orders that are paid",
              prompt:
                "Give the `id` and the `total` of every order that's paid",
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
                "An order that's paid has a day in one of its columns. It doesn't matter which day",
                "Comparing with `<> NULL` gives unknown for every row, so you get no rows. You need the other way to check",
                "Look at the text above for the check with NOT in it, and use it on the column paid_on",
              ],
            },
            {
              kind: "write",
              title: "Find everyone outside Bandung",
              prompt:
                "The shop in Bandung is closing, and every customer who doesn't live in that city gets a letter. Eko never told the shop where he lives, and he has to get a letter too. Give the names",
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
                "First ask for everyone whose city isn't Bandung. Who's missing from the answer?",
                "For Eko the city is NULL. A comparison with that gives unknown, so his row is left out",
                "You need two conditions with OR between them. The second one is for people without a city, like Eko",
              ],
            },
          ],
        },
        {
          slug: "sort",
          title: "Sort rows and keep the first few",
          summary:
            "Put rows in order with ORDER BY, and cut the list with LIMIT",
          blocks: [
            {
              kind: "read",
              title: "Without ORDER BY, rows can come in any order",
              body: "A table has no fixed order, so without `ORDER BY` the rows of an answer can come in any order. `ORDER BY price` sorts them from the lowest price to the highest. With `DESC` behind it, they go from high to low.\n\nYou can add a second column. It only counts for rows where the first one is the same. In the query below, Dracula and Frankenstein both cost 12, so there the `title` decides, and Dracula goes first.\n\n`LIMIT 3` keeps the first three rows after sorting. You write it at the end of the query.\n\nWhere rows with `NULL` go is different in each database: some put them first, and others put them last.",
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
              title: "Show the three newest orders",
              prompt:
                "A screen in the back of the shop shows the three newest orders, with the newest one on top. Give their `id` and `day`",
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
                  when: "an old order is typed in late, so a higher id isn't always a newer order",
                  add: "INSERT INTO orders VALUES (8, 4, '2026-03-01', 9, NULL), (9, 2, '2026-03-12', 9, NULL)",
                  expected:
                    "id | day\n9 | 2026-03-12\n7 | 2026-03-09\n6 | 2026-03-08",
                },
              ],
              hints: [
                "Which column tells you when an order was made? The days start with the year, so sorting them as text also puts them in order of time",
                "With the newest on top, the days go from high to low",
                "Use ORDER BY with the day and DESC, and LIMIT after that",
              ],
            },
            {
              kind: "quiz",
              title: "A page without ORDER BY",
              question:
                "A page shows orders with a query that has no `ORDER BY`. For a year, they always came back sorted by `id`. What does that tell you about tomorrow?",
              options: [
                "They'll be sorted again, because rows are stored in the order of their id",
                "They'll be sorted again, because the database remembers the order you asked for before",
                "They'll be sorted again, as long as nobody deletes a row",
                "Nothing. The same rows can come in another order",
              ],
              answer: 3,
              why: "Without `ORDER BY`, the database gives you the rows in the way that's fastest for it. That can change when there's more data, when someone adds an index, which makes searching faster, or with a new version of the database. So when the order matters for your page, write `ORDER BY`",
            },
            {
              kind: "write",
              title: "Sort the price list",
              prompt:
                "Make a price list that goes from cheap to expensive. When books have the same price, sort those by title, in the order of the alphabet. Give the `title` and the `price`",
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
                "Two books cost 12. When you only sort by price, nothing says which of them goes first",
                "You can sort by more than one column. The second one is only used where the first one is the same",
                "After ORDER BY, write both columns with a comma between them, and the price first",
              ],
            },
            {
              kind: "write",
              title: "The most expensive book to take home",
              prompt:
                "Someone wants to buy the most expensive book that they can take home right now. When two cost the same, take the one that comes first in the alphabet. Give its `title`",
              lang: "sql",
              db: SHOP,
              show: ["books"],
              solution:
                "SELECT title\nFROM books\nWHERE stock > 0\nORDER BY price DESC, title\nLIMIT 1",
              expected: "title\nMoby Dick",
              cases: [
                {
                  when: "the most expensive book is sold out, and the next two cost the same",
                  add: "UPDATE books SET stock = 0 WHERE id = 4; INSERT INTO books VALUES (7, 'Dubliners', 'Joyce', 12, 2)",
                  expected: "title\nDubliners",
                },
              ],
              hints: [
                "Do it in two parts: which books can they take home, and which of those comes first when you sort them?",
                "Choose the rows first and sort them after that. You also write them in that order",
                "The parts go in this order: SELECT, FROM, WHERE, ORDER BY, LIMIT. You only need one row",
              ],
            },
          ],
        },
        {
          slug: "groups",
          title: "Count and add up rows",
          summary:
            "Get one number from many rows, or one number for each group",
          blocks: [
            {
              kind: "read",
              title: "COUNT and SUM give one row for the whole table",
              body: "So far, the answer had rows from the table. With `COUNT` and `SUM` you get a number about many rows at once. `COUNT(*)` counts the rows, and `SUM(total)` adds up all numbers in the column `total`.\n\nWith a column in it, `COUNT` only counts rows that have a value there. So `COUNT(paid_on)` leaves out the rows where `paid_on` is `NULL`.\n\nThe query below gives one row with three numbers. There are 7 orders, and 4 of them are paid. The totals of all 7 add up to 101. With `AS` you choose the name of a column in the answer, here `orders`, `paid` and `money`.",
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
              title: "Add up what isn't paid yet",
              prompt:
                "How much money does the shop still have to get? Give one number: the totals of all orders that aren't paid yet, added up",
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
                "First choose the right rows, then add up their totals. You can do both in one query",
                "In the lesson about NULL you found the orders that aren't paid. Which condition did you use there?",
                "Write SUM with the column between brackets after SELECT, and the condition with IS NULL after WHERE",
              ],
            },
            {
              kind: "read",
              title: "GROUP BY makes one row for each group",
              body: "Often you don't want one number for the whole table, but one for each writer or each customer. `GROUP BY author` puts the rows with the same author together in a group. In the answer, every group is one row.\n\nThe query below makes 5 groups out of the 6 books. Austen has 2 books, so that row says 2. The other four writers have 1 book each.\n\nAfter `SELECT` you can use two kinds of things. One is the column you group by, here `author`. The other is something about the whole group, like `COUNT(*)`, `SUM(price)`, or `MAX(price)` for the highest price in it.",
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
              title: "A query that most databases refuse",
              question:
                "Most databases give an error for this query. What's the problem with it?",
              db: SHOP,
              folded: ["books"],
              code: {
                lang: "sql",
                src: "SELECT author, title, COUNT(*)\nFROM books\nGROUP BY author",
              },
              options: [
                "Austen has two titles, but the group of Austen is only one row in the answer",
                "`COUNT(*)` counts all books, so it can't be in one row with a writer and a title",
                "`GROUP BY` only works with numbers, and a writer is text",
                "The groups have no order, so the database doesn't know which one goes first",
              ],
              answer: 0,
              why: "Each group is one row, and that row has room for one title. The group of Austen has two, Emma and Persuasion, and the query doesn't say which one to show. SQLite, the database in these lessons, just picks one. Kelas refuses the query, like Postgres does",
            },
            {
              kind: "write",
              title: "Orders and money for each customer",
              prompt:
                "For every `customer_id` in the table, give the number of orders that customer made, and the sum of their totals",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT customer_id, COUNT(*) AS orders, SUM(total) AS money\nFROM orders\nGROUP BY customer_id",
              expected:
                "customer_id | orders | money\n1 | 3 | 39\n2 | 2 | 27\n3 | 2 | 35",
              cases: [
                {
                  when: "customer 4 makes two orders on one day",
                  add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 30, NULL), (9, 4, '2026-03-10', 30, NULL)",
                  expected:
                    "customer_id | orders | money\n1 | 3 | 39\n2 | 2 | 27\n3 | 2 | 35\n4 | 2 | 60",
                },
              ],
              hints: [
                "Which rows belong together in one group here? And what do you want to know about a group?",
                "You need three columns: the one you group by, a count and a sum",
                "Use GROUP BY customer_id. After SELECT, write that same column, COUNT(*) and SUM(total)",
              ],
            },
            {
              kind: "write",
              title: "Orders and paid orders for each customer",
              prompt:
                "For every `customer_id`, give the number of orders that customer made, and next to it how many of those are paid",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT customer_id, COUNT(*) AS orders, COUNT(paid_on) AS paid\nFROM orders\nGROUP BY customer_id",
              expected:
                "customer_id | orders | paid\n1 | 3 | 2\n2 | 2 | 1\n3 | 2 | 1",
              cases: [
                {
                  when: "one customer hasn't paid anything yet, and another one pays twice on one day",
                  add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 30, NULL), (9, 2, '2026-03-10', 5, '2026-03-05')",
                  expected:
                    "customer_id | orders | paid\n1 | 3 | 2\n2 | 3 | 2\n3 | 2 | 1\n4 | 1 | 0",
                },
              ],
              hints: [
                "If you use WHERE for the paid orders, the others are gone, and you need them for the first number",
                "There are two ways to use COUNT. One of them leaves out rows where a column is NULL",
                "COUNT(*) counts all rows of the group. Put the column with the day it was paid in a second COUNT",
              ],
            },
          ],
        },
        {
          slug: "having",
          title: "Choose groups with HAVING",
          summary: "WHERE checks single rows, and HAVING checks whole groups",
          blocks: [
            {
              kind: "read",
              title: "HAVING is a condition for groups",
              body: "Imagine that you want to know which writers have more than one title in the shop. `WHERE COUNT(*) > 1` gives an error. `WHERE` checks one row at a time, and that happens before the groups are made, so there's nothing to count yet.\n\n`HAVING` is also a condition, but for a whole group. The database checks it after `GROUP BY`, and leaves out the groups that don't fit. The query below makes 5 groups, and only the group of Austen has more than one row.\n\nSo the database works in this order: `WHERE` chooses rows, `GROUP BY` makes groups of the rows that are left, and `HAVING` chooses groups. You write them in the same order.",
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
              title: "Check a row or a whole group",
              question:
                "Each of these is a condition in a query. Where does it go?",
              groups: ["WHERE", "HAVING"],
              items: [
                {
                  text: "Only count orders from March",
                  group: 0,
                  why: "Every order has its own day, so you can check each order by itself",
                },
                {
                  text: "Only customers who ordered at least twice",
                  group: 1,
                  why: "One order doesn't tell you how many others there are. You have to count them first",
                },
                {
                  text: "Only orders over 20",
                  group: 0,
                  why: "The total is in the row of the order itself, so nothing has to be added up",
                },
                {
                  text: "Only customers who spent over 20 on all their orders together",
                  group: 1,
                  why: "No row has that amount in it. You only know it after adding up all orders of a customer",
                },
                {
                  text: "Only writers whose cheapest book costs over 10",
                  group: 1,
                  why: "To know the cheapest book of a writer, you have to look at all books by that writer",
                },
                {
                  text: "Leave out the books that are sold out",
                  group: 0,
                  why: "The stock is in the row of the book, so you can check each book by itself",
                },
              ],
              hint: "Can you check this when you see only one row, or do you need the other rows too?",
            },
            {
              kind: "write",
              title: "Find customers with three orders or more",
              prompt:
                "Every customer who made three orders or more gets a card. Give their `customer_id` and the number of orders they made",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT customer_id, COUNT(*) AS orders\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 3",
              expected: "customer_id | orders\n1 | 3",
              cases: [
                {
                  when: "customer 2 makes two more orders",
                  add: "INSERT INTO orders VALUES (8, 2, '2026-03-10', 30, NULL), (9, 2, '2026-03-11', 5, NULL)",
                  expected: "customer_id | orders\n1 | 3\n2 | 4",
                },
              ],
              hints: [
                "First make a group for each customer. After that, decide which groups stay",
                "You have to check the number of rows in a group, and you only know that after GROUP BY",
                "Use GROUP BY with the customer, and then HAVING with a count that's 3 or more",
              ],
            },
            {
              kind: "quiz",
              title: "Find the question behind a query",
              question: "Which question does this query answer?",
              code: {
                lang: "sql",
                src: "SELECT customer_id\nFROM orders\nWHERE total > 10\nGROUP BY customer_id\nHAVING COUNT(*) > 1",
              },
              options: [
                "Who has more than one order, and spent more than 10 in total?",
                "Who has more than one order, with at least one of them over 10?",
                "Who has more than one order over 10?",
                "Who only has orders over 10?",
              ],
              answer: 2,
              why: "`WHERE` comes first, so all orders of 10 or less are gone before the groups are made. After that, `COUNT(*)` only counts orders over 10, and there have to be at least two. For the first two options, the small orders would have to be counted too",
            },
            {
              kind: "write",
              title: "Find customers who owe more than 12",
              prompt:
                "Some orders aren't paid yet. A customer gets a reminder when their unpaid orders add up to more than 12. Give the `customer_id` and the amount they owe",
              lang: "sql",
              db: SHOP,
              show: ["orders"],
              solution:
                "SELECT customer_id, SUM(total) AS owes\nFROM orders\nWHERE paid_on IS NULL\nGROUP BY customer_id\nHAVING SUM(total) > 12",
              expected: "customer_id | owes\n3 | 27",
              cases: [
                {
                  when: "customer 1 has two small orders that aren't paid, and customer 4 owes 13",
                  add: "UPDATE orders SET paid_on = NULL WHERE id = 6; INSERT INTO orders VALUES (8, 4, '2026-03-10', 13, NULL)",
                  expected: "customer_id | owes\n1 | 19\n3 | 27\n4 | 13",
                },
              ],
              hints: [
                "There are two conditions here. One is about a single order, and the other is about everything a customer owes",
                "Paid orders can't be in the sum, so you have to leave them out before the groups are made",
                "Use WHERE for the orders that aren't paid, GROUP BY for the customer, and HAVING for the sum",
              ],
            },
          ],
        },
        {
          slug: "join",
          title: "Combine two tables with JOIN",
          summary: "Put every order next to the customer who made it",
          blocks: [
            {
              kind: "read",
              title: "JOIN puts matching rows side by side",
              body: "An order only has the number of its customer, in `customer_id`. The name is in the table `customers`. That way the name is stored once, and not again in every order.\n\n`JOIN` combines the two tables. It puts each order side by side with its customer, as one row. After `ON` you write when two rows belong together. Here that's when the `id` of the customer is the same as the `customer_id` of the order.\n\nBoth tables have a column called `id`, so you write the table in front: `orders.id` or `customers.id`.\n\nIn the drawing, each parcel is an order, and the number on it is the `customer_id`. Each photo is one row of the answer.",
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
              title: "Make a list for packing the parcels",
              prompt:
                "Someone packs the parcels, and needs to know who they're for. For every order, give the `id` of the order, and the name and the city of the customer",
              lang: "sql",
              db: SHOP,
              show: ["orders", "customers"],
              solution:
                "SELECT orders.id, customers.name, customers.city\nFROM orders\nJOIN customers ON customers.id = orders.customer_id",
              expected:
                "id | name | city\n1 | Ana | Bandung\n2 | Citra | Bandung\n3 | Ana | Bandung\n4 | Budi | Medan\n5 | Citra | Bandung\n6 | Ana | Bandung\n7 | Budi | Medan",
              cases: [
                {
                  when: "Eko makes an order",
                  add: "INSERT INTO orders VALUES (8, 5, '2026-03-10', 30, NULL)",
                  expected:
                    "id | name | city\n1 | Ana | Bandung\n2 | Citra | Bandung\n3 | Ana | Bandung\n4 | Budi | Medan\n5 | Citra | Bandung\n6 | Ana | Bandung\n7 | Budi | Medan\n8 | Eko | NULL",
                },
              ],
              hints: [
                "Take one order and find its customer yourself: which number do you look up in the other table?",
                "After ON you compare two columns, one from each table. Both have to hold the number of a customer",
                "Write FROM orders JOIN customers ON, and after that customers.id = orders.customer_id",
              ],
            },
            {
              kind: "quiz",
              title: "Check a join that gives no error",
              question:
                "This query gives no error, and the answer is a neat list of names. But something is wrong. What is it?",
              db: SHOP,
              folded: ["orders", "customers"],
              code: {
                lang: "sql",
                src: "SELECT orders.id, customers.name\nFROM orders\nJOIN customers\n  ON customers.id = orders.id",
                run: true,
              },
              options: [
                "Nothing, both sides of `ON` are an id, so every order finds its customer",
                "Order 1 goes with customer 1, and order 2 with customer 2, but they didn't make those orders",
                "The names are in customers, so that table has to come after `FROM`, and orders after `JOIN`",
                "There are more orders than customers, so the last orders get a wrong name",
              ],
              answer: 1,
              why: "This `ON` compares the number of an order with the number of a customer, and those have nothing to do with each other. Order 2 was made by customer 3, Citra, but here it says Budi. Orders 6 and 7 are missing, because no customer has the number 6 or 7. The database can't see that you meant something else, so always check one row yourself before you trust a join",
            },
            {
              kind: "write",
              title: "Get names for the unpaid orders",
              prompt:
                "The shop wants to call everyone who still has to pay. For every order that isn't paid yet, give the name of the customer and the `total`",
              lang: "sql",
              db: SHOP,
              show: ["orders", "customers"],
              solution:
                "SELECT customers.name, orders.total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.paid_on IS NULL",
              expected: "name | total\nAna | 12\nCitra | 27\nBudi | 12",
              cases: [
                {
                  when: "Ana pays for order 3, and Dewi has a small order that isn't paid",
                  add: "UPDATE orders SET paid_on = '2026-03-10' WHERE id = 3; INSERT INTO orders VALUES (8, 4, '2026-03-10', 6, NULL)",
                  expected: "name | total\nCitra | 27\nBudi | 12\nDewi | 6",
                },
              ],
              hints: [
                "First write only the join, and look at the rows it gives. Which of those do you need?",
                "You can use the answer of a join like one big table, so WHERE works on it as before",
                "WHERE goes below the JOIN and its ON. Check there if the column with the day it was paid IS NULL",
              ],
            },
            {
              kind: "write",
              title: "Add up the money for each city",
              prompt:
                "The owner wants to know which cities the money comes from. Give every city that has orders, and the sum of the totals of all orders from there",
              lang: "sql",
              db: SHOP,
              show: ["orders", "customers"],
              solution:
                "SELECT customers.city, SUM(orders.total) AS money\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.city",
              expected: "city | money\nBandung | 74\nMedan | 27",
              cases: [
                {
                  when: "Dewi from Makassar orders for the same amount twice",
                  add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 30, NULL), (9, 4, '2026-03-11', 30, NULL)",
                  expected:
                    "city | money\nBandung | 74\nMakassar | 60\nMedan | 27",
                },
              ],
              hints: [
                "The money is in one table and the city in the other. So you have to combine them first",
                "Once every order has a city next to it, you want one row for each city. Which word makes groups?",
                "Join the two tables, use GROUP BY with the city, and take the SUM of the total",
              ],
            },
          ],
        },
        {
          slug: "join-rows",
          title: "Count correctly after a join",
          summary:
            "See why a customer can be in the answer three times, or not at all",
          blocks: [
            {
              kind: "read",
              title: "A join gives one row for each match",
              body: "It's easy to think that a join keeps the rows of the first table and only adds columns to them. But it makes one row for every match, so for every two rows that fit the `ON`.\n\nThe query below starts with `customers`, a table with 5 rows. Still, the answer has 7 rows, one for each order. Ana has three orders, so she's in there three times. Dewi and Eko never ordered, so they have no match, and they aren't in the answer at all.\n\nIt doesn't matter here which table you write first. With `FROM orders JOIN customers` you get the same 7 matches.",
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
              title: "Predict the number of rows",
              question:
                "Ana makes two more orders. Now there are 5 customers and 9 orders. How many rows does the same join give?",
              options: [
                "5, one for every customer",
                "9, one for every order",
                "14, the rows of both tables together",
                "45, every customer with every order",
              ],
              answer: 1,
              why: "Every order has exactly one customer, so every order gives one match, and 9 orders give 9 rows. The number of customers doesn't change that. You'd only get 45 when every customer is put next to every order, and the `ON` prevents that here",
            },
            {
              kind: "read",
              title: "DISTINCT counts every customer once",
              body: "After a join, `COUNT(*)` counts the matches. Ana has three, so she's counted three times. To count the customers themselves, you need `DISTINCT`, which leaves out doubles.\n\nAfter this join, the column `customers.id` has the numbers 1, 1, 1, 2, 2, 3 and 3. `COUNT(DISTINCT customers.id)` counts each different number once, and that gives 3. So the query below says that there are 7 matches, made by 3 people.\n\nUse the `id` for this, and not the name. When two customers are both called Ana, a count of the names sees them as one person.",
              db: SHOP,
              code: {
                lang: "sql",
                src: "SELECT COUNT(*) AS matches,\n  COUNT(DISTINCT customers.id) AS people\nFROM customers\nJOIN orders\n  ON orders.customer_id = customers.id",
                run: true,
              },
            },
            {
              kind: "write",
              title: "Count the orders of each customer by name",
              prompt:
                "Give the `id` and the `name` of every customer who made an order, and the number of orders they made. Two customers can have the same name, so group by both columns, with a comma between them",
              lang: "sql",
              db: SHOP,
              show: ["customers", "orders"],
              solution:
                "SELECT customers.id, customers.name, COUNT(*) AS orders\nFROM customers\nJOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.id, customers.name",
              expected:
                "id | name | orders\n1 | Ana | 3\n2 | Budi | 2\n3 | Citra | 2",
              cases: [
                {
                  when: "another customer called Ana makes an order",
                  add: "INSERT INTO customers VALUES (6, 'Ana', 'Solo'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 30, NULL)",
                  expected:
                    "id | name | orders\n1 | Ana | 3\n2 | Budi | 2\n3 | Citra | 2\n6 | Ana | 1",
                },
              ],
              hints: [
                "Write the join first. It gives one row for each order, and those are the rows you want to count",
                "You need one group for each customer. If you only group by name, two people called Ana end up in the same group",
                "Use GROUP BY with the id and the name. After SELECT, write those two and COUNT(*)",
              ],
            },
            {
              kind: "write",
              title: "Count the buyers in each city",
              prompt:
                "For every city that has orders, give the number of customers there who ordered something. A customer with three orders still counts as one",
              lang: "sql",
              db: SHOP,
              show: ["customers", "orders"],
              solution:
                "SELECT customers.city, COUNT(DISTINCT customers.id) AS buyers\nFROM customers\nJOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.city",
              expected: "city | buyers\nBandung | 2\nMedan | 1",
              cases: [
                {
                  when: "Dewi makes an order, and so does a second Budi from Medan",
                  add: "INSERT INTO customers VALUES (6, 'Budi', 'Medan'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 30, NULL), (9, 4, '2026-03-11', 9, NULL)",
                  expected:
                    "city | buyers\nBandung | 2\nMakassar | 1\nMedan | 2",
                },
              ],
              hints: [
                "There are five orders from Bandung, but those weren't made by five different customers",
                "Make a group for each city. What do you have to count in a group, rows or people?",
                "Use COUNT(DISTINCT ...) with the id of the customer in it, and GROUP BY with the city",
              ],
            },
          ],
        },
        {
          slug: "change",
          title: "Change and delete rows",
          summary: "See why UPDATE and DELETE need a WHERE",
          blocks: [
            {
              kind: "read",
              title: "UPDATE changes every row that fits",
              body: "`UPDATE` changes rows that are in a table already. After `SET` you write the column and its new value. After `WHERE` you write which rows to change. The query below makes book 3 cost 1 more. On the right side of `SET`, `price` is the price before the change, so 9 becomes 10.\n\nEvery row that fits is changed. Without `WHERE` that's the whole table, and the database doesn't ask if you're sure. That's why many people first run a `SELECT` with the same `WHERE`, to see which rows they'll change.\n\nIn the drawing, the note is the query. The stamp puts the new price on every book that fits.",
              figure: "price-stamp",
              code: {
                lang: "sql",
                src: "UPDATE books\nSET price = price + 1\nWHERE id = 3",
              },
            },
            {
              kind: "write",
              title: "Make one book cheaper",
              prompt:
                "Walden, book 6, gets cheaper: from now on it costs 5. Change the price, and don't change any other book",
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
                "Say which table you change, what the new value is, and which row it's for. You write them in that order too",
                "How do you point at exactly one row? Use something that no other row has",
                "UPDATE the table, SET the price to 5, WHERE the id is 6",
              ],
            },
            {
              kind: "quiz",
              title: "Get the old prices back",
              question:
                "Someone ran this query on the real shop by mistake, and now every book costs 9. How can they get the old prices back?",
              code: { lang: "sql", src: "UPDATE books SET price = 9" },
              options: [
                "Run the query again, this time with a `WHERE`",
                "Tell the database to undo the last query",
                "From a backup, or from another place where the prices are written down",
                "Restart the database, because it keeps the old rows until then",
              ],
              answer: 2,
              why: "The 9 was written over the old prices, and that was final right away. So the database doesn't have them anymore, and you need another place that does. There's a way to make a change that you can still take back, called a transaction, but you have to start it before the change. You'll learn that in Intermediate",
            },
            {
              kind: "write",
              title: "Take one copy off the stock",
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
                  when: "there are 13 copies, and there's another edition of Moby Dick",
                  add: "UPDATE books SET stock = 13 WHERE id = 4; INSERT INTO books VALUES (7, 'Moby Dick', 'Melville', 9, 8)",
                  expected:
                    "id | title | price | stock\n1 | Emma | 8 | 5\n2 | Dracula | 12 | 0\n3 | Persuasion | 9 | 2\n4 | Moby Dick | 15 | 12\n5 | Frankenstein | 12 | 1\n6 | Walden | 7 | 4\n7 | Moby Dick | 9 | 8",
                },
              ],
              hints: [
                "The stock is 3 now, so writing 2 would work today. What if it's another number tomorrow?",
                "On the right side of SET you can use the column itself, with the value it has now",
                "SET stock to stock minus 1, for the row with id 4",
              ],
            },
            {
              kind: "read",
              title: "DELETE removes whole rows",
              body: "`DELETE FROM` removes rows from a table. It always takes the whole row, so you don't name any columns, only the table and a `WHERE`. The query below removes order 7.\n\nHere too, every row that fits is gone. Without `WHERE`, the table is empty afterwards. So run a `SELECT` with the same `WHERE` first.\n\nOften you want to delete everything from before or after a certain day. In this shop, a day is written like `'2026-03-05'`. You can compare that with `<` and `>`, because the year comes first, then the month, and then the day. So `day > '2026-03-05'` is true for every day after 5 March.",
              code: {
                lang: "sql",
                src: "DELETE FROM orders\nWHERE id = 7",
              },
            },
            {
              kind: "write",
              title: "Delete orders that aren't real",
              prompt:
                "Someone tried out the new website, and made orders that aren't real. Those are all the orders from before 8 March 2026 that aren't paid. Delete them from the table",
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
                  when: "an order from 8 March isn't paid, and an older order was typed in late",
                  add: "UPDATE orders SET paid_on = NULL WHERE id = 6; INSERT INTO orders VALUES (8, 2, '2026-03-01', 5, NULL)",
                  expected:
                    "id | day | paid_on\n1 | 2026-03-02 | 2026-03-02\n2 | 2026-03-03 | 2026-03-05\n4 | 2026-03-05 | 2026-03-05\n6 | 2026-03-08 | NULL\n7 | 2026-03-09 | NULL",
                },
              ],
              hints: [
                "First think of the SELECT that shows these orders. Which rows should it give?",
                "Two things have to be true about an order: it isn't paid, and its day is before 8 March",
                "DELETE FROM the table, WHERE the day it was paid IS NULL, AND the day of the order is before '2026-03-08'",
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Monday at the bookshop",
          summary: "Answer the owner's questions with your own queries",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "The owner has questions about the shop",
              body: "It's Monday, and the owner of a small bookshop wants to know how the shop is doing. The answers are in the database, but she can't write SQL. So you write the queries for her.\n\nThere are three tables: `books`, `customers` and `orders`. An order has the number of its customer in `customer_id`, and `paid_on` is `NULL` when it isn't paid yet.\n\nShe's going to use your queries again next week. So they have to give the right answer today, and also when there are other rows in the tables.",
            },
            {
              kind: "write",
              title: "Books that are almost gone",
              prompt:
                '"Which books are almost gone? I mean two copies or fewer. Leave out the ones that cost more than 12, because they sell too slowly." Give the title and the stock, with the fewest copies on top. When the stock is the same, sort by title',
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
                "Take her question apart: which books does she want to see, and how should they be sorted?",
                "There are two conditions that both have to be true, and two columns to sort by",
                "Use WHERE with a condition for stock, AND, and a condition for price. Then ORDER BY stock, title",
              ],
            },
            {
              kind: "write",
              title: "Customers who still have to pay",
              prompt:
                '"Who still has to pay me, and how much in total?" Give the name and the amount, with one row for each customer and the largest amount on top. When the amounts are the same, sort by name',
              lang: "sql",
              db: SHOP,
              show: ["customers", "orders"],
              solution:
                "SELECT customers.name, SUM(orders.total) AS owes\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.paid_on IS NULL\nGROUP BY customers.id, customers.name\nORDER BY owes DESC, customers.name",
              expected: "name | owes\nCitra | 27\nAna | 12\nBudi | 12",
              ordered: true,
              cases: [
                {
                  when: "Ana has a second unpaid order, and another customer is also called Ana",
                  add: "UPDATE orders SET paid_on = NULL WHERE id = 1; INSERT INTO customers VALUES (6, 'Ana', 'Solo'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 14, NULL)",
                  expected:
                    "name | owes\nAna | 32\nCitra | 27\nAna | 14\nBudi | 12",
                },
              ],
              hints: [
                "The name is in one table, and the amounts are in another. What do you need first?",
                "Leave out the paid orders first, and then add up for each customer. Two customers can have the same name",
                "Join the tables, use WHERE with IS NULL, and GROUP BY with the id and the name. Then ORDER BY the sum with DESC, and after it the name",
              ],
            },
            {
              kind: "write",
              title: "Cities that ordered for more than 30",
              prompt:
                '"I want to open a second shop. In which cities do all orders together come to more than 30?" Give the city and the amount',
              lang: "sql",
              db: SHOP,
              folded: ["customers", "orders"],
              solution:
                "SELECT customers.city, SUM(orders.total) AS money\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.city\nHAVING SUM(orders.total) > 30",
              expected: "city | money\nBandung | 74",
              cases: [
                {
                  when: "the orders from Medan come to exactly 30, and those from Makassar to 50",
                  add: "UPDATE orders SET total = 5 WHERE customer_id = 2; INSERT INTO orders VALUES (8, 2, '2026-03-10', 20, NULL), (9, 4, '2026-03-10', 50, NULL)",
                  expected: "city | money\nBandung | 74\nMakassar | 50",
                },
              ],
              hints: [
                "First get one row for each city, with its amount. Then decide which of those rows stay",
                "The 30 is about all orders of a city together, and not about one order",
                "Join the tables, GROUP BY the city, and use HAVING with a sum over 30",
              ],
            },
            {
              kind: "write",
              title: "Change the city of a customer",
              prompt:
                '"Oh, and Dewi moved to Bandung. She\'s customer 4." Change that in the table',
              lang: "sql",
              db: SHOP,
              show: ["customers"],
              solution: "UPDATE customers SET city = 'Bandung' WHERE id = 4",
              sim: "SELECT * FROM customers",
              expected:
                "id | name | city\n1 | Ana | Bandung\n2 | Budi | Medan\n3 | Citra | Bandung\n4 | Dewi | Bandung\n5 | Eko | NULL",
              cases: [
                {
                  when: "there's another customer called Dewi",
                  add: "INSERT INTO customers VALUES (6, 'Dewi', 'Solo')",
                  expected:
                    "id | name | city\n1 | Ana | Bandung\n2 | Budi | Medan\n3 | Citra | Bandung\n4 | Dewi | Bandung\n5 | Eko | NULL\n6 | Dewi | Solo",
                },
              ],
              hints: [
                "This time you don't ask for rows, but you change one that's there",
                "Only one row may change. What does the owner say about Dewi that no other customer has?",
                "UPDATE customers, SET the city, WHERE the id is 4",
              ],
            },
            {
              kind: "essay",
              title: "Explain a wrong number of customers",
              question:
                "A colleague ran this query, and told the owner that the shop has 7 customers. But the customers table has 5 rows. Explain to your colleague where the 7 comes from, which customers weren't counted, and how to count the customers.",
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
                "The join makes one row for every order that has a customer, so your query counted 7 orders and not 7 customers. Ana has three orders, so she was counted three times. Dewi and Eko never ordered. They have no match, so the join left them out and they weren't counted at all. To know how many customers there are, count the rows of the customers table without the join. That gives 5. To know how many of them ever ordered, keep the join and use COUNT(DISTINCT customers.id). That gives 3.",
            },
          ],
        },
      ],
    },
    intermediate,
    advanced,
  ],
})
