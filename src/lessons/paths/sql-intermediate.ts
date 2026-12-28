import { defineLevel } from "../types"
import { LINES, SHOP } from "./sql-shop"

// Every sale in one table, the way a shop's first spreadsheet looks. Ana moved, and only
// one of her rows was changed.
const SHEET = `CREATE TABLE sales (id INTEGER PRIMARY KEY, day TEXT NOT NULL, customer TEXT NOT NULL, city TEXT, title TEXT NOT NULL, author TEXT NOT NULL) STRICT;
INSERT INTO sales VALUES
(1, '2026-03-02', 'Ana', 'Bandung', 'Emma', 'Austen'),
(2, '2026-03-03', 'Citra', 'Bandung', 'Emma', 'Austen'),
(3, '2026-03-04', 'Ana', 'Bandung', 'Walden', 'Thoreau'),
(4, '2026-03-05', 'Budi', 'Medan', 'Dracula', 'Stoker'),
(5, '2026-03-08', 'Ana', 'Solo', 'Dracula', 'Stoker')`

// The same sales, with every fact in one place.
const SPLIT = `${SHOP};
CREATE TABLE sales (id INTEGER PRIMARY KEY, day TEXT NOT NULL, customer_id INTEGER NOT NULL REFERENCES customers (id), book_id INTEGER NOT NULL REFERENCES books (id)) STRICT;
INSERT INTO sales VALUES
(1, '2026-03-02', 1, 1),
(2, '2026-03-03', 3, 1),
(3, '2026-03-04', 1, 6),
(4, '2026-03-05', 2, 2),
(5, '2026-03-08', 1, 2)`

const REVIEWS = `CREATE TABLE reviews (id INTEGER PRIMARY KEY, reader TEXT NOT NULL, stars INTEGER NOT NULL, note TEXT) STRICT;
INSERT INTO reviews VALUES
(1, 'Ana', 5, 'Read it twice'),
(2, 'Budi', 3, NULL)`

const COUNTED = `${LINES};
ALTER TABLE books ADD COLUMN sold INTEGER NOT NULL DEFAULT 0;
UPDATE books SET sold = CASE id WHEN 1 THEN 2 WHEN 2 THEN 1 WHEN 4 THEN 2 WHEN 5 THEN 2 WHEN 6 THEN 1 ELSE 0 END`

const CREDIT = `CREATE TABLE cards (id INTEGER PRIMARY KEY, name TEXT NOT NULL, credit INTEGER NOT NULL CHECK (credit >= 0)) STRICT;
INSERT INTO cards VALUES
(1, 'Ana', 50),
(2, 'Budi', 10),
(3, 'Citra', 0)`

const THEATER = `CREATE TABLE shows (id INTEGER PRIMARY KEY, title TEXT NOT NULL, day TEXT NOT NULL) STRICT;
INSERT INTO shows VALUES
(1, 'Hamlet', '2026-05-01'),
(2, 'Hamlet', '2026-05-02'),
(3, 'Cats', '2026-05-03');
CREATE TABLE visitors (id INTEGER PRIMARY KEY, name TEXT NOT NULL, credit INTEGER NOT NULL CHECK (credit >= 0)) STRICT;
INSERT INTO visitors VALUES
(1, 'Ana', 60),
(2, 'Budi', 25),
(3, 'Citra', 90)`

const TICKETS = `${THEATER};
CREATE TABLE tickets (id INTEGER PRIMARY KEY, show_id INTEGER NOT NULL REFERENCES shows (id), seat TEXT NOT NULL, visitor_id INTEGER NOT NULL REFERENCES visitors (id), UNIQUE (show_id, seat)) STRICT;
INSERT INTO tickets VALUES
(1, 1, 'A1', 1),
(2, 1, 'A2', 2),
(3, 2, 'A1', 3)`

const PLENTY = `INSERT INTO visitors (name, credit) WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 3000) SELECT 'Visitor ' || i, 0 FROM n;
INSERT INTO shows (title, day) WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 100) SELECT 'Show ' || i, '2026-06-01' FROM n;
INSERT INTO tickets (show_id, seat, visitor_id) WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 9999) SELECT i / 100 + 4, 'B' || (i % 100), i % 3000 + 4 FROM n`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "design tables that refuse wrong data and stay fast when they grow",
  needs: "SQL Basic",
  lessons: [
    {
      slug: "once",
      title: "Store every fact once",
      summary: "Split one big table, so that a change happens in one place",
      blocks: [
        {
          kind: "read",
          title: "A fact in many rows can become wrong",
          body: "Many shops start with one big table. Every sale is a row, and everything is in that row: the customer, their city, the book and its author.\n\nThat goes wrong when something changes. Ana has three rows here, so her city is written down three times. When she moved to Solo, someone changed only one of the three. Now the table says two different things, and it can't tell you which one is right.\n\nIt isn't only about Ana. When a fact is in more than one row, you have to change it in all of them. If you miss one, the table no longer agrees with itself, and you get no error.",
          db: SHEET,
          show: ["sales"],
        },
        {
          kind: "write",
          title: "Show every city of one customer",
          prompt:
            "Which cities does this table have for Ana? Give each `city` only once, also when it's in more than one row",
          lang: "sql",
          db: SHEET,
          show: ["sales"],
          solution: "SELECT DISTINCT city FROM sales WHERE customer = 'Ana'",
          expected: "city\nBandung\nSolo",
          cases: [
            {
              when: "there's a sale with a third city for Ana",
              add: "INSERT INTO sales VALUES (6, '2026-03-09', 'Ana', 'Jakarta', 'Emma', 'Austen')",
              expected: "city\nBandung\nSolo\nJakarta",
            },
          ],
          hints: [
            "Ana has three rows, but you want each city only once in the answer",
            "You used a word for this in SQL Basic. It leaves out doubles, and it goes right after SELECT",
            "Write SELECT DISTINCT with the city, and use WHERE to take only the rows of Ana",
          ],
        },
        {
          kind: "read",
          title: "Normalizing gives every fact one place",
          body: "You solve this by splitting the table. A city is a fact about a customer, so it goes in the row of that customer. An author is a fact about a book, so it goes in the row of that book.\n\nIn `sales` you only keep what belongs to that one sale: the day, and the numbers of the customer and the book. With `customer_id` and `book_id` you find the rest in the other two tables.\n\nWhen Ana moves now, you change one row with one `UPDATE`. The database can't have two cities for her anymore. Splitting tables so that every fact is in one place is called normalizing.",
          db: SPLIT,
          show: ["sales"],
          folded: ["customers", "books"],
        },
        {
          kind: "sort",
          title: "Choose which columns to split off",
          question:
            "Another shop keeps everything about its parcels in one table, with a row for each parcel. Which of these columns should stay in that table, and which ones should go to a table of their own?",
          groups: ["Keep it here", "Another table"],
          items: [
            {
              text: "The birthday of the person who gets it",
              group: 1,
              why: "This is a fact about the person. It would be the same in every parcel they get",
            },
            {
              text: "The day it was sent",
              group: 0,
              why: "Every parcel is sent on its own day, so this is a fact about one parcel",
            },
            {
              text: "The address it was brought to",
              group: 0,
              why: "The person can get a new address next year, but this parcel was still brought to the old one",
            },
            {
              text: "The country the publisher of the book is in",
              group: 1,
              why: "This is a fact about the publisher. A hundred parcels would have the same country a hundred times",
            },
            {
              text: "The weight on the label",
              group: 0,
              why: "Every parcel is weighed, and the next one weighs something else",
            },
            {
              text: "The phone number of the delivery company",
              group: 1,
              why: "This is a fact about the company. With a new number, you'd have to change every old row",
            },
          ],
          hint: "When this changes tomorrow, does it change for one parcel or for many of them?",
        },
        {
          kind: "quiz",
          title: "Why a sale has the id of its customer",
          question:
            "After the split, every sale has to say who the customer is. Why does it do that with the `id`, and not with the name?",
          options: [
            "A number takes less space than a name, and tables should be small",
            "Databases can only compare numbers between tables",
            "Names can change, and two people can have the same one",
            "So that people who see the sales can't find out who bought something",
          ],
          answer: 2,
          why: "When someone changes their name, all their sales would have to change too, and that's the problem you just solved. And with two customers called Budi, you wouldn't know whose sale it is. An `id` belongs to one customer and has no other meaning, so it never has to change",
        },
        {
          kind: "write",
          title: "Join the split tables again",
          prompt:
            "Show the owner that nothing got lost in the split. For every sale, give the day, the name of the customer and the title of the book. You need two joins for this. Write the second `JOIN` below the first one, with its own `ON`",
          lang: "sql",
          db: SPLIT,
          show: ["sales"],
          folded: ["customers", "books"],
          solution:
            "SELECT sales.day, customers.name, books.title\nFROM sales\nJOIN customers ON customers.id = sales.customer_id\nJOIN books ON books.id = sales.book_id",
          expected:
            "day | name | title\n2026-03-02 | Ana | Emma\n2026-03-03 | Citra | Emma\n2026-03-04 | Ana | Walden\n2026-03-05 | Budi | Dracula\n2026-03-08 | Ana | Dracula",
          cases: [
            {
              when: "there are more sales",
              add: "INSERT INTO sales VALUES (6, '2026-03-09', 5, 5)",
              expected:
                "day | name | title\n2026-03-02 | Ana | Emma\n2026-03-03 | Citra | Emma\n2026-03-04 | Ana | Walden\n2026-03-05 | Budi | Dracula\n2026-03-08 | Ana | Dracula\n2026-03-09 | Eko | Frankenstein",
            },
          ],
          hints: [
            "Start with sales. It has the numbers of both the customer and the book",
            "Join the customers first, like you did before. Then do the same for the books on the next line",
            "The first ON compares customers.id with sales.customer_id. The second one compares books.id with sales.book_id",
          ],
        },
      ],
    },
    {
      slug: "make-table",
      title: "Create a table with rules",
      summary: "Decide which columns a table has, and what can go in them",
      blocks: [
        {
          kind: "read",
          title: "CREATE TABLE gives every column a type and rules",
          body: "`CREATE TABLE` makes a new table. Between the brackets, every column has its own line: first the name, then the type, and then the rules.\n\nThe type says what can go in the column. `INTEGER` is for whole numbers, `TEXT` for text, and `REAL` for measurements like 12.5. Don't store money in a `REAL`, because it rounds some numbers.\n\n`NOT NULL` means that a row has to have a value there. `PRIMARY KEY` is for the column that points at one row, so the same value can't be there twice.\n\nSQLite only checks the types when you write `STRICT` at the end. Most other databases always check them.",
          code: {
            lang: "sql",
            src: "CREATE TABLE shelves (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  height REAL\n) STRICT",
          },
        },
        {
          kind: "write",
          title: "Make a table for reviews",
          prompt:
            "Readers can write a review. Write the columns of the table: `id` is the primary key, `reader` is the name of the reader, `stars` is a whole number, and `note` is a text. Every review needs a reader and stars, but the note can be left out",
          lang: "sql",
          before: "CREATE TABLE reviews (",
          after: ") STRICT;",
          solution:
            "  id INTEGER PRIMARY KEY,\n  reader TEXT NOT NULL,\n  stars INTEGER NOT NULL,\n  note TEXT",
          sim: `-- Ana, 5 stars, with a note
INSERT INTO reviews (reader, stars, note) VALUES ('Ana', 5, 'Read it twice');
-- Budi, 3 stars, no note
INSERT INTO reviews (reader, stars) VALUES ('Budi', 3);
-- Citra, no stars
INSERT INTO reviews (reader, note) VALUES ('Citra', 'Nice');
-- Eko, 4.5 stars
INSERT INTO reviews (reader, stars) VALUES ('Eko', 4.5);
-- Dewi, five as a word
INSERT INTO reviews (reader, stars) VALUES ('Dewi', 'five');
-- 4 stars from nobody
INSERT INTO reviews (stars) VALUES (4);
-- Eko, with an id that's taken
INSERT INTO reviews (id, reader, stars) VALUES (1, 'Eko', 4);
-- The notes that are in there
SELECT note FROM reviews ORDER BY id`,
          expected:
            "what | result\nAna, 5 stars, with a note | done\nBudi, 3 stars, no note | done\nCitra, no stars | refused\nEko, 4.5 stars | refused\nDewi, five as a word | refused\n4 stars from nobody | refused\nEko, with an id that's taken | refused\nThe notes that are in there | Read it twice; NULL",
          hints: [
            "You need four columns with commas between them. After each name, write its type and then its rules",
            "Which columns always need a value? And which rule does the id have in the example?",
            "The line for the stars is stars INTEGER NOT NULL. The note only has a type, and no rule",
          ],
        },
        {
          kind: "read",
          title: "INSERT INTO adds a row",
          body: "`INSERT INTO` adds a row to a table. After the name of the table you write the columns you fill in, between brackets. After `VALUES` come the values, in the same order. So here, Dewi goes in `reader`, 4 in `stars`, and the text in `note`.\n\nA column you leave out gets its `DEFAULT`, a value that you can set in `CREATE TABLE`. Without a `DEFAULT` it becomes `NULL`, and when that isn't allowed, the row is refused.\n\nThe `id` is left out here too. SQLite gives an `INTEGER PRIMARY KEY` a free number by itself. Postgres and MySQL can do that as well, but you have to ask for it when you make the table.",
          db: REVIEWS,
          show: ["reviews"],
          code: {
            lang: "sql",
            src: "INSERT INTO reviews (reader, stars, note)\nVALUES ('Dewi', 4, 'Good ending')",
          },
        },
        {
          kind: "write",
          title: "Add a review without a note",
          prompt:
            "Citra gives 4 stars, and doesn't write a note. Add her review, and let the database choose the `id`",
          lang: "sql",
          db: REVIEWS,
          show: ["reviews"],
          solution: "INSERT INTO reviews (reader, stars) VALUES ('Citra', 4)",
          sim: "SELECT * FROM reviews",
          expected:
            "id | reader | stars | note\n1 | Ana | 5 | Read it twice\n2 | Budi | 3 | NULL\n3 | Citra | 4 | NULL",
          cases: [
            {
              when: "someone else adds a review just before Citra",
              add: "INSERT INTO reviews VALUES (3, 'Eko', 1, 'Too long')",
              expected:
                "id | reader | stars | note\n1 | Ana | 5 | Read it twice\n2 | Budi | 3 | NULL\n3 | Eko | 1 | Too long\n4 | Citra | 4 | NULL",
            },
          ],
          hints: [
            "You only have to name the columns that you have a value for",
            "If you write 3 as the id yourself, it works today. What if someone else gets that number first?",
            "Write INSERT INTO reviews, the two columns between brackets, VALUES, and the two values between brackets",
          ],
        },
        {
          kind: "quiz",
          title: "Which prices a CHECK refuses",
          question:
            "With `CHECK` you write a rule of your own for a column. The database refuses a row when that rule is false for it. Which of the prices 0, -5 and `NULL` does this column refuse?",
          code: { lang: "sql", src: "price INTEGER CHECK (price > 0)" },
          options: [
            "0, -5 and NULL",
            "Only -5",
            "0 and -5, but it takes NULL",
            "None of them, because a CHECK only warns",
          ],
          answer: 2,
          why: "0 and -5 aren't more than 0, so the rule is false and they're refused. With `NULL`, the answer to `price > 0` is unknown. A `CHECK` only refuses what's false, so `NULL` is let in. When there always has to be a price, add `NOT NULL` too. This works the same in Postgres and MySQL",
        },
        {
          kind: "write",
          title: "Only allow 1 to 5 stars",
          prompt:
            "Someone gave a book 11 stars. Write the column `stars` again, so that every review has stars, and only a whole number from 1 to 5 is allowed",
          lang: "sql",
          before:
            "CREATE TABLE reviews (\n  id INTEGER PRIMARY KEY,\n  reader TEXT NOT NULL,",
          after: ") STRICT;",
          solution:
            "  stars INTEGER NOT NULL CHECK (stars >= 1 AND stars <= 5)",
          sim: `-- 1 star
INSERT INTO reviews (reader, stars) VALUES ('Ana', 1);
-- 5 stars
INSERT INTO reviews (reader, stars) VALUES ('Budi', 5);
-- 3 stars
INSERT INTO reviews (reader, stars) VALUES ('Citra', 3);
-- 2.5 stars
INSERT INTO reviews (reader, stars) VALUES ('Citra', 2.5);
-- 6 stars
INSERT INTO reviews (reader, stars) VALUES ('Dewi', 6);
-- 0 stars
INSERT INTO reviews (reader, stars) VALUES ('Citra', 0);
-- 11 stars
INSERT INTO reviews (reader, stars) VALUES ('Dewi', 11);
-- No stars
INSERT INTO reviews (reader) VALUES ('Eko')`,
          expected:
            "what | result\n1 star | done\n5 stars | done\n3 stars | done\n2.5 stars | refused\n6 stars | refused\n0 stars | refused\n11 stars | refused\nNo stars | refused",
          hints: [
            "The number can be too low or too high. So how many comparisons do you need?",
            "A CHECK doesn't refuse a row without stars, because then the answer is unknown. Which rule does?",
            "Write the type and NOT NULL first. Then write CHECK, with both comparisons between brackets and AND between them",
          ],
        },
      ],
    },
    {
      slug: "foreign-key",
      title: "Point at rows that exist",
      summary:
        "Let the database refuse an order for a customer who isn't there",
      blocks: [
        {
          kind: "read",
          title: "A foreign key has to match a row in another table",
          body: "Imagine an order for customer 99, while no customer has that number. A join leaves this order out, so its money is missing in your answer, and you get no error.\n\nA foreign key prevents that. When you write `REFERENCES customers (id)` behind a column, every number in it has to be the `id` of a row in `customers`. If it isn't, the row is refused. With the table below, you can't save an address for customer 99.\n\nPostgres always checks this. SQLite only does when a program turns it on, and Kelas does that. MySQL before version 9 only checks it when the rule is on its own line.",
          db: SHOP,
          folded: ["customers"],
          code: {
            lang: "sql",
            src: "CREATE TABLE addresses (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER REFERENCES customers (id),\n  street TEXT NOT NULL\n) STRICT",
          },
        },
        {
          kind: "write",
          title: "Only allow orders of real customers",
          prompt:
            "The table of orders is made again. Write the column `customer_id`. It's a whole number, every order must have one, and it has to be the `id` of a customer who exists",
          lang: "sql",
          db: `CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL) STRICT; INSERT INTO customers VALUES (1, 'Ana'), (2, 'Budi')`,
          show: ["customers"],
          before:
            "CREATE TABLE orders (\n  id INTEGER PRIMARY KEY,\n  day TEXT NOT NULL,",
          after: ") STRICT;",
          solution: "  customer_id INTEGER NOT NULL REFERENCES customers (id)",
          sim: `-- An order for Ana
INSERT INTO orders (customer_id, day) VALUES (1, '2026-03-02');
-- Another one for Ana
INSERT INTO orders (customer_id, day) VALUES (1, '2026-03-03');
-- An order for customer 99
INSERT INTO orders (customer_id, day) VALUES (99, '2026-03-03');
-- An order without a customer
INSERT INTO orders (day) VALUES ('2026-03-04')`,
          expected:
            "what | result\nAn order for Ana | done\nAnother one for Ana | done\nAn order for customer 99 | refused\nAn order without a customer | refused",
          hints: [
            "The column needs a type and two rules: there's always a value, and it points at a customer who exists",
            "A foreign key alone still allows NULL, because NULL doesn't point at anything. So you need another rule too",
            "Write the name, the type and NOT NULL. Then write REFERENCES, the table, and its column between brackets",
          ],
        },
        {
          kind: "quiz",
          title: "Delete a customer who has orders",
          question:
            "Ana is customer 1, and has three orders. `orders.customer_id` is a foreign key, with nothing extra behind it. Someone runs this query. What happens?",
          code: { lang: "sql", src: "DELETE FROM customers WHERE id = 1" },
          options: [
            "Ana is deleted, and her orders have the number of someone who doesn't exist",
            "The query is refused, because there are orders that point at Ana",
            "Ana is deleted, and her three orders are deleted too",
            "Ana is deleted, and her orders get NULL as their customer",
          ],
          answer: 1,
          why: "The foreign key says that every order points at a customer who exists. Without Ana, that would no longer be true for her three orders, so the database refuses the delete. The orders can also be deleted along with her, or get `NULL`, but only when you ask for that. You'll see how in the next step",
        },
        {
          kind: "read",
          title: "ON DELETE decides what happens to the other rows",
          body: "Refusing a delete isn't always what you want. After `REFERENCES` you can write what should happen to the rows that point at the deleted one.\n\n`ON DELETE CASCADE` deletes those rows too. In the code, every photo belongs to a review. Without the review the photo has no use, so it's deleted along with it.\n\n`ON DELETE SET NULL` keeps those rows, but puts `NULL` in the column, so they don't point at anything anymore.\n\nBe careful with `CASCADE`. When other rows point at the photos in the same way, those are deleted as well. So one `DELETE` can remove many rows, and the database doesn't ask first.",
          code: {
            lang: "sql",
            src: "CREATE TABLE photos (\n  id INTEGER PRIMARY KEY,\n  review_id INTEGER NOT NULL\n    REFERENCES reviews (id) ON DELETE CASCADE\n) STRICT",
          },
        },
        {
          kind: "sort",
          title: "Choose what happens on a delete",
          question:
            "In each of these, someone deletes the first thing. What should the database do with the second one?",
          groups: ["Refuse it", "Delete both", "Set to NULL"],
          items: [
            {
              text: "A post, and the likes on that post",
              group: 1,
              why: "A like says something about a post. Without the post it means nothing",
            },
            {
              text: "A customer, and the invoices they paid",
              group: 0,
              why: "The tax office can ask for these invoices years later, and they have to show who paid",
            },
            {
              text: "A shelf, and the books that are on it",
              group: 2,
              why: "The shop still has the books. They just don't have a shelf at the moment",
            },
            {
              text: "A shopping cart, and the things in it",
              group: 1,
              why: "The things are only in there as a part of the cart, and nobody bought them yet",
            },
            {
              text: "A bank account, and the payments made from it",
              group: 0,
              why: "A bank must be able to show where money went, so these payments always need their account",
            },
            {
              text: "An employee who quits, and the open tasks with their name on them",
              group: 2,
              why: "Someone still has to do the tasks, but it isn't known yet who that will be",
            },
          ],
          hint: "Do you still need the second thing without the first? And if you do, does it have to show what it belonged to?",
        },
        {
          kind: "write",
          title: "Make a table for the lines of an order",
          prompt:
            "An order has lines, and each line says which book was sold and how many. Write the two columns that point at another table, `order_id` and `book_id`. Both must always have a value. When an order is deleted, its lines are deleted too. But a book that's in a line can't be deleted",
          lang: "sql",
          db: `CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL) STRICT; INSERT INTO books VALUES (1, 'Emma'), (2, 'Dracula'), (3, 'Walden'); CREATE TABLE orders (id INTEGER PRIMARY KEY, day TEXT NOT NULL) STRICT; INSERT INTO orders VALUES (1, '2026-03-02'), (2, '2026-03-03')`,
          show: ["orders", "books"],
          before:
            "CREATE TABLE order_items (\n  id INTEGER PRIMARY KEY,\n  quantity INTEGER NOT NULL,",
          after: ") STRICT;",
          solution:
            "  order_id INTEGER NOT NULL REFERENCES orders (id) ON DELETE CASCADE,\n  book_id INTEGER NOT NULL REFERENCES books (id)",
          sim: `-- Order 1 has two lines
INSERT INTO order_items (order_id, book_id, quantity) VALUES (1, 1, 1), (1, 2, 3);
-- Order 2 has one
INSERT INTO order_items (order_id, book_id, quantity) VALUES (2, 2, 1);
-- A line for order 9
INSERT INTO order_items (order_id, book_id, quantity) VALUES (9, 1, 1);
-- A line for book 9
INSERT INTO order_items (order_id, book_id, quantity) VALUES (1, 9, 1);
-- A line without an order
INSERT INTO order_items (book_id, quantity) VALUES (1, 1);
-- A line without a book
INSERT INTO order_items (order_id, quantity) VALUES (1, 1);
-- Delete Dracula
DELETE FROM books WHERE id = 2;
-- Delete order 1
DELETE FROM orders WHERE id = 1;
-- Lines that are left
SELECT COUNT(*) FROM order_items`,
          expected:
            "what | result\nOrder 1 has two lines | done\nOrder 2 has one | done\nA line for order 9 | refused\nA line for book 9 | refused\nA line without an order | refused\nA line without a book | refused\nDelete Dracula | refused\nDelete order 1 | done\nLines that are left | 1",
          hints: [
            "Both columns start in the same way: a whole number that's always there and points at another table",
            "Only one of the two needs something extra. For which one should the lines be deleted too?",
            "Write ON DELETE CASCADE after REFERENCES orders (id). Without it, a delete is refused, and that's what you want for the books",
          ],
        },
      ],
    },
    {
      slug: "unique",
      title: "Allow a value only once",
      summary: "Let the database refuse a second row with the same value",
      blocks: [
        {
          kind: "read",
          title: "Checking first and saving later leaves a gap",
          body: "Two people want the username `luna`. The app first checks if the name is free, and then it saves the name. Between those two steps, the name isn't in the table yet. If the other person checks at that moment, it looks free to them too, and you end up with two accounts called `luna`. This is called a race condition.\n\nYou can't fix it with a better check in the app, because there's always some time between checking and saving.\n\nThe database can, because every new row goes through it. With `UNIQUE` behind a column, it takes the first `luna` and refuses the second. In the code below, no two coupons can have the same `code`.",
          code: {
            lang: "sql",
            src: "CREATE TABLE coupons (\n  id INTEGER PRIMARY KEY,\n  code TEXT NOT NULL UNIQUE\n) STRICT",
          },
        },
        {
          kind: "quiz",
          title: "A busy site without UNIQUE",
          question:
            "An app has no `UNIQUE` on its names. It runs a `SELECT` to check a name, and right after that the `INSERT`. When the team tested it, they never got the same name twice. Now the site gets busy. What happens?",
          options: [
            "Now and then two people get the same name, and nobody sees an error",
            "The second `INSERT` waits until the first one is done, so every name stays different",
            "The database finds two rows with the same name, and merges them into one",
            "Nothing goes wrong, because the check runs right before the `INSERT`",
          ],
          answer: 0,
          why: "A tester does one thing at a time, so there's never another check in the gap. With many people at once, two checks can run before either name is saved, and both say that the name is free. Then both rows are saved. The table has no rule against that, so there's no error either",
        },
        {
          kind: "write",
          title: "Give every account its own username",
          prompt:
            "Write the column `username`. It's a text, every account must have one, and no two accounts can have the same one",
          lang: "sql",
          before: "CREATE TABLE accounts (\n  id INTEGER PRIMARY KEY,",
          after: ") STRICT;",
          solution: "  username TEXT NOT NULL UNIQUE",
          sim: `-- luna
INSERT INTO accounts (username) VALUES ('luna');
-- luna again
INSERT INTO accounts (username) VALUES ('luna');
-- luna2
INSERT INTO accounts (username) VALUES ('luna2');
-- No name
INSERT INTO accounts (id) VALUES (9);
-- How many accounts
SELECT COUNT(*) FROM accounts`,
          expected:
            "what | result\nluna | done\nluna again | refused\nluna2 | done\nNo name | refused\nHow many accounts | 2",
          hints: [
            "You need one column, with a type and two rules",
            "With only UNIQUE, an account without a username is still allowed",
            "Write both rules after the type, with a space between them. It doesn't matter which one goes first",
          ],
        },
        {
          kind: "read",
          title: "UNIQUE can cover two columns together",
          body: "Sometimes a value may be there more than once, but a pair of values may not. A customer can review many books, and a book can have many reviews. But one customer can review the same book only once.\n\nThen the rule goes on its own line below the columns, with both names in it: `UNIQUE (customer_id, book_id)`. Customer 1 with book 1 and customer 1 with book 2 are both fine. A second row with customer 1 and book 1 is refused.\n\n`NULL` is an exception. In most databases, a `UNIQUE` column can have many rows with `NULL`, because the database can't say that two unknown values are the same.",
          code: {
            lang: "sql",
            src: "CREATE TABLE reviews (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER NOT NULL,\n  book_id INTEGER NOT NULL,\n  UNIQUE (customer_id, book_id)\n) STRICT",
          },
        },
        {
          kind: "quiz",
          title: "The same name with a capital letter",
          question:
            "The column `username` is `UNIQUE`, and there's already an account `luna`. Now someone signs up as `Luna`. What happens in SQLite and in Postgres?",
          options: [
            "It's refused, because it's the same name",
            "The database changes it to `luna`, and then refuses it",
            "It's accepted, but logging in as `luna` finds both",
            "It's accepted, because these are two different texts",
          ],
          answer: 3,
          why: "`UNIQUE` compares texts in the same way as `=`, and in these two databases `Luna` and `luna` aren't equal. MySQL normally ignores the difference, so it would refuse this name. If you want them to be the same person, save every name in small letters. In MySQL, a text column with `UNIQUE` also needs a maximum length, like `VARCHAR(50)`",
        },
        {
          kind: "write",
          title: "Make a wish list without doubles",
          prompt:
            "Customers can put books on a wish list, and every row is one book that one customer wants. The columns are there already. Add a rule, so that a customer can't put the same book on the list twice",
          lang: "sql",
          before:
            "CREATE TABLE wishes (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER NOT NULL,\n  book_id INTEGER NOT NULL,",
          after: ") STRICT;",
          solution: "  UNIQUE (customer_id, book_id)",
          sim: `-- Ana wants Emma
INSERT INTO wishes (customer_id, book_id) VALUES (1, 1);
-- Ana wants Dracula
INSERT INTO wishes (customer_id, book_id) VALUES (1, 2);
-- Budi wants Emma
INSERT INTO wishes (customer_id, book_id) VALUES (2, 1);
-- Ana wants Emma again
INSERT INTO wishes (customer_id, book_id) VALUES (1, 1);
-- How many wishes
SELECT COUNT(*) FROM wishes`,
          expected:
            "what | result\nAna wants Emma | done\nAna wants Dracula | done\nBudi wants Emma | done\nAna wants Emma again | refused\nHow many wishes | 3",
          hints: [
            "Ana can have many books on her list, and many customers can want Emma. So what may be in the table only once?",
            "With one rule for each column, Ana could only wish for one book, and only one customer could wish for Emma",
            "Write one line: UNIQUE, with both columns between the same brackets",
          ],
        },
      ],
    },
    {
      slug: "between",
      title: "Connect two tables with a third one",
      summary: "Store which books are in which orders",
      blocks: [
        {
          kind: "read",
          title: "Every book in an order gets its own row",
          body: "An order can have many books, and a book can be in many orders. This is called a many-to-many relation. So where do you store which books are in an order?\n\nWith columns like `book_1` and `book_2` in `orders`, there's no place for a third book. A list in one cell, like `'1, 2'`, causes problems too, and the next question is about those.\n\nIt works with a third table. Every row in `order_items` says that one book is in one order, and `quantity` is the number of copies. The primary key is the two columns together: `PRIMARY KEY (order_id, book_id)`. So the same book can't be in the same order in two rows.",
          db: LINES,
          show: ["order_items"],
          folded: ["orders", "books"],
        },
        {
          kind: "quiz",
          title: "A list of books in one cell",
          question:
            "A colleague wants a column `orders.book_ids` with a text like `'1, 2'`, because then you don't need another table. What's the first problem you get?",
          options: [
            "A cell can only hold one number, so the second book is lost",
            "It works, but orders with many books become slow to open",
            "The database sorts the numbers, so you don't know which book came first",
            "Nothing checks if those books exist, and you can't use it for a join",
          ],
          answer: 3,
          why: "For the database, `'1, 2'` is only a text and not two numbers. So it can't be a foreign key, and `ON` can't compare it with the `id` of a book. To find book 1, you'd have to search inside each text, and there's a 1 in 12 as well. That's why every cell should hold one value",
        },
        {
          kind: "write",
          title: "Connect books and genres",
          prompt:
            "A book can have more than one genre, and a genre can have many books. Write the table that connects them, with the columns `book_id` and `genre_id`. Both have to point at a row that exists. The two together are the primary key, so a book can't get the same genre twice",
          lang: "sql",
          db: `CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL) STRICT; INSERT INTO books VALUES (1, 'Emma'), (2, 'Dracula'), (3, 'Frankenstein'); CREATE TABLE genres (id INTEGER PRIMARY KEY, name TEXT NOT NULL) STRICT; INSERT INTO genres VALUES (1, 'Romance'), (2, 'Horror'), (3, 'Classic')`,
          show: ["books", "genres"],
          before: "CREATE TABLE book_genres (",
          after: ") STRICT;",
          solution:
            "  book_id INTEGER NOT NULL REFERENCES books (id),\n  genre_id INTEGER NOT NULL REFERENCES genres (id),\n  PRIMARY KEY (book_id, genre_id)",
          sim: `-- Emma is a romance
INSERT INTO book_genres (book_id, genre_id) VALUES (1, 1);
-- Emma is a classic
INSERT INTO book_genres (book_id, genre_id) VALUES (1, 3);
-- Dracula is a classic
INSERT INTO book_genres (book_id, genre_id) VALUES (2, 3);
-- Emma is a classic again
INSERT INTO book_genres (book_id, genre_id) VALUES (1, 3);
-- Emma has genre 9
INSERT INTO book_genres (book_id, genre_id) VALUES (1, 9);
-- Book 9 is horror
INSERT INTO book_genres (book_id, genre_id) VALUES (9, 2);
-- A genre for no book
INSERT INTO book_genres (genre_id) VALUES (2)`,
          expected:
            "what | result\nEmma is a romance | done\nEmma is a classic | done\nDracula is a classic | done\nEmma is a classic again | refused\nEmma has genre 9 | refused\nBook 9 is horror | refused\nA genre for no book | refused",
          hints: [
            "You need two columns that point at another table, like in the lesson about foreign keys, and one line for the primary key",
            "Emma can have many genres, and Classic can have many books. So one of the columns alone can't be the primary key",
            "Write both columns with their REFERENCES. Below them, write PRIMARY KEY with the two names between the same brackets",
          ],
        },
        {
          kind: "write",
          title: "Count how many copies each book sold",
          prompt:
            "Give the title of every book that was sold, and how many copies of it. A line can be for more than one copy, and two different books can have the same title",
          lang: "sql",
          db: LINES,
          show: ["order_items"],
          folded: ["books"],
          solution:
            "SELECT books.title, SUM(order_items.quantity) AS copies\nFROM order_items\nJOIN books ON books.id = order_items.book_id\nGROUP BY books.id, books.title",
          expected:
            "title | copies\nEmma | 2\nDracula | 2\nMoby Dick | 2\nFrankenstein | 3\nWalden | 1",
          cases: [
            {
              when: "a school buys 30 copies of one book, and there's another book called Emma",
              add: "INSERT INTO books VALUES (7, 'Emma', 'McCall Smith', 11, 4); INSERT INTO order_items VALUES (6, 3, 30, 9), (6, 7, 5, 11)",
              expected:
                "title | copies\nEmma | 2\nDracula | 2\nPersuasion | 30\nMoby Dick | 2\nFrankenstein | 3\nWalden | 1\nEmma | 5",
            },
          ],
          hints: [
            "You need one group for each book. What do you want to know about all lines in that group together?",
            "Order 3 has one line with 2 copies. If you count the rows, you get 1 for it",
            "Take the SUM of quantity, and use GROUP BY with the id and the title of the book",
          ],
        },
        {
          kind: "write",
          title: "Find everyone who bought Dracula",
          prompt:
            "The writer of a new Dracula visits the shop, and the shop wants to invite its readers. Give the name of every customer who ever bought Dracula, book 2, once for each customer. When two customers have the same name, both have to be in the list",
          lang: "sql",
          db: LINES,
          show: ["order_items", "orders"],
          folded: ["customers"],
          solution:
            "SELECT customers.name\nFROM customers\nJOIN orders ON orders.customer_id = customers.id\nJOIN order_items ON order_items.order_id = orders.id\nWHERE order_items.book_id = 2\nGROUP BY customers.id, customers.name",
          expected: "name\nAna\nCitra",
          cases: [
            {
              when: "another customer called Ana buys it, and Citra buys it twice",
              add: "INSERT INTO customers VALUES (6, 'Ana', 'Solo'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 12, NULL), (9, 3, '2026-03-11', 12, NULL); INSERT INTO order_items VALUES (8, 2, 1, 12), (9, 2, 1, 12)",
              expected: "name\nAna\nCitra\nAna",
            },
          ],
          hints: [
            "Follow the numbers: a customer has orders, and an order has lines. Which tables do you have to join?",
            "That takes two joins. After them, someone who bought the book twice has two rows",
            "You want one row for each customer, so use GROUP BY with the id and the name. DISTINCT on only the name would leave out the second Ana",
          ],
        },
      ],
    },
    {
      slug: "copy",
      title: "Store the price that was paid",
      summary:
        "See when a second copy of a number is right, and when it's a risk",
      blocks: [
        {
          kind: "read",
          title: "The price now and the price paid are two facts",
          body: "Emma costs 8 today, but in March someone paid 6 for it. There's a `price` in `books` and also one in `order_items`. That looks like the same fact in two places, but they mean different things. The one in `books` is what a book costs now. The one in `order_items` is what the customer paid at the time of the order.\n\nIf a receipt used the price from `books`, all old receipts would change whenever a book gets another price.\n\nWith `*` you multiply two columns, so `quantity * price` is what one line cost. The line in order 3 is 2 copies for 12 each, so that's 2 × 12 = 24.",
          db: `${LINES}; UPDATE order_items SET price = 6 WHERE book_id = 1`,
          show: ["order_items"],
          folded: ["books"],
        },
        {
          kind: "write",
          title: "Work out what each order cost",
          prompt:
            "For every `order_id`, give what that order cost in total at the time it was made. A line can be for more than one copy",
          lang: "sql",
          db: `${LINES}; UPDATE order_items SET price = 6 WHERE book_id = 1`,
          show: ["order_items"],
          folded: ["books"],
          solution:
            "SELECT order_id, SUM(quantity * price) AS paid\nFROM order_items\nGROUP BY order_id",
          expected:
            "order_id | paid\n1 | 18\n2 | 6\n3 | 24\n4 | 15\n5 | 27\n6 | 7\n7 | 12",
          cases: [
            {
              when: "all books get more expensive, and there's a new order",
              add: "UPDATE books SET price = price + 5; INSERT INTO orders VALUES (8, 4, '2026-03-10', 24, NULL); INSERT INTO order_items VALUES (8, 2, 2, 12)",
              expected:
                "order_id | paid\n1 | 18\n2 | 6\n3 | 24\n4 | 15\n5 | 27\n6 | 7\n7 | 12\n8 | 24",
            },
          ],
          hints: [
            "Everything you need is in one table. Which of the two prices did the customer pay, the one in books or the one in order_items?",
            "First think about one line: which two columns do you multiply? Then add up all the lines of an order",
            "You can put quantity * price between the brackets of SUM. Then use GROUP BY with the order",
          ],
        },
        {
          kind: "sort",
          title: "Choose what an old invoice stores itself",
          question:
            "Someone opens an old invoice, and it shows all of these. Which ones should the invoice store itself, and which ones can it look up at that moment?",
          groups: ["Store a copy", "Look it up"],
          items: [
            {
              text: "The address the invoice was sent to",
              group: 0,
              why: "The customer may move next year, but this invoice still has to show the address from back then",
            },
            {
              text: "The phone number of the shop for questions",
              group: 1,
              why: "The customer wants to call today, so they need the number that works today",
            },
            {
              text: "The tax rate that was used",
              group: 0,
              why: "When the rate changes next year, the tax that was paid this year stays the same",
            },
            {
              text: "The shop's logo at the top of the page",
              group: 1,
              why: "The logo is only for how the page looks. The newest one is fine, also for an old invoice",
            },
            {
              text: "The discount the customer got at the counter",
              group: 0,
              why: "This discount was only given for this sale, and it isn't written down anywhere else",
            },
          ],
          hint: "When this changes tomorrow, should the old invoice change too?",
        },
        {
          kind: "read",
          title: "A stored total is fast but can go wrong",
          body: "There's one more reason to store something twice: speed. Say that the front page of the shop shows how many copies of every book were sold. With millions of order lines, adding that up is slow. So someone adds a column `sold` to `books`, and raises it with every sale. Now the page only reads one number for each book.\n\nBut this really is the same fact in two places. If one sale forgets to change `sold`, the number is wrong, and you get no error.\n\nSo start with every fact in one place. Only add a copy when you've measured that the page is too slow without it.",
          db: COUNTED,
          show: ["books"],
        },
        {
          kind: "write",
          title: "Find books with a wrong total",
          prompt:
            "Check the column `sold`. Find every book where it isn't the same as the number of copies in the order lines. Give the title, `sold`, and the real number of copies. You only have to look at books that were sold at least once",
          lang: "sql",
          db: COUNTED,
          show: ["books", "order_items"],
          solution:
            "SELECT books.title, books.sold, SUM(order_items.quantity) AS really\nFROM books\nJOIN order_items ON order_items.book_id = books.id\nGROUP BY books.id, books.title, books.sold\nHAVING books.sold <> SUM(order_items.quantity)",
          expected:
            "title | sold | really\nDracula | 1 | 2\nFrankenstein | 2 | 3",
          cases: [
            {
              when: "other books have a wrong number too",
              add: "UPDATE books SET sold = 3 WHERE id = 1; UPDATE books SET sold = 7 WHERE id = 6",
              expected:
                "title | sold | really\nEmma | 3 | 2\nDracula | 1 | 2\nFrankenstein | 2 | 3\nWalden | 7 | 1",
            },
          ],
          hints: [
            "First get the real number of copies for each book, and put it next to the number in sold",
            "You can only compare with a sum after the groups are made. Which word checks a whole group?",
            "Use GROUP BY with the id, the title and sold. In HAVING, compare sold with the SUM of quantity, using <>",
          ],
        },
        {
          kind: "essay",
          title: "Defend the price in the order lines",
          question:
            "A colleague has read that every fact should be stored in one place. So they want to delete `order_items.price`, because there's a price in `books` already. Explain what would go wrong, and why the two prices aren't the same fact. When is it fine to store the same fact twice, and what does that cost you?",
          points: [
            "Without it, old orders and receipts change when a book gets another price (you can't know anymore what was paid)",
            "They're two facts: the price now, and the price at the moment of the sale",
            "A real copy of the same fact can be fine for speed, when you measured that it's needed, and the cost is that both have to be kept the same or they drift apart",
          ],
          sample:
            "If we delete it, all old orders get today's price. Someone paid 6 for Emma in March, and it costs 8 now. So a receipt from March would suddenly say 8, and we could never find out what they really paid. The two prices are different facts: one is what a book costs now, and the other is what the customer paid back then. Storing the same fact twice can be fine when it makes a page faster, for example a column with the number of copies sold. But first we have to measure that adding it up is too slow. After that, every sale has to change two places. If someone forgets one, the numbers don't agree anymore, so we also need a query that checks them.",
        },
      ],
    },
    {
      slug: "left-join",
      title: "Keep rows without a match",
      summary: "Get all customers, also the ones who never ordered",
      blocks: [
        {
          kind: "read",
          title: "LEFT JOIN keeps every row of the first table",
          body: "A normal `JOIN` leaves out rows without a match. Dewi and Eko never ordered, so they're missing from the answer. But sometimes you need everyone, for example in a list of all customers.\n\n`LEFT JOIN` keeps all rows of the first table, the one after `FROM`. It's also called the left table. When a row has no match in the second table, it's still in the answer, with `NULL` in all columns of the second table.\n\nIn the query below, `customers` is the left table. Ana, Budi and Citra get a row for each of their orders. Dewi and Eko get one row each, with `NULL` as `order_id`. So with a `LEFT JOIN` it does matter which table you write first.",
          db: SHOP,
          folded: ["customers", "orders"],
          code: {
            lang: "sql",
            src: "SELECT customers.name, orders.id AS order_id\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id",
            run: true,
          },
        },
        {
          kind: "write",
          title: "Find customers without an order",
          prompt:
            "Every customer who never ordered anything gets a voucher. Give their names",
          lang: "sql",
          db: SHOP,
          show: ["customers", "orders"],
          solution:
            "SELECT customers.name\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nWHERE orders.id IS NULL",
          expected: "name\nDewi\nEko",
          cases: [
            {
              when: "Dewi makes an order, and Fitri signs up",
              add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 9, NULL); INSERT INTO customers VALUES (6, 'Fitri', 'Medan')",
              expected: "name\nEko\nFitri",
            },
          ],
          hints: [
            "Look at the answer of the query in the text. How can you see there who never ordered?",
            "Their order_id is NULL. Which condition do you use for that?",
            "After the LEFT JOIN, write WHERE, a column of orders that normally always has a value, and IS NULL",
          ],
        },
        {
          kind: "write",
          title: "Count orders, also when there are none",
          prompt:
            "Give the name of every customer and the number of orders they made. Customers who never ordered have to be there too, with a 0",
          lang: "sql",
          db: SHOP,
          show: ["customers", "orders"],
          solution:
            "SELECT customers.name, COUNT(orders.id) AS orders\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.id, customers.name",
          expected:
            "name | orders\nAna | 3\nBudi | 2\nCitra | 2\nDewi | 0\nEko | 0",
          cases: [
            {
              when: "another customer called Eko signs up",
              add: "INSERT INTO customers VALUES (6, 'Eko', 'Medan')",
              expected:
                "name | orders\nAna | 3\nBudi | 2\nCitra | 2\nDewi | 0\nEko | 0\nEko | 0",
            },
          ],
          hints: [
            "First make sure that everyone is in the answer. Then make a group for each customer",
            "Does Dewi have a 1? There is one row in her group, but there's no order in that row",
            "COUNT(*) counts rows. With a column of orders in it, COUNT leaves out the rows where that column is NULL",
          ],
        },
        {
          kind: "quiz",
          title: "A LEFT JOIN with a WHERE",
          question:
            "Someone wants a list of all customers, with the orders they made since 5 March next to their name, if there are any. Who's missing from the answer of this query?",
          db: SHOP,
          folded: ["customers", "orders"],
          code: {
            lang: "sql",
            src: "SELECT customers.name, orders.day\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id\nWHERE orders.day >= '2026-03-05'",
            run: true,
          },
          options: [
            "Nobody, because a `LEFT JOIN` keeps all customers",
            "Dewi and Eko, because their `day` is `NULL`",
            "Only Eko, because his city is `NULL`",
            "All customers whose first order was before 5 March",
          ],
          answer: 1,
          why: "After the `LEFT JOIN`, Dewi and Eko are still there, with `NULL` in `day`. Then `WHERE` compares that `NULL` with 5 March. The result is unknown and not true, so their rows are left out after all. When you compare a column of the second table in `WHERE`, a `LEFT JOIN` works like a normal `JOIN` again",
        },
        {
          kind: "write",
          title: "Count the orders since 5 March",
          prompt:
            "Give the name of every customer and the number of orders they made on 5 March 2026 or later, with a 0 when there are none. You can write more than one condition after `ON`, with `AND` between them. Those conditions decide which rows are a match",
          lang: "sql",
          db: SHOP,
          show: ["customers", "orders"],
          solution:
            "SELECT customers.name, COUNT(orders.id) AS orders\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id\n  AND orders.day >= '2026-03-05'\nGROUP BY customers.id, customers.name",
          expected:
            "name | orders\nAna | 1\nBudi | 2\nCitra | 1\nDewi | 0\nEko | 0",
          cases: [
            {
              when: "the last order of Ana is from before 5 March",
              add: "UPDATE orders SET day = '2026-03-01' WHERE id = 6; UPDATE orders SET day = '2026-03-05' WHERE id = 2",
              expected:
                "name | orders\nAna | 0\nBudi | 2\nCitra | 2\nDewi | 0\nEko | 0",
            },
          ],
          hints: [
            "All customers have to stay in the answer, so there can't be a condition about orders in WHERE",
            "An order from before 5 March shouldn't be a match at all. Where do you say what a match is?",
            "Write two conditions after ON: the numbers of the customer are the same, AND the day is '2026-03-05' or later",
          ],
        },
      ],
    },
    {
      slug: "index",
      title: "Find rows faster with an index",
      summary: "See what an index does, and what it costs",
      blocks: [
        {
          kind: "read",
          title: "An index is a sorted copy of a column",
          body: "To find all orders of one customer, the database reads every order in the table. With ten million orders, that's slow.\n\nAn index is a sorted copy of a column, and every entry in it knows where its row is. Because it's sorted, the database can go straight to the right place, like you do in a dictionary. You make an index once, and queries use it by themselves. A primary key and a `UNIQUE` column have one already.\n\nIn the drawing, the shelves are the table and the drawer is the index. Every card has the name of a writer and the place of the book. The code makes that index. `books_author` is a name you choose yourself, and `author` is the column.",
          figure: "drawer",
          code: {
            lang: "sql",
            src: "CREATE INDEX books_author ON books (author)",
          },
        },
        {
          kind: "write",
          title: "Make the page My orders faster",
          prompt:
            'The page "My orders" runs the query below. With many orders in the table, it gets slow. Make an index that helps this query. You can choose any name for it',
          lang: "sql",
          db: `CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, day TEXT NOT NULL, total INTEGER NOT NULL) STRICT; INSERT INTO orders VALUES (1, 42, '2026-03-02', 20), (2, 7, '2026-03-03', 8), (3, 42, '2026-03-04', 12), (4, 9, '2026-03-05', 15)`,
          show: ["orders"],
          solution: "CREATE INDEX orders_customer ON orders (customer_id);",
          after: "SELECT id, day, total\nFROM orders\nWHERE customer_id = 42;",
          expected:
            "id | day | total\n1 | 2026-03-02 | 20\n3 | 2026-03-04 | 12",
          work: {
            when: "10,000 orders and another customer",
            after:
              "SELECT id, day, total\nFROM orders\nWHERE customer_id = 1043;",
            data: `DELETE FROM orders; INSERT INTO orders (customer_id, day, total) WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 9999) SELECT i * 7 % 2000 + 1, '2026-03-02', i % 40 + 5 FROM n`,
            expected:
              "id | day | total\n1007 | 2026-03-02 | 11\n3007 | 2026-03-02 | 11\n5007 | 2026-03-02 | 11\n7007 | 2026-03-02 | 11\n9007 | 2026-03-02 | 11",
            enough: 43,
            most: 400,
          },
          hints: [
            "What does this query search for? The index has to be sorted by that",
            "The columns after SELECT don't matter here. Look at the column in WHERE",
            "Write CREATE INDEX, a name, ON orders, and customer_id between brackets",
          ],
        },
        {
          kind: "quiz",
          title: "What an index on every column costs",
          question:
            "The index helped a lot, so a colleague wants one on every column of `orders`. What does that cost?",
          options: [
            "Nothing, because an index that isn't used doesn't do anything",
            "Only some space on the disk, and that's cheap",
            "Every new order also has to be written in every index",
            "Every query gets slower, because the database reads all indexes first",
          ],
          answer: 2,
          why: "An index is a copy, and it has to stay sorted and right. So every `INSERT` and `DELETE` changes all indexes of the table, and an `UPDATE` changes at least the ones with that column. They also take space on the disk. So make an index for a query that you really have, and not for one that may come later",
        },
        {
          kind: "sort",
          title: "Decide where an index helps",
          question: "Is it worth it to make an index for each of these?",
          groups: ["Make one", "Not needed"],
          items: [
            {
              text: "A shop has a million books, and every page looks up one book by its web address",
              group: 0,
              why: "This happens all day, and each time the database needs one row out of a million",
            },
            {
              text: "A table has the 7 days of the week, and you look them up by name",
              group: 1,
              why: "Reading 7 rows takes almost no time, so an index can't save anything",
            },
            {
              text: "You look up an order by its `id`, the primary key",
              group: 1,
              why: "A primary key has an index already, so a second one would only cost work",
            },
            {
              text: "Every order page gets its lines by `order_id`, out of millions of lines",
              group: 0,
              why: "SQLite and Postgres don't add an index to a foreign key by themselves, and this search runs all the time",
            },
            {
              text: "A log gets 5,000 new rows every second, and someone reads it once a year",
              group: 1,
              why: "Each new row would take more work, only so that one search a year is faster",
            },
            {
              text: "At every login, a customer is found by email in a table of 300,000",
              group: 0,
              why: "This finds one row out of many, thousands of times a day. A `UNIQUE` rule on the email gives you that index too",
            },
          ],
          hint: "How many rows does the database not have to read anymore, and how often does that happen? And how often does a new row come in?",
        },
        {
          kind: "write",
          title: "Choose the best column for an index",
          prompt:
            "The warehouse has a screen with the big orders of one day, and it runs the query below. The shop has 10,000 orders from a whole year, with totals from 5 to 44. Make an index on one column. Choose the column that helps this query the most",
          lang: "sql",
          db: `CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, day TEXT NOT NULL, total INTEGER NOT NULL) STRICT; INSERT INTO orders VALUES (1, 42, '2026-03-02', 20), (2, 7, '2026-03-03', 38), (3, 42, '2026-03-03', 12), (4, 9, '2026-03-03', 25)`,
          show: ["orders"],
          solution: "CREATE INDEX orders_day ON orders (day);",
          after:
            "SELECT id, total\nFROM orders\nWHERE day = '2026-03-03'\n  AND total > 20;",
          expected: "id | total\n2 | 38\n4 | 25",
          work: {
            when: "10,000 orders",
            data: `DELETE FROM orders; INSERT INTO orders (customer_id, day, total) WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 9999) SELECT i % 2000 + 1, date('2026-01-01', '+' || (i * 13 % 365) || ' days'), i * 11 % 40 + 5 FROM n`,
            expected:
              "id | total\n483 | 27\n848 | 42\n1578 | 32\n2308 | 22\n2673 | 37\n3403 | 27\n3768 | 42\n4498 | 32\n5228 | 22\n5593 | 37\n6323 | 27\n6688 | 42\n7418 | 32\n8148 | 22\n8513 | 37\n9243 | 27\n9608 | 42",
            enough: 200,
            most: 900,
          },
          hints: [
            "Both conditions in WHERE leave out orders. How many of the 10,000 are left after each of them?",
            "A year has 365 days, so how many orders are from one day? And about how many orders have a total over 20?",
            "Write CREATE INDEX with a name, ON orders, and the column day between brackets",
          ],
        },
      ],
    },
    {
      slug: "transaction",
      title: "Make all changes or none",
      summary: "Use a transaction, so that your changes can't stop halfway",
      blocks: [
        {
          kind: "read",
          title: "A transaction keeps changes together",
          body: "Ana gives Budi 20 of the credit on her shop card. That takes two changes: hers goes down by 20, and his goes up by 20. If the power fails between the two, the 20 is taken from Ana, but Budi never gets it.\n\nIn a transaction, all changes happen or none of them do. `BEGIN` starts it, and `COMMIT` makes all changes final at once. If it stops before the `COMMIT`, the database is as it was before the `BEGIN`. You can also take the changes back yourself, with `ROLLBACK`.\n\nThe code moves 3 copies of a book from the shop to the warehouse in this way. Each statement ends with a semicolon.",
          figure: "halfway",
          code: {
            lang: "sql",
            src: "BEGIN;\nUPDATE shop SET stock = stock - 3\nWHERE book_id = 7;\nUPDATE warehouse SET stock = stock + 3\nWHERE book_id = 7;\nCOMMIT;",
          },
        },
        {
          kind: "write",
          title: "Move 20 from one card to another",
          prompt:
            "Move 20 of the credit from Ana's card (card 1) to Budi's card (card 2). It can never happen that only one of the two cards changes. Your code has to work for any amount that's on the cards",
          lang: "sql",
          db: CREDIT,
          show: ["cards"],
          solution:
            "BEGIN;\nUPDATE cards SET credit = credit - 20 WHERE id = 1;\nUPDATE cards SET credit = credit + 20 WHERE id = 2;\nCOMMIT;",
          sim: "SELECT * FROM cards",
          expected:
            "id | name | credit\n1 | Ana | 30\n2 | Budi | 30\n3 | Citra | 0",
          cases: [
            {
              when: "the cards have other amounts on them",
              add: "UPDATE cards SET credit = 100",
              expected:
                "id | name | credit\n1 | Ana | 80\n2 | Budi | 120\n3 | Citra | 100",
            },
          ],
          together: true,
          hints: [
            "You need four statements: a start, two changes and an end",
            "Lower the credit on one card and raise it on the other. Use the credit that's on the card now, and don't type in 30",
            "Write BEGIN, an UPDATE with credit - 20 for card 1, an UPDATE with credit + 20 for card 2, and COMMIT. Each one ends with a semicolon",
          ],
        },
        {
          kind: "quiz",
          title: "When the database refuses one change",
          question:
            "The credit on a card can't go below 0. Budi has 10, and wants to give 20 to Citra. The first `UPDATE` raises Citra's credit, and then the second one is refused. The transaction is still open. What should the app send now?",
          code: {
            lang: "sql",
            src: "BEGIN;\nUPDATE cards SET credit = credit + 20\nWHERE id = 3;\n-- done\nUPDATE cards SET credit = credit - 20\nWHERE id = 2;\n-- refused: CHECK (credit >= 0)",
          },
          options: [
            "`COMMIT`, because the refused change also takes back the first one",
            "`ROLLBACK`, because that takes back everything since `BEGIN`",
            "Nothing, because a refused change always ends the transaction",
            "The second `UPDATE` again, until it works",
          ],
          answer: 1,
          why: "The first change is still waiting to become final. With a `COMMIT`, SQLite and MySQL would save it, so Citra would get 20 that nobody paid. Postgres turns a `COMMIT` into a rollback here, but don't count on that. When something in a transaction fails, always send `ROLLBACK`",
        },
        {
          kind: "sort",
          title: "What a transaction can and can't undo",
          question:
            "Each time, something goes wrong. Is a transaction enough to get back to how it was, or do you need a backup?",
          groups: ["It's enough", "You need a backup"],
          items: [
            {
              text: "The server crashes after the first of three changes, before the `COMMIT`",
              group: 0,
              why: "Nothing was final yet. After the restart, the database is as it was before the first change",
            },
            {
              text: "Yesterday someone set every price to 9, and sent a `COMMIT`",
              group: 1,
              why: "The change is final since yesterday, and the database doesn't have the old prices anymore",
            },
            {
              text: "The disk of the server breaks",
              group: 1,
              why: "Everything on that disk is gone, also the changes that were saved correctly",
            },
            {
              text: "The third of four changes is refused, because the book is sold out",
              group: 0,
              why: "The transaction is still open, so the first two changes can be taken back with `ROLLBACK`",
            },
            {
              text: "Someone deleted a table a month ago, and now you need it",
              group: 1,
              why: "The delete has been final for a month. Only a copy from before that day still has the table",
            },
          ],
          hint: "Was the change final already when someone noticed the problem?",
        },
        {
          kind: "write",
          title: "Save an order in one transaction",
          prompt:
            "Citra (customer 3) buys one copy of Emma (book 1) for 8, on 2026-03-10. The app has chosen the number of the order already: 8. Save the order, save its line, and take one copy off the stock. All three have to happen, or none of them",
          lang: "sql",
          db: LINES,
          show: ["order_items"],
          folded: ["orders", "books"],
          solution:
            "BEGIN;\nINSERT INTO orders (id, customer_id, day, total)\nVALUES (8, 3, '2026-03-10', 8);\nINSERT INTO order_items (order_id, book_id, quantity, price)\nVALUES (8, 1, 1, 8);\nUPDATE books SET stock = stock - 1 WHERE id = 1;\nCOMMIT;",
          sim: `-- Order 8
SELECT customer_id, day, total FROM orders WHERE id = 8;
-- Its lines
SELECT book_id, quantity, price FROM order_items WHERE order_id = 8;
-- Copies of Emma left, and its price
SELECT stock, price FROM books WHERE id = 1;
-- Copies of all other books, and their prices
SELECT SUM(stock), SUM(price) FROM books WHERE id <> 1;
-- Lines of all other orders
SELECT COUNT(*) FROM order_items WHERE order_id <> 8`,
          expected:
            "what | result\nOrder 8 | 3, 2026-03-10, 8\nIts lines | 1, 1, 8\nCopies of Emma left, and its price | 4, 8\nCopies of all other books, and their prices | 10, 55\nLines of all other orders | 9",
          cases: [
            {
              when: "the shop has another number of copies",
              add: "UPDATE books SET stock = 12 WHERE id = 1",
              expected:
                "what | result\nOrder 8 | 3, 2026-03-10, 8\nIts lines | 1, 1, 8\nCopies of Emma left, and its price | 11, 8\nCopies of all other books, and their prices | 10, 55\nLines of all other orders | 9",
            },
          ],
          together: true,
          hints: [
            "Three tables change here: orders, order_items and books",
            "A line points at its order with a foreign key. So which of the two has to be there first?",
            "Between BEGIN and COMMIT, INSERT the order, then INSERT the line, and then UPDATE the stock to stock - 1",
          ],
        },
      ],
    },
    {
      slug: "placeholder",
      title: "Keep typed text out of your SQL",
      summary: "Stop SQL injection with a placeholder",
      blocks: [
        {
          kind: "read",
          title: "SQL injection turns typed text into code",
          body: "A shop has a search box. The app makes its query by gluing the typed text between two single quotes, like in the first part below. When someone types `Emma`, that works.\n\nBut a visitor can type a quote too. In SQL, that quote ends the text, so the database reads the rest of what they typed as part of the query. In the last part, you see that the condition now has an `OR` in it, which came from the visitor and not from the app.\n\nThis is called SQL injection. A visitor can use it to read data that isn't theirs, and attackers still steal whole databases this way.",
          code: {
            lang: "text",
            src: "The app makes the query like this\n  \"SELECT title FROM books WHERE title = '\" + typed + \"'\"\n\nA visitor types this\n  x' OR 'a' = 'a\n\nThe database gets this\n  SELECT title FROM books WHERE title = 'x' OR 'a' = 'a'",
          },
        },
        {
          kind: "quiz",
          title: "What a visitor sees after an injection",
          question:
            "On another page, you type your name and see the city you filled in. The app glues the name into its query. Instead of a name, someone types `x' OR 'a' = 'a`, so the database gets the query below. What does this visitor see?",
          db: SHOP,
          folded: ["customers"],
          code: {
            lang: "sql",
            src: "SELECT name, city\nFROM customers\nWHERE name = 'x' OR 'a' = 'a'",
          },
          options: [
            "Nothing, because there's no customer called x",
            "An error, because there's one quote too many",
            "Only the first customer in the table",
            "The name and the city of every customer",
          ],
          answer: 3,
          why: "`'a' = 'a'` is true for every row, and with `OR` one true condition is enough. So the database gives all rows. The visitor left out the last quote on purpose, because the app adds that one itself. That's why there isn't even an error",
        },
        {
          kind: "write",
          title: "Write a query with a placeholder",
          prompt:
            "Write the query for the search box in a safe way. It gives the title and the price of the book that has exactly the typed title. Where the typed value goes, write a `?`. That's a placeholder: the database gets the value separately from the query, so it's never read as SQL",
          lang: "sql",
          db: SHOP,
          show: ["books"],
          values: ["Emma"],
          solution: "SELECT title, price FROM books WHERE title = ?",
          expected: "title | price\nEmma | 8",
          cases: [
            {
              when: "someone types x' OR 'a' = 'a",
              values: ["x' OR 'a' = 'a"],
              expected: "title | price",
            },
            {
              when: "someone types %",
              values: ["%"],
              expected: "title | price",
            },
            {
              when: "a title has a quote in it",
              add: "INSERT INTO books VALUES (7, 'Gulliver''s Travels', 'Swift', 11, 2)",
              values: ["Gulliver's Travels"],
              expected: "title | price\nGulliver's Travels | 11",
            },
          ],
          hints: [
            "First write the query for one title that you know. Then replace that title",
            "With quotes around it, '?' is a text with a question mark in it, and no book has that title",
            "Write WHERE title = ? without any quotes",
          ],
        },
        {
          kind: "quiz",
          title: "Remove dangerous text before gluing",
          question:
            "A colleague doesn't want placeholders. They want to keep gluing, but first remove every quote and the word `OR` from the typed text. What do you say?",
          options: [
            "That's safe, because without quotes nobody can end the text early",
            "It's almost safe, but `AND`, `DROP` and `--` have to be removed too",
            "It breaks names like O'Neill, and one trick you didn't think of is enough to get in",
            "It's fine when only people who are logged in can use the page",
          ],
          answer: 2,
          why: "You can't make a complete list of everything that's dangerous. In a condition with a number, like `customer_id = 1 OR 1 = 1`, an attacker doesn't even need quotes. With a placeholder you don't have to remove anything, because the value is never read as SQL. Some databases write it in another way, like `$1` in Postgres",
        },
        {
          kind: "write",
          title: "Search with two placeholders",
          prompt:
            "A search form asks for a writer, and for the highest price someone wants to pay. Give the title and the price of all books that fit, with the cheapest one first. Use two placeholders. The first `?` gets the writer, and the second one gets the price",
          lang: "sql",
          db: SHOP,
          show: ["books"],
          values: ["Austen", 8],
          solution:
            "SELECT title, price\nFROM books\nWHERE author = ? AND price <= ?\nORDER BY price",
          expected: "title | price\nEmma | 8",
          ordered: true,
          cases: [
            {
              when: "the highest price is 20, and there's a cheap book that's sold out",
              add: "INSERT INTO books VALUES (7, 'Sanditon', 'Austen', 5, 0)",
              values: ["Austen", 20],
              expected: "title | price\nSanditon | 5\nEmma | 8\nPersuasion | 9",
            },
            {
              when: "the writer is x' OR 'a' = 'a",
              values: ["x' OR 'a' = 'a", 20],
              expected: "title | price",
            },
          ],
          hints: [
            "There are two conditions that both have to be true. Each one compares a column with a placeholder",
            "The database fills in the placeholders from left to right. So which condition comes first?",
            "Write WHERE author = ? AND price <= ?, and ORDER BY after that",
          ],
        },
        {
          kind: "quiz",
          title: "A placeholder after ORDER BY",
          question:
            "Visitors can choose how the books are sorted, by `title` or by `price`. The app sends their choice as the value for the `?` in this query. What happens?",
          code: {
            lang: "sql",
            src: "SELECT title, price\nFROM books\nORDER BY ?",
          },
          options: [
            "The books aren't sorted, because the value is a text and not the name of a column",
            "The books are sorted the way the visitor chose",
            "It's an injection, because the visitor decides what's in the query",
            "The books are only sorted when the visitor chooses `title`",
          ],
          answer: 0,
          why: "A placeholder is always a value. So this sorts every row by the same text, like `'price'`, and that changes nothing. You can't use a placeholder for the name of a table or a column. Give the app a fixed list with `title` and `price`, and only put a name from that list in the query",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "Tickets for a small theater",
      summary: "Make a database that never sells the same seat twice",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "The theater needs a database for its tickets",
          body: "A small theater sells its tickets on paper. Last month, two families had tickets for the same seats. Before the new season starts, the theater wants to sell tickets on a website, and you make the database for it.\n\nThere are two tables already. `shows` has the shows with their day, and `visitors` has the visitors with the credit they can pay with. There's no table for the tickets yet.\n\nYou make that table, write the query that sells a ticket, and write the queries for three pages. On the first evening, hundreds of people will buy tickets at the same moment, and then no seat may be sold twice.",
        },
        {
          kind: "write",
          title: "Make the table for the tickets",
          prompt:
            "A ticket is for one show, one seat and one visitor. Write the columns `show_id`, `seat` (a text like A1) and `visitor_id`. They must all have a value, and the show and the visitor have to exist. Also write the rule that a seat can be sold only once for each show",
          lang: "sql",
          db: THEATER,
          show: ["shows", "visitors"],
          before: "CREATE TABLE tickets (\n  id INTEGER PRIMARY KEY,",
          after: ") STRICT;",
          solution:
            "  show_id INTEGER NOT NULL REFERENCES shows (id),\n  seat TEXT NOT NULL,\n  visitor_id INTEGER NOT NULL REFERENCES visitors (id),\n  UNIQUE (show_id, seat)",
          sim: `-- Ana, show 1, seat A1
INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'A1', 1);
-- Budi, show 1, seat A1
INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'A1', 2);
-- Budi, show 1, seat A2
INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'A2', 2);
-- Budi, show 2, seat A1
INSERT INTO tickets (show_id, seat, visitor_id) VALUES (2, 'A1', 2);
-- Ana takes a second seat, A6
INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'A6', 1);
-- A show that doesn't exist
INSERT INTO tickets (show_id, seat, visitor_id) VALUES (9, 'A1', 1);
-- A visitor that doesn't exist
INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'A3', 9);
-- No seat
INSERT INTO tickets (show_id, visitor_id) VALUES (1, 1);
-- No visitor
INSERT INTO tickets (show_id, seat) VALUES (1, 'A4');
-- No show
INSERT INTO tickets (seat, visitor_id) VALUES ('A5', 1)`,
          expected:
            "what | result\nAna, show 1, seat A1 | done\nBudi, show 1, seat A1 | refused\nBudi, show 1, seat A2 | done\nBudi, show 2, seat A1 | done\nAna takes a second seat, A6 | done\nA show that doesn't exist | refused\nA visitor that doesn't exist | refused\nNo seat | refused\nNo visitor | refused\nNo show | refused",
          hints: [
            "You need three columns with their types and rules, and one more line for the rule about the seats",
            "Seat A1 is there in every show, so it can be in the table many times. What can be there only once?",
            "Write NOT NULL for all three columns, and REFERENCES for two of them. Then write UNIQUE, with show_id and seat between the same brackets",
          ],
        },
        {
          kind: "write",
          title: "Sell a ticket",
          prompt:
            "Citra (visitor 3) buys seat B2 for show 1. It costs 30, and she pays with her credit. Save the ticket and take the 30 off her credit. It can never happen that only one of the two is done. Let the database choose the `id` of the ticket",
          lang: "sql",
          db: TICKETS,
          show: ["tickets", "visitors"],
          solution:
            "BEGIN;\nINSERT INTO tickets (show_id, seat, visitor_id)\nVALUES (1, 'B2', 3);\nUPDATE visitors SET credit = credit - 30 WHERE id = 3;\nCOMMIT;",
          sim: `-- Who has B2 in show 1
SELECT visitor_id FROM tickets WHERE show_id = 1 AND seat = 'B2';
-- Tickets sold
SELECT COUNT(*) FROM tickets;
-- Everyone's credit
SELECT name, credit FROM visitors ORDER BY id`,
          expected:
            "what | result\nWho has B2 in show 1 | 3\nTickets sold | 4\nEveryone's credit | Ana, 60; Budi, 25; Citra, 60",
          cases: [
            {
              when: "she has more credit, and someone else bought a ticket just before her",
              add: "UPDATE visitors SET credit = 200 WHERE id = 3; INSERT INTO tickets VALUES (4, 3, 'C1', 1)",
              expected:
                "what | result\nWho has B2 in show 1 | 3\nTickets sold | 5\nEveryone's credit | Ana, 60; Budi, 25; Citra, 170",
            },
          ],
          together: true,
          hints: [
            "Two tables change here. What do you put around the two changes to keep them together?",
            "Take 30 off the credit she has now, whatever that is",
            "Write BEGIN, INSERT the ticket, UPDATE the credit to credit - 30 for visitor 3, and COMMIT",
          ],
        },
        {
          kind: "write",
          title: "Count the tickets of each show",
          prompt:
            "The theater wants a page with all shows. For every show, give its `id`, its `title` and the number of tickets that are sold. A show without any tickets has to be there too, with a 0",
          lang: "sql",
          db: TICKETS,
          show: ["shows", "tickets"],
          solution:
            "SELECT shows.id, shows.title, COUNT(tickets.id) AS sold\nFROM shows\nLEFT JOIN tickets ON tickets.show_id = shows.id\nGROUP BY shows.id, shows.title",
          expected:
            "id | title | sold\n1 | Hamlet | 2\n2 | Hamlet | 1\n3 | Cats | 0",
          cases: [
            {
              when: "there's a new show, and more tickets are sold",
              add: "INSERT INTO shows VALUES (4, 'Cats', '2026-05-04'); INSERT INTO tickets VALUES (4, 3, 'C1', 1), (5, 3, 'C2', 1)",
              expected:
                "id | title | sold\n1 | Hamlet | 2\n2 | Hamlet | 1\n3 | Cats | 2\n4 | Cats | 0",
            },
          ],
          hints: [
            "Two shows are both called Hamlet, but they're on different days. So what do you have to group by?",
            "Which join keeps a show when nobody has bought a ticket for it?",
            "Use LEFT JOIN, and GROUP BY with the id and the title. Then COUNT a column of tickets, and not *",
          ],
        },
        {
          kind: "write",
          title: "Make the page My tickets faster",
          prompt:
            "The page \"My tickets\" runs the query below for the visitor who's logged in, and it gets slower every week. Your rule about the seats made an index, but that one doesn't help this query. Make an index that does",
          lang: "sql",
          db: TICKETS,
          show: ["tickets"],
          values: [2],
          solution: "CREATE INDEX tickets_visitor ON tickets (visitor_id);",
          after: "SELECT show_id, seat\nFROM tickets\nWHERE visitor_id = ?;",
          expected: "show_id | seat\n1 | A2",
          work: {
            when: "10,000 tickets and another visitor",
            values: [1043],
            data: PLENTY,
            expected: "show_id | seat\n14 | B39\n44 | B39\n74 | B39",
            enough: 28,
            most: 300,
          },
          hints: [
            "What does this query search for? It isn't a show, and it isn't a seat",
            "An index helps when it's sorted by the column in WHERE",
            "Write CREATE INDEX, a name, ON tickets, and visitor_id between brackets",
          ],
        },
        {
          kind: "write",
          title: "Find the seats for a name",
          prompt:
            "At the door of show 1, someone types in a name and wants to see the seats for that name. Write the query, with a `?` for the name. Give only the `seat`, and only for show 1",
          lang: "sql",
          db: TICKETS,
          show: ["tickets", "visitors"],
          values: ["Budi"],
          solution:
            "SELECT tickets.seat\nFROM tickets\nJOIN visitors ON visitors.id = tickets.visitor_id\nWHERE visitors.name = ? AND tickets.show_id = 1",
          expected: "seat\nA2",
          cases: [
            {
              when: "there's another visitor called Budi with a ticket",
              add: "INSERT INTO visitors VALUES (4, 'Budi', 0); INSERT INTO tickets VALUES (4, 1, 'C7', 4)",
              values: ["Budi"],
              expected: "seat\nA2\nC7",
            },
            {
              when: "Citra has a ticket for show 1 too",
              add: "INSERT INTO tickets VALUES (4, 1, 'B2', 3), (5, 1, 'B3', 3)",
              values: ["Citra"],
              expected: "seat\nB2\nB3",
            },
            {
              when: "someone types x' OR 'a' = 'a",
              values: ["x' OR 'a' = 'a"],
              expected: "seat",
            },
          ],
          hints: [
            "The name is in one table and the seat in another. How do they belong together?",
            "You need two conditions: one for the name, which you don't know yet, and one for the show",
            "Join the tables on the number of the visitor. After WHERE, compare the name with ?, AND the show with 1",
          ],
        },
        {
          kind: "essay",
          title: "Explain why the UNIQUE rule has to stay",
          question:
            "The person who builds the website says: \"You don't need that `UNIQUE`. My code checks if the seat is free before it sells it.\" Explain what can still go wrong on the first evening, and why the database can prevent it but the website can't. What should the website do when the database refuses a ticket?",
          points: [
            "Two people can look at the same moment, before either ticket is saved, and both see that the seat is free",
            "The database sees every row that comes in and checks the rule at the moment it's written, from whatever server or program it comes",
            "When it's refused, take everything back (rollback, no money taken) and tell the visitor that the seat is gone so they can pick another one",
          ],
          sample:
            "Checking and selling are two steps in your code. On the first evening, two people can check seat A1 at the same moment, before one of their tickets is saved. Both see that it's free, and both buy it. Your code can't see what the other visitor is doing, especially when the site runs on more than one server. But all tickets go into the same database. With UNIQUE it takes the first one and refuses the second, wherever it comes from. When that happens, the website should do a rollback, so that no credit is taken. Then it tells the visitor that someone else just bought this seat, and lets them choose another one. Keep your own check too, because then most people see that a seat is gone before they try to buy it. But it can't be the only check.",
        },
      ],
    },
  ],
})
