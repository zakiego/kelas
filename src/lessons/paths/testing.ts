import { definePath } from "../types"
import { intermediate } from "./testing-intermediate"

// The first lines of a test file.
const using = (what: string, file: string) =>
  `import { expect, test } from "vitest"
import { ${what} } from "./${file}"`

// One other copy of the code that the learner's tests run on.
const copy = (name: string, src: string) => [{ name, src }]

const SHIPPING = `export function shipping(total) {
  if (total >= 50) return 0
  return 5
}`
const COST = `export function cost(cups) {
  if (cups >= 10) return cups * 10 - 5
  return cups * 10
}`
const CART = `export function makeCart() {
  const items = []
  return {
    items,
    add: (name, price) => {
      items.push({ name, price })
    },
    total: () => {
      let sum = 0
      for (const { price } of items) sum = sum + price
      return sum
    },
  }
}`

// The checkpoint's discount, broken and fixed.
const TO_PAY_BROKEN = `export function toPay(total, card) {
  let price = total
  if (total > 100) price = price - 10
  return price - card
}`
const TO_PAY = `export function toPay(total, card) {
  let price = total
  if (total >= 100) price = price - 10
  if (card > price) return 0
  return price - card
}`
const TO_PAY_CARD = TO_PAY.replace(
  "  let price",
  '  if (card < 0) throw new Error("Broken card")\n  let price'
)

export const testing = definePath({
  slug: "testing",
  title: "Testing",
  summary: "Write tests that catch a mistake before your users do",
  levels: [
    {
      id: "basic",
      goal: "write tests that catch real mistakes, and tell which ones never will",
      needs: "JavaScript Intermediate",
      lessons: [
        {
          slug: "first-test",
          title: "Code that checks code",
          summary: "Say what should happen and let the computer compare",
          minutes: 8,
          blocks: [
            {
              kind: "read",
              title: "A truck before the crowd",
              body: "Before a new bridge opens, someone drives a heavy truck over it and watches. A test does that for code. It calls a function with something you know the answer to. `expect` takes what you got, and `toBe` says what it should be. Run your tests after every change, and you're the first to know when something broke.",
              figure: "truck",
              code: {
                lang: "js",
                src: '// Vitest runs your tests. In a\n// project of your own: npx vitest\nimport { expect, test } from "vitest"\nimport { total } from "./total.js"\n\ntest("adds up two prices", () => {\n  expect(total([8, 15])).toBe(23)\n})',
              },
            },
            {
              kind: "write",
              title: "Your first test",
              prompt:
                "Orders of 50 and up ship for free, all others pay 5. Write one test: an order of 80 ships for free. The name between the quotes is up to you",
              lang: "js",
              tests: "mine",
              file: "shipping.test.js",
              files: [{ name: "shipping.js", src: SHIPPING }],
              before: using("shipping", "shipping.js"),
              solution: `test("a big order ships for free", () => {
  expect(shipping(80)).toBe(0)
})`,
              expected: "",
              copies: [
                {
                  say: "every order pays 5",
                  bad: true,
                  files: copy("shipping.js", "export const shipping = () => 5"),
                },
              ],
              hints: [
                "A test has a name and a function. In that function you compare what you got with what it should be",
                "The test in the reading step has the same shape. Which function do you call here, with what, and what should come out?",
                'test("...", () => { }), and inside it: expect(shipping(80)).toBe(0)',
              ],
            },
            {
              kind: "quiz",
              title: "Who's wrong here",
              question:
                "This test fails with: Wanted 24, got 23. What do you do?",
              code: {
                lang: "js",
                src: 'test("adds up two prices", () => {\n  expect(total([8, 15])).toBe(24)\n})',
              },
              options: [
                "Fix total, because a test says what's right",
                "Fix the test, because 8 and 15 make 23",
                "Run it again until it passes",
              ],
              answer: 1,
              why: "A red test only says that the code and the test don't agree. Work out yourself which of the two is wrong. Never change the number just to make it green. (Vitest says it the other way around: expected 23 to be 24)",
            },
            {
              kind: "write",
              title: "The other half",
              prompt:
                "Someone could now let every order ship for free, and your test would stay green. Write the tests that make sure both kinds of orders pay the right amount",
              lang: "js",
              tests: "mine",
              file: "shipping.test.js",
              files: [{ name: "shipping.js", src: SHIPPING }],
              before: using("shipping", "shipping.js"),
              solution: `test("a big order ships for free", () => {
  expect(shipping(80)).toBe(0)
})

test("a small order pays 5", () => {
  expect(shipping(20)).toBe(5)
})`,
              expected: "",
              copies: [
                {
                  say: "every order ships for free",
                  bad: true,
                  files: copy("shipping.js", "export const shipping = () => 0"),
                },
                {
                  say: "every order pays 5",
                  bad: true,
                  files: copy("shipping.js", "export const shipping = () => 5"),
                },
                {
                  say: "small orders pay 15",
                  bad: true,
                  files: copy(
                    "shipping.js",
                    "export const shipping = (total) => (total >= 50 ? 0 : 15)"
                  ),
                },
              ],
              hints: [
                "There are two answers this function can give. Does a test look at each of them?",
                "Two tests, each with its own name. One order above 50 and one below",
                "One test expects shipping(80) to be 0, the other expects shipping(20) to be 5",
              ],
            },
            {
              kind: "quiz",
              title: "Three in the morning",
              question:
                "The tests run every night. At three in the morning one is red, and all you see is its name. Which name helps you most?",
              options: [
                "shipping works correctly",
                "shipping test 3",
                "calls shipping with 50",
                "an order of 50 ships for free",
              ],
              answer: 3,
              why: "It says what should be true, so you know right away what isn't anymore. The third one says what the test does, but not what should come out",
            },
          ],
        },
        {
          slug: "see-it-fail",
          title: "See it fail first",
          summary: "A test that can't fail proves nothing",
          minutes: 11,
          blocks: [
            {
              kind: "read",
              title: "The lamp that stayed green",
              body: "A lamp next to the bridge is green as long as the bridge is fine. One night the bridge falls in the river, and the lamp stays green. It was never connected to the bridge. A test can be like that lamp. So break the code on purpose, see your test turn red, and put the code back. After that, its green means something.",
              figure: "lamp",
            },
            {
              kind: "quiz",
              title: "The broken total",
              question:
                "`total` is broken and always gives 0. What does this test say?",
              code: {
                lang: "js",
                src: 'test("adds up two prices", () => {\n  const sum = total([8, 15])\n  expect(sum).toBe(sum)\n})',
              },
              options: [
                "It fails, 0 isn't 23",
                "It passes",
                "It's an error, sum is there twice",
              ],
              answer: 1,
              why: "It compares the answer with itself, and that's always the same. What should come out has to come from you, not from the code you're testing",
            },
            {
              kind: "sort",
              title: "Who notices",
              question:
                "Someone broke `total` on purpose: it forgets the last price. Which tests notice?",
              code: {
                lang: "js",
                src: "total([8, 15]) // 8\ntotal([5]) // 0",
              },
              groups: ["Turns red", "Stays green"],
              items: [
                {
                  text: "`expect(total([8, 15])).toBe(23)`",
                  group: 0,
                  why: "It gets 8 and wanted 23",
                },
                {
                  text: "`expect(total([8, 15]) === 23)`",
                  group: 1,
                  why: "There's nothing behind expect. It got false, and nobody asked it to compare",
                },
                {
                  text: "`expect(total([])).toBe(0)`",
                  group: 1,
                  why: "In an empty list there's no last price to forget, so 0 is still right",
                },
                {
                  text: "`expect(total([5])).toBe(5)`",
                  group: 0,
                  why: "The only price is also the last one, so it gets 0",
                },
                {
                  text: "`expect(total([8, 15])).toBeGreaterThan(0)`",
                  group: 1,
                  why: "8 is more than 0 too. It checks something true, but not the thing that matters",
                },
                {
                  text: "`expect(total([1, 1, 1])).toBe(3)`",
                  group: 0,
                  why: "It adds up two of them and gets 2",
                },
              ],
              hint: "Work out what the broken total gives for each one. Does that still fit what the test asks?",
            },
            {
              kind: "write",
              title: "Choose your numbers",
              prompt:
                "Members get 10 percent off, others pay the full amount. Write the tests. Think about how someone could get this wrong, and pick whole amounts that would show it",
              lang: "js",
              tests: "mine",
              file: "price.test.js",
              files: [
                {
                  name: "price.js",
                  src: `export function toPay(amount, member) {
  if (member) return (amount * 90) / 100
  return amount
}`,
                },
              ],
              before: using("toPay", "price.js"),
              solution: `test("members get 10 percent off", () => {
  expect(toPay(200, true)).toBe(180)
})

test("others pay the full amount", () => {
  expect(toPay(200, false)).toBe(200)
})`,
              expected: "",
              copies: [
                {
                  say: "nobody gets anything off",
                  bad: true,
                  files: copy(
                    "price.js",
                    "export const toPay = (amount) => amount"
                  ),
                },
                {
                  say: "everyone gets 10 percent off",
                  bad: true,
                  files: copy(
                    "price.js",
                    "export const toPay = (amount) => (amount * 90) / 100"
                  ),
                },
                {
                  say: "members get 10 off, not 10 percent",
                  bad: true,
                  files: copy(
                    "price.js",
                    "export const toPay = (amount, member) => (member ? amount - 10 : amount)"
                  ),
                },
              ],
              hints: [
                "Two kinds of customers, so two things to check",
                "Is there an amount where 10 off and 10 percent off are the same? A test with that one can't tell them apart",
                "Don't use 100. Expect toPay(200, true) to be 180, and toPay(200, false) to be 200",
              ],
            },
            {
              kind: "essay",
              title: "The line nobody missed",
              question:
                "By accident you delete a line in the code for discounts. All 200 tests still pass. A teammate says: great, then we didn't need that line. What do you tell them, and what do you do next?",
              points: [
                "Green only means that no test noticed. It can be that no test looks at what that line does",
                "Write a test for what the line did, see it fail without the line, then put the line back and see it pass",
              ],
              sample:
                "Green doesn't say the line is useless, only that none of the 200 tests looks at what it did. I'd find out what the line was for, and write a test for that. Without the line that test has to be red. Then I put the line back and it turns green. If nobody can say what the line was for, not even the person who wrote it, we can talk about removing it.",
            },
          ],
        },
        {
          slug: "compare",
          title: "Compare what's inside",
          summary: "Two lists that look alike aren't the same list",
          minutes: 12,
          blocks: [
            {
              kind: "read",
              title: "The same or just alike",
              body: "`toBe` asks: is this the very same thing? For a number or a text that's what you want. But two lists with the same things in them are still two lists, like two houses that look alike. `toEqual` goes inside and compares them room by room. It does that for objects too, and for objects in lists.",
              code: {
                lang: "js",
                src: 'expect([1, 2]).toBe([1, 2]) // fails\nexpect([1, 2]).toEqual([1, 2]) // passes\n\nconst cart = [{ name: "tea" }]\nexpect(cart).toEqual([{ name: "tea" }])',
              },
            },
            {
              kind: "write",
              title: "What's on the shelf",
              prompt:
                "`inStock` gives the names of everything you can still buy, in the same order. Write a test with a few products of your own, so that none of the mistakes gets through",
              lang: "js",
              tests: "mine",
              file: "stock.test.js",
              files: [
                {
                  name: "stock.js",
                  src: `export const inStock = (products) =>
  products
    .filter((product) => product.stock > 0)
    .map((product) => product.name)`,
                },
              ],
              before: using("inStock", "stock.js"),
              solution: `test("gives the names of what's in stock", () => {
  const products = [
    { name: "Tea", stock: 5 },
    { name: "Cake", stock: 0 },
    { name: "Juice", stock: 1 },
  ]
  expect(inStock(products)).toEqual(["Tea", "Juice"])
})`,
              expected: "",
              copies: [
                {
                  say: "the same, with a loop",
                  files: copy(
                    "stock.js",
                    `export function inStock(products) {
  const names = []
  for (const { name, stock } of products) if (stock > 0) names.push(name)
  return names
}`
                  ),
                },
                {
                  say: "sold out things are in the list too",
                  bad: true,
                  files: copy(
                    "stock.js",
                    "export const inStock = (products) => products.map((p) => p.name)"
                  ),
                },
                {
                  say: "it gives the products, not their names",
                  bad: true,
                  files: copy(
                    "stock.js",
                    "export const inStock = (products) => products.filter((p) => p.stock > 0)"
                  ),
                },
                {
                  say: "the order is turned around",
                  bad: true,
                  files: copy(
                    "stock.js",
                    "export const inStock = (products) => products.filter((p) => p.stock > 0).map((p) => p.name).reverse()"
                  ),
                },
              ],
              hints: [
                "What comes out is a list. Which of the two compares what's in it?",
                "With one product you can't see the order, and without a sold out one you can't see if it's left out",
                "Make three products, one with stock 0. Call inStock with them and use toEqual with the names of the other two",
              ],
            },
            {
              kind: "write",
              title: "Leave mine alone",
              prompt:
                "`withItem` gives back a new cart with the item at the end. The cart that went in stays as it was, because the page still shows it. Write tests for both promises",
              lang: "js",
              tests: "mine",
              file: "cart.test.js",
              files: [
                {
                  name: "cart.js",
                  src: `export const withItem = (cart, item) => [
  ...cart,
  item,
]`,
                },
              ],
              before: using("withItem", "cart.js"),
              solution: `test("puts the item at the end", () => {
  expect(withItem(["tea"], "cake")).toEqual(["tea", "cake"])
})

test("leaves the old cart alone", () => {
  const cart = ["tea"]
  withItem(cart, "cake")
  expect(cart).toEqual(["tea"])
})`,
              expected: "",
              copies: [
                {
                  say: "the same, with concat",
                  files: copy(
                    "cart.js",
                    "export const withItem = (cart, item) => cart.concat([item])"
                  ),
                },
                {
                  say: "it puts the item in the old cart too",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "export function withItem(cart, item) {\n  cart.push(item)\n  return cart\n}"
                  ),
                },
                {
                  say: "the item goes to the front",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "export const withItem = (cart, item) => [item, ...cart]"
                  ),
                },
              ],
              hints: [
                "Two promises: what comes out, and what happened to what went in",
                "To look at the old cart afterwards, you need a name for it. Put it in a const before you call withItem",
                'One test compares withItem(["tea"], "cake") with ["tea", "cake"]. The other keeps the cart in a const, calls withItem with it, and expects the const to still equal ["tea"]',
              ],
            },
            {
              kind: "quiz",
              title: "Ten cents and twenty cents",
              question: "What does this test say?",
              code: {
                lang: "js",
                src: 'test("adds up cents", () => {\n  expect(0.1 + 0.2).toBe(0.3)\n})',
              },
              options: [
                "It fails, the sum isn't exactly 0.3",
                "It passes",
                "It fails now and then, depending on the computer",
              ],
              answer: 0,
              why: "A computer can't keep 0.1 exactly, so the sum is 0.30000000000000004. For measurements there's toBeCloseTo(0.3). For money, add up whole cents",
            },
          ],
        },
        {
          slug: "errors",
          title: "Test what goes wrong",
          summary: "Make sure the code stops when it should",
          minutes: 10,
          blocks: [
            {
              kind: "read",
              title: "The brakes need a test too",
              body: "Everyone tests that the truck drives. Few test that it stops. Code that should stop with an error is easy to break without noticing: it just goes on. For this there's `toThrow`. Give `expect` a function that does the call. `toThrow` runs it, and catches what comes out. Add a part of the message, or any error will do.",
              code: {
                lang: "js",
                src: '// ship stops when the cart is empty\ntest("no empty carts", () => {\n  expect(() => ship([]))\n    .toThrow("Empty")\n})',
              },
            },
            {
              kind: "quiz",
              title: "It does throw",
              question:
                "`ship` stops with the error Empty order, as it should. Still, this test is red. Why?",
              code: {
                lang: "js",
                src: 'test("no empty orders", () => {\n  expect(ship([]))\n    .toThrow("Empty order")\n})',
              },
              options: [
                "toThrow doesn't take a text",
                "The error comes before expect gets to do anything",
                "The test needs a try and a catch",
              ],
              answer: 1,
              why: "JavaScript works out ship([]) first, and the error stops the test right there. Hand over a function instead, expect(() => ship([])), and toThrow calls it when it's ready to catch",
            },
            {
              kind: "write",
              title: "Not enough money",
              prompt:
                "`withdraw` gives back what's left on the account. For more than there is, it stops with Not enough money. Write tests for both, and check what the error says too",
              lang: "js",
              tests: "mine",
              file: "account.test.js",
              files: [
                {
                  name: "account.js",
                  src: `export function withdraw(balance, amount) {
  if (amount > balance) {
    throw new Error("Not enough money")
  }
  return balance - amount
}`,
                },
              ],
              before: using("withdraw", "account.js"),
              solution: `test("gives back what's left", () => {
  expect(withdraw(100, 30)).toBe(70)
})

test("stops when there isn't enough", () => {
  expect(() => withdraw(100, 130)).toThrow("Not enough money")
})`,
              expected: "",
              copies: [
                {
                  say: "the account goes below zero without a word",
                  bad: true,
                  files: copy(
                    "account.js",
                    "export const withdraw = (balance, amount) => balance - amount"
                  ),
                },
                {
                  say: "it always stops, also when there's enough",
                  bad: true,
                  files: copy(
                    "account.js",
                    'export function withdraw() {\n  throw new Error("Not enough money")\n}'
                  ),
                },
                {
                  say: "the error only says Error 17",
                  bad: true,
                  files: copy(
                    "account.js",
                    'export function withdraw(balance, amount) {\n  if (amount > balance) throw new Error("Error 17")\n  return balance - amount\n}'
                  ),
                },
              ],
              hints: [
                "One test for when it goes well, one for when it doesn't",
                "For the second one, toThrow has to do the calling. And without a text, toThrow is happy with any error",
                'Expect withdraw(100, 30) to be 70. Then expect(() => withdraw(100, 130)).toThrow("Not enough money")',
              ],
            },
            {
              kind: "quiz",
              title: "Written by hand",
              question:
                "Someone doesn't like `toThrow` and writes this. Then a change breaks `withdraw`, and it never stops anymore. What does the test say?",
              code: {
                lang: "js",
                src: 'test("stops in time", () => {\n  try {\n    withdraw(100, 130)\n  } catch (error) {\n    expect(error.message).toBe(\n      "Not enough money"\n    )\n  }\n})',
              },
              options: [
                "It fails, there's no error to catch",
                "It passes, because its expect never runs",
                "It fails, the message is undefined",
              ],
              answer: 1,
              why: "Nothing is thrown, so the catch is skipped, and a test without a failed expect is green. The same happens with an expect in a loop over an empty list. toThrow does notice when nothing happens",
            },
          ],
        },
        {
          slug: "edges",
          title: "Look at the edges",
          summary: "Mistakes live at nothing, one and the limit",
          minutes: 14,
          blocks: [
            {
              kind: "read",
              title: "Exactly ten tons",
              body: "The sign says: no more than 10 tons. A car is fine, and a truck of 30 clearly isn't. The interesting one is the truck of exactly 10. That's where code goes wrong too, with a `>` where `>=` was meant. So choose your values at the edges: nothing, one, exactly the limit, and right next to it.",
              figure: "limit",
            },
            {
              kind: "quiz",
              title: "One try",
              question:
                "Shipping should be free from 50 and up. You may try one order. Which total shows the mistake?",
              code: {
                lang: "js",
                src: "const isFree = (total) => total > 50",
              },
              options: ["0", "49", "50", "51"],
              answer: 2,
              why: "49 and 51 come out right with > and with >=. Only exactly 50 tells them apart, and it should be free. The tests with 80 and 20 in the first lesson miss this one too",
            },
            {
              kind: "write",
              title: "The tenth cup",
              prompt:
                "A cup costs 10. From 10 cups on, 5 comes off the whole order. Four broken copies are waiting, each with a mistake somewhere else. Write the tests that find all four",
              lang: "js",
              tests: "mine",
              file: "cost.test.js",
              files: [{ name: "cost.js", src: COST }],
              before: using("cost", "cost.js"),
              solution: `test("no cups cost nothing", () => {
  expect(cost(0)).toBe(0)
})

test("9 cups pay the full price", () => {
  expect(cost(9)).toBe(90)
})

test("from 10 cups on, 5 comes off once", () => {
  expect(cost(10)).toBe(95)
  expect(cost(20)).toBe(195)
})`,
              expected: "",
              copies: [
                {
                  say: "exactly 10 cups get nothing off",
                  bad: true,
                  files: copy(
                    "cost.js",
                    "export const cost = (cups) => (cups > 10 ? cups * 10 - 5 : cups * 10)"
                  ),
                },
                {
                  say: "9 cups get 5 off already",
                  bad: true,
                  files: copy(
                    "cost.js",
                    "export const cost = (cups) => (cups >= 9 ? cups * 10 - 5 : cups * 10)"
                  ),
                },
                {
                  say: "no cups at all cost 10",
                  bad: true,
                  files: copy(
                    "cost.js",
                    "export const cost = (cups) => (cups >= 10 ? cups * 10 - 5 : Math.max(1, cups) * 10)"
                  ),
                },
                {
                  say: "in a big order, 5 comes off for every cup after the ninth",
                  bad: true,
                  files: copy(
                    "cost.js",
                    "export const cost = (cups) => (cups >= 10 ? cups * 10 - (cups - 9) * 5 : cups * 10)"
                  ),
                },
              ],
              hints: [
                "Where does the price change? And what's the smallest order there is?",
                "Test right at the change and right before it. Then one for nothing at all, and one far above",
                "Expect cost(0) to be 0, cost(9) to be 90, cost(10) to be 95 and cost(20) to be 195",
              ],
            },
            {
              kind: "read",
              title: "One test for many values",
              body: "Edges come in groups, and copying a test five times gets boring. `test.each` takes a list, and runs the test once for every row. In the name, each `%i` becomes the next whole number. When one fails, its name says which row it was.",
              code: {
                lang: "js",
                src: 'test.each([\n  [49, 5],\n  [50, 0],\n])("%i pays %i", (total, pays) => {\n  expect(shipping(total)).toBe(pays)\n})\n\n// Two tests: 49 pays 5, and 50 pays 0',
              },
            },
            {
              kind: "write",
              title: "The last page",
              prompt:
                "The shop shows 10 products on a page. `pages` says how many pages it needs, and 0 when the shop is empty. `Math.ceil` rounds up. Find every mistake with your tests. One test with rows or a few separate ones, whatever you like",
              lang: "js",
              tests: "mine",
              file: "pages.test.js",
              files: [
                {
                  name: "pages.js",
                  src: `export const pages = (count) =>
  Math.ceil(count / 10)`,
                },
              ],
              before: using("pages", "pages.js"),
              solution: `test.each([
  [0, 0],
  [1, 1],
  [10, 1],
  [11, 2],
])("%i products need %i pages", (count, needed) => {
  expect(pages(count)).toBe(needed)
})`,
              expected: "",
              copies: [
                {
                  say: "the same, counted one page at a time",
                  files: copy(
                    "pages.js",
                    "export function pages(count) {\n  let n = 0\n  while (n * 10 < count) n = n + 1\n  return n\n}"
                  ),
                },
                {
                  say: "10 products need 2 pages",
                  bad: true,
                  files: copy(
                    "pages.js",
                    "export const pages = (count) => (count === 0 ? 0 : Math.floor(count / 10) + 1)"
                  ),
                },
                {
                  say: "the 11th product has no page",
                  bad: true,
                  files: copy(
                    "pages.js",
                    "export const pages = (count) => (count > 0 && count < 10 ? 1 : Math.floor(count / 10))"
                  ),
                },
                {
                  say: "an empty shop has a page",
                  bad: true,
                  files: copy(
                    "pages.js",
                    "export const pages = (count) => Math.max(1, Math.ceil(count / 10))"
                  ),
                },
                {
                  say: "less than a full page gets no page",
                  bad: true,
                  files: copy(
                    "pages.js",
                    "export const pages = (count) => (count < 10 ? 0 : Math.ceil(count / 10))"
                  ),
                },
              ],
              hints: [
                "When does a new page start? Look at both sides of that",
                "Nothing, a few, exactly one full page, and one more than that",
                "Expect 0 products to need 0 pages, 1 to need 1, 10 to need 1 and 11 to need 2",
              ],
            },
            {
              kind: "quiz",
              title: "The first thing to try",
              question:
                "A teammate built a search that shows the first result in big letters. You get one test. Which one is most likely to find a mistake?",
              options: [
                "A search for tea, which finds three products",
                "The same search twice in a row",
                "A search that finds nothing at all",
              ],
              answer: 2,
              why: "Everyone tries the normal search while building, so that one works. With nothing found there's no first result, and code that takes it anyway breaks",
            },
          ],
        },
        {
          slug: "covered",
          title: "Every line ran",
          summary: "What a coverage report can and can't tell you",
          minutes: 12,
          blocks: [
            {
              kind: "read",
              title: "Eyes closed on every plank",
              body: "A coverage report counts which lines ran during your tests. Think of an inspector who walks over the bridge with his eyes closed. He stepped on every plank, so his list says 100%. The loose one he never saw. Such a report is good for one thing: it shows planks nobody ever stepped on. It can't tell you that someone looked.",
              figure: "planks",
              code: {
                lang: "text",
                src: "File         Lines  Not covered\nshipping.js   100%\nrefund.js      40%  lines 8 to 21",
              },
            },
            {
              kind: "quiz",
              title: "All green, all covered",
              question:
                "Friends split a bill. The test passes, and the report says 100%. Is there anything left to find?",
              code: {
                lang: "js",
                src: 'function share(total, people) {\n  return total / people\n}\n\ntest("splits the bill", () => {\n  expect(share(90, 3)).toBe(30)\n})',
              },
              options: [
                "Yes, with 0 people everyone pays Infinity",
                "No, with 100% every case was tested",
                "No, or the test would be red",
              ],
              answer: 0,
              why: "One call was enough to run every line. The report counts what ran, not which values you tried on it",
            },
            {
              kind: "write",
              title: "Open your eyes",
              prompt:
                "The code `TEA10` takes 10 off, any other code does nothing, and nobody pays less than 0. The test above yours runs every line, so the report says 100%, and it checks nothing. Add the tests that look",
              lang: "js",
              tests: "mine",
              file: "code.test.js",
              files: [
                {
                  name: "code.js",
                  src: `export function withCode(total, code) {
  let price = total
  if (code === "TEA10") price = price - 10
  if (price < 0) price = 0
  return price
}`,
                },
              ],
              before: `${using("withCode", "code.js")}

test("works", () => {
  withCode(5, "TEA10")
})`,
              solution: `test("TEA10 takes 10 off", () => {
  expect(withCode(50, "TEA10")).toBe(40)
})

test("another code does nothing", () => {
  expect(withCode(50, "CAKE")).toBe(50)
})

test("nobody pays less than 0", () => {
  expect(withCode(5, "TEA10")).toBe(0)
})`,
              expected: "",
              copies: [
                {
                  say: "TEA10 does nothing",
                  bad: true,
                  files: copy(
                    "code.js",
                    "export const withCode = (total) => (total < 10 ? 0 : total)"
                  ),
                },
                {
                  say: "any code takes 10 off",
                  bad: true,
                  files: copy(
                    "code.js",
                    "export const withCode = (total) => Math.max(0, total - 10)"
                  ),
                },
                {
                  say: "with TEA10, a cheap order goes below zero",
                  bad: true,
                  files: copy(
                    "code.js",
                    'export const withCode = (total, code) => (code === "TEA10" ? total - 10 : total)'
                  ),
                },
              ],
              hints: [
                "Three things are promised here. Does anything look at each of them?",
                "The right code, a wrong code, and a total that's smaller than what comes off",
                'Expect withCode(50, "TEA10") to be 40, withCode(50, "CAKE") to be 50 and withCode(5, "TEA10") to be 0',
              ],
            },
            {
              kind: "sort",
              title: "What the report sees",
              question: "Would you find each of these with a coverage report?",
              groups: ["The report shows it", "It has no idea"],
              items: [
                {
                  text: "In a file with tests, the part for refunds never ran",
                  group: 0,
                  why: "Those lines never ran, and that's exactly what it counts",
                },
                {
                  text: "A test calls `total` and never looks at the answer",
                  group: 1,
                  why: "The lines ran. Whether someone compared the answer doesn't show in a count of lines",
                },
                {
                  text: "The shop promised gift wrapping, and nobody built it",
                  group: 1,
                  why: "Code that isn't there has no lines to count",
                },
                {
                  text: "What happens in a `catch` was never tried",
                  group: 0,
                  why: "Nothing went wrong in any test, so the lines in there never ran",
                },
                {
                  text: "An `if` has `>` where `>=` was meant, and both roads ran",
                  group: 1,
                  why: "Every line ran. Only the one value that tells them apart was never tried",
                },
              ],
              hint: "It only knows which lines ran. Is that enough to find this one?",
            },
            {
              kind: "essay",
              title: "The boss wants 100%",
              question:
                "A new rule: nobody may merge code with less than 100% coverage. Your boss says that means no more bugs. What will people do to reach that number, and what would you suggest instead?",
              points: [
                "People will write tests that only run the lines without checking anything, so the number goes up and no more mistakes get caught",
                "Use the report to find important code that no test runs, and judge a test by whether it fails when you break the code",
              ],
              sample:
                "People will write tests that call everything and check nothing, because that's the quickest way to 100%. The number looks great and catches nothing new. I'd still look at the report, but to find important code that no test ever ran, like payments or refunds. And for the code that matters most I'd ask one question: if I break this line, does a test turn red? That tells us more than any percentage.",
            },
          ],
        },
        {
          slug: "behavior",
          title: "Test what it does",
          summary: "Keep tests that survive a rewrite",
          minutes: 14,
          blocks: [
            {
              kind: "read",
              title: "A truck doesn't count planks",
              body: "Next year the wooden bridge becomes a steel one. The truck still drives over it, so that check still works. The inspector who wrote down 40 planks now says the new bridge is wrong. Test code the way it's used: what goes in, and what comes out. Then you can rebuild the inside, and the tests tell you if it still works.",
              figure: "rebuild",
              code: {
                lang: "js",
                src: 'cart.add("tea", 8)\n\n// Counts planks\nexpect(cart.items.length).toBe(1)\n\n// Drives over it\nexpect(cart.total()).toBe(8)',
              },
            },
            {
              kind: "write",
              title: "Ready for a new cart",
              prompt:
                "Every customer gets a cart of their own, and can add the same thing twice. Next week someone rewrites it, and `items` may be gone or look different. Write tests that will still be right then, and that catch a cart that adds up wrong",
              lang: "js",
              tests: "mine",
              file: "cart.test.js",
              files: [{ name: "cart.js", src: CART }],
              before: using("makeCart", "cart.js"),
              solution: `test("adds up everything, also the same thing twice", () => {
  const cart = makeCart()
  cart.add("tea", 8)
  cart.add("tea", 8)
  cart.add("cake", 15)
  expect(cart.total()).toBe(31)
})

test("a new cart is empty, whatever is in another one", () => {
  makeCart().add("tea", 8)
  expect(makeCart().total()).toBe(0)
})`,
              expected: "",
              copies: [
                {
                  say: "rewritten to keep only the sum",
                  files: copy(
                    "cart.js",
                    "export function makeCart() {\n  let sum = 0\n  return {\n    add: (name, price) => { sum = sum + price },\n    total: () => sum,\n  }\n}"
                  ),
                },
                {
                  say: "rewritten to count in a Map",
                  files: copy(
                    "cart.js",
                    "export function makeCart() {\n  const items = new Map()\n  return {\n    items,\n    add: (name, price) => {\n      const key = `${name} ${price}`\n      const had = items.get(key)?.count ?? 0\n      items.set(key, { price, count: had + 1 })\n    },\n    total: () => {\n      let sum = 0\n      for (const { price, count } of items.values()) sum = sum + price * count\n      return sum\n    },\n  }\n}"
                  ),
                },
                {
                  say: "two teas count as one",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "export function makeCart() {\n  const items = {}\n  return {\n    items,\n    add: (name, price) => { items[name] = price },\n    total: () => {\n      let sum = 0\n      for (const price of Object.values(items)) sum = sum + price\n      return sum\n    },\n  }\n}"
                  ),
                },
                {
                  say: "only the last thing counts",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "export function makeCart() {\n  let last = 0\n  return {\n    items: [],\n    add: (name, price) => { last = price },\n    total: () => last,\n  }\n}"
                  ),
                },
                {
                  say: "all carts share one list",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "const items = []\nexport const makeCart = () => ({\n  items,\n  add: (name, price) => { items.push(price) },\n  total: () => {\n    let sum = 0\n    for (const price of items) sum = sum + price\n    return sum\n  },\n})"
                  ),
                },
              ],
              hints: [
                "What does someone who uses a cart do with it, and what do they want to know?",
                "Only use add and total. Add a few things, one of them twice. And how could you see that two carts share something?",
                "Test that a new cart has a total of 0, also after another cart got something in it. And that tea, tea and cake add up to all three prices",
              ],
            },
            {
              kind: "quiz",
              title: "Fourteen red tests",
              question:
                "You rewrite the inside of a file, and 14 tests turn red. You read every one of them: nothing a user could notice has changed. What did those tests look at?",
              options: [
                "What users see, so the app must be broken somewhere",
                "How the code was built, not what it does",
                "Too little, or they would have been green",
              ],
              answer: 1,
              why: "They counted planks. Such tests are red when nothing is wrong, and after a while nobody believes them. So read a red test first, and when it only counts planks, write one for what the code should do",
            },
            {
              kind: "sort",
              title: "After the rewrite",
              question:
                "Someone gives `search` a quicker way to find products. For users nothing changes. Which tests are safe?",
              groups: ["Safe", "May turn red"],
              items: [
                {
                  text: "Searching for tea gives iced tea and teapot",
                  group: 0,
                  why: "This is what people use it for, and that's the same as before",
                },
                {
                  text: "`search` calls `filter` exactly once",
                  group: 1,
                  why: "The quicker way may not use filter at all. Nobody promised that it does",
                },
                {
                  text: "A word that nobody sells gives an empty list",
                  group: 0,
                  why: "Whoever calls it counts on this, whatever happens inside",
                },
                {
                  text: "After a search, `search.notes` has one thing in it",
                  group: 1,
                  why: "That's where it keeps its own notes. A new version can keep them somewhere else",
                },
                {
                  text: "The cheapest product comes first, like the page says",
                  group: 0,
                  why: "The order is a promise to the user, so it's part of what it does",
                },
              ],
              hint: "Would someone who only uses it, and never opened the file, notice if this changed?",
            },
            {
              kind: "write",
              title: "New words every week",
              prompt:
                "Marketing changes the words on this receipt every week. The name and the amount always have to be there. Write a test that only cares about those two. `toContain` checks that something is in a text",
              lang: "js",
              tests: "mine",
              file: "receipt.test.js",
              files: [
                {
                  name: "receipt.js",
                  src: `export const receipt = (name, total) =>
  \`Hi \${name}! You paid \${total}. See you soon\``,
                },
              ],
              before: using("receipt", "receipt.js"),
              solution: `test("has the name and the amount", () => {
  const text = receipt("Ana", 40)
  expect(text).toContain("Ana")
  expect(text).toContain("40")
})`,
              expected: "",
              copies: [
                {
                  say: "with friendlier words",
                  files: copy(
                    "receipt.js",
                    "export const receipt = (name, total) => `Good morning, ${name}. Thanks for the ${total}!`"
                  ),
                },
                {
                  say: "with the amount first",
                  files: copy(
                    "receipt.js",
                    "export const receipt = (name, total) => `${total} from ${name}`"
                  ),
                },
                {
                  say: "the amount is missing",
                  bad: true,
                  files: copy(
                    "receipt.js",
                    "export const receipt = (name) => `Hi ${name}! Thanks. See you soon`"
                  ),
                },
                {
                  say: "it says undefined where the name should be",
                  bad: true,
                  files: copy(
                    "receipt.js",
                    "export const receipt = (name, total) => `Hi ${name.first}! You paid ${total}. See you soon`"
                  ),
                },
              ],
              hints: [
                "Compare the whole text, and your test is red after the next change of words",
                "Two things have to be in there, so check them one by one",
                'Keep receipt("Ana", 40) in a const, then expect it toContain "Ana" and expect it toContain "40"',
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The discount bug",
          summary: "Catch a bug with a test, fix it and keep it out",
          minutes: 15,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Two angry customers",
              body: "Ana's shop has two rules. From 100 up, an order gets 10 off. Then a gift card takes off what's on it, but nobody pays less than 0. Yesterday someone with an order of exactly 100 paid the full price. Someone else had an order of 5 and a gift card of 20, and the shop owed them 15. Fix it for good.",
            },
            {
              kind: "write",
              title: "Show both bugs",
              prompt:
                "Don't fix anything yet. Write tests for the two complaints, with what those customers should have paid. `toPay(80, 0)` is an order of 80 without a card. Both have to be red now, and turn green once the code is right",
              lang: "js",
              tests: "mine",
              red: true,
              file: "pay.test.js",
              files: [{ name: "pay.js", src: TO_PAY_BROKEN }],
              before: using("toPay", "pay.js"),
              solution: `test("an order of exactly 100 gets 10 off", () => {
  expect(toPay(100, 0)).toBe(90)
})

test("a big gift card never costs the shop money", () => {
  expect(toPay(5, 20)).toBe(0)
})`,
              expected: "",
              copies: [
                {
                  say: "both bugs are fixed",
                  files: copy("pay.js", TO_PAY),
                },
                {
                  say: "only the gift card is fixed",
                  bad: true,
                  files: copy(
                    "pay.js",
                    TO_PAY.replace("total >= 100", "total > 100")
                  ),
                },
                {
                  say: "only the order of 100 is fixed",
                  bad: true,
                  files: copy(
                    "pay.js",
                    TO_PAY.replace("  if (card > price) return 0\n", "")
                  ),
                },
              ],
              hints: [
                "Read both complaints again. What went in, and what should have come out?",
                "One test per complaint. toPay takes the total and what's on the gift card",
                "Expect toPay(100, 0) to be 90, and toPay(5, 20) to be 0",
              ],
            },
            {
              kind: "write",
              title: "Turn them green",
              prompt:
                "Now write `toPay` so that all tests pass. The rules: 100 or more gets 10 off, then the gift card comes off, and nobody pays less than 0",
              lang: "js",
              tests: "given",
              file: "pay.js",
              files: [
                {
                  name: "pay.test.js",
                  src: `import { expect, test } from "vitest"
import { toPay } from "./pay.js"

test("exactly 100 gets 10 off", () => {
  expect(toPay(100, 0)).toBe(90)
})

test("nobody pays less than 0", () => {
  expect(toPay(5, 20)).toBe(0)
})`,
                },
              ],
              solution: TO_PAY,
              expected: "",
              cases: [
                {
                  when: "an order stays below 100",
                  files: copy(
                    "pay.test.js",
                    'import { expect, test } from "vitest"\nimport { toPay } from "./pay.js"\n\ntest("99", () => {\n  expect(toPay(99, 0)).toBe(99)\n  expect(toPay(40, 15)).toBe(25)\n})'
                  ),
                  expected: "",
                },
                {
                  when: "someone has a big order and a gift card",
                  files: copy(
                    "pay.test.js",
                    'import { expect, test } from "vitest"\nimport { toPay } from "./pay.js"\n\ntest("both", () => {\n  expect(toPay(300, 50)).toBe(240)\n  expect(toPay(105, 10)).toBe(85)\n})'
                  ),
                  expected: "",
                },
              ],
              hints: [
                "Three rules in a row. Does the order you do them in matter?",
                "The 10 off looks at the total, before the gift card. The last step makes sure it's never below 0. And can the test see your function?",
                "Export toPay. Take 10 off when total >= 100, take off the card, and give back 0 when what's left is less than that",
              ],
            },
            {
              kind: "write",
              title: "Before the next rewrite",
              prompt:
                "There's one new rule: a card with less than 0 on it stops with Broken card. Someone wants to rewrite `toPay` next month. Write the tests they need, so that every rule is safe. The two old bugs are among the broken copies",
              lang: "js",
              tests: "mine",
              file: "pay.test.js",
              files: [{ name: "pay.js", src: TO_PAY_CARD }],
              before: using("toPay", "pay.js"),
              solution: `test.each([
  [99, 0, 99],
  [100, 0, 90],
  [200, 0, 190],
  [105, 10, 85],
  [5, 20, 0],
])("%i with a card of %i pays %i", (total, card, pays) => {
  expect(toPay(total, card)).toBe(pays)
})

test("a card below 0 stops", () => {
  expect(() => toPay(50, -5)).toThrow("Broken card")
})`,
              expected: "",
              copies: [
                {
                  say: "rewritten in fewer lines",
                  files: copy(
                    "pay.js",
                    'export const toPay = (total, card) => {\n  if (card < 0) throw new Error("Broken card")\n  return Math.max(0, total - (total < 100 ? 0 : 10) - card)\n}'
                  ),
                },
                {
                  say: "an order of exactly 100 pays the full price",
                  bad: true,
                  files: copy(
                    "pay.js",
                    TO_PAY_CARD.replace("total >= 100", "total > 100")
                  ),
                },
                {
                  say: "a big card costs the shop money",
                  bad: true,
                  files: copy(
                    "pay.js",
                    TO_PAY_CARD.replace("  if (card > price) return 0\n", "")
                  ),
                },
                {
                  say: "an order of 99 gets 10 off too",
                  bad: true,
                  files: copy(
                    "pay.js",
                    TO_PAY_CARD.replace("total >= 100", "total >= 99")
                  ),
                },
                {
                  say: "big orders get 10 percent off, not 10",
                  bad: true,
                  files: copy(
                    "pay.js",
                    TO_PAY_CARD.replace("price - 10", "(price * 90) / 100")
                  ),
                },
                {
                  say: "the gift card comes off before the check for 100",
                  bad: true,
                  files: copy(
                    "pay.js",
                    'export function toPay(total, card) {\n  if (card < 0) throw new Error("Broken card")\n  const rest = total - card\n  return Math.max(0, rest >= 100 ? rest - 10 : rest)\n}'
                  ),
                },
                {
                  say: "a card of -5 makes the order more expensive",
                  bad: true,
                  files: copy("pay.js", TO_PAY),
                },
              ],
              hints: [
                "Every rule needs an order that would come out wrong without it. Which orders are at an edge, or use two rules at once?",
                "Exactly 100 and right below it. An order where 10 and 10 percent differ. A gift card that brings a big order under 100, one that's bigger than the order, and one below 0",
                'Try 99, 100 and 200 without a card, 105 with 10 on it and 5 with 20 on it. And expect(() => toPay(50, -5)).toThrow("Broken card")',
              ],
            },
            {
              kind: "essay",
              title: "How could this happen",
              question:
                "Ana says: the report said 100% coverage and all tests were green, and still two customers got the wrong price. How is that possible? And what happens when someone brings one of these two bugs back?",
              points: [
                "Coverage only says the lines ran in a test, not that anyone checked the right values, like exactly 100 or a gift card bigger than the price",
                "The new tests were red with the bug and green after the fix, and they run on every change, so when a bug comes back they turn red again",
              ],
              sample:
                "The report only counts which lines ran. They all ran, but no test ever tried an order of exactly 100, or a gift card bigger than the order, so nobody saw what came out. Now there's a test for each of the two. I saw them fail with the old code and pass with the new one, so I know they really look at these bugs. They run at every change. If someone brings one of them back, the test turns red before a customer finds it.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})
