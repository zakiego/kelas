import { definePath } from "../types"

const START = "function bucket(key, size) {\n  let sum = 0\n"

export const hashing = definePath({
  slug: "hashing",
  title: "How hashing works",
  summary: "From what a hash is to building your own",
  levels: [
    {
      id: "basic",
      goal: "say what a hash proves, and what it never tells you",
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
              body: "A hash is a fingerprint for text. Everyone's fingerprint fits the same small card, and every hash here is 64 characters, whether you hash `hi` or a whole book. There are more kinds of hash. This one is called SHA-256, and it's everywhere.",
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
              why: "A SHA-256 hash is always 64 characters, whatever goes in",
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
                "The hash is broken",
                "One of them was zipped",
                "They're the same file",
              ],
              answer: 2,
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
            {
              kind: "hash-lab",
              title: "Try it",
              goal: "change",
              word: "hello",
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question:
                "hello and hellp differ by one letter. Their hashes are…",
              options: ["One character apart", "Totally different", "The same"],
              answer: 1,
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
              body: "A hash is a blender. Fruit into a smoothie is easy, a smoothie back into fruit is impossible. That's why sites store your password's hash, not the password. When you log in, the site hashes what you typed and checks that the two match. For passwords they use a special slow hash with something random mixed in, so guessing takes much longer.",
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
                "Save a hash of each password, made with a slow hash for passwords, and never the password itself. If someone steals the database they only get hashes, and a hash can't be turned back into the password. When a customer logs in, the site hashes what they typed and compares it with the saved hash. If they match, it's the right password.",
            },
            {
              kind: "quiz",
              title: "Going back",
              question:
                "Someone steals the hash 2cf24dba… Can they read the text?",
              options: [
                "Yes, it's just encoded",
                "Yes, with a secret key",
                "Not directly, only by guessing",
              ],
              answer: 2,
              why: "They can only hash guesses until one matches. A long password and a slow hash make that take far too long",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The bank's app",
          summary: "Is this download the real one?",
          minutes: 8,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Three places to download",
              body: "A bank offers its app on three download sites, because one is too slow. On its own page it shows the hash of the real app. You download the app from one of the three. Did somebody change it on the way to you?",
            },
            {
              kind: "hash-lab",
              title: "Change the app a little",
              goal: "change",
              word: "bank-app",
            },
            {
              kind: "quiz",
              title: "A site you don't know",
              question:
                "The download site looks shady, but the hash of your file is the same as the one on the bank's page. What do you know now?",
              options: [
                "Nothing, because the site is shady",
                "It's the bank's own file, nobody changed it",
                "It's as big as the bank's file, no more than that",
              ],
              answer: 1,
              why: "It doesn't matter who carried the file. The same hash means the same file",
            },
            {
              kind: "essay",
              title: "Only a little different",
              question:
                "The hash of a friend's download doesn't match. They say: let's see how different the two hashes are, then we know how much was changed and if it's still safe. Why doesn't that work, and what should they do with the file?",
              points: [
                "Any change, even one character, gives a completely different hash, so the hashes don't tell how much was changed",
                "A hash that doesn't match means it isn't the bank's file, so they shouldn't install it",
              ],
              sample:
                "Changing one character already gives a completely different hash, so two hashes never show if the change was small or big. All it says is that this isn't the file the bank made. They should delete it and download it again somewhere else.",
            },
            {
              kind: "essay",
              title: "The helpful forum",
              question:
                "The bank also has a forum. You click Forgot password, and it mails you the password you picked last year. What does that tell you about how the forum keeps passwords, and why is it bad news if someone steals its database?",
              points: [
                "The forum can read the password, so it keeps the password itself and not only a hash, because a hash can't be turned back",
                "A thief who steals the database gets everyone's passwords and can use them right away",
              ],
              sample:
                "If they can mail me my old password, they still have it, because nobody can turn a hash back into a password. So the forum saves the passwords themselves. Someone who steals the database can read them all and log in as anyone, here and on other sites where people use the same one.",
            },
          ],
        },
      ],
    },
    {
      id: "intermediate",
      goal: "build a small hash and say why it is weak",
      needs: "Loops and functions in JavaScript",
      lessons: [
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
              body: "A hash table keeps data in numbered boxes called buckets, like the slots in a mailroom. The name on each letter picks its slot: add up its letters, then divide by the number of boxes and keep what's left, which code writes as `%`. A hash this small is for finding things, never for secrets.",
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
                  after:
                    '  }\n  return sum\n}\n\nconsole.log(bucket("dog", 5))',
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
        {
          slug: "checkpoint-intermediate",
          title: "The parcel lockers",
          summary: "Fix a hash that mixes up act and cat",
          minutes: 9,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "A wall of lockers",
              body: "A pick-up point puts each parcel in a numbered locker. The name on the parcel picks the locker, so nobody has to write anything down. It worked until act and cat both ordered something, and the two parcels fought over one locker.",
            },
            {
              kind: "write",
              title: "Pick a locker",
              prompt:
                "Write the inside of `locker`. Add up the numbers of the letters, then give back a locker from 0 up to one less than `count`",
              lang: "js",
              before: "function locker(name, count) {",
              after: '}\n\nconsole.log(locker("budi", 8))',
              solution:
                "  let sum = 0\n  for (const ch of name) {\n    sum = sum + ch.charCodeAt(0)\n  }\n  return sum % count",
              expected: "4",
              cases: [
                {
                  when: "the name is siti",
                  after: '}\n\nconsole.log(locker("siti", 8))',
                  expected: "1",
                },
                {
                  when: "there are 100 lockers",
                  after: '}\n\nconsole.log(locker("budi", 100))',
                  expected: "20",
                },
              ],
              hints: [
                "It's two moves: one number for the whole name, then make it fit the wall",
                "Go through the letters and let a sum grow. What's left when you divide by the number of lockers?",
                "Start a sum at 0, add ch.charCodeAt(0) for each letter, and return the sum % count",
              ],
            },
            {
              kind: "write",
              title: "Make the order count",
              prompt:
                "act and cat have the same letters, so they get the same sum. Make the place count too: the first letter once, the second letter twice, the third three times. Write the inside of the loop",
              lang: "js",
              before:
                "function locker(name, count) {\n  let sum = 0\n  let place = 1\n  for (const ch of name) {",
              after:
                '  }\n  return sum % count\n}\n\nconsole.log(locker("cat", 8))\nconsole.log(locker("act", 8))',
              solution:
                "    sum = sum + ch.charCodeAt(0) * place\n    place = place + 1",
              expected: "1\n3",
              cases: [
                {
                  when: "the names are ab and ba",
                  after:
                    '  }\n  return sum % count\n}\n\nconsole.log(locker("ab", 8))\nconsole.log(locker("ba", 8))',
                  expected: "5\n4",
                },
                {
                  when: "a letter comes back, like in anna",
                  after:
                    '  }\n  return sum % count\n}\n\nconsole.log(locker("anna", 8))',
                  expected: "3",
                },
              ],
              hints: [
                "Two things change with every letter, not one",
                "A letter counts its number times its place. And place has to be right for the next letter too",
                "Add ch.charCodeAt(0) * place to sum, then make place 1 bigger",
              ],
            },
            {
              kind: "quiz",
              title: "Does it ever stop",
              question:
                "The new hash tells act and cat apart. There are 8 lockers and 20 parcels. Can two parcels still want the same locker?",
              options: [
                "No, every name is different",
                "Only if two people have the same name",
                "Yes, it has to happen",
              ],
              answer: 2,
              why: "8 lockers can't hold 20 parcels one by one. A better hash spreads them out, it can't make room",
            },
            {
              kind: "essay",
              title: "Good enough for a password",
              question:
                "The owner is proud of the new hash and wants to use it for the passwords on the website: save the locker number instead of the password. Why is that a bad idea, even though a hash can't be turned back?",
              points: [
                "There are only a few possible results, so many different passwords give the same number and a wrong password can get in",
              ],
              sample:
                "With 8 lockers there are only 8 possible numbers, so about one in eight wrong passwords gives the same number and gets in. It's fine for finding a locker, because there it doesn't matter when two names share one. For a password you need a hash so long that two different passwords never match.",
            },
          ],
        },
      ],
    },
  ],
})
