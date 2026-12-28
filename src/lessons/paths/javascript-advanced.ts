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
  goal: "explain why code is slow, leaks memory or runs in a strange order, and fix it",
  needs: "JavaScript Intermediate",
  lessons: [
    {
      slug: "one-at-a-time",
      title: "One thing at a time",
      summary: "Why a click waits and a page freezes",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A stall with one cook",
          body: "Your page is a food stall with one cook. He finishes the order in his hands before he looks at the next, whatever happens outside. A click, a timer that went off, an answer from a server: each gets in line, and each is called a task. `setTimeout(fn, 0)` doesn't run `fn` now. It puts it in that line.",
          figure: "one-cook",
        },
        {
          kind: "quiz",
          title: "Zero milliseconds",
          question: "What does this print, from first to last?",
          code: {
            lang: "js",
            src: 'setTimeout(() => console.log("timer"), 0)\nfor (const n of [1, 2]) {\n  console.log(n)\n}\nconsole.log("end")',
          },
          options: ["timer 1 2 end", "1 timer 2 end", "1 2 end timer"],
          answer: 2,
          why: "Zero means: get in line right away. The code that's running still goes first, all the way to its last line",
        },
        {
          kind: "quiz",
          title: "A late timer",
          question:
            "`while` repeats as long as its check is true, so this loop keeps going for two seconds. When does it print hi?",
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
          why: "The clock does go on, so after 0.1 seconds the timer gets in line. But the loop is still in the cook's hands. Drawing the page waits for the same moment. The number says how long a timer waits at least, never exactly",
        },
        {
          kind: "sort",
          title: "Frozen or only waiting",
          question:
            "Each of these takes ten seconds. Can someone still press a button meanwhile?",
          groups: ["Buttons work", "Page is frozen"],
          items: [
            {
              text: "`await fetch(url)`, and the server needs ten seconds to answer",
              group: 0,
              why: "No code runs here while the server is busy. The cook has his hands free",
            },
            {
              text: "A loop that adds up 5 billion numbers",
              group: 1,
              why: "It's one order that never leaves his hands until the last number",
            },
            {
              text: "The same loop, inside an `async` function",
              group: 1,
              why: "`async` lets a function wait. It doesn't move work to anyone else, so the loop runs as before. A Web Worker would move it",
            },
            {
              text: "`setTimeout(save, 10000)`",
              group: 0,
              why: "The browser keeps an eye on the clock. Until it goes off there's nothing to do",
            },
            {
              text: "Sorting a huge list right after an `await` that took no time",
              group: 1,
              why: "The wait is over, and what comes after it is work again, in one go",
            },
            {
              text: "Drawing a huge list, 100 rows per timer, each timer starting the next",
              group: 0,
              why: "Between two timers the line moves, so a press gets its turn after 100 rows",
            },
          ],
          hint: "Ask about each one: is code running all that time, or is everyone only waiting?",
        },
        {
          kind: "write",
          title: "Make room for a click",
          prompt:
            "Drawing 200,000 rows in one go freezes the page. Write the inside of `drawFrom`. It draws two rows, the one at `start` and the one after it, and gets back in line for the rest. `rows.slice(2, 4)` gives rows 2 and 3. The timer on top is someone who presses a button",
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
            "Two jobs: draw a small piece now, and leave the rest for a later turn",
            "A timer of 0 puts something at the end of the line. What should it call, and with which start? And when is there no rest?",
            "Loop over rows.slice(start, start + 2) and draw each. If start + 2 is less than rows.length, set a timer of 0 that calls drawFrom(start + 2)",
          ],
        },
      ],
    },
    {
      slug: "microtasks",
      title: "Ready promises go before timers",
      summary: "What comes after an await has a faster line",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Notes on his own board",
          body: "The cook also has a board with notes. Once a promise is ready, what waited for it goes there: the `.then`, or the code after the `await`. That's a microtask. When an order is done, he first does every note, also the ones he adds meanwhile. Only then does he look at the line. So a ready promise still waits, but never behind a timer.",
          figure: "notes",
          code: {
            lang: "js",
            src: '// A promise that\'s ready already\nconst ready = Promise.resolve()\n\nsetTimeout(() => console.log("timer"), 0)\nready.then(() => console.log("promise"))\nconsole.log("now")\n\n// Prints now, promise, timer',
          },
        },
        {
          kind: "quiz",
          title: "Up to the first await",
          question: "What does this print, from first to last?",
          code: {
            lang: "js",
            src: "async function load() {\n  console.log(1)\n  await null\n  console.log(2)\n}\n\nsetTimeout(() => console.log(3), 0)\nload()\nconsole.log(4)",
          },
          options: ["4 1 2 3", "1 4 2 3", "1 2 4 3", "1 4 3 2"],
          answer: 1,
          why: "An async function starts right away, like any other. Only at the await does the rest become a note. Even when there's nothing to wait for, the running code finishes first",
        },
        {
          kind: "quiz",
          title: "Notes that make notes",
          question: "And this one? Follow the board and the line on paper",
          code: {
            lang: "js",
            src: 'setTimeout(() => console.log("a"), 0)\n\nPromise.resolve()\n  .then(() => {\n    console.log("b")\n    setTimeout(() => console.log("c"), 0)\n  })\n  .then(() => console.log("d"))\n\nconsole.log("e")',
          },
          options: ["e a b d c", "e b c d a", "a e b d c", "e b d a c"],
          answer: 3,
          why: "First the running code: e. Then the board until it's empty: b, and the note b leaves behind, d. Then the line: a was there first, c got in line later",
        },
        {
          kind: "write",
          title: "Three changes and one save",
          prompt:
            "`add` calls `changed` for every item, and three items used to send three saves. Write the inside of `changed`. It saves once, when the running code is done and before the next task. A change after that saves again",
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
            "The first change plans a save. What do the second and third have to know?",
            "A timer would come too late, after the next task. Which line is faster? And after saving, a new change has to be able to plan again",
            "Return if planned is true. Set it to true, then give Promise.resolve().then a function that sets it back to false and calls save()",
          ],
        },
        {
          kind: "quiz",
          title: "Waiting for a click",
          question:
            "This waits for a click that sets `ready` to true. What happens?",
          code: {
            lang: "js",
            src: "let ready = false\n\nasync function untilReady() {\n  while (!ready) {\n    await null\n  }\n}\n\nuntilReady()",
          },
          options: [
            "It works, every await lets a click in",
            "It works, but it's slow",
            "The page freezes and the click never gets in",
          ],
          answer: 2,
          why: "Every await null is a new note, and the cook does all notes before he looks at the line. Clicks are in the line. Wait on a timer instead, or better, on the click itself",
        },
      ],
    },
    {
      slug: "new-promise",
      title: "Make your own promise",
      summary: "Turn a callback or a timer into something you can await",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "Now you're the kitchen",
          body: "So far someone else gave you tickets. With `new Promise` you hand them out. The function you give it runs right away and gets two buttons: `resolve` calls the number and hands over the food, `reject` says there won't be any. Only the first press counts. When nobody presses, whoever holds the ticket waits forever.",
          code: {
            lang: "js",
            src: 'const wait = (ms) =>\n  new Promise((resolve) => {\n    setTimeout(resolve, ms)\n  })\n\nawait wait(1000)\n\nconst flip = () =>\n  new Promise((resolve, reject) => {\n    const coin = Math.random()\n    if (coin < 0.5) resolve("heads")\n    else reject(new Error("tails"))\n  })',
          },
        },
        {
          kind: "quiz",
          title: "When does it start",
          question: "What does this print, from first to last?",
          code: {
            lang: "js",
            src: "const ticket = new Promise((resolve) => {\n  console.log(1)\n  resolve()\n  console.log(2)\n})\nticket.then(() => console.log(3))\nconsole.log(4)",
          },
          options: ["4 1 2 3", "1 3 2 4", "1 2 4 3"],
          answer: 2,
          why: "The function runs on the spot, before anyone awaits it. resolve isn't return, so 2 still prints. And what's in .then is a note, so 4 goes first",
        },
        {
          kind: "write",
          title: "An old scanner",
          prompt:
            "This scanner is from before promises. It calls `done` with an error, or with `null` and the code. Write `scanCode`. It takes a shelf and gives back a promise for the code, that fails when the scanner does",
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
            "The scanner wants a function, and you want a promise. So who presses the two buttons?",
            "Call scan inside new Promise, and give it a function with two things coming in: the error first, then the code",
            "Give back a new Promise with resolve and reject. In it, call scan(shelf, ...). When there's an error, reject it, else resolve the code",
          ],
        },
        {
          kind: "quiz",
          title: "A promise around a promise",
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
          why: "The error stops the inner function, so nobody presses resolve or reject. loadOrder already gives a promise, so no new one is needed. Make nameOf an async function and return order.name",
        },
        {
          kind: "write",
          title: "Give up in time",
          prompt:
            "Some servers never answer. Write `withLimit`. It takes a promise and a number of milliseconds, and gives back a promise with the same answer or the same error. When that takes too long it fails with Too slow. The slow work itself goes on, you only stop waiting for it",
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
            "Two things race: the promise you got and a timer. Remember which press counts",
            "One new Promise, with a timer in it that presses reject. And the promise you got has to press a button too, whatever its end is",
            'In new Promise, set a timer that calls reject with new Error("Too slow") after ms. Then promise.then(resolve).catch(reject)',
          ],
        },
      ],
    },
    {
      slug: "this",
      title: "What this points at",
      summary: "It depends on the call and not on where you wrote it",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "A line in a play",
          body: "A play has the line \"I'm the king\". Who's I? Whoever says it, not whoever wrote it. `this` works the same way: in `ana.hi()` it's what's in front of the dot. Take the function off its object and call it alone, and nobody is speaking: `this` is `undefined`. An arrow function has no `this` of its own. It uses the one around it.",
          figure: "play",
          code: {
            lang: "js",
            src: "const ana = {\n  name: \"Ana\",\n  hi() {\n    return `I'm ${this.name}`\n  },\n}\n\nana.hi() // I'm Ana\n\nconst hi = ana.hi\nhi() // an error in a module\n\n// bind makes a copy where\n// this is always ana\nconst always = ana.hi.bind(ana)\nalways() // I'm Ana",
          },
        },
        {
          kind: "quiz",
          title: "The same line for Budi",
          question: "What does this print?",
          code: {
            lang: "js",
            src: 'const ana = {\n  name: "Ana",\n  hi() {\n    return `I\'m ${this.name}`\n  },\n}\nconst budi = { name: "Budi", hi: ana.hi }\n\nconsole.log(budi.hi())',
          },
          options: ["I'm Budi", "I'm Ana", "It's an error"],
          answer: 0,
          why: "There's one function, and it doesn't remember whose it was. Budi is in front of the dot, so he's the one speaking",
        },
        {
          kind: "sort",
          title: "Off its object",
          question:
            "`onScan` calls the function it gets with every item. Does the tea end up in the cart?",
          code: {
            lang: "js",
            src: "const cart = {\n  items: [],\n  add(item) {\n    this.items.push(item)\n  },\n}",
          },
          groups: ["In the cart", "Error"],
          items: [
            {
              text: '`cart.add("tea")`',
              group: 0,
              why: "The object stands in front of the dot at the moment of the call",
            },
            {
              text: "`onScan(cart.add)`",
              group: 1,
              why: "Only the function goes in. onScan calls it alone, without anything in front of it",
            },
            {
              text: "`onScan((item) => cart.add(item))`",
              group: 0,
              why: "onScan calls the arrow, and the arrow makes a call with the dot in it",
            },
            {
              text: '`const { add } = cart` and then `add("tea")`',
              group: 1,
              why: "Taking it out by name leaves the object behind, so nobody is speaking",
            },
            {
              text: "`onScan(cart.add.bind(cart))`",
              group: 0,
              why: "bind makes a function that always has the same speaker, whoever calls it",
            },
            {
              text: '`const shop = { cart }` and then `shop.cart.add("tea")`',
              group: 0,
              why: "Only what's right before the last dot counts, and that's the object with the items",
            },
          ],
          hint: "Find the moment the function is really called. Is there a dot in front of it, and what's before that dot?",
        },
        {
          kind: "write",
          title: "Lost inside its own method",
          prompt:
            "`withFee` should give back all prices of the shop it's called on, each with the fee on top. Write its inside. It also has to work for a kiosk that borrows the method",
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
            "Whose prices, and whose fee? The answer has to change with who's calling",
            "You need this twice: once for the list and once inside the function you give map. Which kind of function keeps the this around it?",
            "Return this.prices.map with an arrow function that takes price and gives back price + this.fee",
          ],
        },
        {
          kind: "quiz",
          title: "Arrows everywhere",
          question:
            "A teammate read that arrows fix `this` and made every method an arrow. What does this do in a module?",
          code: {
            lang: "js",
            src: "// At the top of a module,\n// this is undefined\nconst cart = {\n  total: 40,\n  show: () => {\n    console.log(this.total)\n  },\n}\n\ncart.show()",
          },
          options: ["It prints 40", "It's an error", "It prints 0"],
          answer: 1,
          why: "An arrow uses the this around it. Around cart there's only the module. The braces of an object don't make a new this. So: a method for the object, an arrow for what you write inside it",
        },
      ],
    },
    {
      slug: "prototypes",
      title: "Where methods come from",
      summary: "What an object doesn't have it asks one step up",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "Ask one step up",
          body: "You never wrote `map`, yet every array has it. When an object doesn't have something, it asks one step up, at its prototype, and that one asks its own. A new waiter does the same: what he doesn't know, he asks the head waiter. So there's one `map` for all arrays, and it's on `Array.prototype`.",
          code: {
            lang: "js",
            src: 'const list = [1, 2]\nObject.hasOwn(list, "map") // false\nlist.map === Array.prototype.map // true\n\n// Your own, one step up\nconst waiter = {\n  greet: () => "Welcome",\n}\nconst budi = Object.create(waiter)\nbudi.greet() // Welcome',
          },
        },
        {
          kind: "quiz",
          title: "A blue car",
          question: "`car` has `basic` one step up. What does this print?",
          code: {
            lang: "js",
            src: 'const basic = { color: "red" }\nconst car = Object.create(basic)\n\ncar.color = "blue"\nconsole.log(basic.color)',
          },
          options: ["blue", "undefined", "red"],
          answer: 2,
          why: "Reading goes up, but writing a value like this doesn't. The = gave car a color of its own, and from now on that one is found first",
        },
        {
          kind: "read",
          title: "What class writes for you",
          body: "`class` sets up the same thing. Its methods go one step up, so there's one `press`, however many doors you make. A line with `=` is different: every new object gets its own. `new` makes an object, puts the class's prototype one step up, and fills in those lines with `this` as the new object.",
          code: {
            lang: "js",
            src: "class Door {\n  open = false\n  press() {\n    this.open = !this.open\n  }\n  // This arrow keeps its own door\n  onRing = () => this.press()\n}\n\nconst front = new Door()\nconst back = new Door()\nfront.press()\nfront.open // true\nback.open // false\nfront.press === back.press // true\n\n// Closes front a second later\nsetTimeout(front.onRing, 1000)",
          },
        },
        {
          kind: "write",
          title: "A cart for everyone",
          prompt:
            "Write a class `Cart`. `add` puts a price in this cart, and `total` gives back the sum. Everyone has their own prices, but the methods exist only once, so the last line prints false",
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
            "What does every cart need for itself, and what can they share?",
            "The door in the reading step has both: a line with = for its own things, and a method under it",
            "In class Cart, write prices = []. add(price) pushes to this.prices. total() loops over this.prices and returns the sum",
          ],
        },
        {
          kind: "quiz",
          title: "Two carts",
          question: "Ana adds tea. How many items does Budi have?",
          code: {
            lang: "js",
            src: 'const cart = {\n  items: [],\n  add(item) {\n    this.items.push(item)\n  },\n}\nconst ana = Object.create(cart)\nconst budi = Object.create(cart)\n\nana.add("tea")\nconsole.log(budi.items.length)',
          },
          options: ["1", "0", "It's an error"],
          answer: 0,
          why: "Neither has items, so both find the same list one step up, and push changes that one list. Nothing was written with =. A thing that changes has to be on the object itself, like prices = [] in a class",
        },
        {
          kind: "essay",
          title: "A method for every array",
          question:
            "A teammate adds this to your shop's code, so every list gets a `last()`: `Array.prototype.last = function () { return this[this.length - 1] }`. It works, and it's handy. Would you merge it? Say what can go wrong, and what you'd do instead",
          points: [
            "There's one Array.prototype for the whole page, so it changes every array, also those in libraries and in other people's code",
            "It can clash or show up where nobody expects it: a library or a later JavaScript can add the same name with other behavior, or a for...in loop over an array suddenly also gives last",
            "list.at(-1), which is built in, or a plain function like last(list) does the same without touching anyone else's arrays",
          ],
          sample:
            "I wouldn't merge it. Array.prototype is shared by every array on the page, so this also changes the arrays inside our libraries. If one of them, or JavaScript itself, gets a last with other behavior, one overwrites the other and something breaks far away from this line. JavaScript already has list.at(-1) for this. If it didn't, I'd write a normal function last(list) and import it where we need it.",
        },
      ],
    },
    {
      slug: "generators",
      title: "One value when you ask",
      summary: "Write a loop that makes its values on the way",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "Cooked when ordered",
          body: "An array is a buffet: everything is cooked before anyone eats. A generator cooks to order. `function*` writes one. It runs until a `yield`, hands out that value and pauses right there. `for...of` asks for the next, and it goes on from the same spot. Stop asking, and the rest is never made.",
          code: {
            lang: "js",
            src: 'function* menu() {\n  console.log("cooking soup")\n  yield "soup"\n  console.log("cooking rice")\n  yield "rice"\n}\n\nfor (const dish of menu()) {\n  console.log(`eating ${dish}`)\n  break\n}\n\n// Prints cooking soup,\n// then eating soup',
          },
        },
        {
          kind: "quiz",
          title: "Two prints",
          question: "What does this print?",
          code: {
            lang: "js",
            src: 'function* numbers() {\n  console.log("start")\n  yield 1\n}\n\nconst mine = numbers()\nconsole.log("ready")',
          },
          options: ["start, then ready", "ready, then start", "Only ready"],
          answer: 2,
          why: "Calling a generator runs none of its code. You get something you can ask, and nobody asked for a value yet",
        },
        {
          kind: "write",
          title: "Numbers without an end",
          prompt:
            "A ticket machine never runs out. Write the inside of `tickets`. It hands out `start`, then the next number, and so on, for as long as someone asks",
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
            "An endless loop sounds like a mistake. What makes it safe here?",
            "At every yield it pauses until someone asks again, so while (true) doesn't freeze anything",
            "In while (true), yield start and then add 1 to it",
          ],
        },
        {
          kind: "read",
          title: "What the loop really asks",
          body: "`for...of` has no magic. It calls `next()` until the answer says `done`. Anything that answers like that is an iterator. Arrays and texts can give you one, and that's why the same loop works on all of them. `[...menu()]` asks the same way, and puts every value in an array.",
          code: {
            lang: "js",
            src: 'function* menu() {\n  yield "soup"\n  yield "rice"\n}\n\nconst dish = menu()\ndish.next()\n// {"value":"soup","done":false}\ndish.next()\n// {"value":"rice","done":false}\ndish.next()\n// {"value":undefined,"done":true}',
          },
        },
        {
          kind: "quiz",
          title: "Counting it twice",
          question:
            "`menu` hands out soup and rice, like in the last step. What does this print?",
          code: {
            lang: "js",
            src: "const dishes = menu()\nconst first = [...dishes]\nconst second = [...dishes]\n\nconsole.log(first.length, second.length)",
          },
          options: ["2 2", "2 0", "It's an error"],
          answer: 1,
          why: "A generator goes one way, and after the first time it's done. No error, only an empty list. Need the values twice? Keep the array, or call menu() again",
        },
        {
          kind: "write",
          title: "Page after page",
          prompt:
            "`loadPage(1)` gives a promise for `{ items, more }`, and `more` says if there's a next page. Write the inside of `allOrders`. It hands out every name, and loads a page only when someone needs it. An `async function*` may use `await` next to `yield`, and `for await` loops over it",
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
            "Somebody who stops at Citra should never cause a third page. So when do you load one?",
            "A loop: load one page, hand out its items one by one, then look at more to see if you go around again",
            "Start with page 1. In a loop, await loadPage(page), yield each name of its items, and add 1 to page. Stop when more is false",
          ],
        },
      ],
    },
    {
      slug: "debounce",
      title: "Wait for a pause",
      summary: "Turn ten calls into one and know when that's wrong",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "The elevator door",
          body: "A search box that asks the server on every letter sends six questions for teapot, and five are for nothing. An elevator does it better: every new person makes the door wait again, and it leaves once nobody came for a moment. That's a debounce. `setTimeout` gives you a number for its timer, and `clearTimeout` with that number stops it.",
          code: {
            lang: "js",
            src: 'const timer = setTimeout(ring, 1000)\nclearTimeout(timer) // it never rings\n// Fine, this does nothing\nclearTimeout(undefined)\n\n// What you\'ll build\nconst search = debounce(ask, 300)\nsearch("t")\nsearch("te")\nsearch("tea")\n// 300 ms later: ask("tea"), once',
          },
        },
        {
          kind: "write",
          title: "Only after the last letter",
          prompt:
            "Write the inside of `debounce`. It gives back a function you can call as often as you like. Only when there was no call for `ms` milliseconds does it call `run`, with the last value",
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
            "Every call starts a new wait. What should happen to the wait that was going on?",
            "Something has to be remembered between two calls, and each debounce needs its own. You know where that lives",
            "Make a let timer. Return a function that takes a value, calls clearTimeout(timer), and puts a new setTimeout in timer that calls run(value) after ms",
          ],
        },
        {
          kind: "quiz",
          title: "A new door for everyone",
          question:
            "Your `debounce` is right, but someone uses it like this. Ana types tea quickly. What does the server get?",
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
          why: "Every letter makes a new debounce with a timer of its own, and none of them knows the others. Make it once, outside the function. In React components this is the same mistake, because they run again on every change",
        },
        {
          kind: "read",
          title: "When the pause never comes",
          body: "Someone who writes for ten minutes without a break never gives a debounce its pause, so nothing gets saved. A bus doesn't wait for that. It leaves every ten minutes, whoever is on it. That's a throttle: it runs at most once every so often, also while the calls keep coming.",
          code: {
            lang: "js",
            src: "const throttle = (run, ms) => {\n  let timer\n  let latest\n  return (value) => {\n    latest = value\n    if (timer) return\n    timer = setTimeout(() => {\n      timer = undefined\n      run(latest)\n    }, ms)\n  }\n}",
          },
        },
        {
          kind: "sort",
          title: "Door or bus",
          question: "Which one would you pick for each of these?",
          groups: ["Debounce", "Throttle", "Neither"],
          items: [
            {
              text: "Check if a username is free, while someone is typing it",
              group: 0,
              why: "Half a name isn't worth a question. Only the finished one is",
            },
            {
              text: "Show the place of a taxi on the map while it drives",
              group: 1,
              why: "It drives for half an hour, and people want to see it move on the way",
            },
            {
              text: "Show each letter in the box as it's typed",
              group: 2,
              why: "Any delay here feels like a broken keyboard, and showing a letter costs nothing",
            },
            {
              text: "Draw a heavy chart again after the window got another size",
              group: 0,
              why: "Every size on the way is thrown away. Only the last one matters",
            },
            {
              text: "Save a letter that someone writes in one go, for ten minutes",
              group: 1,
              why: "A break may never come, and then a crash takes all the words with it",
            },
            {
              text: "Send the payment when someone presses Pay",
              group: 2,
              why: "It should start at once. Against a second press, switch the button off",
            },
          ],
          hint: "Two questions: does only the last one count, and can it wait for a pause?",
        },
        {
          kind: "quiz",
          title: "The last sentence",
          question:
            "A note app saves with a debounce of two seconds. Ana types her last sentence and closes the page right away. What would you change?",
          options: [
            "Save what's waiting right away when the page is hidden",
            "Nothing, the timer still goes off",
            "Make the wait longer, so more fits in one save",
          ],
          answer: 0,
          why: "When the page is gone, so are its timers, and with them the last sentence. A debounce always holds something back, so ask what happens to it when someone leaves. Send that last save with `keepalive: true`, or the browser can drop it too",
        },
      ],
    },
    {
      slug: "cache",
      title: "Remember the answer",
      summary: "Save the work once and throw it away in time",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "A note on the fridge",
          body: "You look up a phone number, write it down and next time you read your note. That's a cache. A `Map` holds the notes: a question on one side, the answer on the other. But a note says what was true back then. When the number changes, it's wrong and doesn't tell you. Throwing it away in time is the hard part.",
          code: {
            lang: "js",
            src: 'const notes = new Map()\nnotes.set("Ana", "0812")\nnotes.has("Ana") // true\nnotes.get("Ana") // 0812\nnotes.delete("Ana")\nnotes.get("Ana") // undefined\nnotes.clear() // forgets all',
          },
        },
        {
          kind: "write",
          title: "Work once per question",
          prompt:
            "Write the inside of `remember`. It gives back a function that answers like `work` does, but does the work only the first time it gets a question",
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
          solution: `  const notes = new Map()
  return (question) => {
    if (!notes.has(question)) {
      notes.set(question, work(question))
    }
    return notes.get(question)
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
            "Where do the notes live, so that every call sees the same ones?",
            "Next to the function you give back. And ask whether there's a note, not whether the answer looks like something, because 0 is an answer too",
            "Make a Map. Return a function that takes a question. If the map doesn't have it, set it to work(question). Then return what the map has",
          ],
        },
        {
          kind: "quiz",
          title: "The server was down for a second",
          question:
            "`const load = remember(loadOrder)` keeps the promise for each order. The first `load(7)` fails, because the server is down for a second. Someone tries `load(7)` again a minute later. What do they get?",
          options: [
            "The order, a failure isn't kept",
            "The same error, the server isn't even asked",
            "undefined",
          ],
          answer: 1,
          why: "The note holds the promise, and a failed promise stays failed. So remove the note when it fails. Keeping the promise is smart, though: two people who ask at the same moment share one question to the server",
        },
        {
          kind: "write",
          title: "Forget a failure",
          prompt:
            "Write the inside of `load`. Everyone who asks for the same order shares one question to the server, also when they ask at the same moment. But after a failure, the next one asks again",
          lang: "js",
          files: SHAKY,
          before: `import { loadOrder } from "./shop.js"

const notes = new Map()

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
          solution: `  if (!notes.has(id)) {
    const answer = loadOrder(id)
    notes.set(id, answer)
    answer.catch(() => notes.delete(id))
  }
  return notes.get(id)`,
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
            "What goes on the note: the order, or the promise for it? The second person asks before the first answer is there",
            "Put the promise on the note right away. Then say what should happen to the note when that promise fails",
            "When there's no note, put loadOrder(id) on it and give that promise a .catch that deletes the note. Return what's on the note",
          ],
        },
        {
          kind: "write",
          title: "Good for one minute",
          prompt:
            "Prices change now and then. Write the inside of `priceOf`. It uses the note as long as that's less than 60,000 ms old, else it asks `loadPrice`",
          lang: "js",
          files: PRICES,
          before: `import { loadPrice, wait } from "./shop.js"

const notes = new Map()

async function priceOf(id) {`,
          after: `}

console.log(await priceOf("tea"))
await wait(30000)
console.log(await priceOf("tea"))
await wait(31000)
console.log(await priceOf("tea"))`,
          solution: `  const note = notes.get(id)
  if (note && Date.now() - note.at < 60000) {
    return note.price
  }
  const price = await loadPrice(id)
  notes.set(id, { price: price, at: Date.now() })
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
              when: "the note is exactly one minute old",
              after: `}

console.log(await priceOf("tea"))
await wait(60000)
console.log(await priceOf("tea"))`,
              expected: "asked for tea\n3\nasked for tea\n4",
            },
          ],
          hints: [
            "A price alone doesn't tell you how old it is. What else has to be on the note?",
            "Keep an object with the price and the time you got it. A note counts when it exists and Date.now() minus its time is small enough",
            "Get the note. If there is one and Date.now() - note.at < 60000, return its price. Else await loadPrice(id), set a note with price and at: Date.now(), and return the price",
          ],
        },
        {
          kind: "sort",
          title: "Keep it or ask again",
          question:
            "Someone asks for the second time today. What would you do?",
          groups: ["Use the note", "Ask again"],
          items: [
            {
              text: "The square root of 5,041",
              group: 0,
              why: "Same question, same answer, forever. Nothing in the world can change it",
            },
            {
              text: "How many cakes are left, at the moment someone pays",
              group: 1,
              why: "Another customer can take the last one in between, and then you sell something you don't have",
            },
            {
              text: "The photo at `/tea.v7.png`, where a new photo gets a new number",
              group: 0,
              why: "What's behind this address never changes. A new version is a new question",
            },
            {
              text: "The balance on the screen, right after someone sent money",
              group: 1,
              why: "They changed it themselves a second ago, and the old number would look like it failed",
            },
            {
              text: "The provinces of Indonesia, for an address form",
              group: 0,
              why: "It changes once in many years, and being a day late hurts nobody",
            },
            {
              text: "The messages of whoever is logged in, on a shared computer",
              group: 1,
              why: "The question looks the same, but it can be somebody else now",
            },
          ],
          hint: "What could have changed since the first time, and how bad is it to show the old one?",
        },
      ],
    },
    {
      slug: "memory",
      title: "What stays in memory",
      summary: "Find what still holds on to something old",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "Balloons on strings",
          body: "Every object is a balloon, and whatever can reach it holds a string: a variable, a list, a listener. When no string from the page leads to it anymore, it floats away by itself. That's garbage collection. One forgotten string is enough to keep it. That's a leak: something nobody needs, that somebody still holds.",
          figure: "balloons",
          code: {
            lang: "js",
            src: '// The page calls draw on every\n// resize. So it holds draw, and\n// draw holds rows\nconst draw = () => paint(rows)\npage.addEventListener("resize", draw)\n\n// Lets go, with the same function\npage.removeEventListener("resize", draw)',
          },
        },
        {
          kind: "quiz",
          title: "Set to null",
          question:
            "Someone sets the variable to `null` to free the photo. Is it gone?",
          code: {
            lang: "js",
            src: "let photo = loadPhoto()\nconst recent = [photo]\n\nphoto = null",
          },
          options: [
            "Yes, null deletes it",
            "Yes, but only after a while",
            "No, recent still leads to it",
          ],
          answer: 2,
          why: "null cuts one string: the one of the variable. Nothing in JavaScript deletes an object. It goes when the last way to it is gone, and the list is still one",
        },
        {
          kind: "sort",
          title: "Who still holds it",
          question: "The page stays open all day. What happens to each object?",
          groups: ["Stays", "Floats away"],
          items: [
            {
              text: "A list made in a function that's done, and that nobody else got",
              group: 1,
              why: "Its only string was a variable in that function, and that's gone",
            },
            {
              text: "The rows of a closed panel, whose resize listener is still there",
              group: 0,
              why: "The page holds the listener, and the listener's backpack holds the rows. Closing the panel cut neither",
            },
            {
              text: "Two old objects that point at each other, and nothing else does",
              group: 1,
              why: "Tied together, but no string leads there from the page. What counts is whether the page can get to them",
            },
            {
              text: "Answers in the page's cache, where nothing is ever deleted",
              group: 0,
              why: "A cache without an end holds everything it ever saw, needed or not",
            },
            {
              text: "An object used in a `setInterval`, a timer that repeats, and nobody stopped it",
              group: 0,
              why: "The browser will call that function again, so it has to keep it and all it uses",
            },
            {
              text: "An object used in a `setTimeout` of one second, an hour ago",
              group: 1,
              why: "The timer ran once and was dropped, and its function with it",
            },
          ],
          hint: "Start at the page and follow the strings. Can you still get to it?",
        },
        {
          kind: "write",
          title: "Close it for real",
          prompt:
            "Every panel draws itself again on a `resize`. Write the inside of `openPanel`. It listens, draws with `draw(name)` on every resize, and gives back a function that closes the panel, so that nothing is left behind",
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
            "To let go you have to hand over the same function you gave. Two arrows that look alike aren't the same",
            "So give the function a name first. Use that name to add it, and again in the function you give back",
            'Put () => draw(name) in a const. Add it for "resize". Return a function that calls page.removeEventListener with "resize" and that same const',
          ],
        },
        {
          kind: "quiz",
          title: "A note for every picture",
          question:
            "A gallery keeps the size of every picture on the page in a `Map`, with the picture as the key. Pictures come and go all day, and the memory only grows. What would you pick?",
          options: [
            "Nothing, pictures that left are collected anyway",
            "A WeakMap, where a key doesn't count as a string",
            "A plain object, because it's lighter than a Map",
          ],
          answer: 1,
          why: "A Map holds a string to each key, and so does a list or an object that has the picture in it. In a WeakMap that string doesn't count, so a picture that left the page can go, and its note goes with it. The price: you can't count or list what's in it",
        },
        {
          kind: "essay",
          title: "Slower all day",
          question:
            "A dashboard is fast in the morning. By the evening it uses 2 GB, and every resize takes a second. People open and close its panels all day. A teammate says it can't be a leak, because JavaScript has garbage collection. What do you tell them, and where would you look?",
          points: [
            "Garbage collection only removes what nothing can reach anymore, so something that's still held stays, even when nobody needs it",
            "Look for what each opened panel adds and closing doesn't remove, like a listener, a timer or an entry in a list or cache, and remove it on close",
          ],
          sample:
            "Garbage collection only throws away what the page can't reach. If something still holds the old panels, it has to keep them. I'd look at what opening a panel adds and closing it doesn't take away. A resize that gets slower points at resize listeners: if every closed panel left one behind, all of them still run and draw. I'd remove the listener on close, and check timers and caches the same way. Two heap snapshots in the browser's DevTools, before and after opening a panel, show what's still there.",
        },
      ],
    },
    {
      slug: "cancel",
      title: "Stop what nobody needs",
      summary: "Keep an old answer from replacing a new one",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "The answer that came too late",
          body: "Type te, then tea. Two questions are on their way, and nothing says they come back in that order. If te is slower, it lands last and replaces the right results. An `AbortController` is a stop button with a wire. Give the wire, `signal`, to the work, and press with `abort()`. Work that listens to it stops, and fails with an `AbortError`.",
          figure: "late-answer",
          code: {
            lang: "js",
            src: 'const button = new AbortController()\nconst { signal } = button\n\nfetch("/search?q=te", { signal })\n  .catch((error) => {\n    console.log(error.name) // AbortError\n  })\n\nbutton.abort()',
          },
        },
        {
          kind: "quiz",
          title: "The wrong name",
          question:
            "Order 7 takes 900 ms to load, order 8 takes 200 ms. Ana opens 7, sees it's the wrong one and opens 8 right away. What's on the page in the end?",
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
          why: "The title changes at once, and 8 is last. But each call waits for its own answer and then writes it, whatever happened meanwhile. 7 lands last. On a fast connection you'd rarely see it, and that's why this bug reaches real users",
        },
        {
          kind: "write",
          title: "Only the newest may speak",
          prompt:
            "Fix it without stopping anything. Write the inside of `onType`. It prints what `find` gives for `text`, but stays quiet when someone typed something else in the meantime. `latest` is yours to use",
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
            "When an answer lands, how can this call know if it's still the newest?",
            "latest is shared by all calls, and text belongs to this one. Write to one before the wait and compare the two after it",
            "Set latest to text. Await find(text). Print the results only if text === latest",
          ],
        },
        {
          kind: "write",
          title: "Press stop",
          prompt:
            "Now stop the old search too. Write the inside of `onType`. It stops the search that's still going on, gives `find` the text and a new `signal`, and prints the results. Being stopped isn't a problem, so stay quiet then. For any other error print Sorry",
          lang: "js",
          files: SEARCH,
          before: `import { find } from "./shop.js"

let button = new AbortController()

async function onType(text) {`,
          after: `}

onType("te")
setTimeout(() => onType("tea"), 100)`,
          solution: `  button.abort()
  button = new AbortController()
  try {
    console.log(await find(text, button.signal))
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
            "A button that was pressed stays pressed. So what does every new search need?",
            "Press the old button, put a new one in its place, and give find its signal. A search that's stopped fails, so its await throws",
            'Call button.abort(), then set button to a new AbortController(). In a try, print await find(text, button.signal). In the catch, print Sorry when error.name !== "AbortError"',
          ],
        },
        {
          kind: "quiz",
          title: "Changed my mind",
          question:
            "Ana places an order and presses Cancel right after. The page calls `abort()` on that request. Is the order placed?",
          options: [
            "Maybe, the server could have it already",
            "No, abort takes it back",
            "Yes, a request can't be stopped",
          ],
          answer: 0,
          why: "abort makes your page stop waiting. What the server already got, it can still do. Fine for a search, not for an order. To take that back, ask the server to cancel it",
        },
        {
          kind: "quiz",
          title: "A panel with two listeners",
          question:
            "A listener takes a `signal` too. Someone closes this panel, and then the window gets another size. What happens?",
          code: {
            lang: "js",
            src: 'const panel = new AbortController()\nconst { signal } = panel\n\npage.addEventListener("resize", draw, {\n  signal,\n})\npage.addEventListener("keydown", type, {\n  signal,\n})\n\n// On close\npanel.abort()',
          },
          options: [
            "draw runs, abort only stops requests",
            "Nothing, both listeners are gone",
            "It's an error, the panel is closed",
          ],
          answer: 1,
          why: "One press removes every listener that got this signal, so there's no list of functions to keep and none to forget. It's a good way to close something without a leak",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The search box",
      summary: "Fix a search that's slow, leaks and shows old results",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Nobody finds the tea",
          body: "Ana's shop has 200,000 products and one search box, and people complain. The page hangs while they type. A tab that's open all day gets slower by the hour. Some see results for a word they already changed, others see yesterday's price. The person who built it has left. You'll rebuild it, one piece at a time.",
        },
        {
          kind: "write",
          title: "Search without hanging",
          prompt:
            "Write the inside of `search`. It looks at two names at a time, hands out an array with the ones that have `text` in them, and lets a waiting key press go first before it looks further. `name.includes(text)` says if it's in there. A real page would take thousands per turn, because every turn costs about 4 ms",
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
            "A key press waits in the line, behind the running code and behind every note",
            "So awaiting something that's ready isn't enough. What do you have to wait for, to let the line move? And names.slice(i, i + 2) gives two names",
            "Loop i from 0 in steps of 2. Yield the names of that piece that match, then await a new Promise that a setTimeout of 0 resolves",
          ],
        },
        {
          kind: "write",
          title: "Open and close",
          prompt:
            "The page calls a listener with every key. Finish the class. After `open`, every key goes to `type`. After `close`, nothing of this box is left on the page, and it can open again",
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
            "The page calls your function with itself as this, not the box. And it only removes the very same function",
            "bind and an arrow each make a new function every time. So make it once per box, and keep it on the box",
            'Write onKey = (key) => this.type(key) in the class. open adds this.onKey for "key", close removes this.onKey',
          ],
        },
        {
          kind: "write",
          title: "Never ask twice",
          prompt:
            "`find` gives a promise for the results. Write `ask`, which gives back the same but shares one question per text, also when the first answer is still on its way. A failure isn't kept. And write `priceChanged`, so nobody sees an old price after it",
          lang: "js",
          files: COUNTED,
          before: `import { find } from "./shop.js"

const notes = new Map()`,
          after: `const both = [ask("tea"), ask("tea")]
console.log(await Promise.all(both))
priceChanged()
console.log(await ask("tea"))`,
          solution: `function ask(text) {
  if (!notes.has(text)) {
    const answer = find(text)
    notes.set(text, answer)
    answer.catch(() => notes.delete(text))
  }
  return notes.get(text)
}

function priceChanged() {
  notes.clear()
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
            "The second question comes before the first answer. So what can already be on the note?",
            "Keep the promise itself, not what comes out of it. Which notes have to go when it fails, and which when prices change?",
            "In ask, put find(text) in notes when there's nothing yet, and give it a .catch that deletes the note. Return what's on the note. priceChanged clears all notes",
          ],
        },
        {
          kind: "write",
          title: "Put it behind the box",
          prompt:
            "`debounce` is the one you wrote. Write `onType`, which gets the text at every key. It stops the search that's still going on right away. After a pause of 300 ms it prints what `find(text, signal)` gives. Stay quiet about a search you stopped, and print Sorry for any other error",
          lang: "js",
          files: [DEBOUNCE, ...LOUD_SEARCH],
          before: `import { debounce } from "./tools.js"
import { find } from "./shop.js"

let button = new AbortController()`,
          after: `onType("t")
setTimeout(() => onType("te"), 100)
setTimeout(() => onType("tea"), 1200)`,
          solution: `const search = debounce(async (text) => {
  button = new AbortController()
  try {
    console.log(await find(text, button.signal))
  } catch (error) {
    if (error.name !== "AbortError") console.log("Sorry")
  }
}, 300)

function onType(text) {
  button.abort()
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
            "What has to happen at every key, and what only after a pause? Those are two functions",
            "If you only stop the old search after the pause, its answer can still land in those 300 ms. So press stop outside the debounce, and make the new button inside",
            'Set search to debounce(async (text) => ..., 300), which makes a new button and in a try prints await find(text, button.signal). In the catch, print Sorry when error.name !== "AbortError". onType aborts the button and calls search(text)',
          ],
        },
        {
          kind: "essay",
          title: "For whoever comes next",
          question:
            "Write a short note for the next developer. The old box hung while people typed, got slower all day, and sometimes showed results for an earlier word. What was the cause of each, and what fixes it?",
          points: [
            "It hung because one loop went over the whole list in one go, for every letter. Cutting the work in pieces lets key presses in between, and a debounce makes it run less often",
            "It got slower all day because something was kept that nobody needed, like listeners of closed boxes or a cache that only grows, so remove or clear it",
            "It showed old results because a slower, earlier answer landed after the newer one, so stop the old search or ignore its answer",
          ],
          sample:
            "It hung because one loop went through all 200,000 names while nothing else could run, and it did that for every letter. Now it waits for a pause and works in pieces with a timer in between. It got slower all day because every box that opened added a listener that closing didn't remove, so old boxes kept running. close removes it now. And it showed old results because the answer for te could land after the one for tea. Now every key stops the search before it.",
        },
      ],
    },
  ],
})
