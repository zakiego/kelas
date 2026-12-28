import { defineLevel } from "../types"

const PAGE = `type Page =
  | { state: "loading" }
  | { state: "failed"; reason: string }
  | { state: "done"; names: string[] }`

const upload = (more = "") => `type Upload =
  | { state: "waiting" }
  | { state: "sending"; percent: number }
  | { state: "done"; url: string }${more}

function show(upload: Upload): string {`

const badge = (more = "") => `type Status = "new" | "paid" | "sent"${more}

function badge(status: Status): string {`

const news = (more = "") => `type Update =
  | { kind: "paid"; amount: number }
  | { kind: "sent"; days: number }
  | { kind: "canceled" }${more}

function news(update: Update): string {`

const statuses = (
  more = "",
  all = '"new", "paid", "sent"'
) => `type Status = "new" | "paid" | "sent"${more}

const all: Status[] = [${all}]`

const order = (more = "") =>
  `type Order = { name: string; total: number${more} }\n`

const user = (more = "") => `type User = {
  id: number
  name: string
  city: string${more}
}`

const signUp = (more = "") => `type User = {
  id: number
  name: string
  email: string
  joined: string${more}
}`

const routes = (cart = 'path: "/cart", login: true') => `type Route = {
  path: string
  login: boolean
}

const home = { path: "/", login: false }
const cart = { ${cart} }`

// For the steps where `any` inside the function would hide what the step is about.
const NO_ANY = {
  match: /^(?![\s\S]*\bany\b)/,
  say: "any switches the check off, right where you need it. It works without",
}

// The checkpoint's type, which the learner writes in its second step.
const PAYMENT = `type Payment =
  | { status: "waiting" }
  | { status: "paid"; amount: number; receipt: string }
  | { status: "failed"; reason: string }`
const REFUNDED = `\n  | { status: "refunded"; amount: number; receipt: string; reason: string }`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "write types that stop a wrong state before the code runs",
  needs: "TypeScript Basic and JavaScript Intermediate",
  lessons: [
    {
      slug: "function-types",
      title: "Functions have types too",
      summary: "Say what a function you hand over takes and gives back",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "The job ad",
          body: "A function can take another function, and that one needs a type too. Think of a job ad: it says what you get and what you hand in, never how to work. `(price: number) => number` is one. Whoever doesn't need everything they get can still do the job. When nobody looks at what's handed in, it says `void`.",
          code: {
            lang: "tsx",
            src: "type Change = (price: number) => number\n\n// price is a number, says Change\nconst half: Change = (price) =>\n  price / 2\n\nfunction show(\n  price: number,\n  change: Change\n) {\n  return `Now ${change(price)}`\n}\nconsole.log(show(20, half)) // Now 10",
          },
        },
        {
          kind: "quiz",
          title: "Too soon, again",
          question:
            "save should run when someone presses the button. What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'function onPress(run: () => void) {\n  // Calls run on every press\n}\n\nconst save = () => "saved"\nonPress(save())',
          },
          options: [
            "Nothing, void takes anything",
            "Error: text isn't a function",
            "Error: save has to give back nothing",
          ],
          answer: 1,
          why: "save() already ran, so onPress gets the text it gave back. JavaScript would only complain at the first press. onPress(save) is fine: void means nobody looks at what comes back, so a function that gives back text fits too",
        },
        {
          kind: "write",
          title: "Any way to send it",
          prompt:
            "Write the first line of `notify`, up to its `{`. It takes a `message`, which is text, and `send`, a function that takes text. What `send` gives back doesn't matter",
          lang: "ts",
          after:
            '  send(message)\n}\n\nconst email = (text: string) =>\n  console.log(`Email: ${text}`)\n\nnotify("Order 7 is ready", email)',
          solution:
            "function notify(message: string, send: (text: string) => void) {",
          expected: "Email: Order 7 is ready",
          types: {
            typed: ["message", "send"],
            probes: [
              {
                code: 'notify("a", (t: string) => t.length)',
                say: "A function that gives something back should fit as send too. Nobody looks at it",
              },
              {
                code: 'notify("a", "email")',
                bad: true,
                say: "send still lets in things that aren't functions",
              },
              {
                code: 'notify("a", (n: number) => {})',
                bad: true,
                say: "send still lets in a function that wants a number",
              },
              {
                code: "notify(5 as number, email)",
                bad: true,
                say: "message still lets a number in",
              },
            ],
          },
          cases: [
            {
              when: "the shop sends a push message",
              after:
                '  send(message)\n}\n\nconst push = (text: string) =>\n  console.log(`Push: ${text}`)\n\nnotify("Sold out", push)',
              expected: "Push: Sold out",
            },
          ],
          hints: [
            "Two things come in. One is text, the other is a job for a function",
            "The type of a function looks like an arrow function, with types instead of values. Change in the reading step is one",
            "send gets its type after a colon: what goes in, in parentheses, then an arrow, and the word for nobody looks at it",
          ],
        },
        {
          kind: "write",
          title: "Write the ad",
          prompt:
            "`pick` keeps the orders a rule says yes to, but nobody wrote down what a `Rule` is. Write that type. `true` and `false` together are called `boolean`",
          lang: "ts",
          before:
            "type Order = { name: string; total: number }\n\nfunction pick(orders: Order[], rule: Rule) {\n  return orders.filter(rule)\n}",
          after:
            'const isBig: Rule = (order) => order.total > 100\n\nconst orders = [\n  { name: "Ana", total: 40 },\n  { name: "Budi", total: 120 },\n]\nconsole.log(pick(orders, isBig))',
          solution: "type Rule = (order: Order) => boolean",
          expected: '[{"name":"Budi","total":120}]',
          types: {
            probes: [
              {
                code: 'const r: Rule = (order) => order.name === "Ana"',
                say: "A rule should be able to look at every field of an order",
              },
              {
                code: "const r: Rule = (order: string) => true",
                bad: true,
                say: "A rule for text still fits, but pick hands it an order",
              },
              {
                code: "const r: Rule = (order: Order) => order.name",
                bad: true,
                say: "A rule that gives back a name still fits. It should answer yes or no",
              },
              {
                code: "const r: Rule = (order: Order) => order.total",
                bad: true,
                say: "A rule that gives back a number still fits. It should answer yes or no",
              },
            ],
          },
          hints: [
            "Look at how pick uses rule, and at what isBig gives back",
            "filter hands over one item and wants true or false",
            "type Rule = then the order with its type in parentheses, an arrow, and boolean",
          ],
        },
        {
          kind: "sort",
          title: "Who gets the job",
          question: "Which of these can be a `Show`?",
          code: {
            lang: "tsx",
            src: "type Show = (\n  name: string,\n  at: number\n) => string",
          },
          groups: ["Fits", "Error"],
          items: [
            {
              text: "`(name, at) => name`",
              group: 0,
              why: "It takes both and gives back text, just what was asked",
            },
            {
              text: "`(name, at) => at`",
              group: 1,
              why: "Text was asked for, and a number comes back",
            },
            {
              text: "`(name) => name`",
              group: 0,
              why: "It may ignore something it's given. That's why map can also hand over the index, and you leave it out",
            },
            {
              text: "`(name, at, list) => name`",
              group: 1,
              why: "It wants a third thing, and nobody will hand it over",
            },
            {
              text: '`() => "Ana"`',
              group: 0,
              why: "It ignores both, and text comes back. Whoever calls it won't notice",
            },
            {
              text: "`(name) => name.length`",
              group: 1,
              why: "Taking less is no problem, but look at what comes back",
            },
          ],
          hint: "Does it get by with a name and a number, and does text come back?",
        },
      ],
    },
    {
      slug: "read-errors",
      title: "Read the error from the end",
      summary: "Find the one line that says what's wrong",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "The parcel doesn't fit",
          body: "`is not assignable to` means doesn't fit. First comes what you gave, then what was asked for. More lines look deeper inside, like opening a parcel: it doesn't fit, because of the box in it, because of the number on that box. So start at the last line, and walk up until you know where it is. Here that's `address.zip`.",
          code: {
            lang: "error",
            src: "Argument of type 'Form' is not assignable to parameter of type 'User'.\n  The types of 'address.zip' are incompatible between these types.\n    Type 'number' is not assignable to type 'string'.",
          },
        },
        {
          kind: "quiz",
          title: "Under the last line",
          question:
            "You call save(form) and get this. What's the first thing to do?",
          code: {
            lang: "error",
            src: "Argument of type 'Form' is not assignable to parameter of type 'Order'.\n  Types of property 'address' are incompatible.\n    Property 'zip' is missing in type '{ city: string; }' but required in type 'Address'.",
          },
          options: [
            "Put a zip in the form's address",
            "Give the form an address",
            "Give form the type Order",
          ],
          answer: 0,
          why: "The address is there, and it has a city. Only its zip is missing. Writing Order on form doesn't help: the zip still isn't there, and the same error moves to that line",
        },
        {
          kind: "sort",
          title: "What now",
          question: "What do you do first about each error?",
          groups: ["Fill it in", "Change it", "Check first"],
          items: [
            {
              text: "`Property 'zip' is missing in type 'Form' but required in type 'Address'.`",
              group: 0,
              why: "The form has no zip at all, and an address can't do without",
            },
            {
              text: "`Argument of type 'string | undefined' is not assignable to parameter of type 'string'.`",
              group: 2,
              why: "Look at the left side: it may be text, and it may be nothing",
            },
            {
              text: "`Type 'number' is not assignable to type 'string'.`",
              group: 1,
              why: "There is a value, only of the wrong kind",
            },
            {
              text: "`Expected 2 arguments, but got 1.`",
              group: 0,
              why: "The function wants one more thing than the call gives it",
            },
            {
              text: "`'order.note' is possibly 'undefined'.`",
              group: 2,
              why: "Some orders have no note. An if or ?? takes care of those",
            },
            {
              text: '`Type \'"slow"\' is not assignable to type \'"normal" | "fast"\'.`',
              group: 1,
              why: "There is a speed, but it isn't one of the words on the list",
            },
          ],
          hint: "Is the value not there, is it the wrong one, or is it only there sometimes?",
        },
        {
          kind: "quiz",
          title: "Where it hurts",
          question:
            "TypeScript marks title in the last line and asks: \"Did you mean to write 'titel'?\" What do you fix?",
          code: {
            lang: "tsx",
            src: 'type Book = {\n  titel: string\n  pages: number\n}\n\nconst dune: Book = {\n  title: "Dune",\n  pages: 412,\n}',
          },
          options: [
            "The last line, because that's where the error is",
            "Nothing, it's only a question",
            "The type, because that's where the typo is",
          ],
          answer: 2,
          why: "An error shows up where two things meet, not always where the mistake was made. TypeScript only knows that they differ. You know which one is right",
        },
        {
          kind: "write",
          title: "Let the errors lead you",
          prompt:
            'Make `shipment`, a `Shipment` with what\'s in `form`. First try `form` as it is, and let the errors lead you. `String(5)` turns a number into text, and `Number("5")` turns text into a number',
          lang: "ts",
          before:
            'type Shipment = {\n  to: { city: string; zip: string }\n  items: { name: string; count: number }[]\n}\n\nconst form = {\n  to: { city: "Bogor", zip: 16111 },\n  items: [\n    { name: "Tea", count: "2" },\n    { name: "Cake", count: "1" },\n  ],\n}',
          after:
            "console.log(shipment.to.city, shipment.to.zip.length)\nfor (const item of shipment.items) {\n  console.log(item.name, item.count + 1)\n}",
          solution:
            "const shipment: Shipment = {\n  to: { city: form.to.city, zip: String(form.to.zip) },\n  items: form.items.map((item) => {\n    return { name: item.name, count: Number(item.count) }\n  }),\n}",
          expected: "Bogor 5\nTea 3\nCake 2",
          types: {
            probes: [
              {
                code: "const s: Shipment = shipment",
                say: "shipment should be a Shipment",
              },
              {
                code: "const n: 5 = shipment",
                bad: true,
                say: "The type on shipment lets anything in",
              },
            ],
          },
          cases: [
            {
              when: "someone in Solo orders 12 juices",
              before:
                'type Shipment = {\n  to: { city: string; zip: string }\n  items: { name: string; count: number }[]\n}\n\nconst form = {\n  to: { city: "Solo", zip: 57111 },\n  items: [{ name: "Juice", count: "12" }],\n}',
              expected: "Solo 5\nJuice 13",
            },
          ],
          hints: [
            "const shipment: Shipment = form gives an error. Its last line says what's wrong, the line above it says where",
            "The first one is in to. Build a new object, turn that value into text, and run it again. Then the next one shows up",
            "to gets the city and String(form.to.zip). items is a map over form.items that gives back each name, and Number(item.count)",
          ],
        },
      ],
    },
    {
      slug: "generics",
      title: "Fill in the type later",
      summary: "Keep the type of what goes in with <T>",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "A blank on the label",
          body: "`any` rips the label off: whatever goes in, nobody knows what comes out. A generic keeps it. `<T>` is a blank on the label, and every call fills it in. Give `last` a list of text, and for that call T is `string`, so text comes out. You don't write that yourself, TypeScript reads it from what you give.",
          figure: "blank",
          code: {
            lang: "tsx",
            src: 'function last<T>(list: T[]): T {\n  return list[list.length - 1]\n}\nconst name = last(["Ana", "Bo"]) // string\nconst score = last([90, 75]) // number\n\n// A type can have a blank too\ntype Jar<T> = { content: T }\nconst jam: Jar<string> = {\n  content: "jam",\n}',
          },
        },
        {
          kind: "quiz",
          title: "Without a label",
          question: "Someone wrote last with any. What happens?",
          code: {
            lang: "tsx",
            src: 'function last(list: any[]): any {\n  return list[list.length - 1]\n}\n\nconst name = last(["Ana", "Budi"])\nconsole.log(name.toFixed(2))',
          },
          options: [
            "TypeScript stops it, because text has no toFixed",
            "It prints Budi",
            "It crashes when it runs",
          ],
          answer: 2,
          why: "any doesn't mean any type is handled. It means: don't check this. And it spreads, because name is any now too. With T, name is a string and the last line is an error",
        },
        {
          kind: "write",
          title: "Keep the label on",
          prompt:
            "Write the first line of `skipFirst`, up to its `{`. It takes a list of anything, and gives back a list of the same kind",
          lang: "ts",
          after:
            '  return list.slice(1)\n}\n\nconst names = skipFirst(["Ana", "Budi"])\nconst scores = skipFirst([90, 75, 100])\nconsole.log(names[0].toUpperCase())\nconsole.log(scores[0] + scores[1])',
          solution: "function skipFirst<T>(list: T[]): T[] {",
          expected: "BUDI\n175",
          types: {
            probes: [
              {
                code: 'const t: string[] = skipFirst(["a"]); const n: number[] = skipFirst([1])',
                say: "Text in should give text out, and numbers in should give numbers out",
              },
              {
                code: "const b: boolean[] = skipFirst([true])",
                say: "It only takes some kinds of lists. It should take a list of anything",
              },
              {
                code: 'const n: number[] = skipFirst(["a"])',
                bad: true,
                say: "The label is gone: a list of text can come out as a list of numbers",
              },
              {
                code: "skipFirst(5)",
                bad: true,
                say: "skipFirst still takes things that aren't lists",
              },
            ],
          },
          cases: [
            {
              when: "the list has other names",
              after:
                '  return list.slice(1)\n}\n\nconst names = skipFirst(["Citra", "Dodi"])\nconsole.log(names[0].toUpperCase())',
              expected: "DODI",
            },
          ],
          hints: [
            "What goes in and what comes out are the same kind. Which one, you only know when it's called",
            "The blank goes right after the function's name. Then you can use it like any type",
            "After skipFirst comes <T>. The list is a T[], and so is what comes back",
          ],
        },
        {
          kind: "write",
          title: "Nobody in line",
          prompt:
            "The page greets the first one in line. Last week the line was empty and the page crashed. Write the whole function `first`, for any list, with a return type that says there may be nothing",
          lang: "ts",
          after:
            'const line = ["Ana", "Budi"]\nconst empty: string[] = []\nconsole.log(first(line) ?? "Nobody")\nconsole.log(first(empty) ?? "Nobody")',
          solution:
            "function first<T>(list: T[]): T | undefined {\n  return list[0]\n}",
          expected: "Ana\nNobody",
          types: {
            probes: [
              {
                code: 'const t: string | null | undefined = first(["a"]); const n: number | null | undefined = first([1])',
                say: "first should give back the kind of thing that's in the list, or nothing",
              },
              {
                code: "const b: boolean | null | undefined = first([true])",
                say: "first only takes some kinds of lists. It should take any",
              },
              {
                code: 'const n: number | null | undefined = first(["a"])',
                bad: true,
                say: "The label is gone: a number can come out of a list of text",
              },
              {
                code: 'first(["a"]).toUpperCase()',
                bad: true,
                say: "Nothing warns whoever forgets the empty list. Put it in the return type",
              },
            ],
          },
          cases: [
            {
              when: "Citra is first",
              after:
                'console.log(first(["Citra", "Ana"]) ?? "Nobody")\nconsole.log(first([0, 8]) ?? "Nobody")',
              expected: "Citra\n0",
            },
            {
              when: "you ask twice",
              after:
                'const line = ["Ana", "Budi"]\nconsole.log(first(line), first(line), line.length)',
              expected: "Ana Ana 2",
            },
          ],
          hints: [
            "What does list[0] give when the list is empty? Unless a setting tells it to, TypeScript doesn't warn about that. It trusts that something is there",
            "So say it in the return type. You know the sign for one or the other",
            "It gives back T or undefined, and the inside is only return list[0]",
          ],
        },
        {
          kind: "quiz",
          title: "The same blank twice",
          question: "What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'function pair<T>(a: T, b: T): T[] {\n  return [a, b]\n}\n\npair("Ana", 5)',
          },
          options: [
            "Error: 5 isn't text",
            "Nothing, T can be anything",
            "Nothing, T becomes string or number",
          ],
          answer: 0,
          why: "T can be anything, but it's one thing per call. Ana came first and filled in text, so b has to be text too. Two kinds need two blanks, like <A, B>",
        },
        {
          kind: "write",
          title: "The same wrapper",
          prompt:
            "The server sends every list in the same wrapper: the list itself in `items`, and how many there are in all in `total`. Write `Page`, so it fits names, prices and whatever comes next",
          lang: "ts",
          after:
            'const names: Page<string> = {\n  items: ["Ana", "Budi"],\n  total: 40,\n}\nconst prices: Page<number> = {\n  items: [8, 15],\n  total: 2,\n}\nconsole.log(names.items[0].length)\nconsole.log(prices.items[1] + prices.total)',
          solution: "type Page<T> = {\n  items: T[]\n  total: number\n}",
          expected: "3\n17",
          types: {
            probes: [
              {
                code: "const p: Page<string> = { items: [5], total: 1 }",
                bad: true,
                say: "A page of names still lets a number in",
              },
              {
                code: "const p: Page<boolean> = { items: [true], total: 1 }",
                say: "A page of something new should fit too",
              },
              {
                code: 'const p: Page<string> = { items: ["a"] }',
                bad: true,
                say: "A page without a total still gets in",
              },
              {
                code: 'const p: Page<string> = { items: ["a"], total: "1" }',
                bad: true,
                say: "total still lets text in",
              },
              {
                code: 'const p: Page<string> = { items: "a", total: 1 }',
                bad: true,
                say: "items should be a list",
              },
            ],
          },
          hints: [
            "Compare the two pages. What's the same in both, and what differs?",
            "The part that differs is the blank. A type gets one in the same spot as a function, right after its name",
            "type Page<T> = with two fields: items, a list of T, and total, a number",
          ],
        },
        {
          kind: "quiz",
          title: "A blank you know",
          question:
            "An async function gives back a promise, and Promise has a blank for what's in it. What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'async function load(): Promise<string> {\n  return "Ana"\n}\n\nconst name = load()\nconsole.log(name.toUpperCase())',
          },
          options: [
            "Nothing, name is text",
            "Error: a Promise<string> has no toUpperCase",
            "Error: load gives back text, not a promise",
          ],
          answer: 1,
          why: "The await is missing, so name is still the promise. In JavaScript you'd find out when it runs. Here the type says it: Promise<string> is a promise with text in it, not the text itself. await opens it",
        },
      ],
    },
    {
      slug: "constraints",
      title: "Only types that have it",
      summary: "Limit a generic with extends",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "This tall to ride",
          body: "T can be anything, so inside the function you can do almost nothing with it. TypeScript won't read `length` from something that may not have one. `extends` puts a rule at the gate, like the height check at a ride: whoever has a `length` gets in. And they come out as who they were, with everything they had.",
          code: {
            lang: "tsx",
            src: 'function longest<\n  T extends { length: number },\n>(a: T, b: T): T {\n  if (a.length > b.length) return a\n  return b\n}\n\nlongest("Ana", "Bo").toUpperCase() // text\nlongest([1, 2], [3]).push(4) // a list',
          },
        },
        {
          kind: "quiz",
          title: "At the gate",
          question: "What does longest(10, 100) do?",
          options: [
            "It gives back 100, the longer one",
            "Error: a number has no length",
            "It gives back 100, because it's bigger",
          ],
          answer: 1,
          why: "Text and lists have a length, a number doesn't. The rule is checked at the call, so the mistake shows up where someone made it and not inside longest",
        },
        {
          kind: "write",
          title: "The cheapest of anything",
          prompt:
            "`cheapest` works for tea, for houses, for anything with a price. Write its first line, up to its `{`. The whole thing has to come back, not only its price",
          lang: "ts",
          after:
            '  let best = list[0]\n  for (const item of list) {\n    if (item.price < best.price) best = item\n  }\n  return best\n}\n\nconst menu = [\n  { name: "Cake", price: 15 },\n  { name: "Tea", price: 8 },\n]\nconst houses = [{ city: "Solo", price: 900 }]\nconsole.log(cheapest(menu).name)\nconsole.log(cheapest(houses).city)',
          solution:
            "function cheapest<T extends { price: number }>(list: T[]): T {",
          expected: "Tea\nSolo",
          types: {
            probes: [
              {
                code: 'cheapest([{ price: 1, color: "red" }]).color.toUpperCase()',
                say: "Whatever has a price should get in, and come back with all its fields",
              },
              {
                code: 'cheapest([{ name: "Tea" }])',
                bad: true,
                say: "Something without a price still gets in",
              },
              {
                code: 'cheapest([{ price: "8" }])',
                bad: true,
                say: "A price that's text still gets in",
              },
              {
                code: "cheapest([{ price: 1 }]).name",
                bad: true,
                say: "The label is gone: it gives back things with fields they never had",
              },
            ],
          },
          cases: [
            {
              when: "the first one is the cheapest",
              after:
                '  let best = list[0]\n  for (const item of list) {\n    if (item.price < best.price) best = item\n  }\n  return best\n}\n\nconst menu = [\n  { name: "Water", price: 2 },\n  { name: "Tea", price: 8 },\n]\nconsole.log(cheapest(menu).name)',
              expected: "Water",
            },
          ],
          hints: [
            "What does the inside read from each item? That's the rule at the gate",
            "Without T, a list of { price: number } would lose the name on the way out. So you need T, with a rule",
            "After cheapest comes <T extends { price: number }>. The list is a T[], and one T comes back",
          ],
        },
        {
          kind: "quiz",
          title: "It has a price, right?",
          question:
            "TypeScript refuses { price: 0 } here: \"Type '{ price: number; }' is not assignable to type 'T'\". What does it mean?",
          code: {
            lang: "tsx",
            src: "function cheapest<\n  T extends { price: number },\n>(list: T[]): T {\n  if (list.length === 0)\n    return { price: 0 }\n  return list[0]\n}",
          },
          options: [
            "T can have more fields, and this object doesn't",
            "0 doesn't count as a price",
            "An empty list isn't a T[]",
          ],
          answer: 0,
          why: "extends says the least a T has, not all of it. Call this with a menu and you're promised something with a name too. { price: 0 } has none. Give back undefined, and say so in the type",
        },
        {
          kind: "write",
          title: "Hide the deleted ones",
          prompt:
            "Posts, users and comments all have `deleted`, which is `true` or `false`. Write `visible` once for all of them: it gives back the ones that aren't deleted, with everything they had",
          lang: "ts",
          after:
            'const posts = [\n  { title: "Hello", deleted: false },\n  { title: "Oops", deleted: true },\n]\nconst users = [{ name: "Ana", deleted: false }]\n\nfor (const post of visible(posts)) {\n  console.log(post.title)\n}\nfor (const user of visible(users)) {\n  console.log(user.name)\n}',
          solution:
            "function visible<T extends { deleted: boolean }>(list: T[]): T[] {\n  return list.filter((item) => !item.deleted)\n}",
          expected: "Hello\nAna",
          types: {
            probes: [
              {
                code: 'visible([{ name: "Ana" }])',
                bad: true,
                say: "Something without deleted still gets in",
              },
              {
                code: 'visible([{ deleted: "no" }])',
                bad: true,
                say: "deleted still lets text in",
              },
              {
                code: "visible([{ deleted: true }])[0].name",
                bad: true,
                say: "The label is gone: it gives back things with fields they never had",
              },
            ],
          },
          cases: [
            {
              when: "everything is deleted, or nothing is",
              after:
                'const gone = [{ title: "Oops", deleted: true }]\nconst posts = [\n  { title: "One", deleted: false },\n  { title: "Two", deleted: false },\n]\nconsole.log(visible(gone).length, visible(posts).length)',
              expected: "0 2",
            },
            {
              when: "the old list is needed again",
              after:
                'const posts = [\n  { title: "One", deleted: true },\n  { title: "Two", deleted: false },\n]\nconsole.log(visible(posts).length, posts.length)',
              expected: "1 2",
            },
          ],
          needs: NO_ANY,
          hints: [
            "Which field does your function read? Everything that gets in has to have it",
            "A list comes in and a shorter list of the same kind comes out. You know the method for the inside",
            "T extends an object with deleted: boolean. Then filter the list with !item.deleted",
          ],
        },
      ],
    },
    {
      slug: "types-from-types",
      title: "Types from types",
      summary: "Cut a new shape out of one you have",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "One stencil",
          body: "Write a shape twice, and one day someone changes the first and forgets the second. So cut the new one out of the old one. `Pick` keeps the fields you name, `Omit` leaves them out, and `Partial` makes every field optional. Change the first shape, and the others change with it. Watch your spelling with `Omit`: it doesn't notice a field that isn't there.",
          code: {
            lang: "tsx",
            src: 'type Book = {\n  id: number\n  title: string\n  pages: number\n}\n\ntype Cover = Pick<Book, "title">\ntype Size = Omit<Book, "id" | "title">\ntype Changes = Partial<Book>\n\nconst fix: Changes = { pages: 9 } // fine',
          },
        },
        {
          kind: "quiz",
          title: "Two copies",
          question:
            "Last week User got a phone. Since then nobody's phone number is saved. What did TypeScript say?",
          code: {
            lang: "tsx",
            src: "type User = {\n  name: string\n  email: string\n  phone: string\n}\n\ntype UserForm = {\n  name: string\n  email: string\n}\n\nfunction save(form: UserForm) {\n  // Sends the form to the server\n}",
          },
          options: [
            "Error: UserForm has no phone",
            "Nothing, it can't know the two belong together",
            "Error: save doesn't use phone",
          ],
          answer: 1,
          why: "To TypeScript these are two shapes that happen to look alike. Make UserForm from User, and the phone is in both the moment someone adds it",
        },
        {
          kind: "write",
          title: "Not a user yet",
          prompt:
            "Someone who signs up has no `id` and no `joined` date yet, because the server makes those. Write `SignUp`, with everything else a User has. A field added to User tomorrow has to be in it too, without anyone touching it",
          lang: "ts",
          before: signUp(),
          after:
            'const ana: SignUp = {\n  name: "Ana",\n  email: "ana@mail.com",\n}\nconsole.log(ana.name, ana.email)',
          solution: 'type SignUp = Omit<User, "id" | "joined">',
          expected: "Ana ana@mail.com",
          types: {
            probes: [
              {
                code: 'const s: SignUp = { name: "Bo" }',
                bad: true,
                say: "Someone without an email still gets in",
              },
              {
                code: 'const s: SignUp = { id: 1, name: "Bo", email: "b" }',
                bad: true,
                say: "SignUp still takes an id",
              },
              {
                code: 'const s: SignUp = { name: "Bo", email: "b", joined: "today" }',
                bad: true,
                say: "SignUp still takes a joined date",
              },
            ],
            again: [
              {
                before: signUp("\n  phone: string"),
                bad: true,
                say: "When User gets a phone, SignUp doesn't get it. Say what to leave out instead of what to keep",
              },
              {
                before: signUp("\n  age: number"),
                after:
                  'const ana: SignUp = { name: "Ana", email: "a", age: 30 }',
                say: "When User gets an age, a number, SignUp doesn't take it as it is. Make it from User",
              },
            ],
          },
          hints: [
            "Almost all of User, minus two fields",
            "One of the three tools names the fields to leave out. It can take more than one, like a union",
            'Omit<User, ...>, with "id" | "joined" as the second part',
          ],
        },
        {
          kind: "write",
          title: "Only what changed",
          prompt:
            "The settings page sends only what changed. Write `update`: it takes a `user` and the `changes`, and gives back a new user. The type of the changes has no `id`. But TypeScript only refuses an extra field you write right there, not one inside a variable. So make sure the old `id` always wins",
          lang: "ts",
          before: user(),
          after:
            'const ana = { id: 1, name: "Ana", city: "Bogor" }\nconst moved = update(ana, { city: "Solo" })\nconsole.log(moved.id, moved.name, moved.city)\nconsole.log(ana.city)',
          solution:
            'function update(\n  user: User,\n  changes: Partial<Omit<User, "id">>\n): User {\n  return { ...user, ...changes, id: user.id }\n}',
          expected: "1 Ana Solo\nBogor",
          types: {
            typed: ["changes"],
            probes: [
              {
                code: 'update({ id: 1, name: "a", city: "b" }, {})',
                say: "Changing nothing should be fine too",
              },
              {
                code: 'update({ id: 1, name: "a", city: "b" }, { id: 2 })',
                bad: true,
                say: "Someone can still change the id",
              },
              {
                code: 'update({ id: 1, name: "a", city: "b" }, { city: 5 })',
                bad: true,
                say: "A city can still become a number",
              },
              {
                code: 'const u: User = update({ id: 1, name: "a", city: "b" }, {})',
                say: "update should give back a whole User",
              },
            ],
            again: [
              {
                before: user("\n  phone: string"),
                after:
                  'const ana = { id: 1, name: "Ana", city: "Bogor", phone: "1" }\nupdate(ana, { phone: "2" })',
                say: "When User gets a phone, update can't change it. Make the type of the changes from User",
              },
            ],
          },
          cases: [
            {
              when: "both the name and the city change",
              after:
                'const budi = { id: 2, name: "Budi", city: "Solo" }\nconst next = update(budi, { name: "Bud", city: "Malang" })\nconsole.log(next.id, next.name, next.city)\nconsole.log(budi.name)',
              expected: "2 Bud Malang\nBudi",
            },
            {
              when: "the page sends an id along anyway",
              after:
                'const ana = { id: 1, name: "Ana", city: "Bogor" }\nconst sent = { id: 9, city: "Solo" }\nconst next = update(ana, sent)\nconsole.log(next.id, next.city)',
              expected: "1 Solo",
            },
          ],
          needs: NO_ANY,
          hints: [
            "What are the changes? Some fields of a User, any of them or none, but not the id",
            "That's two tools, one inside the other. And the inside of the function is something you know from copying objects",
            'The changes are a Partial of Omit<User, "id">. Return a new object: user unpacked first, then changes, and the old id last',
          ],
        },
        {
          kind: "quiz",
          title: "Empty isn't gone",
          question: "What does this print?",
          code: {
            lang: "tsx",
            src: 'type User = {\n  name: string\n  city: string\n}\n\nfunction update(\n  u: User,\n  changes: Partial<User>\n) {\n  return { ...u, ...changes }\n}\n\nconst ana = {\n  name: "Ana",\n  city: "Bogor",\n}\nconst next = update(ana, {\n  city: undefined,\n})\nconsole.log(next.city)',
          },
          options: [
            "Bogor, because no city was given",
            "Nothing, TypeScript stops it",
            "undefined, and TypeScript is fine with it",
          ],
          answer: 2,
          why: "A field that's left out and a field that holds undefined aren't the same. This one is there, so it wins. ? allows both, and TypeScript even believes next.city is text. So leave out what didn't change. A setting, exactOptionalPropertyTypes, makes TypeScript tell the two apart",
        },
        {
          kind: "sort",
          title: "Pick the tool",
          question:
            "Each of these needs its own shape, made from `User`. Which tool do you take?",
          code: {
            lang: "tsx",
            src: "type User = {\n  id: number\n  name: string\n  photo: string\n  email: string\n  password: string\n}",
          },
          groups: ["Pick", "Omit", "Partial"],
          items: [
            {
              text: "A search page, where people fill in some of the fields or none",
              group: 2,
              why: "All the fields can be used, and none of them has to be there",
            },
            {
              text: "The list of comments shows a name and a photo",
              group: 0,
              why: "Two fields out of five, so name those two",
            },
            {
              text: "A copy for the backup, with everything except the password",
              group: 1,
              why: "Almost everything stays, so name the one that goes. And take it out of the object too",
            },
            {
              text: "What strangers see. A secret field someone adds next year must never slip through",
              group: 0,
              why: "Name what may go out. And leave the rest out of the object too, because a type removes nothing",
            },
            {
              text: "A user the server hasn't given an id yet",
              group: 1,
              why: "It's the whole user, with one field that isn't there yet",
            },
          ],
          hint: "Do you name the fields that stay, name the ones that go, or let each one be missing?",
        },
      ],
    },
    {
      slug: "lookups",
      title: "A value for every name",
      summary: "Type a table of values with Record",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "A drawer for every size",
          body: "Think of a cabinet with a drawer for every size. `Record<Size, number>` says there's a number in each. Forget a drawer, and TypeScript complains. Ask for one that isn't there, and it complains too. `prices[size]` opens the drawer whose name is in `size`. But `Record<string, number>` has no list of drawers. There, every name is fine, also a wrong one.",
          code: {
            lang: "tsx",
            src: 'type Size = "small" | "large"\n\nconst prices: Record<Size, number> = {\n  small: 20,\n  large: 30,\n}\n\nconst size: Size = "large"\nconsole.log(prices[size]) // 30',
          },
        },
        {
          kind: "quiz",
          title: "The drawer that isn't there",
          question: "The shop has no medium. What does this print?",
          code: {
            lang: "tsx",
            src: "const prices: Record<string, number> = {\n  small: 20,\n  large: 30,\n}\nconsole.log(prices.medium + 5)",
          },
          options: [
            "Nothing, TypeScript stops it",
            "5, because medium counts as 0",
            "NaN, because medium is undefined",
          ],
          answer: 2,
          why: "NaN means not a number, and that's what undefined plus 5 gives. The type said every name has a number, so TypeScript believed it. A setting called noUncheckedIndexedAccess makes it warn here. But when you know the names, list them",
        },
        {
          kind: "write",
          title: "A text for every status",
          prompt:
            "The page shows `Received` for new, `Paid` for paid and `On its way` for sent. Make `texts`, with a text behind each status. When someone adds a status and forgets its text, that has to be an error",
          lang: "ts",
          before: statuses(),
          after: "for (const status of all) {\n  console.log(texts[status])\n}",
          solution:
            'const texts: Record<Status, string> = {\n  new: "Received",\n  paid: "Paid",\n  sent: "On its way",\n}',
          expected: "Received\nPaid\nOn its way",
          types: {
            probes: [
              {
                code: "texts.lost",
                bad: true,
                say: "texts.lost is fine for TypeScript, and there's no such status",
              },
              {
                code: "const t: string = texts.paid",
                say: "TypeScript doesn't know that there's text behind paid",
              },
              {
                code: "const n: 5 = texts.paid",
                bad: true,
                say: "There can still be anything behind paid",
              },
            ],
            again: [
              {
                before: statuses(' | "lost"'),
                after: "console.log(texts.new)",
                bad: true,
                say: "Someone added the status lost, and nothing says its text is missing. Tie texts to Status",
              },
            ],
          },
          cases: [
            {
              when: "they come in another order",
              before: statuses("", '"sent", "new"'),
              expected: "On its way\nReceived",
            },
          ],
          hints: [
            "A cabinet with one drawer for every status",
            "The type after the colon needs two things: the list of drawers and what's in them",
            "texts is a Record<Status, string>, with the fields new, paid and sent",
          ],
        },
        {
          kind: "write",
          title: "Orders per city",
          prompt:
            "Here nobody knows the names up front: customers can live anywhere. Write the inside of `perCity`. It gives back how many orders each city has. The first order of a city finds an empty drawer, and TypeScript won't warn you about that",
          lang: "ts",
          before:
            "type Order = { city: string }\n\nfunction perCity(orders: Order[]): Record<string, number> {\n  const counts: Record<string, number> = {}",
          after:
            '  return counts\n}\n\nconst counts = perCity([\n  { city: "Solo" },\n  { city: "Bogor" },\n  { city: "Solo" },\n])\nconsole.log(counts.Solo, counts.Bogor)',
          solution:
            "  for (const { city } of orders) {\n    counts[city] = (counts[city] ?? 0) + 1\n  }",
          expected: "2 1",
          cases: [
            {
              when: "three orders go to Malang and none to Solo",
              after:
                '  return counts\n}\n\nconst malang = { city: "Malang" }\nconst counts = perCity([malang, malang, malang])\nconsole.log(counts.Malang, counts.Solo)',
              expected: "3 undefined",
            },
          ],
          hints: [
            "Go through the orders, and open the drawer with the name of the city",
            "What's in counts[city] the first time? You know a mark that means use this, or else that",
            "For each order, put (counts[order.city] ?? 0) + 1 back in counts[order.city]",
          ],
        },
        {
          kind: "sort",
          title: "Do you know the names",
          question: "What goes in front: a union with the names, or `string`?",
          groups: ["A union", "Plain string"],
          items: [
            {
              text: "Opening hours for every day of the week",
              group: 0,
              why: "There are seven, and a day without hours is a mistake you want to hear about",
            },
            {
              text: "The score of every player who joins a game",
              group: 1,
              why: "Anyone can join under any name, so nobody can write the list",
            },
            {
              text: "A color for every status. Next year there may be one more",
              group: 0,
              why: "The list grows, but always in the code. And then a missing color should be an error",
            },
            {
              text: "How often each word is in a text",
              group: 1,
              why: "You only find out which words there are when you read it",
            },
            {
              text: "The word Save in each language the app has",
              group: 0,
              why: "You decide which languages there are, and none of them may be forgotten",
            },
          ],
          hint: "Is the list of names in your code, or does it come in while the code runs?",
        },
      ],
    },
    {
      slug: "keyof",
      title: "The names of the fields",
      summary: "Ask for a field that's really there with keyof",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "What's on the drawers",
          body: '`Record` starts from the names and makes a shape. `keyof` starts from a shape and gives you the names. `keyof Order` is `"name" | "total"`, and it stays right when Order changes. `Order["total"]` is the type of what\'s in that one field.',
          code: {
            lang: "tsx",
            src: 'type Order = {\n  name: string\n  total: number\n}\n\n// "name" | "total"\ntype Field = keyof Order\n\ntype Total = Order["total"] // number\n\nconst sortBy: Field = "total" // fine\nconst oops: Field = "totl" // error',
          },
        },
        {
          kind: "write",
          title: "Pick a field to show",
          prompt:
            "On the page people choose which field of an order they see. Write the first line of `cell`, up to its `{`. It takes an `order` and the name of a `field`. A name that isn't there is an error, and a field someone adds to Order works right away",
          lang: "ts",
          before: order(),
          after:
            '  return `${field}: ${order[field]}`\n}\n\nconst first = { name: "Ana", total: 40 }\nconsole.log(cell(first, "name"))\nconsole.log(cell(first, "total"))',
          solution: "function cell(order: Order, field: keyof Order) {",
          expected: "name: Ana\ntotal: 40",
          types: {
            probes: [
              {
                code: 'cell({ name: "a", total: 1 }, "totl")',
                bad: true,
                say: "A field with a typo still gets in",
              },
              {
                code: 'cell({ name: "a" }, "name")',
                bad: true,
                say: "Something that isn't a whole Order still gets in",
              },
            ],
            again: [
              {
                before: order("; city: string"),
                after:
                  '  return `${field}: ${order[field]}`\n}\n\ncell({ name: "a", total: 1, city: "Solo" }, "city")',
                say: "Order got a city, and asking for it is an error. Get the names from Order itself",
              },
            ],
          },
          cases: [
            {
              when: "Budi ordered for 25",
              after:
                '  return `${field}: ${order[field]}`\n}\n\nconsole.log(cell({ name: "Budi", total: 25 }, "total"))',
              expected: "total: 25",
            },
          ],
          hints: [
            "Two things come in: a whole order, and one of its names",
            "You could write the two names as a union. But then someone has to remember to add the next one",
            "The first is an Order, the second is keyof Order",
          ],
        },
        {
          kind: "quiz",
          title: "Some field",
          question: "What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'type Order = {\n  name: string\n  total: number\n}\n\nfunction read(\n  order: Order,\n  field: keyof Order\n) {\n  return order[field]\n}\n\nconst total = read(\n  { name: "Ana", total: 40 },\n  "total"\n)\nconsole.log(total.toFixed(2))',
          },
          options: [
            "Nothing, the total is a number",
            "Error: it may also be text",
            "Error: order[field] isn't allowed",
          ],
          answer: 1,
          why: "read only says that field is one of the names, not which one. So what comes back can be any of them: string | number. That you asked for the total is forgotten",
        },
        {
          kind: "read",
          title: "Remember which one",
          body: "A blank remembers what goes in. So give the name one of its own: `K extends keyof Order` is one of the names, and the call fills in which. Now TypeScript knows what's behind it. Do the same for the thing itself, and it works for any shape: T is the thing, and K is one of the names of T.",
          code: {
            lang: "tsx",
            src: 'function read<T, K extends keyof T>(\n  thing: T,\n  field: K\n) {\n  return thing[field]\n}\n\nconst order = { name: "Ana", total: 40 }\nread(order, "total").toFixed(2) // number\nread(order, "name").length // text\nread(order, "totl") // error',
          },
        },
        {
          kind: "write",
          title: "One column",
          prompt:
            "A table on the page shows one field of every row. Write `column`: it takes a list of rows and the name of a field, and gives back what's in that field, row by row. A field that isn't there has to be an error",
          lang: "ts",
          after:
            'const orders = [\n  { name: "Ana", total: 40 },\n  { name: "Budi", total: 25 },\n]\nconsole.log(column(orders, "name"))\nconsole.log(column(orders, "total"))',
          solution:
            "function column<T, K extends keyof T>(rows: T[], field: K) {\n  return rows.map((row) => row[field])\n}",
          expected: '["Ana","Budi"]\n[40,25]',
          types: {
            probes: [
              {
                code: 'column([{ name: "a", total: 1 }], "totl")',
                bad: true,
                say: "A field with a typo still gets in",
              },
              {
                code: 'const n: number[] = column([{ name: "a", total: 1 }], "total"); const t: string[] = column([{ name: "a", total: 1 }], "name")',
                say: "TypeScript doesn't know what's in the column. The total should give numbers and the name text",
              },
              {
                code: 'const t: string[] = column([{ name: "a", total: 1 }], "total")',
                bad: true,
                say: "The totals can still come out as text",
              },
            ],
          },
          cases: [
            {
              when: "the rows are cities",
              after:
                'const cities = [{ city: "Solo" }, { city: "Bogor" }]\nconsole.log(column(cities, "city"))',
              expected: '["Solo","Bogor"]',
            },
          ],
          hints: [
            "It's read from the reading step, for a whole list of things",
            "The blanks stay the same. What changes is that rows is a list, and that you do it for every row",
            "column<T, K extends keyof T> takes rows, a T[], and field, a K. Map each row to row[field]",
          ],
        },
        {
          kind: "quiz",
          title: "Why so careful",
          question:
            "Object.keys lists the names in an object, so this would print 8 and 15. Why does TypeScript refuse prices[name]?",
          code: {
            lang: "tsx",
            src: "const prices = { tea: 8, cake: 15 }\n\nfor (const name of Object.keys(\n  prices\n)) {\n  console.log(prices[name])\n}",
          },
          options: [
            "name can be any text, not only tea and cake",
            "prices has no type written on it",
            "You can't read from an object with [ ]",
          ],
          answer: 0,
          why: "An object can have more fields than its type says, so Object.keys only promises text. Object.entries(prices) hands you name and value together. That's handier, but an extra field comes along there too",
        },
      ],
    },
    {
      slug: "states",
      title: "States that can't clash",
      summary: "Let one shared field tell the shapes apart",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "One dial, not three switches",
          body: "Three switches for loading, failed and done can all be on at once. A dial points at one thing. In types that's a union of shapes with one shared field, here `state`, and each shape only has what belongs to it. Check that field, and TypeScript knows which shape you hold. It's called a discriminated union.",
          figure: "dial",
          code: {
            lang: "tsx",
            src: `${PAGE}

function show(page: Page): string {
  if (page.state === "failed") {
    return page.reason
  }
  if (page.state === "done") {
    return page.names.join(", ")
  }
  return "Loading"
}`,
          },
        },
        {
          kind: "quiz",
          title: "All at once",
          question:
            "The page showed a spinner, an error and a list, all at the same time. What did TypeScript say about this?",
          code: {
            lang: "tsx",
            src: 'type Page = {\n  loading: boolean\n  error?: string\n  names?: string[]\n}\n\nconst page: Page = {\n  loading: true,\n  error: "No internet",\n  names: ["Ana"],\n}',
          },
          options: [
            "Error: loading has to be false when there are names",
            "Nothing, every mix fits this type",
            "Error: error and names can't both be there",
          ],
          answer: 1,
          why: "Each field is fine on its own, and nothing says which ones belong together. The rule was only in someone's head. With one state field it's in the type",
        },
        {
          kind: "write",
          title: "Uploading a photo",
          prompt:
            "A photo is waiting, sending or done, and that's in `state`. Only while sending is there a `percent`, a number. Only when it's done is there a `url`, which is text. Write `Upload`, so no other mix fits",
          lang: "ts",
          after:
            'const photos: Upload[] = [\n  { state: "waiting" },\n  { state: "sending", percent: 40 },\n  { state: "done", url: "/cat.png" },\n]\nconsole.log(photos.length)',
          solution:
            'type Upload =\n  | { state: "waiting" }\n  | { state: "sending"; percent: number }\n  | { state: "done"; url: string }',
          expected: "3",
          types: {
            probes: [
              {
                code: 'const u: Upload = { state: "done" }',
                bad: true,
                say: "A photo that's done without a url still fits",
              },
              {
                code: 'const u: Upload = { state: "sending" }',
                bad: true,
                say: "A photo that's sending without a percent still fits",
              },
              {
                code: 'const u: Upload = { state: "waiting", url: "/a.png" }',
                bad: true,
                say: "A photo that's still waiting can already have a url",
              },
              {
                code: 'const u: Upload = { state: "done", url: "/a.png", percent: 40 }',
                bad: true,
                say: "A photo that's done can still have a percent",
              },
              {
                code: 'const u: Upload = { state: "sending", percent: "40" }',
                bad: true,
                say: "percent still lets text in",
              },
              {
                code: 'const u: Upload = { state: "done", url: 5 }',
                bad: true,
                say: "url still lets a number in",
              },
              {
                code: 'const u: Upload = { state: "lost" }',
                bad: true,
                say: "state still lets other words in",
              },
            ],
          },
          hints: [
            "How many different shapes are there? Write each one down as if it were the only one",
            "The three have one field in common. The rest is only in the shape it belongs to",
            'Three shapes with | between them: { state: "waiting" }, one for sending with percent, and one for done with url',
          ],
        },
        {
          kind: "write",
          title: "What the page says",
          prompt:
            "Write the inside of `show`. A photo that's waiting says `Waiting`. One that's sending says how far it is, and one that's done says where it is, like in the output",
          lang: "ts",
          before: upload(),
          after:
            '}\n\nconsole.log(show({ state: "waiting" }))\nconsole.log(show({ state: "sending", percent: 40 }))\nconsole.log(show({ state: "done", url: "/cat.png" }))',
          solution:
            '  if (upload.state === "sending") return `${upload.percent}%`\n  if (upload.state === "done") return `See ${upload.url}`\n  return "Waiting"',
          expected: "Waiting\n40%\nSee /cat.png",
          cases: [
            {
              when: "it only just started sending",
              after:
                '}\n\nconsole.log(show({ state: "sending", percent: 0 }))\nconsole.log(show({ state: "done", url: "/dog.png" }))',
              expected: "0%\nSee /dog.png",
            },
          ],
          needs: NO_ANY,
          hints: [
            "TypeScript won't let you read upload.percent yet. When can you be sure it's there?",
            "Compare upload.state with a word. Inside that if, only one shape is left",
            'If the state is "sending", return percent with a % after it. If it\'s "done", return See and the url. What\'s left is waiting',
          ],
        },
        {
          kind: "sort",
          title: "Which mix is allowed",
          question: "Which of these is a `Page`?",
          code: { lang: "tsx", src: PAGE },
          groups: ["Fits", "Error"],
          items: [
            {
              text: '`{ state: "done", names: [] }`',
              group: 0,
              why: "An empty list is still a list. Nobody found, but done",
            },
            {
              text: '`{ state: "failed" }`',
              group: 1,
              why: "Whoever fails has to say why",
            },
            {
              text: '`{ state: "loading", reason: "Slow" }`',
              group: 1,
              why: "A reason belongs to another shape. TypeScript says so because it's written right here. Inside a variable it would slip through",
            },
            {
              text: '`{ state: "failed", reason: "" }`',
              group: 0,
              why: "Empty text is still text. Types say what kind of value it is, not if it's any good",
            },
            {
              text: '`{ state: "ready", names: ["Ana"] }`',
              group: 1,
              why: "The names are there, but ready isn't on the dial",
            },
            {
              text: '`{ state: "loading" }`',
              group: 0,
              why: "There's nothing else to say while it loads",
            },
          ],
          hint: "Find the shape with that state. Is everything there that it needs, and nothing else?",
        },
        {
          kind: "essay",
          title: "But booleans are simpler",
          question:
            "A teammate has `isLoading`, `isError` and `isDone` in one object, next to an optional `error` and an optional `data`. They say it's simpler than a union, and they'll be careful. Yesterday a customer saw an error on top of old data. What do you tell them?",
          points: [
            "Separate booleans and optional fields allow combinations that make no sense, like loading and failed at once, and TypeScript can't warn about them",
            "One shared field that names the state, with each shape holding only its own data, makes a wrong combination fail to compile, or lets TypeScript know which fields are there after a check",
          ],
          sample:
            "Three booleans make eight combinations, and only three of them make sense. Your type allows all eight, plus an error next to data, so TypeScript can't help and it all depends on everyone being careful every time. Put one field in there that says which state it is, and give each state only what belongs to it: an error when it failed, data when it's done. Then an error with old data doesn't compile, and after checking the state you can read the data without wondering if it's there.",
        },
      ],
    },
    {
      slug: "never",
      title: "Did I cover them all",
      summary: "Get an error for the case you forgot",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Clear the table",
          body: "Handle the cases one by one, and take each off the table. When all are done the table is empty, and TypeScript has a type for nothing left: `never`. So end by putting what's left in a variable of type `never`. With an empty table that's fine. A new case nobody handled is still lying there, doesn't fit, and you get an error.",
          code: {
            lang: "tsx",
            src: 'type Light = "red" | "green"\n\nfunction act(light: Light): string {\n  if (light === "red") return "Stop"\n  if (light === "green") return "Go"\n  const left: never = light\n  return left\n}',
          },
        },
        {
          kind: "quiz",
          title: "Money back",
          question:
            "Last week refunded was added to Status, and nobody touched label. What does someone who got their money back see?",
          code: {
            lang: "tsx",
            src: 'type Status =\n  "new" | "paid" | "refunded"\n\nfunction label(status: Status): string {\n  if (status === "new") return "Waiting"\n  return "Paid"\n}',
          },
          options: [
            "Nothing, TypeScript stops it",
            "undefined, there's no label for it",
            "Paid",
          ],
          answer: 2,
          why: "The last line catches everything that's left, also what didn't exist when it was written. It's a string, so TypeScript has no reason to complain",
        },
        {
          kind: "write",
          title: "A badge for everyone",
          prompt:
            "Write the inside of `badge`: new gives `Received`, paid gives `Paid` and sent gives `On its way`. When someone adds a status, TypeScript has to refuse this function until it has a badge too",
          lang: "ts",
          before: badge(),
          after:
            '}\n\nconsole.log(badge("new"))\nconsole.log(badge("paid"))\nconsole.log(badge("sent"))',
          solution:
            '  if (status === "new") return "Received"\n  if (status === "paid") return "Paid"\n  if (status === "sent") return "On its way"\n  const left: never = status\n  return left',
          expected: "Received\nPaid\nOn its way",
          types: {
            again: [
              {
                before: badge(' | "refunded"'),
                bad: true,
                say: "Someone added refunded, and TypeScript is fine with this. Handle all three, then say that nothing can be left",
              },
            ],
          },
          hints: [
            "If the last return catches everything, it catches new ones too. So none of the three can be the rest",
            "After three checks the table is empty. What type does status have there?",
            "Give each of the three its own if. Then put status in a const of type never, and return it",
          ],
        },
        {
          kind: "quiz",
          title: "A color from outside",
          question:
            "The server is newer than the page, and act gets blue from it. What happens in the browser?",
          code: {
            lang: "tsx",
            src: 'type Light = "red" | "green"\n\nfunction act(light: Light): string {\n  if (light === "red") return "Stop"\n  if (light === "green") return "Go"\n  const left: never = light\n  return left\n}',
          },
          options: [
            "It goes on, and act gives back blue",
            "It throws, because never can't hold a value",
            "TypeScript stops it before it gets there",
          ],
          answer: 0,
          why: "Types are gone when the code runs, and so is never. It helps you while you write, not the visitor. When a value comes from outside, throw an error in that last spot",
        },
        {
          kind: "write",
          title: "News about an order",
          prompt:
            "Write the inside of `news`: a sentence for each kind, like in the output. A new kind has to be an error here until it's handled. And when one slips in anyway, throw an error that says `Unknown update`",
          lang: "ts",
          before: news(),
          after:
            '}\n\nconsole.log(news({ kind: "paid", amount: 40 }))\nconsole.log(news({ kind: "sent", days: 2 }))\nconsole.log(news({ kind: "canceled" }))',
          solution:
            '  if (update.kind === "paid") return `Paid: ${update.amount}`\n  if (update.kind === "sent") return `Days to go: ${update.days}`\n  if (update.kind === "canceled") return "Canceled"\n  const left: never = update\n  throw new Error("Unknown update")',
          expected: "Paid: 40\nDays to go: 2\nCanceled",
          types: {
            again: [
              {
                before: news('\n  | { kind: "lost"; place: string }'),
                bad: true,
                say: "Someone added the kind lost, and TypeScript is fine with this. What type does update have when all kinds are handled?",
              },
            ],
          },
          cases: [
            {
              when: "a newer server sends the kind lost",
              after:
                '}\n\ntry {\n  console.log(news({ kind: "lost" }))\n} catch (error) {\n  console.log(error.message)\n}',
              expected: "Unknown update",
            },
          ],
          hints: [
            "Four things: three sentences, and a plan for what can't happen",
            "Check update.kind for each one. After that nothing is left, so say so in a type, and then throw",
            'Three ifs with a return each, then a const of type never that holds update, then throw new Error("Unknown update")',
          ],
        },
      ],
    },
    {
      slug: "unknown",
      title: "Don't trust, check",
      summary: "Look inside data from outside before you use it",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "A sealed parcel",
          body: "`JSON.parse` turns text from a server into a value. What's in there? `any` says: use it, whatever it is. `unknown` says: it's sealed, look first. `typeof` finds an object, but it says \"object\" for `null` too, an old mistake in JavaScript. `in` asks if a field is there. After each check TypeScript knows a bit more.",
          figure: "sealed",
          code: {
            lang: "tsx",
            src: 'const data: unknown = JSON.parse(\n  \'{"name":"Ana"}\'\n)\n\nif (\n  typeof data === "object" &&\n  data !== null &&\n  "name" in data &&\n  typeof data.name === "string"\n) {\n  console.log(data.name.length) // 3\n}',
          },
        },
        {
          kind: "quiz",
          title: "Because I say so",
          question:
            "as User tells TypeScript to treat the value as a User. But this server spells it nama. What happens?",
          code: {
            lang: "tsx",
            src: 'type User = { name: string }\n\nconst text = \'{"nama":"Ana"}\'\nconst user = JSON.parse(text) as User\nconsole.log(user.name.length)',
          },
          options: [
            "as throws an error, because the shape is wrong",
            "It crashes at user.name.length",
            "TypeScript says that nama isn't name",
          ],
          answer: 1,
          why: "as checks nothing. It tells TypeScript to believe you, and it's gone when the code runs. user.name is undefined, and undefined has no length",
        },
        {
          kind: "write",
          title: "What did you catch",
          prompt:
            "Anything can be thrown, so what `catch` gives you is `unknown`. Write the inside of `messageOf`: a real error gives its `message`, text gives itself, and all the rest gives `Something went wrong`. `error instanceof Error` tells if it's a real one",
          lang: "ts",
          before: "function messageOf(error: unknown): string {",
          after:
            '}\n\ntry {\n  throw new Error("No internet")\n} catch (error) {\n  console.log(messageOf(error))\n}\nconsole.log(messageOf("Too slow"))\nconsole.log(messageOf(404))',
          solution:
            '  if (error instanceof Error) return error.message\n  if (typeof error === "string") return error\n  return "Something went wrong"',
          expected: "No internet\nToo slow\nSomething went wrong",
          cases: [
            {
              when: "it gets null, or an error with other text",
              after:
                '}\n\nconsole.log(messageOf(null))\nconsole.log(messageOf(new Error("Sold out")))\nconsole.log(messageOf(undefined))',
              expected: "Something went wrong\nSold out\nSomething went wrong",
            },
            {
              when: "something was thrown that only looks like an error",
              after:
                '}\n\nconsole.log(messageOf({ message: "I am no error" }))',
              expected: "Something went wrong",
            },
          ],
          hints: [
            "Three kinds of things can come in, and you can only tell by looking",
            "The prompt has the check for a real error. For text you know one from Basic",
            "First instanceof Error, then typeof for a string, and at the end the sentence for all the rest",
          ],
        },
        {
          kind: "read",
          title: "Check once, at the door",
          body: "You don't want these checks on every page. Put them in one function that gives back `data is User`, a type guard. After a `true`, TypeScript treats it as a User. It believes you, like with `as`: a guard that forgets a field lets the wrong thing in. So check every field. For big shapes, people use a library that does it.",
          code: {
            lang: "tsx",
            src: 'type User = { name: string }\n\nfunction isUser(\n  data: unknown\n): data is User {\n  return (\n    typeof data === "object" &&\n    data !== null &&\n    "name" in data &&\n    typeof data.name === "string"\n  )\n}\n\nconst data: unknown = JSON.parse("5")\nif (isUser(data)) console.log(data.name)',
          },
        },
        {
          kind: "write",
          title: "Is this an order",
          prompt:
            "Write the inside of `isOrder`. It only says `true` when all of an Order is there, and each field holds the right kind",
          lang: "ts",
          before:
            "type Order = { name: string; total: number }\n\nfunction isOrder(data: unknown): data is Order {",
          after:
            '}\n\nfunction show(text: string): string {\n  const data: unknown = JSON.parse(text)\n  if (!isOrder(data)) return "Bad order"\n  return `${data.name}: ${data.total.toFixed(2)}`\n}\n\nconsole.log(show(\'{"name":"Ana","total":40}\'))\nconsole.log(show(\'{"name":"Ana","total":"40"}\'))\nconsole.log(show("null"))',
          solution:
            '  return (\n    typeof data === "object" &&\n    data !== null &&\n    "name" in data &&\n    typeof data.name === "string" &&\n    "total" in data &&\n    typeof data.total === "number"\n  )',
          expected: "Ana: 40.00\nBad order\nBad order",
          cases: [
            {
              when: "there's no name, a number for a name, or no object at all",
              after:
                '}\n\nconst tries: unknown[] = [\n  { total: 5 },\n  { name: 7, total: 5 },\n  { name: "Budi" },\n  "Budi",\n  { name: "Budi", total: 0 },\n]\nfor (const data of tries) console.log(isOrder(data))',
              expected: "false\nfalse\nfalse\nfalse\ntrue",
            },
          ],
          hints: [
            "Write down what has to be true: it's an object, it isn't null, and then two things about each field",
            "isUser does it for one field. An order has two, and one of them is a number",
            "Join it all with &&: object, not null, name in data and text, total in data and a number",
          ],
        },
        {
          kind: "sort",
          title: "Look, or go on",
          question: "Do you have to check this value while the code runs?",
          groups: ["Check it", "Trust the type"],
          items: [
            {
              text: "The answer of a server that promises to always send an `Order`",
              group: 0,
              why: "A promise isn't a check. The server can change, or answer with an error page",
            },
            {
              text: "A total your own function added up a line earlier",
              group: 1,
              why: "It was made in this code, and TypeScript followed it all the way",
            },
            {
              text: "Settings that your own app saved in the browser last year",
              group: 0,
              why: "An older version wrote them, maybe in another shape, and anyone can edit them there",
            },
            {
              text: "An order that went through `isOrder` when it came in",
              group: 1,
              why: "Someone looked once, at the door, and that's enough",
            },
            {
              text: "The page number in the address bar",
              group: 0,
              why: "Anyone can type anything there, and it's always text",
            },
            {
              text: "A list of cities, written in the code itself",
              group: 1,
              why: "TypeScript reads the list when it compiles, so it can't be something else later",
            },
          ],
          hint: "Did TypeScript see where this value was made, or does it come from outside?",
        },
      ],
    },
    {
      slug: "satisfies",
      title: "Check it, keep it exact",
      summary: "Check a value without losing what it is",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "The inspector",
          body: "A type after a colon is a new label over the old one, and TypeScript goes by that. If it says `Record<string, number>`, the names are forgotten. `satisfies` is an inspector. They check if the value fits, and leave its own label on. So a wrong value is an error, and the names in it are still known.",
          code: {
            lang: "tsx",
            src: "const prices = {\n  tea: 8,\n  cake: 15,\n} satisfies Record<string, number>\n\nprices.tea // a number\nprices.juice // error, there's no juice",
          },
        },
        {
          kind: "write",
          title: "All the pages",
          prompt:
            "Put both pages in `routes`, under the names `home` and `cart`. Each has to be a `Route`, so a page without `login` is an error. And a name that isn't there, like `routes.crat`, has to be an error too",
          lang: "ts",
          before: routes(),
          after:
            "console.log(routes.cart.path)\nconsole.log(routes.home.login)",
          solution:
            "const routes = {\n  home: home,\n  cart: cart,\n} satisfies Record<string, Route>",
          expected: "/cart\nfalse",
          types: {
            probes: [
              {
                code: "routes.crat",
                bad: true,
                say: "routes.crat is fine for TypeScript, and there's no such page",
              },
            ],
            again: [
              {
                before: routes('path: "/cart"'),
                bad: true,
                say: "A page without login still gets in. Nothing checks that they're Routes",
              },
              {
                before: routes("login: true"),
                after: "console.log(routes.home.login)",
                bad: true,
                say: "A page without a path still gets in. Check them against Route",
              },
            ],
          },
          cases: [
            {
              when: "the cart moved to /basket",
              before: routes('path: "/basket", login: true'),
              expected: "/basket\nfalse",
            },
          ],
          hints: [
            "Two wishes: check every page, and remember the names. A label after a colon does only one of them",
            "The inspector stands behind the object. What do they check it against? Names with a Route behind each",
            "const routes = an object with home and cart, then satisfies Record<string, Route>",
          ],
        },
        {
          kind: "read",
          title: "The type of a value",
          body: 'In a type, `typeof` takes the type of a value that\'s already there. Put `keyof` before it and you get its names: `keyof typeof prices` is `"tea" | "cake"`. Now the names are written in one place, the value itself. Add a drink there, and the type knows it too.',
          code: {
            lang: "tsx",
            src: 'const prices = {\n  tea: 8,\n  cake: 15,\n} satisfies Record<string, number>\n\ntype Prices = typeof prices\n// { tea: number; cake: number }\n\ntype Drink = keyof typeof prices\n// "tea" | "cake"',
          },
        },
        {
          kind: "write",
          title: "Only pages that exist",
          prompt:
            "`go` takes the name of a page. Write the type `PageName`, so a name that isn't in `pages` is an error. When someone adds a page, its name has to work right away",
          lang: "ts",
          before:
            'const pages = {\n  home: "/",\n  cart: "/cart",\n} satisfies Record<string, string>\n\nfunction go(name: PageName) {\n  console.log(`Going to ${pages[name]}`)\n}',
          after: 'go("cart")\ngo("home")',
          solution: "type PageName = keyof typeof pages",
          expected: "Going to /cart\nGoing to /",
          types: {
            probes: [
              {
                code: 'go("crat")',
                bad: true,
                say: "A page that isn't there still gets in",
              },
            ],
            again: [
              {
                before:
                  'const pages = {\n  home: "/",\n  cart: "/cart",\n  help: "/help",\n} satisfies Record<string, string>\n\nfunction go(name: PageName) {\n  console.log(`Going to ${pages[name]}`)\n}',
                after: 'go("help")',
                say: 'Someone added help to pages, and go("help") is an error. Get the names from pages itself',
              },
            ],
          },
          hints: [
            "The names are already written down once. Don't write them again",
            "pages is a value. First get its type, then the names in that type",
            "Two words before pages: the one for names, and the one for the type of a value",
          ],
        },
        {
          kind: "quiz",
          title: "A cup that's huge",
          question:
            "(typeof sizes)[number] is the type of any item in the list. Why is huge allowed?",
          code: {
            lang: "tsx",
            src: 'const sizes = ["small", "large"]\ntype Size = (typeof sizes)[number]\n\nconst cup: Size = "huge"',
          },
          options: [
            "To TypeScript it's a list of any text, because it can still grow",
            "[number] only checks how many items there are",
            "A const list can't be used in a type",
          ],
          answer: 0,
          why: 'const only keeps the name on this list. Someone could still push huge into it, so TypeScript calls every item text. Write as const behind the list, and it can never change: now Size is "small" | "large". This as hides nothing, it makes the type stricter',
        },
        {
          kind: "sort",
          title: "Label or inspector",
          question: "Where does the type go?",
          groups: ["After a colon", "With satisfies"],
          items: [
            {
              text: "`user` is `undefined` now, and a `User` after someone logs in",
              group: 0,
              why: "It changes later, so it needs the wide type from the start",
            },
            {
              text: "A table of colors, and its names become the type `Color`",
              group: 1,
              why: "Its own names have to stay known, and every color still gets checked",
            },
            {
              text: "The order that a function takes in",
              group: 0,
              why: "There's no value yet, only a promise of what will come",
            },
            {
              text: "A list that starts empty and fills up with orders",
              group: 0,
              why: "An empty list says nothing about what goes in later, so you have to",
            },
            {
              text: "Settings per page. A missing title is an error, and so is `settings.hoem`",
              group: 1,
              why: "Two wishes at once: check what's inside, and remember the exact names",
            },
          ],
          hint: "Is the value complete right here, and do you need its exact names later?",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The payment status",
      summary: "Model a payment so a wrong state is an error",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Paid, and also declined",
          body: "Last Friday a shop's page said Paid in green, with Card declined right under it. The customer called twice. And since refunds came in, those orders show as Paid too. The old code keeps a few booleans and trusts whatever the bank sends. You'll write it again, so that TypeScript refuses a wrong state.",
        },
        {
          kind: "write",
          title: "Every way it can be",
          prompt:
            "Write `Payment`. Its `status` is waiting, paid or failed. Only a paid one has an `amount`, a number, and a `receipt`, which is text. Only a failed one has a `reason`. No other mix fits",
          lang: "ts",
          after:
            'const payments: Payment[] = [\n  { status: "waiting" },\n  { status: "paid", amount: 40, receipt: "r-7" },\n  { status: "failed", reason: "Card declined" },\n]\nconsole.log(payments.length)',
          solution: PAYMENT,
          expected: "3",
          types: {
            probes: [
              {
                code: 'const p: Payment = { status: "paid", amount: 40, receipt: "r-7", reason: "Card declined" }',
                bad: true,
                say: "A payment can still be paid and declined at once",
              },
              {
                code: 'const p: Payment = { status: "paid", amount: 40 }',
                bad: true,
                say: "A paid one without a receipt still fits",
              },
              {
                code: 'const p: Payment = { status: "paid", receipt: "r-7" }',
                bad: true,
                say: "A paid one without an amount still fits",
              },
              {
                code: 'const p: Payment = { status: "paid", amount: "40", receipt: "r-7" }',
                bad: true,
                say: "amount still lets text in",
              },
              {
                code: 'const p: Payment = { status: "paid", amount: 40, receipt: 7 }',
                bad: true,
                say: "receipt still lets a number in",
              },
              {
                code: 'const p: Payment = { status: "failed" }',
                bad: true,
                say: "A failed one without a reason still fits",
              },
              {
                code: 'const p: Payment = { status: "failed", reason: 5 }',
                bad: true,
                say: "reason still lets a number in",
              },
              {
                code: 'const p: Payment = { status: "waiting", amount: 40 }',
                bad: true,
                say: "A waiting one can already have an amount",
              },
              {
                code: 'const p: Payment = { status: "lost" }',
                bad: true,
                say: "status still lets other words in",
              },
            ],
          },
          hints: [
            "Three shapes, each with only what belongs to it",
            "One field is in all three, and it holds one exact word in each",
            'Join three objects with |. The first is { status: "waiting" }, the others also have their own fields',
          ],
        },
        {
          kind: "write",
          title: "What the customer reads",
          prompt:
            "Write the inside of `message`: a sentence for each status, like in the output. Refunds come next month. When someone adds them to `Payment`, TypeScript has to refuse this function until it has a sentence for them",
          lang: "ts",
          before: `${PAYMENT}\n\nfunction message(payment: Payment): string {`,
          fold: PAYMENT,
          after:
            '}\n\nconsole.log(message({ status: "waiting" }))\nconsole.log(\n  message({ status: "paid", amount: 40, receipt: "r-7" })\n)\nconsole.log(\n  message({ status: "failed", reason: "Card declined" })\n)',
          solution:
            '  if (payment.status === "waiting") return "One moment"\n  if (payment.status === "paid") return `Paid ${payment.amount}`\n  if (payment.status === "failed") return payment.reason\n  const left: never = payment\n  return left',
          expected: "One moment\nPaid 40\nCard declined",
          types: {
            again: [
              {
                before: `${PAYMENT}${REFUNDED}\n\nfunction message(payment: Payment): string {`,
                bad: true,
                say: "Someone added refunded, and TypeScript is fine with this. Whoever got their money back reads the wrong sentence",
              },
            ],
          },
          cases: [
            {
              when: "someone paid 125, or has no money left",
              after:
                '}\n\nconsole.log(\n  message({ status: "paid", amount: 125, receipt: "r-8" })\n)\nconsole.log(\n  message({ status: "failed", reason: "No money left" })\n)',
              expected: "Paid 125\nNo money left",
            },
          ],
          hints: [
            "None of the three may be the rest, or refunds end up there",
            "Check the status for each one. Which type is left when all are handled?",
            "Three ifs that return, then a const of type never that holds payment",
          ],
        },
        {
          kind: "write",
          title: "What the bank sends",
          prompt:
            "When a payment worked, the bank sends an object with an `amount` and a `receipt`. Write the inside of `toPayment`: it makes a paid `Payment` of that. Anything else stays `waiting`. Nobody knows yet if the money went through, and who reads failed might pay twice",
          lang: "ts",
          before: `${PAYMENT}\n\nfunction toPayment(data: unknown): Payment {`,
          fold: PAYMENT,
          after:
            '}\n\nconst good = JSON.parse(\'{"amount":40,"receipt":"r-7"}\')\nconst wrong = JSON.parse(\'{"amount":"40","receipt":"r-7"}\')\nconst paid = toPayment(good)\nif (paid.status === "paid") console.log(paid.status, paid.amount, paid.receipt)\nconsole.log(toPayment(wrong).status)\nconsole.log(toPayment(null).status)',
          solution:
            '  if (\n    typeof data === "object" &&\n    data !== null &&\n    "amount" in data &&\n    typeof data.amount === "number" &&\n    "receipt" in data &&\n    typeof data.receipt === "string"\n  ) {\n    return {\n      status: "paid",\n      amount: data.amount,\n      receipt: data.receipt,\n    }\n  }\n  return { status: "waiting" }',
          expected: "paid 40 r-7\nwaiting\nwaiting",
          cases: [
            {
              when: "the receipt is missing, the answer is only text, or the amount is 0",
              after:
                '}\n\nconsole.log(toPayment({ amount: 40 }).status)\nconsole.log(toPayment({ amount: 40, receipt: 7 }).status)\nconsole.log(toPayment("ok").status)\nconsole.log(toPayment(undefined).status)\nconsole.log(toPayment({ amount: 0, receipt: "r-9" }).status)',
              expected: "waiting\nwaiting\nwaiting\nwaiting\npaid",
            },
          ],
          hints: [
            "Nothing about data is known yet. What has to be true before you may call it paid?",
            "An object, not null, and then both fields: are they there, and are they the right kind?",
            "One if with all the checks joined by &&. Inside it return the paid shape, with data.amount and data.receipt by name, because only those were checked. After it, the waiting one",
          ],
        },
        {
          kind: "write",
          title: "A color for each",
          prompt:
            "Make `colors`: orange for waiting, green for paid and red for failed. A status without a color has to be an error, also one that's added later, and so does a typo like `colors.piad`",
          lang: "ts",
          before: PAYMENT,
          fold: PAYMENT,
          after:
            "console.log(colors.waiting)\nconsole.log(colors.paid)\nconsole.log(colors.failed)",
          solution:
            'const colors: Record<Payment["status"], string> = {\n  waiting: "orange",\n  paid: "green",\n  failed: "red",\n}',
          expected: "orange\ngreen\nred",
          types: {
            probes: [
              {
                code: "colors.piad",
                bad: true,
                say: "colors.piad is fine for TypeScript",
              },
              {
                code: "const t: string = colors.paid",
                say: "A color should be text",
              },
              {
                code: "const n: 5 = colors.paid",
                bad: true,
                say: "A color can still be anything",
              },
            ],
            again: [
              {
                before: PAYMENT + REFUNDED,
                bad: true,
                say: "Someone added refunded, and nothing says it has no color. Get the names from Payment",
              },
            ],
          },
          hints: [
            "The list of names already exists, inside Payment",
            "You can ask a shape for the type of one of its fields. And you know the type for one value per name",
            'Payment["status"] is the list of names. Use it as the first part of a Record',
          ],
        },
        {
          kind: "write",
          title: "Change it safely",
          prompt:
            "Orders, customers and refunds all have an `id`, a number. Write one function, `change`, for all of them. It takes a row and only the fields that change, and gives back a new row of the same kind. A field that isn't there is an error, and so is an `id`. And if an `id` slips in anyway, the old one stays",
          lang: "ts",
          after:
            'const order = { id: 7, name: "Ana", total: 40 }\nconst next = change(order, { total: 25 })\nconsole.log(next.id, next.name, next.total)\nconsole.log(order.total)\n\nconst customer = { id: 1, city: "Bogor" }\nconsole.log(change(customer, { city: "Solo" }).city)',
          solution:
            'function change<T extends { id: number }>(\n  row: T,\n  changes: Partial<Omit<T, "id">>\n): T {\n  return { ...row, ...changes, id: row.id }\n}',
          expected: "7 Ana 25\n40\nSolo",
          types: {
            probes: [
              {
                code: "change(order, { id: 8 })",
                bad: true,
                say: "Someone can still change the id",
              },
              {
                code: "change(order, { totl: 5 })",
                bad: true,
                say: "A field with a typo still gets in",
              },
              {
                code: 'change(order, { total: "5" })',
                bad: true,
                say: "A total can still become text",
              },
              {
                code: "change(order, {}).name.toUpperCase()",
                say: "The row should come back with everything it had, also when nothing changes",
              },
              {
                code: "change(order, {}).city",
                bad: true,
                say: "The label is gone: the row comes back with fields it never had",
              },
              {
                code: 'change({ name: "Ana" }, {})',
                bad: true,
                say: "A row without an id still gets in",
              },
            ],
          },
          cases: [
            {
              when: "two fields change, or none",
              after:
                'const order = { id: 9, name: "Budi", total: 10 }\nconst both = change(order, { name: "Bud", total: 12 })\nconsole.log(both.id, both.name, both.total)\nconsole.log(change(order, {}).name, change(order, {}) === order)',
              expected: "9 Bud 12\nBudi false",
            },
            {
              when: "a form sends another id along",
              after:
                "const order = { id: 7, total: 40 }\nconst form = { id: 8, total: 25 }\nconst next = change(order, form)\nconsole.log(next.id, next.total)",
              expected: "7 25",
            },
          ],
          needs: NO_ANY,
          hints: [
            "The kind of row is only known when it's called, but every row has an id",
            "The changes are made from that same kind: without the id, and with every field optional",
            'change<T extends { id: number }> takes row, a T, and changes, a Partial of Omit<T, "id">. Return both unpacked in a new object, with the old id last',
          ],
        },
      ],
    },
  ],
})
