import { definePath } from "../types"

const BUCKET =
  "function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n"

export const hashTables = definePath({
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
          kind: "write",
          title: "Count the checks",
          prompt:
            "Count each name you look at in `checks`, and stop once you find eka. The word `break` leaves a loop early",
          lang: "js",
          before:
            'const names = ["ana", "budi", "eka", "cici", "dodi"]\nlet checks = 0\nfor (const name of names) {',
          after: "}\nconsole.log(checks)",
          solution: '  checks = checks + 1\n  if (name === "eka") break',
          expected: "3",
          cases: [
            {
              when: "eka is last",
              before:
                'const names = ["ana", "budi", "cici", "eka"]\nlet checks = 0\nfor (const name of names) {',
              expected: "4",
            },
          ],
          hints: [
            "Two things happen for every name: it counts, and you see if it's the one",
            "If you look for eka before you count, does eka itself get counted?",
            "First make checks 1 bigger. Then, if name is eka, break",
          ],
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
          kind: "write",
          title: "Turn letters into numbers",
          prompt:
            "Every key sits in bucket 0 because `sum` never grows. Add the number of every letter in `key` to it",
          lang: "js",
          before: "function bucket(key, size) {\n  let sum = 0",
          after: '  return sum % size\n}\n\nconsole.log(bucket("cat", 5))',
          solution:
            "  for (const ch of key) {\n    sum = sum + ch.charCodeAt(0)\n  }",
          expected: "2",
          cases: [
            {
              when: "the key is dog",
              after: '  return sum % size\n}\n\nconsole.log(bucket("dog", 5))',
              expected: "4",
            },
            {
              when: "there are 1000 buckets",
              after:
                '  return sum % size\n}\n\nconsole.log(bucket("cat", 1000))',
              expected: "312",
            },
          ],
          visual: {
            kind: "buckets",
            fn: "bucket",
            start: "function bucket(key, size) {\n  return 0\n}",
          },
          hints: [
            "A key can have any number of letters, so you have to go through them one by one",
            "for...of works on text too, and hands you a letter at a time",
            "Loop over key. Inside, add the letter's charCodeAt(0) to sum",
          ],
        },
        {
          kind: "write",
          title: "Put a key away",
          prompt:
            "Put `key` in the bucket its hash picks. It should land in the right one whatever the key is",
          lang: "js",
          before:
            BUCKET + '\nconst table = [[], [], [], [], []]\nconst key = "dog"',
          after: "console.log(table)",
          solution: "table[bucket(key, 5)].push(key)",
          expected: '[[],[],[],[],["dog"]]',
          cases: [
            {
              when: "the key is cat",
              before:
                BUCKET +
                '\nconst table = [[], [], [], [], []]\nconst key = "cat"',
              expected: '[[],[],["cat"],[],[]]',
            },
          ],
          hints: [
            "Don't count the buckets yourself. The function above already knows where the key goes",
            "Call bucket to get a number, and use that number to pick a list out of table",
            "table[ the bucket number ] is a list. Push the key onto it",
          ],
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
          kind: "write",
          title: "Keep every key",
          prompt:
            "Put all the keys in their buckets. cat and a want the same one, and neither may get lost",
          lang: "js",
          before:
            BUCKET +
            '\nconst table = [[], [], [], [], []]\nconst keys = ["cat", "dog", "a"]',
          after: "console.log(table)",
          solution:
            "for (const key of keys) {\n  table[bucket(key, 5)].push(key)\n}",
          expected: '[[],[],["cat","a"],[],["dog"]]',
          cases: [
            {
              when: "the keys are key, dog and zoe",
              before:
                BUCKET +
                '\nconst table = [[], [], [], [], []]\nconst keys = ["key", "dog", "zoe"]',
              expected: '[[],[],[],[],["key","dog","zoe"]]',
            },
          ],
          hints: [
            "Every key goes through the same move, so write it once and repeat it",
            "Setting a bucket with = would throw out the key that's already there. Add to its list instead",
            "Loop over keys, and push each one onto the list its bucket number picks",
          ],
        },
        {
          kind: "write",
          title: "Count the collisions",
          prompt:
            "Count how many buckets hold more than one key, so `crowded` is right when it prints",
          lang: "js",
          before:
            'const table = [["ab", "hash"], [], ["cat", "a"], ["web"], ["dog", "key"]]\nlet crowded = 0',
          after: "console.log(crowded)",
          solution:
            "for (const list of table) {\n  if (list.length > 1) {\n    crowded = crowded + 1\n  }\n}",
          expected: "3",
          cases: [
            {
              when: "three keys share one bucket",
              before:
                'const table = [["ab"], [], ["cat", "a", "fig"], []]\nlet crowded = 0',
              expected: "1",
            },
            {
              when: "no bucket is shared",
              before: 'const table = [["ab"], [], ["cat"]]\nlet crowded = 0',
              expected: "0",
            },
          ],
          hints: [
            "The table is a list of lists. What tells you a bucket is shared?",
            "Go through the buckets one at a time, and look at how long each one's list is",
            "Loop over table. When the list you hold is longer than 1, crowded goes up by 1",
          ],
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
          kind: "write",
          title: "Open one bucket",
          prompt:
            "This table has 3 buckets. Write the inside of `has`, so it says true or false after opening only the key's own bucket",
          lang: "js",
          before:
            BUCKET +
            '\nconst table = [["cat"], ["a"], ["dog", "key"]]\n\nfunction has(key) {',
          after: '}\n\nconsole.log(has("key"))\nconsole.log(has("zoe"))',
          solution:
            "  const list = table[bucket(key, 3)]\n  return list.includes(key)",
          expected: "true\nfalse",
          cases: [
            {
              when: "you look for cat",
              after: '}\n\nconsole.log(has("cat"))',
              expected: "true",
            },
            {
              when: "zoe sits in the wrong bucket, because you only open one",
              before:
                BUCKET +
                '\nconst table = [["cat", "zoe"], ["a"], ["dog", "key"]]\n\nfunction has(key) {',
              expected: "true\nfalse",
            },
          ],
          hints: [
            "The hash tells you which bucket to open, but it needs to know how many buckets there are",
            "The reading step's table had 5 buckets. What changes when there are 3?",
            "Get the list at bucket(key, 3), then return whether that list includes the key",
          ],
        },
        {
          kind: "write",
          title: "Add it only once",
          prompt:
            "Write the inside of `add`. It puts a key in its bucket, unless the key is already there",
          lang: "js",
          before:
            BUCKET +
            "\nconst table = [[], [], [], [], []]\n\nfunction add(key) {",
          after: '}\n\nadd("dog")\nadd("cat")\nadd("dog")\nconsole.log(table)',
          solution:
            "  const list = table[bucket(key, 5)]\n  if (list.includes(key)) return\n  list.push(key)",
          expected: '[[],[],["cat"],[],["dog"]]',
          cases: [
            {
              when: "two different keys share a bucket",
              after: '}\n\nadd("cat")\nadd("a")\nadd("a")\nconsole.log(table)',
              expected: '[[],[],["cat","a"],[],[]]',
            },
          ],
          hints: [
            "Before you put a key away, you need to know if it's in its bucket already",
            "Open the key's bucket first and give that list a name. Then you can both check it and add to it",
            "If the list includes the key, return early. After that, push the key onto the list",
          ],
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
          kind: "write",
          title: "Update a value",
          prompt:
            "2 more apples arrive. Update what the map holds for apple, whatever number is in there now",
          lang: "js",
          before: 'const stock = new Map()\nstock.set("apple", 3)',
          after: 'console.log(stock.get("apple"))',
          solution: 'stock.set("apple", stock.get("apple") + 2)',
          expected: "5",
          cases: [
            {
              when: "there were 10 apples",
              before: 'const stock = new Map()\nstock.set("apple", 10)',
              expected: "12",
            },
          ],
          hints: [
            "A map keeps one value per key. Setting the same key again swaps the value",
            "The new number depends on the old one, so read it first",
            "Set apple to what get gives you for apple, plus 2",
          ],
        },
        {
          kind: "write",
          title: "Ask before you take",
          prompt:
            "Write the inside of `priceOf`. It gives back the price, or the text Not sold when the shop doesn't have it",
          lang: "js",
          before:
            'const prices = new Map()\nprices.set("tea", 2)\nprices.set("water", 0)\n\nfunction priceOf(name) {',
          after:
            '}\n\nconsole.log(priceOf("tea"))\nconsole.log(priceOf("rice"))',
          solution:
            '  if (prices.has(name)) return prices.get(name)\n  return "Not sold"',
          expected: "2\nNot sold",
          cases: [
            {
              when: "you ask for water, which is free",
              after: '}\n\nconsole.log(priceOf("water"))',
              expected: "0",
            },
          ],
          hints: [
            "Looking up a key that isn't there gives you undefined, not a nice message",
            "Water is free, so its price is 0. How can you tell a price of 0 from no price at all?",
            "If the map has the name, return what get gives you. After that, return the text",
          ],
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
})
