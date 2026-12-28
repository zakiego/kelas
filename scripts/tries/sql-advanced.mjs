// Other answers to the steps of SQL Advanced, see sql.mjs.
const JOINED = "FROM orders JOIN customers ON customers.id = orders.customer_id"
const COPIES =
  "WITH c AS (SELECT order_id, SUM(quantity) AS n FROM order_items GROUP BY order_id)"

export default {
  "sql/plan step 4": {
    right: [
      "SELECT COUNT(*), SUM(total) FROM orders WHERE day BETWEEN '2026-03-01' AND '2026-03-31'",
      "SELECT COUNT(id), SUM(total) FROM orders WHERE day > '2026-02-28' AND day < '2026-04-01'",
    ],
    slow: [
      "SELECT COUNT(*), SUM(total) FROM orders WHERE substr(day, 1, 7) = '2026-03'",
      "SELECT COUNT(*), SUM(total) FROM orders WHERE day LIKE '2026-03%'",
      "SELECT COUNT(*), SUM(total) FROM orders WHERE date(day) >= '2026-03-01' AND date(day) < '2026-04-01'",
    ],
    wrong: [
      "SELECT COUNT(*), SUM(total) FROM orders WHERE day >= '2026-03-01' AND day < '2026-03-31'",
      "SELECT COUNT(*), SUM(total) FROM orders WHERE day >= '2026-03-01'",
      "SELECT COUNT(*), SUM(total) FROM orders WHERE day >= '2026-03-01' AND day <= '2026-04-01'",
      "SELECT COUNT(*), SUM(total) FROM orders WHERE day = '2026-03'",
    ],
  },
  "sql/index-order step 3": {
    right: [
      "CREATE INDEX i ON orders (status, day, total)",
      "CREATE INDEX i ON orders (status, day DESC);",
    ],
    slow: [
      "CREATE INDEX i ON orders (day, status);",
      "CREATE INDEX i ON orders (day);",
      "CREATE INDEX i ON orders (status);",
      "CREATE INDEX a ON orders (total, status, day);",
    ],
    wrong: [
      "CREATE INDEX i ON orders (status AND day);",
      "CREATE INDEX i ON orders status, day;",
    ],
  },
  "sql/index-order step 4": {
    right: [
      "CREATE INDEX i ON orders (status, total DESC)",
      "CREATE INDEX i ON orders (status, total, id);",
    ],
    slow: [
      "CREATE INDEX i ON orders (total);",
      "CREATE INDEX i ON orders (total, status);",
      "CREATE INDEX i ON orders (status);",
      "CREATE INDEX i ON orders (status, id, total);",
      "CREATE INDEX i ON orders (customer_id, total);",
    ],
    wrong: [
      "CREATE INDEX i ON orders (status) ORDER BY total;",
      "CREATE INDEX i ON orders (status, totals);",
    ],
  },
  "sql/next-page step 3": {
    right: [
      "SELECT id, day FROM orders WHERE id <= ? - 1 ORDER BY id DESC LIMIT 5",
      "SELECT day, id FROM orders WHERE ? > id ORDER BY orders.id DESC LIMIT 5;",
    ],
    slow: [
      "SELECT id, day FROM orders WHERE id + 0 < ? ORDER BY day DESC, id DESC LIMIT 5",
    ],
    wrong: [
      "SELECT id, day FROM orders ORDER BY id DESC LIMIT 5 OFFSET 5001",
      "SELECT id, day FROM orders WHERE id <= ? ORDER BY id DESC LIMIT 5",
      "SELECT id, day FROM orders WHERE id < ? ORDER BY id LIMIT 5",
      "SELECT id, day FROM orders WHERE id > ? ORDER BY id LIMIT 5",
      "SELECT id, day FROM orders WHERE id < ? AND id >= ? - 5 ORDER BY id DESC",
      "SELECT id, day FROM orders WHERE id < ? LIMIT 5",
    ],
  },
  "sql/next-page step 5": {
    right: [
      "SELECT id, total FROM orders WHERE (total, id) < (?, ?) ORDER BY total DESC, id DESC LIMIT 5;",
      "SELECT id, total FROM orders WHERE total <= ?1 AND (total < ?1 OR id < ?2) ORDER BY total DESC, id DESC LIMIT 5",
    ],
    slow: [
      "SELECT id, total FROM orders WHERE (total + 0, id) < (?, ?) ORDER BY total + 0 DESC, id DESC LIMIT 5",
    ],
    wrong: [
      "SELECT id, total FROM orders WHERE total < ? AND id < ? ORDER BY total DESC, id DESC LIMIT 5",
      "SELECT id, total FROM orders WHERE total <= ? AND id < ? ORDER BY total DESC, id DESC LIMIT 5",
      "SELECT id, total FROM orders WHERE (total, id) <= (?, ?) ORDER BY total DESC, id DESC LIMIT 5",
      "SELECT id, total FROM orders WHERE (id, total) < (?, ?) ORDER BY total DESC, id DESC LIMIT 5",
      "SELECT id, total FROM orders WHERE (total, id) < (?, ?) ORDER BY total DESC, id LIMIT 5",
      "SELECT id, total FROM orders WHERE (total, id) < (?, ?) ORDER BY total DESC LIMIT 5",
      "SELECT id, total FROM orders WHERE total < ? OR (total = ? AND id < ?) ORDER BY total DESC, id DESC LIMIT 5",
    ],
  },
  "sql/ask-once step 3": {
    right: [
      "SELECT orders.id, MAX(name), SUM(quantity) FROM orders JOIN customers ON customers.id = customer_id JOIN order_items ON order_id = orders.id GROUP BY orders.id ORDER BY orders.id DESC LIMIT 3",
      "SELECT o.id, c.name, (SELECT SUM(quantity) FROM order_items WHERE order_id = o.id) AS n FROM orders o JOIN customers c ON c.id = o.customer_id ORDER BY o.id DESC LIMIT 3",
    ],
    wrong: [
      "SELECT orders.id, name, quantity FROM orders JOIN customers ON customers.id = customer_id JOIN order_items ON order_id = orders.id ORDER BY orders.id DESC LIMIT 3",
      "SELECT orders.id, name, COUNT(*) FROM orders JOIN customers ON customers.id = customer_id JOIN order_items ON order_id = orders.id GROUP BY orders.id, name ORDER BY orders.id DESC LIMIT 3",
      "SELECT orders.id, name, SUM(quantity) FROM orders JOIN customers ON customers.id = customer_id JOIN order_items ON order_id = orders.id GROUP BY orders.id, name ORDER BY orders.id LIMIT 3",
      "SELECT orders.id, name, SUM(quantity) FROM orders JOIN customers ON customers.id = customer_id JOIN order_items ON order_id = orders.id GROUP BY orders.id, name HAVING orders.id > 4 ORDER BY orders.id DESC",
    ],
  },
  "sql/ask-once step 6": {
    right: [
      `${COPIES} SELECT customer_id, SUM(total), SUM(n) FROM orders LEFT JOIN c ON c.order_id = orders.id GROUP BY customer_id`,
      "SELECT customer_id, SUM(total), SUM((SELECT SUM(quantity) FROM order_items WHERE order_id = orders.id)) FROM orders GROUP BY customer_id",
      "SELECT customer_id, SUM(total), SUM(n) FROM orders LEFT JOIN (SELECT order_id, SUM(quantity) AS n FROM order_items GROUP BY order_id) AS c ON c.order_id = orders.id GROUP BY customer_id",
    ],
    wrong: [
      `${COPIES} SELECT customer_id, SUM(total), SUM(n) FROM orders JOIN c ON c.order_id = orders.id GROUP BY customer_id`,
      "SELECT customer_id, SUM(total), SUM(quantity) FROM orders JOIN order_items ON order_id = orders.id GROUP BY customer_id",
      "SELECT customer_id, SUM(DISTINCT total), SUM(quantity) FROM orders JOIN order_items ON order_id = orders.id GROUP BY customer_id",
      `${COPIES} SELECT customer_id, SUM(total), COUNT(n) FROM orders JOIN c ON c.order_id = orders.id GROUP BY customer_id`,
      "SELECT customer_id, SUM(price * quantity), SUM(quantity) FROM orders JOIN order_items ON order_id = orders.id GROUP BY customer_id",
    ],
  },
  "sql/windows step 2": {
    right: [
      "SELECT title, author, price, MAX(books.price) OVER (PARTITION BY books.author) FROM books",
      "SELECT title, author, price, (SELECT MAX(price) FROM books AS b WHERE b.author = books.author) AS top FROM books",
    ],
    wrong: [
      "SELECT title, author, price, MAX(price) FROM books GROUP BY author",
      "SELECT title, author, price, MAX(price) OVER () FROM books",
      "SELECT title, author, price, MAX(price) OVER (PARTITION BY title) FROM books",
      "SELECT title, author, price, MAX(price) OVER (PARTITION BY author ORDER BY price) FROM books",
    ],
  },
  "sql/windows step 4": {
    right: [
      "SELECT customer_id, id, total FROM (SELECT *, RANK() OVER (PARTITION BY customer_id ORDER BY total DESC) AS r FROM orders) AS x WHERE r = 1",
      "WITH m AS (SELECT id, customer_id, total, MAX(total) OVER (PARTITION BY customer_id) AS top FROM orders) SELECT customer_id, id, total FROM m WHERE total = top",
      "SELECT customer_id, id, total FROM orders WHERE total = (SELECT MAX(total) FROM orders AS o WHERE o.customer_id = orders.customer_id)",
    ],
    wrong: [
      "SELECT customer_id, id, total FROM orders WHERE RANK() OVER (PARTITION BY customer_id ORDER BY total DESC) = 1",
      "WITH r AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC) AS place FROM orders) SELECT customer_id, id, total FROM r WHERE place = 1",
      "WITH r AS (SELECT *, RANK() OVER (ORDER BY total DESC) AS place FROM orders) SELECT customer_id, id, total FROM r WHERE place <= 3",
      "WITH r AS (SELECT *, RANK() OVER (PARTITION BY customer_id ORDER BY total) AS place FROM orders) SELECT customer_id, id, total FROM r WHERE place = 1",
      "SELECT customer_id, id, MAX(total) FROM orders GROUP BY customer_id",
      "SELECT customer_id, id, total FROM orders WHERE total IN (SELECT MAX(total) FROM orders GROUP BY customer_id)",
    ],
  },
  "sql/windows step 5": {
    right: [
      "SELECT id, total, SUM(total) OVER (ORDER BY id ROWS UNBOUNDED PRECEDING) FROM orders",
      "SELECT id, total, (SELECT SUM(total) FROM orders AS o WHERE o.id <= orders.id) AS so_far FROM orders",
    ],
    wrong: [
      "SELECT id, total, SUM(total) OVER () FROM orders",
      "SELECT id, total, SUM(total) OVER (ORDER BY day) FROM orders",
      "SELECT id, total, SUM(total) OVER (ORDER BY day, id) FROM orders",
      "SELECT id, total, SUM(total) OVER (ROWS UNBOUNDED PRECEDING) FROM orders",
      "SELECT id, total, SUM(total) OVER (PARTITION BY id) FROM orders",
      "SELECT id, total, SUM(total) OVER (ORDER BY id DESC) FROM orders",
      "SELECT id, total, SUM(total) FROM orders ORDER BY id",
    ],
  },
  "sql/windows step 6": {
    right: [
      "SELECT customer_id, SUM(total), RANK() OVER (ORDER BY SUM(total) DESC) FROM orders GROUP BY customer_id",
      "WITH s AS (SELECT customer_id, SUM(total) AS money FROM orders GROUP BY customer_id) SELECT customer_id, money, RANK() OVER (ORDER BY money DESC) FROM s",
    ],
    wrong: [
      "SELECT customer_id, total, RANK() OVER (ORDER BY total DESC) FROM orders",
      "WITH s AS (SELECT customer_id, SUM(total) AS money FROM orders GROUP BY customer_id) SELECT customer_id, money, ROW_NUMBER() OVER (ORDER BY money DESC) FROM s",
      "WITH s AS (SELECT customer_id, SUM(total) AS money FROM orders GROUP BY customer_id) SELECT customer_id, money, RANK() OVER (ORDER BY money) FROM s",
      "WITH s AS (SELECT customer_id, SUM(total) AS money FROM orders GROUP BY customer_id), WITH r AS (SELECT customer_id, money, RANK() OVER (ORDER BY money DESC) AS p FROM s) SELECT * FROM r",
      "SELECT customer_id, SUM(total) AS money, RANK() OVER (ORDER BY money DESC) FROM orders GROUP BY customer_id",
    ],
  },
  "sql/lost-update step 3": {
    right: [
      "UPDATE books SET stock = stock - 1 WHERE stock >= 1 AND id = ?;",
      "UPDATE books SET stock = stock - 1 WHERE id = ? AND NOT stock <= 0",
    ],
    wrong: [
      "UPDATE books SET stock = stock - 1 WHERE id = ?",
      "UPDATE books SET stock = 0 WHERE id = ? AND stock > 0",
      "UPDATE books SET stock = stock - 1 WHERE stock > 0",
      "UPDATE books SET stock = MAX(stock - 1, 0) WHERE id = ?",
      "UPDATE books SET stock = CASE WHEN stock > 0 THEN stock - 1 ELSE 0 END WHERE id = ?",
      "UPDATE books SET stock = stock - 1 WHERE id = ? OR stock > 0",
    ],
  },
  "sql/lost-update step 5": {
    right: [
      "UPDATE pages SET version = version + 1, body = ?1 WHERE version = ?3 AND id = ?2",
      "UPDATE pages SET body = ?, version = version + 1 WHERE (id, version) = (?, ?)",
    ],
    wrong: [
      "UPDATE pages SET body = ?, version = version + 1 WHERE id = ?",
      "UPDATE pages SET body = ? WHERE id = ? AND version = ?",
      "UPDATE pages SET body = ?, version = 4 WHERE id = ?",
      "UPDATE pages SET body = ?, version = 4 WHERE id = ? AND version = ?",
      "UPDATE pages SET body = ?, version = version + 1 WHERE id = ? AND version = 3",
      "UPDATE pages SET body = ?, version = version + 1 WHERE version = ? AND id = ?",
      "UPDATE pages SET body = ?, version = version + 1 WHERE id = ? OR version = ?",
    ],
  },
  "sql/isolation step 2": {
    right: [
      "SELECT (SELECT SUM(total) FROM orders WHERE paid_on IS NULL) AS open, (SELECT SUM(total) FROM orders WHERE paid_on IS NOT NULL) AS paid",
      "SELECT SUM(total) FILTER (WHERE paid_on IS NULL), SUM(total) FILTER (WHERE paid_on IS NOT NULL) FROM orders",
      "SELECT SUM(CASE WHEN paid_on IS NULL THEN total END), SUM(CASE WHEN paid_on IS NOT NULL THEN total END) FROM orders",
    ],
    wrong: [
      "SELECT SUM(total) FROM orders WHERE paid_on IS NULL",
      "SELECT SUM(CASE WHEN paid_on IS NULL THEN total ELSE 0 END), SUM(total) FROM orders",
      "SELECT SUM(CASE WHEN paid_on IS NULL THEN 0 ELSE total END) AS open, SUM(CASE WHEN paid_on IS NULL THEN 0 ELSE total END) AS paid FROM orders",
      "SELECT CASE WHEN paid_on IS NULL THEN total ELSE 0 END, CASE WHEN paid_on IS NULL THEN 0 ELSE total END FROM orders",
    ],
  },
  "sql/migration step 3": {
    right: [
      "ALTER TABLE orders ADD ordered_on TEXT;",
      "ALTER TABLE orders ADD COLUMN ordered_on TEXT DEFAULT NULL",
    ],
    wrong: [
      "ALTER TABLE orders ADD COLUMN ordered_on TEXT NOT NULL",
      "ALTER TABLE orders ADD COLUMN ordered_on TEXT NOT NULL DEFAULT ''",
      "ALTER TABLE orders RENAME COLUMN day TO ordered_on",
      "ALTER TABLE orders ADD COLUMN ordered_on",
      "ALTER TABLE orders ADD COLUMN ordered_on ANY",
      "ALTER TABLE orders ADD COLUMN ordered_on DATE",
      "UPDATE orders ADD COLUMN ordered_on TEXT",
    ],
  },
  "sql/migration step 4": {
    right: [
      "UPDATE orders SET ordered_on = COALESCE(ordered_on, day)",
      "UPDATE orders SET ordered_on = orders.day WHERE orders.ordered_on IS NULL;",
    ],
    wrong: [
      "UPDATE orders SET ordered_on = day",
      "UPDATE orders SET ordered_on = day WHERE id <> 4",
      "UPDATE orders SET ordered_on = day WHERE ordered_on = NULL",
      "UPDATE orders SET ordered_on = 'day' WHERE ordered_on IS NULL",
      "UPDATE orders SET day = ordered_on WHERE ordered_on IS NULL",
      "INSERT INTO orders (ordered_on) SELECT day FROM orders",
    ],
  },
  "sql/checkpoint-advanced step 2": {
    right: [
      `SELECT city, SUM(total) ${JOINED} WHERE day BETWEEN '2026-11-01' AND '2026-11-30' GROUP BY city`,
      `SELECT DISTINCT city, SUM(total) OVER (PARTITION BY city) ${JOINED} WHERE day >= '2026-11-01' AND day < '2026-12-01'`,
      "WITH november AS (SELECT customer_id, total FROM orders WHERE day >= '2026-11-01' AND day < '2026-12-01') SELECT city, SUM(total) FROM november JOIN customers ON id = customer_id GROUP BY city",
    ],
    slow: [
      `SELECT city, SUM(total) ${JOINED} WHERE substr(day, 1, 7) = '2026-11' GROUP BY city`,
      `SELECT city, SUM(total) ${JOINED} WHERE day LIKE '2026-11-%' GROUP BY city`,
    ],
    wrong: [
      `SELECT city, SUM(total) ${JOINED} WHERE day >= '2026-11-01' AND day < '2026-11-30' GROUP BY city`,
      `SELECT city, SUM(total) ${JOINED} GROUP BY city`,
      `SELECT city, COUNT(*) ${JOINED} WHERE day >= '2026-11-01' AND day < '2026-12-01' GROUP BY city`,
      `SELECT city, SUM(total) ${JOINED} WHERE day >= '2026-11-01' GROUP BY city`,
    ],
  },
  "sql/checkpoint-advanced step 3": {
    right: [
      "CREATE INDEX i ON orders (status, day, id)",
      "CREATE INDEX open_ones ON orders (day, id) WHERE status = 'open';",
    ],
    slow: [
      "CREATE INDEX i ON orders (status, customer_id);",
      "CREATE INDEX i ON orders (id) WHERE status = 'open';",
      "CREATE INDEX i ON orders (day, status);",
      "CREATE INDEX i ON orders (customer_id, day);",
    ],
    wrong: [
      "CREATE INDEX orders_day ON orders (status, day);",
      "CREATE INDEX i ON orders (status, day) LIMIT 5;",
    ],
  },
  "sql/checkpoint-advanced step 4": {
    right: [
      "WITH spent AS (SELECT customer_id, SUM(total) AS money FROM orders GROUP BY customer_id), r AS (SELECT city, name, money, RANK() OVER (PARTITION BY city ORDER BY money DESC) AS p FROM customers JOIN spent ON customer_id = id) SELECT city, name, money FROM r WHERE p < 3",
      "SELECT city, name, money FROM (SELECT city, name, SUM(total) AS money, RANK() OVER (PARTITION BY city ORDER BY SUM(total) DESC) AS p FROM customers JOIN orders ON customer_id = customers.id GROUP BY customers.id, city, name) AS x WHERE p <= 2",
    ],
    wrong: [
      `SELECT city, name, SUM(total) AS money ${JOINED} GROUP BY customers.id, city, name ORDER BY city, money DESC LIMIT 5`,
      `WITH s AS (SELECT customers.id, city, name, SUM(total) AS money ${JOINED} GROUP BY customers.id, city, name), r AS (SELECT city, name, money, ROW_NUMBER() OVER (PARTITION BY city ORDER BY money DESC) AS p FROM s) SELECT city, name, money FROM r WHERE p <= 2`,
      `WITH s AS (SELECT customers.id, city, name, SUM(total) AS money ${JOINED} GROUP BY customers.id, city, name), r AS (SELECT city, name, money, RANK() OVER (ORDER BY money DESC) AS p FROM s) SELECT city, name, money FROM r WHERE p <= 2`,
      `WITH s AS (SELECT city, name, SUM(total) AS money ${JOINED} GROUP BY city, name), r AS (SELECT city, name, money, RANK() OVER (PARTITION BY city ORDER BY money DESC) AS p FROM s) SELECT city, name, money FROM r WHERE p <= 2`,
      `WITH s AS (SELECT customers.id, city, name, SUM(total) AS money ${JOINED} GROUP BY customers.id, city, name), r AS (SELECT city, name, money, DENSE_RANK() OVER (PARTITION BY city ORDER BY money DESC) AS p FROM s) SELECT city, name, money FROM r WHERE p <= 2`,
      `WITH r AS (SELECT city, name, total, RANK() OVER (PARTITION BY city ORDER BY total DESC) AS p ${JOINED}) SELECT city, name, total FROM r WHERE p <= 2`,
    ],
  },
  "sql/checkpoint-advanced step 5": {
    right: [
      "UPDATE parcels SET packer = ? WHERE packer IS NULL AND id = ?2",
      "UPDATE parcels SET packer = ?1 WHERE id = ?2 AND packer IS NULL;",
    ],
    wrong: [
      "UPDATE parcels SET packer = ? WHERE id = ?",
      "UPDATE parcels SET packer = ? WHERE id = ? AND packer = NULL",
      "UPDATE parcels SET packer = ? WHERE id = ? AND packer <> 'Budi'",
      "UPDATE parcels SET packer = ? WHERE packer IS NULL",
      "UPDATE parcels SET packer = COALESCE(packer, ?) WHERE id = ?",
      "INSERT INTO parcels (packer, id) VALUES (?, ?)",
    ],
  },
}
