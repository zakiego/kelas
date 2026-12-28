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
  summary: "Learn to write tests that find a mistake before your users do",
  levels: [
    {
      id: "basic",
      goal: "write tests that find real mistakes, and tell when a test can't find any",
      needs: "JavaScript Intermediate",
      lessons: [
        {
          slug: "first-test",
          title: "Write your first test",
          summary:
            "Let the computer compare what your code gives with what it should give",
          blocks: [
            {
              kind: "read",
              title: "A test is code that checks other code",
              body: "A test calls a function with values you chose, and compares the result with the answer you already know. If the two are different, the test fails.\n\nIn the code, `test` takes a name and a function that does the checking. `expect` takes the result of `total([8, 15])`, and `toBe` says what it should be: 23, because 8 + 15 is 23. The imports get `expect` and `test` from Vitest, the program that runs your tests, and `total` from the file you want to check.\n\nIn the drawing, the truck is the test and the bridge is your code. The truck crosses again after every change. So it finds the bad plank before anyone else is on the bridge.",
              figure: "truck",
              code: {
                lang: "js",
                src: '// Vitest runs your tests. In a\n// project of your own: npx vitest\nimport { expect, test } from "vitest"\nimport { total } from "./total.js"\n\ntest("adds up two prices", () => {\n  expect(total([8, 15])).toBe(23)\n})',
              },
            },
            {
              kind: "write",
              title: "Test that a big order ships for free",
              prompt:
                "`shipping` gets the total of an order and returns what shipping costs. From 50 and up it's free, so 0. All other orders pay 5. Write one test: an order of 80 ships for free. You can pick the name of the test yourself. We run your test on this code, where it has to pass, and on a copy with a mistake in it, where it has to fail",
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
                "A test has a name and a function. In that function, you compare the result you got with the result it should be",
                "Look at the test in the reading step. Which function do you call here, with which number, and what should come out?",
                'Write test("...", () => { }) with your own name in it. Between the curly braces goes expect(shipping(80)).toBe(0)',
              ],
            },
            {
              kind: "quiz",
              title: "A failing test for total",
              question:
                "`total` adds up a list of prices. This test fails, and the message says: Wanted 24, got 23. What do you do?",
              code: {
                lang: "js",
                src: 'test("adds up two prices", () => {\n  expect(total([8, 15])).toBe(24)\n})',
              },
              options: [
                "Change total, because the test says what's right",
                "Change the test, because 8 and 15 make 23",
                "Run it again until it passes",
              ],
              answer: 1,
              why: "A failing test only tells you that the code and the test don't agree. You have to work out which of the two is wrong. 8 + 15 is 23, so total is right and the 24 in the test is a mistake. But never change the number only to make a test pass. Vitest itself writes this message as: expected 23 to be 24",
            },
            {
              kind: "write",
              title: "Test both kinds of orders",
              prompt:
                "Your last test only looks at a big order. If someone changes `shipping` so that every order is free, that test still passes. Write the tests that check both kinds of orders: from 50 and up shipping is free, and below that it costs 5",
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
                "This function can give two answers. Is there a test for each of them?",
                "Write two tests, each with its own name. One uses an order above 50, the other an order below it",
                "One test expects shipping(80) to be 0. The other expects shipping(20) to be 5",
              ],
            },
            {
              kind: "quiz",
              title: "A good name for a test",
              question:
                "Your tests run every night. In the morning one has failed, and the list only shows its name. Which name tells you the most about what's broken?",
              options: [
                "shipping works correctly",
                "shipping test 3",
                "calls shipping with 50",
                "an order of 50 ships for free",
              ],
              answer: 3,
              why: "This name says what should be true, so when the test fails you know what isn't true anymore: an order of 50 has to pay. \"calls shipping with 50\" says what the test does, but not what should come out. The other two don't even say which kind of order it is",
            },
          ],
        },
        {
          slug: "see-it-fail",
          title: "Make sure your test can fail",
          summary: "Find out if a test really looks at your code",
          blocks: [
            {
              kind: "read",
              title: "Break the code to check your test",
              body: "A test can pass for the wrong reason. Maybe it calls the wrong function, or it never compares anything. Then it also passes when the code is broken, and nobody notices.\n\nSo check every new test once. Break the code on purpose and run the test: it has to fail. People call that red. Then put the code back, and the test has to pass, which is called green. Now you know the test really looks at this code.\n\nIn the drawing, the lamp is the test and the bridge is the code. The bridge breaks and the lamp stays green, because its cable was never plugged in. Ana plugs it in while the bridge is broken, and the lamp turns red.",
              figure: "lamp",
            },
            {
              kind: "quiz",
              title: "A test for a broken total",
              question:
                "Someone broke `total`, and now it always returns 0. What happens when you run this test?",
              code: {
                lang: "js",
                src: 'test("adds up two prices", () => {\n  const sum = total([8, 15])\n  expect(sum).toBe(sum)\n})',
              },
              options: [
                "It fails, because 0 isn't 23",
                "It passes",
                "You get an error, because sum is used twice",
              ],
              answer: 1,
              why: "sum is 0, so the test compares 0 with 0, and that's always the same. It would pass with any answer. The value in toBe has to come from you, like the 23 you worked out yourself, and never from the code you're testing",
            },
            {
              kind: "sort",
              title: "Which tests find this mistake?",
              question:
                "Someone broke `total` on purpose: it leaves out the last price. The code shows two of its answers. What does each test do with this broken `total`?",
              code: {
                lang: "js",
                src: "total([8, 15]) // 8\ntotal([5]) // 0",
              },
              groups: ["Turns red", "Stays green"],
              items: [
                {
                  text: "`expect(total([8, 15])).toBe(23)`",
                  group: 0,
                  why: "Without the last price, the sum is 8. The test wants 23",
                },
                {
                  text: "`expect(total([8, 15]) === 23)`",
                  group: 1,
                  why: "expect gets the value false, but no toBe follows. So nothing is compared",
                },
                {
                  text: "`expect(total([])).toBe(0)`",
                  group: 1,
                  why: "An empty list has no last price to leave out. The answer is still 0, and that's right",
                },
                {
                  text: "`expect(total([5])).toBe(5)`",
                  group: 0,
                  why: "The only price is also the last one, so the sum is 0. The test wants 5",
                },
                {
                  text: "`expect(total([8, 15])).toBeGreaterThan(0)`",
                  group: 1,
                  why: "This asks for a number above 0. The wrong answer 8 is above 0 too",
                },
                {
                  text: "`expect(total([1, 1, 1])).toBe(3)`",
                  group: 0,
                  why: "Only two of the three prices are added, so the sum is 2. The test wants 3",
                },
              ],
              hint: "Work out what the broken total returns for each card. Is that still what the test asks for?",
            },
            {
              kind: "write",
              title: "Pick amounts that show a mistake",
              prompt:
                "`toPay` returns what a customer pays. Members get 10 percent off, and everyone else pays the full amount. Write tests for both rules. Think of the mistakes someone could make here, and pick whole amounts where such a mistake gives another result",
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
                  say: "members get 10 off instead of 10 percent",
                  bad: true,
                  files: copy(
                    "price.js",
                    "export const toPay = (amount, member) => (member ? amount - 10 : amount)"
                  ),
                },
              ],
              hints: [
                "There are two kinds of customers, so there are two things to check",
                "For which amount are 10 off and 10 percent off the same? A test with that amount can't show if someone mixed them up",
                "Don't use 100. Expect toPay(200, true) to be 180, and toPay(200, false) to be 200",
              ],
            },
            {
              kind: "essay",
              title: "A deleted line and 200 green tests",
              question:
                'By accident you delete a line in the code for discounts. All 200 tests still pass. A teammate says: "Great, then we didn\'t need that line." What do you tell them, and what do you do next?',
              points: [
                "Green only means that no test noticed. It can be that no test looks at what that line does",
                "Write a test for what the line did, see it fail without the line, then put the line back and see it pass",
              ],
              sample:
                "Green tests don't show that the line is useless. They only show that none of the 200 tests checks what that line did. I'd find out what the line was for, and write a test for that. Without the line, the new test has to fail. Then I put the line back, and the test has to pass. If nobody knows what the line was for, not even the person who wrote it, we can talk about removing it.",
            },
          ],
        },
        {
          slug: "compare",
          title: "Compare arrays and objects",
          summary: "Know when to use toBe and when to use toEqual",
          blocks: [
            {
              kind: "read",
              title: "toBe and toEqual compare in different ways",
              body: "`toBe` checks if two values are the very same thing. For numbers and text that works well. But when you write `[1, 2]` twice, you make two separate arrays, even though their content is the same. So the first line of the code fails.\n\n`toEqual` compares the content. In an array it compares every item, and in an object every field. It also goes into objects that are inside an array, like the cart in the last lines: the test makes a new array with a new object, and it passes because the name is tea in both.\n\nSo use `toBe` for numbers, text, `true` and `false`, and `toEqual` for arrays and objects.",
              code: {
                lang: "js",
                src: 'expect([1, 2]).toBe([1, 2]) // fails\nexpect([1, 2]).toEqual([1, 2]) // passes\n\nconst cart = [{ name: "tea" }]\nexpect(cart).toEqual([{ name: "tea" }])',
              },
            },
            {
              kind: "write",
              title: "Test which products are in stock",
              prompt:
                "`inStock` gets a list of products and returns the names of the ones you can still buy, in the same order. A product with stock 0 is left out. Write a test with a few products of your own. We also run it on copies with a mistake: a wrong product, a wrong order, or something else than names",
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
                  say: "the same result, written with a loop",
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
                  say: "sold out products are in the list too",
                  bad: true,
                  files: copy(
                    "stock.js",
                    "export const inStock = (products) => products.map((p) => p.name)"
                  ),
                },
                {
                  say: "it gives whole products instead of names",
                  bad: true,
                  files: copy(
                    "stock.js",
                    "export const inStock = (products) => products.filter((p) => p.stock > 0)"
                  ),
                },
                {
                  say: "the names come out in reverse order",
                  bad: true,
                  files: copy(
                    "stock.js",
                    "export const inStock = (products) => products.filter((p) => p.stock > 0).map((p) => p.name).reverse()"
                  ),
                },
              ],
              hints: [
                "The result is an array. Which of the two compares what's in it, toBe or toEqual?",
                "With only one product, you can't see if the order is right. And without a sold out product, you can't see if it's left out",
                "Make three products, one of them with stock 0. Call inStock with them, and use toEqual with the names of the other two",
              ],
            },
            {
              kind: "write",
              title: "Test that the old cart doesn't change",
              prompt:
                "`withItem` gets a cart and an item. It returns a new cart with the item at the end. The cart you gave it must not change, because the page still shows it. Write tests for both: the new cart is right, and the old cart is still the same",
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
                  say: "the same result, written with concat",
                  files: copy(
                    "cart.js",
                    "export const withItem = (cart, item) => cart.concat([item])"
                  ),
                },
                {
                  say: "the item is added to the old cart too",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "export function withItem(cart, item) {\n  cart.push(item)\n  return cart\n}"
                  ),
                },
                {
                  say: "the item is put at the front",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "export const withItem = (cart, item) => [item, ...cart]"
                  ),
                },
              ],
              hints: [
                "There are two things to check: what withItem returns, and what happened to the cart you gave it",
                "To look at the old cart afterwards, you need a variable for it. Put it in a const before you call withItem",
                'One test compares withItem(["tea"], "cake") with ["tea", "cake"]. The other keeps a cart in a const, calls withItem with it, and expects that const to still equal ["tea"]',
              ],
            },
            {
              kind: "quiz",
              title: "A test for 0.1 + 0.2",
              question: "What happens when you run this test?",
              code: {
                lang: "js",
                src: 'test("adds up cents", () => {\n  expect(0.1 + 0.2).toBe(0.3)\n})',
              },
              options: [
                "It fails, because the sum isn't exactly 0.3",
                "It passes",
                "It sometimes fails, depending on the computer",
              ],
              answer: 0,
              why: "A computer can't store 0.1 exactly, so the sum is 0.30000000000000004, on every computer. toBe only passes when the numbers are exactly the same. For measurements you can use toBeCloseTo(0.3), which allows a tiny difference. For money, count in whole cents: 10 + 20 is exactly 30",
            },
          ],
        },
        {
          slug: "errors",
          title: "Test that code stops with an error",
          summary: "Use toThrow to check that a wrong input is refused",
          blocks: [
            {
              kind: "read",
              title: "toThrow checks that there's an error",
              body: "Some code has to stop with an error, for example when someone sends an empty cart. That's easy to break without noticing, because then the code just goes on. So it needs a test too.\n\n`toThrow` passes when there's an error, and fails when there isn't. In the code, `expect` doesn't get the result of a call. It gets the function `() => ship([])`, and `toThrow` calls that function itself, so it can catch the error.\n\nThe text in `toThrow(\"Empty\")` has to be a part of the error message. Without a text, any error is good enough, also one that comes from a typing mistake in your code. So add a part of the message.",
              code: {
                lang: "js",
                src: '// ship stops when the cart is empty\ntest("no empty carts", () => {\n  expect(() => ship([]))\n    .toThrow("Empty")\n})',
              },
            },
            {
              kind: "quiz",
              title: "A red test, although the error is right",
              question:
                "`ship` stops with the error Empty order, and that's what it should do. But this test still fails. Why?",
              code: {
                lang: "js",
                src: 'test("no empty orders", () => {\n  expect(ship([]))\n    .toThrow("Empty order")\n})',
              },
              options: [
                "toThrow doesn't accept a text",
                "The error happens before expect can do anything",
                "The test needs a try and a catch",
              ],
              answer: 1,
              why: "JavaScript first runs ship([]), to get the value for expect. That call throws the error, and the test stops right there, before toThrow is reached. With expect(() => ship([])) you hand over a function that hasn't run yet. Then toThrow calls it and catches the error",
            },
            {
              kind: "write",
              title: "Test an account with too little money",
              prompt:
                "`withdraw` gets the balance of an account and the amount someone takes out. It returns what's left. When the amount is more than the balance, it stops with the error Not enough money. Write tests for both, and check the message of the error too",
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
                  say: "the account goes below zero and nobody is told",
                  bad: true,
                  files: copy(
                    "account.js",
                    "export const withdraw = (balance, amount) => balance - amount"
                  ),
                },
                {
                  say: "it always stops, even when there's enough money",
                  bad: true,
                  files: copy(
                    "account.js",
                    'export function withdraw() {\n  throw new Error("Not enough money")\n}'
                  ),
                },
                {
                  say: "the message only says Error 17",
                  bad: true,
                  files: copy(
                    "account.js",
                    'export function withdraw(balance, amount) {\n  if (amount > balance) throw new Error("Error 17")\n  return balance - amount\n}'
                  ),
                },
              ],
              hints: [
                "Write one test for when there's enough money, and one for when there isn't",
                "In the second test, toThrow has to do the call itself. And without a text, toThrow accepts any error",
                'Expect withdraw(100, 30) to be 70. In the other test, use expect(() => withdraw(100, 130)).toThrow("Not enough money")',
              ],
            },
            {
              kind: "quiz",
              title: "A test with its own try and catch",
              question:
                "Someone tests the error without `toThrow`, like this. Later, a change breaks `withdraw`, and it never throws an error anymore. What happens with this test?",
              code: {
                lang: "js",
                src: 'test("stops in time", () => {\n  try {\n    withdraw(100, 130)\n  } catch (error) {\n    expect(error.message).toBe(\n      "Not enough money"\n    )\n  }\n})',
              },
              options: [
                "It fails, because there's no error to catch",
                "It passes, because its expect never runs",
                "It fails, because the message is undefined",
              ],
              answer: 1,
              why: "Without an error, the code in catch never runs, and the only expect is in there. A test where no expect fails is green, even when none of them ran. The same happens with an expect in a loop over an empty list. toThrow is safer, because it fails when there's no error",
            },
          ],
        },
        {
          slug: "edges",
          title: "Test the values at the edge",
          summary: "Pick the few values where a mistake shows up",
          blocks: [
            {
              kind: "read",
              title: "Mistakes often sit exactly at the limit",
              body: "You can't test every number, so pick the ones where a mistake is most likely. That's usually at an edge: the value where the answer changes. A common mistake there is to write `>` where it should be `>=`. The two only differ at the limit itself.\n\nSo test exactly the limit and the values right next to it. Also try nothing and one, because code often forgets an empty list.\n\nIn the drawing, the bridge allows up to 10 tons, and the barrier is the code. Trucks of 3 and 30 tons get the right answer. Only the truck of exactly 10 shows the mistake: it's allowed, but the barrier stays down.",
              figure: "limit",
            },
            {
              kind: "quiz",
              title: "Find the mistake with one order",
              question:
                "Shipping should be free from 50 and up, but this code has a mistake. You may try one order. Which total shows the mistake?",
              code: {
                lang: "js",
                src: "const isFree = (total) => total > 50",
              },
              options: ["0", "49", "50", "51"],
              answer: 2,
              why: "With 50, the code says that shipping isn't free, because 50 isn't more than 50. It should be free, so there has to be >= in the code. For 0, 49 and 51 the answer is the same with > and with >=, so they can't show it. The tests with 80 and 20 in the first lesson don't find this mistake either",
            },
            {
              kind: "write",
              title: "Find four mistakes in a price",
              prompt:
                "`cost` returns the price of an order of cups. A cup costs 10, so no cups cost 0. An order of 10 cups or more gets 5 off, one time for the whole order. There are four copies, each with a different mistake. Write tests that pass on this code and fail on all four copies",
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
                  say: "9 cups already get 5 off",
                  bad: true,
                  files: copy(
                    "cost.js",
                    "export const cost = (cups) => (cups >= 9 ? cups * 10 - 5 : cups * 10)"
                  ),
                },
                {
                  say: "an order without cups costs 10",
                  bad: true,
                  files: copy(
                    "cost.js",
                    "export const cost = (cups) => (cups >= 10 ? cups * 10 - 5 : Math.max(1, cups) * 10)"
                  ),
                },
                {
                  say: "in a big order, 5 comes off again for every extra cup",
                  bad: true,
                  files: copy(
                    "cost.js",
                    "export const cost = (cups) => (cups >= 10 ? cups * 10 - (cups - 9) * 5 : cups * 10)"
                  ),
                },
              ],
              hints: [
                "At how many cups does the price change? And what's the smallest order you can make?",
                "Test exactly where the price changes, and one cup before that. Add a test for no cups at all, and one for a much bigger order",
                "Expect cost(0) to be 0, cost(9) to be 90, cost(10) to be 95 and cost(20) to be 195",
              ],
            },
            {
              kind: "read",
              title: "test.each runs one test with many values",
              body: 'When you test several values, the tests often differ only in their numbers. `test.each` saves you from copying them. You give it a list of rows, and it runs the test once for every row.\n\nIn the code there are two rows, so there are two tests. The values of a row go into the function in order: in the first test `total` is 49 and `pays` is 5, and in the second they\'re 50 and 0.\n\nIn the name, every `%i` is replaced by the next number of the row. So the first test is called "49 pays 5". When a test fails, its name tells you which row it was.',
              code: {
                lang: "js",
                src: 'test.each([\n  [49, 5],\n  [50, 0],\n])("%i pays %i", (total, pays) => {\n  expect(shipping(total)).toBe(pays)\n})\n\n// Two tests: 49 pays 5, and 50 pays 0',
              },
            },
            {
              kind: "write",
              title: "Count the pages of a shop",
              prompt:
                "A shop shows 10 products on a page. `pages` returns how many pages it needs for all its products. The last page can have fewer than 10 products, and an empty shop needs 0 pages. `Math.ceil` rounds up to a whole number. Write tests that find the mistake in every broken copy. You can use `test.each` or separate tests",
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
                  say: "the same result, counted page by page",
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
                  say: "the 11th product isn't on any page",
                  bad: true,
                  files: copy(
                    "pages.js",
                    "export const pages = (count) => (count > 0 && count < 10 ? 1 : Math.floor(count / 10))"
                  ),
                },
                {
                  say: "an empty shop has a page with nothing on it",
                  bad: true,
                  files: copy(
                    "pages.js",
                    "export const pages = (count) => Math.max(1, Math.ceil(count / 10))"
                  ),
                },
                {
                  say: "a shop with fewer than 10 products has no pages",
                  bad: true,
                  files: copy(
                    "pages.js",
                    "export const pages = (count) => (count < 10 ? 0 : Math.ceil(count / 10))"
                  ),
                },
              ],
              hints: [
                "At how many products does the shop need one more page? Test the numbers on both sides of that",
                "Try no products, a few products, exactly one full page, and one product more than that",
                "Expect 0 products to need 0 pages, 1 to need 1, 10 to need 1 and 11 to need 2",
              ],
            },
            {
              kind: "quiz",
              title: "One test for a new search page",
              question:
                "A teammate built a search page that shows the first result in big letters. You may write one test. Which one is most likely to find a mistake?",
              options: [
                "A search for tea, which finds three products",
                "The same search twice in a row",
                "A search that finds nothing at all",
              ],
              answer: 2,
              why: "Your teammate tried a normal search many times while building the page, so that works. But when nothing is found, there's no first result. Code that shows it anyway breaks, and that's easy to forget",
            },
          ],
        },
        {
          slug: "covered",
          title: "What code coverage tells you",
          summary: "See what a coverage report shows, and what it can't show",
          blocks: [
            {
              kind: "read",
              title: "Coverage counts the lines that ran",
              body: "Code coverage is the part of your code that ran during the tests. The table shows a coverage report. In `refund.js`, lines 8 to 21 never ran. So no test tries that part, and that's useful to know.\n\nBut 100% doesn't mean that everything was checked. A line counts as soon as it runs, even when no `expect` looks at the result.\n\nIn the drawing, every plank is a line of code. The inspector walks over the bridge with his eyes closed, like a test without an `expect`. He stepped on every plank, so his report says 100%. He only finds the crack when he looks.",
              figure: "planks",
              table: {
                caption: "How much of each file ran during the tests",
                head: ["File", "Lines that ran", "Lines that never ran"],
                rows: [
                  ["shipping.js", "100%", "none"],
                  ["refund.js", "40%", "8 to 21"],
                ],
              },
            },
            {
              kind: "quiz",
              title: "100% coverage for sharing a bill",
              question:
                "`share` splits a bill between friends. The test passes, and the coverage report says 100%. Can there still be a mistake?",
              code: {
                lang: "js",
                src: 'function share(total, people) {\n  return total / people\n}\n\ntest("splits the bill", () => {\n  expect(share(90, 3)).toBe(30)\n})',
              },
              options: [
                "Yes, with 0 people everyone pays Infinity",
                "No, with 100% every case was tested",
                "No, because then the test would fail",
              ],
              answer: 0,
              why: "share has one line, and the call share(90, 3) runs it. That's enough for 100%. The report counts which lines ran, and says nothing about the values you didn't try. With 0 people, 90 / 0 gives Infinity in JavaScript, and no test looks at that",
            },
            {
              kind: "write",
              title: "Add the checks that are missing",
              prompt:
                "`withCode` returns what an order costs with a discount code. The code `TEA10` takes 10 off, any other code changes nothing, and nobody pays less than 0. The given test runs every line, so coverage is 100%, but it has no `expect`. Add tests that check all three rules",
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
                  say: "with TEA10, a cheap order costs less than zero",
                  bad: true,
                  files: copy(
                    "code.js",
                    'export const withCode = (total, code) => (code === "TEA10" ? total - 10 : total)'
                  ),
                },
              ],
              hints: [
                "The prompt names three rules. Which test checks each of them?",
                "Try the right code, a wrong code, and a total that's smaller than what comes off",
                'Expect withCode(50, "TEA10") to be 40, withCode(50, "CAKE") to be 50 and withCode(5, "TEA10") to be 0',
              ],
            },
            {
              kind: "sort",
              title: "What does a coverage report show?",
              question:
                "Which of these problems can you see in a coverage report?",
              groups: ["In the report", "Not in there"],
              items: [
                {
                  text: "A file has tests, but its lines for refunds never ran",
                  group: 0,
                  why: "Lines that never ran are exactly what coverage counts",
                },
                {
                  text: "A test calls `total`, and nobody compares the result",
                  group: 1,
                  why: "The lines did run, so they count. Whether an expect looked at the result makes no difference to that count",
                },
                {
                  text: "The shop promised gift wrapping, and nobody wrote the code for it",
                  group: 1,
                  why: "Coverage counts lines of code. For code that doesn't exist, there are no lines to count",
                },
                {
                  text: "No test ever reached the code inside a `catch`",
                  group: 0,
                  why: "Nothing went wrong in any test, so those lines never ran",
                },
                {
                  text: "An `if` uses `>` where it should be `>=`, and the tests ran both branches",
                  group: 1,
                  why: "Every line ran, so it counts as 100%. Only the value exactly at the limit was never tried",
                },
              ],
              hint: "Coverage only knows which lines ran. Is that enough to notice this problem?",
            },
            {
              kind: "essay",
              title: "A rule that asks for 100% coverage",
              question:
                "Your team gets a new rule: nobody may merge code with less than 100% coverage. Your boss says that means there won't be any bugs. What will people do to reach that number, and what would you suggest instead?",
              points: [
                "People will write tests that only run the lines without checking anything, so the number goes up and no more mistakes get caught",
                "Use the report to find important code that no test runs, and judge a test by whether it fails when you break the code",
              ],
              sample:
                "People will write tests that call everything and check nothing, because that's the quickest way to 100%. The number goes up, but the tests don't find more mistakes. I'd still use the report, to find important code that no test runs, like payments or refunds. And for the code that matters most, I'd ask: if I break this line, does a test fail? That says more about our tests than a percentage does.",
            },
          ],
        },
        {
          slug: "behavior",
          title: "Test what the code does, not how",
          summary: "Write tests that still work after the code is rewritten",
          blocks: [
            {
              kind: "read",
              title: "Check the result, not the inside",
              body: "Sooner or later someone rewrites your code to make it cleaner or faster, while it keeps doing the same. That's called refactoring. Your tests should tell you if it still works. They can only do that when they check what goes in and what comes out.\n\nIn the code, `cart.items` is how this cart stores its things. A rewritten cart may store them in another way, and then the first `expect` fails while nothing is wrong. `cart.total()` is what people use the cart for, so the second one stays right.\n\nIn the drawing, the truck checks if you can cross, and the man counts planks. The new steel bridge has no planks, so his check fails, although the bridge is fine.",
              figure: "rebuild",
              code: {
                lang: "js",
                src: 'cart.add("tea", 8)\n\n// Looks at the inside\nexpect(cart.items.length).toBe(1)\n\n// Looks at the result\nexpect(cart.total()).toBe(8)',
              },
            },
            {
              kind: "write",
              title: "Test a cart that will be rewritten",
              prompt:
                "`makeCart` makes an empty cart. `add` puts something in it, and the same thing can go in twice. `total` returns the sum of all the prices. Every customer gets a cart of their own, so what's in one cart never shows up in another. Next week someone rewrites this code, and `items` may be gone. Write tests that will still be right after that, and that fail when a total is wrong",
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
                  say: "rewritten, it only keeps the sum",
                  files: copy(
                    "cart.js",
                    "export function makeCart() {\n  let sum = 0\n  return {\n    add: (name, price) => { sum = sum + price },\n    total: () => sum,\n  }\n}"
                  ),
                },
                {
                  say: "rewritten, it counts with a Map",
                  files: copy(
                    "cart.js",
                    "export function makeCart() {\n  const items = new Map()\n  return {\n    items,\n    add: (name, price) => {\n      const key = `${name} ${price}`\n      const had = items.get(key)?.count ?? 0\n      items.set(key, { price, count: had + 1 })\n    },\n    total: () => {\n      let sum = 0\n      for (const { price, count } of items.values()) sum = sum + price * count\n      return sum\n    },\n  }\n}"
                  ),
                },
                {
                  say: "two teas are counted as one",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "export function makeCart() {\n  const items = {}\n  return {\n    items,\n    add: (name, price) => { items[name] = price },\n    total: () => {\n      let sum = 0\n      for (const price of Object.values(items)) sum = sum + price\n      return sum\n    },\n  }\n}"
                  ),
                },
                {
                  say: "only the last thing you add is counted",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "export function makeCart() {\n  let last = 0\n  return {\n    items: [],\n    add: (name, price) => { last = price },\n    total: () => last,\n  }\n}"
                  ),
                },
                {
                  say: "customers see each other's things in their cart",
                  bad: true,
                  files: copy(
                    "cart.js",
                    "const items = []\nexport const makeCart = () => ({\n  items,\n  add: (name, price) => { items.push(price) },\n  total: () => {\n    let sum = 0\n    for (const price of items) sum = sum + price\n    return sum\n  },\n})"
                  ),
                },
              ],
              hints: [
                "What does someone who uses a cart do with it, and what do they want to know from it?",
                "Use only add and total. Add a few things, and one of them twice. And how can you find out if two carts share something?",
                "In one test, add tea, tea and cake, and expect the total to be all three prices together. In the other, put something in one cart, and expect the total of a new cart to be 0",
              ],
            },
            {
              kind: "quiz",
              title: "14 tests fail after a rewrite",
              question:
                "You rewrite the inside of a file, and 14 tests fail. You read all of them, and find that nothing changed for the users. What did those tests check?",
              options: [
                "What users see, so something in the app must be broken",
                "How the code was built, and not what it does",
                "Not enough, because a complete test would still pass",
              ],
              answer: 1,
              why: "Users notice nothing, so what the code does is still the same. Only the way it's built has changed, and that's what these tests looked at. When tests often fail for nothing, people stop reading them. So replace such a test with one that checks the result",
            },
            {
              kind: "sort",
              title: "Which tests survive a faster search?",
              question:
                "Someone rewrites `search` so it finds products faster. For users, nothing changes. What can happen to each of these tests?",
              groups: ["Still passes", "Can fail"],
              items: [
                {
                  text: "Searching for tea gives iced tea and teapot",
                  group: 0,
                  why: "Finding products is what people use search for, and that hasn't changed",
                },
                {
                  text: "`search` calls `filter` exactly once",
                  group: 1,
                  why: "filter is one way to build it. The faster code may not use filter at all",
                },
                {
                  text: "Searching for a word that no product has gives an empty list",
                  group: 0,
                  why: "The page that shows the results needs this empty list, however the search is built",
                },
                {
                  text: "After a search, there's one thing in the array `search.notes`",
                  group: 1,
                  why: "search uses that array for itself. The new code may keep its notes somewhere else, or keep none",
                },
                {
                  text: "The cheapest product comes first, and the page says so",
                  group: 0,
                  why: "The page promises this order to the user, so it's part of the result",
                },
              ],
              hint: "Think of someone who uses search but never opens the file. Would they notice if this was different?",
            },
            {
              kind: "write",
              title: "Test a text that often changes",
              prompt:
                "`receipt` returns the text of a receipt. Marketing changes the words every week, but the name and the amount always have to be in it. Write a test that checks only those two, so it still passes with other words. `toContain` checks if a text has another text in it",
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
                  say: "the words are friendlier",
                  files: copy(
                    "receipt.js",
                    "export const receipt = (name, total) => `Good morning, ${name}. Thanks for the ${total}!`"
                  ),
                },
                {
                  say: "the amount comes first",
                  files: copy(
                    "receipt.js",
                    "export const receipt = (name, total) => `${total} from ${name}`"
                  ),
                },
                {
                  say: "the amount isn't on the receipt",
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
                "If you compare the whole text, your test fails as soon as marketing changes a word",
                "There are two things that have to be in the text, so check them one by one",
                'Keep receipt("Ana", 40) in a const. Then use toContain twice, once with "Ana" and once with "40"',
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The discount bug",
          summary:
            "Catch two bugs with tests, fix them and make sure they stay away",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Two customers paid the wrong price",
              body: "Ana's shop has two rules for the price. An order of 100 or more gets 10 off. After that, a gift card takes off the amount that's on it, but nobody pays less than 0.\n\nYesterday, two customers complained. One had an order of exactly 100 and paid the full price. The other had an order of 5 and a gift card of 20, and the shop owed them 15.\n\nIn this checkpoint you first write tests that show both bugs. Then you fix the code. After that you write tests for all the rules, because someone will rewrite this code next month. At the end, you explain to Ana how this could happen.",
            },
            {
              kind: "write",
              title: "Write a test for each complaint",
              prompt:
                "`toPay` gets the total of an order and the amount on the gift card. So `toPay(80, 0)` is an order of 80 without a card. Don't fix the code yet. Write a test for each of the two complaints, with the price that customer should have paid. Both tests have to fail now, and pass when the code is right",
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
                "Read the two complaints again. What was the order, what was on the card, and what should the customer have paid?",
                "Write one test for each complaint. A customer without a gift card has 0 on it",
                "Expect toPay(100, 0) to be 90, and toPay(5, 20) to be 0",
              ],
            },
            {
              kind: "write",
              title: "Fix the price",
              prompt:
                "Now write `toPay` in pay.js, so that all the tests pass. An order of 100 or more gets 10 off. Then the amount on the gift card comes off, and nobody pays less than 0. We also try other orders and cards",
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
                  when: "an order is below 100",
                  files: copy(
                    "pay.test.js",
                    'import { expect, test } from "vitest"\nimport { toPay } from "./pay.js"\n\ntest("99", () => {\n  expect(toPay(99, 0)).toBe(99)\n  expect(toPay(40, 15)).toBe(25)\n})'
                  ),
                  expected: "",
                },
                {
                  when: "a customer has a big order and a gift card",
                  files: copy(
                    "pay.test.js",
                    'import { expect, test } from "vitest"\nimport { toPay } from "./pay.js"\n\ntest("both", () => {\n  expect(toPay(300, 50)).toBe(240)\n  expect(toPay(105, 10)).toBe(85)\n})'
                  ),
                  expected: "",
                },
              ],
              hints: [
                "There are three rules, one after the other. Does it matter which one comes first?",
                "Check for 100 with the total, before the gift card comes off. Make sure at the end that the result isn't below 0. And can the test file import your function?",
                "Export toPay. Take 10 off when total >= 100, then take off the card, and return 0 when the result would be below 0",
              ],
            },
            {
              kind: "write",
              title: "Protect every rule with a test",
              prompt:
                "There's one new rule: when a gift card has less than 0 on it, `toPay` stops with the error Broken card. Next month someone rewrites `toPay`. Write tests for every rule, so they notice when one of them breaks. We run your tests on copies with a mistake, and the two old bugs are among them",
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
                  say: "rewritten with fewer lines, and still right",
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
                  say: "with a big gift card, the shop has to pay the customer",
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
                  say: "big orders get 10 percent off instead of 10",
                  bad: true,
                  files: copy(
                    "pay.js",
                    TO_PAY_CARD.replace("price - 10", "(price * 90) / 100")
                  ),
                },
                {
                  say: "with a gift card, an order just above 100 loses its 10 off",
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
                "For every rule, think of an order that gets a wrong price without that rule. Which orders are exactly at a limit, and which ones need two rules at once?",
                "Try exactly 100 and just below it. Try an order where 10 off and 10 percent off differ. Then a card that brings a big order below 100, a card bigger than the order, and a card below 0",
                'Try 99, 100 and 200 without a card, 105 with a card of 10, and 5 with a card of 20. And use expect(() => toPay(50, -5)).toThrow("Broken card")',
              ],
            },
            {
              kind: "essay",
              title: "Explain the bugs to Ana",
              question:
                'Ana says: "The report said 100% coverage and all tests were green. Still, two customers got the wrong price. How is that possible? And what happens when someone brings one of these bugs back?" What do you answer?',
              points: [
                "Coverage only says the lines ran in a test, not that anyone checked the right values, like exactly 100 or a gift card bigger than the price",
                "The new tests were red with the bug and green after the fix, and they run on every change, so when a bug comes back they turn red again",
              ],
              sample:
                "The report only counts which lines ran. They all ran, but no test tried an order of exactly 100, or a gift card that's bigger than the order. So nobody saw the wrong price. Now there's a test for each of the two. I saw them fail with the old code and pass with the new code, so I know they really check these bugs. The tests run after every change. If someone brings one of the bugs back, a test fails before a customer notices it.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})
