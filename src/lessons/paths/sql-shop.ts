// The bookshop of the SQL path. Every level uses it, so its tables only have to be
// explained once.
export const SHOP = `CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, author TEXT NOT NULL, price INTEGER, stock INTEGER NOT NULL) STRICT;
INSERT INTO books VALUES
(1, 'Emma', 'Austen', 8, 5),
(2, 'Dracula', 'Stoker', 12, 0),
(3, 'Persuasion', 'Austen', 9, 2),
(4, 'Moby Dick', 'Melville', 15, 3),
(5, 'Frankenstein', 'Shelley', 12, 1),
(6, 'Walden', 'Thoreau', 7, 4);
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT) STRICT;
INSERT INTO customers VALUES
(1, 'Ana', 'Bandung'),
(2, 'Budi', 'Medan'),
(3, 'Citra', 'Bandung'),
(4, 'Dewi', 'Makassar'),
(5, 'Eko', NULL);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers (id), day TEXT NOT NULL, total INTEGER NOT NULL, paid_on TEXT) STRICT;
INSERT INTO orders VALUES
(1, 1, '2026-03-02', 20, '2026-03-02'),
(2, 3, '2026-03-03', 8, '2026-03-05'),
(3, 1, '2026-03-04', 12, NULL),
(4, 2, '2026-03-05', 15, '2026-03-05'),
(5, 3, '2026-03-07', 27, NULL),
(6, 1, '2026-03-08', 7, '2026-03-08'),
(7, 2, '2026-03-09', 12, NULL)`

// The shop from Intermediate on: an order has lines, one for each book, with the price
// that was paid. Order 3 has two of the same book.
export const LINES = `${SHOP};
UPDATE orders SET total = 24 WHERE id = 3;
CREATE TABLE order_items (order_id INTEGER NOT NULL REFERENCES orders (id) ON DELETE CASCADE, book_id INTEGER NOT NULL REFERENCES books (id), quantity INTEGER NOT NULL, price INTEGER NOT NULL, PRIMARY KEY (order_id, book_id)) STRICT;
INSERT INTO order_items VALUES
(1, 1, 1, 8),
(1, 2, 1, 12),
(2, 1, 1, 8),
(3, 5, 2, 12),
(4, 4, 1, 15),
(5, 2, 1, 12),
(5, 4, 1, 15),
(6, 6, 1, 7),
(7, 5, 1, 12)`

// The shop when it's big: 500 customers, and 10,000 orders from one year, 1 in 50 of them
// still open. The ids go up with the days, like in a real shop.
export const BIG = `CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL) STRICT;
INSERT INTO customers
WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 499)
SELECT i + 1,
  CASE i % 5 WHEN 0 THEN 'Ana' WHEN 1 THEN 'Budi' WHEN 2 THEN 'Citra' WHEN 3 THEN 'Dewi' ELSE 'Eko' END || ' ' || (i / 5 + 1),
  CASE i * 3 % 7 WHEN 0 THEN 'Medan' WHEN 1 THEN 'Medan' WHEN 2 THEN 'Solo' WHEN 3 THEN 'Jakarta' WHEN 4 THEN 'Makassar' ELSE 'Bandung' END
FROM n;
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers (id), day TEXT NOT NULL, total INTEGER NOT NULL, status TEXT NOT NULL) STRICT;
INSERT INTO orders
WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 9999)
SELECT i + 1, i * 7 % 500 + 1, date('2026-01-01', '+' || (i * 365 / 10000) || ' days'), i * 37 % 60 + 5, CASE i % 50 WHEN 7 THEN 'open' ELSE 'paid' END
FROM n`
