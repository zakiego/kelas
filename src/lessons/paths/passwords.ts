import { definePath } from "../types"

// The facts here come from NIST SP 800-63B-4 and the OWASP cheat sheets on password
// storage, forgotten passwords and authentication. Check those before changing one.

// Not a hash at all, and it says so. It shows what goes in, and that's the lesson.
const HASH =
  '// Stands in for a real password hash,\n// so you can see what goes in\nfunction slowHash(text) {\n  return "hash of " + text\n}\n'

export const passwords = definePath({
  slug: "passwords",
  title: "Passwords",
  summary: "How to keep them, and what helps when the database gets stolen",
  levels: [
    {
      id: "basic",
      goal: "build a password login that survives a stolen database",
      needs: "JavaScript Basic, and what a hash is",
      lessons: [
        {
          slug: "plain-hash",
          title: "A plain hash isn't enough",
          summary: "The same password always leaves the same print",
          blocks: [
            {
              kind: "read",
              title: "Two people, one print",
              body: "A careful site never keeps your password, only its hash, like a fingerprint. But the same password always leaves the same print. So when the list gets stolen, the thief sees who picked the same one. And they can make the prints of popular passwords ahead of time, then look for a match.",
              figure: "same-print",
            },
            {
              kind: "write",
              title: "Who shares it",
              prompt:
                "Ana's password got out, and its hash is in `leaked`. Print the name of everyone who has to pick a new password now",
              lang: "js",
              before:
                'const users = [\n  { name: "Ana", hash: "8f398886" },\n  { name: "Budi", hash: "65e84be3" },\n  { name: "Siti", hash: "8f398886" },\n]\nconst leaked = "8f398886"\n',
              solution:
                "for (const user of users) {\n  if (user.hash === leaked) console.log(user.name)\n}",
              expected: "Ana\nSiti",
              cases: [
                {
                  when: "it's the password of Budi and Dewi that got out",
                  before:
                    'const users = [\n  { name: "Budi", hash: "65e84be3" },\n  { name: "Siti", hash: "8f398886" },\n  { name: "Dewi", hash: "65e84be3" },\n]\nconst leaked = "65e84be3"\n',
                  expected: "Budi\nDewi",
                },
              ],
              hints: [
                "The same password always gives the same hash. So who has the same hash as Ana?",
                "Go through users one by one, and compare each one's hash with leaked",
                "In a for...of loop over users, print user.name when user.hash === leaked",
              ],
            },
            {
              kind: "quiz",
              title: "Just decrypt it",
              question:
                "A customer forgot their password. Your boss says: a hash is an encrypted password, so decrypt it and mail it to them. What do you answer?",
              options: [
                "The admin can do that, with the server's key",
                "Nobody can do that, not even the site",
                "Only the customer's own browser can do that",
              ],
              answer: 1,
              why: "Encryption is made to be undone, by whoever has the key. A hash isn't, so the site can only check a guess, never read the password",
            },
            {
              kind: "quiz",
              title: "One list for everyone",
              question:
                "A thief has 40,000 stolen plain hashes and a list of the 1,000 most popular passwords. How many hashes do they have to make to try the whole list on everyone?",
              options: ["1,000", "40,000", "40 million"],
              answer: 0,
              why: "Each password on the list has one hash, whoever uses it. So they hash the list once and look for matches in all 40,000",
            },
          ],
        },
        {
          slug: "salt",
          title: "A salt for everyone",
          summary: "The same password, a different hash",
          blocks: [
            {
              kind: "read",
              title: "A pinch of something else",
              body: "Two people bake the same cake, but into each one goes a different random pinch. Now no two cakes are the same. For passwords that pinch is called a salt: random text the site makes for each person and hashes together with the password. It's kept next to the hash, because the site needs it again at every login.",
              figure: "salted",
            },
            {
              kind: "write",
              title: "Save it with a salt",
              prompt:
                "Someone signs up. Write the inside of `save`, so it gives back an object with `name`, `salt` and `hash`. The hash is made from the salt with the password right behind it. The password itself is never saved. Real salts are much longer than these",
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
                "Three things go in the object. Two of them are handed to you, the third you have to make",
                "Glue the salt and the password together with +, and give that to slowHash",
                "Return an object with name, salt, and hash: slowHash(salt + password)",
              ],
            },
            {
              kind: "write",
              title: "The check at login",
              prompt:
                "Ana comes back and types a password. Write the inside of `login`, so it gives back `welcome` when it's the right one and `try again` when it isn't",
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
                "You can't turn the saved hash back. But you can make a new one the same way and compare",
                "What went into the saved hash? The salt is on the user, the rest was just typed",
                'If slowHash(user.salt + typed) === user.hash, return "welcome". After that, return "try again"',
              ],
            },
            {
              kind: "quiz",
              title: "The thief has the salts too",
              question:
                "Someone copied the whole table, salts included. A teammate says: then the salts were useless. Are they right?",
              options: [
                "Yes, a salt only works while it's secret",
                "No, without the password a salt can't be read",
                "No, now every person has to be guessed one by one",
              ],
              answer: 2,
              why: "A salt isn't a secret. It makes a ready-made list of hashes worthless, and one guess can't hit two people at once anymore",
            },
            {
              kind: "quiz",
              title: "One salt is less work",
              question:
                "A site glues the same long random salt to every password. What goes wrong?",
              options: [
                "People with the same password have the same hash again",
                "Nothing, as long as the salt is long and random",
                "Nobody can log in, because the salts get mixed up",
              ],
              answer: 0,
              why: "One salt for all means one print for each password again. A thief hashes their list once with that salt and tries it on everyone",
            },
          ],
        },
        {
          slug: "slow",
          title: "Slow on purpose",
          summary: "Every guess has to cost something",
          blocks: [
            {
              kind: "read",
              title: "A lock that takes its time",
              body: "Think of a lock that turns slowly. You open it once a day, so you hardly notice. A thief with a billion keys needs months. SHA-256, the hash you know, is made to be quick. That's great for files and bad for passwords. Argon2id is a hash made for passwords: it's slow on purpose, and every try needs a lot of memory too.",
              figure: "slow-lock",
            },
            {
              kind: "write",
              title: "How long the thief needs",
              prompt:
                "A thief wants to try a list of `guesses` on one stolen hash, and their computer does `perSecond` of them in a second. Write the inside of `days`, so it gives back how many days the whole list takes. The two speeds are roughly what one laptop does with one core of its processor: first SHA-256, then Argon2id. A real thief has many faster machines",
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
                "First find out how many seconds it takes. Then turn seconds into days",
                "Guesses divided by perSecond gives seconds. A day has 24 hours of 60 minutes of 60 seconds",
                "Return guesses / perSecond, divided by 60, by 60 again and by 24",
              ],
            },
            {
              kind: "sort",
              title: "Quick or slow",
              question:
                "A photo site hashes all of these. For which ones does it need a slow hash like Argon2id?",
              groups: ["Slow one", "Quick one"],
              items: [
                {
                  text: "Uploaded photos, to find the ones someone added twice",
                  group: 1,
                  why: "Nobody has to guess a photo, and it isn't a secret. The site only wants to know if two files are the same",
                },
                {
                  text: "Passwords for the newsletter page, where there's nothing to steal",
                  group: 0,
                  why: "People use the same password in other places. Whoever finds it here tries it on their mail next",
                },
                {
                  text: "Login tokens of 64 random characters, made by the server",
                  group: 1,
                  why: "No computer can guess something that long and random, however fast it tries. So there's no guessing to hold back",
                },
                {
                  text: "The shared password of a family album, made up by grandpa",
                  group: 0,
                  why: "A person made it up, so it's probably on a list somewhere. Every guess has to cost the thief time",
                },
                {
                  text: "A backup of 50 GB, to check that it arrived whole",
                  group: 1,
                  why: "It's a check for damage, not a secret. And with that much data, you want to be done soon",
                },
              ],
              hint: "Ask this about each one: did a person make it up, so that someone could guess it?",
            },
            {
              kind: "read",
              title: "A library does it for you",
              body: "Don't write any of this yourself. A library for Argon2id makes the salt, does the slow hashing and gives you one line to save. At login you hand it that line and what someone typed, and it says yes or no. This is a real one, for `river candle orbit`.",
              code: {
                lang: "text",
                src: "$argon2id$v=19\n$m=19456,t=2,p=1\n$CseD7M5Wt4+6ie+FNyPL/Q\n$LjsxOQAE6SxSjofer8ryfo/UdJkcEpwN9z6WvFYmK10\n\nm=19456 is how much memory it takes, in KiB\nt=2     is how many rounds it does\nThen come the salt and the hash.\nA real one is all on one line",
              },
            },
            {
              kind: "quiz",
              title: "Too much in one line",
              question:
                "A teammate sees that line and gets worried: the settings and the salt are in there, for any thief to read. Which part has to go?",
              options: [
                "The settings, they show which hash you use",
                "The salt, it belongs in another database",
                "None, the check needs all of it",
              ],
              answer: 2,
              why: "To check a login, the site has to do the same hash again: same salt, same settings. The only secret is the password, and that isn't in there",
            },
            {
              kind: "essay",
              title: "A faster login",
              question:
                "A teammate wants to swap Argon2id for SHA-256 with a salt: nobody has ever broken SHA-256, and logging in gets faster. What would that mean on the day the database gets stolen, and what does the slow hash cost your users?",
              points: [
                "SHA-256 is just as fast for the thief, so with the stolen hashes they can try huge numbers of guesses and find many passwords",
                "Someone who logs in only hashes one password, so a slow hash costs them a fraction of a second",
              ],
              sample:
                "Nobody has to break SHA-256. With the stolen table, a thief just guesses, and a hash that's fast for us is fast for them: millions of tries a second on one laptop. The salt makes them do it person by person, but it doesn't slow down a single guess. Argon2id does. Someone logging in only needs one hash, so for them it's a short moment they won't notice. A very popular password still gets found, so I'd refuse those at sign-up.",
            },
          ],
        },
        {
          slug: "strong",
          title: "What makes one strong",
          summary: "Length helps, odd rules don't",
          blocks: [
            {
              kind: "read",
              title: "Everybody's trick",
              body: "Ask for a capital, a number and a symbol, and half the world types `Password1!`. Thieves know that trick too. What does help is length, and not being on a list of known passwords. NIST, whose rules US agencies follow, asks for 15 characters when the password is the only lock, or 8 when there's a second one. It bans rules about symbols.",
            },
            {
              kind: "write",
              title: "A rule that helps",
              prompt:
                "Here the password is the only lock. Write the inside of `check`, so it gives back `too short`, `too common` or `ok`. `common.includes(password)` is true when it's on the list",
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
                "Two reasons to say no, and everything else is fine. Capitals and symbols don't matter here",
                "The number is in the reading step. A text knows how many characters it has with .length",
                'If password.length < 15, return "too short". If common.includes(password), return "too common". After that, return "ok"',
              ],
            },
            {
              kind: "quiz",
              title: "Which one lasts",
              question:
                "A thief guesses with lists of leaked passwords, names, dates, and all the usual swaps like @ for a. Which of these holds out longest?",
              options: [
                "P@ssw0rd!2026",
                "anchor violin meadow tuesday",
                "Ana&Budi12081994",
              ],
              answer: 1,
              why: "Four words picked at random make a long password that's very unlikely to be on a list, and you can remember it. The other two are what those lists are made of",
            },
            {
              kind: "sort",
              title: "The sign-up page",
              question:
                "You take over a sign-up page with all these rules. The password is the only lock. What stays?",
              groups: ["Keep it", "Drop it"],
              items: [
                {
                  text: "Everyone has to pick a new password every 90 days",
                  group: 1,
                  why: "People just change the last number. A new one is needed when the old one may have leaked, not when a month is over",
                },
                {
                  text: "The page refuses passwords from known leaks, and says why",
                  group: 0,
                  why: "Those are the first ones a thief tries. And without the reason, people only add a 1 to it",
                },
                {
                  text: "You can't paste, so people really type it themselves",
                  group: 1,
                  why: "That gets in the way of password managers, and they make the strongest passwords of all",
                },
                {
                  text: "At most 16 characters, so that it fits in the database",
                  group: 1,
                  why: "A hash is just as long for a short password as for a long one. Let people use at least 64",
                },
                {
                  text: "A button that shows what you typed",
                  group: 0,
                  why: "Long passwords are easy to mistype. When nobody is looking over your shoulder, seeing it helps",
                },
                {
                  text: "Spaces are fine, and so are letters like é and ñ",
                  group: 0,
                  why: "It lets people string words together in their own language, and that gets long without being hard to remember",
                },
              ],
              hint: "Ask this about each one: does it lead people to longer, less common passwords, or to tricks?",
            },
            {
              kind: "quiz",
              title: "Someone else's leak",
              question:
                "Ana's password has 24 random characters. She uses it in your shop, and on a forum that saved it as plain text. The forum gets hacked. What about her account in your shop?",
              options: [
                "Safe, nobody can guess 24 random characters",
                "Open, until your shop gives her a new salt",
                "Open, the thief can just type it in",
              ],
              answer: 2,
              why: "Nobody has to guess it anymore. That's why every site needs its own password, and why a password manager is worth it: it remembers them all",
            },
          ],
        },
        {
          slug: "reset",
          title: "Forgot it",
          summary: "A reset link is a password for a short while",
          blocks: [
            {
              kind: "read",
              title: "A spare key in the mail",
              body: "A reset link is a spare key that comes by mail. Whoever uses it picks the new password, so while it works, it's worth as much as the password itself. That's why a good one is long and random, stops working soon, and only works once.",
              figure: "spare-key",
            },
            {
              kind: "write",
              title: "Only a fresh key",
              prompt:
                "`change` runs when someone sends in a new password with a reset link. Write its inside: give back `ask for a new link` when `now` is past `expires` or the link was used before, and `saved` when it's fine. A link that worked may never work again",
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
                "There are two reasons to say no. And when it's a yes, something has to change on the link",
                "Look at the two calls: it's the same link both times. How does the second one know about the first?",
                'If link.used || now > link.expires, return "ask for a new link". Then set link.used to true and return "saved"',
              ],
            },
            {
              kind: "quiz",
              title: "No such account",
              question:
                "Someone fills in an address that has no account here, and presses Forgot password. What should the page say?",
              options: [
                "There's no account with this address",
                "Please check the spelling and try again",
                "If there's an account, a mail is on its way",
              ],
              answer: 2,
              why: "The other two tell any stranger who has an account here and who doesn't. For a clinic or a dating site, that's a leak already",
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
              title: "Already inside",
              question:
                "Last night a thief logged in to Ana's account. This morning she picks a new password with a reset link. What else has to happen?",
              options: [
                "The site has to log out everyone who's in her account",
                "Nothing, the thief's password doesn't work anymore",
                "Ana has to use another email address from now on",
              ],
              answer: 0,
              why: "The password is only checked at the door, and the thief is already in. Tell Ana by mail too, in case the reset wasn't hers",
            },
          ],
        },
        {
          slug: "tries",
          title: "Too many tries",
          summary: "Slow down guessing without locking people out",
          blocks: [
            {
              kind: "read",
              title: "Knocking on the door",
              body: "Without your database, a thief can only guess at the login form, and there you can count. So count the wrong tries on each account, and make every next one wait a bit longer. Just don't shut the door for good after a few of them. That sounds safer, but in a moment you'll see who it really hurts.",
            },
            {
              kind: "write",
              title: "A longer wait each time",
              prompt:
                "`fails` is how many wrong tries an account had in a row. Give back how many seconds the next try has to wait. The first 3 are free, every one after that adds 30 seconds, and it's never more than an hour",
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
                "There are three parts: free, growing, and as long as it gets",
                "With 5 wrong tries, 2 of them count. And how many seconds are in an hour?",
                "If fails <= 3, return 0. Work out (fails - 3) * 30. When that's over 3600, return 3600",
              ],
            },
            {
              kind: "quiz",
              title: "Shut for good",
              question:
                "A shop shuts an account after 5 wrong tries, until support opens it again. What can someone who only knows Ana's email address do?",
              options: [
                "Keep her out of her account for as long as they like",
                "Get in, as soon as support opens it",
                "Nothing, without her password",
              ],
              answer: 0,
              why: "They type five wrong passwords, and again after support helped her. A wait ends by itself, but they can keep starting it too. So a reset by mail always has to let Ana in",
            },
            {
              kind: "quiz",
              title: "One try each",
              question:
                "Last night 20,000 accounts each got exactly one wrong try, all within an hour. Your counter for each account stayed quiet. What was most likely going on?",
              options: [
                "Many people made the same typo",
                "Someone tried one popular password on everybody",
                "Nothing much, one try can't do any harm",
              ],
              answer: 1,
              why: "If one person in a thousand uses that password, it opens 20 accounts. So also count for the whole site and for each network address, and refuse popular passwords at sign-up",
            },
            {
              kind: "sort",
              title: "What a limit does",
              question:
                "Your login and your reset page make people wait longer after each wrong try. Which of these does that slow down?",
              groups: ["Slowed down", "Not touched"],
              items: [
                {
                  text: "A script goes through 10,000 popular passwords on Ana's account",
                  group: 0,
                  why: "After a few wrong ones every try costs time. 10,000 of them would take more than a year",
                },
                {
                  text: "A thief guesses at home, on a stolen table of hashes",
                  group: 1,
                  why: "They never come to your login, so there's nothing to count. There, only the hash and a strong password help",
                },
                {
                  text: "A password leaked from another site, and Ana uses it here too",
                  group: 1,
                  why: "It's right the first time. A counter only sees tries that go wrong",
                },
                {
                  text: "An old friend tries the names of Budi's pets, one by one",
                  group: 0,
                  why: "It doesn't matter who's guessing or how. Every miss makes the next one take longer",
                },
                {
                  text: "Ana types her password on a page that only looks like yours",
                  group: 1,
                  why: "That page isn't yours, so your site sees nothing. The thief gets the right password in one go",
                },
                {
                  text: "Someone tries all the codes from 000000 up on the reset page",
                  group: 0,
                  why: "A short code can be guessed like a password. But that's up to a million tries, and every miss makes the next one take longer",
                },
              ],
              hint: "Ask this about each one: does it take many wrong tries on your own site?",
            },
          ],
        },
        {
          slug: "second-lock",
          title: "A second lock",
          summary: "A code from your phone, for when the password is known",
          blocks: [
            {
              kind: "read",
              title: "Two watches",
              body: "A leaked password is right on the first try. So add a second lock: a code from an app on your phone. Think of two spies with the same codebook and the same watch. Phone and site share a secret since you set it up, and both mix it with the time. So they get the same code, a new one every 30 seconds.",
            },
            {
              kind: "write",
              title: "The same number on both sides",
              prompt:
                "Time is cut into slots of 30 seconds, and all through one slot the code stays the same. `now` is in seconds. Give back the number of the slot, starting from 0. `Math.floor` rounds down",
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
                "How many whole slots of 30 seconds fit in now?",
                "Divide now by 30. That gives 2.63 for the site, but a slot has a whole number",
                "Return Math.floor of now / 30",
              ],
            },
            {
              kind: "quiz",
              title: "On a plane",
              question:
                "Ana's phone has no connection at all. She opens the app, because she wants to log in on her laptop. What does it show?",
              options: [
                "Nothing, the app has to ask the site for a code",
                "The right code, it only needs its secret and the time",
                "The last code from before, and that one is too old",
              ],
              answer: 1,
              why: "Phone and site each work it out by themselves. So whoever gets the secret has the codes too. And keep the backup codes the site gives you, for the day you lose your phone",
            },
            {
              kind: "quiz",
              title: "A very good copy",
              question:
                "Ana lands on a page that looks exactly like her bank. She types her password and the code. The page passes both on to the real bank, right away. Does the second lock save her?",
              options: [
                "Yes, a code only works once",
                "No, now the thief knows the secret in her app",
                "No, the thief uses the code before it runs out",
              ],
              answer: 2,
              why: "A code shows that it was typed in time, not on which page. It still stops everyone who only has the password. What stops a fake page too is a passkey",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The choir's login",
          summary: "Look at a homemade login before it opens",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "One evening's work",
              body: "A choir with 300 singers puts its songs online, behind a login. One of the singers built it in an evening, and asks you to go through it before Sunday. The password is the only lock. Some of it is fine, and some of it would hurt people. You find out which is which.",
            },
            {
              kind: "write",
              title: "What gets saved",
              prompt:
                "Right now the passwords are saved as they are. Write the inside of `signUp`: give back `too short` when it has fewer characters than NIST asks for without a second lock, and otherwise an object with `name`, `salt` and `hash`. In the hash, the salt comes first. Someone else adds the list of known passwords",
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
                "First decide if the password is good enough. Then make what goes into the database",
                "How many characters does a password need when there's no second lock? And what gets hashed besides the password?",
                'If password.length < 15, return "too short". Then return an object with name, salt, and hash: slowHash(salt + password)',
              ],
            },
            {
              kind: "sort",
              title: "The rest of it",
              question:
                "This is what else you find. What has to change before Sunday?",
              groups: ["Change it", "Leave it"],
              items: [
                {
                  text: "The salts are in the same table as the hashes",
                  group: 1,
                  why: "That's where the login check needs them. They're not a secret, they only make each hash different",
                },
                {
                  text: "After 5 wrong tries an account stays shut until the choir leader opens it",
                  group: 0,
                  why: "Anyone who knows a singer's email address can keep them out. A growing wait, plus a reset by mail that still works, does the job",
                },
                {
                  text: "A reset link works once, but it never expires",
                  group: 0,
                  why: "Every old mail with an unused link stays a spare key, also for whoever gets into that mailbox next year",
                },
                {
                  text: "Anyone can ask for a reset of a singer's password, three times an hour at most",
                  group: 1,
                  why: "The link only goes to that singer's own mailbox, so whoever asked sees nothing. And the limit keeps the mailbox from filling up",
                },
                {
                  text: "Forgot password says sorry, you're not in our choir, when it doesn't know an address",
                  group: 0,
                  why: "It tells strangers who's a member and who isn't. The answer has to be the same for every address",
                },
                {
                  text: "A singer's password is 40 small letters and spaces, without a number or a capital",
                  group: 1,
                  why: "Length is what counts, and this has plenty. A rule about signs would only push people to the same old tricks",
                },
              ],
              hint: "Ask this about each one: who could do harm with it, and to whom?",
            },
            {
              kind: "write",
              title: "The reset code",
              prompt:
                "Singers can also get a code of six digits by mail. Write the inside of `use`. When `now` is past `expires`, or there were 5 wrong tries already, give back `ask for a new code`. The right code gives `saved`. A wrong one counts in `fails` and gives `wrong code`. The rest is done already: a used code is thrown away, only a hash of it is stored, and a new code doesn't give new tries",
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
                "Before you even look at the code, there are two reasons to stop",
                "The example starts with 4 wrong tries. The fifth is wrong too, so after that even the right code is too late",
                'If now > reset.expires || reset.fails >= 5, stop. If typed === reset.code, return "saved". Otherwise make reset.fails 1 bigger and return "wrong code"',
              ],
            },
            {
              kind: "essay",
              title: "The backup that was online",
              question:
                "On Saturday you find out that a backup of the choir's old site was open to everyone for weeks: names, salts and salted SHA-256 hashes. The singer who built it says: no problem, they're hashed and salted. What's wrong with that, and what has to happen now, on the choir's site and for the 300 members?",
              points: [
                "SHA-256 is fast, so a thief can try huge numbers of guesses on each stolen hash, and weak or common passwords will be found even with a salt",
                "The old passwords have to stop working on the choir's site, so everyone picks a new one",
                "Members who used the same password on other sites have to change it there too",
              ],
              sample:
                "The salt only makes the thief guess person by person. SHA-256 is so quick that they can still try millions of passwords a second, so every short or popular password will be found. I'd take the backup offline, switch off every old password so everyone has to pick a new one, and save the new ones with Argon2id. And if members used the old one anywhere else, like their mail, they have to change it there first, because that's where a thief tries it next.",
            },
          ],
        },
      ],
    },
  ],
})
