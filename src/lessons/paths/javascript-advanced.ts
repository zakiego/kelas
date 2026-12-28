import { defineLevel } from "../types"

// An order list on a slow server that gives two names a page.
const paged = (...names: string[]) => [
  {
    name: "shop.js",
    src: `const names = [${names.map((n) => `"${n}"`).join(", ")}]
let count = 0
export const asked = () => count

export const loadPage = (page) =>
  new Promise((resolve) => {
    count = count + 1
    setTimeout(() => {
      const start = (page - 1) * 2
      resolve({
        items: names.slice(start, start + 2),
        more: start + 2 < names.length,
      })
    }, 1000)
  })`,
    folded: true as const,
  },
]

// Stands in for the browser's page: it keeps listeners, and `happen` calls them.
const PAGE = [
  {
    name: "page.js",
    src: `let held = []

export const page = {
  addEventListener(type, run, { signal } = {}) {
    held = [...held, { type, run }]
    signal?.addEventListener("abort", () => {
      page.removeEventListener(type, run)
    })
  },
  removeEventListener(type, run) {
    held = held.filter((h) => h.type !== type || h.run !== run)
  },
  happen(type, value) {
    for (const h of held) {
      if (h.type === type) h.run.call(page, value)
    }
  },
  count: () => held.length,
}`,
    folded: true as const,
  },
]

// A price that goes up by one every minute.
const PRICES = [
  {
    name: "shop.js",
    src: `const start = Date.now()

export const wait = (ms) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

export const loadPrice = async (id) => {
  console.log(\`asked for \${id}\`)
  await wait(1000)
  const minutes = Math.floor((Date.now() - start) / 60000)
  return id.length + minutes
}`,
    folded: true as const,
  },
]

// A search that takes longer for some texts, and stops when its signal says so.
const search = (times: string, log = "") => [
  {
    name: "shop.js",
    src: `const times = { ${times} }

export const find = (text, signal) =>
  new Promise((resolve, reject) => {${log}
    let done = false
    const timer = setTimeout(() => {
      done = true
      if (times[text]) resolve(\`results for \${text}\`)
      else reject(new Error("Server is busy"))
    }, times[text] ?? 100)
    const stop = () => {
      if (done) return
      clearTimeout(timer)
      console.log(\`stopped \${text}\`)
      reject(signal.reason)
    }
    if (signal?.aborted) stop()
    signal?.addEventListener("abort", stop)
  })`,
    folded: true as const,
  },
]
const SEARCH = search("te: 900, tea: 200")
const LOUD_SEARCH = search(
  "t: 300, te: 900, tea: 200, cake: 200",
  "\n    console.log(`asked ${text}`)"
)

const DEBOUNCE = {
  name: "tools.js",
  src: `export function debounce(run, ms) {
  let timer
  return (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => run(value), ms)
  }
}`,
  folded: true as const,
}

// Order 8 fails the first time.
const SHAKY = [
  {
    name: "shop.js",
    src: `let down = true

export const loadOrder = (id) =>
  new Promise((resolve, reject) => {
    console.log(\`asked for \${id}\`)
    setTimeout(() => {
      if (id === 8 && down) {
        down = false
        reject(new Error("Server is down"))
      } else resolve(\`order \${id}\`)
    }, 500)
  })`,
    folded: true as const,
  },
]

// Every question is counted, the price is a new one each time, and milk fails once.
const COUNTED = [
  {
    name: "shop.js",
    src: `let price = 7
let down = true

export const find = (text) =>
  new Promise((resolve, reject) => {
    console.log(\`asked \${text}\`)
    price = price + 1
    const now = price
    setTimeout(() => {
      if (text === "milk" && down) {
        down = false
        reject(new Error("Shop is down"))
      } else resolve(\`\${text}: \${now}\`)
    }, 500)
  })`,
    folded: true as const,
  },
]

export const advanced = defineLevel({
  id: "advanced",
  goal: "explain why code is slow, uses more and more memory or runs in an unexpected order, and fix it",
  needs: "JavaScript Intermediate",
  lessons: [
    {
      slug: "one-at-a-time",
      title: "The event loop",
      summary: "Find out why a click has to wait, and why a page freezes",
      blocks: [
        {
          kind: "read",
          title: "JavaScript does one thing at a time",
          body: "On a page, JavaScript does one thing at a time. While your code runs, clicks, timers and answers from a server have to wait in line. Each thing in that line is called a task. When the running code is done, the browser takes the next task. This is called the event loop.\n\n`setTimeout(fn, ms)` calls the function `fn` after that many milliseconds. With 0, `fn` still doesn't run right now. It goes in the line, so the code that's running finishes first.\n\nIn the drawing, the cook runs your code, and the plates are a long loop. The timer and the click are the people in line. He only helps them when the loop is done, and until then the page is frozen.",
          figure: "one-cook",
        },
        {
          kind: "quiz",
          title: "A timer of 0 milliseconds",
          question: "What does this print, from first to last?",
          code: {
            lang: "js",
            src: 'setTimeout(() => console.log("timer"), 0)\nfor (const n of [1, 2]) {\n  console.log(n)\n}\nconsole.log("end")',
          },
          options: ["timer 1 2 end", "1 timer 2 end", "1 2 end timer"],
          answer: 2,
          why: "With 0 milliseconds, the timer goes in the line right away. But the code that's running finishes first, down to its last line. So 1, 2 and end are printed, and only then does the timer get its turn",
        },
        {
          kind: "quiz",
          title: "A timer during a long loop",
          question:
            "A `while` loop repeats as long as its condition is true, so this one keeps going for two seconds. `Date.now()` is the time in milliseconds. When does this code print hi?",
          code: {
            lang: "js",
            src: 'setTimeout(() => console.log("hi"), 100)\n\nconst start = Date.now()\nwhile (Date.now() - start < 2000) {}',
          },
          options: [
            "After 2 seconds",
            "After 0.1 seconds, in the middle of the loop",
            "After 2.1 seconds, because the timer starts when the loop is done",
          ],
          answer: 0,
          why: "The timer starts right away, and after 0.1 seconds it goes in the line. But the loop is still running then, and nothing else gets a turn until it's done. So hi is printed after 2 seconds. The number in `setTimeout` is the shortest time it takes, and it can always be later",
        },
        {
          kind: "sort",
          title: "Does the page freeze, or does it only wait",
          question:
            "Each of these takes about ten seconds. Can someone still press a button on the page in that time?",
          groups: ["Buttons work", "Page is frozen"],
          items: [
            {
              text: "`await fetch(url)` asks a server for something, and the server needs ten seconds",
              group: 0,
              why: "The server is working, not your page. No code runs here until the answer comes",
            },
            {
              text: "A loop that adds up 5 billion numbers",
              group: 1,
              why: "The loop is one piece of code, and nothing else gets a turn before the last number",
            },
            {
              text: "That same loop, but inside an `async` function",
              group: 1,
              why: "`async` lets a function wait for something. It doesn't move the loop to another place. A Web Worker does that",
            },
            {
              text: "`setTimeout(save, 10000)`",
              group: 0,
              why: "The browser watches the time. No code runs until those ten seconds are over",
            },
            {
              text: "Sorting a huge list, right after an `await` that was ready at once",
              group: 1,
              why: "The waiting is already over. What comes after the `await` is normal code, and it runs without a break",
            },
            {
              text: "Drawing a huge list, 100 rows per timer, and each timer starts the next one",
              group: 0,
              why: "Between two timers, other tasks get a turn. So a click has to wait for 100 rows at most",
            },
          ],
          hint: "Ask this about each card: is code running during those ten seconds, or is the page only waiting for something?",
        },
        {
          kind: "write",
          title: "Draw a long list in small pieces",
          prompt:
            "Drawing 200,000 rows at once freezes a page. Write the inside of `drawFrom`. It draws at most two rows, starting with the row at index `start`. When there are more rows, they're drawn in a later task, so that a waiting click can go first. `rows.slice(2, 4)` gives the rows with index 2 and 3. The timer at the top stands for someone who clicks",
          lang: "js",
          before: `const rows = ["a", "b", "c", "d", "e"]
const draw = (row) => console.log(\`row \${row}\`)

setTimeout(() => console.log("click"), 0)

function drawFrom(start) {`,
          after: "}\n\ndrawFrom(0)",
          solution: `  for (const row of rows.slice(start, start + 2)) {
    draw(row)
  }
  if (start + 2 < rows.length) {
    setTimeout(() => drawFrom(start + 2), 0)
  }`,
          expected: "row a\nrow b\nclick\nrow c\nrow d\nrow e",
          cases: [
            {
              when: "there are four rows and two clicks",
              before: `const rows = ["a", "b", "c", "d"]
const draw = (row) => console.log(\`row \${row}\`)

setTimeout(() => {
  console.log("click")
  setTimeout(() => console.log("click again"), 0)
}, 0)

function drawFrom(start) {`,
              expected: "row a\nrow b\nclick\nrow c\nrow d\nclick again",
            },
            {
              when: "there's nothing to draw",
              before: `const rows = []
const draw = (row) => console.log(\`row \${row}\`)

setTimeout(() => console.log("click"), 0)

function drawFrom(start) {`,
              expected: "click",
            },
          ],
          hints: [
            "The function does two things. It draws two rows now, and it leaves the other rows for a later turn",
            "A timer of 0 puts something at the end of the line. What does it have to call, and with which start? And when are there no rows left?",
            "Loop over rows.slice(start, start + 2) and draw each row. If start + 2 is less than rows.length, set a timer of 0 that calls drawFrom(start + 2)",
          ],
        },
      ],
    },
    {
      slug: "microtasks",
      title: "Microtasks",
      summary: "Find out why code after an await runs before a timer",
      blocks: [
        {
          kind: "read",
          title: "Promises go before timers",
          body: "When a promise is ready, the code that waits for it goes in a line of its own. That's the function in `.then`, or the code after an `await`. It's called a microtask.\n\nWhen a task is done, all microtasks run first, also the ones that are added in the meantime. Only when there are none left does the browser take the next task, like a timer or a click.\n\nIn the code, now comes first, because the running code always finishes. `Promise.resolve()` makes a promise that's ready already, so its `.then` is a microtask and comes next. The timer is a task, so it comes last.\n\nIn the drawing, the notes on the cook's board are microtasks, and the people in line are tasks.",
          figure: "notes",
          code: {
            lang: "js",
            src: '// A promise that\'s ready already\nconst ready = Promise.resolve()\n\nsetTimeout(() => console.log("timer"), 0)\nready.then(() => console.log("promise"))\nconsole.log("now")\n\n// Prints now, promise, timer',
          },
        },
        {
          kind: "quiz",
          title: "When does the code after await run",
          question: "What does this print, from first to last?",
          code: {
            lang: "js",
            src: "async function load() {\n  console.log(1)\n  await null\n  console.log(2)\n}\n\nsetTimeout(() => console.log(3), 0)\nload()\nconsole.log(4)",
          },
          options: ["4 1 2 3", "1 4 2 3", "1 2 4 3", "1 4 3 2"],
          answer: 1,
          why: "`load()` runs like any other function until the first `await`, so 1 is printed right away. The code after the `await` becomes a microtask, even though there's nothing to wait for. So first the running code finishes with 4, then comes the microtask with 2, and the timer with 3 is last",
        },
        {
          kind: "quiz",
          title: "Two timers and two .then",
          question:
            "What does this print, from first to last? It helps to write down the tasks and the microtasks on paper",
          code: {
            lang: "js",
            src: 'setTimeout(() => console.log("a"), 0)\n\nPromise.resolve()\n  .then(() => {\n    console.log("b")\n    setTimeout(() => console.log("c"), 0)\n  })\n  .then(() => console.log("d"))\n\nconsole.log("e")',
          },
          options: ["e a b d c", "e b c d a", "a e b d c", "e b d a c"],
          answer: 3,
          why: "The running code comes first: e. Then all microtasks run. The first `.then` prints b and sets a timer for c, and after that the second `.then` is ready and prints d. Now there are no microtasks left, so the tasks get their turn: a was in the line before c",
        },
        {
          kind: "write",
          title: "Save once for three changes",
          prompt:
            "`add` calls `changed` after every item, so three items would also be saved three times. Write the inside of `changed`, so that all changes in the same code are saved with one call of `save`. That call comes when the running code is done, but before the next task. When something changes after that, it's saved again. Use `planned` to remember if a save is already coming",
          lang: "js",
          before: `const cart = []
const save = () => console.log(\`save \${cart.length}\`)

function add(item) {
  cart.push(item)
  changed()
}

let planned = false
function changed() {`,
          after: `}

setTimeout(() => console.log("next task"), 0)
add("tea")
add("cake")
add("juice")
console.log("end of the code")`,
          solution: `  if (planned) return
  planned = true
  Promise.resolve().then(() => {
    planned = false
    save()
  })`,
          expected: "end of the code\nsave 3\nnext task",
          cases: [
            {
              when: "more is added later",
              after: `}

add("tea")
add("cake")
setTimeout(() => {
  add("juice")
  add("milk")
}, 1000)`,
              expected: "save 2\nsave 4",
            },
          ],
          hints: [
            "The first change plans the save. What do the second and the third change have to check?",
            "With a timer the save comes too late, after the next task. What runs before that? And after saving, it has to be possible to plan a new save",
            "Return if planned is true. Otherwise make it true, and give Promise.resolve().then a function that makes planned false again and calls save()",
          ],
        },
        {
          kind: "quiz",
          title: "Wait for a click in a loop",
          question:
            "This code waits until a click makes `ready` true. The loop goes on as long as `ready` is false. What happens on the page?",
          code: {
            lang: "js",
            src: "let ready = false\n\nasync function untilReady() {\n  while (!ready) {\n    await null\n  }\n}\n\nuntilReady()",
          },
          options: [
            "It works, because a click can come in at every await",
            "It works, but it's slow",
            "The page freezes and the click never gets in",
          ],
          answer: 2,
          why: "Every `await null` adds a new microtask, and the browser runs all microtasks before it takes the next task. So there's always one left, and the click, which is a task, never gets its turn. Wait for the click itself with a listener, or for a timer",
        },
      ],
    },
    {
      slug: "new-promise",
      title: "Make your own promise",
      summary: "Turn a timer or an older function into something you can await",
      blocks: [
        {
          kind: "read",
          title: "new Promise with resolve and reject",
          body: "Some functions don't return a promise, like `setTimeout`. With `new Promise` you can make one yourself. You give it a function, which runs right away and gets two functions. You call `resolve` with the value when it's there, and `reject` with an error when it went wrong.\n\nOnly the first of those calls counts. When neither of them is called, the code that waits for the promise waits forever.\n\nIn the code, the timer calls `resolve` after `ms` milliseconds, so `await wait(1000)` waits one second. `flip` can end in two ways. `Math.random()` gives a number between 0 and 1. Under 0.5 the promise gets the value heads, and otherwise it fails with the error tails.",
          code: {
            lang: "js",
            src: 'const wait = (ms) =>\n  new Promise((resolve) => {\n    setTimeout(resolve, ms)\n  })\n\nawait wait(1000)\n\nconst flip = () =>\n  new Promise((resolve, reject) => {\n    const coin = Math.random()\n    if (coin < 0.5) resolve("heads")\n    else reject(new Error("tails"))\n  })',
          },
        },
        {
          kind: "quiz",
          title: "When the function in a promise runs",
          question: "What does this print, from first to last?",
          code: {
            lang: "js",
            src: "const ticket = new Promise((resolve) => {\n  console.log(1)\n  resolve()\n  console.log(2)\n})\nticket.then(() => console.log(3))\nconsole.log(4)",
          },
          options: ["4 1 2 3", "1 3 2 4", "1 2 4 3"],
          answer: 2,
          why: "The function you give to `new Promise` runs right away, so 1 comes first. `resolve()` isn't a `return`, so the function goes on and prints 2. The code in `.then` is a microtask. It has to wait until the running code is done, so 4 comes before 3",
        },
        {
          kind: "write",
          title: "Turn a callback into a promise",
          prompt:
            "`scan` is an older function without promises. You give it a callback, `done`: a function that it calls when it's finished. When scanning fails, `done` gets an error. When it works, it gets `null` first, and then the code. Write `scanCode`. It gets a `shelf` and returns a promise for the code. When the scanner gives an error, the promise fails with that error",
          lang: "js",
          before: `function scan(shelf, done) {
  setTimeout(() => {
    if (shelf === "B") done(new Error("Too dark"))
    else done(null, \`code-\${shelf}\`)
  }, 500)
}`,
          after: `console.log(await scanCode("A"))
try {
  await scanCode("B")
} catch (error) {
  console.log(error.message)
}`,
          solution: `const scanCode = (shelf) =>
  new Promise((resolve, reject) => {
    scan(shelf, (error, code) => {
      if (error) reject(error)
      else resolve(code)
    })
  })`,
          expected: "code-A\nToo dark",
          cases: [
            {
              when: "the battery is empty",
              before: `function scan(shelf, done) {
  setTimeout(() => {
    if (shelf === "B") done(new Error("Empty battery"))
    else done(null, shelf.length)
  }, 50)
}`,
              expected: "1\nEmpty battery",
            },
          ],
          hints: [
            "scan needs a callback, and you want to return a promise. Which two functions can end that promise?",
            "Call scan inside a new Promise. The callback you give it has two parameters: first the error, and then the code",
            "Return a new Promise with resolve and reject. In it, call scan with shelf and a function that gets error and code. When there's an error, reject with it. Otherwise resolve with the code",
          ],
        },
        {
          kind: "quiz",
          title: "An await inside new Promise",
          question:
            "Order 99 doesn't exist, so `loadOrder(99)` fails. What does the code that awaits `nameOf(99)` get?",
          code: {
            lang: "js",
            src: "const nameOf = (id) =>\n  new Promise(async (resolve) => {\n    const order = await loadOrder(id)\n    resolve(order.name)\n  })",
          },
          options: [
            "The error, and a catch can handle it",
            "Nothing, it waits forever",
            "undefined",
          ],
          answer: 1,
          why: "`loadOrder` fails, so the `await` throws an error and the inner function stops. That's why neither `resolve` nor `reject` is ever called, and the outer promise never ends. You don't need a new promise here, because `loadOrder` already returns one. Make `nameOf` an `async` function that returns `order.name`, and the error comes through",
        },
        {
          kind: "write",
          title: "Stop waiting after a while",
          prompt:
            "Some servers never answer. Write `withLimit`. It gets a promise and a number of milliseconds, and returns a new promise. That one ends the same way as the promise it got, with the same value or the same error. But when it takes longer than the limit, it fails with an error that has the message `Too slow`",
          lang: "js",
          before: `const answer = (ms, value) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(value), ms)
  })`,
          after: `console.log(await withLimit(answer(200, "tea"), 500))
try {
  await withLimit(answer(900, "cake"), 500)
} catch (error) {
  console.log(error.message)
}`,
          solution: `const withLimit = (promise, ms) =>
  new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("Too slow")), ms)
    promise.then(resolve).catch(reject)
  })`,
          expected: "tea\nToo slow",
          cases: [
            {
              when: "the server says no in time",
              after: `const no = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Sold out")), 100)
})
try {
  await withLimit(no, 500)
} catch (error) {
  console.log(error.message)
}`,
              expected: "Sold out",
            },
          ],
          hints: [
            "Two things can end the new promise: the promise you got, or a timer. Whichever comes first is the one that counts",
            "Make one new Promise, with a timer in it that calls reject. The promise you got has to end the new one too, when it works and also when it fails",
            'In the new Promise, set a timer that calls reject with new Error("Too slow") after ms. Below that, write promise.then(resolve).catch(reject)',
          ],
        },
      ],
    },
    {
      slug: "this",
      title: "What this refers to",
      summary: "See why this changes with the way you call a function",
      blocks: [
        {
          kind: "read",
          title: "this depends on how you call a function",
          body: "A function in an object is called a method. You can write it as `hi() { }`. Inside it, `this` is the object you call it on. So in `ana.hi()`, `this` is what's before the dot: `ana`.\n\nIt's decided at the call, and not where you wrote the function. `const hi = ana.hi` takes the function out of its object. In `hi()` there's nothing before a dot, so in a module `this` is `undefined`, and `this.name` is an error. `bind` makes a copy in which `this` is always the object you give it.\n\nAn arrow function has no `this` of its own. It uses the `this` of the code around it.\n\nIn the drawing, the paper with I'm is the function, and whoever stands behind it is `this`.",
          figure: "play",
          code: {
            lang: "js",
            src: "const ana = {\n  name: \"Ana\",\n  hi() {\n    return `I'm ${this.name}`\n  },\n}\n\nana.hi() // I'm Ana\n\nconst hi = ana.hi\nhi() // an error in a module\n\n// bind makes a copy where\n// this is always ana\nconst always = ana.hi.bind(ana)\nalways() // I'm Ana",
          },
        },
        {
          kind: "quiz",
          title: "Budi uses Ana's function",
          question: "What does this print?",
          code: {
            lang: "js",
            src: 'const ana = {\n  name: "Ana",\n  hi() {\n    return `I\'m ${this.name}`\n  },\n}\nconst budi = { name: "Budi", hi: ana.hi }\n\nconsole.log(budi.hi())',
          },
          options: ["I'm Budi", "I'm Ana", "It's an error"],
          answer: 0,
          why: "`budi.hi` and `ana.hi` are the same function, and it doesn't remember which object it came from. In `budi.hi()`, `budi` is before the dot. So `this` is `budi`, and `this.name` is Budi",
        },
        {
          kind: "sort",
          title: "Pass a method to another function",
          question:
            "`onScan` gets a function and calls it with every item that's scanned. `{ cart }` is a short way to write `{ cart: cart }`. For which of these does tea end up in the cart?",
          code: {
            lang: "js",
            src: "const cart = {\n  items: [],\n  add(item) {\n    this.items.push(item)\n  },\n}",
          },
          groups: ["In the cart", "Error"],
          items: [
            {
              text: '`cart.add("tea")`',
              group: 0,
              why: "`cart` is before the dot at the moment of the call, so `this` is `cart`",
            },
            {
              text: "`onScan(cart.add)`",
              group: 1,
              why: "Without parentheses, you only pass the function. `onScan` calls it later with nothing before a dot",
            },
            {
              text: "`onScan((item) => cart.add(item))`",
              group: 0,
              why: "`onScan` calls the arrow function, and that one calls `cart.add` with `cart` before the dot",
            },
            {
              text: '`const { add } = cart` and then `add("tea")`',
              group: 1,
              why: "`add` is now a variable with only the function. The call has nothing before a dot, so `this` is `undefined`",
            },
            {
              text: "`onScan(cart.add.bind(cart))`",
              group: 0,
              why: "`bind` made a function in which `this` is always `cart`, whoever calls it",
            },
            {
              text: '`const shop = { cart }` and then `shop.cart.add("tea")`',
              group: 0,
              why: "What counts is the part right before the last dot. That's `shop.cart`, the object with `items`",
            },
          ],
          hint: "Find the place where the function is really called. Is there a dot right before its name, and which object is before that dot?",
        },
        {
          kind: "write",
          title: "Add a fee to every price",
          prompt:
            "Write the inside of `withFee`. It returns an array with the prices of the shop it's called on, each one with the fee of that shop added. The kiosk uses the same function, so `kiosk.withFee()` has to work with the prices and the fee of the kiosk",
          lang: "js",
          before: `const shop = {
  fee: 5,
  prices: [10, 20],
  withFee() {`,
          after: `  },
}

const kiosk = {
  fee: 1,
  prices: [3],
  withFee: shop.withFee,
}
console.log(shop.withFee())
console.log(kiosk.withFee())`,
          solution: "    return this.prices.map((price) => price + this.fee)",
          expected: "[15,25]\n[4]",
          cases: [
            {
              when: "the shop raises its fee",
              after: `  },
}

shop.fee = 7
console.log(shop.withFee())`,
              expected: "[17,27]",
            },
          ],
          hints: [
            "The prices and the fee have to come from the object that's before the dot. How do you get at that object inside the method?",
            "You need this twice: for the array of prices, and inside the function you give to map. Which kind of function uses the this around it?",
            "Return this.prices.map with an arrow function that gets price and returns price + this.fee",
          ],
        },
        {
          kind: "quiz",
          title: "A method written as an arrow function",
          question:
            "A teammate read that arrow functions solve problems with `this`, and now writes every method as an arrow function. What happens when this code runs in a module?",
          code: {
            lang: "js",
            src: "// At the top of a module,\n// this is undefined\nconst cart = {\n  total: 40,\n  show: () => {\n    console.log(this.total)\n  },\n}\n\ncart.show()",
          },
          options: ["It prints 40", "It's an error", "It prints 0"],
          answer: 1,
          why: "An arrow function uses the `this` of the code around it. The curly braces of an object don't change `this`, so here it's the `this` of the module, which is `undefined`. Reading `total` from that is an error. Write a method as `show() { }`, and use arrow functions for the functions inside a method",
        },
      ],
    },
    {
      slug: "prototypes",
      title: "Prototypes and classes",
      summary: "Find out where an object gets methods it doesn't have itself",
      blocks: [
        {
          kind: "read",
          title: "Objects share methods through a prototype",
          body: "You never wrote `map`, and still every array has it. That's because an object can have another object behind it, its prototype. When you read something the object doesn't have, JavaScript looks in its prototype, then in the prototype of that one, and so on.\n\nAll arrays have `Array.prototype` as their prototype, and `map` is in there. So there's one `map` for all arrays. In the code, `Object.hasOwn(list, \"map\")` checks if `list` has `map` itself, and that's `false`.\n\nYou can also choose a prototype yourself. `Object.create(waiter)` makes a new, empty object with `waiter` as its prototype. `budi` doesn't have `greet`, so `budi.greet()` uses the one from `waiter`.",
          code: {
            lang: "js",
            src: 'const list = [1, 2]\nObject.hasOwn(list, "map") // false\nlist.map === Array.prototype.map // true\n\n// A prototype you choose yourself\nconst waiter = {\n  greet: () => "Welcome",\n}\nconst budi = Object.create(waiter)\nbudi.greet() // Welcome',
          },
        },
        {
          kind: "quiz",
          title: "Give a field a new value",
          question: "`car` has `basic` as its prototype. What does this print?",
          code: {
            lang: "js",
            src: 'const basic = { color: "red" }\nconst car = Object.create(basic)\n\ncar.color = "blue"\nconsole.log(basic.color)',
          },
          options: ["blue", "undefined", "red"],
          answer: 2,
          why: "Reading a field also looks in the prototype, but writing one like this doesn't change it. `car.color = \"blue\"` gives `car` a field `color` of its own. `basic` isn't touched, so its color is still red. From now on, `car.color` finds its own blue first",
        },
        {
          kind: "read",
          title: "A class puts its methods in a prototype",
          body: "A `class` describes a kind of object, and `new Door()` makes one. The methods of the class, like `press`, go in a prototype. So there's one `press`, however many doors you make, and `this` is the door you call it on.\n\nA line with `=`, like `open = false`, is different. Every new object gets a field of its own from it. That's why `front.press()` opens `front`, and `back.open` stays `false`.\n\n`onRing` is also a line with `=`, so each door has its own. It's an arrow function, and the `this` around it is the new door. So it still works when you give it to `setTimeout`, where nothing is before the dot anymore. A second later, it closes `front`.",
          code: {
            lang: "js",
            src: "class Door {\n  open = false\n  press() {\n    this.open = !this.open\n  }\n  // This arrow keeps its own door\n  onRing = () => this.press()\n}\n\nconst front = new Door()\nconst back = new Door()\nfront.press()\nfront.open // true\nback.open // false\nfront.press === back.press // true\n\n// Closes front a second later\nsetTimeout(front.onRing, 1000)",
          },
        },
        {
          kind: "write",
          title: "Write a class for a shopping cart",
          prompt:
            "Write a class `Cart`. `add` gets a price and puts it in this cart. `total` returns the sum of the prices in this cart, and 0 when it's empty. Every cart has its own prices. But the methods have to be in the prototype, so the last line prints false",
          lang: "js",
          after: `const ana = new Cart()
const budi = new Cart()
ana.add(8)
ana.add(15)
budi.add(20)
console.log(ana.total(), budi.total())
console.log(Object.hasOwn(ana, "add"))`,
          solution: `class Cart {
  prices = []
  add(price) {
    this.prices.push(price)
  }
  total() {
    let sum = 0
    for (const price of this.prices) sum = sum + price
    return sum
  }
}`,
          expected: "23 20\nfalse",
          cases: [
            {
              when: "a cart is still empty",
              after: `const ana = new Cart()
const budi = new Cart()
budi.add(5)
console.log(ana.total(), budi.total())
console.log(Object.hasOwn(ana, "total"))`,
              expected: "0 5\nfalse",
            },
          ],
          hints: [
            "Which part does every cart need for itself, and which parts can all carts share?",
            "The class Door in the reading step has both. A line with an equals sign gives each object its own field, and a method is shared",
            "In class Cart, write prices = []. In add(price), push the price to this.prices. In total(), loop over this.prices and return the sum",
          ],
        },
        {
          kind: "quiz",
          title: "Two carts with one prototype",
          question:
            "Both carts have `cart` as their prototype. Ana adds tea. How many items does Budi have?",
          code: {
            lang: "js",
            src: 'const cart = {\n  items: [],\n  add(item) {\n    this.items.push(item)\n  },\n}\nconst ana = Object.create(cart)\nconst budi = Object.create(cart)\n\nana.add("tea")\nconsole.log(budi.items.length)',
          },
          options: ["1", "0", "It's an error"],
          answer: 0,
          why: "Neither `ana` nor `budi` has its own `items`, so both find the array in the prototype `cart`. `push` changes that one array, so the tea is in both carts. Nothing here gives `ana` a field of her own, because `items` never gets a new value with `=`. In a class, `items = []` gives each cart its own array",
        },
        {
          kind: "essay",
          title: "Review a change to Array.prototype",
          question:
            "A teammate wants every array to have a method `last()`, and adds this to the code of your shop: `Array.prototype.last = function () { return this[this.length - 1] }`. It works. Would you merge it? Explain what can go wrong, and what you'd do instead",
          points: [
            "There's one Array.prototype for the whole page, so it changes every array, also those in libraries and in other people's code",
            "It can clash or show up where nobody expects it: a library or a later JavaScript can add the same name with other behavior, or a for...in loop over an array suddenly also gives last",
            "list.at(-1), which is built in, or a plain function like last(list) does the same without touching anyone else's arrays",
          ],
          sample:
            "I wouldn't merge it. All arrays on the page have the same Array.prototype, so this also changes the arrays inside our libraries. A library, or a later version of JavaScript, can add its own last that works differently. Then one replaces the other, and something breaks in a place that has nothing to do with this line. JavaScript already has list.at(-1) for the last item. If it didn't, I'd write a normal function last(list) and import it in the files that need it.",
        },
      ],
    },
    {
      slug: "generators",
      title: "Generators",
      summary: "Make values one by one, only when they're needed",
      blocks: [
        {
          kind: "read",
          title: "A generator makes a value when you ask",
          body: "In an array, all values are already there. A generator makes them one by one, only when someone asks. You write it with `function*`, and `yield` hands out a value.\n\nAfter a `yield`, the generator pauses. When the next value is asked for, it goes on from that same place. `for...of` asks for a value in every round. When the loop stops asking, the rest of the generator never runs.\n\nIn the code, the loop asks for the first value. The generator prints cooking soup, hands out soup and pauses. The loop prints eating soup, and then `break` ends the loop. Nobody asks for a second value, so cooking rice is never printed.",
          code: {
            lang: "js",
            src: 'function* menu() {\n  console.log("cooking soup")\n  yield "soup"\n  console.log("cooking rice")\n  yield "rice"\n}\n\nfor (const dish of menu()) {\n  console.log(`eating ${dish}`)\n  break\n}\n\n// Prints cooking soup,\n// then eating soup',
          },
        },
        {
          kind: "quiz",
          title: "Call a generator without a loop",
          question: "What does this print?",
          code: {
            lang: "js",
            src: 'function* numbers() {\n  console.log("start")\n  yield 1\n}\n\nconst mine = numbers()\nconsole.log("ready")',
          },
          options: ["start, then ready", "ready, then start", "Only ready"],
          answer: 2,
          why: "Calling `numbers()` doesn't run any of its code yet. You only get an object that you can ask for values. Nobody asks for one here, so start is never printed",
        },
        {
          kind: "write",
          title: "Give out numbers without an end",
          prompt:
            "A machine gives out ticket numbers, and it never runs out. Write the inside of the generator `tickets`. It hands out `start` first, then the number after it, and so on, for as long as someone asks",
          lang: "js",
          before: "function* tickets(start) {",
          after: `}

for (const number of tickets(7)) {
  console.log(number)
  if (number === 9) break
}`,
          solution: `  while (true) {
    yield start
    start = start + 1
  }`,
          expected: "7\n8\n9",
          cases: [
            {
              when: "someone takes five thousand of them",
              after: `}

let last = 0
for (const number of tickets(1)) {
  last = number
  if (number === 5000) break
}
console.log(last)`,
              expected: "5000",
            },
          ],
          hints: [
            "You need a loop that never ends by itself. Why doesn't that freeze the page here?",
            "At every yield, the generator pauses until someone asks for the next value. So while (true), a loop whose condition is always true, is safe here",
            "In while (true), yield start, and then make start 1 higher",
          ],
        },
        {
          kind: "read",
          title: "for...of calls next() in every round",
          body: "When you call a generator, you get an object with a method `next()`. Each call of `next()` runs the code up to the next `yield` and returns an object. In it, `value` is the value, and `done` says if the generator has finished. An object with a `next()` like this is called an iterator.\n\nIn the code, the first two calls give soup and rice. The third call finds no `yield` anymore, so `done` is `true`.\n\nA `for...of` loop does the same for you: it calls `next()` until `done` is `true`. Arrays and strings can give an iterator too, so the same loop works on them. And `[...menu()]` asks for all the values in that way, and puts them in an array.",
          code: {
            lang: "js",
            src: 'function* menu() {\n  yield "soup"\n  yield "rice"\n}\n\nconst dish = menu()\ndish.next()\n// {"value":"soup","done":false}\ndish.next()\n// {"value":"rice","done":false}\ndish.next()\n// {"value":undefined,"done":true}',
          },
        },
        {
          kind: "quiz",
          title: "Use the same generator twice",
          question:
            "`menu` hands out soup and rice, like in the last reading step. What does this print?",
          code: {
            lang: "js",
            src: "const dishes = menu()\nconst first = [...dishes]\nconst second = [...dishes]\n\nconsole.log(first.length, second.length)",
          },
          options: ["2 2", "2 0", "It's an error"],
          answer: 1,
          why: "`dishes` is one generator. The first `[...dishes]` asks for all its values, and then it's done. The second time there's nothing left, so you get an empty array and no error. If you need the values twice, keep the array, or call `menu()` again for a new generator",
        },
        {
          kind: "write",
          title: "Load pages only when they're needed",
          prompt:
            "A shop has many orders, and the server gives them page by page. `loadPage(1)` returns a promise for `{ items, more }`: the names on page 1, and whether there's another page after it. Write the inside of `allOrders`. It hands out all names one by one, and only loads a page when someone needs a name from it. In an `async function*` you can use both `await` and `yield`, and `for await` loops over it",
          lang: "js",
          files: paged("Ana", "Budi", "Citra", "Dodi", "Eka", "Fani", "Gita"),
          before:
            'import { asked, loadPage } from "./shop.js"\n\nasync function* allOrders() {',
          after: `}

for await (const name of allOrders()) {
  console.log(name)
  if (name === "Citra") break
}
console.log(\`\${asked()} pages\`)`,
          solution: `  let page = 1
  let more = true
  while (more) {
    const answer = await loadPage(page)
    for (const name of answer.items) yield name
    more = answer.more
    page = page + 1
  }`,
          expected: "Ana\nBudi\nCitra\n2 pages",
          cases: [
            {
              when: "someone wants all of them, and there are three",
              files: paged("Eka", "Fani", "Gita"),
              after: `}

for await (const name of allOrders()) {
  console.log(name)
}
console.log(\`\${asked()} pages\`)`,
              expected: "Eka\nFani\nGita\n2 pages",
            },
          ],
          hints: [
            "Someone who stops at Citra should never load the third page. So at which moment do you load the next one?",
            "Use a loop that loads one page in every round, and hands out its items one by one. What tells you if there has to be another round?",
            "Start with page 1. In a loop, await loadPage(page), yield every name in its items, and add 1 to page. Stop when more is false",
          ],
        },
      ],
    },
    {
      slug: "debounce",
      title: "Debounce and throttle",
      summary: "Run code less often when calls come quickly after each other",
      blocks: [
        {
          kind: "read",
          title: "A debounce waits for a pause",
          body: "A search box could ask the server for results after every letter. For teapot that's 6 questions, and you only need the last answer. With a debounce, your code waits for a short pause, and then runs once. Every new letter starts the wait again. You may know it from React.\n\nFor that, you have to stop a timer. `setTimeout` gives you a number that belongs to its timer, and `clearTimeout` with that number stops it. With `undefined`, it does nothing.\n\nIn the code, `debounce(ask, 300)` makes the function `search`. It's called three times in a row, but `ask` runs only once: 300 milliseconds after the last call, with the last text.",
          code: {
            lang: "js",
            src: 'const timer = setTimeout(ring, 1000)\nclearTimeout(timer) // it never rings\n// Fine, this does nothing\nclearTimeout(undefined)\n\n// What you\'ll build\nconst search = debounce(ask, 300)\nsearch("t")\nsearch("te")\nsearch("tea")\n// 300 ms later: ask("tea"), once',
          },
        },
        {
          kind: "write",
          title: "Write a debounce",
          prompt:
            "Write the inside of `debounce`. It returns a function that gets a value, and that you can call as often as you like. When there has been no new call for `ms` milliseconds, it calls `run` once, with the last value. Two debounces on the same page don't influence each other",
          lang: "js",
          before: "function debounce(run, ms) {",
          after: `}

const start = Date.now()
const ask = (text) => {
  console.log(\`\${text} at \${Date.now() - start} ms\`)
}

const search = debounce(ask, 300)
search("t")
setTimeout(() => search("te"), 100)
setTimeout(() => search("tea"), 200)
setTimeout(() => search("cake"), 2000)`,
          solution: `  let timer
  return (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => run(value), ms)
  }`,
          expected: "tea at 500 ms\ncake at 2300 ms",
          cases: [
            {
              when: "there are two boxes on the page",
              after: `}

const start = Date.now()
const ask = (text) => {
  console.log(\`\${text} at \${Date.now() - start} ms\`)
}

const name = debounce(ask, 300)
const city = debounce(ask, 500)
name("Ana")
city("Bogor")`,
              expected: "Ana at 300 ms\nBogor at 500 ms",
            },
          ],
          hints: [
            "Every call starts a new wait. What has to happen to the wait that was still going on?",
            "The returned function has to remember its timer between two calls, and every debounce needs a timer of its own. A closure can do that",
            "Make a let timer. Return a function that gets a value. It calls clearTimeout(timer), and then puts a new setTimeout in timer, which calls run(value) after ms",
          ],
        },
        {
          kind: "quiz",
          title: "Make a debounce inside the listener",
          question:
            "Your `debounce` works, but someone uses it like this. `onType` is called after every letter with the text so far. Ana types tea quickly. What does the server get?",
          code: {
            lang: "js",
            src: "function onType(text) {\n  const search = debounce(ask, 300)\n  search(text)\n}",
          },
          options: [
            "One question, for tea",
            "Three questions, 300 ms late",
            "Nothing at all",
          ],
          answer: 1,
          why: "Every call of `onType` makes a new debounce, with its own timer. The second one can't stop the timer of the first, so all three go off, each 300 ms after its letter. Make `search` once, outside of `onType`. In a React component it's the same mistake, because its code runs again at every change",
        },
        {
          kind: "read",
          title: "A throttle runs at most once per period",
          body: "A debounce only runs when there's a pause. Someone who types for ten minutes without one never gets their text saved. Then you need a throttle. It runs at most once in every period, also while the calls keep coming.\n\nIn the code, the first call starts a timer. While that timer runs, other calls only put their value in `latest` and return. When the timer goes off, `run` gets the newest value. `timer` becomes `undefined` again, so the next call can start a new one.\n\nWith 2,000 for `ms`, the text of someone who keeps typing is saved about every two seconds. With a debounce of 2,000, it's only saved when they stop.",
          code: {
            lang: "js",
            src: "const throttle = (run, ms) => {\n  let timer\n  let latest\n  return (value) => {\n    latest = value\n    if (timer) return\n    timer = setTimeout(() => {\n      timer = undefined\n      run(latest)\n    }, ms)\n  }\n}",
          },
        },
        {
          kind: "sort",
          title: "Choose between debounce and throttle",
          question:
            "Which one fits each of these? Choose the last group when the code has to run every time, right away",
          groups: ["Debounce", "Throttle", "Neither"],
          items: [
            {
              text: "Check if a username is still free, while someone is typing it",
              group: 0,
              why: "Half a name isn't worth a question to the server. You only need the answer when they stop typing",
            },
            {
              text: "Show where a taxi is on the map while it's driving",
              group: 1,
              why: "The new positions keep coming for half an hour, and people want to see the taxi move all that time",
            },
            {
              text: "Show each letter in the text box when it's typed",
              group: 2,
              why: "People notice even a short delay here, and showing one letter is hardly any work",
            },
            {
              text: "Draw a heavy chart again when someone has changed the size of the window",
              group: 0,
              why: "The sizes in between are gone a moment later. Only the last size has to be drawn",
            },
            {
              text: "Save a letter that someone writes for ten minutes without stopping",
              group: 1,
              why: "There may be no pause at all, and when the page crashes, everything they wrote is lost",
            },
            {
              text: "Send the payment when someone presses Pay",
              group: 2,
              why: "A payment has to start at once. To prevent a second press, turn the button off",
            },
          ],
          hint: "Ask two questions. Do you only need the last call? And will there be a pause to wait for?",
        },
        {
          kind: "quiz",
          title: "Leave the page during the wait",
          question:
            "An app for notes saves with a debounce of two seconds. Ana types her last sentence and closes the page right away. What would you change?",
          options: [
            "When the page gets hidden, save what's still waiting",
            "Nothing, because the timer still goes off",
            "Make the wait longer, so more text fits in one save",
          ],
          answer: 0,
          why: "When a page is closed, its timers are gone too, so the last sentence is never saved. A longer wait only loses more. So when the page is hidden, save right away what the debounce is still holding. Send that request with `keepalive: true`, because otherwise the browser can stop it when the page closes",
        },
      ],
    },
    {
      slug: "cache",
      title: "Cache an answer",
      summary: "Keep answers so you don't ask twice, and remove them in time",
      blocks: [
        {
          kind: "read",
          title: "A cache keeps answers for later",
          body: "Some answers cost time, like one from a server. When you need the same answer again, it's faster to use the one you already have. A place where you keep answers for that is called a cache.\n\nA `Map` works well as a cache. You may know it from hash tables. It keeps a value for each key: `set` puts one in, `has` checks if the key is there, `get` gives the value and `delete` removes it. In the code, names are the keys and phone numbers the values.\n\nA cache only knows what was true when you saved it. When Ana gets a new number, the cache still gives the old one, and you don't see that. So always decide when an answer has to be removed.",
          code: {
            lang: "js",
            src: 'const cache = new Map()\ncache.set("Ana", "0812")\ncache.has("Ana") // true\ncache.get("Ana") // 0812\ncache.delete("Ana")\ncache.get("Ana") // undefined\ncache.clear() // forgets all',
          },
        },
        {
          kind: "write",
          title: "Do the work once per question",
          prompt:
            "`remember` gets a function `work`, which takes a question and returns an answer. Write its inside. It returns a new function that gives the same answers. But it only calls `work` when a question comes for the first time. After that it uses the answer it kept, also when that answer is 0 or `undefined`",
          lang: "js",
          before: "function remember(work) {",
          after: `}

const square = remember((n) => {
  console.log(\`working on \${n}\`)
  return n * n
})
console.log(square(4))
console.log(square(4))
console.log(square(5))`,
          solution: `  const cache = new Map()
  return (question) => {
    if (!cache.has(question)) {
      cache.set(question, work(question))
    }
    return cache.get(question)
  }`,
          expected: "working on 4\n16\n16\nworking on 5\n25",
          cases: [
            {
              when: "the answer is 0 or nothing",
              after: `}

const stock = remember((name) => {
  console.log(\`counting \${name}\`)
  if (name === "tea") return 0
})
console.log(stock("tea"), stock("tea"))
console.log(stock("cake"), stock("cake"))`,
              expected: "counting tea\n0 0\ncounting cake\nundefined undefined",
            },
            {
              when: "two functions remember",
              after: `}

const double = remember((n) => n * 2)
const triple = remember((n) => n * 3)
console.log(double(2), triple(2))`,
              expected: "4 6",
            },
            {
              when: "an older question comes back after another one",
              after: `}

const square = remember((n) => {
  console.log(\`working on \${n}\`)
  return n * n
})
console.log(square(4), square(5), square(4))`,
              expected: "working on 4\nworking on 5\n16 25 16",
            },
          ],
          hints: [
            "The answers have to be kept between two calls. Where do you put the Map, so that every call sees the same one?",
            "Make it outside the function you return. And check whether the question is in the Map, and not whether the answer is true, because 0 is an answer too",
            "Make a Map. Return a function that gets a question. When the Map doesn't have that question, set it to work(question). After that, return what the Map has for it",
          ],
        },
        {
          kind: "quiz",
          title: "A failed answer in the cache",
          question:
            "`const load = remember(loadOrder)` keeps the promise for every order. The first `load(7)` fails, because the server is down for a second. A minute later the server works again, and someone calls `load(7)`. What do they get?",
          options: [
            "The order, because a failure isn't kept",
            "The same error, because the server isn't asked again",
            "undefined",
          ],
          answer: 1,
          why: "The cache keeps the promise, and a promise that failed stays failed. `remember` finds it for 7 and returns it, without a new question to the server. So remove the promise from the cache when it fails. Keeping promises is still useful: two people who ask at the same moment share one question to the server",
        },
        {
          kind: "write",
          title: "Remove a failed answer from the cache",
          prompt:
            "Write the inside of `load`. It returns a promise for the order with this `id`, and keeps the promises in `cache`. When people ask for the same order, only one question goes to the server, also when they ask at the same moment. When a question fails, the failure isn't kept, so the next call asks the server again",
          lang: "js",
          files: SHAKY,
          before: `import { loadOrder } from "./shop.js"

const cache = new Map()

function load(id) {`,
          after: `}

const both = [load(7), load(7)]
console.log(await Promise.all(both))
try {
  await load(8)
} catch (error) {
  console.log(error.message)
}
console.log(await load(8))`,
          solution: `  if (!cache.has(id)) {
    const answer = loadOrder(id)
    cache.set(id, answer)
    answer.catch(() => cache.delete(id))
  }
  return cache.get(id)`,
          expected:
            'asked for 7\n["order 7","order 7"]\nasked for 8\nServer is down\nasked for 8\norder 8',
          cases: [
            {
              when: "an order is asked for again later",
              after: `}

console.log(await load(7))
console.log(await load(7))
console.log(await load(9))`,
              expected: "asked for 7\norder 7\norder 7\nasked for 9\norder 9",
            },
          ],
          hints: [
            "The second person asks before the first answer has arrived. So which can you keep already, the order or the promise?",
            "Put the promise in the Map right away. Then say what has to happen in the Map when that promise fails",
            "When the Map doesn't have the id, put the promise of loadOrder(id) in it. Give that promise a .catch that deletes the id from the Map. Then return what the Map has",
          ],
        },
        {
          kind: "write",
          title: "Keep a price for one minute",
          prompt:
            "Prices change now and then, so an old one can't stay in the cache forever. Write the inside of `priceOf`. When the price in `cache` is less than 60,000 milliseconds old, it returns that one. At exactly 60,000 it's too old. When there's no price or it's too old, it gets a new one from `loadPrice` and keeps it",
          lang: "js",
          files: PRICES,
          before: `import { loadPrice, wait } from "./shop.js"

const cache = new Map()

async function priceOf(id) {`,
          after: `}

console.log(await priceOf("tea"))
await wait(30000)
console.log(await priceOf("tea"))
await wait(31000)
console.log(await priceOf("tea"))`,
          solution: `  const saved = cache.get(id)
  if (saved && Date.now() - saved.at < 60000) {
    return saved.price
  }
  const price = await loadPrice(id)
  cache.set(id, { price: price, at: Date.now() })
  return price`,
          expected: "asked for tea\n3\n3\nasked for tea\n4",
          cases: [
            {
              when: "someone asks for cake too, and again two minutes later",
              after: `}

console.log(await priceOf("tea"), await priceOf("cake"))
await wait(120000)
console.log(await priceOf("cake"), await priceOf("cake"))`,
              expected:
                "asked for tea\nasked for cake\n3 4\nasked for cake\n6 6",
            },
            {
              when: "the price is exactly one minute old",
              after: `}

console.log(await priceOf("tea"))
await wait(60000)
console.log(await priceOf("tea"))`,
              expected: "asked for tea\n3\nasked for tea\n4",
            },
          ],
          hints: [
            "You can't see from a price how old it is. What else do you have to keep with it?",
            "Keep an object with the price and the time when you got it. Date.now() minus that time is the age of the price",
            "Get the object from cache. When there is one and Date.now() - saved.at < 60000, return its price. Otherwise await loadPrice(id), keep an object with price and at: Date.now(), and return the price",
          ],
        },
        {
          kind: "sort",
          title: "Use the cache or ask again",
          question:
            "You need each of these for the second time today, and the first answer is in your cache. What do you do?",
          groups: ["Use the cache", "Ask again"],
          items: [
            {
              text: "The square root of 5,041",
              group: 0,
              why: "The square root of a number never changes, so the first answer is always right",
            },
            {
              text: "How many cakes are left, at the moment that someone pays for one",
              group: 1,
              why: "Another customer may have bought the last one a second ago. Then you sell a cake you don't have",
            },
            {
              text: "The photo at `/tea.v7.png`, when every new photo gets a new number",
              group: 0,
              why: "This address always has the same photo. A new photo gets another address, so it's a new question",
            },
            {
              text: "The balance on the screen, right after someone has sent money",
              group: 1,
              why: "They just changed the balance themselves. With the old number, it looks like sending the money failed",
            },
            {
              text: "The list of provinces of Indonesia, in a form for an address",
              group: 0,
              why: "This list changes once in many years, and it's no problem when you show a new one a day late",
            },
            {
              text: "The messages of the person who's logged in, on a computer that many people share",
              group: 1,
              why: "Someone else may be logged in now, and they shouldn't see the messages of the person before them",
            },
          ],
          hint: "Ask two things about each one. Can the answer have changed since the first time? And how bad is it when you show the old one?",
        },
      ],
    },
    {
      slug: "memory",
      title: "Memory leaks",
      summary: "Find what keeps old objects in memory",
      blocks: [
        {
          kind: "read",
          title: "Objects stay in memory while something leads to them",
          body: "JavaScript cleans up memory by itself. An object stays as long as the page can still get to it, for example through a variable or an array. When nothing leads to it anymore, it's removed. This is called garbage collection.\n\nAn object you don't need, but that something still leads to, isn't removed. That's a memory leak.\n\nIn the code, `draw` is a listener: the page calls it at every resize. So the page holds `draw`, and `draw` holds `rows`. As long as the listener is there, `rows` stays in memory. `removeEventListener` removes it, but only when you give it that same function.\n\nIn the drawing, the balloon is an object, and every string is a way to get to it. It only floats away when all strings are gone.",
          figure: "balloons",
          code: {
            lang: "js",
            src: '// The page calls draw on every\n// resize. So it holds draw, and\n// draw holds rows\nconst draw = () => paint(rows)\npage.addEventListener("resize", draw)\n\n// Lets go, with the same function\npage.removeEventListener("resize", draw)',
          },
        },
        {
          kind: "quiz",
          title: "Set a variable to null",
          question:
            "Someone sets the variable `photo` to `null`, so that the photo is removed from memory. Does that work here?",
          code: {
            lang: "js",
            src: "let photo = loadPhoto()\nconst recent = [photo]\n\nphoto = null",
          },
          options: [
            "Yes, null deletes the photo",
            "Yes, but it can take a while",
            "No, because recent still leads to the photo",
          ],
          answer: 2,
          why: "`photo = null` only means that this variable doesn't lead to the photo anymore. The array `recent` still has it, so the photo stays. You can't delete an object yourself in JavaScript. It's only removed when nothing leads to it anymore",
        },
        {
          kind: "sort",
          title: "Which objects can be cleaned up",
          question:
            "The page stays open all day. What happens to each of these objects?",
          groups: ["Stays in memory", "Is cleaned up"],
          items: [
            {
              text: "An array made in a function that has finished, and that wasn't returned or kept anywhere",
              group: 1,
              why: "Only a variable of that function led to it, and that variable is gone now",
            },
            {
              text: "The rows of a panel that was closed, while its resize listener wasn't removed",
              group: 0,
              why: "The page still holds the listener, and the listener uses the rows. Closing the panel doesn't change that",
            },
            {
              text: "Two old objects that have each other in a field, and nothing else leads to them",
              group: 1,
              why: "They lead to each other, but the page can't get to either of them. That's what counts",
            },
            {
              text: "Answers in a cache of the page that never deletes anything",
              group: 0,
              why: "The page can get to the cache, and the cache leads to every answer that was ever put in",
            },
            {
              text: "An object used by `setInterval`, a timer that repeats, and that nobody has stopped",
              group: 0,
              why: "The browser will call that function again, so it needs the function and everything it uses",
            },
            {
              text: "An object used by a `setTimeout` of one second, an hour ago",
              group: 1,
              why: "That timer ran once and is finished. The browser doesn't need its function anymore",
            },
          ],
          hint: "Start at the page, and look for a way to the object: through variables, arrays, listeners and timers. Is there still one?",
        },
        {
          kind: "write",
          title: "Remove a listener when a panel closes",
          prompt:
            "Every panel has to be drawn again at a `resize`. Write the inside of `openPanel`. It adds a listener to `page` that calls `draw(name)` at every resize. It returns a function that closes this panel. After that call, the page has no listener of this panel anymore, and other open panels still work",
          lang: "js",
          files: PAGE,
          before: `import { page } from "./page.js"

const draw = (name) => console.log(\`draw \${name}\`)

function openPanel(name) {`,
          after: `}

const close = openPanel("cart")
page.happen("resize")
close()
page.happen("resize")
console.log(\`\${page.count()} listeners\`)`,
          solution: `  const onResize = () => draw(name)
  page.addEventListener("resize", onResize)
  return () => page.removeEventListener("resize", onResize)`,
          expected: "draw cart\n0 listeners",
          cases: [
            {
              when: "two panels are open and one closes",
              after: `}

const closeCart = openPanel("cart")
const closeMenu = openPanel("menu")
closeCart()
page.happen("resize")
console.log(\`\${page.count()} listeners\`)
closeMenu()
console.log(\`\${page.count()} listeners\`)`,
              expected: "draw menu\n1 listeners\n0 listeners",
            },
          ],
          hints: [
            "To remove a listener, you have to give the same function that you added. Two arrow functions with the same code are still two different functions",
            "So keep the function in a variable first. Use that variable to add it, and again in the function you return",
            'Put () => draw(name) in a const, and add it for "resize". Return a function that calls page.removeEventListener with "resize" and that same const',
          ],
        },
        {
          kind: "quiz",
          title: "Keep data about pictures that come and go",
          question:
            "A gallery keeps the size of every picture on the page in a `Map`, with the picture as the key. All day, pictures are added and removed, and the memory only grows. What would you choose?",
          options: [
            "Nothing, because removed pictures are cleaned up anyway",
            "A WeakMap, where being a key doesn't keep an object in memory",
            "A plain object, because it takes less memory than a Map",
          ],
          answer: 1,
          why: "A `Map` leads to all its keys, so it keeps every picture that was ever on the page. A `WeakMap` doesn't count as a way to its keys. When a picture leaves the page and nothing else leads to it, it's cleaned up, together with its size. The downside is that you can't count or list what's in a `WeakMap`",
        },
        {
          kind: "essay",
          title: "Explain why a dashboard gets slower",
          question:
            "A dashboard is fast in the morning. In the evening it uses 2 GB of memory, and every resize of the window takes a second. People open and close its panels all day. A teammate says it can't be a memory leak, because JavaScript has garbage collection. What do you tell them, and where would you look first?",
          points: [
            "Garbage collection only removes what nothing can reach anymore, so something that's still held stays, even when nobody needs it",
            "Look for what each opened panel adds and closing doesn't remove, like a listener, a timer or an entry in a list or cache, and remove it on close",
          ],
          sample:
            "Garbage collection only removes objects that the page can't get to anymore. If something still leads to the old panels, they stay in memory, even though nobody needs them. So I'd look for what opening a panel adds, and closing it doesn't remove. The resize gets slower during the day, so I'd check the resize listeners first. If every closed panel leaves one behind, they all still run and draw. I'd remove the listener when the panel closes, and then check timers and caches in the same way. In the browser's DevTools you can take a heap snapshot before and after opening and closing a panel, and compare what's still there.",
        },
      ],
    },
    {
      slug: "cancel",
      title: "Stop work you don't need anymore",
      summary: "Keep an old answer from replacing a newer one",
      blocks: [
        {
          kind: "read",
          title: "A slow answer can replace a newer one",
          body: "Ana types te and then tea, and her page asks the server for both. Answers don't always come back in the order you asked. When the one for te is slower, it comes last and replaces the right results. This is called a race condition.\n\nWith an `AbortController` you can stop the old question. You give its `signal` to the work. When you call `abort()`, work with that signal stops, and its promise fails with an `AbortError`.\n\nIn the code, `fetch` asks a server and gets the signal. `{ signal }` is short for `{ signal: signal }`. `controller.abort()` stops it, so `.catch` prints AbortError.\n\nIn the drawing, each courier is a question on its way to the server.",
          figure: "late-answer",
          code: {
            lang: "js",
            src: 'const controller = new AbortController()\nconst { signal } = controller\n\nfetch("/search?q=te", { signal })\n  .catch((error) => {\n    console.log(error.name) // AbortError\n  })\n\ncontroller.abort()',
          },
        },
        {
          kind: "quiz",
          title: "Open two orders quickly",
          question:
            "`textContent` is the text in a part of the page. Order 7 takes 900 ms to load, and order 8 takes 200 ms. Ana opens 7, sees that it's the wrong one, and opens 8 right away. What does the page show in the end?",
          code: {
            lang: "js",
            src: "async function open(id) {\n  title.textContent = `Order ${id}`\n  const order = await loadOrder(id)\n  body.textContent = order.name\n}",
          },
          options: [
            "Order 8, with the name from order 8",
            "Order 7, with the name from order 7",
            "Order 8, with the name from order 7",
          ],
          answer: 2,
          why: "The title is written before the `await`, so it changes right away, and 8 is the last one. The name is written when the answer arrives. The one for 8 comes after 200 ms, and the one for 7 later, so it replaces the right name. With a fast connection this rarely happens, so you can easily miss it when you test",
        },
        {
          kind: "write",
          title: "Ignore an answer that's too old",
          prompt:
            "`onType` is called with the text at every key. Write its inside. It prints what `find` gives for `text`. But when someone has typed something else before the answer comes, it prints nothing. You don't stop the old search here, you only ignore its answer. You can use the variable `latest` for this",
          lang: "js",
          files: SEARCH,
          before: `import { find } from "./shop.js"

let latest = ""

async function onType(text) {`,
          after: `}

onType("te")
setTimeout(() => onType("tea"), 100)`,
          solution: `  latest = text
  const results = await find(text)
  if (text === latest) console.log(results)`,
          expected: "results for tea",
          cases: [
            {
              when: "someone types tea and takes a letter away",
              after: `}

onType("tea")
setTimeout(() => onType("te"), 100)`,
              expected: "results for te",
            },
            {
              when: "there's enough time in between",
              after: `}

onType("te")
setTimeout(() => onType("tea"), 5000)`,
              expected: "results for te\nresults for tea",
            },
          ],
          hints: [
            "When an answer comes, how can this call know if someone has typed something else since then?",
            "All calls share latest, and every call has its own text. Write to one of the two before the wait, and compare them after it",
            "Put text in latest. Await find(text). Only print the results when text === latest",
          ],
        },
        {
          kind: "write",
          title: "Stop the search before this one",
          prompt:
            "This time you also stop the old search. Write the inside of `onType`. It stops the search that's still running. Then it calls `find` with the text and a `signal` of its own, and prints the results. When this search is stopped later, print nothing. For any other error, print `Sorry`",
          lang: "js",
          files: SEARCH,
          before: `import { find } from "./shop.js"

let controller = new AbortController()

async function onType(text) {`,
          after: `}

onType("te")
setTimeout(() => onType("tea"), 100)`,
          solution: `  controller.abort()
  controller = new AbortController()
  try {
    console.log(await find(text, controller.signal))
  } catch (error) {
    if (error.name !== "AbortError") console.log("Sorry")
  }`,
          expected: "stopped te\nresults for tea",
          cases: [
            {
              when: "the server is too busy for milk",
              after: '}\n\nonType("milk")',
              expected: "Sorry",
            },
            {
              when: "nothing is going on anymore",
              after: `}

onType("tea")
setTimeout(() => onType("te"), 1000)`,
              expected: "results for tea\nresults for te",
            },
          ],
          hints: [
            "Once you've called abort() on a controller, its signal stays stopped. So what does every new search need?",
            "Abort the old controller, put a new one in the variable controller, and give its signal to find. When a search is stopped, its promise fails, so the await throws an error",
            'Call controller.abort(), and then put a new AbortController() in controller. In a try, print await find(text, controller.signal). In the catch, print Sorry when error.name !== "AbortError"',
          ],
        },
        {
          kind: "quiz",
          title: "Abort a request to place an order",
          question:
            "Ana places an order, and presses Cancel right after that. The page calls `abort()` for that request. Is the order placed?",
          options: [
            "Maybe, because the server could already have it",
            "No, because abort takes the order back",
            "Yes, because you can't stop a request",
          ],
          answer: 0,
          why: "`abort()` makes the page stop waiting for the answer. If the request has already reached the server, the server can still place the order. For a search that's no problem, but here Ana could pay for something she canceled. To take an order back, the page has to ask the server to cancel it",
        },
        {
          kind: "quiz",
          title: "One signal for two listeners",
          question:
            "`addEventListener` can get a `signal` too. In this code, someone closes the panel, and after that the size of the window changes. What happens?",
          code: {
            lang: "js",
            src: 'const panel = new AbortController()\nconst { signal } = panel\n\npage.addEventListener("resize", draw, {\n  signal,\n})\npage.addEventListener("keydown", type, {\n  signal,\n})\n\n// On close\npanel.abort()',
          },
          options: [
            "draw runs, because abort only stops requests",
            "Nothing, both listeners are gone",
            "It's an error, because the panel is closed",
          ],
          answer: 1,
          why: "`abort()` removes every listener that got this signal, so `draw` isn't called anymore. You don't have to keep the functions to remove them one by one, so you can't forget one either. That makes it a good way to prevent a memory leak when something closes",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The search box",
      summary:
        "Fix a search that freezes the page, leaks memory and shows old results",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Ana's shop has a search that doesn't work well",
          body: "Ana's shop has 200,000 products and one search box, and customers complain about it. The page freezes while they type. When a tab stays open all day, it gets slower and slower. Some customers see results for a word they typed earlier, and others see an old price. The person who built the search doesn't work there anymore.\n\nIn this checkpoint you build the search again, in four parts. You search without freezing the page, open and close the box without leaving anything behind, keep answers in a cache, and stop old searches. At the end, you write a short note for the next developer about what was wrong.",
        },
        {
          kind: "write",
          title: "Search without freezing the page",
          prompt:
            "Write the inside of the generator `search`. It goes through `names` two at a time. For every two names, it hands out an array with the ones that have `text` in them, and that array can be empty. After that, a waiting key press gets its turn before the search goes on. `name.includes(text)` checks if a name has the text in it. A real page would take thousands of names at a time, because each turn costs about 4 ms",
          lang: "js",
          before: `const names = ["tea", "cake", "iced tea", "milk", "teapot"]

async function* search(text) {`,
          after: `}

setTimeout(() => console.log("key press"), 0)
for await (const found of search("tea")) {
  console.log(found)
}`,
          solution: `  for (let i = 0; i < names.length; i = i + 2) {
    const piece = names.slice(i, i + 2)
    yield piece.filter((name) => name.includes(text))
    await new Promise((resolve) => setTimeout(resolve, 0))
  }`,
          expected: '["tea"]\nkey press\n["iced tea"]\n["teapot"]',
          cases: [
            {
              when: "there are four names and someone looks for cake",
              before: `const names = ["cake", "tea", "milk", "cupcake"]

async function* search(text) {`,
              after: `}

setTimeout(() => console.log("key press"), 0)
for await (const found of search("cake")) {
  console.log(found)
}`,
              expected: '["cake"]\nkey press\n["cupcake"]',
            },
          ],
          hints: [
            "A key press is a task. It only gets a turn when the running code is done and there are no microtasks left",
            "So an await of something that's ready already isn't enough. What do you have to wait for? To count, you can use the counting loop from JavaScript Basic: for (let i = 0; i < 10; i = i + 1). It starts i at 0, goes on while i is under 10, and adds 1 after every round. Here you need bigger steps",
            "Let i go from 0 in steps of 2, for as long as it's under names.length. Yield the names from names.slice(i, i + 2) that match. Then await a new Promise that a setTimeout of 0 resolves",
          ],
        },
        {
          kind: "write",
          title: "Open and close the search box",
          prompt:
            "Finish the class `SearchBox`. The page calls its listeners for `\"key\"` with every key that's pressed. After `open`, every key has to go to `type` of this box. After `close`, the page has no listener of this box anymore, and new keys don't change its text. A closed box can be opened again",
          lang: "js",
          files: PAGE,
          before: `import { page } from "./page.js"

class SearchBox {
  text = ""
  type(key) {
    this.text = this.text + key
  }`,
          after: `}

const box = new SearchBox()
box.open()
page.happen("key", "t")
page.happen("key", "e")
box.close()
page.happen("key", "x")
console.log(box.text, page.count())`,
          solution: `  onKey = (key) => this.type(key)
  open() {
    page.addEventListener("key", this.onKey)
  }
  close() {
    page.removeEventListener("key", this.onKey)
  }`,
          expected: "te 0",
          cases: [
            {
              when: "there are two boxes, and one opens again",
              after: `}

const top = new SearchBox()
const side = new SearchBox()
top.open()
side.open()
page.happen("key", "a")
top.close()
page.happen("key", "b")
top.open()
page.happen("key", "c")
top.close()
side.close()
console.log(top.text, side.text, page.count())`,
              expected: "ac abc 0",
            },
          ],
          hints: [
            "The page calls your function itself, so this isn't the box in there. And it can only remove the same function that you added",
            "Every time you write an arrow function or call bind, you get a new function. So make it once for each box, and keep it in a field",
            'In the class, write onKey = (key) => this.type(key). In open, add this.onKey for "key". In close, remove this.onKey for "key"',
          ],
        },
        {
          kind: "write",
          title: "Keep the answers in a cache",
          prompt:
            "`find` returns a promise for the results of a text. Write two functions that use the cache in `cache`. `ask` returns the same promise as `find` would, but asks only once for each text, also when the first answer hasn't arrived yet. When a question fails, the next `ask` for that text asks again. `priceChanged` makes sure that after it, nobody gets an old price from the cache",
          lang: "js",
          files: COUNTED,
          before: `import { find } from "./shop.js"

const cache = new Map()`,
          after: `const both = [ask("tea"), ask("tea")]
console.log(await Promise.all(both))
priceChanged()
console.log(await ask("tea"))`,
          solution: `function ask(text) {
  if (!cache.has(text)) {
    const answer = find(text)
    cache.set(text, answer)
    answer.catch(() => cache.delete(text))
  }
  return cache.get(text)
}

function priceChanged() {
  cache.clear()
}`,
          expected: 'asked tea\n["tea: 8","tea: 8"]\nasked tea\ntea: 9',
          cases: [
            {
              when: "people look for two things",
              after: `console.log(await ask("tea"), await ask("cake"))
console.log(await ask("cake"), await ask("tea"))
priceChanged()
console.log(await ask("cake"))`,
              expected:
                "asked tea\nasked cake\ntea: 8 cake: 9\ncake: 9 tea: 8\nasked cake\ncake: 10",
            },
            {
              when: "the shop is down the first time someone wants milk",
              after: `try {
  await ask("milk")
} catch (error) {
  console.log(error.message)
}
console.log(await ask("milk"))
priceChanged()`,
              expected: "asked milk\nShop is down\nasked milk\nmilk: 9",
            },
          ],
          hints: [
            "The second question can come before the first answer. So what can you already keep at that moment?",
            "Keep the promise itself, and not the results. What has to be removed when one question fails, and what when the prices change?",
            "In ask, when cache doesn't have the text, put the promise of find(text) in it, and give that promise a .catch that deletes the text from cache. Then return what cache has. priceChanged clears cache",
          ],
        },
        {
          kind: "write",
          title: "Search while someone types",
          prompt:
            "Write `onType`, which is called with the text at every key. It stops the search that's still running right away. After a pause of 300 ms it calls `find(text, signal)` and prints the results. When a search was stopped, print nothing. For any other error, print `Sorry`. `debounce` works like the one you wrote before",
          lang: "js",
          files: [DEBOUNCE, ...LOUD_SEARCH],
          before: `import { debounce } from "./tools.js"
import { find } from "./shop.js"

let controller = new AbortController()`,
          after: `onType("t")
setTimeout(() => onType("te"), 100)
setTimeout(() => onType("tea"), 1200)`,
          solution: `const search = debounce(async (text) => {
  controller = new AbortController()
  try {
    console.log(await find(text, controller.signal))
  } catch (error) {
    if (error.name !== "AbortError") console.log("Sorry")
  }
}, 300)

function onType(text) {
  controller.abort()
  search(text)
}`,
          expected: "asked te\nstopped te\nasked tea\nresults for tea",
          cases: [
            {
              when: "the shop is too busy for milk, and cake comes later",
              after: `onType("milk")
setTimeout(() => onType("cake"), 2000)`,
              expected: "asked milk\nSorry\nasked cake\nresults for cake",
            },
          ],
          hints: [
            "Some of this happens at every key, and some of it only after a pause. So you need two functions",
            "If you only stop the old search after the pause, its answer can still come in those 300 ms. So call abort outside the debounce, and make the new controller inside it",
            'Make search with debounce(async (text) => ..., 300). In it, put a new AbortController() in controller, and in a try print await find(text, controller.signal). In the catch, print Sorry when error.name !== "AbortError". onType calls controller.abort() and then search(text)',
          ],
        },
        {
          kind: "essay",
          title: "Write a note for the next developer",
          question:
            "Write a short note for the next developer about the old search box. The page froze while people typed, it got slower during the day, and it sometimes showed results for an earlier word. What was the cause of each problem, and what fixes it?",
          points: [
            "It hung because one loop went over the whole list in one go, for every letter. Cutting the work in pieces lets key presses in between, and a debounce makes it run less often",
            "It got slower all day because something was kept that nobody needed, like listeners of closed boxes or a cache that only grows, so remove or clear it",
            "It showed old results because a slower, earlier answer landed after the newer one, so stop the old search or ignore its answer",
          ],
          sample:
            "The page froze because one loop went through all 200,000 names, and nothing else could run in that time. That happened again for every letter. Now the search waits for a pause, and then works in small pieces with a timer in between, so key presses get their turn. The page got slower during the day because every box that opened added a listener, and closing the box didn't remove it. So the old boxes kept running. Now close removes the listener. The old results came from answers that arrived in another order: the one for te could come after the one for tea. Now every key stops the search before it.",
        },
      ],
    },
  ],
})
