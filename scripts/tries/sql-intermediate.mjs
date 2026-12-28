// Other answers to the steps of SQL Intermediate, see sql.mjs.
const SALES =
  "FROM sales JOIN customers ON customers.id = customer_id JOIN books ON books.id = book_id"
const ITEMS = "FROM order_items JOIN books ON books.id = book_id"
const LEFT =
  "FROM customers LEFT JOIN orders ON orders.customer_id = customers.id"

export default {
  "sql/once step 2": {
    right: [
      "SELECT city FROM sales WHERE customer = 'Ana' GROUP BY city",
      "SELECT DISTINCT city AS home FROM sales WHERE customer = 'Ana' ORDER BY city",
    ],
    wrong: [
      "SELECT city FROM sales WHERE customer = 'Ana'",
      "SELECT DISTINCT city FROM sales",
      "SELECT DISTINCT customer, city FROM sales WHERE customer = 'Ana'",
      "SELECT city FROM sales WHERE customer = 'Ana' LIMIT 1",
    ],
  },
  "sql/once step 6": {
    right: [
      `SELECT day, name, title ${SALES}`,
      "SELECT s.day, c.name, b.title FROM books b JOIN sales s ON s.book_id = b.id JOIN customers c ON s.customer_id = c.id",
    ],
    wrong: [
      "SELECT day, customer_id, book_id FROM sales",
      "SELECT day, name, title FROM sales JOIN customers ON customers.id = sales.id JOIN books ON books.id = sales.id",
      "SELECT day, name, title FROM sales JOIN customers JOIN books ON books.id = book_id",
      "SELECT day, name, title FROM sales JOIN customers, books ON customers.id = customer_id AND books.id = book_id",
    ],
  },
  "sql/make-table step 2": {
    right: [
      "id INTEGER PRIMARY KEY, reader TEXT NOT NULL, stars INTEGER NOT NULL, note TEXT",
      "id INTEGER NOT NULL PRIMARY KEY,\nreader TEXT NOT NULL,\nnote TEXT,\nstars INT NOT NULL",
      "id INTEGER, reader TEXT NOT NULL, stars INTEGER NOT NULL, note TEXT, PRIMARY KEY (id)",
    ],
    wrong: [
      "id INTEGER PRIMARY KEY, reader TEXT, stars INTEGER, note TEXT",
      "id INTEGER PRIMARY KEY, reader TEXT NOT NULL, stars INTEGER NOT NULL, note TEXT NOT NULL",
      "id INTEGER PRIMARY KEY, reader TEXT NOT NULL, stars TEXT NOT NULL, note TEXT",
      "id INTEGER PRIMARY KEY, reader TEXT NOT NULL, stars REAL NOT NULL, note TEXT",
      "id INTEGER NOT NULL, reader TEXT NOT NULL, stars INTEGER NOT NULL, note TEXT",
      "id, reader, stars, note",
      "id INTEGER PRIMARY KEY, reader TEXT NOT NULL, stars INTEGER NOT NULL, note TEXT,",
    ],
  },
  "sql/make-table step 4": {
    right: [
      "INSERT INTO reviews (stars, reader) VALUES (4, 'Citra');",
      "INSERT INTO reviews (reader, stars, note) VALUES ('Citra', 4, NULL)",
    ],
    wrong: [
      "INSERT INTO reviews VALUES (3, 'Citra', 4, NULL)",
      "INSERT INTO reviews VALUES ('Citra', 4)",
      "INSERT INTO reviews (reader, stars) VALUES (4, 'Citra')",
      "INSERT INTO reviews (reader, stars, note) VALUES ('Citra', 4, '')",
      'INSERT INTO reviews (reader, stars) VALUES ("Citra", 4)',
      "INSERT reviews (reader, stars) VALUES ('Citra', 4)",
    ],
  },
  "sql/make-table step 6": {
    right: [
      "stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5)",
      "stars INTEGER CHECK (stars > 0 AND stars < 6) NOT NULL",
      "stars INTEGER NOT NULL CHECK (stars IN (1, 2, 3, 4, 5))",
      "stars INTEGER NOT NULL, CHECK (stars >= 1 AND stars <= 5)",
    ],
    wrong: [
      "stars INTEGER CHECK (stars >= 1 AND stars <= 5)",
      "stars INTEGER NOT NULL CHECK (stars <= 5)",
      "stars REAL NOT NULL CHECK (stars >= 1 AND stars <= 5)",
      "stars INTEGER NOT NULL CHECK (stars IN (1, 5))",
      "stars INTEGER NOT NULL CHECK (stars > 0 AND stars < 10)",
      "stars INTEGER NOT NULL CHECK (stars >= 1 OR stars <= 5)",
      "stars INTEGER NOT NULL CHECK (stars > 1 AND stars < 5)",
      "stars INTEGER NOT NULL",
    ],
  },
  "sql/foreign-key step 2": {
    right: [
      "customer_id INTEGER REFERENCES customers (id) NOT NULL",
      "customer_id INTEGER NOT NULL REFERENCES customers",
      "customer_id INTEGER NOT NULL, FOREIGN KEY (customer_id) REFERENCES customers (id)",
    ],
    wrong: [
      "customer_id INTEGER NOT NULL",
      "customer_id INTEGER REFERENCES customers (id)",
      "customer_id INTEGER NOT NULL REFERENCES customers (id),",
      "customer_id INTEGER NOT NULL UNIQUE REFERENCES customers (id)",
      "customer_id INTEGER NOT NULL REFERENCES customers (name)",
      "customer_id INTEGER NOT NULL REFERENCES customer (id)",
      "customer_id TEXT NOT NULL REFERENCES customers (id)",
    ],
  },
  "sql/foreign-key step 6": {
    right: [
      "book_id INTEGER NOT NULL REFERENCES books (id), order_id INTEGER NOT NULL REFERENCES orders (id) ON DELETE CASCADE",
      "order_id INTEGER NOT NULL, book_id INTEGER NOT NULL, FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE, FOREIGN KEY (book_id) REFERENCES books (id) ON DELETE RESTRICT",
    ],
    wrong: [
      "order_id INTEGER NOT NULL REFERENCES orders (id), book_id INTEGER NOT NULL REFERENCES books (id)",
      "order_id INTEGER NOT NULL REFERENCES orders (id) ON DELETE CASCADE, book_id INTEGER NOT NULL REFERENCES books (id) ON DELETE CASCADE",
      "order_id INTEGER NOT NULL REFERENCES orders (id), book_id INTEGER NOT NULL REFERENCES books (id) ON DELETE CASCADE",
      "order_id INTEGER REFERENCES orders (id) ON DELETE CASCADE, book_id INTEGER NOT NULL REFERENCES books (id)",
      "order_id INTEGER NOT NULL REFERENCES orders (id) ON DELETE CASCADE, book_id INTEGER REFERENCES books (id)",
    ],
  },
  "sql/unique step 3": {
    right: [
      "username TEXT UNIQUE NOT NULL",
      "username TEXT NOT NULL, UNIQUE (username)",
    ],
    wrong: [
      "username TEXT UNIQUE",
      "username TEXT NOT NULL",
      "username TEXT NOT NULL PRIMARY KEY",
      "username UNIQUE NOT NULL",
    ],
  },
  "sql/unique step 6": {
    right: [
      "UNIQUE (book_id, customer_id)",
      "CONSTRAINT one_wish UNIQUE (customer_id, book_id)",
    ],
    wrong: [
      "UNIQUE (customer_id), UNIQUE (book_id)",
      "UNIQUE (customer_id)",
      "UNIQUE (id, customer_id, book_id)",
      "UNIQUE customer_id, book_id",
    ],
  },
  "sql/between step 3": {
    right: [
      "genre_id INTEGER NOT NULL REFERENCES genres (id), book_id INTEGER NOT NULL REFERENCES books (id), PRIMARY KEY (genre_id, book_id)",
      "book_id INTEGER NOT NULL, genre_id INTEGER NOT NULL, PRIMARY KEY (book_id, genre_id), FOREIGN KEY (book_id) REFERENCES books (id), FOREIGN KEY (genre_id) REFERENCES genres (id)",
      "id INTEGER PRIMARY KEY, book_id INTEGER NOT NULL REFERENCES books (id), genre_id INTEGER NOT NULL REFERENCES genres (id), UNIQUE (book_id, genre_id)",
    ],
    wrong: [
      "book_id INTEGER PRIMARY KEY REFERENCES books (id), genre_id INTEGER NOT NULL REFERENCES genres (id)",
      "book_id INTEGER PRIMARY KEY REFERENCES books (id), genre_id INTEGER PRIMARY KEY REFERENCES genres (id)",
      "book_id INTEGER NOT NULL REFERENCES books (id), genre_id INTEGER NOT NULL REFERENCES genres (id)",
      "book_id INTEGER NOT NULL, genre_id INTEGER NOT NULL, PRIMARY KEY (book_id, genre_id)",
      "book_id INTEGER NOT NULL REFERENCES books (id), genre_id INTEGER NOT NULL REFERENCES genres (id), UNIQUE (book_id), UNIQUE (genre_id)",
    ],
  },
  "sql/between step 4": {
    right: [
      `SELECT title, SUM(quantity) ${ITEMS} GROUP BY book_id, title`,
      `SELECT title, SUM(quantity) AS n ${ITEMS} GROUP BY books.id ORDER BY n DESC`,
    ],
    wrong: [
      `SELECT title, SUM(quantity) ${ITEMS} GROUP BY title`,
      `SELECT title, COUNT(*) ${ITEMS} GROUP BY books.id`,
      `SELECT title, quantity ${ITEMS}`,
      `SELECT title, SUM(quantity) ${ITEMS}`,
      "SELECT title, SUM(quantity) FROM books LEFT JOIN order_items ON books.id = book_id GROUP BY books.id, title",
    ],
  },
  "sql/between step 5": {
    right: [
      "SELECT name FROM customers WHERE id IN (SELECT customer_id FROM orders JOIN order_items ON order_id = orders.id WHERE book_id = 2)",
      "SELECT c.name FROM order_items i JOIN orders o ON o.id = i.order_id JOIN customers c ON c.id = o.customer_id WHERE i.book_id = 2 GROUP BY c.id",
    ],
    wrong: [
      "SELECT name FROM customers JOIN orders ON customer_id = customers.id JOIN order_items ON order_id = orders.id WHERE book_id = 2",
      "SELECT DISTINCT name FROM customers JOIN orders ON customer_id = customers.id JOIN order_items ON order_id = orders.id WHERE book_id = 2",
      "SELECT name FROM customers JOIN order_items ON order_id = customers.id WHERE book_id = 2 GROUP BY customers.id, name",
      "SELECT name FROM customers JOIN orders ON customer_id = customers.id GROUP BY customers.id, name",
    ],
  },
  "sql/copy step 2": {
    right: [
      "SELECT order_id, SUM(price * quantity) FROM order_items GROUP BY order_id ORDER BY order_id",
      "SELECT orders.id, SUM(quantity * price) FROM orders JOIN order_items ON order_id = orders.id GROUP BY orders.id",
    ],
    wrong: [
      "SELECT order_id, SUM(price) FROM order_items GROUP BY order_id",
      "SELECT order_id, SUM(quantity * books.price) FROM order_items JOIN books ON books.id = book_id GROUP BY order_id",
      "SELECT id, total FROM orders",
      "SELECT order_id, quantity * price FROM order_items",
      "SELECT order_id, SUM(quantity) * SUM(price) FROM order_items GROUP BY order_id",
    ],
  },
  "sql/copy step 5": {
    right: [
      "SELECT title, sold, SUM(quantity) FROM books JOIN order_items ON book_id = books.id GROUP BY books.id HAVING SUM(quantity) <> sold",
      "WITH real AS (SELECT book_id, SUM(quantity) AS n FROM order_items GROUP BY book_id) SELECT title, sold, n FROM books JOIN real ON book_id = books.id WHERE sold <> n",
    ],
    wrong: [
      "SELECT title, sold, SUM(quantity) FROM books JOIN order_items ON book_id = books.id GROUP BY books.id",
      "SELECT title, sold, COUNT(*) FROM books JOIN order_items ON book_id = books.id GROUP BY books.id HAVING sold <> COUNT(*)",
      "SELECT title, sold, SUM(quantity) FROM books JOIN order_items ON book_id = books.id WHERE sold <> SUM(quantity) GROUP BY books.id",
      "SELECT title, sold, quantity FROM books JOIN order_items ON book_id = books.id WHERE sold <> quantity",
    ],
  },
  "sql/left-join step 2": {
    right: [
      `SELECT name ${LEFT} WHERE orders.customer_id IS NULL`,
      "SELECT name FROM customers WHERE NOT EXISTS (SELECT 1 FROM orders WHERE customer_id = customers.id)",
      "SELECT name FROM customers WHERE id NOT IN (SELECT customer_id FROM orders)",
    ],
    wrong: [
      `SELECT name ${LEFT}`,
      `SELECT name ${LEFT} WHERE orders.id = NULL`,
      "SELECT name FROM customers JOIN orders ON customer_id = customers.id WHERE orders.id IS NULL",
      `SELECT name ${LEFT} WHERE paid_on IS NULL`,
      `SELECT name ${LEFT} AND orders.id IS NULL`,
    ],
  },
  "sql/left-join step 3": {
    right: [
      `SELECT name, COUNT(orders.customer_id) ${LEFT} GROUP BY customers.id`,
      "SELECT name, (SELECT COUNT(*) FROM orders WHERE customer_id = customers.id) AS n FROM customers",
    ],
    wrong: [
      `SELECT name, COUNT(*) ${LEFT} GROUP BY customers.id, name`,
      "SELECT name, COUNT(orders.id) FROM customers JOIN orders ON customer_id = customers.id GROUP BY customers.id, name",
      `SELECT name, COUNT(orders.id) ${LEFT} GROUP BY name`,
      `SELECT name, COUNT(customers.id) ${LEFT} GROUP BY customers.id, name`,
      `SELECT name, COUNT(paid_on) ${LEFT} GROUP BY customers.id, name`,
    ],
  },
  "sql/left-join step 5": {
    right: [
      `SELECT name, COUNT(orders.id) ${LEFT} AND day > '2026-03-04' GROUP BY customers.id`,
      `SELECT name, COUNT(CASE WHEN day >= '2026-03-05' THEN 1 END) ${LEFT} GROUP BY customers.id, name`,
    ],
    wrong: [
      `SELECT name, COUNT(orders.id) ${LEFT} WHERE day >= '2026-03-05' GROUP BY customers.id, name`,
      `SELECT name, COUNT(orders.id) ${LEFT} WHERE day >= '2026-03-05' OR day IS NULL GROUP BY customers.id, name`,
      `SELECT name, COUNT(*) ${LEFT} AND day >= '2026-03-05' GROUP BY customers.id, name`,
      `SELECT name, COUNT(orders.id) ${LEFT} AND day > '2026-03-05' GROUP BY customers.id, name`,
    ],
  },
  "sql/index step 2": {
    right: [
      "CREATE INDEX i ON orders (customer_id, day);",
      "CREATE INDEX IF NOT EXISTS my_orders ON orders(customer_id DESC)",
    ],
    slow: [
      "CREATE INDEX i ON orders (customer_id) WHERE customer_id = 42;",
      "CREATE INDEX i ON orders (id);",
      "CREATE INDEX i ON orders (day, total);",
      "CREATE INDEX i ON orders (day, customer_id);",
    ],
    wrong: [
      "CREATE INDEX ON orders (customer_id);",
      "CREATE INDEX i ON orders;",
      "CREATE UNIQUE INDEX i ON orders (customer_id);",
    ],
  },
  "sql/index step 5": {
    right: [
      "CREATE INDEX i ON orders (day, total);",
      "CREATE INDEX i ON orders (day);\nCREATE INDEX j ON orders (total);",
    ],
    slow: [
      "CREATE INDEX i ON orders (total);",
      "CREATE INDEX i ON orders (total, day);",
      "CREATE INDEX i ON orders (id, day);",
    ],
    wrong: [
      "CREATE INDEX i ON orders (days);",
      "CREATE INDEX i orders (day);",
      "CREATE INDEX i ON orders (day) WHERE day = 2026-03-03;",
    ],
  },
  "sql/transaction step 2": {
    right: [
      "BEGIN TRANSACTION; UPDATE cards SET credit = credit + 20 WHERE name = 'Budi'; UPDATE cards SET credit = credit - 20 WHERE name = 'Ana'; COMMIT;",
      "UPDATE cards SET credit = CASE id WHEN 1 THEN credit - 20 ELSE credit + 20 END WHERE id IN (1, 2)",
      "/* Ana's gift */ START TRANSACTION; UPDATE cards SET credit = credit - 20 WHERE id = 1; UPDATE cards SET credit = credit + 20 WHERE id = 2; COMMIT;",
      "begin;\nupdate cards set credit = credit - 20 where id = 1;\nupdate cards set credit = credit + 20 where id = 2;\ncommit",
    ],
    wrong: [
      "UPDATE cards SET credit = credit - 20 WHERE id = 1; UPDATE cards SET credit = credit + 20 WHERE id = 2;",
      "BEGIN; UPDATE cards SET credit = credit - 20 WHERE id = 1; UPDATE cards SET credit = credit + 20 WHERE id = 2;",
      "BEGIN; UPDATE cards SET credit = 30 WHERE id = 1; UPDATE cards SET credit = 30 WHERE id = 2; COMMIT;",
      "BEGIN; UPDATE cards SET credit = credit - 20 WHERE id = 1; UPDATE cards SET credit = credit + 20 WHERE id = 2; ROLLBACK;",
      "BEGIN; UPDATE cards SET credit = credit - 20 WHERE id = 1; COMMIT; UPDATE cards SET credit = credit + 20 WHERE id = 2;",
      "BEGIN; UPDATE cards SET credit = credit - 20 WHERE id = 1; COMMIT; BEGIN; UPDATE cards SET credit = credit + 20 WHERE id = 2; COMMIT;",
    ],
  },
  "sql/transaction step 5": {
    right: [
      "BEGIN; UPDATE books SET stock = stock - 1 WHERE id = 1; INSERT INTO orders (id, customer_id, day, total) VALUES (8, 3, '2026-03-10', 8); INSERT INTO order_items VALUES (8, 1, 1, 8); COMMIT;",
      "BEGIN; INSERT INTO orders VALUES (8, 3, '2026-03-10', 8, NULL); INSERT INTO order_items VALUES (8, 1, 1, 8); UPDATE books SET stock = stock - 1 WHERE title = 'Emma'; COMMIT",
    ],
    wrong: [
      "INSERT INTO orders VALUES (8, 3, '2026-03-10', 8, NULL); INSERT INTO order_items VALUES (8, 1, 1, 8); UPDATE books SET stock = stock - 1 WHERE id = 1;",
      "BEGIN; INSERT INTO order_items VALUES (8, 1, 1, 8); INSERT INTO orders VALUES (8, 3, '2026-03-10', 8, NULL); UPDATE books SET stock = stock - 1 WHERE id = 1; COMMIT;",
      "BEGIN; INSERT INTO orders VALUES (8, 3, '2026-03-10', 8, NULL); INSERT INTO order_items VALUES (8, 1, 1, 8); UPDATE books SET stock = stock - 1; COMMIT;",
      "BEGIN; INSERT INTO orders VALUES (8, 3, '2026-03-10', 8, NULL); INSERT INTO order_items VALUES (8, 1, 1, 8); UPDATE books SET stock = 4 WHERE id = 1; COMMIT;",
      "BEGIN; INSERT INTO orders VALUES (8, 3, '2026-03-10', 8, NULL); COMMIT; BEGIN; INSERT INTO order_items VALUES (8, 1, 1, 8); UPDATE books SET stock = stock - 1 WHERE id = 1; COMMIT;",
      "BEGIN; INSERT INTO orders VALUES (8, 3, '2026-03-10', 8, NULL); INSERT INTO order_items VALUES (8, 1, 1, 8); UPDATE books SET stock = stock - 1, price = 99 WHERE id = 1; COMMIT;",
      "BEGIN; INSERT INTO orders VALUES (8, 3, 2026-03-10, 8, NULL); INSERT INTO order_items VALUES (8, 1, 1, 8); UPDATE books SET stock = stock - 1 WHERE id = 1; COMMIT;",
    ],
  },
  "sql/placeholder step 3": {
    right: [
      "SELECT price, title FROM books WHERE ? = title",
      "SELECT title, price FROM books WHERE title IN (?);",
    ],
    wrong: [
      "SELECT title, price FROM books WHERE title = '?'",
      "SELECT title, price FROM books WHERE title = 'Emma'",
      "SELECT title, price FROM books WHERE title LIKE ?",
      "SELECT title, price FROM books WHERE ?",
      "SELECT title, price FROM books WHERE title = typed",
    ],
  },
  "sql/placeholder step 5": {
    right: [
      "SELECT title, price FROM books WHERE author = ? AND NOT price > ? ORDER BY price",
      "SELECT title, price FROM books WHERE (author = ?) AND (price <= ?) ORDER BY price ASC, title",
    ],
    wrong: [
      "SELECT title, price FROM books WHERE price <= ? AND author = ? ORDER BY price",
      "SELECT title, price FROM books WHERE author = '?' AND price <= ? ORDER BY price",
      "SELECT title, price FROM books WHERE author = ? AND price < ? ORDER BY price",
      "SELECT title, price FROM books WHERE author = ? OR price <= ? ORDER BY price",
      "SELECT title, price FROM books WHERE author = ? AND price <= ? ORDER BY price DESC",
      "SELECT title, price FROM books WHERE author = ? AND price <= ?",
      "SELECT title, price FROM books WHERE author = ? AND price <= ? ORDER BY title",
      "SELECT title, price FROM books WHERE author = ? AND price <= ? AND stock > 0 ORDER BY price",
    ],
  },
  "sql/checkpoint-intermediate step 2": {
    right: [
      "show_id INTEGER NOT NULL REFERENCES shows (id), visitor_id INTEGER NOT NULL REFERENCES visitors (id), seat TEXT NOT NULL, UNIQUE (seat, show_id)",
      "show_id INTEGER NOT NULL, seat TEXT NOT NULL, visitor_id INTEGER NOT NULL, FOREIGN KEY (show_id) REFERENCES shows (id), FOREIGN KEY (visitor_id) REFERENCES visitors (id), UNIQUE (show_id, seat)",
    ],
    wrong: [
      "show_id INTEGER NOT NULL REFERENCES shows (id), seat TEXT NOT NULL UNIQUE, visitor_id INTEGER NOT NULL REFERENCES visitors (id)",
      "show_id INTEGER NOT NULL REFERENCES shows (id), seat TEXT NOT NULL, visitor_id INTEGER NOT NULL REFERENCES visitors (id)",
      "show_id INTEGER NOT NULL REFERENCES shows (id), seat TEXT NOT NULL, visitor_id INTEGER NOT NULL REFERENCES visitors (id), UNIQUE (show_id, seat, visitor_id)",
      "show_id INTEGER NOT NULL, seat TEXT NOT NULL, visitor_id INTEGER NOT NULL, UNIQUE (show_id, seat)",
      "show_id TEXT NOT NULL REFERENCES shows (id), seat TEXT NOT NULL, visitor_id INTEGER NOT NULL REFERENCES visitors (id), UNIQUE (show_id, seat)",
      "show_id INTEGER NOT NULL REFERENCES shows (id), seat TEXT NOT NULL, visitor_id INTEGER NOT NULL REFERENCES visitors (id), UNIQUE (show_id, seat), UNIQUE (show_id, visitor_id)",
      "show_id INTEGER REFERENCES shows (id), seat TEXT, visitor_id INTEGER REFERENCES visitors (id), UNIQUE (show_id, seat)",
    ],
  },
  "sql/checkpoint-intermediate step 3": {
    right: [
      "BEGIN; UPDATE visitors SET credit = credit - 30 WHERE id = 3; INSERT INTO tickets (seat, show_id, visitor_id) VALUES ('B2', 1, 3); COMMIT;",
      "BEGIN; INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'B2', 3); UPDATE visitors SET credit = credit - 30 WHERE name = 'Citra' AND id = 3; COMMIT",
    ],
    wrong: [
      "INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'B2', 3); UPDATE visitors SET credit = credit - 30 WHERE id = 3;",
      "BEGIN; INSERT INTO tickets VALUES (4, 1, 'B2', 3); UPDATE visitors SET credit = credit - 30 WHERE id = 3; COMMIT;",
      "BEGIN; INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'B2', 3); UPDATE visitors SET credit = 60 WHERE id = 3; COMMIT;",
      "BEGIN; INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'B2', 3); UPDATE visitors SET credit = credit - 30; COMMIT;",
      "BEGIN; INSERT INTO tickets (show_id, seat, visitor_id) VALUES (1, 'B2', 3); UPDATE visitors SET credit = credit - 30 WHERE id = 3;",
    ],
  },
  "sql/checkpoint-intermediate step 4": {
    right: [
      "SELECT shows.id, title, COUNT(show_id) FROM shows LEFT JOIN tickets ON show_id = shows.id GROUP BY shows.id ORDER BY shows.id",
      "SELECT id, title, (SELECT COUNT(*) FROM tickets WHERE show_id = shows.id) AS sold FROM shows",
    ],
    wrong: [
      "SELECT shows.id, title, COUNT(*) FROM shows LEFT JOIN tickets ON show_id = shows.id GROUP BY shows.id, title",
      "SELECT shows.id, title, COUNT(tickets.id) FROM shows JOIN tickets ON show_id = shows.id GROUP BY shows.id, title",
      "SELECT MIN(shows.id), title, COUNT(tickets.id) FROM shows LEFT JOIN tickets ON show_id = shows.id GROUP BY title",
      "SELECT show_id, COUNT(*) FROM tickets GROUP BY show_id",
    ],
  },
  "sql/checkpoint-intermediate step 5": {
    right: [
      "CREATE INDEX i ON tickets (visitor_id, show_id, seat);",
      "CREATE INDEX by_visitor ON tickets(visitor_id)",
    ],
    slow: [
      "CREATE INDEX i ON tickets (visitor_id) WHERE visitor_id = 2;",
      "CREATE INDEX i ON tickets (seat);",
      "CREATE INDEX i ON tickets (show_id, visitor_id);",
    ],
    wrong: [
      "CREATE INDEX i ON tickets (visitor);",
      "CREATE UNIQUE INDEX i ON tickets (visitor_id) WHERE;",
    ],
  },
  "sql/checkpoint-intermediate step 6": {
    right: [
      "SELECT seat FROM visitors JOIN tickets ON visitor_id = visitors.id WHERE show_id = 1 AND name = ?",
      "SELECT seat FROM tickets WHERE show_id = 1 AND visitor_id IN (SELECT id FROM visitors WHERE name = ?)",
    ],
    wrong: [
      "SELECT seat FROM tickets JOIN visitors ON visitors.id = visitor_id WHERE name = '?' AND show_id = 1",
      "SELECT seat FROM tickets JOIN visitors ON visitors.id = visitor_id WHERE name = ?",
      "SELECT seat FROM tickets WHERE show_id = 1 AND visitor_id = (SELECT id FROM visitors WHERE name = ?)",
      "SELECT seat FROM tickets JOIN visitors ON visitors.id = visitor_id WHERE name = 'Budi' AND show_id = 1",
      "SELECT seat FROM tickets JOIN visitors ON visitors.id = visitor_id WHERE show_id = 1",
    ],
  },
}
