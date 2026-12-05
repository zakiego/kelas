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
          body: "A hash turns any text into a code of the same length, like a fingerprint. A short word and a whole book both get 64 characters.",
          analogy:
            "Like a fingerprint: everyone has one, and they all fit the same small card.",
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
          body: "Hash the same text a million times and you get the same hash every time. That's how a computer checks two things match.",
          analogy:
            "Like a recipe: the same ingredients give the same cake, every time.",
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
          body: "Change one letter and almost the whole hash changes. So a hash never tells you how close two texts are.",
          analogy:
            "Like shaking a snow globe: one small nudge rearranges everything.",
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
      minutes: 2,
      blocks: [
        {
          kind: "read",
          title: "No way back",
          body: "You can turn text into a hash, but not a hash back into text. That's why sites store your password's hash, not the password.",
          analogy:
            "Like a blender: fruit to smoothie is easy, smoothie back to fruit is impossible.",
          figure: "one-way",
        },
        {
          kind: "quiz",
          title: "Logging in",
          question:
            "A site only stores your password's hash. How does it check your login?",
          options: [
            "It hashes what you type and compares",
            "It turns the hash back into your password",
            "It emails you to confirm",
          ],
          answer: 0,
          why: "Same text, same hash. If the hashes match, the password matches",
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
          body: "Computers store each letter as a number, called its char code. `a` is 97, `b` is 98, `c` is 99.",
          analogy:
            "Like seat numbers in a cinema: every letter has its own fixed seat.",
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
          body: "A hash table keeps data in numbered boxes called buckets. A tiny hash picks the box: add up the letters, then wrap the total to fit.",
          analogy:
            "Like a mailroom: the letters in a name decide which box it goes in.",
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
