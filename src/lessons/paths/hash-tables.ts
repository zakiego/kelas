import type { Path } from "../types"

const BUCKET =
  "function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n"

export const hashTables: Path = {
  slug: "hash-tables",
  title: "How hash tables work",
  summary: "Use a hash to find anything in one step",
  lang: "Beginner",
  lessons: [
    {
      slug: "why",
      title: "Why a table",
      summary: "Stop checking every item",
      minutes: 2,
      blocks: [
        {
          kind: "read",
          title: "Looking without a table",
          body: "Finding a name in a plain list is like hunting for your coat in a pile: you check every coat until you find it. A hash table is a coat check, where your ticket number sends you straight to one hook.",
          figure: "buckets",
        },
        {
          kind: "run",
          title: "Count the checks",
          prompt: "Press Run to count how many names it checks to find eka",
          lang: "js",
          starter:
            'const names = ["ana", "budi", "cici", "dodi", "eka"]\nlet checks = 0\nfor (const n of names) {\n  checks++\n  if (n === "eka") break\n}\nconsole.log(checks)',
          solution:
            'const names = ["ana", "budi", "cici", "dodi", "eka"]\nlet checks = 0\nfor (const n of names) {\n  checks++\n  if (n === "eka") break\n}\nconsole.log(checks)',
          expected: "5",
          hint: "Run the code as it is",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question:
            "A list has a million names and the one you want is last. How many does a plain loop check?",
          options: ["One", "About a thousand", "A million"],
          answer: 2,
          why: "A loop checks one by one, so the last name costs every check",
        },
      ],
    },
    {
      slug: "put",
      title: "Put a key in its bucket",
      summary: "The hash picks the bucket",
      minutes: 3,
      blocks: [
        {
          kind: "fill",
          title: "Turn letters into numbers",
          prompt:
            "Every key sits in bucket 0. Fill the method that gives a letter's number",
          lang: "javascript",
          before:
            "function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.",
          after: "(0)\n  return sum % size\n}",
          answers: ["charCodeAt"],
          hint: "You used it in the hashing path: ch.charCodeAt(0)",
          visual: {
            kind: "buckets",
            fn: "bucket",
            start: "function bucket(key, size) {\n  return 0\n}",
          },
        },
        {
          kind: "run",
          title: "Fill the table",
          prompt:
            "cat is already in its bucket. Add a line that puts dog in its bucket too",
          lang: "js",
          starter:
            BUCKET +
            '\nconst table = [[], [], [], [], []]\ntable[bucket("cat", 5)].push("cat")\nconsole.log(table)',
          solution:
            BUCKET +
            '\nconst table = [[], [], [], [], []]\ntable[bucket("cat", 5)].push("cat")\ntable[bucket("dog", 5)].push("dog")\nconsole.log(table)',
          expected: '[[],[],["cat"],[],["dog"]]',
          hint: 'Copy the cat line and change both "cat" to "dog"',
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "Where does the table keep a key?",
          options: [
            "At the end, after the last key",
            "In the bucket its hash picks",
            "In a random bucket",
          ],
          answer: 1,
          why: "The hash of the key picks the bucket, so it always goes to the same one",
        },
      ],
    },
    {
      slug: "collide",
      title: "Two keys, one bucket",
      summary: "What happens when keys collide",
      minutes: 3,
      blocks: [
        {
          kind: "read",
          title: "Sharing a bucket",
          body: "With only 5 buckets, some keys will land in the same one. It's like two guests with the same locker number: the locker gets a small shelf, and both bags sit on it. That shared bucket is called a collision.",
          figure: "collide",
        },
        {
          kind: "fill",
          title: "Keep both keys",
          prompt:
            "cat and a both land in bucket 2. Fill the method that adds a key to the bucket's list",
          lang: "javascript",
          before: 'table[bucket("cat", 5)].push("cat")\ntable[bucket("a", 5)].',
          after: '("a")\n\n// table[2] is now ["cat", "a"]',
          answers: ["push"],
          hint: "The line above uses it: .push",
        },
        {
          kind: "run",
          title: "See the collision",
          prompt:
            "Add key to the table, then run it and see which bucket it shares",
          lang: "js",
          starter:
            BUCKET +
            '\nconst table = [[], [], [], [], []]\nfor (const k of ["cat", "dog", "a"]) {\n  table[bucket(k, 5)].push(k)\n}\nconsole.log(table)',
          solution:
            BUCKET +
            '\nconst table = [[], [], [], [], []]\nfor (const k of ["cat", "dog", "a", "key"]) {\n  table[bucket(k, 5)].push(k)\n}\nconsole.log(table)',
          expected: '[[],[],["cat","a"],[],["dog","key"]]',
          hint: 'Add "key" to the list: ["cat", "dog", "a", "key"]',
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "Two keys hash to the same bucket. What does the table do?",
          options: [
            "Throws the second key away",
            "Picks a new hash for it",
            "Keeps both in that bucket's list",
          ],
          answer: 2,
          why: "Each bucket holds a small list, so both keys fit",
        },
      ],
    },
    {
      slug: "lookup",
      title: "Look a key up",
      summary: "One bucket, not the whole table",
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "Straight to the bucket",
          body: "Finding a key is like picking up your coat: show the ticket, go to that one hook, done. Hash the key, open that bucket, and only check the few keys in its list.",
          code: {
            lang: "js",
            src: "function has(key) {\n  const list = table[bucket(key, 5)]\n  return list.includes(key)\n}",
          },
        },
        {
          kind: "fill",
          title: "Check the list",
          prompt: "Fill the method that says whether the list holds key",
          lang: "javascript",
          before:
            "function has(key) {\n  const list = table[bucket(key, 5)]\n  return list.",
          after: "(key)\n}",
          answers: ["includes"],
          hint: "Arrays have a method that returns true or false: includes",
        },
        {
          kind: "run",
          title: "Find a key",
          prompt:
            "has looks in the wrong bucket. Fix it so it prints true, then false",
          lang: "js",
          starter:
            BUCKET +
            '\nconst table = [[], [], [], [], []]\nfor (const k of ["cat", "dog", "a"]) {\n  table[bucket(k, 5)].push(k)\n}\n\nfunction has(key) {\n  const list = table[0]\n  return list.includes(key)\n}\n\nconsole.log(has("dog"))\nconsole.log(has("zoe"))',
          solution:
            BUCKET +
            '\nconst table = [[], [], [], [], []]\nfor (const k of ["cat", "dog", "a"]) {\n  table[bucket(k, 5)].push(k)\n}\n\nfunction has(key) {\n  const list = table[bucket(key, 5)]\n  return list.includes(key)\n}\n\nconsole.log(has("dog"))\nconsole.log(has("zoe"))',
          expected: "true\nfalse",
          hint: "Use the key's bucket: table[bucket(key, 5)]",
        },
        {
          kind: "essay",
          title: "Convince a teammate",
          question:
            "Your app keeps a million usernames in a plain list, and checking if a name is taken is slow. Explain to a teammate why the list is slow and how a hash table finds one name so much faster.",
          points: [
            "A plain list is checked name by name, so it can take up to a million checks",
            "Hashing the name tells you which bucket it belongs in, so you go straight to that bucket",
            "Only the few names in that one bucket get checked, not the whole table",
          ],
          sample:
            "With a plain list we compare names one by one, and if the name is last or missing that's a million checks. A hash table hashes the name first, and the hash says which bucket it would be in. We open that one bucket and look at the few names inside, so the rest of the million never gets touched.",
        },
      ],
    },
    {
      slug: "map",
      title: "JavaScript's Map",
      summary: "A hash table that's already built",
      minutes: 3,
      blocks: [
        {
          kind: "read",
          title: "Built in",
          body: "You don't have to build the coat check yourself. JavaScript ships one called `Map`: `set` hangs a value on a key, `get` hands it back, and `has` says if the key is there.",
          code: {
            lang: "js",
            src: 'const ages = new Map()\nages.set("ana", 30)\nages.get("ana") // 30\nages.has("budi") // false',
          },
        },
        {
          kind: "run",
          title: "Store and read",
          prompt: "Set budi to 25, so it prints 30 then 25",
          lang: "js",
          starter:
            'const ages = new Map()\nages.set("ana", 30)\n\nconsole.log(ages.get("ana"))\nconsole.log(ages.get("budi"))',
          solution:
            'const ages = new Map()\nages.set("ana", 30)\nages.set("budi", 25)\n\nconsole.log(ages.get("ana"))\nconsole.log(ages.get("budi"))',
          expected: "30\n25",
          hint: 'Copy the set line: ages.set("budi", 25)',
        },
        {
          kind: "fill",
          title: "Ask before you take",
          prompt: "Fill the method that checks if a key is in the map",
          lang: "javascript",
          before: "if (ages.",
          after: '("cici")) {\n  console.log(ages.get("cici"))\n}',
          answers: ["has"],
          hint: "set, get and one more: has",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question:
            'You call ages.get("zoe") but zoe was never set. What comes back?',
          options: ["0", "An error", "undefined"],
          answer: 2,
          why: "A missing key has no value, so get returns undefined",
        },
      ],
    },
  ],
}
