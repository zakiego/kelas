import { defineLevel } from "../types"

// Lists for the counted steps. Making them is free, see `work` in types.ts.
const PEOPLE = "Array.from({ length: 1000 }, (_, i) => `name ${i}`)"
// In the order of the alphabet, because every number has as many digits.
const SORTED = "Array.from({ length: 1000 }, (_, i) => `name ${1000 + i}`)"

export const basic = defineLevel({
  id: "basic",
  goal: "say how code slows down when the data grows, and fix the slow part",
  needs: "JavaScript Basic",
  lessons: [
    {
      slug: "count-the-steps",
      title: "Count the steps",
      summary: "Measure work without a clock",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "It was quick last year",
          body: "For every order, a shop goes through its list of customers to find the right one. With 10 customers nobody noticed. With 100,000, the page crawls. How much more work is it? A clock can't tell you, because a phone and a laptop each say something else. So count steps. An ant looking for honey opens pot after pot, and every pot is one step.",
          figure: "pots",
        },
        {
          kind: "write",
          title: "Count every look",
          prompt:
            "`stepsTo` says how many names you look at until you find `wanted`. Write the inside of the loop: count the name, and stop when it's the one. A `return` leaves the loop and the function at once",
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
              when: "the first name is the one",
              after:
                '  }\n  return steps\n}\n\nconsole.log(stepsTo(["ana", "budi"], "ana"))',
              expected: "1",
            },
            {
              when: "the name isn't there",
              after:
                '  }\n  return steps\n}\n\nconsole.log(stepsTo(["ana", "budi", "eka"], "zoe"))',
              expected: "3",
            },
          ],
          hints: [
            "Two things happen for every name: it counts, and you see if it's the one",
            "The name you were looking for is a look too. So which comes first, counting or checking?",
            "Make steps 1 bigger. Then, if name is wanted, return steps",
          ],
        },
        {
          kind: "quiz",
          title: "The name that isn't there",
          question:
            "The shop has 100,000 customers, in no order. You look for Zoe, who never bought anything. How many names does your loop look at?",
          options: [
            "Only a few, it soon notices she isn't there",
            "About 50,000, because on average you find someone halfway",
            "All 100,000",
          ],
          answer: 2,
          why: "She could still be the last one, so only the end of the list can say no. That's the worst case. People count that one, because it's the day your page feels broken",
        },
        {
          kind: "quiz",
          title: "Two clocks",
          question:
            "Ana and Budi run the same search on the same list. Ana's laptop needs 4 milliseconds, Budi's old phone 90. What do you know for sure?",
          options: [
            "Both took the same number of steps",
            "Budi's phone took more steps",
            "Ana's laptop can skip some of the names",
          ],
          answer: 0,
          why: "Same code, same list, so the same steps. Only the time for one step is different, and that's about the device and not about your code",
        },
        {
          kind: "sort",
          title: "What does a longer list do",
          question:
            "Your array gets longer every day. Which of these jobs get more steps from that?",
          groups: ["Stays the same", "Gets more"],
          items: [
            {
              text: "Print the last name, with `names[names.length - 1]`",
              group: 0,
              why: "You know the number of the slot, so you go straight there. Nobody walks past the others",
            },
            {
              text: "Find the lowest price in the shop",
              group: 1,
              why: "The lowest one can be in any slot, so every price needs a look",
            },
            {
              text: "Say how many orders came in, with `orders.length`",
              group: 0,
              why: "An array keeps its own length. It doesn't count its items when you ask",
            },
            {
              text: "Put one guest at the end with `push`",
              group: 0,
              why: "The guest goes in the next free slot, and the others don't move",
            },
            {
              text: "Make sure that no order is over 500",
              group: 1,
              why: "You can only say none after you've seen the last one",
            },
          ],
          hint: "Can you do it without looking at the other items?",
        },
      ],
    },
    {
      slug: "loop-in-a-loop",
      title: "A loop in a loop",
      summary: "See why comparing everything with everything gets out of hand",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "A floor for every photo",
          body: "Which photos did you save twice? The first idea: take one photo, walk past all of them with it, then take the next one. Picture an ant hill where every ant gets a floor of her own to do that. One more photo makes every floor longer, and adds a floor. (Real code skips the photo you're holding, but that hardly saves anything.)",
          figure: "floors",
          code: {
            lang: "js",
            src: 'const photos = ["cat", "sea", "cat"]\nlet steps = 0\nfor (const a of photos) {\n  for (const b of photos) {\n    steps = steps + 1\n  }\n}\nconsole.log(steps) // 9',
          },
        },
        {
          kind: "write",
          title: "Friends you share",
          prompt:
            "Two people want to know which friends they share. For each friend in `mine`, go through `yours`. When it's the same name, push it to `shared`",
          lang: "js",
          before:
            'const mine = ["ana", "budi", "cici"]\nconst yours = ["dodi", "cici", "ana"]\nconst shared = []',
          after: "console.log(shared)",
          solution:
            "for (const a of mine) {\n  for (const b of yours) {\n    if (a === b) shared.push(a)\n  }\n}",
          expected: '["ana","cici"]',
          cases: [
            {
              when: "you share nobody",
              before:
                'const mine = ["ana"]\nconst yours = ["budi", "eka"]\nconst shared = []',
              expected: "[]",
            },
            {
              when: "you only share the last one",
              before:
                'const mine = ["fani", "gita", "hadi"]\nconst yours = ["ana", "hadi"]\nconst shared = []',
              expected: '["hadi"]',
            },
          ],
          hints: [
            "Take one name from mine and hold it next to every name in yours. Then the next one",
            "That's a loop with another loop inside it. Both names are only there in the inner one",
            "Loop over mine, and inside that over yours. When the two names are the same, push one of them to shared",
          ],
        },
        {
          kind: "quiz",
          title: "A longer list of friends",
          question:
            "Now you have 300 friends and the other person has 200. How often does the inside of your two loops run?",
          options: ["500 times", "60,000 times", "90,000 times"],
          answer: 1,
          why: "Each of the 300 names goes past all 200 others, so it's 300 times 200. A loop in a loop multiplies",
        },
        {
          kind: "quiz",
          title: "One after the other",
          question:
            "`orders` has 1,000 orders. How many rounds is this together?",
          code: {
            lang: "js",
            src: "let total = 0\nfor (const order of orders) {\n  total = total + order.price\n}\n\nlet unpaid = 0\nfor (const order of orders) {\n  if (!order.paid) unpaid = unpaid + 1\n}",
          },
          options: ["1,000,000", "1,000", "2,000"],
          answer: 2,
          why: "The second loop only starts when the first is done, so they add up: 1,000 and another 1,000. Only a loop inside another one multiplies",
        },
        {
          kind: "write",
          title: "How many rounds",
          prompt:
            "A report walks through its `n` orders once for the total. Then it holds every order next to every order, to find doubles. Write the inside of `rounds`: how many rounds is that together? Work it out without a loop",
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
            "There are two parts here. One comes after the other",
            "The first part is one loop. The second is a loop in a loop. Which one adds, and which one multiplies?",
            "Return n for the total, plus n times n for the doubles",
          ],
        },
      ],
    },
    {
      slug: "twice-the-data",
      title: "Twice the data",
      summary: "Ask what happens to the steps when the list doubles",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "The question to ask",
          body: "One count says little. So ask: what happens to the steps when the list is twice as long? Take the first item, and it's still one step. Walk past all of them, and it's twice as many. Hold every item next to every item, and it's four times as many. That's how code grows, and it decides if your page still works next year.",
          code: {
            lang: "text",
            src: "items                 100      200\n\nthe first one           1        1\npast all of them      100      200\nall next to all    10,000   40,000",
          },
        },
        {
          kind: "quiz",
          title: "Guess the next one",
          question:
            "You don't see the code, only its counts: 5,000 steps for 100 orders and 20,000 steps for 200. How many for 400?",
          options: ["40,000", "80,000", "320,000"],
          answer: 1,
          why: "The orders doubled and the steps became four times as many. Double the orders again, and it's four times 20,000",
        },
        {
          kind: "sort",
          title: "When the list doubles",
          question:
            "Every list here gets twice as long. What happens to the steps?",
          groups: ["The same", "Twice", "About 4 times"],
          items: [
            {
              text: "Go through all orders for the total, then through all of them again for the highest",
              group: 1,
              why: "One walk after the other. Both walks get longer, and there are still two of them",
            },
            {
              text: "Hold every photo next to all photos, to find doubles",
              group: 2,
              why: "There are more photos to pick up, and each one has a longer row to go past",
            },
            {
              text: "Show the first ten posts of the feed",
              group: 0,
              why: "It's a loop, but it always stops after ten, however long the feed is",
            },
            {
              text: "Send one reminder to each customer",
              group: 1,
              why: "Each new customer adds one reminder, and nothing else changes",
            },
            {
              text: "Let every player in the club play against every player",
              group: 2,
              why: "Every new player has to meet everyone who's there already",
            },
            {
              text: "Show the newest message, which is the last one in the array",
              group: 0,
              why: "You know which slot it's in, so you never pass the older ones",
            },
          ],
          hint: "Think of a list of 10 and one of 20. How many steps for each?",
        },
        {
          kind: "quiz",
          title: "A faster computer",
          question:
            "Your page holds every name next to every name. With 10,000 names that takes one second. You buy a computer that's 100 times as fast. How many names can it do in one second?",
          options: ["100,000", "1,000,000", "Still 10,000"],
          answer: 0,
          why: "It does 100 times the steps, but 10 times the names already need 100 times the steps. So a computer that's 100 times as fast only buys 10 times the names",
        },
        {
          kind: "write",
          title: "Will it still work",
          prompt:
            "Someone counted the steps of a program twice: `first` for 100 items and `second` for 200. In this program, every doubling multiplies the steps by the same number. Write the inside of `next`: how many steps for 400 items?",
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
            "How many times as big is the second count as the first? The same thing happens once more",
            "To see how many times as big, divide the second count by the first",
            "Divide second by first, and multiply second by that",
          ],
        },
      ],
    },
    {
      slug: "hidden-loops",
      title: "Loops you don't see",
      summary: "One word in your code can be a long walk",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "One word, many steps",
          body: "`includes` says if something is in an array. It's one word for you, but not one step. It works like the ant with her pots: it looks at item after item until it finds the right one, or reaches the end. So an `includes` inside a loop is a loop in a loop, and you only see one of them.",
          code: {
            lang: "js",
            src: 'const names = ["ana", "budi", "eka"]\n\nconsole.log(names.includes("budi")) // true, 2 steps\nconsole.log(names.includes("zoe")) // false, 3 steps',
          },
        },
        {
          kind: "write",
          title: "Is it taken",
          prompt:
            "Someone picks a name for their account. Write the inside of `isFree`: it's `true` when nobody in `taken` has that name yet",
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
            "includes answers the opposite question. Which one is that?",
            "It says true when the name is taken. There's a sign that turns an answer around",
            "Return an exclamation mark, and then taken.includes(name)",
          ],
        },
        {
          kind: "write",
          title: "Keep each one once",
          prompt:
            "People signed up twice. Fill `result` with every name from `signups` once, in the order they came",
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
            "Go through the signups and add a name only when it's new",
            "New means that result doesn't have it yet. You asked the same kind of question in the last step",
            "Loop over signups. When result doesn't include the name, push it",
          ],
        },
        {
          kind: "quiz",
          title: "Count the walk",
          question:
            "Every one of 1,000 emails gets checked against 5,000 blocked addresses. None of them is blocked. How many steps go into `includes`?",
          code: {
            lang: "js",
            src: "for (const email of emails) {\n  if (blocked.includes(email)) {\n    console.log(email)\n  }\n}",
          },
          options: ["5,000,000", "6,000", "25,000,000"],
          answer: 0,
          why: "None is found, so every includes goes all the way to the end: 5,000 steps, a thousand times",
        },
        {
          kind: "quiz",
          title: "The feed that gets slower",
          question:
            "A feed adds 20 posts each time you scroll. Then it goes through the whole feed and keeps every post once, with `includes`, like you just did. At the top it's smooth. After a long time, every scroll hangs. Why?",
          options: [
            "push needs more time when the array gets longer",
            "includes can only handle a short array",
            "Twice the posts means four times the looks",
          ],
          answer: 2,
          why: "Every post is looked up among the posts before it. With 100 posts that's about 5,000 looks, with 10,000 it's 50 million, on every scroll. push only fills the next slot",
        },
      ],
    },
    {
      slug: "remember",
      title: "Remember what you saw",
      summary: "Know in one step if you've seen it before",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A guard who knows everyone",
          body: "Who's inside already? One way is to walk past everybody. The other is a guard with a board, where every name has its own hook. She looks at that hook and knows. In JavaScript that's a `Set`. `new Set()` makes an empty one, `add` puts something in, and `has` says if it's there, in about one step, however much is in it.",
          figure: "guard",
          code: {
            lang: "js",
            src: 'const seen = new Set()\nseen.add("ana")\nseen.add("budi")\n\nconsole.log(seen.has("ana")) // true\nconsole.log(seen.has("zoe")) // false',
          },
        },
        {
          kind: "write",
          title: "The first one to come back",
          prompt:
            "`firstTwice` gives back the first name that comes by a second time. Write the inside of the loop. One walk through `names` has to be enough, so ask `seen`. It also runs with 1,000 names, and we count the rounds",
          lang: "js",
          before:
            "function firstTwice(names) {\n  const seen = new Set()\n  for (const name of names) {",
          after:
            '  }\n}\n\nconsole.log(firstTwice(["ana", "budi", "eka", "budi", "ana"]))',
          solution: "    if (seen.has(name)) return name\n    seen.add(name)",
          expected: "budi",
          cases: [
            {
              when: "the last name is the one that comes back",
              after:
                '  }\n}\n\nconsole.log(firstTwice(["cici", "dodi", "cici"]))',
              expected: "cici",
            },
            {
              when: "nobody comes back",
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
            "For every name there are two questions: do I know you, and how will I know you next time?",
            "Ask seen first. If you add the name before you ask, everyone looks familiar",
            "If seen has the name, return it. After that, add the name to seen",
          ],
        },
        {
          kind: "write",
          title: "Once each, but quick",
          prompt:
            "Write the inside of `once`: every name one time, in the order they came. With `includes` it took 500,500 steps for 1,000 names. Now it has to be about 1,000",
          lang: "js",
          before: "function once(names) {\n  const result = []",
          after:
            '  return result\n}\n\nconsole.log(once(["ana", "budi", "ana", "eka"]))',
          solution:
            "  const seen = new Set()\n  for (const name of names) {\n    if (!seen.has(name)) result.push(name)\n    seen.add(name)\n  }",
          expected: '["ana","budi","eka"]',
          cases: [
            {
              when: "one name comes three times",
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
            "The loop is the same as before. What's slow is the way you ask if you know a name",
            "Let an array hold the answer and a Set hold what you've seen. You need both",
            "Make a new Set. For each name: when the Set doesn't have it, push it to result. Then add it to the Set",
          ],
        },
        {
          kind: "quiz",
          title: "What it costs",
          question:
            "The `Set` took 500 times fewer steps. What did you pay for that?",
          options: [
            "Nothing, it only gets better",
            "Memory, because every name is now kept in a second place",
            "The order, because the names come out mixed up",
          ],
          answer: 1,
          why: "You trade memory for steps. With millions of names, that second copy can be the problem. And one step with a Set is a bit heavier than one look at an array, so on a tiny list you gain nothing",
        },
        {
          kind: "write",
          title: "Shared friends, big accounts",
          prompt:
            "Two people with 1,000 friends each: a loop in a loop takes a million steps. Write the inside of `sharedFriends` so it takes a few thousand, with the names in the order of `mine`. `new Set(yours)` makes a Set of a whole array at once",
          lang: "js",
          before: "function sharedFriends(mine, yours) {\n  const shared = []",
          after:
            '  return shared\n}\n\nconst mine = ["ana", "budi", "cici"]\nconst yours = ["dodi", "cici", "ana"]\nconsole.log(sharedFriends(mine, yours))',
          solution:
            "  const theirs = new Set(yours)\n  for (const name of mine) {\n    if (theirs.has(name)) shared.push(name)\n  }",
          expected: '["ana","cici"]',
          cases: [
            {
              when: "you share nobody",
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
            "You ask the same thing a thousand times: is this name on the other list? Make that question cheap first",
            "Making the Set walks through the whole list once. So where should that line be, inside the loop or before it?",
            "Before the loop, make a Set of yours. Then loop over mine, and push the name when the Set has it",
          ],
        },
      ],
    },
    {
      slug: "repeat-until",
      title: "Repeat until",
      summary: "Go on until something is true, however many rounds that takes",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "A crumb that's too big",
          body: "An ant finds a crumb of 64 grams and can carry 10. She bites it in half, and again, until it's light enough. She doesn't know up front how often. `for...of` needs a list, but `while` only needs a question: it goes around as long as the answer is true. Something inside has to bring the end closer.",
          code: {
            lang: "js",
            src: "let crumb = 64\nlet bites = 0\nwhile (crumb > 10) {\n  crumb = crumb / 2\n  bites = bites + 1\n}\nconsole.log(crumb, bites) // 8 3",
          },
        },
        {
          kind: "quiz",
          title: "Something is missing",
          question: "What does this do?",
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
          why: "Nothing in the loop changes left, so the question always gets the same answer. A for...of loop ends when the list does. A while loop only ends if you make it",
        },
        {
          kind: "write",
          title: "Until one is left",
          prompt:
            "Write the inside of `halvings`: how often can you cut `n` in half until it's 1 or less?",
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
            "You don't know how many rounds it takes, only when to stop",
            "The question after while has to be true as long as you want to go on. When is there still something to cut?",
            "While n is over 1: divide n by 2, and make count 1 bigger",
          ],
        },
        {
          kind: "quiz",
          title: "From a thousand to a million",
          question:
            "Your function said 10 for a thousand. A million is a thousand times as much. How often can you halve that?",
          options: ["20 times", "10,000 times", "500,000 times"],
          answer: 0,
          why: "Ten halvings bring a million down to about a thousand, and you know the rest: ten more. Every time the number doubles, it's only one halving extra",
        },
        {
          kind: "write",
          title: "Until the room is full",
          prompt:
            "A new app has `users` people, and that doubles every month. Its server can take `limit` people. Write the inside of `monthsLeft`: after how many months are there more than that? `<=` means at most",
          lang: "js",
          before: "function monthsLeft(users, limit) {\n  let months = 0",
          after: "  return months\n}\n\nconsole.log(monthsLeft(100, 10000))",
          solution:
            "  while (users <= limit) {\n    users = users * 2\n    months = months + 1\n  }",
          expected: "7",
          cases: [
            {
              when: "it lands on the limit exactly",
              after: "  return months\n}\n\nconsole.log(monthsLeft(100, 400))",
              expected: "3",
            },
            {
              when: "there are too many from the start",
              after: "  return months\n}\n\nconsole.log(monthsLeft(500, 400))",
              expected: "0",
            },
          ],
          hints: [
            "Every round is one month. What changes in a month, and when do you stop?",
            "Exactly as many as the limit still fits. So when do you go on?",
            "While users is at most limit: multiply users by 2, and make months 1 bigger",
          ],
        },
      ],
    },
    {
      slug: "cut-in-half",
      title: "Cut it in half",
      summary: "Find one in a million with 20 looks",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Open the one in the middle",
          body: "When the pots stand from light to heavy, the ant doesn't start at the first. She opens the one in the middle. Too light? Then everything before it is too light as well, and half the row is out after one look. She searches what's left the same way. This is binary search, and it only works when the list is sorted.",
          figure: "halves",
        },
        {
          kind: "quiz",
          title: "Where it works",
          question: "In which list can you search like this?",
          options: [
            "Messages by the time they were sent, to find the ones from 3 o'clock",
            "Users in the order they signed up, to find the one called Maya",
            "Photos sorted by date, to find the biggest file",
          ],
          answer: 0,
          why: "One look only helps when it tells you which side to go to. For that, the list has to be sorted by the very thing you search for",
        },
        {
          kind: "write",
          title: "Find the middle",
          prompt:
            "`low` and `high` are the first and the last slot that are still in the game. Make a const `mid` with the slot in the middle. Between 0 and 5 that's 2.5, and there is no such slot. `Math.floor(2.5)` gives 2",
          lang: "js",
          before: "function middle(low, high) {",
          after:
            "  return mid\n}\n\nconsole.log(middle(0, 6))\nconsole.log(middle(0, 5))",
          solution: "  const mid = Math.floor((low + high) / 2)",
          expected: "3\n2",
          cases: [
            {
              when: "it goes from slot 7 to slot 10",
              after: "  return mid\n}\n\nconsole.log(middle(7, 10))",
              expected: "8",
            },
            {
              when: "one slot is left",
              after: "  return mid\n}\n\nconsole.log(middle(4, 4))",
              expected: "4",
            },
          ],
          hints: [
            "The middle of two numbers is the same as their average",
            "Add them, then halve that. Parentheses make sure the adding comes first",
            "Make a const called mid: Math.floor of (low + high) / 2",
          ],
        },
        {
          kind: "write",
          title: "Which half goes",
          prompt:
            'The name in the middle isn\'t the one. Move `low` or `high`, so only the half where `wanted` can be is left. All names are in small letters, so `<` follows the alphabet: `"ana" < "budi"` is true. We count the looks with 1,000 names',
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
              when: "you look for the first one",
              after:
                '  }\n  return "not found"\n}\n\nconsole.log(find(["ana", "budi", "cici", "dodi"], "ana"))',
              expected: "0",
            },
            {
              when: "you look for the last one",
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
            "Is the name in the middle before or after the one you want? That says which side is out",
            "The middle itself is out too, you just looked at it. So the new edge is right next to it",
            "If names[mid] < wanted, low becomes mid + 1. If not, high becomes mid - 1",
          ],
        },
        {
          kind: "quiz",
          title: "Not sorted yet",
          question:
            "You have 50,000 orders in no order at all, and need to find one of them, once. What's the least work?",
          options: [
            "Sort them, then search by halves",
            "Search by halves right away, it's quicker",
            "Walk past them from the start",
          ],
          answer: 2,
          why: "To sort them, you have to look at all of them at least once, and that's already as much as the walk. Sorting pays off when you search the same list again and again, and a Set does too. A sorted list also tells you the place, and what's next to it",
        },
        {
          kind: "write",
          title: "Which release broke it",
          prompt:
            "Your app is broken, and it worked in release 1. Trying a release takes ten minutes. After the first broken one, all of them are broken. Call `isBroken` with a number, and it gives back `true` when that release is broken. Finish `firstBroken`: move `low` or `high`, so they end on the first broken release",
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
              when: "only the last one is broken",
              after:
                "  }\n  return low\n}\n\nfunction from8(release) {\n  return release >= 8\n}\nconsole.log(firstBroken(8, from8))",
              expected: "8",
            },
            {
              when: "release 2 broke it",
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
            "Say the one in the middle is broken. Which releases can still be the first broken one?",
            "A broken one in the middle can be the first one itself, so it has to stay in. One that works can't",
            "If isBroken(mid), high becomes mid. If not, low becomes mid + 1",
          ],
        },
      ],
    },
    {
      slug: "big-o",
      title: "Big O",
      summary: "Short names for how the work grows",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Names for what you know",
          body: "You've seen four ways to grow, and they have names. `n` is how many items there are. O(1) stays the same. O(log n) is how often you can cut n in half, so twice the list is one step more. O(n) walks past everything. O(n²) is everything next to everything. Together that's Big O, said as \"O of n\".",
          figure: "shafts",
        },
        {
          kind: "sort",
          title: "Give it its name",
          question: "`n` is how many things are on the list. Which name fits?",
          groups: ["O(log n)", "O(n)", "O(n²)"],
          items: [
            {
              text: "Find a word in a printed dictionary by opening it in the middle, again and again",
              group: 0,
              why: "Every look throws half of the pages away",
            },
            {
              text: "Call `includes` on a list of blocked addresses, one time",
              group: 1,
              why: "One word, but it walks past the addresses one by one",
            },
            {
              text: "For each guest, use `includes` on an equally long list, to see if they paid",
              group: 2,
              why: "The loop goes past every guest, and each time there's a second walk inside it",
            },
            {
              text: "Put all names in a `Set`, then go through them once more",
              group: 1,
              why: "Two walks, one after the other. Asking the Set is about one step each time",
            },
            {
              text: "Hold every song next to every song, to find the ones that sound alike",
              group: 2,
              why: "Twice the songs means four times the pairs",
            },
          ],
          hint: "What happens to the steps when the list is twice as long?",
        },
        {
          kind: "read",
          title: "Keep the part that grows",
          body: "Your report took n + n × n rounds. With 10 orders the first part is 10 of 110. With 1,000 it's 1,000 of 1,001,000, and nobody notices it anymore. So only the part that grows quickest gets into the name: O(n²). A number in front goes too. Two walks are 2n steps, but twice the data is still twice the work: O(n).",
        },
        {
          kind: "quiz",
          title: "Two loops",
          question: "`orders` has `n` orders. What's this called?",
          code: {
            lang: "js",
            src: 'const week = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]\nfor (const order of orders) {\n  for (const day of week) {\n    if (order.day === day) console.log(day)\n  }\n}',
          },
          options: [
            "O(n²), because it's a loop in a loop",
            "O(n), because the inner loop is always 7 rounds",
            "O(1), because a week always has 7 days",
          ],
          answer: 1,
          why: "Don't count loops, ask what happens when the orders double. A week doesn't get longer, so it's 7 rounds for each order, and the 7 drops out",
        },
        {
          kind: "quiz",
          title: "Which one is quicker",
          question:
            "Program A is O(n) and program B is O(n²). You run both on a list of 5 names. Which one is done first?",
          options: [
            "A, because O(n) is the faster one",
            "They're the same, 5 is too few to matter",
            "You can't tell from this",
          ],
          answer: 2,
          why: "Big O says how the work grows, not how long it takes. A could do something slow for every name. But with enough names, A always wins",
        },
        {
          kind: "quiz",
          title: "Ask the board",
          question:
            "You ask a `Set` with `n` names if it `has` one of them. What's that called?",
          options: [
            "O(n), it has to look through the names",
            "O(1), it goes straight to where that name would be",
            "O(log n), it cuts the names in half",
          ],
          answer: 1,
          why: "Twice the names, and it's still about one step. Building the Set is something else: every name has to go in once, so that's O(n)",
        },
        {
          kind: "essay",
          title: "It's fast on my laptop",
          question:
            'A teammate wrote a page that holds every customer next to every customer. They say: "It\'s fine, it took a tenth of a second on my laptop." They tried it with 3,000 customers, and the shop has 300,000. What do you tell them?',
          points: [
            "The work grows with the square: 100 times the customers is about 10,000 times the steps, so it takes far longer with the real list",
            "A time measured on one laptop with a small list says little. What counts is how the steps grow when there's more data",
          ],
          sample:
            "Your test only shows that 3,000 customers are fine. You hold everyone next to everyone, so that's O(n²): 10 times the customers means 100 times the steps. The shop has 100 times as many as your test, so it's about 10,000 times the work, and a tenth of a second turns into a quarter of an hour. A faster laptop only moves the problem a little. Let's remember what we saw in a Set, so we only walk past them once.",
        },
      ],
    },
    {
      slug: "fast-enough",
      title: "Fast enough",
      summary: "Know when the simple way is the right one",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Three pots don't need a plan",
          body: "With three pots, the ant just opens them. The clever way has a price: more code, more places for a mistake, extra memory or a list you have to keep sorted. So ask three things first. How long can the list get? How often does this run? Is someone waiting for it? Often the simple loop is the better answer.",
        },
        {
          kind: "sort",
          title: "Worth the trouble",
          question: "All of these work, and all are written the simple way.",
          groups: ["Leave it", "Speed it up"],
          items: [
            {
              text: "Every dish on a menu of 12 is held next to every dish, when the cafe opens",
              group: 0,
              why: "144 steps, once a day. A menu never gets long enough to matter",
            },
            {
              text: "At every key someone types, each of 20,000 products is held next to all the others",
              group: 1,
              why: "That's 400 million steps while someone waits, and all of them again at the next letter",
            },
            {
              text: "A script you run one time tonight takes four minutes, and then you delete it",
              group: 0,
              why: "Four minutes of a computer cost less than an hour of yours",
            },
            {
              text: "When a page opens, every order is held next to every order, and new ones come daily",
              group: 1,
              why: "It's fine this week. But the list keeps getting longer, and people wait for the page",
            },
            {
              text: "A calendar has a loop over 7 days inside a loop over 24 hours",
              group: 0,
              why: "A loop in a loop, but both have an end that never moves: 168 rounds",
            },
          ],
          hint: "How long can the list get, how often does it run, and who's waiting?",
        },
        {
          kind: "quiz",
          title: "Where to start",
          question:
            "A page does these three things and feels slow. Which one do you fix first?",
          options: [
            "A loop in a loop over 40 menu items",
            "One walk past 200,000 orders",
            "Every one of 5,000 customers next to 5,000 orders",
          ],
          answer: 2,
          why: "Fill in the numbers: 1,600 steps, 200,000 steps and 25,000,000 steps. The name says how it grows, but you still need to know how long the list is",
        },
        {
          kind: "write",
          title: "Who never ordered",
          prompt:
            "This is the one to fix. `customers` are all names, `ordered` are the names on the orders. Write the inside of `quiet`: the customers who never ordered. It has to stay quick when both lists have 1,000 names",
          lang: "js",
          before: "function quiet(customers, ordered) {\n  const result = []",
          after:
            '  return result\n}\n\nconst customers = ["ana", "budi", "eka"]\nconst ordered = ["eka", "ana", "eka"]\nconsole.log(quiet(customers, ordered))',
          solution:
            "  const active = new Set(ordered)\n  for (const name of customers) {\n    if (!active.has(name)) result.push(name)\n  }",
          expected: '["budi"]',
          cases: [
            {
              when: "nobody ordered yet",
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
            "For every customer you ask the same question. How do you make that a cheap one?",
            "It's like the shared friends, only now you keep the ones that aren't on the other list",
            "Make a Set of ordered before the loop. Then push every customer the Set doesn't have",
          ],
        },
        {
          kind: "essay",
          title: "The clever rewrite",
          question:
            'An app has 20 settings and finds one by its name, by walking past all of them. A teammate wants to keep the settings sorted and search by halves, "because O(log n) is better than O(n)". What do you say?',
          points: [
            "With 20 settings the walk is at most 20 steps, so nobody can notice the difference",
            "The clever way has a cost: more code, a chance of mistakes, or a list that has to stay sorted. It pays off when the list can get long",
          ],
          sample:
            "You're right that O(log n) grows slower, but there's nothing here that grows. There are 20 settings and next year maybe 25. That's 20 quick looks against about 5, and nobody can feel that. For it we'd have to keep the list sorted and look after code that's easy to get wrong. I'd keep the simple loop here and use your idea where the list gets long, like finding one of all our orders.",
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "The guest list",
      summary: "Make the door of a festival quick again",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "The line at the gate",
          body: "Budi built the door app for a festival. Every time a ticket is scanned, it finds the guest's seat and works out again which seats are still empty. Last year 500 guests came, and it worked. This year there are 20,000, and at the rehearsal the line didn't move. All of it was written the simple way. You go through it piece by piece.",
        },
        {
          kind: "quiz",
          title: "What one scan does",
          question:
            "This runs at every single scan. It's late, and nearly all 20,000 guests are in. About how many steps does one scan take?",
          code: {
            lang: "js",
            src: "for (const guest of guests) {\n  if (!arrived.includes(guest.name)) {\n    empty.push(guest.seat)\n  }\n}",
          },
          options: [
            "20,000, one for each guest",
            "40,000, the guests and then the ones who arrived",
            "200,000,000, each guest is looked up among the ones who arrived",
          ],
          answer: 2,
          why: "includes walks too, so it's a loop in a loop. A guest who's in is found halfway on average: 20,000 times 10,000. Last year that was 500 times 250, so 40 times the guests is 1,600 times the work",
        },
        {
          kind: "write",
          title: "The empty seats",
          prompt:
            "Write the inside of `emptySeats`: the `seat` of every guest whose name isn't in `arrived` yet, in the order of `guests`. It has to stay quick when the lists are long",
          lang: "js",
          before: "function emptySeats(guests, arrived) {",
          after:
            '}\n\nconst guests = [\n  { name: "ana", seat: 41 },\n  { name: "budi", seat: 7 },\n  { name: "eka", seat: 18 },\n]\nconsole.log(emptySeats(guests, ["eka"]))',
          solution:
            "  const inside = new Set(arrived)\n  const empty = []\n  for (const guest of guests) {\n    if (!inside.has(guest.name)) empty.push(guest.seat)\n  }\n  return empty",
          expected: "[41,7]",
          cases: [
            {
              when: "everyone is in",
              after:
                '}\n\nconst guests = [{ name: "ana", seat: 41 }]\nconsole.log(emptySeats(guests, ["ana"]))',
              expected: "[]",
            },
            {
              when: "the gate just opened",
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
            "For every guest there's one question: are you in?",
            "Make that question cheap before you start asking it. And what goes in the result, the guest or the seat?",
            "Make a Set of arrived. Loop over guests, push guest.seat when the Set doesn't have guest.name, and give back the result",
          ],
        },
        {
          kind: "write",
          title: "Find the seat",
          prompt:
            "At the gate the guests are sorted by name. Finish `seatOf`: give back the guest's `seat`, or move `low` or `high` and look again. We count the looks with 1,000 guests",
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
              when: "the first guest arrives",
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
            "Three things can be true: this is the guest, the guest comes later, or the guest comes earlier",
            "The list is sorted by name, so compare guest.name with name. One look puts half of the list out",
            "Return guest.seat when the names are the same. When guest.name < name, low is mid + 1. If not, high is mid - 1",
          ],
        },
        {
          kind: "write",
          title: "How many looks",
          prompt:
            "The organizer asks how many looks your new gate needs at most. Every look leaves half of the guests, rounded down, and it's over when nobody is left. Write the inside of `looksFor`, for `n` guests",
          lang: "js",
          before: "function looksFor(n) {",
          after:
            "}\n\nconsole.log(looksFor(500))\nconsole.log(looksFor(20000))",
          solution:
            "  let looks = 0\n  while (n > 0) {\n    n = Math.floor(n / 2)\n    looks = looks + 1\n  }\n  return looks",
          expected: "9\n15",
          cases: [
            {
              when: "there's one guest",
              after: "}\n\nconsole.log(looksFor(1))",
              expected: "1",
            },
            {
              when: "40,000 guests come",
              after: "}\n\nconsole.log(looksFor(40000))",
              expected: "16",
            },
          ],
          hints: [
            "You don't know up front how many rounds it takes. Which loop is for that?",
            "Each round, n becomes half of itself, and Math.floor rounds it down. When is nobody left?",
            "Start a counter at 0. While n is over 0: make n Math.floor(n / 2), and count one. Give back the counter",
          ],
        },
        {
          kind: "essay",
          title: "Tell the organizer",
          question:
            "Next year 40,000 guests come, twice as many. The organizer wants to keep the old app and rent computers that are twice as fast. The old app looked up every guest with `includes` to find the empty seats, and you changed that. Is renting a good plan? Say how the old way and the new way grow. And the list of 15 food stalls is searched the simple way too. Would you change that?",
          points: [
            "Looking up every guest with includes is O(n²): twice the guests is about four times the work, so computers that are twice as fast don't keep up",
            "The new way with a Set is O(n), it only grows along with the guests: twice the guests is twice the work",
            "The list of 15 stalls can stay simple, because it's short and won't grow much",
          ],
          sample:
            "I wouldn't rent them. The old app goes past the arrived guests again for every guest, so it's O(n²). Twice the guests is four times the work, and a computer that's twice as fast still takes twice as long. The new one puts everyone who's in into a Set and asks it once for every guest. That's O(n), so twice the guests is twice the work, and it starts from something tiny. The food stalls I'd leave alone. Fifteen quick looks is nothing, and simple code is easier to change on the day itself.",
        },
      ],
    },
  ],
})
