import { definePath } from "../types"

const BUCKET =
  "function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n"

export const hashTables = definePath({
  slug: "hash-tables",
  title: "How hash tables work",
  summary:
    "Learn how a hash table finds anything in about one step, then build one yourself",
  levels: [
    {
      id: "basic",
      goal: "use a Map to find things by their name in about one step",
      needs: "Loops and functions in JavaScript",
      lessons: [
        {
          slug: "why",
          title: "Why a hash table is fast",
          summary: "Compare searching a list with looking in one place",
          blocks: [
            {
              kind: "read",
              title: "A hash table knows where to look",
              body: "In a plain list, you find a name by checking the items one by one. The longer the list, the more names you may have to look at.\n\nA hash table stores the same data in numbered places. When you look for a name, a small calculation turns that name into the number of one place. The calculation is called a hash function. So the table only looks in that place, and doesn't go through the rest.\n\nIn the drawing, the pile of bags is the list. The coat check is the hash table: the lockers are the numbered places, and the number on Ana's ticket is worked out from her name. The boards count how many bags she looks at, first with 5 bags and then with 30.",
              figure: "pile",
            },
            {
              kind: "write",
              title: "Count how many names you check",
              prompt:
                "The loop goes through `names` from the start. Count in `checks` how many names it looks at until it finds eka, and count eka too. Stop the loop as soon as you've found her. The word `break` ends a loop early",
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
                "Two things happen for every name: you count it, and you check if it's eka",
                "eka counts too. So what has to come first, counting or checking?",
                "First make checks 1 higher. Then, if name is eka, use break",
              ],
            },
            {
              kind: "quiz",
              title: "The last of a million names",
              question:
                "A list has a million names, and the one you want is the very last. How many names does a loop look at to find it?",
              options: ["1", "About 1,000", "1,000,000"],
              answer: 2,
              why: "The loop starts at the first name and can't know that yours is at the end. It has to look at the 999,999 names before it, and then at the name itself: 1,000,000 in total. In a hash table, the place is worked out from the name, so the others stay out of it",
            },
          ],
        },
        {
          slug: "map",
          title: "Use a Map in JavaScript",
          summary: "Store values under a key and get them back",
          blocks: [
            {
              kind: "read",
              title: "Map is the hash table in JavaScript",
              body: "JavaScript comes with a hash table that's ready to use, called `Map`. It stores pairs. The key is what you search by, and the value is what belongs to it. A key is in the map only once.\n\n`new Map()` makes an empty map. `set` takes a key and a value, and stores them together. `get` takes a key and gives back its value. `has` takes a key and tells you if it's in the map, with `true` or `false`.\n\nIn the code below, the names are the keys and the ages are the values. ana was stored with 30, so `get` gives 30. budi was never stored, so `has` gives `false`.",
              code: {
                lang: "js",
                src: 'const ages = new Map()\nages.set("ana", 30)\nages.get("ana") // 30\nages.has("budi") // false',
              },
            },
            {
              kind: "write",
              title: "Add 2 apples to the stock",
              prompt:
                "The map `stock` says how many apples the shop has. Now 2 more arrive. Change the value of apple, so it's 2 higher than before. It has to work for any number of apples that's in there now",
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
                "A map keeps one value for each key. When you set a key that's already there, the new value replaces the old one",
                "The new number depends on the old one, so you need to read the old one first",
                "Set apple to the value that get gives you for apple, plus 2",
              ],
            },
            {
              kind: "write",
              title: "Say when something isn't sold",
              prompt:
                "The map `prices` holds the price of everything the shop sells. Write the inside of `priceOf`: return the price of `name`, or the text Not sold when the shop doesn't sell it. A price can also be 0, because water is free",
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
                "When a key isn't in the map, get gives you undefined, and not the text Not sold. So you have to check first",
                "Water costs 0, and that's a real price. How can you tell a price of 0 from no price at all?",
                "If the map has the name, return what get gives you for it. After that, return the text",
              ],
            },
            {
              kind: "quiz",
              title: "Get a name that was never stored",
              question:
                'The map ages holds only ana. You call ages.get("zoe"). What do you get?',
              options: ["undefined", "An error", "0"],
              answer: 0,
              why: "There's no error, because asking for a key that isn't there is allowed. get gives back undefined, which means there's no value. It isn't 0 either, because then you couldn't tell a missing key from a real 0",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The lost and found",
          summary: "Replace a slow search through a list with a Map",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Finding a lost umbrella takes too long",
              body: "A big train station keeps everything that people lose. Every thing gets a tag with a number, and goes on one long list. When someone comes with a tag, a clerk reads the list from the top until the number matches. With thousands of things on the list, that takes minutes, and there's a long line at the desk.\n\nYou make it quicker. In this checkpoint you put the things in a map, count how many of each kind were found, and explain to the boss why the map is faster than the list.",
            },
            {
              kind: "write",
              title: "Put the list in a map",
              prompt:
                'Every item in `found` is a small array: first the tag, then the thing. Put all of them in the map `byTag`, so that you can look up a thing by its tag. For example, `byTag.get("T2")` has to give phone',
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
                "Every item in found becomes one key with its value in the map",
                "The key is what you search by. Is that in the first or in the second slot of an item?",
                "Loop over found. For each item, set the key item[0] to the value item[1]",
              ],
            },
            {
              kind: "write",
              title: "Count how many of each kind",
              prompt:
                "The boss wants to know how many things of each kind were found. `kinds` has one word for every lost thing. Fill the map `counts`: every kind is a key, and its value is how often that kind is in `kinds`",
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
                "The first phone needs something else from you than the phones after it",
                "At the first phone, the map doesn't have that kind yet. At every phone after that, the number goes up by 1",
                "In the loop: if counts has the kind, set it to its old number plus 1. If it doesn't, set it to 1",
              ],
            },
            {
              kind: "quiz",
              title: "Someone who lost their tag",
              question:
                "Someone comes to the desk without a tag. They only know that their umbrella is black. Can the map byTag find it quickly?",
              options: [
                "Yes, it finds the umbrella in one step",
                "No, every item has to be checked",
                "Partly, it skips everything that isn't an umbrella",
              ],
              answer: 1,
              why: "A map can only go straight to a key, and the keys here are the tags. The things themselves are values, and the map doesn't know in which place a black umbrella is. So the clerk has to go through all the items, like before",
            },
            {
              kind: "essay",
              title: "Explain to the boss why it's faster",
              question:
                "The station has 200,000 lost things. The boss thinks the map must look through all of them too, only faster. Explain what the clerk did with the list, and what the map does instead.",
              points: [
                "With the list, the clerk checks item by item, so the last one takes 200,000 checks",
                "The map uses the tag to work out where the thing is and goes straight there, without looking at the others",
              ],
              sample:
                "With the list, the clerk read from the top until the tag matched. For a thing at the end, that means looking at 200,000 items. The map doesn't go through the items. It works out from the tag in which place the thing is, and goes straight there. So it takes about as long with 200 things as with 200,000.",
            },
          ],
        },
      ],
    },
    {
      id: "intermediate",
      goal: "build a hash table yourself that still works when two keys share a bucket",
      needs: "The small hash function from How hashing works",
      lessons: [
        {
          slug: "put",
          title: "Store a key in its bucket",
          summary: "Let the hash function pick the bucket",
          blocks: [
            {
              kind: "write",
              title: "Finish the hash function",
              prompt:
                "A hash table keeps its keys in numbered boxes, called buckets. `bucket` is the small hash function from How hashing works: it adds up the numbers of the letters, and `%` turns that sum into a bucket number. The adding is missing, so `sum` stays 0 and every key gets bucket 0. Write that part: add the `charCodeAt(0)` of every letter in `key` to `sum`",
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
                "A for...of loop also works on a text. It gives you one letter in every round",
                "Loop over key. Inside the loop, add the charCodeAt(0) of the letter to sum",
              ],
            },
            {
              kind: "write",
              title: "Put a key in the table",
              prompt:
                "`table` is a hash table with 5 buckets, and every bucket is an array that's still empty. Put `key` in the bucket that belongs to it. Use `bucket` to find out which one, so it works for any key",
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
                "Don't work out the number yourself. The function above does that for any key",
                "bucket gives you a number. Use that number to take one array out of table",
                "table[ the bucket number ] is an array. Push the key to it",
              ],
            },
            {
              kind: "quiz",
              title: "The place of a new key",
              question:
                "A hash table has 5 buckets and already holds 3 keys. You add a new key. Where does it go?",
              options: [
                "At the end, after the last key",
                "In the bucket that its hash gives",
                "In the first bucket that's still empty",
              ],
              answer: 1,
              why: "The hash function works out the bucket from the letters of the key and the number of buckets. It doesn't look at which buckets are empty or which key came last. That's why the same key always gets the same bucket, and you can find it again later",
            },
          ],
        },
        {
          slug: "collide",
          title: "Two keys in one bucket",
          summary: "Keep both keys when they get the same bucket",
          blocks: [
            {
              kind: "read",
              title: "A collision: two keys get the same bucket",
              body: "Two different keys can get the same bucket number. `cat` and `act` have the same letters, so their char codes add up to the same number: 99 + 97 + 116 = 312. And `312 % 5` is 2. This is called a collision. It's normal: with 5 buckets, the sixth key always has to share.\n\nThat's why every bucket is an array. The second key is added to the array, next to the first one, so no key gets lost. Programmers call this chaining.\n\nIn the drawing, the lockers are the buckets and the bags are the keys. `act` gets locker 2, but `cat` is already in there. So the locker gets a shelf, and it holds both bags. The shelf is the second slot of the array.",
              figure: "collide",
            },
            {
              kind: "write",
              title: "Store three keys without losing one",
              prompt:
                "Put every key from `keys` in its own bucket of `table`. Some of them get the same bucket, like cat and a, and then both have to stay in it",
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
                "You do the same thing for every key, so write it once, inside a loop",
                "If you fill a bucket with =, the key that's already in it is gone. Add the new key to the array instead",
                "Loop over keys, and push each key to the array at its bucket number",
              ],
            },
            {
              kind: "write",
              title: "Count the buckets with a collision",
              prompt:
                "`table` is a hash table with keys already in it. Count in `crowded` how many of its buckets hold more than one key",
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
                "table is an array of arrays, and every inner array is one bucket. How can you tell that a bucket holds more than one key?",
                "Go through the buckets one by one, and look at the length of each array",
                "Loop over table. When the length of the bucket is more than 1, make crowded 1 higher",
              ],
            },
            {
              kind: "quiz",
              title: "The same number a second time",
              question:
                "web is in bucket 3. Now you add bew, and its hash is 3 too. What's in bucket 3 after that?",
              options: [
                "Only bew, because it replaces web",
                "Only web, because bew goes to another bucket",
                "Both web and bew",
              ],
              answer: 2,
              why: "A bucket is an array, so there's room for both, and bew is added after web. If bew went to another bucket, you couldn't find it later, because its hash would still send you to bucket 3",
            },
          ],
        },
        {
          slug: "lookup",
          title: "Look up a key",
          summary: "Find a key by opening one bucket",
          blocks: [
            {
              kind: "read",
              title: "Only one bucket has to be opened",
              body: "To find a key, you do the same calculation as when you stored it. The hash gives the bucket number. If the key is in the table, it has to be in that bucket, so you never look in the others.\n\nIn the code, `bucket(key, 5)` gives the number, and `table[...]` takes that bucket out of the table. `list` is then a small array with the keys in it. `includes` checks if your key is one of them, and that gives `true` or `false`.\n\nIn the drawing, Ana asks for `act`. The clerk opens locker 2 and reads the labels of the two bags. For `zoe` the number is 4, and only `dog` is in there, so `zoe` isn't in the table.",
              figure: "look-up",
              code: {
                lang: "js",
                src: "function has(key) {\n  const list = table[bucket(key, 5)]\n  return list.includes(key)\n}",
              },
            },
            {
              kind: "write",
              title: "Check if a key is in the table",
              prompt:
                "This table has 3 buckets. Write the inside of `has`: return `true` when `key` is in its own bucket, and `false` when it isn't. Open only that one bucket",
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
                  when: "zoe was put in the wrong bucket, so has doesn't find it there",
                  before:
                    BUCKET +
                    '\nconst table = [["cat", "zoe"], ["a"], ["dog", "key"]]\n\nfunction has(key) {',
                  expected: "true\nfalse",
                },
              ],
              hints: [
                "bucket tells you which bucket to open, but it has to know how many buckets the table has",
                "In the reading step, the table had 5 buckets. What has to change when there are 3?",
                "Take the array at bucket(key, 3), and return whether it includes the key",
              ],
            },
            {
              kind: "write",
              title: "Store every key only once",
              prompt:
                "Write the inside of `add`: put `key` in its bucket. When the key is already in there, nothing should change",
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
                "Before you store a key, you have to know if it's already in its bucket",
                "Take the array of that bucket first and give it a name. Then you can check it and add to it",
                "If the array includes the key, use return to stop the function. After that, push the key to the array",
              ],
            },
            {
              kind: "essay",
              title: "Explain it to a teammate",
              question:
                "Your app keeps a million usernames in a plain list, and checking if a name is taken is slow. Explain to a teammate why the list is slow, and how a hash table finds one name so much faster.",
              points: [
                "A plain list is checked name by name, so it can take up to a million checks",
                "Hashing the name tells you which bucket it belongs in, so you go straight to that bucket",
                "Only the few names in that one bucket get checked, not the whole table",
              ],
              sample:
                "With a plain list, we compare the names one by one. If the name is at the end or isn't there at all, that's a million checks. A hash table works out a bucket number from the name first. If the name is in the table, it has to be in that bucket. So we open that one bucket and compare the few names in it, and we never look at the rest.",
            },
          ],
        },
        {
          slug: "pairs",
          title: "Store a value with every key",
          summary: "Write your own set and get",
          blocks: [
            {
              kind: "read",
              title: "A pair keeps the key and its value together",
              body: "Your table can tell if a key is there. A real `Map` also stores a value with every key, like the price of tea. So a bucket needs to hold both.\n\nYou do that with a pair: a small array with two slots. The key comes first, and its value second. A bucket is then an array of these pairs. The key has to stay in there, because two keys can share a bucket, and you need to know which value belongs to which key.\n\nIn the code, `pair[0]` reads the first slot, which is the key tea. `pair[1]` reads the second slot, which is the value 2. The last line puts 3 in the second slot, so the price changes and the key stays the same.",
              code: {
                lang: "js",
                src: 'const pair = ["tea", 2]\npair[0] // the key\npair[1] // its value\npair[1] = 3 // swaps the value',
              },
            },
            {
              kind: "write",
              title: "Write set",
              prompt:
                "Write the inside of `set`: store `key` and `value` together, as one pair, in the bucket of the key. In this exercise, every key is set only once",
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
                "It works like storing a key without a value. Only what you put in the bucket is different",
                "A pair is an array with two slots. How do you write an array with key and value in it?",
                "Push the array [key, value] to the bucket at table[bucket(key, 5)]",
              ],
            },
            {
              kind: "write",
              title: "Write get",
              prompt:
                "Write the inside of `get`: open only the bucket of `key`, and return the value that belongs to it. When the key isn't in there, `get` gives undefined. A function does that by itself when it ends without a `return`",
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
                  when: "a was put in the wrong bucket, so get doesn't find it there",
                  before:
                    'function bucket(key, size) {\n  let sum = 0\n  for (const ch of key) sum += ch.charCodeAt(0)\n  return sum % size\n}\n\nconst table = [[["a", 1]], [], [["cat", 3]], [], []]\n\nfunction get(key) {',
                  after: '}\n\nconsole.log(get("a"))',
                  expected: "undefined",
                },
              ],
              hints: [
                "cat and a are in the same bucket, so after opening it you still have to find the right pair",
                "Go through the pairs in the bucket one by one. How can you tell that a pair belongs to your key?",
                "Loop over table[bucket(key, 5)]. If pair[0] is the same as key, return pair[1]",
              ],
            },
            {
              kind: "quiz",
              title: "A table that stores only the values",
              question:
                "To save space, a friend stores only the values. The bucket with cat and a now holds [3, 1] instead of two pairs. What goes wrong?",
              options: [
                "You can't tell which value belongs to which key",
                "Looking something up takes much longer",
                "Nothing, the hash still finds the right value",
              ],
              answer: 0,
              why: "The hash only tells you which bucket to open. cat and a share that bucket, so after opening it you see 3 and 1, and nothing says which one is for cat. To find out, you compare the keys, and those are gone",
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "Build your own Map",
          summary: "Replace a value, count the keys and explain a bad hash",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Your table can't do everything a Map does",
              body: "Your team wants to show new teammates how `Map` works on the inside, with a small version that they can read. The table you have now stores pairs in buckets, but it isn't finished. When you set the same key twice, it ends up in the table twice. And there's no way to ask how many keys are in it.\n\nIn this checkpoint you fix both, so your table behaves like a real `Map`. At the end, you explain what happens when someone replaces the hash function with a very bad one.",
            },
            {
              kind: "write",
              title: "Set the same key again",
              prompt:
                "When you set a key that's already in a real `Map`, its value gets replaced. Here, `set` always adds a new pair. Write the missing part, which runs before the last line of `set`: when `key` already has a pair in `list`, change the value in that pair and don't add another one",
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
                "Before a pair is added, find out if the key already has one in this bucket",
                "When you find the pair, change its second slot. How do you make sure that the last line doesn't add another pair after that?",
                "Loop over list. If pair[0] is the same as key, put value in pair[1] and return",
              ],
            },
            {
              kind: "write",
              title: "Count the keys in the table",
              prompt:
                "A real `Map` can tell how many keys it holds. Write the inside of `size`: return how many keys there are in the whole table. Every pair is one key, and an empty table gives 0",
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
                "table.length is the number of buckets, and a bucket can hold no pairs, one pair or more",
                "The length of a bucket is the number of pairs in it. You need that from every bucket",
                "Start a sum at 0, loop over table, add the length of each bucket, and return the sum",
              ],
            },
            {
              kind: "essay",
              title: "A hash function that always gives 0",
              question:
                "Someone changes `bucket` so it always returns 0. All the tests still pass, but with a million keys the app is as slow as with a plain list. Why are the answers still right, and why is it slow?",
              points: [
                "Every key and value still ends up in the table and get compares the keys, so it finds the right pair",
                "All the keys are in one bucket, so get has to check them one by one like in a plain list",
              ],
              sample:
                "The answers are right because get compares the key of every pair in the bucket, so it never returns the value of another key. It's slow because all million pairs are now in bucket 0, so get has to check them one by one. A good hash function spreads the keys over all the buckets, so each bucket holds only a few.",
            },
          ],
        },
      ],
    },
  ],
})
