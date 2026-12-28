import { defineLevel } from "../types"

// The slow server of the lessons about waiting. It's folded in the app, because the
// learner only has to know what `loadOrder` and `loadUser` hand back.
const server = (failure: string) => `
const users = [
  { id: 1, email: "ana@mail.com" },
  { id: 2, email: "budi@mail.com" },
]

const answer = (found, what) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (found) resolve({ ...found })
      else reject(new Error(${failure}))
    }, 1000)
  })

export const loadOrder = (id) =>
  answer(orders.find((o) => o.id === id), \`order \${id}\`)

export const loadUser = (id) =>
  answer(users.find((u) => u.id === id), \`user \${id}\`)`

const shop = (failure: string, ...orders: string[]) => [
  {
    name: "shop.js",
    src: `const orders = [\n${orders.map((o) => `  ${o},\n`).join("")}]${server(failure)}`,
    folded: true as const,
  },
]
const SHOP = shop(
  "`No ${what}`",
  '{ id: 7, name: "Ana", total: 40, userId: 1 }',
  '{ id: 8, name: "Budi", total: 25, userId: 2 }',
  '{ id: 9, name: "Citra", total: 60, userId: 1 }'
)
// Another reason to fail, so an answer has to read the error.
const BUSY = '"Server is busy"'
const OTHER_SHOP = shop(
  BUSY,
  '{ id: 7, name: "Siti", total: 15, userId: 2 }',
  '{ id: 8, name: "Dodi", total: 90, userId: 1 }'
)

// The checkpoint's server and the file the learner builds up step by step.
const kiosk = (failure: string, orders: string[], wait = "1000") => [
  {
    name: "shop.js",
    src: `const orders = [\n${orders.map((o) => `  ${o},\n`).join("")}]

export const loadOrder = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const found = orders.find((o) => o.id === id)
      if (found) resolve({ ...found })
      else reject(new Error(${failure}))
    }, ${wait})
  })`,
    folded: true as const,
  },
]
const KIOSK = kiosk("`No order ${id}`", [
  '{ id: 7, name: "Ana", canceled: false, items: [{ price: 8, count: 2 }, { price: 15, count: 1 }] }',
  '{ id: 8, name: "Budi", canceled: true, items: [{ price: 5, count: 1 }] }',
  '{ id: 10, name: "Dodi", canceled: false, items: [{ price: 20, count: 3 }] }',
])
const OTHER_KIOSK = kiosk(BUSY, [
  '{ id: 7, name: "Eka", canceled: true, items: [{ price: 8, count: 2 }] }',
  '{ id: 9, name: "Fani", canceled: false, items: [{ price: 6, count: 2 }] }',
  '{ id: 10, name: "Gita", canceled: false, items: [{ price: 9, count: 1 }] }',
])
// The same one, where the first order somebody asks for takes the longest.
const SLOW_FIRST = kiosk(
  "`No order ${id}`",
  [
    '{ id: 7, name: "Ana", canceled: false, items: [{ price: 8, count: 2 }] }',
    '{ id: 10, name: "Dodi", canceled: false, items: [{ price: 20, count: 3 }] }',
  ],
  "id * 100"
)
const TRY_LOAD = `import { loadOrder } from "./shop.js"

export async function tryLoad(id) {
  try {
    return await loadOrder(id)
  } catch (error) {
    return { id: id, problem: error.message }
  }
}`
const TOTAL_OF = `const totalOf = (items) => {
  let sum = 0
  for (const item of items) {
    sum = sum + item.price * item.count
  }
  return sum
}`
const REPORT = `${TRY_LOAD}

export const loadAll = (ids) =>
  Promise.all(ids.map((id) => tryLoad(id)))

${TOTAL_OF}

export const withTotals = (orders) =>
  orders
    .filter((order) => !order.canceled && !order.problem)
    .map((order) => {
      return { ...order, total: totalOf(order.items) }
    })`
const reportMain = (orders: string, shown = "order.name, order.total") => [
  {
    name: "main.js",
    src: `import { orders } from "./orders.js"
import { withTotals } from "./report.js"

for (const order of withTotals(orders)) {
  console.log(${shown})
}
console.log(orders.length, orders[0].total)`,
  },
  {
    name: "orders.js",
    src: `export const orders = [\n${orders}\n]`,
    folded: true as const,
  },
]

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "load data from a slow server, turn it into what a page needs, and keep going when part of it fails",
  needs: "JavaScript Basic",
  lessons: [
    {
      slug: "function-values",
      title: "Functions as values",
      summary: "Give a function to another function, and let that one call it",
      blocks: [
        {
          kind: "read",
          title: "You can pass a function to another function",
          body: "A function is a value, just like a number or a string. So you can keep it in a variable, and you can pass it to another function.\n\n`=>` is a shorter way to write a function, called an arrow function. Left of the arrow are the parameters, and right of it is the value it returns. `(age) => age >= 18` gets an age, and returns `true` or `false`.\n\nIn the code, `isAdult` holds that function. With parentheses, `isAdult(20)` calls it. Without them, `isAdult` is the function itself. So `check(12, isAdult)` passes the function along. Inside `check` its name is `rule`, and `rule(age)` calls it with 12. That way, `check` works with any rule you give it.",
          code: {
            lang: "js",
            src: "const isAdult = (age) => age >= 18\n\nfunction check(age, rule) {\n  return rule(age)\n}\n\nconsole.log(isAdult(20)) // true\nconsole.log(check(12, isAdult)) // false",
          },
        },
        {
          kind: "write",
          title: "Write a function that adds shipping",
          prompt:
            "The page calls `withShipping` with a price, but that function doesn't exist yet. Write it, so that it returns the price plus 5 for shipping",
          lang: "js",
          after: "console.log(withShipping(20))",
          solution: "const withShipping = (price) => price + 5",
          expected: "25",
          cases: [
            {
              when: "the price is 100",
              after: "console.log(withShipping(100))",
              expected: "105",
            },
          ],
          hints: [
            "It's a small function: a price goes in, and another price comes back",
            "You can write it like isAdult in the reading step. Only the name and the part to the right of the arrow are different",
            "Make a const called withShipping. Its value is an arrow function that gets price and returns price + 5",
          ],
        },
        {
          kind: "write",
          title: "Send a message by email or by text",
          prompt:
            "Some customers want an email, and others a text message. `notify` gets the `text` to send, and `send`, a function that sends it. Write the inside of `notify`, so that it works for `email`, for `sms` and for any other way the shop adds later",
          lang: "js",
          before:
            "const email = (text) => console.log(`Email: ${text}`)\nconst sms = (text) => console.log(`SMS: ${text}`)\n\nfunction notify(text, send) {",
          after:
            '}\n\nnotify("Order 7 is ready", email)\nnotify("Order 7 is ready", sms)',
          solution: "  send(text)",
          expected: "Email: Order 7 is ready\nSMS: Order 7 is ready",
          cases: [
            {
              when: "the shop adds a push message",
              after:
                '}\n\nconst push = (text) => console.log(`Push: ${text}`)\nnotify("Sold out", push)',
              expected: "Push: Sold out",
            },
          ],
          hints: [
            "notify doesn't have to check whether it got email or sms. Both can be called in the same way",
            "The second parameter holds a function. In the reading step, check also got a function and called it",
            "Call send, with the message between its parentheses",
          ],
        },
        {
          kind: "quiz",
          title: "What the save button gets",
          question:
            "This button should save when someone presses it. `save` is an arrow function without parameters, and the curly braces are there because it has more than one line. What does `onPress` get here?",
          code: {
            lang: "js",
            src: 'const save = () => {\n  console.log("saving")\n  return "saved"\n}\n\nonPress(save())',
          },
          options: [
            "The function save, to call later",
            'The text "saved", because save already ran',
            "Nothing, until someone presses the button",
          ],
          answer: 1,
          why: 'With the parentheses, `save()` runs right away, before anyone presses the button. `onPress` only gets what it returns: the text "saved". To let the button call it later, pass the function itself, without parentheses: `onPress(save)`',
        },
        {
          kind: "write",
          title: "Find the first big order",
          prompt:
            "`firstMatch` goes through the orders and returns the first one for which `rule` returns true. Use it to put the first order with a `total` over 100 in `big`. An order of exactly 100 doesn't count",
          lang: "js",
          before:
            'function firstMatch(orders, rule) {\n  for (const order of orders) {\n    if (rule(order)) return order\n  }\n}\n\nconst orders = [\n  { name: "Ana", total: 40 },\n  { name: "Budi", total: 120 },\n  { name: "Citra", total: 300 },\n]',
          after: "console.log(big.name)",
          solution:
            "const big = firstMatch(orders, (order) => order.total > 100)",
          expected: "Budi",
          cases: [
            {
              when: "an order is exactly 100",
              before:
                'function firstMatch(orders, rule) {\n  for (const order of orders) {\n    if (rule(order)) return order\n  }\n}\n\nconst orders = [\n  { name: "Dodi", total: 100 },\n  { name: "Gita", total: 30 },\n  { name: "Eka", total: 101 },\n]',
              expected: "Eka",
            },
          ],
          hints: [
            "The loop is already in firstMatch, so you don't have to write one. You only decide which rule it uses",
            "Look at how firstMatch uses rule. It calls it with one order, and expects true or false back",
            "Call firstMatch with orders, and with an arrow function that gets an order and returns order.total > 100. Keep the result in big",
          ],
        },
      ],
    },
    {
      slug: "map",
      title: "Change every item with map",
      summary: "Make a new array with a changed version of every item",
      blocks: [
        {
          kind: "read",
          title: "map makes a new array from every item",
          body: "Often you need a changed version of every item in an array, like every price doubled. With a loop you'd start with an empty array and push each result. `map` does that for you. It's a method: a function you call on a value with a dot, like `push`.\n\n`map` calls your function once for every item, and puts what it returns in a new array. That array has as many items as the old one. The old one doesn't change.\n\nIn the code, the function gets 5 and returns 10. Then it gets 10 and returns 20. This arrow function has curly braces, so there's room for more lines, but then you have to write `return` yourself. Without braces, it returns what's right of the arrow.",
          code: {
            lang: "js",
            src: "const prices = [5, 10]\nconst doubled = prices.map((price) => {\n  return price * 2\n})\n\nconsole.log(doubled) // [10,20]\nconsole.log(prices) // [5,10]",
          },
        },
        {
          kind: "write",
          title: "Make a list of names",
          prompt:
            "The menu on a page needs an array with only the names. Make `names` from `users`, with the names in the same order. When there are no users, it's an empty array",
          lang: "js",
          before:
            'const users = [\n  { id: 1, name: "Ana" },\n  { id: 2, name: "Budi" },\n]',
          after: "console.log(names)",
          solution: "const names = users.map((user) => user.name)",
          expected: '["Ana","Budi"]',
          cases: [
            {
              when: "there are three other users",
              before:
                'const users = [\n  { id: 3, name: "Citra" },\n  { id: 4, name: "Dodi" },\n  { id: 5, name: "Eka" },\n]',
              expected: '["Citra","Dodi","Eka"]',
            },
            {
              when: "nobody signed up yet",
              before: "const users = []",
              expected: "[]",
            },
          ],
          hints: [
            "There are as many names as users. What goes into your function, and what should come back?",
            "Your function gets one whole user object. It only has to return one field of it",
            "Call map on users, with a function that gets a user and returns user.name. Keep the result in names",
          ],
        },
        {
          kind: "quiz",
          title: "Curly braces after the arrow",
          question: "What does this print?",
          code: {
            lang: "js",
            src: 'const users = [{ name: "Ana" }, { name: "Budi" }]\nconst names = users.map((user) => {\n  user.name\n})\nconsole.log(names)',
          },
          options: ['["Ana","Budi"]', "[]", "[undefined,undefined]"],
          answer: 2,
          why: "The arrow function has curly braces, but no `return`. So it reads `user.name` and does nothing with it. A function without `return` gives back `undefined`, and `map` puts that in the new array, once for each of the two users",
        },
        {
          kind: "write",
          title: "Turn products into lines of text",
          prompt:
            "Make `lines` from `products`: an array with one text for each product. Normally that's the name, a colon and the price. When `stock` is 0, it says `sold out` instead of the price",
          lang: "js",
          before:
            'const products = [\n  { name: "Tea", price: 8, stock: 5 },\n  { name: "Cake", price: 15, stock: 0 },\n]',
          after: "console.log(lines)",
          solution:
            "const lines = products.map((product) => {\n  if (product.stock === 0) return `${product.name}: sold out`\n  return `${product.name}: ${product.price}`\n})",
          expected: '["Tea: 8","Cake: sold out"]',
          cases: [
            {
              when: "the tea is gone and juice is new",
              before:
                'const products = [\n  { name: "Tea", price: 8, stock: 0 },\n  { name: "Juice", price: 12, stock: 1 },\n]',
              expected: '["Tea: sold out","Juice: 12"]',
            },
          ],
          hints: [
            "Every product gives one text, but there are two kinds of text",
            "Your function can use an if, like any other function. For that it needs curly braces, and a return for each of the two texts",
            "Inside map, return the name with sold out when the stock is 0. Below that, return the name with the price",
          ],
        },
        {
          kind: "quiz",
          title: "Print something with map",
          question:
            "This code prints the id of every order, as it should. Still, a teammate asks you to write it with a `for...of` loop. Why?",
          code: {
            lang: "js",
            src: "orders.map((order) => {\n  console.log(order.id)\n})",
          },
          options: [
            "map makes a new array, and nobody uses it",
            "map can skip an item",
            "console.log doesn't work inside map",
          ],
          answer: 0,
          why: "`map` always makes a new array. The function returns nothing here, so that array is full of `undefined`, and nobody uses it. It also confuses people, because `map` makes them expect a new list. Use a loop when you only want to do something with each item",
        },
        {
          kind: "write",
          title: "Join first and last names",
          prompt:
            "The server sends `first` and `last` as two fields, but the page wants one `name`. Make `people` from `rows`: for every row a new object with its `id` and the full `name`. The objects in `rows` have to stay as they are",
          lang: "js",
          before:
            'const rows = [\n  { id: 1, first: "Ana", last: "Putri" },\n  { id: 2, first: "Budi", last: "Santoso" },\n]',
          after:
            "for (const person of people) {\n  console.log(person.id, person.name)\n}\nconsole.log(rows[0].name)",
          solution:
            "const people = rows.map((row) => {\n  return { id: row.id, name: `${row.first} ${row.last}` }\n})",
          expected: "1 Ana Putri\n2 Budi Santoso\nundefined",
          cases: [
            {
              when: "the row is Citra Dewi",
              before: 'const rows = [{ id: 9, first: "Citra", last: "Dewi" }]',
              expected: "9 Citra Dewi\nundefined",
            },
          ],
          hints: [
            "For every row, one new object comes back. The last line checks that the old rows didn't get a name",
            "Return a new object, and don't add a field to the old one. When a { comes right after the arrow, JavaScript reads it as the start of the function, so write return in there",
            "In map, use curly braces and return an object with id: row.id, and a name made from row.first and row.last",
          ],
        },
      ],
    },
    {
      slug: "filter",
      title: "Keep some items with filter",
      summary: "Make a new array with only the items that pass a check",
      blocks: [
        {
          kind: "read",
          title: "filter keeps the items that pass a check",
          body: "`filter` makes a new array with only some of the items. You give it a function that gets one item and returns `true` or `false`. With `true`, the item goes into the new array. With `false`, it's left out.\n\nIn the code, the function checks every age. 12 gives `false`, 30 gives `true`, 17 gives `false` and 45 gives `true`. So `adults` is [30,45]. The old array doesn't change: `ages` still has 4 items.\n\nThat's different from `map`. With `map` you get as many items as before, and each one can be changed. With `filter` the items stay the same, but there can be fewer. When no item passes, you get an empty array and not an error.",
          code: {
            lang: "js",
            src: "const ages = [12, 30, 17, 45]\nconst adults = ages.filter((age) => age >= 18)\n\nconsole.log(adults) // [30,45]\nconsole.log(ages.length) // 4",
          },
        },
        {
          kind: "write",
          title: "Only show what's in stock",
          prompt:
            "A page should only show products you can still buy. Make `available` from `products`, with every product that has at least one in `stock`",
          lang: "js",
          before:
            'const products = [\n  { name: "Tea", stock: 5 },\n  { name: "Cake", stock: 0 },\n  { name: "Juice", stock: 1 },\n]',
          after:
            "for (const product of available) {\n  console.log(product.name)\n}",
          solution:
            "const available = products.filter((product) => product.stock > 0)",
          expected: "Tea\nJuice",
          cases: [
            {
              when: "everything is gone",
              before: 'const products = [{ name: "Tea", stock: 0 }]',
              expected: "",
            },
          ],
          hints: [
            "You want the same product objects, only fewer of them. For which ones should your function return true?",
            "Your function gets one product. It has to return true or false, and that depends on the stock",
            "Call filter on products, with a function that returns product.stock > 0. Keep the result in available",
          ],
        },
        {
          kind: "quiz",
          title: "The same check with map",
          question:
            "Someone wanted the adults, but wrote `map` where they needed `filter`. What does this print?",
          code: {
            lang: "js",
            src: "const ages = [12, 30]\nconsole.log(ages.map((age) => age >= 18))",
          },
          options: ["[30]", "[false,true]", "[12,30]"],
          answer: 1,
          why: "`map` puts what your function returns in the new array. Here that's the answer to `age >= 18`: `false` for 12 and `true` for 30. `filter` uses those answers to decide which ages to keep, and would give [30]",
        },
        {
          kind: "write",
          title: "Take an item out of the cart",
          prompt:
            "Ana takes something out of her cart. `gone` is the `id` of that item. Make `rest`, a new array with all the other items. `cart` has to stay the same, so that she can still undo it. When no item has that id, `rest` has everything",
          lang: "js",
          before:
            'const cart = [\n  { id: 1, name: "Tea" },\n  { id: 2, name: "Cake" },\n  { id: 3, name: "Juice" },\n]\nconst gone = 2',
          after:
            "for (const item of rest) {\n  console.log(item.name)\n}\nconsole.log(cart.length)",
          solution: "const rest = cart.filter((item) => item.id !== gone)",
          expected: "Tea\nJuice\n3",
          cases: [
            {
              when: "that id isn't in the cart",
              before:
                'const cart = [\n  { id: 1, name: "Tea" },\n  { id: 2, name: "Cake" },\n]\nconst gone = 9',
              expected: "Tea\nCake\n2",
            },
          ],
          hints: [
            "Taking one item out is the same as keeping all the others",
            "So your function has to return true for every item with a different id. You know a sign for not the same",
            "Filter cart, with a function that returns item.id !== gone",
          ],
        },
        {
          kind: "quiz",
          title: "Look for one user",
          question: "Exactly one user has id 7. What does this print?",
          code: {
            lang: "js",
            src: 'const users = [\n  { id: 7, name: "Ana" },\n  { id: 8, name: "Budi" },\n]\nconst found = users.filter((user) => {\n  return user.id === 7\n})\nconsole.log(found.name)',
          },
          options: ["Ana", "It's an error", "undefined"],
          answer: 2,
          why: "`filter` always gives you an array, also when only one user passes. So `found` is an array with Ana's object in it, and an array has no field `name`. When you want one item, use `find`. It gets the same kind of function and returns the first item that passes, or `undefined` when there is none",
        },
        {
          kind: "write",
          title: "Collect addresses for a newsletter",
          prompt:
            "Make `emails` from `users`: an array with the `email` of everyone who wants the `news` and isn't `blocked`. When nobody does, it's an empty array",
          lang: "js",
          before:
            'const users = [\n  { email: "ana@mail.com", news: true, blocked: false },\n  { email: "budi@mail.com", news: false, blocked: false },\n  { email: "citra@mail.com", news: true, blocked: true },\n  { email: "dodi@mail.com", news: true, blocked: false },\n]',
          after: "console.log(emails)",
          solution:
            "const emails = users\n  .filter((user) => user.news && !user.blocked)\n  .map((user) => user.email)",
          expected: '["ana@mail.com","dodi@mail.com"]',
          cases: [
            {
              when: "nobody wants the news",
              before:
                'const users = [{ email: "eka@mail.com", news: false, blocked: false }]',
              expected: "[]",
            },
          ],
          hints: [
            "There are two things to do. First keep only some of the users, and then take one field from each of them",
            "filter returns an array, so you can call map right behind it on the result",
            "Filter with user.news && !user.blocked, and then map each user to user.email",
          ],
        },
      ],
    },
    {
      slug: "copies",
      title: "Copy objects and arrays",
      summary:
        "Find out when two variables share one object, and how to make a real copy",
      blocks: [
        {
          kind: "read",
          title: "Two variables can share one object",
          body: "With numbers and text, `const b = a` copies the value. With objects and arrays it doesn't. There the variable holds a reference, which only says where the object is. `const b = a` copies the reference, so both variables lead to the same object.\n\nIn the code, `a` and `b` are two names for one object. `b.door = \"blue\"` changes that object, so `a.door` is blue too.\n\nIn the drawing, the house is the object, and each note with the address is a variable. Budi copies Ana's note, not the house. When he paints the door, she finds it blue too. After that you'll see a real copy, a second house. `{ ...a }` makes it, and the next reading step explains those dots.",
          figure: "links",
          code: {
            lang: "js",
            src: 'const a = { door: "yellow" }\nconst b = a\nb.door = "blue"\nconsole.log(a.door) // blue',
          },
        },
        {
          kind: "trace",
          title: "Two names for one array",
          prompt:
            "Someone keeps a backup of the cart, and later of a price. Fill in the values while the code runs",
          code: {
            lang: "js",
            src: 'const cart = ["tea"]\nconst backup = cart\ncart.push("cake")\nbackup.push("milk")\n\nlet price = 4\nconst oldPrice = price\nprice = 6',
          },
          watch: ["cart.length", "backup.length", "price", "oldPrice"],
          asks: [
            {
              line: 3,
              value: "backup.length",
              why: "`const backup = cart` doesn't copy the array. `cart` and `backup` are two names for the same array, so an item added through one is there through the other",
            },
            {
              line: 4,
              value: "cart.length",
              why: "There's only one array. It had two items, and this line adds one more",
            },
            {
              line: 8,
              value: "oldPrice",
              why: "A number is copied. `oldPrice` got its own copy, and this line only changes `price`",
            },
          ],
        },
        {
          kind: "read",
          title: "Three dots make a real copy",
          body: 'To really copy an object or an array, you use three dots, called spread. They take everything out of it. Put that between new curly braces or square brackets, and you have a new object or array with the same things in it.\n\nIn the code, `{ ...a }` is a new object with the fields of `a`. When `b.door` becomes blue, `a.door` stays yellow. `[...list, "cake"]` is a new array: first everything from `list`, and then cake. `list` itself still has 1 item.\n\nBe careful: only the outer object or array is new. When a field holds another object, the copy gets the reference to it, so both still share that one.',
          code: {
            lang: "js",
            src: 'const a = { door: "yellow" }\nconst b = { ...a }\nb.door = "blue"\nconsole.log(a.door) // yellow\n\nconst list = ["tea"]\nconst longer = [...list, "cake"]\nconsole.log(list.length) // 1',
          },
        },
        {
          kind: "write",
          title: "Add an item to a new cart",
          prompt:
            "`addItem` gets a `cart` and an `item`. Write its inside, so that it returns a cart with everything that was in it, and the new item at the end. The cart that came in has to stay the same",
          lang: "js",
          before: "function addItem(cart, item) {",
          after:
            '}\n\nconst before = ["tea"]\nconst after = addItem(before, "cake")\nconsole.log(before)\nconsole.log(after)',
          solution: "  return [...cart, item]",
          expected: '["tea"]\n["tea","cake"]',
          cases: [
            {
              when: "the cart starts empty",
              after:
                '}\n\nconst before = []\nconst after = addItem(before, "juice")\nconsole.log(before)\nconsole.log(after)',
              expected: '[]\n["juice"]',
            },
          ],
          hints: [
            "push isn't right here, because it changes the cart you were given",
            "Return a new array. The reading step does that when it adds cake",
            "Return new square brackets. In them, first put everything from cart with three dots, and then item",
          ],
        },
        {
          kind: "write",
          title: "A lower price for members",
          prompt:
            "Members pay 10 less for a product. Write the inside of `forMembers`, so that it returns a product with the lower `price`. All other fields stay the same. The product that came in keeps its old price, because other customers still pay that",
          lang: "js",
          before: "function forMembers(product) {",
          after:
            '}\n\nconst tea = { name: "Tea", price: 30 }\nconst cheap = forMembers(tea)\nconsole.log(cheap.name, cheap.price)\nconsole.log(tea.price)',
          solution:
            "  const copy = { ...product }\n  copy.price = copy.price - 10\n  return copy",
          expected: "Tea 20\n30",
          cases: [
            {
              when: "the product has a stock too",
              after:
                '}\n\nconst cake = { name: "Cake", price: 45, stock: 3 }\nconst cheap = forMembers(cake)\nconsole.log(cheap.name, cheap.price, cheap.stock)\nconsole.log(cake.price)',
              expected: "Cake 35 3\n45",
            },
          ],
          hints: [
            "The last line prints the price of the first product again. What would it show if your function changed that object?",
            "Make a copy of the product first, and then change the copy",
            "Put { ...product } in a const, make its price 10 lower, and return it",
          ],
        },
        {
          kind: "quiz",
          title: "Compare two objects",
          question:
            "These two objects have the same field with the same value. What does this print?",
          code: {
            lang: "js",
            src: "const first = { id: 1 }\nconst second = { id: 1 }\nconsole.log(first === second)",
          },
          options: ["false", "true", "It's an error"],
          answer: 0,
          why: "With objects, `===` checks if both variables lead to the same object. It doesn't look at the fields. `first` and `second` are two separate objects that only look the same, so the answer is `false`",
        },
        {
          kind: "quiz",
          title: "Copy an order with a list in it",
          question: "What does this print?",
          code: {
            lang: "js",
            src: 'const order = { id: 7, items: ["tea"] }\nconst copy = { ...order }\ncopy.items.push("cake")\nconsole.log(order.items.length)',
          },
          options: ["1", "It's an error", "2"],
          answer: 2,
          why: "The three dots make a new order object, but the field `items` holds an array, and only the reference to it is copied. So both orders share one array, and cake is in both. To prevent that, copy the array too: `items: [...order.items]`",
        },
      ],
    },
    {
      slug: "take-apart",
      title: "Take fields out of an object",
      summary:
        "Put fields in their own variables, and copy an object with one change",
      blocks: [
        {
          kind: "read",
          title: "Destructuring puts fields in variables",
          body: "When you need `order.name` and `order.total` a few times, it's handy to put them in variables of their own. Destructuring does that in one line. The names of the fields go between curly braces, left of the equals sign, and the object goes to the right.\n\nSo `const { name, total } = order` makes the variable `name` with the value of `order.name`, and `total` with the value of `order.total`. You have to use the names of the fields, but you can pick only the ones you need, in any order. The object itself doesn't change.\n\nIt also works in the parameters of a function. `line` is called with a whole order, and takes `name` and `total` out of it right away.",
          code: {
            lang: "js",
            src: 'const order = { id: 7, name: "Ana", total: 40 }\nconst { name, total } = order\nconsole.log(name, total) // Ana 40\n\nconst line = ({ name, total }) => `${name}: ${total}`\nconsole.log(line(order)) // Ana: 40',
          },
        },
        {
          kind: "write",
          title: "Get the city and zip code of an address",
          prompt:
            "The last line prints a shipping label with `zip` and `city`, but those variables don't exist yet. Make them, with the values of these two fields of `address`",
          lang: "js",
          before:
            'const address = {\n  street: "Jalan Mawar 5",\n  city: "Bogor",\n  zip: "16111",\n}',
          after: "console.log(`${zip} ${city}`)",
          solution: "const { zip, city } = address",
          expected: "16111 Bogor",
          cases: [
            {
              when: "it goes to Malang",
              before:
                'const address = {\n  street: "Jalan Melati 2",\n  city: "Malang",\n  zip: "65111",\n}',
              expected: "65111 Malang",
            },
          ],
          hints: [
            "Two variables are missing. Both have the same name as a field of address",
            "In the reading step, one line takes two fields out of an order. You can do the same with an address",
            "Write const, then zip and city between curly braces, an equals sign, and address",
          ],
        },
        {
          kind: "read",
          title: "Copy an object and change one field",
          body: "You often need an object that's almost the same as another one, with only one field changed, while the old object stays as it is. For that you copy it with three dots, and write the changed field behind them.\n\nIn the code, `{ ...user, city: \"Malang\" }` first gets all fields of `user`, so also `city` with the value Bogor. After that comes `city` again, with Malang. When a field is in there twice, the last value counts. So `moved` has the name Ana and the city Malang, and `user` still has Bogor.\n\nThat's why the three dots come first, and your change comes after them.",
          code: {
            lang: "js",
            src: 'const user = { name: "Ana", city: "Bogor" }\nconst moved = { ...user, city: "Malang" }\n\nconsole.log(moved.name, moved.city) // Ana Malang\nconsole.log(user.city) // Bogor',
          },
        },
        {
          kind: "quiz",
          title: "When the three dots come last",
          question: "The order isn't paid yet. What does this print?",
          code: {
            lang: "js",
            src: "const order = { id: 7, paid: false }\nconst done = { paid: true, ...order }\nconsole.log(done.paid)",
          },
          options: ["false", "true", "It's an error, paid is there twice"],
          answer: 0,
          why: "`done` first gets `paid: true`. Then the three dots add all fields of `order`, and `paid: false` is one of them. The last value counts, so `done.paid` is `false`. Put `...order` first, and `paid: true` after it",
        },
        {
          kind: "write",
          title: "Mark an order as paid",
          prompt:
            "Write the inside of `pay`. It returns an order with the same fields as the one that came in, but with `paid` set to true. The order that came in has to stay unpaid",
          lang: "js",
          before: "function pay(order) {",
          after:
            '}\n\nconst order = { id: 7, name: "Ana", paid: false }\nconst done = pay(order)\nconsole.log(done.name, done.paid)\nconsole.log(order.paid)',
          solution: "  return { ...order, paid: true }",
          expected: "Ana true\nfalse",
          cases: [
            {
              when: "the order has a total too",
              after:
                '}\n\nconst order = { id: 8, name: "Budi", total: 25, paid: false }\nconst done = pay(order)\nconsole.log(done.name, done.total, done.paid)\nconsole.log(order.paid)',
              expected: "Budi 25 true\nfalse",
            },
          ],
          hints: [
            "At the end there are two orders: the old one, and a new one that's almost the same",
            "In the reading step, Ana's object was copied with another city. This is the same, with another field",
            "Return new curly braces, with the three dots and order first, and then paid: true",
          ],
        },
        {
          kind: "write",
          title: "Change the count of one item",
          prompt:
            "Someone changes how many they want of one item. Write the inside of `setCount`. It returns a new cart in which the item with that `id` has the new `count`, and all other items are the same. The old cart and the items in it have to stay as they were",
          lang: "js",
          before: "function setCount(cart, id, count) {",
          after:
            '}\n\nconst cart = [\n  { id: 1, name: "Tea", count: 1 },\n  { id: 2, name: "Cake", count: 1 },\n]\nfor (const { name, count } of setCount(cart, 2, 5)) {\n  console.log(name, count)\n}\nconsole.log(cart[1].count)',
          solution:
            "  return cart.map((item) => {\n    if (item.id !== id) return item\n    return { ...item, count: count }\n  })",
          expected: "Tea 1\nCake 5\n1",
          cases: [
            {
              when: "it's the first item, and items have a price too",
              after:
                '}\n\nconst cart = [\n  { id: 1, name: "Tea", price: 8, count: 2 },\n  { id: 2, name: "Cake", price: 15, count: 3 },\n]\nfor (const { id, name, price, count } of setCount(cart, 1, 9)) {\n  console.log(id, name, price, count)\n}\nconsole.log(cart[0].count)',
              expected: "1 Tea 8 9\n2 Cake 15 3\n2",
            },
          ],
          hints: [
            "The new cart has as many items as the old one. Which method gives you that?",
            "Items with another id can go into the new cart as they are. For the one with the right id, you make a copy with one field changed",
            "In map, return the item itself when item.id !== id. Below that, return a copy of it with three dots, and with count: count at the end",
          ],
        },
      ],
    },
    {
      slug: "closures",
      title: "Closures",
      summary: "Make functions that remember values between calls",
      blocks: [
        {
          kind: "read",
          title: "A function keeps the variables around it",
          body: "A function can use the variables of the place where it was made. When that's inside another function, it keeps those variables, even after the outer function is done. A function with the variables it keeps is called a closure.\n\nIn the code, `makeCounter` makes the variable `count` and returns a function that adds 1 to it. `front` is that function. Each call of `front` uses the same `count`, so the first call gives 1 and the second gives 2.\n\nIn the drawing, `front` is a courier, and his backpack holds what the function keeps. It's the variable itself that's in there, not a copy of its value. And every call of `makeCounter` makes a new `count`, for a new function.",
          figure: "backpack",
          code: {
            lang: "js",
            src: "function makeCounter() {\n  let count = 0\n  return () => {\n    count = count + 1\n    return count\n  }\n}\n\nconst front = makeCounter()\nconsole.log(front()) // 1\nconsole.log(front()) // 2",
          },
        },
        {
          kind: "trace",
          title: "Two counters from one function",
          prompt:
            "`makeCounter` gives back a function that counts. `front` and `back` count the visitors of two doors. Fill in the values",
          code: {
            lang: "js",
            src: "function makeCounter() {\n  let count = 0\n  return () => {\n    count = count + 1\n    return count\n  }\n}\n\nconst front = makeCounter()\nconst back = makeCounter()\nconst a = front()\nconst b = front()\nconst c = back()",
          },
          watch: ["count", "a", "b", "c"],
          asks: [
            {
              line: 4,
              round: 1,
              value: "count",
              why: "`front` still has the `count` that was made when `makeCounter` ran for it. It was 0, and this line makes it one higher",
            },
            {
              line: 4,
              round: 2,
              value: "count",
              why: "It's `front` again, so it's the same `count` as in the call before. It kept its value in between",
            },
            {
              line: 4,
              round: 3,
              value: "count",
              why: "This is `back`. `makeCounter` ran a second time for it, so it has a `count` of its own, and nobody added to that one yet",
            },
            {
              line: 13,
              value: "c",
              why: "`c` gets what `back` returned, and that's the `count` of `back` only",
            },
          ],
        },
        {
          kind: "write",
          title: "Make a function that adds a fee",
          prompt:
            "`addFee` gets a `fee` and returns a function. That function gets a price and returns the price plus the fee. So `addFee(5)` gives a function that adds 5 to every price. Write the inside of `addFee`",
          lang: "js",
          before: "function addFee(fee) {",
          after:
            "}\n\nconst withDelivery = addFee(5)\nconst withGiftWrap = addFee(2)\nconsole.log(withDelivery(20))\nconsole.log(withGiftWrap(20))",
          solution: "  return (price) => price + fee",
          expected: "25\n22",
          cases: [
            {
              when: "the fee is 100",
              after:
                "}\n\nconst abroad = addFee(100)\nconsole.log(abroad(1), abroad(2))",
              expected: "101 102",
            },
          ],
          hints: [
            "When addFee is called, there's no price yet. So it can't return a sum. What can it return?",
            "It returns a function that has a parameter for the price. That function can still use fee, because it was made inside addFee",
            "Return an arrow function that gets price and returns price + fee",
          ],
        },
        {
          kind: "quiz",
          title: "The variable changes afterwards",
          question:
            "`name` gets a new value after the function was made. What does this print?",
          code: {
            lang: "js",
            src: 'let name = "Ana"\nconst greet = () => `Hi, ${name}`\nname = "Budi"\nconsole.log(greet())',
          },
          options: ["Hi, Ana", "Hi, Budi", "Hi, undefined"],
          answer: 1,
          why: "The function keeps the variable `name`, and not the value it had when the function was made. It reads the variable when it's called. By then `name` is Budi",
        },
        {
          kind: "write",
          title: "Give out ticket numbers",
          prompt:
            "In a big hall, every counter gives its visitors numbers. Write the inside of `makeTickets`. It returns a function that gives the next number each time it's called. The first number is `start` itself, and every counter has its own numbers",
          lang: "js",
          before: "function makeTickets(start) {",
          after:
            "}\n\nconst food = makeTickets(1)\nconst drinks = makeTickets(500)\nconsole.log(food(), food())\nconsole.log(drinks())\nconsole.log(food())",
          solution:
            "  let next = start\n  return () => {\n    const mine = next\n    next = next + 1\n    return mine\n  }",
          expected: "1 2\n500\n3",
          cases: [
            {
              when: "it starts at 10",
              after:
                "}\n\nconst games = makeTickets(10)\nconsole.log(games(), games(), games())",
              expected: "10 11 12",
            },
          ],
          hints: [
            "Between two calls, the function has to remember which number comes next. Where do you keep that?",
            "Keep it in a variable outside the function you return, but inside makeTickets. Inside the returned function it would start over at every call. And the first number is start, not start + 1",
            "Keep the next number in a let. The function you return puts that number in a const, adds 1 to the let, and returns the const",
          ],
        },
        {
          kind: "write",
          title: "Run a function only once",
          prompt:
            "Someone presses Pay twice, and the shop takes the money twice. Write the inside of `once`. It gets a function `action`, and returns a function that calls `action` the first time. When that one is called again, nothing happens",
          lang: "js",
          before: "function once(action) {",
          after:
            '}\n\nconst pay = once(() => console.log("Paid"))\npay()\npay()\npay()',
          solution:
            "  let done = false\n  return () => {\n    if (!done) {\n      done = true\n      action()\n    }\n  }",
          expected: "Paid",
          cases: [
            {
              when: "there are two buttons",
              after:
                '}\n\nconst send = once(() => console.log("Sent"))\nconst save = once(() => console.log("Saved"))\nsend()\nsave()\nsend()\nsave()',
              expected: "Sent\nSaved",
            },
            {
              when: "nobody presses it",
              after: '}\n\nconst pay = once(() => console.log("Paid"))',
              expected: "",
            },
          ],
          hints: [
            "What does the returned function have to remember, so that it knows if this is the first call?",
            "Keep true or false in a let outside the function you return. When does it have to change?",
            "Start with let done = false. Return a function that checks !done, and in that if makes done true and calls action()",
          ],
        },
      ],
    },
    {
      slug: "errors",
      title: "Throw and catch errors",
      summary: "Stop when something is wrong, and decide what happens then",
      blocks: [
        {
          kind: "read",
          title: "throw stops the code, and catch handles it",
          body: "Sometimes a function can't do its job, for example when a customer pays too little. With `throw` you stop it and say why. `new Error(...)` makes an error, and your text goes in its field `message`.\n\n`throw` ends the function right there. The function that called it stops too, and so on, until the code is inside a `try`. Then the code in `catch` runs and gets the error, and the program goes on below it. Without any `try`, the whole program stops.\n\nIn the code, 5 is less than 20, so `change` throws an error and never gets to its `return`. The `console.log` in the `try` prints nothing. Then `catch` prints the message, and after that Next, please is printed.",
          code: {
            lang: "js",
            src: 'function change(price, cash) {\n  if (cash < price) throw new Error("Not enough cash")\n  return cash - price\n}\n\ntry {\n  console.log(change(20, 5))\n} catch (error) {\n  console.log(error.message) // Not enough cash\n}\nconsole.log("Next, please") // Next, please',
          },
        },
        {
          kind: "quiz",
          title: "Which lines still run after a throw",
          question: "Which letters does this print?",
          code: {
            lang: "js",
            src: 'try {\n  console.log("a")\n  throw new Error("no")\n  console.log("b")\n} catch (error) {\n  console.log("c")\n}\nconsole.log("d")',
          },
          options: ["a c", "a b c d", "a c d"],
          answer: 2,
          why: "a is printed first. Then `throw` stops the `try`, so b is skipped. `catch` prints c. The error is handled now, so the program goes on below it and prints d too",
        },
        {
          kind: "write",
          title: "Refuse an empty order",
          prompt:
            "An order without items can't be shipped. Write the first line of `ship`. When `items` is empty, the function has to stop there with an error that has the message `Empty order`. Any other order is shipped as before",
          lang: "js",
          before: "function ship(order) {",
          after:
            '  return `Shipping ${order.items.length}`\n}\n\ntry {\n  console.log(ship({ items: ["tea"] }))\n  console.log(ship({ items: [] }))\n} catch (error) {\n  console.log(`Stopped: ${error.message}`)\n}',
          solution:
            '  if (order.items.length === 0) throw new Error("Empty order")',
          expected: "Shipping 1\nStopped: Empty order",
          cases: [
            {
              when: "the order has 3 items",
              after:
                '  return `Shipping ${order.items.length}`\n}\n\nconsole.log(ship({ items: ["a", "b", "c"] }))',
              expected: "Shipping 3",
            },
            {
              when: "someone calls the driver right after it",
              after:
                '  return `Shipping ${order.items.length}`\n}\n\ntry {\n  ship({ items: [] })\n  console.log("The driver is on the way")\n} catch (error) {\n  console.log(`Stopped: ${error.message}`)\n}',
              expected: "Stopped: Empty order",
            },
          ],
          hints: [
            "Two orders come in, and only one of them has a problem. How can you see that in its items?",
            "In the reading step, the function stops when there isn't enough cash. Do that here too. With only a return, the code that called ship would think that the order was sent",
            "If order.items.length is 0, throw a new Error with that message",
          ],
        },
        {
          kind: "write",
          title: "Go on after a bad order",
          prompt:
            "`lineOf` makes a line of text for an order, but it throws an error when something is wrong with it. Print the line of every order in `orders`. For an order with an error, print its `id`, a colon and the message of the error, and then go on with the next order",
          lang: "js",
          before:
            'function lineOf(order) {\n  if (order.total === undefined) throw new Error("no total")\n  return `${order.id}: ${order.total}`\n}\n\nconst orders = [{ id: 7, total: 40 }, { id: 8 }, { id: 9, total: 25 }]',
          solution:
            "for (const order of orders) {\n  try {\n    console.log(lineOf(order))\n  } catch (error) {\n    console.log(`${order.id}: ${error.message}`)\n  }\n}",
          expected: "7: 40\n8: no total\n9: 25",
          cases: [
            {
              when: "the first two are bad",
              before:
                'function lineOf(order) {\n  if (order.total === undefined) throw new Error("no total")\n  return `${order.id}: ${order.total}`\n}\n\nconst orders = [{ id: 1 }, { id: 2 }, { id: 3, total: 5 }]',
              expected: "1: no total\n2: no total\n3: 5",
            },
            {
              when: "lineOf stops for another reason",
              before:
                'function lineOf(order) {\n  if (order.id > 100) throw new Error("unknown id")\n  return `${order.id}: ${order.total}`\n}\n\nconst orders = [{ id: 7, total: 40 }, { id: 200, total: 5 }, { id: 9, total: 25 }]',
              expected: "7: 40\n200: unknown id\n9: 25",
            },
          ],
          hints: [
            "After a catch, the program goes on below it. Here it has to go on with the next order",
            "When an error ends the loop, the other orders are never printed. So does the try go around the loop, or inside it?",
            "Loop over orders. In the loop, print lineOf(order) inside a try, and in the catch print order.id and error.message",
          ],
        },
        {
          kind: "essay",
          title: "Explain what an empty catch does",
          question:
            "Customers saw red error messages in a shop, so a teammate changed the code to `try { save(order) } catch {}`. The messages are gone. But now some customers say their order never arrived, and nobody at the shop knew about it. What does that empty `catch` do, and what would you do with the error instead?",
          points: [
            "The empty catch swallows the error: saving still fails, but the code goes on as if it worked and nobody finds out",
            "Do something with the error, like telling the customer it failed, writing it down where the team sees it or trying again, or don't catch it here so someone else can",
          ],
          sample:
            "The empty catch hides the error, but it doesn't solve anything. Saving still fails, and the code goes on as if it worked. So the customer thinks the order is fine, and the shop doesn't hear about it. I'd tell the customer that the order wasn't saved, so they can try again. I'd also write the error to a log, so we can find the cause. If this code can't do anything useful with the error, it's better not to catch it here at all.",
        },
      ],
    },
    {
      slug: "modules",
      title: "Split code into files",
      summary:
        "Share functions and values between files with export and import",
      blocks: [
        {
          kind: "read",
          title: "export and import connect files",
          body: "In one long file it gets hard to find anything, so programs are split into several files. Such a file is called a module.\n\nWhat you make in a module can only be used in that same file. To use it somewhere else too, you put `export` in front of it, and the other file gets it with `import`.\n\nThe code shows two files. `prices.js` has a `fee`, and a function `withFee` that adds it to a price. Only `withFee` has `export`. `main.js` gets that function with `import`: its name goes between curly braces, and the file comes after `from`. `./` means that the file is in the same folder. After that, `main.js` can call `withFee` like a function of its own.",
          code: {
            lang: "js",
            src: '// prices.js\nconst fee = 5\nexport const withFee = (price) => price + fee\n\n// main.js\nimport { withFee } from "./prices.js"\nconsole.log(withFee(20)) // 25',
          },
        },
        {
          kind: "write",
          title: "Import a function from another file",
          prompt:
            "`money.js` has a function `format` that writes an amount of money the way this shop does. Get it from that file, so that the last line works",
          lang: "js",
          files: [
            {
              name: "money.js",
              src: "export const format = (amount) => `Rp ${amount}`",
            },
          ],
          after: "console.log(format(45000))",
          solution: 'import { format } from "./money.js"',
          expected: "Rp 45000",
          cases: [
            {
              when: "the shop moves to dollars",
              files: [
                {
                  name: "money.js",
                  src: "export const format = (amount) => `$${amount}`",
                },
              ],
              expected: "$45000",
            },
          ],
          hints: [
            "The function is already exported by the other file. This file only has to import it",
            "main.js in the reading step has one line for this. It says which name it needs, and from which file",
            'Write import, then format between curly braces, then from and "./money.js"',
          ],
        },
        {
          kind: "write",
          title: "Export a function for another file",
          prompt:
            "This time you write the other file, `offers.js`. `main.js` imports `forMembers` from it. Write that function: it gets a price and returns a price that's 10 lower",
          lang: "js",
          file: "offers.js",
          files: [
            {
              name: "main.js",
              src: 'import { forMembers } from "./offers.js"\n\nconsole.log(forMembers(50))',
            },
          ],
          solution: "export const forMembers = (price) => price - 10",
          expected: "40",
          needs: {
            match: /\bexport\b/,
            say: "It works here, but in a browser another file can only import what has export in front of it",
          },
          cases: [
            {
              when: "the price is 99",
              files: [
                {
                  name: "main.js",
                  src: 'import { forMembers } from "./offers.js"\n\nconsole.log(forMembers(99))',
                },
              ],
              expected: "89",
            },
          ],
          hints: [
            "Write the function first. Can main.js use it already?",
            "What you make in a file stays in that file, unless you mark it for other files. In the reading step, prices.js does that with withFee",
            "Write export in front of the const, or in front of the function",
          ],
        },
        {
          kind: "quiz",
          title: "Use a variable from another file",
          question: "What does `main.js` print?",
          code: {
            lang: "js",
            src: '// stock.js\nlet left = 5\nexport const sell = () => {\n  left = left - 1\n}\n\n// main.js\nimport { sell } from "./stock.js"\nsell()\nconsole.log(left)',
          },
          options: ["It's an error", "4", "5"],
          answer: 0,
          why: "`left` has no `export`, so `main.js` doesn't know that name, and the last line stops with an error. `sell` can still change `left`, because the function was made in `stock.js`. It's a closure, so it keeps the variables of its own file",
        },
        {
          kind: "write",
          title: "Print orders with two other files",
          prompt:
            "Print one line for every order: the name, a colon, and the total written with `format`. The orders are in `orders.js`, and `format` is in `money.js`",
          lang: "js",
          files: [
            {
              name: "orders.js",
              src: 'export const orders = [\n  { name: "Ana", total: 40 },\n  { name: "Budi", total: 25 },\n]',
            },
            {
              name: "money.js",
              src: "export const format = (amount) => `Rp ${amount}`",
            },
          ],
          solution:
            'import { orders } from "./orders.js"\nimport { format } from "./money.js"\n\nfor (const order of orders) {\n  console.log(`${order.name}: ${format(order.total)}`)\n}',
          expected: "Ana: Rp 40\nBudi: Rp 25",
          cases: [
            {
              when: "Citra is the only one who ordered",
              files: [
                {
                  name: "orders.js",
                  src: 'export const orders = [{ name: "Citra", total: 9 }]',
                },
              ],
              expected: "Citra: Rp 9",
            },
          ],
          hints: [
            "You need something from two files, so start with two lines that import",
            "One file gives you the array with orders, and the other a function for the amounts. After that you need a loop over the orders",
            "Import orders and format. Loop over orders, and print the name, a colon and format(order.total)",
          ],
        },
      ],
    },
    {
      slug: "promises",
      title: "Promises",
      summary: "Work with a value that only arrives later",
      blocks: [
        {
          kind: "read",
          title: "A promise stands for a value that comes later",
          body: "Asking a server for something takes time, and JavaScript doesn't stop your code for that. `loadOrder(7)` gives you a promise right away: an object that stands for a value that comes later.\n\nWith `.then` you give the promise a function. It runs when the value is there, and gets that value. The function in `.catch` runs when it goes wrong, and gets the error.\n\nIn the code, ask is printed first. While the order is loading, the code goes on to the last line and prints go on. Ana comes last.\n\nIn the drawing, Ana orders food and gets a ticket with a number. The ticket is the promise, and the food is the value. She can do something else until her number comes up.",
          figure: "ticket",
          code: {
            lang: "js",
            src: 'console.log("ask")\nloadOrder(7)\n  .then((order) => console.log(order.name))\n  .catch((error) => console.log(error.message))\nconsole.log("go on")\n\n// Prints ask, then go on, then Ana',
          },
        },
        {
          kind: "quiz",
          title: "The order in which lines are printed",
          question: "What does this print, from first to last?",
          code: {
            lang: "js",
            src: "console.log(1)\nloadOrder(7).then(() => console.log(2))\nconsole.log(3)",
          },
          options: ["1 2 3", "1 3 2", "2 1 3"],
          answer: 1,
          why: "1 is printed first. The next line only starts loading the order, and says what to do when it's there. The code doesn't wait for that, so 3 comes next. When the order has arrived, 2 is printed",
        },
        {
          kind: "write",
          title: "Print the name on an order",
          prompt:
            "`loadOrder` gets the id of an order and returns a promise for that order. Print the `name` on order 7. You don't have to open `shop.js` for this. The server needs a second, but in this exercise that second goes by at once",
          lang: "js",
          files: SHOP,
          before: 'import { loadOrder } from "./shop.js"',
          solution:
            "loadOrder(7).then((order) => {\n  console.log(order.name)\n})",
          expected: "Ana",
          cases: [
            {
              when: "order 7 is from Siti",
              files: OTHER_SHOP,
              expected: "Siti",
            },
          ],
          hints: [
            "loadOrder doesn't return the order itself, but a promise. The order comes later",
            "You have to say what happens when the order is there. In the reading step, a function does that",
            "Call .then on loadOrder(7), with a function that gets the order and prints order.name",
          ],
        },
        {
          kind: "quiz",
          title: "Use the value below .then",
          question:
            "Someone wants to use the name outside of `.then`, so they put it in a variable. What does this print?",
          code: {
            lang: "js",
            src: 'let name = "nobody"\nloadOrder(7).then((order) => {\n  name = order.name\n})\nconsole.log(name)',
          },
          options: ["nobody", "Ana", "undefined"],
          answer: 0,
          why: "The last line runs right away, while the order is still loading. At that moment `name` is still nobody. It becomes Ana later, but by then the line that prints it has already run. So code that needs the order has to go inside `.then`",
        },
        {
          kind: "write",
          title: "Show a message when loading fails",
          prompt:
            "Write the inside of `show`. It loads the order with this `id` and prints the name on it. When loading fails, like for order 99, which doesn't exist, it prints `Sorry:` and the message of the error",
          lang: "js",
          files: SHOP,
          before:
            'import { loadOrder } from "./shop.js"\n\nfunction show(id) {',
          after: "}\n\nshow(7)\nshow(99)",
          solution:
            "  loadOrder(id)\n    .then((order) => console.log(order.name))\n    .catch((error) => console.log(`Sorry: ${error.message}`))",
          expected: "Ana\nSorry: No order 99",
          cases: [
            {
              when: "the server is too busy for order 12, and 8 comes after it",
              files: OTHER_SHOP,
              after: "}\n\nshow(12)\nshow(8)",
              expected: "Sorry: Server is busy\nDodi",
            },
          ],
          hints: [
            "A promise can end in two ways: the order arrives, or there's an error. You need a function for both",
            "A try and catch around it doesn't help, because the error comes later, when the try is already done. The promise has its own way to give you the error",
            "Put .catch right behind .then, in one chain, so that it also gets the errors from there. Its function gets the error, and prints Sorry: with error.message",
          ],
        },
      ],
    },
    {
      slug: "await",
      title: "Wait with await",
      summary: "Write code that waits from top to bottom, without .then",
      blocks: [
        {
          kind: "read",
          title: "await pauses a function until the value is there",
          body: "With `.then` inside `.then`, code gets hard to read. With `await` you write the same thing from top to bottom. `await loadOrder(id)` pauses the function until the promise is ready, and then gives you the value itself. So here, `order` is the order and not a promise.\n\nA function that uses `await` has to be marked with `async`. Such a function always returns a promise itself. In a module, you can also use `await` outside of functions.\n\nOnly this function pauses, and the rest of the program goes on. In the code, `show(7)` starts loading the order. While it waits, the line below it already runs. That's why go on is printed before Ana.",
          code: {
            lang: "js",
            src: 'async function show(id) {\n  const order = await loadOrder(id)\n  console.log(order.name)\n}\n\nshow(7)\nconsole.log("go on")\n\n// Prints go on, then Ana',
          },
        },
        {
          kind: "write",
          title: "Find the email address for an order",
          prompt:
            "A shop wants to email the person who placed an order. The order only has a `userId`. `loadUser` gets that id and returns a promise for the user, who has an `email`. Write the inside of `emailFor`: it gets the `id` of an order, and returns the email address",
          lang: "js",
          files: SHOP,
          before:
            'import { loadOrder, loadUser } from "./shop.js"\n\nasync function emailFor(id) {',
          after: "}\n\nconsole.log(await emailFor(7))",
          solution:
            "  const order = await loadOrder(id)\n  const user = await loadUser(order.userId)\n  return user.email",
          expected: "ana@mail.com",
          cases: [
            {
              when: "it's order 8",
              after: "}\n\nconsole.log(await emailFor(8))",
              expected: "budi@mail.com",
            },
          ],
          hints: [
            "You can only ask for the user when you know whose order it is. So what do you have to load first?",
            "You ask the server two things, one after the other. Both give a promise, so you wait for both",
            "Put await loadOrder(id) in order. Then put await loadUser(order.userId) in user, and return user.email",
          ],
        },
        {
          kind: "quiz",
          title: "Load an order without await",
          question: "What does `show(7)` print?",
          code: {
            lang: "js",
            src: "async function show(id) {\n  const order = loadOrder(id)\n  console.log(order.name)\n}",
          },
          options: ["Ana", "It's an error", "undefined"],
          answer: 2,
          why: "Without `await`, `order` is still the promise and not the order. A promise has no field `name`, so you get `undefined`, without an error. When you see undefined where you expect a value from a server, check if you forgot `await`",
        },
        {
          kind: "quiz",
          title: "What an async function returns",
          question:
            "The total of order 7 is 40. What happens on the last line?",
          code: {
            lang: "js",
            src: "async function totalOf(id) {\n  const order = await loadOrder(id)\n  return order.total\n}\n\nconst total = totalOf(7)\nconsole.log(total === 40)",
          },
          options: [
            "It prints true, totalOf already waited",
            "It prints false, total is a promise",
            "It waits a second, then prints true",
          ],
          answer: 1,
          why: "An `async` function always returns a promise, even though it ends with `return order.total`. So `total` is a promise here, and a promise isn't the same as 40. The code that calls `totalOf` has to use `await` too",
        },
        {
          kind: "write",
          title: "Handle an order that can't be loaded",
          prompt:
            "When a promise fails, `await` throws its error. Write the inside of `nameOn`. It returns the name on the order with this `id`, or the text `Unknown order` when that order can't be loaded",
          lang: "js",
          files: SHOP,
          before:
            'import { loadOrder } from "./shop.js"\n\nasync function nameOn(id) {',
          after:
            "}\n\nconsole.log(await nameOn(8))\nconsole.log(await nameOn(99))",
          solution:
            '  try {\n    const order = await loadOrder(id)\n    return order.name\n  } catch (error) {\n    return "Unknown order"\n  }',
          expected: "Budi\nUnknown order",
          cases: [
            {
              when: "order 9 is gone and 7 is from Siti",
              files: OTHER_SHOP,
              after:
                "}\n\nconsole.log(await nameOn(9))\nconsole.log(await nameOn(7))",
              expected: "Unknown order\nSiti",
            },
          ],
          hints: [
            "The error is thrown on the line with await. You know how to catch an error that's thrown",
            "Put the line with await inside a try. What does the function have to return when it ends up in the catch?",
            'In the try, await loadOrder(id) and return the name of the order. In the catch, return "Unknown order"',
          ],
        },
      ],
    },
    {
      slug: "together",
      title: "Wait for several promises at once",
      summary: "Load many things at the same time with Promise.all",
      blocks: [
        {
          kind: "read",
          title: "Promise.all waits for many promises at once",
          body: "When you load two orders one after the other, and each takes a second, you wait two seconds. When you ask for both before you start waiting, the server works on both at the same time. Then you wait about one second.\n\n`Promise.all` gets an array of promises, and returns one promise for all of them. With `await` you get an array with the values, in the same order as the promises. When one of them fails, `Promise.all` fails too, with that error.\n\nIn the second part of the code, `map` calls `loadOrder` for every id. That starts all the loading, and gives an array of promises called `tickets`. Then `await Promise.all(tickets)` waits for all of them together.",
          code: {
            lang: "js",
            src: "// Two seconds\nconst first = await loadOrder(7)\nconst second = await loadOrder(8)\n\n// One second\nconst ids = [7, 8]\nconst tickets = ids.map((id) =>\n  loadOrder(id)\n)\nconst both = await Promise.all(tickets)\nconsole.log(both.length) // 2",
          },
        },
        {
          kind: "write",
          title: "Load three orders in one second",
          prompt:
            "Load the orders of all `ids`, and put them in the array `orders`, in the same order as the ids. The server needs a second for each order. `Date.now()` gives the time in milliseconds, so the last line prints how long the loading took. It has to be one second, for any number of ids",
          lang: "js",
          files: SHOP,
          before:
            'import { loadOrder } from "./shop.js"\n\nconst ids = [7, 8, 9]\nconst start = Date.now()',
          after:
            "for (const order of orders) {\n  console.log(order.name)\n}\nconsole.log(`${Date.now() - start} ms`)",
          solution:
            "const orders = await Promise.all(\n  ids.map((id) => loadOrder(id))\n)",
          expected: "Ana\nBudi\nCitra\n1000 ms",
          cases: [
            {
              when: "it's orders 9 and 7",
              before:
                'import { loadOrder } from "./shop.js"\n\nconst ids = [9, 7]\nconst start = Date.now()',
              expected: "Citra\nAna\n1000 ms",
            },
          ],
          hints: [
            "You're only fast enough when every order is asked for before you wait for the first one",
            "You have an array of ids, and you need an array of promises that's just as long. Which method makes that?",
            "Call loadOrder(id) for every id with ids.map. Give the result to Promise.all, await that, and keep it in orders",
          ],
        },
        {
          kind: "quiz",
          title: "Two awaits below each other",
          question:
            "Each order takes the server one second. How long does it take until the last line prints something?",
          code: {
            lang: "js",
            src: "const a = loadOrder(7)\nconst b = loadOrder(8)\nconst first = await a\nconst second = await b\nconsole.log(first.total + second.total)",
          },
          options: [
            "Two seconds, there are two awaits",
            "No time, nothing waits for the server",
            "One second, both were asked for at the start",
          ],
          answer: 2,
          why: "Calling `loadOrder` is what starts the loading, and both calls come before the first `await`. So both orders load during the same second. When `a` is ready, `b` is ready too, and the second `await` hardly has to wait. `Promise.all` is still better, because it also tells you right away when one of them fails",
        },
        {
          kind: "quiz",
          title: "When you can't load at the same time",
          question: "Which of these do you have to load one after the other?",
          options: [
            "The weather and the news for a home page",
            "An order, and then the user whose id is in it",
            "The photos of ten products",
          ],
          answer: 1,
          why: "You need the id of the user to load them, and that id is in the order. So the order has to be there first. The weather and the news don't need anything from each other, and the ten photos don't either, so those can load at the same time",
        },
        {
          kind: "write",
          title: "Keep the other orders when one fails",
          prompt:
            "Order 99 doesn't exist, and because of that `Promise.all` fails for the whole list. Write the inside of `loadSafe`, so that it never fails. It returns the order with this `id`, or `null` when it can't be loaded. `null` is a value that means there's nothing here on purpose",
          lang: "js",
          files: SHOP,
          before:
            'import { loadOrder } from "./shop.js"\n\nasync function loadSafe(id) {',
          after:
            '}\n\nconst ids = [7, 99, 8]\nconst found = await Promise.all(ids.map((id) => loadSafe(id)))\nfor (const order of found) {\n  if (order === null) console.log("missing")\n  else console.log(order.name)\n}',
          solution:
            "  try {\n    return await loadOrder(id)\n  } catch (error) {\n    return null\n  }",
          expected: "Ana\nmissing\nBudi",
          cases: [
            {
              when: "none of them exist",
              after:
                "}\n\nconst found = await Promise.all([loadSafe(1), loadSafe(2)])\nconsole.log(found)",
              expected: "[null,null]",
            },
          ],
          hints: [
            "Promise.all only fails when one of its promises fails. So make sure that the promise of loadSafe never does",
            "Catch the error inside loadSafe, and return something else there. The await has to be inside the try, because otherwise the error comes when the function has already left it",
            "In the try, return await loadOrder(id). In the catch, return null",
          ],
        },
        {
          kind: "essay",
          title: "Explain why a page loads slowly",
          question:
            "A teammate made a page with 20 products. It loads them in a `for...of` loop, with an `await` inside the loop. Each product takes a second, and visitors leave before the page is done. The products have nothing to do with each other. Why is the page so slow, and what would you change?",
          points: [
            "The await in the loop makes each product wait until the one before it is done, so the times add up to about 20 seconds",
            "Start all the loads first and then wait for all of them together, for example with Promise.all, so it takes about as long as the slowest one",
          ],
          sample:
            "The await in the loop waits until a product has arrived, and only then does the loop ask for the next one. So the times add up: 20 products of one second each take 20 seconds. The products don't need anything from each other, so they can load at the same time. I'd use map to call the load function for every product, which gives an array of promises, and wait for all of them with Promise.all. Then it takes about as long as the slowest product, around one second. Twenty requests at once isn't too many for a server.",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The order report",
      summary: "Load orders, keep going when one fails, and report the totals",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Ana wants a report every Monday",
          body: "Ana's kiosk also takes orders online now. Every Monday she wants a report with the orders that came in, and how much each one is worth. Canceled orders don't count.\n\nRight now she looks up every order by hand. The server is slow, and it only gives one order at a time. Sometimes an order can't be loaded at all. Then she wants to see in the report which one it was, and still get all the others.\n\nIn this checkpoint you write that report in five parts. You load one order safely, load all of them at once, and work out the totals. Then you make a filter for big orders, and at the end you print the report.",
        },
        {
          kind: "write",
          title: "Load one order without failing",
          prompt:
            "`loadOrder` returns a promise for one order, and that promise can fail. Write the inside of `tryLoad`, so that it never fails. It returns the order. When the order can't be loaded, it returns an object with two fields: the `id`, and `problem` with the message of the error",
          lang: "js",
          files: KIOSK,
          before:
            'import { loadOrder } from "./shop.js"\n\nasync function tryLoad(id) {',
          after:
            "}\n\nconst good = await tryLoad(7)\nconsole.log(good.name, good.problem)\nconst bad = await tryLoad(9)\nconsole.log(bad.id, bad.problem)",
          solution:
            "  try {\n    return await loadOrder(id)\n  } catch (error) {\n    return { id: id, problem: error.message }\n  }",
          expected: "Ana undefined\n9 No order 9",
          cases: [
            {
              when: "the server is too busy for order 8",
              files: OTHER_KIOSK,
              after:
                "}\n\nconst good = await tryLoad(10)\nconsole.log(good.name, good.problem)\nconst bad = await tryLoad(8)\nconsole.log(bad.id, bad.problem)",
              expected: "Gita undefined\n8 Server is busy",
            },
          ],
          hints: [
            "This can end in two ways, and in both of them the function has to return an object",
            "When a promise fails, the await throws its error. Catch it inside this function",
            "In a try, return await loadOrder(id). In the catch, return an object with id, and with problem: error.message",
          ],
        },
        {
          kind: "write",
          title: "Load all orders at once",
          prompt:
            "Every order takes a second, and Ana doesn't want to wait a second for each of them. Write the inside of `loadAll`. It gets an array of `ids`, and returns an array with what `tryLoad` gives for each id, in the same order. However many ids there are, it has to take about as long as the slowest one",
          lang: "js",
          files: [{ name: "load.js", src: TRY_LOAD, folded: true }, ...KIOSK],
          before:
            'import { tryLoad } from "./load.js"\n\nasync function loadAll(ids) {',
          after:
            "}\n\nconst start = Date.now()\nconst orders = await loadAll([10, 9, 7])\nconsole.log(orders[0].name, orders[1].problem, orders[2].name)\nconsole.log(`${Date.now() - start} ms`)",
          solution: "  return Promise.all(ids.map((id) => tryLoad(id)))",
          expected: "Dodi No order 9 Ana\n1000 ms",
          cases: [
            {
              when: "there are no orders",
              after:
                "}\n\nconst orders = await loadAll([])\nconsole.log(orders.length)",
              expected: "0",
            },
            {
              when: "the first order takes the longest",
              files: SLOW_FIRST,
              after:
                "}\n\nconst orders = await loadAll([10, 9, 7])\nconsole.log(orders[0].name, orders[1].problem, orders[2].name)",
              expected: "Dodi No order 9 Ana",
            },
          ],
          hints: [
            "The time that's printed at the end has to stay one second, also with more ids",
            "Start loading all of them before you wait for one. For that you need an array with a promise for each id",
            "Map ids to tryLoad(id), and return Promise.all with the result",
          ],
        },
        {
          kind: "write",
          title: "Work out the totals",
          prompt:
            "`main.js` imports `withTotals` from your file. Write it: it gets an array of orders, and returns a new array with only the orders that count. Canceled orders and orders with a `problem` don't count. Every order in the new array also has a `total`. The orders that came in have to stay the same. You can see what they look like in `orders.js`",
          lang: "js",
          file: "report.js",
          files: reportMain(
            '  { name: "Ana", canceled: false, items: [{ price: 8, count: 2 }] },\n  { name: "Budi", canceled: true, items: [{ price: 5, count: 1 }] },\n  { id: 9, problem: "No order 9" },'
          ),
          before: TOTAL_OF,
          solution:
            "export const withTotals = (orders) =>\n  orders\n    .filter((order) => !order.canceled && !order.problem)\n    .map((order) => {\n      return { ...order, total: totalOf(order.items) }\n    })",
          expected: "Ana 16\n3 undefined",
          cases: [
            {
              when: "all of them count, and main.js needs their id too",
              files: reportMain(
                '  { id: 4, name: "Eka", canceled: false, items: [{ price: 3, count: 4 }] },\n  { id: 5, name: "Fani", canceled: false, items: [{ price: 9, count: 1 }] },',
                "order.id, order.name, order.total"
              ),
              expected: "4 Eka 12\n5 Fani 9\n2 undefined",
            },
          ],
          hints: [
            "There are two things to do. First leave out some orders, and then add a field to each one that's left",
            "The last line of main.js checks that the old orders didn't get a total, so make copies. And what does your file need before main.js can import from it?",
            "Export withTotals. Filter with !order.canceled && !order.problem, and then map each order to a copy with total: totalOf(order.items)",
          ],
        },
        {
          kind: "write",
          title: "Filter orders by amount",
          prompt:
            "One week Ana wants to see the orders over 50, and the next week the orders over 100. Write the function `over`, so that both lines at the bottom work with `filter`. An order with exactly that total isn't over it",
          lang: "js",
          after:
            'const orders = [\n  { name: "Ana", total: 16 },\n  { name: "Dodi", total: 60 },\n  { name: "Eka", total: 130 },\n]\n\nconsole.log(orders.filter(over(50)).length)\nconsole.log(orders.filter(over(100)).length)',
          solution:
            "function over(amount) {\n  return (order) => order.total > amount\n}",
          expected: "2\n1",
          cases: [
            {
              when: "an order is exactly 50",
              after:
                'const orders = [\n  { name: "Fani", total: 50 },\n  { name: "Gita", total: 51 },\n]\n\nconsole.log(orders.filter(over(50)).length)\nconsole.log(orders.filter(over(0)).length)',
              expected: "1\n2",
            },
          ],
          hints: [
            "filter needs a function. So what does over(50) have to return?",
            "It returns a function that checks one order, and that function still has to know the amount",
            "over gets an amount and returns a function. That function gets an order, and returns order.total > amount",
          ],
        },
        {
          kind: "write",
          title: "Print the report",
          prompt:
            "`report.js` has your functions `loadAll` and `withTotals`. Load the orders 7, 8, 9 and 10, and keep all of them in `orders`. Then print one line for each order that counts: the name, a colon and the total. The code below yours uses `orders` to print which ones failed",
          lang: "js",
          files: [{ name: "report.js", src: REPORT, folded: true }, ...KIOSK],
          after:
            "for (const { id, problem } of orders) {\n  if (problem) console.log(`Order ${id}: ${problem}`)\n}",
          solution:
            'import { loadAll, withTotals } from "./report.js"\n\nconst orders = await loadAll([7, 8, 9, 10])\nfor (const { name, total } of withTotals(orders)) {\n  console.log(`${name}: ${total}`)\n}',
          expected: "Ana: 31\nDodi: 60\nOrder 9: No order 9",
          cases: [
            {
              when: "order 7 is canceled and the server is too busy for 8",
              files: OTHER_KIOSK,
              expected: "Fani: 12\nGita: 9\nOrder 8: Server is busy",
            },
          ],
          hints: [
            "There are three things to do, in this order: import the functions, load the orders, and print the lines",
            "loadAll returns a promise, and outside of functions you can use await too. The code below yours needs all the orders, so only use withTotals for the lines you print",
            "Import both functions, and put await loadAll([7, 8, 9, 10]) in orders. Then loop over withTotals(orders), and print the name, a colon and the total",
          ],
        },
      ],
    },
  ],
})
