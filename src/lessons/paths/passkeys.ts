import { definePath } from "../types"

// The facts here come from WebAuthn Level 3, NIST SP 800-63B-4 and passkeys.dev. Check
// those before changing one.

export const passkeys = definePath({
  slug: "passkeys",
  title: "Passkeys",
  summary:
    "How a login works that a fake page can't steal, and how to move people to it",
  levels: [
    {
      id: "intermediate",
      goal: "explain why a fake page can't steal a passkey, and plan how to switch to passkeys",
      needs: "Passwords, and Auth Intermediate",
      lessons: [
        {
          slug: "two-keys",
          title: "A passkey is a pair of keys",
          summary: "See what stays on your phone and what the site gets",
          blocks: [
            {
              kind: "read",
              title: "One key signs, the other one checks",
              body: "With a password, you and the site use the same secret. It can be stolen from you, and also from the site.\n\nA passkey works with two keys that belong together. The private key stays with Ana, on her phone or in her password manager. It can make a signature, and nothing else can make that signature.\n\nThe site gets the public key. With that it can check if a signature was made by Ana's private key, but it can't make one itself. So the site has no secret that a thief could log in with.\n\nIn the drawing, the stamp is the private key and the mark it leaves is a signature. The picture of the mark is the public key.",
              figure: "stamp",
            },
            {
              kind: "sort",
              title: "What stays with Ana and what the shop has",
              question:
                "Ana logs in to a shop with her passkey, and unlocks it with her finger. Which of these stays with Ana, and which does the shop's server have?",
              groups: ["Stays with her", "The shop has it"],
              items: [
                {
                  text: "The key that makes a new signature in Ana's name",
                  group: 0,
                  why: "That's the private key. It makes the signature on her own device, and only the signature is sent",
                },
                {
                  text: "The scan of her fingertip",
                  group: 0,
                  why: "Her phone checks the finger itself, to unlock the key. The site only hears that it worked",
                },
                {
                  text: "The key that checks if a signature is really Ana's",
                  group: 1,
                  why: "That's the public key. It's needed for checking every login, and nobody can sign with it",
                },
                {
                  text: "The PIN she types when her hands are wet",
                  group: 0,
                  why: "The PIN unlocks the key on her phone, just like her finger does. It never leaves the phone",
                },
                {
                  text: "The list that says which public key belongs to which customer",
                  group: 1,
                  why: "The server needs this list to know whose login it is. Nobody can sign with it",
                },
              ],
              hint: "Ask this about each one: could someone log in as Ana with it? Then nobody else should have it",
            },
            {
              kind: "quiz",
              title: "Where the fingerprints are kept",
              question:
                "A shop wants to start using passkeys. The owner asks: where do we safely keep the scans of all those fingers?",
              options: [
                "Nowhere, because the shop never gets a scan",
                "In a separate table, hashed with a salt",
                "Nowhere, because they're inside the public keys",
              ],
              answer: 0,
              why: "A finger, a face or a PIN only unlocks the private key on someone's own device. That check happens on the device, and the scan isn't sent. The shop only gets a signature. A public key is a random key and has nothing of a finger in it",
            },
            {
              kind: "quiz",
              title: "A stolen table of public keys",
              question:
                "A thief copies the shop's table with all public keys. If it were password hashes, they'd start guessing now. What can they do with this table?",
              options: [
                "Guess the private keys, but it takes longer",
                "Log in right away, because a public key isn't protected",
                "See who has an account, and not much more",
              ],
              answer: 2,
              why: "Guessing works with passwords, because people make them up and use the same popular ones. A private key is so long and random that trying keys makes no sense. And a public key only checks signatures, so nobody can log in with it",
            },
          ],
        },
        {
          slug: "sign-this",
          title: "Sign a new number at every login",
          summary: "See why a copy of an old answer is useless to a thief",
          blocks: [
            {
              kind: "read",
              title: "A challenge makes every answer new",
              body: "If Ana's phone signed the same text at every login, a thief who copied one answer could log in with it forever.\n\nSo the site makes a long random number for every login, called the challenge. The phone signs that number. Then the site checks two things: is this Ana's signature, and is it for the number it just gave out? After that, the number can't be used again.\n\nThe code runs in the browser. `navigator.credentials.get` asks the phone for a signature, and `publicKey` means: with a passkey. `challenge` comes from the server, `rpId` says for which site it is, and `userVerification` asks for a finger, face or PIN.\n\nIn the drawing, the number on the board is the challenge, and the red cat is Ana's signature.",
              figure: "fresh-number",
              code: {
                lang: "js",
                src: '// in the browser\nnavigator.credentials.get({\n  publicKey: {\n    // from the server\n    challenge,\n    // for which site\n    rpId: "bank.example",\n    // ask for a finger, face or PIN\n    userVerification: "required",\n  },\n})',
              },
            },
            {
              kind: "write",
              title: "Accept a signed number only once",
              prompt:
                "`session.challenge` is the number that the bank just gave this browser. `answer.challenge` is the number that was signed, and `answer.valid` says if the signature is Ana's. Write the inside of `check`: return `welcome` when the answer is right, and `no` when it isn't. Each number works only once. When the bank didn't give a number, `session.challenge` is `undefined`, and the answer is always `no`",
              lang: "js",
              before: "function check(answer, session) {",
              after:
                '}\n\nconst session = { challenge: "n41" }\nconst answer = { challenge: "n41", valid: true }\nconsole.log(check(answer, session))\nconsole.log(check(answer, session))',
              solution:
                '  const given = session.challenge\n  session.challenge = null\n  if (given && answer.challenge === given && answer.valid) return "welcome"\n  return "no"',
              expected: "welcome\nno",
              cases: [
                {
                  when: "the signature is good, but for yesterday's number",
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
                  when: "the bank didn't give a number, and there's none in the answer",
                  after: "}\n\nconsole.log(check({ valid: true }, {}))",
                  expected: "no",
                },
              ],
              hints: [
                "Three things have to be true for a welcome. And something has to change, or the second call gets a welcome too",
                "Is there a number, is it the same one, and is the signature good? Also take the number out of the session, so it can't be used again",
                'If session.challenge && answer.challenge === session.challenge && answer.valid, set session.challenge to undefined and return "welcome". After that, return "no"',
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
                    "The phone signs a challenge from the bank, and only after Ana has unlocked the key. At least one of those is missing here",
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
                  why: "The private key never goes to the bank. The bank only needs the public key, which can check a signature but can't make one",
                },
              ],
              start: [2, 4, 6, 0, 3, 5, 1],
              hint: "Which key does each step use, and where is the challenge at that moment?",
              why: "The bank makes a new challenge for every login. The signature is only good for that one, so someone who copies it can't use it later. That's why a passkey can't skip the challenge and just sign Ana's name",
            },
            {
              kind: "quiz",
              title: "Codes from an app after a theft",
              question:
                "An app on Ana's phone shows six digits that are new every 30 seconds. Now a thief steals the database of the bank. Why is that worse for the six digits than for her passkey?",
              options: [
                "Because six digits expire faster than a signature",
                "Because the app needs a connection to the bank, and a passkey doesn't",
                "Because the bank stores the secret that makes the digits",
              ],
              answer: 2,
              why: "The phone and the bank calculate the digits from the same secret. A thief who finds that secret at the bank can calculate them too. For a passkey the bank only has the public key, and with that you can check a signature but not make one",
            },
          ],
        },
        {
          slug: "only-this-site",
          title: "A passkey works only on its own site",
          summary: "See why a perfect copy of a page can't get your passkey",
          blocks: [
            {
              kind: "read",
              title: "The browser checks the address for you",
              body: "A fake page can look exactly like the page of a bank. That's called phishing: people type their password there, because they don't notice the wrong address.\n\nA passkey belongs to one name, for example `bank.example`. The browser only looks at the address of a page, and only offers passkeys for that address. On `bank-login.example` Ana's passkey for the bank isn't offered, so she can't use it there, even if she wants to.\n\nThe address is also part of what gets signed, so the bank can check it too.\n\nIn the drawing, the drawers are Ana's passkeys, each with the name of its site.",
              figure: "other-name",
            },
            {
              kind: "write",
              title: "Write the rule of the browser",
              prompt:
                "A passkey for `bank.example` works on that address, and on addresses that end in it after a dot, like `login.bank.example`. `host` is the address where Ana is now, and `name` is the name that the passkey belongs to. Write the inside of `works`: return `yes` when the passkey works there, and `no` when it doesn't. A site can also list a few other addresses of its own, but we leave that out here",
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
                "There are two ways to be right: exactly the same name, or a name with something and a dot in front of it",
                "mybank.example also ends in bank.example. What does login.bank.example have in front of it that mybank.example doesn't?",
                'If host === name, return "yes". If host.endsWith("." + name), return "yes". After that, return "no"',
              ],
            },
            {
              kind: "quiz",
              title: "A fake page that asks the real bank",
              question:
                "A fake page asks the real bank for a number, and passes it to Ana's browser right away. With a code from an app, a trick like this works. What happens with Ana's passkey?",
              options: [
                "It works too, because the number really comes from the bank",
                "It fails, because the browser doesn't sign for that address",
                "It fails, because a number expires after one second",
              ],
              answer: 1,
              why: "The number is real, but the page has another address, so the browser has no passkey to use there. A person can type a code on any page, and with a passkey that isn't possible. The address is also part of what gets signed, and the bank has to check that too",
            },
            {
              kind: "sort",
              title: "Which attacks a passkey stops",
              question:
                "Everyone at the bank has a passkey now, but the password still works too. Which of these attacks fail?",
              groups: ["Fails", "Still works"],
              items: [
                {
                  text: "A perfect copy of the login page asks for the passkey",
                  group: 0,
                  why: "The copy has another address, so the browser has no passkey to offer there",
                },
                {
                  text: "A copy of the login page asks for the password instead",
                  group: 1,
                  why: "As long as the password opens the account, people can still type it on a fake page. So attackers just ask for that",
                },
                {
                  text: "A thief reads the bank's table of public keys",
                  group: 0,
                  why: "A public key can only check signatures. Nobody can sign with it",
                },
                {
                  text: "A bad script on the bank's own page sends money while Ana is logged in",
                  group: 1,
                  why: "The address is right, and Ana is logged in already. A passkey protects the login, and not what happens after it",
                },
                {
                  text: "Someone tries popular passkeys, one after another",
                  group: 0,
                  why: "There are no popular passkeys. Every key is random, and nobody chose it",
                },
                {
                  text: "Someone copies the cookie that Ana got after logging in",
                  group: 1,
                  why: "Whoever has the cookie is logged in, however the login was done. So it still needs HttpOnly, Secure and an end time",
                },
              ],
              hint: "Ask this about each one: does the attacker need a signature from Ana's private key?",
            },
            {
              kind: "quiz",
              title: "When the browser has no passkey",
              question:
                "Ana always logs in to her bank with a passkey. Today the page looks the same, but the browser says that it has no passkey for this site. What should she do first?",
              options: [
                "Log in with her password, just this once",
                "Make a new passkey on this page",
                "Close the page, and open the bank from her own bookmark",
              ],
              answer: 2,
              why: "This may be a fake page, and it's easy to miss one wrong letter in an address. On a fake page, her password would go to an attacker. There can be a harmless reason too, like a new laptop. In that case she can scan a QR code on the real page, with her phone nearby",
            },
          ],
        },
        {
          slug: "add-one",
          title: "Add a passkey to an account",
          summary: "Check who's adding a passkey, and tell the owner about it",
          blocks: [
            {
              kind: "read",
              title: "Ask for proof again before adding a passkey",
              body: "A new passkey opens the account from then on. So a site has to be sure that the owner is adding it, and not someone else.\n\nThat Ana is logged in isn't enough proof. She may have left her laptop open in a library, and then anyone there could add their own passkey. So right before that, the site asks Ana to prove again that it's her. She does that with a passkey she already has, or with her password and her second lock.\n\nAfter that, the site mails her that a passkey was added. If it wasn't Ana, she finds out right away and can delete it. It's the same as with a house key: a good locksmith first checks if you live there.",
            },
            {
              kind: "write",
              title: "Add a passkey after a recent proof",
              prompt:
                "`minutes` is how many minutes ago Ana last proved that it's her, and the server keeps track of that. Write the inside of `add`. When it's more than 5 minutes ago, return `prove it first` and change nothing. Otherwise add `key` to `account.keys`, add `a passkey was added` to `account.mails`, and return `added`",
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
                  when: "the proof was exactly 5 minutes ago, and Budi has no passkey yet",
                  after:
                    '}\n\nconst budi = { keys: [], mails: [] }\nconsole.log(add(budi, "phone", 5))\nconsole.log(budi.keys.join(", "))\nconsole.log(budi.mails.length)',
                  expected: "added\nphone\n1",
                },
              ],
              hints: [
                "First decide if you have to refuse. When you refuse, nothing on the account may change",
                "The account has two lists. push puts something at the end of a list, and both lists get something new",
                'If minutes > 5, return "prove it first". Then push key to account.keys, push "a passkey was added" to account.mails, and return "added"',
              ],
            },
            {
              kind: "quiz",
              title: "A stranger's passkey and a new password",
              question:
                "A site doesn't ask for proof again. Ana leaves her laptop open for two minutes, and a stranger adds their own passkey to her account. That evening, Ana changes her password. Is her account safe now?",
              options: [
                "Yes, because a new password locks everyone else out",
                "No, because the stranger's passkey still opens her account",
                "No, because the stranger knows her new password too",
              ],
              answer: 1,
              why: "A passkey is a separate way to log in, so changing the password doesn't touch it. Ana has to delete the stranger's passkey from her list, and log out all devices. She'd only look at that list if she knew something was added. That's why the site should send a mail",
            },
            {
              kind: "quiz",
              title: "A useful list of passkeys",
              question:
                "Ana's list on a site says: passkey 1, passkey 2, passkey 3. One of them isn't hers. What should the site show, so she can tell which one?",
              options: [
                "A name for each one, the date it was added, and when it was last used",
                "The whole public key of each one, so she can compare them",
                "Only one passkey for each account, so there's no list",
              ],
              answer: 0,
              why: "Ana recognizes a line like: phone, added in March, used today. A public key is a long row of signs that means nothing to her. And with only one passkey, she couldn't log in anymore when she loses that device",
            },
          ],
        },
        {
          slug: "lost-phone",
          title: "Get back in after losing a phone",
          summary: "Give people a second way in that an attacker can't use",
          blocks: [
            {
              kind: "read",
              title: "Some passkeys have a copy, others don't",
              body: "Most passkeys are synced. That means Ana's phone or password manager also puts them on her other devices, so a new phone gets them too. Other passkeys are only on one device, like a security key, a small key that you plug into a computer. If she loses that device, the passkey is gone.\n\nSo a site should let people add more than one passkey. It also needs another way to get back in, called recovery, for people who lost everything.\n\nBut an attacker can try that way too. If the recovery is easy to trick, it doesn't matter how strong the passkey is. So the way back in has to be protected about as well as the login itself.",
            },
            {
              kind: "quiz",
              title: "Synced passkeys on a new phone",
              question:
                "Ana's phone falls into the sea. The maker of the phone synced her passkeys. She buys a new phone. What does she have to do to use her 30 accounts again?",
              options: [
                "Ask each of the 30 sites for a reset",
                "Log in to her account at the maker, and unlock the copy",
                "Put her finger on the new phone, because the keys are made from it",
              ],
              answer: 1,
              why: "The copy of her passkeys is at the maker, so she needs that account first. The copy is encrypted, and often she needs the PIN of her old phone to unlock it. This account now opens all the others, so it needs very good protection. A finger only unlocks a key, and no key is made from it",
            },
            {
              kind: "sort",
              title: "Which ways back in are safe",
              question:
                "A site uses passkeys to log in. People who lost their passkey need a way back in. Which of these ways are safe enough, and which one would an attacker use?",
              groups: ["Safe enough", "Weak spot"],
              items: [
                {
                  text: "Ten random codes on paper. Each one works once, and Ana gets a mail when one is used",
                  group: 0,
                  why: "Nobody can guess the codes, and the mail warns her. A fake page could still ask for one, so they're only for emergencies",
                },
                {
                  text: "The help desk opens the account for anyone who knows Ana's birthday",
                  group: 1,
                  why: "Many of her friends know her birthday, and others can find it online",
                },
                {
                  text: "A second passkey, on a security key that she keeps at her sister's house",
                  group: 0,
                  why: "It doesn't work on a fake page either, and it doesn't get lost together with the phone",
                },
                {
                  text: "The old password keeps working, without a second lock",
                  group: 1,
                  why: "Then a fake page asks for the password, and her passkey doesn't protect her anymore",
                },
                {
                  text: "A link by mail that works for three days, without any other check",
                  group: 1,
                  why: "Anyone who can read her mail in those three days gets in, and nothing warns her",
                },
                {
                  text: "A visit to the office with her passport",
                  group: 0,
                  why: "It takes time, but an attacker far away doesn't have her passport",
                },
              ],
              hint: "Ask this about each one: could a stranger far away get in with it, without Ana noticing?",
            },
            {
              kind: "write",
              title: "Don't delete the last way in",
              prompt:
                "Ana wants to delete one of her passkeys, and she just proved that it's her. `account.keys` is the list of her passkeys, and `account.codes` is how many paper codes she has left. Write the inside of `remove`. When this is her only passkey and she has no codes, return `add another way first`. Otherwise take `key` out of the list and return `removed`",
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
                "When couldn't she log in anymore? Only when two things are true at the same time",
                "Is this her only passkey, and are there no codes left? If not, make a new list without this key. The comment above your code shows how",
                'If account.keys.length === 1 && account.codes === 0, return "add another way first". Then set account.keys to account.keys.filter((k) => k !== key) and return "removed"',
              ],
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "A clinic switches to passkeys",
          summary:
            "Move 8,000 patients to a safer login without locking anyone out",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "After an attack with a fake page",
              body: "Last month, 40 patients of a clinic typed their password on a fake page, and strangers read their files. Those patients have a new password now, and their old logins are closed. But it can happen again, because a password works for anyone who has it.\n\nSo the clinic wants passkeys for its 8,000 patients. Some of them are over 80, and some only have one old phone. The real site is clinic.example.\n\nYou write the check for the new login, and look at a plan that an IT company made. Then you write when a patient's password can be switched off. At the end you answer the director, who has an idea of their own.",
            },
            {
              kind: "write",
              title: "Check a login with a passkey",
              prompt:
                "`answer.valid` says if the signature is good and if the device checked a finger, face or PIN. `answer.origin` is the address that the browser signed. Write the inside of `login`. Return `welcome` only when the signature is good, when it's for `site` itself, and when it's for the number that this browser was given. Each number works once. Otherwise return `no`, also when no number was given and `session.challenge` is `undefined`",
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
                  when: "this browser wasn't given a number",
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
                "Check the signature, the address, that there is a number, and that it's the same one. And a number that was used has to be removed",
                'Put session.challenge in a variable and clear it. Then return "no" when !answer.valid, when answer.origin !== site, when there was no number, or when answer.challenge is another one. After that, return "welcome"',
              ],
            },
            {
              kind: "sort",
              title: "Judge the plan of the IT company",
              question:
                "The clinic's IT company sent a plan for the switch. Which parts do you keep, and which do you take out?",
              groups: ["Keep it", "Take it out"],
              items: [
                {
                  text: "After a login with password and code, the site offers to make a passkey",
                  group: 0,
                  why: "They just proved who they are, so this is a good moment. And nobody has to do it yet",
                },
                {
                  text: "The clinic collects fingerprints at the counter, so that the passkeys work right away",
                  group: 1,
                  why: "A finger only unlocks a passkey on someone's own device. The clinic doesn't need the prints, and people can't get new fingers after a leak",
                },
                {
                  text: "Patients can add a passkey for a second device, and see a list of them with dates",
                  group: 0,
                  why: "Someone who loses a phone can still log in, and a passkey that isn't theirs is easy to see",
                },
                {
                  text: "For a lost passkey, the help desk adds a new one over the phone",
                  group: 1,
                  why: "A stranger with a good story can call too. Then they get a passkey for a patient's account",
                },
                {
                  text: "Patients without a phone get a security key with a PIN, and help at the counter",
                  group: 0,
                  why: "These patients need their files too, and this way they can log in without a phone",
                },
                {
                  text: "When a passkey fails, the page asks for only the password",
                  group: 1,
                  why: "A fake page can then say that the passkey failed, and ask for the password. That's the attack from last month again",
                },
              ],
              hint: "Ask this about each part: does it help a patient, or someone who pretends to be a patient?",
            },
            {
              kind: "write",
              title: "When a password can be switched off",
              prompt:
                "The clinic switches off a patient's password when that's safe. `used` is `true` when the patient has logged in with a passkey at least once. `keys` is the number of passkeys on different devices, and each of those is one way in. `codes` is the number of paper codes. Having codes counts as one more way in, however many there are.\n\nWrite the inside of `ready`: return `true` when the patient has used a passkey and has at least two ways in, and `false` when not",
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
                "First count the ways in. After that there's one more thing to check",
                "Start with the number of passkeys. If there are any codes, that's one way more, also when there are ten",
                "Start ways at patient.keys, add 1 when patient.codes > 0, and return patient.used && ways >= 2",
              ],
            },
            {
              kind: "essay",
              title: "Two ideas of the director",
              question:
                "Almost everyone has a passkey now. The director has two ideas. First, the password should keep working for everyone, in case something goes wrong. Second, people without a passkey can't log in anymore from Monday on. Explain what's wrong with both ideas, and what you'd do instead.",
              points: [
                "As long as the password still opens the account, a fake page can ask for that, so the passkey protects nobody from phishing",
                "People without a passkey would be locked out of their own files, so they need help first, like a security key and someone at the counter who explains it",
                "Switch the password off person by person, once they have used a passkey and have a second way in",
              ],
              sample:
                "If the password still works, a fake page can ask for the password again, like last month, and the passkey doesn't protect anyone. So the password has to go, but not on one day for everyone. Some patients have an old phone or none at all, and on Monday they couldn't see their files anymore. I'd do it person by person. When someone has logged in with a passkey, and has a second passkey or codes on paper, we switch off their password. The others get a security key, and help at the counter until it works.",
            },
          ],
        },
      ],
    },
  ],
})
