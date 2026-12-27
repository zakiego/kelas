import { definePath } from "../types"

const START = "function bucket(key, size) {\n  let sum = 0\n"

export const hashing = definePath({
  slug: "hashing",
  title: "How hashing works",
  summary: "From what a hash is to building your own, no experience needed",
  lang: "Beginner",
  lessons: [
    {
      slug: "what",
      title: "What a hash is",
      summary: "A fingerprint for any text",
      minutes: 2,
      blocks: [
        {
          kind: "read",
          title: "A fingerprint for text",
          body: "A hash is a fingerprint for text. Everyone's fingerprint fits the same small card, and every hash is 64 characters, whether you hash `hi` or a whole book.",
          figure: "fingerprint",
        },
        { kind: "hash-lab", title: "Make a hash", goal: "any" },
        {
          kind: "quiz",
          title: "Check yourself",
          question:
            "You hash the word hi and a whole book. Which hash is longer?",
          options: ["Same length", "The book's", "The word's"],
          answer: 0,
          why: "A hash is always 64 characters, whatever goes in",
        },
      ],
    },
    {
      slug: "same",
      title: "Same in, same out",
      summary: "A hash never changes its mind",
      minutes: 2,
      blocks: [
        {
          kind: "read",
          title: "Always the same answer",
          body: "A hash works like a recipe: the same ingredients always bake the same cake. Hash `cat` a million times and you get the same hash every time, which is how a computer checks two things match.",
          figure: "same",
        },
        { kind: "hash-lab", title: "Try it", goal: "repeat", word: "cat" },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "Two files have the same hash. What's most likely?",
          options: [
            "They're the same file",
            "One of them was zipped",
            "The hash is broken",
          ],
          answer: 0,
          why: "A chance match is so unlikely it never happens in practice",
        },
      ],
    },
    {
      slug: "change",
      title: "Tiny change, new hash",
      summary: "One letter changes almost everything",
      minutes: 2,
      blocks: [
        {
          kind: "read",
          title: "No hints",
          body: "Even twins have different fingerprints. `hello` and `hellp` are as alike as twins, but change that one letter and you get a whole new hash. So a hash never tells you how close two texts are.",
          figure: "change",
        },
        { kind: "hash-lab", title: "Try it", goal: "change", word: "hello" },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "hello and hellp differ by one letter. Their hashes are…",
          options: ["Totally different", "One character apart", "The same"],
          answer: 0,
          why: "Any change scrambles the whole hash",
        },
      ],
    },
    {
      slug: "one-way",
      title: "One way only",
      summary: "Why sites store password hashes",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "No way back",
          body: "A hash is a blender. Fruit into a smoothie is easy, a smoothie back into fruit is impossible. That's why sites store your password's hash, not the password. When you log in, the site hashes what you typed and checks that the two match.",
          figure: "one-way",
        },
        {
          kind: "essay",
          title: "Help a friend",
          question:
            "A friend's shop site saves every customer's password as plain text. What should they save instead, why is that safer if the database gets stolen, and how can people still log in?",
          points: [
            "Save the hash of the password instead of the password itself",
            "A stolen hash can't be turned back into the password, so the thief doesn't get the passwords",
            "At login the site hashes what the person types and checks that it matches the saved hash",
          ],
          sample:
            "Save a hash of each password, never the password. If someone steals the database they only get hashes, and a hash can't be turned back into the password. When a customer logs in, the site hashes what they typed and compares it with the saved hash. The same password always gives the same hash, so a match means it's right.",
        },
        {
          kind: "quiz",
          title: "Going back",
          question: "Someone steals the hash 2cf24dba… Can they read the text?",
          options: [
            "Not directly, only by guessing",
            "Yes, with a secret key",
            "Yes, it's just encoded",
          ],
          answer: 0,
          why: "They can only hash guesses until one matches. A long password makes that too slow",
        },
      ],
    },
    {
      slug: "letters",
      title: "Letters are numbers",
      summary: "The first piece of a hash you can build",
      minutes: 3,
      blocks: [
        {
          kind: "read",
          title: "Every letter has a number",
          body: "Computers store each letter as a number, called its char code. It's like cinema seats: every letter always sits in the same seat. `a` sits in 97, `b` in 98, `c` in 99.",
          figure: "letters",
          code: {
            lang: "js",
            src: '"a".charCodeAt(0) // 97\n"b".charCodeAt(0) // 98',
          },
        },
        {
          kind: "quiz",
          title: "Count up",
          question: "If a is 97, what is d?",
          options: ["100", "98", "4"],
          answer: 0,
          why: "a 97, b 98, c 99, d 100",
        },
        {
          kind: "write",
          title: "Add two letters",
          prompt:
            "Print one number: the numbers of these two letters added together",
          lang: "js",
          before: 'const a = "h"\nconst b = "i"',
          solution: "console.log(a.charCodeAt(0) + b.charCodeAt(0))",
          expected: "209",
          cases: [
            {
              when: "the letters are o and k",
              before: 'const a = "o"\nconst b = "k"',
              expected: "218",
            },
          ],
          hints: [
            "a + b would join them into the text hi. You want their numbers instead",
            "The reading step asks a letter for its number. Ask both, then add",
            "It's the charCodeAt(0) of a plus the charCodeAt(0) of b, inside console.log",
          ],
        },
      ],
    },
    {
      slug: "build",
      title: "Build a tiny hash",
      summary: "Two small steps, and keys find their boxes",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "Boxes for your data",
          body: "A hash table keeps data in numbered boxes called buckets, like the slots in a mailroom. The name on each letter picks its slot: add up its letters, then divide by the number of boxes and keep the remainder.",
          figure: "buckets",
        },
        {
          kind: "write",
          title: "Step 1: add up the letters",
          prompt:
            "`ch` is one letter of the key at a time. Write the line that adds its number to `sum`",
          lang: "js",
          before: START + "  for (const ch of key) {",
          after: '  }\n  return sum\n}\n\nconsole.log(bucket("cat", 5))',
          solution: "    sum = sum + ch.charCodeAt(0)",
          expected: "312",
          cases: [
            {
              when: "the key is dog",
              after: '  }\n  return sum\n}\n\nconsole.log(bucket("dog", 5))',
              expected: "314",
            },
          ],
          visual: {
            kind: "buckets",
            fn: "bucket",
            start: START + "  return sum\n}",
          },
          hints: [
            "sum has to grow a little with every letter, by that letter's number",
            "You got a letter's number in the last lesson. The new sum is the old sum plus that",
            "Put sum plus ch.charCodeAt(0) back into sum",
          ],
        },
        {
          kind: "write",
          title: "Step 2: wrap it to fit",
          prompt:
            "The sums are too big for `size` boxes. Give back the box each key goes in, always from 0 up to one less than `size`",
          lang: "js",
          before: START + "  for (const ch of key) sum += ch.charCodeAt(0)",
          after: '}\n\nconsole.log(bucket("cat", 5))',
          solution: "  return sum % size",
          expected: "2",
          cases: [
            {
              when: "there are 8 boxes",
              after: '}\n\nconsole.log(bucket("cat", 8))',
              expected: "0",
            },
            {
              when: "the key is dog",
              after: '}\n\nconsole.log(bucket("dog", 5))',
              expected: "4",
            },
          ],
          visual: {
            kind: "buckets",
            fn: "bucket",
            start:
              START +
              "  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum\n}",
          },
          hints: [
            "Think of a clock: after the last hour you're back at the start. The boxes should wrap the same way",
            "Divide sum by size and look at what's left over. That's never as big as size",
            "JavaScript has a sign for the remainder of a division: %. Return the remainder of sum and size",
          ],
        },
      ],
    },
  ],
})
