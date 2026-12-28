import { defineLevel } from "../types"

// The start of merging two sorted lists. The learner writes it first and gets it back,
// folded, in the steps after that.
const MERGE_LOOP = `function merge(a, b) {
  const out = []
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      out.push(a[i])
      i = i + 1
    } else {
      out.push(b[j])
      j = j + 1
    }
  }`
const MERGE = `${MERGE_LOOP}
  while (i < a.length) {
    out.push(a[i])
    i = i + 1
  }
  while (j < b.length) {
    out.push(b[j])
    j = j + 1
  }
  return out
}`

// Who knows whom. Dodi and Eka only know each other.
const FRIENDS = `const friends = new Map()
friends.set("ana", ["budi", "cici"])
friends.set("budi", ["ana", "fani"])
friends.set("cici", ["ana", "fani"])
friends.set("fani", ["budi", "cici", "gita"])
friends.set("gita", ["fani"])
friends.set("dodi", ["eka"])
friends.set("eka", ["dodi"])`

// What the learner writes in the checkpoint, for the step after it.
const COUNT_ALL = `function countAll(place) {
  let total = place.objects
  for (const part of place.inside) {
    total = total + countAll(part)
  }
  return total
}`

// Two ways from Ana to Eka: over Budi, or the long way around.
const CIRCLE = `const friends = new Map()
friends.set("ana", ["budi", "cici"])
friends.set("budi", ["ana", "eka"])
friends.set("cici", ["ana", "dodi"])
friends.set("dodi", ["cici", "eka"])
friends.set("eka", ["dodi", "budi"])

`
const DISTANCE = `function distance(start, goal) {
  const steps = new Map()
  steps.set(start, 0)
  const line = [start]
  let turn = 0
  while (turn < line.length) {
    const name = line[turn]
    turn = turn + 1
    for (const friend of friends.get(name)) {`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "pick a stack, a queue, a Map, a tree or a graph for a problem, and search it in few steps",
  needs: "Algorithms Basic",
  lessons: [
    {
      slug: "last-in-first-out",
      title: "Stacks",
      summary: "Keep things in a pile where the newest one comes out first",
      blocks: [
        {
          kind: "read",
          title: "A stack gives back the newest item first",
          body: "A stack is a list where you only add and remove at one end, called the top. So the item you added last is the first one to come out. People call this last in, first out. It works like a pile of plates: a new plate goes on top, and you take plates from the top too.\n\nIn JavaScript an array can be a stack, with its end as the top. `push` adds an item there. `pop` removes the last item and gives it back to you. Each takes one step, however long the array is.\n\nThe code below is the undo of a text editor, with every change on a stack. The last change was the photo, so `pop` gives that back, and the two older changes stay.",
          code: {
            lang: "js",
            src: 'const pile = ["type hello", "make it bold"]\npile.push("paste a photo")\n\nconsole.log(pile.pop()) // paste a photo\nconsole.log(pile) // ["type hello","make it bold"]',
          },
        },
        {
          kind: "write",
          title: "Undo the last change",
          prompt:
            "`history` is a stack with the older versions of a text. Before every change, the editor pushes the text as it was. Write the inside of `undo`: take the newest version off the stack and return it. When there's nothing left to undo, return `text` as it is",
          lang: "js",
          before: "function undo(text, history) {",
          after:
            '}\n\nconst history = ["", "Hello"]\nconsole.log(undo("Hello world", history))\nconsole.log(history.length)',
          solution:
            "  if (history.length === 0) return text\n  return history.pop()",
          expected: "Hello\n1",
          cases: [
            {
              when: "there's nothing to undo",
              after: '}\n\nconsole.log(undo("Hi", []))',
              expected: "Hi",
            },
            {
              when: "the old text was empty",
              after:
                '}\n\nconst history = [""]\nconsole.log(undo("H", history).length)',
              expected: "0",
            },
          ],
          hints: [
            "There are two situations: the stack still has a version in it, or it's empty",
            "Check first if the stack is empty, by looking at how long history is. If it isn't, use the method that takes the last item off and gives it back",
            "If history.length is 0, return text. After that, return history.pop()",
          ],
        },
        {
          kind: "trace",
          title: "The back button is a stack",
          prompt:
            "A browser keeps the pages behind you in the array `back`. You open three pages, press Back, open one more and press Back twice. Fill in the values",
          code: {
            lang: "js",
            src: 'const back = []\nlet page = "home"\nback.push(page)\npage = "shoes"\nback.push(page)\npage = "cart"\npage = back.pop()\nback.push(page)\npage = "sale"\npage = back.pop()\npage = back.pop()',
          },
          watch: ["page", "back.length"],
          asks: [
            {
              line: 5,
              value: "back.length",
              why: "Every `push` puts one page on the stack, and this is the second `push`",
            },
            {
              line: 7,
              value: "page",
              why: "`pop` takes off the page that was pushed last. The one below it stays",
            },
            {
              line: 10,
              value: "page",
              why: "Before you opened the last page, the page you were on was pushed again. `pop` gives back the one that was pushed last",
            },
            {
              line: 11,
              value: "page",
              why: "The line before this one took the top page off. So `pop` now gets the page that was under it, and that one was pushed first",
            },
          ],
        },
        {
          kind: "read",
          title: "Match brackets with a stack",
          body: "Code editors warn you when a bracket is never closed, or closed in the wrong order. They can check that with a stack. The bracket you opened last has to be closed first, and the top of a stack is always the newest one.\n\nSo the check reads the code from left to right. An opening bracket goes on the stack. At a closing bracket, it takes the top one off and compares: `)` needs a `(`, and `]` needs a `[`. If they don't match, the code is wrong. At the end the stack has to be empty, because anything left was never closed.\n\nIn the drawing, each plate is one opening bracket, and the pile is the stack. The last picture shows code with a mistake.",
          figure: "brackets",
        },
        {
          kind: "write",
          title: "Check if the brackets match",
          prompt:
            "`closes` returns `true` when every bracket in `code` is closed in the right order. A `for` loop with `of` also works on a text, and then `sign` is one character at a time. The loop already puts opening brackets on `pile`. Write what happens at a closing bracket: take the top one off, and return `false` when it isn't the opening bracket that belongs to this one. `partner` gives you that bracket",
          lang: "js",
          before:
            'function partner(sign) {\n  if (sign === ")") return "("\n  return "["\n}\n\nfunction closes(code) {\n  const pile = []\n  for (const sign of code) {\n    if (sign === "(" || sign === "[") pile.push(sign)\n    if (sign === ")" || sign === "]") {',
          after:
            '    }\n  }\n  return pile.length === 0\n}\n\nconsole.log(closes("list[(a + b)]"))\nconsole.log(closes("list[(a + b])"))',
          solution:
            "      const last = pile.pop()\n      if (last !== partner(sign)) return false",
          expected: "true\nfalse",
          cases: [
            {
              when: "one bracket is never closed",
              after:
                '    }\n  }\n  return pile.length === 0\n}\n\nconsole.log(closes("(a + (b)"))',
              expected: "false",
            },
            {
              when: "the text starts with a closing bracket",
              after:
                '    }\n  }\n  return pile.length === 0\n}\n\nconsole.log(closes("]a["))',
              expected: "false",
            },
            {
              when: "a round bracket is closed while a square one is still open",
              after:
                '    }\n  }\n  return pile.length === 0\n}\n\nconsole.log(closes("([)[])"))',
              expected: "false",
            },
            {
              when: "there are two pairs next to each other",
              after:
                '    }\n  }\n  return pile.length === 0\n}\n\nconsole.log(closes("(a)[b]"))',
              expected: "true",
            },
          ],
          hints: [
            "At a closing bracket you only need to know one thing: which bracket was opened last?",
            "pop gives you the top of the pile, or undefined when the pile is empty. Compare that with what partner gives you for this sign",
            "Keep pile.pop() in a const. If it's not the same as partner(sign), return false",
          ],
        },
        {
          kind: "quiz",
          title: "Count the brackets without a stack",
          question:
            "Someone checks brackets without a stack. They only count: there have to be as many ( as ), and as many [ as ]. Which wrong text does that check say is fine?",
          options: ["((a)", "([a)]", "[a]]"],
          answer: 1,
          why: "`([a)]` has one of each bracket, so the counts are equal. But the round bracket is closed while the square one inside it is still open. Counting can't see that, because it doesn't know the order. A stack does. The other two texts have a bracket too many, so counting finds those",
        },
      ],
    },
    {
      slug: "first-in-first-out",
      title: "Queues",
      summary:
        "Handle things in the order they came, without moving the whole line",
      blocks: [
        {
          kind: "read",
          title: "A queue gives back the oldest item first",
          body: "A queue is a list where new items join at the back and leave from the front. So the one that came first is helped first: first in, first out. A kitchen works like that with its orders.\n\nAn array can do it: `push` adds at the back, and `shift` removes the first item and gives it back. But then every other item moves one slot forward. With 100,000 orders, one `shift` can take 99,999 moves. JavaScript engines have tricks for short arrays, but you can't count on them for long ones.\n\nThere's a way without moving: leave everybody in the array, and keep the slot of the next order in a variable. In the drawing the ants are the orders, and the flag is that variable.",
          figure: "line",
          code: {
            lang: "js",
            src: 'const line = ["ana", "budi", "eka"]\nconsole.log(line.shift()) // ana\nconsole.log(line) // ["budi","eka"]',
          },
        },
        {
          kind: "write",
          title: "Serve orders without moving them",
          prompt:
            "`line` holds the orders and never gets shorter. `turn` is the slot of the next order. Write the inside of `serve`: return the order whose turn it is, and make `turn` point to the next slot. When every order has had its turn, return `nobody`. More orders can still join later. We also run it with 1,000 orders and count the steps, so don't use `shift`",
          lang: "js",
          before:
            'const line = ["soup", "rice"]\nlet turn = 0\n\nfunction serve() {',
          after:
            '}\n\nconsole.log(serve())\nline.push("tea")\nconsole.log(serve())\nconsole.log(serve())\nconsole.log(serve())',
          solution:
            '  if (turn === line.length) return "nobody"\n  const order = line[turn]\n  turn = turn + 1\n  return order',
          expected: "soup\nrice\ntea\nnobody",
          cases: [
            {
              when: "nobody ordered yet",
              before: "const line = []\nlet turn = 0\n\nfunction serve() {",
              after:
                '}\n\nconsole.log(serve())\nline.push("cake")\nconsole.log(serve())',
              expected: "nobody\ncake",
            },
          ],
          work: {
            when: "1,000 orders",
            data: "const line = Array.from({ length: 1000 }, (_, i) => `order ${i}`)\nlet turn = 0",
            before: "function serve() {",
            after:
              '}\n\nlet last = ""\nlet now = serve()\nwhile (now !== "nobody") {\n  last = now\n  now = serve()\n}\nconsole.log(last)',
            expected: "order 999",
            enough: 1000,
            most: 5000,
          },
          hints: [
            "The array stays the same. Which variable has to change when an order is done?",
            "Read the order in slot turn before you change turn, or you skip one. And what is turn when there are no orders left?",
            "If turn is line.length, return nobody. Keep line[turn] in a const, add 1 to turn, and return the const",
          ],
        },
        {
          kind: "sort",
          title: "Choose between a stack and a queue",
          question:
            "In which order do these have to come out? Choose what fits each situation",
          groups: ["Stack", "Queue"],
          items: [
            {
              text: "Five people send something to the office printer at almost the same time",
              group: 1,
              why: "Everyone expects to get their pages in the order they sent them, so the oldest one is printed first",
            },
            {
              text: "You press back to see the page you were on before this one",
              group: 0,
              why: "You want the page you left most recently, and only after that the ones before it",
            },
            {
              text: "Chat messages are waiting on a phone that's offline, and are sent when it's online again",
              group: 1,
              why: "The oldest message has to be sent first, or the answers arrive before the questions",
            },
            {
              text: "A function calls a function, which calls another one. Each has to finish before its caller goes on",
              group: 0,
              why: "The function that was called last is done first, and only then the one that called it can go on",
            },
            {
              text: "A window opens on top of another one, and Escape closes one at a time",
              group: 0,
              why: "The newest window lies on top, so it has to close before you can reach the older one",
            },
            {
              text: "A video site makes small versions of every upload, and new uploads keep coming in all day",
              group: 1,
              why: "If the newest upload always went first, an old one could wait forever",
            },
          ],
          hint: "Which one has to come out first: the one that has waited longest, or the newest one?",
        },
        {
          kind: "quiz",
          title: "Run the queue for a whole year",
          question:
            "A shop uses your `line` and `turn` for a year and never restarts the program. What goes wrong?",
          options: [
            "turn becomes too big to use as a slot number",
            "New orders wait longer and longer for their turn",
            "All the orders of that year are still in the array",
          ],
          answer: 2,
          why: "`serve` never removes an order, so the array gets longer with every order and takes up more and more memory. That's the price of not moving anything. Serving still takes one step, so nobody waits longer. Queues in real programs now and then throw away the part that's done, all at once",
        },
        {
          kind: "write",
          title: "Let programs take turns",
          prompt:
            "A computer runs many programs by giving each one a short turn. A program that isn't done yet joins the back of the queue again. `left` is how many turns a job still needs. Write what happens in one turn: `left` goes down by 1. If the job still needs turns, put it at the back of `line`. If not, print its `name`",
          lang: "js",
          before:
            'const line = [\n  { name: "music", left: 2 },\n  { name: "clock", left: 1 },\n  { name: "video", left: 3 },\n]\nlet turn = 0\nwhile (turn < line.length) {\n  const job = line[turn]\n  turn = turn + 1',
          after: "}\nconsole.log(`${line.length} turns`)",
          solution:
            "  job.left = job.left - 1\n  if (job.left > 0) {\n    line.push(job)\n  } else {\n    console.log(job.name)\n  }",
          expected: "clock\nmusic\nvideo\n6 turns",
          cases: [
            {
              when: "all three need the same number of turns",
              before:
                'const line = [\n  { name: "a", left: 2 },\n  { name: "b", left: 2 },\n  { name: "c", left: 2 },\n]\nlet turn = 0\nwhile (turn < line.length) {\n  const job = line[turn]\n  turn = turn + 1',
              expected: "a\nb\nc\n6 turns",
            },
          ],
          hints: [
            "First the job uses its turn, so left changes. After that there are two possibilities",
            "The back of the queue is the end of the array. The loop checks line.length before every round, so it also reaches jobs you add now",
            "Subtract 1 from job.left. If it's still more than 0, push the job to line. If not, print job.name",
          ],
        },
      ],
    },
    {
      slug: "by-name",
      title: "Look things up with a Map",
      summary: "Count, group and combine data by name or id",
      blocks: [
        {
          kind: "read",
          title: "A Map keeps a value for every key",
          body: 'A `Set` only knows if a value is in it. Often you want to keep something with it, like how many of a product you have. That\'s what a `Map` is for. You may know it from hash tables. Every entry has a key, like a label on a drawer, and a value, which is what\'s in the drawer.\n\n`set("tea", 5)` puts 5 in the drawer labeled tea, and replaces what was in it. `get("tea")` gives you the value, and `has("tea")` says if there\'s such a drawer. Each takes about one step, like `has` on a `Set`.\n\nIn the code, one tea gets sold: take the old value, subtract 1, and set the result. When a key isn\'t there, `get` gives `undefined`.',
          code: {
            lang: "js",
            src: 'const stock = new Map()\nstock.set("tea", 5)\nstock.set("tea", stock.get("tea") - 1)\n\nconsole.log(stock.get("tea")) // 4\nconsole.log(stock.has("cake")) // false',
          },
        },
        {
          kind: "write",
          title: "Add up what each person spent",
          prompt:
            "Fill `totals`: the key is a person's name, and the value is the sum of the prices of all their orders. Someone can have more than one order",
          lang: "js",
          before:
            'const orders = [\n  { name: "ana", price: 10 },\n  { name: "budi", price: 4 },\n  { name: "ana", price: 7 },\n]\nconst totals = new Map()',
          after:
            'console.log(totals.get("ana"))\nconsole.log(totals.get("budi"))',
          solution:
            "for (const order of orders) {\n  if (!totals.has(order.name)) totals.set(order.name, 0)\n  totals.set(order.name, totals.get(order.name) + order.price)\n}",
          expected: "17\n4",
          cases: [
            {
              when: "eka ordered three times",
              before:
                'const orders = [\n  { name: "eka", price: 1 },\n  { name: "eka", price: 2 },\n  { name: "eka", price: 3 },\n]\nconst totals = new Map()',
              after: 'console.log(totals.get("eka"), totals.size)',
              expected: "6 1",
            },
          ],
          hints: [
            "Each order changes the value of one key. Which key is that?",
            "At someone's first order, their name isn't in the Map yet, and undefined plus a price isn't a number. Which value could you set first?",
            "Loop over orders. When totals doesn't have the name, set it to 0. Then set it to its old value plus the price",
          ],
        },
        {
          kind: "write",
          title: "Group the dishes by table",
          prompt:
            "The kitchen wants to see the dishes for each table. Fill `tables`: the key is the table, and the value is an array with its dishes, in the order they came in",
          lang: "js",
          before:
            'const dishes = [\n  { table: "A", dish: "soup" },\n  { table: "B", dish: "rice" },\n  { table: "A", dish: "tea" },\n]\nconst tables = new Map()',
          after: 'console.log(tables.get("A"))\nconsole.log(tables.get("B"))',
          solution:
            "for (const item of dishes) {\n  if (!tables.has(item.table)) tables.set(item.table, [])\n  tables.get(item.table).push(item.dish)\n}",
          expected: '["soup","tea"]\n["rice"]',
          cases: [
            {
              when: "table C orders the same thing twice",
              before:
                'const dishes = [\n  { table: "C", dish: "cake" },\n  { table: "C", dish: "cake" },\n]\nconst tables = new Map()',
              after: 'console.log(tables.get("C"))',
              expected: '["cake","cake"]',
            },
          ],
          hints: [
            "It's like the last exercise, but the value of each key is a list now, and not a number",
            "At the first dish of a table, there's no list yet. Which value do you set first, so that you can push to it right after?",
            "When tables doesn't have item.table, set it to an empty array. Then get that array and push item.dish to it",
          ],
        },
        {
          kind: "write",
          title: "Find the user for every order",
          prompt:
            "An order only has the `userId`, but the page has to show the name. For every order, push the name of its user to `names`, in the order of `orders`. We also run it with 1,000 users and 1,000 orders and count the steps, so don't search through the users again for each order",
          lang: "js",
          before: "function namesOn(orders, users) {\n  const names = []",
          after:
            '  return names\n}\n\nconst users = [\n  { id: 7, name: "ana" },\n  { id: 9, name: "budi" },\n]\nconst orders = [{ userId: 9 }, { userId: 7 }, { userId: 9 }]\nconsole.log(namesOn(orders, users))',
          solution:
            "  const byId = new Map()\n  for (const user of users) byId.set(user.id, user.name)\n  for (const order of orders) names.push(byId.get(order.userId))",
          expected: '["budi","ana","budi"]',
          cases: [
            {
              when: "nobody ordered anything",
              after:
                '  return names\n}\n\nconsole.log(namesOn([], [{ id: 1, name: "eka" }]))',
              expected: "[]",
            },
          ],
          work: {
            when: "1,000 users and 1,000 orders",
            data: "const manyUsers = Array.from({ length: 1000 }, (_, i) => ({ id: i, name: `name ${i}` }))\nconst manyOrders = Array.from({ length: 1000 }, (_, i) => ({ userId: 999 - i }))",
            after:
              "  return names\n}\n\nconst all = namesOn(manyOrders, manyUsers)\nconsole.log(all.length, all[0])",
            expected: "1000 name 999",
            enough: 2000,
            most: 30000,
          },
          hints: [
            "For each order you ask the same thing: who has this id? How can you answer that in about one step?",
            "Go through the users once and save each name under its id. After that, go through the orders",
            "Make a Map, and set every user.id to user.name. Then, for each order, push what get gives you for order.userId",
          ],
        },
        {
          kind: "quiz",
          title: "Find all names in a range",
          question:
            "Customer support often needs all customers whose name is between Maa and Mez. Which way of storing the customers fits that best?",
          options: [
            "A Map from the name to the customer",
            "An array, sorted by name",
            "A Set of all the names",
          ],
          answer: 1,
          why: "In a sorted array, binary search finds the first name from Maa on, and all the others up to Mez come right after it. A Map or a Set is fast when you know the exact name, but they can't tell you which names lie between two others. For that you'd have to look at every key. So choose by the question you ask most often",
        },
      ],
    },
    {
      slug: "calls-itself",
      title: "Recursion",
      summary:
        "Write a function that calls itself for a smaller part of the problem",
      blocks: [
        {
          kind: "read",
          title: "Recursion is a function that calls itself",
          body: "A function can call itself, and that's called recursion. Each call does a small part of the work and leaves a smaller problem for the next call. There has to be a case where the function stops without calling itself: the base case.\n\nIn the code, `countdown(3)` prints 3 and calls `countdown(2)`. That one prints 2 and calls `countdown(1)`, and so on. `countdown(0)` is the base case: it returns at once, so the calls end.\n\nIn the drawing, an ant wants to know how many leaves are in the hill. Every room is one call of the same function: count your own leaves, then ask the rooms behind you. A room with nothing behind it is the base case. Each ant adds the answers she gets to her own.",
          figure: "rooms",
          code: {
            lang: "js",
            src: "function countdown(n) {\n  if (n === 0) return\n  console.log(n)\n  countdown(n - 1)\n}\n\ncountdown(3) // 3, 2, 1",
          },
        },
        {
          kind: "order",
          title: "Where the function stops",
          prompt:
            "`add(3)` should give 3 + 2 + 1. Put the lines of the function in order. One of them doesn't belong",
          pieces: [
            { text: "  if (n === 0) return 0" },
            { text: "  const rest = add(n - 1)" },
            { text: "  const sum = n + rest" },
            { text: "  return sum" },
          ],
          extra: [
            {
              text: "  const rest = add(n)",
              why: "`add(n)` calls the function with the same `n` again, so it never gets to 0",
            },
          ],
          start: [1, 4, 2, 0, 3],
          hint: "Follow `add(3)` from the top. Does every line only use values that are there already? And does `n` get closer to 0 with every call?",
          why: "The check on 0 has to come before the line that calls `add` again. Every call waits for the next one: `add(3)` for `add(2)`, then `add(1)`, then `add(0)`, which gives 0 and stops. Without that, the waiting calls pile up on the call stack until it's full",
          run: {
            lang: "js",
            before: "function add(n) {",
            after: "}\n\nconsole.log(add(3))",
          },
        },
        {
          kind: "write",
          title: "Count a comment and all its replies",
          prompt:
            "Every comment has a list of `replies`. A reply is a comment too, so it can have replies of its own. `count` returns how many comments there are together: the comment itself, and everything below it. `total` starts at 1 for the comment itself. Write the line inside the loop. When there are no replies the loop runs zero times, so that's the base case",
          lang: "js",
          before:
            "function count(comment) {\n  let total = 1\n  for (const reply of comment.replies) {",
          after:
            '  }\n  return total\n}\n\nconst post = {\n  text: "Nice!",\n  replies: [\n    { text: "Thanks", replies: [{ text: "Sure", replies: [] }] },\n    { text: "Me too", replies: [] },\n  ],\n}\nconsole.log(count(post))',
          solution: "    total = total + count(reply)",
          expected: "4",
          cases: [
            {
              when: "nobody replied",
              after:
                '  }\n  return total\n}\n\nconsole.log(count({ text: "Hi", replies: [] }))',
              expected: "1",
            },
            {
              when: "the replies go four levels deep",
              after:
                "  }\n  return total\n}\n\nconst d = { replies: [] }\nconst c = { replies: [d] }\nconst b = { replies: [c, d] }\nconsole.log(count({ replies: [b] }))",
              expected: "5",
            },
          ],
          hints: [
            "A reply is a comment too. Which function can count a comment with everything below it?",
            "You can use count as if it's already finished: for a reply, it returns the right number. What do you do with that number?",
            "Add count(reply) to total",
          ],
        },
        {
          kind: "write",
          title: "Measure how deep the replies go",
          prompt:
            "Replies that go too deep don't fit on a phone, so the app wants to know the depth. Write the inside of `depth`. A comment without replies has a depth of 1. Otherwise, the depth is 1 more than that of its deepest reply. We also run it with a chain of 16 comments and count the steps",
          lang: "js",
          before: "function depth(comment) {\n  let deepest = 0",
          after:
            "}\n\nconst end = { replies: [] }\nconst middle = { replies: [end] }\nconsole.log(depth(end))\nconsole.log(depth({ replies: [end, middle, end] }))",
          solution:
            "  for (const reply of comment.replies) {\n    const below = depth(reply)\n    if (below > deepest) deepest = below\n  }\n  return deepest + 1",
          expected: "1\n3",
          cases: [
            {
              when: "the first reply is the deepest",
              after:
                "}\n\nconst end = { replies: [] }\nconst two = { replies: [end] }\nconst three = { replies: [two] }\nconsole.log(depth({ replies: [three, end] }))",
              expected: "4",
            },
          ],
          work: {
            when: "a chain of 16 comments",
            data: "let chain = { replies: [] }\nfor (let i = 1; i < 16; i++) chain = { replies: [chain] }",
            after: "}\n\nconsole.log(depth(chain))",
            expected: "16",
            enough: 31,
            most: 200,
          },
          hints: [
            "Find out for every reply how deep it goes. Which of those numbers do you need?",
            "Keep the biggest number, like when you look for the highest price. And call depth only once for each reply, because every call goes through everything below that reply again",
            "Loop over the replies and keep depth(reply) in a const. When it's more than deepest, it becomes the new deepest. After the loop, return deepest + 1",
          ],
        },
        {
          kind: "quiz",
          title: "Use recursion on a long plain list",
          question:
            "Someone adds up a list of 100,000 prices with recursion. The function takes the first price, and calls itself for the rest of the list. What's the problem?",
          options: [
            "Too many calls are waiting at the same time",
            "The function forgets the total each time it calls itself",
            "There's no problem, it's just another way to write a loop",
          ],
          answer: 0,
          why: "Every call waits until the next one is done, so up to 100,000 calls wait on the call stack. In most browsers that's more than fits, and the program stops with an error. For a plain list, use a loop. Recursion fits data that contains smaller versions of itself, like replies with replies",
        },
      ],
    },
    {
      slug: "merge",
      title: "Merge two sorted lists",
      summary:
        "Turn two sorted lists into one by going through each of them once",
      blocks: [
        {
          kind: "read",
          title: "Merging compares only the two first items",
          body: "Your phone shows the messages of two apps in one list, sorted by time. Each app gives you a list that's already sorted. You can use that to combine them, and it's called merging.\n\nThe smallest item of all has to be the first of one of the two lists, because everything behind it is bigger. So compare only the two first items, move the smaller one to the result, and compare again. When one list is empty, the rest of the other can follow as it is.\n\nEach comparison puts one item in its place. So with n items in both lists together, it takes about n steps: O(n). In the drawing, the two lines are the lists, and the room behind the door is the result.",
          figure: "door",
        },
        {
          kind: "write",
          title: "Move the smaller item to the result",
          prompt:
            "`i` is the slot of the first item in `a` that isn't in the result yet, and `j` is the same for `b`. Write what happens in one round: push the smaller of those two items to `out`, and let only that list move on to its next slot. When they're equal, take either one. The loop ends as soon as one list is used up, so 4 and 9 aren't in the result yet. They're for the next exercise",
          lang: "js",
          before:
            "function merge(a, b) {\n  const out = []\n  let i = 0\n  let j = 0\n  while (i < a.length && j < b.length) {",
          after:
            "  }\n  return out\n}\n\nconsole.log(merge([1, 4, 9], [2, 3]))",
          solution:
            "    if (a[i] <= b[j]) {\n      out.push(a[i])\n      i = i + 1\n    } else {\n      out.push(b[j])\n      j = j + 1\n    }",
          expected: "[1,2,3]",
          cases: [
            {
              when: "every number in b is smaller",
              after:
                "  }\n  return out\n}\n\nconsole.log(merge([7, 8], [1, 2, 3]))",
              expected: "[1,2,3]",
            },
            {
              when: "the same number is in both",
              after:
                "  }\n  return out\n}\n\nconsole.log(merge([2, 5], [2, 6]))",
              expected: "[2,2,5]",
            },
          ],
          hints: [
            "The two items to compare are a[i] and b[j]",
            "After you push an item, the slot of its list goes up by 1. The slot of the other list stays the same, because its item is still waiting",
            "If a[i] <= b[j], push a[i] and add 1 to i. If not, push b[j] and add 1 to j",
          ],
        },
        {
          kind: "write",
          title: "Add the rest of the other list",
          prompt:
            "After the loop, one list is used up and the other still has items, like 4 and 9. They're already in order, and nothing in the result is bigger than they are. Push all of them to `out`. It can be either list that has items left. Don't sort anything",
          lang: "js",
          fold: MERGE_LOOP,
          before: MERGE_LOOP,
          after:
            "  return out\n}\n\nconsole.log(merge([1, 4, 9], [2, 3]))\nconsole.log(merge([5], [6, 7]))",
          solution:
            "  while (i < a.length) {\n    out.push(a[i])\n    i = i + 1\n  }\n  while (j < b.length) {\n    out.push(b[j])\n    j = j + 1\n  }",
          expected: "[1,2,3,4,9]\n[5,6,7]",
          cases: [
            {
              when: "one list is empty from the start",
              after:
                "  return out\n}\n\nconsole.log(merge([], [1, 2]))\nconsole.log(merge([3], []))",
              expected: "[1,2]\n[3]",
            },
            {
              when: "the numbers are 9 and 10",
              after: "  return out\n}\n\nconsole.log(merge([10, 11], [9]))",
              expected: "[9,10,11]",
            },
          ],
          hints: [
            "There's nothing left to compare. The items only have to be pushed, one after the other",
            "You don't know which list has items left. But a loop over a list that's used up runs zero times, so you can write one loop for each list",
            "While i < a.length, push a[i] and add 1 to i. Then do the same with j and b",
          ],
        },
        {
          kind: "quiz",
          title: "Merging or sorting 40 messages",
          question:
            "A teammate puts both lists into one array and sorts it. That's one line of code. Each list has about 20 messages. What do you say?",
          options: [
            "It won't work, because you have to merge the lists first",
            "Change it, because sorting takes more steps than merging",
            "It's fine, because the lists are short",
          ],
          answer: 2,
          why: "It's true that merging takes fewer steps. But with 40 messages both are done so fast that nobody notices, and one line is easier to read than twenty. Merging is worth it for very long lists, for lists that don't fit in memory, and as a part of sorting, which is the next lesson",
        },
        {
          kind: "write",
          title: "Find the files that are new on the server",
          prompt:
            "A phone wants to know which files are new on the server. `old` has the file numbers on the phone, `now` the ones on the server, and both are sorted.\n\nPush every number that's only in `now` to `added`. The phone can also have files that the server doesn't have anymore, and those you leave out. Write what happens in one round, without a Set or another copy of the lists. We also run it with 1,000 files on each side and count the steps",
          lang: "js",
          before:
            "function newOnes(old, now) {\n  const added = []\n  let i = 0\n  let j = 0\n  while (j < now.length) {",
          after:
            "  }\n  return added\n}\n\nconsole.log(newOnes([1, 3, 5], [1, 2, 5, 8]))",
          solution:
            "    if (i === old.length || now[j] < old[i]) {\n      added.push(now[j])\n      j = j + 1\n    } else if (now[j] === old[i]) {\n      i = i + 1\n      j = j + 1\n    } else {\n      i = i + 1\n    }",
          expected: "[2,8]",
          cases: [
            {
              when: "the phone has no files yet",
              after:
                "  }\n  return added\n}\n\nconsole.log(newOnes([], [4, 6]))",
              expected: "[4,6]",
            },
            {
              when: "some files were deleted on the server",
              after:
                "  }\n  return added\n}\n\nconsole.log(newOnes([1, 2, 3, 9], [3, 7]))",
              expected: "[7]",
            },
          ],
          work: {
            when: "1,000 files on each side",
            data: "const phone = Array.from({ length: 1000 }, (_, i) => i * 2)\nconst server = Array.from({ length: 1000 }, (_, i) => i * 2 + (i % 10 === 0 ? 1 : 0))",
            after:
              "  }\n  return added\n}\n\nconsole.log(newOnes(phone, server).length)",
            expected: "100",
            enough: 1100,
            most: 6000,
          },
          hints: [
            "Compare old[i] with now[j]. There are three possibilities: they're the same, the server has a new file, or the server deleted one",
            "When now[j] is smaller than old[i], the phone doesn't have it, because everything after old[i] is even bigger. And when old is used up, everything left in now is new",
            "If i is old.length or now[j] < old[i], push now[j] and add 1 to j. If the two are the same, add 1 to both. Otherwise add 1 to i only",
          ],
        },
      ],
    },
    {
      slug: "sort-cost",
      title: "The cost of sorting",
      summary:
        "Sort a list with merge sort, and decide when you don't need to sort",
      blocks: [
        {
          kind: "read",
          title: "Merge sort takes n × log n steps",
          body: "Merge sort is a way to sort a list with nothing but merging. A list with one item is always sorted. So start with every item as its own list. Merge them two by two, then merge the pairs into fours, and go on until there's one list.\n\nEvery round moves all n items once. And how many rounds are there? As many times as you can halve n, which is log n. So together it's about n × log n steps, and the Big O is O(n log n). For 1,000 items that's about 1,000 × 10 = 10,000 steps.\n\nIn the drawing, each pot is an item, each room is a sorted list, and each floor down is one round of merging.",
          figure: "rounds",
        },
        {
          kind: "write",
          title: "Write merge sort with recursion",
          prompt:
            "`merge` is the function from the last lesson: it makes one sorted list out of two sorted lists. `mergeSort` returns the sorted version of `list`. The base case is there already, for a list with 0 or 1 items. `slice` copies a part of an array, so `left` is the first half of the list and `right` is the second half. Both are still unsorted. Finish the function: sort the two halves, and return them as one sorted list",
          lang: "js",
          fold: MERGE,
          before: `${MERGE}\n\nfunction mergeSort(list) {\n  if (list.length <= 1) return list\n  const middle = Math.floor(list.length / 2)\n  const left = list.slice(0, middle)\n  const right = list.slice(middle)`,
          after: "}\n\nconsole.log(mergeSort([5, 2, 9, 1, 7]))",
          solution: "  return merge(mergeSort(left), mergeSort(right))",
          expected: "[1,2,5,7,9]",
          cases: [
            {
              when: "it's already sorted",
              after: "}\n\nconsole.log(mergeSort([1, 2, 3, 4]))",
              expected: "[1,2,3,4]",
            },
            {
              when: "some numbers are the same",
              after: "}\n\nconsole.log(mergeSort([3, 1, 3, 2, 1]))",
              expected: "[1,1,2,3,3]",
            },
            {
              when: "there's a 10 in it",
              after: "}\n\nconsole.log(mergeSort([10, 9, 1]))",
              expected: "[1,9,10]",
            },
          ],
          needs: {
            match: /mergeSort\s*\(/,
            say: "The result is sorted, but you didn't use recursion. Let mergeSort sort the two halves",
          },
          hints: [
            "merge only works when both of its lists are sorted, and left and right aren't sorted yet",
            "You need a function that can sort a list. You're writing one right now, and it stops at lists with one item",
            "Return merge of mergeSort(left) and mergeSort(right)",
          ],
        },
        {
          kind: "read",
          title: "JavaScript has a sort method",
          body: 'In real code you use `sort`, which every array has. It takes about n × log n steps too. It changes the array itself and doesn\'t make a new one.\n\nYou have to tell `sort` how to compare two items, because without that it compares everything as text. Text is compared character by character, and 1 comes before 9, so "10" comes before "9". That\'s the first result in the code below.\n\nYou tell it with a function that gets two items, `a` and `b`. When it returns a number below 0, `a` goes first. Above 0, `b` goes first. `(a, b) => a - b` is a short way to write a function that returns `a - b`. For 1 and 9 that\'s -8, so 1 goes first.',
          code: {
            lang: "js",
            src: "const list = [10, 9, 1]\n\nlist.sort()\nconsole.log(list) // [1,10,9]\n\nlist.sort((a, b) => a - b)\nconsole.log(list) // [1,9,10]",
          },
        },
        {
          kind: "write",
          title: "Sort products by price",
          prompt:
            "Sort `products` by `price`, so the cheapest product comes first and the most expensive one last",
          lang: "js",
          before:
            'const products = [\n  { name: "cake", price: 15 },\n  { name: "tea", price: 8 },\n  { name: "feast", price: 100 },\n]',
          after:
            "for (const product of products) {\n  console.log(product.name)\n}",
          solution: "products.sort((a, b) => a.price - b.price)",
          expected: "tea\ncake\nfeast",
          cases: [
            {
              when: "a price is below 1",
              before:
                'const products = [\n  { name: "b", price: 2 },\n  { name: "a", price: 0.5 },\n  { name: "c", price: 11 },\n]',
              expected: "a\nb\nc",
            },
          ],
          hints: [
            "sort has to know which of two products comes first, so give it a function that compares them",
            "Your function gets two whole products, not two prices. And it has to return a number, not true or false",
            "Call products.sort with a function that takes a and b and returns a.price - b.price",
          ],
        },
        {
          kind: "quiz",
          title: "Find only the lowest price",
          question:
            "Someone wants to know the lowest of a million prices. They sort the list and take the first one. What's a better way?",
          options: [
            "Go through the prices once, and remember the lowest so far",
            "Use binary search, which only takes about 20 steps",
            "There's none, because you need the order to know the lowest",
          ],
          answer: 0,
          why: "Going through the list once takes a million steps. Sorting takes about 1,000,000 × 20 = 20 million, because it puts every price in its place, and you only need one of them. Binary search only works on a sorted list, so you'd have to sort first anyway",
        },
      ],
    },
    {
      slug: "trees",
      title: "Trees",
      summary: "Work with data where everything has one parent, like folders",
      blocks: [
        {
          kind: "read",
          title: "In a tree, everything has one parent",
          body: "Folders can contain other folders, and comments can have replies with replies. Data like that is called a tree. The item at the top is the root. Every other item has exactly one parent, which is the item it's in. The items inside it are its children.\n\nIn the code, `disk` is the root, and its children are in the array `folders`. `disk.folders[0]` is its first child, music. That child has the same shape as its parent: a name, a size and an array of folders. The array is empty when there's nothing in it.\n\nBecause every part looks like the whole, recursion fits well. Write a function that handles one folder, and let it call itself for each child. An empty folder is the base case.",
          code: {
            lang: "js",
            src: 'const disk = {\n  name: "disk",\n  size: 1,\n  folders: [\n    { name: "music", size: 40, folders: [] },\n    { name: "photos", size: 5, folders: [] },\n  ],\n}\nconsole.log(disk.folders[0].name) // music',
          },
        },
        {
          kind: "write",
          title: "Find the path to a folder",
          prompt:
            "`find` returns the path from `folder` to the folder called `name`, like `disk/photos/beach`. When it isn't there, the function ends without a `return`, and then the result is `undefined`. The first line already checks the folder itself. Write what happens for each `child`: look for `name` in it, and when it's there, return the whole path",
          lang: "js",
          before:
            "function find(folder, name) {\n  if (folder.name === name) return name\n  for (const child of folder.folders) {",
          after:
            '  }\n}\n\nconst beach = { name: "beach", folders: [] }\nconst disk = {\n  name: "disk",\n  folders: [\n    { name: "music", folders: [] },\n    { name: "photos", folders: [beach] },\n  ],\n}\nconsole.log(find(disk, "beach"))\nconsole.log(find(disk, "work"))',
          solution:
            "    const rest = find(child, name)\n    if (rest !== undefined) return `${folder.name}/${rest}`",
          expected: "disk/photos/beach\nundefined",
          cases: [
            {
              when: "the folder is directly inside the root",
              after:
                '  }\n}\n\nconst disk = {\n  name: "disk",\n  folders: [\n    { name: "music", folders: [] },\n    { name: "work", folders: [] },\n  ],\n}\nconsole.log(find(disk, "work"))',
              expected: "disk/work",
            },
          ],
          hints: [
            "Which function can look for a name in the child and in everything below it?",
            "For the child, that function returns the rest of the path, or undefined when the name isn't there. If you do get a path, what still has to go in front of it?",
            "Keep find(child, name) in a const. When it isn't undefined, return folder.name, then a slash, then that const",
          ],
        },
        {
          kind: "write",
          title: "Go through a tree with your own stack",
          prompt:
            "You can also go through a tree without recursion, when you keep a stack of the folders you still have to do. Here that's `todo`, and it starts with only `disk`. Each round takes one `folder` off. Write what happens to it: add its `size` to `total`, and put the folders inside it on the stack",
          lang: "js",
          before:
            "const disk = {\n  size: 1,\n  folders: [\n    { size: 40, folders: [] },\n    { size: 5, folders: [{ size: 300, folders: [] }] },\n  ],\n}\nlet total = 0\nconst todo = [disk]\nwhile (todo.length > 0) {\n  const folder = todo.pop()",
          after: "}\nconsole.log(total)",
          solution:
            "  total = total + folder.size\n  for (const child of folder.folders) todo.push(child)",
          expected: "346",
          cases: [
            {
              when: "the disk has no folders",
              before:
                "const disk = { size: 12, folders: [] }\nlet total = 0\nconst todo = [disk]\nwhile (todo.length > 0) {\n  const folder = todo.pop()",
              expected: "12",
            },
          ],
          hints: [
            "There are two things to do: count this folder, and make sure the folders inside it get their turn",
            "The loop goes on as long as todo has something in it. How do the folders inside this one get into todo?",
            "Add folder.size to total. Then loop over folder.folders and push each one onto todo",
          ],
        },
        {
          kind: "quiz",
          title: "Where recursion keeps its stack",
          question:
            "In the last exercise you kept the folders that still had to be done in `todo`. When you use recursion instead, where is that kept?",
          options: [
            "Nowhere, because recursion doesn't need a stack",
            "In the array of folders, which gets shorter and shorter",
            "In the call stack, which JavaScript keeps for you",
          ],
          answer: 2,
          why: "Every call that isn't done yet waits on the call stack, and it still knows which children it has to do. So both ways need a stack. Recursion is often easier to read. Your own stack is an array, and that can hold far more than the call stack, so it's safer for very deep trees",
        },
        {
          kind: "quiz",
          title: "Count the levels down to one item",
          question:
            "In a tree, every box holds 10 smaller boxes, and each box at the bottom holds one item. There are a million items. How many levels do you go down from the root to reach one of them?",
          options: ["6", "100,000", "20"],
          answer: 0,
          why: "Every level has 10 times as many boxes as the one above it: 10, 100, 1,000, 10,000, 100,000, and 1,000,000 at level 6. When each box says what's in it, you choose one of 10 boxes 6 times, instead of looking through a million items. An index in a database finds a row in much the same way",
        },
      ],
    },
    {
      slug: "graphs",
      title: "Graphs",
      summary:
        "Store things that are connected in any way, and go through them without getting stuck in a circle",
      blocks: [
        {
          kind: "read",
          title: "A graph is things with connections",
          body: "Think of friends in an app, or web pages that link to each other. There's no top, and one page can be linked from many others. Data like that is called a graph. The things in it are called nodes, and the connections are edges. A tree is a graph too, but a strict one, where everything has only one parent.\n\nYou can store a graph in a `Map`, with a list of neighbors for each node. In the code, every person is a node and every friendship is an edge. `friends.get(\"ana\")` gives the array with ana's friends.\n\nYou can come back to where you started: ana leads to budi, and budi leads to ana. So when you go through a graph, remember which nodes you've had.",
          code: {
            lang: "js",
            src: 'const friends = new Map()\nfriends.set("ana", ["budi", "cici"])\nfriends.set("budi", ["ana"])\nfriends.set("cici", ["ana"])\n\nconsole.log(friends.get("ana").length) // 2',
          },
        },
        {
          kind: "sort",
          title: "Decide if the data is a tree or a graph",
          question:
            "A tree is a graph too, so choose the most exact name. Which of these are trees, and which are only a graph?",
          groups: ["Tree", "Graph"],
          items: [
            {
              text: "Files and folders on your laptop",
              group: 0,
              why: "Every file is in exactly one folder, and there's one folder at the top",
            },
            {
              text: "Pages on a website that link to each other",
              group: 1,
              why: "Many pages can link to the same page, and links can bring you back to where you started",
            },
            {
              text: "A tournament where the winners of two matches meet in the next match, up to the final",
              group: 0,
              why: "Every match leads to exactly one next match, and everything ends in the final",
            },
            {
              text: "Packages of code that need other packages, and two of them need the same one",
              group: 1,
              why: "Two packages point at the shared one, so there's more than one way to get to it",
            },
            {
              text: "A family, where everyone is connected to their mother and their father",
              group: 1,
              why: "Everyone has two parents, so there isn't one way up",
            },
            {
              text: "The menu when you call a bank: press 1, then 3, then 2",
              group: 0,
              why: "There's one place where everyone starts, and only one way to get to each question",
            },
          ],
          hint: "Does everything have exactly one parent, or can you get to something in more than one way?",
        },
        {
          kind: "write",
          title: "Build a graph from pairs",
          prompt:
            "An app stores every friendship as one pair of names, `a` and `b`. Fill `friends`, which already has an empty array for each person: every person's array has to hold the names of their friends. A friendship goes both ways, so when ana is a friend of budi, budi is a friend of ana",
          lang: "js",
          before:
            'const pairs = [\n  { a: "ana", b: "budi" },\n  { a: "cici", b: "ana" },\n]\nconst friends = new Map()\nfriends.set("ana", [])\nfriends.set("budi", [])\nfriends.set("cici", [])',
          after:
            'console.log(friends.get("ana"))\nconsole.log(friends.get("budi"))',
          solution:
            "for (const pair of pairs) {\n  friends.get(pair.a).push(pair.b)\n  friends.get(pair.b).push(pair.a)\n}",
          expected: '["budi","cici"]\n["ana"]',
          cases: [
            {
              when: "you look up cici",
              after: 'console.log(friends.get("cici"))',
              expected: '["ana"]',
            },
          ],
          hints: [
            "One pair is a new friend for two people, so two arrays change",
            "friends.get(pair.a) is the array of person a. Which name has to go in it? And which other array has to change?",
            "For each pair, push pair.b to the array of pair.a, and pair.a to the array of pair.b",
          ],
        },
        {
          kind: "write",
          title: "Count everyone who hears the secret",
          prompt:
            "Someone tells a secret to all their friends, and everyone who hears it tells all of their friends. `spread` returns how many people know it in the end, with the first one included. `heard` is a Set with everyone who knows it, and `todo` is a stack with the people who still have to tell it. Write what happens for each `friend`. Everyone hears it and tells it only once",
          lang: "js",
          before: `${FRIENDS}\n\nfunction spread(start) {\n  const heard = new Set()\n  heard.add(start)\n  const todo = [start]\n  while (todo.length > 0) {\n    const name = todo.pop()\n    for (const friend of friends.get(name)) {`,
          fold: FRIENDS,
          after:
            '    }\n  }\n  return heard.size\n}\n\nconsole.log(spread("ana"))\nconsole.log(spread("dodi"))',
          solution:
            "      if (!heard.has(friend)) {\n        heard.add(friend)\n        todo.push(friend)\n      }",
          expected: "5\n2",
          cases: [
            {
              when: "someone has no friends",
              after:
                '    }\n  }\n  return heard.size\n}\n\nfriends.set("hadi", [])\nconsole.log(spread("hadi"))',
              expected: "1",
            },
          ],
          hints: [
            "Ana tells budi, and budi tells all his friends. Ana is one of them, but she already knows. What should happen then?",
            "Look in heard first. Someone who's in there already has told it, or is waiting in todo",
            "If heard doesn't have the friend, add the friend to heard and push them to todo",
          ],
        },
        {
          kind: "quiz",
          title: "Follow links without remembering pages",
          question:
            "A program follows links from page to page, but doesn't remember which pages it has opened. The home page links to the shop, and the shop links back to the home page. What happens?",
          options: [
            "It opens both pages once, and stops because there's nothing new",
            "It never opens the shop, because it isn't done with the home page",
            "It goes from one to the other and never stops",
          ],
          answer: 2,
          why: "The program can't tell that it already opened the home page, so it opens it again, then the shop, then the home page, without an end. In a tree that can't happen, because going down never brings you back. In a graph it can, so keep a Set of the nodes you've had",
        },
      ],
    },
    {
      slug: "ring-by-ring",
      title: "Breadth-first search",
      summary: "Find the way with the fewest steps through a graph",
      blocks: [
        {
          kind: "read",
          title: "Breadth-first search visits the nearest first",
          body: "You want the way out of the ant hill that goes through the fewest rooms. The hill is a graph: rooms are nodes, and tunnels are edges.\n\nBreadth-first search, or BFS, visits all rooms that are 1 step away first, then all rooms that are 2 steps away, and so on. A queue takes care of that order. When a room gets its turn, its neighbors join at the back. So rooms at distance 1 all get their turn before the ones at distance 2.\n\nEvery room gets its number the first time you reach it, and nearer rooms always go first. So that number is the shortest distance. In the drawing, the numbers are those distances, and the red line at the end is the shortest way out.",
          figure: "rings",
        },
        {
          kind: "write",
          title: "Count the steps between two people",
          prompt:
            "`distance` returns how many friendships you need to get from `start` to `goal`. `steps` is a Map: the key is a name, and the value is how far that person is from `start`. `line` is the queue, and `name` is the person whose turn it is. Write what happens for each `friend`: someone who isn't in `steps` yet gets a distance and joins the queue. That distance is 1 more than the one of `name`",
          lang: "js",
          fold: `${FRIENDS}\n`,
          before: `${FRIENDS}\n\n${DISTANCE}`,
          after:
            '    }\n  }\n  return steps.get(goal)\n}\n\nconsole.log(distance("ana", "budi"))\nconsole.log(distance("ana", "gita"))',
          solution:
            "      if (!steps.has(friend)) {\n        steps.set(friend, steps.get(name) + 1)\n        line.push(friend)\n      }",
          expected: "1\n3",
          cases: [
            {
              when: "the start and the goal are the same person",
              after:
                '    }\n  }\n  return steps.get(goal)\n}\n\nconsole.log(distance("ana", "ana"))',
              expected: "0",
            },
            {
              when: "the two people aren't connected",
              after:
                '    }\n  }\n  return steps.get(goal)\n}\n\nconsole.log(distance("ana", "eka"))',
              expected: "undefined",
            },
            {
              when: "there's a long way and a short way",
              before: `${CIRCLE}\n\n${DISTANCE}`,
              after:
                '    }\n  }\n  return steps.get(goal)\n}\n\nconsole.log(distance("ana", "eka"))',
              expected: "2",
            },
          ],
          hints: [
            "It's like counting who hears the secret, but now you also save how far it had to travel",
            "Someone who has a distance already was reached earlier, so leave that person alone. For someone new, look up the distance of name first",
            "If steps doesn't have the friend, set the friend to steps.get(name) + 1, and push the friend to line",
          ],
        },
        {
          kind: "quiz",
          title: "Search with a stack instead of a queue",
          question:
            "Someone replaces the queue with a stack, so the newest person always gets the next turn. The rest of the code stays the same. What goes wrong?",
          options: [
            "Some people can get a distance that's too high",
            "Nothing, because every friend of every friend still gets a turn",
            "It never stops, because the stack never gets empty",
          ],
          answer: 0,
          why: "With a stack, the search goes on from the person it found last, while the others wait. So it can reach someone along a detour first, and that longer distance is the one that's saved. Only the friends of the start always get a 1. It does still reach everyone, so a stack is fine when you only want to know who's connected",
        },
        {
          kind: "write",
          title: "Find the way back from the goal",
          prompt:
            "Now you want the way itself, and not only its length. During the search, `cameFrom` saved for every person who found them first. Ana is the start, so her value is `null`, which means there's nobody before her. Write the loop: start at `goal`, push every name to `way`, and go back until you've had the start. That gives the names from the goal to the start, and `way.reverse()` turns the order around",
          lang: "js",
          before:
            'const cameFrom = new Map()\ncameFrom.set("ana", null)\ncameFrom.set("budi", "ana")\ncameFrom.set("cici", "ana")\ncameFrom.set("fani", "budi")\ncameFrom.set("gita", "fani")\n\nfunction wayTo(goal) {\n  const way = []\n  let here = goal',
          after: '  return way.reverse()\n}\n\nconsole.log(wayTo("gita"))',
          solution:
            "  while (here !== null) {\n    way.push(here)\n    here = cameFrom.get(here)\n  }",
          expected: '["ana","budi","fani","gita"]',
          cases: [
            {
              when: "the way is one step long",
              after: '  return way.reverse()\n}\n\nconsole.log(wayTo("cici"))',
              expected: '["ana","cici"]',
            },
            {
              when: "the goal is the start",
              after: '  return way.reverse()\n}\n\nconsole.log(wayTo("ana"))',
              expected: '["ana"]',
            },
          ],
          hints: [
            "You don't know how many steps back it is, only when you have to stop. Which loop fits that?",
            "cameFrom.get(here) is the person before here. Save where you are first, and then go to that person",
            "While here isn't null: push here to way, then change here to cameFrom.get(here)",
          ],
        },
        {
          kind: "quiz",
          title: "Use breadth-first search on a road map",
          question:
            "You use breadth-first search on a road map, where towns are nodes and roads are edges. One way goes through 2 towns and is 200 km long. Another goes through 5 towns and is 60 km long. Which one does it find?",
          options: [
            "The one of 60 km, because it's the shortest",
            "The one through 2 towns",
            "Both, because they lead to the same place",
          ],
          answer: 1,
          why: "BFS counts every edge as one step, whether the road is 5 km or 100 km. So it finds the way with the fewest roads, and that's the one through 2 towns. That's what you want for friends and rooms, but not for roads. The Advanced level has a search that adds up the lengths",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The museum map",
      summary: "Show museum visitors the way through the fewest rooms",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Visitors get lost in the museum",
          body: "A museum in an old palace has 60 rooms, and visitors keep getting lost. Ana is making a map for their phones, but all she has is a list of the doors. For each door it says which two rooms it connects.\n\nThe app has to show a visitor the way to any room, through as few rooms as possible. And it has to list the wings of the palace, with the one that has the most objects first.\n\nIn this checkpoint you write both, one function at a time. At the end you explain to a teammate why a change they made sends people on a detour.",
        },
        {
          kind: "write",
          title: "Turn the doors into a map of rooms",
          prompt:
            "Write the inside of `roomsNextTo`. It gets a list of doors, and each door connects room `a` and room `b`. Fill `next`: the key is a room, and the value is an array with the rooms next to it, in the order of the doors. You can walk through a door both ways. `next` starts empty, so no room has an array yet",
          lang: "js",
          before: "function roomsNextTo(doors) {\n  const next = new Map()",
          after:
            '  return next\n}\n\nconst next = roomsNextTo([\n  { a: "hall", b: "garden" },\n  { a: "cafe", b: "hall" },\n])\nconsole.log(next.get("hall"))\nconsole.log(next.get("cafe"))',
          solution:
            "  for (const door of doors) {\n    if (!next.has(door.a)) next.set(door.a, [])\n    if (!next.has(door.b)) next.set(door.b, [])\n    next.get(door.a).push(door.b)\n    next.get(door.b).push(door.a)\n  }",
          expected: '["garden","cafe"]\n["hall"]',
          cases: [
            {
              when: "three rooms are connected in a circle",
              after:
                '  return next\n}\n\nconst next = roomsNextTo([\n  { a: "x", b: "y" },\n  { a: "y", b: "z" },\n  { a: "z", b: "x" },\n])\nconsole.log(next.get("x"), next.get("z"), next.size)',
              expected: '["y","z"] ["y","x"] 3',
            },
          ],
          hints: [
            "One door changes the arrays of two rooms",
            "Before you can push to a room's array, that array has to be there. That goes for the rooms on both sides of the door",
            "For each door: when next doesn't have a or b, set it to an empty array. Then push b to the array of a, and a to the array of b",
          ],
        },
        {
          kind: "write",
          title: "Search all the rooms from the start",
          prompt:
            "Finish `search`, so it finds the way with the fewest rooms from `start` to every room. `next` is the Map from the last exercise. `cameFrom` has a room as key, and as value the room from which you first reached it. The start has `null`. `line` is the queue. Write what happens when `room` gets its turn",
          lang: "js",
          before:
            "function search(next, start) {\n  const cameFrom = new Map()\n  cameFrom.set(start, null)\n  const line = [start]\n  let turn = 0\n  while (turn < line.length) {\n    const room = line[turn]\n    turn = turn + 1",
          after:
            '  }\n  return cameFrom\n}\n\nconst next = new Map()\nnext.set("hall", ["gold", "garden"])\nnext.set("gold", ["hall", "cafe"])\nnext.set("garden", ["hall", "maps"])\nnext.set("maps", ["garden", "cafe"])\nnext.set("cafe", ["maps", "gold"])\nconst cameFrom = search(next, "hall")\nconsole.log(cameFrom.get("cafe"), cameFrom.get("maps"), cameFrom.get("hall"))',
          solution:
            "    for (const other of next.get(room)) {\n      if (!cameFrom.has(other)) {\n        cameFrom.set(other, room)\n        line.push(other)\n      }\n    }",
          expected: "gold garden null",
          cases: [
            {
              when: "one room has no doors",
              after:
                '  }\n  return cameFrom\n}\n\nconst next = new Map()\nnext.set("hall", ["gold"])\nnext.set("gold", ["hall"])\nnext.set("attic", [])\nconst cameFrom = search(next, "hall")\nconsole.log(cameFrom.get("gold"), cameFrom.has("attic"))',
              expected: "hall false",
            },
          ],
          hints: [
            "When a room gets its turn, look at every room you can walk to from there",
            "Some of those rooms you've reached before, and their value in cameFrom has to stay. How can cameFrom tell you which ones?",
            "Loop over next.get(room). When cameFrom doesn't have that other room, set it to room, and push it to line",
          ],
        },
        {
          kind: "write",
          title: "Show the way to a room",
          prompt:
            "Write the inside of `wayTo`. It gets the `cameFrom` that your search made, and returns an array with the rooms on the way, from the start to `goal`, with both of them in it. The start is the room with `null` as its value. When the search never reached `goal`, return `no way`",
          lang: "js",
          before: "function wayTo(cameFrom, goal) {",
          after:
            '}\n\nconst cameFrom = new Map()\ncameFrom.set("hall", null)\ncameFrom.set("gold", "hall")\ncameFrom.set("garden", "hall")\ncameFrom.set("cafe", "gold")\ncameFrom.set("maps", "garden")\nconsole.log(wayTo(cameFrom, "cafe"))\nconsole.log(wayTo(cameFrom, "attic"))',
          solution:
            '  if (!cameFrom.has(goal)) return "no way"\n  const way = []\n  let here = goal\n  while (here !== null) {\n    way.push(here)\n    here = cameFrom.get(here)\n  }\n  return way.reverse()',
          expected: '["hall","gold","cafe"]\nno way',
          cases: [
            {
              when: "the goal is the start",
              after:
                '}\n\nconst cameFrom = new Map()\ncameFrom.set("hall", null)\nconsole.log(wayTo(cameFrom, "hall"))',
              expected: '["hall"]',
            },
            {
              when: "the start is the gate",
              after:
                '}\n\nconst cameFrom = new Map()\ncameFrom.set("gate", null)\ncameFrom.set("hall", "gate")\ncameFrom.set("gold", "hall")\nconsole.log(wayTo(cameFrom, "hall"))',
              expected: '["gate","hall"]',
            },
          ],
          hints: [
            "You can only go back from the goal, one room at a time. First check that the goal is in cameFrom at all",
            "Go on until here is null. Then the rooms are in the wrong order, and arrays have a method for that",
            "If cameFrom doesn't have goal, return no way. While here isn't null: push here, then change here to cameFrom.get(here). Return way.reverse()",
          ],
        },
        {
          kind: "write",
          title: "Count all objects in a wing",
          prompt:
            "A wing has rooms, a room has cases, and a case can have boxes in it. Each of them has a number of `objects` of its own, and an array called `inside` with the things in it. Write the inside of `countAll`: return how many objects `place` has together with everything inside it, however deep that goes",
          lang: "js",
          before: "function countAll(place) {",
          after:
            "}\n\nconst wing = {\n  objects: 2,\n  inside: [\n    { objects: 10, inside: [{ objects: 5, inside: [] }] },\n    { objects: 1, inside: [] },\n  ],\n}\nconsole.log(countAll(wing))",
          solution:
            "  let total = place.objects\n  for (const part of place.inside) {\n    total = total + countAll(part)\n  }\n  return total",
          expected: "18",
          cases: [
            {
              when: "there's nothing inside it",
              after: "}\n\nconsole.log(countAll({ objects: 7, inside: [] }))",
              expected: "7",
            },
            {
              when: "it goes four levels deep",
              after:
                "}\n\nconst d = { objects: 1, inside: [] }\nconst c = { objects: 1, inside: [d, d] }\nconst b = { objects: 0, inside: [c] }\nconsole.log(countAll({ objects: 3, inside: [b, c] }))",
              expected: "9",
            },
          ],
          hints: [
            "Every part has the same shape as the whole: a number of objects, and an array with more parts",
            "You don't have to know how deep it goes. Which function can count one part, with everything inside it?",
            "Start a total at place.objects. For each part in place.inside, add countAll(part). Return the total",
          ],
        },
        {
          kind: "write",
          title: "Put the fullest wing first",
          prompt:
            "The first screen of the app lists the wings. Sort `wings`, so the wing with the most objects comes first and the one with the fewest last. Count everything inside a wing too. `countAll` from the last exercise is there for you",
          lang: "js",
          fold: COUNT_ALL,
          before: `${COUNT_ALL}\n\nconst wings = [\n  { name: "east", objects: 9, inside: [] },\n  {\n    name: "west",\n    objects: 0,\n    inside: [{ objects: 100, inside: [] }],\n  },\n  { name: "north", objects: 30, inside: [] },\n]`,
          after: "for (const wing of wings) {\n  console.log(wing.name)\n}",
          solution: "wings.sort((a, b) => countAll(b) - countAll(a))",
          expected: "west\nnorth\neast",
          cases: [
            {
              when: "most of the objects are deep inside",
              before: `${COUNT_ALL}\n\nconst box = { objects: 7, inside: [] }\nconst wings = [\n  { name: "a", objects: 12, inside: [] },\n  { name: "b", objects: 1, inside: [{ objects: 0, inside: [box, box] }] },\n]`,
              expected: "b\na",
            },
          ],
          hints: [
            "sort needs a function that compares two wings and says which one comes first",
            "Your function gets two whole wings. Which number do you need for each of them? And this time the biggest number has to come first",
            "Call wings.sort with a function that takes a and b and returns countAll(b) - countAll(a)",
          ],
        },
        {
          kind: "essay",
          title: "Explain why visitors take a detour",
          question:
            "Your search took the next room from the front of the queue with `shift`. A teammate read that `shift` is slow, and changed it to `pop`, which takes a room from the end. Every visitor still finds the cafe, but some of them walk through half the palace. Explain what happens now, and what your teammate should do instead.",
          points: [
            "With pop, the search always goes on from the room it found last, so it follows one way to its end first. The first way it finds to a room can then be a detour",
            "The rooms have to be first in, first out. Then the nearest rooms always go first, and the first way to a room goes through the fewest rooms",
            "Take the next room from the front again. With 60 rooms shift is fast enough, or keep the slot of the next room in a variable, so nothing has to move",
          ],
          sample:
            "With pop, the queue has become a stack. The search always goes on from the room it found last, so it follows one way to its end while other rooms are still waiting. It does reach every room, but it saves the first way it finds, and that can be a detour through half the palace. You need a queue here, where the room that has waited longest goes first. Then you visit all rooms at 1 step, then all rooms at 2 steps, and so on. So the first way you find to a room is the one through the fewest rooms. Take the next room from the front again. This palace has only 60 rooms, so nobody will notice that shift moves the others. If the queue ever gets really long, leave the rooms in the array and keep the slot of the next one in a variable.",
        },
      ],
    },
  ],
})
