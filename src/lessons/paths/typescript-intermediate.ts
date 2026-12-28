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
  say: "any switches the checks off, and here you need them. You can write this without any",
}

// The checkpoint's type, which the learner writes in its second step.
const PAYMENT = `type Payment =
  | { status: "waiting" }
  | { status: "paid"; amount: number; receipt: string }
  | { status: "failed"; reason: string }`
const REFUNDED = `\n  | { status: "refunded"; amount: number; receipt: string; reason: string }`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "write types that turn a wrong state into an error before the code runs",
  needs: "TypeScript Basic and JavaScript Intermediate",
  lessons: [
    {
      slug: "function-types",
      title: "Function types",
      summary: "Describe a function that you pass to another function",
      blocks: [
        {
          kind: "read",
          title: "A function type says what goes in and comes out",
          body: "You can pass a function to another function, and in TypeScript that function needs a type too. A function type has the parameters on the left of `=>`, and on the right the type of the result. So `(price: number) => number` is a function that gets a number and returns a number.\n\nIn the code, `Change` is a name for that type. `show` accepts any function of this type and calls it with the price. `half` is one of them, so 20 becomes 10. In `half` you don't have to write a type for `price`, because `Change` already says that it's a number.\n\nA function that ignores one of its parameters is accepted too. And when nobody uses the result, you write `void` as the type on the right.",
          code: {
            lang: "tsx",
            src: "type Change = (price: number) => number\n\n// price is a number, says Change\nconst half: Change = (price) =>\n  price / 2\n\nfunction show(\n  price: number,\n  change: Change\n) {\n  return `Now ${change(price)}`\n}\nconsole.log(show(20, half)) // Now 10",
          },
        },
        {
          kind: "quiz",
          title: "Pass a function to a button",
          question:
            "`save` should run when someone presses the button. What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'function onPress(run: () => void) {\n  // Calls run on every press\n}\n\nconst save = () => "saved"\nonPress(save())',
          },
          options: [
            "Nothing, because `void` accepts anything",
            "Error: text isn't a function",
            "Error: `save` isn't allowed to return anything",
          ],
          answer: 1,
          why: "With the parentheses, `save()` runs right away, and `onPress` gets the text it returns. Text isn't a function. In JavaScript you'd only notice at the first press. `onPress(save)` passes the function itself, and that's fine. It does return text, but `void` only says that nobody uses the result",
        },
        {
          kind: "write",
          title: "Write the type of a function parameter",
          prompt:
            "`notify` gets a `message`, which is text, and `send`, a function that sends it. Write the first line of `notify`, up to and including its `{`. The function `send` gets text, and `notify` doesn't use what it returns",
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
                say: "send should also accept a function that returns something, because notify doesn't use the result",
              },
              {
                code: 'notify("a", "email")',
                bad: true,
                say: "send still accepts things that aren't functions",
              },
              {
                code: 'notify("a", (n: number) => {})',
                bad: true,
                say: "send still accepts a function that needs a number, but notify calls it with text",
              },
              {
                code: "notify(5 as number, email)",
                bad: true,
                say: "message still accepts a number",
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
            "There are two parameters. One is text, and the other is a function that gets text",
            "A function type looks like an arrow function, but with types instead of values. Change in the reading step is an example",
            "The type of send starts with its own parameter between parentheses. Then comes the arrow, and then the word for a result that nobody uses",
          ],
        },
        {
          kind: "write",
          title: "Write the type of a filter rule",
          prompt:
            "`pick` returns the orders that a rule accepts. The type `Rule` doesn't exist yet, so write it. A rule is a function that gets one order and says yes or no with `true` or `false`. The type for those two values is `boolean`",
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
                say: "A rule should be able to use every field of an order",
              },
              {
                code: "const r: Rule = (order: string) => true",
                bad: true,
                say: "Rule still accepts a function that needs text, but pick gives it an order",
              },
              {
                code: "const r: Rule = (order: Order) => order.name",
                bad: true,
                say: "Rule still accepts a function that returns a name. It has to return true or false",
              },
              {
                code: "const r: Rule = (order: Order) => order.total",
                bad: true,
                say: "Rule still accepts a function that returns a number. It has to return true or false",
              },
            ],
          },
          hints: [
            "Look at isBig. What does it get, and what does it return?",
            "filter calls the rule with one item, and needs true or false back. Now write that as a function type",
            "After type Rule = comes the parameter order with its type, between parentheses. Then the arrow, and then boolean",
          ],
        },
        {
          kind: "sort",
          title: "Which functions match the type",
          question:
            "A `Show` is called with a name and a number, and has to return text. Which of these functions can be a `Show`?",
          code: {
            lang: "tsx",
            src: "type Show = (\n  name: string,\n  at: number\n) => string",
          },
          groups: ["Fits", "Error"],
          items: [
            {
              text: "`(name, at) => name`",
              group: 0,
              why: "It gets both values and returns the name, which is text",
            },
            {
              text: "`(name, at) => at`",
              group: 1,
              why: "`at` is a number, so a number comes out. The type asks for text",
            },
            {
              text: "`(name) => name`",
              group: 0,
              why: "Ignoring the second value is allowed. `map` also passes an index to your function, and you usually leave it out",
            },
            {
              text: "`(name, at, list) => name`",
              group: 1,
              why: "It needs a third value, but a `Show` is only called with two",
            },
            {
              text: '`() => "Ana"`',
              group: 0,
              why: "Ignoring both values is allowed, and what it returns is text",
            },
            {
              text: "`(name) => name.length`",
              group: 1,
              why: "Ignoring the second value is allowed. But `name.length` is a number, and the type asks for text",
            },
          ],
          hint: "Can the function work with only a name and a number? And is the result text?",
        },
      ],
    },
    {
      slug: "read-errors",
      title: "Read long type errors",
      summary:
        "Find out what's wrong and where, when an error has several lines",
      blocks: [
        {
          kind: "read",
          title: "Start at the last line of an error",
          body: "An error about types can have several lines. The words to look for are `is not assignable to`. They mean \"doesn't fit in\". The type you gave comes before them, and the type that was asked for comes after them.\n\nEach next line looks deeper inside the value. Here, the first line says that a `Form` doesn't fit where a `User` is needed. The second says where the difference is: in the field `zip`, inside `address`. The last says what's wrong with it: `zip` is a number, and it should be a string.\n\nSo start at the last line to see what's wrong. Then go up, line by line, until you know where it is.",
          code: {
            lang: "error",
            src: "Argument of type 'Form' is not assignable to parameter of type 'User'.\n  The types of 'address.zip' are incompatible between these types.\n    Type 'number' is not assignable to type 'string'.",
          },
        },
        {
          kind: "quiz",
          title: "Read the error about an address",
          question:
            "You call `save(form)` and get this error. What do you do first?",
          code: {
            lang: "error",
            src: "Argument of type 'Form' is not assignable to parameter of type 'Order'.\n  Types of property 'address' are incompatible.\n    Property 'zip' is missing in type '{ city: string; }' but required in type 'Address'.",
          },
          options: [
            "Add a `zip` to the address in `form`",
            "Add an `address` to `form`",
            "Write the type `Order` on `form`",
          ],
          answer: 0,
          why: "The last line says that `zip` is missing in an object that does have a `city`. So the address is there, and only its `zip` isn't. Writing `Order` on `form` doesn't add a `zip`. You'd get the same error, only at the line where `form` is made",
        },
        {
          kind: "sort",
          title: "Decide what to do about each error",
          question: "What do you do first about each error?",
          groups: ["Fill it in", "Change it", "Check first"],
          items: [
            {
              text: "`Property 'zip' is missing in type 'Form' but required in type 'Address'.`",
              group: 0,
              why: "`Form` has no `zip` at all, and an `Address` can't be without one",
            },
            {
              text: "`Argument of type 'string | undefined' is not assignable to parameter of type 'string'.`",
              group: 2,
              why: "On the left it says text or `undefined`. So the value isn't always there",
            },
            {
              text: "`Type 'number' is not assignable to type 'string'.`",
              group: 1,
              why: "There is a value, but it's a number where text is needed",
            },
            {
              text: "`Expected 2 arguments, but got 1.`",
              group: 0,
              why: "The function needs two values, and the call only has one",
            },
            {
              text: "`'order.note' is possibly 'undefined'.`",
              group: 2,
              why: "Some orders have a note and others don't. An `if` or `??` handles both",
            },
            {
              text: '`Type \'"slow"\' is not assignable to type \'"normal" | "fast"\'.`',
              group: 1,
              why: "There is a speed, but `slow` isn't one of the words in the union",
            },
          ],
          hint: "Is a value missing, is the value wrong, or is it only there some of the time?",
        },
        {
          kind: "quiz",
          title: "Choose which side to fix",
          question:
            "TypeScript marks `title` in the object `dune` and asks: \"Did you mean to write 'titel'?\" What do you fix?",
          code: {
            lang: "tsx",
            src: 'type Book = {\n  titel: string\n  pages: number\n}\n\nconst dune: Book = {\n  title: "Dune",\n  pages: 412,\n}',
          },
          options: [
            "The object, because that's where the error is",
            "Nothing, because it's only a question",
            "The type, because that's where the typing mistake is",
          ],
          answer: 2,
          why: "TypeScript shows the error in the object, because that's where it compares the two. It only knows that `title` and `titel` differ, and not which one is right. You know that `titel` is the typing mistake, so you fix the type. If you follow the suggestion, every book gets the wrong name",
        },
        {
          kind: "write",
          title: "Fix a form one error at a time",
          prompt:
            'Make `shipment`, a `Shipment` with the data in `form`. Not every value in `form` has the right type. Try it with `form` itself first, and let each error show you what to change. `String(5)` turns a number into text, and `Number("5")` turns text into a number',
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
                say: "The type of shipment allows too much",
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
            "const shipment: Shipment = form gives an error. Its last line says what's wrong, and the line above it says where",
            "The first problem is in to. Make a new object, turn that value into text, and run the code again. Then you see the next error",
            "to gets the city, and a zip made with String. For items, use map on form.items and return an object with the name and Number(item.count)",
          ],
        },
      ],
    },
    {
      slug: "generics",
      title: "Generics",
      summary:
        "Write one function for many types, without losing the type of what goes in",
      blocks: [
        {
          kind: "read",
          title: "A generic keeps the type of what goes in",
          body: '`last` returns the last item of an array, whatever the items are. You could use the type `any` for that. But `any` switches the checks off, so TypeScript doesn\'t know what comes out.\n\nWith `<T>`, `last` becomes a generic. `T` is a type that\'s still blank, and every call fills it in. In `last(["Ana", "Bo"])` the items are strings, so `T` is `string` and a string comes out. TypeScript works that out by itself. A type can have a blank too: `Jar<string>` is a `Jar` with text in it.\n\nIn the drawing, the machine is the function, the pot is a value, and the label is its type. With `any` the label gets lost. With `<T>` it stays on.',
          figure: "blank",
          code: {
            lang: "tsx",
            src: 'function last<T>(list: T[]): T {\n  return list[list.length - 1]\n}\nconst name = last(["Ana", "Bo"]) // string\nconst score = last([90, 75]) // number\n\n// A type can have a blank too\ntype Jar<T> = { content: T }\nconst jam: Jar<string> = {\n  content: "jam",\n}',
          },
        },
        {
          kind: "quiz",
          title: "What any does to the last item",
          question: "This version of `last` uses `any`. What happens?",
          code: {
            lang: "tsx",
            src: 'function last(list: any[]): any {\n  return list[list.length - 1]\n}\n\nconst name = last(["Ana", "Budi"])\nconsole.log(name.toFixed(2))',
          },
          options: [
            "TypeScript reports an error, because text has no toFixed",
            "It prints Budi",
            "It runs, and then crashes on the last line",
          ],
          answer: 2,
          why: "`any` tells TypeScript not to check. `last` returns `any`, so `name` is `any` too, and you can write anything after it. When the code runs, `name` is the text Budi, and text has no `toFixed`. With `T`, `name` would be a string, and TypeScript would report the last line before the code runs",
        },
        {
          kind: "write",
          title: "Keep the type of the items",
          prompt:
            "`skipFirst` returns an array without its first item, with `list.slice(1)`. Write its first line, up to and including the `{`. The function has to work for arrays with any kind of item, and what comes out has the same type as what goes in",
          lang: "ts",
          after:
            '  return list.slice(1)\n}\n\nconst names = skipFirst(["Ana", "Budi"])\nconst scores = skipFirst([90, 75, 100])\nconsole.log(names[0].toUpperCase())\nconsole.log(scores[0] + scores[1])',
          solution: "function skipFirst<T>(list: T[]): T[] {",
          expected: "BUDI\n175",
          types: {
            probes: [
              {
                code: 'const t: string[] = skipFirst(["a"]); const n: number[] = skipFirst([1])',
                say: "An array of text should give an array of text back, and an array of numbers should give numbers back",
              },
              {
                code: "const b: boolean[] = skipFirst([true])",
                say: "skipFirst only accepts some kinds of arrays. It should work for items of every type",
              },
              {
                code: 'const n: number[] = skipFirst(["a"])',
                bad: true,
                say: "The type gets lost: an array of text can come out as an array of numbers",
              },
              {
                code: "skipFirst(5)",
                bad: true,
                say: "skipFirst still accepts things that aren't arrays",
              },
            ],
          },
          cases: [
            {
              when: "the array has other names",
              after:
                '  return list.slice(1)\n}\n\nconst names = skipFirst(["Citra", "Dodi"])\nconsole.log(names[0].toUpperCase())',
              expected: "DODI",
            },
          ],
          hints: [
            "You don't know the type of the items yet. It's only known when someone calls the function",
            "Look where last has its <T> in the reading step. After that, you can use T like any other type",
            "Write <T> right after skipFirst. The parameter list is an array of T, and so is what comes back",
          ],
        },
        {
          kind: "write",
          title: "Return the first item, if there is one",
          prompt:
            "A page greets the first person in line. Last week the line was empty, and the page crashed. Write the whole function `first`, for an array with any kind of item. It returns the first item. The return type has to say that there may not be one",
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
                say: "first should return the type of item that's in the array, or nothing",
              },
              {
                code: "const b: boolean | null | undefined = first([true])",
                say: "first only accepts some kinds of arrays. It should work for items of every type",
              },
              {
                code: 'const n: number | null | undefined = first(["a"])',
                bad: true,
                say: "The type gets lost: a number can come out of an array of text",
              },
              {
                code: 'first(["a"]).toUpperCase()',
                bad: true,
                say: "TypeScript doesn't warn people who forget the empty array. Say it in the return type",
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
              when: "first is called twice on the same array",
              after:
                'const line = ["Ana", "Budi"]\nconsole.log(first(line), first(line), line.length)',
              expected: "Ana Ana 2",
            },
          ],
          hints: [
            "What's in list[0] when the array is empty? TypeScript doesn't warn you about that, unless you turn on an extra setting. It thinks there's always an item",
            "So the return type needs two options. You know the sign for that from union types",
            "The function returns a T or undefined. Inside, return list[0] is enough",
          ],
        },
        {
          kind: "quiz",
          title: "Two parameters with the same T",
          question: "What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'function pair<T>(a: T, b: T): T[] {\n  return [a, b]\n}\n\npair("Ana", 5)',
          },
          options: [
            "Error: 5 isn't text",
            "Nothing, because T can be anything",
            "Nothing, because T becomes string | number",
          ],
          answer: 0,
          why: '`T` can be any type, but every call fills it in with one. Here the first value is "Ana", so `T` is `string`, and then `b` has to be a string too. When the two values may have different types, you need two blanks, like `<A, B>`',
        },
        {
          kind: "write",
          title: "Write a type for one page of any list",
          prompt:
            "A server sends long lists one page at a time. `items` is an array with the items on this page, and `total` is how many there are on all pages together. Write the type `Page`, so that it works for names, for prices and for any other kind of item",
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
                say: "A Page<string> still accepts a number in items",
              },
              {
                code: "const p: Page<boolean> = { items: [true], total: 1 }",
                say: "Page should also work for other kinds of items, like true and false",
              },
              {
                code: 'const p: Page<string> = { items: ["a"] }',
                bad: true,
                say: "A page without a total is still accepted",
              },
              {
                code: 'const p: Page<string> = { items: ["a"], total: "1" }',
                bad: true,
                say: "total still accepts text",
              },
              {
                code: 'const p: Page<string> = { items: "a", total: 1 }',
                bad: true,
                say: "items has to be an array, but it still accepts a single value",
              },
            ],
          },
          hints: [
            "Compare names and prices. What's the same in both types, and what's different?",
            "The part that's different is the blank. In a type it's in the same place as in a function, right after the name",
            "Write type Page<T> = with two fields. items is an array of T, and total is a number",
          ],
        },
        {
          kind: "quiz",
          title: "Use the result of an async function",
          question:
            "An `async` function returns a promise. `Promise` is a generic type, and between `<` and `>` is the type of the value that comes later. What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'async function load(): Promise<string> {\n  return "Ana"\n}\n\nconst name = load()\nconsole.log(name.toUpperCase())',
          },
          options: [
            "Nothing, because name is text",
            "Error: a Promise<string> has no toUpperCase",
            "Error: load gives back text, not a promise",
          ],
          answer: 1,
          why: "There's no `await`, so `name` is still the promise. `Promise<string>` is a promise for text, and a promise has no `toUpperCase`. With `await load()` you get the text itself. In JavaScript you'd only find this mistake when the code runs",
        },
      ],
    },
    {
      slug: "constraints",
      title: "Limit a generic with extends",
      summary: "Say what a type needs to have before your function accepts it",
      blocks: [
        {
          kind: "read",
          title: "extends says what T needs to have",
          body: 'Inside a generic function, `T` can still be any type. So TypeScript doesn\'t let you read `a.length`, because not every type has a `length`. With `extends` you limit which types are accepted. That limit is called a constraint.\n\n`T extends { length: number }` accepts every type that has a `length` with a number in it. Text has one, and so does an array. Inside `longest` you can now compare the two lengths.\n\n`T` is still the complete type, and not only the part with `length`. So `longest("Ana", "Bo")` returns a string, and you can use `toUpperCase` on it. The second call returns an array, so there you can use `push`.',
          code: {
            lang: "tsx",
            src: 'function longest<\n  T extends { length: number },\n>(a: T, b: T): T {\n  if (a.length > b.length) return a\n  return b\n}\n\nlongest("Ana", "Bo").toUpperCase() // text\nlongest([1, 2], [3]).push(4) // a list',
          },
        },
        {
          kind: "quiz",
          title: "Call longest with two numbers",
          question:
            "`longest` is the function from the reading step. What does `longest(10, 100)` do?",
          options: [
            "It returns 100, the longer one",
            "Error: a number has no length",
            "It returns 100, because it's bigger",
          ],
          answer: 1,
          why: "`T` has to have a `length`, and a number has none. TypeScript checks the constraint where you call the function. So you see the error at `longest(10, 100)`, where the mistake was made, and not somewhere inside `longest`",
        },
        {
          kind: "write",
          title: "Find the cheapest item of any array",
          prompt:
            "`cheapest` returns the cheapest item of an array, with all of its fields. It has to work for drinks, for houses and for everything else that has a `price`. Write its first line, up to and including the `{`",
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
                say: "Everything with a price should be accepted, and come back with all its fields",
              },
              {
                code: 'cheapest([{ name: "Tea" }])',
                bad: true,
                say: "Something without a price is still accepted",
              },
              {
                code: 'cheapest([{ price: "8" }])',
                bad: true,
                say: "A price that's text is still accepted",
              },
              {
                code: "cheapest([{ price: 1 }]).name",
                bad: true,
                say: "The type gets lost: you can read fields from the result that were never there",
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
            "Which field does the function read from every item? Every type that's accepted needs that field",
            "If the type is only { price: number }[], the result loses its name. So you need a T, and a constraint on it",
            "After cheapest comes <T extends { price: number }>. The parameter is an array of T, and one T comes back",
          ],
        },
        {
          kind: "quiz",
          title: "Return an object with only a price",
          question:
            "TypeScript doesn't accept `{ price: 0 }` here: \"Type '{ price: number; }' is not assignable to type 'T'\". Why not?",
          code: {
            lang: "tsx",
            src: "function cheapest<\n  T extends { price: number },\n>(list: T[]): T {\n  if (list.length === 0)\n    return { price: 0 }\n  return list[0]\n}",
          },
          options: [
            "T can have more fields, and this object doesn't have those",
            "0 doesn't count as a price",
            "An empty array isn't a T[]",
          ],
          answer: 0,
          why: "The constraint says what `T` has at least, and it can have more. When you call this with a menu, `T` also has a `name`, so the caller expects a name in the result. `{ price: 0 }` doesn't have one. For an empty array you can return `undefined`, and put that in the return type",
        },
        {
          kind: "write",
          title: "Leave out what's deleted",
          prompt:
            "Posts, users and comments all have a field `deleted`, which is `true` or `false`. Write one function `visible` that works for all of them. It gets an array and returns a new array with only the items that aren't deleted. Those keep all their fields",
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
                say: "Something without the field deleted is still accepted",
              },
              {
                code: 'visible([{ deleted: "no" }])',
                bad: true,
                say: "deleted still accepts text",
              },
              {
                code: "visible([{ deleted: true }])[0].name",
                bad: true,
                say: "The type gets lost: you can read fields from the result that were never there",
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
              when: "the old array is used again afterwards",
              after:
                'const posts = [\n  { title: "One", deleted: true },\n  { title: "Two", deleted: false },\n]\nconsole.log(visible(posts).length, posts.length)',
              expected: "1 2",
            },
          ],
          needs: NO_ANY,
          hints: [
            "Which field does your function read? Every type that's accepted needs that field",
            "An array goes in, and a shorter array with the same type comes out. You know a method that keeps only some of the items",
            "T extends an object with deleted: boolean. Inside, use filter on the array and keep an item when !item.deleted is true",
          ],
        },
      ],
    },
    {
      slug: "types-from-types",
      title: "Make types from other types",
      summary: "Reuse the fields of a type with Pick, Omit and Partial",
      blocks: [
        {
          kind: "read",
          title: "Pick, Omit and Partial change an existing type",
          body: 'When you write the same fields in two types, sooner or later someone changes one and forgets the other. So TypeScript lets you make a new type from one you already have.\n\n`Pick<Book, "title">` keeps only the fields you name. `Omit<Book, "id" | "title">` leaves those fields out and keeps the rest, so `Size` only has `pages`. `Partial<Book>` keeps every field and makes it optional. That\'s useful for changes, because there you only write what\'s different.\n\nWhen `Book` gets a new field, `Size` and `Changes` get it too. `Cover` doesn\'t, because it only has what you named. Watch your spelling in `Omit`: a field that doesn\'t exist gives no error, so a typing mistake leaves nothing out.',
          code: {
            lang: "tsx",
            src: 'type Book = {\n  id: number\n  title: string\n  pages: number\n}\n\ntype Cover = Pick<Book, "title">\ntype Size = Omit<Book, "id" | "title">\ntype Changes = Partial<Book>\n\nconst fix: Changes = { pages: 9 } // fine',
          },
        },
        {
          kind: "quiz",
          title: "Two types with the same fields",
          question:
            "Last week `User` got a `phone`. Since then, nobody's phone number gets saved. What did TypeScript say about this code?",
          code: {
            lang: "tsx",
            src: "type User = {\n  name: string\n  email: string\n  phone: string\n}\n\ntype UserForm = {\n  name: string\n  email: string\n}\n\nfunction save(form: UserForm) {\n  // Sends the form to the server\n}",
          },
          options: [
            "Error: UserForm has no phone",
            "Nothing, it doesn't know that the two types belong together",
            "Error: save doesn't use phone",
          ],
          answer: 1,
          why: "For TypeScript, `UserForm` is a type of its own that happens to look like `User`. Nothing connects the two, so nothing is wrong. When you make `UserForm` from `User`, a field that's added to `User` is in both right away",
        },
        {
          kind: "write",
          title: "Write the type for a sign-up form",
          prompt:
            "Someone who signs up has no `id` and no `joined` date yet, because the server makes those. Write the type `SignUp`, with all other fields of `User`. When someone adds a field to `User`, it has to be in `SignUp` too, without changing your line",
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
                say: "Someone without an email is still accepted",
              },
              {
                code: 'const s: SignUp = { id: 1, name: "Bo", email: "b" }',
                bad: true,
                say: "SignUp still accepts an id",
              },
              {
                code: 'const s: SignUp = { name: "Bo", email: "b", joined: "today" }',
                bad: true,
                say: "SignUp still accepts a joined date",
              },
            ],
            again: [
              {
                before: signUp("\n  phone: string"),
                bad: true,
                say: "When User gets a phone, SignUp doesn't get it. Name the fields that go, and not the ones that stay",
              },
              {
                before: signUp("\n  age: number"),
                after:
                  'const ana: SignUp = { name: "Ana", email: "a", age: 30 }',
                say: "When User gets an age, which is a number, SignUp doesn't accept it like that. Make SignUp from User",
              },
            ],
          },
          hints: [
            "SignUp is almost the same as User. Only two fields have to go",
            "One of the three types in the reading step leaves fields out. You can name more than one field, with a union",
            'Write Omit with two things between < and >: first User, and then the names "id" | "joined"',
          ],
        },
        {
          kind: "write",
          title: "Update a user with only the changes",
          prompt:
            "A settings page only sends the fields that changed. Write `update`. It gets a `user` and the `changes`, and returns a new user with those changes in it. The type of `changes` doesn't allow an `id`. But TypeScript only refuses an extra field when you write the object right there in the call. From a variable it can still get through, so make sure that the new user always keeps the old `id`",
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
                say: "An object without any changes should be accepted too",
              },
              {
                code: 'update({ id: 1, name: "a", city: "b" }, { id: 2 })',
                bad: true,
                say: "The changes still accept an id",
              },
              {
                code: 'update({ id: 1, name: "a", city: "b" }, { city: 5 })',
                bad: true,
                say: "The changes still accept a number for the city",
              },
              {
                code: 'const u: User = update({ id: 1, name: "a", city: "b" }, {})',
                say: "update should return a complete User",
              },
            ],
            again: [
              {
                before: user("\n  phone: string"),
                after:
                  'const ana = { id: 1, name: "Ana", city: "Bogor", phone: "1" }\nupdate(ana, { phone: "2" })',
                say: "When User gets a phone, update doesn't accept a new phone. Make the type of the changes from User",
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
            "Look at what changes can hold: some fields of User, or none, but never the id",
            "For the type you need two tools from the reading step, one inside the other. For the inside, think of how you copy an object and change a field",
            'changes is a Partial of Omit<User, "id">. Return a new object with ...user first, then ...changes, and the old id last',
          ],
        },
        {
          kind: "quiz",
          title: "Update a city with undefined",
          question: "What does this print?",
          code: {
            lang: "tsx",
            src: 'type User = {\n  name: string\n  city: string\n}\n\nfunction update(\n  u: User,\n  changes: Partial<User>\n) {\n  return { ...u, ...changes }\n}\n\nconst ana = {\n  name: "Ana",\n  city: "Bogor",\n}\nconst next = update(ana, {\n  city: undefined,\n})\nconsole.log(next.city)',
          },
          options: [
            "Bogor, because no city was given",
            "Nothing, TypeScript reports an error",
            "undefined, and TypeScript reports no error",
          ],
          answer: 2,
          why: "`{ city: undefined }` does have a field `city`, and its value is `undefined`. The three dots copy it too, so it replaces Bogor. `Partial` adds a `?`, and that allows both a missing field and the value `undefined`. TypeScript even thinks that `next.city` is text. So leave out the fields that didn't change. With the setting `exactOptionalPropertyTypes`, TypeScript does see the difference",
        },
        {
          kind: "sort",
          title: "Choose the right type for each job",
          question:
            "Each of these needs its own type, made from `User`. What do you use?",
          code: {
            lang: "tsx",
            src: "type User = {\n  id: number\n  name: string\n  photo: string\n  email: string\n  password: string\n}",
          },
          groups: ["Pick", "Omit", "Partial"],
          items: [
            {
              text: "A search page, where people fill in some of the fields or none",
              group: 2,
              why: "Every field can be used, and none of them has to be there",
            },
            {
              text: "A list of comments that shows the name and photo of every writer",
              group: 0,
              why: "It needs two of the five fields, so naming those two is enough",
            },
            {
              text: "A backup copy with everything except the password",
              group: 1,
              why: "Almost every field stays, so you name the one that goes. Remove it from the object itself too, because a type doesn't do that",
            },
            {
              text: "What strangers see of a user. A secret field that's added next year must never show up",
              group: 0,
              why: "When you name what may be seen, new fields stay out. Copy only those into the object too, because a type removes nothing",
            },
            {
              text: "A new user that the server hasn't given an id yet",
              group: 1,
              why: "It's the whole user, and only one field isn't there yet",
            },
          ],
          hint: "Do you name the fields that stay, do you name the ones that go, or can every field be missing?",
        },
      ],
    },
    {
      slug: "lookups",
      title: "Tables with Record",
      summary:
        "Give every name its own value, and hear about it when one is missing",
      blocks: [
        {
          kind: "read",
          title: "A Record has one value for every name",
          body: "Sometimes an object is a table, with one value for every name. Think of a price for every size. The type for that is `Record<Size, number>`: first the type of the names, and then the type of the values.\n\nIn the code, `Size` has two options, so `prices` needs a number for `small` and one for `large`. When you forget one, that's an error. Asking for a name that isn't in `Size` is an error too. `prices[size]` reads the field whose name is in the variable `size`. That's `large` here, so it prints 30.\n\nYou can also write `Record<string, number>`. Then every text is accepted as a name, so TypeScript can't tell you when a name is missing or wrong.",
          code: {
            lang: "tsx",
            src: 'type Size = "small" | "large"\n\nconst prices: Record<Size, number> = {\n  small: 20,\n  large: 30,\n}\n\nconst size: Size = "large"\nconsole.log(prices[size]) // 30',
          },
        },
        {
          kind: "quiz",
          title: "Ask for a size the shop doesn't have",
          question: "The shop has no size `medium`. What does this print?",
          code: {
            lang: "tsx",
            src: "const prices: Record<string, number> = {\n  small: 20,\n  large: 30,\n}\nconsole.log(prices.medium + 5)",
          },
          options: [
            "Nothing, TypeScript reports an error",
            "5, because medium counts as 0",
            "NaN, because medium is undefined",
          ],
          answer: 2,
          why: 'The type is `Record<string, number>`, so TypeScript believes that every name has a number, also `medium`. When the code runs, `prices.medium` is `undefined`. `undefined + 5` gives `NaN`, which means "not a number". The setting `noUncheckedIndexedAccess` makes TypeScript warn you here. But when you know the names, listing them is better',
        },
        {
          kind: "write",
          title: "Write a text for every status",
          prompt:
            "A page shows `Received` for the status `new`, `Paid` for `paid` and `On its way` for `sent`. Make `texts`, an object with the text for every status. When someone adds a status and forgets its text, TypeScript has to report an error",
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
                say: "TypeScript accepts texts.lost, but there's no such status",
              },
              {
                code: "const t: string = texts.paid",
                say: "TypeScript doesn't know that texts.paid is text",
              },
              {
                code: "const n: 5 = texts.paid",
                bad: true,
                say: "texts.paid can be used as a number, so its type allows too much",
              },
            ],
            again: [
              {
                before: statuses(' | "lost"'),
                after: "console.log(texts.new)",
                bad: true,
                say: "Someone added the status lost, and TypeScript doesn't say that its text is missing. Connect the type of texts to Status",
              },
            ],
          },
          cases: [
            {
              when: "the statuses come in another order",
              before: statuses("", '"sent", "new"'),
              expected: "On its way\nReceived",
            },
          ],
          hints: [
            "texts is a table with one value for every status",
            "The type after the colon needs two things: the type of the names, and the type of the values",
            "texts is a Record<Status, string>. The object has the fields new, paid and sent",
          ],
        },
        {
          kind: "write",
          title: "Count the orders of every city",
          prompt:
            "Customers can live anywhere, so nobody knows the names of the cities in advance. `counts` is a table that starts empty. Write the inside of `perCity`, so that `counts` holds the number of orders for every city. For the first order of a city there's no number yet, and TypeScript doesn't warn you about that",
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
            "Go through the orders. The name of the city is also the name of the field in counts",
            "What's in counts[city] when a city comes up for the first time? You know an operator that uses another value then",
            "For each order, take counts[order.city] ?? 0, add 1, and put the result back in counts[order.city]",
          ],
        },
        {
          kind: "sort",
          title: "Choose the type of the names",
          question:
            "What do you write first in the `Record`: a union with all the names, or `string`?",
          groups: ["A union", "Plain string"],
          items: [
            {
              text: "Opening hours for every day of the week",
              group: 0,
              why: "There are seven days, and you want to hear about it when one has no hours",
            },
            {
              text: "The score of every player, under a name they choose when they join",
              group: 1,
              why: "People can join under any name, so you can't write the list in advance",
            },
            {
              text: "A color for every status of an order. Next year there may be one more",
              group: 0,
              why: "The list can grow, but only in your code. And then a missing color should be an error",
            },
            {
              text: "How often each word is in a text",
              group: 1,
              why: "You only find out which words there are by reading the text",
            },
            {
              text: "The word Save in every language the app has",
              group: 0,
              why: "You decide which languages there are, and none of them may be forgotten",
            },
          ],
          hint: "Are the names written in your code, or do they only come in while the code runs?",
        },
      ],
    },
    {
      slug: "keyof",
      title: "Field names with keyof",
      summary: "Only accept the name of a field that exists",
      blocks: [
        {
          kind: "read",
          title: "keyof gives the names of the fields",
          body: 'A `Record` makes a type from names. `keyof` does the opposite: it takes the names out of a type, as a union. `keyof Order` is `"name" | "total"`. When someone adds a field to `Order`, its name is in the union right away.\n\nIn the code, `Field` is that union. So `"total"` is accepted for `sortBy`, and the typing mistake `"totl"` is an error.\n\nYou can also get the type of one field. For that you write the name of the field in square brackets, behind the type. `Order["total"]` is `number`. It looks like reading a field from an object, but here you ask the type `Order`, and what you get back is a type too.',
          code: {
            lang: "tsx",
            src: 'type Order = {\n  name: string\n  total: number\n}\n\n// "name" | "total"\ntype Field = keyof Order\n\ntype Total = Order["total"] // number\n\nconst sortBy: Field = "total" // fine\nconst oops: Field = "totl" // error',
          },
        },
        {
          kind: "write",
          title: "Let people choose a field",
          prompt:
            "On a page, people choose which field of an order they want to see. Write the first line of `cell`, up to and including its `{`. It gets an `order`, and `field`, the name of one of its fields. Any other name is an error. When `Order` gets a new field, that name has to be accepted right away",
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
                say: "A field name with a typing mistake is still accepted",
              },
              {
                code: 'cell({ name: "a" }, "name")',
                bad: true,
                say: "An object that isn't a complete Order is still accepted",
              },
            ],
            again: [
              {
                before: order("; city: string"),
                after:
                  '  return `${field}: ${order[field]}`\n}\n\ncell({ name: "a", total: 1, city: "Solo" }, "city")',
                say: "Order got the field city, but asking for city is an error. Take the names from Order itself",
              },
            ],
          },
          cases: [
            {
              when: "Budi has an order of 25",
              after:
                '  return `${field}: ${order[field]}`\n}\n\nconsole.log(cell({ name: "Budi", total: 25 }, "total"))',
              expected: "total: 25",
            },
          ],
          hints: [
            "There are two parameters: a whole order, and the name of one of its fields",
            "You could write the names as a union yourself. But then someone has to remember to add every new name",
            "The type of order is Order, and the type of field is keyof Order",
          ],
        },
        {
          kind: "quiz",
          title: "Use the total that read returns",
          question: "What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'type Order = {\n  name: string\n  total: number\n}\n\nfunction read(\n  order: Order,\n  field: keyof Order\n) {\n  return order[field]\n}\n\nconst total = read(\n  { name: "Ana", total: 40 },\n  "total"\n)\nconsole.log(total.toFixed(2))',
          },
          options: [
            "Nothing, because the total is a number",
            "Error: the result can also be text",
            "Error: order[field] isn't allowed",
          ],
          answer: 1,
          why: "The type of `field` is `keyof Order`, so `read` only knows that it's one of the names, and not which one. The result can be the value of any field: `string | number`. That you asked for `\"total\"` isn't part of the type. And text has no `toFixed`",
        },
        {
          kind: "read",
          title: "Remember which field was asked for",
          body: 'To remember which field was asked for, you give the name a blank of its own: `K extends keyof T`. `T` is the type of the object. `K` has to be one of its names, and every call fills in which one.\n\nIn the call `read(order, "total")`, `T` is the type of `order` and `K` is `"total"`. So TypeScript knows that the result is the value of `total`, a number, and `toFixed` is allowed. With `"name"` the result is text, so you can read its `length`. The last call is an error, because `order` has no field `totl`.\n\n`read` doesn\'t mention `Order` anywhere. `T` can be the type of any object, so it works for a customer or a product too.',
          code: {
            lang: "tsx",
            src: 'function read<T, K extends keyof T>(\n  thing: T,\n  field: K\n) {\n  return thing[field]\n}\n\nconst order = { name: "Ana", total: 40 }\nread(order, "total").toFixed(2) // number\nread(order, "name").length // text\nread(order, "totl") // error',
          },
        },
        {
          kind: "write",
          title: "Get one column of a table",
          prompt:
            "A table on a page shows one field of every row. Write `column`. It gets an array of rows and the name of a field, and returns an array with the value of that field for every row, in the same order. TypeScript has to know the type of those values. The name of a field that isn't there is an error",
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
                say: "A field name with a typing mistake is still accepted",
              },
              {
                code: 'const n: number[] = column([{ name: "a", total: 1 }], "total"); const t: string[] = column([{ name: "a", total: 1 }], "name")',
                say: "TypeScript doesn't know which type the values have. The column total should give numbers, and the column name should give text",
              },
              {
                code: 'const t: string[] = column([{ name: "a", total: 1 }], "total")',
                bad: true,
                say: "The column total can still come out as text",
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
            "It looks like read in the reading step, but now you do it for a whole array",
            "You need the same two blanks as in read. The first parameter is an array now, and you read the field from every row",
            "After column comes <T, K extends keyof T>. The parameters are rows, a T[], and field, a K. Use map to turn every row into row[field]",
          ],
        },
        {
          kind: "quiz",
          title: "Loop over the names in an object",
          question:
            "`Object.keys` gives an array with the names in an object, so this should print 8 and 15. Why doesn't TypeScript accept `prices[name]`?",
          code: {
            lang: "tsx",
            src: "const prices = { tea: 8, cake: 15 }\n\nfor (const name of Object.keys(\n  prices\n)) {\n  console.log(prices[name])\n}",
          },
          options: [
            "For TypeScript, name can be any text, not only tea and cake",
            "prices needs a type after its name first",
            "You can't read a field with square brackets",
          ],
          answer: 0,
          why: "An object can have more fields than its type says. That's why the type of `Object.keys(prices)` is `string[]`, and `name` can be any text. The type of `prices` only knows tea and cake. `Object.entries(prices)` gives you each name together with its value, so you don't have to look it up. If there's an extra field, it's in that list too",
        },
      ],
    },
    {
      slug: "states",
      title: "Discriminated unions",
      summary:
        "Give every state its own shape, so that a wrong combination is an error",
      blocks: [
        {
          kind: "read",
          title: "One field says which state it is",
          body: 'A page with a list is loading, has failed, or is done. With three booleans, nothing stops all three from being `true` at once. A union of shapes does. Every shape has the same field, here `state`, with its own text in it. The other fields are only in the shape they belong to. This is called a discriminated union.\n\nIn the code, `reason` is only in the failed shape. After the check `page.state === "failed"`, TypeScript knows which shape it is, so you can read `page.reason`. `join(", ")` makes one text of all the names, with commas in between.\n\nIn the drawing, the switches are the three booleans, and the dial is the field `state`.',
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
          title: "A page with three separate fields",
          question:
            "This page showed a spinner, an error and a list at the same time. What did TypeScript say about it?",
          code: {
            lang: "tsx",
            src: 'type Page = {\n  loading: boolean\n  error?: string\n  names?: string[]\n}\n\nconst page: Page = {\n  loading: true,\n  error: "No internet",\n  names: ["Ana"],\n}',
          },
          options: [
            "Error: loading has to be false when there are names",
            "Nothing, because every combination fits this type",
            "Error: error and names can't both be there",
          ],
          answer: 1,
          why: "Each field has a value of the right type. The type doesn't say which fields can't be there together, so TypeScript can't check it. With one field `state`, and a shape for every state, that rule is in the type, and this object would be an error",
        },
        {
          kind: "write",
          title: "Write the type of a photo upload",
          prompt:
            "The `state` of a photo is `waiting`, `sending` or `done`. While it's sending, there's also a `percent`, which is a number. When it's done, there's a `url`, which is text. Write the type `Upload`, so that every other combination is an error",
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
                say: "A photo that's done, but has no url, is still accepted",
              },
              {
                code: 'const u: Upload = { state: "sending" }',
                bad: true,
                say: "A photo that's sending, but has no percent, is still accepted",
              },
              {
                code: 'const u: Upload = { state: "waiting", url: "/a.png" }',
                bad: true,
                say: "A photo that's still waiting is accepted with a url",
              },
              {
                code: 'const u: Upload = { state: "done", url: "/a.png", percent: 40 }',
                bad: true,
                say: "A photo that's done is accepted with a percent",
              },
              {
                code: 'const u: Upload = { state: "sending", percent: "40" }',
                bad: true,
                say: "percent still accepts text",
              },
              {
                code: 'const u: Upload = { state: "done", url: 5 }',
                bad: true,
                say: "url still accepts a number",
              },
              {
                code: 'const u: Upload = { state: "lost" }',
                bad: true,
                say: "state still accepts other words, like lost",
              },
            ],
          },
          hints: [
            "How many states are there? Write a separate shape for each one",
            "All three shapes have the field state, with one exact text in it. The other fields are only in the shape they belong to",
            'Write three shapes with | between them. The first is { state: "waiting" }. The one for sending also has percent, and the one for done also has url',
          ],
        },
        {
          kind: "write",
          title: "Write a text for every state",
          prompt:
            "Write the inside of `show`. For a photo that's waiting, it returns `Waiting`. For one that's sending, it returns the percentage, like `40%`. For one that's done, it returns where the photo is, like `See /cat.png`",
          lang: "ts",
          before: upload(),
          after:
            '}\n\nconsole.log(show({ state: "waiting" }))\nconsole.log(show({ state: "sending", percent: 40 }))\nconsole.log(show({ state: "done", url: "/cat.png" }))',
          solution:
            '  if (upload.state === "sending") return `${upload.percent}%`\n  if (upload.state === "done") return `See ${upload.url}`\n  return "Waiting"',
          expected: "Waiting\n40%\nSee /cat.png",
          cases: [
            {
              when: "a photo has only just started sending",
              after:
                '}\n\nconsole.log(show({ state: "sending", percent: 0 }))\nconsole.log(show({ state: "done", url: "/dog.png" }))',
              expected: "0%\nSee /dog.png",
            },
          ],
          needs: NO_ANY,
          hints: [
            "TypeScript doesn't let you read upload.percent yet, because not every shape has it. When do you know for sure that it's there?",
            "Compare upload.state with a text in an if. Inside that if, only one shape is left",
            'If the state is "sending", return the percent with % behind it. If it\'s "done", return See and the url. Below that, only waiting is left',
          ],
        },
        {
          kind: "sort",
          title: "Which objects does the type accept",
          question: "Which of these objects can be a `Page`?",
          code: { lang: "tsx", src: PAGE },
          groups: ["Fits", "Error"],
          items: [
            {
              text: '`{ state: "done", names: [] }`',
              group: 0,
              why: "An empty array is still an array. The page is done, and it found nobody",
            },
            {
              text: '`{ state: "failed" }`',
              group: 1,
              why: "The shape for `failed` also needs a `reason`",
            },
            {
              text: '`{ state: "loading", reason: "Slow" }`',
              group: 1,
              why: "`reason` belongs to another shape. TypeScript refuses an extra field when the object is written right where the type is needed, like here",
            },
            {
              text: '`{ state: "failed", reason: "" }`',
              group: 0,
              why: "Empty text is still text. A type says which kind of value it is, and not if the value is useful",
            },
            {
              text: '`{ state: "ready", names: ["Ana"] }`',
              group: 1,
              why: "`names` is there, but `ready` isn't one of the three states",
            },
            {
              text: '`{ state: "loading" }`',
              group: 0,
              why: "This shape only has the field `state`, so nothing is missing",
            },
          ],
          hint: "Look for the shape with this state. Does the object have all of its fields, and no others?",
        },
        {
          kind: "essay",
          title: "Three booleans or one state",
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
      title: "Check every case with never",
      summary: "Get an error when your code forgets an option of a union",
      blocks: [
        {
          kind: "read",
          title: "never means that no option is left",
          body: "When you handle the options of a union one by one, fewer are left after every `if`. After the last one, nothing is left. TypeScript has a type for that: `never`. No value fits in it.\n\nIn the code, a `Light` is red or green, and both have already returned. So in the line with `left`, no option of `light` remains, and TypeScript accepts it.\n\nYou add this line for later. Say someone adds `\"yellow\"` to `Light` and forgets this function. Then yellow is still left after the two `if`s. It doesn't fit in `never`, so you get an error right in the function that has to change. Without this line, you'd have to remember every place yourself.",
          code: {
            lang: "tsx",
            src: 'type Light = "red" | "green"\n\nfunction act(light: Light): string {\n  if (light === "red") return "Stop"\n  if (light === "green") return "Go"\n  const left: never = light\n  return left\n}',
          },
        },
        {
          kind: "quiz",
          title: "A status that was added later",
          question:
            "Last week `refunded` was added to `Status`, and nobody changed `label`. What does a customer see who got their money back?",
          code: {
            lang: "tsx",
            src: 'type Status =\n  "new" | "paid" | "refunded"\n\nfunction label(status: Status): string {\n  if (status === "new") return "Waiting"\n  return "Paid"\n}',
          },
          options: [
            "Nothing, TypeScript reports an error",
            "undefined, because there's no label for it",
            "Paid",
          ],
          answer: 2,
          why: "The last line returns Paid for every status that isn't `new`. When it was written, that could only be `paid`. Now `refunded` ends up there too. The function still returns a string for every status, so for TypeScript nothing is wrong",
        },
        {
          kind: "write",
          title: "Give every status a badge",
          prompt:
            "Write the inside of `badge`. It returns `Received` for new, `Paid` for paid and `On its way` for sent. When someone adds a status, TypeScript has to report an error in this function until the new status has a badge too",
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
                say: "Someone added refunded, and TypeScript reports nothing. Check all three statuses, and then say that no other one can be left",
              },
            ],
          },
          hints: [
            "If the last return handles everything that's left, it also handles new statuses, and you never hear about them. So check all three",
            "After three checks, no option of status is left. Which type fits there?",
            "Give each of the three an if with a return. Then put status in a const of type never, and return that",
          ],
        },
        {
          kind: "quiz",
          title: "A value that isn't in the union",
          question:
            "The server is newer than the page, and sends `blue`. The page calls `act` with it. What happens in the browser?",
          code: {
            lang: "tsx",
            src: 'type Light = "red" | "green"\n\nfunction act(light: Light): string {\n  if (light === "red") return "Stop"\n  if (light === "green") return "Go"\n  const left: never = light\n  return left\n}',
          },
          options: [
            "The code goes on, and act returns blue",
            "It throws an error, because never can't hold a value",
            "TypeScript stops it before the call",
          ],
          answer: 0,
          why: "Types only exist while TypeScript checks your code. When the code runs they're gone, `never` too. So `left` simply holds blue, and `act` returns it. `never` helps you while you write code. For values from outside, throw an error in that last place",
        },
        {
          kind: "write",
          title: "Write a sentence for every update",
          prompt:
            "Write the inside of `news`: return a sentence for every `kind`, like in the output. When someone adds a kind to the type, TypeScript has to report an error here until it's handled. When an unknown kind still comes in while the code runs, throw an error with the message `Unknown update`",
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
                say: "Someone added the kind lost, and TypeScript reports nothing. Which type does update have when all kinds are handled?",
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
            "You need three sentences, and something at the end for a kind that isn't in the type",
            "Check update.kind for each of the three. After that no shape is left, so write that down as a type. Then throw the error",
            'Write three ifs with a return. Then a const of type never that holds update, and after that throw new Error("Unknown update")',
          ],
        },
      ],
    },
    {
      slug: "unknown",
      title: "Check data from outside",
      summary: "Use unknown and a type guard before you trust a value",
      blocks: [
        {
          kind: "read",
          title: "unknown makes you check a value first",
          body: "`JSON.parse` turns text from a server into a value, and TypeScript can't know what's in it. The type for that is `unknown`. You can only use such a value after checking what it is.\n\nThe code checks four things, joined with `&&`. `typeof null` is `\"object\"` too, an old mistake in JavaScript, so `null` needs a check of its own. `\"name\" in data` asks if there's a field `name`. The last check asks if it's text. After that, TypeScript allows `data.name.length`.\n\nYou can also write `as User`. That only tells TypeScript to believe you. In the drawing, the parcel is the value. `as User` puts a label on it without looking inside, and a check opens it first.",
          figure: "sealed",
          code: {
            lang: "tsx",
            src: 'const data: unknown = JSON.parse(\n  \'{"name":"Ana"}\'\n)\n\nif (\n  typeof data === "object" &&\n  data !== null &&\n  "name" in data &&\n  typeof data.name === "string"\n) {\n  console.log(data.name.length) // 3\n}',
          },
        },
        {
          kind: "quiz",
          title: "Use as on data from a server",
          question:
            "`as User` tells TypeScript to treat the value as a `User`. But this server calls the field `nama`. What happens?",
          code: {
            lang: "tsx",
            src: 'type User = { name: string }\n\nconst text = \'{"nama":"Ana"}\'\nconst user = JSON.parse(text) as User\nconsole.log(user.name.length)',
          },
          options: [
            "as throws an error, because the shape is wrong",
            "It crashes at user.name.length",
            "TypeScript reports that nama should be name",
          ],
          answer: 1,
          why: "`as` doesn't check anything. TypeScript believes you, and when the code runs, `as` is gone. The object has no field `name`, so `user.name` is `undefined`. Reading `length` from `undefined` throws an error",
        },
        {
          kind: "write",
          title: "Get a message from anything that's thrown",
          prompt:
            "You can throw any value, not only errors, so what you get in `catch` is `unknown`. Write the inside of `messageOf`. For a real error it returns the `message`, and for text it returns the text itself. For anything else it returns `Something went wrong`. You can check if it's a real error with `error instanceof Error`",
          lang: "ts",
          before: "function messageOf(error: unknown): string {",
          after:
            '}\n\ntry {\n  throw new Error("No internet")\n} catch (error) {\n  console.log(messageOf(error))\n}\nconsole.log(messageOf("Too slow"))\nconsole.log(messageOf(404))',
          solution:
            '  if (error instanceof Error) return error.message\n  if (typeof error === "string") return error\n  return "Something went wrong"',
          expected: "No internet\nToo slow\nSomething went wrong",
          cases: [
            {
              when: "it gets null, undefined, or an error with another message",
              after:
                '}\n\nconsole.log(messageOf(null))\nconsole.log(messageOf(new Error("Sold out")))\nconsole.log(messageOf(undefined))',
              expected: "Something went wrong\nSold out\nSomething went wrong",
            },
            {
              when: "an object only looks like an error",
              after:
                '}\n\nconsole.log(messageOf({ message: "I am no error" }))',
              expected: "Something went wrong",
            },
          ],
          hints: [
            "Three kinds of values can come in, and each needs its own answer. Check which one you have",
            "The check for a real error is in the prompt. The one for text you know from narrowing",
            "First an if with instanceof Error, then an if with typeof for a string. At the end, return the sentence for everything else",
          ],
        },
        {
          kind: "read",
          title: "Put the checks in a type guard",
          body: "You don't want to repeat these checks everywhere you use a user. So put them in one function, and call it where the data comes in. The return type `data is User` makes it a type guard. The function returns `true` or `false`, and after `true`, TypeScript treats `data` as a `User`.\n\nIn the code, the data is the number 5. `isUser` returns `false`, so nothing is printed.\n\nTypeScript doesn't check if the guard itself is right. It believes you, like with `as`. When you forget a field, wrong data gets through. So check every field. For big types, people use a library that does the checking.",
          code: {
            lang: "tsx",
            src: 'type User = { name: string }\n\nfunction isUser(\n  data: unknown\n): data is User {\n  return (\n    typeof data === "object" &&\n    data !== null &&\n    "name" in data &&\n    typeof data.name === "string"\n  )\n}\n\nconst data: unknown = JSON.parse("5")\nif (isUser(data)) console.log(data.name)',
          },
        },
        {
          kind: "write",
          title: "Check if the data is an order",
          prompt:
            "Write the inside of `isOrder`. It returns `true` only when `data` is an object with all the fields of an `Order`, and the value in each field has the right type",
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
              when: "the name is missing or a number, the total is missing, or it's only text",
              after:
                '}\n\nconst tries: unknown[] = [\n  { total: 5 },\n  { name: 7, total: 5 },\n  { name: "Budi" },\n  "Budi",\n  { name: "Budi", total: 0 },\n]\nfor (const data of tries) console.log(isOrder(data))',
              expected: "false\nfalse\nfalse\nfalse\ntrue",
            },
          ],
          hints: [
            "First write down everything that has to be true. It's an object, it isn't null, and then there are two checks for every field",
            "isUser in the reading step does this for one field. An Order has two, and one of them is a number",
            "Join all the checks with &&: it's an object, not null, name is in data and is text, total is in data and is a number",
          ],
        },
        {
          kind: "sort",
          title: "Which values need a check",
          question:
            "Do you have to check this value while the code runs, or can you trust its type?",
          groups: ["Check it", "Trust the type"],
          items: [
            {
              text: "The answer of a server that promises to always send an `Order`",
              group: 0,
              why: "The server can change, or answer with an error page. A promise doesn't prevent that",
            },
            {
              text: "A total that your own function added up one line earlier",
              group: 1,
              why: "It was made in this code, so TypeScript followed it from the start",
            },
            {
              text: "Settings that your own app saved in the browser last year",
              group: 0,
              why: "An older version of the app wrote them, maybe in another shape. And people can edit what's in their browser",
            },
            {
              text: "An order that went through `isOrder` when it came in",
              group: 1,
              why: "That function already looked at every field, so doing it again adds nothing",
            },
            {
              text: "The page number in the address bar",
              group: 0,
              why: "Anyone can type anything there, and it always comes in as text",
            },
            {
              text: "A list of cities, written in the code itself",
              group: 1,
              why: "TypeScript can read the whole list in your code, so it knows what's in there",
            },
          ],
          hint: "Did TypeScript see how this value was made, or does the value come from outside?",
        },
      ],
    },
    {
      slug: "satisfies",
      title: "Check a value with satisfies",
      summary: "Check a value against a type and still keep its exact type",
      blocks: [
        {
          kind: "read",
          title: "satisfies checks a value and keeps its exact type",
          body: "When you write a type after a colon, TypeScript only remembers that type. With `const prices: Record<string, number>`, every name is allowed. That there's only tea and cake is forgotten, so a typing mistake in a name isn't an error.\n\n`satisfies` comes after the value. It checks if the value fits the type, but the variable keeps its own exact type.\n\nIn the code, TypeScript checks that every value in `prices` is a number. Text for a price would be an error. It also still knows the two names. So `prices.tea` is a number, and `prices.juice` is an error, because there's no juice.",
          code: {
            lang: "tsx",
            src: "const prices = {\n  tea: 8,\n  cake: 15,\n} satisfies Record<string, number>\n\nprices.tea // a number\nprices.juice // error, there's no juice",
          },
        },
        {
          kind: "write",
          title: "Make an object with every page",
          prompt:
            "Make `routes`, an object with both pages, under the names `home` and `cart`. TypeScript has to report an error when one of them isn't a complete `Route`, for example when `login` is missing. A name that isn't there, like `routes.crat`, has to be an error too",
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
                say: "TypeScript accepts routes.crat, but there's no such page",
              },
            ],
            again: [
              {
                before: routes('path: "/cart"'),
                bad: true,
                say: "A page without login is still accepted. Nothing checks if the pages are Routes",
              },
              {
                before: routes("login: true"),
                after: "console.log(routes.home.login)",
                bad: true,
                say: "A page without a path is still accepted. Check the pages against Route",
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
            "TypeScript has to do two things: check every page, and remember the names. A type after a colon only does the first",
            "Put satisfies behind the object. The type after it is a table, with a Route for every name",
            "Write const routes = and an object with home and cart. Behind it comes satisfies Record<string, Route>",
          ],
        },
        {
          kind: "read",
          title: "Get the type of a value with typeof",
          body: 'You know `typeof` from checks like `typeof id === "number"`. Inside a type it does something else: it gives you the type of a variable that already exists. In the code, `typeof prices` is an object type with `tea` and `cake`, both numbers.\n\nWith `keyof` in front, you get the names in that type. Read `keyof typeof prices` from right to left: first the type of `prices`, and then its names. That\'s `"tea" | "cake"`.\n\nNow the names are only written once, in the object itself. When you add juice to `prices`, `Drink` accepts `"juice"` too. This needs the exact type that `satisfies` keeps. After a colon with `Record<string, number>`, `Drink` would be `string`.',
          code: {
            lang: "tsx",
            src: 'const prices = {\n  tea: 8,\n  cake: 15,\n} satisfies Record<string, number>\n\ntype Prices = typeof prices\n// { tea: number; cake: number }\n\ntype Drink = keyof typeof prices\n// "tea" | "cake"',
          },
        },
        {
          kind: "write",
          title: "Accept only pages that exist",
          prompt:
            "`go` gets the name of a page. Write the type `PageName`, so that a name that isn't in `pages` is an error. When someone adds a page to `pages`, its name has to be accepted right away",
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
                say: "The name of a page that doesn't exist is still accepted",
              },
            ],
            again: [
              {
                before:
                  'const pages = {\n  home: "/",\n  cart: "/cart",\n  help: "/help",\n} satisfies Record<string, string>\n\nfunction go(name: PageName) {\n  console.log(`Going to ${pages[name]}`)\n}',
                after: 'go("help")',
                say: 'Someone added help to pages, but go("help") is an error. Take the names from pages itself',
              },
            ],
          },
          hints: [
            "The names are already written in pages. You don't want to write them a second time",
            "pages is a value. First you need its type, and then the names in that type",
            "Two words come before pages: the one for the names, and then the one for the type of a value",
          ],
        },
        {
          kind: "quiz",
          title: "A size that isn't in the array",
          question:
            '`(typeof sizes)[number]` is the type of an item in the array `sizes`. Why does TypeScript accept `"huge"` here?',
          code: {
            lang: "tsx",
            src: 'const sizes = ["small", "large"]\ntype Size = (typeof sizes)[number]\n\nconst cup: Size = "huge"',
          },
          options: [
            "For TypeScript it's an array of any text, because it can still change",
            "[number] only checks how many items there are",
            "You can't make a type from an array",
          ],
          answer: 0,
          why: '`const` only means that `sizes` stays this same array. You can still push huge into it, so TypeScript gives every item the type `string`. When you write `as const` behind the array, TypeScript doesn\'t allow changes anymore, and `Size` becomes `"small" | "large"`. This is another `as` than in `as User`: it hides no mistakes, and makes the type more exact',
        },
        {
          kind: "sort",
          title: "Choose a colon or satisfies",
          question: "Where do you write the type?",
          groups: ["After a colon", "With satisfies"],
          items: [
            {
              text: "`user` is `undefined` now, and a `User` after someone logs in",
              group: 0,
              why: "The value changes later, so the variable needs the wider type from the start",
            },
            {
              text: "A table of colors. Its names become the type `Color`",
              group: 1,
              why: "TypeScript has to remember the exact names, and still look at every color",
            },
            {
              text: "The order that a function gets as its parameter",
              group: 0,
              why: "There's no value here yet. You only say what will come in",
            },
            {
              text: "An array that starts empty and fills up with orders",
              group: 0,
              why: "An empty array doesn't show what will be in it, so you have to say it",
            },
            {
              text: "Settings for every page. A missing title is an error, and so is `settings.hoem`",
              group: 1,
              why: "You want two things here: every page gets checked, and the exact names stay known",
            },
          ],
          hint: "Is the whole value already here, and do you need its exact names later?",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The payment status",
      summary:
        "Write the types and functions for payments, so a wrong state is an error",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "A payment that's paid and declined at once",
          body: "Last Friday, the page of a shop showed Paid in green, with Card declined right under it. The customer called twice. The shop also gives refunds now, and those orders still show Paid.\n\nThe old code keeps a few booleans and believes everything the bank sends. You write it again, so that TypeScript refuses a state that makes no sense.\n\nYou start with the type of a payment. Then you write the text for the customer, check what the bank sends, and choose a color for every status. At the end you write one function that changes orders, customers and refunds safely.",
        },
        {
          kind: "write",
          title: "Write the type of a payment",
          prompt:
            "The `status` of a payment is `waiting`, `paid` or `failed`. A paid one also has an `amount`, which is a number, and a `receipt`, which is text. A failed one has a `reason`, which is text. Write the type `Payment`, so that every other combination is an error",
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
                say: "A payment that's paid is accepted with a reason why it failed",
              },
              {
                code: 'const p: Payment = { status: "paid", amount: 40 }',
                bad: true,
                say: "A paid one without a receipt is still accepted",
              },
              {
                code: 'const p: Payment = { status: "paid", receipt: "r-7" }',
                bad: true,
                say: "A paid one without an amount is still accepted",
              },
              {
                code: 'const p: Payment = { status: "paid", amount: "40", receipt: "r-7" }',
                bad: true,
                say: "amount still accepts text",
              },
              {
                code: 'const p: Payment = { status: "paid", amount: 40, receipt: 7 }',
                bad: true,
                say: "receipt still accepts a number",
              },
              {
                code: 'const p: Payment = { status: "failed" }',
                bad: true,
                say: "A failed one without a reason is still accepted",
              },
              {
                code: 'const p: Payment = { status: "failed", reason: 5 }',
                bad: true,
                say: "reason still accepts a number",
              },
              {
                code: 'const p: Payment = { status: "waiting", amount: 40 }',
                bad: true,
                say: "A payment that's still waiting is accepted with an amount",
              },
              {
                code: 'const p: Payment = { status: "lost" }',
                bad: true,
                say: "status still accepts other words, like lost",
              },
            ],
          },
          hints: [
            "There are three statuses, and each one has its own fields. So write a shape for each",
            "All three shapes have the field status, with one exact text in it",
            'Write three shapes with | between them. The first is { status: "waiting" }, and the other two also have their own fields',
          ],
        },
        {
          kind: "write",
          title: "Write the text for the customer",
          prompt:
            "Write the inside of `message`: return a text for every status, like in the output. A failed payment shows its reason. Next month, refunds are added to `Payment`. TypeScript then has to report an error here until they have a text too",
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
                say: "Someone added refunded, and TypeScript reports nothing. Customers who got their money back would read the wrong text",
              },
            ],
          },
          cases: [
            {
              when: "someone paid 125, or a payment failed for another reason",
              after:
                '}\n\nconsole.log(\n  message({ status: "paid", amount: 125, receipt: "r-8" })\n)\nconsole.log(\n  message({ status: "failed", reason: "No money left" })\n)',
              expected: "Paid 125\nNo money left",
            },
          ],
          hints: [
            "If the last return handles everything that's left, refunds end up there too. So check all three statuses",
            "When all three are handled, no shape is left. You know a type for that",
            "Write three ifs with a return, and then a const of type never that holds payment",
          ],
        },
        {
          kind: "write",
          title: "Check what the bank sends",
          prompt:
            "When a payment worked, the bank sends an object with an `amount` and a `receipt`. Write the inside of `toPayment`. When `data` is such an object, it returns a paid `Payment` with those two values. For anything else it returns one that's `waiting`, and not `failed`. Nobody knows yet if the money arrived, and someone who reads failed might pay twice",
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
              when: "the receipt is missing or a number, the answer is only text, or the amount is 0",
              after:
                '}\n\nconsole.log(toPayment({ amount: 40 }).status)\nconsole.log(toPayment({ amount: 40, receipt: 7 }).status)\nconsole.log(toPayment("ok").status)\nconsole.log(toPayment(undefined).status)\nconsole.log(toPayment({ amount: 0, receipt: "r-9" }).status)',
              expected: "waiting\nwaiting\nwaiting\nwaiting\npaid",
            },
          ],
          hints: [
            "TypeScript knows nothing about data yet. What do you have to check before you can call it paid?",
            "It's an object and not null. And for both fields: is it there, and does it have the right type?",
            "Write one if with all the checks joined by &&. Inside, return the paid shape with data.amount and data.receipt. Below it, return the waiting one",
          ],
        },
        {
          kind: "write",
          title: "Choose a color for every status",
          prompt:
            "Make `colors`, an object with a color for every status: `orange` for waiting, `green` for paid and `red` for failed. A status without a color has to be an error, also when that status is only added later. A typing mistake like `colors.piad` has to be an error too",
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
                say: "TypeScript accepts colors.piad, but there's no such status",
              },
              {
                code: "const t: string = colors.paid",
                say: "TypeScript doesn't know that a color is text",
              },
              {
                code: "const n: 5 = colors.paid",
                bad: true,
                say: "A color can be used as a number, so its type allows too much",
              },
            ],
            again: [
              {
                before: PAYMENT + REFUNDED,
                bad: true,
                say: "Someone added refunded, and TypeScript doesn't say that its color is missing. Take the names from Payment",
              },
            ],
          },
          hints: [
            "The list of statuses already exists, inside Payment",
            "You know how to get the type of one field from another type. And you know a type for a table with one value for every name",
            'Payment["status"] is the union of all statuses. Use it as the first part of a Record',
          ],
        },
        {
          kind: "write",
          title: "Change any row without losing its id",
          prompt:
            "Orders, customers and refunds all have an `id`, which is a number. Write one function `change` for all of them. It gets a row and only the fields that change, and returns a new row with the same type. A field that isn't in the row is an error, and so is an `id`. When an `id` still gets in through a variable, the new row keeps the old one",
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
                say: "The changes still accept an id",
              },
              {
                code: "change(order, { totl: 5 })",
                bad: true,
                say: "A field name with a typing mistake is still accepted",
              },
              {
                code: 'change(order, { total: "5" })',
                bad: true,
                say: "The changes still accept text for the total",
              },
              {
                code: "change(order, {}).name.toUpperCase()",
                say: "The row should come back with all its fields, also when nothing changes",
              },
              {
                code: "change(order, {}).city",
                bad: true,
                say: "The type gets lost: you can read fields from the new row that were never there",
              },
              {
                code: 'change({ name: "Ana" }, {})',
                bad: true,
                say: "A row without an id is still accepted",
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
              when: "a form also sends another id",
              after:
                "const order = { id: 7, total: 40 }\nconst form = { id: 8, total: 25 }\nconst next = change(order, form)\nconsole.log(next.id, next.total)",
              expected: "7 25",
            },
          ],
          needs: NO_ANY,
          hints: [
            "The type of the row is only known when someone calls the function. But every row has an id",
            "Make the type of the changes from the type of the row: without the id, and with every field optional",
            'After change comes <T extends { id: number }>. row is a T, and changes is a Partial of Omit<T, "id">. Return a new object with both unpacked in it, and the old id last',
          ],
        },
      ],
    },
  ],
})
