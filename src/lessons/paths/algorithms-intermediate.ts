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
  goal: "solve a problem by picking the right shape for the data",
  needs: "Algorithms Basic",
  lessons: [
    {
      slug: "last-in-first-out",
      title: "Last in, first out",
      summary: "Take back the last thing first, with a stack",
      blocks: [
        {
          kind: "read",
          title: "A pile of plates",
          body: "Undo takes back the last thing you did. So an editor keeps your changes like a pile of plates: a new one goes on top, and only the top one comes off. That's a stack. An array can already do it: `push` puts something on top, `pop` takes it off and hands it to you. Both take one step, however high the pile is.",
          code: {
            lang: "js",
            src: 'const pile = ["type hello", "make it bold"]\npile.push("paste a photo")\n\nconsole.log(pile.pop()) // paste a photo\nconsole.log(pile) // ["type hello","make it bold"]',
          },
        },
        {
          kind: "write",
          title: "Undo",
          prompt:
            "Before every change, the editor pushes the old text onto `history`. Write the inside of `undo`: it takes the last text off and gives it back. When there's nothing left to undo, it gives back `text` as it is",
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
            "There are two situations: something is on the pile, or nothing is",
            "Look before you take: how long is history? And pop gives you what it took off",
            "If history.length is 0, return text. After that, return history.pop()",
          ],
        },
        {
          kind: "trace",
          title: "The back button is a stack",
          prompt:
            "A browser keeps the pages behind you in the array `back`. You open three pages, press Back, open one more and press Back again. Fill in the values",
          code: {
            lang: "js",
            src: 'const back = []\nlet page = "home"\nback.push(page)\npage = "shoes"\nback.push(page)\npage = "cart"\npage = back.pop()\nback.push(page)\npage = "sale"\npage = back.pop()',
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
              line: 8,
              value: "back.length",
              why: "The `pop` took one page off, and this `push` puts one on again",
            },
            {
              line: 10,
              value: "page",
              why: "Before opening the last page, the page you were on went on the stack. `pop` gives back the one that was pushed last",
            },
          ],
        },
        {
          kind: "read",
          title: "The one that's still open",
          body: "Your editor marks a bracket you forgot to close. It does that with a pile. Every opening bracket goes on top. A closing one has to match the top of the pile, because what you opened last has to close first. In the end nothing may be left.",
          figure: "brackets",
        },
        {
          kind: "write",
          title: "Does it close",
          prompt:
            "`closes` says if every bracket in a piece of code closes in the right order. A loop goes through text letter by letter. Write what happens at a closing bracket: take the top off the pile, and give back `false` when it isn't the `partner` of this one",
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
              when: "one never closes",
              after:
                '    }\n  }\n  return pile.length === 0\n}\n\nconsole.log(closes("(a + (b)"))',
              expected: "false",
            },
            {
              when: "it starts with a closing one",
              after:
                '    }\n  }\n  return pile.length === 0\n}\n\nconsole.log(closes("]a["))',
              expected: "false",
            },
            {
              when: "a round one closes while a square one is open",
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
            "At a closing bracket, only one thing matters: which one was opened last?",
            "pop hands you the one on top, or undefined when the pile is empty. partner(sign) is the one you need",
            "Keep pile.pop() in a const. If it's not the same as partner(sign), return false",
          ],
        },
        {
          kind: "quiz",
          title: "Only counting",
          question:
            "Someone leaves out the pile and only counts: as many ( as ), and as many [ as ]. Which text gets past that check, though it's wrong?",
          options: ["((a)", "([a)]", "[a]]"],
          answer: 1,
          why: "It has one of each, so the counts are fine. But the round one closes while the square one inside it is still open. For that you have to know the order, and the pile knows it",
        },
      ],
    },
    {
      slug: "first-in-first-out",
      title: "First in, first out",
      summary: "Handle things in turn with a queue, without a shuffle",
      blocks: [
        {
          kind: "read",
          title: "Whose turn is it",
          body: "A kitchen cooks orders in the order they came: first in, first out. That's a queue. `push` lets one join at the back. `shift` takes the first one off, but then everyone behind it moves up a place. With 5 orders that's nothing. With 100,000 it's a long shuffle, for every single order. So let them stand, and remember whose turn it is.",
          figure: "line",
          code: {
            lang: "js",
            src: 'const line = ["ana", "budi", "eka"]\nconsole.log(line.shift()) // ana\nconsole.log(line) // ["budi","eka"]',
          },
        },
        {
          kind: "write",
          title: "Nobody has to move",
          prompt:
            "`line` stays as it is, and `turn` is the slot of the next order. Write the inside of `serve`: give back that order and go to the next slot, or give back `nobody` when everyone has had a turn. With 1,000 orders `shift` is still quick in real life, but we count the steps to see what a longer line would cost",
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
            "Nothing leaves the array. What changes when an order is done?",
            "Read the order in slot turn before you move on, or you skip one. And when is there nobody left?",
            "If turn is line.length, return nobody. Keep line[turn] in a const, make turn 1 bigger, and return the const",
          ],
        },
        {
          kind: "sort",
          title: "Which one goes first",
          question: "Which shape fits each of these?",
          groups: ["Stack", "Queue"],
          items: [
            {
              text: "Five people send something to the office printer at almost the same time",
              group: 1,
              why: "Who came first is helped first",
            },
            {
              text: "You press back to see the page you were on before this one",
              group: 0,
              why: "The page you left last is the one you want first",
            },
            {
              text: "Messages wait for a phone that's offline, and it's a chat, so it has to make sense",
              group: 1,
              why: "The oldest message has to come out first, or the answers come before the questions",
            },
            {
              text: "A function calls a function, which calls another one. Each has to finish before its caller goes on",
              group: 0,
              why: "The one that was called last is done first. Then the one that waited for it goes on",
            },
            {
              text: "A window opens on top of another one, and Escape closes one at a time",
              group: 0,
              why: "The newest window is on top, and has to go before you can reach the older one",
            },
            {
              text: "A video site makes small versions of uploads, and new ones never stop coming",
              group: 1,
              why: "If the newest went first, the old ones could wait forever",
            },
          ],
          hint: "Which one comes out first: the one that waited longest, or the newest one?",
        },
        {
          kind: "quiz",
          title: "Open all year",
          question:
            "A shop runs your `line` and `turn` for a year and never restarts. What goes wrong?",
          options: [
            "turn gets too big to use as a slot",
            "New orders wait longer and longer for their turn",
            "All orders of that year are still in the array",
          ],
          answer: 2,
          why: "Nobody ever leaves, so the array only grows. That's what you pay for not moving anyone. Real queues throw away the part that's done now and then, all at once",
        },
        {
          kind: "write",
          title: "Back in the line",
          prompt:
            "A computer runs many programs at once by giving each one a short turn. A job that isn't done yet joins the back again. Write what happens in one turn: `left` goes down by 1. If there's work left, the job goes back in the line, and if not, print its `name`",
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
            "First the job does its bit of work. Then there are two ways to go on",
            "The back of the line is the end of the array. While you're looping, it can still grow",
            "Take 1 off job.left. If it's still over 0, push the job onto line. If not, print job.name",
          ],
        },
      ],
    },
    {
      slug: "by-name",
      title: "Find it by its name",
      summary: "Count, group and match up with a Map",
      blocks: [
        {
          kind: "read",
          title: "Drawers with a label",
          body: "A `Set` knows that something was there. Often you need more: how many, how much, which ones. You may know `Map` from hash tables: a cabinet with a label on every drawer. `set` puts something in a drawer, `get` looks inside, and `has` says if there is one. Each takes about one step, like with a `Set`. Without that drawer, `get` gives `undefined`.",
          code: {
            lang: "js",
            src: 'const stock = new Map()\nstock.set("tea", 5)\nstock.set("tea", stock.get("tea") - 1)\n\nconsole.log(stock.get("tea")) // 4\nconsole.log(stock.has("cake")) // false',
          },
        },
        {
          kind: "write",
          title: "Who spent what",
          prompt:
            "Fill `totals`, so each name leads to everything that person spent. Someone can have more than one order",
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
            "For every order, one drawer changes. Whose?",
            "The first time, that drawer isn't there yet, and undefined plus a price is no number. What could you put in it first?",
            "Loop over orders. When totals doesn't have the name, set it to 0. Then set it to its old value plus the price",
          ],
        },
        {
          kind: "write",
          title: "Everything in its drawer",
          prompt:
            "The kitchen wants the dishes per table. Fill `tables`, so each table leads to an array of its dishes, in the order they came in",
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
            "It's the last step again, only there's a list in each drawer now instead of a number",
            "What goes in a new drawer, so that you can push to it right after?",
            "When tables doesn't have item.table, set it to an empty array. Then get that array and push item.dish",
          ],
        },
        {
          kind: "write",
          title: "Put names on the orders",
          prompt:
            "An order only knows the `userId`, and the page wants the name. For every order, push the user's name to `names`. With 1,000 users and 1,000 orders it has to stay quick, so don't search the users again for each order",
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
            "You ask the same thing a thousand times: who has this id? Make that one step",
            "First go through the users once and give each id a drawer. After that, go through the orders",
            "Make a Map, and set every user.id to user.name. Then, for each order, push what get gives you for order.userId",
          ],
        },
        {
          kind: "quiz",
          title: "From Maa to Mez",
          question:
            "Support often needs all customers whose name is between Maa and Mez. What's the best shape for the customers?",
          options: [
            "A Map from the name to the customer",
            "An array, sorted by name",
            "A Set of all the names",
          ],
          answer: 1,
          why: "A Map and a Set only jump to one exact name. In a sorted array you find Maa by halving, and all the others stand right behind it. The question decides the shape, not the data",
        },
      ],
    },
    {
      slug: "calls-itself",
      title: "A function that calls itself",
      summary: "Let one answer be made of smaller ones",
      blocks: [
        {
          kind: "read",
          title: "Ask the next room",
          body: "How many leaves are in the hill? The ant at the entrance counts her own room, and asks an ant in each room behind it the same question. Those do the same. An ant with no rooms behind her knows at once. A function can work like that by calling itself. That's recursion, and it always needs a case where it stops.",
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
          hint: "A call runs from the top again. Which line has to come first, so the calls stop at some point?",
          why: "The check on 0 has to come before the line that calls `add` again. Every call waits for the next one: `add(3)` for `add(2)`, then `add(1)`, then `add(0)`, which gives 0 and stops. Without that, the waiting calls pile up on the call stack until it's full",
          run: {
            lang: "js",
            before: "function add(n) {",
            after: "}\n\nconsole.log(add(3))",
          },
        },
        {
          kind: "write",
          title: "Count the comments",
          prompt:
            "A comment has `replies`, those can have replies too, and so on. `count` says how many there are together, with the comment itself. A comment without replies has nothing to loop over, so there it stops. Write the line in the loop",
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
              when: "it goes four deep",
              after:
                "  }\n  return total\n}\n\nconst d = { replies: [] }\nconst c = { replies: [d] }\nconst b = { replies: [c, d] }\nconsole.log(count({ replies: [b] }))",
              expected: "5",
            },
          ],
          hints: [
            "A reply is a comment too. Who already knows how to count a comment with everything under it?",
            "Trust the function: count gives the right number for a smaller comment. Where does that number go?",
            "Add count(reply) to total",
          ],
        },
        {
          kind: "write",
          title: "How deep does it go",
          prompt:
            "On a phone, replies that go too deep don't fit. Write the inside of `depth`: a comment without replies is 1 deep, and otherwise it's one more than its deepest reply. We count the steps for a long chain of replies",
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
            "Ask every reply how deep it goes. Which of those answers do you need?",
            "Keep the biggest one, like the highest price in a list. And ask each reply only once, because it has to ask everyone below it",
            "Loop over the replies and keep depth(reply) in a const. When that's over deepest, it's the new deepest. In the end, return deepest + 1",
          ],
        },
        {
          kind: "quiz",
          title: "The wrong place for it",
          question:
            "Someone adds up a plain list of 100,000 prices with a function that takes the first price and calls itself for the rest. What's the problem?",
          options: [
            "Too many calls are waiting for the next one",
            "The function forgets the total each time it calls itself",
            "Nothing, it's just another way to write a loop",
          ],
          answer: 0,
          why: "100,000 calls wait on top of each other, and most browsers stop long before that. A plain list is what a loop is for. Recursion fits data that has the same shape inside it, like replies in replies",
        },
      ],
    },
    {
      slug: "merge",
      title: "Merge two sorted lists",
      summary: "Only look at the front of each",
      blocks: [
        {
          kind: "read",
          title: "Two lines, one door",
          body: "Your phone shows messages from two apps as one list, sorted by time. Both lists are sorted already, so use that. Two lines of ants stand from small to big at one door. Only the two in front can be the smallest. The smaller one goes in, and you look again. Every look puts one ant in her place, so it's O(n).",
          figure: "door",
        },
        {
          kind: "write",
          title: "The smaller one goes in",
          prompt:
            "`i` is the front of `a` and `j` is the front of `b`. Write what happens in one round: the smaller of the two goes into `out`, and only that line moves up. The loop ends when one of the lines is empty. 4 and 9 come in the next step",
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
              when: "all of b is smaller",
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
            "Compare the two at the front. That's a[i] and b[j]",
            "Whoever goes in, their line moves up one. The other line stays as it is",
            "If a[i] <= b[j], push a[i] and make i 1 bigger. If not, push b[j] and make j 1 bigger",
          ],
        },
        {
          kind: "write",
          title: "The ones that are left",
          prompt:
            "4 and 9 are still standing outside. One line is empty, and what's left of the other is already sorted. Let the rest in, whichever line it is, without sorting anything",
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
              when: "one line is empty from the start",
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
            "Nobody has to be compared anymore. They only have to go in, one after the other",
            "You don't know which line has some left. But a loop for an empty line does nothing, so write one for each",
            "While i < a.length, push a[i] and go on. Then the same for j and b",
          ],
        },
        {
          kind: "quiz",
          title: "Just sort it",
          question:
            "A teammate puts both lists into one array and sorts that. It's one line of code. The lists have about 20 messages each. What do you say?",
          options: [
            "It won't work, because the lists have to be merged first",
            "Change it, because sorting takes more steps than merging",
            "Fine, with lists this short",
          ],
          answer: 2,
          why: "Merging takes fewer steps, but with 40 messages nobody can tell, and one line beats twenty. It's worth it for long lists, for lists that don't fit in memory, and inside a sort, as you'll see in the next lesson",
        },
        {
          kind: "write",
          title: "What's new today",
          prompt:
            "A phone and a server compare their files, both sorted by number. `old` is what the phone has, `now` is what the server has. Walk through both once, without a second copy in memory, and push to `added` what's only in `now`. Write what happens in one round. We count the steps with 1,000 files on each side",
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
              when: "the phone has nothing yet",
              after:
                "  }\n  return added\n}\n\nconsole.log(newOnes([], [4, 6]))",
              expected: "[4,6]",
            },
            {
              when: "files were deleted on the server",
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
            "Compare the two at the front. There are three things you can find: the same number, a new one, or one that's gone",
            "When now[j] is smaller than old[i], the phone doesn't have it, because everything after old[i] is even bigger. And when old is used up, all that's left is new",
            "If i is old.length or now[j] < old[i]: push now[j] and move j. If they're the same, move both. If not, move only i",
          ],
        },
      ],
    },
    {
      slug: "sort-cost",
      title: "What sorting costs",
      summary: "Sort by merging, and know when not to sort",
      blocks: [
        {
          kind: "read",
          title: "Ones, twos, fours",
          body: "Start with pots that each stand alone. One pot is always sorted. Merge them into pairs, the pairs into fours, and so on, until it's one row. Every round moves all n pots once. And the number of rounds is how often you can halve n. So sorting takes about n × log n steps: O(n log n). For 1,000 items that's 1,000 × 10.",
          figure: "rounds",
        },
        {
          kind: "write",
          title: "Sort by merging",
          prompt:
            "`merge` is yours from the last lesson. `slice` copies a part of an array, so `left` and `right` are the two halves. The code cuts the list until every item stands alone, and merges on the way back, like in the picture. Finish `mergeSort`: sort both halves, and make one sorted list out of them",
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
            say: "It sorts, but not by merging. Let mergeSort do the two halves",
          },
          hints: [
            "merge only works when both lists are sorted. left and right aren't yet",
            "Who can sort a list? You're writing that function right now, and it stops at one item",
            "Return merge of mergeSort(left) and mergeSort(right)",
          ],
        },
        {
          kind: "read",
          title: "The one that's built in",
          body: 'In real code you use `sort`, which costs about the same. It needs a function that compares two items: below 0 means `a` goes first. `(a, b) => a - b` is a short way to write one that gives back a minus b. Without it, `sort` compares everything as text, and "10" comes before "9". It also changes the array itself.',
          code: {
            lang: "js",
            src: "const list = [10, 9, 1]\n\nlist.sort()\nconsole.log(list) // [1,10,9]\n\nlist.sort((a, b) => a - b)\nconsole.log(list) // [1,9,10]",
          },
        },
        {
          kind: "write",
          title: "The cheapest first",
          prompt: "Sort `products`, so the cheapest one is on top",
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
            "sort needs to know which of two products comes first",
            "Your function gets two whole products, not two prices. And it has to give back a number, not true or false",
            "Call products.sort with a function that takes a and b and gives back a.price - b.price",
          ],
        },
        {
          kind: "quiz",
          title: "Only the lowest",
          question:
            "Someone wants the lowest of a million prices. They sort the list and take the first one. What's better?",
          options: [
            "One walk that remembers the lowest so far",
            "Search by halves, which takes only about 20 steps",
            "Nothing, because you need the order to know the lowest",
          ],
          answer: 0,
          why: "Sorting puts all of them in order, and you only asked for one. A walk takes a million steps, a sort about twenty million. Halving would need a sorted list first",
        },
      ],
    },
    {
      slug: "trees",
      title: "Trees",
      summary: "Everything has one parent, all the way up",
      blocks: [
        {
          kind: "read",
          title: "Folders in folders",
          body: "Folders sit in folders, replies hang under a comment, a page is made of parts in parts. That shape is a tree. One thing is at the top, the root, and all others have one parent. The rooms in the ant hill were one too. To do something with all of it, do it for one, and let the function call itself for the children.",
          code: {
            lang: "js",
            src: 'const disk = {\n  name: "disk",\n  size: 1,\n  folders: [\n    { name: "music", size: 40, folders: [] },\n    { name: "photos", size: 5, folders: [] },\n  ],\n}\nconsole.log(disk.folders[0].name) // music',
          },
        },
        {
          kind: "write",
          title: "Where did I put it",
          prompt:
            "`find` gives back the way to a folder, like `disk/photos/beach`, or `undefined` when it isn't there. That's what a function gives when it ends without a `return`. The folder you're in is checked already. Write what happens for each folder in it",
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
              when: "it's right in the top folder",
              after:
                '  }\n}\n\nconst disk = {\n  name: "disk",\n  folders: [\n    { name: "music", folders: [] },\n    { name: "work", folders: [] },\n  ],\n}\nconsole.log(find(disk, "work"))',
              expected: "disk/work",
            },
          ],
          hints: [
            "Ask the child to look for it, in itself and everything under it",
            "The child gives back the rest of the way, or undefined. Only one of those means you're done. What goes in front of it?",
            "Keep find(child, name) in a const. When it isn't undefined, return folder.name, a slash and that",
          ],
        },
        {
          kind: "write",
          title: "Your own pile",
          prompt:
            "The same walk works without a function that calls itself: keep the folders you still have to do on a pile of your own. Write what happens to one `folder`: add its `size` to `total`, and put its folders on the pile",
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
            "Two things: count this folder, and don't forget the ones in it",
            "The loop goes on as long as there's something on the pile. So what does push do here?",
            "Add folder.size to total. Then loop over folder.folders and push each one onto todo",
          ],
        },
        {
          kind: "quiz",
          title: "What did the pile do",
          question:
            "In the last step the pile was yours. Where was it when the function called itself?",
          options: [
            "Nowhere, a function that calls itself doesn't need one",
            "In the array of folders, which gets emptied one by one",
            "JavaScript kept it, as the call stack",
          ],
          answer: 2,
          why: "It's the same walk. With recursion JavaScript remembers where you were, and that's easier to read. Your own pile can get much higher, until the memory is full",
        },
        {
          kind: "quiz",
          title: "One in a million",
          question:
            "In a tree, every box holds 10 smaller boxes, and the boxes at the bottom hold one item each. How many levels do you go down to reach one item in a million?",
          options: ["6", "100,000", "20"],
          answer: 0,
          why: "Each level gives you 10 times as many: 10, 100, 1,000, and after 6 levels a million. If every box says what's in it, you need 6 choices. An index in a database finds a row in much the same way",
        },
      ],
    },
    {
      slug: "graphs",
      title: "Graphs",
      summary: "Things that connect any way they like",
      blocks: [
        {
          kind: "read",
          title: "There is no top",
          body: "Friends, streets, pages that link to each other. There's no top here, one thing can have many parents, and you can walk in circles. That shape is a graph: things, and connections between them. Keep a list of neighbors for each thing, in a `Map`. And when you walk through it, remember where you've been.",
          code: {
            lang: "js",
            src: 'const friends = new Map()\nfriends.set("ana", ["budi", "cici"])\nfriends.set("budi", ["ana"])\nfriends.set("cici", ["ana"])\n\nconsole.log(friends.get("ana").length) // 2',
          },
        },
        {
          kind: "sort",
          title: "One parent or many",
          question: "Which shape does each of these have?",
          groups: ["Tree", "Graph"],
          items: [
            {
              text: "Files and folders on your laptop",
              group: 0,
              why: "One way up from every file, and one folder at the top",
            },
            {
              text: "Pages on a website that link to each other",
              group: 1,
              why: "A page can be linked from many others, and links can bring you back to where you began",
            },
            {
              text: "A cup where the winners of two matches meet in the next one, up to the final",
              group: 0,
              why: "Every match leads to exactly one next match, and it all ends in the final",
            },
            {
              text: "Code packages that need other packages, and two of them need the same one",
              group: 1,
              why: "The shared one has two that point at it, so there's more than one way to it",
            },
            {
              text: "A family, with the mother and the father of everyone in it",
              group: 1,
              why: "Everyone has two above them, and cousins who marry share a grandfather",
            },
            {
              text: "Questions in a phone menu: press 1, then press 3, then press 2",
              group: 0,
              why: "There's one start, and one way to get to each question",
            },
          ],
          hint: "Can you get to the same place in two ways, or walk in a circle?",
        },
        {
          kind: "write",
          title: "Friends go both ways",
          prompt:
            "The app keeps every friendship as one pair. `friends` has an empty array for each person. Fill it from `pairs`. When ana knows budi, budi knows ana too",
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
              when: "you ask for cici",
              after: 'console.log(friends.get("cici"))',
              expected: '["ana"]',
            },
          ],
          hints: [
            "One pair changes two lists",
            "friends.get(pair.a) is the list of a. Who has to go in it? And whose list is the other one?",
            "For each pair, push pair.b to the list of pair.a, and pair.a to the list of pair.b",
          ],
        },
        {
          kind: "write",
          title: "Who can hear it",
          prompt:
            "Someone tells a secret, and everyone tells all their friends. How many people know in the end? Write what happens for each `friend`: only someone who hasn't heard it goes into `heard` and onto the pile",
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
            "Ana tells budi, and budi tells all his friends. Ana is one of those",
            "Ask heard first. Someone who knows it already has nothing new to tell",
            "If heard doesn't have the friend, add them to heard and push them onto todo",
          ],
        },
        {
          kind: "quiz",
          title: "Forgot to remember",
          question:
            "A program that follows links from page to page has no list of pages it has seen. The home page links to the shop, and the shop links back home. What happens?",
          options: [
            "It visits both once, and then there's nothing new",
            "It misses the shop, because it's still busy with home",
            "It never stops",
          ],
          answer: 2,
          why: "To the program, home is a new page every time. In a tree you can't come back to where you were. In a graph you can, so you need a Set of what you've seen",
        },
      ],
    },
    {
      slug: "ring-by-ring",
      title: "Ring by ring",
      summary: "Find the way with the fewest steps",
      blocks: [
        {
          kind: "read",
          title: "Like a drop in water",
          body: "Which way out of the hill has the fewest rooms? Go ring by ring. First every room next to you, then every room next to those. A queue does that by itself: rooms you found first get their turn first. So the first time you reach a room, you got there the shortest way. This is called breadth-first search, or BFS.",
          figure: "rings",
        },
        {
          kind: "write",
          title: "How many handshakes",
          prompt:
            "`steps` leads from a name to how far that person is from the start. Write what happens for each `friend`: someone who has no number yet gets one, one more than the person you came from, and joins the line",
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
              when: "it's the same person",
              after:
                '    }\n  }\n  return steps.get(goal)\n}\n\nconsole.log(distance("ana", "ana"))',
              expected: "0",
            },
            {
              when: "there's no way to get there",
              after:
                '    }\n  }\n  return steps.get(goal)\n}\n\nconsole.log(distance("ana", "eka"))',
              expected: "undefined",
            },
            {
              when: "there's a long way around, and a short one",
              before: `${CIRCLE}\n\n${DISTANCE}`,
              after:
                '    }\n  }\n  return steps.get(goal)\n}\n\nconsole.log(distance("ana", "eka"))',
              expected: "2",
            },
          ],
          hints: [
            "It's like the secret, only now you write down how far it traveled",
            "Having a number means you've been seen. And the new number depends on the person whose turn it is",
            "If steps doesn't have the friend, set the friend to steps.get(name) + 1, and push the friend onto line",
          ],
        },
        {
          kind: "quiz",
          title: "A pile instead of a line",
          question:
            "Someone swaps the queue for a stack and always takes the newest one. Everything else stays the same. What goes wrong?",
          options: [
            "Some people can get a number that's too high",
            "Nothing, because it still asks every friend of every friend",
            "It never stops, because the pile never gets empty",
          ],
          answer: 0,
          why: "A stack runs on from the one it found last, while the others wait. Your own friends still get a 1. But it can reach someone further away along a detour first, and that number gets written down. To know who you can reach, a stack is fine",
        },
        {
          kind: "write",
          title: "The way itself",
          prompt:
            "Now you want the way, not only its length. While searching, someone kept in `cameFrom` who found whom first. Ana was the start, so she came from `null`, which means nothing, on purpose. Start at the `goal`, push every name to `way`, and walk back until there's nobody before you. The last line turns it around",
          lang: "js",
          before:
            'const cameFrom = new Map()\ncameFrom.set("ana", null)\ncameFrom.set("budi", "ana")\ncameFrom.set("cici", "ana")\ncameFrom.set("fani", "budi")\ncameFrom.set("gita", "fani")\n\nfunction wayTo(goal) {\n  const way = []\n  let here = goal',
          after: '  return way.reverse()\n}\n\nconsole.log(wayTo("gita"))',
          solution:
            "  while (here !== null) {\n    way.push(here)\n    here = cameFrom.get(here)\n  }",
          expected: '["ana","budi","fani","gita"]',
          cases: [
            {
              when: "it's one step",
              after: '  return way.reverse()\n}\n\nconsole.log(wayTo("cici"))',
              expected: '["ana","cici"]',
            },
            {
              when: "you're already there",
              after: '  return way.reverse()\n}\n\nconsole.log(wayTo("ana"))',
              expected: '["ana"]',
            },
          ],
          hints: [
            "You don't know how many steps back it is, only where to stop",
            "cameFrom.get(here) is the person before this one. Write down where you are before you go there",
            "While here isn't null: push here to way, and then make here cameFrom.get(here)",
          ],
        },
        {
          kind: "quiz",
          title: "On a road map",
          question:
            "You use this for a road map. One way goes through 2 towns and is 200 km. Another goes through 5 towns and is 60 km. Which one does it find?",
          options: [
            "The one of 60 km, because that's the shortest",
            "The one through 2 towns",
            "Both, because they end in the same place",
          ],
          answer: 1,
          why: "Every connection counts as one step here, long or short. That's right for handshakes and rooms, not for roads. Roads with lengths need another way to choose who's next, and that's in the Advanced level",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The museum map",
      summary: "Show visitors the shortest way through an old palace",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Lost between the paintings",
          body: "A museum in an old palace has 60 rooms, and visitors get lost. Ana builds a map for their phones. All she has is a list of the doors, and which two rooms each one connects. The app has to show the way through the fewest rooms, and which wing has the most to see. You build it piece by piece.",
        },
        {
          kind: "write",
          title: "From doors to rooms",
          prompt:
            "Write the inside of `roomsNextTo`. It gives back a `Map` where every room leads to an array of the rooms next to it. You can walk through a door both ways, and no room has a list yet",
          lang: "js",
          before: "function roomsNextTo(doors) {\n  const next = new Map()",
          after:
            '  return next\n}\n\nconst next = roomsNextTo([\n  { a: "hall", b: "garden" },\n  { a: "cafe", b: "hall" },\n])\nconsole.log(next.get("hall"))\nconsole.log(next.get("cafe"))',
          solution:
            "  for (const door of doors) {\n    if (!next.has(door.a)) next.set(door.a, [])\n    if (!next.has(door.b)) next.set(door.b, [])\n    next.get(door.a).push(door.b)\n    next.get(door.b).push(door.a)\n  }",
          expected: '["garden","cafe"]\n["hall"]',
          cases: [
            {
              when: "there are three rooms in a circle",
              after:
                '  return next\n}\n\nconst next = roomsNextTo([\n  { a: "x", b: "y" },\n  { a: "y", b: "z" },\n  { a: "z", b: "x" },\n])\nconsole.log(next.get("x"), next.get("z"), next.size)',
              expected: '["y","z"] ["y","x"] 3',
            },
          ],
          hints: [
            "One door is news for two rooms",
            "Before you can push to a room's list, the room needs one. That goes for both sides of the door",
            "For each door: when next doesn't have a or b, set it to an empty array. Then push b to the list of a, and a to the list of b",
          ],
        },
        {
          kind: "write",
          title: "Search the palace",
          prompt:
            "Now the search, ring by ring. `cameFrom` says for every room you reached from which room you first got there. The start came from `null`. Write what happens after a room gets its turn. `next` is the map you just made",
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
              when: "a room has no doors anyone can use",
              after:
                '  }\n  return cameFrom\n}\n\nconst next = new Map()\nnext.set("hall", ["gold"])\nnext.set("gold", ["hall"])\nnext.set("attic", [])\nconst cameFrom = search(next, "hall")\nconsole.log(cameFrom.get("gold"), cameFrom.has("attic"))',
              expected: "hall false",
            },
          ],
          hints: [
            "A room gets its turn. Who can you reach from it?",
            "Some of those rooms you've seen already, and they keep what they have. How can cameFrom tell you that?",
            "Loop over next.get(room). When cameFrom doesn't have the other room, set it to room, and push it onto line",
          ],
        },
        {
          kind: "write",
          title: "Show the way",
          prompt:
            "Write the inside of `wayTo`: an array of rooms, from the start to the `goal`. The start is the room that came from `null`. When nobody ever reached the goal, give back `no way`",
          lang: "js",
          before: "function wayTo(cameFrom, goal) {",
          after:
            '}\n\nconst cameFrom = new Map()\ncameFrom.set("hall", null)\ncameFrom.set("gold", "hall")\ncameFrom.set("garden", "hall")\ncameFrom.set("cafe", "gold")\ncameFrom.set("maps", "garden")\nconsole.log(wayTo(cameFrom, "cafe"))\nconsole.log(wayTo(cameFrom, "attic"))',
          solution:
            '  if (!cameFrom.has(goal)) return "no way"\n  const way = []\n  let here = goal\n  while (here !== null) {\n    way.push(here)\n    here = cameFrom.get(here)\n  }\n  return way.reverse()',
          expected: '["hall","gold","cafe"]\nno way',
          cases: [
            {
              when: "you're there already",
              after:
                '}\n\nconst cameFrom = new Map()\ncameFrom.set("hall", null)\nconsole.log(wayTo(cameFrom, "hall"))',
              expected: '["hall"]',
            },
            {
              when: "you start at the gate",
              after:
                '}\n\nconst cameFrom = new Map()\ncameFrom.set("gate", null)\ncameFrom.set("hall", "gate")\ncameFrom.set("gold", "hall")\nconsole.log(wayTo(cameFrom, "hall"))',
              expected: '["gate","hall"]',
            },
          ],
          hints: [
            "You can only walk back from the goal, one room at a time. First check that you can start at all",
            "Go on until here is null. And then the rooms are in the wrong order, but an array has reverse",
            "If cameFrom doesn't have goal, return no way. While here isn't null: push here, then go to cameFrom.get(here). Return way.reverse()",
          ],
        },
        {
          kind: "write",
          title: "What a wing holds",
          prompt:
            "A wing has rooms, a room has cases, a case can have boxes in it. Each has a number of `objects` of its own and a list called `inside`. Write the inside of `countAll`: all objects in it, however deep they are",
          lang: "js",
          before: "function countAll(place) {",
          after:
            "}\n\nconst wing = {\n  objects: 2,\n  inside: [\n    { objects: 10, inside: [{ objects: 5, inside: [] }] },\n    { objects: 1, inside: [] },\n  ],\n}\nconsole.log(countAll(wing))",
          solution:
            "  let total = place.objects\n  for (const part of place.inside) {\n    total = total + countAll(part)\n  }\n  return total",
          expected: "18",
          cases: [
            {
              when: "a case has nothing inside it",
              after: "}\n\nconsole.log(countAll({ objects: 7, inside: [] }))",
              expected: "7",
            },
            {
              when: "it's four deep",
              after:
                "}\n\nconst d = { objects: 1, inside: [] }\nconst c = { objects: 1, inside: [d, d] }\nconst b = { objects: 0, inside: [c] }\nconsole.log(countAll({ objects: 3, inside: [b, c] }))",
              expected: "9",
            },
          ],
          hints: [
            "Every part looks like the whole: some objects, and more parts",
            "You don't have to know how deep it goes. Let a part count itself, everything in it too",
            "Start total at place.objects. For each part in place.inside, add countAll(part). Return total",
          ],
        },
        {
          kind: "write",
          title: "The fullest wing first",
          prompt:
            "The first screen shows the wings, the one with the most objects on top. `countAll` is yours. Sort `wings` that way",
          lang: "js",
          fold: COUNT_ALL,
          before: `${COUNT_ALL}\n\nconst wings = [\n  { name: "east", objects: 9, inside: [] },\n  {\n    name: "west",\n    objects: 0,\n    inside: [{ objects: 100, inside: [] }],\n  },\n  { name: "north", objects: 30, inside: [] },\n]`,
          after: "for (const wing of wings) {\n  console.log(wing.name)\n}",
          solution: "wings.sort((a, b) => countAll(b) - countAll(a))",
          expected: "west\nnorth\neast",
          cases: [
            {
              when: "the objects are deep inside",
              before: `${COUNT_ALL}\n\nconst box = { objects: 7, inside: [] }\nconst wings = [\n  { name: "a", objects: 12, inside: [] },\n  { name: "b", objects: 1, inside: [{ objects: 0, inside: [box, box] }] },\n]`,
              expected: "b\na",
            },
          ],
          hints: [
            "sort needs a function that says which of two wings comes first",
            "It gets two whole wings. What number do you want from each? And the biggest has to come first this time",
            "Call wings.sort with a function that takes a and b, and gives back countAll(b) - countAll(a)",
          ],
        },
        {
          kind: "essay",
          title: "The long way round",
          question:
            "A teammate read that `shift` is slow, and changed your search: it now takes the next room with `pop`, from the end of the line. Every visitor still finds the cafe, but some get sent through half the palace. Explain what happened, and what they should do instead.",
          points: [
            "pop takes the room that was found last, so the search follows one way to its end instead of going ring by ring, and the first way it finds to a room can be a detour",
            "It has to be first in, first out, so rooms that were found first go first, and then the first way to a room has the fewest rooms",
            "Take the next room from the front again: with 60 rooms shift is quick enough, or keep a number for whose turn it is so nobody has to move",
          ],
          sample:
            "With pop the line became a pile. It takes the room you found last, so it runs down one corridor while the other rooms are still waiting. It gets everywhere, but it writes down the first way it finds, and that can go through half the palace. You need the room that has waited longest, because then you go ring by ring and the first way to a room is the one with the fewest rooms. So take from the front again. This palace has 60 rooms, and nobody notices shift there. If the line ever gets really long, leave everyone where they are and keep a number for whose turn it is.",
        },
      ],
    },
  ],
})
