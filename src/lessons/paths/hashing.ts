import { definePath } from "../types"

const START = "function bucket(key, size) {\n  let sum = 0\n"

export const hashing = definePath({
  slug: "hashing",
  title: "How hashing works",
  summary:
    "Learn what a hash is and what it's used for, then build a small one yourself",
  levels: [
    {
      id: "basic",
      goal: "use a hash to check if a file was changed, and explain why sites save a hash of your password",
      lessons: [
        {
          slug: "what",
          title: "What a hash is",
          summary: "See how any text turns into a code of 64 characters",
          blocks: [
            {
              kind: "read",
              title: "A hash is a short code made from a text",
              body: "A hash function is a small program. You give it a text or a file, and it works out a row of letters and numbers from it. That row is called the hash. There are many hash functions. This lesson uses SHA-256, a very common one, and its hashes always have 64 characters.\n\nSo it doesn't matter how long the text is. `hi` has 2 characters, and its hash has 64. A book with 500,000 characters gets a hash of 64 characters too.\n\nIn the drawing, each text leaves a fingerprint on a card. The fingerprint stands for the hash. Every text gets its own, and all the cards are the same size, because every hash has the same length.",
              figure: "fingerprint",
            },
            {
              kind: "hash-lab",
              title: "Type a text and see its hash",
              goal: "any",
            },
            {
              kind: "quiz",
              title: "The hash of a photo and of a film",
              question:
                "You hash a small photo and a film of two hours, both with SHA-256. Which hash is longer?",
              options: [
                "They're the same length",
                "The hash of the film",
                "The hash of the photo",
              ],
              answer: 0,
              why: "SHA-256 always gives 64 characters, whether the file is small or huge. The film is much bigger than the photo, but its hash isn't a smaller copy of it. It's a code worked out from it, with a fixed length",
            },
          ],
        },
        {
          slug: "same",
          title: "The same text always gives the same hash",
          summary: "See how a computer checks if two files are the same",
          blocks: [
            {
              kind: "read",
              title: "Compare two files by their hashes",
              body: "There's nothing random in a hash function. The hash of `cat` starts with `77af778b`, today and next year, on your phone and on any other computer.\n\nThat makes a hash useful for comparing. You want to know if two big files are the same. Hash both, and compare the two short hashes. For example, the maker of an app can show the hash of the app on their site. You hash the file you downloaded, and when the two hashes are equal, you have the same file.\n\nIn the drawing, the text `cat` is the recipe, its letters are the ingredients and the oven is the hash function. The pattern on the cake is the hash. The same recipe gives the same pattern every time.",
              figure: "same",
            },
            {
              kind: "hash-lab",
              title: "Type the same text and compare the hashes",
              goal: "repeat",
              word: "cat",
            },
            {
              kind: "quiz",
              title: "Two files with one hash",
              question:
                "Two files on your laptop have different names, but the same SHA-256 hash. What does that tell you?",
              options: [
                "The hash function made a mistake",
                "One file is a zip of the other",
                "The content of both files is the same",
              ],
              answer: 2,
              why: "The hash is worked out from the content, so two equal files get equal hashes, whatever they're called. Could two different files get the same SHA-256 hash by accident? The chance is so small that it doesn't happen in practice. A zip has other content, so it gets another hash",
            },
          ],
        },
        {
          slug: "change",
          title: "One letter changes the whole hash",
          summary: "See why a hash doesn't tell how much was changed",
          blocks: [
            {
              kind: "read",
              title: "Similar texts get very different hashes",
              body: "`hello` and `hellp` differ by one letter. You might expect that their hashes are almost the same too, but they aren't. The first starts with `2cf24dba` and the second with `fdd7585e`, and 63 of the 64 characters are different. SHA-256 is made so that every part of the text has an influence on the whole hash.\n\nSo comparing two hashes answers only one question: are the texts the same or not? When the hashes are different, you can't see if one letter was changed or the whole text.\n\nIn the drawing, the two notes are the texts, and the fingerprint under each note is its hash. When one letter changes, the note gets a completely different fingerprint.",
              figure: "change",
            },
            {
              kind: "hash-lab",
              title: "Change one letter and watch the hash",
              goal: "change",
              word: "hello",
            },
            {
              kind: "quiz",
              title: "One extra comma in a contract",
              question:
                "You save the hash of a contract of 20 pages. Then somebody adds one comma to the contract, and you hash it again. What does the new hash look like?",
              options: [
                "Like the old one, with one character changed",
                "Almost every character is different",
                "Exactly the same, a comma is too small to matter",
              ],
              answer: 1,
              why: "A comma is a character like any other, so the text isn't the same anymore. And even the smallest change has an influence on the whole hash. That's why the new hash doesn't look like the old one at all, even though 20 pages stayed the same",
            },
          ],
        },
        {
          slug: "one-way",
          title: "A hash can't be turned back into text",
          summary: "See why sites save a hash of your password",
          blocks: [
            {
              kind: "read",
              title: "Why sites save the hash of a password",
              body: "Making a hash from a text is easy, but nobody knows a way to work out the text from the hash. In the drawing, the fruit is the text and the smoothie is the hash. No blender turns a smoothie back into fruit.\n\nThat's why a site should save the hash of your password, and not the password. When you log in, it hashes what you typed and checks that it matches the saved hash.\n\nA thief who steals the hashes can still guess: hash many passwords and see if one matches. So for passwords, sites use a special hash function that's slow, so every guess takes longer. They also mix something random into each password, called a salt. Then the thief has to guess again for every person.",
              figure: "one-way",
            },
            {
              kind: "essay",
              title: "Passwords saved as plain text",
              question:
                "A friend's shop site saves every customer's password as plain text. What should they save instead, why is that safer if the database gets stolen, and how can people still log in?",
              points: [
                "Save the hash of the password instead of the password itself",
                "A stolen hash can't be turned back into the password, so the thief doesn't get the passwords",
                "At login the site hashes what the person types and checks that it matches the saved hash",
              ],
              sample:
                "Save a hash of each password, made with a slow hash function for passwords, and never the password itself. If someone steals the database, they only get hashes, and a hash can't be turned back into the password. When a customer logs in, the site hashes what they typed and compares it with the saved hash. If the two match, it's the right password.",
            },
            {
              kind: "quiz",
              title: "What a thief can do with a hash",
              question:
                "A thief finds the hash 2cf24dba… in a stolen database. Can they find out which text it was made from?",
              options: [
                "Yes, a hash is the text in another notation",
                "Yes, if they also steal the secret key",
                "Only by guessing texts and hashing each guess",
              ],
              answer: 2,
              why: "A hash doesn't contain the text, and there's no key that opens it. The thief can only hash guesses until one matches. This one is the hash of `hello`, so a list of common words finds it quickly. A long password and a slow hash function make guessing take far too long",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The bank's app",
          summary: "Find out if a downloaded app is the real one",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Is the app you downloaded the real one?",
              body: "A bank offers its app on three download sites, because one site is too slow for all its customers. The bank doesn't run those sites itself, so somebody there could put a changed app online. That's why the bank shows the hash of the real app on its own page.\n\nYou downloaded the app from one of the sites, and you want to know if it's safe to install. In this checkpoint you see what happens to the hash when the app changes, and you help a friend whose download doesn't match. In the first exercise, the text `bank-app` stands for the app.\n\nAt the end, you look at how the bank's forum keeps passwords.",
            },
            {
              kind: "hash-lab",
              title: "Change one character of the app",
              goal: "change",
              word: "bank-app",
            },
            {
              kind: "quiz",
              title: "A download site you don't trust",
              question:
                "The download site looks suspicious. But the SHA-256 hash of the file you got is the same as the one on the bank's own page. What do you know about your file?",
              options: [
                "Nothing, because the site is suspicious",
                "It's the file the bank made, and nobody changed it",
                "It's as big as the bank's file, and that's all",
              ],
              answer: 1,
              why: "The same hash means the same content, so it doesn't matter which site you got the file from. A changed app would have a different hash. And the hash says nothing about the size, because it always has 64 characters",
            },
            {
              kind: "essay",
              title: "A hash that doesn't match",
              question:
                "A friend downloaded the app too, but the hash of their file doesn't match the bank's. They say: \"Let's see how different the two hashes are. Then we know how much was changed, and if it's still safe.\" Why doesn't that work, and what should they do with the file?",
              points: [
                "Any change, even one character, gives a completely different hash, so the hashes don't tell how much was changed",
                "A hash that doesn't match means it isn't the bank's file, so they shouldn't install it",
              ],
              sample:
                "Changing one character already gives a completely different hash. So the two hashes don't show if the change was small or big. They only show that this isn't the file the bank made. My friend shouldn't install it. They should delete it, download the app from another site and check the hash again.",
            },
            {
              kind: "essay",
              title: "The forum that mails your old password",
              question:
                "The bank also has a forum. You click Forgot password, and the forum mails you the password you picked last year. What does that tell you about how the forum saves passwords, and why is it bad news if someone steals its database?",
              points: [
                "The forum can read the password, so it keeps the password itself and not only a hash, because a hash can't be turned back",
                "A thief who steals the database gets everyone's passwords and can use them right away",
              ],
              sample:
                "If the forum can mail me my old password, it still has that password. With only a hash that wouldn't work, because nobody can turn a hash back into a password. So the forum saves the passwords themselves. Someone who steals the database can read them all and log in as anyone, here and on other sites where people use the same password.",
            },
          ],
        },
      ],
    },
    {
      id: "intermediate",
      goal: "build a small hash function and explain why it's too weak for passwords",
      needs: "Loops and functions in JavaScript",
      lessons: [
        {
          slug: "letters",
          title: "Every letter has a number",
          summary: "Get the number of a letter, so you can calculate with text",
          blocks: [
            {
              kind: "read",
              title: "charCodeAt gives the number of a letter",
              body: "A hash function calculates with text, so it needs numbers. Luckily, a computer already stores every letter as a number, and in JavaScript that's called its char code. `a` is 97, `b` is 98, `c` is 99, and so on. A letter has the same number on every computer.\n\nYou get that number with `charCodeAt`. The number between the brackets says which letter of the text you want. JavaScript counts places from 0, so `charCodeAt(0)` takes the first letter.\n\nIn the drawing, every seat in the cinema has a number, from 97 for `a` to 122 for `z`. A letter always sits in the seat with its own char code.",
              figure: "letters",
              code: {
                lang: "js",
                src: '"a".charCodeAt(0) // 97\n"b".charCodeAt(0) // 98',
              },
            },
            {
              kind: "quiz",
              title: "The char code of d",
              question: "The char code of a is 97. What is the char code of d?",
              options: ["100", "98", "4"],
              answer: 0,
              why: "The numbers follow the alphabet, one higher for every letter: a is 97, b is 98, c is 99 and d is 100. d is the fourth letter, but its code isn't 4, because the count for small letters starts at 97",
            },
            {
              kind: "write",
              title: "Add up the numbers of two letters",
              prompt:
                "`a` and `b` each hold one letter. Add up the char codes of the two letters, and print the result as one number",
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
                "a + b joins the two texts, so that gives hi. You want to add their numbers instead",
                "The reading step shows how to get the number of one letter. Do that for both letters, then add the two numbers",
                "Inside console.log, take the charCodeAt(0) of a and add the charCodeAt(0) of b to it",
              ],
            },
          ],
        },
        {
          slug: "build",
          title: "Build a small hash function",
          summary: "Turn a word into the number of a box",
          blocks: [
            {
              kind: "read",
              title: "A hash can pick a bucket for your data",
              body: "A hash table keeps data in numbered boxes, called buckets. You look something up by its name, called the key. A small hash function turns the key into a bucket number, so you know which box to open.\n\nYours will add up the char codes first: `cat` is 99 + 97 + 116 = 312. There's no box 312, so it divides by the number of buckets and keeps the remainder. Code writes that as `%`. With 5 buckets, `312 % 5` is 2, because 62 × 5 = 310 and 2 is left over.\n\nIn the drawing, an envelope hops 312 times. After box 4 it starts again at 0, and it stops at box 2. This hash is only for finding things, never for secrets.",
              figure: "buckets",
            },
            {
              kind: "write",
              title: "Add up the letters of the key",
              prompt:
                "`bucket` gets a word in `key`. The loop goes through that word one letter at a time, and `ch` is the letter of this round. Write the line inside the loop that adds the char code of `ch` to `sum`. You use `size` in the next exercise",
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
                "sum starts at 0. In every round it has to grow by the number of the letter in ch",
                "You got the number of a letter in the last lesson. The new sum is the old sum plus that number",
                "Set sum to sum plus ch.charCodeAt(0)",
              ],
            },
            {
              kind: "write",
              title: "Turn the sum into a bucket number",
              prompt:
                "Finish `bucket`: return the number of the bucket for this key. There are `size` buckets, and the first one is number 0, so the last one is `size` minus 1. The loop is the one you just wrote on a single line: `sum += ch.charCodeAt(0)` adds the char code to what's already in `sum`",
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
                "Think of the envelope in the drawing: after the last box it starts again at box 0. How do you calculate where it stops?",
                "Divide sum by size and look at the remainder. It's never as big as size, so it's always the number of a box",
                "Return the remainder of sum divided by size. The reading step shows the sign for a remainder",
              ],
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "The parcel lockers",
          summary: "Fix a hash that gives act and cat the same locker",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Two parcels, one locker",
              body: "At a pick-up point, every parcel goes into a numbered locker. Nobody writes down which one, because a small hash function works out the locker number from the name on the parcel. When the customer comes, the same name gives the same number.\n\nLast week, act and cat both ordered something, and both parcels had to go into the same locker. The owner asks you to fix that. First you write the hash function they use now. Then you make a better one, that gives act and cat different lockers. At the end, you answer the owner's questions about what the new hash can and can't do.",
            },
            {
              kind: "write",
              title: "Work out the locker number",
              prompt:
                "Write the inside of `locker`. Add up the char codes of the letters in `name`, and turn that sum into a locker number. There are `count` lockers, numbered from 0 up to `count` minus 1",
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
                "There are two parts: make one number out of the whole name, then turn it into a number that a locker has",
                "Go through the letters with a loop and let a sum grow. What's left over when you divide that sum by the number of lockers?",
                "Start a sum at 0, add ch.charCodeAt(0) for every letter ch, and return the remainder of the sum divided by count",
              ],
            },
            {
              kind: "write",
              title: "Give act and cat different lockers",
              prompt:
                "act and cat have the same letters, so they get the same sum. Make the place of a letter count too: the first letter counts once, the second letter twice, the third three times, and so on. `place` starts at 1, for the first letter. Write the inside of the loop",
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
                "In every round, two variables have to change: sum and place",
                "What a letter adds to sum is its number multiplied by its place. And place has to be right for the next letter too",
                "Add ch.charCodeAt(0) times place to sum. After that, make place 1 higher",
              ],
            },
            {
              kind: "quiz",
              title: "More parcels than lockers",
              question:
                "The new hash gives act and cat different lockers. Today there are 20 parcels for 8 lockers. Can two parcels still get the same locker?",
              options: [
                "No, because every name is different",
                "Only if two customers have the same name",
                "Yes, with these numbers it always happens",
              ],
              answer: 2,
              why: "There are only 8 different locker numbers. After 8 parcels in 8 lockers, the other 12 have to share, even if all the names are different. A better hash spreads the parcels more evenly, but it doesn't add lockers",
            },
            {
              kind: "essay",
              title: "Use this hash for passwords?",
              question:
                "The owner likes the new hash and wants to use it for the passwords on the website too. The site would save the locker number, from 0 to 7, instead of the password. Why is that a bad idea, even though a hash can't be turned back?",
              points: [
                "There are only a few possible results, so many different passwords give the same number and a wrong password can get in",
              ],
              sample:
                "With 8 lockers there are only 8 possible numbers. So about one in eight wrong passwords gives the same number as the right one, and gets in. For finding a locker that's fine, because two names may share one. For a password you need a hash so long that two different passwords never match in practice.",
            },
          ],
        },
      ],
    },
  ],
})
