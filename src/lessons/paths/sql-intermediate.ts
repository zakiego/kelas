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
  goal: "design tables that stay right and fast",
  needs: "SQL Basic",
  lessons: [
    {
      slug: "once",
      title: "Say it once",
      summary: "Every fact lives in one place",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "The first spreadsheet",
          body: "Most shops start with one big table: every sale is a row, with everything in it. It's easy, until something changes. Ana's city is in three rows. So when she moves, someone has to find and change all three. And it's not only Ana: every fact that's written more than once can be right in one place and wrong in another.",
          db: SHEET,
          show: ["sales"],
        },
        {
          kind: "write",
          title: "Two truths",
          prompt:
            "Where does Ana live, according to this table? Give every city it has for her, each one once",
          lang: "sql",
          db: SHEET,
          show: ["sales"],
          solution: "SELECT DISTINCT city FROM sales WHERE customer = 'Ana'",
          expected: "city\nBandung\nSolo",
          cases: [
            {
              when: "someone types in yet another city",
              add: "INSERT INTO sales VALUES (6, '2026-03-09', 'Ana', 'Jakarta', 'Emma', 'Austen')",
              expected: "city\nBandung\nSolo\nJakarta",
            },
          ],
          hints: [
            "You want to see each city once, however many rows it's in",
            "There's a word that leaves out rows that are the same. It goes right after SELECT",
            "SELECT DISTINCT the city, only from Ana's rows",
          ],
        },
        {
          kind: "read",
          title: "A place for each fact",
          body: "The way out is to split it. A city belongs to a customer, so it goes in the row of that customer, once. An author belongs to a book. A sale only keeps what's true for that sale: the day, and two numbers that point at the rest. Now moving is one `UPDATE` on one row, and two truths can't exist. This is called normalizing.",
          db: SPLIT,
          show: ["sales"],
          folded: ["customers", "books"],
        },
        {
          kind: "sort",
          title: "What stays",
          question:
            "Another shop sends parcels, and keeps everything in one table of parcels. Which columns stay in there, and which ones should move to a table of their own?",
          groups: ["Stays here", "Moves out"],
          items: [
            {
              text: "The birthday of the person who gets it",
              group: 1,
              why: "It would be repeated every time that person buys something, and it's the same each time",
            },
            {
              text: "The day it was sent",
              group: 0,
              why: "Every parcel has its own day, and it says nothing about anything else",
            },
            {
              text: "The address it was brought to",
              group: 0,
              why: "People move. Where this one went doesn't change when they do",
            },
            {
              text: "The country the publisher of the book is in",
              group: 1,
              why: "It depends on the publisher. A hundred parcels would say the same thing a hundred times",
            },
            {
              text: "The weight on the label",
              group: 0,
              why: "It was measured for this one, and the next one weighs something else",
            },
            {
              text: "The phone number of the delivery company",
              group: 1,
              why: "One new number, and every old row would have to change with it",
            },
          ],
          hint: "If this changes tomorrow, does it change for one parcel or for many at once?",
        },
        {
          kind: "quiz",
          title: "Point with what",
          question:
            "After the split, a sale has to point at a customer. Why with the `id`, and not with the name?",
          options: [
            "A number takes less space than a name, and tables should be small",
            "Databases can only compare numbers between tables",
            "Names can change, and two people can have the same one",
            "Then nobody who sees the sales can find out who bought something",
          ],
          answer: 2,
          why: "Pointing with a name brings the old problem back: when someone changes their name, all their sales have to change too. And with two Budis, you don't know whose sale it is. An `id` belongs to one person and means nothing, so it never has to change.",
        },
        {
          kind: "write",
          title: "Nothing got lost",
          prompt:
            "Put the big table together again, to show the owner that nothing is missing. For every sale: the day, the name of the customer and the title of the book. A second JOIN goes right after the first one, with an ON of its own",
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
            "Start from the sales. They point at both of the other tables",
            "First join the customers like before. Then do the same for the books, on the next line",
            "The first ON compares customers.id with customer_id, the second one books.id with book_id",
          ],
        },
      ],
    },
    {
      slug: "make-table",
      title: "Make the table",
      summary: "CREATE TABLE says what may be in it",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Rules for every row",
          body: "`CREATE TABLE` gives every column a name and a type: `INTEGER` for whole numbers, `TEXT` for text, `REAL` for measurements like 12.5. Don't keep money in a `REAL`, because it rounds. `NOT NULL` means it can't be left empty, and `PRIMARY KEY` is the column that points out a row. SQLite only checks the types when you add `STRICT`. Most other databases always check them.",
          code: {
            lang: "sql",
            src: "CREATE TABLE shelves (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  height REAL\n) STRICT",
          },
        },
        {
          kind: "write",
          title: "A place for reviews",
          prompt:
            "Readers can leave a review. Write the columns of the table: an `id` that points out the row, the name of the `reader`, how many `stars` they give as a whole number, and a `note`. Only the note may be left out",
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
            "Four columns with commas between them. After each name comes its type, and then its rules",
            "Which of these can't be left empty? The id has a rule of its own",
            "The stars look like this: stars INTEGER NOT NULL. The note only has a type",
          ],
        },
        {
          kind: "read",
          title: "Put a row in",
          body: "`INSERT INTO` adds a row. Name the columns you fill, then give the values in the same order. What you leave out gets the column's `DEFAULT`, or `NULL` when it has none. SQLite numbers an `INTEGER PRIMARY KEY` by itself, so nobody has to think of a free number. Postgres and MySQL do that too, once you ask for it when you make the table.",
          db: REVIEWS,
          show: ["reviews"],
          code: {
            lang: "sql",
            src: "INSERT INTO reviews (reader, stars, note)\nVALUES ('Dewi', 4, 'Good ending')",
          },
        },
        {
          kind: "write",
          title: "Citra liked it",
          prompt:
            "Citra gives 4 stars and doesn't write a note. Add her review, and let the database pick the `id`",
          lang: "sql",
          db: REVIEWS,
          show: ["reviews"],
          solution: "INSERT INTO reviews (reader, stars) VALUES ('Citra', 4)",
          sim: "SELECT * FROM reviews",
          expected:
            "id | reader | stars | note\n1 | Ana | 5 | Read it twice\n2 | Budi | 3 | NULL\n3 | Citra | 4 | NULL",
          cases: [
            {
              when: "someone else was just before her",
              add: "INSERT INTO reviews VALUES (3, 'Eko', 1, 'Too long')",
              expected:
                "id | reader | stars | note\n1 | Ana | 5 | Read it twice\n2 | Budi | 3 | NULL\n3 | Eko | 1 | Too long\n4 | Citra | 4 | NULL",
            },
          ],
          hints: [
            "Only name the columns you have something for",
            "Picking 3 yourself works today. Tomorrow someone else may have it",
            "INSERT INTO reviews, then the two columns in brackets, VALUES, and the two values in brackets",
          ],
        },
        {
          kind: "quiz",
          title: "A rule of your own",
          question:
            "With `CHECK` you write a rule yourself, and a row is refused when the rule is false for it. Which of these prices does this column refuse?",
          code: { lang: "sql", src: "price INTEGER CHECK (price > 0)" },
          options: [
            "0, -5 and NULL",
            "Only -5",
            "0 and -5. It takes NULL",
            "None, a CHECK only warns",
          ],
          answer: 2,
          why: "Is unknown more than 0? The answer is unknown, and a `CHECK` only refuses what's really false. So it lets `NULL` in. If there always has to be a price, add `NOT NULL` too. It's the same in Postgres and MySQL.",
        },
        {
          kind: "write",
          title: "One to five",
          prompt:
            "Someone gave 11 stars. Write the column `stars` again, so that it always has something in it, and only whole numbers from 1 to 5",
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
            "There are two sides to it: not too low, and not too high",
            "Leaving it out isn't caught by a CHECK. That needs a word of its own",
            "After the type and NOT NULL comes CHECK, with both comparisons in brackets and AND between them",
          ],
        },
      ],
    },
    {
      slug: "foreign-key",
      title: "Rows that must exist",
      summary: "A foreign key refuses an order for nobody",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Customer 99",
          body: "An order says customer 99, and nobody has that number. A join leaves it out, and the money seems gone. `REFERENCES customers (id)` makes the column a foreign key: the number has to be in that table, or the row is refused. Postgres always checks it. SQLite does when a program turns it on, like Kelas. MySQL before 9 wants it on its own line.",
          db: SHOP,
          folded: ["customers"],
          code: {
            lang: "sql",
            src: "CREATE TABLE addresses (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER REFERENCES customers (id),\n  street TEXT NOT NULL\n) STRICT",
          },
        },
        {
          kind: "write",
          title: "Always someone's order",
          prompt:
            "The table of orders is made again. Write the column `customer_id`: a whole number that's always there, and always the number of a real customer",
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
            "The column has a type and two rules: it's never empty, and it points at a real row",
            "A foreign key alone still takes NULL, because NULL points at nothing",
            "Name, type, NOT NULL, then REFERENCES with the table and its column in brackets",
          ],
        },
        {
          kind: "quiz",
          title: "Ana wants to leave",
          question:
            "Ana has three orders. `orders.customer_id` is a foreign key without anything extra. Someone runs this. What happens?",
          code: { lang: "sql", src: "DELETE FROM customers WHERE id = 1" },
          options: [
            "Ana is gone, and her orders point at nobody",
            "It's refused, because there are orders that need her",
            "Ana and her three orders are gone",
            "Ana is gone, and her orders get NULL as their customer",
          ],
          answer: 1,
          why: "The rule works from both sides. An order can't point at nobody, so you can't take away who it points at either. The other answers are possible too, but only when you ask for them. That's the next step.",
        },
        {
          kind: "read",
          title: "What should go along",
          body: "Sometimes refusing isn't what you want. When an order is deleted, its lines mean nothing anymore, so they can go too. That's `ON DELETE CASCADE`: whatever points at the row goes with it. `ON DELETE SET NULL` keeps the row and empties the column. Be careful with `CASCADE`: one `DELETE` can take a long trail of rows along, without asking.",
          code: {
            lang: "sql",
            src: "CREATE TABLE photos (\n  id INTEGER PRIMARY KEY,\n  review_id INTEGER NOT NULL\n    REFERENCES reviews (id) ON DELETE CASCADE\n) STRICT",
          },
        },
        {
          kind: "sort",
          title: "When it's gone",
          question:
            "In each case the first thing gets deleted. What should happen to the second?",
          groups: ["Refuse it", "Goes along", "Stays, empty"],
          items: [
            {
              text: "A post, and the likes on it",
              group: 1,
              why: "A like on nothing means nothing, and nobody will look for it",
            },
            {
              text: "A customer, and the invoices they paid",
              group: 0,
              why: "The tax office asks for those years later, and they have to say who paid",
            },
            {
              text: "A shelf, and the books that stood on it",
              group: 2,
              why: "The books are still there. They just don't have a place right now",
            },
            {
              text: "A shopping cart, and the things in it",
              group: 1,
              why: "They only existed as a part of it, and nobody bought anything yet",
            },
            {
              text: "A bank account, and the payments made from it",
              group: 0,
              why: "Money that moved has to be explained. If this could disappear, nobody could",
            },
            {
              text: "Someone who quits, and the work that's still waiting with their name on it",
              group: 2,
              why: "The work still has to be done, by someone who isn't known yet",
            },
          ],
          hint: "Does the second thing still mean something without the first? And would someone miss it?",
        },
        {
          kind: "write",
          title: "The lines of an order",
          prompt:
            "An order gets lines: which book, and how many. Write both columns that point somewhere, `order_id` and `book_id`. Neither is ever empty. When an order is deleted its lines go too, but a book that was sold can't be deleted",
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
            "Two columns with the same start: a whole number, never empty, pointing at another table",
            "Only one of the two gets the extra part. Which of the two things may take the lines along?",
            "ON DELETE CASCADE goes after REFERENCES orders (id). The book has none, so deleting it is refused",
          ],
        },
      ],
    },
    {
      slug: "unique",
      title: "Only once",
      summary: "UNIQUE lets the database refuse a second one",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "Look first, then write",
          body: "Two people want the username `luna`. The app looks if it's free, then writes it down. Between those two steps nothing is written yet. If the other person looks right then, it's free for them too. Checking harder in the app doesn't close that gap. The database sees every new row, so it can: with `UNIQUE` it takes the first `luna` and refuses the second.",
          code: {
            lang: "sql",
            src: "CREATE TABLE coupons (\n  id INTEGER PRIMARY KEY,\n  code TEXT NOT NULL UNIQUE\n) STRICT",
          },
        },
        {
          kind: "quiz",
          title: "It passed every test",
          question:
            "An app without `UNIQUE` checks with a `SELECT` before every `INSERT`. Nobody on the team ever got two of the same name. Then the site gets busy. What happens?",
          options: [
            "Now and then two people get the same name, and nobody sees an error",
            "The second `INSERT` waits until the first one is done, so it stays fine",
            "The database notices two rows that are the same, and merges them",
            "Nothing, as long as the check runs right before the `INSERT`",
          ],
          answer: 0,
          why: "One tester clicks one thing at a time, so the gap never shows. With many people at once, two checks can run before either row is there. Both say it's free. And two rows with the same name aren't an error for a table without a rule.",
        },
        {
          kind: "write",
          title: "One of each name",
          prompt:
            "Write the column `username`: text, never empty, and nobody can have the same one as someone else",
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
            "One column with a type and two rules",
            "UNIQUE alone still takes rows without a name",
            "The rules go after the type, with a space between them. Their order doesn't matter",
          ],
        },
        {
          kind: "read",
          title: "Two columns together",
          body: "Sometimes each column may repeat, and only the pair can't. A customer writes many reviews, and a book gets many, but it's one per customer per book. Then the rule goes on its own line after the columns, with both names in it. `NULL` is a surprise here: two rows without an email don't count as the same, because unknown isn't equal to unknown.",
          code: {
            lang: "sql",
            src: "CREATE TABLE reviews (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER NOT NULL,\n  book_id INTEGER NOT NULL,\n  UNIQUE (customer_id, book_id)\n) STRICT",
          },
        },
        {
          kind: "quiz",
          title: "Small letters",
          question:
            "`username` is `UNIQUE`, and `luna` is taken. Someone signs up as `Luna`. What happens in SQLite and in Postgres?",
          options: [
            "It's refused, because it's the same name",
            "The database changes it to `luna`, and then refuses it",
            "It's accepted, but logging in as `luna` finds both",
            "It's accepted. For them those are two different texts",
          ],
          answer: 3,
          why: "`UNIQUE` compares like `=` does, and there a capital counts. MySQL doesn't mind capitals unless you ask it to, so it would refuse this one. If `Luna` and `luna` should be one person, save every name in small letters before it goes in. MySQL also wants a length for a text that's `UNIQUE`, like `VARCHAR(50)`.",
        },
        {
          kind: "write",
          title: "The wish list",
          prompt:
            "Customers can put books on a wish list. The two columns are there. Add the rule that a customer can't have the same book on it twice",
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
            "Ana may be in there many times, and so may Emma. What may be there only once?",
            "Two rules, one for each column, would refuse Budi or Dracula too",
            "One line: UNIQUE, and both columns in the same brackets",
          ],
        },
      ],
    },
    {
      slug: "between",
      title: "A table in between",
      summary: "When both sides can have many, the pair gets a table",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Three books in one order",
          body: "An order can have many books, and a book can be in many orders. Where do you write that down? Columns like `book_1` and `book_2` are full at the third book. A list like `'1, 2'` in one cell can't be checked. So the pair gets its own table: one row per book in an order. The key is the pair, `PRIMARY KEY (order_id, book_id)`.",
          db: LINES,
          show: ["order_items"],
          folded: ["orders", "books"],
        },
        {
          kind: "quiz",
          title: "It fits in one cell",
          question:
            "A colleague wants `orders.book_ids`, with a text like `'1, 2'`, because it saves a table. What's the first thing that goes wrong?",
          options: [
            "A cell can only hold one number, so the second book is lost",
            "It works, but orders with many books get slow to open",
            "The numbers get sorted, so you lose which book came first",
            "Nothing checks that those books exist, and you can't join on it",
          ],
          answer: 3,
          why: "For the database it's just a text. It can't be a foreign key, and finding book 1 means searching inside every text, where a 1 is also in 12. One value per cell is what makes all the rest work.",
        },
        {
          kind: "write",
          title: "Books and genres",
          prompt:
            "A book can have more than one genre, and a genre has many books. Write the table in between: `book_id` and `genre_id`, each pointing at a row that exists. The pair is the key, so a book can't get the same genre twice",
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
            "Two columns that point at another table, like in the lesson about foreign keys. Then one line for the key",
            "Emma can be in there many times and so can Classic, so neither column can be the key alone",
            "After both columns with their REFERENCES comes PRIMARY KEY, with the two names in the same brackets",
          ],
        },
        {
          kind: "write",
          title: "The best sellers",
          prompt:
            "Give the title of every book that was ever sold, and how many copies. Someone can buy two of the same book in one order, and two different books can have the same title",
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
              when: "a school buys thirty, and there's another book called Emma",
              add: "INSERT INTO books VALUES (7, 'Emma', 'McCall Smith', 11, 4); INSERT INTO order_items VALUES (6, 3, 30, 9), (6, 7, 5, 11)",
              expected:
                "title | copies\nEmma | 2\nDracula | 2\nPersuasion | 30\nMoby Dick | 2\nFrankenstein | 3\nWalden | 1\nEmma | 5",
            },
          ],
          hints: [
            "One pile per book. What do you want to know about the pile?",
            "Counting the rows misses the order with two of them",
            "SUM of the quantity, and GROUP BY the id and the title",
          ],
        },
        {
          kind: "write",
          title: "Who read Dracula",
          prompt:
            "The writer of a new Dracula visits the shop. Give the name of every customer who ever bought Dracula, book 2, each of them once. Two customers can have the same name, and then both should be there",
          lang: "sql",
          db: LINES,
          show: ["order_items", "orders"],
          folded: ["customers"],
          solution:
            "SELECT customers.name\nFROM customers\nJOIN orders ON orders.customer_id = customers.id\nJOIN order_items ON order_items.order_id = orders.id\nWHERE order_items.book_id = 2\nGROUP BY customers.id, customers.name",
          expected: "name\nAna\nCitra",
          cases: [
            {
              when: "a second Ana buys it, and Citra does twice",
              add: "INSERT INTO customers VALUES (6, 'Ana', 'Solo'); INSERT INTO orders VALUES (8, 6, '2026-03-10', 12, NULL), (9, 3, '2026-03-11', 12, NULL); INSERT INTO order_items VALUES (8, 2, 1, 12), (9, 2, 1, 12)",
              expected: "name\nAna\nCitra\nAna",
            },
          ],
          hints: [
            "Follow the numbers with your finger: from a customer to their orders, and from an order to its lines",
            "That's two joins. After them, someone who bought it twice is there twice",
            "One row per customer: GROUP BY the id and the name. DISTINCT on the name alone would lose the second Ana",
          ],
        },
      ],
    },
    {
      slug: "copy",
      title: "Copy it on purpose",
      summary: "The price now and the price then are two facts",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Last month's price",
          body: "Emma costs 8 today. In March someone paid 6 for it. `order_items` has a `price` too, but that isn't saying it twice. The price in `books` is what it costs now, and the one in the line is what was paid then. If a receipt used `books`, every old receipt would change with it. `*` means times, so a line costs `quantity * price`.",
          db: `${LINES}; UPDATE order_items SET price = 6 WHERE book_id = 1`,
          show: ["order_items"],
          folded: ["books"],
        },
        {
          kind: "write",
          title: "What they paid",
          prompt:
            "Give every `order_id`, and what that order cost in all when it was made. A line can have more than one copy",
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
              when: "every book gets more expensive, and a new order comes in",
              add: "UPDATE books SET price = price + 5; INSERT INTO orders VALUES (8, 4, '2026-03-10', 24, NULL); INSERT INTO order_items VALUES (8, 2, 2, 12)",
              expected:
                "order_id | paid\n1 | 18\n2 | 6\n3 | 24\n4 | 15\n5 | 27\n6 | 7\n7 | 12\n8 | 24",
            },
          ],
          hints: [
            "Everything you need is in one table. Which of the two prices is what they paid?",
            "Work out one line first: how many times what. Then add up the lines of an order",
            "SUM can hold a sum of its own: quantity * price. Then GROUP BY the order",
          ],
        },
        {
          kind: "sort",
          title: "Copy or look up",
          question:
            "Each of these is needed on an old invoice. Should the invoice have its own copy, or look it up when someone opens it?",
          groups: ["Own copy", "Look it up"],
          items: [
            {
              text: "The address it was billed to",
              group: 0,
              why: "They may move next year, and the paper still has to say where they lived",
            },
            {
              text: "The phone number to call with questions about it",
              group: 1,
              why: "An old number helps nobody. You want the one that works today",
            },
            {
              text: "The tax rate",
              group: 0,
              why: "Next year's rate has nothing to do with what was paid this year",
            },
            {
              text: "The shop's logo at the top of the page on the screen",
              group: 1,
              why: "It's only how the page looks. The newest one is fine, also for old ones",
            },
            {
              text: "The discount someone got at the counter",
              group: 0,
              why: "It was given once, for this sale. It isn't written down anywhere else",
            },
          ],
          hint: "When this changes tomorrow, should the old invoice change along?",
        },
        {
          kind: "read",
          title: "A copy to be quick",
          body: "There's another reason to copy: speed. Adding up how often each book was sold is slow with millions of lines. So someone adds `books.sold` and raises it with every sale. Now it's the same fact twice, and one forgotten `UPDATE` makes them disagree. So start with every fact in one place, and only add a copy when you measured that you need it.",
          db: COUNTED,
          show: ["books"],
        },
        {
          kind: "write",
          title: "Find the ones that drifted",
          prompt:
            "Check that copy. Give the title of every book where `sold` isn't the number of copies in the order lines, with `sold` and the real number next to it. Only look at books that were sold at least once",
          lang: "sql",
          db: COUNTED,
          show: ["books", "order_items"],
          solution:
            "SELECT books.title, books.sold, SUM(order_items.quantity) AS really\nFROM books\nJOIN order_items ON order_items.book_id = books.id\nGROUP BY books.id, books.title, books.sold\nHAVING books.sold <> SUM(order_items.quantity)",
          expected:
            "title | sold | really\nDracula | 1 | 2\nFrankenstein | 2 | 3",
          cases: [
            {
              when: "another book is off",
              add: "UPDATE books SET sold = 3 WHERE id = 1; UPDATE books SET sold = 7 WHERE id = 6",
              expected:
                "title | sold | really\nEmma | 3 | 2\nDracula | 1 | 2\nFrankenstein | 2 | 3\nWalden | 7 | 1",
            },
          ],
          hints: [
            "First get the real number for each book, next to the one in the table",
            "Comparing with a sum can only happen after the piles are made",
            "GROUP BY the id, the title and sold. HAVING compares sold with the SUM, using <>",
          ],
        },
        {
          kind: "essay",
          title: "Always split everything",
          question:
            "A colleague read that every fact should be in one place. They want to delete `order_items.price`, because the price is already in `books`. Explain what would go wrong, and why the two prices aren't the same fact. When would a second copy of the same fact be fine, and what does it cost?",
          points: [
            "Without it, old orders and receipts change when a book gets another price (you can't know anymore what was paid)",
            "They're two facts: the price now, and the price at the moment of the sale",
            "A real copy of the same fact can be fine for speed, when you measured that it's needed, and the cost is that both have to be kept the same or they drift apart",
          ],
          sample:
            "If we delete it, every old order takes today's price. Emma was 6 in March and is 8 now, so a receipt from March would suddenly say 8, and we'd never know what they really paid. The two columns look alike but say different things: one is what the book costs now, the other what was paid then. A real copy, like a counter with how many were sold, can be fine when adding it up is too slow and we measured that. But then every sale has to change two places, and when someone forgets one, they disagree and we need a check for it.",
        },
      ],
    },
    {
      slug: "left-join",
      title: "Keep the ones without",
      summary: "LEFT JOIN keeps rows that have no match",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Nobody gets left out",
          body: "A `JOIN` drops everyone without a match, like Dewi and Eko, who never ordered. `LEFT JOIN` keeps every row of the first table, the one on the left. When there's nothing to put next to it, the other columns are `NULL`. So here it does matter which table you name first.",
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
          title: "Never ordered",
          prompt:
            "Everyone who never ordered anything gets a voucher. Give their names",
          lang: "sql",
          db: SHOP,
          show: ["customers", "orders"],
          solution:
            "SELECT customers.name\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nWHERE orders.id IS NULL",
          expected: "name\nDewi\nEko",
          cases: [
            {
              when: "Dewi orders something and Fitri signs up",
              add: "INSERT INTO orders VALUES (8, 4, '2026-03-10', 9, NULL); INSERT INTO customers VALUES (6, 'Fitri', 'Medan')",
              expected: "name\nEko\nFitri",
            },
          ],
          hints: [
            "Look at the rows of the reading step. How can you tell who never ordered?",
            "Something is missing in their row. How do you ask for that?",
            "After the LEFT JOIN: WHERE, a column of orders that's normally never empty, IS NULL",
          ],
        },
        {
          kind: "write",
          title: "Zero counts too",
          prompt:
            "Give every customer with how many orders they made. The ones who never ordered should be there with a 0",
          lang: "sql",
          db: SHOP,
          show: ["customers", "orders"],
          solution:
            "SELECT customers.name, COUNT(orders.id) AS orders\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.id, customers.name",
          expected:
            "name | orders\nAna | 3\nBudi | 2\nCitra | 2\nDewi | 0\nEko | 0",
          cases: [
            {
              when: "a second Eko signs up",
              add: "INSERT INTO customers VALUES (6, 'Eko', 'Medan')",
              expected:
                "name | orders\nAna | 3\nBudi | 2\nCitra | 2\nDewi | 0\nEko | 0\nEko | 0",
            },
          ],
          hints: [
            "Keep everyone first, then make a pile for each customer",
            "Dewi has a 1? Her pile does have one row, but there's no order in it",
            "COUNT(*) counts rows. COUNT with a column of orders in it skips the empty ones",
          ],
        },
        {
          kind: "quiz",
          title: "Who's missing",
          question:
            "Someone wants all customers, with their orders from 5 March on if they have any. Who's missing from this answer?",
          db: SHOP,
          folded: ["customers", "orders"],
          code: {
            lang: "sql",
            src: "SELECT customers.name, orders.day\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id\nWHERE orders.day >= '2026-03-05'",
            run: true,
          },
          options: [
            "Nobody, because a `LEFT JOIN` keeps every customer",
            "Dewi and Eko, because their day is `NULL`",
            "Only Eko, because he has no city",
            "The customers whose first order was before 5 March",
          ],
          answer: 1,
          why: "The join did keep them. Then `WHERE` asked if `NULL` is on or after 5 March, and unknown isn't true, so they were thrown out after all. Comparing a column of the second table in `WHERE` turns a `LEFT JOIN` back into a plain one.",
        },
        {
          kind: "write",
          title: "Since the fifth",
          prompt:
            "Do it right: every customer, with how many orders they made on 5 March or later, and a 0 for the ones without. A condition that decides what counts as a match goes in `ON`, with AND",
          lang: "sql",
          db: SHOP,
          show: ["customers", "orders"],
          solution:
            "SELECT customers.name, COUNT(orders.id) AS orders\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id\n  AND orders.day >= '2026-03-05'\nGROUP BY customers.id, customers.name",
          expected:
            "name | orders\nAna | 1\nBudi | 2\nCitra | 1\nDewi | 0\nEko | 0",
          cases: [
            {
              when: "Ana's last order is an old one",
              add: "UPDATE orders SET day = '2026-03-01' WHERE id = 6; UPDATE orders SET day = '2026-03-05' WHERE id = 2",
              expected:
                "name | orders\nAna | 0\nBudi | 2\nCitra | 2\nDewi | 0\nEko | 0",
            },
          ],
          hints: [
            "Everyone has to survive, so nothing about orders can be in WHERE",
            "An order from before the fifth simply isn't a match. Say that where matches are decided",
            "ON gets both: the numbers are the same AND the day is on or after '2026-03-05'",
          ],
        },
      ],
    },
    {
      slug: "index",
      title: "Find it faster",
      summary: "An index is a sorted copy, and it isn't free",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "The drawer with cards",
          body: "To find one customer's orders, the database reads every order there is. With ten million that's slow. An index is a sorted copy of a column, and every entry knows where its row is. So the database can jump to the right place, like in a dictionary. You make it once, and queries use it by themselves. A primary key and `UNIQUE` have one already.",
          figure: "drawer",
          code: {
            lang: "sql",
            src: "CREATE INDEX books_author ON books (author)",
          },
        },
        {
          kind: "write",
          title: "The page of a customer",
          prompt:
            'The page "My orders" runs the query below, and with many orders it\'s slow. Make an index that helps it. Its name is up to you',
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
            "The index should be sorted by what the query looks for",
            "It's not about the columns you see in the answer, but about the one in WHERE",
            "CREATE INDEX, a name, ON orders, and customer_id in brackets",
          ],
        },
        {
          kind: "quiz",
          title: "Then index everything",
          question:
            "It worked so well that a colleague wants an index on every column of `orders`. What does that cost?",
          options: [
            "Nothing, an index that isn't used just sits there",
            "Only space on the disk, and that's cheap",
            "Every new order has to be written into every index too",
            "Every query gets slower, because the database reads all the indexes first",
          ],
          answer: 2,
          why: "An index has to stay sorted and right, so every `INSERT` and `DELETE` changes all of them, and an `UPDATE` at least the ones with that column in it. They take space as well. Make one for a query you have, not for one you might get.",
        },
        {
          kind: "sort",
          title: "Worth a drawer",
          question: "Would you make an index for this?",
          groups: ["Worth it", "Leave it"],
          items: [
            {
              text: "Every page of a shop with a million books looks one up by its web address",
              group: 0,
              why: "It happens all day, and each time it's one row out of a million",
            },
            {
              text: "A table with the 7 days of the week, looked up by name",
              group: 1,
              why: "Reading seven rows takes no time at all, so there's nothing to win",
            },
            {
              text: "Looking up an order by its id",
              group: 1,
              why: "That's the primary key, and it already has a sorted copy",
            },
            {
              text: "Every order page fetches its lines by order_id, from millions of lines",
              group: 0,
              why: "A foreign key gets nothing by itself in SQLite and Postgres, and this is looked up all the time",
            },
            {
              text: "A log that gets 5,000 new rows a second and is read once a year",
              group: 1,
              why: "Every new row would pay for it, and one slow evening a year is fine",
            },
            {
              text: "Finding customers by email at every login, in a table of 300,000",
              group: 0,
              why: "It picks one row out of many, thousands of times a day. A UNIQUE rule on it would do it too",
            },
          ],
          hint: "How many rows would it skip, how often, and who pays for keeping it up to date?",
        },
        {
          kind: "write",
          title: "Which one helps",
          prompt:
            "The warehouse has a screen with the big orders of one day. The query is below. The shop has 10,000 orders from a whole year, and their totals go from 5 to 44. Make an index on the one column that helps the most",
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
            "Both columns are in WHERE. How many of the 10,000 orders are left after each condition?",
            "A year has 365 days. And how many orders would be over 20?",
            "CREATE INDEX on orders, with the day in brackets",
          ],
        },
      ],
    },
    {
      slug: "transaction",
      title: "All or nothing",
      summary: "A transaction can't stop halfway",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Between two steps",
          body: "Ana gives Budi 20 of the credit on her shop card. That's two changes: hers goes down, his goes up. If the power fails in between, 20 is gone. Put both in a transaction: `BEGIN` starts it, and `COMMIT` makes everything final at once. If it stops before that, none of it happened. `ROLLBACK` takes it all back yourself. The code moves books.",
          figure: "halfway",
          code: {
            lang: "sql",
            src: "BEGIN;\nUPDATE shop SET stock = stock - 3\nWHERE book_id = 7;\nUPDATE warehouse SET stock = stock + 3\nWHERE book_id = 7;\nCOMMIT;",
          },
        },
        {
          kind: "write",
          title: "Ana gives 20",
          prompt:
            "Move 20 of Ana's credit (card 1) to Budi (card 2), so that it can never stop halfway. Use whatever is on the cards at that moment",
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
              when: "there's other credit on the cards",
              add: "UPDATE cards SET credit = 100",
              expected:
                "id | name | credit\n1 | Ana | 80\n2 | Budi | 120\n3 | Citra | 100",
            },
          ],
          together: true,
          hints: [
            "Four lines: a start, two changes and an end",
            "Take it off one card and add it to the other, using what's there now",
            "BEGIN, an UPDATE with credit - 20 for card 1, one with credit + 20 for card 2, COMMIT. Each ends with a semicolon",
          ],
        },
        {
          kind: "quiz",
          title: "The rule says no",
          question:
            "A card can't go below 0. Budi has 10 and wants to give 20 to Citra. Her card is raised first, then taking it off his is refused. The transaction is still open. What should the app do?",
          code: {
            lang: "sql",
            src: "BEGIN;\nUPDATE cards SET credit = credit + 20\nWHERE id = 3;\n-- done\nUPDATE cards SET credit = credit - 20\nWHERE id = 2;\n-- refused: CHECK (credit >= 0)",
          },
          options: [
            "`COMMIT`, the refused part undoes the other one by itself",
            "`ROLLBACK`, which takes back everything since `BEGIN`",
            "Nothing. A refused statement always ends the transaction",
            "Run the second `UPDATE` again until it works",
          ],
          answer: 1,
          why: "In SQLite and MySQL a `COMMIT` here would save the first half, and Citra gets 20 out of nowhere. Postgres turns that `COMMIT` into a rollback. Don't count on it: when something fails, send `ROLLBACK`.",
        },
        {
          kind: "sort",
          title: "Will it save you",
          question: "Something goes wrong. Does a transaction help here?",
          groups: ["It helps", "Get a backup"],
          items: [
            {
              text: "The server crashes after the first of three changes",
              group: 0,
              why: "Nothing was final yet, so after the restart it's as if none of the three happened",
            },
            {
              text: "Yesterday someone set every price to 9 and committed it",
              group: 1,
              why: "It was made final. After that there's no way back inside the database",
            },
            {
              text: "The disk of the server breaks",
              group: 1,
              why: "Everything that was on it is gone, also what was saved perfectly",
            },
            {
              text: "The third step finds out that the book is sold out",
              group: 0,
              why: "It's still open at that moment, so the first two steps can be taken back",
            },
            {
              text: "Someone deletes a table that turns out to be needed next month",
              group: 1,
              why: "By then it has long been final. Only a copy from before that day still has it",
            },
          ],
          hint: "Was it already final when someone noticed?",
        },
        {
          kind: "write",
          title: "Sell a book",
          prompt:
            "Citra, customer 3, buys one Emma, book 1, for 8, on 2026-03-10. The app already has a number for it: order 8. Save the order with its line, and take one copy off the stock. Either all three happen or none",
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
              when: "there are other copies in stock",
              add: "UPDATE books SET stock = 12 WHERE id = 1",
              expected:
                "what | result\nOrder 8 | 3, 2026-03-10, 8\nIts lines | 1, 1, 8\nCopies of Emma left, and its price | 11, 8\nCopies of all other books, and their prices | 10, 55\nLines of all other orders | 9",
            },
          ],
          together: true,
          hints: [
            "Three tables change: the orders, the lines and the books",
            "The line points at the order, so the order has to be there first",
            "Between BEGIN and COMMIT: INSERT the order, INSERT the line, UPDATE the stock to stock - 1",
          ],
        },
      ],
    },
    {
      slug: "placeholder",
      title: "Never glue text in",
      summary: "A placeholder keeps what people type out of the query",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "What someone types",
          body: "A shop has a search box. The app glues what you type into a query, between two quotes. That works for `Emma`. But then someone types a quote of their own. The database can't see where the app's text ends and the visitor's begins, so the rest is read as SQL. This is SQL injection, and it still empties whole databases.",
          code: {
            lang: "text",
            src: "what the app does\n  \"SELECT title FROM books WHERE title = '\" + typed + \"'\"\n\nsomeone types\n  x' OR 'a' = 'a\n\nwhat the database gets\n  SELECT title FROM books WHERE title = 'x' OR 'a' = 'a'",
          },
        },
        {
          kind: "quiz",
          title: "Somebody else's address",
          question:
            "You type your name, and a page shows the city you gave. Someone types the text from the last step instead of a name, and the app glues it in. What do they see?",
          db: SHOP,
          folded: ["customers"],
          code: {
            lang: "sql",
            src: "SELECT name, city\nFROM customers\nWHERE name = 'x' OR 'a' = 'a'",
          },
          options: [
            "Nothing, because there's no customer called x",
            "An error, because they typed a quote too many",
            "Only the first customer in the table",
            "The name and the city of every customer",
          ],
          answer: 3,
          why: "`'a' = 'a'` is true for every row, so every row comes back. They left their last quote open on purpose, and the app's own quote closes it. So there's not even an error.",
        },
        {
          kind: "write",
          title: "Leave a gap",
          prompt:
            "Write the query for the search box so that nothing anyone types can become SQL. Give the title and the price of the book with exactly the title that was typed. Put a `?` where the value goes. It isn't glued in: the database gets it on its own, next to the query",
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
            "Write the query as if you know the title, then take the title out",
            "Quotes around the ? make it a text with a question mark in it, and no book is called that",
            "WHERE title = ? and nothing around it",
          ],
        },
        {
          kind: "quiz",
          title: "Clean it first",
          question:
            "A colleague wants to keep gluing, but take out every quote and the word `OR` first. What do you say?",
          options: [
            "Good, without quotes nobody can get out of the text",
            "It's a start, but it also has to take out `AND`, `DROP` and `--`",
            "It breaks names like O'Neill, and one trick you missed is enough",
            "That's fine as long as only people who are logged in can use it",
          ],
          answer: 2,
          why: "A list of forbidden words is always one word short, and a number like `customer_id = 1 OR 1 = 1` needs no quotes at all. With a placeholder there's nothing to clean, because the value is never read as SQL. Some databases write it another way, like `$1` in Postgres.",
        },
        {
          kind: "write",
          title: "Two gaps",
          prompt:
            "A search form asks for a writer and the most someone wants to pay. Give the title and the price of the books that fit, the cheapest first. The first `?` is the writer, the second one the amount",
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
              when: "someone wants to pay up to 20, and there's a cheap one that's sold out",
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
            "Two conditions that both have to be true, each with a gap",
            "The gaps are filled from left to right, so the writer has to come first",
            "WHERE author = ? AND price <= ?, and then ORDER BY",
          ],
        },
        {
          kind: "quiz",
          title: "Sort by what they pick",
          question:
            "Visitors can choose the column to sort by, `title` or `price`. The app sends their choice as the value of this `?`. What happens?",
          code: {
            lang: "sql",
            src: "SELECT title, price\nFROM books\nORDER BY ?",
          },
          options: [
            "It isn't sorted. The value is a text, and never the name of a column",
            "It works, that's what a `?` is for",
            "It's an injection, because the visitor decides what's in the query",
            "It's only sorted when they pick `title`",
          ],
          answer: 0,
          why: "A placeholder holds a value, so this sorts every row by the same text. Table and column names can't be sent like that. Let the app have a short list of its own, `title` and `price`, and put in only a name from that list.",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The ticket sale",
      summary: "Tables for a theater that never sells a seat twice",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Opening night",
          body: "A small theater sells its tickets on paper, and last month two families had the same seats. They want a website before the new season, and you make its database. There are shows, and there are visitors with credit on their account to pay with. What's missing is the tickets. On opening night hundreds of people will buy at the same moment.",
        },
        {
          kind: "write",
          title: "The table of tickets",
          prompt:
            "Every ticket is for one show, one seat and one visitor. Write the columns `show_id`, `seat` (a text like A1) and `visitor_id`, and the rule that a seat can be sold only once for a show. Nothing can be left out, and the show and the visitor have to exist",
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
            "Three columns with their types and rules, and one line for the rule about seats",
            "A seat number comes back for every show, so what's really there only once?",
            "Two columns with REFERENCES, all three with NOT NULL, then UNIQUE with show_id and seat in the same brackets",
          ],
        },
        {
          kind: "write",
          title: "Press the button",
          prompt:
            "Citra, visitor 3, buys seat B2 for show 1. It costs 30, and she pays with her credit. Save the ticket and take the money, in a way that never does only one of the two. Let the database pick the `id`",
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
              when: "she has more credit, and other tickets were sold before hers",
              add: "UPDATE visitors SET credit = 200 WHERE id = 3; INSERT INTO tickets VALUES (4, 3, 'C1', 1)",
              expected:
                "what | result\nWho has B2 in show 1 | 3\nTickets sold | 5\nEveryone's credit | Ana, 60; Budi, 25; Citra, 170",
            },
          ],
          together: true,
          hints: [
            "Two changes in two tables, and something around them",
            "Take the 30 off whatever she has now",
            "BEGIN, INSERT the ticket, UPDATE her credit with credit - 30, COMMIT",
          ],
        },
        {
          kind: "write",
          title: "How full is it",
          prompt:
            "The theater wants a list of every show with its `id`, its `title` and how many tickets are sold. A show without tickets has to be there with a 0",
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
            "Two shows are called Hamlet, and they're different evenings",
            "Which join keeps a show that nobody bought a ticket for?",
            "LEFT JOIN, GROUP BY the id and the title, and COUNT a column of tickets instead of *",
          ],
        },
        {
          kind: "write",
          title: "My tickets",
          prompt:
            'The page "My tickets" runs the query below for whoever is logged in, and it gets slower every week. The index that came with your rule about seats doesn\'t help here. Make the one that does',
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
            "What does this query look for? It isn't a show and it isn't a seat",
            "The index should be sorted by the column in WHERE",
            "CREATE INDEX, a name, ON tickets, and visitor_id in brackets",
          ],
        },
        {
          kind: "write",
          title: "Find my name",
          prompt:
            "At the door someone types a name, and sees the seats for that name tonight, in show 1. Write the query, with a `?` for the name. Give only the `seat`",
          lang: "sql",
          db: TICKETS,
          show: ["tickets", "visitors"],
          values: ["Budi"],
          solution:
            "SELECT tickets.seat\nFROM tickets\nJOIN visitors ON visitors.id = tickets.visitor_id\nWHERE visitors.name = ? AND tickets.show_id = 1",
          expected: "seat\nA2",
          cases: [
            {
              when: "there's a second Budi with a ticket",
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
            "The name and the seat are in two tables",
            "Two conditions: this name, and this show. The name isn't known yet",
            "Join on the number of the visitor, then WHERE the name = ? AND the show is 1",
          ],
        },
        {
          kind: "essay",
          title: "We check it already",
          question:
            "The person who builds the website says: \"You don't need that `UNIQUE`. My code looks if the seat is free before it sells it.\" Explain what can still go wrong on opening night, why the database can stop it and the website can't, and what the website should do when the database refuses.",
          points: [
            "Two people can look at the same moment, before either ticket is saved, and both see that the seat is free",
            "The database sees every row that comes in and checks the rule at the moment it's written, from whatever server or program it comes",
            "When it's refused, take everything back (rollback, no money taken) and tell the visitor that the seat is gone so they can pick another one",
          ],
          sample:
            "Your check and the sale are two steps. On opening night two people can check seat A1 in the same second, before either ticket is saved. Both see that it's free, and both buy it. Your code can't see the other one, especially when the site runs on more than one server. The database gets both rows, and with UNIQUE it takes the first and refuses the second, whoever sent it. When that happens, roll back so no credit is taken, and tell the visitor that someone was just before them and they can pick another seat. Keep your check, because it's nicer to see a seat is gone before you click. It just can't be the only one.",
        },
      ],
    },
  ],
})
