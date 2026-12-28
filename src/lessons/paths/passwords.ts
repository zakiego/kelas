import { definePath } from "../types"

// The facts here come from NIST SP 800-63B-4 and the OWASP cheat sheets on password
// storage, forgotten passwords and authentication. Check those before changing one.

// Not a hash at all, and it says so. It shows what goes in, and that's the lesson.
const HASH =
  '// Stands in for a real password hash,\n// so you can see what goes in\nfunction slowHash(text) {\n  return "hash of " + text\n}\n'

export const passwords = definePath({
  slug: "passwords",
  title: "Passwords",
  summary:
    "Store passwords safely, and limit the damage when a database gets stolen",
  levels: [
    {
      id: "basic",
      goal: "build a password login that keeps passwords safe when the database gets stolen",
      needs: "JavaScript Basic, and what a hash is",
      lessons: [
        {
          slug: "plain-hash",
          title: "A plain hash isn't enough",
          summary: "See what a thief learns from a list of plain hashes",
          blocks: [
            {
              kind: "read",
              title: "The same password gives the same hash",
              body: "A website shouldn't store your password. It stores a hash of it, which can't be turned back into the password. When you log in, the site hashes what you type and compares the two hashes.\n\nA plain hash is made from the password and nothing else, so the same password always gives the same hash. That helps a thief who steals the list. They can see who has the same password. They can also hash popular passwords ahead of time and look for those hashes in the list. When one matches, they know the password.\n\nIn the drawing, each fingerprint is a hash. The three cards at the bottom are popular passwords that the thief hashed earlier.",
              figure: "same-print",
            },
            {
              kind: "write",
              title: "Find everyone with the leaked password",
              prompt:
                "Ana's password has leaked, and its hash is in `leaked`. Print the name of everyone who has to pick a new password now, each on its own line",
              lang: "js",
              before:
                'const users = [\n  { name: "Ana", hash: "8f398886" },\n  { name: "Budi", hash: "65e84be3" },\n  { name: "Siti", hash: "8f398886" },\n]\nconst leaked = "8f398886"\n',
              solution:
                "for (const user of users) {\n  if (user.hash === leaked) console.log(user.name)\n}",
              expected: "Ana\nSiti",
              cases: [
                {
                  when: "the password that leaked is the one of Budi and Dewi",
                  before:
                    'const users = [\n  { name: "Budi", hash: "65e84be3" },\n  { name: "Siti", hash: "8f398886" },\n  { name: "Dewi", hash: "65e84be3" },\n]\nconst leaked = "65e84be3"\n',
                  expected: "Budi\nDewi",
                },
              ],
              hints: [
                "The same password always gives the same hash. So whose hash is the same as Ana's?",
                "Go through users one by one, and compare each one's hash with leaked",
                "In a for...of loop over users, print user.name when user.hash === leaked",
              ],
            },
            {
              kind: "quiz",
              title: "Can a site mail you your old password?",
              question:
                "A customer forgot their password. Your boss says: a hash is an encrypted password, so decrypt it and mail it to them. What do you answer?",
              options: [
                "The admin can do that, with the server's key",
                "Nobody can do that, not even the site",
                "Only the customer's own browser can do that",
              ],
              answer: 1,
              why: "Encryption is made to be undone: whoever has the key gets the original text back. A hash has no key, and there's no way back from it. The site can only hash a guess and compare the result. So the customer has to choose a new password",
            },
            {
              kind: "quiz",
              title: "How many hashes the thief has to make",
              question:
                "A thief has 40,000 stolen plain hashes and a list of the 1,000 most popular passwords. They want to try the whole list on everyone. How many hashes do they have to make?",
              options: ["1,000", "40,000", "40 million"],
              answer: 0,
              why: "A plain hash depends only on the password, whoever uses it. So the thief hashes the 1,000 passwords once, and compares those hashes with all 40,000. They don't have to make new hashes for each person, so it isn't 1,000 × 40,000 = 40 million",
            },
          ],
        },
        {
          slug: "salt",
          title: "Give everyone their own salt",
          summary:
            "Make the hashes different, even when two passwords are the same",
          blocks: [
            {
              kind: "read",
              title: "A salt makes every hash different",
              body: "A salt is a random text that the site makes for each person. The site puts it in front of the password and hashes the two together. Ana and Siti both choose `sunflower`, but Ana's salt is `k3v9` and Siti's is `p7qz`. So the site hashes `k3v9sunflower` and `p7qzsunflower`, and gets two different hashes.\n\nThe list of hashes that the thief made ahead of time is useless now, because it was made without these salts.\n\nThe site saves the salt next to the hash, because it needs the same salt again at every login. In the drawing, each salt shaker is the salt of one person. Real salts are much longer than four characters.",
              figure: "salted",
            },
            {
              kind: "write",
              title: "Save a new user with a salt",
              prompt:
                "Someone signs up. Write the inside of `save`: return an object with `name`, `salt` and `hash`. The hash is made from the salt with the password right behind it, and `slowHash` hashes a text. Don't save the password itself",
              lang: "js",
              before: HASH + "\nfunction save(name, password, salt) {",
              after:
                '}\n\nconst card = save("Ana", "sunflower", "k3v9")\nconsole.log(card.name, card.salt)\nconsole.log(card.hash)',
              solution:
                "  return { name: name, salt: salt, hash: slowHash(salt + password) }",
              sim: 'if (["sunflower", "moonlight"].some((p) => Object.values(card).includes(p))) console.log("The password is saved as it is")',
              expected: "Ana k3v9\nhash of k3v9sunflower",
              cases: [
                {
                  when: "Siti signs up with moonlight",
                  after:
                    '}\n\nconst card = save("Siti", "moonlight", "p7qz")\nconsole.log(card.name, card.salt)\nconsole.log(card.hash)',
                  expected: "Siti p7qz\nhash of p7qzmoonlight",
                },
              ],
              hints: [
                "The object has three fields. The function already gets two of the values, and you have to make the third",
                "Join the salt and the password with +, and give the result to slowHash",
                "Return an object with name, salt, and hash: slowHash(salt + password)",
              ],
            },
            {
              kind: "write",
              title: "Check the password at login",
              prompt:
                "Ana comes back and types a password. `user` is what the site saved about her, and `typed` is what she typed. Write the inside of `login`: return `welcome` when the password is right, and `try again` when it isn't",
              lang: "js",
              fold: HASH,
              before:
                HASH +
                '\nconst ana = { name: "Ana", salt: "k3v9", hash: "hash of k3v9sunflower" }\n\nfunction login(user, typed) {',
              after:
                '}\n\nconsole.log(login(ana, "sunflower"))\nconsole.log(login(ana, "sunflowers"))',
              solution:
                '  if (slowHash(user.salt + typed) === user.hash) return "welcome"\n  return "try again"',
              expected: "welcome\ntry again",
              cases: [
                {
                  when: "it's Siti, with another salt",
                  before:
                    HASH +
                    '\nconst siti = { name: "Siti", salt: "p7qz", hash: "hash of p7qzmoonlight" }\n\nfunction login(user, typed) {',
                  after:
                    '}\n\nconsole.log(login(siti, "moonlight"))\nconsole.log(login(siti, "sunflower"))',
                  expected: "welcome\ntry again",
                },
                {
                  when: "Ana types only the end of her password, or nothing",
                  after:
                    '}\n\nconsole.log(login(ana, "flower"))\nconsole.log(login(ana, ""))',
                  expected: "try again\ntry again",
                },
              ],
              hints: [
                "You can't turn the saved hash back into a password. But you can make a new hash in the same way and compare the two",
                "Which two texts went into the saved hash? One is still saved in user, and the other was just typed",
                'If slowHash(user.salt + typed) === user.hash, return "welcome". After that, return "try again"',
              ],
            },
            {
              kind: "quiz",
              title: "Do stolen salts still help?",
              question:
                "Someone copied the whole table of users, with the salts in it. A teammate says: then the salts were useless. Are they right?",
              options: [
                "Yes, a salt only works while it's secret",
                "No, without the password a salt can't be read",
                "No, now every person has to be guessed one by one",
              ],
              answer: 2,
              why: "A salt doesn't have to be secret. A list of hashes made ahead of time still doesn't fit, because it was made without these salts. And each hash the thief makes now contains one person's salt, so one guess can't match two people at once",
            },
            {
              kind: "quiz",
              title: "One salt for the whole site",
              question:
                "A site puts the same long random salt in front of every password. What goes wrong?",
              options: [
                "People with the same password have the same hash again",
                "Nothing, as long as the salt is long and random",
                "Nobody can log in, because the salts get mixed up",
              ],
              answer: 0,
              why: "With one salt for everyone, the same password gives the same hash again. The thief adds that one salt to every password on their list, hashes the list once, and compares it with everybody. That's why each person needs a salt of their own, however long it is",
            },
          ],
        },
        {
          slug: "slow",
          title: "Why password hashes are slow",
          summary:
            "See how long a thief needs with a fast hash and with a slow one",
          blocks: [
            {
              kind: "read",
              title: "A slow hash makes guessing expensive",
              body: "A thief who has the hashes and the salts can still guess. They hash a possible password with the salt, compare the result with the stolen hash, and go on to the next guess. How many they can try depends on how fast the hash is.\n\nSHA-256 is made to be fast. That's good for checking files, but it also lets a thief try millions of passwords a second.\n\nArgon2id is made for passwords. It's slow on purpose, and every try needs a lot of memory too. You only notice a short moment, because the site makes one hash when you log in. The thief has to wait again for every guess.\n\nIn the drawing, each lock is a hash, and each key is one guess.",
              figure: "slow-lock",
            },
            {
              kind: "write",
              title: "Work out how long the guessing takes",
              prompt:
                "A thief wants to try a list of `guesses` on one stolen hash, and their computer tries `perSecond` of them in a second. Write the inside of `days`: return how many days the whole list takes. The two speeds are roughly what one core of a laptop does, first with SHA-256 and then with Argon2id. A real thief has many faster machines",
              lang: "js",
              before: "function days(guesses, perSecond) {",
              after:
                "}\n\nconst list = 864000000000\nconsole.log(days(list, 10000000))\nconsole.log(days(list, 50))",
              solution: "  return guesses / perSecond / 60 / 60 / 24",
              expected: "1\n200000",
              cases: [
                {
                  when: "the thief has 100 of those cores",
                  after:
                    "}\n\nconst list = 864000000000\nconsole.log(days(list, 50 * 100))",
                  expected: "2000",
                },
              ],
              hints: [
                "First find out how many seconds the list takes. Then turn the seconds into days",
                "Guesses divided by perSecond gives the seconds. A minute has 60 seconds, an hour has 60 minutes, and a day has 24 hours",
                "Return guesses / perSecond, divided by 60, by 60 again and by 24",
              ],
            },
            {
              kind: "sort",
              title: "Which data needs a slow hash",
              question:
                "A photo site hashes all of these. For which ones does it need a slow hash like Argon2id?",
              groups: ["Slow hash", "Fast hash"],
              items: [
                {
                  text: "Uploaded photos, to find the ones someone added twice",
                  group: 1,
                  why: "A photo isn't a secret that someone has to guess. The site only wants to know if two files are the same",
                },
                {
                  text: "Passwords for the newsletter page, where a thief finds nothing else to steal",
                  group: 0,
                  why: "Many people use the same password in other places. A thief who finds it here tries it on their mail next",
                },
                {
                  text: "Login tokens of 64 random characters, made by the server",
                  group: 1,
                  why: "Nobody can guess a text that long and random, not even with a very fast computer. So the guessing doesn't need to be made harder",
                },
                {
                  text: "The password of a family album, made up by grandpa",
                  group: 0,
                  why: "A person made it up, so it may be on a list of popular passwords. Every guess has to cost the thief time",
                },
                {
                  text: "A backup of 50 GB, to check that no part got damaged on the way",
                  group: 1,
                  why: "This check looks for damage and protects no secret. With this much data, you also don't want to wait longer than needed",
                },
              ],
              hint: "Ask this about each one: did a person make it up, so that someone could guess it?",
            },
            {
              kind: "read",
              title: "A library does the hashing for you",
              table: {
                caption: "The parts of the saved line",
                head: ["Part", "What it is"],
                rows: [
                  ["`$argon2id$v=19`", "The name of the hash and its version"],
                  ["`m=19456`", "How much memory it uses, in KiB"],
                  ["`t=2`", "How many times it goes over that memory"],
                  [
                    "`p=1`",
                    "How many parts of the work can run at the same time",
                  ],
                  ["`$CseD7M…`", "The salt"],
                  ["`$LjsxOQ…`", "The hash"],
                ],
              },
              body: "On a real site you don't write this code yourself. You use a library for Argon2id. When someone signs up, the library makes a salt, does the slow hashing, and gives you one line of text to save. At login you give it that line and what the person typed, and it tells you if they match.\n\nBelow is the real line for the password `river candle orbit`. The library writes it on one line, and here it's cut into four to fit the screen. The table says what each part is. The settings `m`, `t` and `p` decide how slow the hash is.",
              code: {
                lang: "text",
                src: "$argon2id$v=19\n$m=19456,t=2,p=1\n$CseD7M5Wt4+6ie+FNyPL/Q\n$LjsxOQAE6SxSjofer8ryfo/UdJkcEpwN9z6WvFYmK10",
              },
            },
            {
              kind: "quiz",
              title: "What a thief can read in the saved line",
              question:
                "A teammate looks at that saved line and gets worried: a thief can read the settings and the salt in it. Which part do you have to take out?",
              options: [
                "The settings, because they show which hash you use",
                "The salt, because it belongs in another database",
                "None, because the check needs all of it",
              ],
              answer: 2,
              why: "At login, the site has to make the same hash again, and for that it needs the same salt and the same settings. Neither of them has to be secret. The only secret is the password, and that isn't in the line",
            },
            {
              kind: "essay",
              title: "Should the login use a faster hash?",
              question:
                "A teammate wants to replace Argon2id with SHA-256 and a salt. They say nobody has ever broken SHA-256, and logging in gets faster. What would happen after someone steals the database? And how much does the slow hash cost your users?",
              points: [
                "SHA-256 is just as fast for the thief, so with the stolen hashes they can try huge numbers of guesses and find many passwords",
                "Someone who logs in only hashes one password, so a slow hash costs them a fraction of a second",
              ],
              sample:
                "The thief doesn't have to break SHA-256. With the stolen table they can guess, and a hash that's fast for us is fast for them too: millions of tries a second on one laptop. Because of the salt they have to guess person by person, but each guess is still just as quick. Argon2id makes every guess slow. Someone who logs in only needs one hash, so they wait a fraction of a second and hardly notice. A very popular password will still be found, so I'd refuse those at sign-up.",
            },
          ],
        },
        {
          slug: "strong",
          title: "What makes a password strong",
          summary: "Which sign-up rules help, and which only annoy people",
          blocks: [
            {
              kind: "read",
              title: "Length helps more than symbols",
              body: "Many sites ask for a capital letter, a number and a symbol. Then lots of people do the same thing and type something like `Password1!`. Thieves know this, so they try passwords like that early.\n\nTwo other things do help. A long password is harder to guess, because there are many more possibilities to try. And it shouldn't be on a list of known passwords, because thieves start with those lists.\n\nNIST writes the rules for US government agencies. It asks for at least 15 characters when the password is the only lock on the account. With a second lock, like a code from your phone, 8 is enough. Sites that follow NIST may not demand symbols or capitals at all.",
            },
            {
              kind: "write",
              title: "Check a new password",
              prompt:
                "On this site the password is the only lock. Write the inside of `check`, with the rules from the reading step: return `too short`, `too common` or `ok`. When a password is both short and common, return `too short`. `common.includes(password)` is true when it's on the list",
              lang: "js",
              before:
                'const common = ["password", "passwordpassword", "iloveyouiloveyou"]\n\nfunction check(password) {',
              after:
                '}\n\nconsole.log(check("P@ssw0rd!"))\nconsole.log(check("iloveyouiloveyou"))\nconsole.log(check("river candle orbit"))',
              solution:
                '  if (password.length < 15) return "too short"\n  if (common.includes(password)) return "too common"\n  return "ok"',
              expected: "too short\ntoo common\nok",
              cases: [
                {
                  when: "it's exactly 15 characters, all small letters",
                  after: '}\n\nconsole.log(check("greenteaoncloud"))',
                  expected: "ok",
                },
                {
                  when: "it's one character short, with a capital, a number and a symbol",
                  after: '}\n\nconsole.log(check("Greentea&Rain7"))',
                  expected: "too short",
                },
              ],
              hints: [
                "There are two reasons to refuse a password, and everything else is ok. Capitals and symbols make no difference here",
                "The smallest length is in the reading step. A text gives you its number of characters with .length",
                'If password.length < 15, return "too short". If common.includes(password), return "too common". After that, return "ok"',
              ],
            },
            {
              kind: "quiz",
              title: "Pick the password that's hardest to guess",
              question:
                "A thief guesses with lists of leaked passwords, names, dates, and all the usual swaps like @ for a. Which of these takes them the longest to find?",
              options: [
                "P@ssw0rd!2026",
                "anchor violin meadow tuesday",
                "Ana&Budi12081994",
              ],
              answer: 1,
              why: "The four words were picked at random, so together they make a long password that's very unlikely to be on a list. It's also easy to remember. The other two have capitals, numbers and symbols, but they're a common word with swaps, and names with a date. The thief's lists are made for exactly those",
            },
            {
              kind: "sort",
              title: "Which sign-up rules to keep",
              question:
                "You take over a sign-up page that has all these rules. The password is the only lock. Which rules do you keep?",
              groups: ["Keep it", "Drop it"],
              items: [
                {
                  text: "Everyone has to pick a new password every 90 days",
                  group: 1,
                  why: "Most people only change the last number. A new password is needed when the old one may have leaked, and not because time has passed",
                },
                {
                  text: "The page refuses passwords from known leaks, and says why",
                  group: 0,
                  why: "Thieves try those first. And without the reason, people only put a 1 behind it",
                },
                {
                  text: "Pasting is switched off, so people have to type the password themselves",
                  group: 1,
                  why: "This stops password managers from filling it in, and they make very strong passwords",
                },
                {
                  text: "At most 16 characters, so that it fits in the database",
                  group: 1,
                  why: "A hash has the same length for a short and a long password, so it always fits. Allow at least 64 characters",
                },
                {
                  text: "A button that shows what you typed",
                  group: 0,
                  why: "It's easy to make a typo in a long password. When nobody else is watching, it helps to see what you typed",
                },
                {
                  text: "Spaces are fine, and so are letters like é and ñ",
                  group: 0,
                  why: "People can put a few words from their own language in a row. That makes it long, but still easy to remember",
                },
              ],
              hint: "Ask this about each rule: does it lead people to longer and less common passwords, or to tricks?",
            },
            {
              kind: "quiz",
              title: "The same password on two sites",
              question:
                "Ana's password has 24 random characters. She uses it in your shop, and also on a forum that saved it as plain text. The forum gets hacked. Is her account in your shop still safe?",
              options: [
                "Yes, nobody can guess 24 random characters",
                "No, not until your shop gives her a new salt",
                "No, the thief can log in with her password",
              ],
              answer: 2,
              why: "The forum saved the password as plain text, so the thief can read it and doesn't have to guess. A new salt changes only the hash, and the same password would still work. That's why you need a different password on every site. A password manager remembers them for you",
            },
          ],
        },
        {
          slug: "reset",
          title: "Reset a forgotten password",
          summary: "Make a reset link that's safe to send by mail",
          blocks: [
            {
              kind: "read",
              title: "A reset link works like a password",
              body: "When you forget your password, the site mails you a reset link. The link contains a token, a random text that's different for every link. Whoever opens the link can choose a new password without knowing the old one. So while it works, the link is worth as much as the password itself.\n\nThat's why a good reset link has three properties. The token is long and random, so nobody can guess it. It expires soon, so an old mail is no use to a thief. And it works only once, so nobody can use it again after you.\n\nIn the drawing, the key in the envelope is the reset link, and the mailbox is Ana's email.",
              figure: "spare-key",
            },
            {
              kind: "write",
              title: "Accept a reset link only once",
              prompt:
                "`change` runs when someone sends in a new password with a reset link. Write its inside: return `ask for a new link` when `now` is later than `expires` or the link was used before. Otherwise return `saved`, and make sure the same link doesn't work again",
              lang: "js",
              before: "function change(link, now) {",
              after:
                '}\n\nconst link = { user: "Ana", expires: 900, used: false }\nconsole.log(change(link, 300))\nconsole.log(change(link, 400))',
              solution:
                '  if (link.used || now > link.expires) return "ask for a new link"\n  link.used = true\n  return "saved"',
              expected: "saved\nask for a new link",
              cases: [
                {
                  when: "nobody used it, but it's too late",
                  after:
                    '}\n\nconst link = { user: "Budi", expires: 900, used: false }\nconsole.log(change(link, 1000))',
                  expected: "ask for a new link",
                },
                {
                  when: "the first try is too late, and the link of someone else is fine",
                  after:
                    '}\n\nconsole.log(change({ user: "Budi", expires: 100, used: false }, 200))\nconsole.log(change({ user: "Siti", expires: 900, used: false }, 200))',
                  expected: "ask for a new link\nsaved",
                },
              ],
              hints: [
                "There are two reasons to refuse the link. And when you accept it, something about the link has to change",
                "Both calls in the example use the same link. How can the second call know that the first one already used it?",
                'If link.used || now > link.expires, return "ask for a new link". Then set link.used to true and return "saved"',
              ],
            },
            {
              kind: "quiz",
              title: "What to say about an unknown address",
              question:
                "Someone types an email address that has no account on your site, and presses Forgot password. What should the page say?",
              options: [
                "There's no account with this address",
                "Please check the address and try again",
                "If there's an account, a mail is on its way",
              ],
              answer: 2,
              why: "With the other two answers, any stranger can find out who has an account here, one address at a time. For a clinic or a dating site, that alone is a leak. So show the same sentence for every address, with or without an account",
            },
            {
              kind: "order",
              title: "Reset a forgotten password",
              prompt:
                "Ana forgot her password and asks for a reset link. The random part of that link is called a token. Put the steps in order, from her request to the new password. One of them is a mistake",
              actors: ["The site", "Ana"],
              pieces: [
                { who: 0, text: "Makes a long random token" },
                {
                  who: 0,
                  text: "Saves a hash of the token, with the time it stops working",
                  early: "There's no token to hash yet",
                },
                {
                  who: 0,
                  needs: [0],
                  text: "Mails Ana a link with the token in it",
                  early: "There's no token yet to put in a link",
                },
                {
                  who: 1,
                  needs: [2],
                  text: "Opens the link and types a new password",
                  early: "Ana has no link yet. It only arrives in her mail",
                },
                {
                  who: 0,
                  needs: [1, 3],
                  text: "Hashes the token from the link, and looks for that hash and its time",
                  early:
                    "The site needs two things to compare: the token from Ana's link, and the hash it saved earlier. At least one of them isn't there yet",
                },
                {
                  who: 0,
                  text: "Saves the new password's hash, and makes the link useless",
                  early:
                    "The site hasn't checked the token yet, so anyone could set a new password for Ana",
                },
              ],
              extra: [
                {
                  who: 0,
                  text: "Saves the token itself in the database",
                  why: "Whoever can read the database could ask for a reset of Ana's password, read the token there and use it. With only a hash in the database, they can't",
                },
              ],
              start: [2, 6, 3, 0, 5, 1, 4],
              hint: "Follow the token: who makes it, who has it now, and when does the site need to recognize it?",
              why: "The link works like the password itself, so the site treats the token like one: only its hash is saved. A quick hash is enough, because nobody can guess a long random token. The check comes before the new password, and after that the link doesn't work anymore",
            },
            {
              kind: "quiz",
              title: "When the thief is already logged in",
              question:
                "Last night a thief logged in to Ana's account. This morning she picks a new password with a reset link. What else has to happen?",
              options: [
                "The site has to log out everyone who's in her account",
                "Nothing, the thief's password doesn't work anymore",
                "Ana has to use another email address from now on",
              ],
              answer: 0,
              why: "The site checks the password only at login. The thief is logged in already, so a new password doesn't stop them until the site ends that login. Also tell Ana by mail that her password was changed, in case someone else did the reset",
            },
          ],
        },
        {
          slug: "tries",
          title: "Limit wrong login tries",
          summary:
            "Slow down a thief who guesses, without locking the owner out",
          blocks: [
            {
              kind: "read",
              title: "Count wrong tries and make people wait",
              body: "A thief who doesn't have your database has to guess on your login page. Every guess goes through your server there, so you can count the wrong ones and slow them down. Limiting how often someone can try is called rate limiting.\n\nFor example, count the wrong tries in a row on each account, and make the wait before the next try a bit longer each time. The owner who makes two typos hardly notices. A thief who wants to try thousands of passwords has to wait thousands of times.\n\nSome sites lock the account completely after a few wrong tries. That sounds safer, but it brings a new problem, which you'll see in this lesson. A wait that ends by itself is better.",
            },
            {
              kind: "write",
              title: "Make the wait longer after each wrong try",
              prompt:
                "`fails` is how many wrong tries in a row an account had. Return how many seconds the next try has to wait. Up to 3 wrong tries there's no wait. Every wrong try after that adds 30 seconds, and the wait is never more than an hour",
              lang: "js",
              before: "function wait(fails) {",
              after:
                "}\n\nconsole.log(wait(3))\nconsole.log(wait(5))\nconsole.log(wait(500))",
              solution:
                "  if (fails <= 3) return 0\n  const seconds = (fails - 3) * 30\n  if (seconds > 3600) return 3600\n  return seconds",
              expected: "0\n60\n3600",
              cases: [
                {
                  when: "there was no wrong try yet",
                  after: "}\n\nconsole.log(wait(0))",
                  expected: "0",
                },
                {
                  when: "there were 4, and then 100",
                  after: "}\n\nconsole.log(wait(4))\nconsole.log(wait(100))",
                  expected: "30\n2910",
                },
                {
                  when: "the wait has just reached an hour",
                  after: "}\n\nconsole.log(wait(123))\nconsole.log(wait(124))",
                  expected: "3600\n3600",
                },
              ],
              hints: [
                "The function has three kinds of answers: no wait, a wait that grows, and the longest wait",
                "After 5 wrong tries, only 2 of them add seconds. And how many seconds does an hour have?",
                "If fails <= 3, return 0. Work out (fails - 3) * 30. When that's over 3600, return 3600",
              ],
            },
            {
              kind: "quiz",
              title: "An account that stays locked",
              question:
                "A shop locks an account after 5 wrong tries, until customer service opens it again. What can someone do who only knows Ana's email address?",
              options: [
                "Keep her out of her account for as long as they like",
                "Get in, as soon as customer service opens it",
                "Nothing, without her password",
              ],
              answer: 0,
              why: "They type five wrong passwords and the account is locked. When customer service opens it, they do it again. A wait ends by itself, but someone can keep starting that too. So Ana must always be able to get in with a reset by mail",
            },
            {
              kind: "quiz",
              title: "One wrong try on every account",
              question:
                "Last night 20,000 accounts each had exactly one wrong try, all within an hour. Your counter for each account didn't slow anything down. What was most likely going on?",
              options: [
                "Many people made the same typo",
                "Someone tried one popular password on everybody",
                "Nothing much, one try can't do any harm",
              ],
              answer: 1,
              why: "This is called password spraying. If 1 in 1,000 people uses that password, it opens 20,000 / 1,000 = 20 accounts. A counter for each account doesn't notice it, so also count the wrong tries on the whole site and from each network address. And refuse popular passwords at sign-up",
            },
            {
              kind: "sort",
              title: "Which attacks a wait slows down",
              question:
                "On your login page and your reset page, people wait longer after each wrong try. Which of these attacks does that slow down?",
              groups: ["Slowed down", "Not affected"],
              items: [
                {
                  text: "A script goes through 10,000 popular passwords on Ana's account",
                  group: 0,
                  why: "After a few wrong tries, every new one has to wait. Trying all 10,000 would take more than a year",
                },
                {
                  text: "A thief guesses on their own computer, with a stolen table of hashes",
                  group: 1,
                  why: "These guesses never reach your site, so you can't count them. Only a slow hash and strong passwords help here",
                },
                {
                  text: "A password leaked from another site, and Ana uses it here too",
                  group: 1,
                  why: "The first try is already right, and the counter only counts wrong ones",
                },
                {
                  text: "An old friend tries the names of Budi's pets, one by one",
                  group: 0,
                  why: "The counter doesn't look at who's guessing. After every wrong name, the next try has to wait longer",
                },
                {
                  text: "Ana types her password on a page that only looks like yours",
                  group: 1,
                  why: "That page isn't on your site, so you see no tries at all. The thief gets the right password at once",
                },
                {
                  text: "Someone tries all codes on the reset page, from 000000 up",
                  group: 0,
                  why: "There are a million codes of six digits, so this takes many wrong tries. After each one, the next has to wait longer",
                },
              ],
              hint: "Ask this about each one: does it take many wrong tries on your own site?",
            },
          ],
        },
        {
          slug: "second-lock",
          title: "Add a code from your phone",
          summary: "A second lock, for when someone knows the password",
          blocks: [
            {
              kind: "read",
              title: "How your phone and the site get the same code",
              body: "A thief with a leaked password gets it right on the first try. So many sites have a second lock: besides the password, you type a code from an app on your phone. This is called two-factor authentication, or 2FA.\n\nWhen you turn it on, the site and the app save the same secret. Often you scan a QR code for that. At login, both of them calculate a code from that secret and the current time. They use the same secret and the same time, so they get the same code. Every 30 seconds there's a new one.\n\nSomeone who only has your password doesn't have the secret, so they can't calculate the code.",
            },
            {
              kind: "write",
              title: "Turn the time into a slot number",
              prompt:
                "The app and the site cut the time into slots of 30 seconds, and the code stays the same during one slot. `now` is a time in seconds. Return the number of the slot it falls in, and the first slot is number 0. `Math.floor` rounds down",
              lang: "js",
              before: "// Math.floor(2.9) is 2\n\nfunction slot(now) {",
              after:
                "}\n\n// The phone, then the site 19 seconds later\nconsole.log(slot(60))\nconsole.log(slot(79))",
              solution: "  return Math.floor(now / 30)",
              expected: "2\n2",
              cases: [
                {
                  when: "the slot is just over",
                  after: "}\n\nconsole.log(slot(89))\nconsole.log(slot(90))",
                  expected: "2\n3",
                },
                {
                  when: "the clock has just started",
                  after: "}\n\nconsole.log(slot(0))\nconsole.log(slot(29))",
                  expected: "0\n0",
                },
              ],
              hints: [
                "How many whole slots of 30 seconds have already passed at that time?",
                "Divide now by 30. For the site that gives about 2.63, but a slot number has to be whole",
                "Return Math.floor of now / 30",
              ],
            },
            {
              kind: "quiz",
              title: "A phone without a connection",
              question:
                "Ana is on a plane. Her phone has no connection, but her laptop is on the wifi. She wants to log in on the laptop and opens the app on her phone. What does it show?",
              options: [
                "Nothing, the app has to ask the site for a code",
                "The right code, it only needs its secret and the time",
                "The last code from before, and it's too old now",
              ],
              answer: 1,
              why: "The app has the secret, and the phone has a clock. That's all it needs to calculate the code, so it never asks the site. It also means that whoever gets the secret can make the codes too. Keep the backup codes the site gives you, for when you lose your phone",
            },
            {
              kind: "quiz",
              title: "A fake page that passes the code on",
              question:
                "Ana opens a page that looks exactly like her bank, but it belongs to a thief. She types her password and the code. The page sends both to the real bank right away. Does the second lock protect her?",
              options: [
                "Yes, a code only works once",
                "No, now the thief knows the secret in her app",
                "No, the thief uses the code before it expires",
              ],
              answer: 2,
              why: "The code only proves that it was typed in time. It doesn't say on which page, so the bank accepts it from the thief too. The secret in the app stays safe, because Ana only typed a code. The second lock still stops everyone who only has the password. A passkey also stops fake pages like this",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The choir's login",
          summary: "Check a homemade login before 300 people use it",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "A login that opens on Sunday",
              body: "A choir with 300 singers puts its songs online, behind a login. One of the singers built that login in an evening, and it opens on Sunday. The password is the only lock.\n\nThe singer asks you to check it first, because some parts are fine and others could hurt the members. The biggest problem is that the passwords are saved as plain text now.\n\nYou write how a new password is saved, decide which other parts have to change, and write the check for a reset code. After that, something from the choir's old site turns up, and you explain what to do about it.",
            },
            {
              kind: "write",
              title: "Save a new member's password",
              prompt:
                "Write the inside of `signUp`. Return `too short` when the password has fewer characters than NIST asks for without a second lock. Otherwise return an object with `name`, `salt` and `hash`. The hash is made from the salt with the password behind it, and the password itself isn't saved. Someone else adds the list of known passwords",
              lang: "js",
              before:
                HASH +
                "\n// The password is the only lock\nfunction signUp(name, password, salt) {",
              after:
                '}\n\nconsole.log(signUp("Ana", "Sopr@no1", "d8w2"))\nconst card = signUp("Budi", "tall quiet rivers", "m4t7")\nconsole.log(card.name, card.salt, card.hash)',
              solution:
                '  if (password.length < 15) return "too short"\n  return { name: name, salt: salt, hash: slowHash(salt + password) }',
              sim: 'if (["tall quiet rivers", "fifteen letters"].some((p) => Object.values(card).includes(p))) console.log("The password is saved as it is")',
              expected: "too short\nBudi m4t7 hash of m4t7tall quiet rivers",
              cases: [
                {
                  when: "Siti's password is exactly long enough",
                  after:
                    '}\n\nconst card = signUp("Siti", "fifteen letters", "z1c5")\nconsole.log(card.name, card.salt, card.hash)',
                  expected: "Siti z1c5 hash of z1c5fifteen letters",
                },
                {
                  when: "a password is one character too short",
                  after:
                    '}\n\nconst card = signUp("Rina", "fourteen chars", "q8x3")\nconsole.log(card)',
                  expected: "too short",
                },
              ],
              hints: [
                "First decide if the password is long enough. After that, make the object that goes into the database",
                "How many characters does a password need when there's no second lock? And what gets hashed besides the password?",
                'If password.length < 15, return "too short". Then return an object with name, salt, and hash: slowHash(salt + password)',
              ],
            },
            {
              kind: "sort",
              title: "Decide what else has to change",
              question:
                "You also find these things in the login. Which ones have to change before Sunday?",
              groups: ["Change it", "Leave it"],
              items: [
                {
                  text: "The salts are in the same table as the hashes",
                  group: 1,
                  why: "The site needs the salt next to the hash to check a login. A salt isn't a secret, it only makes each hash different",
                },
                {
                  text: "After 5 wrong tries an account stays locked until the choir leader opens it",
                  group: 0,
                  why: "Anyone who knows a singer's email address can lock them out. A wait that grows, with a reset by mail that still works, is enough",
                },
                {
                  text: "A reset link works once, but it never expires",
                  group: 0,
                  why: "Every old mail with an unused link still opens the account. Someone who gets into that mailbox next year can use it",
                },
                {
                  text: "Anyone can ask for a reset of a singer's password, three times an hour at most",
                  group: 1,
                  why: "The link goes to the singer's own mailbox, so the person who asked never sees it. And the limit keeps that mailbox from filling up",
                },
                {
                  text: "For an unknown address, Forgot password answers: sorry, you're not in our choir",
                  group: 0,
                  why: "Any stranger can find out who's a member this way. The answer has to be the same for every address",
                },
                {
                  text: "A singer's password is 40 small letters and spaces, without a number or a capital",
                  group: 1,
                  why: "Length matters most, and 40 characters is a lot. A rule about symbols would only lead people to the usual tricks",
                },
              ],
              hint: "Ask this about each one: could someone harm a member with it, and how?",
            },
            {
              kind: "write",
              title: "Check the code for a reset",
              prompt:
                "Singers can also reset with a code of six digits from a mail. Write the inside of `use`. When `now` is later than `expires`, or there were already 5 wrong tries, return `ask for a new code`. For the right code, return `saved`. For a wrong one, add it to `fails` and return `wrong code`.\n\nThe rest of the site is done: it throws a used code away, and a new code gives no new tries. To keep this step short, `reset.code` is the code itself. The real site keeps only a hash of it, and compares hashes",
              lang: "js",
              before: "function use(reset, typed, now) {",
              after:
                '}\n\nconst reset = { code: "482913", expires: 600, fails: 4 }\nconsole.log(use(reset, "482931", 100))\nconsole.log(use(reset, "482913", 110))',
              solution:
                '  if (now > reset.expires || reset.fails >= 5) return "ask for a new code"\n  if (typed === reset.code) return "saved"\n  reset.fails = reset.fails + 1\n  return "wrong code"',
              expected: "wrong code\nask for a new code",
              cases: [
                {
                  when: "the first try is wrong and the second is right",
                  after:
                    '}\n\nconst reset = { code: "100200", expires: 600, fails: 0 }\nconsole.log(use(reset, "100201", 50))\nconsole.log(use(reset, "100200", 60))',
                  expected: "wrong code\nsaved",
                },
                {
                  when: "the code is right, but too late",
                  after:
                    '}\n\nconst reset = { code: "100200", expires: 600, fails: 0 }\nconsole.log(use(reset, "100200", 700))',
                  expected: "ask for a new code",
                },
              ],
              hints: [
                "There are two reasons to stop before you even compare the code",
                "The example starts with 4 wrong tries, and the first call is the fifth. So what does the second call have to answer, even with the right code?",
                'If now > reset.expires || reset.fails >= 5, stop. If typed === reset.code, return "saved". Otherwise make reset.fails 1 bigger and return "wrong code"',
              ],
            },
            {
              kind: "essay",
              title: "An old backup was open to everyone",
              question:
                "On Saturday you find out that a backup of the choir's old site was open to everyone for weeks. It has names, salts and salted SHA-256 hashes. The singer who built it says: no problem, they're hashed and salted. Why is it still a problem? And what has to happen now, on the choir's site and for the 300 members?",
              points: [
                "SHA-256 is fast, so a thief can try huge numbers of guesses on each stolen hash, and weak or common passwords will be found even with a salt",
                "The old passwords have to stop working on the choir's site, so everyone picks a new one",
                "Members who used the same password on other sites have to change it there too",
              ],
              sample:
                "The salt only makes the thief guess person by person. SHA-256 is so fast that they can still try millions of passwords a second, so short and popular passwords will be found. I'd take the backup offline first. Then I'd switch off every old password, so everyone has to pick a new one, and save the new ones with Argon2id. Members who used the old password anywhere else, like for their mail, have to change it there too, because a thief will try it there next.",
            },
          ],
        },
      ],
    },
  ],
})
