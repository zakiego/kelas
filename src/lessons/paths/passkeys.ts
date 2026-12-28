import { definePath } from "../types"

// The facts here come from WebAuthn Level 3, NIST SP 800-63B-4 and passkeys.dev. Check
// those before changing one.

export const passkeys = definePath({
  slug: "passkeys",
  title: "Passkeys",
  summary: "A login that a fake page can't steal, and how to move people to it",
  levels: [
    {
      id: "intermediate",
      goal: "explain why a passkey resists phishing and plan the switch",
      needs: "Passwords, and Auth Intermediate",
      lessons: [
        {
          slug: "two-keys",
          title: "Two keys",
          summary: "One signs, the other can only check",
          blocks: [
            {
              kind: "read",
              title: "A stamp and its picture",
              body: "With a password, you and the site share a secret, and both can lose it. A passkey is a pair of keys. The private key is like a stamp that stays with Ana, in her phone or password manager. Its mark is a signature. The site only gets the public key, a picture of that mark: enough to check one, not to make one.",
              figure: "stamp",
            },
            {
              kind: "sort",
              title: "Who has what",
              question:
                "Ana unlocks her passkey for a shop with her finger. What stays with her, and what does the shop's server have?",
              groups: ["Stays with her", "The shop has it"],
              items: [
                {
                  text: "What you need to make a new mark in Ana's name",
                  group: 0,
                  why: "That's the private key. It signs right there, and only the signature goes out",
                },
                {
                  text: "The scan of her fingertip",
                  group: 0,
                  why: "Her phone compares it by itself, to unlock the key. The other side only hears that it worked",
                },
                {
                  text: "What you need to see that a mark is really hers",
                  group: 1,
                  why: "That's the public key. It checks every login, and nobody can log in with it",
                },
                {
                  text: "The PIN she types when her hands are wet",
                  group: 0,
                  why: "It opens the key on her phone, the same as her finger does. It never leaves the phone",
                },
                {
                  text: "The list of which mark belongs to which customer",
                  group: 1,
                  why: "Without that list nobody knows whose login it is. It says who to check, not how to sign",
                },
              ],
              hint: "Ask this about each one: could someone log in as Ana with it? Then nobody else should have it",
            },
            {
              kind: "quiz",
              title: "Somewhere safe",
              question:
                "A shop is getting ready for passkeys. The owner asks: where do we keep the scans of all those fingers safely?",
              options: [
                "Nowhere, the shop never gets to see one",
                "In a table of their own, hashed with a salt",
                "Nowhere, they're inside the public keys already",
              ],
              answer: 0,
              why: "The finger, the face or the PIN only unlocks the key on Ana's own device. What goes to the shop is a signature",
            },
            {
              kind: "quiz",
              title: "The table is stolen again",
              question:
                "A thief copies the shop's table with all public keys. With password hashes they'd start guessing now. And here?",
              options: [
                "They can guess the private keys, it only takes longer",
                "They can log in at once, a public key has no lock",
                "They can see who has an account, and that's about it",
              ],
              answer: 2,
              why: "People make up passwords, so a list finds many. Nobody made up this key: it's so long and random that trying makes no sense",
            },
          ],
        },
        {
          slug: "sign-this",
          title: "Sign this",
          summary: "A fresh number makes an old answer worthless",
          blocks: [
            {
              kind: "read",
              title: "Today's number",
              body: "If Ana's phone always signed the same thing, a copy of one answer would open her account forever. So at every login the site makes up a long random number, the challenge. The phone signs that one, and the site checks two things: is this Ana's signature, and is it under the number I just gave out? After that the number is used up.",
              figure: "fresh-number",
              code: {
                lang: "js",
                src: '// in the browser\nnavigator.credentials.get({\n  publicKey: {\n    // from the server\n    challenge,\n    // for which site\n    rpId: "bank.example",\n    // ask for a finger, face or PIN\n    userVerification: "required",\n  },\n})',
              },
            },
            {
              kind: "write",
              title: "Is it today's number",
              prompt:
                "`session.challenge` is the number the bank just gave this browser. `answer.challenge` is the number that was signed, and `answer.valid` says if the signature is Ana's. Write the inside of `check`: give back `welcome` or `no`. Every number works once. When the bank gave out none, `session.challenge` is `undefined`, and then nothing works",
              lang: "js",
              before: "function check(answer, session) {",
              after:
                '}\n\nconst session = { challenge: "n41" }\nconst answer = { challenge: "n41", valid: true }\nconsole.log(check(answer, session))\nconsole.log(check(answer, session))',
              solution:
                '  const given = session.challenge\n  session.challenge = null\n  if (given && answer.challenge === given && answer.valid) return "welcome"\n  return "no"',
              expected: "welcome\nno",
              cases: [
                {
                  when: "it's a good signature under yesterday's number",
                  after:
                    '}\n\nconsole.log(check({ challenge: "n41", valid: true }, { challenge: "n87" }))',
                  expected: "no",
                },
                {
                  when: "the number is right, but the signature is someone else's",
                  after:
                    '}\n\nconsole.log(check({ challenge: "n87", valid: false }, { challenge: "n87" }))',
                  expected: "no",
                },
                {
                  when: "the bank gave out no number, and the answer has none either",
                  after: "}\n\nconsole.log(check({ valid: true }, {}))",
                  expected: "no",
                },
              ],
              hints: [
                "Three things have to be true for a yes. And something has to change, or the second call gets a yes too",
                "Is there a number, is it the same one, and is the signature good? Then take the number out of the session",
                'If session.challenge && answer.challenge === session.challenge && answer.valid, set session.challenge to null and return "welcome". After that, return "no"',
              ],
            },
            {
              kind: "order",
              title: "A login with a passkey",
              prompt:
                "Ana logs in to her bank with a passkey. Put the steps in order. One of them must never happen",
              actors: ["The bank", "Ana's phone"],
              pieces: [
                {
                  who: 0,
                  text: "Makes a random challenge, remembers it and sends it",
                },
                {
                  who: 1,
                  text: "Asks Ana for her finger, face or PIN",
                  early:
                    "The bank hasn't asked for anything yet, so the phone doesn't know which passkey Ana needs",
                },
                {
                  who: 1,
                  text: "Signs the challenge with the private key",
                  early:
                    "The phone needs two things first: a challenge from the bank, and a yes from Ana. Without the challenge, a copy of the signature would work forever",
                },
                {
                  who: 1,
                  text: "Sends the signature to the bank",
                  early:
                    "Nothing is signed yet, so there's no signature to send",
                },
                {
                  who: 0,
                  text: "Checks the signature with the public key, and that it's for this challenge",
                  early: "The bank hasn't received a signature yet",
                },
                {
                  who: 0,
                  text: "Lets Ana in and throws the challenge away",
                  early:
                    "The bank hasn't checked the signature, so it can't know that this is Ana",
                },
              ],
              extra: [
                {
                  who: 1,
                  text: "Sends the private key to the bank",
                  why: "The private key never leaves the phone. The bank only needs the public key, which can check a signature but can't make one",
                },
              ],
              start: [2, 4, 6, 0, 3, 5, 1],
              hint: "Which key does each step use, and where is the challenge at that moment?",
              why: "The bank makes a new challenge for every login. The signature is only good for that one, so someone who copies it can't use it later. That's why a passkey can't skip the challenge and just sign Ana's name",
            },
            {
              kind: "quiz",
              title: "New every time",
              question:
                "The six digits from an app on Ana's phone are new every 30 seconds too. The bank's database gets stolen. Why are the digits worse off than the passkey?",
              options: [
                "Six digits run out faster than a signature does",
                "The app needs a connection to the bank, a passkey doesn't",
                "The bank keeps the secret that makes the digits",
              ],
              answer: 2,
              why: "Phone and bank work the digits out from the same secret, so a thief who finds it can do that too. For a passkey the bank only has what checks",
            },
          ],
        },
        {
          slug: "only-this-site",
          title: "Only for this site",
          summary: "Ana can be fooled by looks, her browser isn't",
          blocks: [
            {
              kind: "read",
              title: "A copy of the bank",
              body: "A fake page can look exactly like the bank. But a passkey belongs to a name, like `bank.example`. The browser looks at the address, not at the page, and only offers the keys for that address. On `bank-login.example` there aren't any. So Ana has no passkey to hand over, even if she wants to. The address gets signed too, so the bank can check it.",
              figure: "other-name",
            },
            {
              kind: "write",
              title: "The browser's rule",
              prompt:
                "A passkey for `bank.example` works there, and on addresses that end in it after a dot, like `login.bank.example`. Write the inside of `works`: give back `yes` or `no`. `host` is where Ana is now, `name` is what the key belongs to. A site can also list a few other addresses of its own, but that's left out here",
              lang: "js",
              before:
                '// "photo.png".endsWith(".png") is true\n\nfunction works(host, name) {',
              after:
                '}\n\nconst name = "bank.example"\nconsole.log(works("bank.example", name))\nconsole.log(works("login.bank.example", name))\nconsole.log(works("bank-login.example", name))',
              solution:
                '  if (host === name) return "yes"\n  if (host.endsWith("." + name)) return "yes"\n  return "no"',
              expected: "yes\nyes\nno",
              cases: [
                {
                  when: "Ana is on mybank.example",
                  after:
                    '}\n\nconsole.log(works("mybank.example", "bank.example"))',
                  expected: "no",
                },
                {
                  when: "she's on bank.example.help.example",
                  after:
                    '}\n\nconsole.log(works("bank.example.help.example", "bank.example"))',
                  expected: "no",
                },
                {
                  when: "the key is for shop.example",
                  after:
                    '}\n\nconsole.log(works("pay.shop.example", "shop.example"))\nconsole.log(works("shop.example", "shop.example"))',
                  expected: "yes\nyes",
                },
              ],
              hints: [
                "There are two ways to be right: exactly the name, or something and a dot in front of it",
                "mybank.example ends in bank.example too. What does login.bank.example have that it doesn't?",
                'If host === name, return "yes". If host.endsWith("." + name), return "yes". After that, return "no"',
              ],
            },
            {
              kind: "quiz",
              title: "The page in the middle",
              question:
                "The fake page is quick: it asks the real bank for a number and shows it to Ana's browser right away. With a code from an app this trick works. And with her passkey?",
              options: [
                "It works too, because the number really is the bank's",
                "It fails, because the browser signs nothing for that address",
                "It fails, because a number runs out after one second",
              ],
              answer: 1,
              why: "The number is real, the address isn't. A code can be typed anywhere, a passkey can't. The address is also in what gets signed, and the bank has to check that too",
            },
            {
              kind: "sort",
              title: "What it's good for",
              question:
                "Everybody at the bank uses a passkey now, but the password still works too. Which attacks go nowhere?",
              groups: ["Goes nowhere", "Still works"],
              items: [
                {
                  text: "A perfect copy of the login page asks for the passkey",
                  group: 0,
                  why: "It's on another address, so the browser has no key to offer there",
                },
                {
                  text: "A copy of the login page asks for the password instead",
                  group: 1,
                  why: "Attackers take the weakest door. As long as the password opens the account, it can be typed on any page",
                },
                {
                  text: "A thief reads the bank's table of public keys",
                  group: 0,
                  why: "A public key only checks. Nobody can sign with it",
                },
                {
                  text: "A bad script on the bank's own page sends money while Ana is logged in",
                  group: 1,
                  why: "It's the right address, and she's already in. A passkey guards the door, not what happens behind it",
                },
                {
                  text: "Someone tries popular passkeys, one after another",
                  group: 0,
                  why: "There's no such thing. Every key is random, and nobody picked it",
                },
                {
                  text: "Someone copies the cookie Ana got after logging in",
                  group: 1,
                  why: "The cookie is her login now, however she got it. It still needs HttpOnly, Secure and an end",
                },
              ],
              hint: "Ask this about each one: does the attacker need a signature from Ana's key?",
            },
            {
              kind: "quiz",
              title: "No passkey here",
              question:
                "Ana always logs in to her bank with a passkey. Today the page looks the same, but the browser says it has none for this site. What should she do first?",
              options: [
                "Log in with her password this once",
                "Make a new passkey on this page",
                "Close it, and open the bank from her own bookmark",
              ],
              answer: 2,
              why: "It can be a page that isn't the bank's, and lookalike letters are easy to miss. If it's just a new laptop, she can scan a QR code there with her phone nearby",
            },
          ],
        },
        {
          slug: "add-one",
          title: "A new key to the door",
          summary: "Who may add a passkey, and who hears about it",
          blocks: [
            {
              kind: "read",
              title: "Prove it first",
              body: "Before a locksmith makes a new house key, they want to know if you live there. Being logged in isn't enough, because a laptop can lie open in a library. So the site has Ana prove it again first: with a passkey she already has, or with her password and second lock. Then it mails her that a key was added.",
            },
            {
              kind: "write",
              title: "At the locksmith",
              prompt:
                "`minutes` is how long ago Ana last proved it's her. The server keeps track of that. When that's more than 5, give back `prove it first` and change nothing. Otherwise put `key` in `account.keys`, put `a passkey was added` in `account.mails`, and give back `added`",
              lang: "js",
              before: "function add(account, key, minutes) {",
              after:
                '}\n\nconst ana = { keys: ["phone"], mails: [] }\nconsole.log(add(ana, "stranger", 40))\nconsole.log(add(ana, "laptop", 1))\nconsole.log(ana.keys.join(", "))\nconsole.log(ana.mails.join(", "))',
              solution:
                '  if (minutes > 5) return "prove it first"\n  account.keys.push(key)\n  account.mails.push("a passkey was added")\n  return "added"',
              expected:
                "prove it first\nadded\nphone, laptop\na passkey was added",
              cases: [
                {
                  when: "it's exactly 5 minutes ago, and Budi has no passkey yet",
                  after:
                    '}\n\nconst budi = { keys: [], mails: [] }\nconsole.log(add(budi, "phone", 5))\nconsole.log(budi.keys.join(", "))\nconsole.log(budi.mails.length)',
                  expected: "added\nphone\n1",
                },
              ],
              hints: [
                "First decide if you say no. A no may not leave anything behind",
                "There are two lists on the account, and both get something at the end with push",
                'If minutes > 5, return "prove it first". Then push key to account.keys, push "a passkey was added" to account.mails, and return "added"',
              ],
            },
            {
              kind: "quiz",
              title: "Two minutes in the library",
              question:
                "A site doesn't ask again. Ana leaves her laptop open for two minutes and a stranger adds a passkey of their own. That evening she changes her password. Is she safe?",
              options: [
                "Yes, a new password throws everyone out",
                "No, the stranger's passkey still opens her account",
                "No, the stranger now knows her new password too",
              ],
              answer: 1,
              why: "A passkey is a login of its own, next to the password. She has to delete it from her list of keys and log out every device. And she'd only look there if a mail told her",
            },
            {
              kind: "quiz",
              title: "Two people, one page",
              question:
                "Ana's passkey list says: passkey 1, passkey 2, passkey 3. One of them isn't hers. What would have helped her most?",
              options: [
                "A name, the date it was added and when it was last used",
                "The whole public key of each one, so that she can compare them",
                "A limit of one passkey for each account, so there's no list",
              ],
              answer: 0,
              why: "Phone, March, used today: that one she knows. A public key tells her nothing, and with only one key she'd be locked out when she loses it",
            },
          ],
        },
        {
          slug: "lost-phone",
          title: "Lost phone",
          summary: "The way back in is a door too",
          blocks: [
            {
              kind: "read",
              title: "Copies, and no copies",
              body: "Most passkeys are synced: Ana's phone or password manager also puts them on her next phone. Others live in one thing only, like a small security key on a keyring, and are gone with it. So let people add more than one, and give them a way back in. But that's a door too, and only as strong as its lock.",
            },
            {
              kind: "quiz",
              title: "In the sea",
              question:
                "Ana's phone falls in the sea. Her passkeys were synced by the maker of the phone. She buys a new one. What does she have to do for her 30 accounts?",
              options: [
                "Ask each of the 30 sites for a reset, one after another",
                "Get back into her account with the maker and unlock the copy",
                "Put her finger on the new phone, because the keys come from that",
              ],
              answer: 1,
              why: "The copy is locked, often with the PIN of her old phone, so she needs that too. That account is now the most important one she has, and needs a strong lock",
            },
            {
              kind: "sort",
              title: "Ways back in",
              question:
                "A site logs people in with passkeys. Which of these ways back in keeps that worth something, and which one is where an attacker would go?",
              groups: ["Good way back", "Weak spot"],
              items: [
                {
                  text: "Ten random codes on paper. Each works once, and she gets a mail when one is used",
                  group: 0,
                  why: "Nobody can guess them, and she'd hear about it. A fake page can still ask for one, so they're only for emergencies",
                },
                {
                  text: "The help desk opens the account for whoever knows Ana's birthday",
                  group: 1,
                  why: "Half her friends know it, and so does everyone who can find her online",
                },
                {
                  text: "A second passkey, on a security key at her sister's place",
                  group: 0,
                  why: "It's just as hard to phish as the first one, and it doesn't get lost together with the phone",
                },
                {
                  text: "The old password stays on, without a second lock, just in case",
                  group: 1,
                  why: "Then a fake page simply asks for that. It's as if there was no passkey",
                },
                {
                  text: "A mail with a link that works for three days, and that's all",
                  group: 1,
                  why: "Whoever reads her mail on any of those days is in, and nothing warns her",
                },
                {
                  text: "A visit to the counter with her passport",
                  group: 0,
                  why: "It takes time, but it asks for something an attacker far away doesn't have",
                },
              ],
              hint: "Ask this about each one: could a stranger far away get in, without Ana noticing?",
            },
            {
              kind: "write",
              title: "Don't lock her out",
              prompt:
                "Ana wants to delete one of her passkeys. `account.keys` is the list, and `account.codes` is how many of the codes on paper she has left. She has just proved it's her. Write the inside of `remove`: when it's her only key and she has no codes, give back `add another way first`. Otherwise take `key` out of the list and give back `removed`",
              lang: "js",
              before:
                '// ["a", "b"].filter((x) => x !== "a") gives ["b"]\n\nfunction remove(account, key) {',
              after:
                '}\n\nconst ana = { keys: ["phone", "laptop"], codes: 0 }\nconsole.log(remove(ana, "phone"))\nconsole.log(ana.keys.join(", "))\nconsole.log(remove(ana, "laptop"))\nconsole.log(ana.keys.join(", "))',
              solution:
                '  if (account.keys.length === 1 && account.codes === 0) return "add another way first"\n  account.keys = account.keys.filter((k) => k !== key)\n  return "removed"',
              expected: "removed\nlaptop\nadd another way first\nlaptop",
              cases: [
                {
                  when: "Budi has one key and 8 codes left",
                  after:
                    '}\n\nconst budi = { keys: ["phone"], codes: 8 }\nconsole.log(remove(budi, "phone"))\nconsole.log(budi.keys.length)',
                  expected: "removed\n0",
                },
                {
                  when: "Siti has three keys and deletes the one in the middle",
                  after:
                    '}\n\nconst siti = { keys: ["phone", "tablet", "laptop"], codes: 0 }\nconsole.log(remove(siti, "tablet"))\nconsole.log(siti.keys.join(", "))',
                  expected: "removed\nphone, laptop",
                },
              ],
              hints: [
                "When would she be locked out? Only when two things are true together",
                "Is this her only key, and are there no codes? If not, make a new list without this key",
                'If account.keys.length === 1 && account.codes === 0, return "add another way first". Then set account.keys to account.keys.filter((k) => k !== key) and return "removed"',
              ],
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "The clinic's switch",
          summary: "Move 8,000 patients without locking anyone out",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "After the fake page",
              body: "Last month 40 patients of a clinic typed their password on a fake page, and strangers read their files. Those 40 have a new password, and their old logins are closed. The clinic has 8,000 patients, some over 80, some with one old phone. It wants passkeys, and asks you to check the new login and to plan the switch. The real site is clinic.example.",
            },
            {
              kind: "write",
              title: "The new login",
              prompt:
                "`answer.valid` says if the signature is good and the device checked a finger, face or PIN. `answer.origin` is the address the browser signed for. Write the inside of `login`: give back `welcome` only for a good signature, for `site` itself, under the number this browser was given, and only once per number. Otherwise `no`, also when no number was given and `session.challenge` is `undefined`",
              lang: "js",
              before:
                'const site = "https://clinic.example"\n\nfunction login(answer, session) {',
              after:
                '}\n\nconst good = { valid: true, origin: site, challenge: "n5" }\nconst session = { challenge: "n5" }\nconsole.log(login(good, session))\nconsole.log(login(good, session))\nconst fake = { valid: true, origin: "https://clinic-help.example", challenge: "n6" }\nconsole.log(login(fake, { challenge: "n6" }))',
              solution:
                '  const given = session.challenge\n  session.challenge = null\n  if (!answer.valid || answer.origin !== site) return "no"\n  if (!given || answer.challenge !== given) return "no"\n  return "welcome"',
              expected: "welcome\nno\nno",
              cases: [
                {
                  when: "the signature is someone else's",
                  after:
                    '}\n\nconsole.log(login({ valid: false, origin: site, challenge: "n7" }, { challenge: "n7" }))',
                  expected: "no",
                },
                {
                  when: "the answer is from last week",
                  after:
                    '}\n\nconsole.log(login({ valid: true, origin: site, challenge: "n1" }, { challenge: "n9" }))',
                  expected: "no",
                },
                {
                  when: "nobody was given a number",
                  after:
                    "}\n\nconsole.log(login({ valid: true, origin: site }, {}))",
                  expected: "no",
                },
                {
                  when: "a fake address only starts or ends like the clinic's",
                  after:
                    '}\n\nfor (const origin of ["https://clinic.example.evil.example", "https://notclinic.example", "http://clinic.example"]) {\n  console.log(login({ valid: true, origin, challenge: "n8" }, { challenge: "n8" }))\n}',
                  expected: "no\nno\nno",
                },
              ],
              hints: [
                "Four things have to be right, and one thing has to change",
                "The signature, the address, that there is a number, and that it's the same one. And a used number has to go",
                'Put session.challenge in a variable and clear it. Then return "no" when !answer.valid, when answer.origin !== site, when there was no number, or when answer.challenge is another one. After that, return "welcome"',
              ],
            },
            {
              kind: "sort",
              title: "The first plan",
              question:
                "The clinic's IT company has sent a plan. What do you keep, and what do you take out?",
              groups: ["Keep it", "Take it out"],
              items: [
                {
                  text: "After a login with password and code, the site offers to make a passkey",
                  group: 0,
                  why: "They've just proved who they are, and they have a reason to care. Nobody is forced yet",
                },
                {
                  text: "The clinic collects fingerprints at the counter, so the passkeys work right away",
                  group: 1,
                  why: "A finger only unlocks someone's own device. The clinic would keep something it never needs and can't replace",
                },
                {
                  text: "Patients can add a passkey for a second device, and see a list with dates",
                  group: 0,
                  why: "One lost phone then doesn't lock them out, and a key they don't know stands out",
                },
                {
                  text: "Lost your passkey? The help desk adds a new one over the phone",
                  group: 1,
                  why: "A stranger with a good story calls too. The next fake page would just show a phone number",
                },
                {
                  text: "Anyone without a phone gets a security key with a PIN, and help at the counter",
                  group: 0,
                  why: "Not everybody has a new phone, and they need their files as well",
                },
                {
                  text: "Whenever a passkey fails, the page goes back to asking for the password only",
                  group: 1,
                  why: "Then a fake page only has to say that it failed. That's last month all over again",
                },
              ],
              hint: "Ask this about each one: does it help a patient, or whoever pretends to be one?",
            },
            {
              kind: "write",
              title: "When the password can go",
              prompt:
                "For each patient the password is switched off as soon as that's safe: they've logged in with a passkey at least once, and they have two ways in. `keys` counts passkeys on different devices, and each one is a way in. Having codes on paper is one more way, however many there are. Write the inside of `ready`, so it gives back `true` or `false`",
              lang: "js",
              before: "function ready(patient) {",
              after:
                "}\n\nconsole.log(ready({ keys: 2, codes: 0, used: true }))\nconsole.log(ready({ keys: 1, codes: 10, used: true }))\nconsole.log(ready({ keys: 1, codes: 0, used: true }))\nconsole.log(ready({ keys: 2, codes: 10, used: false }))",
              solution:
                "  let ways = patient.keys\n  if (patient.codes > 0) ways = ways + 1\n  return patient.used && ways >= 2",
              expected: "true\ntrue\nfalse\nfalse",
              cases: [
                {
                  when: "someone has only codes, ten of them",
                  after:
                    "}\n\nconsole.log(ready({ keys: 0, codes: 10, used: true }))",
                  expected: "false",
                },
                {
                  when: "someone has three passkeys and no codes",
                  after:
                    "}\n\nconsole.log(ready({ keys: 3, codes: 0, used: true }))",
                  expected: "true",
                },
              ],
              hints: [
                "Count the ways in first. Then there's one more thing to check",
                "Start with the number of keys. Ten codes add one way, not ten",
                "Start ways at patient.keys, add 1 when patient.codes > 0, and return patient.used && ways >= 2",
              ],
            },
            {
              kind: "essay",
              title: "Keep the password, just in case",
              question:
                "Everything works. The director says: great, almost everyone has a passkey, but let's leave the password on for all of them, just in case. And from Monday, whoever has no passkey can't log in anymore. Explain what's wrong with both halves of that, and what you'd do instead.",
              points: [
                "As long as the password still opens the account, a fake page can ask for that, so the passkey protects nobody from phishing",
                "People without a passkey would be locked out of their own files, so they need help first, like a security key and someone at the counter who explains it",
                "Switch the password off person by person, once they have used a passkey and have a second way in",
              ],
              sample:
                "If the password still works, the fake page from last month just asks for the password again, and the passkey doesn't matter. So it has to go, but not on one day for everybody. Some patients have an old phone or none, and they'd lose access to their files on Monday. I'd do it per person: as soon as someone has logged in with a passkey and has a second one or codes on paper, their password is switched off. The others get a security key, and help at the counter until it works.",
            },
          ],
        },
      ],
    },
  ],
})
