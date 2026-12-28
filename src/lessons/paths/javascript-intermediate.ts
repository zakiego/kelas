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
  goal: "turn messy data from a slow server into what a page needs, also when some of it fails",
  needs: "JavaScript Basic",
  lessons: [
    {
      slug: "function-values",
      title: "A function is a value",
      summary: "Hand a function to another function",
      blocks: [
        {
          kind: "read",
          title: "A recipe you can hand over",
          body: "A function is a value, like a number. You can put it in a variable or hand it to another function, the way you give a friend a recipe card. `isAdult` is the card. `isAdult(20)` cooks it right away. `=>` writes a short one: what goes in on the left, what comes back on the right.",
          code: {
            lang: "js",
            src: "const isAdult = (age) => age >= 18\n\nfunction check(age, rule) {\n  return rule(age)\n}\n\nconsole.log(isAdult(20)) // true\nconsole.log(check(12, isAdult)) // false",
          },
        },
        {
          kind: "write",
          title: "Add the shipping",
          prompt:
            "The page calls `withShipping` with a price, but nobody wrote it yet. Make it: it gives back that price plus 5",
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
            "It's a small function: one thing goes in, one thing comes back",
            "isAdult in the reading step has the same shape. Only its name and what's right of the arrow differ",
            "Put a function in a const called withShipping. It takes price and gives back price + 5",
          ],
        },
        {
          kind: "write",
          title: "Any way they like",
          prompt:
            "Some customers want an email, others a text. `notify` gets the message and a way to `send` it. Write its inside, so it works for both ways and for any new one",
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
            "notify doesn't know if it holds email or sms, and it doesn't have to",
            "The second thing that comes in is a function. In the reading step, check calls the rule it was given",
            "Call send, and give it the text",
          ],
        },
        {
          kind: "quiz",
          title: "Too soon",
          question:
            "This button should save when someone presses it. What does `onPress` get?",
          code: {
            lang: "js",
            src: 'const save = () => {\n  console.log("saving")\n  return "saved"\n}\n\nonPress(save())',
          },
          options: [
            "The function save, to call later",
            'The text "saved", because save already ran',
            "Nothing until someone presses",
          ],
          answer: 1,
          why: "The parentheses run save on the spot, before anyone presses. Hand over the card itself: onPress(save)",
        },
        {
          kind: "write",
          title: "Bring your own rule",
          prompt:
            "`firstMatch` finds the first order your rule says yes to. Use it to put the first order over 100 in `big`",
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
            "firstMatch does the walking. You only bring the rule",
            "Look at how firstMatch uses rule: it gives it one order and wants a yes or a no",
            "Call firstMatch with orders and a function that takes an order and gives back order.total > 100. Keep the answer in big",
          ],
        },
      ],
    },
    {
      slug: "map",
      title: "Change every item",
      summary: "Turn one list into another with map",
      blocks: [
        {
          kind: "read",
          title: "One in, one out",
          body: "You know this loop: start with an empty array, change every item, push the result. `map` is that loop. It's a machine on a belt: each item goes in, your function decides what comes out. You get a new array with as many items, and the old one stays as it was.",
          code: {
            lang: "js",
            src: "const prices = [5, 10]\nconst doubled = prices.map((price) => {\n  return price * 2\n})\n\nconsole.log(doubled) // [10,20]\nconsole.log(prices) // [5,10]",
          },
        },
        {
          kind: "write",
          title: "Only the names",
          prompt:
            "The menu on the page needs a list with only the names. Make `names` from `users`",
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
            "As many names as users. What goes in, and what comes out?",
            "Your function gets one whole user. It only has to give back one field of it",
            "Call map on users with a function that takes a user and gives back user.name. Keep it in names",
          ],
        },
        {
          kind: "quiz",
          title: "Lost on the way",
          question: "What does this print?",
          code: {
            lang: "js",
            src: 'const users = [{ name: "Ana" }, { name: "Budi" }]\nconst names = users.map((user) => {\n  user.name\n})\nconsole.log(names)',
          },
          options: ['["Ana","Budi"]', "[]", "[undefined,undefined]"],
          answer: 2,
          why: "A { right after => opens the inside of the function, and then nothing comes back without return. map keeps what it gets: undefined, twice",
        },
        {
          kind: "write",
          title: "Lines for the page",
          prompt:
            "Turn every product into the text the page shows, like in the output below. Something with no stock is sold out",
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
            "Your function can decide like any other. It needs curly braces for that, and then a return on each road",
            "In map, return the name with sold out when the stock is 0. After that, return the name with the price",
          ],
        },
        {
          kind: "quiz",
          title: "It works, but",
          question:
            "This prints every id, as it should. Why would a teammate still ask for a `for...of` loop here?",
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
          why: "map says: I'm making a new list. Here it makes an array full of undefined and throws it away. To only do something for each item, use a loop",
        },
        {
          kind: "write",
          title: "What the server sent",
          prompt:
            "The server keeps first and last names apart, but the page wants one `name`. Make `people`: for every row an object with its `id` and the full `name`",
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
            "One row in, one new object out. The last line checks that the old rows didn't change",
            "Make a new object for each row, instead of adding a field to the old one. And a { right after => opens the function, not an object, so you need a return in there",
            "In map, use curly braces and return an object with id: row.id and a name made of row.first and row.last",
          ],
        },
      ],
    },
    {
      slug: "filter",
      title: "Keep some items",
      summary: "Leave out what doesn't pass a check with filter",
      blocks: [
        {
          kind: "read",
          title: "A guard at the gate",
          body: "`filter` is a guard at a gate. Every item walks up, your function says `true` or `false`, and only a `true` gets into the new array. The items stay the same, there are only fewer of them. When nobody passes you get an empty array, not an error.",
          code: {
            lang: "js",
            src: "const ages = [12, 30, 17, 45]\nconst adults = ages.filter((age) => age >= 18)\n\nconsole.log(adults) // [30,45]\nconsole.log(ages.length) // 4",
          },
        },
        {
          kind: "write",
          title: "What you can buy",
          prompt:
            "The page only shows what's in stock. Make `available` from `products`",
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
            "Same products, only fewer of them. What's the question at the gate?",
            "Your function gets one product and has to say true or false about its stock",
            "Call filter on products, with a function that gives back product.stock > 0. Keep it in available",
          ],
        },
        {
          kind: "quiz",
          title: "The wrong tool",
          question: "Someone mixed up two methods. What does this print?",
          code: {
            lang: "js",
            src: "const ages = [12, 30]\nconsole.log(ages.map((age) => age >= 18))",
          },
          options: ["[30]", "[false,true]", "[12,30]"],
          answer: 1,
          why: "map keeps whatever your function gives back, so you get the answers. filter uses the answers to pick from the items",
        },
        {
          kind: "write",
          title: "Out of the cart",
          prompt:
            "Ana takes something out of her cart. `gone` is its id. Make `rest`, the cart without it. The old cart stays, so she can undo it",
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
            "Taking one out is the same as keeping all the others",
            "So the question at the gate is: is this a different item from the one that's gone?",
            "Filter the cart, and keep an item when item.id !== gone",
          ],
        },
        {
          kind: "quiz",
          title: "Looking for one",
          question: "Exactly one user has id 7. What does this print?",
          code: {
            lang: "js",
            src: 'const users = [\n  { id: 7, name: "Ana" },\n  { id: 8, name: "Budi" },\n]\nconst found = users.filter((user) => {\n  return user.id === 7\n})\nconsole.log(found.name)',
          },
          options: ["Ana", "It's an error", "undefined"],
          answer: 2,
          why: "filter always gives an array, even with one user in it, and an array has no name. For a single item there's find. It takes the same kind of rule and gives back the item itself, or undefined when there's none",
        },
        {
          kind: "write",
          title: "Who gets the news",
          prompt:
            "Make `emails`: the addresses of everyone who wants the news and isn't blocked",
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
            "Two jobs: fewer users first, then something else out of each one",
            "filter gives back an array, so you can call map right on what it gives you",
            "Filter with user.news && !user.blocked, then map each user to user.email",
          ],
        },
      ],
    },
    {
      slug: "copies",
      title: "Copies and links",
      summary: "Two names can point at the same object",
      blocks: [
        {
          kind: "read",
          title: "Two notes, one house",
          body: "The box with a label was a bit too simple. For an object, a variable holds the way to it, like a note with an address. `const b = a` copies the note, not the house. Paint the house by following one note, and whoever follows the other finds it painted too. Numbers and text are simpler: those really get copied.",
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
          title: "Build a second house",
          body: "Three dots unpack what's in an object or array. Put them in new braces or brackets and you get a second one with the same things in it. Now a change to the copy leaves the first alone. But only the outside is new: an object inside it is still the same one, reached from both.",
          code: {
            lang: "js",
            src: 'const a = { door: "yellow" }\nconst b = { ...a }\nb.door = "blue"\nconsole.log(a.door) // yellow\n\nconst list = ["tea"]\nconst longer = [...list, "cake"]\nconsole.log(list.length) // 1',
          },
        },
        {
          kind: "write",
          title: "Add without touching",
          prompt:
            "Write the inside of `addItem`. It gives back a cart with the item at the end, and the cart that came in stays as it was",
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
            "push would change the cart you were given",
            "Make a new array first. The reading step does it with the list and the cake",
            "Return new brackets, with everything from cart unpacked in them and then item",
          ],
        },
        {
          kind: "write",
          title: "A price for members",
          prompt:
            "Members pay 10 less. Write the inside of `forMembers`: it gives back the same product with the lower price. Everyone else still sees the old price",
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
            "The last line prints the first product again. What would it show if you changed that one?",
            "Copy first, then change the copy",
            "Put { ...product } in a const, take 10 off its price, and return it",
          ],
        },
        {
          kind: "quiz",
          title: "Twins",
          question:
            "Two objects with the same thing in them. What does this print?",
          code: {
            lang: "js",
            src: "const first = { id: 1 }\nconst second = { id: 1 }\nconsole.log(first === second)",
          },
          options: ["false", "true", "It's an error"],
          answer: 0,
          why: "For objects, === asks if both notes lead to the same house. These are two houses that look alike",
        },
        {
          kind: "quiz",
          title: "The copied order",
          question: "What does this print?",
          code: {
            lang: "js",
            src: 'const order = { id: 7, items: ["tea"] }\nconst copy = { ...order }\ncopy.items.push("cake")\nconsole.log(order.items.length)',
          },
          options: ["1", "It's an error", "2"],
          answer: 2,
          why: "The dots built a new order, but copied the note to items. Both orders share one list. To be safe, copy that list too",
        },
      ],
    },
    {
      slug: "take-apart",
      title: "Take it apart",
      summary: "Pick fields out, and change one the safe way",
      blocks: [
        {
          kind: "read",
          title: "Unpack the bag",
          body: "`order.name`, `order.total`, `order.paid`: the same word again and again. Unpack the bag once instead. Curly braces on the left take fields out by name and put each in its own variable. That also works right where a function takes something in. It's called destructuring.",
          code: {
            lang: "js",
            src: 'const order = { id: 7, name: "Ana", total: 40 }\nconst { name, total } = order\nconsole.log(name, total) // Ana 40\n\nconst line = ({ name, total }) => `${name}: ${total}`\nconsole.log(line(order)) // Ana: 40',
          },
        },
        {
          kind: "write",
          title: "The label on the box",
          prompt:
            "The last line prints a shipping label, but it can't find `zip` and `city`. Take them out of the address",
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
            "Two variables are missing, and both are fields of address",
            "The reading step gets two variables out of an order in one line",
            "Curly braces with zip and city on the left of the equals sign, address on the right",
          ],
        },
        {
          kind: "read",
          title: "The same, but",
          body: "To change one field and leave the original alone, unpack the old object into a new one and write the new value after it. When a field is there twice, the last one wins. So the dots go first and your change goes last.",
          code: {
            lang: "js",
            src: 'const user = { name: "Ana", city: "Bogor" }\nconst moved = { ...user, city: "Malang" }\n\nconsole.log(moved.name, moved.city) // Ana Malang\nconsole.log(user.city) // Bogor',
          },
        },
        {
          kind: "quiz",
          title: "The other way around",
          question: "The order isn't paid yet. What does this print?",
          code: {
            lang: "js",
            src: "const order = { id: 7, paid: false }\nconst done = { paid: true, ...order }\nconsole.log(done.paid)",
          },
          options: ["false", "true", "It's an error, paid is there twice"],
          answer: 0,
          why: "The last one wins, and here that's the old paid from the dots. Unpack first, then write your change",
        },
        {
          kind: "write",
          title: "Mark it as paid",
          prompt:
            "Write the inside of `pay`. It gives back the order with `paid` set to true, and the order that came in stays unpaid",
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
            "Two orders come out of this: the old one and a new one that's almost the same",
            "The reading step moves Ana to another city the same way",
            "Return new braces: the order unpacked first, then paid: true",
          ],
        },
        {
          kind: "write",
          title: "One line of the cart",
          prompt:
            "Someone changes how many they want of one item. Write the inside of `setCount`. It gives back a new cart where only the item with that `id` has the new `count`. The old cart and its items stay the same",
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
            "As many items come out as went in. Which method does that?",
            "Most items can go through as they are. For the one with the right id you need an almost equal copy",
            "In map, return the item when item.id !== id. After that, return the item unpacked in new braces, with count: count at the end",
          ],
        },
      ],
    },
    {
      slug: "closures",
      title: "Functions that remember",
      summary: "A function keeps the variables around it",
      blocks: [
        {
          kind: "read",
          title: "It leaves with a backpack",
          body: "A function made inside another one can use the variables around it, also after the outer function is done. It leaves with a backpack, and the variables themselves are in it, not copies. Every call of the outer function packs a new one. A function with its backpack is called a closure.",
          figure: "backpack",
          code: {
            lang: "js",
            src: "function makeCounter() {\n  let count = 0\n  return () => {\n    count = count + 1\n    return count\n  }\n}\n\nconst front = makeCounter()\nconsole.log(front()) // 1\nconsole.log(front()) // 2",
          },
        },
        {
          kind: "quiz",
          title: "Two doors",
          question:
            "Two doors count their visitors with `makeCounter` from the last step. What does the last line print?",
          code: {
            lang: "js",
            src: "const front = makeCounter()\nconst back = makeCounter()\nfront()\nfront()\nconsole.log(back())",
          },
          options: ["1", "3", "0"],
          answer: 0,
          why: "Each call of makeCounter packs its own count. The front door is at 2, and this is the first visitor at the back",
        },
        {
          kind: "write",
          title: "Set the fee once",
          prompt:
            "`addFee(5)` should give back a function that adds 5 to any price you give it later. Write the inside of `addFee`",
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
            "Nobody knows the price yet when addFee is called. So what can it hand back?",
            "A function that waits for a price. It can still see fee, because it was made next to it",
            "Return a function that takes price and gives back price + fee",
          ],
        },
        {
          kind: "quiz",
          title: "What's in the backpack",
          question:
            "The name changes after the function is made. What does this print?",
          code: {
            lang: "js",
            src: 'let name = "Ana"\nconst greet = () => `Hi, ${name}`\nname = "Budi"\nconsole.log(greet())',
          },
          options: ["Hi, Ana", "Hi, Budi", "Hi, undefined"],
          answer: 1,
          why: "The function keeps the variable itself, not a photo of what was in it. It looks inside when it runs",
        },
        {
          kind: "write",
          title: "Ticket numbers",
          prompt:
            "Every counter in the hall hands out its own numbers. Write the inside of `makeTickets`: it gives back a function, and each call of that gives the next number, starting with `start` itself",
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
            "Something has to be remembered between two calls. Where does that live?",
            "Next to the function you hand back, not inside it, or it starts over every time. And the first number is start, not start + 1",
            "Keep the next number in a let before the return. The function you return remembers it in a const, adds 1 to the let, and gives back the const",
          ],
        },
        {
          kind: "write",
          title: "Only once",
          prompt:
            "Someone presses Pay twice, and the shop charges them twice. Write the inside of `once`: it gives back a function that runs `action` the first time, and does nothing after that",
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
            "What does the function have to remember to know if this is the first time?",
            "A let with true or false, next to the function you return. When does it change?",
            "Start with let done = false. Return a function that checks !done, sets done to true and calls action()",
          ],
        },
      ],
    },
    {
      slug: "errors",
      title: "When it goes wrong",
      summary: "Stop with throw, handle it with catch",
      blocks: [
        {
          kind: "read",
          title: "Pull the emergency brake",
          body: "`throw` is an emergency brake. The function stops right there, and so does whoever called it, all the way up to a `try`. Its `catch` gets the error, and the code goes on below it. When there's no `try` anywhere, the program stops. `error.message` is the text you gave it.",
          code: {
            lang: "js",
            src: 'function change(price, cash) {\n  if (cash < price) throw new Error("Not enough cash")\n  return cash - price\n}\n\ntry {\n  console.log(change(20, 5))\n} catch (error) {\n  console.log(error.message) // Not enough cash\n}\nconsole.log("Next, please") // Next, please',
          },
        },
        {
          kind: "quiz",
          title: "What still runs",
          question: "Which letters does this print?",
          code: {
            lang: "js",
            src: 'try {\n  console.log("a")\n  throw new Error("no")\n  console.log("b")\n} catch (error) {\n  console.log("c")\n}\nconsole.log("d")',
          },
          options: ["a c", "a b c d", "a c d"],
          answer: 2,
          why: "After throw, the rest of the try is skipped. catch runs, and then the code goes on as if nothing happened",
        },
        {
          kind: "write",
          title: "Nothing to ship",
          prompt:
            "An order without items can't be shipped. Write the first line of `ship`, so it stops there with the message Empty order",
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
            "Two orders come in. Only one of them is a problem",
            "The reading step stops when there isn't enough cash. A return isn't enough here, because then the caller thinks it was shipped",
            "If order.items.length is 0, throw a new Error with that message",
          ],
        },
        {
          kind: "write",
          title: "One bad order",
          prompt:
            "`lineOf` stops on an order without a total. Print the line of every order. For a bad one print its id and what's wrong, and go on with the next",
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
            "After a catch the code goes on below it. Below it should be the next order",
            "So is the try around the loop, or inside it?",
            "Loop over orders. In the loop, try to print lineOf(order), and in the catch print the id and error.message",
          ],
        },
        {
          kind: "essay",
          title: "The quiet shop",
          question:
            "Red errors scared people, so a teammate changed the code to `try { save(order) } catch {}`. The errors are gone. Now customers say their orders never arrived, and nobody at the shop knew. What does that empty catch do, and what would you do with the error instead?",
          points: [
            "The empty catch swallows the error: saving still fails, but the code goes on as if it worked and nobody finds out",
            "Do something with the error, like telling the customer it failed, writing it down where the team sees it or trying again, or don't catch it here so someone else can",
          ],
          sample:
            "The empty catch hides the error but doesn't fix anything. Saving still fails, the code goes on as if it worked, and neither the customer nor the shop hears about it. I'd tell the customer their order wasn't saved so they can try again, and log the error so we can find the cause. If this code can't do anything useful with it, it shouldn't catch it at all.",
        },
      ],
    },
    {
      slug: "modules",
      title: "One job per file",
      summary: "Share code between files with export and import",
      blocks: [
        {
          kind: "read",
          title: "A counter in front",
          body: "One long file gets hard to find your way in, so real programs are split up. Each file is a small shop: what's in the back stays there. `export` puts something on the counter, and another file picks it up by name with `import`. `./` means in this same folder.",
          code: {
            lang: "js",
            src: '// prices.js\nconst fee = 5\nexport const withFee = (price) => price + fee\n\n// main.js\nimport { withFee } from "./prices.js"\nconsole.log(withFee(20)) // 25',
          },
        },
        {
          kind: "write",
          title: "Pick it up",
          prompt:
            "The shop already has a function that writes money the right way. Get it from `money.js`, so the last line works",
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
            "The function is on the counter of the other file. This file only has to ask for it",
            "main.js in the reading step has one line for that: which name, and from which file",
            'import, then format in curly braces, then from "./money.js"',
          ],
        },
        {
          kind: "write",
          title: "Put it on the counter",
          prompt:
            "This time you write the other file. `main.js` asks `offers.js` for `forMembers`, which takes a price and gives back 10 less",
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
            say: "It works here, but a browser only sees what you put out with export",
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
            "Write the function first. Can main.js see it now?",
            "What's in a file stays in that file, until you put it on the counter",
            "Put export in front of the const, or in front of the function",
          ],
        },
        {
          kind: "quiz",
          title: "In the back",
          question: "What does `main.js` print?",
          code: {
            lang: "js",
            src: '// stock.js\nlet left = 5\nexport const sell = () => {\n  left = left - 1\n}\n\n// main.js\nimport { sell } from "./stock.js"\nsell()\nconsole.log(left)',
          },
          options: ["It's an error", "4", "5"],
          answer: 0,
          why: "left never got an export, so main.js doesn't know that name. sell can still use it, because it was made next to it. Remember the backpack?",
        },
        {
          kind: "write",
          title: "From two shops",
          prompt:
            "Print one line for every order, with the total the way the shop writes money. Everything you need is in the two files",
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
            "Two files, so two things to pick up before you can start",
            "One gives you the list, the other a function for the amount. Then it's a loop you've written before",
            "Import orders and format, loop over orders, and print the name, a colon and format(order.total)",
          ],
        },
      ],
    },
    {
      slug: "promises",
      title: "Later, not now",
      summary: "A promise stands in for a value that isn't here yet",
      blocks: [
        {
          kind: "read",
          title: "A ticket at the counter",
          body: "Asking a server takes time, and your code doesn't stop for it. So `loadOrder(7)` hands you a promise, like the ticket you get when you order food. It isn't the food. You go on, and when it's ready, what you gave to `.then` runs. When it goes wrong, `.catch` runs.",
          figure: "ticket",
          code: {
            lang: "js",
            src: 'console.log("ask")\nloadOrder(7)\n  .then((order) => console.log(order.name))\n  .catch((error) => console.log(error.message))\nconsole.log("go on")\n\n// Prints ask, then go on, then Ana',
          },
        },
        {
          kind: "quiz",
          title: "In which order",
          question: "What does this print, from first to last?",
          code: {
            lang: "js",
            src: "console.log(1)\nloadOrder(7).then(() => console.log(2))\nconsole.log(3)",
          },
          options: ["1 2 3", "1 3 2", "2 1 3"],
          answer: 1,
          why: "Line 2 only asks, and says what to do later. The code goes on to 3 right away, and 2 comes when the order is here",
        },
        {
          kind: "write",
          title: "When it's ready",
          prompt:
            "Print the name on order 7. `loadOrder` takes an id, and gives you a promise for the order. You don't have to open `shop.js` for that. The second it takes goes by at once here",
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
            "What you get back right away is only the ticket",
            "Say what should happen once the order is here. The reading step does that with a function",
            "Call .then on loadOrder(7), with a function that takes the order and prints order.name",
          ],
        },
        {
          kind: "quiz",
          title: "Outside, below",
          question:
            "Someone wants to use the name outside of `.then`. What does this print?",
          code: {
            lang: "js",
            src: 'let name = "nobody"\nloadOrder(7).then((order) => {\n  name = order.name\n})\nconsole.log(name)',
          },
          options: ["nobody", "Ana", "undefined"],
          answer: 0,
          why: "The last line runs before the order is here. Whatever needs the order goes inside .then",
        },
        {
          kind: "write",
          title: "Sorry, no such order",
          prompt:
            "Write the inside of `show`. It prints the name on the order. Order 99 doesn't exist, so its promise fails with an error. Then print Sorry and the message, like below",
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
            "Every ticket ends in one of two ways. You need a plan for both",
            "try and catch around it don't help, because the error comes later. The promise has its own way to say it",
            "Put .catch right behind .then, in one chain. On a line of its own it doesn't cover what .then gives back. It takes a function that gets the error and prints Sorry: with error.message",
          ],
        },
      ],
    },
    {
      slug: "await",
      title: "Wait for it",
      summary: "Write waiting code from top to bottom",
      blocks: [
        {
          kind: "read",
          title: "Sit down with your ticket",
          body: "With a `.then` inside a `.then`, code gets hard to follow. `await` pauses the function until the promise is ready and hands you the value itself. Only this function sits down, the rest of the page goes on. The function has to be marked `async`, and then it always gives back a promise itself. In a module, `await` also works outside of functions.",
          code: {
            lang: "js",
            src: 'async function show(id) {\n  const order = await loadOrder(id)\n  console.log(order.name)\n}\n\nshow(7)\nconsole.log("go on")\n\n// Prints go on, then Ana',
          },
        },
        {
          kind: "write",
          title: "First this, then that",
          prompt:
            "The shop wants to email whoever placed an order. An order only knows its `userId`, and `loadUser` turns that into a user with an `email`. Write the inside of `emailFor`, so it gives back the address",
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
            "You can't ask for the user before you know whose order it is",
            "Two questions to the server, one after the other. Each gives a promise, so each needs a wait",
            "Await loadOrder(id) into order, await loadUser(order.userId) into user, then return user.email",
          ],
        },
        {
          kind: "quiz",
          title: "One word short",
          question: "What does `show(7)` print?",
          code: {
            lang: "js",
            src: "async function show(id) {\n  const order = loadOrder(id)\n  console.log(order.name)\n}",
          },
          options: ["Ana", "It's an error", "undefined"],
          answer: 2,
          why: "Without await, order is still the ticket, and a ticket has no name. No error, only undefined. When you see that, look for a missing await",
        },
        {
          kind: "quiz",
          title: "What comes back",
          question: "The order's total is 40. What happens on the last line?",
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
          why: "An async function always gives back a promise, even when it ends with return order.total. So whoever calls it has to await too",
        },
        {
          kind: "write",
          title: "When the wait fails",
          prompt:
            "When a promise fails, `await` throws its error. Write the inside of `nameOn`: it gives back the name on the order, or Unknown order when it can't be loaded",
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
            "The error comes out of the await. You know how to handle an error that's thrown",
            "Put the waiting inside a try. What does the function give back when it lands in the catch?",
            'In the try, await loadOrder(id) and return its name. In the catch, return "Unknown order"',
          ],
        },
      ],
    },
    {
      slug: "together",
      title: "Together, not in a row",
      summary: "Wait for many things at the same time",
      blocks: [
        {
          kind: "read",
          title: "Three dishes, one wait",
          body: "Order a dish, wait, order the next one: three dishes of a minute take three minutes. Order all three first and you wait only one. `Promise.all` takes an array of promises and waits for all of them. You get an array of answers, in the order you asked. If one fails, the whole wait fails.",
          code: {
            lang: "js",
            src: "// Two seconds\nconst first = await loadOrder(7)\nconst second = await loadOrder(8)\n\n// One second\nconst ids = [7, 8]\nconst tickets = ids.map((id) =>\n  loadOrder(id)\n)\nconst both = await Promise.all(tickets)\nconsole.log(both.length) // 2",
          },
        },
        {
          kind: "write",
          title: "Make it faster",
          prompt:
            "Every order takes the server a second. Load the orders of all `ids` into `orders`, in that order. The last line says how long it took, and it has to be one second",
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
            "Is every order asked for before you wait for the first one? And does it work for any list of ids?",
            "Ask for all of them first. You have an array of ids and need an array of promises, so which method?",
            "Give Promise.all the result of ids.map with a function that calls loadOrder(id). Await that, and keep it in orders",
          ],
        },
        {
          kind: "quiz",
          title: "Where the time goes",
          question: "Each order takes one second. How long until this prints?",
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
          why: "The call starts the work, await only waits for it. By the time a is ready, b is too. Promise.all is still better, because it also notices right away when one fails",
        },
        {
          kind: "quiz",
          title: "Not everything can",
          question: "Which of these has to go one after the other?",
          options: [
            "The weather and the news for a home page",
            "An order, and then the user whose id is in it",
            "The photos of ten products",
          ],
          answer: 1,
          why: "You only know the user's id once the order is here. The others don't need each other, so they can start together",
        },
        {
          kind: "write",
          title: "One bad apple",
          prompt:
            "Order 99 doesn't exist, and now the whole list fails. Write the inside of `loadSafe`: it gives back the order, or `null` when it can't be loaded. `null` means nothing, on purpose",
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
            "Promise.all only fails when one of its promises fails. So make sure none of them does",
            "A try around the loading, and something else to give back in the catch. The await has to happen inside the try, or the error comes when you've already left it",
            "In the try, return await loadOrder(id). In the catch, return null",
          ],
        },
        {
          kind: "essay",
          title: "The slow report",
          question:
            "A teammate's page loads 20 products in a `for...of` loop with an `await` in it. Each one takes a second, and people leave before the page is done. The products have nothing to do with each other. Why is it so slow, and what would you change?",
          points: [
            "The await in the loop makes each product wait until the one before it is done, so the times add up to about 20 seconds",
            "Start all the loads first and then wait for all of them together, for example with Promise.all, so it takes about as long as the slowest one",
          ],
          sample:
            "Every await in the loop pauses until that product is here, so the next one isn't even asked for before that. Twenty times a second makes twenty seconds. The products don't need each other, and twenty isn't too many for the server, so I'd ask for all of them at once by mapping them to promises, and wait for them together with Promise.all. Then it takes about as long as the slowest one, around a second.",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The order report",
      summary: "Load orders, survive a failed one and report the totals",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Monday morning at the kiosk",
          body: "Ana's kiosk takes orders online now. Every Monday she wants a report of what came in and what it's worth. The server is slow and gives one order at a time. Some orders were canceled and don't count. Now and then one can't be loaded at all, and she wants to see which, not a report that crashes. You'll build it piece by piece.",
        },
        {
          kind: "write",
          title: "Ask for one order",
          prompt:
            "`loadOrder` gives a promise for one order, and it can fail. Write the inside of `tryLoad`, which never fails: it gives back the order, or an object with the `id` and, as `problem`, the message of the error",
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
            "There are two ways this can end, and both have to give something back",
            "An await that fails throws. Catch it in here, so nobody else has to",
            "In a try, return await loadOrder(id). In the catch, return an object with id and problem: error.message",
          ],
        },
        {
          kind: "write",
          title: "Ask for all of them",
          prompt:
            "Every order takes a second, and Ana won't wait a second for each. Write the inside of `loadAll`: it gives back what `tryLoad` gives for every id, in the same order, as fast as it can",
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
            "The time below has to stay at one second, however many ids there are",
            "Start them all before you wait for any. You need one promise for each id",
            "Map ids to tryLoad(id), and return Promise.all of that",
          ],
        },
        {
          kind: "write",
          title: "What counts",
          prompt:
            "`main.js` needs `withTotals` from your file. It gives back a new list with only the orders that count, so nothing canceled and nothing with a `problem`. Each one also gets a `total`. The orders that came in stay as they were. `orders.js` shows what they look like",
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
            "Two jobs: first fewer orders, then something extra on each one",
            "The last line of main.js checks that the old orders got no total. And can main.js see what's in your file?",
            "Export withTotals. Filter with !order.canceled && !order.problem, then map each order to a copy with total: totalOf(order.items)",
          ],
        },
        {
          kind: "write",
          title: "Only the big ones",
          prompt:
            "One week Ana wants the orders over 50, the next week over 100. Write `over`, so both lines at the bottom work. An order of exactly that amount isn't over it",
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
            "filter wants a function. So what does over(50) have to give back?",
            "A rule for one order, that still knows the amount",
            "over takes an amount and returns a function. That one takes an order and gives back order.total > amount",
          ],
        },
        {
          kind: "write",
          title: "The report",
          prompt:
            "`report.js` has your `loadAll` and `withTotals`. Load orders 7, 8, 9 and 10 into `orders`, and print a line with the name and the total for each one that counts. The code below yours prints the ones that failed",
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
            "Three things in a row: pick up the tools, get the orders, print the lines",
            "loadAll gives a promise, and you're outside any function here, so you can wait for it. The code below needs the full list, so where does withTotals go?",
            "Import both, await loadAll([7, 8, 9, 10]) into orders, then loop over withTotals(orders) and print name, a colon and total",
          ],
        },
      ],
    },
  ],
})
