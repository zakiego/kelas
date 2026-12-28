import { defineLevel } from "../types"
import { BIG, LINES, SHOP } from "./sql-shop"

const BY_CUSTOMER = "CREATE INDEX orders_customer ON orders (customer_id)"
const BY_DAY = "CREATE INDEX orders_day ON orders (day)"

// Nothing stops the stock from going below zero here, so the query has to.
const STOCK = `CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, stock INTEGER NOT NULL) STRICT;
INSERT INTO books VALUES
(1, 'Emma', 5),
(2, 'Dracula', 0),
(3, 'Persuasion', 1)`

const TEXTS = `CREATE TABLE pages (id INTEGER PRIMARY KEY, body TEXT NOT NULL, version INTEGER NOT NULL) STRICT;
INSERT INTO pages VALUES
(1, 'Open from 9 to 5', 3),
(2, 'Free coffee on Monday', 7)`

const OLD = `CREATE TABLE orders (id INTEGER PRIMARY KEY, day TEXT NOT NULL, total INTEGER NOT NULL) STRICT;
INSERT INTO orders VALUES
(1, '2026-03-02', 20),
(2, '2026-03-03', 8),
(3, '2026-03-04', 24)`

const HALF = `${OLD};
ALTER TABLE orders ADD COLUMN ordered_on TEXT;
INSERT INTO orders VALUES
(4, '2026-03-05', 15, '2026-03-05'),
(5, '2026-03-07', 27, NULL)`

const PACKING = `CREATE TABLE parcels (id INTEGER PRIMARY KEY, city TEXT NOT NULL, packer TEXT) STRICT;
INSERT INTO parcels VALUES
(1, 'Bandung', 'Budi'),
(2, 'Medan', NULL),
(3, 'Bandung', NULL)`

export const advanced = defineLevel({
  id: "advanced",
  goal: "find out why a query is slow, and keep changes right when many people use the database at once",
  needs: "SQL Intermediate",
  lessons: [
    {
      slug: "plan",
      title: "See how the database runs a query",
      summary: "Read a query plan to find out why a query is slow",
      blocks: [
        {
          kind: "read",
          title: "EXPLAIN shows the plan of a query",
          body: "In SQL you say which rows you want, and the database decides how to find them. That decision is called the query plan. With `EXPLAIN QUERY PLAN` in front of a query, you get its plan and not its rows.\n\nLook for two words in it. `SCAN` means that the database reads the whole table, row by row. `SEARCH` means that it goes straight to the right place, for example with an index.\n\nThe shop has 10,000 orders now, and an index on `customer_id`. The plan below says `SEARCH`, so this query reads only the orders of customer 42.\n\nIn Postgres and MySQL you write `EXPLAIN`. There, a scan is called Seq Scan or ALL.",
          db: BIG,
          add: BY_CUSTOMER,
          show: ["orders"],
          code: {
            lang: "sql",
            src: "EXPLAIN QUERY PLAN\nSELECT id, total\nFROM orders\nWHERE customer_id = 42",
            run: true,
          },
        },
        {
          kind: "quiz",
          title: "How many rows this query reads",
          question:
            "These are the same 10,000 orders, with the same index on `customer_id`. The query gives you 666 orders. How many orders does the database read to find them?",
          db: BIG,
          add: BY_CUSTOMER,
          code: {
            lang: "sql",
            src: "EXPLAIN QUERY PLAN\nSELECT id\nFROM orders\nWHERE total >= 61",
            run: true,
          },
          options: [
            "666, because that's how many you get",
            "20, because every customer has 20 orders",
            "10,000, and it leaves most of them out of the answer",
            "None, because it only reads the index",
          ],
          answer: 2,
          why: "The plan says `SCAN`, so the database reads all 10,000 orders and checks the total of each one. The index can't help here. It's sorted by customer, and orders with a high total can be anywhere in it. So the number of rows in the answer doesn't tell you how many were read",
        },
        {
          kind: "quiz",
          title: "An index that isn't used",
          question:
            "Now there's an index on `day`. This query asks for the orders of March. `substr(day, 1, 7)` takes the first 7 characters of the day, like 2026-03. The plan still says `SCAN`. Why?",
          db: BIG,
          add: BY_DAY,
          code: {
            lang: "sql",
            src: "EXPLAIN QUERY PLAN\nSELECT id, total\nFROM orders\nWHERE substr(day, 1, 7) = '2026-03'",
            run: true,
          },
          options: [
            "The index is sorted by `day`, but the query compares something that's worked out from `day`",
            "An index only works with `=` and a whole number, but a day is a text",
            "There are too many orders in March for an index",
            "The index is new, so the database doesn't use it yet",
          ],
          answer: 0,
          why: "The database has to work out `substr(day, 1, 7)` for each row before it can compare. It doesn't know that these short texts are in the same order as the days, so it can't look them up in the sorted index. An index on a column helps when the column is alone on its side of the comparison, without a function around it",
        },
        {
          kind: "write",
          title: "Get the numbers of March with the index",
          prompt:
            "Give the number of orders in March 2026, and the sum of their totals, as two columns in one row. The query has to be fast. So write it in a way that uses the index on `day`, and only reads the orders of March",
          lang: "sql",
          db: BIG,
          add: BY_DAY,
          show: ["orders"],
          solution:
            "SELECT COUNT(*) AS orders, SUM(total) AS money\nFROM orders\nWHERE day >= '2026-03-01' AND day < '2026-04-01'",
          expected: "orders | money\n849 | 29238",
          cases: [
            {
              when: "the orders on the last day of March have other totals",
              add: "UPDATE orders SET total = 100 WHERE day = '2026-03-31'",
              expected: "orders | money\n849 | 31035",
            },
          ],
          work: {
            when: "10,000 orders",
            expected: "orders | money\n849 | 29238",
            enough: 5109,
            most: 9000,
          },
          hints: [
            "In the index, all days are sorted, so the days of March are next to each other. What's the first day you need, and where do you stop?",
            "With a function like substr around the column, the index isn't used. So compare the column itself",
            "You need two comparisons with AND: the day is '2026-03-01' or later, and it's before '2026-04-01'",
          ],
        },
        {
          kind: "sort",
          title: "Decide if a scan is a problem",
          question:
            "For each of these, the plan says `SCAN`. Would you do something about it?",
          groups: ["Fix it", "Leave it"],
          items: [
            {
              text: "For every visitor, the home page looks up one coupon in a table of 2 million",
              group: 0,
              why: "The page needs one row, but the database reads 2 million of them, for each visitor again",
            },
            {
              text: "Every night, a program adds up all orders that were ever made",
              group: 1,
              why: "The program needs every row anyway, so there's nothing it could skip",
            },
            {
              text: "A page filters a list of 38 provinces by island",
              group: 1,
              why: "Reading 38 rows takes almost no time, so an index wouldn't make it faster",
            },
            {
              text: "Every 5 seconds, a phone app looks for new messages in a table of 8 million",
              group: 0,
              why: "The app needs only a few rows, and this query runs all day for every phone",
            },
            {
              text: "A program exports all paid orders with every column, and 98 of 100 orders are paid",
              group: 1,
              why: "It needs almost every row. Finding each of them through an index takes longer than reading the whole table",
            },
          ],
          hint: "How many of the rows that are read does the query really need? And how often does it run?",
        },
      ],
    },
    {
      slug: "index-order",
      title: "Make one index on two columns",
      summary:
        "See why the order of the columns decides which queries it helps",
      blocks: [
        {
          kind: "read",
          title: "An index is sorted by its first column first",
          body: "An index can have more than one column, and their order matters. The index in the code is sorted by `city`, and inside each city by `name`.\n\nSo everyone from Bandung is in one place, and that's fast to find. Budi from Bandung is fast too, because the names inside Bandung are sorted. But people called Budi are in every city, so for only a name, the database has to go through the whole index.\n\nMany queries have one condition with `=` and one with a range, like `day > ...`. Then put the column with `=` first in the index, and the range after it. That way, all rows you need are next to each other.\n\nIn the drawing, each card is one entry of the index.",
          figure: "scattered",
          code: {
            lang: "sql",
            src: "CREATE INDEX people_city_name\nON people (city, name)",
          },
        },
        {
          kind: "sort",
          title: "Which queries this index helps",
          question:
            "The table `orders` has one index: `(customer_id, day)`. With which of these can the database go straight to the rows it needs?",
          groups: ["Goes straight there", "Reads everything"],
          items: [
            {
              text: "`WHERE customer_id = 42`",
              group: 0,
              why: "The index is sorted by customer first, so all orders of customer 42 are next to each other",
            },
            {
              text: "`WHERE day = '2026-03-03'`",
              group: 1,
              why: "Orders from this day are spread over all customers. Some databases can skip from customer to customer, but you can't count on that",
            },
            {
              text: "`WHERE day > '2026-03-01' AND customer_id = 42`",
              group: 0,
              why: "It doesn't matter which condition you write first. The orders of customer 42 are together, and sorted by day",
            },
            {
              text: "`WHERE customer_id > 0 AND day = '2026-03-03'`",
              group: 1,
              why: "Every customer has a number above 0, so the first condition doesn't leave out a single row",
            },
            {
              text: "`WHERE customer_id = 42 ORDER BY day`",
              group: 0,
              why: "The orders of customer 42 are together, and sorted by day already. So the database doesn't even have to sort them",
            },
          ],
          hint: "The index is sorted by customer, and then by day. Are the rows you need next to each other in it?",
        },
        {
          kind: "write",
          title: "Make an index for the open orders of December",
          prompt:
            "Every morning, the shop runs the query below to see how much is still open from December. There are 10,000 orders. 200 of them are open, and about 850 are from December. Make one index with both columns, so that the query has to read as few rows as possible",
          lang: "sql",
          db: BIG,
          show: ["orders"],
          solution: "CREATE INDEX orders_status_day ON orders (status, day);",
          after:
            "SELECT COUNT(*) AS orders, SUM(total) AS money\nFROM orders\nWHERE day >= '2026-12-01'\n  AND status = 'open';",
          expected: "orders | money\n17 | 638",
          work: {
            when: "10,000 orders",
            expected: "orders | money\n17 | 638",
            enough: 117,
            most: 500,
          },
          hints: [
            "One condition compares with =, and the other one is a range. Which of the two is which?",
            "The order of the conditions in WHERE doesn't matter, but the order in the index does. With the range first, the open orders are spread over all days of December",
            "Write CREATE INDEX on orders, with status first and then day between the brackets",
          ],
        },
        {
          kind: "write",
          title: "Find the largest open orders without sorting",
          prompt:
            "The query below gives the five largest orders that are still open. Now the database finds all open orders, sorts them, and keeps only five. With the right index, it can start at the largest open order and stop after five. Make that index",
          lang: "sql",
          db: BIG,
          // Open orders are small here, and the five largest are all different.
          add: "UPDATE orders SET total = 10 WHERE status = 'open'; UPDATE orders SET total = 40 + id / 1000 WHERE id IN (1008, 2008, 3008, 4008, 5008)",
          show: ["orders"],
          solution:
            "CREATE INDEX orders_status_total ON orders (status, total);",
          after:
            "SELECT id, total\nFROM orders\nWHERE status = 'open'\nORDER BY total DESC\nLIMIT 5;",
          expected:
            "id | total\n5008 | 45\n4008 | 44\n3008 | 43\n2008 | 42\n1008 | 41",
          work: {
            when: "10,000 orders",
            expected:
              "id | total\n5008 | 45\n4008 | 44\n3008 | 43\n2008 | 42\n1008 | 41",
            enough: 37,
            most: 200,
          },
          hints: [
            "In the index, all open orders should be together. How do they have to be sorted, so that the first five are the answer?",
            "The database can read an index from both ends, so it's no problem that you want the largest first",
            "First write the column that you compare with =, and then the one in ORDER BY",
          ],
        },
        {
          kind: "quiz",
          title: "What COVERING INDEX in a plan means",
          question:
            "There's an index on `(customer_id, day)`, and the plan of this query says `COVERING INDEX`. What does that mean?",
          db: BIG,
          add: "CREATE INDEX orders_customer_day ON orders (customer_id, day)",
          code: {
            lang: "sql",
            src: "EXPLAIN QUERY PLAN\nSELECT day\nFROM orders\nWHERE customer_id = 42",
            run: true,
          },
          options: [
            "The index has every customer of the table in it",
            "Everything this query needs is in the index itself",
            "Another index covers this one, and is used first",
            "The database made this index itself, for this query",
          ],
          answer: 1,
          why: "The query needs `customer_id` and `day`, and both are in the index. So the database doesn't have to read the table at all. If you ask for `total` too, it has to find each row in the table again. Postgres calls this an Index Only Scan, and it still checks rows in the table that were changed a moment ago. So only ask for the columns that you need",
        },
        {
          kind: "quiz",
          title: "Remove an index you don't need",
          question:
            "A table has three indexes: `(customer_id)`, `(customer_id, day)` and `(day)`. Every new row has to be written in all three. Which one can you remove without making a query slow?",
          options: [
            "`(day)`, because the second one has the day in it too",
            "`(customer_id, day)`, because the other two already have these columns",
            "None, because all three are different",
            "`(customer_id)`, because the second one starts with that column",
          ],
          answer: 3,
          why: "The index `(customer_id, day)` is sorted by customer first, so it finds the orders of one customer just as well as `(customer_id)`. You do need the other two. In the second index, the days are only sorted inside each customer, so it doesn't help to find one day. And two separate indexes aren't sorted by customer and day together",
        },
      ],
    },
    {
      slug: "next-page",
      title: "Get the next page quickly",
      summary: "See why OFFSET gets slow, and what you can use instead",
      blocks: [
        {
          kind: "read",
          title: "OFFSET reads every row that it skips",
          body: "You usually show a long list in pages. With `LIMIT 3 OFFSET 6`, the database skips the first 6 rows and gives the next 3. When a page has 3 rows, this is page 3.\n\nSkipping takes work. The database doesn't know where row 7 is, so it reads the first 6 rows one by one and throws them away. You don't notice that on page 3. But for page 500, it has to skip 499 pages. That's 499 × 3 = 1,497 rows, only to show you 3.\n\nSo the further someone goes in the list, the slower the query gets.",
          db: BIG,
          folded: ["orders"],
          code: {
            lang: "sql",
            src: "SELECT id, day\nFROM orders\nORDER BY id DESC\nLIMIT 3 OFFSET 6",
            run: true,
          },
        },
        {
          kind: "quiz",
          title: "Two new orders between page 1 and page 2",
          question:
            "You're reading page 1 of a list with the newest orders on top. Two new orders come in. Then you open page 2, and the query uses `OFFSET`. What do you see there?",
          options: [
            "Exactly the orders that come after page 1",
            "The last two orders of page 1, once more",
            "The two new orders",
            "The orders after page 1, but with two of them missing",
          ],
          answer: 1,
          why: "The two new orders go on top, so all others move down two places. `OFFSET` still skips the same number of rows, so the last two orders of page 1 are now the first two of page 2. When orders are deleted, the others move up, and then you miss some without knowing it. So `OFFSET` can be slow, and it can also give you the wrong rows",
        },
        {
          kind: "write",
          title: "Go on after the last order",
          prompt:
            "This time, the app remembers the last order it showed. The list has the newest orders on top, sorted by `id`. The `?` is the `id` of the last order on the screen. Give the `id` and the `day` of the next five orders in the list",
          lang: "sql",
          db: BIG,
          show: ["orders"],
          values: [5000],
          solution:
            "SELECT id, day\nFROM orders\nWHERE id < ?\nORDER BY id DESC\nLIMIT 5",
          expected:
            "id | day\n4999 | 2026-07-02\n4998 | 2026-07-02\n4997 | 2026-07-02\n4996 | 2026-07-02\n4995 | 2026-07-02",
          ordered: true,
          cases: [
            {
              when: "some orders were deleted, and the last order on the screen was 200",
              add: "DELETE FROM orders WHERE id IN (199, 198, 190)",
              values: [200],
              expected:
                "id | day\n197 | 2026-01-08\n196 | 2026-01-08\n195 | 2026-01-08\n194 | 2026-01-08\n193 | 2026-01-08",
            },
          ],
          work: {
            when: "10,000 orders",
            expected:
              "id | day\n4999 | 2026-07-02\n4998 | 2026-07-02\n4997 | 2026-07-02\n4996 | 2026-07-02\n4995 | 2026-07-02",
            enough: 33,
            most: 200,
          },
          hints: [
            "The next orders are older than the last one on the screen. So is their id higher or lower?",
            "With a condition on the id, the database can go straight to the right place. Then you don't need OFFSET",
            "Write WHERE with an id that's smaller than ?, and then ORDER BY and LIMIT",
          ],
        },
        {
          kind: "read",
          title: "Compare two columns when values repeat",
          body: "Now the list is sorted by `day`. There are 27 orders on 3 March, so a page can end in the middle of a day. If you only remember the day, you don't know which of its orders were on the screen already.\n\nSo you sort by a second column that's different for every row, the `id`, and remember both. SQL can compare two columns at once: `(day, id) < ('2026-03-03', 1675)`. That's true for every earlier day. It's also true for the same day with a smaller `id`. The query below gives the 4 orders that come after order 1675.\n\nIn MySQL, this comparison is slow. There you write it as separate conditions with `OR`.",
          db: BIG,
          code: {
            lang: "sql",
            src: "SELECT id, day\nFROM orders\nWHERE (day, id) < ('2026-03-03', 1675)\nORDER BY day DESC, id DESC\nLIMIT 4",
            run: true,
          },
        },
        {
          kind: "write",
          title: "Go on in a list with the largest totals",
          prompt:
            "This list has the largest `total` on top. When totals are the same, the largest `id` goes first. There's an index on `(total, id)`, so the database doesn't have to sort. The two `?` are the total and the id of the last order on the screen, in that order. Give the `id` and the `total` of the next five orders",
          lang: "sql",
          db: BIG,
          add: "CREATE INDEX orders_total ON orders (total, id)",
          show: ["orders"],
          values: [64, 9708],
          solution:
            "SELECT id, total\nFROM orders\nWHERE (total, id) < (?, ?)\nORDER BY total DESC, id DESC\nLIMIT 5",
          expected:
            "id | total\n9648 | 64\n9588 | 64\n9528 | 64\n9468 | 64\n9408 | 64",
          ordered: true,
          cases: [
            {
              when: "there's no index",
              add: "DROP INDEX orders_total",
              values: [30, 5000],
              expected:
                "id | total\n4946 | 30\n4886 | 30\n4826 | 30\n4766 | 30\n4706 | 30",
            },
            {
              when: "the last order on the screen is the last one with a total of 64",
              values: [64, 48],
              expected:
                "id | total\n9995 | 63\n9935 | 63\n9875 | 63\n9815 | 63\n9755 | 63",
            },
          ],
          work: {
            when: "10,000 orders",
            expected:
              "id | total\n9648 | 64\n9588 | 64\n9528 | 64\n9468 | 64\n9408 | 64",
            enough: 117,
            most: 300,
          },
          hints: [
            "Which orders come next? They have a smaller total, or the same total and a smaller id",
            "Compare both columns at once, and write them in the same order as you sort by",
            "Write WHERE (total, id) < (?, ?). Then sort by both columns, each with DESC",
          ],
        },
      ],
    },
    {
      slug: "ask-once",
      title: "Use one query in place of a hundred",
      summary: "Take queries out of a loop, and add up correctly after a join",
      blocks: [
        {
          kind: "read",
          title: "A query in a loop is the N+1 problem",
          body: "A page shows 50 orders with the names of the customers. The code below first gets the orders with one query. Then a loop runs one more query for every order, to find the name. That's 1 + 50 = 51 queries. This is called the N+1 problem, because a list of N rows needs N extra queries.\n\nEach of these queries is fast in the database. But each one also has to travel to the database and back, and the next one only starts after that. So the page waits 51 times.\n\nMany databases can keep a list of slow queries, but you won't find this problem in it. None of the 51 is slow by itself.",
          code: {
            lang: "text",
            src: "SELECT * FROM orders\nORDER BY id DESC LIMIT 50\n\nand then, for every order:\n  SELECT name FROM customers\n  WHERE id = 1\n  SELECT name FROM customers\n  WHERE id = 3\n  ...",
          },
        },
        {
          kind: "quiz",
          title: "How long all the trips take",
          question:
            "A page shows 40 orders. For every order, the code runs one query for the customer, and one for the lines of the order. One trip to the database and back takes 5 milliseconds. How long do all the trips take together?",
          options: [
            "10 milliseconds, because there are two kinds of queries",
            "About 200 milliseconds",
            "15 milliseconds, one trip for each table",
            "About 400 milliseconds",
          ],
          answer: 3,
          why: "There's 1 query for the list, and then 2 for each of the 40 orders: 1 + 40 × 2 = 81 trips. That's 81 × 5 = 405 milliseconds. With one join it's 1 trip, and with one query for each table it's 3. That number stays the same when the page shows 400 orders",
        },
        {
          kind: "write",
          title: "Replace the loop with one query",
          prompt:
            "Write one query that gives everything the page needs. For the three newest orders, give the `id` of the order, the name of the customer, and the number of copies in it. A newer order has a higher `id`, and the newest one goes on top",
          lang: "sql",
          db: LINES,
          show: ["orders", "order_items"],
          folded: ["customers"],
          solution:
            "SELECT orders.id, customers.name, SUM(order_items.quantity) AS copies\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nJOIN order_items ON order_items.order_id = orders.id\nGROUP BY orders.id, customers.name\nORDER BY orders.id DESC\nLIMIT 3",
          expected:
            "id | name | copies\n7 | Budi | 1\n6 | Ana | 1\n5 | Citra | 2",
          ordered: true,
          cases: [
            {
              when: "there's a new order with three different books",
              add: "INSERT INTO orders VALUES (8, 4, '2026-03-09', 60, NULL); INSERT INTO order_items VALUES (8, 1, 2, 8), (8, 3, 4, 9), (8, 6, 1, 7)",
              expected:
                "id | name | copies\n8 | Dewi | 7\n7 | Budi | 1\n6 | Ana | 1",
            },
          ],
          hints: [
            "You need three tables: the orders, the customers who made them, and the lines",
            "After the join, an order with two lines has two rows. So you need one group for each order",
            "Write two joins, GROUP BY with the id and the name, and SUM of the quantity. Then add ORDER BY and LIMIT",
          ],
        },
        {
          kind: "quiz",
          title: "A sum that's 20 too high",
          question:
            "Ana (customer 1) has three orders, of 20, 24 and 7. Together that's 51. But this query says 71 for her. Where do the extra 20 come from?",
          db: LINES,
          folded: ["orders", "order_items"],
          code: {
            lang: "sql",
            src: "SELECT orders.customer_id,\n  SUM(orders.total) AS money,\n  SUM(order_items.quantity) AS copies\nFROM orders\nJOIN order_items\n  ON order_items.order_id = orders.id\nGROUP BY orders.customer_id",
            run: true,
          },
          options: [
            "Order 1 has two lines, so its total is counted twice",
            "`SUM` adds the copies to the money when both are in one query",
            "An order of someone else is in her group, because the numbers match",
            "The books got more expensive after she ordered, and the query uses the new prices",
          ],
          answer: 0,
          why: "The join makes one row for every line. Order 1 has two lines, so it has two rows, and both have the total of 20 in them. So `SUM` gives 20 + 20 + 24 + 7 = 71. The number of copies is right, because every line is there only once. So after a join, don't add up a column from the table whose rows are repeated",
        },
        {
          kind: "read",
          title: "WITH gives a query a name",
          body: "The sum was too high because an order with two lines became two rows. To prevent that, you first make one row for each order, and only then join.\n\n`WITH` helps you do that. It gives a query a name, and after that you can use its answer like a table. This is called a common table expression, or CTE. The first query below is called `per_order`. It adds up the copies, and has one row for every `order_id`.\n\nThe second query joins `orders` with `per_order`. Now every order has only one match, so no total is repeated. You can also read such a query step by step, from top to bottom.",
          db: LINES,
          code: {
            lang: "sql",
            src: "WITH per_order AS (\n  SELECT order_id, SUM(quantity) AS copies\n  FROM order_items\n  GROUP BY order_id\n)\nSELECT orders.id, orders.total, per_order.copies\nFROM orders\nJOIN per_order\n  ON per_order.order_id = orders.id",
            run: true,
          },
        },
        {
          kind: "write",
          title: "Money and copies for each customer",
          prompt:
            "For every customer who ordered, give the `customer_id`, the sum of the totals of their orders, and the number of copies they bought. Both numbers have to be right. An order can also have no lines yet, and then its total still counts",
          lang: "sql",
          db: LINES,
          show: ["orders", "order_items"],
          solution:
            "WITH per_order AS (\n  SELECT order_id, SUM(quantity) AS copies\n  FROM order_items\n  GROUP BY order_id\n)\nSELECT orders.customer_id,\n  SUM(orders.total) AS money,\n  SUM(per_order.copies) AS copies\nFROM orders\nLEFT JOIN per_order ON per_order.order_id = orders.id\nGROUP BY orders.customer_id",
          expected:
            "customer_id | money | copies\n1 | 51 | 5\n2 | 27 | 2\n3 | 35 | 3",
          cases: [
            {
              when: "Citra has an order without any lines",
              add: "INSERT INTO orders VALUES (8, 3, '2026-03-10', 5, NULL)",
              expected:
                "customer_id | money | copies\n1 | 51 | 5\n2 | 27 | 2\n3 | 40 | 3",
            },
            {
              when: "Budi gets a discount on an order with three books, and two of his orders cost the same",
              add: "INSERT INTO orders VALUES (8, 2, '2026-03-10', 15, NULL); INSERT INTO order_items VALUES (8, 1, 1, 8), (8, 6, 1, 7), (8, 3, 2, 9)",
              expected:
                "customer_id | money | copies\n1 | 51 | 5\n2 | 42 | 6\n3 | 35 | 3",
            },
          ],
          hints: [
            "The money is in orders and the copies are in order_items. After a plain join, which of the two is counted too often?",
            "First make one row for each order with its copies, like in the text. Then add up for each customer. Which join also keeps an order without lines?",
            "Write per_order in a WITH, and LEFT JOIN it to orders. Then GROUP BY the customer, and take the SUM of both columns",
          ],
        },
      ],
    },
    {
      slug: "windows",
      title: "Add a number next to every row",
      summary:
        "Rank rows and add them up with window functions, without losing a row",
      blocks: [
        {
          kind: "read",
          title: "A window function keeps every row",
          body: "`GROUP BY` makes one row out of a whole group, so you no longer see the single orders. Sometimes you want both: every order, and next to it what that customer spent in total. That's what a window function is for.\n\nYou recognize it by the word `OVER`. `SUM(total) OVER (...)` adds up the totals of several rows, and puts the result next to each of them. `PARTITION BY customer_id` says which rows are added up together: the ones with the same customer.\n\nThe answer below still has all 7 orders. Customer 1 has orders of 20, 24 and 7, so each of those three rows has 51 in `of_customer`.",
          db: LINES,
          folded: ["orders"],
          code: {
            lang: "sql",
            src: "SELECT id, customer_id, total,\n  SUM(total) OVER (\n    PARTITION BY customer_id\n  ) AS of_customer\nFROM orders",
            run: true,
          },
        },
        {
          kind: "write",
          title: "Show the highest price of each author",
          prompt:
            "Give the title, the author and the price of every book. Next to them, give the highest price of all books by the same author",
          lang: "sql",
          db: SHOP,
          show: ["books"],
          solution:
            "SELECT title, author, price,\n  MAX(price) OVER (PARTITION BY author) AS highest\nFROM books",
          expected:
            "title | author | price | highest\nEmma | Austen | 8 | 9\nPersuasion | Austen | 9 | 9\nMoby Dick | Melville | 15 | 15\nFrankenstein | Shelley | 12 | 12\nDracula | Stoker | 12 | 12\nWalden | Thoreau | 7 | 7",
          cases: [
            {
              when: "Stoker has a second book",
              add: "INSERT INTO books VALUES (7, 'The Lair', 'Stoker', 14, 1)",
              expected:
                "title | author | price | highest\nEmma | Austen | 8 | 9\nPersuasion | Austen | 9 | 9\nMoby Dick | Melville | 15 | 15\nFrankenstein | Shelley | 12 | 12\nDracula | Stoker | 12 | 14\nThe Lair | Stoker | 14 | 14\nWalden | Thoreau | 7 | 7",
            },
          ],
          hints: [
            "All six books have to be in the answer, so you can't use GROUP BY",
            "Which function gives the highest value? And which rows does it have to look at for each book?",
            "Write MAX(price), then OVER, with PARTITION BY author between its brackets",
          ],
        },
        {
          kind: "read",
          title: "RANK gives every row a place",
          body: "`RANK()` numbers the rows: 1, 2 and so on. The `ORDER BY` inside `OVER` says what the place depends on, here the price, with the highest first. Rows with the same price share a place. So Moby Dick (15) is first, and Dracula and Frankenstein (both 12) are both second. `ROW_NUMBER()` also numbers the rows, but it never gives the same number twice.\n\n`WHERE` runs before the places are worked out, so it can't use them in the same query. That's why the first query is in a `WITH`, and the second one chooses the rows by `place`.\n\nWhen you add `PARTITION BY`, every group has its own first place.",
          db: LINES,
          folded: ["books"],
          code: {
            lang: "sql",
            src: "WITH ranked AS (\n  SELECT title, price,\n    RANK() OVER (ORDER BY price DESC) AS place\n  FROM books\n)\nSELECT title, price, place\nFROM ranked\nWHERE place <= 2",
            run: true,
          },
        },
        {
          kind: "write",
          title: "Find the largest order of every customer",
          prompt:
            "For every customer who ordered, give their largest order: the `customer_id`, the `id` of the order, and its `total`. When a customer has two orders that are both the largest, give both",
          lang: "sql",
          db: LINES,
          show: ["orders"],
          solution:
            "WITH ranked AS (\n  SELECT id, customer_id, total,\n    RANK() OVER (\n      PARTITION BY customer_id\n      ORDER BY total DESC\n    ) AS place\n  FROM orders\n)\nSELECT customer_id, id, total\nFROM ranked\nWHERE place = 1",
          expected:
            "customer_id | id | total\n1 | 3 | 24\n2 | 4 | 15\n3 | 5 | 27",
          cases: [
            {
              when: "Budi has two orders of 15",
              add: "UPDATE orders SET total = 15 WHERE id IN (1, 7)",
              expected:
                "customer_id | id | total\n1 | 3 | 24\n2 | 4 | 15\n2 | 7 | 15\n3 | 5 | 27",
            },
          ],
          hints: [
            "First give each order a place among the orders of the same customer. Then keep only the first places",
            "WHERE can't use the place in the same query, but it can in the query after the WITH",
            "Write WITH ranked AS, and in it RANK() OVER, with PARTITION BY the customer and ORDER BY the total with DESC. After it, use WHERE place = 1",
          ],
        },
        {
          kind: "write",
          title: "Make a running total",
          prompt:
            "The owner wants to see how the money grows with every order. For every order, give its `id`, its `total`, and the sum of all orders up to and including this one, in the order of `id`. When there's an ORDER BY inside `OVER`, `SUM` adds up from the first row to the current one. Rows with the same value in the ORDER BY are added at the same time",
          lang: "sql",
          db: LINES,
          show: ["orders"],
          solution:
            "SELECT id, total,\n  SUM(total) OVER (ORDER BY id) AS so_far\nFROM orders",
          expected:
            "id | total | so_far\n1 | 20 | 20\n2 | 8 | 28\n3 | 24 | 52\n4 | 15 | 67\n5 | 27 | 94\n6 | 7 | 101\n7 | 12 | 113",
          cases: [
            {
              when: "there's an index on the total, and the last order that was typed in is from an earlier day",
              add: "CREATE INDEX orders_total ON orders (total); INSERT INTO orders VALUES (8, 4, '2026-03-01', 10, NULL)",
              expected:
                "id | total | so_far\n1 | 20 | 20\n2 | 8 | 28\n3 | 24 | 52\n4 | 15 | 67\n5 | 27 | 94\n6 | 7 | 101\n7 | 12 | 113\n8 | 10 | 123",
            },
            {
              when: "there's one more order, from the same day as the last one",
              add: "INSERT INTO orders VALUES (8, 4, '2026-03-09', 10, NULL)",
              expected:
                "id | total | so_far\n1 | 20 | 20\n2 | 8 | 28\n3 | 24 | 52\n4 | 15 | 67\n5 | 27 | 94\n6 | 7 | 101\n7 | 12 | 113\n8 | 10 | 123",
            },
          ],
          hints: [
            "All orders are in one long row here, so you don't need PARTITION BY",
            "It's a SUM with OVER, like before. What do you write between the brackets to say in which order it adds up?",
            "Write SUM(total) OVER, with ORDER BY id between the brackets",
          ],
        },
        {
          kind: "write",
          title: "Rank customers by what they spent",
          prompt:
            "Who spent the most? For every `customer_id` that ordered, give the sum of their totals, and their place, with 1 for the highest sum. You need two queries for this, and you can put both in one `WITH`: write a comma after the first one, and then the name of the second. The second query can use the first one like a table",
          lang: "sql",
          db: LINES,
          show: ["orders"],
          solution:
            "WITH spent AS (\n  SELECT customer_id, SUM(total) AS money\n  FROM orders\n  GROUP BY customer_id\n),\nranked AS (\n  SELECT customer_id, money,\n    RANK() OVER (ORDER BY money DESC) AS place\n  FROM spent\n)\nSELECT customer_id, money, place\nFROM ranked",
          expected:
            "customer_id | money | place\n1 | 51 | 1\n3 | 35 | 2\n2 | 27 | 3",
          cases: [
            {
              when: "two customers spent the same amount",
              add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 27, NULL)",
              expected:
                "customer_id | money | place\n1 | 51 | 1\n3 | 35 | 2\n2 | 27 | 3\n4 | 27 | 3",
            },
          ],
          hints: [
            "You can only give places when you know the sums. So what should the first query give?",
            "After FROM in the second query, write the name of the first one",
            "The first query, spent, is a SUM with GROUP BY. The second one uses RANK() OVER, with ORDER BY the sum and DESC, FROM spent",
          ],
        },
        {
          kind: "sort",
          title: "Choose between one row and all rows",
          question:
            "For some of these questions you need one row for each group. For others you need every row, with a number next to it. Which one do you use?",
          groups: ["GROUP BY", "OVER"],
          items: [
            {
              text: "How much did each city spend?",
              group: 0,
              why: "One row for each city is the whole answer, and nobody asks for single orders",
            },
            {
              text: "Which part of the sales of its day is every order?",
              group: 1,
              why: "Every order has to be in the answer, and next to it you need the sum of its day",
            },
            {
              text: "What are the three cheapest books of every author?",
              group: 1,
              why: "You want the books themselves, so each one needs a place among the books of its author",
            },
            {
              text: "Which customers ordered more than 5 times?",
              group: 0,
              why: "You only need one count for each customer, and then you keep some of the customers",
            },
            {
              text: "What did we sell in every month, and in the month before it?",
              group: 1,
              why: "All months are in the answer, and each one also needs a number from another row",
            },
          ],
          hint: "Do the single rows have to be in the answer, or is one row for the whole group enough?",
        },
      ],
    },
    {
      slug: "lost-update",
      title: "Two changes at the same moment",
      summary:
        "See how one change can overwrite another, and how to prevent it",
      blocks: [
        {
          kind: "read",
          title: "In a lost update, one change overwrites another",
          body: "Two people sell a copy of the same book at the same moment. The code of the shop reads the stock, takes one off, and writes the new number back. Both read 5, both work out 4, and both write 4. Two books are sold, but the database says it was only one. There's no error. This is called a lost update.\n\nIn the drawing, the board is the stock in the database. The yellow notes are the numbers that Ana and Budi have read and worked out.\n\nYou need two people at the same time for this, and the SQLite in your browser only has you. So this is a drawing, and not a query that really ran.",
          figure: "lost-update",
        },
        {
          kind: "quiz",
          title: "The same two sales in transactions",
          question:
            "A colleague puts the reading and the writing between `BEGIN` and `COMMIT`. Read the table from top to bottom: every row is one moment, and Ana and Budi each have their own column. Two books were sold. What stock does the database have after that, in Postgres and MySQL with their normal settings?",
          table: {
            caption: "Two transactions that sell the same book",
            head: ["Moment", "Ana", "Budi"],
            rows: [
              ["1", "BEGIN", "BEGIN"],
              ["2", "Reads the stock: 5", "Reads the stock: 5"],
              ["3", "Writes 4, then COMMIT", "Works out 5 - 1 = 4"],
              ["4", "Is done", "Writes 4, then COMMIT"],
            ],
          },
          options: [
            "4, because the last one to write overwrites the first",
            "3, because Budi has to wait until Ana is done, and then reads again",
            "4, because Budi's `COMMIT` is refused and only Ana's sale counts",
            "3, because the database sees that there were two sales",
          ],
          answer: 0,
          why: "Both sales are saved, but the stock is 4 where it should be 3. In a transaction, all your changes happen or none of them do. That doesn't mean that others wait until you're done. Reading a row doesn't stop anyone else, so Budi writes a number that he worked out from an old stock. How much a transaction protects you from others is a setting, and that's what the next lesson is about",
        },
        {
          kind: "write",
          title: "Sell a copy without losing a sale",
          prompt:
            "Sell one copy of the book with the `id` in `?`. When two people do this at the same moment, both sales have to count. So let the database work out the new stock, and don't write a fixed number. When there are no copies left, nothing may change",
          lang: "sql",
          db: STOCK,
          show: ["books"],
          values: [3],
          solution:
            "UPDATE books SET stock = stock - 1 WHERE id = ? AND stock > 0",
          sim: "SELECT * FROM books",
          changes: 1,
          expected:
            "id | title | stock\n1 | Emma | 5\n2 | Dracula | 0\n3 | Persuasion | 0",
          cases: [
            {
              when: "it's Dracula, which is sold out",
              values: [2],
              changes: 0,
              expected:
                "id | title | stock\n1 | Emma | 5\n2 | Dracula | 0\n3 | Persuasion | 1",
            },
            {
              when: "it's Emma, with 5 copies left",
              values: [1],
              changes: 1,
              expected:
                "id | title | stock\n1 | Emma | 4\n2 | Dracula | 0\n3 | Persuasion | 1",
            },
          ],
          hints: [
            "The database can take 1 off the stock itself, using the number that's there at that moment",
            "If you check the stock with a SELECT first, someone else can still sell a copy before your UPDATE. Where else can you put that check?",
            "SET stock to stock - 1, WHERE the id is ?, AND the stock is more than 0",
          ],
        },
        {
          kind: "quiz",
          title: "Who got the last copy",
          question:
            "Two people buy the last copy at the same moment, and both run the `UPDATE` from the last exercise. How does the app know which of them got it?",
          options: [
            "One of them gets an error, because there are no copies left",
            "The app reads the stock again, and sees if it went down",
            "The database says how many rows were changed",
            "The app can't know, so it has to say sorry to one of them later",
          ],
          answer: 2,
          why: "The second `UPDATE` waits for the first one, and then looks at the row again. The stock is 0 now, so the row doesn't fit the `WHERE` anymore, and 0 rows are changed. That's not an error, so the app has to look at the number: with 1 the book is yours, and with 0 it isn't. Reading the stock again doesn't work, because it could be another sale that made it go down",
        },
        {
          kind: "write",
          title: "Save a page only if nobody else did",
          prompt:
            "Two people can have the same page open for minutes, and each of them writes a new text. The database can't work out that text itself. So every page has a `version`. Save the new text and make the version 1 higher, but only when the page still has the version you opened. This is called optimistic locking. The `?` are the new `body`, the `id`, and the version you opened, in that order",
          lang: "sql",
          db: TEXTS,
          show: ["pages"],
          values: ["Open from 8 to 5", 1, 3],
          solution:
            "UPDATE pages\nSET body = ?, version = version + 1\nWHERE id = ? AND version = ?",
          sim: "SELECT * FROM pages",
          changes: 1,
          expected:
            "id | body | version\n1 | Open from 8 to 5 | 4\n2 | Free coffee on Monday | 7",
          cases: [
            {
              when: "it's page 2, and you opened version 7",
              values: ["Free tea on Monday", 2, 7],
              changes: 1,
              expected:
                "id | body | version\n1 | Open from 9 to 5 | 3\n2 | Free tea on Monday | 8",
            },
            {
              when: "someone else saved the page before you",
              changes: 0,
              add: "UPDATE pages SET body = 'Closed today', version = 4 WHERE id = 1",
              expected:
                "id | body | version\n1 | Closed today | 4\n2 | Free coffee on Monday | 7",
            },
          ],
          hints: [
            "When someone else saved the page after you opened it, what's different about the version?",
            "In that case, no row may fit your query. The app then sees that 0 rows were changed, and can tell you",
            "SET the body to ? and the version to version + 1. After WHERE, compare the id AND the version with the last two ?",
          ],
        },
        {
          kind: "sort",
          title: "Can one of two changes get lost",
          question:
            "Two people do each of these at the same moment. Can the change of one of them get lost?",
          groups: ["Can get lost", "Safe"],
          items: [
            {
              text: "`UPDATE posts SET likes = likes + 1 WHERE id = 9`",
              group: 1,
              why: "The database adds 1 to the number that's there, and does the second one after the first",
            },
            {
              text: "The app reads that there are 10 likes, and sends `SET likes = 11`",
              group: 0,
              why: "Both apps read 10, so both send 11, and the second one overwrites the first",
            },
            {
              text: "Every like is a new row with `INSERT INTO likes`, and the page counts the rows",
              group: 1,
              why: "Two likes are two rows here, so nobody overwrites anything",
            },
            {
              text: "A form loads a customer, you change the street, and it saves all the fields",
              group: 0,
              why: "The form also writes back the old phone number, and someone else may have just changed that",
            },
            {
              text: "`UPDATE seats SET buyer = 7 WHERE id = 3 AND buyer IS NULL`",
              group: 1,
              why: "For the second one, `buyer` isn't `NULL` anymore. So 0 rows are changed, and the first buyer keeps the seat",
            },
          ],
          hint: "Does someone write a value that comes from what they read earlier?",
        },
      ],
    },
    {
      slug: "isolation",
      title: "What you see of other people's changes",
      summary: "Choose an isolation level for a transaction",
      blocks: [
        {
          kind: "read",
          title: "The isolation level decides what a query sees",
          body: "While your transaction runs, other people keep saving changes. The isolation level is a setting that decides if you see those changes.\n\nIn the table, the owner asks twice in one transaction how much is still open. Between the two queries, Budi pays 12. With Read Committed, every query sees what's saved at that moment, so the second answer is 51. With Repeatable Read, you keep seeing the data as it was at your first query, so the owner gets 63 again.\n\nPostgres normally uses Read Committed, and MySQL Repeatable Read. In SQLite, only one person can write at a time, so you can't try this here.",
          table: {
            caption: "Money that's still open, in one transaction of the owner",
            head: ["What the owner asks", "Read Committed", "Repeatable Read"],
            rows: [
              ["First query, before Budi pays", "63", "63"],
              ["Second query, after Budi paid 12", "51", "63"],
            ],
          },
        },
        {
          kind: "write",
          title: "Get two sums from the same moment",
          prompt:
            "A report first asks what's still open, and then what's paid, with two queries. When Budi pays 12 between them, those 12 are in both numbers. But one query always sees the data of one moment, also with Read Committed.\n\nSo give both sums with one query, in one row: first what's open, and then what's paid. `CASE WHEN paid_on IS NULL THEN total ELSE 0 END` gives the total of an order that's still open, and 0 for an order that's paid",
          lang: "sql",
          db: LINES,
          show: ["orders"],
          solution:
            "SELECT\n  SUM(CASE WHEN paid_on IS NULL THEN total ELSE 0 END) AS open,\n  SUM(CASE WHEN paid_on IS NULL THEN 0 ELSE total END) AS paid\nFROM orders",
          expected: "open | paid\n63 | 50",
          cases: [
            {
              when: "Budi has paid",
              add: "UPDATE orders SET paid_on = '2026-03-10' WHERE id = 7",
              expected: "open | paid\n51 | 62",
            },
          ],
          hints: [
            "Every order belongs to one of the two sums. What should it add to the other one?",
            "You need two sums next to each other. With a WHERE, you'd lose the orders for one of them",
            "Put the CASE from the prompt in a SUM. For the second SUM, use the same CASE, but swap total and 0",
          ],
        },
        {
          kind: "read",
          title: "Write skew: both checks are right, the result isn't",
          body: "A shop has a rule: someone always has to stay. Ana checks who's there and sees Budi, so she can go. At the same moment, Budi checks and sees Ana, so he can go too. Now nobody is left.\n\nThis isn't a lost update. Ana changed her own row and Budi changed his, so nothing was overwritten. But each of them made a decision with something that the other one was changing. This is called write skew.\n\nIn the drawing, the text above Ana and Budi is what they saw when they checked. The second half shows the same with another isolation level, Serializable. It's a drawing again, because it takes two people.",
          figure: "skew",
        },
        {
          kind: "quiz",
          title: "Make sure someone stays in the shop",
          question:
            "With which of these is there always someone in the shop, also when Ana and Budi want to leave at the same moment?",
          options: [
            "Repeatable Read, because then both keep seeing two people",
            "A second check, right before the change is saved",
            "A `UNIQUE` rule on the names of the people in the shop",
            "Serializable, because the result is then the same as when one goes after the other",
          ],
          answer: 3,
          why: "When they go one after the other, the second one sees that nobody else is there, and stays. Serializable only allows such results, so one of the two gets an error. The app has to catch that and try again. With Repeatable Read, both can leave in Postgres and MySQL, because they change different rows. Serializable is slower and needs these new tries, so it isn't the normal setting",
        },
        {
          kind: "sort",
          title: "Decide if Read Committed is enough",
          question:
            "The database uses Read Committed, the normal setting of Postgres. Is that enough for each of these?",
          groups: ["Enough", "Needs more"],
          items: [
            {
              text: "Sell one copy with `SET stock = stock - 1`",
              group: 0,
              why: "The database works out the new stock itself. A second sale waits, and then uses the new number",
            },
            {
              text: "Count the sign-ups for a room, and add one when there are fewer than 20",
              group: 1,
              why: "Two people can both count 19 before one of the sign-ups is saved, and then there are 21",
            },
            {
              text: "Show the list of all books on a page",
              group: 0,
              why: "This is only one query. When someone adds a book right after it, the page is just a bit older",
            },
            {
              text: "Make a yearly report with ten queries, and their numbers have to add up",
              group: 1,
              why: "Each of the ten queries sees another moment, so a payment can be in one number and not in the other",
            },
            {
              text: "Two people sign up with the same username, and the column is `UNIQUE`",
              group: 0,
              why: "The database checks a `UNIQUE` rule for each new row, with any isolation level",
            },
          ],
          hint: "Does the code use something it read before, while someone else can change that in the meantime?",
        },
        {
          kind: "essay",
          title: "Explain 21 people in a course for 20",
          question:
            "A course has 20 places. In one transaction, the code counts the sign-ups, and adds one when there are fewer than 20. The database uses Read Committed. Last night 21 people got in, and there was no error. Explain to a colleague how that happened, and describe one way to prevent it. What's the downside of your way?",
          points: [
            "Two transactions counted 19 at the same moment, before either sign-up was committed, so both decided there was room",
            "They added different rows, so nothing was overwritten and no rule was broken that the database knew about",
            "A way that works with its price: Serializable with retries, or locking the course row first so others wait, or a counter on the course changed with UPDATE ... WHERE places > 0 and looking at the number of changed rows",
          ],
          sample:
            "Two people signed up at the same moment. Both transactions counted 19, because the sign-up of the other one wasn't saved yet. So both thought that there was a place left, and each added a row of their own. Nothing was overwritten, and the database doesn't know our rule about 20, so there was no error. To prevent it, we can store the number of free places in the row of the course. Every sign-up then starts with UPDATE courses SET places = places - 1 WHERE id = 4 AND places > 0. Only when that changes a row, we add the sign-up. The second person has to wait for the first, and gets 0 changed rows when the course is full. The downside is that people who sign up for the same course have to wait for each other for a moment. We also have to raise the number again when someone cancels. Serializable would work too, but then our code has to catch the error and try again.",
        },
      ],
    },
    {
      slug: "locks",
      title: "Wait for a locked row",
      summary: "See who has to wait for whom, and keep the waiting short",
      blocks: [
        {
          kind: "read",
          title: "A changed row is locked until the transaction ends",
          body: "When a transaction changes a row, it locks that row until the `COMMIT` or the `ROLLBACK`. Anyone else who wants to change the same row has to wait. People who only read it don't wait, they see the old version.\n\nThe table shows this from top to bottom. Every row is one moment, and Ana and Budi each have their own column. Budi can only go on after Ana's `COMMIT`.\n\nIn Postgres and MySQL, `SELECT ... FOR UPDATE` locks a row before you change it. SQLite doesn't have that, because only one transaction can write at a time in the whole database. So the table is an example, and not a query that really ran.",
          table: {
            caption: "Two transactions that change the same order",
            head: ["Moment", "Ana", "Budi"],
            rows: [
              ["1", "BEGIN, changes order 5", "BEGIN"],
              ["2", "Still has the lock", "Wants to change order 5, and waits"],
              ["3", "COMMIT", "His change can go on"],
            ],
          },
        },
        {
          kind: "quiz",
          title: "A transaction that waits for the bank",
          question:
            "When someone buys a book, the code does this: `BEGIN`, take one off the stock, ask the bank for the money, `COMMIT`. Today the bank needs 8 seconds to answer. What happens to other people who buy the same book in that time?",
          options: [
            "Nothing, because everyone has their own transaction",
            "They get an error at once, and have to try again",
            "They can't see the book on the site until the bank answers",
            "They have to wait until the first purchase is done",
          ],
          answer: 3,
          why: "The first purchase changed the row with the stock, so that row is locked until its `COMMIT`, for all 8 seconds. Every other purchase of this book has to change the same row, so they all wait. Keep a transaction short, and never wait for something outside the database while it's open",
        },
        {
          kind: "read",
          title: "In a deadlock, two transactions wait for each other",
          body: "Ana gives Budi some of the credit on her card, card 1. At the same moment, Budi gives Ana some of his, card 2. In the table, every row is one moment again.\n\nAfter moment 2, Ana's transaction has locked card 1, and Budi's has locked card 2. Then each of them needs the card that the other one has locked. Neither can go on, and waiting longer doesn't help, because both only release their lock at the end. This is called a deadlock.\n\nThe database notices it. It stops one of the two with an error, and then the other one can go on.",
          table: {
            caption: "Two transactions that each change both cards",
            head: ["Moment", "Ana's transaction", "Budi's transaction"],
            rows: [
              ["1", "BEGIN", "BEGIN"],
              ["2", "Changes card 1", "Changes card 2"],
              ["3", "Wants card 2, and waits", "Wants card 1, and waits"],
            ],
          },
        },
        {
          kind: "quiz",
          title: "Prevent the deadlock between two cards",
          question:
            "This deadlock now happens a few times a week. What prevents it, without making it slower for everyone?",
          options: [
            "Always change the card with the lowest `id` first, whoever gives the credit",
            "Give each `UPDATE` a transaction of its own",
            "Let both transactions wait longer before they give up",
            "Read both cards before you change one of them",
          ],
          answer: 0,
          why: "Then both transactions start with card 1. The second one has to wait there, and it hasn't locked anything that the first one needs, so the first can finish. With a transaction for each `UPDATE`, credit can disappear halfway again. Do still catch the error and try again, because in a big app there's always a deadlock you didn't think of",
        },
        {
          kind: "sort",
          title: "Decide what belongs in the transaction",
          question:
            "Someone buys a ticket. Which of these should the code do between `BEGIN` and `COMMIT`?",
          groups: ["Inside", "Outside"],
          items: [
            {
              text: "Mark the seat as sold",
              group: 0,
              why: "The sold seat and the payment have to be saved together, or not at all",
            },
            {
              text: "Send an email that says the ticket is bought",
              group: 1,
              why: "You can't take an email back when something fails after it. And the mail server can be slow",
            },
            {
              text: "Take the price of the ticket off their credit",
              group: 0,
              why: "Without the seat, they'd pay for nothing. So both changes have to happen, or none",
            },
            {
              text: "Make a PDF of the ticket",
              group: 1,
              why: "This takes a few seconds, and other buyers shouldn't have to wait for it",
            },
            {
              text: "Save who bought the seat, and when",
              group: 0,
              why: "A seat that's sold, but not to anyone, is a wrong row in your database",
            },
            {
              text: "Wait until they've read the terms and pressed OK",
              group: 1,
              why: "That can take minutes, and all that time the row of the seat would be locked",
            },
          ],
          hint: "When a later part fails, does the database have to undo this one? And is it quick?",
        },
      ],
    },
    {
      slug: "migration",
      title: "Change a table while the app runs",
      summary:
        "Rename a column in steps, so that old and new code both keep working",
      blocks: [
        {
          kind: "read",
          title: "Old and new code use the same table for a while",
          body: "A new version of an app doesn't reach all servers at the same moment. For a while, old and new code run next to each other, on the same database. So a change to a table has to work for both. Renaming a column never does, because the old code asks for the old name and the new code for the new one.\n\nSo you do it in steps. First add the new column. Then let the code write to both columns, and copy the old rows. After that, let the code read the new column. Drop the old one last, when nothing uses it anymore.\n\nThe code shows how you add a column, here `phone`. Rows that are there already get `NULL` in it.",
          code: {
            lang: "sql",
            src: "ALTER TABLE customers\nADD COLUMN phone TEXT",
          },
        },
        {
          kind: "quiz",
          title: "The first minutes after a rename",
          question:
            "The column `day` should be called `ordered_on`. Someone runs this on the busy shop, and the new code goes live 2 minutes later. What happens in those 2 minutes?",
          code: {
            lang: "sql",
            src: "ALTER TABLE orders\nRENAME COLUMN day TO ordered_on",
          },
          options: [
            "Nothing, because the database remembers the old name for a while",
            "Every order fails with an error",
            "New orders are saved without a day, so someone has to fill it in later",
            "The rename is refused, because the app is still using the table",
          ],
          answer: 1,
          why: "The old code still asks for `day`, and that column doesn't exist anymore, so each of its queries gives an error. If you put the new code live first, it fails too, because `ordered_on` isn't there yet. The rename itself is very fast, and that makes it look safe. But in a busy database, even a fast `ALTER TABLE` has to wait for everyone who's using the table, and all new queries wait behind it",
        },
        {
          kind: "write",
          title: "Add a column that the old code doesn't know",
          prompt:
            "This is the first step. Add the column `ordered_on` to `orders`. The old code doesn't know this column, and it still has to be able to add orders",
          lang: "sql",
          db: OLD,
          show: ["orders"],
          solution: "ALTER TABLE orders ADD COLUMN ordered_on TEXT",
          sim: `-- The old code adds an order
INSERT INTO orders (day, total) VALUES ('2026-03-05', 15);
-- The new code adds one
INSERT INTO orders (day, total, ordered_on) VALUES ('2026-03-07', 27, '2026-03-07');
-- The old code reads
SELECT day FROM orders WHERE id = 4;
-- The new code reads
SELECT ordered_on FROM orders WHERE id = 5;
-- Rows that still have to be copied
SELECT COUNT(*) FROM orders WHERE ordered_on IS NULL`,
          expected:
            "what | result\nThe old code adds an order | done\nThe new code adds one | done\nThe old code reads | 2026-03-05\nThe new code reads | 2026-03-07\nRows that still have to be copied | 4",
          hints: [
            "The old code only sends a day and a total. What does the new column get then, and is that allowed?",
            "With a rule like NOT NULL, every order from the old code would be refused",
            "Write ALTER TABLE orders ADD COLUMN, the name, and a type, without any rules",
          ],
        },
        {
          kind: "write",
          title: "Copy the days to the new column",
          prompt:
            "The new code now writes both columns, but older orders have nothing in `ordered_on` yet. Fill it in for those orders, with the value from `day`. Orders that have an `ordered_on` already must stay as they are",
          lang: "sql",
          db: HALF,
          show: ["orders"],
          solution:
            "UPDATE orders SET ordered_on = day WHERE ordered_on IS NULL",
          sim: "SELECT * FROM orders",
          expected:
            "id | day | total | ordered_on\n1 | 2026-03-02 | 20 | 2026-03-02\n2 | 2026-03-03 | 8 | 2026-03-03\n3 | 2026-03-04 | 24 | 2026-03-04\n4 | 2026-03-05 | 15 | 2026-03-05\n5 | 2026-03-07 | 27 | 2026-03-07",
          cases: [
            {
              when: "someone has corrected the new column of one order",
              add: "UPDATE orders SET ordered_on = '2026-03-01' WHERE id = 2",
              expected:
                "id | day | total | ordered_on\n1 | 2026-03-02 | 20 | 2026-03-02\n2 | 2026-03-03 | 8 | 2026-03-01\n3 | 2026-03-04 | 24 | 2026-03-04\n4 | 2026-03-05 | 15 | 2026-03-05\n5 | 2026-03-07 | 27 | 2026-03-07",
            },
          ],
          hints: [
            "In an UPDATE, a column can get its value from another column of the same row",
            "Which orders still need a value? The new column is empty there",
            "UPDATE orders, SET ordered_on to day, WHERE ordered_on IS NULL",
          ],
        },
        {
          kind: "sort",
          title: "What you can do while old code still runs",
          question:
            "Old and new code run next to each other for an hour. Which of these can you do during that hour? And which ones only when the old code is gone?",
          groups: ["Now is fine", "Only later"],
          items: [
            {
              text: "Add a column that's allowed to be empty",
              group: 0,
              why: "The old code doesn't fill in this column, and the database accepts that",
            },
            {
              text: "Drop the column `day`",
              group: 1,
              why: "The old code still reads and writes this column, so its queries would fail",
            },
            {
              text: "Add the rule NOT NULL to `ordered_on`",
              group: 1,
              why: "The old code adds orders without this column, and all of those would be refused",
            },
            {
              text: "Copy the values to the new column, 1,000 rows at a time",
              group: 0,
              why: "Rows are only locked for a short time. Do it once more at the end, because the old code keeps adding rows",
            },
            {
              text: "Make a new table that only the new code uses",
              group: 0,
              why: "The old code never asks for this table, so nothing changes for it",
            },
          ],
          hint: "Think of the next INSERT or SELECT from the old code. Does it still work after this change?",
        },
        {
          kind: "essay",
          title: "Explain why a rename takes more than one release",
          question:
            'A colleague wants to rename a column during lunch: "It takes one second, and right after it I\'ll put the new code live." Explain what goes wrong. In which order would you do it, and why does that take more than one release?',
          points: [
            "While the new code goes live, old code still runs and asks for the old name, so its queries fail (and the other way around if the code goes first)",
            "The order: add the new column that may be empty, write both, copy the old rows, read from the new one, drop the old one last",
            "Each step has to work with the code of the release before and after it, so the old column can only go once nothing that runs still uses it",
          ],
          sample:
            "The rename takes a second, but the code on all servers isn't replaced in that same second. As long as old code runs, it asks for the old name, and every order fails. If we put the new code live first, that fails too, because the new name isn't there yet. I'd first add the new column, and allow it to be empty, because the old code doesn't fill it in. Then we release code that writes both columns. After that we copy the old rows, in small batches. Then we release code that reads the new column. Before any code stops writing the old column, that one has to be allowed to be empty as well. When nothing uses the old column anymore, we drop it. This takes a few releases, because every step has to work with the code from before it and the code after it.",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The slow morning report",
      summary:
        "Make a report fast again, and stop two people from packing the same parcel",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "The bookshop has two problems",
          body: "The bookshop has grown. It has 500 customers in five cities, 10,000 orders, and six people who pack the parcels.\n\nTwo things go wrong now. Every morning the owner opens a report, and it gets slower every week. And yesterday, two people packed the same parcel. She asks you to solve both.\n\nThe data in the tables is right, so leave it as it is. The problems are in the queries. First you work on the three pages of the report: the sales of November, the oldest open orders, and the best customers in each city. After that, you write the query that gives a parcel to one person only.",
        },
        {
          kind: "write",
          title: "Add up the orders of November by city",
          prompt:
            "The first page of the report shows how much was ordered in every city in November 2026. Give the city and the sum of the totals. The old query chose the month with substr(day, 1, 7) = '2026-11', and that made it slow. There's an index on `day`, and one on the `id` of both tables. Write the query so that it only reads the orders of November",
          lang: "sql",
          db: BIG,
          add: BY_DAY,
          show: ["orders", "customers"],
          solution:
            "SELECT customers.city, SUM(orders.total) AS money\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.day >= '2026-11-01' AND orders.day < '2026-12-01'\nGROUP BY customers.city",
          expected:
            "city | money\nBandung | 8308\nJakarta | 2748\nMakassar | 4892\nMedan | 7469\nSolo | 4906",
          cases: [
            {
              when: "the orders on the last day of November have higher totals",
              add: "UPDATE orders SET total = total + 100 WHERE day = '2026-11-30'",
              expected:
                "city | money\nBandung | 10208\nJakarta | 3548\nMakassar | 4892\nMedan | 7469\nSolo | 4906",
            },
          ],
          work: {
            when: "10,000 orders",
            expected:
              "city | money\nBandung | 8308\nJakarta | 2748\nMakassar | 4892\nMedan | 7469\nSolo | 4906",
            enough: 14891,
            most: 40000,
          },
          hints: [
            "Why did the old query read all the orders? Look at what's around the column day",
            "In the index, the days of November are next to each other. What's the first one, and where do you stop?",
            "Join the tables. Use WHERE for days from '2026-11-01' on and before '2026-12-01', and GROUP BY the city",
          ],
        },
        {
          kind: "write",
          title: "Find the oldest open orders fast",
          prompt:
            "The second page shows the five oldest orders that are still open, with the query below. There's an index on `day` already, but the query still reads thousands of orders. Make an index with which it can stop after five",
          lang: "sql",
          db: BIG,
          add: `${BY_DAY}; UPDATE orders SET status = 'paid' WHERE id < 9000`,
          show: ["orders"],
          solution: "CREATE INDEX orders_status_day ON orders (status, day);",
          after:
            "SELECT id, day\nFROM orders\nWHERE status = 'open'\nORDER BY day\nLIMIT 5;",
          expected:
            "id | day\n9008 | 2026-11-25\n9058 | 2026-11-27\n9108 | 2026-11-29\n9158 | 2026-12-01\n9208 | 2026-12-03",
          work: {
            when: "10,000 orders",
            expected:
              "id | day\n9008 | 2026-11-25\n9058 | 2026-11-27\n9108 | 2026-11-29\n9158 | 2026-12-01\n9208 | 2026-12-03",
            enough: 37,
            most: 150,
          },
          hints: [
            "In the index, all open orders should be next to each other. In which order should they be?",
            "You need two columns. The one that you compare with = goes first",
            "Write CREATE INDEX on orders, with status first and then day between the brackets",
          ],
        },
        {
          kind: "write",
          title: "Find the two best customers in each city",
          prompt:
            "The third page is new. It shows the two customers who spent the most in every city. Give the city, the name, and the sum of their totals. When two customers share second place, give both",
          lang: "sql",
          db: LINES,
          add: "INSERT INTO customers VALUES (6, 'Fitri', 'Medan'), (7, 'Gilang', 'Bandung'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 40, NULL), (9, 7, '2026-03-10', 30, NULL), (10, 4, '2026-03-11', 9, NULL)",
          show: ["customers", "orders"],
          solution:
            "WITH spent AS (\n  SELECT customers.id, customers.city, customers.name,\n    SUM(orders.total) AS money\n  FROM customers\n  JOIN orders ON orders.customer_id = customers.id\n  GROUP BY customers.id, customers.city, customers.name\n),\nranked AS (\n  SELECT city, name, money,\n    RANK() OVER (PARTITION BY city ORDER BY money DESC) AS place\n  FROM spent\n)\nSELECT city, name, money\nFROM ranked\nWHERE place <= 2",
          expected:
            "city | name | money\nBandung | Ana | 51\nBandung | Citra | 35\nMakassar | Dewi | 9\nMedan | Fitri | 40\nMedan | Budi | 27",
          cases: [
            {
              when: "two customers in Bandung share second place, and they have the same name",
              add: "UPDATE orders SET total = 35 WHERE id = 9; UPDATE customers SET name = 'Citra' WHERE id = 7",
              expected:
                "city | name | money\nBandung | Ana | 51\nBandung | Citra | 35\nBandung | Citra | 35\nMakassar | Dewi | 9\nMedan | Fitri | 40\nMedan | Budi | 27",
            },
            {
              when: "two customers in Bandung share first place",
              add: "UPDATE orders SET total = 43 WHERE id = 5",
              expected:
                "city | name | money\nBandung | Ana | 51\nBandung | Citra | 51\nMakassar | Dewi | 9\nMedan | Fitri | 40\nMedan | Budi | 27",
            },
          ],
          hints: [
            "You need two steps. How much did every customer spend? And what place is that in their own city?",
            "You can put two queries in one WITH, with a comma between them. The second one reads from the first",
            "In the first query, use SUM and GROUP BY the customer. In the second, use RANK with PARTITION BY city. After the WITH, keep the places up to 2",
          ],
        },
        {
          kind: "write",
          title: "Take a parcel that nobody else has",
          prompt:
            "When someone takes a parcel, the old code first checked if it was free, and then wrote their name in `packer`. So two people could get the same one. Write one query that does both. It must never take a parcel away from someone who has it already. The first `?` is the name of the packer, and the second one is the `id` of the parcel",
          lang: "sql",
          db: PACKING,
          show: ["parcels"],
          values: ["Citra", 2],
          solution:
            "UPDATE parcels SET packer = ? WHERE id = ? AND packer IS NULL",
          sim: "SELECT * FROM parcels",
          changes: 1,
          expected:
            "id | city | packer\n1 | Bandung | Budi\n2 | Medan | Citra\n3 | Bandung | NULL",
          cases: [
            {
              when: "Budi has the parcel already",
              changes: 0,
              values: ["Citra", 1],
              expected:
                "id | city | packer\n1 | Bandung | Budi\n2 | Medan | NULL\n3 | Bandung | NULL",
            },
          ],
          hints: [
            "Checking and changing have to happen in the same query, so nobody can come in between",
            "What's in `packer` when a parcel is still free? Use that in your condition",
            "UPDATE parcels, SET the packer to ?, WHERE the id is ? AND the packer IS NULL",
          ],
        },
        {
          kind: "essay",
          title: "Explain why a transaction isn't enough",
          question:
            'A colleague looks at the old code for taking a parcel. It has a `SELECT` to see if the parcel is free, and then an `UPDATE` with the name. The colleague says: "Put BEGIN and COMMIT around it, and it\'s fixed." The database is Postgres with its normal settings. Explain why two people can still get the same parcel, and what your single query does differently. How does the app know who got the parcel?',
          points: [
            "Both transactions can do the SELECT before either has saved, so both see it's free. BEGIN and COMMIT make it all or nothing, not one at a time",
            "The one UPDATE checks and changes together: the second one waits for the row, looks again, and no longer fits the WHERE",
            "The database reports how many rows changed: 1 means you have it, 0 means someone was faster, and the app has to look at that",
          ],
          sample:
            "A transaction makes sure that all changes happen or none of them. It doesn't make other people wait while you only read. So two people can run the SELECT at the same moment, and both see that parcel 2 is free. Then both write their name. The last one overwrites the first, and both start packing. In my query, the check is part of the UPDATE. The second person has to wait until the first change is saved. Then the database looks at the row again, finds a name in it, and changes nothing. The database also says how many rows were changed. With 1, the parcel is yours. With 0, someone else was first, and the app can tell you that and show the next parcel.",
        },
      ],
    },
  ],
})
