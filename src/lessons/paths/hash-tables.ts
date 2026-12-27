import { definePath } from "../types"

const BUCKET =
  "function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n"

export const hashTables = definePath({
  slug: "hash-tables",
  title: "How hash tables work",
  summary: "Use a hash to find anything in one step",
  levels: [
    {
      id: "basic",
      goal: "find anything by its name in one step",
      needs: "Loops and functions in JavaScript",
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
              body: "Finding a name in a plain list is like hunting for your bag in a pile: you check every bag until you find it. A hash table is a coat check, where your ticket number sends you straight to one locker.",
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
          slug: "map",
          title: "JavaScript's Map",
          summary: "A hash table that's already built",
          minutes: 3,
          blocks: [
            {
              kind: "read",
              title: "Built in",
              body: "You don't have to build the coat check yourself. JavaScript ships one called `Map`: `set` puts a value under a key, `get` hands it back, and `has` says if the key is there.",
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
              options: ["undefined", "An error", "0"],
              answer: 0,
              why: "A missing key has no value, so get returns undefined",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The lost and found",
          summary: "Replace a slow search with a map",
          minutes: 8,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Umbrella number 48,211",
              body: "A big train station keeps everything people lose. Each thing gets a tag with a number, and goes on a long list. When someone comes with a tag, a clerk reads the list from the top. Lines are getting long, so make it quick.",
            },
            {
              kind: "write",
              title: "From list to map",
              prompt:
                "Each item in `found` is a small list: first the tag, then the thing. Put all of them in `byTag`, so a tag leads to its thing",
              lang: "js",
              before:
                'const found = [\n  ["T7", "umbrella"],\n  ["T2", "phone"],\n]\nconst byTag = new Map()',
              after: 'console.log(byTag.get("T2"))',
              solution:
                "for (const item of found) {\n  byTag.set(item[0], item[1])\n}",
              expected: "phone",
              cases: [
                {
                  when: "someone asks for T7",
                  after: 'console.log(byTag.get("T7"))',
                  expected: "umbrella",
                },
                {
                  when: "three things were found",
                  before:
                    'const found = [\n  ["A1", "keys"],\n  ["A2", "hat"],\n  ["A3", "book"],\n]\nconst byTag = new Map()',
                  after: 'console.log(byTag.size, byTag.get("A3"))',
                  expected: "3 book",
                },
              ],
              hints: [
                "Every item on the list makes one entry in the map",
                "What you search by is the key. Which of the two slots is that?",
                "Loop over found, and set item[1] on the key item[0]",
              ],
            },
            {
              kind: "write",
              title: "Count each kind",
              prompt:
                "The boss wants to know how many of each kind were found. Fill `counts`, so every kind leads to its number",
              lang: "js",
              before:
                'const kinds = ["phone", "hat", "phone", "phone"]\nconst counts = new Map()',
              after:
                'console.log(counts.get("phone"))\nconsole.log(counts.get("hat"))',
              solution:
                "for (const kind of kinds) {\n  if (counts.has(kind)) {\n    counts.set(kind, counts.get(kind) + 1)\n  } else {\n    counts.set(kind, 1)\n  }\n}",
              expected: "3\n1",
              cases: [
                {
                  when: "two books and a phone were found",
                  before:
                    'const kinds = ["book", "phone", "book"]\nconst counts = new Map()',
                  after:
                    'console.log(counts.get("book"))\nconsole.log(counts.get("phone"))',
                  expected: "2\n1",
                },
              ],
              hints: [
                "The first phone and the second phone need something different from you",
                "The first time, the map doesn't have the kind yet. After that, its number goes up by 1",
                "In the loop: if counts has the kind, set it to its old number plus 1. If not, set it to 1",
              ],
            },
            {
              kind: "quiz",
              title: "No tag",
              question:
                "Someone lost their tag. They only know it's a black umbrella. How much does the map help?",
              options: [
                "A lot, it finds the umbrella in one step",
                "Not at all, every item has to be checked",
                "Half, it skips everything that isn't an umbrella",
              ],
              answer: 1,
              why: "A map only jumps to a key, and here that's the tag. For anything else you look at every item again",
            },
            {
              kind: "essay",
              title: "Tell the boss",
              question:
                "The station has 200,000 lost things. The boss thinks the map must look through all of them too, just faster. Explain what the clerk did with the list, and what the map does instead.",
              points: [
                "With the list, the clerk checks item by item, so the last one takes 200,000 checks",
                "The map uses the tag to work out where the thing is and goes straight there, without looking at the others",
              ],
              sample:
                "With the list we read from the top until the tag matches. For something at the end that's 200,000 looks. The map doesn't search. It turns the tag into a place and goes straight to it, so it doesn't matter if there are 200 things or 200,000.",
            },
          ],
        },
      ],
    },
    {
      id: "intermediate",
      goal: "build a hash table yourself, with room for keys that clash",
      needs: "How a small hash picks a box",
      lessons: [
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
                "Every key sits in bucket 0 because `sum` never grows. Add the number of every letter in `key` to it. `charCodeAt(0)` gives a letter's number",
              lang: "js",
              before: "function bucket(key, size) {\n  let sum = 0",
              after: '  return sum % size\n}\n\nconsole.log(bucket("cat", 5))',
              solution:
                "  for (const ch of key) {\n    sum = sum + ch.charCodeAt(0)\n  }",
              expected: "2",
              cases: [
                {
                  when: "the key is dog",
                  after:
                    '  return sum % size\n}\n\nconsole.log(bucket("dog", 5))',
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
                BUCKET +
                '\nconst table = [[], [], [], [], []]\nconst key = "dog"',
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
              body: "With only 5 buckets, some keys will land in the same one. It's like two guests with the same locker number: the locker gets a small shelf, and both bags sit on it. Two keys in one bucket is called a collision.",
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
                  before:
                    'const table = [["ab"], [], ["cat"]]\nlet crowded = 0',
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
              question:
                "Two keys hash to the same bucket. What does the table do?",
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
              body: "Finding a key is like picking up your bag: show the ticket, go to that one locker, done. Hash the key, open that bucket, and only check the few keys in its list.",
              figure: "look-up",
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
              after:
                '}\n\nadd("dog")\nadd("cat")\nadd("dog")\nconsole.log(table)',
              solution:
                "  const list = table[bucket(key, 5)]\n  if (list.includes(key)) return\n  list.push(key)",
              expected: '[[],[],["cat"],[],["dog"]]',
              cases: [
                {
                  when: "two different keys share a bucket",
                  after:
                    '}\n\nadd("cat")\nadd("a")\nadd("a")\nconsole.log(table)',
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
          slug: "pairs",
          title: "Keep a value with it",
          summary: "A price or a number for every key",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "A label and what's in the box",
              body: "Your table can say if a key is there, but a real `Map` also keeps something with it, like a price. It's like a coat check that ties your ticket to your bag, so they always travel together. The bucket keeps small lists of two: the key first, its value second.",
              code: {
                lang: "js",
                src: 'const pair = ["tea", 2]\npair[0] // the key\npair[1] // its value\npair[1] = 3 // swaps the value',
              },
            },
            {
              kind: "write",
              title: "Put a pair away",
              prompt:
                "Write the inside of `set`. It puts the key and its value, as one pair, in the key's bucket",
              lang: "js",
              before:
                "function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n\nconst table = [[], [], [], [], []]\n\nfunction set(key, value) {",
              after: '}\n\nset("cat", 3)\nset("dog", 8)\nconsole.log(table)',
              solution: "  table[bucket(key, 5)].push([key, value])",
              expected: '[[],[],[["cat",3]],[],[["dog",8]]]',
              cases: [
                {
                  when: "two keys share a bucket",
                  after: '}\n\nset("cat", 3)\nset("a", 1)\nconsole.log(table)',
                  expected: '[[],[],[["cat",3],["a",1]],[],[]]',
                },
              ],
              hints: [
                "It's the same move as storing a key. Only the thing you store is different",
                "A pair is a list with two slots. How do you write one with key and value in it?",
                "Push [key, value] onto the list at table[bucket(key, 5)]",
              ],
            },
            {
              kind: "write",
              title: "Get it back",
              prompt:
                "Write the inside of `get`. It opens only the key's own bucket and gives back the value that belongs to the key",
              lang: "js",
              before:
                'function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n\nconst table = [[], [], [["cat", 3], ["a", 1]], [], [["dog", 8]]]\n\nfunction get(key) {',
              after:
                '}\n\nconsole.log(get("a"))\nconsole.log(get("dog"))\nconsole.log(get("zoe"))',
              solution:
                "  for (const pair of table[bucket(key, 5)]) {\n    if (pair[0] === key) return pair[1]\n  }",
              expected: "1\n8\nundefined",
              cases: [
                {
                  when: "you ask for cat",
                  after: '}\n\nconsole.log(get("cat"))',
                  expected: "3",
                },
                {
                  when: "a sits in the wrong bucket, because you only open one",
                  before:
                    'function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n\nconst table = [[["a", 1]], [], [["cat", 3]], [], []]\n\nfunction get(key) {',
                  after: '}\n\nconsole.log(get("a"))',
                  expected: "undefined",
                },
              ],
              hints: [
                "cat and a live in the same bucket, so opening it isn't enough yet",
                "Look at the pairs in the bucket one at a time. When is a pair the one you want?",
                "Loop over table[bucket(key, 5)]. If pair[0] is the key, return pair[1]",
              ],
            },
            {
              kind: "quiz",
              title: "Leave out the key",
              question:
                "To save space, a friend stores only the values: a bucket holds [3, 1] instead of pairs. What breaks?",
              options: [
                "You can't tell which value belongs to which key",
                "The table gets slower",
                "Nothing, the hash finds the right one",
              ],
              answer: 0,
              why: "cat and a share a bucket, so without the keys nobody knows whose 3 it is",
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "Your own Map",
          summary: "Swap a value, count the keys, break the hash",
          minutes: 9,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Take the cover off",
              body: "You have every piece: a hash that picks the bucket, buckets that share, and pairs that keep a value with its key. Now put them together the way `Map` does it, and it has no secrets left.",
            },
            {
              kind: "write",
              title: "Set it twice",
              prompt:
                "In a real `Map`, setting a key again swaps its value. Write the missing part of `set`, which runs before a new pair is added",
              lang: "js",
              before:
                "function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n\nconst table = [[], [], [], [], []]\n\nfunction set(key, value) {\n  const list = table[bucket(key, 5)]",
              after:
                '  list.push([key, value])\n}\n\nset("cat", 3)\nset("a", 1)\nset("cat", 9)\nconsole.log(table[2])',
              solution:
                "  for (const pair of list) {\n    if (pair[0] === key) {\n      pair[1] = value\n      return\n    }\n  }",
              expected: '[["cat",9],["a",1]]',
              cases: [
                {
                  when: "the second key in a bucket is set again",
                  after:
                    '  list.push([key, value])\n}\n\nset("cat", 3)\nset("a", 1)\nset("a", 5)\nconsole.log(table[2])',
                  expected: '[["cat",3],["a",5]]',
                },
                {
                  when: "a new key comes in",
                  after:
                    '  list.push([key, value])\n}\n\nset("dog", 8)\nconsole.log(table[4])',
                  expected: '[["dog",8]]',
                },
              ],
              hints: [
                "Before you add a pair, find out if the key already has one",
                "When you find the pair, change its second slot. What has to happen so the last line doesn't add another one?",
                "Loop over list. If pair[0] is the key, put value in pair[1] and return",
              ],
            },
            {
              kind: "write",
              title: "How many are in it",
              prompt:
                "A `Map` knows its size. Write the inside of `size`, so it gives back how many keys the whole table holds",
              lang: "js",
              before:
                'const table = [[], [], [["cat", 3], ["a", 1]], [], [["dog", 8]]]\n\nfunction size() {',
              after: "}\n\nconsole.log(size())",
              solution:
                "  let sum = 0\n  for (const list of table) {\n    sum = sum + list.length\n  }\n  return sum",
              expected: "3",
              cases: [
                {
                  when: "the table is empty",
                  before: "const table = [[], [], []]\n\nfunction size() {",
                  expected: "0",
                },
                {
                  when: "one bucket holds three",
                  before:
                    'const table = [[["ab", 1], ["ba", 2], ["hash", 3]], [], [["web", 4]]]\n\nfunction size() {',
                  expected: "4",
                },
              ],
              hints: [
                "table.length tells you how many buckets there are, and that isn't it",
                "Every bucket knows how many pairs it has. Go past all of them",
                "Start a sum at 0, loop over table, add each list.length, and return the sum",
              ],
            },
            {
              kind: "essay",
              title: "A terrible hash",
              question:
                "Someone changes `bucket` so it always gives back 0. Every test still passes, but with a million keys the app is as slow as a plain list. Why are the answers still right, and why is it slow?",
              points: [
                "Every key and value still ends up in the table and get compares the keys, so it finds the right pair",
                "All the keys are in one bucket, so get has to check them one by one like in a plain list",
              ],
              sample:
                "The answers are right because get still compares the key of every pair, so it never picks the wrong one. It's slow because all million pairs sit in bucket 0. The hash is there to spread them out, and without that we're back to checking one by one.",
            },
          ],
        },
      ],
    },
  ],
})
