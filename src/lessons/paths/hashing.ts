import type { Path } from "../types"

const START = "function bucket(key, size) {\n  let sum = 0\n"

export const hashing: Path = {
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
          body: "Changing one letter is like shaking a snow globe: one small nudge and everything lands somewhere new. So a hash never tells you how close two texts are.",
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
          kind: "run",
          title: "See the numbers",
          prompt: "Press Run to see the number for each letter in cat",
          lang: "js",
          starter:
            'for (const ch of "cat") {\n  console.log(ch, ch.charCodeAt(0))\n}',
          solution:
            'for (const ch of "cat") {\n  console.log(ch, ch.charCodeAt(0))\n}',
          expected: "c 99\na 97\nt 116",
          hint: "Run the code as it is",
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
          kind: "fill",
          title: "Step 1: add up the letters",
          prompt: "Every key sits in box 0. Add each letter's number to sum",
          lang: "javascript",
          before: START + "  for (const ch of key) sum ",
          after: " ch.charCodeAt(0)\n  return sum\n}",
          answers: ["+="],
          hint: "Add to sum and keep the result: +=",
          visual: {
            kind: "buckets",
            fn: "bucket",
            start: START + "  return sum\n}",
          },
        },
        {
          kind: "fill",
          title: "Step 2: wrap it to fit",
          prompt: "Now the totals are too big for 5 boxes. Wrap them around",
          lang: "javascript",
          before:
            START +
            "  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum ",
          after: " size\n}",
          answers: ["%"],
          hint: "% gives the remainder, so 312 % 5 is 2",
          visual: {
            kind: "buckets",
            fn: "bucket",
            start:
              START +
              "  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum\n}",
          },
        },
      ],
    },
  ],
}
