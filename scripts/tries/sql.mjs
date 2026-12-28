// Other answers to the SQL steps. The right ones are other good ways to write it, the
// wrong ones are what beginners write. The check grades them all.
const JOIN = "FROM orders JOIN customers ON customers.id = orders.customer_id"

export default {
  "sql/rows step 4": {
    right: [
      "select price, title from books;",
      "SELECT books.title, books.price FROM books",
      "SELECT title AS book, price AS cost\nFROM books\nORDER BY title",
    ],
    wrong: [
      "SELECT * FROM books",
      "SELECT title FROM books",
      "SELECT title price FROM books",
      "SELECT title, price FROM books LIMIT 6",
    ],
  },
  "sql/where step 2": {
    right: [
      "SELECT title FROM books WHERE stock < 1",
      "SELECT title FROM books WHERE stock <= 0;",
      "SELECT title FROM books WHERE NOT stock > 0",
    ],
    wrong: [
      "SELECT title, stock FROM books WHERE stock = 0",
      "SELECT title FROM books WHERE title = 'Dracula'",
      "SELECT title FROM books WHERE stock IS NULL",
      "SELECT title FROM books WHERE stock == 0",
    ],
  },
  "sql/where step 4": {
    right: [
      "SELECT stock, title FROM books WHERE author = 'Austen'",
      "SELECT title, stock FROM books WHERE author IN ('Austen')",
      "SELECT title, stock FROM books WHERE 'Austen' = author",
    ],
    wrong: [
      'SELECT title, stock FROM books WHERE author = "Austen"',
      "SELECT title, stock FROM books WHERE author = Austen",
      "SELECT title, stock FROM books WHERE title = 'Austen'",
      "SELECT title, stock FROM books WHERE id = 1 OR id = 3",
    ],
  },
  "sql/where step 5": {
    right: [
      "SELECT title, price FROM books WHERE price < 13",
      "SELECT title, price FROM books WHERE NOT price > 12",
      "SELECT title, price FROM books WHERE price BETWEEN 0 AND 12",
    ],
    wrong: [
      "SELECT title, price FROM books WHERE price < 12",
      "SELECT title, price FROM books WHERE price = 12",
      "SELECT title, price FROM books WHERE price >= 12",
      "SELECT title, price FROM books WHERE price <> 15",
    ],
  },
  "sql/conditions step 2": {
    right: [
      "SELECT title, price FROM books WHERE stock > 0 AND price <= 12",
      "SELECT title, price FROM books WHERE price < 13 AND stock <> 0",
      "SELECT title, price FROM books WHERE stock >= 1 AND NOT price > 12",
    ],
    wrong: [
      "SELECT title, price FROM books WHERE price <= 12 OR stock > 0",
      "SELECT title, price FROM books WHERE price <= 12, stock > 0",
      "SELECT title, price FROM books WHERE price < 12 AND stock > 0",
    ],
  },
  "sql/conditions step 3": {
    right: [
      "SELECT name, city FROM customers WHERE city IN ('Bandung', 'Medan')",
      "SELECT city, name FROM customers WHERE city = 'Medan' OR city = 'Bandung'",
    ],
    wrong: [
      "SELECT name, city FROM customers WHERE city = 'Bandung' AND city = 'Medan'",
      "SELECT name, city FROM customers WHERE city = 'Bandung' OR 'Medan'",
      "SELECT name, city FROM customers WHERE city <> 'Makassar'",
    ],
  },
  "sql/conditions step 5": {
    right: [
      "SELECT title FROM books WHERE stock > 0 AND (author = 'Melville' OR author = 'Austen')",
      "SELECT title FROM books WHERE author IN ('Austen', 'Melville') AND stock > 0",
      "SELECT title FROM books WHERE author = 'Austen' AND stock > 0 OR author = 'Melville' AND stock > 0",
    ],
    wrong: [
      "SELECT title FROM books WHERE author = 'Austen' OR author = 'Melville' AND stock > 0",
      "SELECT title FROM books WHERE stock > 0 AND author = 'Austen' OR author = 'Melville'",
      "SELECT title FROM books WHERE author = 'Austen' OR author = 'Melville'",
    ],
  },
  "sql/null step 4": {
    right: [
      "SELECT total, id FROM orders WHERE paid_on IS NOT NULL",
      "SELECT id, total FROM orders WHERE NOT paid_on IS NULL",
    ],
    wrong: [
      "SELECT id, total FROM orders WHERE paid_on <> NULL",
      "SELECT id, total FROM orders WHERE paid_on IS NULL",
      "SELECT id, total FROM orders WHERE paid_on = NOT NULL",
      "SELECT id, total FROM orders WHERE paid_on <> 'NULL'",
      "SELECT id, total FROM orders WHERE paid_on",
      "SELECT id, total FROM orders WHERE paid_on NOT NULL",
      "SELECT id, total FROM orders",
    ],
  },
  "sql/null step 5": {
    right: [
      "SELECT name FROM customers WHERE city IS NULL OR city <> 'Bandung'",
      "SELECT name FROM customers WHERE city IS NULL OR NOT city = 'Bandung'",
      "SELECT name FROM customers WHERE COALESCE(city, '') <> 'Bandung'",
    ],
    wrong: [
      "SELECT name FROM customers WHERE city <> 'Bandung'",
      "SELECT name FROM customers WHERE city <> 'Bandung' OR city = NULL",
      "SELECT name FROM customers WHERE city <> 'Bandung' AND city IS NULL",
      "SELECT name FROM customers WHERE city <> 'Bandung' OR name = 'Eko'",
      "SELECT name FROM customers WHERE city IS NOT 'Bandung'",
    ],
  },
  "sql/sort step 2": {
    right: [
      "SELECT day, id FROM orders ORDER BY day DESC LIMIT 3",
      "SELECT id, day FROM orders ORDER BY orders.day DESC, id LIMIT 3",
    ],
    wrong: [
      "SELECT id, day FROM orders ORDER BY day LIMIT 3",
      "SELECT id, day FROM orders ORDER BY id DESC LIMIT 3",
      "SELECT id, day FROM orders ORDER BY day DESC",
      "SELECT id, day FROM orders LIMIT 3 ORDER BY day DESC",
      "SELECT id, day FROM orders WHERE id > 4",
    ],
  },
  "sql/sort step 4": {
    right: [
      "SELECT title, price FROM books ORDER BY price ASC, title ASC",
      "SELECT price, title FROM books ORDER BY price, title",
    ],
    wrong: [
      "SELECT title, price FROM books ORDER BY price",
      "SELECT title, price FROM books ORDER BY title, price",
      "SELECT title, price FROM books ORDER BY price, title DESC",
    ],
  },
  "sql/sort step 5": {
    right: [
      "SELECT title FROM books WHERE stock <> 0 ORDER BY price DESC, title LIMIT 1",
      "SELECT MIN(title) FROM books WHERE stock >= 1 AND price = (SELECT MAX(price) FROM books WHERE stock >= 1)",
    ],
    wrong: [
      "SELECT title FROM books ORDER BY price DESC LIMIT 1",
      "SELECT title FROM books WHERE stock > 0 ORDER BY price LIMIT 1",
      "SELECT title, MAX(price) FROM books WHERE stock > 0",
      "SELECT title FROM books WHERE stock > 0 ORDER BY price DESC",
      "SELECT title FROM books WHERE stock > 0 ORDER BY price DESC LIMIT 1",
      "SELECT title FROM books WHERE price = 15",
    ],
  },
  "sql/groups step 2": {
    right: [
      "SELECT SUM(total) FROM orders WHERE paid_on IS NULL",
      "SELECT SUM(total) AS waiting FROM orders WHERE paid_on IS NULL;",
    ],
    wrong: [
      "SELECT SUM(total) FROM orders",
      "SELECT total FROM orders WHERE paid_on IS NULL",
      "SELECT COUNT(total) FROM orders WHERE paid_on IS NULL",
      "SELECT 12 + 27 + 12",
    ],
  },
  "sql/groups step 5": {
    right: [
      "SELECT customer_id, COUNT(id), SUM(total) FROM orders GROUP BY customer_id",
      "SELECT customer_id, COUNT(*) AS n, SUM(total) AS total FROM orders GROUP BY customer_id ORDER BY customer_id",
    ],
    wrong: [
      "SELECT customer_id, COUNT(*), SUM(total) FROM orders",
      "SELECT customer_id, COUNT(paid_on), SUM(total) FROM orders GROUP BY customer_id",
      "SELECT customer_id, COUNT(DISTINCT day), SUM(total) FROM orders GROUP BY customer_id",
      "SELECT customer_id, COUNT(*), total FROM orders GROUP BY customer_id",
      "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id",
    ],
  },
  "sql/groups step 6": {
    right: [
      "SELECT customer_id, COUNT(id), COUNT(paid_on) FROM orders GROUP BY customer_id",
      "SELECT customer_id, COUNT(*), SUM(CASE WHEN paid_on IS NULL THEN 0 ELSE 1 END) FROM orders GROUP BY customer_id",
    ],
    wrong: [
      "SELECT customer_id, COUNT(*), COUNT(*) FROM orders WHERE paid_on IS NOT NULL GROUP BY customer_id",
      "SELECT customer_id, COUNT(paid_on), COUNT(*) FROM orders GROUP BY customer_id",
      "SELECT customer_id, COUNT(*), SUM(paid_on) FROM orders GROUP BY customer_id",
      "SELECT customer_id, COUNT(*), COUNT(DISTINCT paid_on) FROM orders GROUP BY customer_id",
    ],
  },
  "sql/having step 3": {
    right: [
      "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) > 2",
      "SELECT customer_id, COUNT(id) AS n FROM orders GROUP BY customer_id HAVING COUNT(id) >= 3 ORDER BY n",
    ],
    wrong: [
      "SELECT customer_id, COUNT(*) FROM orders WHERE COUNT(*) >= 3 GROUP BY customer_id",
      "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) > 3",
      "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id",
      "SELECT customer_id, COUNT(*) FROM orders HAVING COUNT(*) >= 3",
      "SELECT customer_id, COUNT(*) AS n FROM orders GROUP BY customer_id ORDER BY n DESC LIMIT 1",
    ],
  },
  "sql/having step 5": {
    right: [
      "SELECT customer_id, SUM(total) FROM orders WHERE paid_on IS NULL GROUP BY customer_id HAVING SUM(total) > 12",
      "SELECT customer_id, SUM(total) AS owes FROM orders WHERE paid_on IS NULL GROUP BY customer_id HAVING NOT SUM(total) <= 12",
    ],
    wrong: [
      "SELECT customer_id, SUM(total) FROM orders WHERE paid_on IS NULL AND total > 12 GROUP BY customer_id",
      "SELECT customer_id, SUM(total) FROM orders GROUP BY customer_id HAVING SUM(total) > 12",
      "SELECT customer_id, SUM(total) FROM orders GROUP BY customer_id HAVING SUM(total) > 12 AND paid_on IS NULL",
      "SELECT customer_id, SUM(total) FROM orders WHERE paid_on IS NULL GROUP BY customer_id HAVING SUM(total) >= 12",
      "SELECT customer_id, SUM(total) FROM orders WHERE paid_on IS NULL GROUP BY customer_id HAVING SUM(total) > 15",
    ],
  },
  "sql/join step 2": {
    right: [
      "SELECT orders.id, name, city FROM customers JOIN orders ON orders.customer_id = customers.id",
      "SELECT o.id, c.name, c.city FROM orders AS o INNER JOIN customers AS c ON o.customer_id = c.id",
      "SELECT orders.id, customers.name, customers.city FROM orders, customers WHERE customers.id = orders.customer_id",
    ],
    wrong: [
      "SELECT orders.id, name, city FROM orders JOIN customers ON customers.id = orders.id",
      "SELECT orders.id, name, city FROM orders JOIN customers",
      "SELECT orders.id, name, city FROM orders, customers",
      `SELECT id, name, city ${JOIN}`,
      `SELECT customers.id, name, city ${JOIN}`,
    ],
  },
  "sql/join step 4": {
    right: [
      `SELECT name, total ${JOIN} WHERE paid_on IS NULL`,
      `SELECT name, total ${JOIN} AND paid_on IS NULL`,
    ],
    wrong: [
      `SELECT name, total ${JOIN}`,
      `SELECT name, total ${JOIN} WHERE paid_on = NULL`,
      `SELECT name, total ${JOIN} WHERE paid_on IS NULL AND total > 10`,
      `SELECT DISTINCT name ${JOIN} WHERE paid_on IS NULL`,
      "SELECT name, total FROM orders WHERE paid_on IS NULL JOIN customers ON customers.id = orders.customer_id",
    ],
  },
  "sql/join step 5": {
    right: [
      `SELECT city, SUM(total) ${JOIN} GROUP BY city`,
      "SELECT c.city, SUM(o.total) AS money FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.city ORDER BY money DESC",
    ],
    wrong: [
      `SELECT city, SUM(total) ${JOIN} GROUP BY customers.id`,
      `SELECT city, SUM(total) ${JOIN}`,
      `SELECT city, COUNT(*) ${JOIN} GROUP BY city`,
      `SELECT city, total ${JOIN}`,
      `SELECT city, SUM(DISTINCT total) ${JOIN} GROUP BY city`,
    ],
  },
  "sql/join-rows step 4": {
    right: [
      `SELECT customers.id, name, COUNT(*) ${JOIN} GROUP BY customers.id`,
      "SELECT c.id, c.name, COUNT(o.id) AS n FROM orders o JOIN customers c ON c.id = o.customer_id GROUP BY c.name, c.id",
      `SELECT customers.id, name, COUNT(*) ${JOIN} GROUP BY (customers.id), (customers.name)`,
    ],
    wrong: [
      `SELECT customers.id, name, COUNT(*) ${JOIN} GROUP BY name`,
      `SELECT MIN(customers.id), name, COUNT(*) ${JOIN} GROUP BY name`,
      `SELECT DISTINCT customers.id, name ${JOIN}`,
      `SELECT customers.id, name, COUNT(DISTINCT customers.id) ${JOIN} GROUP BY customers.id, name`,
    ],
  },
  "sql/join-rows step 5": {
    right: [
      `SELECT city, COUNT(DISTINCT customer_id) ${JOIN} GROUP BY city`,
      "SELECT city, COUNT(*) FROM customers WHERE id IN (SELECT customer_id FROM orders) GROUP BY city",
    ],
    wrong: [
      `SELECT city, COUNT(*) ${JOIN} GROUP BY city`,
      `SELECT city, COUNT(DISTINCT name) ${JOIN} GROUP BY city`,
      `SELECT DISTINCT city, COUNT(*) ${JOIN} GROUP BY city`,
      "SELECT city, COUNT(*) FROM customers GROUP BY city",
    ],
  },
  "sql/change step 2": {
    right: [
      "UPDATE books SET price = 5 WHERE title = 'Walden' AND id = 6;",
      "UPDATE books SET price = price - 2 WHERE id = 6",
    ],
    wrong: [
      "UPDATE books SET price = 5",
      "UPDATE books SET price = 5 WHERE title = 'Walden'",
      "UPDATE books SET price = 5 WHERE price = 6",
      "UPDATE books SET price = 5 WHERE price = 7",
      "SELECT id, title, 5 AS price FROM books WHERE id = 6",
      "BEGIN; UPDATE books SET price = 5 WHERE id = 6",
    ],
  },
  "sql/change step 4": {
    right: [
      "UPDATE books SET stock = stock - 1 WHERE id = 4 AND title = 'Moby Dick'",
      "UPDATE books SET stock = -1 + stock WHERE id = 4",
    ],
    wrong: [
      "UPDATE books SET stock = 2 WHERE id = 4",
      "UPDATE books SET stock = stock - 1",
      "UPDATE books SET stock - 1 WHERE id = 4",
      "UPDATE books SET stock = stock - 1 WHERE title = 'Moby Dick'",
      "UPDATE books SET stock = stock - 1, price = 0 WHERE id = 4",
      "DELETE FROM books WHERE id = 4",
    ],
  },
  "sql/change step 6": {
    right: [
      "DELETE FROM orders WHERE day < '2026-03-08' AND paid_on IS NULL",
      "DELETE FROM orders WHERE paid_on IS NULL AND day <= '2026-03-07'",
    ],
    wrong: [
      "DELETE FROM orders WHERE paid_on IS NULL",
      "DELETE FROM orders WHERE day < '2026-03-08'",
      "DELETE FROM orders WHERE paid_on IS NULL OR day < '2026-03-08'",
      "DELETE FROM orders WHERE paid_on IS NULL AND day <= '2026-03-08'",
      "DELETE FROM orders WHERE id = 3 OR id = 5",
      "DELETE FROM orders WHERE paid_on IS NULL AND id < 6",
      "DELETE FROM orders WHERE paid_on = NULL AND day < '2026-03-08'",
      "DELETE FROM orders WHERE paid_on IS NULL AND day < 2026-03-08",
    ],
  },
  "sql/checkpoint-basic step 2": {
    right: [
      "SELECT title, stock FROM books WHERE stock < 3 AND NOT price > 12 ORDER BY stock ASC, title ASC",
      "SELECT stock, title FROM books WHERE price <= 12 AND stock <= 2 ORDER BY stock, title",
    ],
    wrong: [
      "SELECT title, stock FROM books WHERE stock <= 2 AND price <= 12 ORDER BY title",
      "SELECT title, stock FROM books WHERE stock < 2 AND price <= 12 ORDER BY stock, title",
      "SELECT title, stock FROM books WHERE stock <= 2 ORDER BY stock, title",
      "SELECT title, stock FROM books WHERE stock <= 2 AND price <= 12 ORDER BY stock",
      "SELECT title, stock FROM books WHERE stock <= 2 AND author <> 'Melville' ORDER BY stock, title",
      "SELECT title, stock FROM books WHERE stock <= 2 AND price < 15 ORDER BY stock, title",
      "SELECT title, stock FROM books WHERE stock <= 2 OR price <= 12 ORDER BY stock, title",
    ],
  },
  "sql/checkpoint-basic step 3": {
    right: [
      `SELECT name, SUM(total) ${JOIN} WHERE paid_on IS NULL GROUP BY customers.id ORDER BY SUM(total) DESC, name`,
      "SELECT c.name, SUM(o.total) AS owes FROM customers c JOIN orders o ON c.id = o.customer_id WHERE o.paid_on IS NULL GROUP BY o.customer_id, c.name ORDER BY 2 DESC, 1",
    ],
    wrong: [
      `SELECT name, SUM(total) ${JOIN} WHERE paid_on IS NULL GROUP BY name ORDER BY SUM(total) DESC, name`,
      `SELECT name, SUM(total) ${JOIN} GROUP BY customers.id, name ORDER BY SUM(total) DESC, name`,
      `SELECT name, total ${JOIN} WHERE paid_on IS NULL ORDER BY total DESC, name`,
      `SELECT name, SUM(total) ${JOIN} WHERE paid_on IS NULL GROUP BY customers.id, name ORDER BY name`,
    ],
  },
  "sql/checkpoint-basic step 4": {
    right: [
      `SELECT city, SUM(total) ${JOIN} GROUP BY city HAVING SUM(total) > 30`,
      `SELECT city, SUM(total) AS money ${JOIN} GROUP BY city HAVING SUM(total) >= 31 ORDER BY money DESC`,
    ],
    wrong: [
      `SELECT customers.city, SUM(orders.total) AS money
FROM orders
JOIN customers ON customers.id = orders.customer_id
GROUP BY customers.city
HAVING SUM(orders.total) >= 30`,
      `SELECT customers.city, SUM(orders.total) AS money
FROM orders
JOIN customers ON customers.id = orders.customer_id
GROUP BY customers.city
HAVING SUM(orders.total) > 27`,
      `SELECT city, SUM(total) ${JOIN} WHERE total > 30 GROUP BY city`,
      `SELECT city, SUM(total) ${JOIN} GROUP BY city`,
      `SELECT city, SUM(total) ${JOIN} GROUP BY city HAVING COUNT(*) > 30`,
      `SELECT city, SUM(total) ${JOIN} GROUP BY city HAVING COUNT(*) > 2`,
      `SELECT city, SUM(total) ${JOIN} WHERE SUM(total) > 30 GROUP BY city`,
    ],
  },
  "sql/checkpoint-basic step 5": {
    right: [
      "UPDATE customers SET city = 'Bandung' WHERE id = 4;",
      "UPDATE customers SET city = 'Bandung' WHERE id = 4 AND name = 'Dewi'",
    ],
    wrong: [
      "UPDATE customers SET city = 'Bandung'",
      "UPDATE customers SET city = 'Bandung' WHERE name = 'Dewi'",
      'UPDATE customers SET city = "Bandung" WHERE id = 4',
      "INSERT INTO customers VALUES (4, 'Dewi', 'Bandung')",
    ],
  },
}
