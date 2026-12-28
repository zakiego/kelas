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
  goal: "find out why a query is slow, and what two users do to each other",
  needs: "SQL Intermediate",
  lessons: [
    {
      slug: "plan",
      title: "Read the plan",
      summary: "The database tells you how it will look",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "How, and not what",
          body: "You say what you want, and the database decides how to get it. `EXPLAIN QUERY PLAN` in front of a query shows that decision instead of the rows. `SCAN` means it goes through the table row by row. `SEARCH` means it jumps to a place first, here with an index. In Postgres and MySQL it's `EXPLAIN`. There a scan is called Seq Scan or ALL.",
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
          title: "Over sixty",
          question:
            "The same 10,000 orders, with the same index on `customer_id`. This query gives back 666 orders. How many does the database read for it?",
          db: BIG,
          add: BY_CUSTOMER,
          code: {
            lang: "sql",
            src: "EXPLAIN QUERY PLAN\nSELECT id\nFROM orders\nWHERE total >= 61",
            run: true,
          },
          options: [
            "666, because that's how many it gives back",
            "20, because that's how many a customer has",
            "10,000, and it throws most of them away",
            "None, it only needs the index",
          ],
          answer: 2,
          why: "The plan says `SCAN`. The index is sorted by customer and says nothing about the total, so there's no place to jump to. What comes back says nothing about how much was read.",
        },
        {
          kind: "quiz",
          title: "The index is right there",
          question:
            "Now there's an index on `day`. Someone wants the orders of March, and the plan still says `SCAN`. Why?",
          db: BIG,
          add: BY_DAY,
          code: {
            lang: "sql",
            src: "EXPLAIN QUERY PLAN\nSELECT id, total\nFROM orders\nWHERE substr(day, 1, 7) = '2026-03'",
            run: true,
          },
          options: [
            "It's sorted by `day`, and the query asks about something worked out from it",
            "An index only works with `=` on a whole number, and a day is a text",
            "March has too many orders for an index",
            "The index is new, and the database still has to get used to it",
          ],
          answer: 0,
          why: "`substr(day, 1, 7)` takes the first 7 letters, and the database doesn't know that this keeps the order. So it works that out for every row. Leave the column alone on its side of the comparison, and the index can be used.",
        },
        {
          kind: "write",
          title: "March, but quick",
          prompt:
            "How many orders were there in March 2026, and what do they add up to? Give both numbers in one row. The index on `day` is there, so write it in a way that can use it",
          lang: "sql",
          db: BIG,
          add: BY_DAY,
          show: ["orders"],
          solution:
            "SELECT COUNT(*) AS orders, SUM(total) AS money\nFROM orders\nWHERE day >= '2026-03-01' AND day < '2026-04-01'",
          expected: "orders | money\n849 | 29238",
          cases: [
            {
              when: "some days of March have other totals",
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
            "March is a piece out of a sorted list of days. Where does it start, and where does it end?",
            "Any function around `day` turns the index off again",
            "Two comparisons with AND: from '2026-03-01' on, and before '2026-04-01'",
          ],
        },
        {
          kind: "sort",
          title: "Is a scan bad",
          question: "The plan says `SCAN`. Is that worth a fix?",
          groups: ["Fix it", "Leave it"],
          items: [
            {
              text: "Every visitor's home page looks for one coupon in a table of 2 million",
              group: 0,
              why: "One row is needed, and 2 million are read, for every single visitor",
            },
            {
              text: "At night a program adds up every order ever made",
              group: 1,
              why: "It needs all the rows anyway, so there's nothing to jump over",
            },
            {
              text: "A list of 34 provinces, filtered by island",
              group: 1,
              why: "It fits in one small read. An index would only add a detour",
            },
            {
              text: "A phone app asks for new messages every 5 seconds, from 8 million",
              group: 0,
              why: "It picks a few rows, and it does so all day long for everyone",
            },
            {
              text: "98 in 100 orders are paid, and a program exports the paid ones with all their columns",
              group: 1,
              why: "It needs nearly every row. Walking to each one through an index would take longer than just reading",
            },
          ],
          hint: "How many of the rows it reads does it really need, and how often does it run?",
        },
      ],
    },
    {
      slug: "index-order",
      title: "Two columns, one index",
      summary: "The first column decides what an index is good for",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "City first, then name",
          body: "An index can have more than one column, and their order matters. Think of cards sorted by city, and inside a city by name. Everyone from Bandung is together, and Budi from Bandung is easy too. But everyone called Budi is spread over the whole drawer. So put first what a query compares with `=`. A range, like `day > ...`, comes after it.",
          figure: "scattered",
          code: {
            lang: "sql",
            src: "CREATE INDEX people_city_name\nON people (city, name)",
          },
        },
        {
          kind: "sort",
          title: "What it can jump to",
          question:
            "There's one index on `orders`: `(customer_id, day)`. Which of these can jump straight to their rows with it?",
          groups: ["Jumps", "Reads it all"],
          items: [
            {
              text: "`WHERE customer_id = 42`",
              group: 0,
              why: "The first column alone is enough. All cards of 42 are next to each other",
            },
            {
              text: "`WHERE day = '2026-03-03'`",
              group: 1,
              why: "That day can be in the piece of every customer. Some databases hop from piece to piece, but don't count on it",
            },
            {
              text: "`WHERE day > '2026-03-01' AND customer_id = 42`",
              group: 0,
              why: "It doesn't matter in which order you write the conditions. Both columns are there",
            },
            {
              text: "`WHERE customer_id > 0 AND day = '2026-03-03'`",
              group: 1,
              why: "The first condition fits everyone, so it still goes past every card",
            },
            {
              text: "`WHERE customer_id = 42 ORDER BY day`",
              group: 0,
              why: "Inside one customer the cards are already by day, so there's not even anything to sort",
            },
          ],
          hint: "Picture the cards. Are the ones you need next to each other?",
        },
        {
          kind: "write",
          title: "Open orders of December",
          prompt:
            "The shop wants to know every morning how much of December is still open. The query is below. 200 of the 10,000 orders are open, and about 850 are from December. Make one index that uses both columns as well as it can",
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
            "One of the two is an exact match, and the other is a range",
            "The order of the conditions in WHERE says nothing. With the range first in the index, the open ones are spread through all of December",
            "CREATE INDEX on orders, with status and then day in brackets",
          ],
        },
        {
          kind: "write",
          title: "Already in order",
          prompt:
            "The query below shows the five largest orders that are still open. Now it finds all the open ones and sorts them, to keep five. With the right index it can start at the largest and stop after five. Make that index",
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
            "Inside the open ones, how should the cards be sorted so that the first five are the answer?",
            "An index can be read from both ends, so largest first isn't a problem",
            "The column with = first, then the one in ORDER BY",
          ],
        },
        {
          kind: "quiz",
          title: "It never opened the table",
          question:
            "With the index `(customer_id, day)` this plan says `COVERING INDEX`. What does that mean?",
          db: BIG,
          add: "CREATE INDEX orders_customer_day ON orders (customer_id, day)",
          code: {
            lang: "sql",
            src: "EXPLAIN QUERY PLAN\nSELECT day\nFROM orders\nWHERE customer_id = 42",
            run: true,
          },
          options: [
            "The index covers every customer in the table, so no one is missing",
            "Everything the query needs is on the cards",
            "The index is hidden behind another one that's used first",
            "The database made this index by itself, for this query",
          ],
          answer: 1,
          why: "The days are on the cards themselves. Ask for `total` too, and it has to walk to every row again. Postgres calls this an Index Only Scan, and still looks at rows that changed a moment ago. It's one more reason to ask only for the columns you need.",
        },
        {
          kind: "quiz",
          title: "One too many",
          question:
            "A table has three indexes: `(customer_id)`, `(customer_id, day)` and `(day)`. Every insert has to update all three. Which one can go without making a query slow?",
          options: [
            "`(day)`, because the second one has the day in it",
            "`(customer_id, day)`, because the other two have both columns",
            "None, all three are different",
            "`(customer_id)`, because the second one starts with it",
          ],
          answer: 3,
          why: "Everything you can find with `(customer_id)` you can find with `(customer_id, day)` too. The other way around doesn't work: two separate indexes aren't sorted by the pair, and the day in the second one is only sorted inside a customer.",
        },
      ],
    },
    {
      slug: "next-page",
      title: "The next page",
      summary: "OFFSET reads everything it skips",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Skip, skip, skip",
          body: "A list with thousands of rows comes in pages. `LIMIT 3 OFFSET 6` skips six rows and gives the next three. It works, but skipping isn't free: the database can't know where row 7 is, so it goes past the first six one by one and throws them away. On page 2 nobody notices. On page 500 it reads 500 pages to show you one.",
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
          title: "Seen it before",
          question:
            "You read page 1 of the newest orders. While you read, two new orders come in. Then you ask for page 2, with `OFFSET`. What do you see?",
          options: [
            "Exactly what comes after page 1",
            "The last two of page 1 again, on top",
            "The two new orders",
            "Two orders are missing between the pages",
          ],
          answer: 1,
          why: "`OFFSET` counts from the top, and the top moved down by two. When orders are deleted it goes the other way, and you miss some without knowing. So it's not only slow, it's also not quite right.",
        },
        {
          kind: "write",
          title: "From here on",
          prompt:
            "Don't count, remember where you were. The list has the newest orders first, by `id`. The last one on screen was the order with the `id` in `?`. Give the `id` and the `day` of the next five",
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
              when: "some orders were deleted, and the last one was 200",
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
            "The next ones are older. What does that say about their id?",
            "A condition on the id lets the database jump there. No OFFSET needed",
            "WHERE the id is smaller than ?, then ORDER BY and LIMIT",
          ],
        },
        {
          kind: "read",
          title: "When two are the same",
          body: "Sorted by day, one column isn't enough: 27 orders share a day, and a page can end in the middle of them. Sort by a second column too that's never the same. SQL compares pairs: `(day, id) < ('2026-03-03', 1675)` means an earlier day, or the same day with a smaller id. In MySQL that's slow, so there you write it out with `OR`.",
          db: BIG,
          code: {
            lang: "sql",
            src: "SELECT id, day\nFROM orders\nWHERE (day, id) < ('2026-03-03', 1675)\nORDER BY day DESC, id DESC\nLIMIT 4",
            run: true,
          },
        },
        {
          kind: "write",
          title: "The biggest ones",
          prompt:
            "This list has the largest `total` on top, and the largest `id` first when the total is the same. There's an index on `(total, id)`, so it doesn't have to sort. The last one on screen had the total and the id in the two `?`. Give the `id` and `total` of the next five",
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
              when: "the index is gone",
              add: "DROP INDEX orders_total",
              values: [30, 5000],
              expected:
                "id | total\n4946 | 30\n4886 | 30\n4826 | 30\n4766 | 30\n4706 | 30",
            },
            {
              when: "the page ended at the last one with 64",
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
            "What comes after it: a smaller total, or the same total with a smaller id",
            "Compare the pair in one go, in the same order as you sort",
            "WHERE (total, id) < (?, ?), and then the ORDER BY with both going down",
          ],
        },
      ],
    },
    {
      slug: "ask-once",
      title: "Ask once",
      summary: "A hundred quick queries are slow, and one join can count twice",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Quick, a hundred times",
          body: "A page lists 50 orders with the name of the customer. The code asks for the orders, and then in a loop for each customer. Every query is quick in the database. But each one also travels to the server and back, one after the other. Nothing stands out in the list of slow queries, yet the page is slow. It's called the N+1 problem.",
          code: {
            lang: "text",
            src: "SELECT * FROM orders\nORDER BY id DESC LIMIT 50\n\nand then, for every order:\n  SELECT name FROM customers\n  WHERE id = 1\n  SELECT name FROM customers\n  WHERE id = 3\n  ...",
          },
        },
        {
          kind: "quiz",
          title: "Count the trips",
          question:
            "A page shows 40 orders. For each one the code asks for the customer, and then for the lines of the order. A trip to the database takes 5 milliseconds. How long are they on the road?",
          options: [
            "10 milliseconds, there are only two kinds of question",
            "About 200 milliseconds",
            "15 milliseconds, one for every table",
            "About 400 milliseconds",
          ],
          answer: 3,
          why: "One for the list, and then 40 times two: 81 trips of 5 milliseconds. With a join, or with one query for each table, it's one or three trips, for 40 orders or for 400.",
        },
        {
          kind: "write",
          title: "In one go",
          prompt:
            "Replace the loop with one query. For the three newest orders, give the `id`, the name of the customer, and how many copies of books are in it. The newest goes on top, and a later order has a higher `id`",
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
              when: "a new order has three kinds of books",
              add: "INSERT INTO orders VALUES (8, 4, '2026-03-09', 60, NULL); INSERT INTO order_items VALUES (8, 1, 2, 8), (8, 3, 4, 9), (8, 6, 1, 7)",
              expected:
                "id | name | copies\n8 | Dewi | 7\n7 | Budi | 1\n6 | Ana | 1",
            },
          ],
          hints: [
            "Three tables: the order, who made it, and what's in it",
            "An order with two lines is there twice after the join, so you need one pile per order",
            "Two joins, GROUP BY the id and the name, SUM of the quantity, then ORDER BY and LIMIT",
          ],
        },
        {
          kind: "quiz",
          title: "Ana spent too much",
          question:
            "Ana's three orders are 20, 24 and 7, so 51 together. This says 71. Where does the 20 extra come from?",
          db: LINES,
          folded: ["orders", "order_items"],
          code: {
            lang: "sql",
            src: "SELECT orders.customer_id,\n  SUM(orders.total) AS money,\n  SUM(order_items.quantity) AS copies\nFROM orders\nJOIN order_items\n  ON order_items.order_id = orders.id\nGROUP BY orders.customer_id",
            run: true,
          },
          options: [
            "Order 1 has two lines, so its total is in there twice",
            "`SUM` adds the quantity to the money when both are in one query",
            "Someone else's order is in her pile, because the ids match",
            "The prices went up since she ordered, and it uses the new ones",
          ],
          answer: 0,
          why: "The join makes a row for every line. Order 1 has two, and each of those rows has the 20 in it. The copies are right, because every line is there once. Adding up something from the side that got repeated is always too much.",
        },
        {
          kind: "read",
          title: "One pile first",
          body: "The way out: make one row per order before you join. `WITH` gives a query a name, and after that you use it like a table. Here `per_order` has one row for every order, so joining it doesn't repeat anything. It also makes a long query easier to read, because you can follow it from top to bottom.",
          db: LINES,
          code: {
            lang: "sql",
            src: "WITH per_order AS (\n  SELECT order_id, SUM(quantity) AS copies\n  FROM order_items\n  GROUP BY order_id\n)\nSELECT orders.id, orders.total, per_order.copies\nFROM orders\nJOIN per_order\n  ON per_order.order_id = orders.id",
            run: true,
          },
        },
        {
          kind: "write",
          title: "Both numbers right",
          prompt:
            "Give for every customer who ordered: the `customer_id`, what their orders add up to, and how many copies they bought. An order can still be empty, and its total counts too",
          lang: "sql",
          db: LINES,
          show: ["orders", "order_items"],
          solution:
            "WITH per_order AS (\n  SELECT order_id, SUM(quantity) AS copies\n  FROM order_items\n  GROUP BY order_id\n)\nSELECT orders.customer_id,\n  SUM(orders.total) AS money,\n  SUM(per_order.copies) AS copies\nFROM orders\nLEFT JOIN per_order ON per_order.order_id = orders.id\nGROUP BY orders.customer_id",
          expected:
            "customer_id | money | copies\n1 | 51 | 5\n2 | 27 | 2\n3 | 35 | 3",
          cases: [
            {
              when: "Citra has an order that's still empty",
              add: "INSERT INTO orders VALUES (8, 3, '2026-03-10', 5, NULL)",
              expected:
                "customer_id | money | copies\n1 | 51 | 5\n2 | 27 | 2\n3 | 40 | 3",
            },
            {
              when: "Budi gets a discount on three kinds of books, and two orders cost the same",
              add: "INSERT INTO orders VALUES (8, 2, '2026-03-10', 15, NULL); INSERT INTO order_items VALUES (8, 1, 1, 8), (8, 6, 1, 7), (8, 3, 2, 9)",
              expected:
                "customer_id | money | copies\n1 | 51 | 5\n2 | 42 | 6\n3 | 35 | 3",
            },
          ],
          hints: [
            "The copies come from the lines and the money from the orders. Only one of the two may be repeated by a join",
            "First one row per order with its copies, like in the last step. Then add up per customer. And which join keeps an order without lines?",
            "WITH per_order, LEFT JOIN it to orders, GROUP BY the customer, and SUM both columns",
          ],
        },
      ],
    },
    {
      slug: "windows",
      title: "Keep the detail",
      summary: "Window functions add up without squeezing the rows",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Look around you",
          body: "`GROUP BY` squeezes a pile into one row, and the single orders are gone. Sometimes you want both: every order, and next to it what that customer spent in all. That's a window function. `OVER` says which rows to look at, and `PARTITION BY` keeps it to the rows with the same customer. Every row stays, and gets the answer next to it.",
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
          title: "Dearer than usual",
          prompt:
            "Give the title, the author and the price of every book, and next to it the highest price of any book by that author",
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
            "All six books have to stay, so there's no GROUP BY",
            "It's the largest one, and it only looks at books by the same author",
            "MAX(price), then OVER with PARTITION BY author in its brackets",
          ],
        },
        {
          kind: "read",
          title: "First, second, third",
          body: "`RANK()` gives every row a place, and the `ORDER BY` inside `OVER` says what the places go by. Two equal rows share a place. `ROW_NUMBER()` never shares, it just picks one first. `WHERE` runs before the places are known, so to pick by place you put the query in a `WITH`. Add `PARTITION BY`, and every group has its own first place.",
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
          title: "The best of each",
          prompt:
            "Give the largest order of every customer: `customer_id`, the `id` of the order, and its `total`. If someone has two orders that are both the largest, give both",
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
            "Give every order its place among the orders of the same customer first, and then keep only the first places",
            "WHERE can't see the place in the same query. In the query around it, it can",
            "WITH ranked AS, with RANK() OVER (PARTITION BY the customer ORDER BY the total, going down), then WHERE place = 1",
          ],
        },
        {
          kind: "write",
          title: "Running total",
          prompt:
            "The owner wants to see the money grow, order by order. Give the `id`, the `total`, and what all orders up to and including this one add up to, going by `id`. With an ORDER BY inside `OVER`, a SUM adds up from the first row to this one, and rows that tie are added together",
          lang: "sql",
          db: LINES,
          show: ["orders"],
          solution:
            "SELECT id, total,\n  SUM(total) OVER (ORDER BY id) AS so_far\nFROM orders",
          expected:
            "id | total | so_far\n1 | 20 | 20\n2 | 8 | 28\n3 | 24 | 52\n4 | 15 | 67\n5 | 27 | 94\n6 | 7 | 101\n7 | 12 | 113",
          cases: [
            {
              when: "there's an index on the total, and an order was typed in for an earlier day",
              add: "CREATE INDEX orders_total ON orders (total); INSERT INTO orders VALUES (8, 4, '2026-03-01', 10, NULL)",
              expected:
                "id | total | so_far\n1 | 20 | 20\n2 | 8 | 28\n3 | 24 | 52\n4 | 15 | 67\n5 | 27 | 94\n6 | 7 | 101\n7 | 12 | 113\n8 | 10 | 123",
            },
            {
              when: "there's one more order, from the same day as the last",
              add: "INSERT INTO orders VALUES (8, 4, '2026-03-09', 10, NULL)",
              expected:
                "id | total | so_far\n1 | 20 | 20\n2 | 8 | 28\n3 | 24 | 52\n4 | 15 | 67\n5 | 27 | 94\n6 | 7 | 101\n7 | 12 | 113\n8 | 10 | 123",
            },
          ],
          hints: [
            "It's one long line of orders, so there's nothing to PARTITION",
            "The same SUM as before, but now the order of the rows matters",
            "SUM(total) OVER, with ORDER BY id in the brackets",
          ],
        },
        {
          kind: "write",
          title: "Two steps in a row",
          prompt:
            "Who spent the most? Give every `customer_id` who ordered, what they spent in all, and their place. That's two steps, and `WITH` can hold both: write a comma after the first query, then the name of the second one. The second can read from the first",
          lang: "sql",
          db: LINES,
          show: ["orders"],
          solution:
            "WITH spent AS (\n  SELECT customer_id, SUM(total) AS money\n  FROM orders\n  GROUP BY customer_id\n),\nranked AS (\n  SELECT customer_id, money,\n    RANK() OVER (ORDER BY money DESC) AS place\n  FROM spent\n)\nSELECT customer_id, money, place\nFROM ranked",
          expected:
            "customer_id | money | place\n1 | 51 | 1\n3 | 35 | 2\n2 | 27 | 3",
          cases: [
            {
              when: "two customers spent the same",
              add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 27, NULL)",
              expected:
                "customer_id | money | place\n1 | 51 | 1\n3 | 35 | 2\n2 | 27 | 3\n4 | 27 | 3",
            },
          ],
          hints: [
            "First one row per customer with their total. Only then is there something to rank",
            "The second query reads from the name of the first one, like from a table",
            "WITH spent AS, a SUM with GROUP BY, a comma, then a query from spent with RANK() OVER (ORDER BY the money, going down)",
          ],
        },
        {
          kind: "sort",
          title: "Squeeze or keep",
          question:
            "What do these questions need: one row for a whole group, or every row with something next to it?",
          groups: ["GROUP BY", "OVER"],
          items: [
            {
              text: "How much did each city spend?",
              group: 0,
              why: "One line for a city is the whole answer. Nobody asks about single orders",
            },
            {
              text: "Every order, with what part it is of the day's sales",
              group: 1,
              why: "All orders are in the answer, and each needs a number about its day",
            },
            {
              text: "The three cheapest books of every author",
              group: 1,
              why: "You need places inside an author, and then the books themselves",
            },
            {
              text: "Which customers ordered more than five times?",
              group: 0,
              why: "You count, and then keep or drop someone as a whole",
            },
            {
              text: "Every month's sales, next to the month before",
              group: 1,
              why: "A row has to look at the row before it, and all months stay",
            },
          ],
          hint: "Do the single rows still have to be in the answer?",
        },
      ],
    },
    {
      slug: "lost-update",
      title: "At the same time",
      summary: "Read, think, write back, and someone's change is gone",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Both saw five",
          body: "Two people sell the same book in the same second. The code reads the stock, takes one off, and writes it back. Both read 5, and both write 4. Two books are gone, the database says one, and there's no error. It's called a lost update. The SQLite in your browser has no second person, so this is a drawing, not a real run.",
          figure: "lost-update",
        },
        {
          kind: "quiz",
          title: "But it's in a transaction",
          question:
            "A colleague puts the reading and the writing between `BEGIN` and `COMMIT`. In Postgres and MySQL, the way they come out of the box, what does that change?",
          code: {
            lang: "text",
            src: "Ana                Budi\nBEGIN\n                   BEGIN\nreads stock: 5\n                   reads stock: 5\nwrites 4\nCOMMIT\n                   writes 4\n                   COMMIT",
          },
          options: [
            "Nothing. Both still read 5, and the last one to write wins",
            "Budi can't read the stock before Ana is done, so he reads 4",
            "Budi's `COMMIT` fails, because the row changed since he read it",
            "The database sees that there were two sales, and makes it 3",
          ],
          answer: 0,
          why: "All or nothing isn't the same as one at a time. A plain read doesn't stop anyone, so Budi writes down what he worked out from an old number. How much a transaction shields you from others is a setting, and that's the next lesson.",
        },
        {
          kind: "write",
          title: "Say what changes",
          prompt:
            "Sell one copy of the book with the `id` in `?`. Don't write a number down, say what has to change, so that two sales at once both count. And when there's nothing left, nothing should change",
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
              when: "it's Dracula, and that's sold out",
              values: [2],
              changes: 0,
              expected:
                "id | title | stock\n1 | Emma | 5\n2 | Dracula | 0\n3 | Persuasion | 1",
            },
            {
              when: "it's Emma, with 5 left",
              values: [1],
              changes: 1,
              expected:
                "id | title | stock\n1 | Emma | 4\n2 | Dracula | 0\n3 | Persuasion | 1",
            },
          ],
          hints: [
            "The database can do the sum itself, with whatever the stock is at that moment",
            "Checking the stock in a SELECT first opens the same gap again. Where else can the check go?",
            "SET stock to stock - 1, WHERE the id is ? AND the stock is above 0",
          ],
        },
        {
          kind: "quiz",
          title: "Did it work",
          question:
            "Two people buy the last copy at once, both with that `UPDATE`. How does the app know who got it?",
          options: [
            "One of them gets an error, because the book is gone",
            "It reads the stock again afterwards, and sees if it went down",
            "The database says how many rows changed",
            "It can't know that, so it has to apologize later",
          ],
          answer: 2,
          why: "With one row changed the book is yours, with none it isn't. The second one waits for the first, looks at the row again, and finds a stock of 0, so nothing fits its `WHERE`. That's not an error, so the app has to look at the number. Reading the stock again could show someone else's sale.",
        },
        {
          kind: "write",
          title: "Someone was faster",
          prompt:
            "Two people edit the same page for minutes, so taking one off is no help here. The page has a `version`. Save the new text, make the version one higher, but only if it's still the version you opened. The `?` are the new `body`, the `id` and the version you opened, in that order",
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
              when: "someone else saved it first",
              changes: 0,
              add: "UPDATE pages SET body = 'Closed today', version = 4 WHERE id = 1",
              expected:
                "id | body | version\n1 | Closed today | 4\n2 | Free coffee on Monday | 7",
            },
          ],
          hints: [
            "If someone saved in between, the version isn't what you opened anymore",
            "Then no row should fit, and the app can say that someone was faster",
            "SET the body and version + 1, WHERE the id AND the version are the ones in the last two ?",
          ],
        },
        {
          kind: "sort",
          title: "Can it get lost",
          question:
            "Two of these run at the same moment. Can a change get lost?",
          groups: ["Can get lost", "Safe"],
          items: [
            {
              text: "`UPDATE posts SET likes = likes + 1 WHERE id = 9`",
              group: 1,
              why: "The database adds to whatever is there, and does the second one after the first",
            },
            {
              text: "The app reads 10 likes, and sends `SET likes = 11`",
              group: 0,
              why: "The number was worked out before the other one's change was there",
            },
            {
              text: "Both add a row with `INSERT INTO likes`, and the page counts the rows",
              group: 1,
              why: "Nobody writes over anything. Two rows are two likes",
            },
            {
              text: "A form loads the whole address, you change the street, and it saves every field",
              group: 0,
              why: "It also writes back the old phone number, which someone may have just changed",
            },
            {
              text: "`UPDATE seats SET buyer = 7 WHERE id = 3 AND buyer IS NULL`",
              group: 1,
              why: "The second one finds a seat that has a buyer, so nothing fits anymore",
            },
          ],
          hint: "Does what gets written depend on something that was read earlier?",
        },
      ],
    },
    {
      slug: "isolation",
      title: "What others see",
      summary: "Isolation decides how alone you are",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Alone, or almost",
          body: "While your transaction runs, others keep saving. Do you see that? Isolation decides. With Read Committed, every query sees what's saved at that moment. With Repeatable Read, you keep seeing the data as it was at your first query. Postgres starts with the first and MySQL with the second. SQLite lets one write at a time, so this can't be shown here for real.",
          code: {
            lang: "text",
            src: "Read Committed\n\nowner              Budi\nBEGIN\nopen orders: 51\n                   pays 12\n                   COMMIT\nopen orders: 39\nCOMMIT",
          },
        },
        {
          kind: "write",
          title: "One moment",
          prompt:
            "A report asks what's open, and then what's paid. Budi pays 12 in between, and now those 12 are in both numbers. But one query always looks at one moment, also with Read Committed. Give both in one row: what's open, and what's paid. `CASE WHEN paid_on IS NULL THEN total ELSE 0 END` is the total for an open order, and 0 for the others",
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
            "Every order counts in one of the two numbers. The other gets a 0 for it",
            "You need two sums next to each other, and no WHERE, or half of the orders is gone",
            "SUM around the CASE from the task, and a second SUM where the total and the 0 have changed places",
          ],
        },
        {
          kind: "read",
          title: "Someone has to stay",
          body: "The shop has one rule: somebody always stays. Ana checks: Budi is here, so she can go. In the same moment Budi checks: Ana is here, so he can go. Each of them was right about what they saw, and they changed different rows. So nothing was overwritten, and still nobody is left. This is called write skew, and it's a drawing again.",
          figure: "skew",
        },
        {
          kind: "quiz",
          title: "What stops it",
          question:
            "Which of these makes sure that somebody stays, also when both press at the same moment?",
          options: [
            "Repeatable Read, because then both keep seeing two people",
            "Checking a second time, right before saving",
            "A `UNIQUE` rule on the names of who's in the shop",
            "Serializable, where it ends as if one came after the other",
          ],
          answer: 3,
          why: "Whoever goes first, one after the other never ends with an empty shop. So under Serializable one of the two gets an error. The app catches that and tries again, and then sees that nobody else is there. Repeatable Read lets both through in Postgres and MySQL, because they changed different rows. Serializable costs speed and those retries, so it's not the default.",
        },
        {
          kind: "sort",
          title: "How alone",
          question:
            "The database runs with Read Committed, like Postgres does by default. Is that enough here?",
          groups: ["Enough", "Needs more"],
          items: [
            {
              text: "`SET stock = stock - 1` for one sold book",
              group: 0,
              why: "One statement that does its own sum. The second one waits and uses the new number",
            },
            {
              text: "Count the bookings of a room, and add one if there are fewer than 20",
              group: 1,
              why: "Two people can both count 19 before either booking is there",
            },
            {
              text: "Show a list of books on a page",
              group: 0,
              why: "One query, and a book that was added a moment later isn't a problem",
            },
            {
              text: "A yearly report with ten queries that have to add up",
              group: 1,
              why: "Each query looks at another moment, so the parts may not fit together",
            },
            {
              text: "Two people sign up with one username, and there's a `UNIQUE` rule",
              group: 0,
              why: "The rule is checked for every row that comes in, whatever the setting is",
            },
          ],
          hint: "Is a decision made with something that someone else can change in the meantime?",
        },
        {
          kind: "essay",
          title: "The course with 21",
          question:
            "A course has 20 places. The code counts the sign-ups in a transaction, and adds one when there are fewer than 20. Everything runs in Read Committed. Last night 21 people got in, and there was no error. Explain to a colleague how that happened, and give one way to stop it. What does your way cost?",
          points: [
            "Two transactions counted 19 at the same moment, before either sign-up was committed, so both decided there was room",
            "They added different rows, so nothing was overwritten and no rule was broken that the database knew about",
            "A way that works with its price: Serializable with retries, or locking the course row first so others wait, or a counter on the course changed with UPDATE ... WHERE places > 0 and looking at the number of changed rows",
          ],
          sample:
            "Two people signed up in the same moment. Both transactions counted 19, because the other one's row wasn't saved yet, and both thought there was room. They each added their own row, so nothing was overwritten, and the database doesn't know our rule about 20. We could keep the number of free places on the course itself, and start the transaction with UPDATE courses SET places = places - 1 WHERE id = 4 AND places > 0. Only when that changes a row do we add the sign-up. The second one waits, and gets 0 changed rows when it's full. The price is that everyone who signs up for that course waits for each other for a moment, and we have to keep that number right when someone cancels. Serializable would work too, but then the code has to catch the error and try again.",
        },
      ],
    },
    {
      slug: "locks",
      title: "Wait your turn",
      summary: "A changed row is locked until COMMIT",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "The row is taken",
          body: "A transaction that changes a row holds it until it's done. Whoever else wants to change it waits. Readers don't wait, they see the old version. To hold a row before you change it, Postgres and MySQL have `SELECT ... FOR UPDATE`. SQLite doesn't: only one can write at a time, in the whole database. So this is a timeline, not a real run.",
          code: {
            lang: "text",
            src: "Ana                Budi\nBEGIN\nchanges order 5\n                   changes order 5\n                   (waits)\nCOMMIT\n                   (goes on)",
          },
        },
        {
          kind: "quiz",
          title: "The slow payment",
          question:
            "Buying a book does this: `BEGIN`, take one off the stock, ask the bank for the money, `COMMIT`. The bank takes 8 seconds today. What do the others notice who want the same book?",
          options: [
            "Nothing, because each of them has their own transaction",
            "They get an error right away, and have to press again",
            "They can't see the book anymore until the bank answers",
            "Their purchase hangs until the first one is done",
          ],
          answer: 3,
          why: "The row with the stock is held for all 8 seconds, and everyone who buys that book stands in line. So keep a transaction short, and never wait for something outside the database while it's open.",
        },
        {
          kind: "read",
          title: "After you, no, after you",
          body: "Ana gives Budi credit, and at the same moment Budi gives Ana some. Ana's transaction holds card 1 and wants card 2. Budi's holds card 2 and wants card 1. Neither can go on, and waiting doesn't help. That's a deadlock. The database notices it, stops one of the two with an error, and the other goes on.",
          code: {
            lang: "text",
            src: "Ana                Budi\nBEGIN\n                   BEGIN\nchanges card 1\n                   changes card 2\nwants card 2\n(waits)\n                   wants card 1\n                   (waits)",
          },
        },
        {
          kind: "quiz",
          title: "Never again",
          question:
            "This happens a few times a week now. What makes it stop, without making things slower for everyone?",
          options: [
            "Always change the card with the lowest `id` first, whoever gives",
            "Use a transaction for every single `UPDATE`",
            "Let both wait longer before they give up",
            "Read both cards before changing one",
          ],
          answer: 0,
          why: "If everyone starts with card 1, the second one already waits there and holds nothing the first one needs. Splitting it up brings back the credit that disappears halfway. And still catch the error and try again, because in a big app one always slips through.",
        },
        {
          kind: "sort",
          title: "In or out",
          question:
            "Someone buys a ticket. What belongs between `BEGIN` and `COMMIT`?",
          groups: ["Inside", "Outside"],
          items: [
            {
              text: "Mark the seat as sold",
              group: 0,
              why: "It has to happen together with the payment being written down, or not at all",
            },
            {
              text: "Send the confirmation email",
              group: 1,
              why: "It can't be taken back when something fails after it, and the mail server can be slow",
            },
            {
              text: "Take the price off their credit",
              group: 0,
              why: "Without the seat this would be money for nothing, so the two can't come apart",
            },
            {
              text: "Draw a PDF of the ticket",
              group: 1,
              why: "It takes seconds, and nobody else should stand in line for it",
            },
            {
              text: "Write down who bought it and when",
              group: 0,
              why: "A sold seat without a buyer would be half a sale",
            },
            {
              text: "Wait until they've read the terms and press OK",
              group: 1,
              why: "People go and get coffee. Everyone else would wait for them",
            },
          ],
          hint: "Does the database have to undo this when the rest fails, and is it quick?",
        },
      ],
    },
    {
      slug: "migration",
      title: "Change it while it runs",
      summary: "A new table design has to work with the old code too",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Two versions at once",
          body: "A new version of an app doesn't arrive in one moment. For a while old and new code run side by side, on the same database. A change to a table has to work for both, and renaming a column never does. So: add the new column, write to both, copy the old rows, read the new one, and drop the old one last.",
          code: {
            lang: "sql",
            src: "ALTER TABLE customers\nADD COLUMN phone TEXT",
          },
        },
        {
          kind: "quiz",
          title: "Just rename it",
          question:
            "`day` should be called `ordered_on`. Someone runs this, and the new code goes live 2 minutes later. What happens in those 2 minutes?",
          code: {
            lang: "sql",
            src: "ALTER TABLE orders\nRENAME COLUMN day TO ordered_on",
          },
          options: [
            "Nothing, the database remembers the old name for a while",
            "Every order fails",
            "New orders go in, but without a day, so they have to be fixed",
            "It's refused, because the app is still running",
          ],
          answer: 1,
          why: "The running code asks for a column that's gone. The rename itself takes a blink, and that's what makes it look safe. Putting the new code live first fails the other way around. And in a busy database even a quick `ALTER TABLE` waits for whoever is using the table, with everyone else waiting behind it.",
        },
        {
          kind: "write",
          title: "Step one",
          prompt:
            "Add the column `ordered_on` to `orders`, in a way that the old code, which has never heard of it, can keep adding orders",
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
            "Look at what the old code sends. It leaves something out, and that has to be fine",
            "A rule like NOT NULL would refuse every order from the old code",
            "ALTER TABLE orders ADD COLUMN, the name, and only a type",
          ],
        },
        {
          kind: "write",
          title: "Copy the old ones",
          prompt:
            "The new code writes both columns now. Fill `ordered_on` for the orders that don't have it yet, with what's in `day`. Leave the others alone",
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
              when: "someone already corrected the new column",
              add: "UPDATE orders SET ordered_on = '2026-03-01' WHERE id = 2",
              expected:
                "id | day | total | ordered_on\n1 | 2026-03-02 | 20 | 2026-03-02\n2 | 2026-03-03 | 8 | 2026-03-01\n3 | 2026-03-04 | 24 | 2026-03-04\n4 | 2026-03-05 | 15 | 2026-03-05\n5 | 2026-03-07 | 27 | 2026-03-07",
            },
          ],
          hints: [
            "Every row can get its value from its own other column",
            "Which rows still need it? There's nothing in there yet",
            "UPDATE, SET the new column to day, WHERE the new one IS NULL",
          ],
        },
        {
          kind: "sort",
          title: "When is it safe",
          question:
            "Old and new code run next to each other for an hour. Which of these can you do in that hour, and which have to wait until the old code is gone?",
          groups: ["Go ahead", "Has to wait"],
          items: [
            {
              text: "Add a column that may be empty",
              group: 0,
              why: "Code that doesn't know it just leaves it out, and that's allowed",
            },
            {
              text: "Drop the column `day`",
              group: 1,
              why: "Something still reads it, and would fail at the next request",
            },
            {
              text: "Make `ordered_on` NOT NULL",
              group: 1,
              why: "Some of the running code leaves it out, and those orders would be refused",
            },
            {
              text: "Copy the values in small batches, a thousand rows at a time",
              group: 0,
              why: "No row is held for long. Do it once more at the end, because the old code keeps adding rows without it",
            },
            {
              text: "Add a new table that only the new code uses",
              group: 0,
              why: "Nothing that runs already asks for it, so nothing can break",
            },
          ],
          hint: "Picture the old code doing its next INSERT or SELECT. Does it still work?",
        },
        {
          kind: "essay",
          title: "It takes one second",
          question:
            "A colleague wants to rename a column at lunch: \"It takes one second, and I'll put the new code live right after it.\" Explain what goes wrong, in which order you'd do it instead, and why that needs more than one release.",
          points: [
            "While the new code goes live, old code still runs and asks for the old name, so its queries fail (and the other way around if the code goes first)",
            "The order: add the new column that may be empty, write both, copy the old rows, read from the new one, drop the old one last",
            "Each step has to work with the code of the release before and after it, so the old column can only go once nothing that runs still uses it",
          ],
          sample:
            "The rename is quick, but the code isn't replaced in the same second. Until every server has the new version, the old one keeps asking for the old name and every order fails. If we put the code live first, it fails too, because the new name isn't there yet. So first add the new column, and let it be empty, because the old code won't fill it. Then release code that writes both. Copy the old rows, in small batches. Then release code that reads the new column. Before any code stops filling the old one, it has to be allowed to be empty. Only when nothing uses it anymore, drop it. That's a few releases, because every step has to work with the version before it and the one after it.",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The slow report",
      summary: "A shop that grew, and a report that didn't",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Ten thousand orders later",
          body: "The bookshop grew: 500 customers in five cities, 10,000 orders, six people packing parcels. Every morning the owner opens a report, and it takes longer every week. Yesterday two people packed the same parcel. She asks you to look. The tables are right, so don't change what's in them. Look at how they're asked, and at what happens when two people ask at once.",
        },
        {
          kind: "write",
          title: "November by city",
          prompt:
            "The first page of the report says how much every city ordered in November 2026: the city and the amount. The old query picked the month with substr(day, 1, 7) = '2026-11'. There's an index on `day` and on both `id` columns. Write it so that it only reads November",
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
              when: "the last day of November was busy",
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
            "The function around the column is what makes it read everything",
            "November is one piece of a sorted list, with a first day and an end",
            "Join, a WHERE from '2026-11-01' up to but not including '2026-12-01', and GROUP BY the city",
          ],
        },
        {
          kind: "write",
          title: "What's open longest",
          prompt:
            "The second page has the five oldest orders that are still open. The query is below. There's an index on `day` already, and it isn't enough. Make one that lets it stop after five",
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
            "All open orders should be together, and inside them the oldest first",
            "The column with = goes first",
            "CREATE INDEX on orders, with status and then day",
          ],
        },
        {
          kind: "write",
          title: "Two from every city",
          prompt:
            "The third page is new: the two customers who spent the most, in every city. Give the city, the name and what they spent in all. If two share second place, give both",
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
              when: "two people in Bandung share second place, and have the same name",
              add: "UPDATE orders SET total = 35 WHERE id = 9; UPDATE customers SET name = 'Citra' WHERE id = 7",
              expected:
                "city | name | money\nBandung | Ana | 51\nBandung | Citra | 35\nBandung | Citra | 35\nMakassar | Dewi | 9\nMedan | Fitri | 40\nMedan | Budi | 27",
            },
            {
              when: "two people in Bandung share first place",
              add: "UPDATE orders SET total = 43 WHERE id = 5",
              expected:
                "city | name | money\nBandung | Ana | 51\nBandung | Citra | 51\nMakassar | Dewi | 9\nMedan | Fitri | 40\nMedan | Budi | 27",
            },
          ],
          hints: [
            "It's two steps: what did everyone spend, and then which place is that in their city?",
            "WITH can have two queries, with a comma between them. The second one reads from the first",
            "First SUM with GROUP BY the customer, then RANK with PARTITION BY city, then WHERE the place is 2 or lower",
          ],
        },
        {
          kind: "write",
          title: "This one is mine",
          prompt:
            "To take a parcel, the app looked if it was free and then wrote a name down. That's how two people got the same one. Do it in one statement that can never take a parcel from someone. The first `?` is the name of the packer, the second the `id`",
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
              when: "Budi already has it",
              changes: 0,
              values: ["Citra", 1],
              expected:
                "id | city | packer\n1 | Bandung | Budi\n2 | Medan | NULL\n3 | Bandung | NULL",
            },
          ],
          hints: [
            "The check and the change have to be the same statement",
            "A free parcel has nothing in `packer`. Make that part of which row fits",
            "UPDATE, SET the packer to ?, WHERE the id is ? AND the packer IS NULL",
          ],
        },
        {
          kind: "essay",
          title: "Just add a transaction",
          question:
            "A colleague looks at the old code for taking a parcel: a `SELECT` to see if it's free, then an `UPDATE` with the name. \"Put BEGIN and COMMIT around it and it's fixed.\" The database is Postgres with its normal settings. Explain why two people can still get the same parcel, what your one statement does differently, and how the app knows who got it.",
          points: [
            "Both transactions can do the SELECT before either has saved, so both see it's free. BEGIN and COMMIT make it all or nothing, not one at a time",
            "The one UPDATE checks and changes together: the second one waits for the row, looks again, and no longer fits the WHERE",
            "The database reports how many rows changed: 1 means you have it, 0 means someone was faster, and the app has to look at that",
          ],
          sample:
            "A transaction makes sure that all of it happens or none of it. It doesn't make the others wait while you look. Both can run the SELECT in the same moment, both see that parcel 2 is free, and then both write their name. The last one wins, and both start packing. In the one UPDATE the check is part of the change. The second one has to wait until the first is saved, then looks at the row again, and there's a name in it, so nothing fits. The database says how many rows it changed. With 1 the parcel is yours, with 0 the app says that someone was faster and shows the next one.",
        },
      ],
    },
  ],
})
