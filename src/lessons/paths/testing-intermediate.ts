import { defineLevel } from "../types"

// The first lines of a test file.
const using = (what: string, file: string) =>
  `import { expect, test } from "vitest"
import { ${what} } from "./${file}"`

// The clock is swapped before every test, and put back after it.
const CLOCK = `beforeEach(() => {
  vi.useFakeTimers()
})
afterEach(() => {
  vi.useRealTimers()
})`

// One other copy of the code that the learner's tests run on.
const copy = (name: string, src: string) => [{ name, src }]

const SLOW_SHOP = {
  name: "shop.js",
  src: `const orders = {
  7: [
    { name: "tea", price: 8, count: 2 },
    { name: "cake", price: 15, count: 1 },
  ],
}

export const loadItems = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (orders[id]) resolve(orders[id])
      else reject(new Error("No order"))
    }, 1000)
  })`,
  folded: true as const,
}
const ORDER = `import { loadItems } from "./shop.js"

export async function totalOf(id) {
  const items = await loadItems(id)
  let sum = 0
  for (const { price, count } of items) {
    sum = sum + price * count
  }
  return sum
}`
const SLOW_BANK = {
  name: "bank.js",
  src: `export const ask = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1000)
  })`,
  folded: true as const,
}
const PAY = `import { ask } from "./bank.js"

export async function pay(balance, amount) {
  await ask()
  if (amount > balance) {
    throw new Error("Not enough money")
  }
  return balance - amount
}`

const PLACE = `export function placeOrder(order, { save, tell }) {
  if (order.items.length === 0) return false
  save(order)
  tell(\`Order for \${order.name}\`)
  return true
}`
const GREETING = `export async function greeting(id, load) {
  try {
    const user = await load(id)
    return \`Hi \${user.name}\`
  } catch (error) {
    return "Hi there"
  }
}`
const SAVE_SAFE = `export async function saveSafe(order, save) {
  try {
    return await save(order)
  } catch (error) {
    return await save(order)
  }
}`
const SESSION = `const LIFE = 30 * 60 * 1000

export function startSession() {
  const start = Date.now()
  return {
    isOver: () => Date.now() - start >= LIFE,
  }
}`
const MESSAGE = `export function showMessage(text, { show, hide }) {
  show(text)
  setTimeout(hide, 3000)
}`

// The two halves that don't meet, and the one place that joins them.
const HALF_CART = `export function total(items) {
  let sum = 0
  for (const { price } of items) sum = sum + price
  return sum
}`
const HALF_BANK = `export const charge = (cents) => {
  return { dollars: cents / 100 }
}`
const JOINED = `import { charge } from "./bank.js"
import { total } from "./cart.js"

export const checkout = (items) =>
  charge(total(items))`

const HOLD = `export function hold(bike) {
  const start = Date.now()
  return {
    bike,
    isFree: () => Date.now() - start >= 10 * 60 * 1000,
  }
}`
const CONFIRM = `export async function confirm(booking, { charge, send }) {
  await charge(booking.card, booking.price)
  await send(booking.email, \`Enjoy your \${booking.bike}\`)
}`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "test code that waits, sends mail, charges a card and looks at the clock, without doing any of that for real",
  needs: "Testing Basic",
  lessons: [
    {
      slug: "wait-for-it",
      title: "Test code that gives a promise",
      summary: "Use await, so the test doesn't end before the answer is there",
      blocks: [
        {
          kind: "read",
          title: "A test has to wait for a promise",
          body: "Loading something from a server takes time, so `loadUser` gives you a promise. If the test doesn't wait for it, the test is over before the answer is there. No `expect` has failed by then, so the test passes, whatever comes back later.\n\nThat's why the function in the code is `async`, and there's an `await` in front of the call. Now the test waits at that line until the user is loaded, and compares the name after that.\n\nIn the drawing, the truck is the promise and the inspector is the test. The first time, he signs while the truck is still on the bridge. The second time he waits until the end, and sees that the bridge breaks.",
          figure: "signed",
          code: {
            lang: "js",
            src: 'test("loads the name", async () => {\n  const user = await loadUser(1)\n  expect(user.name).toBe("Ana")\n})',
          },
        },
        {
          kind: "quiz",
          title: "A test with .then",
          question:
            "`totalOf` is broken: after one second, its promise gives NaN instead of 31. What happens with this test?",
          code: {
            lang: "js",
            src: 'test("adds up order 7", () => {\n  totalOf(7).then((total) => {\n    expect(total).toBe(31)\n  })\n})',
          },
          options: [
            "It fails, because NaN isn't 31",
            "It passes, because it's over before the answer comes",
            "It waits for one second, and then it fails",
          ],
          answer: 1,
          why: "There's no await, and the test doesn't return the promise either, so nothing makes it wait. It ends right away, before any expect has failed. When the expect fails a second later, Vitest can only report an error that belongs to no test",
        },
        {
          kind: "write",
          title: "Test the total of an order",
          prompt:
            "`totalOf` loads an order, which takes a second, and returns a promise for the total price. Order 7 has two teas of 8 and one cake of 15. Write a test that waits for the total of order 7, and checks that it's right",
          lang: "js",
          tests: "mine",
          file: "order.test.js",
          files: [{ name: "order.js", src: ORDER }, SLOW_SHOP],
          before: using("totalOf", "order.js"),
          solution: `test("adds up order 7", async () => {
  expect(await totalOf(7)).toBe(31)
})`,
          expected: "",
          copies: [
            {
              say: "two teas are counted as one",
              bad: true,
              files: copy("order.js", ORDER.replace("price * count", "price")),
            },
            {
              say: "the customer sees NaN as the total",
              bad: true,
              files: copy(
                "order.js",
                'import { loadItems } from "./shop.js"\n\nexport async function totalOf(id) {\n  const order = loadItems(id)\n  return order.price * order.count\n}'
              ),
            },
          ],
          hints: [
            "totalOf doesn't give you the number itself, but a promise for it. When can you compare?",
            "You need two words. One goes in front of the function that you give to test, the other in front of the call to totalOf",
            "Give test an async function. Inside it, write expect(await totalOf(7)).toBe(31)",
          ],
        },
        {
          kind: "read",
          title: "rejects checks that a promise fails",
          body: "Some promises have to fail. Loading a user that doesn't exist should give an error, for example, and that needs a test too. `rejects` waits until the promise fails, and hands its error to `toThrow`.\n\nThis time you give `expect` the promise itself, `loadUser(99)`, and not a function. The call doesn't stop with an error right away. It returns a promise that fails later, so there's nothing to catch at that moment.\n\nKeep the `await` in front of `expect`, because the test still has to wait. If you forget it, Vitest makes the test fail to warn you.",
          code: {
            lang: "js",
            src: 'test("there is no user 99", async () => {\n  await expect(loadUser(99))\n    .rejects.toThrow("No user")\n})',
          },
        },
        {
          kind: "write",
          title: "Test a payment that can be refused",
          prompt:
            "`pay` gets a balance and an amount. It asks the bank, which takes a second, and returns a promise for the money that's left. You may spend everything you have. When the amount is more than the balance, the promise fails with the error Not enough money. Write tests for a payment that works and one that fails, and check the message too",
          lang: "js",
          tests: "mine",
          file: "pay.test.js",
          files: [{ name: "pay.js", src: PAY }, SLOW_BANK],
          before: using("pay", "pay.js"),
          solution: `test("gives back what's left", async () => {
  expect(await pay(100, 30)).toBe(70)
  expect(await pay(100, 100)).toBe(0)
})

test("fails when there's too little", async () => {
  await expect(pay(100, 130)).rejects.toThrow("Not enough money")
})`,
          expected: "",
          copies: [
            {
              say: "the same result, written with then",
              files: copy(
                "pay.js",
                'import { ask } from "./bank.js"\n\nexport const pay = (balance, amount) =>\n  ask().then(() => {\n    if (amount > balance) throw new Error("Not enough money")\n    return balance - amount\n  })'
              ),
            },
            {
              say: "you can pay with money you don't have",
              bad: true,
              files: copy(
                "pay.js",
                'import { ask } from "./bank.js"\n\nexport async function pay(balance, amount) {\n  await ask()\n  return balance - amount\n}'
              ),
            },
            {
              say: "you can't spend everything you have",
              bad: true,
              files: copy("pay.js", PAY.replace("amount > ", "amount >= ")),
            },
            {
              say: "every payment is refused",
              bad: true,
              files: copy("pay.js", PAY.replace("amount > balance", "true")),
            },
            {
              say: "the message only says Error 17",
              bad: true,
              files: copy(
                "pay.js",
                PAY.replace("Not enough money", "Error 17")
              ),
            },
          ],
          hints: [
            "Write one test for a payment that works, and one for a payment that's refused. Both have to wait for the bank",
            "The first test looks like the one for the order. For the second, use the reading step about rejects. And what happens when you spend exactly everything?",
            'Expect await pay(100, 30) to be 70, and await pay(100, 100) to be 0. Then use await expect(pay(100, 130)).rejects.toThrow("Not enough money")',
          ],
        },
        {
          kind: "sort",
          title: "Which tests notice the missing error?",
          question:
            "`loadUser(99)` should fail with the error No user. Someone broke it, and now its promise gives null. Each line below is the only code in an `async` test. What does that test do now?",
          groups: ["Red", "Green"],
          items: [
            {
              text: '`await expect(loadUser(99)).rejects.toThrow("No user")`',
              group: 0,
              why: "It waits for the promise to fail, but it gives null. So this check fails",
            },
            {
              text: '`try { await loadUser(99) } catch (error) { expect(error.message).toBe("No user") }`',
              group: 1,
              why: "There's no error anymore, so the code in catch never runs. The only expect is in there",
            },
            {
              text: '`expect(await loadUser(99)).toBe("No user")`',
              group: 0,
              why: "It waits and gets null, and that isn't the text No user. A strange test, but it does check the result",
            },
            {
              text: "`await loadUser(99)`",
              group: 1,
              why: "It waits and gets null, but there's no expect that checks it",
            },
            {
              text: '`loadUser(99).catch((error) => { expect(error.message).toBe("No user") })`',
              group: 1,
              why: "The code in catch only runs when the promise fails, and now it doesn't. So the expect never runs",
            },
          ],
          hint: "Follow the null. Does it get to an expect that wants something else?",
        },
      ],
    },
    {
      slug: "pass-it-in",
      title: "Use a stand-in for the real thing",
      summary: "Test code that sends mail, without sending any",
      blocks: [
        {
          kind: "read",
          title: "Pass in the function that sends",
          body: "Some code does something in the real world, like sending a mail. You don't want that in every test. So in a test you use a stand-in: a function that only remembers what it should send.\n\nThat works when you can choose which function is used. `welcomeUser` always calls the real `sendMail`. `welcome` gets the function as a parameter, `send`, so whoever calls it can choose. Programmers call this dependency injection.\n\nIn the drawing, the postman is the function that sends. With the real one, the mayor gets a letter at every test. The cardboard one is the stand-in. The letter stays in his bag, and Ana can check it.",
          figure: "cardboard",
          code: {
            lang: "js",
            src: '// Always the real post\nconst welcomeUser = (user) =>\n  sendMail(user.email, "Hi")\n\n// Whoever calls it chooses\nconst welcome = (user, send) =>\n  send(user.email, "Hi")',
          },
        },
        {
          kind: "quiz",
          title: "Test a function that draws a winner",
          question:
            "`draw` picks a random name from a list. Why is it hard to write a test for this function?",
          code: {
            lang: "js",
            src: "export function draw(names) {\n  const i = Math.floor(\n    Math.random() * names.length\n  )\n  return `${names[i]} wins`\n}",
          },
          options: [
            "A test isn't allowed to call Math.random",
            "The list of names can have any length",
            "Every run can have another winner, and you can't choose who",
          ],
          answer: 2,
          why: "The function calls Math.random itself, so the test doesn't know which name to expect. Pass the random number in as a parameter, and the test decides who wins. The same works for everything you can't control, like the network, mail and the clock",
        },
        {
          kind: "write",
          title: "Let the caller choose how to send",
          prompt:
            "The old `welcome` always sent a real mail, also in tests. Write a new one that gets a user and a function `send`. It calls `send` with the user's address and the text Hi with the name, like Hi Ana. The test shows how it's called",
          lang: "js",
          tests: "given",
          file: "welcome.js",
          files: [
            {
              name: "welcome.test.js",
              src: `import { expect, test } from "vitest"
import { welcome } from "./welcome.js"

test("says hi by name", () => {
  const bag = []
  const send = (to, text) => {
    bag.push({ to, text })
  }
  const ana = { name: "Ana", email: "ana@mail.com" }

  welcome(ana, send)
  expect(bag).toEqual([
    { to: "ana@mail.com", text: "Hi Ana" },
  ])
})`,
            },
          ],
          solution:
            "export const welcome = (user, send) => send(user.email, `Hi ${user.name}`)",
          expected: "",
          cases: [
            {
              when: "the user is Budi, and send works in another way",
              files: copy(
                "welcome.test.js",
                'import { expect, test } from "vitest"\nimport { welcome } from "./welcome.js"\n\ntest("Budi", () => {\n  let sent = ""\n  welcome({ name: "Budi", email: "budi@mail.com" }, (to, text) => { sent = sent + `${to}: ${text}.` })\n  expect(sent).toBe("budi@mail.com: Hi Budi.")\n})'
              ),
              expected: "",
            },
          ],
          hints: [
            "Two things come in: the user, and the function that sends. Your code doesn't need to know if that function is real or a stand-in",
            "Look at send in the test. Which value does it want first, and which one second?",
            "Export welcome with the parameters user and send. Call send with user.email, and with a text made of Hi and user.name",
          ],
        },
        {
          kind: "write",
          title: "Test who gets a reminder",
          prompt:
            "`remind` gets a list of orders and a function `send`. Everyone who hasn't paid gets one mail with the text Please pay. People who have paid get nothing. Write the test, with your own stand-in for `send`",
          lang: "js",
          tests: "mine",
          file: "remind.test.js",
          files: [
            {
              name: "remind.js",
              src: `export function remind(orders, send) {
  for (const { email, paid } of orders) {
    if (!paid) send(email, "Please pay")
  }
}`,
            },
          ],
          before: using("remind", "remind.js"),
          solution: `test("only reminds who hasn't paid", () => {
  const bag = []
  const orders = [
    { email: "ana@mail.com", paid: false },
    { email: "budi@mail.com", paid: true },
    { email: "citra@mail.com", paid: false },
  ]
  remind(orders, (to, text) => bag.push(\`\${to}: \${text}\`))
  expect(bag).toEqual([
    "ana@mail.com: Please pay",
    "citra@mail.com: Please pay",
  ])
})`,
          expected: "",
          copies: [
            {
              say: "the same result, written with filter",
              files: copy(
                "remind.js",
                'export const remind = (orders, send) => {\n  orders.filter((o) => !o.paid).forEach((o) => { send(o.email, "Please pay") })\n}'
              ),
            },
            {
              say: "people who have paid get a mail too",
              bad: true,
              files: copy(
                "remind.js",
                'export function remind(orders, send) {\n  for (const { email } of orders) send(email, "Please pay")\n}'
              ),
            },
            {
              say: "the mail has no text",
              bad: true,
              files: copy(
                "remind.js",
                "export function remind(orders, send) {\n  for (const { email, paid } of orders) {\n    if (!paid) send(email)\n  }\n}"
              ),
            },
            {
              say: "only the first person gets a mail",
              bad: true,
              files: copy(
                "remind.js",
                'export function remind(orders, send) {\n  for (const { email, paid } of orders) {\n    if (!paid) return send(email, "Please pay")\n  }\n}'
              ),
            },
            {
              say: "everyone gets the same mail twice",
              bad: true,
              files: copy(
                "remind.js",
                'export function remind(orders, send) {\n  for (const { email, paid } of orders) {\n    if (paid) continue\n    send(email, "Please pay")\n    send(email, "Please pay")\n  }\n}'
              ),
            },
          ],
          hints: [
            "You need orders that are paid and orders that aren't. And something has to remember who got a mail",
            "Start with an empty array. Your stand-in is a function that pushes the address and the text to it. After that, compare the whole array",
            "Make three orders, two of them not paid. Call remind with them and with your function. Then use toEqual to compare your array with the two mails that should be in it",
          ],
        },
        {
          kind: "sort",
          title: "What needs a stand-in?",
          question:
            "You're writing a test for an order. For which of these do you use a stand-in, and which do you use as they are?",
          groups: ["Stand-in", "Real one"],
          items: [
            {
              text: "The payment service, which takes money from a card",
              group: 0,
              why: "With the actual service, every test takes money from a card. It also needs the network",
            },
            {
              text: "Your own function that adds up prices",
              group: 1,
              why: "It's quick, and the same prices always give the same sum. If you replace it, nobody checks the sum anymore",
            },
            {
              text: "The code that picks a random customer for a free cake",
              group: 0,
              why: "It gives another answer at every run. The test has to choose the answer, or it can't know what to expect",
            },
            {
              text: "The function that turns 45000 into Rp 45.000",
              group: 1,
              why: "The same number always gives the same text, and nothing happens outside your code",
            },
            {
              text: "The service that texts the customer",
              group: 0,
              why: "Otherwise somebody gets a text message every time the test runs",
            },
            {
              text: "`map` and `filter` on the list of items",
              group: 1,
              why: "They're a part of JavaScript, they're quick and they always do the same",
            },
          ],
          hint: "Does it do something outside your code, or can its answer be different tomorrow?",
        },
      ],
    },
    {
      slug: "ask-the-stand-in",
      title: "Check calls with vi.fn",
      summary: "Find out how often a function was called, and with what",
      blocks: [
        {
          kind: "read",
          title: "vi.fn makes a function that remembers its calls",
          body: "In the last lesson, your stand-in used an array to remember every mail. `vi.fn()` does that for you. It makes a function that does nothing, but remembers each call. That's called a mock.\n\nIn the code, you pass the mock `send` to `welcome`, like any other function. After that you check its calls. `toHaveBeenCalledTimes(1)` passes when there was exactly one call. `toHaveBeenCalledWith` passes when there was a call with these values, here Ana's address and the text.\n\n`.not` turns a check around. So the last line passes when `tell` was never called.",
          code: {
            lang: "js",
            src: 'import { expect, test, vi } from "vitest"\n\ntest("says hi by name", () => {\n  const send = vi.fn()\n  welcome(ana, send)\n\n  expect(send)\n    .toHaveBeenCalledTimes(1)\n  expect(send).toHaveBeenCalledWith(\n    "ana@mail.com",\n    "Hi Ana"\n  )\n})\n\n// In another test\nconst tell = vi.fn()\nexpect(tell).not.toHaveBeenCalled()',
          },
        },
        {
          kind: "write",
          title: "Test an order that goes to the kitchen",
          prompt:
            "`placeOrder` gets an order and two functions. It calls `save` once with the order, calls `tell` once with a text like Order for Ana, and returns true. It doesn't matter which of the two it calls first. For an order without items, it calls neither of them and returns false. Write the tests, with `vi.fn()` for `save` and `tell`",
          lang: "js",
          tests: "mine",
          file: "place.test.js",
          files: [{ name: "place.js", src: PLACE }],
          before: `import { expect, test, vi } from "vitest"
import { placeOrder } from "./place.js"`,
          solution: `test("saves the order and tells the kitchen", () => {
  const save = vi.fn()
  const tell = vi.fn()
  const order = { name: "Ana", items: ["tea"] }

  expect(placeOrder(order, { save, tell })).toBe(true)
  expect(save).toHaveBeenCalledTimes(1)
  expect(save).toHaveBeenCalledWith(order)
  expect(tell).toHaveBeenCalledTimes(1)
  expect(tell).toHaveBeenCalledWith("Order for Ana")
})

test("does nothing with an empty order", () => {
  const save = vi.fn()
  const tell = vi.fn()

  expect(placeOrder({ name: "Ana", items: [] }, { save, tell })).toBe(false)
  expect(save).not.toHaveBeenCalled()
  expect(tell).not.toHaveBeenCalled()
})`,
          expected: "",
          copies: [
            {
              say: "the kitchen is told first, and then the order is saved",
              files: copy(
                "place.js",
                "export function placeOrder(order, { save, tell }) {\n  if (order.items.length === 0) return false\n  tell(`Order for ${order.name}`)\n  save(order)\n  return true\n}"
              ),
            },
            {
              say: "an order without items is saved",
              bad: true,
              files: copy(
                "place.js",
                "export function placeOrder(order, { save, tell }) {\n  save(order)\n  if (order.items.length === 0) return false\n  tell(`Order for ${order.name}`)\n  return true\n}"
              ),
            },
            {
              say: "the kitchen is told about an order without items",
              bad: true,
              files: copy(
                "place.js",
                "export function placeOrder(order, { save, tell }) {\n  tell(`Order for ${order.name}`)\n  if (order.items.length === 0) return false\n  save(order)\n  return true\n}"
              ),
            },
            {
              say: "the kitchen gets the text Order for undefined",
              bad: true,
              files: copy(
                "place.js",
                PLACE.replace("order.name", "order.user")
              ),
            },
            {
              say: "every order is saved twice",
              bad: true,
              files: copy(
                "place.js",
                PLACE.replace(
                  "  save(order)\n",
                  "  save(order)\n  save(order)\n"
                )
              ),
            },
            {
              say: "the kitchen is told twice",
              bad: true,
              files: copy(
                "place.js",
                PLACE.replace(
                  "  return true",
                  "  tell(`Order for ${order.name}`)\n  return true"
                )
              ),
            },
            {
              say: "an order without items gives true",
              bad: true,
              files: copy(
                "place.js",
                PLACE.replace("return false", "return true")
              ),
            },
          ],
          hints: [
            "There are two kinds of orders. For each of them, check both mocks and what placeOrder returns",
            "For an order with items, check how often each mock was called, and with what. For an order without items, check that neither was called",
            'Make save and tell with vi.fn(). For a full order, use toHaveBeenCalledTimes(1) on both, and toHaveBeenCalledWith("Order for Ana") on tell. For an empty order, use .not.toHaveBeenCalled() on both',
          ],
        },
        {
          kind: "quiz",
          title: "A bill for the wrong person",
          question:
            "This test passes. Still, Ana's bill went to Budi yesterday. How is that possible?",
          code: {
            lang: "js",
            src: 'test("sends the bill", () => {\n  const send = vi.fn()\n  bill(ana, send)\n  expect(send).toHaveBeenCalled()\n})',
          },
          options: [
            "It checks that send was called, but not with whose address",
            "vi.fn() sent the bill to the wrong address",
            "The test needs an await in front of bill",
          ],
          answer: 0,
          why: "toHaveBeenCalled passes after any call, also after one with Budi's address. Use toHaveBeenCalledWith and Ana's address to check who gets the bill. vi.fn() can't be the cause, because it never sends anything",
        },
        {
          kind: "sort",
          title: "Which calls should a test check?",
          question:
            "A mock can tell you about every call. But a test should still pass after someone rewrites the inside of the code. Which of these would you check?",
          groups: ["Check it", "Leave it out"],
          items: [
            {
              text: "Was the card charged exactly once, for 40?",
              group: 0,
              why: "The customer sees this on their bank account, however the code is written",
            },
            {
              text: "Did `placeOrder` call the helper `formatPrice`?",
              group: 1,
              why: "A rewrite may use another helper, and nobody outside the code would notice",
            },
            {
              text: "Did the mail go to the person who bought it?",
              group: 0,
              why: "The code promises this mail to the buyer. A mail to someone else is a real mistake",
            },
            {
              text: "Did the code call its own function `sum` once or twice?",
              group: 1,
              why: "Only the total matters to a user. How often sum runs can change with every rewrite",
            },
            {
              text: "After a failed payment, was the kitchen told nothing?",
              group: 0,
              why: "If the kitchen was told, they'd cook something that nobody paid for",
            },
          ],
          hint: "Would someone who uses the app, or works in the shop, notice the difference?",
        },
      ],
    },
    {
      slug: "order-a-storm",
      title: "Make a mock fail on purpose",
      summary: "See what your code does when the server is down",
      blocks: [
        {
          kind: "read",
          title: "A mock can answer or fail",
          body: 'Your code should also do the right thing when a server is down. You can\'t wait for that to happen, so you let a mock play the server. You choose its answer, and it gives back a promise, like a real call to a server.\n\nIn the code, `mockResolvedValue` makes a promise that gives your value. `mockRejectedValue` makes a promise that fails with your error. `mockRejectedValueOnce` does that for one call only. So the first call to `shaky` fails with Busy, and every call after that gives "saved".\n\nYou pass such a mock to your code, like before. Then you check what your code does on a bad day, while nothing is really broken.',
          code: {
            lang: "js",
            src: '// A promise for an answer\nconst good = vi.fn()\ngood.mockResolvedValue({ name: "Ana" })\n\n// A promise that fails\nconst down = vi.fn()\ndown.mockRejectedValue(new Error("Down"))\n\n// Fails once, then works\nconst shaky = vi.fn()\nshaky.mockRejectedValueOnce(\n  new Error("Busy")\n)\nshaky.mockResolvedValue("saved")',
          },
        },
        {
          kind: "write",
          title: "Test a greeting when loading fails",
          prompt:
            "`greeting` gets an id and a function `load`. It loads the user with that id, and gives Hi and the name, like Hi Ana. When loading fails, it gives Hi there, so the page still works. Write tests for both: once when loading works, and once when it fails",
          lang: "js",
          tests: "mine",
          file: "greeting.test.js",
          files: [{ name: "greeting.js", src: GREETING }],
          before: `import { expect, test, vi } from "vitest"
import { greeting } from "./greeting.js"`,
          solution: `test("greets by name", async () => {
  const load = vi.fn().mockResolvedValue({ name: "Ana" })
  expect(await greeting(7, load)).toBe("Hi Ana")
  expect(load).toHaveBeenCalledWith(7)
})

test("still says hi when loading fails", async () => {
  const load = vi.fn().mockRejectedValue(new Error("Down"))
  expect(await greeting(7, load)).toBe("Hi there")
})`,
          expected: "",
          copies: [
            {
              say: "the same result, written with then and catch",
              files: copy(
                "greeting.js",
                'export const greeting = (id, load) =>\n  Promise.resolve()\n    .then(() => load(id))\n    .then((user) => `Hi ${user.name}`)\n    .catch(() => "Hi there")'
              ),
            },
            {
              say: "when the server is down, the page breaks",
              bad: true,
              files: copy(
                "greeting.js",
                "export async function greeting(id, load) {\n  const user = await load(id)\n  return `Hi ${user.name}`\n}"
              ),
            },
            {
              say: "when loading fails, there's an error instead of a greeting",
              bad: true,
              files: copy(
                "greeting.js",
                'export async function greeting(id, load) {\n  try {\n    const asked = Promise.resolve(load(id))\n    return asked.then((user) => `Hi ${user.name}`)\n  } catch (error) {\n    return "Hi there"\n  }\n}'
              ),
            },
            {
              say: "you're greeted with the name of another user",
              bad: true,
              files: copy(
                "greeting.js",
                GREETING.replace("load(id)", "load(id + 1)")
              ),
            },
          ],
          hints: [
            "You choose what load answers. Which two answers do you need?",
            "Make one mock with mockResolvedValue and one with mockRejectedValue. Also check that load gets the id that you gave to greeting",
            'In the first test, load gives { name: "Ana" }. Expect await greeting(7, load) to be "Hi Ana", and use toHaveBeenCalledWith(7) on load. In the second test, load fails, and you expect "Hi there"',
          ],
        },
        {
          kind: "quiz",
          title: "40 green tests and an empty page",
          question:
            "All 40 tests pass. In each of them, the mock for the server answers right away and never fails. But users with a bad connection on the train see an empty page. What do the tests tell you about that problem?",
          options: [
            "The page is fine, so the wifi on the train is to blame",
            "One of the 40 tests must have a mistake in it",
            "Nothing, because none of them tries a server that fails",
          ],
          answer: 2,
          why: "A mock only does what you tell it to do, and here nobody told it to fail. So no test ever ran the code for a bad connection. For everything you replace with a mock, ask how the real one can fail, and write a test for that too",
        },
        {
          kind: "write",
          title: "Test saving that tries again",
          prompt:
            "Saving an order sometimes fails. `saveSafe` calls `save`, and returns what it gives. When that fails, it tries one more time. When the second try fails too, `saveSafe` fails with that error. When saving works, it doesn't save again. Write tests for all of this",
          lang: "js",
          tests: "mine",
          file: "save.test.js",
          files: [{ name: "save.js", src: SAVE_SAFE }],
          before: `import { expect, test, vi } from "vitest"
import { saveSafe } from "./save.js"

const order = { id: 7 }`,
          solution: `test("saves once when it works", async () => {
  const save = vi.fn().mockResolvedValue("saved")
  expect(await saveSafe(order, save)).toBe("saved")
  expect(save).toHaveBeenCalledTimes(1)
})

test("tries again after a failure", async () => {
  const save = vi.fn()
  save.mockRejectedValueOnce(new Error("Busy"))
  save.mockResolvedValue("saved")
  expect(await saveSafe(order, save)).toBe("saved")
})

test("gives up after two tries, and says so", async () => {
  const save = vi.fn().mockRejectedValue(new Error("Down"))
  await expect(saveSafe(order, save)).rejects.toThrow("Down")
  expect(save).toHaveBeenCalledTimes(2)
})`,
          expected: "",
          copies: [
            {
              say: "the same result, written with a loop",
              files: copy(
                "save.js",
                "export async function saveSafe(order, save) {\n  let problem\n  for (const n of [1, 2]) {\n    try {\n      return await save(order)\n    } catch (error) {\n      problem = error\n    }\n  }\n  throw problem\n}"
              ),
            },
            {
              say: "it never tries again",
              bad: true,
              files: copy(
                "save.js",
                "export const saveSafe = async (order, save) => await save(order)"
              ),
            },
            {
              say: "every order is saved twice",
              bad: true,
              files: copy(
                "save.js",
                "export async function saveSafe(order, save) {\n  try {\n    await save(order)\n  } catch (error) {}\n  return await save(order)\n}"
              ),
            },
            {
              say: "the order isn't saved, and nobody is told",
              bad: true,
              files: copy(
                "save.js",
                "export async function saveSafe(order, save) {\n  try {\n    return await save(order)\n  } catch (error) {\n    return await save(order).catch(() => {})\n  }\n}"
              ),
            },
            {
              say: "when the server is down, it tries ten times",
              bad: true,
              files: copy(
                "save.js",
                "export async function saveSafe(order, save) {\n  let problem\n  for (let n = 0; n < 10; n++) {\n    try {\n      return await save(order)\n    } catch (error) {\n      problem = error\n    }\n  }\n  throw problem\n}"
              ),
            },
          ],
          hints: [
            "Think of three situations: saving works, saving fails once, and saving always fails. What does save have to do in each?",
            "The reading step has a mock for each situation. Check the result, and also how often save was called",
            'It works: expect "saved" and 1 call. It fails once: use mockRejectedValueOnce and then mockResolvedValue. It always fails: use await expect(saveSafe(order, save)).rejects.toThrow("Down"), and expect 2 calls',
          ],
        },
        {
          kind: "quiz",
          title: "The shop's answer never arrives",
          question:
            "All tests of `saveSafe` pass. On the train, an order reaches the shop and gets saved. But the connection breaks before the shop's answer comes back, so `save` fails. What does `saveSafe` do?",
          options: [
            "It saves the same order a second time",
            "It sees that the order is already saved",
            "It fails right away",
          ],
          answer: 0,
          why: "saveSafe only sees that save failed. It can't tell if the order was saved, so it tries again, and now the shop has two orders. Real shops send an order number with it, so the server can recognize an order it already has. A mock that saves the order and then fails would have shown this problem",
        },
      ],
    },
    {
      slug: "turn-the-clock",
      title: "Test code that uses the time",
      summary: "Move the clock ahead instead of waiting",
      blocks: [
        {
          kind: "read",
          title: "Control the time in a test",
          body: "Some code depends on the time, like a login code that expires. You don't want to wait for that in a test.\n\nThe easiest way is to pass the time in as a parameter. Then it's only a number, and the test picks it. When the code calls `Date.now()` itself, use fake timers. `vi.useFakeTimers()` replaces the clock with one that you control. `vi.advanceTimersByTime(60000)` moves it 60,000 milliseconds ahead, so one minute, without waiting. `vi.useRealTimers()` puts the real clock back.\n\nIn the drawing, Ana checks if the bridge closes at six. She turns the hands to 17:59 and then to 18:00. After that she puts the clock back, so it's right for the others.",
          figure: "hands",
          code: {
            lang: "js",
            src: "vi.useFakeTimers()\n\nconst start = Date.now()\nvi.advanceTimersByTime(60000)\nDate.now() - start // 60000\n\n// Puts the real clock back\nvi.useRealTimers()",
          },
        },
        {
          kind: "write",
          title: "Test a login code that expires",
          prompt:
            "A login code works for less than 15 minutes, so after exactly 15 minutes it doesn't work anymore. `isValid` gets the code and the time now, and returns true or false. `code.at` is the time when the code was made. All times are in milliseconds. Write tests that find the mistake in every broken copy",
          lang: "js",
          tests: "mine",
          file: "code.test.js",
          files: [
            {
              name: "code.js",
              src: `const LIFE = 15 * 60 * 1000

export const isValid = (code, now) =>
  now - code.at < LIFE`,
            },
          ],
          before: `${using("isValid", "code.js")}

const MINUTE = 60 * 1000`,
          solution: `test("works until just before 15 minutes", () => {
  const code = { at: 5000 }
  expect(isValid(code, 5000 + 15 * MINUTE - 1)).toBe(true)
})

test("is over after exactly 15 minutes", () => {
  const code = { at: 5000 }
  expect(isValid(code, 5000 + 15 * MINUTE)).toBe(false)
})`,
          expected: "",
          copies: [
            {
              say: "after exactly 15 minutes the code still works",
              bad: true,
              files: copy(
                "code.js",
                "export const isValid = (code, now) => now - code.at <= 15 * 60 * 1000"
              ),
            },
            {
              say: "the code stops working after 15 seconds",
              bad: true,
              files: copy(
                "code.js",
                "export const isValid = (code, now) => now - code.at < 15 * 1000"
              ),
            },
            {
              say: "the 15 minutes don't start when the code is made",
              bad: true,
              files: copy(
                "code.js",
                "export const isValid = (code, now) => now < 15 * 60 * 1000"
              ),
            },
          ],
          hints: [
            "You don't need a clock here, because both times are parameters. You can make them up",
            "Test exactly at the limit, and one millisecond before it. And use a code that wasn't made at time 0",
            "Make a code with at: 5000. Expect isValid(code, 5000 + 15 * MINUTE - 1) to be true, and isValid(code, 5000 + 15 * MINUTE) to be false",
          ],
        },
        {
          kind: "quiz",
          title: "A test with a date in it",
          question:
            "This `isValid` reads the real clock itself. The test passes today. What will happen to it?",
          code: {
            lang: "js",
            src: 'test("the ticket is valid", () => {\n  const ticket = {\n    until: "2030-01-01",\n  }\n  expect(isValid(ticket)).toBe(true)\n})',
          },
          options: [
            "It keeps passing as long as nobody changes the code",
            "One day it fails, although nobody changed anything",
            "It fails after it has run too many times",
          ],
          answer: 1,
          why: "The ticket is valid until 1 January 2030. When the real clock passes that date, isValid gives false and the test fails, while the code is still right. So a test shouldn't depend on today's date. Set the clock to a date you choose, or pass the time in as a parameter",
        },
        {
          kind: "write",
          title: "Test a session of 30 minutes",
          prompt:
            "`startSession` starts a session. `isOver` returns false during the first 30 minutes, and true from exactly 30 minutes on. The code reads the clock itself. The given lines already replace the clock: `beforeEach` runs its function before every test, and `afterEach` runs one after every test. Move the clock with `vi.advanceTimersByTime(ms)`, and write the tests",
          lang: "js",
          tests: "mine",
          file: "session.test.js",
          files: [{ name: "session.js", src: SESSION }],
          before: `import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { startSession } from "./session.js"

${CLOCK}`,
          solution: `test("is over after exactly 30 minutes", () => {
  const session = startSession()
  vi.advanceTimersByTime(30 * 60 * 1000 - 1)
  expect(session.isOver()).toBe(false)
  vi.advanceTimersByTime(1)
  expect(session.isOver()).toBe(true)
})`,
          expected: "",
          copies: [
            {
              say: "the same result, with a timer instead of the clock",
              files: copy(
                "session.js",
                "export function startSession() {\n  let over = false\n  setTimeout(() => { over = true }, 30 * 60 * 1000)\n  return { isOver: () => over }\n}"
              ),
            },
            {
              say: "the session is over after 30 seconds",
              bad: true,
              files: copy("session.js", SESSION.replace("30 * 60 *", "30 *")),
            },
            {
              say: "the session is over after 29 minutes",
              bad: true,
              files: copy("session.js", SESSION.replace("30 *", "29 *")),
            },
            {
              say: "after exactly 30 minutes the session isn't over yet",
              bad: true,
              files: copy("session.js", SESSION.replace(">=", ">")),
            },
            {
              say: "the session never ends",
              bad: true,
              files: copy(
                "session.js",
                "export function startSession() {\n  return {\n    isOver: () => {\n      const start = Date.now()\n      return Date.now() - start >= 30 * 60 * 1000\n    },\n  }\n}"
              ),
            },
          ],
          hints: [
            "Start a session, and then move the clock. What's the last moment when the session isn't over yet?",
            "It's the same kind of limit as with the login code: check one millisecond before it, and exactly at it. You can move the clock more than once",
            "Start a session. Move the clock 30 * 60 * 1000 - 1 ahead and expect isOver() to be false. Then move it 1 more and expect true",
          ],
        },
      ],
    },
    {
      slug: "timers",
      title: "Test timers without waiting",
      summary: "Move the clock before you wait for a slow answer",
      blocks: [
        {
          kind: "read",
          title: "A fake clock only moves when you move it",
          body: "`setTimeout(hide, 3000)` calls `hide` after 3 seconds. With fake timers, that only happens when you move the clock. It doesn't move by itself. So if the test waits for an answer first, and that answer needs a timer, the test waits forever.\n\nThat's why the order of the lines matters. First, `totalOf(7)` starts the work, and `total` keeps the promise. There's no `await` there yet. Then you move the clock ahead by one second, so the timer runs. Only after that, `await total` waits for the answer.\n\n`advanceTimersByTimeAsync` moves the clock like `advanceTimersByTime`, and also gives promises the time to continue. So use it when the code has promises too.",
          code: {
            lang: "js",
            src: "vi.useFakeTimers()\n\n// Takes a second to answer\nconst total = totalOf(7)\nawait vi.advanceTimersByTimeAsync(1000)\nexpect(await total).toBe(31)\n\nvi.useRealTimers()",
          },
        },
        {
          kind: "write",
          title: "Test a message that disappears",
          prompt:
            "`showMessage` gets a text and two functions. It calls `show` with the text right away. After exactly 3 seconds it calls `hide`, and only once. Write the test, with mocks for `show` and `hide`. The clock is already replaced",
          lang: "js",
          tests: "mine",
          file: "message.test.js",
          files: [{ name: "message.js", src: MESSAGE }],
          before: `import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { showMessage } from "./message.js"

${CLOCK}`,
          fold: `import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { showMessage } from "./message.js"
`,
          solution: `test("shows the text and hides it after 3 seconds", () => {
  const show = vi.fn()
  const hide = vi.fn()
  showMessage("Saved", { show, hide })
  expect(show).toHaveBeenCalledWith("Saved")

  vi.advanceTimersByTime(2999)
  expect(hide).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(hide).toHaveBeenCalledTimes(1)
  vi.advanceTimersByTime(60000)
  expect(hide).toHaveBeenCalledTimes(1)
})`,
          expected: "",
          copies: [
            {
              say: "the message is hidden right away",
              bad: true,
              files: copy(
                "message.js",
                "export function showMessage(text, { show, hide }) {\n  show(text)\n  setTimeout(hide(), 3000)\n}"
              ),
            },
            {
              say: "the message stays for 30 seconds",
              bad: true,
              files: copy("message.js", MESSAGE.replace("3000", "30000")),
            },
            {
              say: "the message is gone after 1 second",
              bad: true,
              files: copy("message.js", MESSAGE.replace("3000", "1000")),
            },
            {
              say: "it hides the message again every 3 seconds",
              bad: true,
              files: copy(
                "message.js",
                MESSAGE.replace("setTimeout", "setInterval")
              ),
            },
            {
              say: "the message says undefined",
              bad: true,
              files: copy(
                "message.js",
                MESSAGE.replace("show(text)", "show()")
              ),
            },
          ],
          hints: [
            "Check at four moments: right away, just before 3 seconds, at exactly 3 seconds, and a while later",
            "First move the clock to one millisecond before 3 seconds, and check that hide wasn't called yet. Then move it a little more",
            'Make show and hide with vi.fn(), and check show with toHaveBeenCalledWith("Saved"). Move the clock 2999 and expect no call to hide. Move it 1 and expect 1 call. Move it a minute more, and it should still be 1',
          ],
        },
        {
          kind: "quiz",
          title: "Fake timers in a slow test",
          question:
            "`totalOf` uses a timer that takes one second. Someone adds fake timers to this test, to make it faster. What happens when it runs?",
          code: {
            lang: "js",
            src: 'test("adds up order 7", async () => {\n  vi.useFakeTimers()\n  expect(await totalOf(7)).toBe(31)\n  vi.useRealTimers()\n})',
          },
          options: [
            "It passes right away",
            "It fails after 5 seconds, because the answer never comes",
            "It passes after one second, like before",
          ],
          answer: 1,
          why: "At the await, the test waits for the total. The total waits for the timer, and the timer waits until someone moves the clock. But no line in this test moves it, so the answer never comes. Vitest stops a test that takes longer than 5 seconds. Move the clock after the call and before the await",
        },
        {
          kind: "write",
          title: "Test a server that never answers",
          prompt:
            "`inTime` calls `load` and gives back its answer. When there's no answer after 3 seconds, it gives back Too slow. Write tests for both, without really waiting. For the slow one, pass in `() => new Promise(() => {})`: a function that gives a promise that never ends",
          lang: "js",
          tests: "mine",
          file: "time.test.js",
          files: [
            {
              name: "time.js",
              src: `// race gives the first answer that comes
export const inTime = (load) =>
  Promise.race([
    load(),
    new Promise((resolve) => {
      setTimeout(() => resolve("Too slow"), 3000)
    }),
  ])`,
            },
          ],
          before: `import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { inTime } from "./time.js"

${CLOCK}`,
          fold: `import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { inTime } from "./time.js"
`,
          solution: `test("gives back the answer", async () => {
  const load = vi.fn().mockResolvedValue("tea")
  expect(await inTime(load)).toBe("tea")
})

test("gives up after 3 seconds", async () => {
  const answer = inTime(() => new Promise(() => {}))
  await vi.advanceTimersByTimeAsync(3000)
  expect(await answer).toBe("Too slow")
})`,
          expected: "",
          copies: [
            {
              say: "without an answer, the page waits forever",
              bad: true,
              files: copy(
                "time.js",
                "export const inTime = async (load) => await load()"
              ),
            },
            {
              say: "you only see Too slow after 30 seconds",
              bad: true,
              files: copy(
                "time.js",
                'export const inTime = (load) =>\n  Promise.race([\n    load(),\n    new Promise((resolve) => {\n      setTimeout(() => resolve("Too slow"), 30000)\n    }),\n  ])'
              ),
            },
            {
              say: "you always get Too slow, even with a quick answer",
              bad: true,
              files: copy(
                "time.js",
                'export const inTime = (load) =>\n  new Promise((resolve) => {\n    load()\n    setTimeout(() => resolve("Too slow"), 3000)\n  })'
              ),
            },
          ],
          hints: [
            "You need two kinds of servers: one that answers right away, and one that never answers. For which one do you have to move the clock?",
            "For the slow one: first call inTime and keep the promise, then move the clock, and only then wait for the promise",
            'Keep inTime(() => new Promise(() => {})) in a const called answer. Then await vi.advanceTimersByTimeAsync(3000), and expect(await answer).toBe("Too slow"). For the quick one, use a mock with mockResolvedValue',
          ],
        },
      ],
    },
    {
      slug: "where-parts-meet",
      title: "Test the real parts together",
      summary:
        "Know when to write a unit, an integration or an end-to-end test",
      blocks: [
        {
          kind: "read",
          title: "A stand-in can be wrong too",
          body: "A stand-in only gives the answers you wrote for it. If you're wrong about how the real part works, your stand-in is wrong in the same way. Then your tests pass, while the app breaks as soon as it uses the real part.\n\nThat happens most where two parts meet. For example, one part sends a date as text, and the other expects a number. Each part has its own tests, and all of them pass. So you also need some tests that use the real parts together.\n\nIn the drawing, Ana and Budi each build half a bridge and test it against a cardboard copy of the other half. Only when the real halves meet, they see that one is higher.",
          figure: "half-bridges",
        },
        {
          kind: "quiz",
          title: "The server renames a field",
          question:
            "The server used to send a field called `email`. Now the server team has renamed it to `mail`. Your 60 tests all use this mock instead of the server. What happens?",
          code: {
            lang: "js",
            src: 'const load = vi.fn()\nload.mockResolvedValue({\n  name: "Ana",\n  email: "ana@mail.com",\n})',
          },
          options: [
            "All tests pass, but the live site is broken",
            "All tests fail, because the server changed",
            "Only the tests that use email fail",
          ],
          answer: 0,
          why: "The mock still gives a field called email, because that's what you wrote. It never talks to the server, so your tests can't notice the new name. The live site does use the server, and finds no email there. A test that sometimes calls the real server would have shown it",
        },
        {
          kind: "write",
          title: "Test the cart and the bank together",
          prompt:
            "The cart and the bank each have their own tests, and those pass. But together something goes wrong. `checkout` gets a list of items with a price, and returns an object with `dollars`: the amount that was paid. Write a test with the real cart and the real bank, that checks if someone with a few items pays exactly what they cost. The test has to fail now, and pass when the mistake is fixed",
          lang: "js",
          tests: "mine",
          red: true,
          file: "checkout.test.js",
          files: [
            { name: "checkout.js", src: JOINED },
            { name: "cart.js", src: HALF_CART },
            { name: "bank.js", src: HALF_BANK },
          ],
          before: using("checkout", "checkout.js"),
          solution: `test("pays what the things cost", () => {
  const paid = checkout([{ price: 12 }, { price: 8 }])
  expect(paid.dollars).toBe(20)
})`,
          expected: "",
          copies: [
            {
              say: "fixed in checkout, the customer pays the right amount",
              files: copy(
                "checkout.js",
                JOINED.replace(
                  "charge(total(items))",
                  "charge(total(items) * 100)"
                )
              ),
            },
            {
              say: "fixed in the cart, the customer pays the right amount",
              files: copy(
                "cart.js",
                HALF_CART.replace("return sum", "return sum * 100")
              ),
            },
            {
              say: "the customer only pays for the first item",
              bad: true,
              files: copy(
                "checkout.js",
                'import { charge } from "./bank.js"\nimport { total } from "./cart.js"\n\nexport const checkout = (items) => charge(total(items.slice(0, 1)) * 100)'
              ),
            },
          ],
          hints: [
            "Read what the cart returns, and what the bank wants to get. What does a customer pay now for a cake of 20 dollars?",
            "You don't need mocks here. Call checkout with a list of items and look at the dollars in the result. Use more than one item",
            "Call checkout with [{ price: 12 }, { price: 8 }], and expect the dollars in the result to be 20",
          ],
        },
        {
          kind: "read",
          title: "Write many small tests and a few big ones",
          table: {
            caption: "Three kinds of tests compared",
            head: ["Kind of test", "What it runs", "Time", "How many"],
            rows: [
              ["Unit test", "One function", "Milliseconds", "Many"],
              ["Integration test", "Two parts together", "In between", "Fewer"],
              ["End-to-end test", "The whole app", "Seconds", "A few"],
            ],
          },
          body: "There are three kinds of tests, and the table compares them. A unit test calls one function. It's quick, and when it fails you know where to look.\n\nAn end-to-end test uses the app like a customer does, in a real browser. It's the only one that shows that everything works together. But it takes seconds, and when it fails, the cause can be anywhere. An integration test is in between: it checks if two parts understand each other.\n\nSo write a unit test when one function is enough to find the mistake. Add integration tests for the places where parts meet, and a few end-to-end tests for what matters most, like ordering and paying.",
        },
        {
          kind: "sort",
          title: "Pick the smallest test that works",
          question:
            "You want to check each of these with a test. What's the smallest kind that can find a mistake here?",
          groups: ["Unit", "Integration", "End-to-end"],
          items: [
            {
              text: "Orders of 99, 100 and 101 get the right discount",
              group: 0,
              why: "One function works out the discount, so you call it with three numbers. A browser would only make this slower",
            },
            {
              text: "The query that your code sends really works on your database",
              group: 1,
              why: "Your code and the database have to understand each other. You don't need the rest of the app for that",
            },
            {
              text: "A new customer can sign up, order a tea and pay",
              group: 2,
              why: "This goes through every part of the app, and the shop earns nothing when it's broken",
            },
            {
              text: "A password of 7 letters is refused, one of 8 isn't",
              group: 0,
              why: "This is a rule with a limit in one function. Call it with 7 letters and with 8",
            },
            {
              text: "Your code can read the answer that the payment service really sends",
              group: 1,
              why: "You need the actual answer of the service here. A mock gives an answer that you wrote yourself",
            },
          ],
          hint: "Which parts have to be real for this test to find a mistake? One function, two parts, or all of them?",
        },
        {
          kind: "essay",
          title: "300 green tests with only mocks",
          question:
            'A teammate says: "We have 300 tests and they all pass. Every outside service in them is a mock. So we can go live without trying the app." What do those tests not tell you, and what would you add before going live?',
          points: [
            "Stand-ins only answer what we told them, so the tests can't show that the real services behave like that, or that the parts fit together",
            "Add a few tests with real parts, like one against the real (test version of the) payment service, or one that orders and pays through the whole app",
          ],
          sample:
            "The tests show that our code does the right thing if the services answer the way we think. But we wrote those answers ourselves. If the payment service wants cents and we send dollars, all 300 tests still pass. So I'd add a test that calls the test version of the payment service, and one that goes through the whole app: order a tea, pay, and see the confirmation. Two or three of those are enough, and we keep the 300 small ones.",
        },
      ],
    },
    {
      slug: "sometimes-red",
      title: "Tests that only fail sometimes",
      summary: "Find out what a flaky test depends on",
      blocks: [
        {
          kind: "read",
          title: "A flaky test depends on something else",
          body: "A flaky test sometimes passes and sometimes fails, while the code stays the same. That's rarely bad luck. The test depends on something that it doesn't control, like today's date, a random number or a slow server.\n\nAnother common cause is a test that ran before it and left something behind. Then the result depends on the order of the tests.\n\nThe drawing shows that. Each truck is a test. Truck 1 loses a crate on the bridge, and truck 2 runs into it. When truck 2 goes alone, it gets across, so truck 2 isn't the problem. The solution is to clean the bridge before every truck. In code, that means every test starts with fresh data.",
          figure: "crate",
        },
        {
          kind: "quiz",
          title: "A test that only passes alone",
          question:
            "When you run both tests, the second one fails. When you run only the second one, it passes. What's the cause?",
          code: {
            lang: "js",
            src: 'const cart = makeCart()\n\ntest("adds a tea", () => {\n  cart.add("tea", 8)\n  expect(cart.total()).toBe(8)\n})\ntest("adds a cake", () => {\n  cart.add("cake", 15)\n  expect(cart.total()).toBe(15)\n})',
          },
          options: [
            "The cart can't hold a cake",
            "The second test starts before the first one is done",
            "The tea from the first test is still in the cart",
          ],
          answer: 2,
          why: "The cart is made once, above the tests, so both use the same one. After the first test there's a tea of 8 in it. Then the cake is added, and the total is 23 instead of 15. Make a new cart inside each test, and they can run in any order",
        },
        {
          kind: "write",
          title: "Give every test a clean start",
          prompt:
            "orders.js keeps its orders in a variable outside its functions. So every test still sees the orders of the test before it. Write the lines that remove all orders before each test, so both tests below pass, in any order. `beforeEach` takes a function, and runs it before every test",
          lang: "js",
          tests: "mine",
          file: "orders.test.js",
          files: [
            {
              name: "orders.js",
              src: `let orders = []

export const add = (name) => {
  orders.push(name)
}
export const count = () => orders.length
export const clear = () => {
  orders = []
}`,
            },
          ],
          before: `import { beforeEach, expect, test } from "vitest"
import { add, clear, count } from "./orders.js"`,
          after: `test("counts one order", () => {
  add("Ana")
  expect(count()).toBe(1)
})
test("counts two orders", () => {
  add("Budi")
  add("Citra")
  expect(count()).toBe(2)
})`,
          solution: `beforeEach(() => {
  clear()
})`,
          expected: "",
          hints: [
            "How many orders should there be when a test starts? Which function in orders.js takes care of that?",
            "If you call clear once at the top, it only helps the first test. It has to run again before the second one",
            "Give beforeEach a function, and call clear() inside it",
          ],
        },
        {
          kind: "sort",
          title: "Which of these tests are flaky?",
          question:
            "The code that these tests check is right, and nobody changes it. What happens when you run each test many times, on different days?",
          groups: ["Same result", "Can fail"],
          items: [
            {
              text: "It calls a real server, waits 100 ms and expects the answer to be there",
              group: 1,
              why: "The server is usually quicker than 100 ms. On a busy day it takes longer, and there's no answer yet",
            },
            {
              text: "It rolls a die a thousand times, and expects every number to be from 1 to 6",
              group: 0,
              why: "The numbers are random, but this check is true for every number a die can give",
            },
            {
              text: "It expects the day of the month to be one higher tomorrow than today",
              group: 1,
              why: "That's not true on the last day of a month, because tomorrow is the 1st then",
            },
            {
              text: "It uses a mock that always gives an error, and expects that error",
              group: 0,
              why: "The test chose this error itself, so it comes at every run",
            },
            {
              text: "It needs a user that another test makes, and the tests run in a random order",
              group: 1,
              why: "When the other test happens to run later, that user doesn't exist yet",
            },
            {
              text: "It sets the clock to noon on 31 December, and expects a new year one day later",
              group: 0,
              why: "The test sets the date itself, so it doesn't matter what day it is today",
            },
          ],
          hint: "Does the test depend on something that it doesn't choose itself?",
        },
        {
          kind: "quiz",
          title: "Run a flaky test three times?",
          question:
            "A test fails about once in every 20 runs. Someone changes the settings: a test now gets three tries before it counts as failed. After that, everything is green again. What's the risk?",
          options: [
            "There's no risk, because a test that passes is fine",
            "The tests only take a little longer",
            "A real bug may stay hidden, while customers still run into it",
          ],
          answer: 2,
          why: "When a test fails now and then, there's a mistake in the test or in the code. More tries hide both. If it's in the code, customers still get the problem, about as often as before. So find out what the test depends on. If there's no time now, switch the test off, and write down who fixes it and when",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The bike rental",
      summary: "Test bookings without a real bank and without waiting",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Nobody runs these slow tests",
          body: "Ana rents out bikes. A booking keeps a bike for 10 minutes. Whoever hasn't paid by then loses it.\n\nLast week two things went wrong. Two people came for the same bike. And someone got a mail to enjoy the ride, while the bank had refused the card. There are tests, but they take 10 minutes and charge a real card, so nobody runs them.\n\nIn this checkpoint you write tests that are quick and safe. You test the 10 minutes and the payment. Then you write the code that mails everyone who's too late. At the end, you tell Ana what these tests prove, and what they don't.",
        },
        {
          kind: "write",
          title: "Test that a bike is kept for 10 minutes",
          prompt:
            "`hold` keeps a bike for someone. `isFree` returns false during the first 10 minutes, and true from exactly 10 minutes on. The code reads the clock itself. Write the tests, without waiting. This time you replace the clock yourself, and put it back after the test",
          lang: "js",
          tests: "mine",
          file: "hold.test.js",
          files: [{ name: "hold.js", src: HOLD }],
          before: `import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { hold } from "./hold.js"`,
          solution: `beforeEach(() => {
  vi.useFakeTimers()
})
afterEach(() => {
  vi.useRealTimers()
})

test("keeps the bike for exactly 10 minutes", () => {
  const booking = hold("red bike")
  vi.advanceTimersByTime(10 * 60 * 1000 - 1)
  expect(booking.isFree()).toBe(false)
  vi.advanceTimersByTime(1)
  expect(booking.isFree()).toBe(true)
})`,
          expected: "",
          copies: [
            {
              say: "the bike is free after 9 minutes, so two people come for it",
              bad: true,
              files: copy("hold.js", HOLD.replace("10 * 60", "9 * 60")),
            },
            {
              say: "after exactly 10 minutes the bike still isn't free",
              bad: true,
              files: copy("hold.js", HOLD.replace(">=", ">")),
            },
            {
              say: "the bike is never free again",
              bad: true,
              files: copy(
                "hold.js",
                "export const hold = (bike) => ({ bike, isFree: () => false })"
              ),
            },
          ],
          hints: [
            "The test shouldn't really wait for 10 minutes. How can you make the time go by?",
            "Replace the clock before you call hold. Then check one millisecond before the 10 minutes are over, and exactly at 10 minutes",
            "Call vi.useFakeTimers(), and then hold. Move the clock 10 * 60 * 1000 - 1 ahead and expect isFree() to be false. Move it 1 more and expect true. Put the clock back with vi.useRealTimers()",
          ],
        },
        {
          kind: "write",
          title: "Test the payment and the mail",
          prompt:
            "`confirm` gets a booking and two functions that give promises. It calls `charge` once, with the card and the price. After that it calls `send` once, with the address and a text. When the bank refuses, `charge` fails. Then no mail is sent, and `confirm` fails with the same error. Write the tests without a real bank or real mail",
          lang: "js",
          tests: "mine",
          file: "confirm.test.js",
          files: [{ name: "confirm.js", src: CONFIRM }],
          before: `import { expect, test, vi } from "vitest"
import { confirm } from "./confirm.js"

const booking = {
  card: "4242",
  price: 30,
  email: "budi@mail.com",
  bike: "red bike",
}`,
          solution: `test("charges the card and sends the mail", async () => {
  const charge = vi.fn().mockResolvedValue("paid")
  const send = vi.fn().mockResolvedValue("sent")
  await confirm(booking, { charge, send })
  expect(charge).toHaveBeenCalledTimes(1)
  expect(charge).toHaveBeenCalledWith("4242", 30)
  expect(send).toHaveBeenCalledTimes(1)
  expect(send).toHaveBeenCalledWith("budi@mail.com", "Enjoy your red bike")
})

test("sends nothing when the bank refuses", async () => {
  const charge = vi.fn().mockRejectedValue(new Error("Refused"))
  const send = vi.fn()
  await expect(confirm(booking, { charge, send })).rejects.toThrow("Refused")
  expect(send).not.toHaveBeenCalled()
})`,
          expected: "",
          copies: [
            {
              say: "the same result, written with then",
              files: copy(
                "confirm.js",
                "export const confirm = (booking, { charge, send }) =>\n  Promise.resolve(charge(booking.card, booking.price)).then(() =>\n    send(booking.email, `Enjoy your ${booking.bike}`)\n  )"
              ),
            },
            {
              say: "the mail is sent before the bank has answered",
              bad: true,
              files: copy(
                "confirm.js",
                "export async function confirm(booking, { charge, send }) {\n  const paying = charge(booking.card, booking.price)\n  send(booking.email, `Enjoy your ${booking.bike}`)\n  await paying\n}"
              ),
            },
            {
              say: "when the bank refuses, nobody is told",
              bad: true,
              files: copy(
                "confirm.js",
                "export async function confirm(booking, { charge, send }) {\n  try {\n    await charge(booking.card, booking.price)\n    send(booking.email, `Enjoy your ${booking.bike}`)\n  } catch (error) {}\n}"
              ),
            },
            {
              say: "the card is charged twice",
              bad: true,
              files: copy(
                "confirm.js",
                CONFIRM.replace(
                  "  await charge(booking.card, booking.price)\n",
                  "  await charge(booking.card, booking.price)\n  await charge(booking.card, booking.price)\n"
                )
              ),
            },
            {
              say: "the customer pays 1 too much",
              bad: true,
              files: copy(
                "confirm.js",
                CONFIRM.replace("booking.price)", "booking.price + 1)")
              ),
            },
            {
              say: "the customer gets two mails",
              bad: true,
              files: copy(
                "confirm.js",
                CONFIRM.replace(
                  "  await send(",
                  "  await send(booking.email, `Enjoy your ${booking.bike}`)\n  await send("
                )
              ),
            },
            {
              say: "the mail is sent to undefined",
              bad: true,
              files: copy(
                "confirm.js",
                CONFIRM.replace("booking.email", "booking.mail")
              ),
            },
          ],
          hints: [
            "There are two situations: the bank accepts the card, and the bank refuses it. Write a test for each",
            "When the bank accepts, check how often charge and send were called, and with what. When it refuses, check that send wasn't called, and that confirm fails with the error",
            'For the first test, make charge with mockResolvedValue. For the second, use mockRejectedValue(new Error("Refused")), then await expect(confirm(booking, { charge, send })).rejects.toThrow("Refused"), and .not.toHaveBeenCalled() on send',
          ],
        },
        {
          kind: "write",
          title: "Mail everyone who's too late",
          prompt:
            "Write `remindLate` in late.js. It gets the bookings, the time now and a function `send` that gives a promise. Everyone who booked 10 minutes ago or longer, and hasn't paid, gets one mail with the text Your bike is free again. When one mail fails, the others still get theirs, and `remindLate` doesn't fail. It's done when all mails are done. The test shows how it's called",
          lang: "js",
          tests: "given",
          file: "late.js",
          files: [
            {
              name: "late.test.js",
              src: `import { expect, test, vi } from "vitest"
import { remindLate } from "./late.js"

const MINUTE = 60 * 1000

test("only mails who is late", async () => {
  const send = vi.fn().mockResolvedValue("sent")
  const bookings = [
    { email: "ana@mail.com", at: 0, paid: false },
    { email: "budi@mail.com", at: 0, paid: true },
    { email: "citra@mail.com", at: 5 * MINUTE, paid: false },
  ]
  await remindLate(bookings, 10 * MINUTE, send)
  expect(send).toHaveBeenCalledTimes(1)
  expect(send).toHaveBeenCalledWith(
    "ana@mail.com",
    "Your bike is free again"
  )
})`,
            },
          ],
          solution: `export async function remindLate(bookings, now, send) {
  for (const { email, at, paid } of bookings) {
    const late = now - at >= 10 * 60 * 1000
    try {
      if (late && !paid) await send(email, "Your bike is free again")
    } catch (error) {
      console.log(\`No mail for \${email}\`)
    }
  }
}`,
          expected: "",
          cases: [
            {
              when: "sending a mail takes a while",
              files: copy(
                "late.test.js",
                'import { expect, test } from "vitest"\nimport { remindLate } from "./late.js"\n\ntest("waits", async () => {\n  const sent = []\n  const send = async (to) => {\n    await new Promise((done) => setTimeout(done, 100))\n    sent.push(to)\n  }\n  const late = (email) => ({ email, at: 0, paid: false })\n  await remindLate([late("a"), late("b")], 900000, send)\n  expect(sent).toEqual(["a", "b"])\n})'
              ),
              expected: "",
            },
            {
              when: "the mail to the first address fails",
              files: copy(
                "late.test.js",
                'import { expect, test, vi } from "vitest"\nimport { remindLate } from "./late.js"\n\ntest("goes on", async () => {\n  const send = vi.fn().mockRejectedValueOnce(new Error("No such address")).mockResolvedValue("sent")\n  const late = (email) => ({ email, at: 0, paid: false })\n  await remindLate([late("a"), late("b"), late("c")], 900000, send)\n  expect(send.mock.calls.map(([to]) => to)).toEqual(["a", "b", "c"])\n})'
              ),
              expected: "",
            },
            {
              when: "someone booked just under 10 minutes ago",
              files: copy(
                "late.test.js",
                'import { expect, test, vi } from "vitest"\nimport { remindLate } from "./late.js"\n\ntest("not yet", async () => {\n  const send = vi.fn().mockResolvedValue("sent")\n  await remindLate([{ email: "a", at: 1000, paid: false }], 1000 + 600000 - 1, send)\n  expect(send).not.toHaveBeenCalled()\n})'
              ),
              expected: "",
            },
          ],
          hints: [
            "For every booking there are three questions: is it paid, was it long enough ago, and what if the mail fails?",
            "send gives a promise, so you see its error when you await it. Where do you put the try, so that the loop still goes on to the next booking?",
            'Export an async function and loop over bookings. When a booking isn\'t paid and now - at >= 10 * 60 * 1000, await send(email, "Your bike is free again"). Put the try and the catch inside the loop',
          ],
        },
        {
          kind: "essay",
          title: "Tell Ana what the tests prove",
          question:
            'All tests pass, and together they take one second. They use mocks for the bank and the mail, and a fake clock. Ana asks: "So everything works. Can we open tomorrow?" What do these tests prove, what don\'t they prove, and which one or two tests would you add before opening?',
          points: [
            "They prove that our own code does the right thing for the answers we chose, also when the bank refuses or time runs out",
            "They don't prove that the real bank and mail service work the way the stand-ins do, or that all parts fit together",
            "Add one or two bigger tests with the real parts, like a booking through the whole app with the bank's test version",
          ],
          sample:
            "The tests prove that our own code is right: a bike is free after exactly 10 minutes, and nobody gets a mail when the bank refuses. But we wrote the answers of the bank ourselves. If the real bank wants cents, or answers in another form, these tests still pass. So before opening I'd add one test that books a bike through the whole app and pays with a test card from the bank. And I'd add one that sends a real mail to our own address. If those pass too, we can open.",
        },
      ],
    },
  ],
})
