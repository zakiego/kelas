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
  goal: "test code that waits, sends, pays and looks at the clock, without a server or luck",
  needs: "Testing Basic",
  lessons: [
    {
      slug: "wait-for-it",
      title: "Wait before you check",
      summary: "A test that doesn't wait misses what goes wrong",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "Signed too soon",
          body: "An inspector signs that the truck made it across, and goes home. The truck is only halfway. A test does the same when it doesn't wait for a promise: its function ends, nothing failed, so it's green. What goes wrong after that isn't this test's problem anymore. So make the function `async`, and `await` whatever gives a promise.",
          figure: "signed",
          code: {
            lang: "js",
            src: 'test("loads the name", async () => {\n  const user = await loadUser(1)\n  expect(user.name).toBe("Ana")\n})',
          },
        },
        {
          kind: "quiz",
          title: "The broken total",
          question:
            "`totalOf` is broken: after a second it gives NaN. What does this test say?",
          code: {
            lang: "js",
            src: 'test("adds up order 7", () => {\n  totalOf(7).then((total) => {\n    expect(total).toBe(31)\n  })\n})',
          },
          options: [
            "It's red, NaN isn't 31",
            "It's green, it was over before the answer came",
            "It waits a second, and then it's red",
          ],
          answer: 1,
          why: "Nobody told it to wait: there's no await, and the promise isn't given back either. At best, Vitest complains later about an error that belongs to no test. (Without the then, expect(totalOf(7)) would be red for another reason: a promise isn't 31)",
        },
        {
          kind: "write",
          title: "Two teas and a cake",
          prompt:
            "Order 7 is two teas of 8 and one cake of 15. `totalOf` takes a second to load it and add it up. Write a test that waits for the right answer",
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
              say: "two teas count as one",
              bad: true,
              files: copy("order.js", ORDER.replace("price * count", "price")),
            },
            {
              say: "a forgotten await inside makes the total NaN",
              bad: true,
              files: copy(
                "order.js",
                'import { loadItems } from "./shop.js"\n\nexport async function totalOf(id) {\n  const order = loadItems(id)\n  return order.price * order.count\n}'
              ),
            },
          ],
          hints: [
            "totalOf hands you a ticket, not a number. When may you compare?",
            "Two words are needed: one in front of the function you give to test, and one in front of the call",
            "Give test an async function. In it, expect(await totalOf(7)).toBe(31)",
          ],
        },
        {
          kind: "read",
          title: "It should say no",
          body: "Sometimes a promise has to fail, and that needs a test too. `rejects` waits until it does, and hands on the error. Give `expect` the promise itself this time, not a function: the call doesn't throw, it hands you a ticket that fails later. And keep the `await` in front: without it, Vitest turns the test red to warn you.",
          code: {
            lang: "js",
            src: 'test("there is no user 99", async () => {\n  await expect(loadUser(99))\n    .rejects.toThrow("No user")\n})',
          },
        },
        {
          kind: "write",
          title: "The bank says no",
          prompt:
            "`pay` asks the bank, which takes a second, and gives back what's left. You may spend everything you have. When there's too little, it fails with Not enough money. Write tests for both, and check what the error says too",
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
              say: "the same, with then",
              files: copy(
                "pay.js",
                'import { ask } from "./bank.js"\n\nexport const pay = (balance, amount) =>\n  ask().then(() => {\n    if (amount > balance) throw new Error("Not enough money")\n    return balance - amount\n  })'
              ),
            },
            {
              say: "it pays with money that isn't there",
              bad: true,
              files: copy(
                "pay.js",
                'import { ask } from "./bank.js"\n\nexport async function pay(balance, amount) {\n  await ask()\n  return balance - amount\n}'
              ),
            },
            {
              say: "you can't spend your last coin",
              bad: true,
              files: copy("pay.js", PAY.replace("amount > ", "amount >= ")),
            },
            {
              say: "the bank always says no",
              bad: true,
              files: copy("pay.js", PAY.replace("amount > balance", "true")),
            },
            {
              say: "the error only says Error 17",
              bad: true,
              files: copy(
                "pay.js",
                PAY.replace("Not enough money", "Error 17")
              ),
            },
          ],
          hints: [
            "One test for a yes and one for a no. Both have to wait",
            "The first one is like the order. The second one is in the reading step right before this",
            'Expect await pay(100, 30) to be 70, and pay(100, 100) to give 0. Then await expect(pay(100, 130)).rejects.toThrow("Not enough money")',
          ],
        },
        {
          kind: "sort",
          title: "Nobody says no anymore",
          question:
            "`loadUser(99)` should fail. Someone broke it, and now it gives null. These are inside `async` tests. What color are they now?",
          groups: ["Red", "Green"],
          items: [
            {
              text: '`await expect(loadUser(99)).rejects.toThrow("No user")`',
              group: 0,
              why: "It waits for an error, and there isn't one",
            },
            {
              text: '`try { await loadUser(99) } catch (error) { expect(error.message).toBe("No user") }`',
              group: 1,
              why: "Nothing goes wrong anymore, so nobody gets into the catch and the expect never runs",
            },
            {
              text: '`expect(await loadUser(99)).toBe("No user")`',
              group: 0,
              why: "It waits and compares, and null isn't that text. A strange test, but it does look",
            },
            {
              text: "`await loadUser(99)`",
              group: 1,
              why: "It waits, and then nobody looks at what came back",
            },
            {
              text: '`loadUser(99).catch((error) => { expect(error.message).toBe("No user") })`',
              group: 1,
              why: "What's in catch only runs when it fails, and now it never does. It doesn't wait either",
            },
          ],
          hint: "Follow the null. Does it ever reach an expect that wanted something else?",
        },
      ],
    },
    {
      slug: "pass-it-in",
      title: "Pass it in",
      summary: "Let the test decide who sends the mail",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "A postman made of cardboard",
          body: "Whenever someone crosses the bridge, the mayor gets a letter. Test that a hundred times a day, and he gets a hundred letters. So for the test you put a cardboard postman there. The letters stay in his bag, and you can read them. That's easiest when the code lets you choose who takes the letter. So pass him in.",
          figure: "cardboard",
          code: {
            lang: "js",
            src: '// Always the real post\nconst welcomeUser = (user) =>\n  sendMail(user.email, "Hi")\n\n// Whoever calls it chooses\nconst welcome = (user, send) =>\n  send(user.email, "Hi")',
          },
        },
        {
          kind: "quiz",
          title: "And the winner is",
          question: "You want a test for this. What gets in the way?",
          code: {
            lang: "js",
            src: "export function draw(names) {\n  const i = Math.floor(\n    Math.random() * names.length\n  )\n  return `${names[i]} wins`\n}",
          },
          options: [
            "A test isn't allowed to call Math.random",
            "The list of names can have any length",
            "Every run has another winner, and you can't choose who",
          ],
          answer: 2,
          why: "It gets its luck by itself. Pass the lucky number in, and the test decides who wins. The same goes for everything you can't control: the network, mail, the clock",
        },
        {
          kind: "write",
          title: "Let them choose",
          prompt:
            "`welcome` used to send real mail in every test. Write it again, so whoever calls it brings the way to send. It sends Hi and the name to the user's address. The test shows how it's called",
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
              when: "it's Budi, with another way to send",
              files: copy(
                "welcome.test.js",
                'import { expect, test } from "vitest"\nimport { welcome } from "./welcome.js"\n\ntest("Budi", () => {\n  let sent = ""\n  welcome({ name: "Budi", email: "budi@mail.com" }, (to, text) => { sent = sent + `${to}: ${text}.` })\n  expect(sent).toBe("budi@mail.com: Hi Budi.")\n})'
              ),
              expected: "",
            },
          ],
          hints: [
            "Two things come in: who gets it, and how to send it. Your code doesn't have to know if it's real",
            "send is a function, and the test shows what it wants: first the address, then the text",
            "Export welcome. It takes user and send, and calls send with user.email and a text made of Hi and user.name",
          ],
        },
        {
          kind: "write",
          title: "Who still has to pay",
          prompt:
            "`remind` sends one mail with Please pay to everyone who hasn't paid yet, and nothing to the others. Make a cardboard postman of your own and write the test",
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
              say: "the same, with filter",
              files: copy(
                "remind.js",
                'export const remind = (orders, send) => {\n  orders.filter((o) => !o.paid).forEach((o) => { send(o.email, "Please pay") })\n}'
              ),
            },
            {
              say: "people who paid get a mail too",
              bad: true,
              files: copy(
                "remind.js",
                'export function remind(orders, send) {\n  for (const { email } of orders) send(email, "Please pay")\n}'
              ),
            },
            {
              say: "the mail is empty",
              bad: true,
              files: copy(
                "remind.js",
                "export function remind(orders, send) {\n  for (const { email, paid } of orders) {\n    if (!paid) send(email)\n  }\n}"
              ),
            },
            {
              say: "it stops after the first mail",
              bad: true,
              files: copy(
                "remind.js",
                'export function remind(orders, send) {\n  for (const { email, paid } of orders) {\n    if (!paid) return send(email, "Please pay")\n  }\n}'
              ),
            },
            {
              say: "everyone gets the mail twice",
              bad: true,
              files: copy(
                "remind.js",
                'export function remind(orders, send) {\n  for (const { email, paid } of orders) {\n    if (paid) continue\n    send(email, "Please pay")\n    send(email, "Please pay")\n  }\n}'
              ),
            },
          ],
          hints: [
            "You need orders of both kinds, and something that remembers who got a mail",
            "An empty list is your bag. The function you hand over puts the address and the text in it. Then compare the whole bag",
            "Make three orders, two of them not paid. Call remind with them and a function that pushes to a list. Expect the list toEqual what the two should get",
          ],
        },
        {
          kind: "sort",
          title: "Cardboard or real",
          question: "Which ones would you swap when you test an order?",
          groups: ["Stand-in", "Real one"],
          items: [
            {
              text: "The payment service, which takes money from a card",
              group: 0,
              why: "Every run would cost someone money, and it needs the network",
            },
            {
              text: "Your own function that adds up prices",
              group: 1,
              why: "It's quick, does no harm and always answers the same. Swap it, and nobody checks the sum",
            },
            {
              text: "The dice that pick who gets a free cake",
              group: 0,
              why: "Luck gives another answer every time, so the test has to choose it",
            },
            {
              text: "The function that turns 45000 into Rp 45.000",
              group: 1,
              why: "Same thing in, same thing out, and nothing leaves the computer",
            },
            {
              text: "The service that texts the customer",
              group: 0,
              why: "Somebody's phone would ring for every test",
            },
            {
              text: "`map` and `filter` on the list of items",
              group: 1,
              why: "They're part of the language and always there. There's nothing to control",
            },
          ],
          hint: "Can it do harm, or give another answer tomorrow? If neither, why swap it?",
        },
      ],
    },
    {
      slug: "ask-the-stand-in",
      title: "Ask the stand-in",
      summary: "vi.fn writes down who called it and with what",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The bag is built in",
          body: "Your cardboard postman needs a new bag in every test. `vi.fn()` makes one with the bag built in, also called a mock. Hand it over like any function: it does nothing, but writes down every call. Afterwards you ask it: how often were you called, and with what? With `.not` in front you ask if something stayed away.",
          code: {
            lang: "js",
            src: 'import { expect, test, vi } from "vitest"\n\ntest("says hi by name", () => {\n  const send = vi.fn()\n  welcome(ana, send)\n\n  expect(send)\n    .toHaveBeenCalledTimes(1)\n  expect(send).toHaveBeenCalledWith(\n    "ana@mail.com",\n    "Hi Ana"\n  )\n})\n\n// In another test\nconst tell = vi.fn()\nexpect(tell).not.toHaveBeenCalled()',
          },
        },
        {
          kind: "write",
          title: "Tell the kitchen",
          prompt:
            "`placeOrder` saves the order once, tells the kitchen once whose it is, and gives back true. An order without items does neither, and gives back false. Write the tests, with `vi.fn()` for `save` and `tell`",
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
              say: "it tells the kitchen first, then saves",
              files: copy(
                "place.js",
                "export function placeOrder(order, { save, tell }) {\n  if (order.items.length === 0) return false\n  tell(`Order for ${order.name}`)\n  save(order)\n  return true\n}"
              ),
            },
            {
              say: "an empty order gets saved",
              bad: true,
              files: copy(
                "place.js",
                "export function placeOrder(order, { save, tell }) {\n  save(order)\n  if (order.items.length === 0) return false\n  tell(`Order for ${order.name}`)\n  return true\n}"
              ),
            },
            {
              say: "the kitchen hears about empty orders",
              bad: true,
              files: copy(
                "place.js",
                "export function placeOrder(order, { save, tell }) {\n  tell(`Order for ${order.name}`)\n  if (order.items.length === 0) return false\n  save(order)\n  return true\n}"
              ),
            },
            {
              say: "the kitchen hears Order for undefined",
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
              say: "the kitchen hears it twice",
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
              say: "it says true for an empty order",
              bad: true,
              files: copy(
                "place.js",
                PLACE.replace("return false", "return true")
              ),
            },
          ],
          hints: [
            "Two kinds of orders, and two stand-ins to ask in each test",
            "For the good order: how often, and with what? For the empty one: did both stay quiet?",
            'Make save and tell with vi.fn(). Expect save toHaveBeenCalledTimes(1), and tell toHaveBeenCalledWith("Order for Ana"). For an empty order, expect both .not.toHaveBeenCalled()',
          ],
        },
        {
          kind: "quiz",
          title: "Somebody else's bill",
          question:
            "This test is green. Still, Budi got Ana's bill yesterday. How can that be?",
          code: {
            lang: "js",
            src: 'test("sends the bill", () => {\n  const send = vi.fn()\n  bill(ana, send)\n  expect(send).toHaveBeenCalled()\n})',
          },
          options: [
            "It only asked if there was a call, not to whom",
            "vi.fn() sent it to the wrong address",
            "The test should have waited",
          ],
          answer: 0,
          why: "Any call makes this one happy, also one to Budi. Ask with what: toHaveBeenCalledWith(ana.email, ...). And vi.fn() never sends anything",
        },
        {
          kind: "sort",
          title: "Who would care",
          question:
            "You can ask a stand-in anything. Which questions still make sense after someone rewrites the inside?",
          groups: ["Ask it", "Leave it"],
          items: [
            {
              text: "Was the card charged exactly once, for 40?",
              group: 0,
              why: "A customer notices this on their bank account, whatever the code looks like",
            },
            {
              text: "Did `placeOrder` use `formatPrice` along the way?",
              group: 1,
              why: "That's a helper inside. Nobody outside can tell which one was used",
            },
            {
              text: "Did the mail go to the person who bought it?",
              group: 0,
              why: "That's the promise, and the wrong person would notice",
            },
            {
              text: "Did the code call its own `sum` once or twice?",
              group: 1,
              why: "How it got there is its own business, as long as the answer is right",
            },
            {
              text: "After a failed payment, did the kitchen hear nothing?",
              group: 0,
              why: "Otherwise they cook something nobody paid for",
            },
          ],
          hint: "Think of the truck and the planks. Would someone outside the code notice the difference?",
        },
      ],
    },
    {
      slug: "order-a-storm",
      title: "Order a storm",
      summary: "Make a stand-in fail on purpose",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "A fan next to the bridge",
          body: "You can't order a storm for Tuesday at ten. So engineers put a huge fan next to the bridge and switch it on. A stand-in can do that too: it gives the answer you choose, also the one the real thing only gives on its worst day. So you see what your code does when the server is down, while it isn't.",
          code: {
            lang: "js",
            src: '// A promise for an answer\nconst good = vi.fn()\ngood.mockResolvedValue({ name: "Ana" })\n\n// A promise that fails\nconst down = vi.fn()\ndown.mockRejectedValue(new Error("Down"))\n\n// Fails once, then works\nconst shaky = vi.fn()\nshaky.mockRejectedValueOnce(\n  new Error("Busy")\n)\nshaky.mockResolvedValue("saved")',
          },
        },
        {
          kind: "write",
          title: "Hi there",
          prompt:
            "`greeting` loads the user with that id and gives back Hi and the name. When loading fails, it gives Hi there, so the page still works. Test both days, the good one and the bad one",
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
              say: "the same, with then and catch",
              files: copy(
                "greeting.js",
                'export const greeting = (id, load) =>\n  Promise.resolve()\n    .then(() => load(id))\n    .then((user) => `Hi ${user.name}`)\n    .catch(() => "Hi there")'
              ),
            },
            {
              say: "with the server down, the page breaks",
              bad: true,
              files: copy(
                "greeting.js",
                "export async function greeting(id, load) {\n  const user = await load(id)\n  return `Hi ${user.name}`\n}"
              ),
            },
            {
              say: "the catch misses it, because an await is gone",
              bad: true,
              files: copy(
                "greeting.js",
                'export async function greeting(id, load) {\n  try {\n    const asked = Promise.resolve(load(id))\n    return asked.then((user) => `Hi ${user.name}`)\n  } catch (error) {\n    return "Hi there"\n  }\n}'
              ),
            },
            {
              say: "it loads the next user, not the one you asked for",
              bad: true,
              files: copy(
                "greeting.js",
                GREETING.replace("load(id)", "load(id + 1)")
              ),
            },
          ],
          hints: [
            "You choose what load answers. Which two answers do you need?",
            "One stand-in with mockResolvedValue, one with mockRejectedValue. And did load get the id you gave?",
            'In the first test, load gives { name: "Ana" }. Expect await greeting(7, load) to be "Hi Ana", and load toHaveBeenCalledWith(7). In the second, load fails, and you expect "Hi there"',
          ],
        },
        {
          kind: "quiz",
          title: "Always a sunny day",
          question:
            "All 40 tests are green. In every one, the stand-in for the server answers at once and never fails. On the train, users see an empty page. What did the tests tell you about that?",
          options: [
            "That the page is fine, so it's the train's wifi",
            "That one of the 40 must be wrong",
            "Nothing, none of them ever switched the fan on",
          ],
          answer: 2,
          why: "A stand-in shows what you told it to show, and nobody told it to fail. For everything you swap, ask what the real one does on a bad day, and test that too",
        },
        {
          kind: "write",
          title: "One more try",
          prompt:
            "Saving fails now and then. `saveSafe` then tries one more time. When that fails as well, it fails with the error. And when saving works, it doesn't save again. Write the tests",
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
              say: "the same, with a loop",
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
              say: "it gives up without a word",
              bad: true,
              files: copy(
                "save.js",
                "export async function saveSafe(order, save) {\n  try {\n    return await save(order)\n  } catch (error) {\n    return await save(order).catch(() => {})\n  }\n}"
              ),
            },
            {
              say: "it tries ten times",
              bad: true,
              files: copy(
                "save.js",
                "export async function saveSafe(order, save) {\n  let problem\n  for (let n = 0; n < 10; n++) {\n    try {\n      return await save(order)\n    } catch (error) {\n      problem = error\n    }\n  }\n  throw problem\n}"
              ),
            },
          ],
          hints: [
            "Three days: it works, it fails once, and it's down all day. What does save do on each?",
            "The reading step has a stand-in for each day. Next to the answer, ask save how often it was called",
            'It works: expect "saved" and 1 call. It fails once: mockRejectedValueOnce, then mockResolvedValue. It\'s down: await expect(saveSafe(order, save)).rejects.toThrow("Down"), and 2 calls',
          ],
        },
        {
          kind: "quiz",
          title: "The answer got lost",
          question:
            "All tests of `saveSafe` are green. On the train, an order reaches the shop and gets saved, but the connection breaks before the answer is back. What does `saveSafe` do?",
          options: [
            "It saves the order a second time",
            "It sees that the order is there already",
            "It fails right away",
          ],
          answer: 0,
          why: "To saveSafe a lost answer looks like a failure, so it tries again. Real shops send an order number along, and the server says: I have that one. A stand-in that saves and then fails would have shown it",
        },
      ],
    },
    {
      slug: "turn-the-clock",
      title: "Turn the clock",
      summary: "Test half an hour in a millisecond",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The bridge closes at six",
          body: "At six the barrier has to come down. You could stand there from noon and wait. Or you turn the hands of the clock and look. Code reads the time too. Best is when the time comes in from outside, then it's only a number. When the code looks at the clock itself, `vi.useFakeTimers()` swaps it for one you can turn.",
          figure: "hands",
          code: {
            lang: "js",
            src: "vi.useFakeTimers()\n\nconst start = Date.now()\nvi.advanceTimersByTime(60000)\nDate.now() - start // 60000\n\n// Puts the real clock back\nvi.useRealTimers()",
          },
        },
        {
          kind: "write",
          title: "Fifteen minutes",
          prompt:
            "A login code works for less than 15 minutes. After exactly 15 minutes it's over. All times are in milliseconds, and `now` comes in from outside. Write the tests that find every mistake",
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
              say: "after exactly 15 minutes it still works",
              bad: true,
              files: copy(
                "code.js",
                "export const isValid = (code, now) => now - code.at <= 15 * 60 * 1000"
              ),
            },
            {
              say: "it's over after 15 seconds",
              bad: true,
              files: copy(
                "code.js",
                "export const isValid = (code, now) => now - code.at < 15 * 1000"
              ),
            },
            {
              say: "it counts from 0 instead of from when the code was made",
              bad: true,
              files: copy(
                "code.js",
                "export const isValid = (code, now) => now < 15 * 60 * 1000"
              ),
            },
          ],
          hints: [
            "No clock needed here. You make up both times",
            "Where's the edge? Try exactly there, and one millisecond before. And don't let the code start at 0",
            "Take a code with at: 5000. Expect isValid(code, 5000 + 15 * MINUTE - 1) to be true, and with 5000 + 15 * MINUTE to be false",
          ],
        },
        {
          kind: "quiz",
          title: "Green for now",
          question:
            "`isValid` looks at the clock itself. The test is green today. What happens to it?",
          code: {
            lang: "js",
            src: 'test("the ticket is valid", () => {\n  const ticket = {\n    until: "2030-01-01",\n  }\n  expect(isValid(ticket)).toBe(true)\n})',
          },
          options: [
            "It stays green, nobody changes the code",
            "One day it turns red, though nobody touched anything",
            "It turns red after it ran too often",
          ],
          answer: 1,
          why: "On 1 January 2030 someone gets a surprise. A test that leans on today only works until some day. Turn the clock to a date you choose, or pass the time in",
        },
        {
          kind: "write",
          title: "Half an hour of nothing",
          prompt:
            "After exactly 30 minutes a session is over, not a moment sooner. This code looks at the clock itself. The function in `beforeEach` runs before every test and swaps the clock, the one in `afterEach` puts it back. Turn it with `vi.advanceTimersByTime(ms)`, and write the tests",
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
              say: "the same, with a timer instead of the clock",
              files: copy(
                "session.js",
                "export function startSession() {\n  let over = false\n  setTimeout(() => { over = true }, 30 * 60 * 1000)\n  return { isOver: () => over }\n}"
              ),
            },
            {
              say: "it's over after 30 seconds",
              bad: true,
              files: copy("session.js", SESSION.replace("30 * 60 *", "30 *")),
            },
            {
              say: "it's over after 29 minutes",
              bad: true,
              files: copy("session.js", SESSION.replace("30 *", "29 *")),
            },
            {
              say: "after exactly 30 minutes it still goes on",
              bad: true,
              files: copy("session.js", SESSION.replace(">=", ">")),
            },
            {
              say: "it never ends, because it starts again at every look",
              bad: true,
              files: copy(
                "session.js",
                "export function startSession() {\n  return {\n    isOver: () => {\n      const start = Date.now()\n      return Date.now() - start >= 30 * 60 * 1000\n    },\n  }\n}"
              ),
            },
          ],
          hints: [
            "Start a session, then let time pass without waiting. What's the last moment it's still going?",
            "The same edge as with the login code: one millisecond before, and exactly there. You can turn the clock twice",
            "Start a session. Advance 30 * 60 * 1000 - 1 and expect isOver() to be false. Advance 1 more and expect true",
          ],
        },
      ],
    },
    {
      slug: "timers",
      title: "Nobody turns the clock",
      summary: "Test timers and slow answers without waiting",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "It stands still",
          body: "`setTimeout(hide, 3000)` calls `hide` after three seconds. Your clock turns those too, but it stands still until you do. So a test that first waits for a slow answer waits forever: nobody turns the clock. Start the work, turn with `advanceTimersByTimeAsync`, which also lets promises go on, and only then `await` the answer.",
          code: {
            lang: "js",
            src: "vi.useFakeTimers()\n\n// Takes a second to answer\nconst total = totalOf(7)\nawait vi.advanceTimersByTimeAsync(1000)\nexpect(await total).toBe(31)\n\nvi.useRealTimers()",
          },
        },
        {
          kind: "write",
          title: "Gone after three seconds",
          prompt:
            "`showMessage` shows a text right away and hides it once, after exactly 3 seconds. Write the test, with stand-ins for `show` and `hide`",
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
              say: "it's hidden at once",
              bad: true,
              files: copy(
                "message.js",
                "export function showMessage(text, { show, hide }) {\n  show(text)\n  setTimeout(hide(), 3000)\n}"
              ),
            },
            {
              say: "it's hidden after 30 seconds",
              bad: true,
              files: copy("message.js", MESSAGE.replace("3000", "30000")),
            },
            {
              say: "it's hidden after 1 second",
              bad: true,
              files: copy("message.js", MESSAGE.replace("3000", "1000")),
            },
            {
              say: "it's hidden again and again, every 3 seconds",
              bad: true,
              files: copy(
                "message.js",
                MESSAGE.replace("setTimeout", "setInterval")
              ),
            },
            {
              say: "it shows undefined",
              bad: true,
              files: copy(
                "message.js",
                MESSAGE.replace("show(text)", "show()")
              ),
            },
          ],
          hints: [
            "Four moments: right away, just before, exactly there, and a while later. What do you ask at each?",
            "Two stand-ins and a clock. Turn it to one millisecond before the end first, and ask hide if it stayed quiet",
            'Make show and hide with vi.fn(). Expect show toHaveBeenCalledWith("Saved"). Advance 2999, expect hide .not.toHaveBeenCalled(). Advance 1, expect it toHaveBeenCalledTimes(1). Advance a minute more, and expect 1 again',
          ],
        },
        {
          kind: "quiz",
          title: "Only quicker, right",
          question:
            "`totalOf` waits a second with a timer. Someone wants this test to be quicker. What happens?",
          code: {
            lang: "js",
            src: 'test("adds up order 7", async () => {\n  vi.useFakeTimers()\n  expect(await totalOf(7)).toBe(31)\n  vi.useRealTimers()\n})',
          },
          options: [
            "It's green at once",
            "It's red after 5 seconds, because the answer never comes",
            "It's green after a second, like before",
          ],
          answer: 1,
          why: "The test waits for the answer, the answer for the clock, and the clock for the test. After 5 seconds Vitest gives up. Turn the clock between the call and the await",
        },
        {
          kind: "write",
          title: "A server that never answers",
          prompt:
            "`inTime` gives back what `load` answers. When there's no answer after 3 seconds, it gives back Too slow. Test both, without waiting. `() => new Promise(() => {})` is a server that never answers",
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
              say: "it waits forever",
              bad: true,
              files: copy(
                "time.js",
                "export const inTime = async (load) => await load()"
              ),
            },
            {
              say: "it gives up after 30 seconds",
              bad: true,
              files: copy(
                "time.js",
                'export const inTime = (load) =>\n  Promise.race([\n    load(),\n    new Promise((resolve) => {\n      setTimeout(() => resolve("Too slow"), 30000)\n    }),\n  ])'
              ),
            },
            {
              say: "it always says Too slow",
              bad: true,
              files: copy(
                "time.js",
                'export const inTime = (load) =>\n  new Promise((resolve) => {\n    load()\n    setTimeout(() => resolve("Too slow"), 3000)\n  })'
              ),
            },
          ],
          hints: [
            "Two servers: one that answers right away, and one that never does. Which of them needs the clock?",
            "For the slow one: call first and keep the promise, then turn the clock, then wait for the promise",
            'const answer = inTime(() => new Promise(() => {})), then await vi.advanceTimersByTimeAsync(3000), then expect(await answer).toBe("Too slow"). For the quick one, a load with mockResolvedValue',
          ],
        },
      ],
    },
    {
      slug: "where-parts-meet",
      title: "Where the parts meet",
      summary: "Many small tests and a few big ones",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "Two halves of a bridge",
          body: "Two teams build a bridge from both sides. Each tests its half against a cardboard copy of the other one, and both are fine. Then the halves meet in the middle, and one is a meter higher. A stand-in only knows what you told it. If you were wrong about the other side, it's wrong too. So some tests need the real parts.",
          figure: "half-bridges",
        },
        {
          kind: "quiz",
          title: "A new name",
          question:
            "The server team renamed `email` to `mail`. Your 60 tests use a stand-in for the server. What do they say?",
          code: {
            lang: "js",
            src: 'const load = vi.fn()\nload.mockResolvedValue({\n  name: "Ana",\n  email: "ana@mail.com",\n})',
          },
          options: [
            "All green, and the live site is broken",
            "All red, because the server changed",
            "The ones that use email turn red",
          ],
          answer: 0,
          why: "The stand-in still answers the way you wrote it down. It never talks to the real server, so it can't know. A test that asks the real one now and then would have noticed",
        },
        {
          kind: "write",
          title: "Do they meet",
          prompt:
            "The cart and the bank have green tests of their own. Together something is off. Write a test for `checkout` with both real parts: someone who buys a few things pays exactly what they cost. It gives back an object with `dollars` in it. The test has to be red now",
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
              say: "fixed where the two meet",
              files: copy(
                "checkout.js",
                JOINED.replace(
                  "charge(total(items))",
                  "charge(total(items) * 100)"
                )
              ),
            },
            {
              say: "fixed in the cart, which counts in cents now",
              files: copy(
                "cart.js",
                HALF_CART.replace("return sum", "return sum * 100")
              ),
            },
            {
              say: "only the first thing is paid",
              bad: true,
              files: copy(
                "checkout.js",
                'import { charge } from "./bank.js"\nimport { total } from "./cart.js"\n\nexport const checkout = (items) => charge(total(items.slice(0, 1)) * 100)'
              ),
            },
          ],
          hints: [
            "Read what the cart gives and what the bank takes. What does someone pay for a cake of 20 now?",
            "No stand-ins here. Only what goes into checkout, and the dollars that come out. More than one thing in the cart, please",
            "Call checkout with [{ price: 12 }, { price: 8 }], and expect its dollars to be 20",
          ],
        },
        {
          kind: "read",
          title: "How many of each",
          body: "A small test runs in a millisecond and points at the spot. A test through the whole app, with a real browser, takes seconds and can fail for ten reasons, but only that one shows that everything meets. So write many small ones (unit tests), fewer where two parts meet (integration), and a handful that order and pay like a customer (end-to-end).",
        },
        {
          kind: "sort",
          title: "The smallest that can tell",
          question: "Which kind would you write for each of these?",
          groups: ["Small", "Two parts", "Whole app"],
          items: [
            {
              text: "Orders of 99, 100 and 101 get the right discount",
              group: 0,
              why: "It's one function with three numbers. Going through a browser for that takes a thousand times longer",
            },
            {
              text: "The query your code sends really works on your database",
              group: 1,
              why: "Your code and the database have to understand each other, and nothing else is needed",
            },
            {
              text: "A new customer can sign up, order a tea and pay",
              group: 2,
              why: "This goes through everything, and when it breaks the shop earns nothing",
            },
            {
              text: "A password of 7 letters is refused, one of 8 isn't",
              group: 0,
              why: "A rule with an edge. You can call the function with both",
            },
            {
              text: "Your code can read what the payment service really answers",
              group: 1,
              why: "A stand-in can't tell you, because you wrote that one yourself",
            },
          ],
          hint: "What's the least that has to be real, so that this could turn red?",
        },
        {
          kind: "essay",
          title: "Three hundred green tests",
          question:
            "A teammate says: we have 300 tests, all green, and every service in them is a stand-in. So we can go live without trying it. What do those tests not tell you, and what would you add before going live?",
          points: [
            "Stand-ins only answer what we told them, so the tests can't show that the real services behave like that, or that the parts fit together",
            "Add a few tests with real parts, like one against the real (test version of the) payment service, or one that orders and pays through the whole app",
          ],
          sample:
            "They tell us that our code does the right thing if the services answer the way we think they do. We wrote those answers ourselves. If the payment service wants cents and we send dollars, all 300 stay green. I'd add a test that talks to the payment service's test version, and one that goes through the whole app: order a tea, pay, and see the confirmation. Two or three of those are enough, the 300 keep doing the rest.",
        },
      ],
    },
    {
      slug: "sometimes-red",
      title: "Sometimes red",
      summary: "Find out why a test can't make up its mind",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "A crate on the bridge",
          body: "A truck loses a crate on the bridge, and the next one runs into it. Send that one alone, and it gets across just fine. So it depends on who came before. Other tests lean on the clock, on chance or on a slow server. When one is green now and red later, with the same code, it's called flaky. It's rarely bad luck.",
          figure: "crate",
        },
        {
          kind: "quiz",
          title: "Fine by itself",
          question:
            "The second test is red. Run it alone, and it's green. What's going on?",
          code: {
            lang: "js",
            src: 'const cart = makeCart()\n\ntest("adds a tea", () => {\n  cart.add("tea", 8)\n  expect(cart.total()).toBe(8)\n})\ntest("adds a cake", () => {\n  cart.add("cake", 15)\n  expect(cart.total()).toBe(15)\n})',
          },
          options: [
            "The cart can't hold a cake",
            "The second test runs before the first one is done",
            "The tea of the first test is still in the cart",
          ],
          answer: 2,
          why: "Both use the same cart, and the first left something in it. Make a new cart inside each test, then they can run in any order, or alone",
        },
        {
          kind: "write",
          title: "Sweep the bridge",
          prompt:
            "This file keeps its orders outside of its functions, so every test sees what the one before left behind. Write the lines that clean up, so both tests below pass, in any order. `beforeEach` takes a function and runs it before every test",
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
            "What has to be true at the start of every test? And who makes it true?",
            "Calling clear once at the top isn't enough. It has to happen again before the second test",
            "Call beforeEach with a function, and call clear() in it",
          ],
        },
        {
          kind: "sort",
          title: "Now and then",
          question: "The code never changes. What do these tests do?",
          groups: ["Same every time", "Now and then red"],
          items: [
            {
              text: "It asks a real server, waits 100 ms and expects the answer to be there",
              group: 1,
              why: "Most days the server is quicker than that. On a busy day it isn't",
            },
            {
              text: "It throws the dice a thousand times, and expects each to be from 1 to 6",
              group: 0,
              why: "There's chance in it, but what it checks holds for every throw",
            },
            {
              text: "It expects tomorrow's day of the month to be one higher than today's",
              group: 1,
              why: "On the last day of the month, tomorrow is the 1st",
            },
            {
              text: "Its stand-in always fails, and it expects an error",
              group: 0,
              why: "Failing on purpose isn't chance. It does the same on every run",
            },
            {
              text: "It needs a user from another test, and the tests run in a shuffled order",
              group: 1,
              why: "When the other one happens to come later, that user isn't there yet",
            },
            {
              text: "It turns the clock to noon on 31 December itself, and expects a new year a day later",
              group: 0,
              why: "The date is chosen by the test, so today's date doesn't matter",
            },
          ],
          hint: "What does it lean on that the test itself didn't choose?",
        },
        {
          kind: "quiz",
          title: "Just run it again",
          question:
            "A test is red about once in twenty runs. Someone sets it to try three times before it counts as red. Everything is green again. What did that cost?",
          options: [
            "Nothing, a green test is a green test",
            "Only a little time",
            "Maybe a real bug, that customers still meet and nobody sees",
          ],
          answer: 2,
          why: "A test like that has a mistake in it, or the code does. Trying again hides both. Find out what it leans on. No time now? Skip the test, and write down who fixes it and when",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The booking service",
      summary: "Test bookings without a bank, a clock or luck",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Someone else is on my bike",
          body: "Ana rents out bikes. A booking keeps a bike for 10 minutes, and whoever hasn't paid by then loses it. Last week two people stood at the same bike. Someone else got a mail to enjoy the ride, though the bank had refused the card. There are tests, but they take 10 minutes and use a real card. So nobody runs them. Write better ones.",
        },
        {
          kind: "write",
          title: "Ten minutes in no time",
          prompt:
            "`hold` keeps a bike for 10 minutes. After exactly 10 minutes it's free again, not sooner. Write the tests, without waiting. This time you swap the clock yourself, and put it back",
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
              say: "it's free after 9 minutes, so two people come for one bike",
              bad: true,
              files: copy("hold.js", HOLD.replace("10 * 60", "9 * 60")),
            },
            {
              say: "after exactly 10 minutes it's still taken",
              bad: true,
              files: copy("hold.js", HOLD.replace(">=", ">")),
            },
            {
              say: "it's never free again",
              bad: true,
              files: copy(
                "hold.js",
                "export const hold = (bike) => ({ bike, isFree: () => false })"
              ),
            },
          ],
          hints: [
            "Nobody waits for 10 minutes. Who turns the clock?",
            "Swap it with vi.useFakeTimers() before you call hold. Then look one millisecond before the end, and exactly at the end",
            "Call vi.useFakeTimers(), then hold. Advance 10 * 60 * 1000 - 1 and expect isFree() to be false. Advance 1 and expect true. Put the clock back with vi.useRealTimers()",
          ],
        },
        {
          kind: "write",
          title: "First the money, then the mail",
          prompt:
            "`confirm` charges the card once, for the right price, and then sends one mail to whoever booked. `charge` and `send` give promises. When the bank refuses, there's no mail, and the error goes on to whoever called. Test it without a bank or a mail",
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
              say: "the same, with then",
              files: copy(
                "confirm.js",
                "export const confirm = (booking, { charge, send }) =>\n  Promise.resolve(charge(booking.card, booking.price)).then(() =>\n    send(booking.email, `Enjoy your ${booking.bike}`)\n  )"
              ),
            },
            {
              say: "the mail goes out before the bank has answered",
              bad: true,
              files: copy(
                "confirm.js",
                "export async function confirm(booking, { charge, send }) {\n  const paying = charge(booking.card, booking.price)\n  send(booking.email, `Enjoy your ${booking.bike}`)\n  await paying\n}"
              ),
            },
            {
              say: "when the bank refuses, nobody hears about it",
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
              say: "the card is charged 1 too much",
              bad: true,
              files: copy(
                "confirm.js",
                CONFIRM.replace("booking.price)", "booking.price + 1)")
              ),
            },
            {
              say: "two mails go out",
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
              say: "the mail goes to undefined",
              bad: true,
              files: copy(
                "confirm.js",
                CONFIRM.replace("booking.email", "booking.mail")
              ),
            },
          ],
          hints: [
            "Two days at the bank: one where it says yes, and one where it refuses",
            "Ask charge how often and with what, and send to whom. On the bad day, ask send if it stayed quiet, and don't forget that the error should come out",
            'On the good day, charge gives a promise with mockResolvedValue. On the bad day use mockRejectedValue(new Error("Refused")), await expect(confirm(...)).rejects.toThrow("Refused"), and expect send .not.toHaveBeenCalled()',
          ],
        },
        {
          kind: "write",
          title: "One bad address",
          prompt:
            "Write `remindLate`. Everyone who booked 10 minutes ago or longer and hasn't paid gets one mail with the text Your bike is free again. The time and the postman come in from outside, see the test. When one mail fails, the others still get theirs, and `remindLate` itself doesn't fail. It's done once all mails are",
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
              when: "the postman is slow",
              files: copy(
                "late.test.js",
                'import { expect, test } from "vitest"\nimport { remindLate } from "./late.js"\n\ntest("waits", async () => {\n  const sent = []\n  const send = async (to) => {\n    await new Promise((done) => setTimeout(done, 100))\n    sent.push(to)\n  }\n  const late = (email) => ({ email, at: 0, paid: false })\n  await remindLate([late("a"), late("b")], 900000, send)\n  expect(sent).toEqual(["a", "b"])\n})'
              ),
              expected: "",
            },
            {
              when: "the first address doesn't work",
              files: copy(
                "late.test.js",
                'import { expect, test, vi } from "vitest"\nimport { remindLate } from "./late.js"\n\ntest("goes on", async () => {\n  const send = vi.fn().mockRejectedValueOnce(new Error("No such address")).mockResolvedValue("sent")\n  const late = (email) => ({ email, at: 0, paid: false })\n  await remindLate([late("a"), late("b"), late("c")], 900000, send)\n  expect(send.mock.calls.map(([to]) => to)).toEqual(["a", "b", "c"])\n})'
              ),
              expected: "",
            },
            {
              when: "someone booked a moment less than 10 minutes ago",
              files: copy(
                "late.test.js",
                'import { expect, test, vi } from "vitest"\nimport { remindLate } from "./late.js"\n\ntest("not yet", async () => {\n  const send = vi.fn().mockResolvedValue("sent")\n  await remindLate([{ email: "a", at: 1000, paid: false }], 1000 + 600000 - 1, send)\n  expect(send).not.toHaveBeenCalled()\n})'
              ),
              expected: "",
            },
          ],
          hints: [
            "Three questions for every booking: is it paid, is it long enough ago, and what if the mail fails?",
            "send gives a promise, so its error comes out at an await. Where does the try go, so the loop goes on with the next one?",
            'Loop over bookings. When it\'s not paid and now - at >= 10 * 60 * 1000, try to await send(email, "Your bike is free again"), and catch what goes wrong inside the loop. Export the function',
          ],
        },
        {
          kind: "essay",
          title: "Can we open tomorrow",
          question:
            "All tests are green, and they take a second. There's a stand-in for the bank and for the mail, and the clock is turned by hand. Ana asks: so everything works, can we open tomorrow? What do these tests prove, what don't they, and which one or two would you add before opening?",
          points: [
            "They prove that our own code does the right thing for the answers we chose, also when the bank refuses or time runs out",
            "They don't prove that the real bank and mail service work the way the stand-ins do, or that all parts fit together",
            "Add one or two bigger tests with the real parts, like a booking through the whole app with the bank's test version",
          ],
          sample:
            "They prove that our code does what it should: a bike is free after exactly 10 minutes, and nobody gets a mail when the bank refuses. But we wrote the bank's answers ourselves. If the real one wants cents or answers with something else, these tests stay green. So before opening I'd add one that books a bike through the whole app and pays with the bank's test card, and one that sends a real mail to our own address. If those work too, we can open.",
        },
      ],
    },
  ],
})
