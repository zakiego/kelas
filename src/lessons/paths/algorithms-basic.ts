import { defineLevel } from "../types"

// Lists for the counted steps. Making them is free, see `work` in types.ts.
const PEOPLE = "Array.from({ length: 1000 }, (_, i) => `name ${i}`)"
// In the order of the alphabet, because every number has as many digits.
const SORTED = "Array.from({ length: 1000 }, (_, i) => `name ${1000 + i}`)"

export const basic = defineLevel({
  id: "basic",
  goal: "work out how much slower code gets when the data grows, and fix the slow part",
  needs: "JavaScript Basic",
  lessons: [
    {
      slug: "count-the-steps",
      title: "Count the steps",
      summary: "Measure how much work your code does, without a clock",
      blocks: [
        {
          kind: "read",
          title: "Measure work by counting steps",
          body: "A shop looks up the customer of every order by going through its customer list from the start. With 10 customers that's quick. With 100,000 there are many more names to look at, so the page gets slow.\n\nSeconds don't measure this well, because the same code needs more time on an old phone than on a new laptop. So programmers count steps. A step is one small piece of work, like looking at one name, and the number of steps is the same on every device.\n\nIn the drawing, the ant is your code and the pots are the items in the list. She's looking for honey, and every pot she opens is one step.",
          figure: "pots",
        },
        {
          kind: "write",
          title: "Count the names you look at",
          prompt:
            "`stepsTo` returns how many names the loop looks at until it finds `wanted`, and `wanted` itself counts too. Write the inside of the loop: count the name, and stop when it's the one you want. A `return` ends the loop and the function at once",
          lang: "js",
          before:
            "function stepsTo(names, wanted) {\n  let steps = 0\n  for (const name of names) {",
          after:
            '  }\n  return steps\n}\n\nconst names = ["ana", "budi", "eka", "dodi"]\nconsole.log(stepsTo(names, "eka"))',
          solution:
            "    steps = steps + 1\n    if (name === wanted) return steps",
          expected: "3",
          cases: [
            {
              when: "the first name is the one you want",
              after:
                '  }\n  return steps\n}\n\nconsole.log(stepsTo(["ana", "budi"], "ana"))',
              expected: "1",
            },
            {
              when: "the name isn't in the list",
              after:
                '  }\n  return steps\n}\n\nconsole.log(stepsTo(["ana", "budi", "eka"], "zoe"))',
              expected: "3",
            },
          ],
          hints: [
            "Two things happen for every name: you count it, and you check if it's the one you want",
            "The name you want counts as a step too. So which has to come first, counting or checking?",
            "Add 1 to steps. Then, if name is the same as wanted, return steps",
          ],
        },
        {
          kind: "quiz",
          title: "Search for a name that isn't there",
          question:
            "The shop has 100,000 customers, in no particular order. You look for Zoe, who never bought anything. How many names does your loop look at?",
          options: [
            "Only a few, it soon notices she isn't there",
            "About 50,000, because on average you find someone halfway",
            "All 100,000",
          ],
          answer: 2,
          why: "The names are in no order, so Zoe could still be the very last one. Your loop only knows she isn't there after looking at all 100,000. This is called the worst case: the most steps the code can need. Programmers usually count this one, because that's when the page is slowest",
        },
        {
          kind: "quiz",
          title: "The same search on two devices",
          question:
            "Ana and Budi run the same search on the same list. Ana's laptop needs 4 milliseconds, Budi's old phone 90. What do you know for sure?",
          options: [
            "Both took the same number of steps",
            "Budi's phone took more steps",
            "Ana's laptop can skip some of the names",
          ],
          answer: 0,
          why: "The code and the list are the same, so the number of steps is the same too. The phone just needs more time for each step. So the difference comes from the device, and not from the code",
        },
        {
          kind: "sort",
          title: "Which jobs take more steps on a longer list",
          question:
            "Your array gets longer every day. Which of these jobs take more steps because of that?",
          groups: ["Stays the same", "Gets more"],
          items: [
            {
              text: "Print the last name, with `names[names.length - 1]`",
              group: 0,
              why: "You know the number of the slot, so the code goes straight to it and never looks at the other names",
            },
            {
              text: "Find the lowest price in the shop",
              group: 1,
              why: "The lowest price can be in any slot, so the code has to look at every price",
            },
            {
              text: "Say how many orders came in, with `orders.length`",
              group: 0,
              why: "An array keeps track of its own length, so nothing has to be counted when you ask for it",
            },
            {
              text: "Put one guest at the end with `push`",
              group: 0,
              why: "The guest goes into the next free slot, and the other guests don't have to move",
            },
            {
              text: "Make sure that no order is over 500",
              group: 1,
              why: "An order over 500 can be anywhere, so you have to check all of them, up to the last one",
            },
          ],
          hint: "Can the code do this job without looking at the other items?",
        },
      ],
    },
    {
      slug: "loop-in-a-loop",
      title: "Nested loops",
      summary:
        "See why comparing every item with every item takes so many steps",
      blocks: [
        {
          kind: "read",
          title: "Nested loops compare every pair",
          body: "You want to find the photos you saved twice. The simplest way is to compare each photo with every photo in the list. In code that's a loop inside a loop, called a nested loop. The outer loop picks one photo, `a`. Then the inner loop goes through the whole list, so `a` gets compared with every photo `b`.\n\nEach round of the inner loop is one step. With 4 photos that's 4 × 4 = 16 steps. With 8 photos it's 8 × 8 = 64. So a list that's twice as long takes four times the work.\n\nIn the drawing, each ant is one round of the outer loop, and each lamp is one step. The code below counts the steps for 3 photos.",
          figure: "floors",
          code: {
            lang: "js",
            src: 'const photos = ["cat", "sea", "cat"]\nlet steps = 0\nfor (const a of photos) {\n  for (const b of photos) {\n    steps = steps + 1\n  }\n}\nconsole.log(steps) // 9',
          },
        },
        {
          kind: "write",
          title: "Find the friends two people share",
          prompt:
            "Two people want to know which friends they share. For each friend in `mine`, go through all the names in `yours`. When the two names are the same, push that name to `shared`",
          lang: "js",
          before:
            'const mine = ["ana", "budi", "cici"]\nconst yours = ["dodi", "cici", "ana"]\nconst shared = []',
          after: "console.log(shared)",
          solution:
            "for (const a of mine) {\n  for (const b of yours) {\n    if (a === b) shared.push(a)\n  }\n}",
          expected: '["ana","cici"]',
          cases: [
            {
              when: "they share nobody",
              before:
                'const mine = ["ana"]\nconst yours = ["budi", "eka"]\nconst shared = []',
              expected: "[]",
            },
            {
              when: "they only share the last friend",
              before:
                'const mine = ["fani", "gita", "hadi"]\nconst yours = ["ana", "hadi"]\nconst shared = []',
              expected: '["hadi"]',
            },
          ],
          hints: [
            "Take the first name from mine and compare it with every name in yours. Then do the same with the next name",
            "That's a nested loop. Only the inner loop has both names, so that's where you compare them",
            "Loop over mine, and inside that loop over yours. When the two names are the same, push one of them to shared",
          ],
        },
        {
          kind: "quiz",
          title: "Two lists of different lengths",
          question:
            "Now you have 300 friends and the other person has 200. How often does the code inside both loops run?",
          options: ["500 times", "60,000 times", "90,000 times"],
          answer: 1,
          why: "The outer loop runs 300 times, and each time the inner loop goes through all 200 names. That's 300 × 200 = 60,000. So with a nested loop you multiply the two lengths",
        },
        {
          kind: "quiz",
          title: "The rounds for a total and a count",
          question:
            "`orders` has 1,000 orders. How many rounds do these two loops run in total?",
          code: {
            lang: "js",
            src: "let total = 0\nfor (const order of orders) {\n  total = total + order.price\n}\n\nlet unpaid = 0\nfor (const order of orders) {\n  if (!order.paid) unpaid = unpaid + 1\n}",
          },
          options: ["1,000,000", "1,000", "2,000"],
          answer: 2,
          why: "The second loop only starts when the first one is done, so you add their rounds: 1,000 + 1,000 = 2,000. You only multiply when one loop is inside the other",
        },
        {
          kind: "write",
          title: "Work out the rounds of a report",
          prompt:
            "A report is made from `n` orders. First it loops over the orders once to get the total. After that, it compares every order with every order to find doubles. Write the inside of `rounds`: return how many rounds that is together. Work it out without a loop",
          lang: "js",
          before: "function rounds(n) {",
          after: "}\n\nconsole.log(rounds(10))\nconsole.log(rounds(1000))",
          solution: "  return n + n * n",
          expected: "110\n1001000",
          cases: [
            {
              when: "there's one order",
              after: "}\n\nconsole.log(rounds(1))",
              expected: "2",
            },
            {
              when: "there are 2,000 orders",
              after: "}\n\nconsole.log(rounds(2000))",
              expected: "4002000",
            },
          ],
          hints: [
            "The report has two parts, and the second one starts when the first is done",
            "The first part is a single loop, and the second is a nested loop. For which one do you multiply? And how do you put the two parts together?",
            "Return n for the total, plus n times n for the doubles",
          ],
        },
      ],
    },
    {
      slug: "twice-the-data",
      title: "Twice the data",
      summary: "Find out how the steps grow when the list gets twice as long",
      blocks: [
        {
          kind: "read",
          title: "How the number of steps grows",
          body: "Your code takes 10,000 steps today. That number alone doesn't tell you if it's still fast next year, when there's more data. So look at how the number of steps grows: when the list gets twice as long, how many times as many steps does the code take? Programmers call this time complexity.\n\nThe table shows three kinds of code. Taking the first item is always 1 step. One loop over the list takes twice as many steps when the list doubles. A nested loop takes four times as many, because 200 × 200 is four times 100 × 100.\n\nThat's why a nested loop can feel fast with a small list, and become too slow when the list grows.",
          table: {
            caption: "Number of steps the code takes",
            head: ["What the code does", "100 items", "200 items"],
            rows: [
              ["Take the first item", "1", "1"],
              ["One loop over the list", "100", "200"],
              ["Nested loop, compare every pair", "10,000", "40,000"],
            ],
          },
        },
        {
          kind: "quiz",
          title: "Predict the steps for 400 orders",
          question:
            "You can't see the code, only how many steps it took: 5,000 for 100 orders and 20,000 for 200 orders. How many steps do you expect for 400?",
          options: ["40,000", "80,000", "320,000"],
          answer: 1,
          why: "When the orders doubled from 100 to 200, the steps went from 5,000 to 20,000, which is four times as many. When the orders double again to 400, the same thing happens: 4 × 20,000 = 80,000",
        },
        {
          kind: "sort",
          title: "What happens when the list doubles",
          question:
            "Every list here gets twice as long. What happens to the number of steps?",
          groups: ["The same", "Twice", "About 4 times"],
          items: [
            {
              text: "Go through all orders for the total, then through all of them again for the highest",
              group: 1,
              why: "These are two loops, one after the other. Each loop gets longer, but there aren't more loops than before",
            },
            {
              text: "Compare every photo with all photos, to find doubles",
              group: 2,
              why: "There are more photos to compare, and each of them has to be compared with more photos too",
            },
            {
              text: "Show the first ten posts of the feed",
              group: 0,
              why: "This loop always stops after ten posts, however long the feed is",
            },
            {
              text: "Send one reminder to each customer",
              group: 1,
              why: "Each new customer adds one reminder. The work for the other customers doesn't change",
            },
            {
              text: "Let every player in the club play against every player",
              group: 2,
              why: "There are more players, and each of them has to play against more people too",
            },
            {
              text: "Show the newest message, which is the last one in the array",
              group: 0,
              why: "You know which slot it's in, so the code doesn't have to look at the older messages",
            },
          ],
          hint: "Work it out for a list of 10 and for a list of 20. How many steps does each of them take?",
        },
        {
          kind: "quiz",
          title: "How much a faster computer helps",
          question:
            "Your page compares every name with every name. With 10,000 names that takes one second. You buy a computer that's 100 times as fast. How many names can it compare in one second?",
          options: ["100,000", "1,000,000", "Still 10,000"],
          answer: 0,
          why: "The new computer can do 100 times as many steps in a second. But with 10 times as many names, a nested loop already needs 10 × 10 = 100 times as many steps. So a computer that's 100 times as fast can only handle 10 times as many names",
        },
        {
          kind: "write",
          title: "Predict the next count",
          prompt:
            "Someone counted the steps of a program twice: `first` is the count for 100 items, `second` is the count for 200. In this program, every time the items double, the steps are multiplied by the same number. Write the inside of `next`: return how many steps it takes for 400 items",
          lang: "js",
          before: "function next(first, second) {",
          after:
            "}\n\nconsole.log(next(300, 600))\nconsole.log(next(10000, 40000))",
          solution: "  return second * (second / first)",
          expected: "1200\n160000",
          cases: [
            {
              when: "the count stayed at 3",
              after: "}\n\nconsole.log(next(3, 3))",
              expected: "3",
            },
            {
              when: "it went from 50 to 400",
              after: "}\n\nconsole.log(next(50, 400))",
              expected: "3200",
            },
          ],
          hints: [
            "How many times as big is the second count as the first? From 200 to 400 items the same thing happens once more",
            "To find out how many times as big it is, divide the second count by the first",
            "Divide second by first, and multiply second by the result",
          ],
        },
      ],
    },
    {
      slug: "hidden-loops",
      title: "Hidden loops",
      summary: "See how one call to includes can take many steps",
      blocks: [
        {
          kind: "read",
          title: "How includes searches an array",
          body: "`includes` tells you if a value is in an array. You write one word, but the computer takes many steps for it. It looks at the items one by one, until it finds the value or gets to the end. So `includes` has a loop inside it, and you just don't see that loop in your own code.\n\nIn the code below, `budi` is the second name, so the search takes 2 steps. `zoe` isn't in the array, so it looks at all 3 names before it says `false`.\n\nThis matters most when you use `includes` inside a loop. Then you have a nested loop, even though you only wrote one `for`.",
          code: {
            lang: "js",
            src: 'const names = ["ana", "budi", "eka"]\n\nconsole.log(names.includes("budi")) // true, 2 steps\nconsole.log(names.includes("zoe")) // false, 3 steps',
          },
        },
        {
          kind: "write",
          title: "Check if a name is free",
          prompt:
            "Someone picks a name for their account. Write the inside of `isFree`: return `true` when nobody in `taken` has that name yet, and `false` when somebody does",
          lang: "js",
          before:
            'const taken = ["ana", "budi", "eka"]\n\nfunction isFree(name) {',
          after: '}\n\nconsole.log(isFree("zoe"))\nconsole.log(isFree("budi"))',
          solution: "  return !taken.includes(name)",
          expected: "true\nfalse",
          cases: [
            {
              when: "nobody has an account yet",
              before: "const taken = []\n\nfunction isFree(name) {",
              after: '}\n\nconsole.log(isFree("ana"))',
              expected: "true",
            },
            {
              when: "someone wants to be called ana",
              after: '}\n\nconsole.log(isFree("ana"))',
              expected: "false",
            },
          ],
          hints: [
            "includes answers the opposite question. Which question is that?",
            "includes gives true when the name is already taken. JavaScript has an operator that turns true into false, and false into true",
            "Return an exclamation mark, and right after it taken.includes(name)",
          ],
        },
        {
          kind: "write",
          title: "Remove the doubles from a list",
          prompt:
            "Some people signed up twice. Fill `result` with the names from `signups`, so that every name is in it once, in the order they signed up",
          lang: "js",
          before:
            'const signups = ["ana", "budi", "ana", "eka"]\nconst result = []',
          after: "console.log(result)",
          solution:
            "for (const name of signups) {\n  if (!result.includes(name)) result.push(name)\n}",
          expected: '["ana","budi","eka"]',
          cases: [
            {
              when: "one person signed up three times",
              before:
                'const signups = ["dodi", "dodi", "cici", "dodi"]\nconst result = []',
              expected: '["dodi","cici"]',
            },
          ],
          hints: [
            "Go through the signups one by one, and only add a name when it's new",
            "A name is new when result doesn't have it yet. You asked almost the same question in the last exercise",
            "Loop over signups. When result doesn't include the name, push it to result",
          ],
        },
        {
          kind: "quiz",
          title: "Count the steps inside includes",
          question:
            "This code checks 1,000 emails against a list of 5,000 blocked addresses. None of the emails is blocked. How many steps does `includes` take in total?",
          code: {
            lang: "js",
            src: "for (const email of emails) {\n  if (blocked.includes(email)) {\n    console.log(email)\n  }\n}",
          },
          options: ["5,000,000", "6,000", "25,000,000"],
          answer: 0,
          why: "None of the emails is on the blocked list, so `includes` has to look at all 5,000 addresses every time. The loop does that for 1,000 emails, so it's 1,000 × 5,000 = 5,000,000 steps",
        },
        {
          kind: "quiz",
          title: "Why a long feed gets slow",
          question:
            "A feed adds 20 posts each time you scroll. After that, the code goes through the whole feed again and uses `includes` to keep every post only once. At first it's smooth. After a lot of scrolling, the page freezes for a moment at every scroll. Why?",
          options: [
            "push takes longer when the array gets longer",
            "includes can only handle a short array",
            "With twice as many posts, there are four times as many steps",
          ],
          answer: 2,
          why: "For each post, `includes` searches the posts that came before it. With 100 posts that's 50 on average, so 100 × 50 = 5,000 steps. With 10,000 posts it's 10,000 × 5,000 = 50 million, at every scroll. `push` isn't the problem, because it only fills the next free slot",
        },
      ],
    },
    {
      slug: "remember",
      title: "Find things fast with a Set",
      summary: "Check in about one step if you've seen something before",
      blocks: [
        {
          kind: "read",
          title: "A Set finds a value in about one step",
          body: "`includes` gets slower when the array gets longer, because it looks at the items one by one. A `Set` is a collection made for checking if a value is in it. It calculates a number from the value itself, and that number says where the value is stored. So it only looks in that one place. That's about one step, however many values there are.\n\n`new Set()` makes an empty Set, `add` puts a value in, and `has` answers `true` or `false`.\n\nIn the drawing, a guard first checks the guests one by one, like `includes`. Then she gets a board with a hook for each letter, and for budi she only looks at the b. A real Set calculates with the whole value, not only the first letter.",
          figure: "guard",
          code: {
            lang: "js",
            src: 'const seen = new Set()\nseen.add("ana")\nseen.add("budi")\n\nconsole.log(seen.has("ana")) // true\nconsole.log(seen.has("zoe")) // false',
          },
        },
        {
          kind: "write",
          title: "Find the first double",
          prompt:
            "`firstTwice` returns the first name that shows up for a second time. Write the inside of the loop, and use `seen` to remember the names you've had. Go through `names` only once: your code also runs with 1,000 names, and we count how many rounds and searches it needs",
          lang: "js",
          before:
            "function firstTwice(names) {\n  const seen = new Set()\n  for (const name of names) {",
          after:
            '  }\n}\n\nconsole.log(firstTwice(["ana", "budi", "eka", "budi", "ana"]))',
          solution: "    if (seen.has(name)) return name\n    seen.add(name)",
          expected: "budi",
          cases: [
            {
              when: "the last name is the double",
              after:
                '  }\n}\n\nconsole.log(firstTwice(["cici", "dodi", "cici"]))',
              expected: "cici",
            },
            {
              when: "there are no doubles",
              after: '  }\n}\n\nconsole.log(firstTwice(["ana", "budi"]))',
              expected: "undefined",
            },
          ],
          work: {
            when: "1,000 names",
            data: `const many = ${PEOPLE}\nmany.push("name 998")`,
            after: "  }\n}\n\nconsole.log(firstTwice(many))",
            expected: "name 998",
            enough: 1001,
            most: 3000,
          },
          hints: [
            "For each name there are two things to do: check if you've had it before, and remember it for later",
            "Check seen first. If you add the name before you check, every name looks like a double",
            "If seen has the name, return it. If it doesn't, add the name to seen",
          ],
        },
        {
          kind: "write",
          title: "Remove doubles in about 1,000 steps",
          prompt:
            "Write the inside of `once`: return every name one time, in the order they came. With `includes`, this took 500,500 steps for 1,000 names. This time it has to be about 1,000",
          lang: "js",
          before: "function once(names) {\n  const result = []",
          after:
            '  return result\n}\n\nconsole.log(once(["ana", "budi", "ana", "eka"]))',
          solution:
            "  const seen = new Set()\n  for (const name of names) {\n    if (!seen.has(name)) result.push(name)\n    seen.add(name)\n  }",
          expected: '["ana","budi","eka"]',
          cases: [
            {
              when: "one name is in the list three times",
              after:
                '  return result\n}\n\nconsole.log(once(["dodi", "dodi", "cici", "dodi"]))',
              expected: '["dodi","cici"]',
            },
          ],
          work: {
            when: "1,000 names",
            data: `const many = ${PEOPLE}`,
            after: "  return result\n}\n\nconsole.log(once(many).length)",
            expected: "1000",
            enough: 1000,
            most: 4000,
          },
          hints: [
            "The loop is the same as before. The slow part is how you check if you've already had a name",
            "You need two things: an array for the names you return, and a Set to check which names you've had",
            "Make a new Set. For each name: when the Set doesn't have it, push it to result. Then add it to the Set",
          ],
        },
        {
          kind: "quiz",
          title: "What a Set costs",
          question:
            "The `Set` brought your code from 500,500 steps down to about 1,000. What's the downside?",
          options: [
            "There is none, it only gets better",
            "Memory, because every name is now kept in a second place",
            "The order, because the names come out mixed up",
          ],
          answer: 1,
          why: "The names are now in the array and in the Set, so they take up more memory. With millions of names that can become a problem. Also, checking a Set takes a bit more time than looking at one item of an array, so for a very short list a Set doesn't help",
        },
        {
          kind: "write",
          title: "Find shared friends in big lists",
          prompt:
            "Two people have 1,000 friends each. With a nested loop, finding the friends they share takes a million steps. Write the inside of `sharedFriends` so it takes a few thousand steps, and keep the names in the order of `mine`. `new Set(yours)` makes a Set with all the names of an array at once",
          lang: "js",
          before: "function sharedFriends(mine, yours) {\n  const shared = []",
          after:
            '  return shared\n}\n\nconst mine = ["ana", "budi", "cici"]\nconst yours = ["dodi", "cici", "ana"]\nconsole.log(sharedFriends(mine, yours))',
          solution:
            "  const theirs = new Set(yours)\n  for (const name of mine) {\n    if (theirs.has(name)) shared.push(name)\n  }",
          expected: '["ana","cici"]',
          cases: [
            {
              when: "they share nobody",
              after:
                '  return shared\n}\n\nconsole.log(sharedFriends(["ana"], ["budi", "eka"]))',
              expected: "[]",
            },
          ],
          work: {
            when: "1,000 friends each",
            data: `const us = ${PEOPLE}\nconst them = Array.from({ length: 1000 }, (_, i) => \`name \${i + 500}\`)`,
            after:
              "  return shared\n}\n\nconsole.log(sharedFriends(us, them).length)",
            expected: "500",
            enough: 2000,
            most: 6000,
          },
          hints: [
            "For each of the 1,000 names you check the same thing: is this name on the other list? Make that check fast first",
            "Making the Set goes through the whole list once. So where should that line be, inside the loop or before it?",
            "Before the loop, make a Set of yours. Then loop over mine, and push the name when the Set has it",
          ],
        },
      ],
    },
    {
      slug: "repeat-until",
      title: "Repeat with while",
      summary: "Repeat code when you don't know how many rounds it takes",
      blocks: [
        {
          kind: "read",
          title: "A while loop runs as long as something is true",
          body: "A `for...of` loop runs once for each item in a list. Sometimes you don't have a list, and you don't know how many rounds you need. Then you use `while`. Before each round, `while` checks the condition between the parentheses. When it's true, the loop runs again. When it's false, the loop stops.\n\nIn the code below, an ant can carry 10 grams, and she finds a crumb of 64. As long as the crumb is heavier than 10, she bites it in half: 64, 32, 16, 8. That's 3 bites.\n\nThe code inside the loop has to change something the condition looks at, here `crumb`. Otherwise the condition stays true, and the loop never stops.",
          code: {
            lang: "js",
            src: "let crumb = 64\nlet bites = 0\nwhile (crumb > 10) {\n  crumb = crumb / 2\n  bites = bites + 1\n}\nconsole.log(crumb, bites) // 8 3",
          },
        },
        {
          kind: "quiz",
          title: "What does this loop print",
          question: "What happens when you run this code?",
          code: {
            lang: "js",
            src: "let left = 3\nwhile (left > 0) {\n  console.log(left)\n}",
          },
          options: [
            "It prints 3, 2, 1",
            "It prints 3 once",
            "It prints 3 and never stops",
          ],
          answer: 2,
          why: "Nothing inside the loop changes `left`, so it stays 3 and `left > 0` is always true. The loop prints 3 again and again. A `for...of` loop stops by itself at the end of the list, but a `while` loop only stops when your code makes the condition false",
        },
        {
          kind: "write",
          title: "Count how often you can halve a number",
          prompt:
            "Write the inside of `halvings`. It returns how many times you can halve `n` until it's 1 or less, so keep that number in `count`",
          lang: "js",
          before: "function halvings(n) {\n  let count = 0",
          after:
            "  return count\n}\n\nconsole.log(halvings(8))\nconsole.log(halvings(1000))",
          solution:
            "  while (n > 1) {\n    n = n / 2\n    count = count + 1\n  }",
          expected: "3\n10",
          cases: [
            {
              when: "n is 1",
              after: "  return count\n}\n\nconsole.log(halvings(1))",
              expected: "0",
            },
            {
              when: "n is 100",
              after: "  return count\n}\n\nconsole.log(halvings(100))",
              expected: "7",
            },
          ],
          hints: [
            "You don't know how many rounds it takes, only when it should stop. Which loop is made for that?",
            "The condition has to be true as long as you want to go on. For which values of n do you still have to divide?",
            "While n is more than 1: divide n by 2, and add 1 to count",
          ],
        },
        {
          kind: "quiz",
          title: "Halve a million",
          question:
            "Your function said that you can halve 1,000 ten times until it's 1 or less. A million is 1,000 times as big. How often can you halve a million?",
          options: ["20 times", "10,000 times", "500,000 times"],
          answer: 0,
          why: "Halving a million ten times brings it down to about 1,000. From there it's the ten times you already know, so 20 together. When a number is twice as big, you only have to halve it one more time",
        },
        {
          kind: "write",
          title: "When does the server get too full",
          prompt:
            "A new app has `users` people, and that number doubles every month. Its server can handle at most `limit` people. Write the inside of `monthsLeft`: count in `months` how many months it takes until there are more people than that. `<=` means less than or equal to",
          lang: "js",
          before: "function monthsLeft(users, limit) {\n  let months = 0",
          after: "  return months\n}\n\nconsole.log(monthsLeft(100, 10000))",
          solution:
            "  while (users <= limit) {\n    users = users * 2\n    months = months + 1\n  }",
          expected: "7",
          cases: [
            {
              when: "the number of people is exactly the limit at some point",
              after: "  return months\n}\n\nconsole.log(monthsLeft(100, 400))",
              expected: "3",
            },
            {
              when: "there are too many people from the start",
              after: "  return months\n}\n\nconsole.log(monthsLeft(500, 400))",
              expected: "0",
            },
          ],
          hints: [
            "Each round of the loop is one month. What changes in a month, and when do you stop?",
            "If the number of people is exactly the limit, the server can still handle it. So for which numbers does the loop go on?",
            "While users is less than or equal to limit: multiply users by 2, and add 1 to months",
          ],
        },
      ],
    },
    {
      slug: "cut-in-half",
      title: "Search with binary search",
      summary: "Find one item among a million in about 20 steps",
      blocks: [
        {
          kind: "read",
          title: "Binary search skips half of the list each time",
          body: "When a list is sorted, you don't have to search it from the start. Look at the item in the middle first. If it's too small, everything before it is too small as well, so you can skip that whole half. Then do the same with the half that's left, until you find the item. This is called binary search.\n\nIn the drawing, the pots stand from light to heavy, and the ant wants the one of 47 grams. She finds it after 4 looks. From the first pot on, it would have taken 11.\n\nIt only works when the list is sorted. In a list without order, the item in the middle says nothing about the others.",
          figure: "halves",
        },
        {
          kind: "quiz",
          title: "When you can use binary search",
          question: "In which of these lists can you use binary search?",
          options: [
            "Messages by the time they were sent, to find the ones from 3 o'clock",
            "Users in the order they signed up, to find the one called Maya",
            "Photos sorted by date, to find the biggest file",
          ],
          answer: 0,
          why: "The messages are sorted by time, and time is what you're searching for. So a look at the middle one tells you if 3 o'clock is before or after it. The users aren't sorted by name, and the photos aren't sorted by size, so there the middle one doesn't tell you which half to skip",
        },
        {
          kind: "write",
          title: "Find the slot in the middle",
          prompt:
            "`low` and `high` are the first and the last slot of the part you still have to search. Make a const `mid` with the slot in the middle of them. Between 0 and 5 the middle is 2.5, but a slot has to be a whole number, so round it down. `Math.floor(2.5)` gives 2",
          lang: "js",
          before: "function middle(low, high) {",
          after:
            "  return mid\n}\n\nconsole.log(middle(0, 6))\nconsole.log(middle(0, 5))",
          solution: "  const mid = Math.floor((low + high) / 2)",
          expected: "3\n2",
          cases: [
            {
              when: "the part goes from slot 7 to slot 10",
              after: "  return mid\n}\n\nconsole.log(middle(7, 10))",
              expected: "8",
            },
            {
              when: "only one slot is left",
              after: "  return mid\n}\n\nconsole.log(middle(4, 4))",
              expected: "4",
            },
          ],
          hints: [
            "The middle of two numbers is their average",
            "Add the two numbers, and divide the result by 2. Put parentheses around the adding, so it happens first",
            "Make a const called mid: Math.floor of (low + high) / 2",
          ],
        },
        {
          kind: "write",
          title: "Skip the half that can't have it",
          prompt:
            'The loop goes on as long as there are slots left, from `low` up to `high`. The name in the middle isn\'t the one you want. Move `low` or `high`, so that only the half that can still have `wanted` is left. All names are in small letters, so `<` compares them by the alphabet: `"ana" < "budi"` is true. We also run it with 1,000 names, and count how many names you look at',
          lang: "js",
          before:
            "function find(names, wanted) {\n  let low = 0\n  let high = names.length - 1\n  while (low <= high) {\n    const mid = Math.floor((low + high) / 2)\n    if (names[mid] === wanted) return mid",
          after:
            '  }\n  return "not found"\n}\n\nconst names = ["ana", "budi", "cici", "dodi", "eka"]\nconsole.log(find(names, "dodi"))\nconsole.log(find(names, "bram"))',
          solution:
            "    if (names[mid] < wanted) {\n      low = mid + 1\n    } else {\n      high = mid - 1\n    }",
          expected: "3\nnot found",
          cases: [
            {
              when: "you look for the first name",
              after:
                '  }\n  return "not found"\n}\n\nconsole.log(find(["ana", "budi", "cici", "dodi"], "ana"))',
              expected: "0",
            },
            {
              when: "you look for the last name",
              after:
                '  }\n  return "not found"\n}\n\nconsole.log(find(["ana", "budi", "cici", "dodi"], "dodi"))',
              expected: "3",
            },
          ],
          work: {
            when: "1,000 names",
            data: `const many = ${SORTED}`,
            after:
              '  }\n  return "not found"\n}\n\nconsole.log(find(many, "name 1998"), find(many, "name 1000"))',
            expected: "998 0",
            enough: 18,
            most: 30,
          },
          hints: [
            "Does the name in the middle come before or after the one you want? That tells you which half you can skip",
            "You've already looked at the name in the middle, so you can skip that one too. So low or high moves to the slot right next to it",
            "If names[mid] < wanted, low becomes mid + 1. If not, high becomes mid - 1",
          ],
        },
        {
          kind: "quiz",
          title: "Search an unsorted list once",
          question:
            "You have 50,000 orders in no order at all, and you need to find one of them, one time. What takes the least work?",
          options: [
            "Sort them, then use binary search",
            "Use binary search right away, because it's faster",
            "Go through them from the start",
          ],
          answer: 2,
          why: "To sort the orders, the computer has to look at each of them at least once, and that's already as much work as going through them. Without sorting, binary search can miss the order you want. Sorting pays off when you search the same list many times, because you only sort it once",
        },
        {
          kind: "write",
          title: "Find the release that broke the app",
          prompt:
            "Your app is broken, but release 1 still worked. Every release after the first broken one is broken too. Testing a release takes ten minutes, so test as few as you can. `isBroken` is a function you get: call it with a release number, and it gives `true` when that release is broken. Finish `firstBroken`: move `low` or `high`, so that both end on the first broken release",
          lang: "js",
          before:
            "function firstBroken(last, isBroken) {\n  let low = 1\n  let high = last\n  while (low < high) {\n    const mid = Math.floor((low + high) / 2)",
          after:
            "  }\n  return low\n}\n\nfunction from6(release) {\n  return release >= 6\n}\nconsole.log(firstBroken(8, from6))",
          solution:
            "    if (isBroken(mid)) {\n      high = mid\n    } else {\n      low = mid + 1\n    }",
          expected: "6",
          cases: [
            {
              when: "only the last release is broken",
              after:
                "  }\n  return low\n}\n\nfunction from8(release) {\n  return release >= 8\n}\nconsole.log(firstBroken(8, from8))",
              expected: "8",
            },
            {
              when: "release 2 is the first broken one",
              after:
                "  }\n  return low\n}\n\nfunction from2(release) {\n  return release >= 2\n}\nconsole.log(firstBroken(9, from2))",
              expected: "2",
            },
          ],
          work: {
            when: "1,000 releases",
            after:
              "  }\n  return low\n}\n\nfunction from700(release) {\n  return release >= 700\n}\nconsole.log(firstBroken(1000, from700))",
            expected: "700",
            enough: 10,
            most: 30,
          },
          hints: [
            "Imagine the release in the middle is broken. Which releases can still be the first broken one?",
            "If the middle one is broken, it can be the first broken one itself, so keep it. If it works, it can't be, so skip it",
            "If isBroken(mid), high becomes mid. If not, low becomes mid + 1",
          ],
        },
      ],
    },
    {
      slug: "big-o",
      title: "Big O",
      summary: "Use the names programmers have for how work grows",
      blocks: [
        {
          kind: "read",
          title: "Big O says how the steps grow",
          body: 'Big O is how programmers write down how the steps grow. O(n) is said as "O of n", and `n` is the number of items in the list. You\'ve already used four kinds.\n\nO(1): the steps stay the same, like `has` on a Set. O(log n): `log n` is about how often you can halve n, so twice the list is only one step more, like binary search. O(n): twice the list is twice the steps, like one loop. O(n²): n² means n × n, so twice the list is four times the steps, like a nested loop.\n\nIn the drawing, every ladder is one kind, and one rung is one step. Double the list, and see which ones get much deeper.',
          figure: "shafts",
        },
        {
          kind: "sort",
          title: "Match the code with its Big O",
          question:
            "`n` is the number of things in the list. Which Big O fits each of these?",
          groups: ["O(log n)", "O(n)", "O(n²)"],
          items: [
            {
              text: "Find a word in a printed dictionary by opening it in the middle, again and again",
              group: 0,
              why: "Every time you open it, you can skip half of the pages that are left",
            },
            {
              text: "Call `includes` on a list of blocked addresses, one time",
              group: 1,
              why: "It's one call, but inside it the addresses are checked one by one",
            },
            {
              text: "For each guest, use `includes` on an equally long list, to see if they paid",
              group: 2,
              why: "The loop goes through every guest, and for each guest `includes` goes through the other list",
            },
            {
              text: "Put all names in a `Set`, then go through them once more",
              group: 1,
              why: "These are two loops, one after the other. Adding a name to a Set takes about one step",
            },
            {
              text: "Compare every song with every song, to find the ones that sound alike",
              group: 2,
              why: "With twice as many songs, there are four times as many pairs to compare",
            },
          ],
          hint: "What happens to the steps when the list is twice as long?",
        },
        {
          kind: "read",
          title: "Big O keeps only the fastest growing part",
          body: "The report from before took n + n × n rounds: one loop for the total, and a nested loop for the doubles. Look at what each part adds. With 10 orders, the first loop is 10 of the 110 rounds. With 1,000 orders, it's 1,000 of 1,001,000. That's so little that you can leave it out. So the report is O(n²).\n\nYou leave out numbers in front of n too. Two loops in a row take 2n steps. But twice the data is still twice the steps, the same as with one loop, so it's O(n) and not O(2n).",
        },
        {
          kind: "quiz",
          title: "Orders on every day of the week",
          question: "`orders` has `n` orders. What's the Big O of this code?",
          code: {
            lang: "js",
            src: 'const week = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]\nfor (const order of orders) {\n  for (const day of week) {\n    if (order.day === day) console.log(day)\n  }\n}',
          },
          options: [
            "O(n²), because there's a loop inside a loop",
            "O(n), because the inner loop always runs 7 rounds",
            "O(1), because a week always has 7 days",
          ],
          answer: 1,
          why: "When the orders double, the outer loop runs twice as often, but a week still has 7 days. So the code takes 7 × n steps, and Big O leaves out the 7. Counting the loops isn't enough: check which of them get longer when the data grows",
        },
        {
          kind: "quiz",
          title: "Compare two programs on a short list",
          question:
            "Program A is O(n) and program B is O(n²). You run both on a list of 5 names. Which one finishes first?",
          options: [
            "A, because O(n) is faster than O(n²)",
            "They finish together, because 5 names is too few to matter",
            "You can't tell from this",
          ],
          answer: 2,
          why: "Big O tells you how the steps grow, not how long the program takes. Maybe A does something slow for every name, and then B can win on a short list. But when the list gets long enough, A is always faster, because its steps grow more slowly",
        },
        {
          kind: "quiz",
          title: "The Big O of a Set",
          question:
            "You use `has` to check if a name is in a `Set` with `n` names. What's the Big O of that check?",
          options: [
            "O(n), because it looks through the names one by one",
            "O(1), because it goes straight to where that name should be",
            "O(log n), because it skips half of the names each time",
          ],
          answer: 1,
          why: "Even with twice as many names, `has` takes about one step. Making the Set is a different thing: every name has to go in once, so that's O(n)",
        },
        {
          kind: "essay",
          title: "It's fast on my laptop",
          question:
            'A teammate wrote a page that compares every customer with every customer. They say: "It\'s fine, it took a tenth of a second on my laptop." They tried it with 3,000 customers, but the shop has 300,000. What do you tell them?',
          points: [
            "The work grows with the square: 100 times the customers is about 10,000 times the steps, so it takes far longer with the real list",
            "A time measured on one laptop with a small list says little. What counts is how the steps grow when there's more data",
          ],
          sample:
            "Your test only shows that 3,000 customers are fine. The page compares every customer with every customer, so it's O(n²): with 10 times as many customers it takes 100 times as many steps. The shop has 100 times as many customers as your test, so that's about 10,000 times the work, and a tenth of a second becomes more than a quarter of an hour. A faster laptop only helps a little. If we keep the customers we've already seen in a Set, we only have to go through the list once.",
        },
      ],
    },
    {
      slug: "fast-enough",
      title: "When simple code is fast enough",
      summary: "Decide when it's worth making code faster",
      blocks: [
        {
          kind: "read",
          title: "Ask three questions before you speed code up",
          body: "A nested loop isn't always a problem. With a short list, the simple code is done so fast that nobody notices. And faster code has a cost: it's often longer, it's easier to make a mistake in it, and it can need extra memory or a list that you have to keep sorted.\n\nSo before you change simple code, ask three questions. How long can the list get? How often does this code run? Is somebody waiting for it? For example, a nested loop over 10 settings that runs once a day is only 100 steps a day, so you can leave it.",
        },
        {
          kind: "sort",
          title: "Which code should be faster",
          question:
            "All of this code works, and all of it is written the simple way. Which code would you make faster?",
          groups: ["Leave it", "Speed it up"],
          items: [
            {
              text: "Every dish on a menu of 12 is compared with every dish, when the cafe opens",
              group: 0,
              why: "That's 144 steps, once a day. A menu never gets so long that anybody would notice",
            },
            {
              text: "At every key someone types, each of 20,000 products is compared with all the others",
              group: 1,
              why: "That's 400 million steps while someone is waiting, and it happens again at the next key",
            },
            {
              text: "A script you run one time tonight takes four minutes, and then you delete it",
              group: 0,
              why: "You'd need more than four minutes of your own time to make it faster, and you only use it once",
            },
            {
              text: "When a page opens, every order is compared with every order, and new ones come daily",
              group: 1,
              why: "It may be fine this week, but the list keeps getting longer, and people wait for the page to open",
            },
            {
              text: "A calendar has a loop over 7 days inside a loop over 24 hours",
              group: 0,
              why: "It's a nested loop, but a day and a week never get longer. So it's always 168 rounds",
            },
          ],
          hint: "How long can the list get, how often does it run, and is somebody waiting?",
        },
        {
          kind: "quiz",
          title: "Which part to fix first",
          question:
            "A page feels slow, and it does these three things. Which one do you fix first?",
          options: [
            "A nested loop over 40 menu items",
            "One loop over 200,000 orders",
            "A loop that compares each of 5,000 customers with 5,000 orders",
          ],
          answer: 2,
          why: "Fill in the numbers: 40 × 40 = 1,600 steps, 200,000 steps, and 5,000 × 5,000 = 25,000,000 steps. Big O tells you how the steps grow, but to know which part is slow now, you also need the length of the list",
        },
        {
          kind: "write",
          title: "Find the customers who never ordered",
          prompt:
            "This is the slow part of the page, and now you fix it. `customers` has all the names, and `ordered` has the names on the orders. Write the inside of `quiet`: return the customers who never ordered. It has to be fast when both lists have 1,000 names",
          lang: "js",
          before: "function quiet(customers, ordered) {\n  const result = []",
          after:
            '  return result\n}\n\nconst customers = ["ana", "budi", "eka"]\nconst ordered = ["eka", "ana", "eka"]\nconsole.log(quiet(customers, ordered))',
          solution:
            "  const active = new Set(ordered)\n  for (const name of customers) {\n    if (!active.has(name)) result.push(name)\n  }",
          expected: '["budi"]',
          cases: [
            {
              when: "nobody has ordered yet",
              after:
                '  return result\n}\n\nconsole.log(quiet(["ana", "budi"], []))',
              expected: '["ana","budi"]',
            },
          ],
          work: {
            when: "1,000 names on both lists",
            data: `const all = ${PEOPLE}\nconst some = Array.from({ length: 1000 }, (_, i) => \`name \${i + 10}\`)`,
            after: "  return result\n}\n\nconsole.log(quiet(all, some).length)",
            expected: "10",
            enough: 2000,
            most: 40000,
          },
          hints: [
            "For each customer you check the same thing: did this person order? How can you make that check fast?",
            "It's like finding the shared friends, but now you keep the names that aren't on the other list",
            "Make a Set of ordered before the loop. Then push every customer that isn't in the Set",
          ],
        },
        {
          kind: "essay",
          title: "Should 20 settings use binary search",
          question:
            'An app has 20 settings. To find one by its name, it loops over all of them. A teammate wants to keep the settings sorted and use binary search, "because O(log n) is better than O(n)". What do you say?',
          points: [
            "With 20 settings the walk is at most 20 steps, so nobody can notice the difference",
            "The clever way has a cost: more code, a chance of mistakes, or a list that has to stay sorted. It pays off when the list can get long",
          ],
          sample:
            "You're right that O(log n) grows more slowly, but this list hardly grows. There are 20 settings now, and next year maybe 25. The loop takes at most 20 steps and binary search about 5, and nobody can notice that difference. In return, we'd have to keep the list sorted and look after code that's easier to get wrong. I'd keep the simple loop here, and use binary search where the list gets long, like finding one of all our orders.",
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "The guest list",
      summary: "Make a slow ticket scanner fast again",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "The ticket scanner has become too slow",
          body: "Budi made the app that scans tickets at the gate of a festival. At every scan, the app does two things: it finds the guest's seat, and it makes a new list of all the seats that are still empty.\n\nLast year there were 500 guests, and the app was fast enough. This year there are 20,000, and at the rehearsal every scan took so long that nobody got in. All the code is written the simple way. In this checkpoint you find out why it's slow, make both parts fast, and explain to the organizer what you changed.",
        },
        {
          kind: "quiz",
          title: "Count the steps of one scan",
          question:
            "This code runs at every scan, to list the empty seats. It's late, and nearly all 20,000 guests are inside. About how many steps does one scan take?",
          code: {
            lang: "js",
            src: "for (const guest of guests) {\n  if (!arrived.includes(guest.name)) {\n    empty.push(guest.seat)\n  }\n}",
          },
          options: [
            "20,000, one for each guest",
            "40,000, first the guests and then the ones who arrived",
            "200,000,000, because each guest is searched among the ones who arrived",
          ],
          answer: 2,
          why: "`includes` is a loop too, so this is a nested loop. On average, a guest who's inside is found halfway: 20,000 × 10,000 = 200,000,000 steps. Last year it was 500 × 250 = 125,000. So 40 times as many guests means 1,600 times the work",
        },
        {
          kind: "write",
          title: "List the empty seats",
          prompt:
            "Write the inside of `emptySeats`: return the `seat` of every guest whose name isn't in `arrived` yet, in the order of `guests`. It has to stay fast when the lists are long",
          lang: "js",
          before: "function emptySeats(guests, arrived) {",
          after:
            '}\n\nconst guests = [\n  { name: "ana", seat: 41 },\n  { name: "budi", seat: 7 },\n  { name: "eka", seat: 18 },\n]\nconsole.log(emptySeats(guests, ["eka"]))',
          solution:
            "  const inside = new Set(arrived)\n  const empty = []\n  for (const guest of guests) {\n    if (!inside.has(guest.name)) empty.push(guest.seat)\n  }\n  return empty",
          expected: "[41,7]",
          cases: [
            {
              when: "everyone is inside",
              after:
                '}\n\nconst guests = [{ name: "ana", seat: 41 }]\nconsole.log(emptySeats(guests, ["ana"]))',
              expected: "[]",
            },
            {
              when: "nobody has arrived yet",
              after:
                '}\n\nconst guests = [\n  { name: "dodi", seat: 3 },\n  { name: "cici", seat: 9 },\n]\nconsole.log(emptySeats(guests, []))',
              expected: "[3,9]",
            },
          ],
          work: {
            when: "1,000 guests and 900 of them inside",
            data: "const all = Array.from({ length: 1000 }, (_, i) => ({ name: `name ${i}`, seat: i }))\nconst some = Array.from({ length: 900 }, (_, i) => `name ${i}`)",
            after: "}\n\nconsole.log(emptySeats(all, some).length)",
            expected: "100",
            enough: 1900,
            most: 40000,
          },
          hints: [
            "For every guest you check one thing: has this guest arrived?",
            "Make that check fast before the loop starts. And what do you have to return, the guests or their seats?",
            "Make a Set of arrived. Loop over guests, push guest.seat when guest.name isn't in the Set, and return the result",
          ],
        },
        {
          kind: "write",
          title: "Find the seat of a guest",
          prompt:
            "The guests are sorted by name. Finish `seatOf`: when `guest` is the one you want, return their `seat`. If not, move `low` or `high`, so the next round looks in the right half. We run it with 1,000 guests, and count how many guests you look at",
          lang: "js",
          before:
            "function seatOf(guests, name) {\n  let low = 0\n  let high = guests.length - 1\n  while (low <= high) {\n    const mid = Math.floor((low + high) / 2)\n    const guest = guests[mid]",
          after:
            '  }\n  return "not on the list"\n}\n\nconst guests = [\n  { name: "ana", seat: 41 },\n  { name: "budi", seat: 7 },\n  { name: "eka", seat: 18 },\n]\nconsole.log(seatOf(guests, "eka"))\nconsole.log(seatOf(guests, "dodi"))',
          solution:
            "    if (guest.name === name) return guest.seat\n    if (guest.name < name) {\n      low = mid + 1\n    } else {\n      high = mid - 1\n    }",
          expected: "18\nnot on the list",
          cases: [
            {
              when: "you look for the first guest on the list",
              after:
                '  }\n  return "not on the list"\n}\n\nconst guests = [\n  { name: "ana", seat: 41 },\n  { name: "budi", seat: 7 },\n  { name: "cici", seat: 9 },\n  { name: "eka", seat: 18 },\n]\nconsole.log(seatOf(guests, "ana"))',
              expected: "41",
            },
          ],
          work: {
            when: "1,000 guests",
            data: "const all = Array.from({ length: 1000 }, (_, i) => ({ name: `name ${1000 + i}`, seat: i }))",
            after:
              '  }\n  return "not on the list"\n}\n\nconsole.log(seatOf(all, "name 1998"), seatOf(all, "name 1000"))',
            expected: "998 0",
            enough: 18,
            most: 60,
          },
          hints: [
            "There are three possibilities: this is the guest, the guest comes later in the list, or the guest comes earlier",
            "The list is sorted by name, so compare guest.name with name. That tells you which half you can skip",
            "Return guest.seat when the names are the same. When guest.name < name, low becomes mid + 1. If not, high becomes mid - 1",
          ],
        },
        {
          kind: "write",
          title: "Work out the most looks you need",
          prompt:
            "The organizer asks how many guests your new search has to look at in the worst case. Each look leaves half of the guests, rounded down, and the search is over when none are left. Write the inside of `looksFor`: return the number of looks for `n` guests",
          lang: "js",
          before: "function looksFor(n) {",
          after:
            "}\n\nconsole.log(looksFor(500))\nconsole.log(looksFor(20000))",
          solution:
            "  let looks = 0\n  while (n > 0) {\n    n = Math.floor(n / 2)\n    looks = looks + 1\n  }\n  return looks",
          expected: "9\n15",
          cases: [
            {
              when: "there's only one guest",
              after: "}\n\nconsole.log(looksFor(1))",
              expected: "1",
            },
            {
              when: "there are 40,000 guests",
              after: "}\n\nconsole.log(looksFor(40000))",
              expected: "16",
            },
          ],
          hints: [
            "You don't know in advance how many rounds it takes. Which loop is made for that?",
            "In each round, n becomes half of what it was, and Math.floor rounds it down. For which value of n is nobody left?",
            "Start a counter at 0. While n is more than 0: change n to Math.floor(n / 2), and add 1 to the counter. Return the counter",
          ],
        },
        {
          kind: "essay",
          title: "Explain it to the organizer",
          question:
            "Next year there will be 40,000 guests, twice as many. The organizer wants to keep the old app and rent computers that are twice as fast. To find the empty seats, the old app searched every guest with `includes`, and you changed that. Is renting a good plan? Explain how the steps grow in the old way and in the new way. The app also searches a list of 15 food stalls the simple way. Would you change that too?",
          points: [
            "Looking up every guest with includes is O(n²): twice the guests is about four times the work, so computers that are twice as fast don't keep up",
            "The new way with a Set is O(n), it only grows along with the guests: twice the guests is twice the work",
            "The list of 15 stalls can stay simple, because it's short and won't grow much",
          ],
          sample:
            "I wouldn't rent them. For every guest, the old app searches through the guests who arrived, so it's O(n²). Twice as many guests means four times the work, and a computer that's twice as fast still needs twice as long. The new app puts everyone who arrived in a Set, and checks each guest in about one step. That's O(n), so twice as many guests is only twice the work, and that's still very fast. I'd leave the food stalls as they are. Searching 15 stalls takes at most 15 steps, and simple code is easier to change.",
        },
      ],
    },
  ],
})
